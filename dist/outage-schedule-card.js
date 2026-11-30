const Co = [
  "show_today",
  "show_tomorrow",
  "show_totals",
  "show_intervals",
  "show_current_time",
  "show_countdown",
  "show_grid_status"
];
function gs(n) {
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
    let s = i - 1, a = r, c = e - 1;
    const u = o + 3;
    let m = u === 32 ? 0 : a << u;
    m >>>= 12;
    const d = u - 12;
    let f = 12 <= u ? 0 : a << 20 + u, g = 20 + u;
    for (0 < d && 0 < c && (c--, a = t.__digit(c), m |= a >>> 30 - d, f = a << d + 2, g = d + 2); 0 < g && 0 < c; ) c--, a = t.__digit(c), f |= 30 <= g ? a << g - 30 : a >>> 30 - g, g -= 30;
    const y = l.__decideRounding(t, g, c, a);
    if ((y === 1 || y === 0 && (1 & f) == 1) && (f = f + 1 >>> 0, f === 0 && (m++, m >>> 20 != 0 && (m = 0, s++, 1023 < s)))) return t.sign ? -1 / 0 : 1 / 0;
    const p = t.sign ? -2147483648 : 0;
    return s = s + 1023 << 20, l.__kBitConversionInts[l.__kBitConversionIntHigh] = p | s | m, l.__kBitConversionInts[l.__kBitConversionIntLow] = f, l.__kBitConversionDouble[0];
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
      const s = 1 + (0 | r / 30), a = t.sign && (1 & r) != 0, c = new l(s, a);
      c.__initializeDigits();
      const u = 1 << r % 30;
      return c.__setDigit(s - 1, u), c;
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
      const s = l.__absoluteSubOne(e);
      return i = l.__absoluteOr(i, s, i), l.__absoluteAddOne(i, !0, i).__trim();
    }
    return t.sign && ([t, e] = [e, t]), l.__absoluteAndNot(t, l.__absoluteSubOne(e)).__trim();
  }
  static bitwiseXor(t, e) {
    var r = Math.max;
    if (!t.sign && !e.sign) return l.__absoluteXor(t, e).__trim();
    if (t.sign && e.sign) {
      const s = r(t.length, e.length), a = l.__absoluteSubOne(t, s), c = l.__absoluteSubOne(e);
      return l.__absoluteXor(a, c, a).__trim();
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
      let s = l.__absoluteSubOne(t, o);
      const a = l.__absoluteSubOne(e);
      return s = l.__absoluteAnd(s, a, s), l.__absoluteAddOne(s, !0, s).__trim();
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
    const i = e.__unsignedDigit(o - 1), s = 1 << (t - 1) % 30;
    if (e.length === o && i < s) return e;
    if ((i & s) !== s) return l.__truncateToNBits(t, e);
    if (!e.sign) return l.__truncateAndSubFromPowerOfTwo(t, e, !0);
    if ((i & s - 1) == 0) {
      for (let a = o - 2; 0 <= a; a--) if (e.__digit(a) !== 0) return l.__truncateAndSubFromPowerOfTwo(t, e, !1);
      return e.length === o && i === s ? e : l.__truncateToNBits(t, e);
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
    const [o, i] = r ? [4, 0] : [0, 4], s = t.getUint32(e + o, r), a = t.getUint32(e + i, r), c = new l(3, !1);
    return c.__setDigit(0, 1073741823 & a), c.__setDigit(1, (268435455 & s) << 2 | a >>> 30), c.__setDigit(2, s >>> 28), c.__trim();
  }
  static DataViewSetBigInt64(t, e, r, o = !1) {
    l.DataViewSetBigUint64(t, e, r, o);
  }
  static DataViewSetBigUint64(t, e, r, o = !1) {
    r = l.asUintN(64, r);
    let i = 0, s = 0;
    if (0 < r.length && (s = r.__digit(0), 1 < r.length)) {
      const u = r.__digit(1);
      s |= u << 30, i = u >>> 2, 2 < r.length && (i |= r.__digit(2) << 28);
    }
    const [a, c] = o ? [4, 0] : [0, 4];
    t.setUint32(e + a, i, o), t.setUint32(e + c, s, o);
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
    let s = 1 << i;
    if ((o & s) == 0) return -1;
    if (s -= 1, (o & s) != 0) return 1;
    for (; 0 < r; ) if (r--, t.__digit(r) !== 0) return 1;
    return 0;
  }
  static __fromDouble(t) {
    l.__kBitConversionDouble[0] = t;
    const e = 2047 & l.__kBitConversionInts[l.__kBitConversionIntHigh] >>> 20, r = e - 1023, o = (0 | r / 30) + 1, i = new l(o, 0 > t);
    let s = 1048575 & l.__kBitConversionInts[l.__kBitConversionIntHigh] | 1048576, a = l.__kBitConversionInts[l.__kBitConversionIntLow];
    const c = 20, u = r % 30;
    let m, d = 0;
    if (u < 20) {
      const f = c - u;
      d = f + 32, m = s >>> f, s = s << 32 - f | a >>> f, a <<= 32 - f;
    } else if (u === 20) d = 32, m = s, s = a, a = 0;
    else {
      const f = u - c;
      d = 32 - f, m = s << f | a >>> 32 - f, s = a << f, a = 0;
    }
    i.__setDigit(o - 1, m);
    for (let f = o - 2; 0 <= f; f--) 0 < d ? (d -= 30, m = s >>> 2, s = s << 30 | a >>> 2, a <<= 30) : m = 0, i.__setDigit(f, m);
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
    let s = t.charCodeAt(i);
    for (; l.__isWhitespace(s); ) {
      if (++i === o) return l.__zero();
      s = t.charCodeAt(i);
    }
    if (s === 43) {
      if (++i === o) return null;
      s = t.charCodeAt(i), r = 1;
    } else if (s === 45) {
      if (++i === o) return null;
      s = t.charCodeAt(i), r = -1;
    }
    if (e === 0) {
      if (e = 10, s === 48) {
        if (++i === o) return l.__zero();
        if (s = t.charCodeAt(i), s === 88 || s === 120) {
          if (e = 16, ++i === o) return null;
          s = t.charCodeAt(i);
        } else if (s === 79 || s === 111) {
          if (e = 8, ++i === o) return null;
          s = t.charCodeAt(i);
        } else if (s === 66 || s === 98) {
          if (e = 2, ++i === o) return null;
          s = t.charCodeAt(i);
        }
      }
    } else if (e === 16 && s === 48) {
      if (++i === o) return l.__zero();
      if (s = t.charCodeAt(i), s === 88 || s === 120) {
        if (++i === o) return null;
        s = t.charCodeAt(i);
      }
    }
    if (r != 0 && e !== 10) return null;
    for (; s === 48; ) {
      if (++i === o) return l.__zero();
      s = t.charCodeAt(i);
    }
    const a = o - i;
    let c = l.__kMaxBitsPerChar[e], u = l.__kBitsPerCharTableMultiplier - 1;
    if (a > 1073741824 / c) return null;
    const m = c * a + u >>> l.__kBitsPerCharTableShift, d = new l(0 | (m + 29) / 30, !1), f = 10 > e ? e : 10, g = 10 < e ? e - 10 : 0;
    if ((e & e - 1) == 0) {
      c >>= l.__kBitsPerCharTableShift;
      const y = [], p = [];
      let w = !1;
      do {
        let v = 0, E = 0;
        for (; ; ) {
          let D;
          if (s - 48 >>> 0 < f) D = s - 48;
          else if ((32 | s) - 97 >>> 0 < g) D = (32 | s) - 87;
          else {
            w = !0;
            break;
          }
          if (E += c, v = v << c | D, ++i === o) {
            w = !0;
            break;
          }
          if (s = t.charCodeAt(i), 30 < E + c) break;
        }
        y.push(v), p.push(E);
      } while (!w);
      l.__fillFromParts(d, y, p);
    } else {
      d.__initializeDigits();
      let y = !1, p = 0;
      do {
        let w = 0, v = 1;
        for (; ; ) {
          let D;
          if (s - 48 >>> 0 < f) D = s - 48;
          else if ((32 | s) - 97 >>> 0 < g) D = (32 | s) - 87;
          else {
            y = !0;
            break;
          }
          const M = v * e;
          if (1073741823 < M) break;
          if (v = M, w = w * e + D, p++, ++i === o) {
            y = !0;
            break;
          }
          s = t.charCodeAt(i);
        }
        u = 30 * l.__kBitsPerCharTableMultiplier - 1;
        const E = 0 | (c * p + u >>> l.__kBitsPerCharTableShift) / 30;
        d.__inplaceMultiplyAdd(v, w, E);
      } while (!y);
    }
    if (i !== o) {
      if (!l.__isWhitespace(s)) return null;
      for (i++; i < o; i++) if (s = t.charCodeAt(i), !l.__isWhitespace(s)) return null;
    }
    return d.sign = r == -1, d.__trim();
  }
  static __fillFromParts(t, e, r) {
    let o = 0, i = 0, s = 0;
    for (let a = e.length - 1; 0 <= a; a--) {
      const c = e[a], u = r[a];
      i |= c << s, s += u, s === 30 ? (t.__setDigit(o++, i), s = 0, i = 0) : 30 < s && (t.__setDigit(o++, 1073741823 & i), s -= 30, i = c >>> u - s);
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
    const i = o, s = e - 1, a = t.__digit(r - 1), c = l.__clz30(a);
    let u = 0 | (30 * r - c + i - 1) / i;
    if (t.sign && u++, 268435456 < u) throw new Error("string too long");
    const m = Array(u);
    let d = u - 1, f = 0, g = 0;
    for (let p = 0; p < r - 1; p++) {
      const w = t.__digit(p), v = (f | w << g) & s;
      m[d--] = l.__kConversionChars[v];
      const E = i - g;
      for (f = w >>> E, g = 30 - E; g >= i; ) m[d--] = l.__kConversionChars[f & s], f >>>= i, g -= i;
    }
    const y = (f | a << g) & s;
    for (m[d--] = l.__kConversionChars[y], f = a >>> i - g; f !== 0; ) m[d--] = l.__kConversionChars[f & s], f >>>= i;
    if (t.sign && (m[d--] = "-"), d != -1) throw new Error("implementation bug");
    return m.join("");
  }
  static __toStringGeneric(t, e, r) {
    const o = t.length;
    if (o === 0) return "";
    if (o === 1) {
      let p = t.__unsignedDigit(0).toString(e);
      return r === !1 && t.sign && (p = "-" + p), p;
    }
    const i = 30 * o - l.__clz30(t.__digit(o - 1)), s = l.__kMaxBitsPerChar[e], a = s - 1;
    let c = i * l.__kBitsPerCharTableMultiplier;
    c += a - 1, c = 0 | c / a;
    const u = c + 1 >> 1, m = l.exponentiate(l.__oneDigit(e, !1), l.__oneDigit(u, !1));
    let d, f;
    const g = m.__unsignedDigit(0);
    if (m.length === 1 && 32767 >= g) {
      d = new l(t.length, !1), d.__initializeDigits();
      let p = 0;
      for (let w = 2 * t.length - 1; 0 <= w; w--) {
        const v = p << 15 | t.__halfDigit(w);
        d.__setHalfDigit(w, 0 | v / g), p = 0 | v % g;
      }
      f = p.toString(e);
    } else {
      const p = l.__absoluteDivLarge(t, m, !0, !0);
      d = p.quotient;
      const w = p.remainder.__trim();
      f = l.__toStringGeneric(w, e, !0);
    }
    d.__trim();
    let y = l.__toStringGeneric(d, e, !0);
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
      const i = Math.abs(e), s = t.__unsignedDigit(0);
      return s > i ? l.__absoluteGreater(r) : s < i ? l.__absoluteLess(r) : 0;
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
    const s = t.length;
    let a = t.__digit(s - 1);
    const c = l.__clz30(a), u = 30 * s - c, m = i + 1;
    if (u < m) return l.__absoluteLess(r);
    if (u > m) return l.__absoluteGreater(r);
    let d = 1048576 | 1048575 & l.__kBitConversionInts[l.__kBitConversionIntHigh], f = l.__kBitConversionInts[l.__kBitConversionIntLow];
    const g = 20, y = 29 - c;
    if (y !== (0 | (u - 1) % 30)) throw new Error("implementation bug");
    let p, w = 0;
    if (20 > y) {
      const v = g - y;
      w = v + 32, p = d >>> v, d = d << 32 - v | f >>> v, f <<= 32 - v;
    } else if (y === 20) w = 32, p = d, d = f, f = 0;
    else {
      const v = y - g;
      w = 32 - v, p = d << v | f >>> 32 - v, d = f << v, f = 0;
    }
    if (a >>>= 0, p >>>= 0, a > p) return l.__absoluteGreater(r);
    if (a < p) return l.__absoluteLess(r);
    for (let v = s - 2; 0 <= v; v--) {
      0 < w ? (w -= 30, p = d >>> 2, d = d << 30 | f >>> 2, f <<= 30) : p = 0;
      const E = t.__unsignedDigit(v);
      if (E > p) return l.__absoluteGreater(r);
      if (E < p) return l.__absoluteLess(r);
    }
    if (d !== 0 || f !== 0) {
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
    let s = 0, a = 0;
    for (; a < e.length; a++) {
      const c = t.__digit(a) + e.__digit(a) + s;
      s = c >>> 30, i.__setDigit(a, 1073741823 & c);
    }
    for (; a < t.length; a++) {
      const c = t.__digit(a) + s;
      s = c >>> 30, i.__setDigit(a, 1073741823 & c);
    }
    return a < i.length && i.__setDigit(a, s), i.__trim();
  }
  static __absoluteSub(t, e, r) {
    if (t.length === 0) return t;
    if (e.length === 0) return t.sign === r ? t : l.unaryMinus(t);
    const o = new l(t.length, r);
    let i = 0, s = 0;
    for (; s < e.length; s++) {
      const a = t.__digit(s) - e.__digit(s) - i;
      i = 1 & a >>> 30, o.__setDigit(s, 1073741823 & a);
    }
    for (; s < t.length; s++) {
      const a = t.__digit(s) - i;
      i = 1 & a >>> 30, o.__setDigit(s, 1073741823 & a);
    }
    return o.__trim();
  }
  static __absoluteAddOne(t, e, r = null) {
    const o = t.length;
    r === null ? r = new l(o, e) : r.sign = e;
    let i = 1;
    for (let s = 0; s < o; s++) {
      const a = t.__digit(s) + i;
      i = a >>> 30, r.__setDigit(s, 1073741823 & a);
    }
    return i != 0 && r.__setDigitGrow(o, 1), r;
  }
  static __absoluteSubOne(t, e) {
    const r = t.length;
    e = e || r;
    const o = new l(e, !1);
    let i = 1;
    for (let s = 0; s < r; s++) {
      const a = t.__digit(s) - i;
      i = 1 & a >>> 30, o.__setDigit(s, 1073741823 & a);
    }
    if (i != 0) throw new Error("implementation bug");
    for (let s = r; s < e; s++) o.__setDigit(s, 0);
    return o;
  }
  static __absoluteAnd(t, e, r = null) {
    let o = t.length, i = e.length, s = i;
    if (o < i) {
      s = o;
      const u = t, m = o;
      t = e, o = i, e = u, i = m;
    }
    let a = s;
    r === null ? r = new l(a, !1) : a = r.length;
    let c = 0;
    for (; c < s; c++) r.__setDigit(c, t.__digit(c) & e.__digit(c));
    for (; c < a; c++) r.__setDigit(c, 0);
    return r;
  }
  static __absoluteAndNot(t, e, r = null) {
    const o = t.length, i = e.length;
    let s = i;
    o < i && (s = o);
    let a = o;
    r === null ? r = new l(a, !1) : a = r.length;
    let c = 0;
    for (; c < s; c++) r.__setDigit(c, t.__digit(c) & ~e.__digit(c));
    for (; c < o; c++) r.__setDigit(c, t.__digit(c));
    for (; c < a; c++) r.__setDigit(c, 0);
    return r;
  }
  static __absoluteOr(t, e, r = null) {
    let o = t.length, i = e.length, s = i;
    if (o < i) {
      s = o;
      const u = t, m = o;
      t = e, o = i, e = u, i = m;
    }
    let a = o;
    r === null ? r = new l(a, !1) : a = r.length;
    let c = 0;
    for (; c < s; c++) r.__setDigit(c, t.__digit(c) | e.__digit(c));
    for (; c < o; c++) r.__setDigit(c, t.__digit(c));
    for (; c < a; c++) r.__setDigit(c, 0);
    return r;
  }
  static __absoluteXor(t, e, r = null) {
    let o = t.length, i = e.length, s = i;
    if (o < i) {
      s = o;
      const u = t, m = o;
      t = e, o = i, e = u, i = m;
    }
    let a = o;
    r === null ? r = new l(a, !1) : a = r.length;
    let c = 0;
    for (; c < s; c++) r.__setDigit(c, t.__digit(c) ^ e.__digit(c));
    for (; c < o; c++) r.__setDigit(c, t.__digit(c));
    for (; c < a; c++) r.__setDigit(c, 0);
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
    const i = 32767 & e, s = e >>> 15;
    let a = 0, c = 0;
    for (let u, m = 0; m < t.length; m++, o++) {
      u = r.__digit(o);
      const d = t.__digit(m), f = 32767 & d, g = d >>> 15, y = l.__imul(f, i), p = l.__imul(f, s), w = l.__imul(g, i), v = l.__imul(g, s);
      u += c + y + a, a = u >>> 30, u &= 1073741823, u += ((32767 & p) << 15) + ((32767 & w) << 15), a += u >>> 30, c = v + (p >>> 15) + (w >>> 15), r.__setDigit(o, 1073741823 & u);
    }
    for (; a != 0 || c !== 0; o++) {
      let u = r.__digit(o);
      u += a + c, c = 0, a = u >>> 30, r.__setDigit(o, 1073741823 & u);
    }
  }
  static __internalMultiplyAdd(t, e, r, o, i) {
    let s = r, a = 0;
    for (let c = 0; c < o; c++) {
      const u = t.__digit(c), m = l.__imul(32767 & u, e), d = l.__imul(u >>> 15, e), f = m + ((32767 & d) << 15) + a + s;
      s = f >>> 30, a = d >>> 15, i.__setDigit(c, 1073741823 & f);
    }
    if (i.length > o) for (i.__setDigit(o++, s + a); o < i.length; ) i.__setDigit(o++, 0);
    else if (s + a !== 0) throw new Error("implementation bug");
  }
  __inplaceMultiplyAdd(t, e, r) {
    r > this.length && (r = this.length);
    const o = 32767 & t, i = t >>> 15;
    let s = 0, a = e;
    for (let c = 0; c < r; c++) {
      const u = this.__digit(c), m = 32767 & u, d = u >>> 15, f = l.__imul(m, o), g = l.__imul(m, i), y = l.__imul(d, o), p = l.__imul(d, i);
      let w = a + f + s;
      s = w >>> 30, w &= 1073741823, w += ((32767 & g) << 15) + ((32767 & y) << 15), s += w >>> 30, a = p + (g >>> 15) + (y >>> 15), this.__setDigit(c, 1073741823 & w);
    }
    if (s != 0 || a !== 0) throw new Error("implementation bug");
  }
  static __absoluteDivSmall(t, e, r = null) {
    r === null && (r = new l(t.length, !1));
    let o = 0;
    for (let i, s = 2 * t.length - 1; 0 <= s; s -= 2) {
      i = (o << 15 | t.__halfDigit(s)) >>> 0;
      const a = 0 | i / e;
      o = 0 | i % e, i = (o << 15 | t.__halfDigit(s - 1)) >>> 0;
      const c = 0 | i / e;
      o = 0 | i % e, r.__setDigit(s >>> 1, a << 15 | c);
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
    const i = e.__halfDigitLength(), s = e.length, a = t.__halfDigitLength() - i;
    let c = null;
    r && (c = new l(a + 2 >>> 1, !1), c.__initializeDigits());
    const u = new l(i + 2 >>> 1, !1);
    u.__initializeDigits();
    const m = l.__clz15(e.__halfDigit(i - 1));
    0 < m && (e = l.__specialLeftShift(e, m, 0));
    const d = l.__specialLeftShift(t, m, 1), f = e.__halfDigit(i - 1);
    let g = 0;
    for (let y, p = a; 0 <= p; p--) {
      y = 32767;
      const w = d.__halfDigit(p + i);
      if (w !== f) {
        const E = (w << 15 | d.__halfDigit(p + i - 1)) >>> 0;
        y = 0 | E / f;
        let D = 0 | E % f;
        const M = e.__halfDigit(i - 2), $ = d.__halfDigit(p + i - 2);
        for (; l.__imul(y, M) >>> 0 > (D << 16 | $) >>> 0 && (y--, D += f, !(32767 < D)); ) ;
      }
      l.__internalMultiplyAdd(e, y, 0, s, u);
      let v = d.__inplaceSub(u, p, i + 1);
      v !== 0 && (v = d.__inplaceAdd(e, p, i), d.__setHalfDigit(p + i, 32767 & d.__halfDigit(p + i) + v), y--), r && (1 & p ? g = y << 15 : c.__setDigit(p >>> 1, g | y));
    }
    if (o) return d.__inplaceRightShift(m), r ? { quotient: c, remainder: d } : d;
    if (r) return c;
    throw new Error("unreachable");
  }
  static __clz15(t) {
    return l.__clz30(t) - 15;
  }
  __inplaceAdd(t, e, r) {
    let o = 0;
    for (let i = 0; i < r; i++) {
      const s = this.__halfDigit(e + i) + t.__halfDigit(i) + o;
      o = s >>> 15, this.__setHalfDigit(e + i, 32767 & s);
    }
    return o;
  }
  __inplaceSub(t, e, r) {
    let o = 0;
    if (1 & e) {
      e >>= 1;
      let i = this.__digit(e), s = 32767 & i, a = 0;
      for (; a < r - 1 >>> 1; a++) {
        const m = t.__digit(a), d = (i >>> 15) - (32767 & m) - o;
        o = 1 & d >>> 15, this.__setDigit(e + a, (32767 & d) << 15 | 32767 & s), i = this.__digit(e + a + 1), s = (32767 & i) - (m >>> 15) - o, o = 1 & s >>> 15;
      }
      const c = t.__digit(a), u = (i >>> 15) - (32767 & c) - o;
      if (o = 1 & u >>> 15, this.__setDigit(e + a, (32767 & u) << 15 | 32767 & s), e + a + 1 >= this.length) throw new RangeError("out of bounds");
      (1 & r) == 0 && (i = this.__digit(e + a + 1), s = (32767 & i) - (c >>> 15) - o, o = 1 & s >>> 15, this.__setDigit(e + t.length, 1073709056 & i | 32767 & s));
    } else {
      e >>= 1;
      let i = 0;
      for (; i < t.length - 1; i++) {
        const m = this.__digit(e + i), d = t.__digit(i), f = (32767 & m) - (32767 & d) - o;
        o = 1 & f >>> 15;
        const g = (m >>> 15) - (d >>> 15) - o;
        o = 1 & g >>> 15, this.__setDigit(e + i, (32767 & g) << 15 | 32767 & f);
      }
      const s = this.__digit(e + i), a = t.__digit(i), c = (32767 & s) - (32767 & a) - o;
      o = 1 & c >>> 15;
      let u = 0;
      (1 & r) == 0 && (u = (s >>> 15) - (a >>> 15) - o, o = 1 & u >>> 15), this.__setDigit(e + i, (32767 & u) << 15 | 32767 & c);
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
      for (let a = 0; a < o; a++) i.__setDigit(a, t.__digit(a));
      return 0 < r && i.__setDigit(o, 0), i;
    }
    let s = 0;
    for (let a = 0; a < o; a++) {
      const c = t.__digit(a);
      i.__setDigit(a, 1073741823 & c << e | s), s = c >>> 30 - e;
    }
    return 0 < r && i.__setDigit(o, s), i;
  }
  static __leftShiftByAbsolute(t, e) {
    const r = l.__toShiftAmount(e);
    if (0 > r) throw new RangeError("BigInt too big");
    const o = 0 | r / 30, i = r % 30, s = t.length, a = i !== 0 && t.__digit(s - 1) >>> 30 - i != 0, c = s + o + (a ? 1 : 0), u = new l(c, t.sign);
    if (i === 0) {
      let m = 0;
      for (; m < o; m++) u.__setDigit(m, 0);
      for (; m < c; m++) u.__setDigit(m, t.__digit(m - o));
    } else {
      let m = 0;
      for (let d = 0; d < o; d++) u.__setDigit(d, 0);
      for (let d = 0; d < s; d++) {
        const f = t.__digit(d);
        u.__setDigit(d + o, 1073741823 & f << i | m), m = f >>> 30 - i;
      }
      if (a) u.__setDigit(s + o, m);
      else if (m !== 0) throw new Error("implementation bug");
    }
    return u.__trim();
  }
  static __rightShiftByAbsolute(t, e) {
    const r = t.length, o = t.sign, i = l.__toShiftAmount(e);
    if (0 > i) return l.__rightShiftByMaximum(o);
    const s = 0 | i / 30, a = i % 30;
    let c = r - s;
    if (0 >= c) return l.__rightShiftByMaximum(o);
    let u = !1;
    if (o) {
      if ((t.__digit(s) & (1 << a) - 1) != 0) u = !0;
      else for (let d = 0; d < s; d++) if (t.__digit(d) !== 0) {
        u = !0;
        break;
      }
    }
    u && a === 0 && ~t.__digit(r - 1) == 0 && c++;
    let m = new l(c, o);
    if (a === 0) {
      m.__setDigit(c - 1, 0);
      for (let d = s; d < r; d++) m.__setDigit(d - s, t.__digit(d));
    } else {
      let d = t.__digit(s) >>> a;
      const f = r - s - 1;
      for (let g = 0; g < f; g++) {
        const y = t.__digit(g + s + 1);
        m.__setDigit(g, 1073741823 & y << 30 - a | d), d = y >>> a;
      }
      m.__setDigit(f, d);
    }
    return u && (m = l.__absoluteAddOne(m, !0, m)), m.__trim();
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
    for (let a = 0; a < i; a++) o.__setDigit(a, e.__digit(a));
    let s = e.__digit(i);
    if (t % 30 != 0) {
      const a = 32 - t % 30;
      s = s << a >>> a;
    }
    return o.__setDigit(i, s), o.__trim();
  }
  static __truncateAndSubFromPowerOfTwo(t, e, r) {
    var o = Math.min;
    const i = 0 | (t + 29) / 30, s = new l(i, r);
    let a = 0;
    const c = i - 1;
    let u = 0;
    for (const g = o(c, e.length); a < g; a++) {
      const y = 0 - e.__digit(a) - u;
      u = 1 & y >>> 30, s.__setDigit(a, 1073741823 & y);
    }
    for (; a < c; a++) s.__setDigit(a, 0 | 1073741823 & -u);
    let m = c < e.length ? e.__digit(c) : 0;
    const d = t % 30;
    let f;
    if (d == 0) f = 0 - m - u, f &= 1073741823;
    else {
      const g = 32 - d;
      m = m << g >>> g;
      const y = 1 << 32 - g;
      f = y - m - u, f &= y - 1;
    }
    return s.__setDigit(c, f), s.__trim();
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
const Nt = l.BigInt(0), $n = l.BigInt(1), so = l.BigInt(2), ys = l.BigInt(10), ps = l.BigInt(24), ws = l.BigInt(60), bs = l.BigInt(1e3), zn = l.BigInt(1e6), En = l.BigInt(1e9), ci = l.multiply(l.BigInt(3600), En), vs = l.multiply(ws, En), _e = l.multiply(ci, ps);
function re(n) {
  return typeof n == "bigint" ? l.BigInt(n.toString(10)) : n;
}
function ui(n) {
  return l.equal(l.remainder(n, so), Nt);
}
function Ce(n) {
  return l.lessThan(n, Nt) ? l.unaryMinus(n) : n;
}
function rr(n, t) {
  return l.lessThan(n, t) ? -1 : l.greaterThan(n, t) ? 1 : 0;
}
function gn(n, t) {
  return { quotient: l.divide(n, t), remainder: l.remainder(n, t) };
}
var ko, Oo;
const C = "slot-epochNanoSeconds", k = "slot-iso-date", z = "slot-iso-date-time", q = "slot-time", _ = "slot-calendar", li = "slot-date-brand", di = "slot-year-month-brand", hi = "slot-month-day-brand", j = "slot-time-zone", lt = "slot-years", dt = "slot-months", Mt = "slot-weeks", ht = "slot-days", mt = "slot-hours", ft = "slot-minutes", gt = "slot-seconds", yt = "slot-milliseconds", pt = "slot-microseconds", Ct = "slot-nanoseconds", mi = "date", fi = "ym", gi = "md", yi = "time", pi = "datetime", wi = "instant", Ie = "original", He = "timezone-canonical", zr = "timezone-original", yn = "calendar-id", bi = "locale", Ur = "options", vi = /* @__PURE__ */ new WeakMap(), Zr = /* @__PURE__ */ Symbol.for("@@Temporal__GetSlots");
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
    const i = e[o], s = Object.getOwnPropertyDescriptor(n, i);
    s.configurable && s.enumerable && (s.enumerable = !1, Object.defineProperty(n, i, s));
  }
  const r = Object.getOwnPropertyNames(n.prototype);
  for (let o = 0; o < r.length; o++) {
    const i = r[o], s = Object.getOwnPropertyDescriptor(n.prototype, i);
    s.configurable && s.enumerable && (s.enumerable = !1, Object.defineProperty(n.prototype, i, s));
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
  const s = r.toPrecision(Math.trunc(1 + Math.log10(r)));
  if (o === 0) return i * Number.parseInt(s + "0".repeat(t), 10);
  const a = s + o.toPrecision(Math.trunc(1 + Math.log10(o))).padStart(t, "0");
  return i * Number.parseInt(a, 10);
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
    this.totalNs = re(t), this.sec = l.toNumber(l.divide(this.totalNs, En)), this.subsec = l.toNumber(l.remainder(this.totalNs, En));
  }
  static validateNew(t, e) {
    if (l.greaterThan(Ce(t), Y.MAX)) throw new RangeError(`${e} of duration time units cannot exceed ${Y.MAX} s`);
    return new Y(t);
  }
  static fromEpochNsDiff(t, e) {
    const r = l.subtract(re(t), re(e));
    return new Y(r);
  }
  static fromComponents(t, e, r, o, i, s) {
    const a = l.add(l.add(l.add(l.add(l.add(l.BigInt(s), l.multiply(l.BigInt(i), bs)), l.multiply(l.BigInt(o), zn)), l.multiply(l.BigInt(r), En)), l.multiply(l.BigInt(e), vs)), l.multiply(l.BigInt(t), ci));
    return Y.validateNew(a, "total");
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
    const { quotient: e, remainder: r } = gn(this.totalNs, l.BigInt(t));
    return { quotient: l.toNumber(e), remainder: new Y(r) };
  }
  fdiv(t) {
    const e = re(t), r = l.BigInt(e);
    let { quotient: o, remainder: i } = gn(this.totalNs, r);
    const s = [];
    let a;
    const c = (l.lessThan(this.totalNs, Nt) ? -1 : 1) * Math.sign(l.toNumber(e));
    for (; !l.equal(i, Nt) && s.length < 50; ) i = l.multiply(i, ys), { quotient: a, remainder: i } = gn(i, r), s.push(Math.abs(l.toNumber(a)));
    return c * +(Ce(o).toString() + "." + s.join(""));
  }
  isZero() {
    return l.equal(this.totalNs, Nt);
  }
  round(t, e) {
    const r = re(t);
    if (l.equal(r, $n)) return this;
    const { quotient: o, remainder: i } = gn(this.totalNs, r), s = l.lessThan(this.totalNs, Nt) ? "negative" : "positive", a = l.multiply(Ce(o), r), c = l.add(a, r), u = rr(Ce(l.multiply(i, so)), r), m = pr(e, s), d = l.equal(Ce(this.totalNs), a) ? a : wr(a, c, u, ui(o), m), f = s === "positive" ? d : l.unaryMinus(d);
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
const $o = /[A-Za-z._][A-Za-z._0-9+-]*/, Un = new RegExp(`(?:${/(?:[+-](?:[01][0-9]|2[0-3])(?::?[0-5][0-9])?)/.source}|(?:${$o.source})(?:\\/(?:${$o.source}))*)`), _i = /(?:[+-]\d{6}|\d{4})/, or = /(?:0[1-9]|1[0-2])/, Wr = /(?:0[1-9]|[12]\d|3[01])/, _s = new RegExp(`(${_i.source})(?:-(${or.source})-(${Wr.source})|(${or.source})(${Wr.source}))`), Di = /(\d{2})(?::(\d{2})(?::(\d{2})(?:[.,](\d{1,9}))?)?|(\d{2})(?:(\d{2})(?:[.,](\d{1,9}))?)?)?/, Ei = /((?:[+-])(?:[01][0-9]|2[0-3])(?::?(?:[0-5][0-9])(?::?(?:[0-5][0-9])(?:[.,](?:\d{1,9}))?)?)?)/, Ti = new RegExp(`([zZ])|${Ei.source}?`), Ke = /\[(!)?([a-z_][a-z0-9_-]*)=([A-Za-z0-9]+(?:-[A-Za-z0-9]+)*)\]/g, Ds = new RegExp([`^${_s.source}`, `(?:(?:[tT]|\\s+)${Di.source}(?:${Ti.source})?)?`, `(?:\\[!?(${Un.source})\\])?`, `((?:${Ke.source})*)$`].join("")), Es = new RegExp([`^[tT]?${Di.source}`, `(?:${Ti.source})?`, `(?:\\[!?${Un.source}\\])?`, `((?:${Ke.source})*)$`].join("")), Ts = new RegExp(`^(${_i.source})-?(${or.source})(?:\\[!?${Un.source}\\])?((?:${Ke.source})*)$`), Ms = new RegExp(`^(?:--)?(${or.source})-?(${Wr.source})(?:\\[!?${Un.source}\\])?((?:${Ke.source})*)$`), Yr = /(\d+)(?:[.,](\d{1,9}))?/, Cs = new RegExp(`(?:${Yr.source}H)?(?:${Yr.source}M)?(?:${Yr.source}S)?`), ks = new RegExp(`^([+-])?P${/(?:(\d+)Y)?(?:(\d+)M)?(?:(\d+)W)?(?:(\d+)D)?/.source}(?:T(?!$)${Cs.source})?$`, "i"), De = 864e5, ir = 1e6 * De, Os = 6e10, Mi = 1e8 * De, Qe = Kt(Mi), xn = l.unaryMinus(Qe), $s = l.add(l.subtract(xn, _e), $n), xs = l.subtract(l.add(Qe, _e), $n), Rs = 146097 * De, xo = -271821, Ro = 275760, Tn = Date.UTC(1847, 0, 1), Ys = ["iso8601", "hebrew", "islamic", "islamic-umalqura", "islamic-tbla", "islamic-civil", "islamic-rgsa", "islamicc", "persian", "ethiopic", "ethioaa", "ethiopic-amete-alem", "coptic", "chinese", "dangi", "roc", "indian", "buddhist", "japanese", "gregory"], Ns = /* @__PURE__ */ new Set(["ACT", "AET", "AGT", "ART", "AST", "BET", "BST", "CAT", "CNT", "CST", "CTT", "EAT", "ECT", "IET", "IST", "JST", "MIT", "NET", "NST", "PLT", "PNT", "PRT", "PST", "SST", "VST"]);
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
function Rn(n, t) {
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
const Gr = ["era", "eraYear", "year", "month", "monthCode", "day", "hour", "minute", "second", "millisecond", "microsecond", "nanosecond", "offset", "timeZone"], Ls = { era: vr, eraYear: O, year: O, month: Yo, monthCode: function(n) {
  const t = V(Sr(n));
  if (t.length < 3 || t.length > 4 || t[0] !== "M" || "0123456789".indexOf(t[1]) === -1 || "0123456789".indexOf(t[2]) === -1 || t[1] + t[2] === "00" && t[3] !== "L" || t[3] !== "L" && t[3] !== void 0) throw new RangeError(`bad month code ${t}; must match M01-M99 or M00L-M99L`);
  return t;
}, day: Yo, hour: O, minute: O, second: O, millisecond: O, microsecond: O, nanosecond: O, offset: function(n) {
  const t = V(Sr(n));
  return cn(t), t;
}, timeZone: vt }, js = { hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }, Be = [["years", "year", "date"], ["months", "month", "date"], ["weeks", "week", "date"], ["days", "day", "date"], ["hours", "hour", "time"], ["minutes", "minute", "time"], ["seconds", "second", "time"], ["milliseconds", "millisecond", "time"], ["microseconds", "microsecond", "time"], ["nanoseconds", "nanosecond", "time"]], No = Object.fromEntries(Be.map(((n) => [n[0], n[1]]))), Is = Object.fromEntries(Be.map((([n, t]) => [t, n]))), Mn = Be.map((([, n]) => n)), Je = { day: ir, hour: 36e11, minute: 6e10, second: 1e9, millisecond: 1e6, microsecond: 1e3, nanosecond: 1 }, sr = ["days", "hours", "microseconds", "milliseconds", "minutes", "months", "nanoseconds", "seconds", "weeks", "years"], As = Intl.DateTimeFormat, Lo = /* @__PURE__ */ new Map();
function Ci(n) {
  const t = In(n);
  let e = Lo.get(t);
  return e === void 0 && (e = new As("en-us", { timeZone: t, hour12: !1, era: "short", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric" }), Lo.set(t, e)), e;
}
function J(n) {
  return Dt(n, C) && !Dt(n, j, _);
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
function A(n) {
  return Dt(n, z);
}
function tt(n) {
  return Dt(n, di);
}
function Yt(n) {
  return Dt(n, hi);
}
function R(n) {
  return Dt(n, C, j, _);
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
function Zn(n, t) {
  return t === "never" || t === "auto" && n === "iso8601" ? "" : `[${t === "critical" ? "!" : ""}u-ca=${n}]`;
}
function _r(n) {
  let t, e, r = !1;
  for (Ke.lastIndex = 0; e = Ke.exec(n); ) {
    const { 1: o, 2: i, 3: s } = e;
    if (i === "u-ca") {
      if (t === void 0) t = s, r = o === "!";
      else if (o === "!" || r) throw new RangeError(`Invalid annotations in ${n}: more than one u-ca present with critical flag`);
    } else if (o === "!") throw new RangeError(`Unrecognized annotation: !${i}=${s}`);
  }
  return t;
}
function ee(n) {
  const t = Ds.exec(n);
  if (!t) throw new RangeError(`invalid RFC 9557 string: ${n}`);
  const e = _r(t[16]);
  let r = t[1];
  if (r === "-000000") throw new RangeError(`invalid RFC 9557 string: ${n}`);
  const o = +r, i = +(t[2] ?? t[4] ?? 1), s = +(t[3] ?? t[5] ?? 1), a = t[6] !== void 0, c = +(t[6] ?? 0), u = +(t[7] ?? t[10] ?? 0);
  let m = +(t[8] ?? t[11] ?? 0);
  m === 60 && (m = 59);
  const d = (t[9] ?? t[12] ?? "") + "000000000", f = +d.slice(0, 3), g = +d.slice(3, 6), y = +d.slice(6, 9);
  let p, w = !1;
  t[13] ? (p = void 0, w = !0) : t[14] && (p = t[14]);
  const v = t[15];
  return mo(o, i, s, c, u, m, f, g, y), { year: o, month: i, day: s, time: a ? { hour: c, minute: u, second: m, millisecond: f, microsecond: g, nanosecond: y } : "start-of-day", tzAnnotation: v, offset: p, z: w, calendar: e };
}
function ki(n) {
  const t = Es.exec(n);
  let e, r, o, i, s, a, c;
  if (t) {
    c = _r(t[10]), e = +(t[1] ?? 0), r = +(t[2] ?? t[5] ?? 0), o = +(t[3] ?? t[6] ?? 0), o === 60 && (o = 59);
    const u = (t[4] ?? t[7] ?? "") + "000000000";
    if (i = +u.slice(0, 3), s = +u.slice(3, 6), a = +u.slice(6, 9), t[8]) throw new RangeError("Z designator not supported for PlainTime");
  } else {
    let u, m;
    if ({ time: u, z: m, calendar: c } = ee(n), u === "start-of-day") throw new RangeError(`time is missing in string: ${n}`);
    if (m) throw new RangeError("Z designator not supported for PlainTime");
    ({ hour: e, minute: r, second: o, millisecond: i, microsecond: s, nanosecond: a } = u);
  }
  if (Mr(e, r, o, i, s, a), /[tT ][0-9][0-9]/.test(n)) return { hour: e, minute: r, second: o, millisecond: i, microsecond: s, nanosecond: a, calendar: c };
  try {
    const { month: u, day: m } = co(n);
    Re(1972, u, m);
  } catch {
    try {
      const { year: u, month: m } = ao(n);
      Re(u, m, 1);
    } catch {
      return { hour: e, minute: r, second: o, millisecond: i, microsecond: s, nanosecond: a, calendar: c };
    }
  }
  throw new RangeError(`invalid RFC 9557 time-only string ${n}; may need a T prefix`);
}
function ao(n) {
  const t = Ts.exec(n);
  let e, r, o, i;
  if (t) {
    o = _r(t[3]);
    let s = t[1];
    if (s === "-000000") throw new RangeError(`invalid RFC 9557 string: ${n}`);
    if (e = +s, r = +t[2], i = 1, o !== void 0 && o !== "iso8601") throw new RangeError("YYYY-MM format is only valid with iso8601 calendar");
  } else {
    let s;
    if ({ year: e, month: r, calendar: o, day: i, z: s } = ee(n), s) throw new RangeError("Z designator not supported for PlainYearMonth");
  }
  return { year: e, month: r, calendar: o, referenceISODay: i };
}
function co(n) {
  const t = Ms.exec(n);
  let e, r, o, i;
  if (t) {
    if (o = _r(t[3]), e = +t[1], r = +t[2], o !== void 0 && o !== "iso8601") throw new RangeError("MM-DD format is only valid with iso8601 calendar");
  } else {
    let s;
    if ({ month: e, day: r, calendar: o, year: i, z: s } = ee(n), s) throw new RangeError("Z designator not supported for PlainMonthDay");
  }
  return { month: e, day: r, calendar: o, referenceISOYear: i };
}
const Oi = new RegExp(`^${Un.source}$`, "i"), $i = new RegExp(`^${/([+-])([01][0-9]|2[0-3])(?::?([0-5][0-9])?)?/.source}$`);
function xi(n) {
  const t = zs.test(n) ? "Seconds not allowed in offset time zone" : "Invalid time zone";
  throw new RangeError(`${t}: ${n}`);
}
function ve(n) {
  return Oi.test(n) || xi(n), $i.test(n) ? { offsetMinutes: cn(n) / 6e10 } : { tzName: n };
}
function Cn(n, t, e, r) {
  let o = n, i = t, s = e;
  switch (r) {
    case "reject":
      Re(o, i, s);
      break;
    case "constrain":
      ({ year: o, month: i, day: s } = Gi(o, i, s));
  }
  return { year: o, month: i, day: s };
}
function Dr(n, t, e, r, o, i, s) {
  let a = n, c = t, u = e, m = r, d = o, f = i;
  switch (s) {
    case "reject":
      Mr(a, c, u, m, d, f);
      break;
    case "constrain":
      a = wt(a, 0, 23), c = wt(c, 0, 59), u = wt(u, 0, 59), m = wt(m, 0, 999), d = wt(d, 0, 999), f = wt(f, 0, 999);
  }
  return { hour: a, minute: c, second: u, millisecond: m, microsecond: d, nanosecond: f };
}
function Ri(n) {
  if (!H(n)) throw new TypeError("invalid duration-like");
  const t = { years: void 0, months: void 0, weeks: void 0, days: void 0, hours: void 0, minutes: void 0, seconds: void 0, milliseconds: void 0, microseconds: void 0, nanoseconds: void 0 };
  let e = !1;
  for (let r = 0; r < sr.length; r++) {
    const o = sr[r], i = n[o];
    i !== void 0 && (e = !0, t[o] = qt(i));
  }
  if (!e) throw new TypeError("invalid duration-like");
  return t;
}
function ot({ years: n, months: t, weeks: e, days: r }, o, i, s) {
  return { years: n, months: s ?? t, weeks: i ?? e, days: o ?? r };
}
function L(n, t) {
  return { isoDate: n, time: t };
}
function N(n) {
  return le(n, "overflow", ["constrain", "reject"], "constrain");
}
function kn(n) {
  return le(n, "disambiguation", ["compatible", "earlier", "later", "reject"], "compatible");
}
function Ht(n, t) {
  return le(n, "roundingMode", ["ceil", "floor", "expand", "trunc", "halfCeil", "halfFloor", "halfExpand", "halfTrunc", "halfEven"], t);
}
function nr(n, t) {
  return le(n, "offset", ["prefer", "use", "ignore", "reject"], t);
}
function Fn(n) {
  return le(n, "calendarName", ["auto", "always", "never", "critical"], "auto");
}
function sn(n) {
  let t = n.roundingIncrement;
  if (t === void 0) return 1;
  const e = O(t);
  if (e < 1 || e > 1e9) throw new RangeError(`roundingIncrement must be at least 1 and at most 1e9, not ${t}`);
  return e;
}
function an(n, t, e) {
  const r = e ? t : t - 1;
  if (n > r) throw new RangeError(`roundingIncrement must be at least 1 and less than ${r}, not ${n}`);
  if (t % n != 0) throw new RangeError(`Rounding increment must divide evenly into ${t}`);
}
function qn(n) {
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
function Hn(n, t) {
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
    const m = Be[u], d = m[1], f = m[2];
    e !== "datetime" && e !== f || i.push(d);
  }
  i = i.concat(o);
  let s = r;
  s === he ? s = void 0 : s !== void 0 && i.push(s);
  let a = [];
  a = a.concat(i);
  for (let u = 0; u < i.length; u++) {
    const m = i[u], d = Is[m];
    d !== void 0 && a.push(d);
  }
  let c = le(n, t, a, s);
  if (c === void 0 && r === he) throw new RangeError(`${t} is required`);
  return c && c in No ? No[c] : c;
}
function Nr(n) {
  const t = n.relativeTo;
  if (t === void 0) return {};
  let e, r, o, i, s, a = "option", c = !1;
  if (H(t)) {
    if (R(t)) return { zonedRelativeTo: t };
    if (F(t)) return { plainRelativeTo: t };
    if (A(t)) return { plainRelativeTo: bt(h(t, z).isoDate, h(t, _)) };
    o = Xn(t);
    const u = It(o, t, ["year", "month", "monthCode", "day"], ["hour", "minute", "second", "millisecond", "microsecond", "nanosecond", "offset", "timeZone"], []);
    ({ isoDate: e, time: r } = Sn(o, u, "constrain")), { offset: s, timeZone: i } = u, s === void 0 && (a = "wall");
  } else {
    let u, m, d, f, g;
    if ({ year: d, month: f, day: g, time: r, calendar: o, tzAnnotation: u, offset: s, z: m } = ee(V(t)), u) i = vt(u), m ? a = "exact" : s || (a = "wall"), c = !0;
    else if (m) throw new RangeError("Z designator not supported for PlainDate relativeTo; either remove the Z or add a bracketed time zone");
    o || (o = "iso8601"), o = Et(o), e = { year: d, month: f, day: g };
  }
  return i === void 0 ? { plainRelativeTo: bt(e, o) } : { zonedRelativeTo: rt(ar(e, r, a, a === "option" ? cn(s) : 0, i, "compatible", "reject", c), i, o) };
}
function oe(n) {
  return h(n, lt) !== 0 ? "year" : h(n, dt) !== 0 ? "month" : h(n, Mt) !== 0 ? "week" : h(n, ht) !== 0 ? "day" : h(n, mt) !== 0 ? "hour" : h(n, ft) !== 0 ? "minute" : h(n, gt) !== 0 ? "second" : h(n, yt) !== 0 ? "millisecond" : h(n, pt) !== 0 ? "microsecond" : "nanosecond";
}
function ce(n, t) {
  return Mn.indexOf(n) > Mn.indexOf(t) ? t : n;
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
function Wn(n) {
  return nt("%calendarImpl%")(h(n, _));
}
function _t(n, t, e = "date") {
  const r = /* @__PURE__ */ Object.create(null), o = Te(n).isoToDate(t, { year: !0, monthCode: !0, day: !0 });
  return r.monthCode = o.monthCode, e !== "month-day" && e !== "date" || (r.day = o.day), e !== "year-month" && e !== "date" || (r.year = o.year), r;
}
function It(n, t, e, r, o) {
  const i = Te(n).extraFields(e), s = e.concat(r, i), a = /* @__PURE__ */ Object.create(null);
  let c = !1;
  s.sort();
  for (let u = 0; u < s.length; u++) {
    const m = s[u], d = t[m];
    if (d !== void 0) c = !0, a[m] = (0, Ls[m])(d);
    else if (o !== "partial") {
      if (o.includes(m)) throw new TypeError(`required property '${m}' missing or undefined`);
      a[m] = js[m];
    }
  }
  if (o === "partial" && !c) throw new TypeError("no supported properties found");
  return a;
}
function Vr(n, t = "complete") {
  const e = ["hour", "microsecond", "millisecond", "minute", "nanosecond", "second"];
  let r = !1;
  const o = /* @__PURE__ */ Object.create(null);
  for (let i = 0; i < e.length; i++) {
    const s = e[i], a = n[s];
    a !== void 0 ? (o[s] = O(a), r = !0) : t === "complete" && (o[s] = 0);
  }
  if (!r) throw new TypeError("invalid time-like");
  return o;
}
function pn(n, t) {
  if (H(n)) {
    if (F(n)) return N(T(t)), bt(h(n, k), h(n, _));
    if (R(n)) {
      const c = Zt(h(n, j), h(n, C));
      return N(T(t)), bt(c.isoDate, h(n, _));
    }
    if (A(n)) return N(T(t)), bt(h(n, z).isoDate, h(n, _));
    const a = Xn(n);
    return bt(Ee(a, It(a, n, ["year", "month", "monthCode", "day"], [], []), N(T(t))), a);
  }
  let { year: e, month: r, day: o, calendar: i, z: s } = ee(V(n));
  if (s) throw new RangeError("Z designator not supported for PlainDate");
  return i || (i = "iso8601"), i = Et(i), N(T(t)), bt({ year: e, month: r, day: o }, i);
}
function Sn(n, t, e) {
  return L(Ee(n, t, e), Dr(t.hour, t.minute, t.second, t.millisecond, t.microsecond, t.nanosecond, e));
}
function wn(n, t) {
  let e, r, o;
  if (H(n)) {
    if (A(n)) return N(T(t)), At(h(n, z), h(n, _));
    if (R(n)) {
      const a = Zt(h(n, j), h(n, C));
      return N(T(t)), At(a, h(n, _));
    }
    if (F(n)) return N(T(t)), At(L(h(n, k), { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }), h(n, _));
    o = Xn(n);
    const i = It(o, n, ["year", "month", "monthCode", "day"], ["hour", "minute", "second", "millisecond", "microsecond", "nanosecond"], []), s = N(T(t));
    ({ isoDate: e, time: r } = Sn(o, i, s));
  } else {
    let i, s, a, c;
    if ({ year: s, month: a, day: c, time: r, calendar: o, z: i } = ee(V(n)), i) throw new RangeError("Z designator not supported for PlainDateTime");
    r === "start-of-day" && (r = { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }), mo(s, a, c, r.hour, r.minute, r.second, r.millisecond, r.microsecond, r.nanosecond), o || (o = "iso8601"), o = Et(o), N(T(t)), e = { year: s, month: a, day: c };
  }
  return At(L(e, r), o);
}
function Ut(n) {
  const t = nt("%Temporal.Duration%");
  if (Z(n)) return new t(h(n, lt), h(n, dt), h(n, Mt), h(n, ht), h(n, mt), h(n, ft), h(n, gt), h(n, yt), h(n, pt), h(n, Ct));
  if (!H(n)) return (function(o) {
    const { years: i, months: s, weeks: a, days: c, hours: u, minutes: m, seconds: d, milliseconds: f, microseconds: g, nanoseconds: y } = (function(p) {
      const w = ks.exec(p);
      if (!w) throw new RangeError(`invalid duration: ${p}`);
      if (w.every(((ms, fs) => fs < 2 || ms === void 0))) throw new RangeError(`invalid duration: ${p}`);
      const v = w[1] === "-" ? -1 : 1, E = w[2] === void 0 ? 0 : O(w[2]) * v, D = w[3] === void 0 ? 0 : O(w[3]) * v, M = w[4] === void 0 ? 0 : O(w[4]) * v, $ = w[5] === void 0 ? 0 : O(w[5]) * v, S = w[6] === void 0 ? 0 : O(w[6]) * v, Q = w[7], G = w[8], U = w[9], Tt = w[10], B = w[11];
      let P = 0, st = 0, Rt = 0;
      if (Q !== void 0) {
        if (G ?? U ?? Tt ?? B) throw new RangeError("only the smallest unit can be fractional");
        Rt = 3600 * O((Q + "000000000").slice(0, 9)) * v;
      } else if (P = G === void 0 ? 0 : O(G) * v, U !== void 0) {
        if (Tt ?? B) throw new RangeError("only the smallest unit can be fractional");
        Rt = 60 * O((U + "000000000").slice(0, 9)) * v;
      } else st = Tt === void 0 ? 0 : O(Tt) * v, B !== void 0 && (Rt = O((B + "000000000").slice(0, 9)) * v);
      const ge = Rt % 1e3, ze = Math.trunc(Rt / 1e3) % 1e3, Ue = Math.trunc(Rt / 1e6) % 1e3;
      return st += Math.trunc(Rt / 1e9) % 60, P += Math.trunc(Rt / 6e10), Cr(E, D, M, $, S, P, st, Ue, ze, ge), { years: E, months: D, weeks: M, days: $, hours: S, minutes: P, seconds: st, milliseconds: Ue, microseconds: ze, nanoseconds: ge };
    })(o);
    return new (nt("%Temporal.Duration%"))(i, s, a, c, u, m, d, f, g, y);
  })(V(n));
  const e = { years: 0, months: 0, weeks: 0, days: 0, hours: 0, minutes: 0, seconds: 0, milliseconds: 0, microseconds: 0, nanoseconds: 0 };
  let r = Ri(n);
  for (let o = 0; o < sr.length; o++) {
    const i = sr[o], s = r[i];
    s !== void 0 && (e[i] = s);
  }
  return new t(e.years, e.months, e.weeks, e.days, e.hours, e.minutes, e.seconds, e.milliseconds, e.microseconds, e.nanoseconds);
}
function bn(n) {
  let t;
  if (H(n)) {
    if (J(n) || R(n)) return Vt(h(n, C));
    t = Sr(n);
  } else t = n;
  const { year: e, month: r, day: o, time: i, offset: s, z: a } = (function(p) {
    const w = ee(p);
    if (!w.z && !w.offset) throw new RangeError("Temporal.Instant requires a time zone offset");
    return w;
  })(V(t)), { hour: c = 0, minute: u = 0, second: m = 0, millisecond: d = 0, microsecond: f = 0, nanosecond: g = 0 } = i === "start-of-day" ? {} : i, y = jn(e, r, o, c, u, m, d, f, g - (a ? 0 : cn(s)));
  return Xe(y.isoDate), Vt(et(y));
}
function jo(n, t) {
  if (H(n)) {
    if (Yt(n)) return N(T(t)), Ge(h(n, k), h(n, _));
    let a;
    return Dt(n, _) ? a = h(n, _) : (a = n.calendar, a === void 0 && (a = "iso8601"), a = Vn(a)), Ge(cr(a, It(a, n, ["year", "month", "monthCode", "day"], [], []), N(T(t))), a);
  }
  let { month: e, day: r, referenceISOYear: o, calendar: i } = co(V(n));
  if (i === void 0 && (i = "iso8601"), i = Et(i), N(T(t)), i === "iso8601") return Ge({ year: 1972, month: e, day: r }, i);
  let s = { year: o, month: e, day: r };
  return Ae(s), s = cr(i, _t(i, s, "month-day"), "constrain"), Ge(s, i);
}
function we(n, t) {
  let e;
  if (H(n)) {
    if (W(n)) return N(T(t)), se(h(n, q));
    if (A(n)) return N(T(t)), se(h(n, z).time);
    if (R(n)) {
      const u = Zt(h(n, j), h(n, C));
      return N(T(t)), se(u.time);
    }
    const { hour: r, minute: o, second: i, millisecond: s, microsecond: a, nanosecond: c } = Vr(n);
    e = Dr(r, o, i, s, a, c, N(T(t)));
  } else e = ki(V(n)), N(T(t));
  return se(e);
}
function Yi(n) {
  return n === void 0 ? { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 } : h(we(n), q);
}
function vn(n, t) {
  if (H(n)) {
    if (tt(n)) return N(T(t)), Ve(h(n, k), h(n, _));
    const a = Xn(n);
    return Ve(Yn(a, It(a, n, ["year", "month", "monthCode"], [], []), N(T(t))), a);
  }
  let { year: e, month: r, referenceISODay: o, calendar: i } = ao(V(n));
  i === void 0 && (i = "iso8601"), i = Et(i), N(T(t));
  let s = { year: e, month: r, day: o };
  return fo(s), s = Yn(i, _t(i, s, "year-month"), "constrain"), Ve(s, i);
}
function ar(n, t, e, r, o, i, s, a) {
  if (t === "start-of-day") return ye(o, n);
  const c = L(n, t);
  if (e === "wall" || s === "ignore") return it(o, c, i);
  if (e === "exact" || s === "use") {
    const d = jn(n.year, n.month, n.day, t.hour, t.minute, t.second, t.millisecond, t.microsecond, t.nanosecond - r);
    Xe(d.isoDate);
    const f = et(d);
    return Jt(f), f;
  }
  Xe(n);
  const u = et(c), m = Nn(o, c);
  for (let d = 0; d < m.length; d++) {
    const f = m[d], g = l.toNumber(l.subtract(u, f)), y = be(g, 6e10, "halfExpand");
    if (g === r || a && y === r) return f;
  }
  if (s === "reject") {
    const d = Xr(r), f = Ln(c, "iso8601", "auto");
    throw new RangeError(`Offset ${d} is invalid for ${f} in ${o}`);
  }
  return Zi(m, o, c, i);
}
function _n(n, t) {
  let e, r, o, i, s, a, c, u = !1, m = "option";
  if (H(n)) {
    if (R(n)) {
      const p = T(t);
      return kn(p), nr(p, "reject"), N(p), rt(h(n, C), h(n, j), h(n, _));
    }
    s = Xn(n);
    const f = It(s, n, ["year", "month", "monthCode", "day"], ["hour", "minute", "second", "millisecond", "microsecond", "nanosecond", "offset", "timeZone"], ["timeZone"]);
    ({ offset: i, timeZone: o } = f), i === void 0 && (m = "wall");
    const g = T(t);
    a = kn(g), c = nr(g, "reject");
    const y = N(g);
    ({ isoDate: e, time: r } = Sn(s, f, y));
  } else {
    let f, g, y, p, w;
    ({ year: y, month: p, day: w, time: r, tzAnnotation: f, offset: i, z: g, calendar: s } = (function(E) {
      const D = ee(E);
      if (!D.tzAnnotation) throw new RangeError("Temporal.ZonedDateTime requires a time zone ID in brackets");
      return D;
    })(V(n))), o = vt(f), g ? m = "exact" : i || (m = "wall"), s || (s = "iso8601"), s = Et(s), u = !0;
    const v = T(t);
    a = kn(v), c = nr(v, "reject"), N(v), e = { year: y, month: p, day: w };
  }
  let d = 0;
  return m === "option" && (d = cn(i)), rt(ar(e, r, m, d, o, a, c, u), o, s);
}
function Ni(n, t, e) {
  Ae(t), me(n), x(n, k, t), x(n, _, e), x(n, li, !0);
}
function bt(n, t) {
  const e = nt("%Temporal.PlainDate%"), r = Object.create(e.prototype);
  return Ni(r, n, t), r;
}
function Li(n, t, e) {
  Ye(t), me(n), x(n, z, t), x(n, _, e);
}
function At(n, t) {
  const e = nt("%Temporal.PlainDateTime%"), r = Object.create(e.prototype);
  return Li(r, n, t), r;
}
function ji(n, t, e) {
  Ae(t), me(n), x(n, k, t), x(n, _, e), x(n, hi, !0);
}
function Ge(n, t) {
  const e = nt("%Temporal.PlainMonthDay%"), r = Object.create(e.prototype);
  return ji(r, n, t), r;
}
function Ii(n, t) {
  me(n), x(n, q, t);
}
function se(n) {
  const t = nt("%Temporal.PlainTime%"), e = Object.create(t.prototype);
  return Ii(e, n), e;
}
function Ai(n, t, e) {
  fo(t), me(n), x(n, k, t), x(n, _, e), x(n, di, !0);
}
function Ve(n, t) {
  const e = nt("%Temporal.PlainYearMonth%"), r = Object.create(e.prototype);
  return Ai(r, n, t), r;
}
function Pi(n, t) {
  Jt(t), me(n), x(n, C, t);
}
function Vt(n) {
  const t = nt("%Temporal.Instant%"), e = Object.create(t.prototype);
  return Pi(e, n), e;
}
function zi(n, t, e, r) {
  Jt(t), me(n), x(n, C, t), x(n, j, e), x(n, _, r);
}
function rt(n, t, e = "iso8601") {
  const r = nt("%Temporal.ZonedDateTime%"), o = Object.create(r.prototype);
  return zi(o, n, t, e), o;
}
function Io(n) {
  return Gr.filter(((t) => n[t] !== void 0));
}
function xe(n, t, e) {
  const r = Io(e), o = Te(n).fieldKeysToIgnore(r), i = /* @__PURE__ */ Object.create(null), s = Io(t);
  for (let a = 0; a < Gr.length; a++) {
    let c;
    const u = Gr[a];
    s.includes(u) && !o.includes(u) && (c = t[u]), r.includes(u) && (c = e[u]), c !== void 0 && (i[u] = c);
  }
  return i;
}
function Lt(n, t, e, r) {
  const o = Te(n).dateAdd(t, e, r);
  return Ae(o), o;
}
function Gn(n, t, e, r) {
  return Te(n).dateUntil(t, e, r);
}
function Vn(n) {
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
        ({ calendar: e } = ao(t));
      } catch {
        ({ calendar: e } = co(t));
      }
    }
  }
  return e || (e = "iso8601"), Et(e);
}
function Xn(n) {
  if (Dt(n, _)) return h(n, _);
  const { calendar: t } = n;
  return t === void 0 ? "iso8601" : Vn(t);
}
function Bt(n, t) {
  return Et(n) === Et(t);
}
function Ee(n, t, e) {
  const r = Te(n);
  r.resolveFields(t, "date");
  const o = r.dateToISO(t, e);
  return Ae(o), o;
}
function Yn(n, t, e) {
  const r = Te(n);
  r.resolveFields(t, "year-month"), t.day = 1;
  const o = r.dateToISO(t, e);
  return fo(o), o;
}
function cr(n, t, e) {
  const r = Te(n);
  r.resolveFields(t, "month-day");
  const o = r.monthDayToISOReferenceDate(t, e);
  return Ae(o), o;
}
function vt(n) {
  if (H(n) && R(n)) return h(n, j);
  const t = V(n);
  if (t === "UTC") return "UTC";
  const { tzName: e, offsetMinutes: r } = (function(i) {
    const { tzAnnotation: s, offset: a, z: c } = (function(u) {
      if (Oi.test(u)) return { tzAnnotation: u, offset: void 0, z: !1 };
      try {
        const { tzAnnotation: m, offset: d, z: f } = ee(u);
        if (f || m || d) return { tzAnnotation: m, offset: d, z: f };
      } catch {
      }
      xi(u);
    })(i);
    return s ? ve(s) : c ? ve("UTC") : a ? ve(a) : void 0;
  })(t);
  if (r !== void 0) return uo(r);
  const o = ur(e);
  if (!o) throw new RangeError(`Unrecognized time zone ${e}`);
  return o.identifier;
}
function Ui(n, t) {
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
function ae(n, t) {
  const e = ve(n).offsetMinutes;
  return e !== void 0 ? 6e10 * e : Kr(n, t);
}
function Xr(n) {
  const t = n < 0 ? "-" : "+", e = Math.abs(n), r = Math.floor(e / 36e11), o = Math.floor(e / 6e10) % 60, i = Math.floor(e / 1e9) % 60, s = e % 1e9;
  return `${t}${Er(r, o, i, s, i === 0 && s === 0 ? "minute" : "auto")}`;
}
function Zt(n, t) {
  const e = ae(n, t);
  let { isoDate: { year: r, month: o, day: i }, time: { hour: s, minute: a, second: c, millisecond: u, microsecond: m, nanosecond: d } } = Hi(t);
  return jn(r, o, i, s, a, c, u, m, d + e);
}
function it(n, t, e) {
  return Zi(Nn(n, t), n, t, e);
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
  const i = et(e), s = l.subtract(i, _e);
  Jt(s);
  const a = ae(t, s), c = l.add(i, _e);
  Jt(c);
  const u = ae(t, c) - a;
  switch (r) {
    case "earlier": {
      const m = Y.fromComponents(0, 0, 0, 0, 0, -u), d = tn(e.time, m);
      return Nn(t, L($t(e.isoDate.year, e.isoDate.month, e.isoDate.day + d.deltaDays), d))[0];
    }
    case "compatible":
    case "later": {
      const m = Y.fromComponents(0, 0, 0, 0, 0, u), d = tn(e.time, m), f = Nn(t, L($t(e.isoDate.year, e.isoDate.month, e.isoDate.day + d.deltaDays), d));
      return f[f.length - 1];
    }
  }
}
function Nn(n, t) {
  if (n === "UTC") return Xe(t.isoDate), [et(t)];
  const e = ve(n).offsetMinutes;
  if (e !== void 0) {
    const r = jn(t.isoDate.year, t.isoDate.month, t.isoDate.day, t.time.hour, t.time.minute - e, t.time.second, t.time.millisecond, t.time.microsecond, t.time.nanosecond);
    Xe(r.isoDate);
    const o = et(r);
    return Jt(o), [o];
  }
  return Xe(t.isoDate), (function(r, o) {
    let i = et(o), s = l.subtract(i, _e);
    l.lessThan(s, xn) && (s = i);
    let a = l.add(i, _e);
    l.greaterThan(a, Qe) && (a = i);
    const c = Kr(r, s), u = Kr(r, a);
    return (c === u ? [c] : [c, u]).map(((d) => {
      const f = l.subtract(i, l.BigInt(d)), g = (function(y, p) {
        const { epochMilliseconds: w, time: { millisecond: v, microsecond: E, nanosecond: D } } = Hi(p), { year: M, month: $, day: S, hour: Q, minute: G, second: U } = Wi(y, w);
        return jn(M, $, S, Q, G, U, v, E, D);
      })(r, f);
      if (en(o, g) === 0) return Jt(f), f;
    })).filter(((d) => d !== void 0));
  })(n, t);
}
function ye(n, t) {
  const e = L(t, { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }), r = Nn(n, e);
  if (r.length) return r[0];
  const o = et(e), i = l.subtract(o, _e);
  return Jt(i), ho(n, i);
}
function Kn(n) {
  let t;
  return t = n < 0 || n > 9999 ? (n < 0 ? "-" : "+") + Rn(Math.abs(n), 6) : Rn(n, 4), t;
}
function jt(n) {
  return Rn(n, 2);
}
function Fi(n, t) {
  let e;
  if (t === "auto") {
    if (n === 0) return "";
    e = Rn(n, 9).replace(/0+$/, "");
  } else {
    if (t === 0) return "";
    e = Rn(n, 9).slice(0, t);
  }
  return `.${e}`;
}
function Er(n, t, e, r, o) {
  let i = `${jt(n)}:${jt(t)}`;
  return o === "minute" || (i += `:${jt(e)}`, i += Fi(r, o)), i;
}
function Ao(n, t, e) {
  let r = t;
  r === void 0 && (r = "UTC");
  const o = h(n, C), i = Ln(Zt(r, o), "iso8601", e, "never");
  let s = "Z";
  return t !== void 0 && (s = qi(ae(r, o))), `${i}${s}`;
}
function er(n, t) {
  const e = h(n, lt), r = h(n, dt), o = h(n, Mt), i = h(n, ht), s = h(n, mt), a = h(n, ft), c = dr(n);
  let u = "";
  e !== 0 && (u += `${Math.abs(e)}Y`), r !== 0 && (u += `${Math.abs(r)}M`), o !== 0 && (u += `${Math.abs(o)}W`), i !== 0 && (u += `${Math.abs(i)}D`);
  let m = "";
  s !== 0 && (m += `${Math.abs(s)}H`), a !== 0 && (m += `${Math.abs(a)}M`);
  const d = Y.fromComponents(0, 0, h(n, gt), h(n, yt), h(n, pt), h(n, Ct));
  d.isZero() && !["second", "millisecond", "microsecond", "nanosecond"].includes(oe(n)) && t === "auto" || (m += `${Math.abs(d.sec)}${Fi(Math.abs(d.subsec), t)}S`);
  let f = `${c < 0 ? "-" : ""}P${u}`;
  return m && (f = `${f}T${m}`), f;
}
function Po(n, t = "auto") {
  const { year: e, month: r, day: o } = h(n, k);
  return `${Kn(e)}-${jt(r)}-${jt(o)}${Zn(h(n, _), t)}`;
}
function zo({ hour: n, minute: t, second: e, millisecond: r, microsecond: o, nanosecond: i }, s) {
  return Er(n, t, e, 1e6 * r + 1e3 * o + i, s);
}
function Ln(n, t, e, r = "auto") {
  const { isoDate: { year: o, month: i, day: s }, time: { hour: a, minute: c, second: u, millisecond: m, microsecond: d, nanosecond: f } } = n;
  return `${Kn(o)}-${jt(i)}-${jt(s)}T${Er(a, c, u, 1e6 * m + 1e3 * d + f, e)}${Zn(t, r)}`;
}
function Uo(n, t = "auto") {
  const { year: e, month: r, day: o } = h(n, k);
  let i = `${jt(r)}-${jt(o)}`;
  const s = h(n, _);
  t !== "always" && t !== "critical" && s === "iso8601" || (i = `${Kn(e)}-${i}`);
  const a = Zn(s, t);
  return a && (i += a), i;
}
function Zo(n, t = "auto") {
  const { year: e, month: r, day: o } = h(n, k);
  let i = `${Kn(e)}-${jt(r)}`;
  const s = h(n, _);
  t !== "always" && t !== "critical" && s === "iso8601" || (i += `-${jt(o)}`);
  const a = Zn(s, t);
  return a && (i += a), i;
}
function Fo(n, t, e = "auto", r = "auto", o = "auto", i = void 0) {
  let s = h(n, C);
  if (i) {
    const { unit: m, increment: d, roundingMode: f } = i;
    s = to(s, d, m, f);
  }
  const a = h(n, j), c = ae(a, s);
  let u = Ln(Zt(a, s), "iso8601", t, "never");
  return o !== "never" && (u += qi(c)), r !== "never" && (u += `[${r === "critical" ? "!" : ""}${a}]`), u += Zn(h(n, _), e), u;
}
function qo(n) {
  return $i.test(n);
}
function cn(n) {
  const t = Us.exec(n);
  if (!t) throw new RangeError(`invalid time zone offset: ${n}; must match ±HH:MM[:SS.SSSSSSSSS]`);
  return (t[1] === "-" ? -1 : 1) * (1e9 * (60 * (60 * +t[2] + +(t[3] || 0)) + +(t[4] || 0)) + +((t[5] || 0) + "000000000").slice(0, 9));
}
let dn;
const Ps = Object.assign(/* @__PURE__ */ Object.create(null), { "/": !0, "-": !0, _: !0 });
function ur(n) {
  if (dn === void 0) {
    const i = Intl.supportedValuesOf?.("timeZone");
    if (i) {
      dn = /* @__PURE__ */ new Map();
      for (let s = 0; s < i.length; s++) {
        const a = i[s];
        dn.set(In(a), a);
      }
    } else dn = null;
  }
  const t = In(n);
  let e = dn?.get(t);
  if (e) return { identifier: e, primaryIdentifier: e };
  try {
    e = Ci(n).resolvedOptions().timeZone;
  } catch {
    return;
  }
  if (t === "antarctica/south_pole" && (e = "Antarctica/McMurdo"), Ns.has(n)) throw new RangeError(`${n} is a legacy time zone identifier from ICU. Use ${e} instead`);
  const r = [...t].map(((i, s) => s === 0 || Ps[t[s - 1]] ? i.toUpperCase() : i)).join("").split("/");
  if (r.length === 1) return t === "gb-eire" ? { identifier: "GB-Eire", primaryIdentifier: e } : { identifier: t.length <= 3 || /[-0-9]/.test(t) ? t.toUpperCase() : r[0], primaryIdentifier: e };
  if (r[0] === "Etc") return { identifier: `Etc/${["Zulu", "Greenwich", "Universal"].includes(r[1]) ? r[1] : r[1].toUpperCase()}`, primaryIdentifier: e };
  if (r[0] === "Us") return { identifier: `US/${r[1]}`, primaryIdentifier: e };
  const o = /* @__PURE__ */ new Map([["Act", "ACT"], ["Lhi", "LHI"], ["Nsw", "NSW"], ["Dar_Es_Salaam", "Dar_es_Salaam"], ["Port_Of_Spain", "Port_of_Spain"], ["Port-Au-Prince", "Port-au-Prince"], ["Isle_Of_Man", "Isle_of_Man"], ["Comodrivadavia", "ComodRivadavia"], ["Knox_In", "Knox_IN"], ["Dumontdurville", "DumontDUrville"], ["Mcmurdo", "McMurdo"], ["Denoronha", "DeNoronha"], ["Easterisland", "EasterIsland"], ["Bajanorte", "BajaNorte"], ["Bajasur", "BajaSur"]]);
  return r[1] = o.get(r[1]) ?? r[1], r.length > 2 && (r[2] = o.get(r[2]) ?? r[2]), { identifier: r.join("/"), primaryIdentifier: e };
}
function Oe(n, t) {
  const { year: e, month: r, day: o, hour: i, minute: s, second: a } = Wi(n, t);
  let c = t % 1e3;
  return c < 0 && (c += 1e3), 1e6 * (lo({ isoDate: { year: e, month: r, day: o }, time: { hour: i, minute: s, second: a, millisecond: c } }) - t);
}
function Kr(n, t) {
  return Oe(n, Ft(t, "floor"));
}
function uo(n) {
  const t = n < 0 ? "-" : "+", e = Math.abs(n);
  return `${t}${Er(Math.floor(e / 60), e % 60, 0, 0, "minute")}`;
}
function qi(n) {
  return uo(be(n, Os, "halfExpand") / 6e10);
}
function lo({ isoDate: { year: n, month: t, day: e }, time: { hour: r, minute: o, second: i, millisecond: s } }) {
  const a = n % 400, c = (n - a) / 400, u = /* @__PURE__ */ new Date();
  return u.setUTCHours(r, o, i, s), u.setUTCFullYear(a, t - 1, e), u.getTime() + Rs * c;
}
function et(n) {
  const t = lo(n), e = 1e3 * n.time.microsecond + n.time.nanosecond;
  return l.add(Kt(t), l.BigInt(e));
}
function Hi(n) {
  let t = Ft(n, "trunc"), e = l.toNumber(l.remainder(n, zn));
  e < 0 && (e += 1e6, t -= 1);
  const r = Math.floor(e / 1e3) % 1e3, o = e % 1e3, i = new Date(t);
  return { epochMilliseconds: t, isoDate: { year: i.getUTCFullYear(), month: i.getUTCMonth() + 1, day: i.getUTCDate() }, time: { hour: i.getUTCHours(), minute: i.getUTCMinutes(), second: i.getUTCSeconds(), millisecond: i.getUTCMilliseconds(), microsecond: r, nanosecond: o } };
}
function ho(n, t) {
  if (n === "UTC") return null;
  const e = Ft(t, "floor");
  if (e < Tn) return ho(n, Kt(Tn));
  const r = Date.now(), o = Math.max(e, r) + 366 * De * 3;
  let i = e, s = Oe(n, i), a = i, c = s;
  for (; s === c && i < o; ) {
    if (a = i + 2 * De * 7, a > Mi) return null;
    c = Oe(n, a), s === c && (i = a);
  }
  return s === c ? null : Kt(es(((u) => Oe(n, u)), i, a, s, c));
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
  if (i < Tn) return null;
  let s = Oe(n, i), a = i, c = s;
  for (; s === c && i > Tn; ) {
    if (a = i - 2 * De * 7, a < Tn) return null;
    c = Oe(n, a), s === c && (i = a);
  }
  return s === c ? null : Kt(es(((u) => Oe(n, u)), a, i, c, s));
}
function Wi(n, t) {
  return (function(e) {
    const r = e.split(/[^\w]+/);
    if (r.length !== 7) throw new RangeError(`expected 7 parts in "${e}`);
    const o = +r[0], i = +r[1];
    let s = +r[2];
    const a = r[3];
    if (a[0] === "b" || a[0] === "B") s = 1 - s;
    else if (a[0] !== "a" && a[0] !== "A") throw new RangeError(`Unknown era ${a} in "${e}`);
    const c = r[4] === "24" ? 0 : +r[4], u = +r[5], m = +r[6];
    if (!(Number.isFinite(s) && Number.isFinite(o) && Number.isFinite(i) && Number.isFinite(c) && Number.isFinite(u) && Number.isFinite(m))) throw new RangeError(`Invalid number in "${e}`);
    return { year: s, month: o, day: i, hour: c, minute: u, second: m };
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
  const s = 146097;
  if (Math.abs(i) > s) {
    const u = Math.trunc(i / s);
    r += 400 * u, i -= u * s;
  }
  let a = 0, c = o > 2 ? r : r - 1;
  for (; a = lr(c) ? 366 : 365, i < -a; ) r -= 1, c -= 1, i += a;
  for (c += 1; a = lr(c) ? 366 : 365, i > a; ) r += 1, c += 1, i -= a;
  for (; i < 1; ) ({ year: r, month: o } = ke(r, o - 1)), i += $e(r, o);
  for (; i > $e(r, o); ) i -= $e(r, o), { year: r, month: o } = ke(r, o + 1);
  return { year: r, month: o, day: i };
}
function jn(n, t, e, r, o, i, s, a, c) {
  const u = pe(r, o, i, s, a, c);
  return L($t(n, t, e + u.deltaDays), u);
}
function pe(n, t, e, r, o, i) {
  let s, a = n, c = t, u = e, m = r, d = o, f = i;
  ({ div: s, mod: f } = Se(f, 3)), d += s, f < 0 && (d -= 1, f += 1e3), { div: s, mod: d } = Se(d, 3), m += s, d < 0 && (m -= 1, d += 1e3), u += Math.trunc(m / 1e3), m %= 1e3, m < 0 && (u -= 1, m += 1e3), c += Math.trunc(u / 60), u %= 60, u < 0 && (c -= 1, u += 60), a += Math.trunc(c / 60), c %= 60, c < 0 && (a -= 1, c += 60);
  let g = Math.trunc(a / 24);
  return a %= 24, a < 0 && (g -= 1, a += 24), g += 0, a += 0, c += 0, u += 0, m += 0, d += 0, f += 0, { deltaDays: g, hour: a, minute: c, second: u, millisecond: m, microsecond: d, nanosecond: f };
}
function Ho(n, t) {
  const e = ot(n, 0);
  if (Tr(e) === 0) return n.days;
  const r = h(t, k), o = Lt(h(t, _), r, e, "constrain"), i = Ne(r.year, r.month - 1, r.day), s = Ne(o.year, o.month - 1, o.day) - i;
  return n.days + s;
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
function Ae(n) {
  Ye(L(n, { deltaDays: 0, hour: 12, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }));
}
function Mr(n, t, e, r, o, i) {
  K(n, 0, 23), K(t, 0, 59), K(e, 0, 59), K(r, 0, 999), K(o, 0, 999), K(i, 0, 999);
}
function mo(n, t, e, r, o, i, s, a, c) {
  Re(n, t, e), Mr(r, o, i, s, a, c);
}
function Ye(n) {
  const t = et(n);
  (l.lessThan(t, $s) || l.greaterThan(t, xs)) && Jt(t);
}
function Br(n) {
  et(n);
}
function Jt(n) {
  if (l.lessThan(n, xn) || l.greaterThan(n, Qe)) throw new RangeError("date/time value is outside of supported range");
}
function fo({ year: n, month: t }) {
  K(n, xo, Ro), n === xo ? K(t, 4, 12) : n === Ro && K(t, 1, 9);
}
function Cr(n, t, e, r, o, i, s, a, c, u) {
  let m = 0;
  const d = [n, t, e, r, o, i, s, a, c, u];
  for (let v = 0; v < d.length; v++) {
    const E = d[v];
    if (E === 1 / 0 || E === -1 / 0) throw new RangeError("infinite values not allowed as duration fields");
    if (E !== 0) {
      const D = E < 0 ? -1 : 1;
      if (m !== 0 && D !== m) throw new RangeError("mixed-sign values not allowed as duration fields");
      m = D;
    }
  }
  if (Math.abs(n) >= 2 ** 32 || Math.abs(t) >= 2 ** 32 || Math.abs(e) >= 2 ** 32) throw new RangeError("years, months, and weeks must be < 2³²");
  const f = Se(a, 3), g = Se(c, 6), y = Se(u, 9), p = Se(1e6 * f.mod + 1e3 * g.mod + y.mod, 9).div, w = 86400 * r + 3600 * o + 60 * i + s + f.div + g.div + y.div + p;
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
function Pt(n, t) {
  const e = n.time.sign();
  let r = n.time.abs().subsec, o = 0, i = 0, s = n.time.abs().sec, a = 0, c = 0, u = 0;
  switch (t) {
    case "year":
    case "month":
    case "week":
    case "day":
      o = Math.trunc(r / 1e3), r %= 1e3, i = Math.trunc(o / 1e3), o %= 1e3, s += Math.trunc(i / 1e3), i %= 1e3, a = Math.trunc(s / 60), s %= 60, c = Math.trunc(a / 60), a %= 60, u = Math.trunc(c / 24), c %= 24;
      break;
    case "hour":
      o = Math.trunc(r / 1e3), r %= 1e3, i = Math.trunc(o / 1e3), o %= 1e3, s += Math.trunc(i / 1e3), i %= 1e3, a = Math.trunc(s / 60), s %= 60, c = Math.trunc(a / 60), a %= 60;
      break;
    case "minute":
      o = Math.trunc(r / 1e3), r %= 1e3, i = Math.trunc(o / 1e3), o %= 1e3, s += Math.trunc(i / 1e3), i %= 1e3, a = Math.trunc(s / 60), s %= 60;
      break;
    case "second":
      o = Math.trunc(r / 1e3), r %= 1e3, i = Math.trunc(o / 1e3), o %= 1e3, s += Math.trunc(i / 1e3), i %= 1e3;
      break;
    case "millisecond":
      o = Math.trunc(r / 1e3), r %= 1e3, i = Rr(s, 3, Math.trunc(o / 1e3)), o %= 1e3, s = 0;
      break;
    case "microsecond":
      o = Rr(s, 6, Math.trunc(r / 1e3)), r %= 1e3, s = 0;
      break;
    case "nanosecond":
      r = Rr(s, 9, r), s = 0;
  }
  return new (nt("%Temporal.Duration%"))(n.date.years, n.date.months, n.date.weeks, n.date.days + e * u, e * c, e * a, e * s, e * i, e * o, e * r);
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
  const e = t.hour - n.hour, r = t.minute - n.minute, o = t.second - n.second, i = t.millisecond - n.millisecond, s = t.microsecond - n.microsecond, a = t.nanosecond - n.nanosecond;
  return Y.fromComponents(e, r, o, i, s, a);
}
function yo(n, t, e, r, o) {
  let i = Y.fromEpochNsDiff(t, n);
  return i = hr(i, e, r, o), ue({ years: 0, months: 0, weeks: 0, days: 0 }, i);
}
function Xi(n, t, e, r) {
  Br(n), Br(t);
  let o = go(n.time, t.time);
  const i = o.sign(), s = te(n.isoDate, t.isoDate);
  let a = t.isoDate;
  s === i && (a = $t(a.year, a.month, a.day + i), o = o.add24HourDays(-i));
  const c = ce("day", r), u = Gn(e, n.isoDate, a, c);
  return r !== c && (o = o.add24HourDays(u.days), u.days = 0), ue(u, o);
}
function Ki(n, t, e, r, o) {
  const i = l.subtract(t, n);
  if (l.equal(i, Nt)) return { date: { years: 0, months: 0, weeks: 0, days: 0 }, time: Y.ZERO };
  const s = l.lessThan(i, Nt) ? -1 : 1, a = Zt(e, n), c = Zt(e, t);
  let u, m = 0, d = s === 1 ? 2 : 1, f = go(a.time, c.time);
  for (f.sign() === -s && m++; m <= d; m++) {
    u = L($t(c.isoDate.year, c.isoDate.month, c.isoDate.day - m * s), a.time);
    const y = it(e, u, "compatible");
    if (f = Y.fromEpochNsDiff(t, y), f.sign() !== -s) break;
  }
  const g = ce("day", o);
  return ue(Gn(r, a.isoDate, u.isoDate, g), f);
}
function Qi(n, t, e, r, o, i, s, a, c) {
  let u, m, d, f, g = t;
  switch (a) {
    case "year": {
      const P = be(g.date.years, s, "trunc");
      u = P, m = P + s * n, d = { years: u, months: 0, weeks: 0, days: 0 }, f = { ...d, years: m };
      break;
    }
    case "month": {
      const P = be(g.date.months, s, "trunc");
      u = P, m = P + s * n, d = ot(g.date, 0, 0, u), f = ot(g.date, 0, 0, m);
      break;
    }
    case "week": {
      const P = ot(g.date, 0, 0), st = Lt(i, r.isoDate, P, "constrain"), Rt = Gn(i, st, $t(st.year, st.month, st.day + g.date.days), "week"), ge = be(g.date.weeks + Rt.weeks, s, "trunc");
      u = ge, m = ge + s * n, d = ot(g.date, 0, u), f = ot(g.date, 0, m);
      break;
    }
    case "day": {
      const P = be(g.date.days, s, "trunc");
      u = P, m = P + s * n, d = ot(g.date, u), f = ot(g.date, m);
      break;
    }
  }
  const y = Lt(i, r.isoDate, d, "constrain"), p = Lt(i, r.isoDate, f, "constrain");
  let w, v;
  const E = L(y, r.time), D = L(p, r.time);
  o ? (w = it(o, E, "compatible"), v = it(o, D, "compatible")) : (w = et(E), v = et(D));
  const M = Y.fromEpochNsDiff(e, w), $ = Y.fromEpochNsDiff(v, w), S = pr(c, n < 0 ? "negative" : "positive"), Q = M.add(M).abs().subtract($.abs()).sign(), G = Math.abs(u) / s % 2 == 0, U = M.isZero() ? Math.abs(u) : M.cmp($) ? wr(Math.abs(u), Math.abs(m), Q, G, S) : Math.abs(m), Tt = new Y(l.add(l.multiply($.totalNs, l.BigInt(u)), l.multiply(M.totalNs, l.BigInt(s * n)))).fdiv($.totalNs), B = U === Math.abs(m);
  return g = { date: B ? f : d, time: Y.ZERO }, { nudgeResult: { duration: g, nudgedEpochNs: B ? v : w, didExpandCalendarUnit: B }, total: Tt };
}
function kr(n, t, e, r, o, i, s, a, c) {
  let u = n;
  const m = St(a) || r && a === "day", d = Si(u) < 0 ? -1 : 1;
  let f;
  return m ? { nudgeResult: f } = Qi(d, u, t, e, r, o, s, a, c) : f = r ? (function(g, y, p, w, v, E, D, M) {
    let $ = y;
    const S = Lt(v, p.isoDate, $.date, "constrain"), Q = L(S, p.time), G = L($t(S.year, S.month, S.day + g), p.time), U = it(w, Q, "compatible"), Tt = it(w, G, "compatible"), B = Y.fromEpochNsDiff(Tt, U);
    if (B.sign() !== g) throw new RangeError("time zone returned inconsistent Instants");
    const P = l.BigInt(Je[D] * E);
    let st = $.time.round(P, M);
    const Rt = st.subtract(B), ge = Rt.sign() !== -g;
    let ze, Ue;
    return ge ? (ze = g, st = Rt.round(P, M), Ue = st.addToEpochNs(Tt)) : (ze = 0, Ue = st.addToEpochNs(U)), { duration: ue(ot($.date, $.date.days + ze), st), nudgedEpochNs: Ue, didExpandCalendarUnit: ge };
  })(d, u, e, r, o, s, a, c) : (function(g, y, p, w, v, E) {
    let D = g;
    const M = D.time.add24HourDays(D.date.days), $ = M.round(l.BigInt(w * Je[v]), E), S = $.subtract(M), { quotient: Q } = M.divmod(ir), { quotient: G } = $.divmod(ir), U = Math.sign(G - Q) === M.sign(), Tt = S.addToEpochNs(y);
    let B = 0, P = $;
    return ie(p) === "date" && (B = G, P = $.add(Y.fromComponents(24 * -G, 0, 0, 0, 0, 0))), { duration: { date: ot(D.date, B), time: P }, nudgedEpochNs: Tt, didExpandCalendarUnit: U };
  })(u, t, i, s, a, c), u = f.duration, f.didExpandCalendarUnit && a !== "week" && (u = (function(g, y, p, w, v, E, D, M) {
    let $ = y;
    if (M === D) return $;
    const S = Mn.indexOf(D);
    for (let Q = Mn.indexOf(M) - 1; Q >= S; Q--) {
      const G = Mn[Q];
      if (G === "week" && D !== "week") continue;
      let U;
      switch (G) {
        case "year":
          U = { years: $.date.years + g, months: 0, weeks: 0, days: 0 };
          break;
        case "month": {
          const P = $.date.months + g;
          U = ot($.date, 0, 0, P);
          break;
        }
        case "week": {
          const P = $.date.weeks + g;
          U = ot($.date, 0, P);
          break;
        }
      }
      const Tt = L(Lt(E, w.isoDate, U, "constrain"), w.time);
      let B;
      if (B = v ? it(v, Tt, "compatible") : et(Tt), rr(p, B) === -g) break;
      $ = { date: U, time: Y.ZERO };
    }
    return $;
  })(d, u, f.nudgedEpochNs, e, r, o, i, ce(a, "day"))), u;
}
function Wo(n, t, e, r, o, i) {
  return St(i) || r && i === "day" ? Qi(Si(n) < 0 ? -1 : 1, n, t, e, r, o, 1, i, "trunc").total : On(n.time.add24HourDays(n.date.days), i);
}
function Bi(n, t, e, r, o, i, s) {
  if (en(n, t) == 0) return { date: { years: 0, months: 0, weeks: 0, days: 0 }, time: Y.ZERO };
  Ye(n), Ye(t);
  const a = Xi(n, t, e, r);
  return i === "nanosecond" && o === 1 ? a : kr(a, et(t), n, null, e, r, o, i, s);
}
function Ji(n, t, e, r, o, i, s, a) {
  if (ie(o) === "time") return yo(n, t, i, s, a);
  const c = Ki(n, t, e, r, o);
  return s === "nanosecond" && i === 1 ? c : kr(c, t, Zt(e, n), e, r, o, i, s, a);
}
function un(n, t, e, r, o, i) {
  const s = Be.reduce(((g, y) => {
    const p = y[0], w = y[1], v = y[2];
    return e !== "datetime" && v !== e || r.includes(w) || g.push(w, p), g;
  }), []);
  let a = Ot(t, "largestUnit", e, "auto");
  if (r.includes(a)) throw new RangeError(`largestUnit must be one of ${s.join(", ")}, not ${a}`);
  const c = sn(t);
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
  const m = Ot(t, "smallestUnit", e, o);
  if (r.includes(m)) throw new RangeError(`smallestUnit must be one of ${s.join(", ")}, not ${m}`);
  const d = ce(i, m);
  if (a === "auto" && (a = d), ce(a, m) !== a) throw new RangeError(`largestUnit ${a} cannot be smaller than smallestUnit ${m}`);
  const f = { hour: 24, minute: 60, second: 60, millisecond: 1e3, microsecond: 1e3, nanosecond: 1e3 }[m];
  return f !== void 0 && an(c, f, !1), { largestUnit: a, roundingIncrement: c, roundingMode: u, smallestUnit: m };
}
function So(n, t, e, r) {
  const o = bn(e), i = un(n, T(r), "time", [], "nanosecond", "second");
  let s = Pt(yo(h(t, C), h(o, C), i.roundingIncrement, i.smallestUnit, i.roundingMode), i.largestUnit);
  return n === "since" && (s = xt(s)), s;
}
function Go(n, t, e, r) {
  const o = pn(e), i = h(t, _), s = h(o, _);
  if (!Bt(i, s)) throw new RangeError(`cannot compute difference between dates of ${i} and ${s} calendars`);
  const a = un(n, T(r), "date", [], "day", "day"), c = nt("%Temporal.Duration%"), u = h(t, k), m = h(o, k);
  if (te(u, m) === 0) return new c();
  let d = { date: Gn(i, u, m, a.largestUnit), time: Y.ZERO };
  if (a.smallestUnit !== "day" || a.roundingIncrement !== 1) {
    const g = L(u, { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 });
    d = kr(d, et(L(m, { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 })), g, null, i, a.largestUnit, a.roundingIncrement, a.smallestUnit, a.roundingMode);
  }
  let f = Pt(d, "day");
  return n === "since" && (f = xt(f)), f;
}
function Vo(n, t, e, r) {
  const o = wn(e), i = h(t, _), s = h(o, _);
  if (!Bt(i, s)) throw new RangeError(`cannot compute difference between dates of ${i} and ${s} calendars`);
  const a = un(n, T(r), "datetime", [], "nanosecond", "day"), c = nt("%Temporal.Duration%"), u = h(t, z), m = h(o, z);
  if (en(u, m) === 0) return new c();
  let d = Pt(Bi(u, m, i, a.largestUnit, a.roundingIncrement, a.smallestUnit, a.roundingMode), a.largestUnit);
  return n === "since" && (d = xt(d)), d;
}
function Xo(n, t, e, r) {
  const o = we(e), i = un(n, T(r), "time", [], "nanosecond", "hour");
  let s = go(h(t, q), h(o, q));
  s = hr(s, i.roundingIncrement, i.smallestUnit, i.roundingMode);
  let a = Pt(ue({ years: 0, months: 0, weeks: 0, days: 0 }, s), i.largestUnit);
  return n === "since" && (a = xt(a)), a;
}
function Ko(n, t, e, r) {
  const o = vn(e), i = h(t, _), s = h(o, _);
  if (!Bt(i, s)) throw new RangeError(`cannot compute difference between months of ${i} and ${s} calendars`);
  const a = un(n, T(r), "date", ["week", "day"], "month", "year"), c = nt("%Temporal.Duration%");
  if (te(h(t, k), h(o, k)) == 0) return new c();
  const u = _t(i, h(t, k), "year-month");
  u.day = 1;
  const m = Ee(i, u, "constrain"), d = _t(i, h(o, k), "year-month");
  d.day = 1;
  const f = Ee(i, d, "constrain");
  let g = { date: ot(Gn(i, m, f, a.largestUnit), 0, 0), time: Y.ZERO };
  if (a.smallestUnit !== "month" || a.roundingIncrement !== 1) {
    const p = L(m, { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 });
    g = kr(g, et(L(f, { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 })), p, null, i, a.largestUnit, a.roundingIncrement, a.smallestUnit, a.roundingMode);
  }
  let y = Pt(g, "day");
  return n === "since" && (y = xt(y)), y;
}
function Qo(n, t, e, r) {
  const o = _n(e), i = h(t, _), s = h(o, _);
  if (!Bt(i, s)) throw new RangeError(`cannot compute difference between dates of ${i} and ${s} calendars`);
  const a = un(n, T(r), "datetime", [], "nanosecond", "hour"), c = h(t, C), u = h(o, C), m = nt("%Temporal.Duration%");
  let d;
  if (ie(a.largestUnit) !== "date") d = Pt(yo(c, u, a.roundingIncrement, a.smallestUnit, a.roundingMode), a.largestUnit);
  else {
    const f = h(t, j);
    if (!Ui(f, h(o, j))) throw new RangeError("When calculating difference between time zones, largestUnit must be 'hours' or smaller because day lengths can vary between time zones due to DST or time zone offset changes.");
    if (l.equal(c, u)) return new m();
    d = Pt(Ji(c, u, f, i, a.largestUnit, a.roundingIncrement, a.smallestUnit, a.roundingMode), "hour");
  }
  return n === "since" && (d = xt(d)), d;
}
function tn({ hour: n, minute: t, second: e, millisecond: r, microsecond: o, nanosecond: i }, s) {
  let a = e, c = i;
  return a += s.sec, c += s.subsec, pe(n, t, a, r, o, c);
}
function Jr(n, t) {
  const e = t.addToEpochNs(n);
  return Jt(e), e;
}
function Dn(n, t, e, r, o = "constrain") {
  if (Tr(r.date) === 0) return Jr(n, r.time);
  const i = Zt(t, n);
  return Jr(it(t, L(Lt(e, i.isoDate, r.date, o), i.time), "compatible"), r.time);
}
function Bo(n, t, e) {
  let r = Ut(e);
  n === "subtract" && (r = xt(r));
  const o = ce(oe(t), oe(r));
  if (St(o)) throw new RangeError("For years, months, or weeks arithmetic, use date arithmetic relative to a starting point");
  const i = Xt(t), s = Xt(r);
  return Pt(ue({ years: 0, months: 0, weeks: 0, days: 0 }, i.time.add(s.time)), o);
}
function Jo(n, t, e) {
  let r = Ut(e);
  n === "subtract" && (r = xt(r));
  const o = oe(r);
  if (ie(o) === "date") throw new RangeError(`Duration field ${o} not supported by Temporal.Instant. Try Temporal.ZonedDateTime instead.`);
  const i = Xt(r);
  return Vt(Jr(h(t, C), i.time));
}
function ti(n, t, e, r) {
  const o = h(t, _);
  let i = Ut(e);
  n === "subtract" && (i = xt(i));
  const s = Vi(i), a = N(T(r));
  return bt(Lt(o, h(t, k), s, a), o);
}
function ei(n, t, e, r) {
  let o = Ut(e);
  n === "subtract" && (o = xt(o));
  const i = N(T(r)), s = h(t, _), a = Xt(o), c = h(t, z), u = tn(c.time, a.time), m = ot(a.date, u.deltaDays);
  return Cr(m.years, m.months, m.weeks, m.days, 0, 0, 0, 0, 0, 0), At(L(Lt(s, c.isoDate, m, i), u), s);
}
function ni(n, t, e) {
  let r = Ut(e);
  n === "subtract" && (r = xt(r));
  const o = Xt(r), { hour: i, minute: s, second: a, millisecond: c, microsecond: u, nanosecond: m } = tn(h(t, q), o.time);
  return se(Dr(i, s, a, c, u, m, "reject"));
}
function ri(n, t, e, r) {
  let o = Ut(e);
  n === "subtract" && (o = xt(o));
  const i = N(T(r)), s = dr(o), a = h(t, _), c = _t(a, h(t, k), "year-month");
  c.day = 1;
  let u = Ee(a, c, "constrain");
  if (s < 0) {
    const d = Lt(a, u, { months: 1 }, "constrain");
    u = $t(d.year, d.month, d.day - 1);
  }
  const m = Vi(o);
  return Ae(u), Ve(Yn(a, _t(a, Lt(a, u, m, i), "year-month"), i), a);
}
function oi(n, t, e, r) {
  let o = Ut(e);
  n === "subtract" && (o = xt(o));
  const i = N(T(r)), s = h(t, j), a = h(t, _), c = We(o);
  return rt(Dn(h(t, C), s, a, c, i), s, a);
}
function be(n, t, e) {
  const r = Math.trunc(n / t), o = n % t, i = n < 0 ? "negative" : "positive", s = Math.abs(r), a = s + 1, c = kt(Math.abs(2 * o) - t), u = s % 2 == 0, m = pr(e, i), d = o === 0 ? s : wr(s, a, c, u, m);
  return t * (i === "positive" ? d : -d);
}
function to(n, t, e, r) {
  const o = Je[e] * t;
  return (function(i, s, a) {
    const c = re(i), u = re(s), m = l.divide(c, u), d = l.remainder(c, u), f = pr(a, "positive");
    let g, y;
    l.lessThan(c, Nt) ? (g = l.subtract(m, $n), y = m) : (g = m, y = l.add(m, $n));
    const p = rr(Ce(l.multiply(d, so)), u) * (l.lessThan(c, Nt) ? -1 : 1) + 0, w = l.equal(d, Nt) ? m : wr(g, y, p, ui(g), f);
    return l.multiply(w, u);
  })(n, l.BigInt(o), r);
}
function eo(n, t, e, r) {
  Br(n);
  const { year: o, month: i, day: s } = n.isoDate, a = no(n.time, t, e, r);
  return L($t(o, i, s + a.deltaDays), a);
}
function no({ hour: n, minute: t, second: e, millisecond: r, microsecond: o, nanosecond: i }, s, a, c) {
  let u;
  switch (a) {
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
  const m = Je[a], d = be(u, m * s, c) / m;
  switch (a) {
    case "day":
      return { deltaDays: d, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 };
    case "hour":
      return pe(d, 0, 0, 0, 0, 0);
    case "minute":
      return pe(n, d, 0, 0, 0, 0);
    case "second":
      return pe(n, t, d, 0, 0, 0);
    case "millisecond":
      return pe(n, t, e, d, 0, 0);
    case "microsecond":
      return pe(n, t, e, r, d, 0);
    case "nanosecond":
      return pe(n, t, e, r, o, d);
    default:
      throw new Error(`Invalid unit ${a}`);
  }
}
function hr(n, t, e, r) {
  const o = Je[e];
  return n.round(l.BigInt(o * t), r);
}
function On(n, t) {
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
function ts(n) {
  const t = mr(n);
  return globalThis.BigInt !== void 0 ? globalThis.BigInt(t.toString(10)) : t;
}
function Ft(n, t) {
  const e = re(n), { quotient: r, remainder: o } = gn(e, zn);
  let i = l.toNumber(r);
  return t === "floor" && l.toNumber(o) < 0 && (i -= 1), t === "ceil" && l.toNumber(o) > 0 && (i += 1), i;
}
function Kt(n) {
  if (!Number.isInteger(n)) throw new RangeError("epoch milliseconds must be an integer");
  return l.multiply(l.BigInt(n), zn);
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
    return n = l.remainder(e, zn), l.greaterThan(r, Qe) ? Qe : l.lessThan(r, xn) ? xn : r;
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
  const t = In(n);
  if (!Ys.includes(In(t))) throw new RangeError(`invalid calendar identifier ${t}`);
  switch (t) {
    case "ethiopic-amete-alem":
      return "ethioaa";
    case "islamicc":
      return "islamic-civil";
  }
  return t;
}
function In(n) {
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
const zs = new RegExp(`^${Ei.source}$`), Us = new RegExp(`^${/([+-])([01][0-9]|2[0-3])(?::?([0-5][0-9])(?::?([0-5][0-9])(?:[.,](\d{1,9}))?)?)?/.source}$`);
function es(n, t, e, r = n(t), o = n(e)) {
  let i = t, s = e, a = r, c = o;
  for (; s - i > 1; ) {
    let u = Math.trunc((i + s) / 2);
    const m = n(u);
    m === a ? (i = u, a = m) : m === c && (s = u, c = m);
  }
  return s;
}
function ns(n) {
  return [...n];
}
function rs(n, t) {
  if (n !== "gregory" && n !== "iso8601") return;
  const e = Qn[n];
  let r = t.year;
  const { dayOfWeek: o, dayOfYear: i, daysInYear: s } = e.isoToDate(t, { dayOfWeek: !0, dayOfYear: !0, daysInYear: !0 }), a = e.getFirstDayOfWeek(), c = e.getMinimalDaysInFirstWeek();
  let u = (o + 7 - a) % 7, m = (o - i + 7001 - a) % 7, d = Math.floor((i - 1 + m) / 7);
  if (7 - m >= c && ++d, d == 0) d = (function(f, g, y, p) {
    let w = (p - f - y + 1) % 7;
    w < 0 && (w += 7);
    let v = Math.floor((y + w - 1) / 7);
    return 7 - w >= g && ++v, v;
  })(a, c, i + e.isoToDate(e.dateAdd(t, { years: -1 }, "constrain"), { daysInYear: !0 }).daysInYear, o), r--;
  else if (i >= s - 5) {
    let f = (u + s - i) % 7;
    f < 0 && (f += 7), 6 - f >= c && i + 7 - u > s && (d = 1, r++);
  }
  return { week: d, year: r };
}
function ii(n, t, e, r, o) {
  if (t !== o.year) {
    if (n * (t - o.year) > 0) return !0;
  } else if (e !== o.month) {
    if (n * (e - o.month) > 0) return !0;
  } else if (r !== o.day && n * (r - o.day) > 0) return !0;
  return !1;
}
const Qn = {};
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
Qn.iso8601 = { resolveFields(n, t) {
  if ((t === "date" || t === "year-month") && n.year === void 0) throw new TypeError("year is required");
  if ((t === "date" || t === "month-day") && n.day === void 0) throw new TypeError("day is required");
  Object.assign(n, po(n));
}, dateToISO: (n, t) => Cn(n.year, n.month, n.day, t), monthDayToISOReferenceDate(n, t) {
  const { month: e, day: r } = Cn(n.year ?? 1972, n.month, n.day, t);
  return { month: e, day: r, year: 1972 };
}, extraFields: () => [], fieldKeysToIgnore(n) {
  const t = /* @__PURE__ */ new Set();
  for (let e = 0; e < n.length; e++) {
    const r = n[e];
    t.add(r), r === "month" ? t.add("monthCode") : r === "monthCode" && t.add("month");
  }
  return ns(t);
}, dateAdd(n, { years: t = 0, months: e = 0, weeks: r = 0, days: o = 0 }, i) {
  let { year: s, month: a, day: c } = n;
  return s += t, a += e, { year: s, month: a } = ke(s, a), { year: s, month: a, day: c } = Cn(s, a, c, i), c += o + 7 * r, $t(s, a, c);
}, dateUntil(n, t, e) {
  const r = -te(n, t);
  if (r === 0) return { years: 0, months: 0, weeks: 0, days: 0 };
  let o, i = 0, s = 0;
  if (e === "year" || e === "month") {
    let m = t.year - n.year;
    for (m !== 0 && (m -= r); !ii(r, n.year + m, n.month, n.day, t); ) i = m, m += r;
    let d = r;
    for (o = ke(n.year + i, n.month + d); !ii(r, o.year, o.month, n.day, t); ) s = d, d += r, o = ke(o.year, o.month + r);
    e === "month" && (s += 12 * i, i = 0);
  }
  o = ke(n.year + i, n.month + s);
  const a = Gi(o.year, o.month, n.day);
  let c = 0, u = Ne(t.year, t.month - 1, t.day) - Ne(a.year, a.month - 1, a.day);
  return e === "week" && (c = Math.trunc(u / 7), u %= 7), { years: i, months: s, weeks: c, days: u };
}, isoToDate({ year: n, month: t, day: e }, r) {
  const o = { era: void 0, eraYear: void 0, year: n, month: t, day: e, daysInWeek: 7, monthsInYear: 12 };
  if (r.monthCode && (o.monthCode = Qt(t)), r.dayOfWeek) {
    const i = t + (t < 3 ? 10 : -2), s = n - (t < 3 ? 1 : 0), a = Math.floor(s / 100), c = s - 100 * a, u = (e + Math.floor(2.6 * i - 0.2) + (c + Math.floor(c / 4)) + (Math.floor(a / 4) - 2 * a)) % 7;
    o.dayOfWeek = u + (u <= 0 ? 7 : 0);
  }
  if (r.dayOfYear) {
    let i = e;
    for (let s = t - 1; s > 0; s--) i += $e(n, s);
    o.dayOfYear = i;
  }
  return r.weekOfYear && (o.weekOfYear = rs("iso8601", { year: n, month: t, day: e })), r.daysInMonth && (o.daysInMonth = $e(n, t)), (r.daysInYear || r.inLeapYear) && (o.inLeapYear = lr(n), o.daysInYear = o.inLeapYear ? 366 : 365), o;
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
function os({ isoYear: n, isoMonth: t, isoDay: e }) {
  return `${Kn(n)}-${jt(t)}-${jt(e)}T00:00Z`;
}
function Lr(n, t) {
  return { years: n.year - t.year, months: n.month - t.month, days: n.day - t.day };
}
X.objectMap = /* @__PURE__ */ new WeakMap(), X.MAX_CACHE_ENTRIES = 1e3;
class Pe {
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
    const { year: r, month: o, day: i } = t, s = JSON.stringify({ func: "isoToCalendarDate", isoYear: r, isoMonth: o, isoDay: i, id: this.id }), a = e.get(s);
    if (a) return a;
    const c = os({ isoYear: r, isoMonth: o, isoDay: i }), u = this.getCalendarParts(c), m = {};
    for (let f = 0; f < u.length; f++) {
      const { type: g, value: y } = u[f];
      if (g !== "year" && g !== "relatedYear" || (this.hasEra ? m.eraYear = +y : m.year = +y), g === "month") {
        const p = /^([0-9]*)(.*?)$/.exec(y);
        if (!p || p.length != 3 || !p[1] && !p[2]) throw new RangeError(`Unexpected month: ${y}`);
        if (m.month = p[1] ? +p[1] : 1, m.month < 1) throw new RangeError(`Invalid month ${y} from ${c}[u-ca-${this.id}] (probably due to https://bugs.chromium.org/p/v8/issues/detail?id=10527)`);
        if (m.month > 13) throw new RangeError(`Invalid month ${y} from ${c}[u-ca-${this.id}] (probably due to https://bugs.chromium.org/p/v8/issues/detail?id=10529)`);
        p[2] && (m.monthExtra = p[2]);
      }
      g === "day" && (m.day = +y), this.hasEra && g === "era" && y != null && y !== "" && (m.era = y.split(" (")[0].normalize("NFD").replace(/[^-0-9 \p{L}]/gu, "").replace(/ /g, "-").toLowerCase());
    }
    if (this.hasEra && m.eraYear === void 0) throw new RangeError(`Intl.DateTimeFormat.formatToParts lacks relatedYear in ${this.id} calendar. Try Node 14+ or modern browsers.`);
    if (this.hasEra) {
      const f = this.eras.find(((g) => m.era === g.genericName));
      f && (m.era = f.code);
    }
    if (this.reviseIntlEra) {
      const { era: f, eraYear: g } = this.reviseIntlEra(m, t);
      m.era = f, m.eraYear = g;
    }
    this.checkIcuBugs && this.checkIcuBugs(t);
    const d = this.adjustCalendarDate(m, e, "constrain", !0);
    if (d.year === void 0) throw new RangeError(`Missing year converting ${JSON.stringify(t)}`);
    if (d.month === void 0) throw new RangeError(`Missing month converting ${JSON.stringify(t)}`);
    if (d.day === void 0) throw new RangeError(`Missing day converting ${JSON.stringify(t)}`);
    return e.set(s, d), ["constrain", "reject"].forEach(((f) => {
      const g = JSON.stringify({ func: "calendarToIsoDate", year: d.year, month: d.month, day: d.day, overflow: f, id: this.id });
      e.set(g, t);
    })), d;
  }
  validateCalendarDate(t) {
    const { month: e, year: r, day: o, eraYear: i, monthCode: s, monthExtra: a } = t;
    if (a !== void 0) throw new RangeError("Unexpected `monthExtra` value");
    if (r === void 0 && i === void 0) throw new TypeError("year or eraYear is required");
    if (e === void 0 && s === void 0) throw new TypeError("month or monthCode is required");
    if (o === void 0) throw new RangeError("Missing day");
    if (s !== void 0) {
      if (typeof s != "string") throw new RangeError("monthCode must be a string, not " + typeof s);
      if (!/^M([01]?\d)(L?)$/.test(s)) throw new RangeError(`Invalid monthCode: ${s}`);
    }
    if (this.hasEra && t.era === void 0 != (t.eraYear === void 0)) throw new TypeError("properties era and eraYear must be provided together");
  }
  adjustCalendarDate(t, e = void 0, r = "constrain", o = !1) {
    if (this.calendarType === "lunisolar") throw new RangeError("Override required for lunisolar calendars");
    let i = t;
    this.validateCalendarDate(i);
    const s = this.monthsInYear(i, e);
    let { month: a, monthCode: c } = i;
    return { month: a, monthCode: c } = po(i, r, s), { ...i, month: a, monthCode: c };
  }
  regulateMonthDayNaive(t, e, r) {
    const o = this.monthsInYear(t, r);
    let { month: i, day: s } = t;
    return e === "reject" ? (K(i, 1, o), K(s, 1, this.maximumMonthLength(t))) : (i = wt(i, 1, o), s = wt(s, 1, this.maximumMonthLength({ ...t, month: i }))), { ...t, month: i, day: s };
  }
  calendarToIsoDate(t, e = "constrain", r) {
    const o = t;
    let i = this.adjustCalendarDate(t, r, e, !1);
    i = this.regulateMonthDayNaive(i, e, r);
    const { year: s, month: a, day: c } = i, u = JSON.stringify({ func: "calendarToIsoDate", year: s, month: a, day: c, overflow: e, id: this.id });
    let m, d = r.get(u);
    if (d || o.year !== void 0 && o.month !== void 0 && o.day !== void 0 && (o.year !== i.year || o.month !== i.month || o.day !== i.day) && (m = JSON.stringify({ func: "calendarToIsoDate", year: o.year, month: o.month, day: o.day, overflow: e, id: this.id }), d = r.get(m), d)) return d;
    let f = this.estimateIsoDate({ year: s, month: a, day: c });
    const g = (E) => {
      let D = this.addDaysIso(f, E);
      if (i.day > this.minimumMonthLength(i)) {
        let M = this.isoToCalendarDate(D, r);
        for (; M.month !== a || M.year !== s; ) {
          if (e === "reject") throw new RangeError(`day ${c} does not exist in month ${a} of year ${s}`);
          D = this.addDaysIso(D, -1), M = this.isoToCalendarDate(D, r);
        }
      }
      return D;
    };
    let y = 0, p = this.isoToCalendarDate(f, r), w = Lr(i, p);
    if (w.years !== 0 || w.months !== 0 || w.days !== 0) {
      const E = 365 * w.years + 30 * w.months + w.days;
      f = this.addDaysIso(f, E), p = this.isoToCalendarDate(f, r), w = Lr(i, p), w.years === 0 && w.months === 0 ? f = g(w.days) : y = this.compareCalendarDates(i, p);
    }
    let v = 8;
    for (; y; ) {
      f = this.addDaysIso(f, y * v);
      const E = p;
      p = this.isoToCalendarDate(f, r);
      const D = y;
      if (y = this.compareCalendarDates(i, p), y) {
        if (w = Lr(i, p), w.years === 0 && w.months === 0) f = g(w.days), y = 0;
        else if (D && y !== D) if (v > 1) v /= 2;
        else {
          if (e === "reject") throw new RangeError(`Can't find ISO date from calendar date: ${JSON.stringify({ ...o })}`);
          this.compareCalendarDates(p, E) > 0 && (f = this.addDaysIso(f, -1)), y = 0;
        }
      }
    }
    if (r.set(u, f), m && r.set(m, f), i.year === void 0 || i.month === void 0 || i.day === void 0 || i.monthCode === void 0 || this.hasEra && (i.era === void 0 || i.eraYear === void 0)) throw new RangeError("Unexpected missing property");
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
    const { day: s } = i;
    for (let a = 0, c = Math.abs(e); a < c; a++) {
      const { month: u } = i, m = i, d = e < 0 ? -Math.max(s, this.daysInPreviousMonth(i, o)) : this.daysInMonth(i, o), f = this.calendarToIsoDate(i, "constrain", o);
      let g = this.addDaysIso(f, d);
      if (i = this.isoToCalendarDate(g, o), e > 0) {
        const y = this.monthsInYear(m, o);
        for (; i.month - 1 != u % y; ) g = this.addDaysIso(g, -1), i = this.isoToCalendarDate(g, o);
      }
      i.day !== s && (i = this.regulateDate({ ...i, day: s }, "constrain", o));
    }
    if (r === "reject" && i.day !== s) throw new RangeError(`Day ${s} does not exist in resulting calendar month`);
    return i;
  }
  addCalendar(t, { years: e = 0, months: r = 0, weeks: o = 0, days: i = 0 }, s, a) {
    const { year: c, day: u, monthCode: m } = t, d = this.adjustCalendarDate({ year: c + e, monthCode: m, day: u }, a), f = this.addMonthsCalendar(d, r, s, a), g = i + 7 * o;
    return this.addDaysCalendar(f, g, a);
  }
  untilCalendar(t, e, r, o) {
    let i = 0, s = 0, a = 0, c = 0;
    switch (r) {
      case "day":
        i = this.calendarDaysUntil(t, e, o);
        break;
      case "week": {
        const u = this.calendarDaysUntil(t, e, o);
        i = u % 7, s = (u - i) / 7;
        break;
      }
      case "month":
      case "year": {
        const u = this.compareCalendarDates(e, t);
        if (!u) return { years: 0, months: 0, weeks: 0, days: 0 };
        const m = e.year - t.year, d = e.day - t.day;
        if (r === "year" && m) {
          let y = 0;
          e.monthCode > t.monthCode && (y = 1), e.monthCode < t.monthCode && (y = -1), y || (y = Math.sign(d)), c = y * u < 0 ? m - u : m;
        }
        let f, g = c ? this.addCalendar(t, { years: c }, "constrain", o) : t;
        do
          a += u, f = g, g = this.addMonthsCalendar(f, u, "constrain", o), g.day !== t.day && (g = this.regulateDate({ ...g, day: t.day }, "constrain", o));
        while (this.compareCalendarDates(e, g) * u >= 0);
        a -= u, i = this.calendarDaysUntil(f, e, o);
        break;
      }
    }
    return { years: c, months: a, weeks: s, days: i };
  }
  daysInMonth(t, e) {
    const { day: r } = t, o = this.maximumMonthLength(t), i = this.minimumMonthLength(t);
    if (i === o) return i;
    const s = r <= o - i ? o : i, a = this.calendarToIsoDate(t, "constrain", e), c = this.addDaysIso(a, s), u = this.isoToCalendarDate(c, e), m = this.addDaysIso(c, -u.day);
    return this.isoToCalendarDate(m, e).day;
  }
  daysInPreviousMonth(t, e) {
    const { day: r, month: o, year: i } = t;
    let s = { year: o > 1 ? i : i - 1, month: o, day: 1 };
    const a = o > 1 ? o - 1 : this.monthsInYear(s, e);
    s = { ...s, month: a };
    const c = this.minimumMonthLength(s), u = this.maximumMonthLength(s);
    if (c === u) return u;
    const m = this.calendarToIsoDate(t, "constrain", e), d = this.addDaysIso(m, -r);
    return this.isoToCalendarDate(d, e).day;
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
    let o, i, s, a, c, { era: u, eraYear: m, year: d, month: f, monthCode: g, day: y } = t;
    if (f !== void 0 && d === void 0 && (!this.hasEra || u === void 0 || m === void 0)) throw new TypeError("when month is present, year (or era and eraYear) are required");
    (g === void 0 || d !== void 0 || this.hasEra && m !== void 0) && ({ monthCode: g, day: y } = this.isoToCalendarDate(this.calendarToIsoDate(t, e, r), r));
    const p = { year: this.monthDaySearchStartYear(g, y), month: 12, day: 31 }, w = this.isoToCalendarDate(p, r), v = w.monthCode > g || w.monthCode === g && w.day >= y ? w.year : w.year - 1;
    for (let E = 0; E < 20; E++) {
      const D = this.adjustCalendarDate({ day: y, monthCode: g, year: v - E }, r), M = this.calendarToIsoDate(D, "constrain", r), $ = this.isoToCalendarDate(M, r);
      if ({ year: o, month: i, day: s } = M, $.monthCode === g && $.day === y) return { month: i, day: s, year: o };
      if (e === "constrain") {
        const S = this.maxLengthOfMonthCodeInAnyYear($.monthCode);
        if ($.monthCode === g && $.day === S && y > S) return { month: i, day: s, year: o };
        (a === void 0 || $.monthCode === a.monthCode && $.day > a.day) && (a = $, c = M);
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
class Zs extends Pe {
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
    const { month: r, year: o } = t, i = this.getMonthCode(o, r), s = Object.entries(this.months).find(((c) => c[1].monthCode === i));
    if (s === void 0) throw new RangeError(`unmatched Hebrew month: ${r}`);
    const a = s[1].days;
    return typeof a == "number" ? a : a[e];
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
    let { year: i, month: s, monthCode: a, day: c, monthExtra: u } = t;
    if (i === void 0) throw new TypeError("Missing property: year");
    if (o) {
      if (u) {
        const m = this.months[u];
        if (!m) throw new RangeError(`Unrecognized month from formatToParts: ${u}`);
        s = this.inLeapYear({ year: i }) ? m.leap : m.regular;
      }
      return a = this.getMonthCode(i, s), { year: i, month: s, day: c, monthCode: a };
    }
    if (this.validateCalendarDate(t), s === void 0) if (a.endsWith("L")) {
      if (a !== "M05L") throw new RangeError(`Hebrew leap month must have monthCode M05L, not ${a}`);
      if (s = 6, !this.inLeapYear({ year: i })) {
        if (r === "reject") throw new RangeError(`Hebrew monthCode M05L is invalid in year ${i} which is not a leap year`);
        s = 6, a = "M06";
      }
    } else {
      s = je(a), this.inLeapYear({ year: i }) && s >= 6 && s++;
      const m = this.monthsInYear({ year: i });
      if (s < 1 || s > m) throw new RangeError(`Invalid monthCode: ${a}`);
    }
    else if (r === "reject" ? (K(s, 1, this.monthsInYear({ year: i })), K(c, 1, this.maximumMonthLength({ year: i, month: s }))) : (s = wt(s, 1, this.monthsInYear({ year: i })), c = wt(c, 1, this.maximumMonthLength({ year: i, month: s }))), a === void 0) a = this.getMonthCode(i, s);
    else if (this.getMonthCode(i, s) !== a) throw new RangeError(`monthCode ${a} doesn't correspond to month ${s} in Hebrew year ${i}`);
    return { ...t, day: c, month: s, monthCode: a, year: i };
  }
}
class ln extends Pe {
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
class Fs extends ln {
  constructor() {
    super(...arguments), this.id = "islamic";
  }
}
class qs extends ln {
  constructor() {
    super(...arguments), this.id = "islamic-umalqura";
  }
}
class Hs extends ln {
  constructor() {
    super(...arguments), this.id = "islamic-tbla";
  }
}
class Ws extends ln {
  constructor() {
    super(...arguments), this.id = "islamic-civil";
  }
}
class Ss extends ln {
  constructor() {
    super(...arguments), this.id = "islamic-rgsa";
  }
}
class Gs extends ln {
  constructor() {
    super(...arguments), this.id = "islamicc";
  }
}
class Vs extends Pe {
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
class Xs extends Pe {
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
class is extends Pe {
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
    return Cn(e.year + this.isoEpoch.year, e.month + this.isoEpoch.month, e.day + this.isoEpoch.day, "constrain");
  }
}
class ss extends Pe {
  constructor(t, e) {
    super(), this.hasEra = !0, this.calendarType = "solar", this.id = t;
    const { eras: r, anchorEra: o } = (function(i) {
      let s, a = i;
      if (a.length === 0) throw new RangeError("Invalid era data: eras are required");
      if (a.length === 1 && a[0].reverseOf) throw new RangeError("Invalid era data: anchor era cannot count years backwards");
      if (a.length === 1 && !a[0].code) throw new RangeError("Invalid era data: at least one named era is required");
      if (a.filter(((u) => u.reverseOf != null)).length > 1) throw new RangeError("Invalid era data: only one era can count years backwards");
      a.forEach(((u) => {
        if (u.isAnchor || !u.anchorEpoch && !u.reverseOf) {
          if (s) throw new RangeError("Invalid era data: cannot have multiple anchor eras");
          s = u, u.anchorEpoch = { year: u.hasYearZero ? 0 : 1 };
        } else if (!u.code) throw new RangeError("If era name is blank, it must be the anchor era");
      })), a = a.filter(((u) => u.code)), a.forEach(((u) => {
        const { reverseOf: m } = u;
        if (m) {
          const d = a.find(((f) => f.code === m));
          if (d === void 0) throw new RangeError(`Invalid era data: unmatched reverseOf era: ${m}`);
          u.reverseOf = d, u.anchorEpoch = d.anchorEpoch, u.isoEpoch = d.isoEpoch;
        }
        u.anchorEpoch.month === void 0 && (u.anchorEpoch.month = 1), u.anchorEpoch.day === void 0 && (u.anchorEpoch.day = 1);
      })), a.sort(((u, m) => {
        if (u.reverseOf) return 1;
        if (m.reverseOf) return -1;
        if (!u.isoEpoch || !m.isoEpoch) throw new RangeError("Invalid era data: missing ISO epoch");
        return m.isoEpoch.year - u.isoEpoch.year;
      }));
      const c = a[a.length - 1].reverseOf;
      if (c && c !== a[a.length - 2]) throw new RangeError("Invalid era data: invalid reverse-sign era");
      return a.forEach(((u, m) => {
        u.genericName = "era" + (a.length - 1 - m);
      })), { eras: a, anchorEra: s || a[0] };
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
    const e = (a, c, u) => {
      const m = t[a];
      if (m != null && m != c && !(u || []).includes(m)) {
        const d = u?.[0];
        throw new RangeError(`Input ${a} ${m} doesn't match calculated value ${d ? `${c} (also called ${d})` : c}`);
      }
    }, r = (a) => {
      let c;
      const u = { ...t, year: a }, m = this.eras.find(((d, f) => {
        if (f === this.eras.length - 1) {
          if (d.reverseOf) {
            if (a > 0) throw new RangeError(`Signed year ${a} is invalid for era ${d.code}`);
            return c = d.anchorEpoch.year - a, !0;
          }
          return c = a - d.anchorEpoch.year + (d.hasYearZero ? 0 : 1), !0;
        }
        return this.compareCalendarDates(u, d.anchorEpoch) >= 0 && (c = a - d.anchorEpoch.year + (d.hasYearZero ? 0 : 1), !0);
      }));
      if (!m) throw new RangeError(`Year ${a} was not matched by any era`);
      return { eraYear: c, era: m.code, eraNames: m.names };
    };
    let { year: o, eraYear: i, era: s } = t;
    if (o != null) {
      const a = r(o);
      ({ eraYear: i, era: s } = a), e("era", s, a?.eraNames), e("eraYear", i);
    } else {
      if (i == null) throw new RangeError("Either year or eraYear and era are required");
      {
        if (s === void 0) throw new RangeError("era and eraYear must be provided together");
        const a = this.eras.find((({ code: c, names: u = [] }) => c === s || u.includes(s)));
        if (!a) throw new RangeError(`Era ${s} (ISO year ${i}) was not matched by any era`);
        o = a.reverseOf ? a.anchorEpoch.year - i : i + a.anchorEpoch.year - (a.hasYearZero ? 0 : 1), e("year", o), { eraYear: i, era: s } = r(o);
      }
    }
    return { ...t, year: o, eraYear: i, era: s };
  }
  adjustCalendarDate(t, e, r = "constrain") {
    let o = t;
    const { month: i, monthCode: s } = o;
    return i === void 0 && (o = { ...o, month: je(s) }), this.validateCalendarDate(o), o = this.completeEraYear(o), super.adjustCalendarDate(o, e, r);
  }
  estimateIsoDate(t) {
    const e = this.adjustCalendarDate(t), { year: r, month: o, day: i } = e, { anchorEra: s } = this;
    return Cn(r + s.isoEpoch.year - (s.hasYearZero ? 0 : 1), o, i, "constrain");
  }
}
class bo extends ss {
  constructor(t, e) {
    super(t, e);
  }
  isoToCalendarDate(t) {
    const { year: e, month: r, day: o } = t, i = Qt(r), s = e - this.anchorEra.isoEpoch.year + 1;
    return this.completeEraYear({ year: s, month: r, monthCode: i, day: o });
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
class Ks extends is {
  constructor(t, e) {
    super(t, e), this.inLeapYear = Gt.inLeapYear, this.monthsInYear = Gt.monthsInYear, this.minimumMonthLength = Gt.minimumMonthLength, this.maximumMonthLength = Gt.maximumMonthLength, this.maxLengthOfMonthCodeInAnyYear = Gt.maxLengthOfMonthCodeInAnyYear;
  }
}
class as extends ss {
  constructor(t, e) {
    super(t, e), this.inLeapYear = Gt.inLeapYear, this.monthsInYear = Gt.monthsInYear, this.minimumMonthLength = Gt.minimumMonthLength, this.maximumMonthLength = Gt.maximumMonthLength, this.maxLengthOfMonthCodeInAnyYear = Gt.maxLengthOfMonthCodeInAnyYear;
  }
}
class Qs extends Ks {
  constructor() {
    super("ethioaa", { year: -5492, month: 7, day: 17 });
  }
}
class Bs extends as {
  constructor() {
    super("coptic", [{ code: "coptic", isoEpoch: { year: 284, month: 8, day: 29 } }, { code: "coptic-inverse", reverseOf: "coptic" }]);
  }
}
class Js extends as {
  constructor() {
    super("ethiopic", [{ code: "ethioaa", names: ["ethiopic-amete-alem", "mundi"], isoEpoch: { year: -5492, month: 7, day: 17 } }, { code: "ethiopic", names: ["incar"], isoEpoch: { year: 8, month: 8, day: 27 }, anchorEpoch: { year: 5501 } }]);
  }
}
class ta extends bo {
  constructor() {
    super("roc", [{ code: "roc", names: ["minguo"], isoEpoch: { year: 1912, month: 1, day: 1 } }, { code: "roc-inverse", names: ["before-roc"], reverseOf: "roc" }]);
  }
}
class ea extends is {
  constructor() {
    super("buddhist", { year: -543, month: 1, day: 1 });
  }
}
class na extends bo {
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
class ra extends bo {
  constructor() {
    super("japanese", [{ code: "reiwa", isoEpoch: { year: 2019, month: 5, day: 1 }, anchorEpoch: { year: 2019, month: 5, day: 1 } }, { code: "heisei", isoEpoch: { year: 1989, month: 1, day: 8 }, anchorEpoch: { year: 1989, month: 1, day: 8 } }, { code: "showa", isoEpoch: { year: 1926, month: 12, day: 25 }, anchorEpoch: { year: 1926, month: 12, day: 25 } }, { code: "taisho", isoEpoch: { year: 1912, month: 7, day: 30 }, anchorEpoch: { year: 1912, month: 7, day: 30 } }, { code: "meiji", isoEpoch: { year: 1868, month: 9, day: 8 }, anchorEpoch: { year: 1868, month: 9, day: 8 } }, { code: "japanese", names: ["japanese", "gregory", "ad", "ce"], isoEpoch: { year: 1, month: 1, day: 1 } }, { code: "japanese-inverse", names: ["japanese-inverse", "gregory-inverse", "bc", "bce"], reverseOf: "japanese" }]), this.erasBeginMidYear = !0;
  }
  reviseIntlEra(t, e) {
    const { era: r, eraYear: o } = t, { year: i } = e;
    return this.eras.find(((s) => s.code === r)) ? { era: r, eraYear: o } : i < 1 ? { era: "japanese-inverse", eraYear: 1 - i } : { era: "japanese", eraYear: i };
  }
}
class cs extends Pe {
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
    const i = this.getFormatter(), s = (w, v) => {
      const E = os({ isoYear: w, isoMonth: 2, isoDay: 1 }), D = new Date(E);
      D.setUTCDate(v + 1);
      const M = i.formatToParts(D), $ = M.find(((U) => U.type === "month")).value, S = +M.find(((U) => U.type === "day")).value, Q = M.find(((U) => U.type === "relatedYear"));
      let G;
      if (Q === void 0) throw new RangeError(`Intl.DateTimeFormat.formatToParts lacks relatedYear in ${this.id} calendar. Try Node 14+ or modern browsers.`);
      return G = +Q.value, { calendarMonthString: $, calendarDay: S, calendarYearToVerify: G };
    };
    let a = 17, { calendarMonthString: c, calendarDay: u, calendarYearToVerify: m } = s(t, a);
    c !== "1" && (a += 29, { calendarMonthString: c, calendarDay: u } = s(t, a)), a -= u - 5;
    const d = {};
    let f, g, y = 1, p = !1;
    do
      ({ calendarMonthString: c, calendarDay: u, calendarYearToVerify: m } = s(t, a)), f && (d[g].daysInMonth = f + 30 - u), m !== t ? p = !0 : (d[c] = { monthIndex: y++ }, a += 30), f = u, g = c;
    while (!p);
    return d[g].daysInMonth = f + 30 - u, e.set(r, d), d;
  }
  estimateIsoDate(t) {
    const { year: e, month: r } = t;
    return { year: e, month: r >= 12 ? 12 : r + 1, day: 1 };
  }
  adjustCalendarDate(t, e, r = "constrain", o = !1) {
    let { year: i, month: s, monthExtra: a, day: c, monthCode: u } = t;
    if (i === void 0) throw new TypeError("Missing property: year");
    if (o) {
      if (a && a !== "bis") throw new RangeError(`Unexpected leap month suffix: ${a}`);
      const m = Qt(s, a !== void 0), d = `${s}${a || ""}`, f = this.getMonthList(i, e)[d];
      if (f === void 0) throw new RangeError(`Unmatched month ${d} in Chinese year ${i}`);
      return s = f.monthIndex, { year: i, month: s, day: c, monthCode: m };
    }
    if (this.validateCalendarDate(t), s === void 0) {
      const m = this.getMonthList(i, e);
      let d = u.replace(/^M|L$/g, ((g) => g === "L" ? "bis" : ""));
      d[0] === "0" && (d = d.slice(1));
      let f = m[d];
      if (s = f && f.monthIndex, s === void 0 && u.endsWith("L") && u != "M13L" && r === "constrain") {
        const g = +u.replace(/^M0?|L$/g, "");
        f = m[g], f && (s = f.monthIndex, u = Qt(g));
      }
      if (s === void 0) throw new RangeError(`Unmatched month ${u} in Chinese year ${i}`);
    } else if (u === void 0) {
      const m = this.getMonthList(i, e), d = Object.entries(m), f = d.length;
      r === "reject" ? (K(s, 1, f), K(c, 1, this.maximumMonthLength())) : (s = wt(s, 1, f), c = wt(c, 1, this.maximumMonthLength()));
      const g = d.find(((y) => y[1].monthIndex === s));
      if (g === void 0) throw new RangeError(`Invalid month ${s} in Chinese year ${i}`);
      u = Qt(+g[0].replace("bis", ""), g[0].indexOf("bis") !== -1);
    } else {
      const m = this.getMonthList(i, e);
      let d = u.replace(/^M|L$/g, ((g) => g === "L" ? "bis" : ""));
      d[0] === "0" && (d = d.slice(1));
      const f = m[d];
      if (!f) throw new RangeError(`Unmatched monthCode ${u} in Chinese year ${i}`);
      if (s !== f.monthIndex) throw new RangeError(`monthCode ${u} doesn't correspond to month ${s} in Chinese year ${i}`);
    }
    return { ...t, year: i, month: s, monthCode: u, day: c };
  }
}
class oa extends cs {
  constructor() {
    super(...arguments), this.id = "chinese";
  }
}
class ia extends cs {
  constructor() {
    super(...arguments), this.id = "dangi";
  }
}
class sa {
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
    return ns(e);
  }
  dateAdd(t, { years: e, months: r, weeks: o, days: i }, s) {
    const a = X.getCacheForObject(t), c = this.helper.isoToCalendarDate(t, a), u = this.helper.addCalendar(c, { years: e, months: r, weeks: o, days: i }, s, a), m = this.helper.calendarToIsoDate(u, "constrain", a);
    return X.getCacheForObject(m) || new X(a).setObject(m), m;
  }
  dateUntil(t, e, r) {
    const o = X.getCacheForObject(t), i = X.getCacheForObject(e), s = this.helper.isoToCalendarDate(t, o), a = this.helper.isoToCalendarDate(e, i);
    return this.helper.untilCalendar(s, a, r, o);
  }
  isoToDate(t, e) {
    const r = X.getCacheForObject(t), o = this.helper.isoToCalendarDate(t, r);
    if (e.dayOfWeek && (o.dayOfWeek = Qn.iso8601.isoToDate(t, { dayOfWeek: !0 }).dayOfWeek), e.dayOfYear) {
      const i = this.helper.startOfCalendarYear(o), s = this.helper.calendarDaysUntil(i, o, r);
      o.dayOfYear = s + 1;
    }
    if (e.weekOfYear && (o.weekOfYear = rs(this.helper.id, t)), o.daysInWeek = 7, e.daysInMonth && (o.daysInMonth = this.helper.daysInMonth(o, r)), e.daysInYear) {
      const i = this.helper.startOfCalendarYear(o), s = this.helper.addCalendar(i, { years: 1 }, "constrain", r);
      o.daysInYear = this.helper.calendarDaysUntil(i, s, r);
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
for (const n of [Zs, Vs, Js, Qs, Bs, oa, ia, ta, Xs, ea, na, ra, Fs, qs, Hs, Ws, Ss, Gs]) {
  const t = new n();
  Qn[t.id] = new sa(t);
}
Hr("calendarImpl", (function(n) {
  return Qn[n];
}));
const An = Intl.DateTimeFormat;
function Ze(n, t) {
  let e = h(n, t);
  return typeof e == "function" && (e = new An(h(n, bi), e(h(n, Ur))), (function(r, o, i) {
    const s = yr(r);
    if (s === void 0) throw new TypeError("Missing slots for the given container");
    if (s[o] === void 0) throw new TypeError(`tried to reset ${o} which was not set`);
    s[o] = i;
  })(n, t, e)), e;
}
function mn(n) {
  return Dt(n, Ie);
}
class Pn {
  constructor(t = void 0, e = void 0) {
    (function(r, o, i) {
      const s = i !== void 0;
      let a;
      if (s) {
        const d = ["localeMatcher", "calendar", "numberingSystem", "hour12", "hourCycle", "timeZone", "weekday", "era", "year", "month", "day", "dayPeriod", "hour", "minute", "second", "fractionalSecondDigits", "timeZoneName", "formatMatcher", "dateStyle", "timeStyle"];
        a = (function(g) {
          if (g == null) throw new TypeError(`Expected object not ${g}`);
          return Object(g);
        })(i);
        const f = /* @__PURE__ */ Object.create(null);
        for (let g = 0; g < d.length; g++) {
          const y = d[g];
          Object.prototype.hasOwnProperty.call(a, y) && (f[y] = a[y]);
        }
        a = f;
      } else a = /* @__PURE__ */ Object.create(null);
      const c = new An(o, a), u = c.resolvedOptions();
      if (me(r), s) {
        const d = Object.assign(/* @__PURE__ */ Object.create(null), u);
        for (const f in d) Object.prototype.hasOwnProperty.call(a, f) || delete d[f];
        d.hour12 = a.hour12, d.hourCycle = a.hourCycle, x(r, Ur, d);
      } else x(r, Ur, a);
      x(r, bi, u.locale), x(r, Ie, c), x(r, He, u.timeZone), x(r, yn, u.calendar), x(r, mi, ga), x(r, fi, ma), x(r, gi, fa), x(r, yi, ha), x(r, pi, ya), x(r, wi, pa);
      const m = s ? a.timeZone : void 0;
      if (m === void 0) x(r, zr, u.timeZone);
      else {
        const d = vr(m);
        if (d.startsWith("−")) throw new RangeError("Unicode minus (U+2212) is not supported in time zone offsets");
        x(r, zr, vt(d));
      }
    })(this, t, e);
  }
  get format() {
    b(this, mn);
    const t = ca.bind(this);
    return Object.defineProperties(t, { length: { value: 1, enumerable: !1, writable: !1, configurable: !0 }, name: { value: "", enumerable: !1, writable: !1, configurable: !0 } }), t;
  }
  formatRange(t, e) {
    return b(this, mn), la.call(this, t, e);
  }
  formatToParts(t, ...e) {
    return b(this, mn), ua.call(this, t, ...e);
  }
  formatRangeToParts(t, e) {
    return b(this, mn), da.call(this, t, e);
  }
  resolvedOptions() {
    return b(this, mn), aa.call(this);
  }
}
"formatToParts" in An.prototype || delete Pn.prototype.formatToParts, "formatRangeToParts" in An.prototype || delete Pn.prototype.formatRangeToParts;
const zt = function(n = void 0, t = void 0) {
  return new Pn(n, t);
};
function aa() {
  const n = h(this, Ie).resolvedOptions();
  return n.timeZone = h(this, zr), n;
}
function ca(n, ...t) {
  let e, r, o = nn(n, this);
  return o.formatter ? (e = o.formatter, r = [Ft(o.epochNs, "floor")]) : (e = h(this, Ie), r = [n, ...t]), e.format(...r);
}
function ua(n, ...t) {
  let e, r, o = nn(n, this);
  return o.formatter ? (e = o.formatter, r = [Ft(o.epochNs, "floor")]) : (e = h(this, Ie), r = [n, ...t]), e.formatToParts(...r);
}
function la(n, t) {
  if (n === void 0 || t === void 0) throw new TypeError("Intl.DateTimeFormat.formatRange requires two values");
  const e = fr(n), r = fr(t);
  let o, i = [e, r];
  if (de(e) !== de(r)) throw new TypeError("Intl.DateTimeFormat.formatRange accepts two values of the same type");
  if (de(e)) {
    if (!us(e, r)) throw new TypeError("Intl.DateTimeFormat.formatRange accepts two values of the same type");
    const { epochNs: s, formatter: a } = nn(e, this), { epochNs: c, formatter: u } = nn(r, this);
    a && (o = a, i = [Ft(s, "floor"), Ft(c, "floor")]);
  }
  return o || (o = h(this, Ie)), o.formatRange(...i);
}
function da(n, t) {
  if (n === void 0 || t === void 0) throw new TypeError("Intl.DateTimeFormat.formatRange requires two values");
  const e = fr(n), r = fr(t);
  let o, i = [e, r];
  if (de(e) !== de(r)) throw new TypeError("Intl.DateTimeFormat.formatRangeToParts accepts two values of the same type");
  if (de(e)) {
    if (!us(e, r)) throw new TypeError("Intl.DateTimeFormat.formatRangeToParts accepts two values of the same type");
    const { epochNs: s, formatter: a } = nn(e, this), { epochNs: c, formatter: u } = nn(r, this);
    a && (o = a, i = [Ft(s, "floor"), Ft(c, "floor")]);
  }
  return o || (o = h(this, Ie)), o.formatRangeToParts(...i);
}
function Bn(n = {}, t = {}) {
  const e = Object.assign({}, n), r = ["year", "month", "day", "hour", "minute", "second", "weekday", "dayPeriod", "timeZoneName", "dateStyle", "timeStyle"];
  for (let o = 0; o < r.length; o++) {
    const i = r[o];
    e[i] = i in t ? t[i] : e[i], e[i] !== !1 && e[i] !== void 0 || delete e[i];
  }
  return e;
}
function ha(n) {
  const t = Bn(n, { year: !1, month: !1, day: !1, weekday: !1, timeZoneName: !1, dateStyle: !1 });
  if (t.timeStyle !== "long" && t.timeStyle !== "full" || (delete t.timeStyle, Object.assign(t, { hour: "numeric", minute: "2-digit", second: "2-digit" })), !$r(t)) {
    if (Jn(n)) throw new TypeError(`cannot format Temporal.PlainTime with options [${Object.keys(n)}]`);
    Object.assign(t, { hour: "numeric", minute: "numeric", second: "numeric" });
  }
  return t;
}
function ma(n) {
  const t = { short: { year: "2-digit", month: "numeric" }, medium: { year: "numeric", month: "short" }, long: { year: "numeric", month: "long" }, full: { year: "numeric", month: "long" } }, e = Bn(n, { day: !1, hour: !1, minute: !1, second: !1, weekday: !1, dayPeriod: !1, timeZoneName: !1, timeStyle: !1 });
  if ("dateStyle" in e && e.dateStyle) {
    const r = e.dateStyle;
    delete e.dateStyle, Object.assign(e, t[r]);
  }
  if (!("year" in e || "month" in e || "era" in e)) {
    if (Jn(n)) throw new TypeError(`cannot format PlainYearMonth with options [${Object.keys(n)}]`);
    Object.assign(e, { year: "numeric", month: "numeric" });
  }
  return e;
}
function fa(n) {
  const t = { short: { month: "numeric", day: "numeric" }, medium: { month: "short", day: "numeric" }, long: { month: "long", day: "numeric" }, full: { month: "long", day: "numeric" } }, e = Bn(n, { year: !1, hour: !1, minute: !1, second: !1, weekday: !1, dayPeriod: !1, timeZoneName: !1, timeStyle: !1 });
  if ("dateStyle" in e && e.dateStyle) {
    const r = e.dateStyle;
    delete e.dateStyle, Object.assign(e, t[r]);
  }
  if (!("month" in e) && !("day" in e)) {
    if (Jn(n)) throw new TypeError(`cannot format PlainMonthDay with options [${Object.keys(n)}]`);
    Object.assign(e, { month: "numeric", day: "numeric" });
  }
  return e;
}
function ga(n) {
  const t = Bn(n, { hour: !1, minute: !1, second: !1, dayPeriod: !1, timeZoneName: !1, timeStyle: !1 });
  if (!Or(t)) {
    if (Jn(n)) throw new TypeError(`cannot format PlainDate with options [${Object.keys(n)}]`);
    Object.assign(t, { year: "numeric", month: "numeric", day: "numeric" });
  }
  return t;
}
function ya(n) {
  const t = Bn(n, { timeZoneName: !1 });
  if ((t.timeStyle === "long" || t.timeStyle === "full") && (delete t.timeStyle, Object.assign(t, { hour: "numeric", minute: "2-digit", second: "2-digit" }), t.dateStyle) && (Object.assign(t, { short: { year: "numeric", month: "numeric", day: "numeric" }, medium: { year: "numeric", month: "short", day: "numeric" }, long: { year: "numeric", month: "long", day: "numeric" }, full: { year: "numeric", month: "long", day: "numeric", weekday: "long" } }[t.dateStyle]), delete t.dateStyle), !$r(t) && !Or(t)) {
    if (Jn(n)) throw new TypeError(`cannot format PlainDateTime with options [${Object.keys(n)}]`);
    Object.assign(t, { year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric" });
  }
  return t;
}
function pa(n) {
  let t = n;
  return $r(t) || Or(t) || (t = Object.assign({}, t, { year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric" })), t;
}
function Or(n) {
  return "year" in n || "month" in n || "day" in n || "weekday" in n || "dateStyle" in n || "era" in n;
}
function $r(n) {
  return "hour" in n || "minute" in n || "second" in n || "timeStyle" in n || "dayPeriod" in n || "fractionalSecondDigits" in n;
}
function Jn(n) {
  return Or(n) || $r(n) || "dateStyle" in n || "timeStyle" in n || "timeZoneName" in n;
}
function de(n) {
  return F(n) || W(n) || A(n) || R(n) || tt(n) || Yt(n) || J(n);
}
function fr(n) {
  return de(n) ? n : br(n);
}
function us(n, t) {
  return !(!de(n) || !de(t) || W(n) && !W(t) || F(n) && !F(t) || A(n) && !A(t) || R(n) && !R(t) || tt(n) && !tt(t) || Yt(n) && !Yt(t) || J(n) && !J(t));
}
function nn(n, t) {
  if (W(n)) {
    const e = { isoDate: { year: 1970, month: 1, day: 1 }, time: h(n, q) };
    return { epochNs: it(h(t, He), e, "compatible"), formatter: Ze(t, yi) };
  }
  if (tt(n)) {
    const e = h(n, _), r = h(t, yn);
    if (e !== r) throw new RangeError(`cannot format PlainYearMonth with calendar ${e} in locale with calendar ${r}`);
    const o = L(h(n, k), { deltaDays: 0, hour: 12, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 });
    return { epochNs: it(h(t, He), o, "compatible"), formatter: Ze(t, fi) };
  }
  if (Yt(n)) {
    const e = h(n, _), r = h(t, yn);
    if (e !== r) throw new RangeError(`cannot format PlainMonthDay with calendar ${e} in locale with calendar ${r}`);
    const o = L(h(n, k), { deltaDays: 0, hour: 12, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 });
    return { epochNs: it(h(t, He), o, "compatible"), formatter: Ze(t, gi) };
  }
  if (F(n)) {
    const e = h(n, _), r = h(t, yn);
    if (e !== "iso8601" && e !== r) throw new RangeError(`cannot format PlainDate with calendar ${e} in locale with calendar ${r}`);
    const o = L(h(n, k), { deltaDays: 0, hour: 12, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 });
    return { epochNs: it(h(t, He), o, "compatible"), formatter: Ze(t, mi) };
  }
  if (A(n)) {
    const e = h(n, _), r = h(t, yn);
    if (e !== "iso8601" && e !== r) throw new RangeError(`cannot format PlainDateTime with calendar ${e} in locale with calendar ${r}`);
    const o = h(n, z);
    return { epochNs: it(h(t, He), o, "compatible"), formatter: Ze(t, pi) };
  }
  if (R(n)) throw new TypeError("Temporal.ZonedDateTime not supported in DateTimeFormat methods. Use toLocaleString() instead.");
  return J(n) ? { epochNs: h(n, C), formatter: Ze(t, wi) } : {};
}
function ls(n) {
  const t = /* @__PURE__ */ Object.create(null);
  return t.years = h(n, lt), t.months = h(n, dt), t.weeks = h(n, Mt), t.days = h(n, ht), t.hours = h(n, mt), t.minutes = h(n, ft), t.seconds = h(n, gt), t.milliseconds = h(n, yt), t.microseconds = h(n, pt), t.nanoseconds = h(n, Ct), t;
}
Pn.prototype.constructor = zt, Object.defineProperty(zt, "prototype", { value: Pn.prototype, writable: !1, enumerable: !1, configurable: !1 }), zt.supportedLocalesOf = An.supportedLocalesOf, fe(zt, "Intl.DateTimeFormat");
const { format: wa, formatToParts: ba } = Intl.DurationFormat?.prototype ?? /* @__PURE__ */ Object.create(null);
function ds(n) {
  Intl.DurationFormat.prototype.resolvedOptions.call(this);
  const t = ls(Ut(n));
  return wa.call(this, t);
}
Intl.DurationFormat?.prototype && (Intl.DurationFormat.prototype.format = ds, Intl.DurationFormat.prototype.formatToParts = function(n) {
  Intl.DurationFormat.prototype.resolvedOptions.call(this);
  const t = ls(Ut(n));
  return ba.call(this, t);
});
class vo {
  constructor(t) {
    if (arguments.length < 1) throw new TypeError("missing argument: epochNanoseconds is required");
    Pi(this, mr(t));
  }
  get epochMilliseconds() {
    return b(this, J), Ft(h(this, C), "floor");
  }
  get epochNanoseconds() {
    return b(this, J), ts(l.BigInt(h(this, C)));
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
    const e = typeof t == "string" ? Le("smallestUnit", t) : T(t), r = sn(e), o = Ht(e, "halfExpand"), i = Ot(e, "smallestUnit", "time", he);
    return an(r, { hour: 24, minute: 1440, second: 86400, millisecond: 864e5, microsecond: 864e8, nanosecond: 864e11 }[i], !0), Vt(to(h(this, C), r, i, o));
  }
  equals(t) {
    b(this, J);
    const e = bn(t), r = h(this, C), o = h(e, C);
    return l.equal(l.BigInt(r), l.BigInt(o));
  }
  toString(t = void 0) {
    b(this, J);
    const e = T(t), r = qn(e), o = Ht(e, "trunc"), i = Ot(e, "smallestUnit", "time", void 0);
    if (i === "hour") throw new RangeError('smallestUnit must be a time unit other than "hour"');
    let s = e.timeZone;
    s !== void 0 && (s = vt(s));
    const { precision: a, unit: c, increment: u } = Hn(i, r);
    return Ao(Vt(to(h(this, C), u, c, o)), s, a);
  }
  toJSON() {
    return b(this, J), Ao(this, void 0, "auto");
  }
  toLocaleString(t = void 0, e = void 0) {
    return b(this, J), new zt(t, e).format(this);
  }
  valueOf() {
    Me("Instant");
  }
  toZonedDateTimeISO(t) {
    b(this, J);
    const e = vt(t);
    return rt(h(this, C), e, "iso8601");
  }
  static fromEpochMilliseconds(t) {
    return Vt(Kt(br(t)));
  }
  static fromEpochNanoseconds(t) {
    return Vt(mr(t));
  }
  static from(t) {
    return bn(t);
  }
  static compare(t, e) {
    const r = bn(t), o = bn(e), i = h(r, C), s = h(o, C);
    return l.lessThan(i, s) ? -1 : l.greaterThan(i, s) ? 1 : 0;
  }
}
fe(vo, "Temporal.Instant");
class _o {
  constructor(t, e, r, o = "iso8601") {
    const i = O(t), s = O(e), a = O(r), c = Et(o === void 0 ? "iso8601" : V(o));
    Re(i, s, a), Ni(this, { year: i, month: s, day: a }, c);
  }
  get calendarId() {
    return b(this, F), h(this, _);
  }
  get era() {
    return at(this, "era");
  }
  get eraYear() {
    return at(this, "eraYear");
  }
  get year() {
    return at(this, "year");
  }
  get month() {
    return at(this, "month");
  }
  get monthCode() {
    return at(this, "monthCode");
  }
  get day() {
    return at(this, "day");
  }
  get dayOfWeek() {
    return at(this, "dayOfWeek");
  }
  get dayOfYear() {
    return at(this, "dayOfYear");
  }
  get weekOfYear() {
    return at(this, "weekOfYear")?.week;
  }
  get yearOfWeek() {
    return at(this, "weekOfYear")?.year;
  }
  get daysInWeek() {
    return at(this, "daysInWeek");
  }
  get daysInMonth() {
    return at(this, "daysInMonth");
  }
  get daysInYear() {
    return at(this, "daysInYear");
  }
  get monthsInYear() {
    return at(this, "monthsInYear");
  }
  get inLeapYear() {
    return at(this, "inLeapYear");
  }
  with(t, e = void 0) {
    if (b(this, F), !H(t)) throw new TypeError("invalid argument");
    on(t);
    const r = h(this, _);
    let o = _t(r, h(this, k));
    return o = xe(r, o, It(r, t, ["year", "month", "monthCode", "day"], [], "partial")), bt(Ee(r, o, N(T(e))), r);
  }
  withCalendar(t) {
    b(this, F);
    const e = Vn(t);
    return bt(h(this, k), e);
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
    const e = pn(t);
    return te(h(this, k), h(e, k)) === 0 && Bt(h(this, _), h(e, _));
  }
  toString(t = void 0) {
    return b(this, F), Po(this, Fn(T(t)));
  }
  toJSON() {
    return b(this, F), Po(this);
  }
  toLocaleString(t = void 0, e = void 0) {
    return b(this, F), new zt(t, e).format(this);
  }
  valueOf() {
    Me("PlainDate");
  }
  toPlainDateTime(t = void 0) {
    b(this, F);
    const e = Yi(t);
    return At(L(h(this, k), e), h(this, _));
  }
  toZonedDateTime(t) {
    let e, r;
    if (b(this, F), H(t)) {
      const s = t.timeZone;
      s === void 0 ? e = vt(t) : (e = vt(s), r = t.plainTime);
    } else e = vt(t);
    const o = h(this, k);
    let i;
    return r === void 0 ? i = ye(e, o) : (r = we(r), i = it(e, L(o, h(r, q)), "compatible")), rt(i, e, h(this, _));
  }
  toPlainYearMonth() {
    b(this, F);
    const t = h(this, _);
    return Ve(Yn(t, _t(t, h(this, k)), "constrain"), t);
  }
  toPlainMonthDay() {
    b(this, F);
    const t = h(this, _);
    return Ge(cr(t, _t(t, h(this, k)), "constrain"), t);
  }
  static from(t, e = void 0) {
    return pn(t, e);
  }
  static compare(t, e) {
    const r = pn(t), o = pn(e);
    return te(h(r, k), h(o, k));
  }
}
function at(n, t) {
  b(n, F);
  const e = h(n, k);
  return Wn(n).isoToDate(e, { [t]: !0 })[t];
}
fe(_o, "Temporal.PlainDate");
class Do {
  constructor(t, e, r, o = 0, i = 0, s = 0, a = 0, c = 0, u = 0, m = "iso8601") {
    const d = O(t), f = O(e), g = O(r), y = o === void 0 ? 0 : O(o), p = i === void 0 ? 0 : O(i), w = s === void 0 ? 0 : O(s), v = a === void 0 ? 0 : O(a), E = c === void 0 ? 0 : O(c), D = u === void 0 ? 0 : O(u), M = Et(m === void 0 ? "iso8601" : V(m));
    mo(d, f, g, y, p, w, v, E, D), Li(this, { isoDate: { year: d, month: f, day: g }, time: { hour: y, minute: p, second: w, millisecond: v, microsecond: E, nanosecond: D } }, M);
  }
  get calendarId() {
    return b(this, A), h(this, _);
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
    if (b(this, A), !H(t)) throw new TypeError("invalid argument");
    on(t);
    const r = h(this, _), o = h(this, z);
    let i = { ..._t(r, o.isoDate), ...o.time };
    return i = xe(r, i, It(r, t, ["year", "month", "monthCode", "day"], ["hour", "minute", "second", "millisecond", "microsecond", "nanosecond"], "partial")), At(Sn(r, i, N(T(e))), r);
  }
  withPlainTime(t = void 0) {
    b(this, A);
    const e = Yi(t);
    return At(L(h(this, z).isoDate, e), h(this, _));
  }
  withCalendar(t) {
    b(this, A);
    const e = Vn(t);
    return At(h(this, z), e);
  }
  add(t, e = void 0) {
    return b(this, A), ei("add", this, t, e);
  }
  subtract(t, e = void 0) {
    return b(this, A), ei("subtract", this, t, e);
  }
  until(t, e = void 0) {
    return b(this, A), Vo("until", this, t, e);
  }
  since(t, e = void 0) {
    return b(this, A), Vo("since", this, t, e);
  }
  round(t) {
    if (b(this, A), t === void 0) throw new TypeError("options parameter is required");
    const e = typeof t == "string" ? Le("smallestUnit", t) : T(t), r = sn(e), o = Ht(e, "halfExpand"), i = Ot(e, "smallestUnit", "time", he, ["day"]), s = { day: 1, hour: 24, minute: 60, second: 60, millisecond: 1e3, microsecond: 1e3, nanosecond: 1e3 }[i];
    an(r, s, s === 1);
    const a = h(this, z);
    return At(r === 1 && i === "nanosecond" ? a : eo(a, r, i, o), h(this, _));
  }
  equals(t) {
    b(this, A);
    const e = wn(t);
    return en(h(this, z), h(e, z)) === 0 && Bt(h(this, _), h(e, _));
  }
  toString(t = void 0) {
    b(this, A);
    const e = T(t), r = Fn(e), o = qn(e), i = Ht(e, "trunc"), s = Ot(e, "smallestUnit", "time", void 0);
    if (s === "hour") throw new RangeError('smallestUnit must be a time unit other than "hour"');
    const { precision: a, unit: c, increment: u } = Hn(s, o), m = eo(h(this, z), u, c, i);
    return Ye(m), Ln(m, h(this, _), a, r);
  }
  toJSON() {
    return b(this, A), Ln(h(this, z), h(this, _), "auto");
  }
  toLocaleString(t = void 0, e = void 0) {
    return b(this, A), new zt(t, e).format(this);
  }
  valueOf() {
    Me("PlainDateTime");
  }
  toZonedDateTime(t, e = void 0) {
    b(this, A);
    const r = vt(t), o = kn(T(e));
    return rt(it(r, h(this, z), o), r, h(this, _));
  }
  toPlainDate() {
    return b(this, A), bt(h(this, z).isoDate, h(this, _));
  }
  toPlainTime() {
    return b(this, A), se(h(this, z).time);
  }
  static from(t, e = void 0) {
    return wn(t, e);
  }
  static compare(t, e) {
    const r = wn(t), o = wn(e);
    return en(h(r, z), h(o, z));
  }
}
function ct(n, t) {
  b(n, A);
  const e = h(n, z).isoDate;
  return Wn(n).isoToDate(e, { [t]: !0 })[t];
}
function Fe(n, t) {
  return b(n, A), h(n, z).time[t];
}
fe(Do, "Temporal.PlainDateTime");
class rn {
  constructor(t = 0, e = 0, r = 0, o = 0, i = 0, s = 0, a = 0, c = 0, u = 0, m = 0) {
    const d = t === void 0 ? 0 : qt(t), f = e === void 0 ? 0 : qt(e), g = r === void 0 ? 0 : qt(r), y = o === void 0 ? 0 : qt(o), p = i === void 0 ? 0 : qt(i), w = s === void 0 ? 0 : qt(s), v = a === void 0 ? 0 : qt(a), E = c === void 0 ? 0 : qt(c), D = u === void 0 ? 0 : qt(u), M = m === void 0 ? 0 : qt(m);
    Cr(d, f, g, y, p, w, v, E, D, M), me(this), x(this, lt, d), x(this, dt, f), x(this, Mt, g), x(this, ht, y), x(this, mt, p), x(this, ft, w), x(this, gt, v), x(this, yt, E), x(this, pt, D), x(this, Ct, M);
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
    const e = Ri(t), { years: r = h(this, lt), months: o = h(this, dt), weeks: i = h(this, Mt), days: s = h(this, ht), hours: a = h(this, mt), minutes: c = h(this, ft), seconds: u = h(this, gt), milliseconds: m = h(this, yt), microseconds: d = h(this, pt), nanoseconds: f = h(this, Ct) } = e;
    return new rn(r, o, i, s, a, c, u, m, d, f);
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
    let o = Ot(r, "largestUnit", "datetime", void 0, ["auto"]), { plainRelativeTo: i, zonedRelativeTo: s } = Nr(r);
    const a = sn(r), c = Ht(r, "halfExpand");
    let u = Ot(r, "smallestUnit", "datetime", void 0), m = !0;
    u || (m = !1, u = "nanosecond");
    const d = ce(e, u);
    let f = !0;
    if (o || (f = !1, o = d), o === "auto" && (o = d), !m && !f) throw new RangeError("at least one of smallestUnit or largestUnit is required");
    if (ce(o, u) !== o) throw new RangeError(`largestUnit ${o} cannot be smaller than smallestUnit ${u}`);
    const g = { hour: 24, minute: 60, second: 60, millisecond: 1e3, microsecond: 1e3, nanosecond: 1e3 }[u];
    if (g !== void 0 && an(a, g, !1), a > 1 && ie(u) === "date" && o !== u) throw new RangeError("For calendar units with roundingIncrement > 1, use largestUnit = smallestUnit");
    if (s) {
      let p = We(this);
      const w = h(s, j), v = h(s, _), E = h(s, C);
      return p = Ji(E, Dn(E, w, v, p), w, v, o, a, u, c), ie(o) === "date" && (o = "hour"), Pt(p, o);
    }
    if (i) {
      let p = Xt(this);
      const w = tn({ hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }, p.time), v = h(i, k), E = h(i, _), D = Lt(E, v, ot(p.date, w.deltaDays), "constrain");
      return p = Bi(L(v, { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }), L(D, w), E, o, a, u, c), Pt(p, o);
    }
    if (St(e)) throw new RangeError(`a starting point is required for ${e}s balancing`);
    if (St(o)) throw new RangeError(`a starting point is required for ${o}s balancing`);
    let y = Xt(this);
    if (u === "day") {
      const { quotient: p, remainder: w } = y.time.divmod(ir);
      let v = y.date.days + p + On(w, "day");
      v = be(v, a, c), y = ue({ years: 0, months: 0, weeks: 0, days: v }, Y.ZERO);
    } else y = ue({ years: 0, months: 0, weeks: 0, days: 0 }, hr(y.time, a, u, c));
    return Pt(y, o);
  }
  total(t) {
    if (b(this, Z), t === void 0) throw new TypeError("options argument is required");
    const e = typeof t == "string" ? Le("unit", t) : T(t);
    let { plainRelativeTo: r, zonedRelativeTo: o } = Nr(e);
    const i = Ot(e, "unit", "datetime", he);
    if (o) {
      const a = We(this), c = h(o, j), u = h(o, _), m = h(o, C);
      return (function(d, f, g, y, p) {
        return ie(p) === "time" ? On(Y.fromEpochNsDiff(f, d), p) : Wo(Ki(d, f, g, y, p), f, Zt(g, d), g, y, p);
      })(m, Dn(m, c, u, a), c, u, i);
    }
    if (r) {
      const a = Xt(this);
      let c = tn({ hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }, a.time);
      const u = h(r, k), m = h(r, _), d = Lt(m, u, ot(a.date, c.deltaDays), "constrain");
      return (function(f, g, y, p) {
        if (en(f, g) == 0) return 0;
        Ye(f), Ye(g);
        const w = Xi(f, g, y, p);
        return p === "nanosecond" ? l.toNumber(w.time.totalNs) : Wo(w, et(g), f, null, y, p);
      })(L(u, { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }), L(d, c), m, i);
    }
    const s = oe(this);
    if (St(s)) throw new RangeError(`a starting point is required for ${s}s total`);
    if (St(i)) throw new RangeError(`a starting point is required for ${i}s total`);
    return On(Xt(this).time, i);
  }
  toString(t = void 0) {
    b(this, Z);
    const e = T(t), r = qn(e), o = Ht(e, "trunc"), i = Ot(e, "smallestUnit", "time", void 0);
    if (i === "hour" || i === "minute") throw new RangeError('smallestUnit must be a time unit other than "hours" or "minutes"');
    const { precision: s, unit: a, increment: c } = Hn(i, r);
    if (a === "nanosecond" && c === 1) return er(this, s);
    const u = oe(this);
    let m = We(this);
    const d = hr(m.time, c, a, o);
    return m = ue(m.date, d), er(Pt(m, ce(u, "second")), s);
  }
  toJSON() {
    return b(this, Z), er(this, "auto");
  }
  toLocaleString(t = void 0, e = void 0) {
    if (b(this, Z), typeof Intl.DurationFormat == "function") {
      const r = new Intl.DurationFormat(t, e);
      return ds.call(r, this);
    }
    return console.warn("Temporal.Duration.prototype.toLocaleString() requires Intl.DurationFormat."), er(this, "auto");
  }
  valueOf() {
    Me("Duration");
  }
  static from(t) {
    return Ut(t);
  }
  static compare(t, e, r = void 0) {
    const o = Ut(t), i = Ut(e), s = T(r), { plainRelativeTo: a, zonedRelativeTo: c } = Nr(s);
    if (h(o, lt) === h(i, lt) && h(o, dt) === h(i, dt) && h(o, Mt) === h(i, Mt) && h(o, ht) === h(i, ht) && h(o, mt) === h(i, mt) && h(o, ft) === h(i, ft) && h(o, gt) === h(i, gt) && h(o, yt) === h(i, yt) && h(o, pt) === h(i, pt) && h(o, Ct) === h(i, Ct)) return 0;
    const u = oe(o), m = oe(i), d = We(o), f = We(i);
    if (c && (ie(u) === "date" || ie(m) === "date")) {
      const v = h(c, j), E = h(c, _), D = h(c, C), M = Dn(D, v, E, d), $ = Dn(D, v, E, f);
      return kt(l.toNumber(l.subtract(M, $)));
    }
    let g = d.date.days, y = f.date.days;
    if (St(u) || St(m)) {
      if (!a) throw new RangeError("A starting point is required for years, months, or weeks comparison");
      g = Ho(d.date, a), y = Ho(f.date, a);
    }
    const p = d.time.add24HourDays(g), w = f.time.add24HourDays(y);
    return p.cmp(w);
  }
}
fe(rn, "Temporal.Duration");
class Eo {
  constructor(t, e, r = "iso8601", o = 1972) {
    const i = O(t), s = O(e), a = Et(r === void 0 ? "iso8601" : V(r)), c = O(o);
    Re(c, i, s), ji(this, { year: c, month: i, day: s }, a);
  }
  get monthCode() {
    return si(this, "monthCode");
  }
  get day() {
    return si(this, "day");
  }
  get calendarId() {
    return b(this, Yt), h(this, _);
  }
  with(t, e = void 0) {
    if (b(this, Yt), !H(t)) throw new TypeError("invalid argument");
    on(t);
    const r = h(this, _);
    let o = _t(r, h(this, k), "month-day");
    return o = xe(r, o, It(r, t, ["year", "month", "monthCode", "day"], [], "partial")), Ge(cr(r, o, N(T(e))), r);
  }
  equals(t) {
    b(this, Yt);
    const e = jo(t);
    return te(h(this, k), h(e, k)) === 0 && Bt(h(this, _), h(e, _));
  }
  toString(t = void 0) {
    return b(this, Yt), Uo(this, Fn(T(t)));
  }
  toJSON() {
    return b(this, Yt), Uo(this);
  }
  toLocaleString(t = void 0, e = void 0) {
    return b(this, Yt), new zt(t, e).format(this);
  }
  valueOf() {
    Me("PlainMonthDay");
  }
  toPlainDate(t) {
    if (b(this, Yt), !H(t)) throw new TypeError("argument should be an object");
    const e = h(this, _);
    return bt(Ee(e, xe(e, _t(e, h(this, k), "month-day"), It(e, t, ["year"], [], [])), "constrain"), e);
  }
  static from(t, e = void 0) {
    return jo(t, e);
  }
}
function si(n, t) {
  b(n, Yt);
  const e = h(n, k);
  return Wn(n).isoToDate(e, { [t]: !0 })[t];
}
function jr(n) {
  return Zt(n, oo());
}
fe(Eo, "Temporal.PlainMonthDay");
const hs = { instant: () => Vt(oo()), plainDateTimeISO: (n = hn()) => At(jr(vt(n)), "iso8601"), plainDateISO: (n = hn()) => bt(jr(vt(n)).isoDate, "iso8601"), plainTimeISO: (n = hn()) => se(jr(vt(n)).time), timeZoneId: () => hn(), zonedDateTimeISO: (n = hn()) => {
  const t = vt(n);
  return rt(oo(), t, "iso8601");
}, [Symbol.toStringTag]: "Temporal.Now" };
Object.defineProperty(hs, Symbol.toStringTag, { value: "Temporal.Now", writable: !1, enumerable: !1, configurable: !0 });
class tr {
  constructor(t = 0, e = 0, r = 0, o = 0, i = 0, s = 0) {
    const a = t === void 0 ? 0 : O(t), c = e === void 0 ? 0 : O(e), u = r === void 0 ? 0 : O(r), m = o === void 0 ? 0 : O(o), d = i === void 0 ? 0 : O(i), f = s === void 0 ? 0 : O(s);
    Mr(a, c, u, m, d, f), Ii(this, { hour: a, minute: c, second: u, millisecond: m, microsecond: d, nanosecond: f });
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
    let { hour: i, minute: s, second: a, millisecond: c, microsecond: u, nanosecond: m } = Object.assign(o, r);
    const d = N(T(e));
    return { hour: i, minute: s, second: a, millisecond: c, microsecond: u, nanosecond: m } = Dr(i, s, a, c, u, m, d), new tr(i, s, a, c, u, m);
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
    const e = typeof t == "string" ? Le("smallestUnit", t) : T(t), r = sn(e), o = Ht(e, "halfExpand"), i = Ot(e, "smallestUnit", "time", he);
    return an(r, { hour: 24, minute: 60, second: 60, millisecond: 1e3, microsecond: 1e3, nanosecond: 1e3 }[i], !1), se(no(h(this, q), r, i, o));
  }
  equals(t) {
    b(this, W);
    const e = we(t);
    return ro(h(this, q), h(e, q)) === 0;
  }
  toString(t = void 0) {
    b(this, W);
    const e = T(t), r = qn(e), o = Ht(e, "trunc"), i = Ot(e, "smallestUnit", "time", void 0);
    if (i === "hour") throw new RangeError('smallestUnit must be a time unit other than "hour"');
    const { precision: s, unit: a, increment: c } = Hn(i, r);
    return zo(no(h(this, q), c, a, o), s);
  }
  toJSON() {
    return b(this, W), zo(h(this, q), "auto");
  }
  toLocaleString(t = void 0, e = void 0) {
    return b(this, W), new zt(t, e).format(this);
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
fe(tr, "Temporal.PlainTime");
class To {
  constructor(t, e, r = "iso8601", o = 1) {
    const i = O(t), s = O(e), a = Et(r === void 0 ? "iso8601" : V(r)), c = O(o);
    Re(i, s, c), Ai(this, { year: i, month: s, day: c }, a);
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
    let o = _t(r, h(this, k), "year-month");
    return o = xe(r, o, It(r, t, ["year", "month", "monthCode"], [], "partial")), Ve(Yn(r, o, N(T(e))), r);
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
    const e = vn(t);
    return te(h(this, k), h(e, k)) === 0 && Bt(h(this, _), h(e, _));
  }
  toString(t = void 0) {
    return b(this, tt), Zo(this, Fn(T(t)));
  }
  toJSON() {
    return b(this, tt), Zo(this);
  }
  toLocaleString(t = void 0, e = void 0) {
    return b(this, tt), new zt(t, e).format(this);
  }
  valueOf() {
    Me("PlainYearMonth");
  }
  toPlainDate(t) {
    if (b(this, tt), !H(t)) throw new TypeError("argument should be an object");
    const e = h(this, _);
    return bt(Ee(e, xe(e, _t(e, h(this, k), "year-month"), It(e, t, ["day"], [], [])), "constrain"), e);
  }
  static from(t, e = void 0) {
    return vn(t, e);
  }
  static compare(t, e) {
    const r = vn(t), o = vn(e);
    return te(h(r, k), h(o, k));
  }
}
function ne(n, t) {
  b(n, tt);
  const e = h(n, k);
  return Wn(n).isoToDate(e, { [t]: !0 })[t];
}
fe(To, "Temporal.PlainYearMonth");
const va = zt.prototype.resolvedOptions;
class Mo {
  constructor(t, e, r = "iso8601") {
    if (arguments.length < 1) throw new TypeError("missing argument: epochNanoseconds is required");
    const o = mr(t);
    let i = V(e);
    const { tzName: s, offsetMinutes: a } = ve(i);
    if (a === void 0) {
      const c = ur(s);
      if (!c) throw new RangeError(`unknown time zone ${s}`);
      i = c.identifier;
    } else i = uo(a);
    zi(this, o, i, Et(r === void 0 ? "iso8601" : V(r)));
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
    return b(this, R), Ft(h(this, C), "floor");
  }
  get epochNanoseconds() {
    return b(this, R), ts(h(this, C));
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
    return On(Y.fromEpochNsDiff(i, o), "hour");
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
    return b(this, R), Xr(ae(h(this, j), h(this, C)));
  }
  get offsetNanoseconds() {
    return b(this, R), ae(h(this, j), h(this, C));
  }
  with(t, e = void 0) {
    if (b(this, R), !H(t)) throw new TypeError("invalid zoned-date-time-like");
    on(t);
    const r = h(this, _), o = h(this, j), i = ae(o, h(this, C)), s = Wt(this);
    let a = { ..._t(r, s.isoDate), ...s.time, offset: Xr(i) };
    a = xe(r, a, It(r, t, ["year", "month", "monthCode", "day"], ["hour", "minute", "second", "millisecond", "microsecond", "nanosecond", "offset"], "partial"));
    const c = T(e), u = kn(c), m = nr(c, "prefer"), d = Sn(r, a, N(c)), f = cn(a.offset);
    return rt(ar(d.isoDate, d.time, "option", f, o, u, m, !1), o, r);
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
    return rt(h(this, C), e, h(this, _));
  }
  withCalendar(t) {
    b(this, R);
    const e = Vn(t);
    return rt(h(this, C), h(this, j), e);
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
    const e = typeof t == "string" ? Le("smallestUnit", t) : T(t), r = sn(e), o = Ht(e, "halfExpand"), i = Ot(e, "smallestUnit", "time", he, ["day"]), s = { day: 1, hour: 24, minute: 60, second: 60, millisecond: 1e3, microsecond: 1e3, nanosecond: 1e3 }[i];
    if (an(r, s, s === 1), i === "nanosecond" && r === 1) return rt(h(this, C), h(this, j), h(this, _));
    const a = h(this, j), c = h(this, C), u = Wt(this);
    let m;
    if (i === "day") {
      const d = u.isoDate, f = $t(d.year, d.month, d.day + 1), g = ye(a, d), y = ye(a, f), p = l.subtract(y, g);
      m = Y.fromEpochNsDiff(c, g).round(p, o).addToEpochNs(g);
    } else {
      const d = eo(u, r, i, o), f = ae(a, c);
      m = ar(d.isoDate, d.time, "option", f, a, "compatible", "prefer", !1);
    }
    return rt(m, a, h(this, _));
  }
  equals(t) {
    b(this, R);
    const e = _n(t), r = h(this, C), o = h(e, C);
    return !!l.equal(l.BigInt(r), l.BigInt(o)) && !!Ui(h(this, j), h(e, j)) && Bt(h(this, _), h(e, _));
  }
  toString(t = void 0) {
    b(this, R);
    const e = T(t), r = Fn(e), o = qn(e), i = (function(f) {
      return le(f, "offset", ["auto", "never"], "auto");
    })(e), s = Ht(e, "trunc"), a = Ot(e, "smallestUnit", "time", void 0);
    if (a === "hour") throw new RangeError('smallestUnit must be a time unit other than "hour"');
    const c = (function(f) {
      return le(f, "timeZoneName", ["auto", "never", "critical"], "auto");
    })(e), { precision: u, unit: m, increment: d } = Hn(a, o);
    return Fo(this, u, r, c, i, { unit: m, increment: d, roundingMode: s });
  }
  toLocaleString(t = void 0, e = void 0) {
    b(this, R);
    const r = T(e), o = /* @__PURE__ */ Object.create(null);
    if ((function(c, u, m, d) {
      if (u == null) return;
      const f = Reflect.ownKeys(u);
      for (let g = 0; g < f.length; g++) {
        const y = f[g];
        if (!m.some(((p) => Object.is(p, y))) && Object.prototype.propertyIsEnumerable.call(u, y)) {
          const p = u[y];
          c[y] = p;
        }
      }
    })(o, r, ["timeZone"]), r.timeZone !== void 0) throw new TypeError("ZonedDateTime toLocaleString does not accept a timeZone option");
    if (o.year === void 0 && o.month === void 0 && o.day === void 0 && o.era === void 0 && o.weekday === void 0 && o.dateStyle === void 0 && o.hour === void 0 && o.minute === void 0 && o.second === void 0 && o.fractionalSecondDigits === void 0 && o.timeStyle === void 0 && o.dayPeriod === void 0 && o.timeZoneName === void 0 && (o.timeZoneName = "short"), o.timeZone = h(this, j), qo(o.timeZone)) throw new RangeError("toLocaleString does not currently support offset time zones");
    const i = new zt(t, o), s = va.call(i).calendar, a = h(this, _);
    if (a !== "iso8601" && s !== "iso8601" && !Bt(s, a)) throw new RangeError(`cannot format ZonedDateTime with calendar ${a} in locale with calendar ${s}`);
    return i.format(Vt(h(this, C)));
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
    const o = h(this, C), i = r === "next" ? ho(e, o) : Qr(e, o);
    return i === null ? null : rt(i, e, h(this, _));
  }
  toInstant() {
    return b(this, R), Vt(h(this, C));
  }
  toPlainDate() {
    return b(this, R), bt(Wt(this).isoDate, h(this, _));
  }
  toPlainTime() {
    return b(this, R), se(Wt(this).time);
  }
  toPlainDateTime() {
    return b(this, R), At(Wt(this), h(this, _));
  }
  static from(t, e = void 0) {
    return _n(t, e);
  }
  static compare(t, e) {
    const r = _n(t), o = _n(e), i = h(r, C), s = h(o, C);
    return l.lessThan(l.BigInt(i), l.BigInt(s)) ? -1 : l.greaterThan(l.BigInt(i), l.BigInt(s)) ? 1 : 0;
  }
}
function Wt(n) {
  return Zt(h(n, j), h(n, C));
}
function ut(n, t) {
  b(n, R);
  const e = Wt(n).isoDate;
  return Wn(n).isoToDate(e, { [t]: !0 })[t];
}
function qe(n, t) {
  return b(n, R), Wt(n).time[t];
}
fe(Mo, "Temporal.ZonedDateTime");
var gr = Object.freeze({ __proto__: null, Duration: rn, Instant: vo, Now: hs, PlainDate: _o, PlainDateTime: Do, PlainMonthDay: Eo, PlainTime: tr, PlainYearMonth: To, ZonedDateTime: Mo });
const _a = [vo, _o, Do, rn, Eo, tr, To, Mo];
for (const n of _a) {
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
function Da(n, t) {
  const e = gr.PlainDate.from(n);
  return ["06:00", "12:00", "18:00"].map((r) => ({
    label: r,
    at: e.toZonedDateTime({ timeZone: t, plainTime: r }).epochMilliseconds
  }));
}
function ai(n, t) {
  const e = typeof n == "string" ? n : n?.dateTime ?? n?.date;
  if (typeof e != "string") throw new TypeError();
  return /^\d{4}-\d{2}-\d{2}$/.test(e) ? { ms: io(gr.PlainDate.from(e), t), allDay: !0 } : { ms: gr.Instant.from(e).epochMilliseconds, allDay: !1 };
}
function Ea(n, t) {
  if (!Array.isArray(n)) throw new TypeError();
  let e = !1;
  const r = [];
  for (const o of n)
    try {
      const i = ai(o?.start, t), s = ai(o?.end, t);
      if (i.allDay !== s.allDay || i.ms >= s.ms) {
        e = !0;
        continue;
      }
      r.push({ start: i.ms, end: s.ms });
    } catch {
      e = !0;
    }
  return { outages: Ta(r), incomplete: e };
}
function Ta(n) {
  const t = [];
  for (const e of [...n].sort((r, o) => r.start - o.start)) {
    const r = t.at(-1);
    r && e.start <= r.end ? r.end = Math.max(r.end, e.end) : t.push({ ...e });
  }
  return t;
}
function Ma(n, t) {
  return !n || n === "unknown" || n === "unavailable" ? "unknown" : t.published.includes(n) ? "published" : t.unpublished.includes(n) ? "unpublished" : "unknown";
}
function Ca(n, t, e) {
  const { start: r, end: o } = n, i = t === "published" && e && !e.incomplete, s = i ? "on" : "unknown", a = t === "unpublished" ? [] : (e?.outages ?? []).map((d) => ({
    start: Math.max(r, d.start),
    end: Math.min(o, d.end),
    type: "off"
  })).filter((d) => d.start < d.end), c = [];
  let u = r;
  for (const d of a)
    u < d.start && c.push({ start: u, end: d.start, type: s }), c.push(d), u = d.end;
  u < o && c.push({ start: u, end: o, type: s });
  let m = null;
  if (i) {
    const d = a.reduce(
      (f, g) => f + g.end - g.start,
      0
    );
    m = { off: d, on: o - r - d };
  }
  return { ...n, publication: t, segments: c, outages: a, totals: m };
}
function ka(n, t) {
  const e = n.flatMap((i) => i.segments), r = e.findIndex(
    ({ start: i, end: s }) => i <= t && t < s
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
async function Oa(n, t, e, r) {
  const o = new URLSearchParams({
    start: new Date(e).toISOString(),
    end: new Date(r).toISOString()
  });
  return n.callApi(
    "GET",
    `calendars/${encodeURIComponent(t)}?${o}`
  );
}
class $a {
  active = !1;
  pending = !1;
  running = !1;
  snapshot = null;
  status = "loading";
  constructor(t, e = Date.now, r = Oa) {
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
      grid_sensor: s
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
    c || !this.range || e?.config?.time_zone !== t.config?.time_zone || this.clock() >= this.range.days[0].end ? this.sync(c) : (e?.language !== t.language || s && e?.states[s]?.state !== t.states[s]?.state) && this.changed();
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
    const e = this.clock(), r = this.hass.config.time_zone, o = Ir(e, r), { calendar: i, publication_time_zone: s } = this.config, a = s ? Ir(e, s) : o, c = JSON.stringify([i, r, o[0].start, o[1].end]), u = this.range?.key !== c;
    return u && (this.range = { key: c, zone: r, days: o, calendar: i }, this.snapshot = null, this.status = "loading"), (u || t || e >= this.refreshAt) && (this.refreshAt = e + this.config.refresh_interval * 1e3, this.pending = !0, this.load()), clearTimeout(this.timer), this.timer = setTimeout(
      () => this.sync(),
      Math.max(
        1,
        Math.min(o[0].end, a[0].end, this.refreshAt) - e
      )
    ), this.changed(), !0;
  }
  publication(t, e) {
    const { zone: r } = this.range, o = Ir(e, this.config.publication_time_zone ?? r), i = o.findIndex(({ date: c }) => c === t.date);
    if (i < 0) return "unknown";
    const s = i === 0 ? this.config.publication_today_sensor : this.config.publication_tomorrow_sensor, a = i === 0 ? this.config.todayMapping : this.config.tomorrowMapping;
    return !s || o[i].start > t.start || o[i].end < t.end ? "unknown" : Ma(this.hass.states[s]?.state, a);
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
      const s = await this.fetchEvents(
        e,
        r,
        i[0].start,
        i[1].end
      );
      t === this.range && !this.pending && (this.snapshot = Ea(s, o), this.status = this.snapshot.incomplete ? "incomplete" : "ready");
    } catch {
      t === this.range && !this.pending && (this.snapshot = null, this.status = "error");
    } finally {
      this.running = !1, t === this.range && this.changed(), this.active && this.load();
    }
  }
}
const xa = `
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
  .transitions { direction: ltr; display: grid; grid-template-columns: minmax(0, 1fr); margin-bottom: 3px; }
  .transition-time {
    grid-column: 1;
    justify-self: start;
    position: relative;
    left: clamp(2.7ch, var(--position), calc(100% - 2.7ch));
    transform: translateX(-50%);
    color: var(--primary-text-color, #212121);
    font-size: .8rem;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
  .transition-marker { stroke: var(--primary-text-color, #212121); stroke-width: 1px; vector-effect: non-scaling-stroke; pointer-events: none; }
  .axis { position: relative; direction: ltr; display: flex; justify-content: space-between; font-size: .8rem; }
  .tick { position: absolute; transform: translateX(-50%); }
  .detail { color: var(--secondary-text-color, #666); font-size: .875rem; }
  .intervals { padding-inline-start: 1.3em; }
  .intervals li + li { margin-top: 3px; }
  time, dd, .axis { font-variant-numeric: tabular-nums; }
`, Ar = {
  en: {
    title: "Outage schedule",
    today: "Today",
    tomorrow: "Tomorrow",
    restoresAt: "Power scheduled back at",
    outageStartsAt: "Scheduled outage starts at",
    outageEndsAt: "Scheduled outage ends at",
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
    restoresAt: "Живлення за графіком відновиться о",
    outageStartsAt: "Планове відключення починається о",
    outageEndsAt: "Планове відключення закінчується о",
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
    restoresAt: "Питание по графику вернётся в",
    outageStartsAt: "Плановое отключение начнётся в",
    outageEndsAt: "Плановое отключение закончится в",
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
function Ra(n, t) {
  const r = (n.language === "auto" ? t?.language : n.language)?.toLowerCase().split(/[-_]/)[0];
  return Object.hasOwn(Ar, r) ? { language: r, labels: Ar[r] } : { language: "en", labels: Ar.en };
}
function Pr(n, t, e = !1) {
  const r = Math.ceil(n / 1e3), o = Math.floor(r / 3600), i = Math.floor(r % 3600 / 60), s = r % 60, a = [];
  return o && a.push(`${o} ${t.hour}`), i && a.push(`${i} ${t.minute}`), s && (!e || o === 0) && a.push(`${s} ${t.second}`), a.join(" ") || `0 ${t.minute}`;
}
const Ya = "http://www.w3.org/2000/svg";
function I(n, t, e) {
  const r = document.createElement(n);
  return t !== void 0 && (r.textContent = t), e && (r.className = e), r;
}
function fn(n, t) {
  const e = document.createElementNS(Ya, n);
  for (const [r, o] of Object.entries(t))
    e.setAttribute(r, o);
  return e;
}
class Na extends HTMLElement {
  constructor() {
    super(), this.controller = new $a(() => this.render()), this.attachShadow({ mode: "open" }), this.card = I("ha-card"), this.shadowRoot.append(I("style", xa), this.card);
  }
  setConfig(t) {
    this.controller.setConfig(gs(t)), this.render();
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
    const { language: s, labels: a } = Ra(t, e);
    this.labels = a, this.marker = null, this.days = [];
    const c = I("header");
    if (t.title !== "" && c.append(I("h2", t.title ?? a.title)), t.show_grid_status && t.grid_sensor) {
      const f = e?.states[t.grid_sensor]?.state, g = f === t.grid_on_state ? a.gridOn : ["on", "off"].includes(f) ? a.gridOff : a.gridUnknown;
      c.append(I("p", `${a.grid}: ${g}`));
    }
    if (this.next = I("p", void 0, "muted"), c.append(this.next), this.card.replaceChildren(c), !o) {
      this.card.append(I("p", a.loading, "muted")), this.next.hidden = !0;
      return;
    }
    const { zone: u, days: m } = o;
    this.date = new Intl.DateTimeFormat(s, {
      timeZone: u,
      dateStyle: "medium"
    }), this.time = new Intl.DateTimeFormat(s, {
      timeZone: u,
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }), this.timeWithOffset = new Intl.DateTimeFormat(s, {
      timeZone: u,
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
      timeZoneName: "shortOffset"
    });
    const d = Date.now();
    this.days = m.map(
      (f) => Ca(f, this.controller.publication(f, d), i)
    ), this.days.forEach((f, g) => {
      (g === 0 ? t.show_today : t.show_tomorrow) && this.card.append(this.renderDay(f, g, r));
    }), this.tick(d);
  }
  renderDay(t, e, r) {
    const { config: o } = this.controller, { labels: i } = this, s = I("section"), a = I("div", void 0, "heading"), c = I("time", this.date.format(t.start), "muted");
    if (c.dateTime = t.date, a.append(
      I("h3", e === 0 ? i.today : i.tomorrow),
      c
    ), s.append(a), t.publication === "unpublished") {
      if (s.append(I("p", i.unpublished, "muted")), e === 1) return s;
    } else (r !== "ready" || t.publication === "unknown") && s.append(
      I("p", i[r === "ready" ? "unknown" : r], "muted")
    );
    if (s.append(
      this.renderTimeline(t, e === 0 && o.show_current_time)
    ), o.show_totals && t.totals) {
      const u = I("dl");
      for (const m of ["on", "off"]) {
        const d = I("div");
        d.append(
          I("dt", i[`${m}Total`]),
          I("dd", Pr(t.totals[m], i))
        ), u.append(d);
      }
      s.append(u);
    }
    if (o.show_intervals && t.outages.length) {
      const u = I("ul", void 0, "intervals");
      u.setAttribute("aria-label", i.intervals);
      for (const m of t.outages)
        u.append(I("li", this.intervalText(t, m)));
      s.append(u);
    } else o.show_intervals && t.totals && s.append(I("p", i.noOutages, "muted"));
    return s;
  }
  intervalText(t, e) {
    const o = t.end - t.start === 864e5 ? this.time : this.timeWithOffset, i = o.format(e.start), s = e.end === t.end ? "24:00" : o.format(e.end);
    return `${i}–${s} · ${Pr(e.end - e.start, this.labels)}`;
  }
  renderTimeline(t, e) {
    const r = I("div"), o = fn("svg", {
      class: "track",
      viewBox: "0 0 1000 28",
      preserveAspectRatio: "none",
      role: "group",
      "aria-label": `${this.date.format(t.start)} · 00:00–24:00`
    }), i = I("p", void 0, "detail");
    i.hidden = !0;
    let s = null;
    function a(d) {
      i.textContent = d ?? "", i.hidden = !d;
    }
    for (const d of t.segments) {
      const f = fn("rect", {
        x: this.position(t, d.start),
        y: 0,
        height: 28,
        width: this.position(t, d.end) - this.position(t, d.start),
        class: `segment ${d.type}`,
        tabindex: 0,
        role: "button",
        "aria-pressed": "false"
      }), g = `${this.labels[d.type]} · ${this.intervalText(t, d)}`;
      f.setAttribute("aria-label", g);
      const y = () => {
        const p = s?.rect === f;
        s?.rect.setAttribute("aria-pressed", "false"), s = p ? null : { rect: f, text: g }, f.setAttribute("aria-pressed", String(!p)), a(s?.text);
      };
      f.addEventListener("pointerenter", () => a(g)), f.addEventListener("pointerleave", () => a(s?.text)), f.addEventListener("focus", () => a(g)), f.addEventListener("blur", () => a(s?.text)), f.addEventListener("click", y), f.addEventListener("keydown", (p) => {
        (p.key === " " || p.key === "Enter") && (p.preventDefault(), y()), p.key === "Escape" && s && (s.rect.setAttribute("aria-pressed", "false"), s = null, a());
      }), o.append(f);
    }
    const c = I("div", void 0, "transitions"), u = [];
    for (const [d, f] of t.segments.entries()) {
      const g = t.segments[d - 1];
      if (!g || g.type === "off" == (f.type === "off"))
        continue;
      const y = f.type === "off" ? this.labels.outageStartsAt : f.type === "on" ? this.labels.restoresAt : this.labels.outageEndsAt, p = this.position(t, f.start), w = u.findIndex((M) => p - M >= 180), v = w < 0 ? u.length : w;
      u[v] = p;
      const E = this.time.format(f.start), D = I("span", E, "transition-time");
      D.setAttribute("role", "img"), D.setAttribute(
        "aria-label",
        `${y} ${this.timeWithOffset.format(f.start)}`
      ), D.title = D.getAttribute("aria-label"), D.style.setProperty("--position", `${p / 10}%`), D.style.gridRow = String(v + 1), c.append(D), o.append(
        fn("line", {
          x1: p,
          x2: p,
          y1: 0,
          y2: 28,
          class: "transition-marker",
          "aria-hidden": "true"
        })
      );
    }
    if (e) {
      const d = fn("g", { "aria-hidden": "true" });
      for (const f of ["marker-halo", "marker"])
        d.append(
          fn("line", { x1: 0, x2: 0, y1: 0, y2: 28, class: f })
        );
      o.append(d), this.marker = d;
    }
    const m = I("div", void 0, "axis");
    m.append(I("span", "00:00"));
    for (const { label: d, at: f } of Da(
      t.date,
      this.controller.range.zone
    )) {
      if (f <= t.start || f >= t.end) continue;
      const g = I("span", d, "tick");
      g.style.left = `${this.position(t, f) / 10}%`, m.append(g);
    }
    return m.append(I("span", "24:00")), c.childElementCount && r.append(c), r.append(o, m, i), r;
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
    const e = ka(this.days, t), r = this.controller.config.show_countdown && e ? ` · ${this.labels.remaining} ${Pr(e.at - t, this.labels, !0)}` : "", o = e ? `${this.labels.next}: ${this.date.format(e.at)}, ${this.timeWithOffset.format(e.at)} · ${this.labels[e.type]}${r}` : this.labels.nextUnknown;
    this.next.textContent !== o && (this.next.textContent = o);
  }
}
customElements.get("outage-schedule-card") || (customElements.define("outage-schedule-card", Na), window.customCards ??= [], window.customCards.push({
  type: "outage-schedule-card",
  name: "Outage Schedule Card"
}));
