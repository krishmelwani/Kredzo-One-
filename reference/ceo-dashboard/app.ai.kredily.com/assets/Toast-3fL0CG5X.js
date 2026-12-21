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
import {
    _ as i,
    a,
    d as o,
    h as s,
    i as c,
    l,
    n as u,
    p as d,
    r as f,
    s as p,
    t as m,
    u as h,
    v as g
} from "./dist-DjueOovs.js";
import {
    t as _
} from "./createLucideIcon-BEDrRoWd.js";
import {
    n as v,
    t as y
} from "./circle-x-Jo4LPcZa.js";
import {
    t as b
} from "./info-B4YokhJs.js";
import {
    t as x
} from "./x-CKrXo3m_.js";
var S = e(r(), 1),
    C = e(t(), 1),
    w = n();

function T(e) {
    let t = e + `CollectionProvider`,
        [n, r] = s(t),
        [a, o] = n(t, {
            collectionRef: {
                current: null
            },
            itemMap: new Map
        }),
        c = e => {
            let {
                scope: t,
                children: n
            } = e, r = C.useRef(null), i = C.useRef(new Map).current;
            return (0, w.jsx)(a, {
                scope: t,
                itemMap: i,
                collectionRef: r,
                children: n
            })
        };
    c.displayName = t;
    let l = e + `CollectionSlot`,
        u = d(l),
        f = C.forwardRef((e, t) => {
            let {
                scope: n,
                children: r
            } = e;
            return (0, w.jsx)(u, {
                ref: i(t, o(l, n).collectionRef),
                children: r
            })
        });
    f.displayName = l;
    let p = e + `CollectionItemSlot`,
        m = `data-radix-collection-item`,
        h = d(p),
        g = C.forwardRef((e, t) => {
            let {
                scope: n,
                children: r,
                ...a
            } = e, s = C.useRef(null), c = i(t, s), l = o(p, n);
            return C.useEffect(() => (l.itemMap.set(s, {
                ref: s,
                ...a
            }), () => void l.itemMap.delete(s))), (0, w.jsx)(h, {
                [m]: ``,
                ref: c,
                children: r
            })
        });
    g.displayName = p;

    function _(t) {
        let n = o(e + `CollectionConsumer`, t);
        return C.useCallback(() => {
            let e = n.collectionRef.current;
            if (!e) return [];
            let t = Array.from(e.querySelectorAll(`[${m}]`));
            return Array.from(n.itemMap.values()).sort((e, n) => t.indexOf(e.ref.current) - t.indexOf(n.ref.current))
        }, [n.collectionRef, n.itemMap])
    }
    return [{
        Provider: c,
        Slot: f,
        ItemSlot: g
    }, _, r]
}
var E = Object.freeze({
        position: `absolute`,
        border: 0,
        width: 1,
        height: 1,
        padding: 0,
        margin: -1,
        overflow: `hidden`,
        clip: `rect(0, 0, 0, 0)`,
        whiteSpace: `nowrap`,
        wordWrap: `normal`
    }),
    D = `VisuallyHidden`,
    O = C.forwardRef((e, t) => (0, w.jsx)(h.span, { ...e,
        ref: t,
        style: { ...E,
            ...e.style
        }
    }));
O.displayName = D;
var k = `ToastProvider`,
    [A, j, M] = T(`Toast`),
    [N, P] = s(`Toast`, [M]),
    [F, I] = N(k),
    L = e => {
        let {
            __scopeToast: t,
            label: n = `Notification`,
            duration: r = 5e3,
            swipeDirection: i = `right`,
            swipeThreshold: a = 50,
            announcerContainer: o,
            children: s
        } = e, [c, l] = C.useState(null), [u, d] = C.useState(0), f = C.useRef(!1), p = C.useRef(!1);
        return n.trim() || console.error(`Invalid prop \`label\` supplied to \`${k}\`. Expected non-empty \`string\`.`), (0, w.jsx)(A.Provider, {
            scope: t,
            children: (0, w.jsx)(F, {
                scope: t,
                label: n,
                duration: r,
                swipeDirection: i,
                swipeThreshold: a,
                toastCount: u,
                viewport: c,
                onViewportChange: l,
                onToastAdd: C.useCallback(() => d(e => e + 1), []),
                onToastRemove: C.useCallback(() => d(e => e - 1), []),
                isFocusedToastEscapeKeyDownRef: f,
                isClosePausedRef: p,
                announcerContainer: o,
                children: s
            })
        })
    };
L.displayName = k;
var R = `ToastViewport`,
    z = [`F8`],
    B = `toast.viewportPause`,
    V = `toast.viewportResume`,
    H = C.forwardRef((e, t) => {
        let {
            __scopeToast: n,
            hotkey: r = z,
            label: o = `Notifications ({hotkey})`,
            ...s
        } = e, c = I(R, n), l = j(n), u = C.useRef(null), d = C.useRef(null), f = C.useRef(null), p = C.useRef(null), m = i(t, p, c.onViewportChange), g = r.join(`+`).replace(/Key/g, ``).replace(/Digit/g, ``), _ = c.toastCount > 0;
        C.useEffect(() => {
            let e = e => {
                r.length !== 0 && r.every(t => e[t] || e.code === t) && p.current ? .focus()
            };
            return document.addEventListener(`keydown`, e), () => document.removeEventListener(`keydown`, e)
        }, [r]), C.useEffect(() => {
            let e = u.current,
                t = p.current;
            if (_ && e && t) {
                let n = () => {
                        if (!c.isClosePausedRef.current) {
                            let e = new CustomEvent(B);
                            t.dispatchEvent(e), c.isClosePausedRef.current = !0
                        }
                    },
                    r = () => {
                        if (c.isClosePausedRef.current) {
                            let e = new CustomEvent(V);
                            t.dispatchEvent(e), c.isClosePausedRef.current = !1
                        }
                    },
                    i = t => {
                        e.contains(t.relatedTarget) || r()
                    },
                    a = () => {
                        e.contains(document.activeElement) || r()
                    };
                return e.addEventListener(`focusin`, n), e.addEventListener(`focusout`, i), e.addEventListener(`pointermove`, n), e.addEventListener(`pointerleave`, a), window.addEventListener(`blur`, n), window.addEventListener(`focus`, r), () => {
                    e.removeEventListener(`focusin`, n), e.removeEventListener(`focusout`, i), e.removeEventListener(`pointermove`, n), e.removeEventListener(`pointerleave`, a), window.removeEventListener(`blur`, n), window.removeEventListener(`focus`, r)
                }
            }
        }, [_, c.isClosePausedRef]);
        let v = C.useCallback(({
            tabbingDirection: e
        }) => {
            let t = l().map(t => {
                let n = t.ref.current,
                    r = [n, ...ge(n)];
                return e === `forwards` ? r : r.reverse()
            });
            return (e === `forwards` ? t.reverse() : t).flat()
        }, [l]);
        return C.useEffect(() => {
            let e = p.current;
            if (e) {
                let t = t => {
                    let n = t.altKey || t.ctrlKey || t.metaKey;
                    if (t.key === `Tab` && !n) {
                        let n = document.activeElement,
                            r = t.shiftKey;
                        if (t.target === e && r) {
                            d.current ? .focus();
                            return
                        }
                        let i = v({
                                tabbingDirection: r ? `backwards` : `forwards`
                            }),
                            a = i.findIndex(e => e === n);
                        $(i.slice(a + 1)) ? t.preventDefault() : r ? d.current ? .focus() : f.current ? .focus()
                    }
                };
                return e.addEventListener(`keydown`, t), () => e.removeEventListener(`keydown`, t)
            }
        }, [l, v]), (0, w.jsxs)(a, {
            ref: u,
            role: `region`,
            "aria-label": o.replace(`{hotkey}`, g),
            tabIndex: -1,
            style: {
                pointerEvents: _ ? void 0 : `none`
            },
            children: [_ && (0, w.jsx)(W, {
                ref: d,
                onFocusFromOutsideViewport: () => {
                    $(v({
                        tabbingDirection: `forwards`
                    }))
                }
            }), (0, w.jsx)(A.Slot, {
                scope: n,
                children: (0, w.jsx)(h.ol, {
                    tabIndex: -1,
                    ...s,
                    ref: m
                })
            }), _ && (0, w.jsx)(W, {
                ref: f,
                onFocusFromOutsideViewport: () => {
                    $(v({
                        tabbingDirection: `backwards`
                    }))
                }
            })]
        })
    });
H.displayName = R;
var U = `ToastFocusProxy`,
    W = C.forwardRef((e, t) => {
        let {
            __scopeToast: n,
            onFocusFromOutsideViewport: r,
            ...i
        } = e, a = I(U, n);
        return (0, w.jsx)(O, {
            tabIndex: 0,
            ...i,
            ref: t,
            style: {
                position: `fixed`
            },
            onFocus: e => {
                let t = e.relatedTarget;
                a.viewport ? .contains(t) || r()
            }
        })
    });
W.displayName = U;
var G = `Toast`,
    ee = `toast.swipeStart`,
    te = `toast.swipeMove`,
    ne = `toast.swipeCancel`,
    re = `toast.swipeEnd`,
    K = C.forwardRef((e, t) => {
        let {
            forceMount: n,
            open: r,
            defaultOpen: i,
            onOpenChange: a,
            ...o
        } = e, [s, c] = m({
            prop: r,
            defaultProp: i ? ? !0,
            onChange: a,
            caller: G
        });
        return (0, w.jsx)(u, {
            present: n || s,
            children: (0, w.jsx)(oe, {
                open: s,
                ...o,
                ref: t,
                onClose: () => c(!1),
                onPause: l(e.onPause),
                onResume: l(e.onResume),
                onSwipeStart: g(e.onSwipeStart, e => {
                    e.currentTarget.setAttribute(`data-swipe`, `start`)
                }),
                onSwipeMove: g(e.onSwipeMove, e => {
                    let {
                        x: t,
                        y: n
                    } = e.detail.delta;
                    e.currentTarget.setAttribute(`data-swipe`, `move`), e.currentTarget.style.setProperty(`--radix-toast-swipe-move-x`, `${t}px`), e.currentTarget.style.setProperty(`--radix-toast-swipe-move-y`, `${n}px`)
                }),
                onSwipeCancel: g(e.onSwipeCancel, e => {
                    e.currentTarget.setAttribute(`data-swipe`, `cancel`), e.currentTarget.style.removeProperty(`--radix-toast-swipe-move-x`), e.currentTarget.style.removeProperty(`--radix-toast-swipe-move-y`), e.currentTarget.style.removeProperty(`--radix-toast-swipe-end-x`), e.currentTarget.style.removeProperty(`--radix-toast-swipe-end-y`)
                }),
                onSwipeEnd: g(e.onSwipeEnd, e => {
                    let {
                        x: t,
                        y: n
                    } = e.detail.delta;
                    e.currentTarget.setAttribute(`data-swipe`, `end`), e.currentTarget.style.removeProperty(`--radix-toast-swipe-move-x`), e.currentTarget.style.removeProperty(`--radix-toast-swipe-move-y`), e.currentTarget.style.setProperty(`--radix-toast-swipe-end-x`, `${t}px`), e.currentTarget.style.setProperty(`--radix-toast-swipe-end-y`, `${n}px`), c(!1)
                })
            })
        })
    });
K.displayName = G;
var [ie, ae] = N(G, {
    onClose() {}
}), oe = C.forwardRef((e, t) => {
    let {
        __scopeToast: n,
        type: r = `foreground`,
        duration: a,
        open: o,
        onClose: s,
        onEscapeKeyDown: c,
        onPause: u,
        onResume: d,
        onSwipeStart: f,
        onSwipeMove: m,
        onSwipeCancel: _,
        onSwipeEnd: v,
        ...y
    } = e, b = I(G, n), [x, T] = C.useState(null), E = i(t, e => T(e)), D = C.useRef(null), O = C.useRef(null), k = a || b.duration, j = C.useRef(0), M = C.useRef(k), N = C.useRef(0), {
        onToastAdd: P,
        onToastRemove: F
    } = b, L = l(() => {
        x ? .contains(document.activeElement) && b.viewport ? .focus(), s()
    }), R = C.useCallback(e => {
        !e || e === 1 / 0 || (window.clearTimeout(N.current), j.current = new Date().getTime(), N.current = window.setTimeout(L, e))
    }, [L]);
    C.useEffect(() => {
        let e = b.viewport;
        if (e) {
            let t = () => {
                    R(M.current), d ? .()
                },
                n = () => {
                    let e = new Date().getTime() - j.current;
                    M.current -= e, window.clearTimeout(N.current), u ? .()
                };
            return e.addEventListener(B, n), e.addEventListener(V, t), () => {
                e.removeEventListener(B, n), e.removeEventListener(V, t)
            }
        }
    }, [b.viewport, k, u, d, R]), C.useEffect(() => {
        o && !b.isClosePausedRef.current && R(k)
    }, [o, k, b.isClosePausedRef, R]), C.useEffect(() => (P(), () => F()), [P, F]);
    let z = C.useMemo(() => x ? fe(x) : null, [x]);
    return b.viewport ? (0, w.jsxs)(w.Fragment, {
        children: [z && (0, w.jsx)(se, {
            __scopeToast: n,
            role: `status`,
            "aria-live": r === `foreground` ? `assertive` : `polite`,
            children: z
        }), (0, w.jsx)(ie, {
            scope: n,
            onClose: L,
            children: S.createPortal((0, w.jsx)(A.ItemSlot, {
                scope: n,
                children: (0, w.jsx)(p, {
                    asChild: !0,
                    onEscapeKeyDown: g(c, () => {
                        b.isFocusedToastEscapeKeyDownRef.current || L(), b.isFocusedToastEscapeKeyDownRef.current = !1
                    }),
                    children: (0, w.jsx)(h.li, {
                        tabIndex: 0,
                        "data-state": o ? `open` : `closed`,
                        "data-swipe-direction": b.swipeDirection,
                        ...y,
                        ref: E,
                        style: {
                            userSelect: `none`,
                            touchAction: `none`,
                            ...e.style
                        },
                        onKeyDown: g(e.onKeyDown, e => {
                            e.key === `Escape` && (c ? .(e.nativeEvent), e.nativeEvent.defaultPrevented || (b.isFocusedToastEscapeKeyDownRef.current = !0, L()))
                        }),
                        onPointerDown: g(e.onPointerDown, e => {
                            e.button === 0 && (D.current = {
                                x: e.clientX,
                                y: e.clientY
                            })
                        }),
                        onPointerMove: g(e.onPointerMove, e => {
                            if (!D.current) return;
                            let t = e.clientX - D.current.x,
                                n = e.clientY - D.current.y,
                                r = !!O.current,
                                i = [`left`, `right`].includes(b.swipeDirection),
                                a = [`left`, `up`].includes(b.swipeDirection) ? Math.min : Math.max,
                                o = i ? a(0, t) : 0,
                                s = i ? 0 : a(0, n),
                                c = e.pointerType === `touch` ? 10 : 2,
                                l = {
                                    x: o,
                                    y: s
                                },
                                u = {
                                    originalEvent: e,
                                    delta: l
                                };
                            r ? (O.current = l, Q(te, m, u, {
                                discrete: !1
                            })) : pe(l, b.swipeDirection, c) ? (O.current = l, Q(ee, f, u, {
                                discrete: !1
                            }), e.target.setPointerCapture(e.pointerId)) : (Math.abs(t) > c || Math.abs(n) > c) && (D.current = null)
                        }),
                        onPointerUp: g(e.onPointerUp, e => {
                            let t = O.current,
                                n = e.target;
                            if (n.hasPointerCapture(e.pointerId) && n.releasePointerCapture(e.pointerId), O.current = null, D.current = null, t) {
                                let n = e.currentTarget,
                                    r = {
                                        originalEvent: e,
                                        delta: t
                                    };
                                pe(t, b.swipeDirection, b.swipeThreshold) ? Q(re, v, r, {
                                    discrete: !0
                                }) : Q(ne, _, r, {
                                    discrete: !0
                                }), n.addEventListener(`click`, e => e.preventDefault(), {
                                    once: !0
                                })
                            }
                        })
                    })
                })
            }), b.viewport)
        })]
    }) : null
}), se = e => {
    let {
        __scopeToast: t,
        children: n,
        ...r
    } = e, i = I(G, t), [a, o] = C.useState(!1), [s, c] = C.useState(!1);
    return me(() => o(!0)), C.useEffect(() => {
        let e = window.setTimeout(() => c(!0), 1e3);
        return () => window.clearTimeout(e)
    }, []), s ? null : (0, w.jsx)(f, {
        asChild: !0,
        container: i.announcerContainer || void 0,
        children: (0, w.jsx)(O, { ...r,
            children: a && (0, w.jsxs)(w.Fragment, {
                children: [i.label, ` `, n]
            })
        })
    })
}, ce = `ToastTitle`, q = C.forwardRef((e, t) => {
    let {
        __scopeToast: n,
        ...r
    } = e;
    return (0, w.jsx)(h.div, { ...r,
        ref: t
    })
});
q.displayName = ce;
var le = `ToastDescription`,
    J = C.forwardRef((e, t) => {
        let {
            __scopeToast: n,
            ...r
        } = e;
        return (0, w.jsx)(h.div, { ...r,
            ref: t
        })
    });
J.displayName = le;
var Y = `ToastAction`,
    X = C.forwardRef((e, t) => {
        let {
            altText: n,
            ...r
        } = e;
        return n.trim() ? (0, w.jsx)(de, {
            altText: n,
            asChild: !0,
            children: (0, w.jsx)(Z, { ...r,
                ref: t
            })
        }) : (console.error(`Invalid prop \`altText\` supplied to \`${Y}\`. Expected non-empty \`string\`.`), null)
    });
X.displayName = Y;
var ue = `ToastClose`,
    Z = C.forwardRef((e, t) => {
        let {
            __scopeToast: n,
            ...r
        } = e, i = ae(ue, n);
        return (0, w.jsx)(de, {
            asChild: !0,
            children: (0, w.jsx)(h.button, {
                type: `button`,
                ...r,
                ref: t,
                onClick: g(e.onClick, i.onClose)
            })
        })
    });
Z.displayName = ue;
var de = C.forwardRef((e, t) => {
    let {
        __scopeToast: n,
        altText: r,
        ...i
    } = e;
    return (0, w.jsx)(h.div, {
        "data-radix-toast-announce-exclude": ``,
        "data-radix-toast-announce-alt": r || void 0,
        ...i,
        ref: t
    })
});

function fe(e) {
    let t = [];
    return Array.from(e.childNodes).forEach(e => {
        if (e.nodeType === e.TEXT_NODE && e.textContent && t.push(e.textContent), he(e)) {
            let n = e.ariaHidden || e.hidden || e.style.display === `none`,
                r = e.dataset.radixToastAnnounceExclude === ``;
            if (!n)
                if (r) {
                    let n = e.dataset.radixToastAnnounceAlt;
                    n && t.push(n)
                } else t.push(...fe(e))
        }
    }), t
}

function Q(e, t, n, {
    discrete: r
}) {
    let i = n.originalEvent.currentTarget,
        a = new CustomEvent(e, {
            bubbles: !0,
            cancelable: !0,
            detail: n
        });
    t && i.addEventListener(e, t, {
        once: !0
    }), r ? o(i, a) : i.dispatchEvent(a)
}
var pe = (e, t, n = 0) => {
    let r = Math.abs(e.x),
        i = Math.abs(e.y),
        a = r > i;
    return t === `left` || t === `right` ? a && r > n : !a && i > n
};

function me(e = () => {}) {
    let t = l(e);
    c(() => {
        let e = 0,
            n = 0;
        return e = window.requestAnimationFrame(() => n = window.requestAnimationFrame(t)), () => {
            window.cancelAnimationFrame(e), window.cancelAnimationFrame(n)
        }
    }, [t])
}

function he(e) {
    return e.nodeType === e.ELEMENT_NODE
}

function ge(e) {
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

function $(e) {
    let t = document.activeElement;
    return e.some(e => e === t ? !0 : (e.focus(), document.activeElement !== t))
}
var _e = L,
    ve = H,
    ye = K,
    be = q,
    xe = J,
    Se = X,
    Ce = Z,
    we = _(`circle-check-big`, [
        [`path`, {
            d: `M21.801 10A10 10 0 1 1 17 3.335`,
            key: `yps3ct`
        }],
        [`path`, {
            d: `m9 11 3 3L22 4`,
            key: `1pflzl`
        }]
    ]),
    Te = (0, C.createContext)(null),
    Ee = {
        success: {
            icon: we,
            iconColor: `var(--success)`,
            bar: `var(--success)`
        },
        error: {
            icon: y,
            iconColor: `var(--danger)`,
            bar: `var(--danger)`
        },
        warning: {
            icon: v,
            iconColor: `var(--warning)`,
            bar: `var(--warning)`
        },
        info: {
            icon: b,
            iconColor: `var(--info)`,
            bar: `var(--info)`
        }
    };

function De({
    children: e
}) {
    let [t, n] = (0, C.useState)([]), r = (0, C.useId)(), i = (0, C.useRef)(0), a = (0, C.useCallback)(e => {
        i.current += 1;
        let t = `${r}-${i.current}`;
        n(n => [...n, { ...e,
            id: t
        }])
    }, [r]), o = e => n(t => t.filter(t => t.id !== e));
    return (0, w.jsxs)(Te.Provider, {
        value: {
            toast: a
        },
        children: [e, (0, S.createPortal)((0, w.jsxs)(_e, {
            swipeDirection: `down`,
            children: [(0, w.jsx)(`style`, {
                children: `
          @keyframes toast-in {
            from { opacity: 0; transform: translateY(calc(100% + 24px)); }
            to   { opacity: 1; transform: translateY(0); }
          }
          @keyframes toast-out {
            from { opacity: 1; transform: translateY(0); }
            to   { opacity: 0; transform: translateY(calc(100% + 24px)); }
          }
          [data-radix-toast-viewport] { outline: none; }
          /* KE-10479: the surface lives here, not inline — an inline white outranks every theme rule, so the night
             scene's near-white --ink title sat on white (1.04:1). Night / dark get the theme's own surface, as the
             shared Modal does (.ex2cl-modal-card). */
          .k-toast { background: #ffffff; border: 1px solid rgba(0,0,0,.06); }
          .k-toast-close { color: #94a3b8; }
          [data-theme="dark"] .k-toast, [data-scene="night"] .k-toast { background: var(--glass-strong); border-color: var(--edge-soft); -webkit-backdrop-filter: blur(18px) saturate(1.2); backdrop-filter: blur(18px) saturate(1.2); }
          [data-theme="dark"] .k-toast-close, [data-scene="night"] .k-toast-close { color: var(--ink-subtle); }
        `
            }), t.map(e => {
                let {
                    icon: t,
                    iconColor: n,
                    bar: r
                } = Ee[e.variant];
                return (0, w.jsxs)(ye, {
                    open: !0,
                    onOpenChange: t => {
                        t || o(e.id)
                    },
                    duration: e.duration ? ? 4e3,
                    className: `k-toast`,
                    style: {
                        pointerEvents: `auto`,
                        display: `flex`,
                        alignItems: `flex-start`,
                        gap: 12,
                        padding: `14px 16px`,
                        borderRadius: 14,
                        boxShadow: `0 4px 6px -1px rgba(0,0,0,.07), 0 16px 40px -4px rgba(0,0,0,.12)`,
                        width: 360,
                        maxWidth: `calc(100vw - 40px)`,
                        position: `relative`,
                        overflow: `hidden`,
                        animation: `toast-in 0.28s cubic-bezier(.22,.68,0,1.2) forwards`
                    },
                    children: [(0, w.jsx)(`div`, {
                        style: {
                            position: `absolute`,
                            left: 0,
                            top: 0,
                            bottom: 0,
                            width: 4,
                            background: r,
                            borderRadius: `14px 0 0 14px`
                        }
                    }), (0, w.jsx)(`div`, {
                        style: {
                            flexShrink: 0,
                            marginTop: 1,
                            marginLeft: 8
                        },
                        children: (0, w.jsx)(t, {
                            size: 20,
                            strokeWidth: 2,
                            color: n
                        })
                    }), (0, w.jsxs)(`div`, {
                        style: {
                            flex: 1,
                            minWidth: 0
                        },
                        children: [(0, w.jsx)(be, {
                            style: {
                                fontSize: 13.5,
                                fontWeight: 700,
                                color: `var(--ink)`,
                                lineHeight: 1.3
                            },
                            children: e.title
                        }), (e.description ? ? e.message) && (0, w.jsx)(xe, {
                            style: {
                                fontSize: 12.5,
                                color: `var(--ink-subtle)`,
                                marginTop: 3,
                                lineHeight: 1.4
                            },
                            children: e.description ? ? e.message
                        })]
                    }), e.action && (0, w.jsx)(Se, {
                        altText: e.action.label,
                        onClick: e.action.onClick,
                        style: {
                            flexShrink: 0,
                            alignSelf: `center`,
                            background: `none`,
                            cursor: `pointer`,
                            padding: `5px 10px`,
                            borderRadius: 8,
                            border: `1px solid rgba(91,91,255,.3)`,
                            color: `var(--accent)`,
                            fontSize: 12,
                            fontWeight: 700,
                            whiteSpace: `nowrap`
                        },
                        children: e.action.label
                    }), (0, w.jsx)(Ce, {
                        onClick: () => o(e.id),
                        className: `k-toast-close`,
                        style: {
                            flexShrink: 0,
                            background: `none`,
                            border: `none`,
                            cursor: `pointer`,
                            padding: 2,
                            borderRadius: 6,
                            display: `flex`,
                            alignItems: `center`,
                            justifyContent: `center`,
                            marginTop: 1
                        },
                        children: (0, w.jsx)(x, {
                            size: 15,
                            strokeWidth: 2.5
                        })
                    })]
                }, e.id)
            }), (0, w.jsx)(ve, {
                style: {
                    position: `fixed`,
                    pointerEvents: `none`,
                    bottom: 28,
                    left: `50%`,
                    transform: `translateX(-50%)`,
                    zIndex: 100100,
                    display: `flex`,
                    flexDirection: `column`,
                    alignItems: `center`,
                    gap: 10,
                    outline: `none`,
                    listStyle: `none`,
                    margin: 0,
                    padding: 0
                }
            })]
        }), document.body)]
    })
}

function Oe() {
    let e = (0, C.useContext)(Te);
    if (!e) throw Error(`useToast must be used inside <ToastProvider>`);
    return e
}
export {
    T as i, Oe as n, E as r, De as t
};