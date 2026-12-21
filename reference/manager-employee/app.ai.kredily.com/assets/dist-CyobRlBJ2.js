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
    _ as r,
    h as i,
    i as a,
    l as o,
    m as s,
    n as c,
    o as l,
    p as u,
    r as d,
    t as f,
    u as p,
    v as m
} from "./dist-DjueOovs.js";
var h = n(),
    g = e(t(), 1),
    _ = 0,
    v = null;

function y() {
    g.useEffect(() => {
        v || = {
            start: b(),
            end: b()
        };
        let {
            start: e,
            end: t
        } = v;
        return document.body.firstElementChild !== e && document.body.insertAdjacentElement(`afterbegin`, e), document.body.lastElementChild !== t && document.body.insertAdjacentElement(`beforeend`, t), _++, () => {
            _ === 1 && (v ? .start.remove(), v ? .end.remove(), v = null), _ = Math.max(0, _ - 1)
        }
    }, [])
}

function b() {
    let e = document.createElement(`span`);
    return e.setAttribute(`data-radix-focus-guard`, ``), e.tabIndex = 0, e.style.outline = `none`, e.style.opacity = `0`, e.style.position = `fixed`, e.style.pointerEvents = `none`, e
}
var ee = g.useId || (() => void 0),
    te = 0;

function x(e) {
    let [t, n] = g.useState(ee());
    return a(() => {
        e || n(e => e ? ? String(te++))
    }, [e]), e || (t ? `radix-${t}` : ``)
}
var S = function(e) {
        return typeof document > `u` ? null : (Array.isArray(e) ? e[0] : e).ownerDocument.body
    },
    C = new WeakMap,
    w = new WeakMap,
    T = {},
    E = 0,
    ne = function(e) {
        return e && (e.host || ne(e.parentNode))
    },
    re = function(e, t) {
        return t.map(function(t) {
            if (e.contains(t)) return t;
            var n = ne(t);
            return n && e.contains(n) ? n : (console.error(`aria-hidden`, t, `in not contained inside`, e, `. Doing nothing`), null)
        }).filter(function(e) {
            return !!e
        })
    },
    ie = function(e, t, n, r) {
        var i = re(t, Array.isArray(e) ? e : [e]);
        T[n] || (T[n] = new WeakMap);
        var a = T[n],
            o = [],
            s = new Set,
            c = new Set(i),
            l = function(e) {
                !e || s.has(e) || (s.add(e), l(e.parentNode))
            };
        i.forEach(l);
        var u = function(e) {
            !e || c.has(e) || Array.prototype.forEach.call(e.children, function(e) {
                if (s.has(e)) u(e);
                else try {
                    var t = e.getAttribute(r),
                        i = t !== null && t !== `false`,
                        c = (C.get(e) || 0) + 1,
                        l = (a.get(e) || 0) + 1;
                    C.set(e, c), a.set(e, l), o.push(e), c === 1 && i && w.set(e, !0), l === 1 && e.setAttribute(n, `true`), i || e.setAttribute(r, `true`)
                } catch (t) {
                    console.error(`aria-hidden: cannot operate on `, e, t)
                }
            })
        };
        return u(t), s.clear(), E++,
            function() {
                o.forEach(function(e) {
                    var t = C.get(e) - 1,
                        i = a.get(e) - 1;
                    C.set(e, t), a.set(e, i), t || (w.has(e) || e.removeAttribute(r), w.delete(e)), i || e.removeAttribute(n)
                }), E--, E || (C = new WeakMap, C = new WeakMap, w = new WeakMap, T = {})
            }
    },
    ae = function(e, t, n) {
        n === void 0 && (n = `data-aria-hidden`);
        var r = Array.from(Array.isArray(e) ? e : [e]),
            i = t || S(e);
        return i ? (r.push.apply(r, Array.from(i.querySelectorAll(`[aria-live], script`))), ie(r, i, n, `aria-hidden`)) : function() {
            return null
        }
    },
    D = function() {
        return D = Object.assign || function(e) {
            for (var t, n = 1, r = arguments.length; n < r; n++)
                for (var i in t = arguments[n], t) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
            return e
        }, D.apply(this, arguments)
    };

function oe(e, t) {
    var n = {};
    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
    if (e != null && typeof Object.getOwnPropertySymbols == `function`)
        for (var i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++) t.indexOf(r[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[i]) && (n[r[i]] = e[r[i]]);
    return n
}

function se(e, t, n) {
    if (n || arguments.length === 2)
        for (var r = 0, i = t.length, a; r < i; r++)(a || !(r in t)) && (a || = Array.prototype.slice.call(t, 0, r), a[r] = t[r]);
    return e.concat(a || Array.prototype.slice.call(t))
}
var O = `right-scroll-bar-position`,
    k = `width-before-scroll-bar`,
    ce = `with-scroll-bars-hidden`,
    le = `--removed-body-scroll-bar-size`;

function A(e, t) {
    return typeof e == `function` ? e(t) : e && (e.current = t), e
}

function ue(e, t) {
    var n = (0, g.useState)(function() {
        return {
            value: e,
            callback: t,
            facade: {
                get current() {
                    return n.value
                },
                set current(e) {
                    var t = n.value;
                    t !== e && (n.value = e, n.callback(e, t))
                }
            }
        }
    })[0];
    return n.callback = t, n.facade
}
var de = typeof window < `u` ? g.useLayoutEffect : g.useEffect,
    fe = new WeakMap;

function pe(e, t) {
    var n = ue(t || null, function(t) {
        return e.forEach(function(e) {
            return A(e, t)
        })
    });
    return de(function() {
        var t = fe.get(n);
        if (t) {
            var r = new Set(t),
                i = new Set(e),
                a = n.current;
            r.forEach(function(e) {
                i.has(e) || A(e, null)
            }), i.forEach(function(e) {
                r.has(e) || A(e, a)
            })
        }
        fe.set(n, e)
    }, [e]), n
}

function me(e) {
    return e
}

function he(e, t) {
    t === void 0 && (t = me);
    var n = [],
        r = !1;
    return {
        read: function() {
            if (r) throw Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
            return n.length ? n[n.length - 1] : e
        },
        useMedium: function(e) {
            var i = t(e, r);
            return n.push(i),
                function() {
                    n = n.filter(function(e) {
                        return e !== i
                    })
                }
        },
        assignSyncMedium: function(e) {
            for (r = !0; n.length;) {
                var t = n;
                n = [], t.forEach(e)
            }
            n = {
                push: function(t) {
                    return e(t)
                },
                filter: function() {
                    return n
                }
            }
        },
        assignMedium: function(e) {
            r = !0;
            var t = [];
            if (n.length) {
                var i = n;
                n = [], i.forEach(e), t = n
            }
            var a = function() {
                    var n = t;
                    t = [], n.forEach(e)
                },
                o = function() {
                    return Promise.resolve().then(a)
                };
            o(), n = {
                push: function(e) {
                    t.push(e), o()
                },
                filter: function(e) {
                    return t = t.filter(e), n
                }
            }
        }
    }
}

function ge(e) {
    e === void 0 && (e = {});
    var t = he(null);
    return t.options = D({
        async: !0,
        ssr: !1
    }, e), t
}
var _e = function(e) {
    var t = e.sideCar,
        n = oe(e, [`sideCar`]);
    if (!t) throw Error("Sidecar: please provide `sideCar` property to import the right car");
    var r = t.read();
    if (!r) throw Error(`Sidecar medium not found`);
    return g.createElement(r, D({}, n))
};
_e.isSideCarExport = !0;

function ve(e, t) {
    return e.useMedium(t), _e
}
var ye = ge(),
    j = function() {},
    M = g.forwardRef(function(e, t) {
        var n = g.useRef(null),
            r = g.useState({
                onScrollCapture: j,
                onWheelCapture: j,
                onTouchMoveCapture: j
            }),
            i = r[0],
            a = r[1],
            o = e.forwardProps,
            s = e.children,
            c = e.className,
            l = e.removeScrollBar,
            u = e.enabled,
            d = e.shards,
            f = e.sideCar,
            p = e.noRelative,
            m = e.noIsolation,
            h = e.inert,
            _ = e.allowPinchZoom,
            v = e.as,
            y = v === void 0 ? `div` : v,
            b = e.gapMode,
            ee = oe(e, [`forwardProps`, `children`, `className`, `removeScrollBar`, `enabled`, `shards`, `sideCar`, `noRelative`, `noIsolation`, `inert`, `allowPinchZoom`, `as`, `gapMode`]),
            te = f,
            x = pe([n, t]),
            S = D(D({}, ee), i);
        return g.createElement(g.Fragment, null, u && g.createElement(te, {
            sideCar: ye,
            removeScrollBar: l,
            shards: d,
            noRelative: p,
            noIsolation: m,
            inert: h,
            setCallbacks: a,
            allowPinchZoom: !!_,
            lockRef: n,
            gapMode: b
        }), o ? g.cloneElement(g.Children.only(s), D(D({}, S), {
            ref: x
        })) : g.createElement(y, D({}, S, {
            className: c,
            ref: x
        }), s))
    });
M.defaultProps = {
    enabled: !0,
    removeScrollBar: !0,
    inert: !1
}, M.classNames = {
    fullWidth: k,
    zeroRight: O
};
var be, xe = function() {
    if (be) return be;
    if (typeof __webpack_nonce__ < `u`) return __webpack_nonce__
};

function Se() {
    if (!document) return null;
    var e = document.createElement(`style`);
    e.type = `text/css`;
    var t = xe();
    return t && e.setAttribute(`nonce`, t), e
}

function Ce(e, t) {
    e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t))
}

function we(e) {
    (document.head || document.getElementsByTagName(`head`)[0]).appendChild(e)
}
var Te = function() {
        var e = 0,
            t = null;
        return {
            add: function(n) {
                e == 0 && (t = Se()) && (Ce(t, n), we(t)), e++
            },
            remove: function() {
                e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null)
            }
        }
    },
    Ee = function() {
        var e = Te();
        return function(t, n) {
            g.useEffect(function() {
                return e.add(t),
                    function() {
                        e.remove()
                    }
            }, [t && n])
        }
    },
    De = function() {
        var e = Ee();
        return function(t) {
            var n = t.styles,
                r = t.dynamic;
            return e(n, r), null
        }
    },
    Oe = {
        left: 0,
        top: 0,
        right: 0,
        gap: 0
    },
    N = function(e) {
        return parseInt(e || ``, 10) || 0
    },
    ke = function(e) {
        var t = window.getComputedStyle(document.body),
            n = t[e === `padding` ? `paddingLeft` : `marginLeft`],
            r = t[e === `padding` ? `paddingTop` : `marginTop`],
            i = t[e === `padding` ? `paddingRight` : `marginRight`];
        return [N(n), N(r), N(i)]
    },
    Ae = function(e) {
        if (e === void 0 && (e = `margin`), typeof window > `u`) return Oe;
        var t = ke(e),
            n = document.documentElement.clientWidth,
            r = window.innerWidth;
        return {
            left: t[0],
            top: t[1],
            right: t[2],
            gap: Math.max(0, r - n + t[2] - t[0])
        }
    },
    je = De(),
    P = `data-scroll-locked`,
    Me = function(e, t, n, r) {
        var i = e.left,
            a = e.top,
            o = e.right,
            s = e.gap;
        return n === void 0 && (n = `margin`), `
  .${ce} {
   overflow: hidden ${r};
   padding-right: ${s}px ${r};
  }
  body[${P}] {
    overflow: hidden ${r};
    overscroll-behavior: contain;
    ${[t&&`position: relative ${r};`,n===`margin`&&`
    padding-left: ${i}px;
    padding-top: ${a}px;
    padding-right: ${o}px;
    margin-left:0;
    margin-top:0;
    margin-right: ${s}px ${r};
    `,n===`padding`&&`padding-right: ${s}px ${r};`].filter(Boolean).join(``)}
  }
  
  .${O} {
    right: ${s}px ${r};
  }
  
  .${k} {
    margin-right: ${s}px ${r};
  }
  
  .${O} .${O} {
    right: 0 ${r};
  }
  
  .${k} .${k} {
    margin-right: 0 ${r};
  }
  
  body[${P}] {
    ${le}: ${s}px;
  }
`
    },
    Ne = function() {
        var e = parseInt(document.body.getAttribute(`data-scroll-locked`) || `0`, 10);
        return isFinite(e) ? e : 0
    },
    Pe = function() {
        g.useEffect(function() {
            return document.body.setAttribute(P, (Ne() + 1).toString()),
                function() {
                    var e = Ne() - 1;
                    e <= 0 ? document.body.removeAttribute(P) : document.body.setAttribute(P, e.toString())
                }
        }, [])
    },
    Fe = function(e) {
        var t = e.noRelative,
            n = e.noImportant,
            r = e.gapMode,
            i = r === void 0 ? `margin` : r;
        Pe();
        var a = g.useMemo(function() {
            return Ae(i)
        }, [i]);
        return g.createElement(je, {
            styles: Me(a, !t, i, n ? `` : `!important`)
        })
    },
    F = !1;
if (typeof window < `u`) try {
    var I = Object.defineProperty({}, "passive", {
        get: function() {
            return F = !0, !0
        }
    });
    window.addEventListener(`test`, I, I), window.removeEventListener(`test`, I, I)
} catch {
    F = !1
}
var L = F ? {
        passive: !1
    } : !1,
    Ie = function(e) {
        return e.tagName === `TEXTAREA`
    },
    Le = function(e, t) {
        if (!(e instanceof Element)) return !1;
        var n = window.getComputedStyle(e);
        return n[t] !== `hidden` && !(n.overflowY === n.overflowX && !Ie(e) && n[t] === `visible`)
    },
    Re = function(e) {
        return Le(e, `overflowY`)
    },
    ze = function(e) {
        return Le(e, `overflowX`)
    },
    Be = function(e, t) {
        var n = t.ownerDocument,
            r = t;
        do {
            if (typeof ShadowRoot < `u` && r instanceof ShadowRoot && (r = r.host), Ue(e, r)) {
                var i = We(e, r);
                if (i[1] > i[2]) return !0
            }
            r = r.parentNode
        } while (r && r !== n.body);
        return !1
    },
    Ve = function(e) {
        return [e.scrollTop, e.scrollHeight, e.clientHeight]
    },
    He = function(e) {
        return [e.scrollLeft, e.scrollWidth, e.clientWidth]
    },
    Ue = function(e, t) {
        return e === `v` ? Re(t) : ze(t)
    },
    We = function(e, t) {
        return e === `v` ? Ve(t) : He(t)
    },
    Ge = function(e, t) {
        return e === `h` && t === `rtl` ? -1 : 1
    },
    Ke = function(e, t, n, r, i) {
        var a = Ge(e, window.getComputedStyle(t).direction),
            o = a * r,
            s = n.target,
            c = t.contains(s),
            l = !1,
            u = o > 0,
            d = 0,
            f = 0;
        do {
            if (!s) break;
            var p = We(e, s),
                m = p[0],
                h = p[1] - p[2] - a * m;
            (m || h) && Ue(e, s) && (d += h, f += m);
            var g = s.parentNode;
            s = g && g.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? g.host : g
        } while (!c && s !== document.body || c && (t.contains(s) || t === s));
        return (u && (i && Math.abs(d) < 1 || !i && o > d) || !u && (i && Math.abs(f) < 1 || !i && -o > f)) && (l = !0), l
    },
    R = function(e) {
        return `changedTouches` in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0]
    },
    qe = function(e) {
        return [e.deltaX, e.deltaY]
    },
    z = function(e) {
        return e && `current` in e ? e.current : e
    },
    Je = function(e, t) {
        return e[0] === t[0] && e[1] === t[1]
    },
    Ye = function(e) {
        return `
  .block-interactivity-${e} {pointer-events: none;}
  .allow-interactivity-${e} {pointer-events: all;}
`
    },
    Xe = 0,
    B = [];

function Ze(e) {
    var t = g.useRef([]),
        n = g.useRef([0, 0]),
        r = g.useRef(),
        i = g.useState(Xe++)[0],
        a = g.useState(De)[0],
        o = g.useRef(e);
    g.useEffect(function() {
        o.current = e
    }, [e]), g.useEffect(function() {
        if (e.inert) {
            document.body.classList.add(`block-interactivity-${i}`);
            var t = se([e.lockRef.current], (e.shards || []).map(z), !0).filter(Boolean);
            return t.forEach(function(e) {
                    return e.classList.add(`allow-interactivity-${i}`)
                }),
                function() {
                    document.body.classList.remove(`block-interactivity-${i}`), t.forEach(function(e) {
                        return e.classList.remove(`allow-interactivity-${i}`)
                    })
                }
        }
    }, [e.inert, e.lockRef.current, e.shards]);
    var s = g.useCallback(function(e, t) {
            if (`touches` in e && e.touches.length === 2 || e.type === `wheel` && e.ctrlKey) return !o.current.allowPinchZoom;
            var i = R(e),
                a = n.current,
                s = `deltaX` in e ? e.deltaX : a[0] - i[0],
                c = `deltaY` in e ? e.deltaY : a[1] - i[1],
                l, u = e.target,
                d = Math.abs(s) > Math.abs(c) ? `h` : `v`;
            if (`touches` in e && d === `h` && u.type === `range`) return !1;
            var f = window.getSelection(),
                p = f && f.anchorNode;
            if (p && (p === u || p.contains(u))) return !1;
            var m = Be(d, u);
            if (!m) return !0;
            if (m ? l = d : (l = d === `v` ? `h` : `v`, m = Be(d, u)), !m) return !1;
            if (!r.current && `changedTouches` in e && (s || c) && (r.current = l), !l) return !0;
            var h = r.current || l;
            return Ke(h, t, e, h === `h` ? s : c, !0)
        }, []),
        c = g.useCallback(function(e) {
            var n = e;
            if (!(!B.length || B[B.length - 1] !== a)) {
                var r = `deltaY` in n ? qe(n) : R(n),
                    i = t.current.filter(function(e) {
                        return e.name === n.type && (e.target === n.target || n.target === e.shadowParent) && Je(e.delta, r)
                    })[0];
                if (i && i.should) {
                    n.cancelable && n.preventDefault();
                    return
                }
                if (!i) {
                    var c = (o.current.shards || []).map(z).filter(Boolean).filter(function(e) {
                        return e.contains(n.target)
                    });
                    (c.length > 0 ? s(n, c[0]) : !o.current.noIsolation) && n.cancelable && n.preventDefault()
                }
            }
        }, []),
        l = g.useCallback(function(e, n, r, i) {
            var a = {
                name: e,
                delta: n,
                target: r,
                should: i,
                shadowParent: Qe(r)
            };
            t.current.push(a), setTimeout(function() {
                t.current = t.current.filter(function(e) {
                    return e !== a
                })
            }, 1)
        }, []),
        u = g.useCallback(function(e) {
            n.current = R(e), r.current = void 0
        }, []),
        d = g.useCallback(function(t) {
            l(t.type, qe(t), t.target, s(t, e.lockRef.current))
        }, []),
        f = g.useCallback(function(t) {
            l(t.type, R(t), t.target, s(t, e.lockRef.current))
        }, []);
    g.useEffect(function() {
        return B.push(a), e.setCallbacks({
                onScrollCapture: d,
                onWheelCapture: d,
                onTouchMoveCapture: f
            }), document.addEventListener(`wheel`, c, L), document.addEventListener(`touchmove`, c, L), document.addEventListener(`touchstart`, u, L),
            function() {
                B = B.filter(function(e) {
                    return e !== a
                }), document.removeEventListener(`wheel`, c, L), document.removeEventListener(`touchmove`, c, L), document.removeEventListener(`touchstart`, u, L)
            }
    }, []);
    var p = e.removeScrollBar,
        m = e.inert;
    return g.createElement(g.Fragment, null, m ? g.createElement(a, {
        styles: Ye(i)
    }) : null, p ? g.createElement(Fe, {
        noRelative: e.noRelative,
        gapMode: e.gapMode
    }) : null)
}

function Qe(e) {
    for (var t = null; e !== null;) e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
    return t
}
var $e = ve(ye, Ze),
    V = g.forwardRef(function(e, t) {
        return g.createElement(M, D({}, e, {
            ref: t,
            sideCar: $e
        }))
    });
V.classNames = M.classNames;
var H = `focusScope.autoFocusOnMount`,
    U = `focusScope.autoFocusOnUnmount`,
    et = {
        bubbles: !1,
        cancelable: !0
    },
    tt = `FocusScope`,
    W = g.forwardRef((e, t) => {
        let {
            loop: n = !1,
            trapped: i = !1,
            onMountAutoFocus: a,
            onUnmountAutoFocus: s,
            ...c
        } = e, [l, u] = g.useState(null), d = o(a), f = o(s), m = g.useRef(null), _ = r(t, e => u(e)), v = g.useRef({
            paused: !1,
            pause() {
                this.paused = !0
            },
            resume() {
                this.paused = !1
            }
        }).current;
        g.useEffect(() => {
            if (i) {
                let e = function(e) {
                        if (v.paused || !l) return;
                        let t = e.target;
                        l.contains(t) ? m.current = t : G(m.current, {
                            select: !0
                        })
                    },
                    t = function(e) {
                        if (v.paused || !l) return;
                        let t = e.relatedTarget;
                        t !== null && (l.contains(t) || G(m.current, {
                            select: !0
                        }))
                    },
                    n = function(e) {
                        if (document.activeElement === document.body)
                            for (let t of e) t.removedNodes.length > 0 && G(l)
                    };
                document.addEventListener(`focusin`, e), document.addEventListener(`focusout`, t);
                let r = new MutationObserver(n);
                return l && r.observe(l, {
                    childList: !0,
                    subtree: !0
                }), () => {
                    document.removeEventListener(`focusin`, e), document.removeEventListener(`focusout`, t), r.disconnect()
                }
            }
        }, [i, l, v.paused]), g.useEffect(() => {
            if (l) {
                ct.add(v);
                let e = document.activeElement;
                if (!l.contains(e)) {
                    let t = new CustomEvent(H, et);
                    l.addEventListener(H, d), l.dispatchEvent(t), t.defaultPrevented || (nt(dt(it(l)), {
                        select: !0
                    }), document.activeElement === e && G(l))
                }
                return () => {
                    l.removeEventListener(H, d), setTimeout(() => {
                        let t = new CustomEvent(U, et);
                        l.addEventListener(U, f), l.dispatchEvent(t), t.defaultPrevented || G(e ? ? document.body, {
                            select: !0
                        }), l.removeEventListener(U, f), ct.remove(v)
                    }, 0)
                }
            }
        }, [l, d, f, v]);
        let y = g.useCallback(e => {
            if (!n && !i || v.paused) return;
            let t = e.key === `Tab` && !e.altKey && !e.ctrlKey && !e.metaKey,
                r = document.activeElement;
            if (t && r) {
                let t = e.currentTarget,
                    [i, a] = rt(t);
                i && a ? !e.shiftKey && r === a ? (e.preventDefault(), n && G(i, {
                    select: !0
                })) : e.shiftKey && r === i && (e.preventDefault(), n && G(a, {
                    select: !0
                })) : r === t && e.preventDefault()
            }
        }, [n, i, v.paused]);
        return (0, h.jsx)(p.div, {
            tabIndex: -1,
            ...c,
            ref: _,
            onKeyDown: y
        })
    });
W.displayName = tt;

function nt(e, {
    select: t = !1
} = {}) {
    let n = document.activeElement;
    for (let r of e)
        if (G(r, {
                select: t
            }), document.activeElement !== n) return
}

function rt(e) {
    let t = it(e);
    return [at(t, e), at(t.reverse(), e)]
}

function it(e) {
    let t = [],
        n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
            acceptNode: e => {
                let t = e.tagName === `INPUT` && e.type === `hidden`;
                return e.disabled || e.hidden || t ? NodeFilter.FILTER_SKIP : e.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
            }
        });
    for (; n.nextNode();) t.push(n.currentNode);
    return t
}

function at(e, t) {
    for (let n of e)
        if (!ot(n, {
                upTo: t
            })) return n
}

function ot(e, {
    upTo: t
}) {
    if (getComputedStyle(e).visibility === `hidden`) return !0;
    for (; e;) {
        if (t !== void 0 && e === t) return !1;
        if (getComputedStyle(e).display === `none`) return !0;
        e = e.parentElement
    }
    return !1
}

function st(e) {
    return e instanceof HTMLInputElement && `select` in e
}

function G(e, {
    select: t = !1
} = {}) {
    if (e && e.focus) {
        let n = document.activeElement;
        e.focus({
            preventScroll: !0
        }), e !== n && st(e) && t && e.select()
    }
}
var ct = lt();

function lt() {
    let e = [];
    return {
        add(t) {
            let n = e[0];
            t !== n && n ? .pause(), e = ut(e, t), e.unshift(t)
        },
        remove(t) {
            e = ut(e, t), e[0] ? .resume()
        }
    }
}

function ut(e, t) {
    let n = [...e],
        r = n.indexOf(t);
    return r !== -1 && n.splice(r, 1), n
}

function dt(e) {
    return e.filter(e => e.tagName !== `A`)
}
var K = `Dialog`,
    [ft, pt] = i(K),
    [mt, q] = ft(K),
    ht = e => {
        let {
            __scopeDialog: t,
            children: n,
            open: r,
            defaultOpen: i,
            onOpenChange: a,
            modal: o = !0
        } = e, s = g.useRef(null), c = g.useRef(null), [l, u] = f({
            prop: r,
            defaultProp: i ? ? !1,
            onChange: a,
            caller: K
        });
        return (0, h.jsx)(mt, {
            scope: t,
            triggerRef: s,
            contentRef: c,
            contentId: x(),
            titleId: x(),
            descriptionId: x(),
            open: l,
            onOpenChange: u,
            onOpenToggle: g.useCallback(() => u(e => !e), [u]),
            modal: o,
            children: n
        })
    };
ht.displayName = K;
var gt = `DialogTrigger`,
    _t = g.forwardRef((e, t) => {
        let {
            __scopeDialog: n,
            ...i
        } = e, a = q(gt, n), o = r(t, a.triggerRef);
        return (0, h.jsx)(p.button, {
            type: `button`,
            "aria-haspopup": `dialog`,
            "aria-expanded": a.open,
            "aria-controls": a.open ? a.contentId : void 0,
            "data-state": $(a.open),
            ...i,
            ref: o,
            onClick: m(e.onClick, a.onOpenToggle)
        })
    });
_t.displayName = gt;
var J = `DialogPortal`,
    [vt, yt] = ft(J, {
        forceMount: void 0
    }),
    bt = e => {
        let {
            __scopeDialog: t,
            forceMount: n,
            children: r,
            container: i
        } = e, a = q(J, t);
        return (0, h.jsx)(vt, {
            scope: t,
            forceMount: n,
            children: g.Children.map(r, e => (0, h.jsx)(c, {
                present: n || a.open,
                children: (0, h.jsx)(d, {
                    asChild: !0,
                    container: i,
                    children: e
                })
            }))
        })
    };
bt.displayName = J;
var Y = `DialogOverlay`,
    xt = g.forwardRef((e, t) => {
        let n = yt(Y, e.__scopeDialog),
            {
                forceMount: r = n.forceMount,
                ...i
            } = e,
            a = q(Y, e.__scopeDialog);
        return a.modal ? (0, h.jsx)(c, {
            present: r || a.open,
            children: (0, h.jsx)(Ct, { ...i,
                ref: t
            })
        }) : null
    });
xt.displayName = Y;
var St = u(`DialogOverlay.RemoveScroll`),
    Ct = g.forwardRef((e, t) => {
        let {
            __scopeDialog: n,
            ...r
        } = e, i = q(Y, n);
        return (0, h.jsx)(V, {
            as: St,
            allowPinchZoom: !0,
            shards: [i.contentRef],
            children: (0, h.jsx)(p.div, {
                "data-state": $(i.open),
                ...r,
                ref: t,
                style: {
                    pointerEvents: `auto`,
                    ...r.style
                }
            })
        })
    }),
    X = `DialogContent`,
    wt = g.forwardRef((e, t) => {
        let n = yt(X, e.__scopeDialog),
            {
                forceMount: r = n.forceMount,
                ...i
            } = e,
            a = q(X, e.__scopeDialog);
        return (0, h.jsx)(c, {
            present: r || a.open,
            children: a.modal ? (0, h.jsx)(Tt, { ...i,
                ref: t
            }) : (0, h.jsx)(Et, { ...i,
                ref: t
            })
        })
    });
wt.displayName = X;
var Tt = g.forwardRef((e, t) => {
        let n = q(X, e.__scopeDialog),
            i = g.useRef(null),
            a = r(t, n.contentRef, i);
        return g.useEffect(() => {
            let e = i.current;
            if (e) return ae(e)
        }, []), (0, h.jsx)(Dt, { ...e,
            ref: a,
            trapFocus: n.open,
            disableOutsidePointerEvents: n.open,
            onCloseAutoFocus: m(e.onCloseAutoFocus, e => {
                e.preventDefault(), n.triggerRef.current ? .focus()
            }),
            onPointerDownOutside: m(e.onPointerDownOutside, e => {
                let t = e.detail.originalEvent,
                    n = t.button === 0 && t.ctrlKey === !0;
                (t.button === 2 || n) && e.preventDefault()
            }),
            onFocusOutside: m(e.onFocusOutside, e => e.preventDefault())
        })
    }),
    Et = g.forwardRef((e, t) => {
        let n = q(X, e.__scopeDialog),
            r = g.useRef(!1),
            i = g.useRef(!1);
        return (0, h.jsx)(Dt, { ...e,
            ref: t,
            trapFocus: !1,
            disableOutsidePointerEvents: !1,
            onCloseAutoFocus: t => {
                e.onCloseAutoFocus ? .(t), t.defaultPrevented || (r.current || n.triggerRef.current ? .focus(), t.preventDefault()), r.current = !1, i.current = !1
            },
            onInteractOutside: t => {
                e.onInteractOutside ? .(t), t.defaultPrevented || (r.current = !0, t.detail.originalEvent.type === `pointerdown` && (i.current = !0));
                let a = t.target;
                n.triggerRef.current ? .contains(a) && t.preventDefault(), t.detail.originalEvent.type === `focusin` && i.current && t.preventDefault()
            }
        })
    }),
    Dt = g.forwardRef((e, t) => {
        let {
            __scopeDialog: n,
            trapFocus: i,
            onOpenAutoFocus: a,
            onCloseAutoFocus: o,
            ...s
        } = e, c = q(X, n), u = g.useRef(null), d = r(t, u);
        return y(), (0, h.jsxs)(h.Fragment, {
            children: [(0, h.jsx)(W, {
                asChild: !0,
                loop: !0,
                trapped: i,
                onMountAutoFocus: a,
                onUnmountAutoFocus: o,
                children: (0, h.jsx)(l, {
                    role: `dialog`,
                    id: c.contentId,
                    "aria-describedby": c.descriptionId,
                    "aria-labelledby": c.titleId,
                    "data-state": $(c.open),
                    ...s,
                    ref: d,
                    onDismiss: () => c.onOpenChange(!1)
                })
            }), (0, h.jsxs)(h.Fragment, {
                children: [(0, h.jsx)(Ft, {
                    titleId: c.titleId
                }), (0, h.jsx)(Lt, {
                    contentRef: u,
                    descriptionId: c.descriptionId
                })]
            })]
        })
    }),
    Z = `DialogTitle`,
    Ot = g.forwardRef((e, t) => {
        let {
            __scopeDialog: n,
            ...r
        } = e, i = q(Z, n);
        return (0, h.jsx)(p.h2, {
            id: i.titleId,
            ...r,
            ref: t
        })
    });
Ot.displayName = Z;
var Q = `DialogDescription`,
    kt = g.forwardRef((e, t) => {
        let {
            __scopeDialog: n,
            ...r
        } = e, i = q(Q, n);
        return (0, h.jsx)(p.p, {
            id: i.descriptionId,
            ...r,
            ref: t
        })
    });
kt.displayName = Q;
var At = `DialogClose`,
    jt = g.forwardRef((e, t) => {
        let {
            __scopeDialog: n,
            ...r
        } = e, i = q(At, n);
        return (0, h.jsx)(p.button, {
            type: `button`,
            ...r,
            ref: t,
            onClick: m(e.onClick, () => i.onOpenChange(!1))
        })
    });
jt.displayName = At;

function $(e) {
    return e ? `open` : `closed`
}
var Mt = `DialogTitleWarning`,
    [Nt, Pt] = s(Mt, {
        contentName: X,
        titleName: Z,
        docsSlug: `dialog`
    }),
    Ft = ({
        titleId: e
    }) => {
        let t = Pt(Mt),
            n = `\`${t.contentName}\` requires a \`${t.titleName}\` for the component to be accessible for screen reader users.

If you want to hide the \`${t.titleName}\`, you can wrap it with our VisuallyHidden component.

For more information, see https://radix-ui.com/primitives/docs/components/${t.docsSlug}`;
        return g.useEffect(() => {
            e && (document.getElementById(e) || console.error(n))
        }, [n, e]), null
    },
    It = `DialogDescriptionWarning`,
    Lt = ({
        contentRef: e,
        descriptionId: t
    }) => {
        let n = `Warning: Missing \`Description\` or \`aria-describedby={undefined}\` for {${Pt(It).contentName}}.`;
        return g.useEffect(() => {
            let r = e.current ? .getAttribute(`aria-describedby`);
            t && r && (document.getElementById(t) || console.warn(n))
        }, [n, e, t]), null
    },
    Rt = ht,
    zt = bt,
    Bt = xt,
    Vt = wt,
    Ht = Ot,
    Ut = kt,
    Wt = jt;
export {
    zt as a, W as c, x as d, y as f, Bt as i, V as l, Vt as n, Rt as o, Ut as r, Ht as s, Wt as t, ae as u
};