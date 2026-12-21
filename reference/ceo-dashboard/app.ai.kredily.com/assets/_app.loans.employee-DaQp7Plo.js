import {
    i as e
} from "./chunk-aKtaBQYM.js";
import {
    t
} from "./react-DxZHKUKd.js";
import {
    t as n
} from "./jsx-runtime-BqYSgJeI.js";
import {
    C as r,
    S as i,
    f as a,
    h as o,
    l as s,
    x as c
} from "./schemas-0EXweDvc.js";
import {
    B as l,
    E as u,
    O as d,
    R as f,
    S as p,
    _ as m,
    a as h,
    c as g,
    d as _,
    f as v,
    g as y,
    h as b,
    i as x,
    k as S,
    l as C,
    n as w,
    o as T,
    r as E,
    s as D,
    t as O,
    u as k,
    v as ee,
    w as A,
    z as j
} from "./Feedback-Bc6XKMxu.js";
var M = e(t(), 1),
    te = e => e.type === `checkbox`,
    ne = e => e instanceof Date,
    N = e => e == null,
    re = e => typeof e == `object`,
    P = e => !N(e) && !Array.isArray(e) && re(e) && !ne(e),
    ie = e => P(e) && e.target ? te(e.target) ? e.target.checked : e.target.value : e,
    ae = (e, t) => t.split(`.`).some((t, n, r) => !isNaN(Number(t)) && e.has(r.slice(0, n).join(`.`))),
    oe = e => {
        let t = e.constructor && e.constructor.prototype;
        return P(t) && t.hasOwnProperty(`isPrototypeOf`)
    },
    se = typeof window < `u` && window.HTMLElement !== void 0 && typeof document < `u`;

function F(e) {
    if (e instanceof Date) return new Date(e);
    let t = typeof FileList < `u` && e instanceof FileList;
    if (se && (e instanceof Blob || t)) return e;
    let n = Array.isArray(e);
    if (!n && !(P(e) && oe(e))) return e;
    let r = n ? [] : Object.create(Object.getPrototypeOf(e));
    for (let t in e) Object.prototype.hasOwnProperty.call(e, t) && (r[t] = F(e[t]));
    return r
}
var ce = {
        BLUR: `blur`,
        FOCUS_OUT: `focusout`,
        CHANGE: `change`,
        SUBMIT: `submit`,
        TRIGGER: `trigger`,
        VALID: `valid`
    },
    le = {
        onBlur: `onBlur`,
        onChange: `onChange`,
        onSubmit: `onSubmit`,
        onTouched: `onTouched`,
        all: `all`
    },
    ue = {
        max: `max`,
        min: `min`,
        maxLength: `maxLength`,
        minLength: `minLength`,
        pattern: `pattern`,
        required: `required`,
        validate: `validate`
    },
    de = `form`,
    fe = `root`,
    pe = [`__proto__`, `constructor`, `prototype`],
    me = e => /^\w*$/.test(e),
    I = e => e === void 0,
    he = e => e.split(/[.[\]'"]/g).filter(Boolean),
    L = (e, t, n) => {
        if (!t || !P(e)) return n;
        let r = me(t) ? [t] : he(t);
        if (r.some(e => pe.includes(e))) return n;
        let i = r.reduce((e, t) => N(e) ? void 0 : e[t], e);
        return I(i) || i === e ? I(e[t]) ? n : e[t] : i
    },
    ge = e => typeof e == `boolean`,
    R = e => typeof e == `function`,
    z = (e, t, n) => {
        let r = -1,
            i = me(t) ? [t] : he(t),
            a = i.length,
            o = a - 1;
        for (; ++r < a;) {
            let t = i[r],
                a = n;
            if (r !== o) {
                let n = e[t];
                a = P(n) || Array.isArray(n) ? n : isNaN(+i[r + 1]) ? {} : []
            }
            if (pe.includes(t)) return;
            e[t] = a, e = e[t]
        }
    },
    _e = M.createContext(null);
_e.displayName = `HookFormControlContext`;
var ve = (e, t, n, r = !0) => {
        let i = {};
        for (let a in e) Object.defineProperty(i, a, {
            get: () => {
                let i = a;
                return t._proxyFormState[i] !== le.all && (t._proxyFormState[i] = !r || le.all), n && (n[i] = !0), e[i]
            }
        });
        return i
    },
    ye = se ? M.useLayoutEffect : M.useEffect,
    B = e => typeof e == `string`,
    be = (e, t, n, r, i) => B(e) ? (r && t.watch.add(e), L(n, e, i)) : Array.isArray(e) ? e.map(e => (r && t.watch.add(e), L(n, e))) : (r && (t.watchAll = !0), n),
    xe = e => N(e) || !re(e),
    Se = (e, t) => t.length === 0 && !Array.isArray(e) && !oe(e);

function Ce(e, t, n = new WeakSet) {
    if (e === t) return !0;
    if (xe(e) || xe(t)) return Object.is(e, t);
    if (ne(e) && ne(t)) return Object.is(e.getTime(), t.getTime());
    let r = Object.keys(e),
        i = Object.keys(t);
    if (r.length !== i.length) return !1;
    if (Se(e, r) || Se(t, i)) return Object.is(e, t);
    if (n.has(e) || n.has(t)) return !0;
    n.add(e), n.add(t);
    for (let i of r) {
        let r = e[i];
        if (!(i in t)) return !1;
        if (i !== `ref`) {
            let e = t[i];
            if (ne(r) && ne(e) || (P(r) || Array.isArray(r)) && (P(e) || Array.isArray(e)) ? !Ce(r, e, n) : !Object.is(r, e)) return !1
        }
    }
    return !0
}
var we = M.createContext(null);
we.displayName = `HookFormContext`;
var Te = (e, t, n, r, i) => t ? { ...n[e],
        types: { ...n[e] && n[e].types ? n[e].types : {},
            [r]: i || !0
        }
    } : {},
    Ee = e => Array.isArray(e) ? e.filter(Boolean) : [],
    De = e => Array.isArray(e) ? e : [e],
    Oe = () => {
        let e = [];
        return {
            get observers() {
                return e
            },
            next: t => {
                for (let n of e) n.next && n.next(t)
            },
            subscribe: t => (e.push(t), {
                unsubscribe: () => {
                    e = e.filter(e => e !== t)
                }
            }),
            unsubscribe: () => {
                e = []
            }
        }
    };

function ke(e, t) {
    let n = {};
    for (let r in e)
        if (e.hasOwnProperty(r)) {
            let i = e[r],
                a = t[r];
            if (i && P(i) && a) {
                let e = ke(i, a);
                P(e) && (n[r] = e)
            } else e[r] && (n[r] = a)
        }
    return n
}
var V = e => P(e) && !Object.keys(e).length,
    Ae = e => e.type === `file`,
    je = e => {
        if (!se) return !1;
        let t = e ? e.ownerDocument : 0;
        return e instanceof(t && t.defaultView ? t.defaultView.HTMLElement : HTMLElement)
    },
    Me = e => e.type === `select-multiple`,
    Ne = e => e.type === `radio`,
    Pe = e => Ne(e) || te(e),
    Fe = e => je(e) && e.isConnected;

function Ie(e, t) {
    let n = t.slice(0, -1).length,
        r = 0;
    for (; r < n;) {
        if (N(e)) {
            e = void 0;
            break
        }
        e = e[t[r]], r++
    }
    return e
}

function Le(e) {
    for (let t in e)
        if (e.hasOwnProperty(t) && !I(e[t])) return !1;
    return !0
}

function H(e, t) {
    if (B(t) && Object.prototype.hasOwnProperty.call(e, t)) return delete e[t], e;
    let n = Array.isArray(t) ? t : me(t) ? [t] : he(t),
        r = n.length === 1 ? e : Ie(e, n),
        i = n.length - 1,
        a = n[i];
    return r && delete r[a], i !== 0 && (P(r) && V(r) || Array.isArray(r) && Le(r)) && H(e, n.slice(0, -1)), e
}
var Re = e => {
    for (let t in e)
        if (R(e[t])) return !0;
    return !1
};

function ze(e) {
    return Array.isArray(e) || P(e) && !Re(e)
}

function Be(e, t = {}) {
    for (let n in e) {
        let r = e[n];
        ze(r) ? (t[n] = Array.isArray(r) ? [] : {}, Be(r, t[n])) : I(r) || (t[n] = !0)
    }
    return t
}

function Ve(e) {
    if (e !== !1) {
        if (e === !0) return !0;
        if (Array.isArray(e)) {
            let t = e.map(e => Ve(e));
            return t.some(e => e !== void 0) ? t : void 0
        }
        if (P(e)) {
            let t = {};
            for (let n in e) {
                let r = Ve(e[n]);
                I(r) || (t[n] = r)
            }
            return Object.keys(t).length ? t : void 0
        }
    }
}

function He(e, t, n) {
    n || = Be(t);
    for (let r in e) {
        let i = e[r];
        if (ze(i)) I(t) || xe(n[r]) ? n[r] = Be(i, Array.isArray(i) ? [] : {}) : He(i, N(t) ? {} : t[r], n[r]);
        else {
            let e = t[r];
            n[r] = !Ce(i, e)
        }
    }
    return Ve(n) || {}
}
var Ue = {
        value: !1,
        isValid: !1
    },
    We = {
        value: !0,
        isValid: !0
    },
    Ge = e => {
        if (Array.isArray(e)) {
            if (e.length > 1) {
                let t = e.filter(e => e && e.checked && !e.disabled).map(e => e.value);
                return {
                    value: t,
                    isValid: !!t.length
                }
            }
            return e[0].checked && !e[0].disabled ? e[0].attributes && !I(e[0].attributes.value) ? I(e[0].value) || e[0].value === `` ? We : {
                value: e[0].value,
                isValid: !0
            } : We : Ue
        }
        return Ue
    },
    Ke = (e, {
        valueAsNumber: t,
        valueAsDate: n,
        setValueAs: r
    }) => I(e) ? e : t ? e === `` ? NaN : e && +e : n && B(e) ? new Date(e) : r ? r(e) : e,
    qe = {
        isValid: !1,
        value: null
    },
    Je = e => Array.isArray(e) ? e.reduce((e, t) => t && t.checked && !t.disabled ? {
        isValid: !0,
        value: t.value
    } : e, qe) : qe;

function Ye(e) {
    let t = e.ref;
    return Ae(t) ? t.files : Ne(t) ? Je(e.refs).value : Me(t) ? [...t.selectedOptions].map(({
        value: e
    }) => e) : te(t) ? Ge(e.refs).value : Ke(I(t.value) ? e.ref.value : t.value, e)
}
var Xe = (e, t, n, r) => {
        let i = {};
        for (let n of e) {
            let e = L(t, n);
            e && z(i, n, e._f)
        }
        return {
            criteriaMode: n,
            names: [...e],
            fields: i,
            shouldUseNativeValidation: r
        }
    },
    Ze = e => e instanceof RegExp,
    Qe = e => I(e) ? e : Ze(e) ? e.source : P(e) ? Ze(e.value) ? e.value.source : e.value : e,
    $e = e => ({
        isOnSubmit: !e || e === le.onSubmit,
        isOnBlur: e === le.onBlur,
        isOnChange: e === le.onChange,
        isOnAll: e === le.all,
        isOnTouch: e === le.onTouched
    }),
    et = `AsyncFunction`,
    tt = e => !!e && !!e.validate && !!(R(e.validate) && e.validate.constructor.name === et || P(e.validate) && Object.values(e.validate).find(e => e.constructor.name === et)),
    nt = e => e.mount && (e.required || e.min || e.max || e.maxLength || e.minLength || e.pattern || e.validate),
    rt = (e, t, n) => !n && (t.watchAll || t.watch.has(e) || [...t.watch].some(t => e.startsWith(`${t}.`))),
    it = (e, t, n, r) => {
        for (let i of n || Object.keys(e)) {
            let n = L(e, i);
            if (n) {
                let {
                    _f: e,
                    ...a
                } = n;
                if (e) {
                    if (e.refs && e.refs[0] && t(e.refs[0], i) && !r || e.ref && t(e.ref, e.name) && !r) return !0;
                    if (it(a, t)) break
                } else if (P(a) && it(a, t)) break
            }
        }
    };

function at(e, t, n) {
    let r = L(e, n);
    if (r || me(n)) return {
        error: r,
        name: n
    };
    let i = n.split(`.`);
    for (; i.length;) {
        let r = i.join(`.`),
            a = L(t, r),
            o = L(e, r);
        if (a && !Array.isArray(a) && n !== r) return {
            name: n
        };
        if (o && o.type) return {
            name: r,
            error: o
        };
        if (o && o.root && o.root.type) return {
            name: `${r}.root`,
            error: o.root
        };
        i.pop()
    }
    return {
        name: n
    }
}
var ot = (e, t, n, r) => {
        n(e);
        let {
            name: i,
            ...a
        } = e;
        return V(a) || r && Object.keys(a).length >= Object.keys(t).length || Object.keys(a).find(e => t[e] === (!r || le.all))
    },
    st = (e, t, n) => !e || !t || e === t || De(e).some(e => e && (n ? e === t : e.startsWith(t) || t.startsWith(e))),
    ct = (e, t, n, r, i) => i.isOnAll ? !1 : !n && i.isOnTouch ? !(t || e) : (n ? r.isOnBlur : i.isOnBlur) ? !e : (n ? r.isOnChange : i.isOnChange) ? e : !0,
    lt = (e, t) => !Ee(L(e, t)).length && H(e, t),
    ut = (e, t, n) => {
        let r = L(e, n),
            i = Array.isArray(r) ? r : [];
        return z(i, fe, t[n]), z(e, n, i), e
    };

function dt(e, t, n = `validate`) {
    if (B(e) || Array.isArray(e) && e.every(B) || ge(e) && !e) return {
        type: n,
        message: B(e) ? e : ``,
        ref: t
    }
}
var ft = e => P(e) && !Ze(e) ? e : {
        value: e,
        message: ``
    },
    pt = async (e, t, n, r, i, a) => {
        let {
            ref: o,
            refs: s,
            required: c,
            maxLength: l,
            minLength: u,
            min: d,
            max: f,
            pattern: p,
            validate: m,
            name: h,
            valueAsNumber: g,
            mount: _
        } = e._f, v = L(n, h);
        if (!_ || t.has(h)) return {};
        let y = s ? s[0] : o,
            b = e => {
                i && y.reportValidity && (y.setCustomValidity(ge(e) ? `` : e || ``), y.reportValidity())
            },
            x = {},
            S = Ne(o),
            C = te(o),
            w = S || C,
            T = (g || Ae(o)) && I(o.value) && I(v) || je(o) && o.value === `` || v === `` || Array.isArray(v) && !v.length,
            E = Te.bind(null, h, r, x),
            D = (e, t, n, r = ue.maxLength, i = ue.minLength) => {
                let a = e ? t : n;
                x[h] = {
                    type: e ? r : i,
                    message: a,
                    ref: o,
                    ...E(e ? r : i, a)
                }
            };
        if (a ? !Array.isArray(v) || !v.length : c && (!w && (T || N(v)) || ge(v) && !v || C && !Ge(s).isValid || S && !Je(s).isValid)) {
            let {
                value: e,
                message: t
            } = B(c) ? {
                value: !!c,
                message: c
            } : ft(c);
            if (e && (x[h] = {
                    type: ue.required,
                    message: t,
                    ref: y,
                    ...E(ue.required, t)
                }, !r)) return b(t), x
        }
        if (!T && (!N(d) || !N(f))) {
            let e, t, n = ft(f),
                i = ft(d);
            if (!N(v) && !isNaN(v)) {
                let r = o.valueAsNumber || v && +v;
                N(n.value) || (e = r > n.value), N(i.value) || (t = r < i.value)
            } else {
                let r = o.valueAsDate || new Date(v),
                    a = e => new Date(new Date().toDateString() + ` ` + e),
                    s = o.type == `time`,
                    c = o.type == `week`;
                B(n.value) && v && (e = s ? a(v) > a(n.value) : c ? v > n.value : r > new Date(n.value)), B(i.value) && v && (t = s ? a(v) < a(i.value) : c ? v < i.value : r < new Date(i.value))
            }
            if ((e || t) && (D(!!e, n.message, i.message, ue.max, ue.min), !r)) return b(x[h].message), x
        }
        if ((l || u) && !T && (B(v) || a && Array.isArray(v))) {
            let e = ft(l),
                t = ft(u),
                n = !N(e.value) && v.length > +e.value,
                i = !N(t.value) && v.length < +t.value;
            if ((n || i) && (D(n, e.message, t.message), !r)) return b(x[h].message), x
        }
        if (p && !T && B(v)) {
            let {
                value: e,
                message: t
            } = ft(p);
            if (Ze(e) && !v.match(e) && (x[h] = {
                    type: ue.pattern,
                    message: t,
                    ref: o,
                    ...E(ue.pattern, t)
                }, !r)) return b(t), x
        }
        if (m) {
            if (R(m)) {
                let e = dt(await m(v, n), y);
                if (e && (x[h] = { ...e,
                        ...E(ue.validate, e.message)
                    }, !r)) return b(e.message), x
            } else if (P(m)) {
                let e = {};
                for (let t in m) {
                    if (!V(e) && !r) break;
                    let i = dt(await m[t](v, n), y, t);
                    i && (e = { ...i,
                        ...E(t, i.message)
                    }, b(i.message), r && (x[h] = e))
                }
                if (!V(e) && (x[h] = {
                        ref: y,
                        ...e
                    }, !r)) return x
            }
        }
        return b(!0), x
    },
    mt = {
        mode: le.onSubmit,
        reValidateMode: le.onChange,
        shouldFocusError: !0
    },
    ht = {
        submitCount: 0,
        isDirty: !1,
        isReady: !1,
        isValidating: !1,
        isSubmitted: !1,
        isSubmitting: !1,
        isSubmitSuccessful: !1,
        isValid: !1,
        touchedFields: {},
        dirtyFields: {},
        validatingFields: {}
    };

function gt(e = {}) {
    let t = { ...mt,
            ...e
        },
        n = { ...F(ht),
            isLoading: R(t.defaultValues),
            errors: t.errors || {},
            disabled: t.disabled || !1
        },
        r = {},
        i = (P(t.defaultValues) || P(t.values)) && F(t.defaultValues || t.values) || {},
        a = t.shouldUnregister ? {} : F(i),
        o = {
            action: !1,
            mount: !1,
            watch: !1,
            keepIsValid: !1
        },
        s = {
            mount: new Set,
            disabled: new Set,
            unMount: new Set,
            array: new Set,
            watch: new Set,
            registerName: new Set
        },
        c, l = 0,
        u = {
            isDirty: !1,
            dirtyFields: !1,
            validatingFields: !1,
            touchedFields: !1,
            isValidating: !1,
            isValid: !1,
            errors: !1
        },
        d = { ...u
        },
        f = { ...d
        },
        p = {
            array: Oe(),
            state: Oe()
        },
        m = t.criteriaMode === le.all,
        h = e => t => {
            clearTimeout(l), l = setTimeout(e, t)
        },
        g = async e => {
            if (!o.keepIsValid && !t.disabled && (d.isValid || f.isValid || e)) {
                let e;
                t.resolver ? (e = V((await E()).errors), _()) : e = await k({
                    fields: r,
                    onlyCheckValid: !0,
                    eventType: ce.VALID
                }), e !== n.isValid && p.state.next({
                    isValid: e
                })
            }
        },
        _ = (e, r) => {
            !t.disabled && (d.isValidating || d.validatingFields || f.isValidating || f.validatingFields) && ((e || Array.from(s.mount)).forEach(e => {
                e && (r ? z(n.validatingFields, e, r) : H(n.validatingFields, e))
            }), p.state.next({
                validatingFields: n.validatingFields,
                isValidating: !V(n.validatingFields)
            }))
        },
        v = () => {
            n.dirtyFields = He(i, a)
        },
        y = (e, i = [], s, c, l = !0, u = !0) => {
            if (c && s && !t.disabled) {
                if (o.action = !0, u && Array.isArray(L(r, e))) {
                    let t = s(L(r, e), c.argA, c.argB);
                    l && z(r, e, t)
                }
                if (u && Array.isArray(L(n.errors, e))) {
                    let t = s(L(n.errors, e), c.argA, c.argB);
                    l && z(n.errors, e, t), lt(n.errors, e)
                }
                if ((d.touchedFields || f.touchedFields) && u && Array.isArray(L(n.touchedFields, e))) {
                    let t = s(L(n.touchedFields, e), c.argA, c.argB);
                    l && z(n.touchedFields, e, t)
                }(d.dirtyFields || f.dirtyFields) && v(), p.state.next({
                    name: e,
                    isDirty: A(e, i),
                    dirtyFields: n.dirtyFields,
                    errors: n.errors,
                    isValid: n.isValid
                })
            } else z(a, e, i)
        },
        b = (e, t) => {
            z(n.errors, e, t), p.state.next({
                errors: n.errors
            })
        },
        x = e => {
            n.errors = e, p.state.next({
                errors: n.errors,
                isValid: !1
            })
        },
        S = e => {
            let t = me(e) ? [e] : he(e),
                n = a,
                r = i;
            for (let e = 0; e < t.length - 1; e++) {
                let i = t[e];
                if (n = N(n) ? n : n[i], r = N(r) ? r : r[i], n === null && r !== null) return !0
            }
            return !1
        },
        C = (e, t, s, c) => {
            let l = L(r, e);
            if (l) {
                if (S(e)) return;
                let r = I(L(a, e)),
                    u = L(a, e, I(s) ? L(i, e) : s);
                I(u) || c && c.defaultChecked || t ? z(a, e, t ? u : Ye(l._f)) : re(e, u), o.mount && !o.action && (g(), r && n.isDirty && (d.isDirty || f.isDirty) && (A() || (n.isDirty = !1, p.state.next({ ...n
                }))))
            }
        },
        w = (e, r, o, s, c) => {
            let l = !1,
                u = !1,
                m = {
                    name: e
                };
            if (!t.disabled) {
                if (!o || s) {
                    (d.isDirty || f.isDirty) && (u = n.isDirty, n.isDirty = m.isDirty = A(), l = u !== m.isDirty);
                    let t = Ce(L(i, e), r);
                    u = !!L(n.dirtyFields, e), t === n.isDirty ? t ? H(n.dirtyFields, e) : z(n.dirtyFields, e, !0) : n.dirtyFields = He(i, a), m.dirtyFields = n.dirtyFields, l || = (d.dirtyFields || f.dirtyFields) && u !== !t
                }
                if (o) {
                    let t = L(n.touchedFields, e);
                    t || (z(n.touchedFields, e, o), m.touchedFields = n.touchedFields, l || = (d.touchedFields || f.touchedFields) && t !== o)
                }
                l && c && p.state.next(m)
            }
            return l ? m : {}
        },
        T = (e, r, i, a) => {
            let o = L(n.errors, e),
                s = (d.isValid || f.isValid) && ge(r) && n.isValid !== r;
            if (t.delayError && i ? (c = h(() => b(e, i)), c(t.delayError)) : (clearTimeout(l), c = null, i ? z(n.errors, e, i) : H(n.errors, e)), (i ? !Ce(o, i) : o) || !V(a) || s) {
                let t = { ...a,
                    ...s && ge(r) ? {
                        isValid: r
                    } : {},
                    errors: n.errors,
                    name: e
                };
                n = { ...n,
                    ...t
                }, p.state.next(t)
            }
        },
        E = async e => (_(e, !0), await t.resolver(a, t.context, Xe(e || s.mount, r, t.criteriaMode, t.shouldUseNativeValidation))),
        D = async e => {
            let {
                errors: t
            } = await E(e);
            if (_(e), e)
                for (let r of e) {
                    let e = L(t, r);
                    e ? s.array.has(r) && P(e) && !Object.keys(e).some(e => !Number.isNaN(Number(e))) ? ut(n.errors, {
                        [r]: e
                    }, r) : z(n.errors, r, e) : H(n.errors, r)
                } else n.errors = t;
            return t
        },
        O = async ({
            name: t,
            eventType: r
        }) => {
            if (e.validate) {
                let i = await e.validate({
                    formValues: a,
                    formState: n,
                    name: t,
                    eventType: r
                });
                if (P(i))
                    for (let e in i) {
                        let t = i[e];
                        t && Ie(`${de}.${e}`, {
                            message: B(t.message) ? t.message : ``,
                            type: t.type || ue.validate
                        })
                    } else B(i) || !i ? Ie(de, {
                        message: i || ``,
                        type: ue.validate
                    }) : Ne(de);
                return i
            }
            return !0
        },
        k = async ({
            fields: r,
            onlyCheckValid: i,
            name: o,
            eventType: c,
            context: l = {
                valid: !0,
                runRootValidation: !1
            }
        }) => {
            if (e.validate && (l.runRootValidation = !0, !await O({
                    name: o,
                    eventType: c
                }) && (l.valid = !1, i))) return l.valid;
            for (let o in r) {
                let u = r[o];
                if (u) {
                    let {
                        _f: r,
                        ...p
                    } = u;
                    if (r) {
                        let o = s.array.has(r.name),
                            c = u._f && tt(u._f),
                            p = d.validatingFields || d.isValidating || f.validatingFields || f.isValidating;
                        c && p && _([r.name], !0);
                        let h = await pt(u, s.disabled, a, m, t.shouldUseNativeValidation && !i, o);
                        if (c && p && _([r.name]), h[r.name] && (l.valid = !1, i) || (!i && (L(h, r.name) ? o ? ut(n.errors, h, r.name) : z(n.errors, r.name, h[r.name]) : H(n.errors, r.name)), e.shouldUseNativeValidation && h[r.name])) break
                    }!V(p) && await k({
                        context: l,
                        onlyCheckValid: i,
                        fields: p,
                        name: o,
                        eventType: c
                    })
                }
            }
            return l.valid
        },
        ee = () => {
            for (let e of s.unMount) {
                let t = L(r, e);
                t && (t._f.refs ? t._f.refs.every(e => !Fe(e)) : !Fe(t._f.ref)) && Be(e)
            }
            s.unMount = new Set
        },
        A = (e, n) => !t.disabled && (e && n && z(a, e, n), !Ce(we(), i)),
        j = (e, t, n) => be(e, s, { ...o.mount ? a : I(t) ? i : B(e) ? {
                [e]: t
            } : t
        }, n, t),
        M = e => Ee(L(o.mount ? a : i, e, t.shouldUnregister ? L(i, e, []) : [])),
        re = (e, t, n = {}, i = !1) => {
            let o = L(r, e),
                s = t;
            if (o) {
                let n = o._f;
                n && (!n.disabled && z(a, e, Ke(t, n)), s = je(n.ref) && N(t) ? `` : t, Me(n.ref) ? [...n.ref.options].forEach(e => e.selected = s.includes(e.value)) : n.refs ? te(n.ref) ? n.refs.forEach(e => {
                    (!e.defaultChecked || !e.disabled) && (Array.isArray(s) ? e.checked = !!s.find(t => t === e.value) : e.checked = s === e.value || !!s)
                }) : n.refs.forEach(e => e.checked = e.value === s) : Ae(n.ref) ? n.ref.value = `` : (n.ref.value = s, n.ref.type || p.state.next({
                    name: e,
                    values: i ? a : F(a)
                })))
            }(n.shouldDirty || n.shouldTouch) && w(e, s, n.shouldTouch, n.shouldDirty, !0), n.shouldValidate && Se(e)
        },
        oe = (e, t, n, i = !1) => {
            for (let a in t) {
                if (!t.hasOwnProperty(a)) return;
                let o = t[a],
                    c = e + `.` + a,
                    l = L(r, c);
                (s.array.has(e) || P(o) || l && !l._f) && !ne(o) ? oe(c, o, n, i) : re(c, o, n, i)
            }
        },
        pe = (e, t, i, c) => {
            let l = L(r, e),
                u = s.array.has(e),
                m = c ? t : F(t),
                h = Ce(L(a, e), m);
            if (h || z(a, e, m), u) p.array.next({
                name: e,
                values: c ? a : F(a)
            }), (d.isDirty || d.dirtyFields || f.isDirty || f.dirtyFields) && i.shouldDirty && (v(), p.state.next({
                name: e,
                dirtyFields: n.dirtyFields,
                isDirty: A(e, m)
            }));
            else {
                let t = Array.isArray(m) && !m.length || V(m);
                !l || l._f || N(m) || t ? re(e, m, i, c) : oe(e, m, i, c)
            }
            if (!h) {
                let t = rt(e, s),
                    r = c ? a : F(a);
                p.state.next({ ...t && n,
                    name: o.mount || t ? e : void 0,
                    values: r
                })
            }
        },
        _e = (e, t, n = {}) => pe(e, t, n, !1),
        ve = (e, t = {}) => {
            let r = R(e) ? e(a) : e;
            if (!Ce(a, r)) {
                a = { ...a,
                    ...r
                };
                for (let e of s.mount) pe(e, L(r, e), t, !0);
                p.state.next({ ...n,
                    name: void 0,
                    type: void 0,
                    values: a
                }), t.shouldValidate && g()
            }
        },
        ye = async i => {
            o.mount = !0;
            let l = i.target,
                u = l.name,
                h = !0,
                v = L(r, u),
                y = e => {
                    h = Number.isNaN(e) || ne(e) && isNaN(e.getTime()) || Ce(e, L(a, u, e))
                },
                b = $e(t.mode),
                x = $e(t.reValidateMode);
            if (v) {
                let o, S, C = l.type ? Ye(v._f) : ie(i),
                    D = i.type === ce.BLUR || i.type === ce.FOCUS_OUT,
                    ee = !nt(v._f) && !e.validate && !t.resolver && !L(n.errors, u) && !v._f.deps || ct(D, L(n.touchedFields, u), n.isSubmitted, x, b),
                    A = rt(u, s, D);
                z(a, u, C), D ? (!l || !l.readOnly) && (v._f.onBlur && v._f.onBlur(i), c && c(0)) : v._f.onChange && v._f.onChange(i);
                let j = w(u, C, D),
                    M = !V(j) || A;
                if (!D && p.state.next({
                        name: u,
                        type: i.type,
                        values: F(a)
                    }), ee) return (d.isValid || f.isValid) && (t.mode === `onBlur` ? D && g() : D || g()), M && p.state.next({
                    name: u,
                    ...A ? {} : j
                });
                if (!t.resolver && e.validate && await O({
                        name: u,
                        eventType: i.type
                    }), !D && A && p.state.next({ ...n
                    }), t.resolver) {
                    let {
                        errors: e
                    } = await E([u]);
                    if (_([u]), y(C), !h) {
                        !V(j) && p.state.next(j);
                        return
                    }
                    let t = at(n.errors, r, u),
                        i = at(e, r, t.name || u);
                    o = i.error, u = i.name, S = V(e)
                } else _([u], !0), o = (await pt(v, s.disabled, a, m, t.shouldUseNativeValidation))[u], _([u]), y(C), h && (o ? S = !1 : (d.isValid || f.isValid) && (S = await k({
                    fields: r,
                    onlyCheckValid: !0,
                    name: u,
                    eventType: i.type
                })));
                h && (v._f.deps && (!Array.isArray(v._f.deps) || v._f.deps.length > 0) && Se(v._f.deps), T(u, S, o, j))
            }
        },
        xe = (e, t) => {
            if (L(n.errors, t) && e.focus) return e.focus(), 1
        },
        Se = async (e, i = {}) => {
            let a, o, c = De(e);
            if (t.resolver) {
                let t = await D(I(e) ? e : c);
                a = V(t), o = e ? !c.some(e => L(t, e)) : a
            } else e ? (o = (await Promise.all(c.map(async e => {
                let t = L(r, e);
                return await k({
                    fields: t && t._f ? {
                        [e]: t
                    } : t,
                    eventType: ce.TRIGGER
                })
            }))).every(Boolean), !(!o && !n.isValid) && g()) : o = a = await k({
                fields: r,
                name: e,
                eventType: ce.TRIGGER
            });
            return p.state.next({ ...!B(e) || (d.isValid || f.isValid) && a !== n.isValid ? {} : {
                    name: e
                },
                ...t.resolver || !e ? {
                    isValid: a
                } : {},
                errors: n.errors
            }), i.shouldFocus && !o && it(r, xe, e ? c : s.mount), o
        },
        we = (e, t) => {
            let r = { ...o.mount ? a : i
            };
            return t && (r = ke(t.dirtyFields ? n.dirtyFields : n.touchedFields, r)), I(e) ? r : B(e) ? L(r, e) : e.map(e => L(r, e))
        },
        Te = (e, t) => ({
            invalid: !!L((t || n).errors, e),
            isDirty: !!L((t || n).dirtyFields, e),
            error: L((t || n).errors, e),
            isValidating: !!L(n.validatingFields, e),
            isTouched: !!L((t || n).touchedFields, e)
        }),
        Ne = e => {
            let t = e ? De(e) : void 0;
            t ? .forEach(e => H(n.errors, e)), t ? t.forEach(e => {
                p.state.next({
                    name: e,
                    errors: n.errors
                })
            }) : p.state.next({
                errors: {}
            })
        },
        Ie = (e, t, i) => {
            let a = (L(r, e, {
                    _f: {}
                })._f || {}).ref,
                {
                    ref: o,
                    message: s,
                    type: c,
                    ...l
                } = L(n.errors, e) || {};
            z(n.errors, e, { ...l,
                ...t,
                ref: a
            }), p.state.next({
                name: e,
                errors: n.errors,
                isValid: !1
            }), i && i.shouldFocus && a && a.focus && a.focus()
        },
        Le = (e, t) => R(e) ? p.state.subscribe({
            next: n => `values` in n && e(n.values || j(void 0, t), n)
        }) : j(e, t, !0),
        Re = e => p.state.subscribe({
            next: t => {
                if (st(e.name, t.name, e.exact) && ot(t, e.formState || d, ft, e.reRenderRoot)) {
                    let r = { ...a
                    };
                    e.callback({
                        values: r,
                        ...n,
                        ...t,
                        defaultValues: i
                    })
                }
            }
        }).unsubscribe,
        ze = e => (o.mount = !0, f = { ...f,
            ...e.formState
        }, Re({ ...e,
            formState: { ...u,
                ...e.formState
            }
        })),
        Be = (e, o = {}) => {
            for (let c of e ? De(e) : s.mount) s.mount.delete(c), s.array.delete(c), o.keepValue || (H(r, c), H(a, c)), !o.keepError && H(n.errors, c), !o.keepDirty && H(n.dirtyFields, c), !o.keepTouched && H(n.touchedFields, c), !o.keepIsValidating && H(n.validatingFields, c), !t.shouldUnregister && !o.keepDefaultValue && H(i, c);
            p.state.next({
                values: F(a)
            }), p.state.next({ ...n,
                ...o.keepDirty ? {
                    isDirty: A()
                } : {}
            }), !o.keepIsValid && g()
        },
        Ve = ({
            disabled: e,
            name: t
        }) => {
            if (ge(e) && o.mount || e || s.disabled.has(t)) {
                let n = s.disabled.has(t) !== !!e;
                e ? s.disabled.add(t) : s.disabled.delete(t), n && o.mount && !o.action && g()
            }
        },
        Ue = (e, n = {}) => {
            let a = L(r, e),
                c = ge(n.disabled) || ge(t.disabled),
                l = !s.registerName.has(e) && a && a._f && !a._f.mount;
            return z(r, e, { ...a || {},
                _f: { ...a && a._f ? a._f : {
                        ref: {
                            name: e
                        }
                    },
                    name: e,
                    mount: !0,
                    ...n
                }
            }), s.mount.add(e), a && !l ? Ve({
                disabled: ge(n.disabled) ? n.disabled : t.disabled,
                name: e
            }) : C(e, !0, n.value), { ...c ? {
                    disabled: n.disabled || t.disabled
                } : {},
                ...t.progressive ? {
                    required: !!n.required,
                    min: Qe(n.min),
                    max: Qe(n.max),
                    minLength: Qe(n.minLength),
                    maxLength: Qe(n.maxLength),
                    pattern: Qe(n.pattern)
                } : {},
                name: e,
                onChange: ye,
                onBlur: ye,
                ref: c => {
                    if (c) {
                        s.registerName.add(e), Ue(e, n), s.registerName.delete(e), a = L(r, e);
                        let t = I(c.value) && c.querySelectorAll && c.querySelectorAll(`input,select,textarea`)[0] || c,
                            o = Pe(t),
                            l = a._f.refs || [];
                        if (o ? l.find(e => e === t) : t === a._f.ref) return;
                        z(r, e, {
                            _f: { ...a._f,
                                ...o ? {
                                    refs: [...l.filter(Fe), t, ...Array.isArray(L(i, e)) ? [{}] : []],
                                    ref: {
                                        type: t.type,
                                        name: e
                                    }
                                } : {
                                    ref: t
                                }
                            }
                        }), C(e, !1, void 0, t)
                    } else a = L(r, e, {}), a._f && (a._f.mount = !1), (t.shouldUnregister || n.shouldUnregister) && !(ae(s.array, e) && o.action) && s.unMount.add(e)
                }
            }
        },
        We = () => t.shouldFocusError && !t.shouldUseNativeValidation && it(r, xe, s.mount),
        Ge = e => {
            ge(e) && (p.state.next({
                disabled: e
            }), it(r, (t, n) => {
                let i = L(r, n);
                i && (t.disabled = i._f.disabled || e, Array.isArray(i._f.refs) && i._f.refs.forEach(t => {
                    t.disabled = i._f.disabled || e
                }))
            }, 0, !1))
        },
        qe = (e, i) => async o => {
            let c;
            o && (o.preventDefault && o.preventDefault(), o.persist && o.persist());
            let l = F(a);
            if (p.state.next({
                    isSubmitting: !0
                }), t.resolver) {
                let {
                    errors: e,
                    values: t
                } = await E();
                _(), n.errors = e, l = F(t)
            } else await k({
                fields: r,
                eventType: ce.SUBMIT
            });
            if (s.disabled.size)
                for (let e of s.disabled) H(l, e);
            if (H(n.errors, fe), V(n.errors)) {
                p.state.next({
                    errors: {}
                });
                try {
                    await e(l, o)
                } catch (e) {
                    c = e
                }
            } else i && await i({ ...n.errors
            }, o), We(), setTimeout(We);
            if (p.state.next({
                    isSubmitted: !0,
                    isSubmitting: !1,
                    isSubmitSuccessful: V(n.errors) && !c,
                    submitCount: n.submitCount + 1,
                    errors: n.errors
                }), c) throw c
        },
        Je = (e, t = {}) => {
            L(r, e) && (I(t.defaultValue) ? _e(e, F(L(i, e))) : (_e(e, t.defaultValue), z(i, e, F(t.defaultValue))), t.keepTouched || H(n.touchedFields, e), t.keepDirty || (H(n.dirtyFields, e), n.isDirty = t.defaultValue ? A(e, F(L(i, e))) : A()), t.keepError || (H(n.errors, e), d.isValid && g()), p.state.next({ ...n
            }))
        },
        Ze = (e, c = {}) => {
            let l = e ? F(e) : i,
                u = F(l),
                f = V(e),
                m = u;
            if (c.keepDefaultValues || (i = l), !c.keepValues) {
                if (c.keepDirtyValues) {
                    let e = new Set([...s.mount, ...Object.keys(He(i, a))]);
                    for (let t of Array.from(e)) {
                        let e = L(n.dirtyFields, t),
                            r = L(a, t),
                            i = L(m, t);
                        e && !I(r) ? z(m, t, r) : !e && !I(i) && _e(t, i)
                    }
                } else {
                    if (se && I(e))
                        for (let e of s.mount) {
                            let t = L(r, e);
                            if (t && t._f) {
                                let e = Array.isArray(t._f.refs) ? t._f.refs[0] : t._f.ref;
                                if (je(e)) {
                                    let t = e.closest(`form`);
                                    if (t) {
                                        t.reset();
                                        break
                                    }
                                }
                            }
                        }
                    if (c.keepFieldsRef)
                        for (let e of s.mount) _e(e, L(m, e));
                    else r = {}
                }
                if (t.shouldUnregister) {
                    if (a = c.keepDefaultValues ? F(i) : {}, c.keepFieldsRef)
                        for (let e of s.mount) z(a, e, L(m, e))
                } else a = F(m);
                p.array.next({
                    values: { ...m
                    }
                }), p.state.next({
                    values: { ...m
                    }
                })
            }
            s = {
                mount: c.keepDirtyValues ? s.mount : new Set,
                unMount: new Set,
                array: new Set,
                registerName: new Set,
                disabled: new Set,
                watch: new Set,
                watchAll: !1,
                focus: ``
            }, o.mount = !d.isValid || !!c.keepIsValid || !!c.keepDirtyValues || !t.shouldUnregister && !V(m), o.watch = !!t.shouldUnregister, o.keepIsValid = !!c.keepIsValid, o.action = !1, c.keepErrors || (n.errors = {}), p.state.next({
                submitCount: c.keepSubmitCount ? n.submitCount : 0,
                isDirty: f ? !1 : c.keepDirty ? n.isDirty : c.keepValues ? A() : !!(c.keepDefaultValues && !Ce(e, i)),
                isSubmitted: c.keepIsSubmitted ? n.isSubmitted : !1,
                dirtyFields: f ? {} : c.keepDirtyValues ? c.keepDefaultValues && a ? He(i, a) : n.dirtyFields : c.keepDefaultValues && e ? He(i, e) : c.keepDirty ? n.dirtyFields : {},
                touchedFields: c.keepTouched ? n.touchedFields : {},
                errors: c.keepErrors ? n.errors : {},
                isSubmitSuccessful: c.keepIsSubmitSuccessful ? n.isSubmitSuccessful : !1,
                isSubmitting: !1,
                defaultValues: i
            })
        },
        et = (e, n) => Ze(R(e) ? e(a) : e, { ...t.resetOptions,
            ...n
        }),
        dt = (e, t = {}) => {
            let n = L(r, e),
                i = n && n._f;
            if (i) {
                let e = i.refs ? i.refs[0] : i.ref;
                e.focus && setTimeout(() => {
                    e.focus(), t.shouldSelect && R(e.select) && e.select()
                })
            }
        },
        ft = e => {
            n = { ...n,
                ...e
            }
        },
        gt = {
            control: {
                register: Ue,
                unregister: Be,
                getFieldState: Te,
                handleSubmit: qe,
                setError: Ie,
                _subscribe: Re,
                _runSchema: E,
                _updateIsValidating: _,
                _focusError: We,
                _getWatch: j,
                _getDirty: A,
                _setValid: g,
                _setFieldArray: y,
                _setDisabledField: Ve,
                _setErrors: x,
                _getFieldArray: M,
                _reset: Ze,
                _resetDefaultValues: () => R(t.defaultValues) && t.defaultValues().then(e => {
                    et(e, t.resetOptions), p.state.next({
                        isLoading: !1
                    })
                }),
                _removeUnmounted: ee,
                _disableForm: Ge,
                _subjects: p,
                _proxyFormState: d,
                get _fields() {
                    return r
                },
                get _formValues() {
                    return a
                },
                get _state() {
                    return o
                },
                set _state(e) {
                    o = e
                },
                get _defaultValues() {
                    return i
                },
                get _names() {
                    return s
                },
                set _names(e) {
                    s = e
                },
                get _formState() {
                    return n
                },
                get _options() {
                    return t
                },
                set _options(e) {
                    t = { ...t,
                        ...e
                    }
                }
            },
            subscribe: ze,
            trigger: Se,
            register: Ue,
            handleSubmit: qe,
            watch: Le,
            setValue: _e,
            setValues: ve,
            getValues: we,
            reset: et,
            resetField: Je,
            resetDefaultValues: (e, t = {}) => {
                if (i = F(e), !t.keepDirty) {
                    let e = He(i, a);
                    n.dirtyFields = e, n.isDirty = !V(e)
                }
                t.keepIsValid || g(), p.state.next({ ...n,
                    defaultValues: i
                })
            },
            clearErrors: Ne,
            unregister: Be,
            setError: Ie,
            setFocus: dt,
            getFieldState: Te
        };
    return { ...gt,
        formControl: gt
    }
}

function _t(e = {}) {
    let t = M.useRef(void 0),
        n = M.useRef(void 0),
        [r, i] = M.useState(() => ({ ...F(ht),
            isLoading: R(e.defaultValues),
            errors: e.errors || {},
            disabled: e.disabled || !1,
            defaultValues: R(e.defaultValues) ? void 0 : e.defaultValues
        }));
    if (!t.current)
        if (e.formControl) t.current = { ...e.formControl,
            formState: r
        }, e.defaultValues && !R(e.defaultValues) && e.formControl.reset(e.defaultValues, e.resetOptions);
        else {
            let {
                formControl: n,
                ...i
            } = gt(e);
            t.current = { ...i,
                formState: r
            }
        }
    let a = t.current.control;
    return a._options = e, ye(() => {
        let e = a._subscribe({
            formState: a._proxyFormState,
            callback: () => i({ ...a._formState,
                defaultValues: a._defaultValues
            }),
            reRenderRoot: !0
        });
        return i(e => ({ ...e,
            isReady: !0
        })), a._formState.isReady = !0, e
    }, [a]), M.useEffect(() => a._disableForm(e.disabled), [a, e.disabled]), M.useEffect(() => {
        e.mode && (a._options.mode = e.mode), e.reValidateMode && (a._options.reValidateMode = e.reValidateMode)
    }, [a, e.mode, e.reValidateMode]), M.useEffect(() => {
        e.errors && (a._setErrors(e.errors), a._focusError())
    }, [a, e.errors]), M.useEffect(() => {
        e.shouldUnregister && a._subjects.state.next({
            values: a._getWatch()
        })
    }, [a, e.shouldUnregister]), M.useEffect(() => {
        if (a._proxyFormState.isDirty) {
            let e = a._getDirty();
            e !== r.isDirty && a._subjects.state.next({
                isDirty: e
            })
        }
    }, [a, r.isDirty]), M.useEffect(() => {
        e.values && !Ce(e.values, n.current) ? (a._reset(e.values, {
            keepFieldsRef: !0,
            ...a._options.resetOptions
        }), a._options.resetOptions ? .keepIsValid || a._setValid(), n.current = e.values, i(e => ({ ...e
        }))) : a._resetDefaultValues()
    }, [a, e.values]), M.useEffect(() => {
        a._state.mount || (a._setValid(), a._state.mount = !0), a._state.watch && (a._state.watch = !1, a._subjects.state.next({ ...a._formState
        })), a._removeUnmounted()
    }), t.current.formState = M.useMemo(() => ve(r, a), [a, r]), t.current
}
var vt = (e, t, n) => {
        if (e && `reportValidity` in e) {
            let r = L(n, t);
            e.setCustomValidity(r && r.message || ``), e.reportValidity()
        }
    },
    yt = (e, t) => {
        for (let n in t.fields) {
            let r = t.fields[n];
            r && r.ref && `reportValidity` in r.ref ? vt(r.ref, n, e) : r && r.refs && r.refs.forEach(t => vt(t, n, e))
        }
    },
    bt = (e, t) => {
        t.shouldUseNativeValidation && yt(e, t);
        let n = {};
        for (let r in e) {
            let i = L(t.fields, r),
                a = Object.assign(e[r] || {}, {
                    ref: i && i.ref
                });
            if (xt(t.names || Object.keys(e), r)) {
                let e = Object.assign({}, L(n, r));
                z(e, `root`, a), z(n, r, e)
            } else z(n, r, a)
        }
        return n
    },
    xt = (e, t) => {
        let n = St(t).replace(/[.*+?^${}()|\\]/g, `\\$&`);
        return e.some(e => St(e).match(`^${n}\\.\\d+`))
    };

function St(e) {
    return e.replace(/[\[\]]/g, ``)
}

function Ct() {
    return Ct = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)({}).hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }, Ct.apply(null, arguments)
}

function wt(e, t) {
    try {
        var n = e()
    } catch (e) {
        return t(e)
    }
    return n && n.then ? n.then(void 0, t) : n
}

function Tt(e, t) {
    for (var n = {}; e.length;) {
        var r = e[0],
            i = r.code,
            a = r.message,
            o = r.path.join(`.`);
        if (!n[o])
            if (`unionErrors` in r) {
                var s = r.unionErrors[0].errors[0];
                n[o] = {
                    message: s.message,
                    type: s.code
                }
            } else n[o] = {
                message: a,
                type: i
            };
        if (`unionErrors` in r && r.unionErrors.forEach(function(t) {
                return t.errors.forEach(function(t) {
                    return e.push(t)
                })
            }), t) {
            var c = n[o].types,
                l = c && c[r.code];
            n[o] = Te(o, t, n, i, l ? [].concat(l, r.message) : r.message)
        }
        e.shift()
    }
    return n
}

function Et(e, t) {
    for (var n = {}, r = function() {
            var r = e[0],
                i = r.code,
                a = r.message,
                o = r.path.join(`.`);
            if (!n[o])
                if (r.code === `invalid_union` && r.errors.length > 0) {
                    var s = r.errors[0][0];
                    n[o] = {
                        message: s.message,
                        type: s.code
                    }
                } else n[o] = {
                    message: a,
                    type: i
                };
            if (r.code === `invalid_union` && r.errors.forEach(function(t) {
                    return t.forEach(function(t) {
                        return e.push(Ct({}, t, {
                            path: [].concat(r.path, t.path)
                        }))
                    })
                }), t) {
                var c = n[o].types,
                    l = c && c[r.code];
                n[o] = Te(o, t, n, i, l ? [].concat(l, r.message) : r.message)
            }
            e.shift()
        }; e.length;) r();
    return n
}

function Dt(e, t, n) {
    if (n === void 0 && (n = {}), function(e) {
            return `_def` in e && typeof e._def == `object` && `typeName` in e._def
        }(e)) return function(r, i, a) {
        try {
            return Promise.resolve(wt(function() {
                return Promise.resolve(e[n.mode === `sync` ? `parse` : `parseAsync`](r, t)).then(function(e) {
                    return a.shouldUseNativeValidation && yt({}, a), {
                        errors: {},
                        values: n.raw ? Object.assign({}, r) : e
                    }
                })
            }, function(e) {
                if (function(e) {
                        return Array.isArray(e ? .issues)
                    }(e)) return {
                    values: {},
                    errors: bt(Tt(e.errors, !a.shouldUseNativeValidation && a.criteriaMode === `all`), a)
                };
                throw e
            }))
        } catch (e) {
            return Promise.reject(e)
        }
    };
    if (function(e) {
            return `_zod` in e && typeof e._zod == `object`
        }(e)) return function(a, o, s) {
        try {
            return Promise.resolve(wt(function() {
                return Promise.resolve((n.mode === `sync` ? c : i)(e, a, t)).then(function(e) {
                    return s.shouldUseNativeValidation && yt({}, s), {
                        errors: {},
                        values: n.raw ? Object.assign({}, a) : e
                    }
                })
            }, function(e) {
                if (function(e) {
                        return e instanceof r
                    }(e)) return {
                    values: {},
                    errors: bt(Et(e.issues, !s.shouldUseNativeValidation && s.criteriaMode === `all`), s)
                };
                throw e
            }))
        } catch (e) {
            return Promise.reject(e)
        }
    };
    throw Error(`Invalid input: not a Zod schema`)
}
var Ot = 9e15,
    kt = 1e9,
    At = `0123456789abcdef`,
    jt = `2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058`,
    Mt = `3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789`,
    Nt = {
        precision: 20,
        rounding: 4,
        modulo: 1,
        toExpNeg: -7,
        toExpPos: 21,
        minE: -Ot,
        maxE: Ot,
        crypto: !1
    },
    Pt, Ft, U = !0,
    It = `[DecimalError] `,
    Lt = It + `Invalid argument: `,
    Rt = It + `Precision limit exceeded`,
    zt = It + `crypto unavailable`,
    Bt = `[object Decimal]`,
    W = Math.floor,
    G = Math.pow,
    Vt = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i,
    Ht = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i,
    Ut = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i,
    Wt = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
    Gt = 1e7,
    K = 7,
    Kt = 9007199254740991,
    qt = jt.length - 1,
    Jt = Mt.length - 1,
    q = {
        toStringTag: Bt
    };
q.absoluteValue = q.abs = function() {
    var e = new this.constructor(this);
    return e.s < 0 && (e.s = 1), Z(e)
}, q.ceil = function() {
    return Z(new this.constructor(this), this.e + 1, 2)
}, q.clampedTo = q.clamp = function(e, t) {
    var n, r = this,
        i = r.constructor;
    if (e = new i(e), t = new i(t), !e.s || !t.s) return new i(NaN);
    if (e.gt(t)) throw Error(Lt + t);
    return n = r.cmp(e), n < 0 ? e : r.cmp(t) > 0 ? t : new i(r)
}, q.comparedTo = q.cmp = function(e) {
    var t, n, r, i, a = this,
        o = a.d,
        s = (e = new a.constructor(e)).d,
        c = a.s,
        l = e.s;
    if (!o || !s) return !c || !l ? NaN : c === l ? o === s ? 0 : !o ^ c < 0 ? 1 : -1 : c;
    if (!o[0] || !s[0]) return o[0] ? c : s[0] ? -l : 0;
    if (c !== l) return c;
    if (a.e !== e.e) return a.e > e.e ^ c < 0 ? 1 : -1;
    for (r = o.length, i = s.length, t = 0, n = r < i ? r : i; t < n; ++t)
        if (o[t] !== s[t]) return o[t] > s[t] ^ c < 0 ? 1 : -1;
    return r === i ? 0 : r > i ^ c < 0 ? 1 : -1
}, q.cosine = q.cos = function() {
    var e, t, n = this,
        r = n.constructor;
    return n.d ? n.d[0] ? (e = r.precision, t = r.rounding, r.precision = e + Math.max(n.e, n.sd()) + K, r.rounding = 1, n = Zt(r, gn(r, n)), r.precision = e, r.rounding = t, Z(Ft == 2 || Ft == 3 ? n.neg() : n, e, t, !0)) : new r(1) : new r(NaN)
}, q.cubeRoot = q.cbrt = function() {
    var e, t, n, r, i, a, o, s, c, l, u = this,
        d = u.constructor;
    if (!u.isFinite() || u.isZero()) return new d(u);
    for (U = !1, a = u.s * G(u.s * u, 1 / 3), !a || Math.abs(a) == 1 / 0 ? (n = J(u.d), e = u.e, (a = (e - n.length + 1) % 3) && (n += a == 1 || a == -2 ? `0` : `00`), a = G(n, 1 / 3), e = W((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2)), a == 1 / 0 ? n = `5e` + e : (n = a.toExponential(), n = n.slice(0, n.indexOf(`e`) + 1) + e), r = new d(n), r.s = u.s) : r = new d(a.toString()), o = (e = d.precision) + 3;;)
        if (s = r, c = s.times(s).times(s), l = c.plus(u), r = X(l.plus(u).times(s), l.plus(c), o + 2, 1), J(s.d).slice(0, o) === (n = J(r.d)).slice(0, o))
            if (n = n.slice(o - 3, o + 1), n == `9999` || !i && n == `4999`) {
                if (!i && (Z(s, e + 1, 0), s.times(s).times(s).eq(u))) {
                    r = s;
                    break
                }
                o += 4, i = 1
            } else {
                (!+n || !+n.slice(1) && n.charAt(0) == `5`) && (Z(r, e + 1, 1), t = !r.times(r).times(r).eq(u));
                break
            }
    return U = !0, Z(r, e, d.rounding, t)
}, q.decimalPlaces = q.dp = function() {
    var e, t = this.d,
        n = NaN;
    if (t) {
        if (e = t.length - 1, n = (e - W(this.e / K)) * K, e = t[e], e)
            for (; e % 10 == 0; e /= 10) n--;
        n < 0 && (n = 0)
    }
    return n
}, q.dividedBy = q.div = function(e) {
    return X(this, new this.constructor(e))
}, q.dividedToIntegerBy = q.divToInt = function(e) {
    var t = this,
        n = t.constructor;
    return Z(X(t, new n(e), 0, 1, 1), n.precision, n.rounding)
}, q.equals = q.eq = function(e) {
    return this.cmp(e) === 0
}, q.floor = function() {
    return Z(new this.constructor(this), this.e + 1, 3)
}, q.greaterThan = q.gt = function(e) {
    return this.cmp(e) > 0
}, q.greaterThanOrEqualTo = q.gte = function(e) {
    var t = this.cmp(e);
    return t == 1 || t === 0
}, q.hyperbolicCosine = q.cosh = function() {
    var e, t, n, r, i, a = this,
        o = a.constructor,
        s = new o(1);
    if (!a.isFinite()) return new o(a.s ? 1 / 0 : NaN);
    if (a.isZero()) return s;
    n = o.precision, r = o.rounding, o.precision = n + Math.max(a.e, a.sd()) + 4, o.rounding = 1, i = a.d.length, i < 32 ? (e = Math.ceil(i / 3), t = (1 / hn(4, e)).toString()) : (e = 16, t = `2.3283064365386962890625e-10`), a = mn(o, 1, a.times(t), new o(1), !0);
    for (var c, l = e, u = new o(8); l--;) c = a.times(a), a = s.minus(c.times(u.minus(c.times(u))));
    return Z(a, o.precision = n, o.rounding = r, !0)
}, q.hyperbolicSine = q.sinh = function() {
    var e, t, n, r, i = this,
        a = i.constructor;
    if (!i.isFinite() || i.isZero()) return new a(i);
    if (t = a.precision, n = a.rounding, a.precision = t + Math.max(i.e, i.sd()) + 4, a.rounding = 1, r = i.d.length, r < 3) i = mn(a, 2, i, i, !0);
    else {
        e = 1.4 * Math.sqrt(r), e = e > 16 ? 16 : e | 0, i = i.times(1 / hn(5, e)), i = mn(a, 2, i, i, !0);
        for (var o, s = new a(5), c = new a(16), l = new a(20); e--;) o = i.times(i), i = i.times(s.plus(o.times(c.times(o).plus(l))))
    }
    return a.precision = t, a.rounding = n, Z(i, t, n, !0)
}, q.hyperbolicTangent = q.tanh = function() {
    var e, t, n = this,
        r = n.constructor;
    return n.isFinite() ? n.isZero() ? new r(n) : (e = r.precision, t = r.rounding, r.precision = e + 7, r.rounding = 1, X(n.sinh(), n.cosh(), r.precision = e, r.rounding = t)) : new r(n.s)
}, q.inverseCosine = q.acos = function() {
    var e = this,
        t = e.constructor,
        n = e.abs().cmp(1),
        r = t.precision,
        i = t.rounding;
    return n === -1 ? e.isZero() ? tn(t, r + 4, i).times(.5) : (t.precision = r + 6, t.rounding = 1, e = new t(1).minus(e).div(e.plus(1)).sqrt().atan(), t.precision = r, t.rounding = i, e.times(2)) : n === 0 ? e.isNeg() ? tn(t, r, i) : new t(0) : new t(NaN)
}, q.inverseHyperbolicCosine = q.acosh = function() {
    var e, t, n = this,
        r = n.constructor;
    return n.lte(1) ? new r(n.eq(1) ? 0 : NaN) : n.isFinite() ? (e = r.precision, t = r.rounding, r.precision = e + Math.max(Math.abs(n.e), n.sd()) + 4, r.rounding = 1, U = !1, n = n.times(n).minus(1).sqrt().plus(n), U = !0, r.precision = e, r.rounding = t, n.ln()) : new r(n)
}, q.inverseHyperbolicSine = q.asinh = function() {
    var e, t, n = this,
        r = n.constructor;
    return !n.isFinite() || n.isZero() ? new r(n) : (e = r.precision, t = r.rounding, r.precision = e + 2 * Math.max(Math.abs(n.e), n.sd()) + 6, r.rounding = 1, U = !1, n = n.times(n).plus(1).sqrt().plus(n), U = !0, r.precision = e, r.rounding = t, n.ln())
}, q.inverseHyperbolicTangent = q.atanh = function() {
    var e, t, n, r, i = this,
        a = i.constructor;
    return i.isFinite() ? i.e >= 0 ? new a(i.abs().eq(1) ? i.s / 0 : i.isZero() ? i : NaN) : (e = a.precision, t = a.rounding, r = i.sd(), Math.max(r, e) < 2 * -i.e - 1 ? Z(new a(i), e, t, !0) : (a.precision = n = r - i.e, i = X(i.plus(1), new a(1).minus(i), n + e, 1), a.precision = e + 4, a.rounding = 1, i = i.ln(), a.precision = e, a.rounding = t, i.times(.5))) : new a(NaN)
}, q.inverseSine = q.asin = function() {
    var e, t, n, r, i = this,
        a = i.constructor;
    return i.isZero() ? new a(i) : (t = i.abs().cmp(1), n = a.precision, r = a.rounding, t === -1 ? (a.precision = n + 6, a.rounding = 1, i = i.div(new a(1).minus(i.times(i)).sqrt().plus(1)).atan(), a.precision = n, a.rounding = r, i.times(2)) : t === 0 ? (e = tn(a, n + 4, r).times(.5), e.s = i.s, e) : new a(NaN))
}, q.inverseTangent = q.atan = function() {
    var e, t, n, r, i, a, o, s, c, l = this,
        u = l.constructor,
        d = u.precision,
        f = u.rounding;
    if (!l.isFinite()) {
        if (!l.s) return new u(NaN);
        if (d + 4 <= Jt) return o = tn(u, d + 4, f).times(.5), o.s = l.s, o
    } else if (l.isZero()) return new u(l);
    else if (l.abs().eq(1) && d + 4 <= Jt) return o = tn(u, d + 4, f).times(.25), o.s = l.s, o;
    for (u.precision = s = d + 10, u.rounding = 1, n = Math.min(28, s / K + 2 | 0), e = n; e; --e) l = l.div(l.times(l).plus(1).sqrt().plus(1));
    for (U = !1, t = Math.ceil(s / K), r = 1, c = l.times(l), o = new u(l), i = l; e !== -1;)
        if (i = i.times(c), a = o.minus(i.div(r += 2)), i = i.times(c), o = a.plus(i.div(r += 2)), o.d[t] !== void 0)
            for (e = t; o.d[e] === a.d[e] && e--;);
    return n && (o = o.times(2 << n - 1)), U = !0, Z(o, u.precision = d, u.rounding = f, !0)
}, q.isFinite = function() {
    return !!this.d
}, q.isInteger = q.isInt = function() {
    return !!this.d && W(this.e / K) > this.d.length - 2
}, q.isNaN = function() {
    return !this.s
}, q.isNegative = q.isNeg = function() {
    return this.s < 0
}, q.isPositive = q.isPos = function() {
    return this.s > 0
}, q.isZero = function() {
    return !!this.d && this.d[0] === 0
}, q.lessThan = q.lt = function(e) {
    return this.cmp(e) < 0
}, q.lessThanOrEqualTo = q.lte = function(e) {
    return this.cmp(e) < 1
}, q.logarithm = q.log = function(e) {
    var t, n, r, i, a, o, s, c, l = this,
        u = l.constructor,
        d = u.precision,
        f = u.rounding,
        p = 5;
    if (e == null) e = new u(10), t = !0;
    else {
        if (e = new u(e), n = e.d, e.s < 0 || !n || !n[0] || e.eq(1)) return new u(NaN);
        t = e.eq(10)
    }
    if (n = l.d, l.s < 0 || !n || !n[0] || l.eq(1)) return new u(n && !n[0] ? -1 / 0 : l.s == 1 ? n ? 0 : 1 / 0 : NaN);
    if (t)
        if (n.length > 1) a = !0;
        else {
            for (i = n[0]; i % 10 == 0;) i /= 10;
            a = i !== 1
        }
    if (U = !1, s = d + p, o = ln(l, s), r = t ? en(u, s + 10) : ln(e, s), c = X(o, r, s, 1), Yt(c.d, i = d, f))
        do
            if (s += 10, o = ln(l, s), r = t ? en(u, s + 10) : ln(e, s), c = X(o, r, s, 1), !a) {
                +J(c.d).slice(i + 1, i + 15) + 1 == 0x5af3107a4000 && (c = Z(c, d + 1, 0));
                break
            }
    while (Yt(c.d, i += 10, f));
    return U = !0, Z(c, d, f)
}, q.minus = q.sub = function(e) {
    var t, n, r, i, a, o, s, c, l, u, d, f, p = this,
        m = p.constructor;
    if (e = new m(e), !p.d || !e.d) return !p.s || !e.s ? e = new m(NaN) : p.d ? e.s = -e.s : e = new m(e.d || p.s !== e.s ? p : NaN), e;
    if (p.s != e.s) return e.s = -e.s, p.plus(e);
    if (l = p.d, f = e.d, s = m.precision, c = m.rounding, !l[0] || !f[0]) {
        if (f[0]) e.s = -e.s;
        else if (l[0]) e = new m(p);
        else return new m(c === 3 ? -0 : 0);
        return U ? Z(e, s, c) : e
    }
    if (n = W(e.e / K), u = W(p.e / K), l = l.slice(), a = u - n, a) {
        for (d = a < 0, d ? (t = l, a = -a, o = f.length) : (t = f, n = u, o = l.length), r = Math.max(Math.ceil(s / K), o) + 2, a > r && (a = r, t.length = 1), t.reverse(), r = a; r--;) t.push(0);
        t.reverse()
    } else {
        for (r = l.length, o = f.length, d = r < o, d && (o = r), r = 0; r < o; r++)
            if (l[r] != f[r]) {
                d = l[r] < f[r];
                break
            }
        a = 0
    }
    for (d && (t = l, l = f, f = t, e.s = -e.s), o = l.length, r = f.length - o; r > 0; --r) l[o++] = 0;
    for (r = f.length; r > a;) {
        if (l[--r] < f[r]) {
            for (i = r; i && l[--i] === 0;) l[i] = Gt - 1;
            --l[i], l[r] += Gt
        }
        l[r] -= f[r]
    }
    for (; l[--o] === 0;) l.pop();
    for (; l[0] === 0; l.shift()) --n;
    return l[0] ? (e.d = l, e.e = $t(l, n), U ? Z(e, s, c) : e) : new m(c === 3 ? -0 : 0)
}, q.modulo = q.mod = function(e) {
    var t, n = this,
        r = n.constructor;
    return e = new r(e), !n.d || !e.s || e.d && !e.d[0] ? new r(NaN) : !e.d || n.d && !n.d[0] ? Z(new r(n), r.precision, r.rounding) : (U = !1, r.modulo == 9 ? (t = X(n, e.abs(), 0, 3, 1), t.s *= e.s) : t = X(n, e, 0, r.modulo, 1), t = t.times(e), U = !0, n.minus(t))
}, q.naturalExponential = q.exp = function() {
    return cn(this)
}, q.naturalLogarithm = q.ln = function() {
    return ln(this)
}, q.negated = q.neg = function() {
    var e = new this.constructor(this);
    return e.s = -e.s, Z(e)
}, q.plus = q.add = function(e) {
    var t, n, r, i, a, o, s, c, l, u, d = this,
        f = d.constructor;
    if (e = new f(e), !d.d || !e.d) return !d.s || !e.s ? e = new f(NaN) : d.d || (e = new f(e.d || d.s === e.s ? d : NaN)), e;
    if (d.s != e.s) return e.s = -e.s, d.minus(e);
    if (l = d.d, u = e.d, s = f.precision, c = f.rounding, !l[0] || !u[0]) return u[0] || (e = new f(d)), U ? Z(e, s, c) : e;
    if (a = W(d.e / K), r = W(e.e / K), l = l.slice(), i = a - r, i) {
        for (i < 0 ? (n = l, i = -i, o = u.length) : (n = u, r = a, o = l.length), a = Math.ceil(s / K), o = a > o ? a + 1 : o + 1, i > o && (i = o, n.length = 1), n.reverse(); i--;) n.push(0);
        n.reverse()
    }
    for (o = l.length, i = u.length, o - i < 0 && (i = o, n = u, u = l, l = n), t = 0; i;) t = (l[--i] = l[i] + u[i] + t) / Gt | 0, l[i] %= Gt;
    for (t && (l.unshift(t), ++r), o = l.length; l[--o] == 0;) l.pop();
    return e.d = l, e.e = $t(l, r), U ? Z(e, s, c) : e
}, q.precision = q.sd = function(e) {
    var t, n = this;
    if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(Lt + e);
    return n.d ? (t = nn(n.d), e && n.e + 1 > t && (t = n.e + 1)) : t = NaN, t
}, q.round = function() {
    var e = this,
        t = e.constructor;
    return Z(new t(e), e.e + 1, t.rounding)
}, q.sine = q.sin = function() {
    var e, t, n = this,
        r = n.constructor;
    return n.isFinite() ? n.isZero() ? new r(n) : (e = r.precision, t = r.rounding, r.precision = e + Math.max(n.e, n.sd()) + K, r.rounding = 1, n = pn(r, gn(r, n)), r.precision = e, r.rounding = t, Z(Ft > 2 ? n.neg() : n, e, t, !0)) : new r(NaN)
}, q.squareRoot = q.sqrt = function() {
    var e, t, n, r, i, a, o = this,
        s = o.d,
        c = o.e,
        l = o.s,
        u = o.constructor;
    if (l !== 1 || !s || !s[0]) return new u(!l || l < 0 && (!s || s[0]) ? NaN : s ? o : 1 / 0);
    for (U = !1, l = Math.sqrt(+o), l == 0 || l == 1 / 0 ? (t = J(s), (t.length + c) % 2 == 0 && (t += `0`), l = Math.sqrt(t), c = W((c + 1) / 2) - (c < 0 || c % 2), l == 1 / 0 ? t = `5e` + c : (t = l.toExponential(), t = t.slice(0, t.indexOf(`e`) + 1) + c), r = new u(t)) : r = new u(l.toString()), n = (c = u.precision) + 3;;)
        if (a = r, r = a.plus(X(o, a, n + 2, 1)).times(.5), J(a.d).slice(0, n) === (t = J(r.d)).slice(0, n))
            if (t = t.slice(n - 3, n + 1), t == `9999` || !i && t == `4999`) {
                if (!i && (Z(a, c + 1, 0), a.times(a).eq(o))) {
                    r = a;
                    break
                }
                n += 4, i = 1
            } else {
                (!+t || !+t.slice(1) && t.charAt(0) == `5`) && (Z(r, c + 1, 1), e = !r.times(r).eq(o));
                break
            }
    return U = !0, Z(r, c, u.rounding, e)
}, q.tangent = q.tan = function() {
    var e, t, n = this,
        r = n.constructor;
    return n.isFinite() ? n.isZero() ? new r(n) : (e = r.precision, t = r.rounding, r.precision = e + 10, r.rounding = 1, n = n.sin(), n.s = 1, n = X(n, new r(1).minus(n.times(n)).sqrt(), e + 10, 0), r.precision = e, r.rounding = t, Z(Ft == 2 || Ft == 4 ? n.neg() : n, e, t, !0)) : new r(NaN)
}, q.times = q.mul = function(e) {
    var t, n, r, i, a, o, s, c, l, u = this,
        d = u.constructor,
        f = u.d,
        p = (e = new d(e)).d;
    if (e.s *= u.s, !f || !f[0] || !p || !p[0]) return new d(!e.s || f && !f[0] && !p || p && !p[0] && !f ? NaN : !f || !p ? e.s / 0 : e.s * 0);
    for (n = W(u.e / K) + W(e.e / K), c = f.length, l = p.length, c < l && (a = f, f = p, p = a, o = c, c = l, l = o), a = [], o = c + l, r = o; r--;) a.push(0);
    for (r = l; --r >= 0;) {
        for (t = 0, i = c + r; i > r;) s = a[i] + p[r] * f[i - r - 1] + t, a[i--] = s % Gt | 0, t = s / Gt | 0;
        a[i] = (a[i] + t) % Gt | 0
    }
    for (; !a[--o];) a.pop();
    return t ? ++n : a.shift(), e.d = a, e.e = $t(a, n), U ? Z(e, d.precision, d.rounding) : e
}, q.toBinary = function(e, t) {
    return _n(this, 2, e, t)
}, q.toDecimalPlaces = q.toDP = function(e, t) {
    var n = this,
        r = n.constructor;
    return n = new r(n), e === void 0 ? n : (Y(e, 0, kt), t === void 0 ? t = r.rounding : Y(t, 0, 8), Z(n, e + n.e + 1, t))
}, q.toExponential = function(e, t) {
    var n, r = this,
        i = r.constructor;
    return e === void 0 ? n = Qt(r, !0) : (Y(e, 0, kt), t === void 0 ? t = i.rounding : Y(t, 0, 8), r = Z(new i(r), e + 1, t), n = Qt(r, !0, e + 1)), r.isNeg() && !r.isZero() ? `-` + n : n
}, q.toFixed = function(e, t) {
    var n, r, i = this,
        a = i.constructor;
    return e === void 0 ? n = Qt(i) : (Y(e, 0, kt), t === void 0 ? t = a.rounding : Y(t, 0, 8), r = Z(new a(i), e + i.e + 1, t), n = Qt(r, !1, e + r.e + 1)), i.isNeg() && !i.isZero() ? `-` + n : n
}, q.toFraction = function(e) {
    var t, n, r, i, a, o, s, c, l, u, d, f, p = this,
        m = p.d,
        h = p.constructor;
    if (!m) return new h(p);
    if (l = n = new h(1), r = c = new h(0), t = new h(r), a = t.e = nn(m) - p.e - 1, o = a % K, t.d[0] = G(10, o < 0 ? K + o : o), e == null) e = a > 0 ? t : l;
    else {
        if (s = new h(e), !s.isInt() || s.lt(l)) throw Error(Lt + s);
        e = s.gt(t) ? a > 0 ? t : l : s
    }
    for (U = !1, s = new h(J(m)), u = h.precision, h.precision = a = m.length * K * 2; d = X(s, t, 0, 1, 1), i = n.plus(d.times(r)), i.cmp(e) != 1;) n = r, r = i, i = l, l = c.plus(d.times(i)), c = i, i = t, t = s.minus(d.times(i)), s = i;
    return i = X(e.minus(n), r, 0, 1, 1), c = c.plus(i.times(l)), n = n.plus(i.times(r)), c.s = l.s = p.s, f = X(l, r, a, 1).minus(p).abs().cmp(X(c, n, a, 1).minus(p).abs()) < 1 ? [l, r] : [c, n], h.precision = u, U = !0, f
}, q.toHexadecimal = q.toHex = function(e, t) {
    return _n(this, 16, e, t)
}, q.toNearest = function(e, t) {
    var n = this,
        r = n.constructor;
    if (n = new r(n), e == null) {
        if (!n.d) return n;
        e = new r(1), t = r.rounding
    } else {
        if (e = new r(e), t === void 0 ? t = r.rounding : Y(t, 0, 8), !n.d) return e.s ? n : e;
        if (!e.d) return e.s && = n.s, e
    }
    return e.d[0] ? (U = !1, n = X(n, e, 0, t, 1).times(e), U = !0, Z(n)) : (e.s = n.s, n = e), n
}, q.toNumber = function() {
    return +this
}, q.toOctal = function(e, t) {
    return _n(this, 8, e, t)
}, q.toPower = q.pow = function(e) {
    var t, n, r, i, a, o, s = this,
        c = s.constructor,
        l = +(e = new c(e));
    if (!s.d || !e.d || !s.d[0] || !e.d[0]) return new c(G(+s, l));
    if (s = new c(s), s.eq(1)) return s;
    if (r = c.precision, a = c.rounding, e.eq(1)) return Z(s, r, a);
    if (t = W(e.e / K), t >= e.d.length - 1 && (n = l < 0 ? -l : l) <= Kt) return i = an(c, s, n, r), e.s < 0 ? new c(1).div(i) : Z(i, r, a);
    if (o = s.s, o < 0) {
        if (t < e.d.length - 1) return new c(NaN);
        if (e.d[t] & 1 || (o = 1), s.e == 0 && s.d[0] == 1 && s.d.length == 1) return s.s = o, s
    }
    return n = G(+s, l), t = n == 0 || !isFinite(n) ? W(l * (Math.log(`0.` + J(s.d)) / Math.LN10 + s.e + 1)) : new c(n + ``).e, t > c.maxE + 1 || t < c.minE - 1 ? new c(t > 0 ? o / 0 : 0) : (U = !1, c.rounding = s.s = 1, n = Math.min(12, (t + ``).length), i = cn(e.times(ln(s, r + n)), r), i.d && (i = Z(i, r + 5, 1), Yt(i.d, r, a) && (t = r + 10, i = Z(cn(e.times(ln(s, t + n)), t), t + 5, 1), +J(i.d).slice(r + 1, r + 15) + 1 == 0x5af3107a4000 && (i = Z(i, r + 1, 0)))), i.s = o, U = !0, c.rounding = a, Z(i, r, a))
}, q.toPrecision = function(e, t) {
    var n, r = this,
        i = r.constructor;
    return e === void 0 ? n = Qt(r, r.e <= i.toExpNeg || r.e >= i.toExpPos) : (Y(e, 1, kt), t === void 0 ? t = i.rounding : Y(t, 0, 8), r = Z(new i(r), e, t), n = Qt(r, e <= r.e || r.e <= i.toExpNeg, e)), r.isNeg() && !r.isZero() ? `-` + n : n
}, q.toSignificantDigits = q.toSD = function(e, t) {
    var n = this,
        r = n.constructor;
    return e === void 0 ? (e = r.precision, t = r.rounding) : (Y(e, 1, kt), t === void 0 ? t = r.rounding : Y(t, 0, 8)), Z(new r(n), e, t)
}, q.toString = function() {
    var e = this,
        t = e.constructor,
        n = Qt(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
    return e.isNeg() && !e.isZero() ? `-` + n : n
}, q.truncated = q.trunc = function() {
    return Z(new this.constructor(this), this.e + 1, 1)
}, q.valueOf = q.toJSON = function() {
    var e = this,
        t = e.constructor,
        n = Qt(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
    return e.isNeg() ? `-` + n : n
};

function J(e) {
    var t, n, r, i = e.length - 1,
        a = ``,
        o = e[0];
    if (i > 0) {
        for (a += o, t = 1; t < i; t++) r = e[t] + ``, n = K - r.length, n && (a += rn(n)), a += r;
        o = e[t], r = o + ``, n = K - r.length, n && (a += rn(n))
    } else if (o === 0) return `0`;
    for (; o % 10 == 0;) o /= 10;
    return a + o
}

function Y(e, t, n) {
    if (e !== ~~e || e < t || e > n) throw Error(Lt + e)
}

function Yt(e, t, n, r) {
    var i, a, o, s;
    for (a = e[0]; a >= 10; a /= 10) --t;
    return --t < 0 ? (t += K, i = 0) : (i = Math.ceil((t + 1) / K), t %= K), a = G(10, K - t), s = e[i] % a | 0, r == null ? t < 3 ? (t == 0 ? s = s / 100 | 0 : t == 1 && (s = s / 10 | 0), o = n < 4 && s == 99999 || n > 3 && s == 49999 || s == 5e4 || s == 0) : o = (n < 4 && s + 1 == a || n > 3 && s + 1 == a / 2) && (e[i + 1] / a / 100 | 0) == G(10, t - 2) - 1 || (s == a / 2 || s == 0) && (e[i + 1] / a / 100 | 0) == 0 : t < 4 ? (t == 0 ? s = s / 1e3 | 0 : t == 1 ? s = s / 100 | 0 : t == 2 && (s = s / 10 | 0), o = (r || n < 4) && s == 9999 || !r && n > 3 && s == 4999) : o = ((r || n < 4) && s + 1 == a || !r && n > 3 && s + 1 == a / 2) && (e[i + 1] / a / 1e3 | 0) == G(10, t - 3) - 1, o
}

function Xt(e, t, n) {
    for (var r, i = [0], a, o = 0, s = e.length; o < s;) {
        for (a = i.length; a--;) i[a] *= t;
        for (i[0] += At.indexOf(e.charAt(o++)), r = 0; r < i.length; r++) i[r] > n - 1 && (i[r + 1] === void 0 && (i[r + 1] = 0), i[r + 1] += i[r] / n | 0, i[r] %= n)
    }
    return i.reverse()
}

function Zt(e, t) {
    var n, r, i;
    if (t.isZero()) return t;
    r = t.d.length, r < 32 ? (n = Math.ceil(r / 3), i = (1 / hn(4, n)).toString()) : (n = 16, i = `2.3283064365386962890625e-10`), e.precision += n, t = mn(e, 1, t.times(i), new e(1));
    for (var a = n; a--;) {
        var o = t.times(t);
        t = o.times(o).minus(o).times(8).plus(1)
    }
    return e.precision -= n, t
}
var X = (function() {
    function e(e, t, n) {
        var r, i = 0,
            a = e.length;
        for (e = e.slice(); a--;) r = e[a] * t + i, e[a] = r % n | 0, i = r / n | 0;
        return i && e.unshift(i), e
    }

    function t(e, t, n, r) {
        var i, a;
        if (n != r) a = n > r ? 1 : -1;
        else
            for (i = a = 0; i < n; i++)
                if (e[i] != t[i]) {
                    a = e[i] > t[i] ? 1 : -1;
                    break
                } return a
    }

    function n(e, t, n, r) {
        for (var i = 0; n--;) e[n] -= i, i = +(e[n] < t[n]), e[n] = i * r + e[n] - t[n];
        for (; !e[0] && e.length > 1;) e.shift()
    }
    return function(r, i, a, o, s, c) {
        var l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k = r.constructor,
            ee = r.s == i.s ? 1 : -1,
            A = r.d,
            j = i.d;
        if (!A || !A[0] || !j || !j[0]) return new k(!r.s || !i.s || (A ? j && A[0] == j[0] : !j) ? NaN : A && A[0] == 0 || !j ? ee * 0 : ee / 0);
        for (c ? (p = 1, u = r.e - i.e) : (c = Gt, p = K, u = W(r.e / p) - W(i.e / p)), D = j.length, T = A.length, _ = new k(ee), v = _.d = [], d = 0; j[d] == (A[d] || 0); d++);
        if (j[d] > (A[d] || 0) && u--, a == null ? (S = a = k.precision, o = k.rounding) : S = s ? a + (r.e - i.e) + 1 : a, S < 0) v.push(1), m = !0;
        else {
            if (S = S / p + 2 | 0, d = 0, D == 1) {
                for (f = 0, j = j[0], S++;
                    (d < T || f) && S--; d++) C = f * c + (A[d] || 0), v[d] = C / j | 0, f = C % j | 0;
                m = f || d < T
            } else {
                for (f = c / (j[0] + 1) | 0, f > 1 && (j = e(j, f, c), A = e(A, f, c), D = j.length, T = A.length), w = D, y = A.slice(0, D), b = y.length; b < D;) y[b++] = 0;
                O = j.slice(), O.unshift(0), E = j[0], j[1] >= c / 2 && ++E;
                do f = 0, l = t(j, y, D, b), l < 0 ? (x = y[0], D != b && (x = x * c + (y[1] || 0)), f = x / E | 0, f > 1 ? (f >= c && (f = c - 1), h = e(j, f, c), g = h.length, b = y.length, l = t(h, y, g, b), l == 1 && (f--, n(h, D < g ? O : j, g, c))) : (f == 0 && (l = f = 1), h = j.slice()), g = h.length, g < b && h.unshift(0), n(y, h, b, c), l == -1 && (b = y.length, l = t(j, y, D, b), l < 1 && (f++, n(y, D < b ? O : j, b, c))), b = y.length) : l === 0 && (f++, y = [0]), v[d++] = f, l && y[0] ? y[b++] = A[w] || 0 : (y = [A[w]], b = 1); while ((w++ < T || y[0] !== void 0) && S--);
                m = y[0] !== void 0
            }
            v[0] || v.shift()
        }
        if (p == 1) _.e = u, Pt = m;
        else {
            for (d = 1, f = v[0]; f >= 10; f /= 10) d++;
            _.e = d + u * p - 1, Z(_, s ? a + _.e + 1 : a, o, m)
        }
        return _
    }
})();

function Z(e, t, n, r) {
    var i, a, o, s, c, l, u, d, f, p = e.constructor;
    out: if (t != null) {
        if (d = e.d, !d) return e;
        for (i = 1, s = d[0]; s >= 10; s /= 10) i++;
        if (a = t - i, a < 0) a += K, o = t, u = d[f = 0], c = u / G(10, i - o - 1) % 10 | 0;
        else if (f = Math.ceil((a + 1) / K), s = d.length, f >= s)
            if (r) {
                for (; s++ <= f;) d.push(0);
                u = c = 0, i = 1, a %= K, o = a - K + 1
            } else break out;
        else {
            for (u = s = d[f], i = 1; s >= 10; s /= 10) i++;
            a %= K, o = a - K + i, c = o < 0 ? 0 : u / G(10, i - o - 1) % 10 | 0
        }
        if (r = r || t < 0 || d[f + 1] !== void 0 || (o < 0 ? u : u % G(10, i - o - 1)), l = n < 4 ? (c || r) && (n == 0 || n == (e.s < 0 ? 3 : 2)) : c > 5 || c == 5 && (n == 4 || r || n == 6 && (a > 0 ? o > 0 ? u / G(10, i - o) : 0 : d[f - 1]) % 10 & 1 || n == (e.s < 0 ? 8 : 7)), t < 1 || !d[0]) return d.length = 0, l ? (t -= e.e + 1, d[0] = G(10, (K - t % K) % K), e.e = -t || 0) : d[0] = e.e = 0, e;
        if (a == 0 ? (d.length = f, s = 1, f--) : (d.length = f + 1, s = G(10, K - a), d[f] = o > 0 ? (u / G(10, i - o) % G(10, o) | 0) * s : 0), l)
            for (;;)
                if (f == 0) {
                    for (a = 1, o = d[0]; o >= 10; o /= 10) a++;
                    for (o = d[0] += s, s = 1; o >= 10; o /= 10) s++;
                    a != s && (e.e++, d[0] == Gt && (d[0] = 1));
                    break
                } else {
                    if (d[f] += s, d[f] != Gt) break;
                    d[f--] = 0, s = 1
                }
        for (a = d.length; d[--a] === 0;) d.pop()
    }
    return U && (e.e > p.maxE ? (e.d = null, e.e = NaN) : e.e < p.minE && (e.e = 0, e.d = [0])), e
}

function Qt(e, t, n) {
    if (!e.isFinite()) return un(e);
    var r, i = e.e,
        a = J(e.d),
        o = a.length;
    return t ? (n && (r = n - o) > 0 ? a = a.charAt(0) + `.` + a.slice(1) + rn(r) : o > 1 && (a = a.charAt(0) + `.` + a.slice(1)), a = a + (e.e < 0 ? `e` : `e+`) + e.e) : i < 0 ? (a = `0.` + rn(-i - 1) + a, n && (r = n - o) > 0 && (a += rn(r))) : i >= o ? (a += rn(i + 1 - o), n && (r = n - i - 1) > 0 && (a = a + `.` + rn(r))) : ((r = i + 1) < o && (a = a.slice(0, r) + `.` + a.slice(r)), n && (r = n - o) > 0 && (i + 1 === o && (a += `.`), a += rn(r))), a
}

function $t(e, t) {
    var n = e[0];
    for (t *= K; n >= 10; n /= 10) t++;
    return t
}

function en(e, t, n) {
    if (t > qt) throw U = !0, n && (e.precision = n), Error(Rt);
    return Z(new e(jt), t, 1, !0)
}

function tn(e, t, n) {
    if (t > Jt) throw Error(Rt);
    return Z(new e(Mt), t, n, !0)
}

function nn(e) {
    var t = e.length - 1,
        n = t * K + 1;
    if (t = e[t], t) {
        for (; t % 10 == 0; t /= 10) n--;
        for (t = e[0]; t >= 10; t /= 10) n++
    }
    return n
}

function rn(e) {
    for (var t = ``; e--;) t += `0`;
    return t
}

function an(e, t, n, r) {
    var i, a = new e(1),
        o = Math.ceil(r / K + 4);
    for (U = !1;;) {
        if (n % 2 && (a = a.times(t), vn(a.d, o) && (i = !0)), n = W(n / 2), n === 0) {
            n = a.d.length - 1, i && a.d[n] === 0 && ++a.d[n];
            break
        }
        t = t.times(t), vn(t.d, o)
    }
    return U = !0, a
}

function on(e) {
    return e.d[e.d.length - 1] & 1
}

function sn(e, t, n) {
    for (var r, i, a = new e(t[0]), o = 0; ++o < t.length;) {
        if (i = new e(t[o]), !i.s) {
            a = i;
            break
        }
        r = a.cmp(i), (r === n || r === 0 && a.s === n) && (a = i)
    }
    return a
}

function cn(e, t) {
    var n, r, i, a, o, s, c, l = 0,
        u = 0,
        d = 0,
        f = e.constructor,
        p = f.rounding,
        m = f.precision;
    if (!e.d || !e.d[0] || e.e > 17) return new f(e.d ? e.d[0] ? e.s < 0 ? 0 : 1 / 0 : 1 : e.s ? e.s < 0 ? 0 : e : NaN);
    for (t == null ? (U = !1, c = m) : c = t, s = new f(.03125); e.e > -2;) e = e.times(s), d += 5;
    for (r = Math.log(G(2, d)) / Math.LN10 * 2 + 5 | 0, c += r, n = a = o = new f(1), f.precision = c;;) {
        if (a = Z(a.times(e), c, 1), n = n.times(++u), s = o.plus(X(a, n, c, 1)), J(s.d).slice(0, c) === J(o.d).slice(0, c)) {
            for (i = d; i--;) o = Z(o.times(o), c, 1);
            if (t == null)
                if (l < 3 && Yt(o.d, c - r, p, l)) f.precision = c += 10, n = a = s = new f(1), u = 0, l++;
                else return Z(o, f.precision = m, p, U = !0);
            else return f.precision = m, o
        }
        o = s
    }
}

function ln(e, t) {
    var n, r, i, a, o, s, c, l, u, d, f, p = 1,
        m = 10,
        h = e,
        g = h.d,
        _ = h.constructor,
        v = _.rounding,
        y = _.precision;
    if (h.s < 0 || !g || !g[0] || !h.e && g[0] == 1 && g.length == 1) return new _(g && !g[0] ? -1 / 0 : h.s == 1 ? g ? 0 : h : NaN);
    if (t == null ? (U = !1, u = y) : u = t, _.precision = u += m, n = J(g), r = n.charAt(0), Math.abs(a = h.e) < 0x5543df729c000) {
        for (; r < 7 && r != 1 || r == 1 && n.charAt(1) > 3;) h = h.times(e), n = J(h.d), r = n.charAt(0), p++;
        a = h.e, r > 1 ? (h = new _(`0.` + n), a++) : h = new _(r + `.` + n.slice(1))
    } else return l = en(_, u + 2, y).times(a + ``), h = ln(new _(r + `.` + n.slice(1)), u - m).plus(l), _.precision = y, t == null ? Z(h, y, v, U = !0) : h;
    for (d = h, c = o = h = X(h.minus(1), h.plus(1), u, 1), f = Z(h.times(h), u, 1), i = 3;;) {
        if (o = Z(o.times(f), u, 1), l = c.plus(X(o, new _(i), u, 1)), J(l.d).slice(0, u) === J(c.d).slice(0, u))
            if (c = c.times(2), a !== 0 && (c = c.plus(en(_, u + 2, y).times(a + ``))), c = X(c, new _(p), u, 1), t == null)
                if (Yt(c.d, u - m, v, s)) _.precision = u += m, l = o = h = X(d.minus(1), d.plus(1), u, 1), f = Z(h.times(h), u, 1), i = s = 1;
                else return Z(c, _.precision = y, v, U = !0);
        else return _.precision = y, c;
        c = l, i += 2
    }
}

function un(e) {
    return String(e.s * e.s / 0)
}

function dn(e, t) {
    var n, r, i;
    for ((n = t.indexOf(`.`)) > -1 && (t = t.replace(`.`, ``)), (r = t.search(/e/i)) > 0 ? (n < 0 && (n = r), n += +t.slice(r + 1), t = t.substring(0, r)) : n < 0 && (n = t.length), r = 0; t.charCodeAt(r) === 48; r++);
    for (i = t.length; t.charCodeAt(i - 1) === 48; --i);
    if (t = t.slice(r, i), t) {
        if (i -= r, e.e = n = n - r - 1, e.d = [], r = (n + 1) % K, n < 0 && (r += K), r < i) {
            for (r && e.d.push(+t.slice(0, r)), i -= K; r < i;) e.d.push(+t.slice(r, r += K));
            t = t.slice(r), r = K - t.length
        } else r -= i;
        for (; r--;) t += `0`;
        e.d.push(+t), U && (e.e > e.constructor.maxE ? (e.d = null, e.e = NaN) : e.e < e.constructor.minE && (e.e = 0, e.d = [0]))
    } else e.e = 0, e.d = [0];
    return e
}

function fn(e, t) {
    var n, r, i, a, o, s, c, l, u;
    if (t.indexOf(`_`) > -1) {
        if (t = t.replace(/(\d)_(?=\d)/g, `$1`), Wt.test(t)) return dn(e, t)
    } else if (t === `Infinity` || t === `NaN`) return +t || (e.s = NaN), e.e = NaN, e.d = null, e;
    if (Ht.test(t)) n = 16, t = t.toLowerCase();
    else if (Vt.test(t)) n = 2;
    else if (Ut.test(t)) n = 8;
    else throw Error(Lt + t);
    for (a = t.search(/p/i), a > 0 ? (c = +t.slice(a + 1), t = t.substring(2, a)) : t = t.slice(2), a = t.indexOf(`.`), o = a >= 0, r = e.constructor, o && (t = t.replace(`.`, ``), s = t.length, a = s - a, i = an(r, new r(n), a, a * 2)), l = Xt(t, n, Gt), u = l.length - 1, a = u; l[a] === 0; --a) l.pop();
    return a < 0 ? new r(e.s * 0) : (e.e = $t(l, u), e.d = l, U = !1, o && (e = X(e, i, s * 4)), c && (e = e.times(Math.abs(c) < 54 ? G(2, c) : or.pow(2, c))), U = !0, e)
}

function pn(e, t) {
    var n, r = t.d.length;
    if (r < 3) return t.isZero() ? t : mn(e, 2, t, t);
    n = 1.4 * Math.sqrt(r), n = n > 16 ? 16 : n | 0, t = t.times(1 / hn(5, n)), t = mn(e, 2, t, t);
    for (var i, a = new e(5), o = new e(16), s = new e(20); n--;) i = t.times(t), t = t.times(a.plus(i.times(o.times(i).minus(s))));
    return t
}

function mn(e, t, n, r, i) {
    var a, o, s, c, l = 1,
        u = e.precision,
        d = Math.ceil(u / K);
    for (U = !1, c = n.times(n), s = new e(r);;) {
        if (o = X(s.times(c), new e(t++ * t++), u, 1), s = i ? r.plus(o) : r.minus(o), r = X(o.times(c), new e(t++ * t++), u, 1), o = s.plus(r), o.d[d] !== void 0) {
            for (a = d; o.d[a] === s.d[a] && a--;);
            if (a == -1) break
        }
        a = s, s = r, r = o, o = a, l++
    }
    return U = !0, o.d.length = d + 1, o
}

function hn(e, t) {
    for (var n = e; --t;) n *= e;
    return n
}

function gn(e, t) {
    var n, r = t.s < 0,
        i = tn(e, e.precision, 1),
        a = i.times(.5);
    if (t = t.abs(), t.lte(a)) return Ft = r ? 4 : 1, t;
    if (n = t.divToInt(i), n.isZero()) Ft = r ? 3 : 2;
    else {
        if (t = t.minus(n.times(i)), t.lte(a)) return Ft = on(n) ? r ? 2 : 3 : r ? 4 : 1, t;
        Ft = on(n) ? r ? 1 : 4 : r ? 3 : 2
    }
    return t.minus(i).abs()
}

function _n(e, t, n, r) {
    var i, a, o, s, c, l, u, d, f, p = e.constructor,
        m = n !== void 0;
    if (m ? (Y(n, 1, kt), r === void 0 ? r = p.rounding : Y(r, 0, 8)) : (n = p.precision, r = p.rounding), !e.isFinite()) u = un(e);
    else {
        for (u = Qt(e), o = u.indexOf(`.`), m ? (i = 2, t == 16 ? n = n * 4 - 3 : t == 8 && (n = n * 3 - 2)) : i = t, o >= 0 && (u = u.replace(`.`, ``), f = new p(1), f.e = u.length - o, f.d = Xt(Qt(f), 10, i), f.e = f.d.length), d = Xt(u, 10, i), a = c = d.length; d[--c] == 0;) d.pop();
        if (!d[0]) u = m ? `0p+0` : `0`;
        else {
            if (o < 0 ? a-- : (e = new p(e), e.d = d, e.e = a, e = X(e, f, n, r, 0, i), d = e.d, a = e.e, l = Pt), o = d[n], s = i / 2, l || = d[n + 1] !== void 0, l = r < 4 ? (o !== void 0 || l) && (r === 0 || r === (e.s < 0 ? 3 : 2)) : o > s || o === s && (r === 4 || l || r === 6 && d[n - 1] & 1 || r === (e.s < 0 ? 8 : 7)), d.length = n, l)
                for (; ++d[--n] > i - 1;) d[n] = 0, n || (++a, d.unshift(1));
            for (c = d.length; !d[c - 1]; --c);
            for (o = 0, u = ``; o < c; o++) u += At.charAt(d[o]);
            if (m) {
                if (c > 1)
                    if (t == 16 || t == 8) {
                        for (o = t == 16 ? 4 : 3, --c; c % o; c++) u += `0`;
                        for (d = Xt(u, i, t), c = d.length; !d[c - 1]; --c);
                        for (o = 1, u = `1.`; o < c; o++) u += At.charAt(d[o])
                    } else u = u.charAt(0) + `.` + u.slice(1);
                u = u + (a < 0 ? `p` : `p+`) + a
            } else if (a < 0) {
                for (; ++a;) u = `0` + u;
                u = `0.` + u
            } else if (++a > c)
                for (a -= c; a--;) u += `0`;
            else a < c && (u = u.slice(0, a) + `.` + u.slice(a))
        }
        u = (t == 16 ? `0x` : t == 2 ? `0b` : t == 8 ? `0o` : ``) + u
    }
    return e.s < 0 ? `-` + u : u
}

function vn(e, t) {
    if (e.length > t) return e.length = t, !0
}

function yn(e) {
    return new this(e).abs()
}

function bn(e) {
    return new this(e).acos()
}

function xn(e) {
    return new this(e).acosh()
}

function Sn(e, t) {
    return new this(e).plus(t)
}

function Cn(e) {
    return new this(e).asin()
}

function wn(e) {
    return new this(e).asinh()
}

function Tn(e) {
    return new this(e).atan()
}

function En(e) {
    return new this(e).atanh()
}

function Dn(e, t) {
    e = new this(e), t = new this(t);
    var n, r = this.precision,
        i = this.rounding,
        a = r + 4;
    return !e.s || !t.s ? n = new this(NaN) : !e.d && !t.d ? (n = tn(this, a, 1).times(t.s > 0 ? .25 : .75), n.s = e.s) : !t.d || e.isZero() ? (n = t.s < 0 ? tn(this, r, i) : new this(0), n.s = e.s) : !e.d || t.isZero() ? (n = tn(this, a, 1).times(.5), n.s = e.s) : t.s < 0 ? (this.precision = a, this.rounding = 1, n = this.atan(X(e, t, a, 1)), t = tn(this, a, 1), this.precision = r, this.rounding = i, n = e.s < 0 ? n.minus(t) : n.plus(t)) : n = this.atan(X(e, t, a, 1)), n
}

function On(e) {
    return new this(e).cbrt()
}

function kn(e) {
    return Z(e = new this(e), e.e + 1, 2)
}

function An(e, t, n) {
    return new this(e).clamp(t, n)
}

function jn(e) {
    if (!e || typeof e != `object`) throw Error(It + `Object expected`);
    var t, n, r, i = e.defaults === !0,
        a = [`precision`, 1, kt, `rounding`, 0, 8, `toExpNeg`, -Ot, 0, `toExpPos`, 0, Ot, `maxE`, 0, Ot, `minE`, -Ot, 0, `modulo`, 0, 9];
    for (t = 0; t < a.length; t += 3)
        if (n = a[t], i && (this[n] = Nt[n]), (r = e[n]) !== void 0)
            if (W(r) === r && r >= a[t + 1] && r <= a[t + 2]) this[n] = r;
            else throw Error(Lt + n + `: ` + r);
    if (n = `crypto`, i && (this[n] = Nt[n]), (r = e[n]) !== void 0)
        if (r === !0 || r === !1 || r === 0 || r === 1)
            if (r)
                if (typeof crypto < `u` && crypto && (crypto.getRandomValues || crypto.randomBytes)) this[n] = !0;
                else throw Error(zt);
    else this[n] = !1;
    else throw Error(Lt + n + `: ` + r);
    return this
}

function Mn(e) {
    return new this(e).cos()
}

function Nn(e) {
    return new this(e).cosh()
}

function Pn(e) {
    var t, n, r;

    function i(e) {
        var t, n, r, a = this;
        if (!(a instanceof i)) return new i(e);
        if (a.constructor = i, zn(e)) {
            a.s = e.s, U ? !e.d || e.e > i.maxE ? (a.e = NaN, a.d = null) : e.e < i.minE ? (a.e = 0, a.d = [0]) : (a.e = e.e, a.d = e.d.slice()) : (a.e = e.e, a.d = e.d ? e.d.slice() : e.d);
            return
        }
        if (r = typeof e, r === `number`) {
            if (e === 0) {
                a.s = 1 / e < 0 ? -1 : 1, a.e = 0, a.d = [0];
                return
            }
            if (e < 0 ? (e = -e, a.s = -1) : a.s = 1, e === ~~e && e < 1e7) {
                for (t = 0, n = e; n >= 10; n /= 10) t++;
                U ? t > i.maxE ? (a.e = NaN, a.d = null) : t < i.minE ? (a.e = 0, a.d = [0]) : (a.e = t, a.d = [e]) : (a.e = t, a.d = [e]);
                return
            }
            if (e * 0 != 0) {
                e || (a.s = NaN), a.e = NaN, a.d = null;
                return
            }
            return dn(a, e.toString())
        }
        if (r === `string`) return (n = e.charCodeAt(0)) === 45 ? (e = e.slice(1), a.s = -1) : (n === 43 && (e = e.slice(1)), a.s = 1), Wt.test(e) ? dn(a, e) : fn(a, e);
        if (r === `bigint`) return e < 0 ? (e = -e, a.s = -1) : a.s = 1, dn(a, e.toString());
        throw Error(Lt + e)
    }
    if (i.prototype = q, i.ROUND_UP = 0, i.ROUND_DOWN = 1, i.ROUND_CEIL = 2, i.ROUND_FLOOR = 3, i.ROUND_HALF_UP = 4, i.ROUND_HALF_DOWN = 5, i.ROUND_HALF_EVEN = 6, i.ROUND_HALF_CEIL = 7, i.ROUND_HALF_FLOOR = 8, i.EUCLID = 9, i.config = i.set = jn, i.clone = Pn, i.isDecimal = zn, i.abs = yn, i.acos = bn, i.acosh = xn, i.add = Sn, i.asin = Cn, i.asinh = wn, i.atan = Tn, i.atanh = En, i.atan2 = Dn, i.cbrt = On, i.ceil = kn, i.clamp = An, i.cos = Mn, i.cosh = Nn, i.div = Fn, i.exp = In, i.floor = Ln, i.hypot = Rn, i.ln = Bn, i.log = Vn, i.log10 = Un, i.log2 = Hn, i.max = Wn, i.min = Gn, i.mod = Kn, i.mul = qn, i.pow = Jn, i.random = Yn, i.round = Xn, i.sign = Zn, i.sin = Qn, i.sinh = $n, i.sqrt = er, i.sub = tr, i.sum = nr, i.tan = rr, i.tanh = ir, i.trunc = ar, e === void 0 && (e = {}), e && e.defaults !== !0)
        for (r = [`precision`, `rounding`, `toExpNeg`, `toExpPos`, `maxE`, `minE`, `modulo`, `crypto`], t = 0; t < r.length;) e.hasOwnProperty(n = r[t++]) || (e[n] = this[n]);
    return i.config(e), i
}

function Fn(e, t) {
    return new this(e).div(t)
}

function In(e) {
    return new this(e).exp()
}

function Ln(e) {
    return Z(e = new this(e), e.e + 1, 3)
}

function Rn() {
    var e, t, n = new this(0);
    for (U = !1, e = 0; e < arguments.length;)
        if (t = new this(arguments[e++]), t.d) n.d && (n = n.plus(t.times(t)));
        else {
            if (t.s) return U = !0, new this(1 / 0);
            n = t
        }
    return U = !0, n.sqrt()
}

function zn(e) {
    return e instanceof or || e && e.toStringTag === Bt || !1
}

function Bn(e) {
    return new this(e).ln()
}

function Vn(e, t) {
    return new this(e).log(t)
}

function Hn(e) {
    return new this(e).log(2)
}

function Un(e) {
    return new this(e).log(10)
}

function Wn() {
    return sn(this, arguments, -1)
}

function Gn() {
    return sn(this, arguments, 1)
}

function Kn(e, t) {
    return new this(e).mod(t)
}

function qn(e, t) {
    return new this(e).mul(t)
}

function Jn(e, t) {
    return new this(e).pow(t)
}

function Yn(e) {
    var t, n, r, i, a = 0,
        o = new this(1),
        s = [];
    if (e === void 0 ? e = this.precision : Y(e, 1, kt), r = Math.ceil(e / K), !this.crypto)
        for (; a < r;) s[a++] = Math.random() * 1e7 | 0;
    else if (crypto.getRandomValues)
        for (t = crypto.getRandomValues(new Uint32Array(r)); a < r;) i = t[a], i >= 429e7 ? t[a] = crypto.getRandomValues(new Uint32Array(1))[0] : s[a++] = i % 1e7;
    else if (crypto.randomBytes) {
        for (t = crypto.randomBytes(r *= 4); a < r;) i = t[a] + (t[a + 1] << 8) + (t[a + 2] << 16) + ((t[a + 3] & 127) << 24), i >= 214e7 ? crypto.randomBytes(4).copy(t, a) : (s.push(i % 1e7), a += 4);
        a = r / 4
    } else throw Error(zt);
    for (r = s[--a], e %= K, r && e && (i = G(10, K - e), s[a] = (r / i | 0) * i); s[a] === 0; a--) s.pop();
    if (a < 0) n = 0, s = [0];
    else {
        for (n = -1; s[0] === 0; n -= K) s.shift();
        for (r = 1, i = s[0]; i >= 10; i /= 10) r++;
        r < K && (n -= K - r)
    }
    return o.e = n, o.d = s, o
}

function Xn(e) {
    return Z(e = new this(e), e.e + 1, this.rounding)
}

function Zn(e) {
    return e = new this(e), e.d ? e.d[0] ? e.s : 0 * e.s : e.s || NaN
}

function Qn(e) {
    return new this(e).sin()
}

function $n(e) {
    return new this(e).sinh()
}

function er(e) {
    return new this(e).sqrt()
}

function tr(e, t) {
    return new this(e).sub(t)
}

function nr() {
    var e = 0,
        t = arguments,
        n = new this(t[e]);
    for (U = !1; n.s && ++e < t.length;) n = n.plus(t[e]);
    return U = !0, Z(n, this.precision, this.rounding)
}

function rr(e) {
    return new this(e).tan()
}

function ir(e) {
    return new this(e).tanh()
}

function ar(e) {
    return Z(e = new this(e), e.e + 1, 1)
}
q[Symbol.for(`nodejs.util.inspect.custom`)] = q.toString, q[Symbol.toStringTag] = `Decimal`;
var or = q.constructor = Pn(Nt);
jt = new or(jt), Mt = new or(Mt);
var sr = or.clone({
        precision: 28,
        rounding: or.ROUND_HALF_EVEN,
        toExpPos: 999,
        toExpNeg: -999
    }),
    cr = [`red`, `flat`, `zero`],
    lr = new sr(1),
    ur = new sr(0),
    dr = new sr(`0.005`),
    fr = new sr(1200),
    pr = e => e instanceof sr ? e : new sr(String(e)),
    Q = e => pr(e).toDecimalPlaces(2, or.ROUND_HALF_UP),
    mr = e => pr(e).toDecimalPlaces(0, or.ROUND_HALF_UP),
    hr = e => pr(e).toDecimalPlaces(0, or.ROUND_FLOOR),
    gr = e => pr(e).div(fr),
    _r = e => {
        if (!Number.isInteger(e) || e <= 0) throw RangeError(`tenureMonths must be a positive integer, got ${e}`);
        return e
    };

function vr(e, t, n) {
    let r = _r(n),
        i = pr(e),
        a = gr(t);
    if (a.isZero()) return Q(i.div(r));
    let o = lr.plus(a).pow(r);
    return Q(i.times(a).times(o).div(o.minus(lr)))
}

function yr(e, t, n) {
    let r = _r(n),
        i = pr(e);
    return Q(i.plus(i.times(pr(t)).div(100).times(new sr(r).div(12))).div(r))
}

function br(e, t, n) {
    let r = _r(n);
    if (pr(t).isZero()) return Q(0);
    let i = yr(e, t, r),
        a = new sr(1e5),
        o = ur,
        s = new sr(80);
    for (; vr(e, s, r).lt(i);)
        if (s = s.times(2), s.gt(a)) throw RangeError(`effective rate for flat ${String(t)}% over ${r}m is not bracketed below ${a.toString()}% p.a.; refusing to return a clamped value`);
    for (let t = 0; t < 80; t++) {
        let t = o.plus(s).div(2);
        vr(e, t, r).gt(i) ? s = t : o = t
    }
    return Q(o)
}

function xr(e, t, n, r = 600) {
    let i = Q(e),
        a = gr(t),
        o = Q(n),
        s = [],
        c = 0;
    for (; i.gt(dr) && c < r;) {
        c += 1;
        let e = Q(i.times(a)),
            t = Q(o.minus(e));
        t.lte(0) && (t = Q(i.times(`0.02`))), t.gte(i.minus(dr)) && (t = i), i = Q(i.minus(t)), s.push({
            n: c,
            emi: Q(t.plus(e)),
            interest: e,
            principal: t,
            balance: i
        })
    }
    return s
}

function Sr(e, t, n, r = `red`) {
    if (!cr.includes(r)) throw RangeError(`unknown convention ${String(r)}; expected one of ${cr.join(`, `)}`);
    let i = _r(n),
        a = pr(e);
    if (r === `red`) {
        let e = xr(a, t, vr(a, t, i), i),
            n = e.at(-1);
        return n ? .balance.gt(0) && (n.principal = Q(n.principal.plus(n.balance)), n.emi = Q(n.principal.plus(n.interest)), n.balance = Q(0)), e
    }
    let o = Q(r === `flat` ? a.times(pr(t)).div(100).times(new sr(i).div(12)) : 0),
        s = mr(a.plus(o).div(i));
    s.times(i - 1).gt(a.plus(o)) && (s = hr(a.plus(o).div(i)));
    let c = mr(o.div(i)),
        l = c.times(i - 1).gt(o) ? hr(o.div(i)) : c;
    s.minus(l).times(i - 1).gt(a) && (s = l.plus(hr(a.div(i))));
    let u = [],
        d = a,
        f = ur;
    for (let e = 0; e < i; e++) {
        let t = e === i - 1,
            n = Q(t ? a.plus(o).minus(f) : s),
            r = Q(t ? o.minus(l.times(i - 1)) : l),
            c = Q(n.minus(r));
        f = Q(f.plus(n)), d = Q(d.minus(c)), u.push({
            n: e + 1,
            emi: n,
            interest: r,
            principal: c,
            balance: sr.max(0, d)
        })
    }
    return u
}

function Cr(e) {
    return Q(e.reduce((e, t) => e.plus(t.interest), ur))
}
var $ = n(),
    wr = a({
        purpose: o().trim().max(280, `Keep this under 280 characters.`),
        payroll_deduction: s(!0, {
            message: `You must agree to payroll deduction.`
        }),
        fnf_recovery: s(!0, {
            message: `You must agree to full-and-final recovery.`
        })
    });

function Tr({
    carried: e,
    onApplied: t
}) {
    let n = A(),
        r = d(),
        i = p(),
        a = j(),
        o = l(),
        {
            money: s
        } = y(),
        [c, u] = (0, M.useState)(null),
        f = (0, M.useRef)(!1),
        m = _t({
            resolver: Dt(wr),
            defaultValues: {
                purpose: ``,
                payroll_deduction: !1,
                fnf_recovery: !1
            }
        });
    if (n.isError) return (0, $.jsx)(_, {
        children: (0, $.jsx)(O, {
            error: n.error,
            what: `your eligibility`
        })
    });
    if (r.isError) return (0, $.jsx)(_, {
        children: (0, $.jsx)(O, {
            error: r.error,
            what: `your applications`
        })
    });
    if (n.isPending || r.isPending) return (0, $.jsx)(_, {
        children: (0, $.jsx)(w, {})
    });
    let h = e ? n.data.entitlements.find(t => t.product_uu === e.productUu) : void 0;
    if (!e || !h) return (0, $.jsx)(_, {
        children: (0, $.jsx)(x, {
            icon: `🧮`,
            title: `Start in the simulator`,
            children: `Pick a product and the terms you want first — then you can apply with exactly the figures you saw.`
        })
    });
    let g = r.data.applications.find(t => t.product_uu === e.productUu && t.state === `draft`),
        v = h.rate_pa,
        S = v === null ? [] : Sr(e.amount, v, e.tenure, h.convention),
        C = v === null ? null : vr(e.amount, v, e.tenure),
        T = S.length ? Cr(S) : null,
        D = async n => {
            if (!f.current) {
                f.current = !0, u(null);
                try {
                    g && await o.mutateAsync(g.uu);
                    let r = await i.mutateAsync({
                        product_uu: e.productUu,
                        amount: e.amount,
                        tenure_months: e.tenure,
                        purpose: n.purpose,
                        consents: {
                            payroll_deduction: !0,
                            fnf_recovery: !0
                        }
                    });
                    await a.mutateAsync(r.uu), t()
                } catch (e) {
                    u(e)
                } finally {
                    f.current = !1
                }
            }
        },
        ee = i.isPending || a.isPending || o.isPending;
    return (0, $.jsxs)(_, {
        children: [(0, $.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, $.jsx)(`div`, {
                className: `p2-card-title`,
                children: (0, $.jsx)(`span`, {
                    children: `Confirm your application`
                })
            }), (0, $.jsxs)(`div`, {
                className: `ln-apply-sum`,
                children: [(0, $.jsxs)(`div`, {
                    children: [(0, $.jsx)(`span`, {
                        children: `Product`
                    }), (0, $.jsx)(`b`, {
                        children: h.product_name
                    })]
                }), (0, $.jsxs)(`div`, {
                    children: [(0, $.jsx)(`span`, {
                        children: `Amount`
                    }), (0, $.jsx)(`b`, {
                        children: s(e.amount)
                    })]
                }), (0, $.jsxs)(`div`, {
                    children: [(0, $.jsx)(`span`, {
                        children: `Tenure`
                    }), (0, $.jsxs)(`b`, {
                        children: [e.tenure, ` months`]
                    })]
                }), (0, $.jsxs)(`div`, {
                    children: [(0, $.jsx)(`span`, {
                        children: `Instalment`
                    }), (0, $.jsx)(`b`, {
                        children: C ? s(C.toNumber()) : `—`
                    })]
                })]
            }), (0, $.jsxs)(`div`, {
                className: `ln-out-row`,
                children: [(0, $.jsx)(`span`, {
                    children: `Rate`
                }), (0, $.jsx)(`b`, {
                    children: b(h.convention, h.rate_pa)
                })]
            }), (0, $.jsxs)(`div`, {
                className: `ln-out-row`,
                children: [(0, $.jsx)(`span`, {
                    children: `Total interest`
                }), (0, $.jsx)(`b`, {
                    children: T ? s(T.toNumber()) : `—`
                })]
            }), e.feeMatches && e.fee !== void 0 ? e.fee > 0 ? (0, $.jsxs)(`div`, {
                className: `ln-out-row`,
                children: [(0, $.jsx)(`span`, {
                    children: `Processing fee`
                }), (0, $.jsxs)(`b`, {
                    children: [s(e.fee), e.feeMode === `deduct` ? ` (recorded against the loan at disbursal)` : ` (recorded with the first instalment)`]
                })]
            }) : null : (0, $.jsxs)(`div`, {
                className: `ln-out-row`,
                children: [(0, $.jsx)(`span`, {
                    children: `Processing fee`
                }), (0, $.jsx)(`b`, {
                    children: `Not confirmed for these terms`
                })]
            }), (0, $.jsxs)(`form`, {
                onSubmit: m.handleSubmit(D),
                children: [(0, $.jsx)(`label`, {
                    className: `ln-sec-t`,
                    htmlFor: `ln-purpose`,
                    children: `Purpose (optional)`
                }), (0, $.jsx)(`textarea`, {
                    id: `ln-purpose`,
                    className: `inp`,
                    rows: 2,
                    placeholder: `What is this for?`,
                    ...m.register(`purpose`)
                }), m.formState.errors.purpose && (0, $.jsx)(k, {
                    tone: `red`,
                    children: m.formState.errors.purpose.message
                }), (0, $.jsxs)(`div`, {
                    className: `ln-consent`,
                    children: [(0, $.jsxs)(`label`, {
                        htmlFor: `ln-consent-payroll`,
                        children: [(0, $.jsx)(`input`, {
                            id: `ln-consent-payroll`,
                            type: `checkbox`,
                            ...m.register(`payroll_deduction`)
                        }), (0, $.jsx)(`span`, {
                            children: `I authorise my employer to recover each instalment from my salary through payroll for the full term of this loan.`
                        })]
                    }), (0, $.jsxs)(`label`, {
                        htmlFor: `ln-consent-fnf`,
                        children: [(0, $.jsx)(`input`, {
                            id: `ln-consent-fnf`,
                            type: `checkbox`,
                            ...m.register(`fnf_recovery`)
                        }), (0, $.jsx)(`span`, {
                            children: `I agree that if I leave, any outstanding balance may be recovered from my full-and-final settlement.`
                        })]
                    })]
                }), m.formState.errors.payroll_deduction && (0, $.jsx)(k, {
                    tone: `red`,
                    children: m.formState.errors.payroll_deduction.message
                }), m.formState.errors.fnf_recovery && (0, $.jsx)(k, {
                    tone: `red`,
                    children: m.formState.errors.fnf_recovery.message
                }), g ? (0, $.jsx)(k, {
                    tone: `dim`,
                    children: `You have an unsubmitted draft for this product from an earlier attempt. Submitting replaces it with the terms shown above.`
                }) : null, (0, $.jsx)(E, {
                    error: c
                }), (0, $.jsx)(`div`, {
                    style: {
                        display: `flex`,
                        justifyContent: `flex-end`,
                        gap: 8,
                        marginTop: 14
                    },
                    children: (0, $.jsx)(`button`, {
                        type: `submit`,
                        className: `btn bp bsm`,
                        disabled: ee,
                        children: ee ? `Submitting…` : `Submit application`
                    })
                })]
            })]
        }), (0, $.jsx)(k, {
            tone: `dim`,
            children: `Submitting sends this to your approval chain. Nothing is deducted until the loan is sanctioned, accepted and disbursed.`
        })]
    })
}
var Er = {
        draft: `Draft — not submitted`,
        submitted: `Submitted`,
        in_review: `With approver`,
        changes_requested: `Changes requested`,
        sanctioned: `Sanctioned — ready to accept`,
        accepted: `Accepted`,
        rejected: `Rejected`,
        withdrawn: `Withdrawn`,
        offer_pending: `Offer — awaiting you`,
        offer_expired: `Offer expired`,
        disbursement_queued: `Disbursement queued`,
        disbursed: `Disbursed`
    },
    Dr = new Set([`draft`, `submitted`, `in_review`, `changes_requested`]);

function Or({
    app: e
}) {
    let {
        money: t
    } = y(), n = ee(), r = l(), [i, a] = (0, M.useState)(!1), [o, s] = (0, M.useState)(null), c = (0, M.useRef)(!1), u = async t => {
        if (!c.current) {
            c.current = !0, s(null);
            try {
                t === `accept` ? await n.mutateAsync({
                    uu: e.uu
                }) : await r.mutateAsync(e.uu), a(!1)
            } catch (e) {
                s(e)
            } finally {
                c.current = !1
            }
        }
    }, d = n.isPending || r.isPending, f = e.state === `sanctioned`, p = Dr.has(e.state);
    return (0, $.jsxs)(`div`, {
        className: `ln-loan-card`,
        children: [(0, $.jsxs)(`div`, {
            className: `ln-lc-top`,
            children: [(0, $.jsx)(`div`, {
                className: `ln-lc-ic sm`,
                children: `📄`
            }), (0, $.jsxs)(`div`, {
                className: `ln-lc-tt`,
                children: [(0, $.jsxs)(`b`, {
                    children: [e.product_name, ` · `, t(e.requested.amount)]
                }), (0, $.jsxs)(`span`, {
                    children: [e.requested.tenure_months, ` months`, e.purpose ? ` · ${e.purpose}` : ``]
                })]
            }), (0, $.jsx)(`span`, {
                className: `chip ${e.state===`sanctioned`?`cp`:`ci`}`,
                children: Er[e.state] ? ? e.state
            })]
        }), f ? (0, $.jsx)(k, {
            children: `Your loan is approved. Accepting freezes these terms into an agreement and queues the money — your first instalment falls in the payroll month the disbursement is dated.`
        }) : null, i ? (0, $.jsx)(k, {
            tone: `amber`,
            children: `Withdrawing cancels this application. You can apply for this product again afterwards.`
        }) : null, (0, $.jsx)(E, {
            error: o
        }), f || p ? (0, $.jsxs)(`div`, {
            className: `ln-lc-foot`,
            children: [f ? (0, $.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                disabled: d,
                onClick: () => {
                    u(`accept`)
                },
                children: n.isPending ? `Accepting…` : `Accept & receive`
            }) : null, p ? i ? (0, $.jsxs)($.Fragment, {
                children: [(0, $.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    disabled: d,
                    onClick: () => {
                        u(`withdraw`)
                    },
                    children: r.isPending ? `Withdrawing…` : `Yes, withdraw`
                }), (0, $.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    disabled: d,
                    onClick: () => a(!1),
                    children: `Keep it`
                })]
            }) : (0, $.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                disabled: d,
                onClick: () => a(!0),
                children: `Withdraw`
            }) : null]
        }) : null, e.state === `changes_requested` ? (0, $.jsx)(`div`, {
            className: `ln-lc-hint`,
            children: `Your approver asked for changes. Withdraw this and apply again with different terms — this release cannot edit an application in place.`
        }) : null]
    })
}
var kr = new Set([`active`]),
    Ar = new Set([`disbursement_queued`]);

function jr({
    loan: e,
    onOpenStatement: t
}) {
    let {
        money: n
    } = y(), r = e.position, i = r ? .principal_repaid ? ? 0, a = e.principal > 0 ? Math.max(0, Math.min(100, Math.round(i / e.principal * 100))) : 0;
    return (0, $.jsxs)(`div`, {
        className: `ln-loan-card`,
        children: [(0, $.jsxs)(`div`, {
            className: `ln-lc-top`,
            children: [(0, $.jsx)(`div`, {
                className: `ln-lc-ic`,
                children: `💰`
            }), (0, $.jsxs)(`div`, {
                className: `ln-lc-tt`,
                children: [(0, $.jsxs)(`b`, {
                    children: [n(e.principal), ` over `, e.tenure_months, ` months`]
                }), (0, $.jsxs)(`span`, {
                    children: [e.rate_pa === null ? `Rate not set` : `${e.rate_pa}% p.a.`, e.convention === `flat` ? ` flat` : e.convention === `zero` ? ` · interest-free` : ` reducing`]
                })]
            }), (0, $.jsx)(g, {
                state: e.state
            })]
        }), (0, $.jsx)(`div`, {
            className: `ln-prog`,
            children: (0, $.jsx)(`div`, {
                className: `ln-prog-fill`,
                style: {
                    width: `${a}%`
                }
            })
        }), (0, $.jsxs)(`div`, {
            className: `ln-lc-grid`,
            children: [(0, $.jsxs)(`div`, {
                children: [(0, $.jsx)(`span`, {
                    children: `Outstanding`
                }), (0, $.jsx)(`b`, {
                    children: n(r ? .principal_outstanding ? ? 0)
                })]
            }), (0, $.jsxs)(`div`, {
                children: [(0, $.jsx)(`span`, {
                    children: `Principal repaid`
                }), (0, $.jsx)(`b`, {
                    children: n(i)
                })]
            }), (0, $.jsxs)(`div`, {
                children: [(0, $.jsx)(`span`, {
                    children: `Interest paid`
                }), (0, $.jsx)(`b`, {
                    children: n(r ? .interest_paid ? ? 0)
                })]
            }), (0, $.jsxs)(`div`, {
                children: [(0, $.jsx)(`span`, {
                    children: `Interest due`
                }), (0, $.jsx)(`b`, {
                    children: n(r ? .interest_due ? ? 0)
                })]
            })]
        }), e.current_version > 0 ? (0, $.jsx)(`div`, {
            className: `ln-lc-foot`,
            children: (0, $.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: t,
                children: `View statement`
            })
        }) : null, (0, $.jsx)(`div`, {
            className: `ln-lc-hint`,
            children: `Repayment is collected through payroll — nothing to pay manually.`
        })]
    })
}

function Mr({
    onOpenStatement: e
}) {
    let t = S(),
        n = d(),
        {
            money: r
        } = y();
    if (t.isError) return (0, $.jsx)(_, {
        children: (0, $.jsx)(O, {
            error: t.error,
            what: `your loans`
        })
    });
    if (n.isError) return (0, $.jsx)(_, {
        children: (0, $.jsx)(O, {
            error: n.error,
            what: `your applications`
        })
    });
    if (t.isPending || n.isPending) return (0, $.jsx)(_, {
        children: (0, $.jsx)(w, {})
    });
    let i = t.data.loans,
        a = i.filter(e => kr.has(e.state)),
        o = i.filter(e => Ar.has(e.state)),
        s = i.filter(e => !kr.has(e.state) && !Ar.has(e.state)),
        c = n.data.applications.filter(e => ![`accepted`, `rejected`, `withdrawn`, `disbursed`, `offer_expired`, `disbursement_queued`].includes(e.state)),
        l = a.reduce((e, t) => e + (t.position ? .principal_outstanding ? ? 0), 0),
        u = a.reduce((e, t) => e + (t.position ? .interest_due ? ? 0), 0);
    return (0, $.jsx)(_, {
        children: i.length === 0 && c.length === 0 ? (0, $.jsx)(x, {
            icon: `💰`,
            title: `No loans yet`,
            children: `When you borrow through payroll, the agreement, schedule and every rupee of the ledger live here. Start with the simulator to see what you could borrow and what it would cost.`
        }) : (0, $.jsxs)($.Fragment, {
            children: [(0, $.jsxs)(`div`, {
                className: `p2-kpi k4`,
                children: [(0, $.jsx)(T, {
                    label: `Active loans`,
                    value: String(a.length)
                }), (0, $.jsx)(T, {
                    label: `Outstanding`,
                    value: r(l)
                }), (0, $.jsx)(T, {
                    label: `Interest due`,
                    value: r(u)
                }), (0, $.jsx)(T, {
                    label: `Open applications`,
                    value: String(c.length)
                })]
            }), c.length > 0 && (0, $.jsxs)($.Fragment, {
                children: [(0, $.jsx)(`div`, {
                    className: `ln-sec-t`,
                    children: `In progress`
                }), c.map(e => (0, $.jsx)(Or, {
                    app: e
                }, e.uu))]
            }), o.length > 0 && (0, $.jsxs)($.Fragment, {
                children: [(0, $.jsx)(`div`, {
                    className: `ln-sec-t`,
                    children: `Awaiting disbursement`
                }), o.map(e => (0, $.jsxs)(`div`, {
                    className: `ln-loan-card`,
                    children: [(0, $.jsxs)(`div`, {
                        className: `ln-lc-top`,
                        children: [(0, $.jsx)(`div`, {
                            className: `ln-lc-ic`,
                            children: `🏦`
                        }), (0, $.jsxs)(`div`, {
                            className: `ln-lc-tt`,
                            children: [(0, $.jsxs)(`b`, {
                                children: [r(e.principal), ` over `, e.tenure_months, ` months`]
                            }), (0, $.jsx)(`span`, {
                                children: `Approved and accepted — waiting for the money to move`
                            })]
                        }), (0, $.jsx)(g, {
                            state: e.state
                        })]
                    }), (0, $.jsx)(`div`, {
                        className: `ln-lc-hint`,
                        children: `Your repayment schedule is created once the disbursement is confirmed, so there is nothing to show yet.`
                    })]
                }, e.uu))]
            }), a.length > 0 && (0, $.jsxs)($.Fragment, {
                children: [(0, $.jsx)(`div`, {
                    className: `ln-sec-t`,
                    children: `Active`
                }), a.map(t => (0, $.jsx)(jr, {
                    loan: t,
                    onOpenStatement: e
                }, t.uu))]
            }), s.length > 0 && (0, $.jsxs)($.Fragment, {
                children: [(0, $.jsx)(`div`, {
                    className: `ln-sec-t`,
                    children: `Closed`
                }), s.map(t => (0, $.jsx)(jr, {
                    loan: t,
                    onOpenStatement: e
                }, t.uu))]
            }), (0, $.jsx)(k, {
                tone: `dim`,
                children: `Instalments are recovered from your payslip. A month is only recorded against your loan once payroll for that month has been confirmed.`
            })]
        })
    })
}
var Nr = {
        employee_not_found: `We could not find your employee record.`,
        no_payroll_history: `You need at least one processed payroll month before borrowing.`,
        serving_notice: `Employees serving notice cannot apply.`,
        insufficient_tenure: `You have not been here long enough for this product yet.`,
        employment_type_excluded: `This product is not offered for your employment type.`,
        grade_excluded: `This product is not offered at your grade.`,
        no_emi_headroom: `Your existing deductions leave no room for another instalment.`,
        product_unavailable: `This product is not currently available.`,
        no_employee_record: `We could not find your employee record.`
    },
    Pr = {
        product_cap: `the product’s own cap`,
        emi_headroom: `your EMI headroom`,
        slab: `your salary slab`,
        exposure_cap: `the total-exposure cap`,
        gate: `an eligibility rule`
    },
    Fr = 1e3,
    Ir = e => Math.max(0, Math.floor(e / Fr) * Fr);

function Lr({
    onApply: e
}) {
    let t = A(),
        n = f(),
        {
            money: r
        } = y(),
        [i, a] = (0, M.useState)(null),
        [o, s] = (0, M.useState)(0),
        [c, l] = (0, M.useState)(12),
        u = t.data ? .entitlements ? ? [],
        d = u.find(e => e.product_uu === i) ? ? u.find(e => e.eligible) ? ? u[0];
    (0, M.useEffect)(() => {
        d && (a(e => e ? ? d.product_uu), s(e => {
            let t = Ir(d.max_amount);
            return Math.min(e || Ir(d.max_amount / 2), t)
        }), l(e => Math.min(Math.max(e, d.tenure_min), d.tenure_max)))
    }, [d]);
    let p = (0, M.useMemo)(() => {
            if (!d || o <= 0 || d.rate_pa === null) return null;
            let e = d.rate_pa,
                t = Sr(o, e, c, d.convention);
            return {
                emi: vr(o, e, c),
                totalInterest: Cr(t),
                rows: t,
                effective: d.convention === `flat` ? br(o, e, c) : null
            }
        }, [d, o, c]),
        m = !!(d ? .eligible && o > 0 && d),
        {
            mutate: h,
            reset: g
        } = n;
    if ((0, M.useEffect)(() => {
            if (!d || !m) {
                g();
                return
            }
            let e = setTimeout(() => {
                h({
                    product_uu: d.product_uu,
                    amount: o,
                    tenure_months: c
                })
            }, 350);
            return () => clearTimeout(e)
        }, [d, o, c, m, h, g]), t.isError) return (0, $.jsx)(_, {
        children: (0, $.jsx)(O, {
            error: t.error,
            what: `your eligibility`
        })
    });
    if (t.isPending) return (0, $.jsx)(_, {
        children: (0, $.jsx)(w, {})
    });
    let v = t.data.affordability;
    if (u.length === 0) return (0, $.jsx)(_, {
        children: (0, $.jsx)(x, {
            icon: `🧮`,
            title: `No loan products available`,
            children: `Your organisation has not published any loan products yet.`
        })
    });
    let S = n.data,
        C = S ? .affordability.pct_of_net ? ? null,
        T = S ? .affordability.cap_pct ? ? v.cap_pct,
        E = S ? .affordability.within ? ? null;
    return (0, $.jsxs)(_, {
        children: [v.unavailable_reason ? (0, $.jsxs)(k, {
            tone: `amber`,
            children: [(0, $.jsx)(`b`, {
                children: `We could not read your pay.`
            }), ` `, Nr[v.unavailable_reason] ? ? v.unavailable_reason, ` `, `Figures below still show the cost of borrowing; what you can afford is not something we can check right now.`]
        }) : (0, $.jsxs)(k, {
            children: [`Based on `, v.net_pay_month ? `your ${v.net_pay_month} payslip` : `your latest payslip`, `, you have `, (0, $.jsx)(`b`, {
                children: r(v.emi_headroom)
            }), ` of monthly EMI headroom`, T === null ? `` : ` (a ${T}% of net-pay cap)`, `.`]
        }), (0, $.jsx)(`div`, {
            className: `ln-sec-t`,
            children: `Choose a product`
        }), (0, $.jsx)(`div`, {
            className: `ln-prod-grid`,
            children: u.map(e => (0, $.jsxs)(`button`, {
                type: `button`,
                className: `ln-prod${e.product_uu===d?.product_uu?` on`:``}${e.eligible?``:` off`}`,
                onClick: () => e.eligible && Ir(e.max_amount) > 0 && a(e.product_uu),
                disabled: !e.eligible || Ir(e.max_amount) <= 0,
                children: [(0, $.jsx)(`div`, {
                    className: `ln-prod-ic`,
                    children: e.convention === `zero` ? `🤝` : `💠`
                }), (0, $.jsxs)(`div`, {
                    className: `ln-prod-b`,
                    children: [(0, $.jsx)(`b`, {
                        children: e.product_name
                    }), (0, $.jsx)(`span`, {
                        children: b(e.convention, e.rate_pa)
                    }), e.eligible && Ir(e.max_amount) > 0 ? (0, $.jsxs)(`span`, {
                        children: [`Up to `, (0, $.jsx)(`b`, {
                            children: r(Ir(e.max_amount))
                        }), ` · `, e.tenure_min, `–`, e.tenure_max, ` months`, e.binding ? (0, $.jsxs)(`span`, {
                            className: `ln-prod-bind`,
                            children: [` — limited by `, Pr[e.binding] ? ? e.binding]
                        }) : null]
                    }) : e.eligible ? (0, $.jsx)(`span`, {
                        className: `ln-prod-no`,
                        children: `Your limit here is below the smallest amount that can be requested.`
                    }) : (0, $.jsx)(`span`, {
                        className: `ln-prod-no`,
                        children: e.reasons.map(e => Nr[e] ? ? e).join(` `)
                    })]
                })]
            }, e.product_uu))
        }), d ? .eligible && Ir(d.max_amount) > 0 ? (0, $.jsxs)(`div`, {
            className: `ln-sim-grid`,
            children: [(0, $.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, $.jsx)(`div`, {
                    className: `p2-card-title`,
                    children: (0, $.jsx)(`span`, {
                        children: `Your terms`
                    })
                }), (0, $.jsxs)(`div`, {
                    className: `ln-sl-row`,
                    children: [(0, $.jsx)(`span`, {
                        children: `Amount`
                    }), (0, $.jsx)(`b`, {
                        children: r(o)
                    })]
                }), (0, $.jsx)(`input`, {
                    className: `ln-range`,
                    type: `range`,
                    min: 0,
                    max: Ir(d.max_amount),
                    step: Fr,
                    value: o,
                    "aria-label": `Loan amount`,
                    onChange: e => s(Number(e.target.value))
                }), (0, $.jsxs)(`div`, {
                    className: `ln-sl-row`,
                    children: [(0, $.jsx)(`span`, {
                        children: `Tenure`
                    }), (0, $.jsxs)(`b`, {
                        children: [c, ` months`]
                    })]
                }), (0, $.jsx)(`input`, {
                    className: `ln-range`,
                    type: `range`,
                    min: d.tenure_min,
                    max: d.tenure_max,
                    step: 1,
                    value: c,
                    "aria-label": `Tenure in months`,
                    onChange: e => l(Number(e.target.value))
                }), (0, $.jsxs)(`div`, {
                    className: `ln-afford${E===!1?` bad`:``}`,
                    children: [(0, $.jsxs)(`div`, {
                        className: `ln-afford-bar`,
                        children: [(0, $.jsx)(`div`, {
                            className: `ln-afford-fill`,
                            style: {
                                width: `${T&&T>0&&C!==null?Math.min(100,C/T*100):0}%`
                            }
                        }), (0, $.jsx)(`div`, {
                            className: `ln-afford-cap`
                        })]
                    }), (0, $.jsx)(`div`, {
                        className: `ln-afford-t`,
                        children: E === null ? (0, $.jsx)($.Fragment, {
                            children: `We cannot check this against your pay right now.`
                        }) : E ? (0, $.jsxs)($.Fragment, {
                            children: [`This instalment is `, C, `% of your net pay — within the `, T, `% cap.`]
                        }) : (0, $.jsxs)($.Fragment, {
                            children: [(0, $.jsx)(`b`, {
                                children: `Over the cap.`
                            }), ` This instalment is `, C, `% of your net pay, above the `, T, `% limit.`]
                        })
                    })]
                })]
            }), (0, $.jsxs)(`div`, {
                children: [(0, $.jsxs)(`div`, {
                    className: `ln-sim-out`,
                    children: [(0, $.jsxs)(`div`, {
                        className: `ln-out-big`,
                        children: [(0, $.jsx)(`span`, {
                            children: `Monthly instalment`
                        }), (0, $.jsx)(`b`, {
                            children: p ? r(p.emi.toNumber()) : `—`
                        })]
                    }), (0, $.jsxs)(`div`, {
                        className: `ln-out-row`,
                        children: [(0, $.jsx)(`span`, {
                            children: `Total interest`
                        }), (0, $.jsx)(`b`, {
                            children: p ? r(p.totalInterest.toNumber()) : `—`
                        })]
                    }), (0, $.jsxs)(`div`, {
                        className: `ln-out-row`,
                        children: [(0, $.jsx)(`span`, {
                            children: `Total payable`
                        }), (0, $.jsx)(`b`, {
                            children: p ? r(o + p.totalInterest.toNumber()) : `—`
                        })]
                    }), (0, $.jsxs)(`div`, {
                        className: `ln-out-row`,
                        children: [(0, $.jsx)(`span`, {
                            children: `Rate`
                        }), (0, $.jsx)(`b`, {
                            children: b(d.convention, d.rate_pa, p ? .effective ? .toNumber() ? ? null)
                        })]
                    }), S ? (0, $.jsxs)($.Fragment, {
                        children: [(0, $.jsxs)(`div`, {
                            className: `ln-out-row`,
                            children: [(0, $.jsx)(`span`, {
                                children: `Processing fee`
                            }), (0, $.jsxs)(`b`, {
                                children: [r(S.fee), S.fee > 0 ? S.fee_mode === `deduct` ? ` (from disbursal)` : ` (with first EMI)` : ``]
                            })]
                        }), S.perquisite_est === null ? null : (0, $.jsxs)(`div`, {
                            className: `ln-out-row`,
                            children: [(0, $.jsx)(`span`, {
                                children: `Taxable perquisite (est.)`
                            }), (0, $.jsx)(`b`, {
                                children: r(S.perquisite_est)
                            })]
                        })]
                    }) : null]
                }), d.convention === `zero` && (0, $.jsx)(k, {
                    tone: `amber`,
                    children: `An interest-free loan is a taxable perquisite under Rule 3(7)(i) — the benefit is added to your taxable income.`
                }), d.rate_pa === null ? (0, $.jsxs)(k, {
                    tone: `red`,
                    children: [(0, $.jsx)(`b`, {
                        children: `This product has no rate set,`
                    }), ` so we cannot tell you what it would cost. Ask your HR or finance team to price it before applying.`]
                }) : null, (0, $.jsx)(`div`, {
                    style: {
                        display: `flex`,
                        justifyContent: `flex-end`,
                        marginTop: 12
                    },
                    children: (0, $.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        disabled: o <= 0 || d.rate_pa === null,
                        onClick: () => e({
                            productUu: d.product_uu,
                            amount: o,
                            tenure: c,
                            fee: S ? .fee,
                            feeMode: S ? .fee_mode,
                            feeMatches: S ? .product_uu === d.product_uu && S ? .amount === o && S ? .tenure_months === c
                        }),
                        children: `Apply with these terms →`
                    })
                })]
            })]
        }) : (0, $.jsx)(k, {
            tone: `amber`,
            children: d ? d.reasons.map(e => Nr[e] ? ? e).join(` `) || (d.eligible && Ir(d.max_amount) <= 0 ? `Your current limit for this product is below the smallest amount
                that can be requested (₹${Fr.toLocaleString(`en-IN`)}).` : `You are not eligible for this product right now.`) : `Select a product to simulate.`
        })]
    })
}

function Rr() {
    let e = S(),
        [t, n] = (0, M.useState)(null),
        [r, i] = (0, M.useState)(void 0),
        {
            money: a,
            moneyPrecise: o
        } = y(),
        s = t ? ? e.data ? .loans[0] ? .uu,
        c = u(s, r);
    return e.isError ? (0, $.jsx)(_, {
        children: (0, $.jsx)(O, {
            error: e.error,
            what: `your loans`
        })
    }) : e.isPending ? (0, $.jsx)(_, {
        children: (0, $.jsx)(w, {})
    }) : e.data.loans.length === 0 ? (0, $.jsx)(_, {
        children: (0, $.jsx)(x, {
            icon: `🧾`,
            title: `No statements yet`,
            children: `Once a loan is disbursed, its schedule and ledger appear here.`
        })
    }) : (0, $.jsx)(_, {
        children: (0, $.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, $.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [(0, $.jsx)(`span`, {
                    children: `Statement`
                }), (0, $.jsxs)(`span`, {
                    style: {
                        display: `flex`,
                        gap: 8,
                        flexWrap: `wrap`
                    },
                    children: [(0, $.jsx)(`select`, {
                        className: `inp ln-sel-sm`,
                        "aria-label": `Loan`,
                        value: s ? ? ``,
                        onChange: e => {
                            n(e.target.value), i(void 0)
                        },
                        children: e.data.loans.map(e => (0, $.jsxs)(`option`, {
                            value: e.uu,
                            children: [a(e.principal), ` · `, e.tenure_months, `m · `, e.state.replace(/_/g, ` `)]
                        }, e.uu))
                    }), c.data && c.data.versions.length > 1 ? (0, $.jsx)(`select`, {
                        className: `inp ln-sel-sm`,
                        "aria-label": `Schedule version`,
                        value: String(c.data.version_shown),
                        onChange: e => i(Number(e.target.value)),
                        children: c.data.versions.map(e => (0, $.jsxs)(`option`, {
                            value: e.v,
                            children: [`v`, e.v, e.reason ? ` · ${e.reason}` : ``]
                        }, e.v))
                    }) : null, s ? (0, $.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: () => {
                            m(s, r)
                        },
                        children: `⬇ CSV`
                    }) : null]
                })]
            }), c.isError ? (0, $.jsx)(O, {
                error: c.error,
                what: `this statement`
            }) : null, c.isPending ? (0, $.jsx)(w, {}) : null, c.data ? (0, $.jsxs)($.Fragment, {
                children: [(0, $.jsx)(`div`, {
                    className: `p2-tbl`,
                    children: (0, $.jsx)(`div`, {
                        className: `ln-tbl-scroll`,
                        children: (0, $.jsxs)(`table`, {
                            className: `tbl-std no-std ln-sched`,
                            children: [(0, $.jsx)(`thead`, {
                                children: (0, $.jsxs)(`tr`, {
                                    children: [(0, $.jsx)(`th`, {
                                        children: `#`
                                    }), (0, $.jsx)(`th`, {
                                        children: `Payroll month`
                                    }), (0, $.jsx)(`th`, {
                                        children: `EMI`
                                    }), (0, $.jsx)(`th`, {
                                        children: `Interest`
                                    }), (0, $.jsx)(`th`, {
                                        children: `Principal`
                                    }), (0, $.jsx)(`th`, {
                                        children: `Balance`
                                    }), (0, $.jsx)(`th`, {
                                        children: `Status`
                                    }), (0, $.jsx)(`th`, {
                                        children: `Recovered`
                                    })]
                                })
                            }), (0, $.jsx)(`tbody`, {
                                children: c.data.instalments.map(e => (0, $.jsxs)(`tr`, {
                                    className: e.state === `due` ? `ln-due-row` : void 0,
                                    children: [(0, $.jsx)(`td`, {
                                        children: e.n
                                    }), (0, $.jsx)(`td`, {
                                        children: e.payroll_month
                                    }), (0, $.jsx)(`td`, {
                                        children: o(e.emi)
                                    }), (0, $.jsx)(`td`, {
                                        children: o(e.interest)
                                    }), (0, $.jsx)(`td`, {
                                        children: o(e.principal)
                                    }), (0, $.jsx)(`td`, {
                                        children: o(e.balance)
                                    }), (0, $.jsx)(`td`, {
                                        children: (0, $.jsx)(h, {
                                            state: e.state
                                        })
                                    }), (0, $.jsx)(`td`, {
                                        children: o(e.recovered_amount)
                                    })]
                                }, e.n))
                            })]
                        })
                    })
                }), (0, $.jsx)(`div`, {
                    className: `ln-sec-t`,
                    children: `Ledger`
                }), c.data.ledger.length === 0 ? (0, $.jsx)(k, {
                    tone: `dim`,
                    children: `No ledger entries yet.`
                }) : c.data.ledger.map((e, t) => (0, $.jsxs)(`div`, {
                    className: `ln-ev`,
                    children: [(0, $.jsx)(`div`, {
                        className: `ln-ev-d`,
                        children: e.at ? e.at.slice(0, 10) : `—`
                    }), (0, $.jsxs)(`div`, {
                        style: {
                            flex: 1
                        },
                        children: [(0, $.jsxs)(`b`, {
                            children: [(0, $.jsx)(D, {
                                type: e.type
                            }), ` `, o(e.amount)]
                        }), (0, $.jsxs)(`span`, {
                            children: [e.payroll_month ? `Payroll ${e.payroll_month}` : null, e.utr ? ` · UTR ${e.utr}` : null, e.note ? ` · ${e.note}` : null]
                        })]
                    })]
                }, `${e.at??``}-${e.type}-${t}`)), (0, $.jsx)(k, {
                    tone: `dim`,
                    children: `Where you have more than one active loan, a single payslip deduction is allocated across them following your organisation’s deduction priority.`
                })]
            }) : null]
        })
    })
}
var zr = [{
    key: `home`,
    label: `My Loans`
}, {
    key: `sim`,
    label: `Eligibility & Simulator`
}, {
    key: `apply`,
    label: `Apply`
}, {
    key: `stmt`,
    label: `Statements`
}];

function Br() {
    let [e, t] = (0, M.useState)(`home`), [n, r] = (0, M.useState)(null);
    return (0, $.jsxs)(`div`, {
        className: `role-panel`,
        style: {
            display: `flex`,
            flexDirection: `column`,
            flex: 1,
            minHeight: 0
        },
        children: [(0, $.jsx)(C, {
            title: `My Loans`,
            pill: `Payroll-native`,
            blurb: `Know what you can borrow before asking — total clarity on cost, schedule & payroll impact`,
            actions: (0, $.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                onClick: () => t(`sim`),
                children: `🧮 Simulate a loan`
            }),
            children: (0, $.jsx)(v, {
                tabs: zr,
                active: e,
                onChange: t
            })
        }), e === `home` && (0, $.jsx)(Mr, {
            onOpenStatement: () => t(`stmt`)
        }), e === `sim` && (0, $.jsx)(Lr, {
            onApply: e => {
                r(e), t(`apply`)
            }
        }), e === `apply` && (0, $.jsx)(Tr, {
            carried: n,
            onApplied: () => t(`home`)
        }), e === `stmt` && (0, $.jsx)(Rr, {})]
    })
}
var Vr = Br;
export {
    Vr as component
};