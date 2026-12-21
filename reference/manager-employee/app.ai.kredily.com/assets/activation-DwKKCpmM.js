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
    n as r
} from "./useNavigate-BdPvFcYt.js";
import {
    t as i
} from "./react-dom-rMUovVdx.js";
import {
    t as a
} from "./useRouterState-BgxL1LA3.js";
import {
    M as o,
    j as s,
    t as c
} from "./useAuth-DkEkuI-s.js";
import {
    n as l,
    r as u
} from "./flags-cTElMGO7.js";
import {
    a as d,
    i as f,
    n as p,
    o as m,
    r as h,
    s as g
} from "./dist-CyobRlBJ2.js";
import {
    p as _
} from "./hooks-BR6DqM2E.js";
import {
    r as v
} from "./schemas-BPQc29UC.js";
var y = e(t(), 1),
    b = `/onboarding`,
    x = `nav-onboarding`;

function S() {
    return document.getElementById(`gdTour`) ? .classList.contains(`on`) ? ? !1
}
var C = `[role="dialog"][data-state="open"], [role="dialog"][aria-modal="true"]:not([data-state="closed"]):not([aria-hidden="true"])`,
    w = `[data-radix-popper-content-wrapper]`;

function T() {
    return Array.from(document.querySelectorAll(C)).some(e => !e.closest(w) && (typeof e.checkVisibility == `function` ? e.checkVisibility() : !0))
}
var E = `guide:tour-started`,
    D = `guide:tour-ended`,
    O = e => `kob:v1:${window.location.host}:${e}`,
    k = new Set,
    A = (e, t) => k.has(`${e}:${t}`);

function j(e) {
    try {
        let t = window.localStorage.getItem(O(e)),
            n = t ? JSON.parse(t) : {};
        return {
            ok: !0,
            welcome: n.welcome === !0,
            coach: n.coach === !0
        }
    } catch {
        return {
            ok: !1,
            welcome: !0,
            coach: !0
        }
    }
}

function M(e, t) {
    try {
        let n = j(e);
        if (!n.ok) return !1;
        let r = {
            welcome: n.welcome,
            coach: n.coach,
            [t]: !0
        };
        return window.localStorage.setItem(O(e), JSON.stringify(r)), j(e)[t] ? (k.add(`${e}:${t}`), !0) : !1
    } catch {
        return !1
    }
}
var N = e => `kob-dismissed:${e}`,
    P = new Set,
    F = new Set;

function I(e) {
    try {
        return window.sessionStorage.getItem(N(e))
    } catch {
        return null
    }
}

function L(e) {
    let t = e ? ? ``;
    if (P.has(t)) return !0;
    if (F.has(t) || !t) return !1;
    try {
        return window.sessionStorage.getItem(N(t)) === `1`
    } catch {
        return !1
    }
}
var R = o(e => ({
    version: 0,
    expandNonce: 0,
    dismiss: t => {
        let n = t ? ? ``;
        if (F.delete(n), n) try {
            window.sessionStorage.setItem(N(n), `1`)
        } catch {}(!n || I(n) !== `1`) && P.add(n), e(e => ({
            version: e.version + 1
        }))
    },
    showChecklist: t => {
        let n = t ? ? ``;
        if (P.delete(n), n) {
            try {
                window.sessionStorage.removeItem(N(n))
            } catch {}
            I(n) === `1` && F.add(n)
        }
        e(e => ({
            version: e.version + 1,
            expandNonce: e.expandNonce + 1
        }))
    }
}));

function z(e) {
    return R(e => e.version), L(e)
}
var B = o(e => ({
        nonce: 0,
        request: () => e(e => ({
            nonce: e.nonce + 1
        }))
    })),
    V = new Set([`todo`, `doing`]);

function H({
    enabled: e = !0
} = {}) {
    let {
        user: t
    } = c(), n = s(e => e.role), r = !!t ? .id && t.actualRole !== `partner` && t.roleKey !== `prejoinee`, i = r && t ? .roleKey === `hr_admin`, a = i && n === `admin`, {
        data: o,
        isError: l
    } = _({
        enabled: e && i
    });
    return (0, y.useMemo)(() => {
        let e = {
            roleOk: a,
            eligible: !1,
            employeesDone: !1,
            welcomeEligible: !1,
            welcomeVariant: `migrated`,
            coachEligible: !1
        };
        if (!r) return e;
        if (!i) return { ...e,
            welcomeEligible: !0
        };
        if (l || o === void 0) return e;
        let t = v.safeParse(o);
        if (!t.success) return e;
        let n = t.data.tasks.find(e => e.key === `employees`);
        return n ? n.status === `done` ? { ...e,
            employeesDone: !0,
            welcomeEligible: !0
        } : V.has(n.status) ? {
            roleOk: a,
            eligible: a,
            employeesDone: !1,
            welcomeEligible: a,
            welcomeVariant: `setup`,
            coachEligible: a
        } : e : e
    }, [r, i, a, l, o])
}

function U(e = {}) {
    let {
        user: t
    } = c(), {
        eligible: n,
        employeesDone: r
    } = H(e), i = z(t ? .id);
    return n && !r && !i
}

function W(e, t = !1) {
    return (0, y.useSyncExternalStore)((0, y.useCallback)(t => {
        if (!e) return () => {};
        let n = new MutationObserver(t);
        return n.observe(document.body, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: [`role`, `aria-modal`, `data-state`, `aria-hidden`]
        }), () => n.disconnect()
    }, [e]), (0, y.useCallback)(() => e ? T() || t && S() : !1, [e, t]), () => !1)
}
var G = n(),
    K = () => u() ? .[`guide.v1`] === !0;

function q({
    firstName: e
}) {
    let {
        user: t
    } = c(), n = r(), {
        welcomeEligible: i,
        welcomeVariant: a
    } = H(), [o, s] = (0, y.useState)(!1), [l, u] = (0, y.useState)(`setup`), _ = (0, y.useRef)(`setup`), [v, x] = (0, y.useState)(0), C = (0, y.useRef)(!1), [w, O] = (0, y.useState)(!1), k = (0, y.useRef)(!1), N = (0, y.useRef)(null), P = (0, y.useRef)(null), F = t ? .id;
    (0, y.useEffect)(() => {
        if (C.current || !i || !F) return;
        let e = j(F);
        if (!e.ok || e.welcome || A(F, `welcome`)) {
            O(!0);
            return
        }
        if (a === `migrated` && !K()) {
            O(!0);
            return
        }
        if (!(S() || T())) {
            if (!M(F, `welcome`)) {
                O(!0);
                return
            }
            C.current = !0, O(!0), _.current = a, u(a), P.current = document.activeElement instanceof HTMLElement ? document.activeElement : null, k.current = !0, s(!0)
        }
    }, [i, a, F, v, W(i && !w)]);
    let I = (0, y.useCallback)(e => {
        k.current && (k.current = !1, s(!1), _.current, _.current !== `migrated` && (e === `cta` ? n({
            to: b
        }) : e !== `guide` && (R.getState().showChecklist(F), B.getState().request())))
    }, [n, F]);
    return (0, y.useEffect)(() => {
        let e = () => I(`guide`),
            t = () => x(e => e + 1);
        return window.addEventListener(E, e), window.addEventListener(D, t), () => {
            window.removeEventListener(E, e), window.removeEventListener(D, t)
        }
    }, [I]), (0, G.jsx)(m, {
        open: o,
        onOpenChange: e => {
            e || I(`esc`)
        },
        children: (0, G.jsx)(d, {
            children: (0, G.jsx)(f, {
                className: `kob-wel on`,
                children: (0, G.jsxs)(p, {
                    className: `kob-wel-card`,
                    onOpenAutoFocus: e => {
                        e.preventDefault(), N.current ? .focus()
                    },
                    onCloseAutoFocus: e => {
                        e.preventDefault(), P.current ? .focus()
                    },
                    onPointerDownOutside: e => e.preventDefault(),
                    onInteractOutside: e => e.preventDefault(),
                    children: [(0, G.jsx)(`button`, {
                        className: `kob-wel-x`,
                        type: `button`,
                        onClick: () => I(`close-x`),
                        "aria-label": `Close`,
                        children: `×`
                    }), l === `migrated` ? (0, G.jsx)(J, {
                        firstName: e,
                        ctaRef: N,
                        onCta: () => I(`cta`)
                    }) : (0, G.jsxs)(G.Fragment, {
                        children: [(0, G.jsxs)(`div`, {
                            className: `kob-wel-hero`,
                            children: [(0, G.jsx)(`div`, {
                                className: `kob-wel-ic`,
                                children: `🎉`
                            }), (0, G.jsx)(g, {
                                asChild: !0,
                                children: (0, G.jsx)(`h3`, {
                                    className: `kob-wel-h`,
                                    children: e ? (0, G.jsxs)(G.Fragment, {
                                        children: [`Your workspace is live, `, (0, G.jsx)(`span`, {
                                            id: `kob-wel-name`,
                                            children: e
                                        }), `!`]
                                    }) : `Your workspace is live!`
                                })
                            }), (0, G.jsx)(h, {
                                asChild: !0,
                                children: (0, G.jsxs)(`p`, {
                                    className: `kob-wel-sub`,
                                    children: [`One thing stands between you and your first payroll run: `, (0, G.jsx)(`b`, {
                                        children: `your people`
                                    }), `. Add them and everything else switches on.`]
                                })
                            })]
                        }), (0, G.jsxs)(`div`, {
                            className: `kob-wel-body`,
                            children: [(0, G.jsxs)(`div`, {
                                className: `kob-wel-steps`,
                                children: [(0, G.jsxs)(`div`, {
                                    className: `kob-wel-step now`,
                                    children: [(0, G.jsx)(`div`, {
                                        className: `kob-wel-step-n`,
                                        children: `1`
                                    }), (0, G.jsxs)(`div`, {
                                        children: [(0, G.jsx)(`div`, {
                                            className: `kob-wel-step-t`,
                                            children: `Add employees`
                                        }), (0, G.jsx)(`div`, {
                                            className: `kob-wel-step-d`,
                                            children: `Import or invite`
                                        })]
                                    })]
                                }), (0, G.jsxs)(`div`, {
                                    className: `kob-wel-step`,
                                    children: [(0, G.jsx)(`div`, {
                                        className: `kob-wel-step-n`,
                                        children: `2`
                                    }), (0, G.jsxs)(`div`, {
                                        children: [(0, G.jsx)(`div`, {
                                            className: `kob-wel-step-t`,
                                            children: `Attendance & leave`
                                        }), (0, G.jsx)(`div`, {
                                            className: `kob-wel-step-d`,
                                            children: `Pick a preset`
                                        })]
                                    })]
                                }), (0, G.jsxs)(`div`, {
                                    className: `kob-wel-step`,
                                    children: [(0, G.jsx)(`div`, {
                                        className: `kob-wel-step-n`,
                                        children: `3`
                                    }), (0, G.jsxs)(`div`, {
                                        children: [(0, G.jsx)(`div`, {
                                            className: `kob-wel-step-t`,
                                            children: `Run payroll`
                                        }), (0, G.jsx)(`div`, {
                                            className: `kob-wel-step-d`,
                                            children: `Review & approve`
                                        })]
                                    })]
                                })]
                            }), (0, G.jsxs)(`div`, {
                                className: `kob-wel-why`,
                                children: [(0, G.jsx)(`span`, {
                                    style: {
                                        fontSize: 14,
                                        lineHeight: 1
                                    },
                                    children: `✦`
                                }), (0, G.jsxs)(`span`, {
                                    children: [(0, G.jsx)(`b`, {
                                        children: `Why employees first?`
                                    }), ` Attendance, leave balances and salary structures all hang off your employee list — so this one step unlocks the rest of setup.`]
                                })]
                            }), (0, G.jsxs)(`button`, {
                                ref: N,
                                className: `btn bp kob-wel-cta`,
                                type: `button`,
                                onClick: () => I(`cta`),
                                children: [`Add my employees`, ` `, (0, G.jsx)(`svg`, {
                                    width: `16`,
                                    height: `16`,
                                    viewBox: `0 0 20 20`,
                                    fill: `none`,
                                    stroke: `currentColor`,
                                    strokeWidth: `2`,
                                    "aria-hidden": `true`,
                                    children: (0, G.jsx)(`path`, {
                                        d: `M4 10h11M11 6l4 4-4 4`
                                    })
                                })]
                            }), (0, G.jsx)(`button`, {
                                className: `kob-wel-skip`,
                                type: `button`,
                                onClick: () => I(`explore`),
                                children: `I'll explore first — keep my checklist handy`
                            })]
                        })]
                    })]
                })
            })
        })
    })
}

function J({
    firstName: e,
    ctaRef: t,
    onCta: n
}) {
    let r = l(`search.v2`) ? `⌘K` : `⌘/`;
    return (0, G.jsxs)(G.Fragment, {
        children: [(0, G.jsxs)(`div`, {
            className: `kob-wel-hero`,
            children: [(0, G.jsx)(`div`, {
                className: `kob-wel-ic`,
                children: `✨`
            }), (0, G.jsx)(g, {
                asChild: !0,
                children: (0, G.jsx)(`h3`, {
                    className: `kob-wel-h`,
                    children: e ? (0, G.jsxs)(G.Fragment, {
                        children: [`Welcome to Kredily 3.0, `, (0, G.jsx)(`span`, {
                            id: `kob-wel-name`,
                            children: e
                        }), `!`]
                    }) : `Welcome to Kredily 3.0!`
                })
            }), (0, G.jsx)(h, {
                asChild: !0,
                children: (0, G.jsxs)(`p`, {
                    className: `kob-wel-sub`,
                    children: [`Same Kredily, a `, (0, G.jsx)(`b`, {
                        children: `new way to work`
                    }), `. Here is where things live now.`]
                })
            })]
        }), (0, G.jsxs)(`div`, {
            className: `kob-wel-body`,
            children: [(0, G.jsxs)(`div`, {
                className: `kob-wel-steps`,
                children: [(0, G.jsxs)(`div`, {
                    className: `kob-wel-step`,
                    children: [(0, G.jsx)(`div`, {
                        className: `kob-wel-step-n`,
                        children: `1`
                    }), (0, G.jsxs)(`div`, {
                        children: [(0, G.jsx)(`div`, {
                            className: `kob-wel-step-t`,
                            children: `Your dashboard`
                        }), (0, G.jsx)(`div`, {
                            className: `kob-wel-step-d`,
                            children: `What needs you today`
                        })]
                    })]
                }), (0, G.jsxs)(`div`, {
                    className: `kob-wel-step`,
                    children: [(0, G.jsx)(`div`, {
                        className: `kob-wel-step-n`,
                        children: `2`
                    }), (0, G.jsxs)(`div`, {
                        children: [(0, G.jsx)(`div`, {
                            className: `kob-wel-step-t`,
                            children: `The sidebar`
                        }), (0, G.jsx)(`div`, {
                            className: `kob-wel-step-d`,
                            children: `Every module you use`
                        })]
                    })]
                }), (0, G.jsxs)(`div`, {
                    className: `kob-wel-step`,
                    children: [(0, G.jsx)(`div`, {
                        className: `kob-wel-step-n`,
                        children: `3`
                    }), (0, G.jsxs)(`div`, {
                        children: [(0, G.jsx)(`div`, {
                            className: `kob-wel-step-t`,
                            children: `Search`
                        }), (0, G.jsxs)(`div`, {
                            className: `kob-wel-step-d`,
                            children: [r, ` from any screen`]
                        })]
                    })]
                })]
            }), (0, G.jsxs)(`div`, {
                className: `kob-wel-why`,
                children: [(0, G.jsx)(`span`, {
                    style: {
                        fontSize: 14,
                        lineHeight: 1
                    },
                    children: `✦`
                }), (0, G.jsxs)(`span`, {
                    children: [(0, G.jsx)(`b`, {
                        children: `Looking for something?`
                    }), ` Press `, r, ` from any screen and type what you need.`, K() ? ` Short tours of each screen live under Guide in the top bar.` : ``]
                })]
            }), (0, G.jsxs)(`button`, {
                ref: t,
                className: `btn bp kob-wel-cta`,
                type: `button`,
                onClick: n,
                children: [`Start exploring`, ` `, (0, G.jsx)(`svg`, {
                    width: `16`,
                    height: `16`,
                    viewBox: `0 0 20 20`,
                    fill: `none`,
                    stroke: `currentColor`,
                    strokeWidth: `2`,
                    "aria-hidden": `true`,
                    children: (0, G.jsx)(`path`, {
                        d: `M4 10h11M11 6l4 4-4 4`
                    })
                })]
            })]
        })]
    })
}
var Y = e(i(), 1);

function X({
    left: e,
    top: t,
    onGo: n,
    onSkip: r
}) {
    return (0, Y.createPortal)((0, G.jsxs)(`div`, {
        className: `kob-coach on`,
        id: `kob-coach`,
        role: `dialog`,
        "aria-labelledby": `kob-coach-t`,
        style: {
            left: e,
            top: t
        },
        children: [(0, G.jsx)(`div`, {
            className: `kob-coach-t`,
            id: `kob-coach-t`,
            children: `👋 Start here`
        }), (0, G.jsxs)(`div`, {
            className: `kob-coach-d`,
            id: `kob-coach-d`,
            children: [`Open `, (0, G.jsx)(`b`, {
                children: `Onboarding`
            }), ` to import your existing team from a spreadsheet — or add people one by one.`]
        }), (0, G.jsxs)(`div`, {
            className: `kob-coach-row`,
            children: [(0, G.jsx)(`button`, {
                className: `btn bp bxs`,
                type: `button`,
                onClick: n,
                children: `Take me there`
            }), (0, G.jsx)(`button`, {
                className: `kob-coach-skip`,
                type: `button`,
                onClick: r,
                children: `Got it`
            })]
        })]
    }), document.body)
}
var Z = 1100,
    ee = 450;

function Q() {
    return document.querySelector(`[data-kob="${x}"]`)
}

function $() {
    let e = Q();
    if (!e) return null;
    let t = e.getBoundingClientRect();
    return t.width === 0 ? null : {
        left: t.right + 14,
        top: Math.max(12, t.top - 8)
    }
}

function te({
    enabled: e = !0
}) {
    let {
        user: t
    } = c(), n = r(), i = a({
        select: e => e.location.pathname
    }), {
        coachEligible: o
    } = H({
        enabled: e
    }), s = B(e => e.nonce), [l, u] = (0, y.useState)(null), [d, f] = (0, y.useState)(!1), p = W(d), m = (0, y.useRef)(null), h = (0, y.useRef)(s), g = e && o, _ = (0, y.useRef)({
        active: g,
        pathname: i,
        userId: t ? .id
    });
    _.current = {
        active: g,
        pathname: i,
        userId: t ? .id
    };
    let v = (0, y.useCallback)(() => {
            m.current && = (clearTimeout(m.current), null)
        }, []),
        x = (0, y.useRef)(null);
    x.current = l;
    let C = (0, y.useCallback)(e => {
            x.current && (x.current = null, u(null))
        }, []),
        w = (0, y.useCallback)(() => {
            let {
                active: e,
                pathname: t,
                userId: n
            } = _.current;
            if (!e || !n || t.startsWith(`/onboarding`) || window.innerWidth <= Z || S()) return;
            if (T()) {
                f(!0);
                return
            }
            let r = $();
            if (!r) return;
            let i = j(n);
            !i.ok || i.coach || M(n, `coach`) && u(r)
        }, []);
    (0, y.useEffect)(() => {
        s !== h.current && (h.current = s, v(), m.current = setTimeout(() => {
            m.current = null, w()
        }, ee))
    }, [s, v, w]), (0, y.useEffect)(() => {
        !d || p || (f(!1), w())
    }, [d, p, w]), (0, y.useEffect)(() => {
        v(), f(!1), i.startsWith(`/onboarding`) && C(`route`)
    }, [i, v, C]), (0, y.useEffect)(() => {
        g || (f(!1), C(`auto`))
    }, [g, C]), (0, y.useEffect)(() => {
        x.current && !Q() && C(`auto`)
    }), (0, y.useEffect)(() => {
        let e = () => {
            v(), f(!1), C(`guide`)
        };
        return window.addEventListener(E, e), () => window.removeEventListener(E, e)
    }, [v, C]), (0, y.useEffect)(() => v, [v]);
    let D = l !== null;
    return (0, y.useEffect)(() => {
        if (!D) return;
        let e = () => {
            let e = $();
            !e || window.innerWidth <= Z ? C(`auto`) : u(e)
        };
        return window.addEventListener(`resize`, e), window.addEventListener(`scroll`, e, !0), () => {
            window.removeEventListener(`resize`, e), window.removeEventListener(`scroll`, e, !0)
        }
    }, [D, C]), l ? (0, G.jsx)(X, {
        left: l.left,
        top: l.top,
        onGo: () => {
            C(`cta`), n({
                to: b
            })
        },
        onSkip: () => C(`skip`)
    }) : null
}
export {
    z as a, S as c, U as i, T as l, q as n, R as o, W as r, x as s, te as t
};