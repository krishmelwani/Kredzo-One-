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
    t as r
} from "./react-dom-rMUovVdx.js";
var i = e(t(), 1),
    a = n();
typeof window < `u` && window.document && window.document.createElement;

function o(e, t, {
    checkForDefaultPrevented: n = !0
} = {}) {
    return function(r) {
        if (e ? .(r), n === !1 || !r.defaultPrevented) return t ? .(r)
    }
}
var s = e(r(), 1);

function c(e, t) {
    if (typeof e == `function`) return e(t);
    e != null && (e.current = t)
}

function l(...e) {
    return t => {
        let n = !1,
            r = e.map(e => {
                let r = c(e, t);
                return !n && typeof r == `function` && (n = !0), r
            });
        if (n) return () => {
            for (let t = 0; t < r.length; t++) {
                let n = r[t];
                typeof n == `function` ? n() : c(e[t], null)
            }
        }
    }
}

function u(...e) {
    return i.useCallback(l(...e), e)
}

function d(e, t) {
    let n = i.createContext(t);
    n.displayName = e + `Context`;
    let r = e => {
        let {
            children: t,
            ...r
        } = e, o = i.useMemo(() => r, Object.values(r));
        return (0, a.jsx)(n.Provider, {
            value: o,
            children: t
        })
    };
    r.displayName = e + `Provider`;

    function o(r) {
        let a = i.useContext(n);
        if (a) return a;
        if (t !== void 0) return t;
        throw Error(`\`${r}\` must be used within \`${e}\``)
    }
    return [r, o]
}

function f(e, t = []) {
    let n = [];

    function r(t, r) {
        let o = i.createContext(r);
        o.displayName = t + `Context`;
        let s = n.length;
        n = [...n, r];
        let c = t => {
            let {
                scope: n,
                children: r,
                ...c
            } = t, l = n ? .[e] ? .[s] || o, u = i.useMemo(() => c, Object.values(c));
            return (0, a.jsx)(l.Provider, {
                value: u,
                children: r
            })
        };
        c.displayName = t + `Provider`;

        function l(n, a) {
            let c = a ? .[e] ? .[s] || o,
                l = i.useContext(c);
            if (l) return l;
            if (r !== void 0) return r;
            throw Error(`\`${n}\` must be used within \`${t}\``)
        }
        return [c, l]
    }
    let o = () => {
        let t = n.map(e => i.createContext(e));
        return function(n) {
            let r = n ? .[e] || t;
            return i.useMemo(() => ({
                [`__scope${e}`]: { ...n,
                    [e]: r
                }
            }), [n, r])
        }
    };
    return o.scopeName = e, [r, p(o, ...t)]
}

function p(...e) {
    let t = e[0];
    if (e.length === 1) return t;
    let n = () => {
        let n = e.map(e => ({
            useScope: e(),
            scopeName: e.scopeName
        }));
        return function(e) {
            let r = n.reduce((t, {
                useScope: n,
                scopeName: r
            }) => {
                let i = n(e)[`__scope${r}`];
                return { ...t,
                    ...i
                }
            }, {});
            return i.useMemo(() => ({
                [`__scope${t.scopeName}`]: r
            }), [r])
        }
    };
    return n.scopeName = t.scopeName, n
}

function m(e) {
    let t = i.forwardRef((t, n) => {
        let {
            children: r,
            ...a
        } = t, o = null, s = !1, c = [];
        S(r) && typeof E == `function` && (r = E(r._payload)), i.Children.forEach(r, e => {
            if (b(e)) {
                s = !0;
                let t = e,
                    n = `child` in t.props ? t.props.child : t.props.children;
                S(n) && typeof E == `function` && (n = E(n._payload)), o = _(t, n), c.push(o ? .props ? .children)
            } else c.push(e)
        }), o ? o = i.cloneElement(o, void 0, c) : !s && i.Children.count(r) === 1 && i.isValidElement(r) && (o = r);
        let l = o ? y(o) : void 0,
            d = u(n, l);
        if (!o) {
            if (r || r === 0) throw Error(s ? T(e) : w(e));
            return r
        }
        let f = v(a, o.props ? ? {});
        return o.type !== i.Fragment && (f.ref = n ? d : l), i.cloneElement(o, f)
    });
    return t.displayName = `${e}.Slot`, t
}
var h = m(`Slot`),
    g = Symbol.for(`radix.slottable`),
    _ = (e, t) => {
        if (`child` in e.props) {
            let t = e.props.child;
            return i.isValidElement(t) ? i.cloneElement(t, void 0, e.props.children(t.props.children)) : null
        }
        return i.isValidElement(t) ? t : null
    };

function v(e, t) {
    let n = { ...t
    };
    for (let r in t) {
        let i = e[r],
            a = t[r];
        /^on[A-Z]/.test(r) ? i && a ? n[r] = (...e) => {
            let t = a(...e);
            return i(...e), t
        } : i && (n[r] = i) : r === `style` ? n[r] = { ...i,
            ...a
        } : r === `className` && (n[r] = [i, a].filter(Boolean).join(` `))
    }
    return { ...e,
        ...n
    }
}

function y(e) {
    let t = Object.getOwnPropertyDescriptor(e.props, `ref`) ? .get,
        n = t && `isReactWarning` in t && t.isReactWarning;
    return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, `ref`) ? .get, n = t && `isReactWarning` in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref)
}

function b(e) {
    return i.isValidElement(e) && typeof e.type == `function` && `__radixId` in e.type && e.type.__radixId === g
}
var x = Symbol.for(`react.lazy`);

function S(e) {
    return typeof e == `object` && !!e && `$$typeof` in e && e.$$typeof === x && `_payload` in e && C(e._payload)
}

function C(e) {
    return typeof e == `object` && !!e && `then` in e
}
var w = e => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`,
    T = e => `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`,
    E = i.use,
    D = [`a`, `button`, `div`, `form`, `h2`, `h3`, `img`, `input`, `label`, `li`, `nav`, `ol`, `p`, `select`, `span`, `svg`, `ul`].reduce((e, t) => {
        let n = m(`Primitive.${t}`),
            r = i.forwardRef((e, r) => {
                let {
                    asChild: i,
                    ...o
                } = e, s = i ? n : t;
                return typeof window < `u` && (window[Symbol.for(`radix-ui`)] = !0), (0, a.jsx)(s, { ...o,
                    ref: r
                })
            });
        return r.displayName = `Primitive.${t}`, { ...e,
            [t]: r
        }
    }, {});

function O(e, t) {
    e && s.flushSync(() => e.dispatchEvent(t))
}

function k(e) {
    let t = i.useRef(e);
    return i.useEffect(() => {
        t.current = e
    }), i.useMemo(() => ((...e) => t.current ? .(...e)), [])
}

function A(e, t = globalThis ? .document) {
    let n = k(e);
    i.useEffect(() => {
        let e = e => {
            e.key === `Escape` && n(e)
        };
        return t.addEventListener(`keydown`, e, {
            capture: !0
        }), () => t.removeEventListener(`keydown`, e, {
            capture: !0
        })
    }, [n, t])
}
var j = `DismissableLayer`,
    M = `dismissableLayer.update`,
    ee = `dismissableLayer.pointerDownOutside`,
    N = `dismissableLayer.focusOutside`,
    P, F = i.createContext({
        layers: new Set,
        layersWithOutsidePointerEventsDisabled: new Set,
        branches: new Set
    }),
    I = i.forwardRef((e, t) => {
        let {
            disableOutsidePointerEvents: n = !1,
            onEscapeKeyDown: r,
            onPointerDownOutside: s,
            onFocusOutside: c,
            onInteractOutside: l,
            onDismiss: d,
            ...f
        } = e, p = i.useContext(F), [m, h] = i.useState(null), g = m ? .ownerDocument ? ? globalThis ? .document, [, _] = i.useState({}), v = u(t, e => h(e)), y = Array.from(p.layers), [b] = [...p.layersWithOutsidePointerEventsDisabled].slice(-1), x = y.indexOf(b), S = m ? y.indexOf(m) : -1, C = p.layersWithOutsidePointerEventsDisabled.size > 0, w = S >= x, T = z(e => {
            let t = e.target,
                n = [...p.branches].some(e => e.contains(t));
            !w || n || (s ? .(e), l ? .(e), e.defaultPrevented || d ? .())
        }, g), E = B(e => {
            let t = e.target;
            [...p.branches].some(e => e.contains(t)) || (c ? .(e), l ? .(e), e.defaultPrevented || d ? .())
        }, g);
        return A(e => {
            S === p.layers.size - 1 && (r ? .(e), !e.defaultPrevented && d && (e.preventDefault(), d()))
        }, g), i.useEffect(() => {
            if (m) return n && (p.layersWithOutsidePointerEventsDisabled.size === 0 && (P = g.body.style.pointerEvents, g.body.style.pointerEvents = `none`), p.layersWithOutsidePointerEventsDisabled.add(m)), p.layers.add(m), V(), () => {
                n && (p.layersWithOutsidePointerEventsDisabled.delete(m), p.layersWithOutsidePointerEventsDisabled.size === 0 && (g.body.style.pointerEvents = P))
            }
        }, [m, g, n, p]), i.useEffect(() => () => {
            m && (p.layers.delete(m), p.layersWithOutsidePointerEventsDisabled.delete(m), V())
        }, [m, p]), i.useEffect(() => {
            let e = () => _({});
            return document.addEventListener(M, e), () => document.removeEventListener(M, e)
        }, []), (0, a.jsx)(D.div, { ...f,
            ref: v,
            style: {
                pointerEvents: C ? w ? `auto` : `none` : void 0,
                ...e.style
            },
            onFocusCapture: o(e.onFocusCapture, E.onFocusCapture),
            onBlurCapture: o(e.onBlurCapture, E.onBlurCapture),
            onPointerDownCapture: o(e.onPointerDownCapture, T.onPointerDownCapture)
        })
    });
I.displayName = j;
var L = `DismissableLayerBranch`,
    R = i.forwardRef((e, t) => {
        let n = i.useContext(F),
            r = i.useRef(null),
            o = u(t, r);
        return i.useEffect(() => {
            let e = r.current;
            if (e) return n.branches.add(e), () => {
                n.branches.delete(e)
            }
        }, [n.branches]), (0, a.jsx)(D.div, { ...e,
            ref: o
        })
    });
R.displayName = L;

function z(e, t = globalThis ? .document) {
    let n = k(e),
        r = i.useRef(!1),
        a = i.useRef(() => {});
    return i.useEffect(() => {
        let e = e => {
                if (e.target && !r.current) {
                    let r = function() {
                            H(ee, n, i, {
                                discrete: !0
                            })
                        },
                        i = {
                            originalEvent: e
                        };
                    e.pointerType === `touch` ? (t.removeEventListener(`click`, a.current), a.current = r, t.addEventListener(`click`, a.current, {
                        once: !0
                    })) : r()
                } else t.removeEventListener(`click`, a.current);
                r.current = !1
            },
            i = window.setTimeout(() => {
                t.addEventListener(`pointerdown`, e)
            }, 0);
        return () => {
            window.clearTimeout(i), t.removeEventListener(`pointerdown`, e), t.removeEventListener(`click`, a.current)
        }
    }, [t, n]), {
        onPointerDownCapture: () => r.current = !0
    }
}

function B(e, t = globalThis ? .document) {
    let n = k(e),
        r = i.useRef(!1);
    return i.useEffect(() => {
        let e = e => {
            e.target && !r.current && H(N, n, {
                originalEvent: e
            }, {
                discrete: !1
            })
        };
        return t.addEventListener(`focusin`, e), () => t.removeEventListener(`focusin`, e)
    }, [t, n]), {
        onFocusCapture: () => r.current = !0,
        onBlurCapture: () => r.current = !1
    }
}

function V() {
    let e = new CustomEvent(M);
    document.dispatchEvent(e)
}

function H(e, t, n, {
    discrete: r
}) {
    let i = n.originalEvent.target,
        a = new CustomEvent(e, {
            bubbles: !1,
            cancelable: !0,
            detail: n
        });
    t && i.addEventListener(e, t, {
        once: !0
    }), r ? O(i, a) : i.dispatchEvent(a)
}
var U = I,
    W = R,
    G = globalThis ? .document ? i.useLayoutEffect : () => {},
    K = `Portal`,
    q = i.forwardRef((e, t) => {
        let {
            container: n,
            ...r
        } = e, [o, c] = i.useState(!1);
        G(() => c(!0), []);
        let l = n || o && globalThis ? .document ? .body;
        return l ? s.createPortal((0, a.jsx)(D.div, { ...r,
            ref: t
        }), l) : null
    });
q.displayName = K;

function J(e, t) {
    return i.useReducer((e, n) => t[e][n] ? ? e, e)
}
var Y = e => {
    let {
        present: t,
        children: n
    } = e, r = X(t), a = typeof n == `function` ? n({
        present: r.isPresent
    }) : i.Children.only(n), o = Q(r.ref, te(a));
    return typeof n == `function` || r.isPresent ? i.cloneElement(a, {
        ref: o
    }) : null
};
Y.displayName = `Presence`;

function X(e) {
    let [t, n] = i.useState(), r = i.useRef(null), a = i.useRef(e), o = i.useRef(`none`), [s, c] = J(e ? `mounted` : `unmounted`, {
        mounted: {
            UNMOUNT: `unmounted`,
            ANIMATION_OUT: `unmountSuspended`
        },
        unmountSuspended: {
            MOUNT: `mounted`,
            ANIMATION_END: `unmounted`
        },
        unmounted: {
            MOUNT: `mounted`
        }
    });
    return i.useEffect(() => {
        let e = $(r.current);
        o.current = s === `mounted` ? e : `none`
    }, [s]), G(() => {
        let t = r.current,
            n = a.current;
        if (n !== e) {
            let r = o.current,
                i = $(t);
            e ? c(`MOUNT`) : i === `none` || t ? .display === `none` ? c(`UNMOUNT`) : c(n && r !== i ? `ANIMATION_OUT` : `UNMOUNT`), a.current = e
        }
    }, [e, c]), G(() => {
        if (t) {
            let e, n = t.ownerDocument.defaultView ? ? window,
                i = i => {
                    let o = $(r.current).includes(CSS.escape(i.animationName));
                    if (i.target === t && o && (c(`ANIMATION_END`), !a.current)) {
                        let r = t.style.animationFillMode;
                        t.style.animationFillMode = `forwards`, e = n.setTimeout(() => {
                            t.style.animationFillMode === `forwards` && (t.style.animationFillMode = r)
                        })
                    }
                },
                s = e => {
                    e.target === t && (o.current = $(r.current))
                };
            return t.addEventListener(`animationstart`, s), t.addEventListener(`animationcancel`, i), t.addEventListener(`animationend`, i), () => {
                n.clearTimeout(e), t.removeEventListener(`animationstart`, s), t.removeEventListener(`animationcancel`, i), t.removeEventListener(`animationend`, i)
            }
        } else c(`ANIMATION_END`)
    }, [t, c]), {
        isPresent: [`mounted`, `unmountSuspended`].includes(s),
        ref: i.useCallback(e => {
            r.current = e ? getComputedStyle(e) : null, n(e)
        }, [])
    }
}

function Z(e, t) {
    if (typeof e == `function`) return e(t);
    e != null && (e.current = t)
}

function Q(...e) {
    let t = i.useRef(e);
    return t.current = e, i.useCallback(e => {
        let n = t.current,
            r = !1,
            i = n.map(t => {
                let n = Z(t, e);
                return !r && typeof n == `function` && (r = !0), n
            });
        if (r) return () => {
            for (let e = 0; e < i.length; e++) {
                let t = i[e];
                typeof t == `function` ? t() : Z(n[e], null)
            }
        }
    }, [])
}

function $(e) {
    return e ? .animationName || `none`
}

function te(e) {
    let t = Object.getOwnPropertyDescriptor(e.props, `ref`) ? .get,
        n = t && `isReactWarning` in t && t.isReactWarning;
    return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, `ref`) ? .get, n = t && `isReactWarning` in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref)
}
var ne = i.useInsertionEffect || G;

function re({
    prop: e,
    defaultProp: t,
    onChange: n = () => {},
    caller: r
}) {
    let [a, o, s] = ie({
        defaultProp: t,
        onChange: n
    }), c = e !== void 0, l = c ? e : a; {
        let t = i.useRef(e !== void 0);
        i.useEffect(() => {
            let e = t.current;
            e !== c && console.warn(`${r} is changing from ${e?`controlled`:`uncontrolled`} to ${c?`controlled`:`uncontrolled`}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`), t.current = c
        }, [c, r])
    }
    return [l, i.useCallback(t => {
        if (c) {
            let n = ae(t) ? t(e) : t;
            n !== e && s.current ? .(n)
        } else o(t)
    }, [c, e, o, s])]
}

function ie({
    defaultProp: e,
    onChange: t
}) {
    let [n, r] = i.useState(e), a = i.useRef(n), o = i.useRef(t);
    return ne(() => {
        o.current = t
    }, [t]), i.useEffect(() => {
        a.current !== n && (o.current ? .(n), a.current = n)
    }, [n, a]), [n, r, o]
}

function ae(e) {
    return typeof e == `function`
}
export {
    u as _, W as a, A as c, O as d, h as f, l as g, f as h, G as i, k as l, d as m, Y as n, I as o, m as p, q as r, U as s, re as t, D as u, o as v
};