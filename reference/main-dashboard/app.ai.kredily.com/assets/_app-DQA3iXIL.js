import {
    i as e
} from "./chunk-aKtaBQYM.js";
import {
    t
} from "./react-DxZHKUKd.js";
import {
    n
} from "./Match-dddoHV7C.js";
import {
    t as r
} from "./link-5quioLes.js";
import {
    t as i
} from "./jsx-runtime-BqYSgJeI.js";
import {
    t as a
} from "./useRouter-CuzZg9k9.js";
import {
    n as o
} from "./useNavigate-BdPvFcYt.js";
import {
    t as s
} from "./react-dom-rMUovVdx.js";
import {
    t as c
} from "./useRouterState-BgxL1LA3.js";
import {
    t as l
} from "./useQuery-DNYBQ5CA.js";
import {
    n as u
} from "./client-CDgxSnfv.js";
import {
    A as d,
    j as f,
    k as p,
    r as m,
    s as h,
    t as g
} from "./useAuth-DkEkuI-s.js";
import {
    n as _
} from "./Toast-3fL0CG5X.js";
import "./ui-DNbO7hJK.js";
import {
    a as v,
    c as y,
    i as b,
    l as x,
    n as S,
    o as C,
    r as ee,
    s as te,
    t as w
} from "./copilot-BGosex1b.js";
import {
    a as T,
    n as E
} from "./flags-cTElMGO7.js";
import "./flags-NQsAO1qb.js";
import {
    t as D
} from "./cn-BtRqtsxU.js";
import {
    a as ne,
    i as O,
    n as k,
    o as re,
    r as A,
    s as j,
    t as M
} from "./dist-CyobRlBJ2.js";
import {
    f as ie,
    s as ae
} from "./schemas-0EXweDvc.js";
import {
    n as oe
} from "./anchors-DJ8cImQy.js";
import {
    B as se,
    C as N,
    D as ce,
    E as le,
    F as P,
    I as F,
    L as ue,
    M as I,
    N as L,
    O as de,
    P as R,
    R as fe,
    S as z,
    T as pe,
    V as B,
    _ as V,
    b as me,
    c as H,
    d as he,
    f as ge,
    g as _e,
    h as ve,
    i as U,
    j as ye,
    k as be,
    l as W,
    m as G,
    n as xe,
    o as Se,
    p as Ce,
    r as we,
    s as Te,
    t as Ee,
    u as De,
    v as Oe,
    w as K,
    x as ke,
    y as Ae,
    z as je
} from "./api-CfVF8bcF.js";
import {
    $i as Me,
    Ci as Ne,
    Dt as Pe,
    Gn as Fe,
    eo as q,
    fo as Ie,
    la as Le,
    mt as Re,
    n as ze,
    po as Be,
    pt as Ve,
    r as He,
    t as Ue,
    ui as We,
    ut as Ge,
    xi as Ke,
    yi as qe
} from "./index-CDYoroAT.js";
import {
    i as Je,
    s as Ye,
    t as Xe
} from "./activation-DwKKCpmM.js";
import {
    k as Ze
} from "./hooks-BR6DqM2E.js";
import {
    n as Qe,
    r as $e
} from "./nudges-P-SJjdr3.js";
import {
    i as et,
    n as tt,
    t as nt
} from "./hooks-TMFbGxt4.js";
import {
    D as J,
    m as rt,
    x as it
} from "./use-run-refresh-C3DTiRFv.js";
import {
    J as at,
    q as ot
} from "./company-draft-sync-BQ6hVzIg.js";
import {
    S as st,
    i as ct,
    m as lt
} from "./payslip-generator-2FNUk3t9.js";
import "./MarketplaceTab-C2N1YTF_.js";
import "./CheckoutTab-C2b6Lqaj.js";
import "./BillingTab-C_kSQXE7.js";
import "./OverviewTab-CTRYOD-p.js";
import "./CartTab-CStw27uS.js";
import "./PlansTab-Ccvp6P_d.js";
import "./SubscriptionShell-Bldtf-MM.js";
import {
    h as ut
} from "./surveys-D9QJmhTk.js";
import {
    n as dt
} from "./legacy-timesheet-e0FOdYZG.js";
import {
    t as ft
} from "./BrandLockup-CkSjPAs3.js";
import {
    t as pt
} from "./useMobileDrawer-DADtX2Ic.js";
import {
    t as mt
} from "./kredily-logo-BeC7yeG8.js";
import {
    t as ht
} from "./guards-CmAE2vYD.js";
var Y = e(t(), 1);

function gt(e, t, n) {
    let r = J(e => e.open),
        i = J(e => e.placementChoice),
        a = J(e => e.dockWidth),
        o = J(e => e.setNarrow),
        s = J(e => e.setOpen);
    (0, Y.useEffect)(() => {
        o(t)
    }, [t, o]);
    let c = n && r && y({
        narrow: t,
        placementChoice: i
    }, e) === `dock`;
    return (0, Y.useEffect)(() => {
        if (!c) return;
        document.body.classList.add(`kai-dock`);
        let e = () => {
            let e = it(a, window.innerWidth);
            document.documentElement.style.setProperty(`--kai-dock`, `${e}px`), document.body.classList.toggle(`kai-dock-wide`, e >= 640);
            let t = document.getElementById(`topbar`) ? .getBoundingClientRect().bottom;
            t && document.documentElement.style.setProperty(`--kai-dock-top`, `${Math.round(t)}px`)
        };
        e(), window.addEventListener(`resize`, e);
        let t = document.getElementById(`main`),
            n = t ? new MutationObserver(e) : null;
        return t && n && n.observe(t, {
            childList: !0
        }), () => {
            window.removeEventListener(`resize`, e), n ? .disconnect(), document.body.classList.remove(`kai-dock`, `kai-dock-wide`), document.documentElement.style.removeProperty(`--kai-dock`), document.documentElement.style.removeProperty(`--kai-dock-top`)
        }
    }, [c, a]), (0, Y.useEffect)(() => {
        !n || t || i !== null || te(e) && !J.getState().open && s(!0)
    }, [e, t, n, i, s]), c
}
var X = i(),
    _t = [{
        label: `Dashboard`,
        href: `/dashboard`,
        icon: `🏠`
    }, {
        label: `Attendance`,
        href: `/attendance`,
        icon: `🕑`
    }, {
        label: `Leave`,
        href: `/leave`,
        icon: `🏖`
    }, {
        label: `Payroll`,
        href: `/payroll`,
        icon: `💰`
    }, {
        label: `People`,
        href: `/directory`,
        icon: `👥`
    }, {
        label: `Reports`,
        href: `/reports`,
        icon: `📊`
    }, {
        label: `Settings`,
        href: `/settings`,
        icon: `⚙️`
    }];

function vt(e) {
    return l({
        queryKey: [`employee-search`],
        queryFn: async () => (await u(`/kapi/v1/company/dashboard/employee-search/`)).data.employee_list,
        enabled: e,
        staleTime: 5 * 6e4
    })
}

function yt(e, t) {
    let [n, r] = (0, Y.useState)(null), [i, a] = (0, Y.useState)(!1), o = (0, Y.useRef)(null);
    return (0, Y.useEffect)(() => {
        if (!e) return;
        let n = t.trim();
        if (n.length < 2) {
            o.current ? .abort(), r(null), a(!1);
            return
        }
        a(!0), o.current ? .abort();
        let i = setTimeout(() => {
            o.current ? .abort();
            let e = new AbortController;
            o.current = e, u(`/kapi/v1/search/?q=${encodeURIComponent(n)}`, {
                signal: e.signal
            }).then(t => {
                e.signal.aborted || (r(t.data), a(!1))
            }).catch(() => {
                e.signal.aborted || (r(null), a(!1))
            })
        }, 200);
        return () => {
            clearTimeout(i), o.current ? .abort()
        }
    }, [e, t]), {
        data: n,
        loading: i,
        setData: r
    }
}

function bt(e) {
    let t = o();
    return (0, Y.useCallback)(n => {
        e(!1);
        let [r, i] = n.split(`?`);
        t({
            to: r,
            search: i ? Object.fromEntries(new URLSearchParams(i).entries()) : void 0
        })
    }, [t, e])
}

function xt() {
    let e = T(`guide.v1`),
        t = le((0, Y.useContext)(m) ? .user ? ? null);
    return !e || !t ? [] : be(t)
}
var St = e => `Take a tour: ${e.t}`;

function Ct(e) {
    return (0, Y.useCallback)(t => {
        e(!1), setTimeout(() => xe(t, `palette`), 0)
    }, [e])
}

function wt({
    tour: e,
    onTake: t
}) {
    return (0, X.jsxs)(q.Item, {
        value: `tour ${e.id} ${St(e)}`,
        onSelect: () => t(e.id),
        className: `cmdk-item`,
        children: [(0, X.jsx)(`span`, {
            className: `cmdk-item-icon`,
            children: `▶`
        }), (0, X.jsx)(`span`, {
            style: {
                minWidth: 0,
                overflow: `hidden`,
                textOverflow: `ellipsis`
            },
            children: St(e)
        }), (0, X.jsx)(`span`, {
            className: `cmdk-item-meta`,
            children: e.mins
        })]
    })
}

function Tt({
    open: e,
    onOpenChange: t
}) {
    return T(`search.v2`) ? (0, X.jsx)(jt, {
        open: e,
        onOpenChange: t
    }) : (0, X.jsx)(Mt, {
        open: e,
        onOpenChange: t
    })
}
var Et = [{
        icon: `🏖`,
        label: `Pending leave approvals`,
        route: `/leave`,
        hint: `Leave`
    }, {
        icon: `💳`,
        label: `Expense claims to review`,
        route: `/expense`,
        hint: `Expense`
    }, {
        icon: `🕑`,
        label: `Who's on leave today`,
        route: `/attendance`,
        hint: `Attendance`
    }, {
        icon: `💰`,
        label: `My latest payslip`,
        route: `/payroll`,
        hint: `Payroll`
    }, {
        icon: `👥`,
        label: `Add a new employee`,
        route: `/directory`,
        hint: `People`
    }, {
        icon: `⚠️`,
        label: `Employees at attrition risk`,
        route: `/directory`,
        hint: `Insights`
    }],
    Dt = `kredily-search-recent`;

function Ot() {
    try {
        let e = JSON.parse(localStorage.getItem(Dt) || `[]`);
        return Array.isArray(e) ? e.slice(0, 5) : []
    } catch {
        return []
    }
}

function kt(e) {
    let t = Ot().filter(t => t.toLowerCase() !== e.toLowerCase());
    localStorage.setItem(Dt, JSON.stringify([e, ...t].slice(0, 5)))
}

function At(e) {
    return Pe(e || ``)
}

function jt({
    open: e,
    onOpenChange: t
}) {
    let n = T(`search.ai`),
        [r, i] = (0, Y.useState)(``),
        {
            data: a,
            loading: o
        } = yt(e, r),
        [s, c] = (0, Y.useState)(null),
        [l, d] = (0, Y.useState)(!1),
        f = (0, Y.useRef)(null),
        [p, m] = (0, Y.useState)(Ot),
        h = bt(t),
        g = xt(),
        _ = Ct(t);
    (0, Y.useEffect)(() => {
        e ? m(Ot()) : i(``)
    }, [e]), (0, Y.useEffect)(() => {
        f.current ? .abort(), d(!1), c(null)
    }, [e, r]);
    let v = r.trim(),
        y = async e => {
            let t = e.trim();
            if (t.length < 2) return;
            f.current ? .abort();
            let n = new AbortController;
            f.current = n, d(!0);
            try {
                let e = await u(`/kapi/v1/wi/ask/`, {
                    method: `POST`,
                    body: JSON.stringify({
                        question: t,
                        mode: `normal`
                    }),
                    signal: n.signal
                });
                if (n.signal.aborted) return;
                let r = e.data ? ? {};
                c({
                    q: r.q ? ? t,
                    narr: r.narr ? ? ``,
                    stats: Array.isArray(r.stats) ? r.stats : [],
                    followText: Array.isArray(r.followText) ? r.followText : []
                }), kt(t), m(Ot())
            } catch {} finally {
                n.signal.aborted || d(!1)
            }
        },
        b = a ? .groups ? ? [],
        x = v.length >= 2 ? Et.filter(e => e.label.toLowerCase().includes(v.toLowerCase())) : [],
        S = v.length >= 2 ? g.filter(e => `${St(e)} ${e.d}`.toLowerCase().includes(v.toLowerCase())) : [],
        C = v.length >= 2 && !o && !l && !s && !a ? .intent && b.length === 0;
    return (0, X.jsxs)(q.Dialog, {
        open: e,
        onOpenChange: t,
        label: `Global search`,
        className: `cmdk-dialog cmdk-spotlight`,
        shouldFilter: !1,
        children: [(0, X.jsxs)(`div`, {
            className: `cmdk-header`,
            children: [(0, X.jsx)(`span`, {
                className: `cmdk-spark`,
                "aria-hidden": `true`,
                children: `✦`
            }), (0, X.jsx)(q.Input, {
                value: r,
                onValueChange: i,
                placeholder: `Ask anything, or search people, leave, claims…`,
                className: `cmdk-input`
            }), (0, X.jsx)(`kbd`, {
                children: `⌘K`
            })]
        }), (0, X.jsxs)(q.List, {
            className: `cmdk-list`,
            children: [v.length < 2 && (0, X.jsxs)(X.Fragment, {
                children: [(0, X.jsx)(q.Group, {
                    heading: `Try asking`,
                    className: `cmdk-group`,
                    children: Et.map(e => (0, X.jsxs)(q.Item, {
                        value: `sug ${e.label}`,
                        onSelect: () => h(e.route),
                        className: `cmdk-item`,
                        children: [(0, X.jsx)(`span`, {
                            className: `cmdk-item-icon`,
                            children: e.icon
                        }), (0, X.jsx)(`span`, {
                            children: e.label
                        }), (0, X.jsx)(`span`, {
                            className: `cmdk-item-meta`,
                            children: e.hint
                        })]
                    }, e.label))
                }), p.length > 0 && (0, X.jsx)(q.Group, {
                    heading: `Recent`,
                    className: `cmdk-group`,
                    children: p.map(e => (0, X.jsxs)(q.Item, {
                        value: `recent ${e}`,
                        onSelect: () => i(e),
                        className: `cmdk-item`,
                        children: [(0, X.jsx)(`span`, {
                            className: `cmdk-item-icon`,
                            children: `↩`
                        }), (0, X.jsx)(`span`, {
                            style: {
                                minWidth: 0,
                                overflow: `hidden`,
                                textOverflow: `ellipsis`
                            },
                            children: e
                        })]
                    }, e))
                }), g.length > 0 && (0, X.jsx)(q.Group, {
                    heading: `Tours`,
                    className: `cmdk-group`,
                    children: g.map(e => (0, X.jsx)(wt, {
                        tour: e,
                        onTake: _
                    }, e.id))
                })]
            }), l && (0, X.jsxs)(`div`, {
                className: `cmdk-answer cmdk-answer-loading`,
                "data-testid": `ask-loading`,
                children: [(0, X.jsx)(`span`, {
                    className: `cmdk-spark`,
                    children: `✦`
                }), ` Copilot is thinking…`]
            }), s && !l && (0, X.jsxs)(`div`, {
                className: `cmdk-answer`,
                "data-testid": `copilot-answer`,
                children: [(0, X.jsxs)(`div`, {
                    className: `cmdk-answer-head`,
                    children: [(0, X.jsx)(`span`, {
                        className: `cmdk-spark`,
                        children: `✦`
                    }), ` Copilot`, (0, X.jsx)(`span`, {
                        className: `cmdk-answer-model`,
                        children: `Sonnet`
                    })]
                }), (0, X.jsx)(`div`, {
                    className: `cmdk-answer-narr`,
                    dangerouslySetInnerHTML: {
                        __html: At(s.narr)
                    }
                }), s.stats.length > 0 && (0, X.jsx)(`div`, {
                    className: `cmdk-answer-stats`,
                    children: s.stats.map((e, t) => (0, X.jsxs)(`span`, {
                        className: `cmdk-a-stat ${e.c}`,
                        children: [(0, X.jsx)(`b`, {
                            children: e.v
                        }), ` `, e.l]
                    }, t))
                }), s.followText.length > 0 && (0, X.jsx)(`div`, {
                    className: `cmdk-answer-follow`,
                    children: s.followText.map(e => (0, X.jsx)(`button`, {
                        type: `button`,
                        className: `cmdk-a-chip`,
                        onClick: () => void y(e),
                        children: e
                    }, e))
                })]
            }), v.length >= 2 && n && !l && (0, X.jsx)(q.Group, {
                heading: `Ask Copilot`,
                className: `cmdk-group`,
                children: (0, X.jsxs)(q.Item, {
                    value: `ask-ai`,
                    onSelect: () => void y(v),
                    className: `cmdk-item cmdk-ask`,
                    "data-testid": `ask-copilot`,
                    children: [(0, X.jsx)(`span`, {
                        className: `cmdk-item-icon cmdk-item-icon-ai`,
                        children: `✦`
                    }), (0, X.jsxs)(`span`, {
                        style: {
                            minWidth: 0,
                            overflow: `hidden`,
                            textOverflow: `ellipsis`
                        },
                        children: [`Ask Copilot: “`, v, `”`]
                    }), (0, X.jsx)(`span`, {
                        className: `cmdk-item-meta`,
                        children: `Enter ↵`
                    })]
                })
            }), o && !l && (0, X.jsx)(`div`, {
                className: `cmdk-empty`,
                children: `Searching…`
            }), C && x.length === 0 && S.length === 0 && (0, X.jsxs)(`div`, {
                className: `cmdk-empty`,
                children: [`No results for “`, v, `”. Press Enter to ask Copilot.`]
            }), a ? .intent && (0, X.jsx)(q.Group, {
                heading: `Jump to`,
                className: `cmdk-group`,
                children: (0, X.jsxs)(q.Item, {
                    value: `intent ${a.intent.label}`,
                    onSelect: () => a.intent && h(a.intent.route),
                    className: `cmdk-item`,
                    "data-testid": `intent-row`,
                    children: [(0, X.jsx)(`span`, {
                        className: `cmdk-item-icon`,
                        children: `→`
                    }), (0, X.jsx)(`span`, {
                        children: a.intent.label
                    }), (0, X.jsx)(`span`, {
                        className: `cmdk-item-meta`,
                        children: a.intent.count
                    })]
                })
            }), b.map(e => (0, X.jsxs)(q.Group, {
                heading: e.label,
                className: `cmdk-group`,
                children: [e.items.map(t => (0, X.jsxs)(q.Item, {
                    value: `${e.type} ${t.id} ${t.title}`,
                    onSelect: () => h(t.route),
                    className: `cmdk-item`,
                    children: [(0, X.jsx)(`span`, {
                        className: `cmdk-item-icon`,
                        children: t.icon
                    }), (0, X.jsx)(`span`, {
                        style: {
                            minWidth: 0,
                            overflow: `hidden`,
                            textOverflow: `ellipsis`
                        },
                        children: t.title
                    }), (0, X.jsx)(`span`, {
                        className: `cmdk-item-meta`,
                        children: t.subtitle
                    })]
                }, `${t.type}-${t.id}`)), e.has_more && (0, X.jsxs)(q.Item, {
                    value: `${e.type} see-all`,
                    onSelect: () => h(e.items[0] ? .route.split(`?`)[0] ? ? `/dashboard`),
                    className: `cmdk-item cmdk-item-more`,
                    children: [(0, X.jsx)(`span`, {
                        className: `cmdk-item-icon`,
                        children: `…`
                    }), `See all in `, e.label, ` →`]
                })]
            }, e.type)), b.length === 0 && !a ? .intent && x.length > 0 && (0, X.jsx)(q.Group, {
                heading: `Suggestions`,
                className: `cmdk-group`,
                children: x.map(e => (0, X.jsxs)(q.Item, {
                    value: `sugm ${e.label}`,
                    onSelect: () => h(e.route),
                    className: `cmdk-item`,
                    children: [(0, X.jsx)(`span`, {
                        className: `cmdk-item-icon`,
                        children: e.icon
                    }), (0, X.jsx)(`span`, {
                        children: e.label
                    }), (0, X.jsx)(`span`, {
                        className: `cmdk-item-meta`,
                        children: e.hint
                    })]
                }, e.label))
            }), S.length > 0 && (0, X.jsx)(q.Group, {
                heading: `Tours`,
                className: `cmdk-group`,
                children: S.map(e => (0, X.jsx)(wt, {
                    tour: e,
                    onTake: _
                }, e.id))
            })]
        })]
    })
}

function Mt({
    open: e,
    onOpenChange: t
}) {
    let n = o(),
        r = vt(e),
        {
            user: i
        } = g(),
        a = _t.filter(e => e.href !== `/settings` || i ? .isSettingsAdmin),
        s = xt(),
        c = Ct(t),
        l = e => {
            t(!1), n({
                to: e
            })
        };
    return (0, X.jsxs)(q.Dialog, {
        open: e,
        onOpenChange: t,
        label: `Global search`,
        className: `cmdk-dialog`,
        children: [(0, X.jsxs)(`div`, {
            className: `cmdk-header`,
            children: [(0, X.jsxs)(`svg`, {
                viewBox: `0 0 16 16`,
                fill: `none`,
                stroke: `currentColor`,
                strokeWidth: `2`,
                "aria-hidden": `true`,
                children: [(0, X.jsx)(`circle`, {
                    cx: `6.5`,
                    cy: `6.5`,
                    r: `5`
                }), (0, X.jsx)(`path`, {
                    d: `M11 11l3 3`
                })]
            }), (0, X.jsx)(q.Input, {
                placeholder: `Search employees, payslips…`,
                className: `cmdk-input`
            }), (0, X.jsx)(`kbd`, {
                children: `⌘/`
            })]
        }), (0, X.jsxs)(q.List, {
            className: `cmdk-list`,
            children: [(0, X.jsx)(q.Empty, {
                className: `cmdk-empty`,
                children: `No results found.`
            }), (0, X.jsx)(q.Group, {
                heading: `Pages`,
                className: `cmdk-group`,
                children: a.map(e => (0, X.jsxs)(q.Item, {
                    value: `page ${e.label}`,
                    onSelect: () => l(e.href),
                    className: `cmdk-item`,
                    children: [(0, X.jsx)(`span`, {
                        className: `cmdk-item-icon`,
                        children: e.icon
                    }), e.label]
                }, e.href))
            }), (0, X.jsxs)(q.Group, {
                heading: `Employees`,
                className: `cmdk-group`,
                children: [(r.data ? ? []).map(e => (0, X.jsxs)(q.Item, {
                    value: `${e.full_name} ${e.official_email} ${e.employee_number}`,
                    onSelect: () => {
                        t(!1), n({
                            to: `/directory`,
                            search: {
                                q: e.full_name
                            }
                        })
                    },
                    className: `cmdk-item`,
                    children: [(0, X.jsx)(`span`, {
                        className: `cmdk-item-icon cmdk-item-avatar`,
                        children: (e.full_name || `?`)[0].toUpperCase()
                    }), (0, X.jsx)(`span`, {
                        style: {
                            minWidth: 0,
                            overflow: `hidden`,
                            textOverflow: `ellipsis`
                        },
                        children: e.full_name
                    }), (0, X.jsx)(`span`, {
                        className: `cmdk-item-meta`,
                        children: e.designation || e.department || e.employee_number
                    })]
                }, e.uu)), r.isLoading && (0, X.jsx)(`div`, {
                    className: `cmdk-empty`,
                    children: `Loading employees…`
                })]
            }), s.length > 0 && (0, X.jsx)(q.Group, {
                heading: `Tours`,
                className: `cmdk-group`,
                children: s.map(e => (0, X.jsx)(wt, {
                    tour: e,
                    onTake: c
                }, e.id))
            })]
        })]
    })
}

function Nt(e) {
    (0, Y.useEffect)(() => {
        let t = t => {
            let n = t.key === `/`,
                r = (t.key === `k` || t.key === `K`) && E(`search.v2`);
            (n || r) && (t.metaKey || t.ctrlKey) && (t.preventDefault(), e(e => !e))
        };
        return document.addEventListener(`keydown`, t), () => document.removeEventListener(`keydown`, t)
    }, [e])
}

function Pt() {
    let [e, t] = (0, Y.useState)(!1);
    return Nt(t), {
        open: e,
        setOpen: t
    }
}
var Ft = {
    tours: [],
    videos: [],
    news: [],
    total: 0
};

function It(e) {
    return e.trim().toLowerCase().split(/\s+/).filter(e => e.length > 1)
}

function Lt(e) {
    return I.filter(t => me(t.role, e, `tour` in t.try ? t.try.tour : void 0))
}

function Rt(e) {
    return Lt(e).reduce((e, t) => e === null || t.date > e ? t.date : e, null)
}

function zt(e, t) {
    return Lt(e).filter(e => !t || e.date > t).length
}

function Bt(e, t) {
    let n = It(e);
    if (!n.length || !t) return Ft;
    let r = e => {
            let t = e.toLowerCase();
            return n.filter(e => t.includes(e)).length
        },
        i = be(t).map(e => ({
            T: e,
            s: r(`${e.t} ${e.d}`) * 2 + r(e.steps.map(e => `${e.t} ${e.b}`).join(` `))
        })).filter(e => e.s >= 1).sort((e, t) => t.s - e.s).map(e => e.T),
        a = L.filter(e => R(e) && ce(e, t) && r(`${e.t} ${e.d}`) > 0),
        o = Lt(t).filter(e => r(`${e.t} ${e.b}`) > 0);
    return {
        tours: i,
        videos: a,
        news: o,
        total: i.length + a.length + o.length
    }
}

function Vt() {
    return T(`guide.v1`) ? (0, X.jsx)(Ht, {}) : null
}

function Ht() {
    let e = W(e => e.center.open),
        t = De();
    return (0, X.jsxs)(`button`, {
        type: `button`,
        className: [`t-icon-btn`, W(e => zt(t, e.seen_news_at) > 0) && `has-new`, e && `on`].filter(Boolean).join(` `),
        id: `gdBtn`,
        title: `Guide — tours, videos and help`,
        "aria-label": `Guide`,
        "aria-haspopup": `dialog`,
        "aria-expanded": e,
        ...oe(`shell.guide`),
        onClick: e => {
            e.stopPropagation();
            let t = W.getState();
            t.center.open ? t.closeCenter() : t.openCenter(void 0, `topbar`)
        },
        children: [(0, X.jsxs)(`svg`, {
            width: `16`,
            height: `16`,
            viewBox: `0 0 20 20`,
            fill: `none`,
            stroke: `currentColor`,
            strokeWidth: `1.7`,
            strokeLinecap: `round`,
            strokeLinejoin: `round`,
            "aria-hidden": `true`,
            children: [(0, X.jsx)(`path`, {
                d: `M10 3.5 1.8 7.6 10 11.7l8.2-4.1L10 3.5z`
            }), (0, X.jsx)(`path`, {
                d: `M5 9.4v4c0 1.2 2.2 2.6 5 2.6s5-1.4 5-2.6v-4`
            }), (0, X.jsx)(`path`, {
                d: `M18.2 7.6v4.6`
            })]
        }), (0, X.jsx)(`span`, {
            className: `gd-dot`
        })]
    })
}
var Ut = `guide`,
    Wt = `guide_from`,
    Gt = new Set([`kai`]),
    Kt = e => new URLSearchParams(e.startsWith(`?`) ? e : `?${e.split(`?`).pop()??``}`);

function qt(e) {
    try {
        let t = Kt(e).get(Ut);
        return t && t.length <= 64 ? t : null
    } catch {
        return null
    }
}

function Jt(e) {
    let t = qt(e);
    if (!t) return null;
    let n = `link`;
    try {
        let t = Kt(e).get(Wt);
        t && Gt.has(t) && (n = t)
    } catch {}
    return {
        id: t,
        from: n
    }
}

function Yt(e) {
    let t = new URLSearchParams(e.startsWith(`?`) ? e : `?${e}`);
    t.delete(Ut), t.delete(Wt);
    let n = t.toString();
    return n ? `?${n}` : ``
}
var Xt = `/kapi/v1/guide/state/`,
    Zt = 1e3,
    Qt = 60 * 1024,
    $t = e => ({
        done: e.done,
        progress: e.progress,
        left: e.left,
        dismissed: e.dismissed,
        seen_hotspots: e.seen_hotspots,
        seen_news_at: e.seen_news_at,
        intro_views: e.intro_views
    }),
    en = (e, t) => e.done === t.done && e.progress === t.progress && e.left === t.left && e.dismissed === t.dismissed && e.seen_hotspots === t.seen_hotspots && e.seen_news_at === t.seen_news_at && e.intro_views === t.intro_views,
    tn = ie({
        exists: ae(),
        data: he
    });
async function nn() {
    let e = await u(Xt),
        t = tn.safeParse(e ? .data);
    if (!t.success) throw Error(`guide state: unexpected shape`);
    return t.data
}

function rn(e, t = !1) {
    let n = JSON.stringify(e);
    t && n.length > Qt || u(Xt, {
        method: `PUT`,
        body: n,
        ...t ? {
            keepalive: !0
        } : {}
    }).catch(() => void 0)
}

function an(e) {
    let t = Ce(e),
        n = l({
            queryKey: [`guide`, `state`, e],
            queryFn: nn,
            retry: !1,
            gcTime: 0,
            staleTime: 1 / 0,
            refetchOnWindowFocus: !1,
            refetchOnReconnect: !1
        }),
        r = (0, Y.useRef)({
            settled: !1,
            ready: !1,
            hydrating: !1,
            last: ``
        }),
        i = (0, Y.useRef)(null),
        a = (0, Y.useRef)(null);
    (0, Y.useEffect)(() => {
        let e = r.current;
        if (e.settled || n.status === `pending`) return;
        e.settled = !0;
        let i = W.getState();
        if (n.status === `error` || !n.data || i.userKey !== t) {
            i.markSynced();
            return
        }
        let {
            exists: a,
            data: o
        } = n.data;
        e.hydrating = !0;
        let s = i.hydrate(o, a);
        if (e.hydrating = !1, !s) {
            i.markSynced();
            return
        }
        e.ready = !0, e.last = ge(o), ge(s) !== e.last && (e.last = ge(s), rn(s))
    }, [n.status, n.data, t]), (0, Y.useEffect)(() => {
        let e = r.current,
            n = n => {
                a.current && = (clearTimeout(a.current), null);
                let r = i.current;
                if (i.current = null, !r || r.key !== t) return;
                let o = ge(r.body);
                o !== e.last && (e.last = o, rn(r.body, n))
            },
            o = W.subscribe((r, o) => {
                !e.ready || e.hydrating || r.userKey !== t || en($t(r), $t(o)) || (i.current = {
                    key: t,
                    body: $t(r)
                }, a.current && clearTimeout(a.current), a.current = setTimeout(() => n(!1), Zt))
            }),
            s = () => {
                i.current && n(!0)
            };
        return window.addEventListener(`pagehide`, s), () => {
            window.removeEventListener(`pagehide`, s), o(), a.current && clearTimeout(a.current), a.current = null, i.current = null
        }
    }, [t])
}
var on = `/kapi/v1/guide/events/`,
    sn = 5e3,
    cn = 30 * 1024;

function ln(e) {
    let t = {};
    for (let [n, r] of Object.entries(e.data ? ? {})) n !== `q` && (typeof r == `string` && r !== `` || typeof r == `boolean` || typeof r == `number` && Number.isFinite(r)) && (t[n] = r);
    return {
        ev: e.ev,
        data: t,
        t: e.t
    }
}

function un(e) {
    let t = [],
        n = [],
        r = 0;
    for (let i of e) {
        let e = JSON.stringify(i).length + 1;
        e > cn || ((n.length === 50 || r + e > cn) && (t.push(n), n = [], r = 0), n.push(i), r += e)
    }
    return n.length && t.push(n), t
}

function dn() {
    let e = [],
        t = (t = !1) => {
            if (!e.length) return;
            let n = e;
            e = [];
            for (let e of un(n)) u(on, {
                method: `POST`,
                body: JSON.stringify({
                    events: e
                }),
                ...t ? {
                    keepalive: !0
                } : {}
            }).catch(() => void 0)
        };
    Oe(n => {
        e.push(ln(n)), e.length >= 50 && t()
    });
    let n = setInterval(() => t(), sn),
        r = () => t(!0);
    return window.addEventListener(`pagehide`, r), () => {
        Oe(null), clearInterval(n), window.removeEventListener(`pagehide`, r), t(!0)
    }
}
var fn = `/ai-copilot/asking-the-copilot-and-privacy.html,/ai-copilot/what-it-can-do.html,/assets/my-assets-employee.html,/attendance/clock-in-not-working.html,/attendance/face-clock-in-troubleshooting.html,/attendance/overtime-and-comp-off.html,/attendance/regularize-attendance.html,/bgv/complete-your-verification.html,/documents/upload-and-verify-documents.html,/employee/complete-your-joining-journey.html,/employee/update-profile-and-bank-details.html,/exit/handovers-and-clearances-waiting-on-you.html,/exit/how-offboarding-works.html,/exit/resign-track-and-withdraw.html,/expense/submit-a-claim.html,/expense/track-claim-status.html,/holiday/holiday-list.html,/holiday/my-calendar-and-my-holidays.html,/idstudio/view-flip-and-share-your-cards.html,/insurance/my-insurance.html,/learn/take-a-course-and-get-a-certificate.html,/learn/your-learning-home.html,/leave/apply-for-leave.html,/leave/holidays-and-holiday-list.html,/loans/apply-for-a-loan.html,/loans/my-loans-and-statements.html,/login/login-and-access.html,/mobile-app/cant-clock-in-on-the-app.html,/mobile-app/clock-in-on-mobile.html,/mobile-app/delete-your-account.html,/mobile-app/expense-claims-on-mobile.html,/mobile-app/find-a-colleague-and-check-your-profile.html,/mobile-app/holidays-and-id-card-on-mobile.html,/mobile-app/install-and-login.html,/mobile-app/leave-and-payslip-on-mobile.html,/mobile-app/live-tracking-on-mobile.html,/mobile-app/location-and-background-tracking.html,/mobile-app/notifications.html,/mobile-app/payslip-and-salary-on-mobile.html,/mobile-app/see-attendance-and-request-regularization.html,/mobile-app/timesheet-on-mobile.html,/notifications/bell-and-notification-centre.html,/payroll/download-payslip.html,/payroll/tax-declaration-and-regime.html,/peoplexp/give-and-receive-recognition.html,/peoplexp/leaderboard-and-daily-pulse.html,/peoplexp/points-wallet-and-reward-store.html,/peoplexp/social-feed-and-announcements.html,/peoplexp/what-is-peoplexp.html,/performance/360-feedback.html,/performance/goals-and-okrs.html,/performance/self-and-manager-review.html,/statutory/tds-and-form-16.html,/timesheet/log-time-and-submit-your-week.html`.split(`,`),
    pn = [...fn, `/assets/team-assets-manager.html`, `/exit/review-and-approve-a-resignation.html`, `/expense/approve-or-reject-claims.html`, `/holiday/team-calendar-and-coverage.html`, `/learn/team-learning-and-skill-gaps.html`, `/mobile-app/approve-requests-on-mobile.html`, `/peoplexp/engagement-and-culture-insights.html`, `/peoplexp/manage-badges-and-approvals.html`, `/recruitment/hiring-for-managers.html`, `/timesheet/approve-time-logs.html`],
    mn = new Set(fn),
    hn = new Set(pn);

function gn(e, t) {
    return fe(`admin`, t.role) ? !0 : (t.role === `manager` ? hn : mn).has(e)
}
var _n = [`onboarding`, `journey`];

function vn(e) {
    return l({
        queryKey: _n,
        queryFn: () => Ze(`/journey`),
        staleTime: 6e4,
        enabled: e
    })
}

function yn({
    tour: e,
    from: t = `center`
}) {
    let n = W(t => t.done.includes(e.id)),
        r = W(t => t.left && t.left.id === e.id ? t.left.idx : null),
        i = r !== null,
        a = null;
    return n ? a = (0, X.jsx)(`span`, {
        className: `gd-pill ok`,
        children: `✓ Done`
    }) : i && (a = (0, X.jsxs)(`span`, {
        className: `gd-pill amber`,
        children: [`Step `, r + 1, ` of `, e.steps.length]
    })), (0, X.jsxs)(`button`, {
        type: `button`,
        className: `gd-row${n?` done`:``}`,
        onClick: () => W.getState().start(e.id, t, i ? r : void 0),
        children: [(0, X.jsx)(`span`, {
            className: `gd-row-ic`,
            "aria-hidden": `true`,
            children: n ? `✓` : `▶`
        }), (0, X.jsxs)(`span`, {
            className: `gd-row-tx`,
            children: [(0, X.jsx)(`span`, {
                className: `gd-row-t`,
                children: e.t
            }), (0, X.jsx)(`br`, {}), (0, X.jsx)(`span`, {
                className: `gd-row-d`,
                children: e.d
            })]
        }), (0, X.jsxs)(`span`, {
            className: `gd-row-m`,
            children: [(0, X.jsxs)(`span`, {
                children: [e.steps.length, ` steps · `, e.mins]
            }), a]
        })]
    })
}

function bn() {
    return (0, X.jsx)(`div`, {
        className: `gd-none`,
        children: (0, X.jsx)(`b`, {
            children: `Nothing here yet`
        })
    })
}
var xn = [{
    key: `start`,
    label: `Start here`
}, {
    key: `setup`,
    label: `Set up`
}, {
    key: `daily`,
    label: `Day to day`
}];

function Sn({
    viewer: e
}) {
    let t = be(e);
    return t.length ? (0, X.jsx)(X.Fragment, {
        children: xn.map(({
            key: e,
            label: n
        }) => {
            let r = t.filter(t => t.group === e);
            return r.length ? (0, X.jsxs)(`div`, {
                className: `gd-sec`,
                children: [(0, X.jsx)(`div`, {
                    className: `gd-sec-h`,
                    children: n
                }), r.map(e => (0, X.jsx)(yn, {
                    tour: e
                }, e.id))]
            }, e) : null
        })
    }) : (0, X.jsx)(bn, {})
}

function Cn(e) {
    return new Date(`${e}T00:00:00`).toLocaleDateString(`en-IN`, {
        day: `numeric`,
        month: `short`,
        year: `numeric`
    })
}

function wn({
    n: e,
    seenAt: t
}) {
    let n = o(),
        r = !t || e.date > t,
        i = e.try,
        a = null;
    return a = `tour` in i ? (0, X.jsx)(`button`, {
        type: `button`,
        className: `gd-mini pri`,
        onClick: () => W.getState().start(i.tour, `news`),
        children: `▶ Try it`
    }) : `go` in i ? (0, X.jsx)(`button`, {
        type: `button`,
        className: `gd-mini`,
        onClick: () => {
            W.getState().closeCenter(), n({
                to: i.go
            })
        },
        children: `Open it →`
    }) : (0, X.jsx)(`button`, {
        type: `button`,
        className: `gd-mini`,
        onClick: () => {
            let e = W.getState();
            e.setQuery(``), e.setTab(i.center)
        },
        children: `Open it →`
    }), (0, X.jsxs)(`div`, {
        className: `gd-news${r?` unseen`:``}`,
        children: [(0, X.jsxs)(`div`, {
            className: `gd-news-top`,
            children: [(0, X.jsx)(`span`, {
                className: `gd-pill${e.tag===`New`?``:` ok`}`,
                children: e.tag
            }), (0, X.jsx)(`span`, {
                className: `gd-news-date`,
                children: Cn(e.date)
            })]
        }), (0, X.jsx)(`div`, {
            className: `gd-news-t`,
            children: e.t
        }), (0, X.jsx)(`div`, {
            className: `gd-news-b`,
            children: e.b
        }), a]
    })
}

function Tn({
    viewer: e
}) {
    let [t] = (0, Y.useState)(() => W.getState().seen_news_at), n = Lt(e);
    return (0, Y.useEffect)(() => {
        let t = Rt(e);
        t && W.getState().markNewsSeen(t)
    }, [e]), n.length ? (0, X.jsx)(X.Fragment, {
        children: n.map(e => (0, X.jsx)(wn, {
            n: e,
            seenAt: t
        }, e.id))
    }) : (0, X.jsx)(bn, {})
}

function En({
    v: e,
    from: t = `center`
}) {
    return (0, X.jsxs)(`button`, {
        type: `button`,
        className: `gd-row`,
        onClick: () => W.getState().openVideo(e.id, t),
        children: [(0, X.jsx)(`span`, {
            className: `gd-row-ic`,
            "aria-hidden": `true`,
            children: `🎬`
        }), (0, X.jsxs)(`span`, {
            className: `gd-row-tx`,
            children: [(0, X.jsx)(`span`, {
                className: `gd-row-t`,
                children: e.t
            }), (0, X.jsx)(`br`, {}), (0, X.jsx)(`span`, {
                className: `gd-row-d`,
                children: e.d
            })]
        }), (0, X.jsx)(`span`, {
            className: `gd-row-m`,
            children: (0, X.jsx)(`span`, {
                children: e.dur ? `Video · ${e.dur}` : `Video`
            })
        })]
    })
}

function Dn({
    q: e,
    viewer: t,
    onAskKai: n
}) {
    let r = T(`copilot`),
        i = (0, Y.useMemo)(() => Bt(e, t), [e, t]),
        a = W(e => e.seen_news_at);
    return (0, Y.useEffect)(() => {
        let t = e.length,
            n = i.total,
            r = setTimeout(() => V(`guide_search`, {
                q_len: t,
                results: n
            }), 600);
        return () => clearTimeout(r)
    }, [e, i.total]), i.total ? (0, X.jsxs)(X.Fragment, {
        children: [i.tours.length > 0 && (0, X.jsxs)(`div`, {
            className: `gd-sec`,
            children: [(0, X.jsx)(`div`, {
                className: `gd-sec-h`,
                children: `Tours`
            }), i.tours.map(e => (0, X.jsx)(yn, {
                tour: e,
                from: `search`
            }, e.id))]
        }), i.videos.length > 0 && (0, X.jsxs)(`div`, {
            className: `gd-sec`,
            children: [(0, X.jsx)(`div`, {
                className: `gd-sec-h`,
                children: `Videos`
            }), i.videos.map(e => (0, X.jsx)(En, {
                v: e
            }, e.id))]
        }), i.news.length > 0 && (0, X.jsxs)(`div`, {
            className: `gd-sec`,
            children: [(0, X.jsx)(`div`, {
                className: `gd-sec-h`,
                children: `What's new`
            }), i.news.map(e => (0, X.jsx)(wn, {
                n: e,
                seenAt: a
            }, e.id))]
        })]
    }) : (0, X.jsxs)(`div`, {
        className: `gd-none`,
        children: [(0, X.jsx)(`b`, {
            children: `No guide for that yet`
        }), r ? (0, X.jsxs)(X.Fragment, {
            children: [`Kai can answer from your own data, or do it for you.`, (0, X.jsx)(`br`, {}), (0, X.jsx)(`br`, {}), (0, X.jsxs)(`button`, {
                type: `button`,
                className: `gd-b pri`,
                onClick: () => n(e),
                children: [`✦ Ask Kai about ‘`, e, `’`]
            })]
        }) : `Try other words, or open the Help centre below.`]
    })
}
var On = 2 * Math.PI * 21;

function kn({
    viewer: e,
    enabled: t
}) {
    let {
        data: n,
        isError: r
    } = vn(t);
    if (r || !n || n.tasks.length === 0) return null;
    let i = n.tasks,
        a = i.filter(e => e.status === `done`).length,
        o = Math.round(a / i.length * 100),
        s = i.find(e => e.status !== `done`) ? ? null;
    return (0, X.jsxs)(`div`, {
        className: `gd-sec`,
        children: [(0, X.jsx)(`div`, {
            className: `gd-sec-h`,
            children: `Get set up`
        }), (0, X.jsxs)(`div`, {
            className: `gd-setup`,
            children: [(0, X.jsxs)(`div`, {
                className: `gd-setup-top`,
                children: [(0, X.jsxs)(`div`, {
                    className: `gd-ring`,
                    children: [(0, X.jsxs)(`svg`, {
                        viewBox: `0 0 50 50`,
                        "aria-hidden": `true`,
                        children: [(0, X.jsx)(`circle`, {
                            className: `gd-rbg`,
                            cx: `25`,
                            cy: `25`,
                            r: `21`
                        }), (0, X.jsx)(`circle`, {
                            className: `gd-rfg`,
                            cx: `25`,
                            cy: `25`,
                            r: `21`,
                            strokeDasharray: On.toFixed(1),
                            strokeDashoffset: (On * (1 - o / 100)).toFixed(1)
                        })]
                    }), (0, X.jsxs)(`span`, {
                        children: [o, `%`]
                    })]
                }), (0, X.jsxs)(`div`, {
                    children: [(0, X.jsx)(`div`, {
                        className: `gd-setup-t`,
                        children: a === i.length ? `Setup complete` : `${a} of ${i.length} steps done`
                    }), (0, X.jsx)(`div`, {
                        className: `gd-setup-s`,
                        children: s ? `Next: ${s.name}` : `Nothing left to set up`
                    })]
                })]
            }), i.map((t, n) => {
                let r = t.status === `done`,
                    i = we(t.id),
                    a = i ? B(i) : void 0,
                    o = a && N(a, e) ? a : void 0,
                    c = o ? .video && U(o.video, e) ? P(o.video) : void 0,
                    l = !!s && s.id === t.id && !r;
                return (0, X.jsxs)(`div`, {
                    className: `gd-step${r?` done`:l?` now`:``}`,
                    children: [(0, X.jsx)(`span`, {
                        className: `gd-step-n`,
                        children: r ? `✓` : n + 1
                    }), (0, X.jsx)(`span`, {
                        className: `gd-step-t`,
                        children: t.name
                    }), c && (0, X.jsxs)(`button`, {
                        type: `button`,
                        className: `gd-mini`,
                        title: `Watch the video`,
                        onClick: () => W.getState().openVideo(c.id, `setup`),
                        children: [`▶ `, c.dur ? ? `Watch`]
                    }), o && (0, X.jsx)(`button`, {
                        type: `button`,
                        className: `gd-mini${l?` pri`:``}`,
                        "aria-label": `Show me: ${o.t}`,
                        onClick: () => W.getState().start(o.id, `setup`),
                        children: `Show me`
                    })]
                }, t.id)
            })]
        })]
    })
}

function An({
    viewer: e,
    path: t
}) {
    let n = W(e => e.left),
        r = W(e => e.seen_news_at),
        i = W(e => e.center.open),
        {
            module: a
        } = C(!0),
        o = e.role === `admin`,
        s = n ? B(n.id) : void 0,
        c = s && N(s, e) ? s : void 0,
        l = K(t, e),
        u = [];
    for (let t of l) {
        let n = t.video ? P(t.video) : void 0;
        n && U(n.id, e) && !u.includes(n) && u.push(n)
    }
    let d = a.articles.filter(t => gn(t.url, e)).map(e => ({
            t: e.title,
            u: v(e.url)
        })).filter(e => !!e.u).slice(0, 3),
        f = jn(t),
        p = o ? [] : be(e).filter(e => e.group === `start` && !pe(t, e.route)),
        m = o ? [] : L.filter(t => t.role === e.role && U(t.id, e)),
        h = [...Lt(e)].sort((e, t) => e.date < t.date ? 1 : e.date > t.date ? -1 : 0)[0];
    return (0, X.jsxs)(X.Fragment, {
        children: [c && (0, X.jsxs)(`div`, {
            className: `gd-sec`,
            children: [(0, X.jsx)(`div`, {
                className: `gd-sec-h`,
                children: `Continue`
            }), (0, X.jsx)(yn, {
                tour: c,
                from: `resume`
            })]
        }), (l.length > 0 || d.length > 0) && (0, X.jsxs)(`div`, {
            className: `gd-sec`,
            children: [(0, X.jsxs)(`div`, {
                className: `gd-sec-h`,
                children: [`On this screen`, f ? ` · ${f}` : ``]
            }), l.map(e => (0, X.jsx)(yn, {
                tour: e,
                from: `screen`
            }, e.id)), u.map(e => (0, X.jsx)(En, {
                v: e
            }, e.id)), d.map(e => (0, X.jsxs)(`a`, {
                className: `gd-row`,
                href: e.u,
                target: `_blank`,
                rel: `noopener noreferrer`,
                style: {
                    textDecoration: `none`
                },
                children: [(0, X.jsx)(`span`, {
                    className: `gd-row-ic`,
                    "aria-hidden": `true`,
                    children: `📄`
                }), (0, X.jsx)(`span`, {
                    className: `gd-row-tx`,
                    children: (0, X.jsx)(`span`, {
                        className: `gd-row-t`,
                        children: e.t
                    })
                }), (0, X.jsx)(`span`, {
                    className: `gd-row-m`,
                    children: (0, X.jsx)(`span`, {
                        children: `Article ↗`
                    })
                })]
            }, e.u))]
        }), o ? (0, X.jsx)(kn, {
            viewer: e,
            enabled: i
        }) : (p.length > 0 || m.length > 0) && (0, X.jsxs)(`div`, {
            className: `gd-sec`,
            children: [(0, X.jsx)(`div`, {
                className: `gd-sec-h`,
                children: `Start here`
            }), p.map(e => (0, X.jsx)(yn, {
                tour: e,
                from: `start`
            }, e.id)), m.map(e => (0, X.jsx)(En, {
                v: e
            }, e.id))]
        }), h && (0, X.jsxs)(`div`, {
            className: `gd-sec`,
            children: [(0, X.jsxs)(`div`, {
                className: `gd-sec-h`,
                children: [`Latest`, (0, X.jsx)(`button`, {
                    type: `button`,
                    className: `r`,
                    onClick: () => {
                        let e = W.getState();
                        e.setQuery(``), e.setTab(`news`)
                    },
                    children: `See all →`
                })]
            }), (0, X.jsx)(wn, {
                n: h,
                seenAt: r
            })]
        })]
    })
}

function jn(e) {
    let t = z(e);
    return t ? t.charAt(0).toUpperCase() + t.slice(1) : null
}
var Mn = {
        admin: `HR Admin`,
        manager: `Manager`,
        employee: `Employee`,
        all: `Everyone`
    },
    Nn = e => `${e<10?`0`:``}${e}`;

function Pn({
    v: e
}) {
    return (0, X.jsxs)(`div`, {
        className: `gd-vmeta`,
        children: [(0, X.jsx)(`div`, {
            className: `gd-vt`,
            children: e.t
        }), (0, X.jsx)(`div`, {
            className: `gd-vd`,
            children: e.d
        }), (0, X.jsx)(`div`, {
            style: {
                marginTop: 6
            },
            children: (0, X.jsx)(`span`, {
                className: `gd-pill`,
                children: Mn[e.role]
            })
        })]
    })
}

function Fn({
    v: e
}) {
    return (0, X.jsxs)(`button`, {
        type: `button`,
        className: `gd-vcard`,
        onClick: () => W.getState().openVideo(e.id, `center`),
        children: [(0, X.jsxs)(`div`, {
            className: `gd-vthumb`,
            style: e.poster ? {
                backgroundImage: `url(${JSON.stringify(e.poster)})`
            } : void 0,
            children: [(0, X.jsx)(`span`, {
                className: `gd-vnum`,
                children: Nn(e.n)
            }), (0, X.jsx)(`span`, {
                className: `gd-vplay`,
                "aria-hidden": `true`,
                children: `▶`
            }), e.dur && (0, X.jsx)(`span`, {
                className: `gd-vdur`,
                children: e.dur
            })]
        }), (0, X.jsx)(Pn, {
            v: e
        })]
    })
}

function In({
    v: e
}) {
    return (0, X.jsxs)(`div`, {
        className: `gd-vcard soon`,
        "data-video": e.id,
        children: [(0, X.jsxs)(`div`, {
            className: `gd-vthumb soon`,
            children: [(0, X.jsx)(`span`, {
                className: `gd-vnum`,
                children: Nn(e.n)
            }), (0, X.jsx)(`span`, {
                className: `gd-pill soon`,
                children: `Coming soon`
            })]
        }), (0, X.jsx)(Pn, {
            v: e
        })]
    })
}

function Ln() {
    let e = De(),
        t = L.filter(t => ce(t, e)),
        n = t.filter(e => R(e)),
        r = t.filter(e => !R(e));
    return t.length ? (0, X.jsxs)(X.Fragment, {
        children: [n.length > 0 && (0, X.jsxs)(`div`, {
            className: `gd-sec`,
            children: [(0, X.jsx)(`div`, {
                className: `gd-sec-h`,
                children: `Watch now`
            }), (0, X.jsx)(`div`, {
                className: `gd-vgrid`,
                children: n.map(e => (0, X.jsx)(Fn, {
                    v: e
                }, e.id))
            })]
        }), r.length > 0 && (0, X.jsxs)(`div`, {
            className: `gd-sec`,
            children: [(0, X.jsx)(`div`, {
                className: `gd-sec-h`,
                children: `Being recorded`
            }), (0, X.jsx)(`div`, {
                className: `gd-vgrid`,
                children: r.map(e => (0, X.jsx)(In, {
                    v: e
                }, e.id))
            })]
        })]
    }) : (0, X.jsx)(`div`, {
        className: `gd-none`,
        children: (0, X.jsx)(`b`, {
            children: `Nothing here yet`
        })
    })
}
var Rn = {
        admin: `HR Admin`,
        ceo: `CEO`,
        manager: `Manager`,
        employee: `Employee`
    },
    zn = [{
        key: `home`,
        label: `Home`
    }, {
        key: `tours`,
        label: `Tours`
    }, {
        key: `videos`,
        label: `Videos`
    }, {
        key: `news`,
        label: `What's new`
    }],
    Bn = `gdBtn`;

function Vn() {
    let e = W(e => e.center.open),
        t = W(e => e.center.tab),
        n = W(e => e.center.q),
        r = De(),
        i = W(e => e.seen_news_at),
        a = c({
            select: e => e.location.pathname
        }),
        o = T(`copilot`),
        s = (0, Y.useContext)(m) ? .user ? .actualRole,
        l = (0, Y.useRef)(null);
    (0, Y.useEffect)(() => W.subscribe((e, t) => {
        if (e.center.open && !t.center.open) {
            let e = typeof document > `u` ? null : document.activeElement;
            l.current = e instanceof HTMLElement && e !== document.body ? e : null
        }
    }), []);
    let [u, d] = (0, Y.useState)(!1), [f, p] = (0, Y.useState)(!1), h = (0, Y.useRef)(null);
    if ((0, Y.useEffect)(() => {
            if (!e) {
                d(!1), p(!1);
                return
            }
            let t = typeof requestAnimationFrame == `function` ? requestAnimationFrame : e => setTimeout(e, 16),
                n = typeof cancelAnimationFrame == `function` ? cancelAnimationFrame : clearTimeout,
                r = t(() => d(!0));
            return () => n(r)
        }, [e]), (0, Y.useEffect)(() => {
            u && h.current ? .focus()
        }, [u]), (0, Y.useEffect)(() => {
            let e = document.getElementById(`gdBody`);
            e && (e.scrollTop = 0)
        }, [t, n]), !r) return null;
    let g = n.trim(),
        _ = zt(r, i),
        v = jn(a),
        y = () => W.getState().closeCenter(),
        S = e => {
            let t = W.getState();
            t.setQuery(``), t.setTab(e)
        },
        C = e => {
            y(), e && ee(e), J.getState().setOpen(!0)
        },
        te = () => {
            y();
            let e = J.getState();
            e.setOpen(!0), e.requestHuman()
        },
        w = () => window.open(`${b}/`, `_blank`, `noopener,noreferrer`),
        E = e => {
            if (e.key !== `ArrowRight` && e.key !== `ArrowLeft`) return;
            e.preventDefault();
            let n = zn[(zn.findIndex(e => e.key === t) + (e.key === `ArrowRight` ? 1 : zn.length - 1)) % zn.length];
            S(n.key), document.getElementById(`gdTab-${n.key}`) ? .focus()
        },
        D;
    return D = g ? (0, X.jsx)(Dn, {
        q: g,
        viewer: r,
        onAskKai: C
    }) : t === `home` ? (0, X.jsx)(An, {
        viewer: r,
        path: a
    }) : t === `tours` ? (0, X.jsx)(Sn, {
        viewer: r
    }) : t === `videos` ? (0, X.jsx)(Ln, {}) : (0, X.jsx)(Tn, {
        viewer: r
    }), (0, X.jsx)(re, {
        open: e,
        onOpenChange: e => {
            e || y()
        },
        children: (0, X.jsxs)(ne, {
            children: [(0, X.jsx)(O, {
                id: `gdScrim`,
                className: `on`
            }), (0, X.jsxs)(k, {
                id: `gdPanel`,
                className: u ? `on` : void 0,
                "aria-describedby": void 0,
                [ve]: ``,
                onOpenAutoFocus: e => e.preventDefault(),
                onCloseAutoFocus: e => {
                    if (e.preventDefault(), W.getState().tourId || J.getState().open) return;
                    let t = l.current;
                    (t ? .isConnected ? t : document.getElementById(Bn)) ? .focus()
                },
                children: [(0, X.jsxs)(`div`, {
                    className: `gd-hd`,
                    children: [(0, X.jsx)(`div`, {
                        className: `gd-hd-ic`,
                        "aria-hidden": `true`,
                        children: `🎓`
                    }), (0, X.jsxs)(`div`, {
                        children: [(0, X.jsx)(j, {
                            asChild: !0,
                            children: (0, X.jsx)(`div`, {
                                className: `gd-hd-t`,
                                children: `Guide`
                            })
                        }), (0, X.jsxs)(`div`, {
                            className: `gd-hd-s`,
                            id: `gdHdSub`,
                            children: [`For `, Rn[r.role] ? ? r.role, v ? ` · ${v}` : ``]
                        })]
                    }), (0, X.jsx)(`button`, {
                        ref: h,
                        type: `button`,
                        className: `gd-hd-x`,
                        onClick: y,
                        "aria-label": `Close guide`,
                        title: `Close`,
                        children: `✕`
                    })]
                }), (0, X.jsxs)(`label`, {
                    className: `gd-srch`,
                    children: [(0, X.jsxs)(`svg`, {
                        viewBox: `0 0 16 16`,
                        fill: `none`,
                        stroke: `currentColor`,
                        strokeWidth: `2`,
                        "aria-hidden": `true`,
                        children: [(0, X.jsx)(`circle`, {
                            cx: `6.5`,
                            cy: `6.5`,
                            r: `5`
                        }), (0, X.jsx)(`path`, {
                            d: `M11 11l3 3`
                        })]
                    }), (0, X.jsx)(`input`, {
                        type: `text`,
                        id: `gdQ`,
                        placeholder: `How do I…`,
                        autoComplete: `off`,
                        "aria-label": `Search guides`,
                        value: n,
                        onChange: e => W.getState().setQuery(e.target.value)
                    })]
                }), (0, X.jsx)(`div`, {
                    className: `gd-tabs`,
                    role: `tablist`,
                    id: `gdTabs`,
                    "aria-label": `Guide sections`,
                    onKeyDown: E,
                    children: zn.map(e => {
                        let n = t === e.key && !g;
                        return (0, X.jsxs)(`button`, {
                            type: `button`,
                            id: `gdTab-${e.key}`,
                            className: `gd-tab${n?` on`:``}`,
                            role: `tab`,
                            "aria-selected": t === e.key,
                            "aria-controls": `gdBody`,
                            tabIndex: t === e.key ? 0 : -1,
                            onClick: () => S(e.key),
                            children: [e.label, e.key === `news` && _ > 0 && (0, X.jsx)(`span`, {
                                className: `n`,
                                children: _
                            })]
                        }, e.key)
                    })
                }), (0, X.jsx)(`div`, {
                    className: `gd-body`,
                    id: `gdBody`,
                    ...g ? {
                        role: `region`,
                        "aria-label": `Search results`
                    } : {
                        role: `tabpanel`,
                        "aria-labelledby": `gdTab-${t}`
                    },
                    children: D
                }), f ? (0, X.jsxs)(`div`, {
                    className: `gd-foot`,
                    style: {
                        alignItems: `center`,
                        flexWrap: `wrap`
                    },
                    children: [(0, X.jsx)(`span`, {
                        id: `gdHumanQ`,
                        style: {
                            fontSize: 12,
                            color: `var(--gd-muted)`,
                            marginRight: `auto`
                        },
                        children: `Ask a person from our support team to join your Kai chat?`
                    }), (0, X.jsx)(`button`, {
                        type: `button`,
                        className: `gd-mini`,
                        onClick: () => p(!1),
                        children: `Cancel`
                    }), (0, X.jsx)(`button`, {
                        type: `button`,
                        className: `gd-mini pri`,
                        "aria-describedby": `gdHumanQ`,
                        onClick: te,
                        children: `Yes, connect me`
                    })]
                }) : (0, X.jsxs)(`div`, {
                    className: `gd-foot`,
                    children: [o && (0, X.jsx)(`button`, {
                        type: `button`,
                        className: `gd-mini`,
                        onClick: () => C(),
                        children: `✦ Ask Kai`
                    }), (0, X.jsx)(`button`, {
                        type: `button`,
                        className: `gd-mini`,
                        onClick: w,
                        children: `Help centre ↗`
                    }), o && x(s ? ? r.role) && (0, X.jsx)(`button`, {
                        type: `button`,
                        className: `gd-mini`,
                        onClick: () => p(!0),
                        children: `Talk to a human`
                    })]
                })]
            })]
        })
    })
}
var Hn = e(s(), 1);

function Un() {
    return c({
        select: e => e.location.pathname
    })
}

function Wn() {
    let e = W(e => e.synced),
        t = W(e => e.tourId),
        n = W(e => e.center.open),
        r = W(e => e.video),
        i = W(e => e.viewer);
    f(e => e.role);
    let a = _e(!0);
    return !e || !!t || n || !!r || a || !ke(i)
}

function Gn() {
    let e = Un(),
        t = Wn(),
        n = W(e => e.viewer),
        r = W(e => e.left),
        i = W(e => e.done),
        a = W(e => e.dismissed),
        o = W(e => e.introShown),
        s = W(e => e.intro_views),
        [c, l] = (0, Y.useState)(null);
    (0, Y.useEffect)(() => {
        c !== null && c !== e && l(null)
    }, [c, e]);
    let u = c === e,
        d = r ? B(r.id) : void 0,
        f = !!r && !!d && N(d, n),
        p = f ? void 0 : K(e, n).find(e => !i.includes(e.id) && !a.includes(e.id) && Te({
            introShown: o,
            intro_views: s
        }, e.id)),
        m = p ? .id ? ? null;
    (0, Y.useEffect)(() => {
        t || u || !m || W.getState().claimIntro(m, e)
    }, [t, u, m, e]);
    let h = W.getState,
        g = () => l(e),
        _ = null;
    if (!t && !u) {
        if (f && r && d) _ = (0, X.jsxs)(X.Fragment, {
            children: [(0, X.jsx)(`span`, {
                className: `gd-n-ic`,
                children: `↻`
            }), (0, X.jsxs)(`span`, {
                className: `gd-n-tx`,
                children: [`Resume: `, d.t, ` `, (0, X.jsxs)(`span`, {
                    children: [`· step `, r.idx + 1, ` of `, d.steps.length]
                })]
            }), (0, X.jsx)(`button`, {
                type: `button`,
                className: `gd-b pri`,
                onClick: () => h().resume(),
                children: `Resume`
            }), (0, X.jsx)(`button`, {
                type: `button`,
                className: `gd-n-x`,
                "aria-label": `Dismiss`,
                title: `Dismiss`,
                onClick: () => {
                    h().dismissResume(), g()
                },
                children: `✕`
            })]
        });
        else if (p && o.includes(p.id)) {
            let t = p.video ? P(p.video) : void 0,
                r = p.group === `start` ? `New here?` : `First time in ${z(e)??`this screen`}?`;
            _ = (0, X.jsxs)(X.Fragment, {
                children: [(0, X.jsx)(`span`, {
                    className: `gd-n-ic`,
                    children: `🎓`
                }), (0, X.jsxs)(`span`, {
                    className: `gd-n-tx`,
                    children: [r, ` `, (0, X.jsxs)(`span`, {
                        children: [p.t, ` · `, p.mins]
                    })]
                }), (0, X.jsx)(`button`, {
                    type: `button`,
                    className: `gd-b pri`,
                    onClick: () => {
                        V(`guide_intro_started`, {
                            tour: p.id
                        }), h().start(p.id, `intro`)
                    },
                    children: `Show me`
                }), R(t) && ce(t, n) && (0, X.jsxs)(`button`, {
                    type: `button`,
                    className: `gd-b sec`,
                    onClick: () => h().openVideo(t.id, `intro`),
                    children: [`▶ `, t.dur]
                }), (0, X.jsx)(`button`, {
                    type: `button`,
                    className: `gd-n-x`,
                    "aria-label": `Dismiss`,
                    title: `Don't show again`,
                    onClick: () => {
                        h().dismissIntro(p.id, e), g()
                    },
                    children: `✕`
                })]
            })
        }
    }
    return (0, Hn.createPortal)((0, X.jsx)(`div`, {
        id: `gdNudge`,
        role: `status`,
        className: _ ? `on` : void 0,
        children: _
    }), document.body)
}

function Kn(e) {
    if (!e ? .isConnected) return !1;
    let t = e.getBoundingClientRect();
    return t.width > 1 && t.height > 1 && getComputedStyle(e).visibility !== `hidden`
}

function qn(e) {
    for (let t of e) {
        let e = Array.from(document.querySelectorAll(`[data-guide="${t}"]`)).find(Kn);
        if (e) return e
    }
    return null
}

function Jn(e) {
    return e.some(e => !!document.querySelector(`[data-guide-pending="${e}"]`))
}

function Yn(e) {
    if (typeof document.elementsFromPoint != `function`) return !1;
    let t = e.getBoundingClientRect(),
        n = Math.min(Math.max((t.left + t.right) / 2, 1), window.innerWidth - 1),
        r = Math.min(Math.max((t.top + t.bottom) / 2, 1), window.innerHeight - 1);
    if (n < t.left || n > t.right || r < t.top || r > t.bottom) return !0;
    let i = document.elementsFromPoint(n, r).find(e => !e.closest(`#gdTour`));
    return !!i && i !== e && !e.contains(i)
}
var Xn = 2,
    Zn = 250,
    Qn = 276,
    $n = (e, t) => {
        let n = Object.keys(e);
        return n.length === Object.keys(t).length ? n.every(n => t[n] && e[n].x === t[n].x && e[n].y === t[n].y && e[n].on === t[n].on) : !1
    },
    er = e => !!e.closest ? .(`#gdHotPop, .gd-hot`);

function tr(e, t) {
    let n = qn([e.anchor]);
    if (!n) return {
        x: 0,
        y: 0,
        on: !1
    };
    let r = n.getBoundingClientRect(),
        i = r.top > (n.closest(`#topbar`) ? 0 : 60) && r.bottom < window.innerHeight - 4 && r.left > 0 && r.right < window.innerWidth,
        a = !1;
    if (i)
        if (typeof document.elementFromPoint != `function`) a = !0;
        else {
            let e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
            a = !!e && (n === e || n.contains(e) || e.contains(n) || e === t || er(e))
        }
    return {
        x: Math.round(r.right - 3),
        y: Math.round(r.top + 3),
        on: i && a
    }
}

function nr() {
    let e = Un(),
        t = Wn(),
        n = W(e => e.viewer),
        r = W(e => e.seen_hotspots),
        i = (0, Y.useMemo)(() => ye.filter(t => pe(e, t.route) && me(t.role, n, t.tour) && (!t.requires || E(t.requires)) && !r.includes(t.id)).slice(0, Xn), [e, n, r]),
        a = t ? [] : i,
        o = a.map(e => e.id).join(`,`),
        [s, c] = (0, Y.useState)({}),
        [l, u] = (0, Y.useState)(null),
        [d, f] = (0, Y.useState)(null),
        p = (0, Y.useRef)(new Map),
        m = (0, Y.useRef)(null),
        h = (0, Y.useRef)(a);
    h.current = a;
    let g = (0, Y.useCallback)(() => {
        let e = {};
        for (let t of h.current) e[t.id] = tr(t, p.current.get(t.id) ? ? null);
        c(t => $n(t, e) ? t : e)
    }, []);
    (0, Y.useLayoutEffect)(() => {
        if (g(), !o) return;
        let e = () => g();
        window.addEventListener(`resize`, e), window.addEventListener(`scroll`, e, !0);
        let t = setInterval(g, Zn);
        return () => {
            window.removeEventListener(`resize`, e), window.removeEventListener(`scroll`, e, !0), clearInterval(t)
        }
    }, [o, g]);
    let _ = l ? s[l] : void 0,
        v = l ? a.find(e => e.id === l) : void 0;
    (0, Y.useEffect)(() => {
        l && (!v || !_ ? .on) && u(null)
    }, [l, v, _ ? .on]);
    let y = (0, Y.useRef)(l);
    y.current = l;
    let b = (0, Y.useCallback)(e => {
        let t = y.current;
        u(null), e && t && p.current.get(t) ? .focus()
    }, []);
    (0, Y.useLayoutEffect)(() => {
        if (!l || !_ ? .on) {
            f(null);
            return
        }
        let e = p.current.get(l);
        if (!e) return;
        let t = e.getBoundingClientRect(),
            n = m.current ? .offsetHeight ? ? 0,
            r = Math.max(12, Math.min(window.innerWidth - Qn - 12, t.left + 11 - Qn / 2)),
            i = t.bottom + 8;
        i + n > window.innerHeight - 12 && (i = t.top - n - 8), f(e => e && e.left === Math.round(r) && e.top === Math.round(i) ? e : {
            left: Math.round(r),
            top: Math.round(i)
        })
    }, [l, _ ? .on, _ ? .x, _ ? .y]);
    let x = l && d ? l : null;
    (0, Y.useEffect)(() => {
        x && m.current ? .querySelector(`button`) ? .focus()
    }, [x]), (0, Y.useEffect)(() => {
        if (!l) return;
        let e = e => {
                e.key === `Escape` && b(!0)
            },
            t = e => {
                let t = e.target;
                t ? .closest ? .(`#gdHotPop`) || t ? .closest ? .(`.gd-hot`) || b(!1)
            };
        return document.addEventListener(`keydown`, e), document.addEventListener(`click`, t, !0), () => {
            document.removeEventListener(`keydown`, e), document.removeEventListener(`click`, t, !0)
        }
    }, [l, b]);
    let S = e => {
            u(e), V(`guide_hotspot_seen`, {
                hotspot: e
            })
        },
        C = (e, t) => {
            let n = W.getState();
            n.seeHotspot(e.id), u(null), V(`guide_hotspot_clicked`, {
                hotspot: e.id,
                action: t ? `show_me` : `got_it`
            }), t && e.tour && n.start(e.tour, `hotspot`)
        };
    return a.length ? (0, Hn.createPortal)((0, X.jsxs)(X.Fragment, {
        children: [a.map(e => {
            let t = s[e.id];
            return (0, X.jsx)(`button`, {
                type: `button`,
                className: t ? .on ? `gd-hot on` : `gd-hot`,
                "data-id": e.id,
                "aria-label": `Tip: ${e.t}`,
                title: e.t,
                "aria-expanded": l === e.id,
                "aria-controls": l === e.id ? `gdHotPop` : void 0,
                style: t ? {
                    left: `${t.x}px`,
                    top: `${t.y}px`
                } : void 0,
                ref: t => {
                    t ? p.current.set(e.id, t) : p.current.delete(e.id)
                },
                onClick: t => {
                    t.stopPropagation(), S(e.id)
                }
            }, e.id)
        }), v && _ ? .on && (0, X.jsxs)(`div`, {
            id: `gdHotPop`,
            role: `dialog`,
            "aria-label": `Feature tip`,
            "data-guide-surface": ``,
            className: `on`,
            ref: m,
            style: d ? {
                left: `${d.left}px`,
                top: `${d.top}px`
            } : {
                visibility: `hidden`
            },
            children: [(0, X.jsx)(`div`, {
                className: `t`,
                children: v.t
            }), (0, X.jsx)(`div`, {
                className: `b`,
                children: v.b
            }), (0, X.jsxs)(`div`, {
                className: `f`,
                children: [v.tour && (0, X.jsx)(`button`, {
                    type: `button`,
                    className: `gd-b sec`,
                    onClick: () => C(v, !0),
                    children: `Show me`
                }), (0, X.jsx)(`button`, {
                    type: `button`,
                    className: `gd-b pri`,
                    onClick: () => C(v, !1),
                    children: `Got it`
                })]
            })]
        })]
    }), document.body) : null
}
var Z = 12,
    Q = 15,
    rr = 5,
    ir = 7,
    ar = (e, t, n) => Math.max(t, Math.min(n, e)),
    $ = (e, t, n, r, i = !0) => ({
        x: e,
        y: t,
        w: Math.max(0, n),
        h: Math.max(0, r),
        show: i
    }),
    or = () => $(0, 0, 0, 0, !1);

function sr(e, t, n) {
    return [Math.round(e.left), Math.round(e.top), Math.round(e.right - e.left), Math.round(e.bottom - e.top), t, n].join(`,`)
}

function cr(e) {
    let {
        rect: t,
        vw: n,
        vh: r,
        popW: i,
        popH: a,
        pref: o,
        isTry: s
    } = e;
    if (!t) return {
        side: `none`,
        left: Math.round((n - i) / 2),
        top: Math.round(Math.max(16, (r - a) / 2 - 24)),
        hole: null,
        blockers: {
            T: $(0, 0, n, r),
            R: or(),
            B: or(),
            L: or(),
            H: or()
        },
        sig: `card`
    };
    let c = e.pad ? ? ir,
        l = Math.max(rr, t.left - c),
        u = Math.max(rr, t.top - c),
        d = Math.min(n - rr, t.right + c),
        f = Math.min(r - rr, t.bottom + c),
        p = {
            bottom: r - f >= a + Q + Z,
            top: u >= a + Q + Z,
            right: n - d >= i + Q + Z,
            left: l >= i + Q + Z
        },
        m = [];
    for (let e of [o, `bottom`, `right`, `left`, `top`]) e && !m.includes(e) && m.push(e);
    let h = m.find(e => p[e]) ? ? null,
        g = (l + d) / 2,
        _ = (u + f) / 2,
        v, y, b, x;
    return h === `bottom` || h === `top` ? (v = ar(g - i / 2, Z, n - i - Z), y = h === `bottom` ? f + Q : u - Q - a, b = ar(g - v - 7, 20, i - 34)) : h === `right` || h === `left` ? (v = h === `right` ? d + Q : l - Q - i, y = ar(_ - a / 2, 70, r - a - Z), y < Z && (y = Z), x = ar(_ - y - 7, 20, a - 34)) : (v = ar(d - i - 18, Z, n - i - Z), y = ar(f - a - 18, Z, r - a - Z)), {
        side: h ? ? `none`,
        left: Math.round(v),
        top: Math.round(y),
        arrowX: b,
        arrowY: x,
        hole: {
            left: l,
            top: u,
            width: Math.max(0, d - l),
            height: Math.max(0, f - u)
        },
        blockers: {
            T: $(0, 0, n, u),
            B: $(0, f, n, r - f),
            L: $(0, u, l, f - u),
            R: $(d, u, n - d, f - u),
            H: $(l, u, d - l, f - u, !s)
        },
        sig: sr(t, n, r)
    }
}
var lr = 100,
    ur = 25,
    dr = 100,
    fr = 8,
    pr = 250,
    mr = 260,
    hr = 66,
    gr = e => {
        let t = e,
            n = t ? .tagName ? ? ``;
        return n === `INPUT` || n === `TEXTAREA` || n === `SELECT` || !!t ? .isContentEditable
    };

function _r() {
    let e = a(),
        t = W(e => e.tourId),
        n = W(e => e.idx),
        r = W(e => e.phase),
        i = W(e => e.gen),
        [o, s] = (0, Y.useState)(null),
        c = W(e => e.run),
        l = t ? B(t) : void 0,
        u = l && r === `step` ? se(ue(l, n)) : null,
        d = !!o && o.tourId === t && o.run === c,
        f = !!o && (o.kind === `finish` ? r === `finish` : r === `step` && o.idx === n),
        p = o && d && (f || o.kind === `step` && r === `step` && l && se(ue(l, o.idx)) === u) ? o : null,
        [m, h] = (0, Y.useState)(null),
        [g, _] = (0, Y.useState)(!1),
        v = (0, Y.useRef)(!1),
        b = (0, Y.useCallback)(e => {
            v.current = e, _(e)
        }, []),
        [x, S] = (0, Y.useState)(!1),
        [C, te] = (0, Y.useState)(``),
        w = (0, Y.useRef)(null),
        T = (0, Y.useRef)(null),
        E = p ? m : null,
        D = !p,
        ne = (0, Y.useRef)(null),
        O = (0, Y.useRef)(null),
        k = (0, Y.useRef)(null),
        re = (0, Y.useRef)(null),
        A = (0, Y.useCallback)(e => {
            w.current = e, s(e)
        }, []),
        j = (0, Y.useCallback)(() => {
            let e = O.current;
            e && e.el.removeEventListener(`click`, e.fn), O.current = null
        }, []),
        M = (0, Y.useCallback)(() => {
            let e = w.current,
                t = ne.current;
            if (!e || !t) return;
            let n, r = null;
            if (e.kind === `step`) {
                if (e.el && !Kn(e.el)) return;
                n = B(e.tourId) ? .steps[e.idx], r = e.el ? e.el.getBoundingClientRect() : null
            }
            let i = cr({
                rect: r,
                vw: window.innerWidth,
                vh: window.innerHeight,
                popW: t.offsetWidth,
                popH: t.offsetHeight,
                pref: n ? .place,
                pad: n ? .pad,
                isTry: n ? .act === `click`
            });
            T.current = i, h(i)
        }, []);
    (0, Y.useEffect)(() => {
        if (!t) return;
        k.current = document.activeElement, S(!0);
        let e = setTimeout(() => S(!1), 60);
        return () => {
            clearTimeout(e);
            let t = k.current;
            if (k.current = null, t && t !== document.body && t.isConnected) try {
                t.focus({
                    preventScroll: !0
                })
            } catch {}
            A(null), h(null), T.current = null, te(``)
        }
    }, [t, A]), (0, Y.useEffect)(() => {
        if (!t) return;
        let a = B(t);
        if (!a) return;
        let o = !1,
            s = [],
            c = 0,
            l = W.getState,
            u = l().run,
            d = () => o || l().gen !== i || l().run !== u;
        if (r === `finish`) return j(), b(!1), A({
            kind: `finish`,
            tourId: t,
            run: l().run
        }), te(`Tour complete. ${a.doneT}`), () => {
            o = !0
        };
        let f = a.steps[n],
            p = je(f);
        j(), b(!0);
        let m = t => {
                let n = e.state.location,
                    r = e.latestLocation;
                return F(t, n.pathname, n.search) || !!r && F(t, r.pathname, r.search)
            },
            h = () => {
                if (p.some(e => e.startsWith(`kai.`))) return;
                let t = J.getState();
                t.open && y({
                    narrow: t.narrow,
                    placementChoice: t.placementChoice
                }, e.state.location.pathname) === `overlay` && t.setOpen(!1)
            },
            g = (e, r = !1) => {
                if (e) {
                    let t = e.getBoundingClientRect(),
                        n = window.innerHeight;
                    if (t.top < hr || t.bottom > n - 10 || t.left < 0 || t.right > window.innerWidth || Yn(e)) try {
                        e.scrollIntoView({
                            block: t.height > n * .7 ? `start` : `center`,
                            inline: `center`,
                            behavior: `instant`
                        })
                    } catch {
                        e.scrollIntoView()
                    }
                }
                let u = () => {
                    if (d()) return;
                    if (e && !Kn(e)) {
                        _();
                        return
                    }
                    e && l().noteShown(), b(!1), A({
                        kind: `step`,
                        tourId: t,
                        run: l().run,
                        idx: n,
                        el: e,
                        alt: r
                    });
                    let c = r ? f.ifMissing : void 0,
                        u = H(a, n, l().skipped);
                    if (te(c ? `${c.t}. ${c.b}` : `Step ${u.n} of ${u.m}. ${f.t}. ${f.b}`), V(`guide_step_viewed`, {
                            tour: a.id,
                            step: n
                        }), f.act === `click` && e) {
                        let t = () => {
                            O.current = null, s.push(setTimeout(() => {
                                !o && l().gen === i && l().next()
                            }, mr))
                        };
                        e.addEventListener(`click`, t, {
                            once: !0
                        }), O.current = {
                            el: e,
                            fn: t
                        }
                    }
                };
                e ? c = requestAnimationFrame(u) : u()
            },
            _ = () => {
                let e = 0,
                    t = 0,
                    r = () => {
                        if (d()) return;
                        let i = qn(p);
                        if (!i) {
                            let i = Jn(p);
                            if (i && ++t < dr) {
                                s.push(setTimeout(r, lr));
                                return
                            }
                            if (!i && ++e < (l().explain ? fr : ur)) {
                                s.push(setTimeout(r, lr));
                                return
                            }
                            V(`guide_step_missing`, {
                                tour: a.id,
                                step: n
                            }), l().explain ? g(null) : f.required ? l().end(`unavailable`) : f.ifMissing ? g(null, !0) : l().skip(n);
                            return
                        }
                        g(i)
                    };
                r()
            };
        return (async () => {
            let t = ue(a, n);
            if (t && !m(t)) {
                let {
                    to: n
                } = t, r = e.state.location.pathname, i = !t.search && r.startsWith(`/payroll`) && n.startsWith(`/payroll`), a = t.search ? ? (i ? !0 : void 0);
                try {
                    await e.navigate({
                        to: n,
                        ...a === void 0 ? {} : {
                            search: a
                        }
                    })
                } catch {}
                if (d()) return
            }
            h(), p.length === 0 ? g(null) : _()
        })(), () => {
            o = !0, s.forEach(clearTimeout), c && cancelAnimationFrame(c), j()
        }
    }, [t, n, r, i, e, A, b, j]), (0, Y.useLayoutEffect)(() => {
        if (D) {
            T.current = null, h(null);
            return
        }
        p && M()
    }, [p, D, M]), (0, Y.useEffect)(() => {
        if (!p) return;
        let e = ne.current ? .querySelector(`.gd-b.pri`);
        if (e) try {
            e.focus({
                preventScroll: !0
            })
        } catch {}
    }, [p]), (0, Y.useEffect)(() => {
        if (!t) return;
        let e = () => {
                let e = w.current;
                if (!e || e.kind !== `step` || !e.el) return;
                let t = e.el;
                if (!Kn(t)) {
                    let n = B(e.tourId) ? .steps[e.idx],
                        r = n ? qn(je(n)) : null;
                    if (r) {
                        let i = W.getState();
                        if (n ? .act === `click` && O.current && i.idx === e.idx && i.run === e.run) {
                            i.show(e.idx, i.dir);
                            return
                        }
                        t = r, A({ ...e,
                            el: r
                        });
                        return
                    }
                    if (re.current !== e && n ? .act !== `click`) {
                        re.current = e;
                        let t = W.getState();
                        t.tourId === e.tourId && t.run === e.run && t.idx === e.idx && t.phase === `step` && t.show(e.idx, t.dir)
                    }
                    return
                }
                let n = t.getBoundingClientRect();
                [Math.round(n.left), Math.round(n.top), Math.round(n.right - n.left), Math.round(n.bottom - n.top), window.innerWidth, window.innerHeight].join(`,`) !== T.current ? .sig && M()
            },
            n = () => {
                w.current && M()
            },
            r = e => {
                let t = W.getState(),
                    n = w.current,
                    r = n ? .kind === `step` && !!n.alt;
                if (e.key === `Escape`) {
                    e.preventDefault(), e.stopPropagation(), t.end(r ? `unavailable` : `esc`);
                    return
                }
                let i = n ? .kind === `step` && n.idx !== t.idx || v.current;
                t.phase === `finish` || r || i || gr(e.target) || (e.key === `ArrowRight` ? (e.preventDefault(), ae.current()) : e.key === `ArrowLeft` && (e.preventDefault(), t.back()))
            },
            i = setInterval(e, pr);
        return window.addEventListener(`resize`, n), window.addEventListener(`scroll`, n, !0), document.addEventListener(`keydown`, r, !0), () => {
            clearInterval(i), window.removeEventListener(`resize`, n), window.removeEventListener(`scroll`, n, !0), document.removeEventListener(`keydown`, r, !0)
        }
    }, [t, M, A]);
    let ie = (0, Y.useCallback)(() => {
            let e = W.getState(),
                t = w.current,
                n = t ? .kind === `step` ? B(t.tourId) ? .steps[t.idx] : void 0,
                r = O.current;
            if (n ? .act === `click` && r && Kn(r.el)) {
                let t = e.gen;
                r.el.click(), setTimeout(() => {
                    let e = W.getState();
                    e.gen === t && O.current === r && (j(), e.next())
                }, 600);
                return
            }
            e.next()
        }, [j]),
        ae = (0, Y.useRef)(ie);
    ae.current = ie;
    let oe = (0, Y.useCallback)(() => {
        let e = W.getState(),
            t = w.current,
            n = t ? .kind === `step` ? B(t.tourId) ? .steps[t.idx] : void 0,
            r = t ? .kind === `step` && t.alt ? n ? .ifMissing ? .kai : n ? .kai;
        !e.tourId || !r || (V(`guide_kai_handoff`, {
            tour: e.tourId,
            step: e.idx
        }), e.end(`kai`), ee(r), J.getState().setOpen(!0))
    }, []);
    if (!t || !B(t)) return null;
    let N = B(t),
        ce = p ? .kind === `step` && !p.el && !!N.steps[p.idx] ? .anchor,
        le = !p || p.kind === `finish` || ce || p.kind === `step` && (!!p.alt || !N.steps[p.idx] ? .anchor),
        P = (p ? .kind === `step` ? N.steps[p.idx] : void 0) ? .act === `click`,
        I = E ? .blockers,
        L = e => e ? {
            left: e.x,
            top: e.y,
            width: e.w,
            height: e.h,
            display: e.show ? `block` : `none`
        } : {},
        de = { ...E ? {
                left: E.left,
                top: E.top
            } : {},
            ...E ? .arrowX === void 0 ? {} : {
                "--gd-ax": `${E.arrowX}px`
            },
            ...E ? .arrowY === void 0 ? {} : {
                "--gd-ay": `${E.arrowY}px`
            },
            ...x ? {
                transition: `none`
            } : {},
            ...p ? {} : {
                visibility: `hidden`,
                pointerEvents: `none`
            },
            ...p && p.kind === `step` && (p.idx !== n || g) ? {
                pointerEvents: `none`
            } : {}
        },
        R = `${E&&E.side!==`none`?`p-${E.side}`:`p-none`}${g&&p?` fade`:``}`;
    return (0, Hn.createPortal)((0, X.jsxs)(`div`, {
        id: `gdTour`,
        className: [`on`, le ? `gd-cardmode` : ``, P && !le ? `gd-trymode` : ``].filter(Boolean).join(` `),
        "aria-hidden": `false`,
        children: [(0, X.jsx)(`div`, {
            className: `gd-blk`,
            id: `gdBlkT`,
            "aria-hidden": `true`,
            style: L(I ? .T)
        }), (0, X.jsx)(`div`, {
            className: `gd-blk`,
            id: `gdBlkR`,
            "aria-hidden": `true`,
            style: L(I ? .R)
        }), (0, X.jsx)(`div`, {
            className: `gd-blk`,
            id: `gdBlkB`,
            "aria-hidden": `true`,
            style: L(I ? .B)
        }), (0, X.jsx)(`div`, {
            className: `gd-blk`,
            id: `gdBlkL`,
            "aria-hidden": `true`,
            style: L(I ? .L)
        }), (0, X.jsx)(`div`, {
            className: `gd-blk`,
            id: `gdBlkH`,
            "aria-hidden": `true`,
            style: L(I ? .H)
        }), (0, X.jsx)(`div`, {
            id: `gdHole`,
            style: { ...E ? .hole ? {
                    left: E.hole.left,
                    top: E.hole.top,
                    width: E.hole.width,
                    height: E.hole.height
                } : {},
                ...x ? {
                    transition: `none`
                } : {}
            }
        }), (0, X.jsxs)(`div`, {
            id: `gdPop`,
            ref: ne,
            className: R,
            style: de,
            role: `dialog`,
            "aria-modal": `false`,
            "aria-labelledby": `gdPopT`,
            "aria-describedby": `gdPopB`,
            tabIndex: -1,
            children: [p ? .kind === `finish` && (0, X.jsx)(br, {
                tour: N
            }), p ? .kind === `step` && (0, X.jsx)(yr, {
                tour: N,
                idx: p.idx,
                alt: !!p.alt,
                flat: ce,
                onNext: ie,
                onKai: oe
            })]
        }), (0, X.jsx)(`div`, {
            className: `gd-sr`,
            id: `gdLive`,
            "aria-live": `polite`,
            children: C
        })]
    }), document.body)
}
var vr = e => () => W.getState().end(e);

function yr({
    tour: e,
    idx: t,
    alt: n,
    flat: r,
    onNext: i,
    onKai: a
}) {
    let o = e.steps[t],
        s = H(e, t, W(e => e.skipped)),
        c = !o.anchor,
        l = E(`copilot`),
        u = n ? o.ifMissing : void 0;
    if (u) {
        let e = vr(`unavailable`);
        return (0, X.jsxs)(X.Fragment, {
            children: [(0, X.jsx)(`button`, {
                type: `button`,
                className: `gd-pop-x`,
                style: {
                    position: `absolute`,
                    top: 12,
                    right: 12
                },
                onClick: e,
                "aria-label": `Leave the tour`,
                title: `Leave the tour (Esc)`,
                children: `✕`
            }), (0, X.jsx)(`div`, {
                className: `gd-card-ic`,
                children: `🎓`
            }), (0, X.jsx)(`div`, {
                className: `gd-pop-t`,
                id: `gdPopT`,
                children: u.t
            }), (0, X.jsx)(`div`, {
                className: `gd-pop-b`,
                id: `gdPopB`,
                children: u.b
            }), u.kai && l && (0, X.jsx)(`button`, {
                type: `button`,
                className: `gd-pop-kai`,
                onClick: a,
                children: `✦ Let Kai do this`
            }), (0, X.jsxs)(`div`, {
                className: `gd-pop-foot`,
                children: [(0, X.jsx)(`button`, {
                    type: `button`,
                    className: `gd-b sec`,
                    onClick: () => W.getState().explainAll(),
                    children: `Show me the tour anyway`
                }), (0, X.jsx)(`button`, {
                    type: `button`,
                    className: `gd-b pri`,
                    onClick: e,
                    children: `Got it`
                })]
            })]
        })
    }
    return c ? (0, X.jsxs)(X.Fragment, {
        children: [(0, X.jsx)(`button`, {
            type: `button`,
            className: `gd-pop-x`,
            style: {
                position: `absolute`,
                top: 12,
                right: 12
            },
            onClick: vr(`close`),
            "aria-label": `Leave the tour`,
            title: `Leave the tour (Esc)`,
            children: `✕`
        }), (0, X.jsx)(`div`, {
            className: `gd-card-ic`,
            children: `🎓`
        }), (0, X.jsx)(`div`, {
            className: `gd-pop-t`,
            id: `gdPopT`,
            children: o.t
        }), (0, X.jsx)(`div`, {
            className: `gd-pop-b`,
            id: `gdPopB`,
            children: o.b
        }), (0, X.jsxs)(`div`, {
            className: `gd-pop-foot`,
            children: [(0, X.jsx)(`button`, {
                type: `button`,
                className: `gd-b sec`,
                onClick: vr(`later`),
                children: `Not now`
            }), (0, X.jsx)(`button`, {
                type: `button`,
                className: `gd-b pri`,
                onClick: i,
                children: t === 0 ? `Start the tour →` : `Next →`
            })]
        })]
    }) : (0, X.jsxs)(X.Fragment, {
        children: [(0, X.jsxs)(`div`, {
            className: `gd-pop-top`,
            children: [(0, X.jsx)(`div`, {
                className: `gd-pop-eyebrow`,
                children: e.t
            }), (0, X.jsx)(`button`, {
                type: `button`,
                className: `gd-pop-x`,
                onClick: vr(`close`),
                "aria-label": `Leave the tour`,
                title: `Leave the tour (Esc)`,
                children: `✕`
            })]
        }), (0, X.jsx)(`div`, {
            className: `gd-pop-t`,
            id: `gdPopT`,
            children: o.t
        }), (0, X.jsx)(`div`, {
            className: `gd-pop-b`,
            id: `gdPopB`,
            children: o.b
        }), o.act === `click` && !r && (0, X.jsx)(`div`, {
            className: `gd-pop-try`,
            children: `👆 Try it: click the highlighted button`
        }), o.kai && l && (0, X.jsx)(`button`, {
            type: `button`,
            className: `gd-pop-kai`,
            onClick: a,
            children: `✦ Let Kai do this`
        }), (0, X.jsxs)(`div`, {
            className: `gd-pop-foot`,
            children: [(0, X.jsx)(`div`, {
                className: `gd-dots`,
                "aria-hidden": `true`,
                children: s.live.map(e => (0, X.jsx)(`i`, {
                    className: e < t ? `done` : e === t ? `cur` : ``
                }, e))
            }), (0, X.jsxs)(`span`, {
                className: `gd-count`,
                children: [s.n, ` of `, s.m]
            }), s.hasPrev && (0, X.jsx)(`button`, {
                type: `button`,
                className: `gd-b txt`,
                onClick: () => W.getState().back(),
                children: `Back`
            }), (0, X.jsx)(`button`, {
                type: `button`,
                className: `gd-b pri`,
                onClick: i,
                children: t === s.live[s.live.length - 1] ? `Finish` : o.act === `click` && !r ? `Do it for me →` : `Next →`
            })]
        }), t <= 1 && (0, X.jsxs)(`div`, {
            className: `gd-keys`,
            children: [(0, X.jsx)(`kbd`, {
                children: `→`
            }), ` next · `, (0, X.jsx)(`kbd`, {
                children: `←`
            }), ` back · `, (0, X.jsx)(`kbd`, {
                children: `Esc`
            }), ` leave`]
        })]
    })
}

function br({
    tour: e
}) {
    let t = W.getState(),
        n = e.next ? B(e.next) : void 0,
        r = n && !t.done.includes(n.id) && !Se(n, Ae(t.viewer)) ? n : null,
        i = () => W.getState().end(`done`);
    return (0, X.jsxs)(X.Fragment, {
        children: [(0, X.jsx)(`button`, {
            type: `button`,
            className: `gd-pop-x`,
            style: {
                position: `absolute`,
                top: 12,
                right: 12
            },
            onClick: i,
            "aria-label": `Close`,
            title: `Close`,
            children: `✕`
        }), (0, X.jsx)(`div`, {
            className: `gd-card-ic ok`,
            children: `✓`
        }), (0, X.jsx)(`div`, {
            className: `gd-pop-t`,
            id: `gdPopT`,
            children: e.doneT || `Tour complete`
        }), (0, X.jsx)(`div`, {
            className: `gd-pop-b`,
            id: `gdPopB`,
            children: e.doneB
        }), (0, X.jsxs)(`div`, {
            className: `gd-pop-foot`,
            children: [(0, X.jsx)(`button`, {
                type: `button`,
                className: `gd-b ${r?`sec`:`pri`}`,
                onClick: i,
                children: e.group === `start` ? `Done` : `Do it now`
            }), e.video && U(e.video, Ae(t.viewer)) && (0, X.jsxs)(`button`, {
                type: `button`,
                className: `gd-b sec`,
                onClick: () => {
                    let t = e.video;
                    i(), Ee(t, `finish`)
                },
                children: [`▶ Watch`, P(e.video) ? .dur ? ` · ${P(e.video)?.dur}` : ``]
            }), r && (0, X.jsxs)(`button`, {
                type: `button`,
                className: `gd-b pri`,
                onClick: () => W.getState().start(r.id, `next`),
                children: [`Next: `, r.t, ` →`]
            })]
        })]
    })
}

function xr() {
    let e = W(e => e.video),
        t = e ? P(e) : void 0,
        n = R(t);
    return (0, X.jsx)(re, {
        open: n,
        onOpenChange: e => {
            e || W.getState().closeVideo()
        },
        children: n && t ? (0, X.jsx)(wr, {
            v: t
        }, t.id) : null
    })
}
var Sr = e => `${Math.floor(e/60)}:${`0${Math.floor(e%60)}`.slice(-2)}`,
    Cr = [25, 50, 75, 100];

function wr({
    v: e
}) {
    let t = De(),
        n = (0, Y.useRef)(null),
        r = (0, Y.useRef)(null),
        i = (0, Y.useRef)(new Set),
        [a, o] = (0, Y.useState)(-1),
        [s, c] = (0, Y.useState)(!1),
        [l, u] = (0, Y.useState)(0),
        [d] = (0, Y.useState)(() => typeof document > `u` ? null : document.activeElement),
        f = e.chapters ? ? [],
        p = (e.tours ? ? []).map(B).filter(e => e && N(e, t)),
        m = !e.src && e.youtubeId ? e.youtubeId : null,
        h = () => {
            let t = n.current;
            if (!t) return;
            let r = t.currentTime,
                a = t.duration || 0,
                s = -1;
            if (f.forEach((e, t) => {
                    e.at <= r + .2 && (s = t)
                }), o(s), !(!a || !Number.isFinite(a)))
                for (let t of Cr) !i.current.has(t) && r / a * 100 >= t - .5 && (i.current.add(t), V(`guide_video_progress`, {
                    video: e.id,
                    pct: t
                }))
        },
        g = (e, t) => {
            if (m) {
                u(Math.floor(e)), o(t);
                return
            }
            let r = n.current;
            if (r) try {
                r.currentTime = e;
                let t = r.play();
                t && typeof t.catch == `function` && t.catch(() => {})
            } catch {}
        },
        _ = e => {
            let t = W.getState();
            t.closeVideo(), t.start(e, `video`)
        };
    return (0, X.jsx)(ne, {
        children: (0, X.jsx)(k, {
            id: `gdPlayer`,
            className: `on`,
            [ve]: ``,
            onOpenAutoFocus: e => {
                e.preventDefault(), r.current ? .focus()
            },
            onCloseAutoFocus: e => {
                e.preventDefault(), d ? .isConnected && d.focus()
            },
            onClick: e => {
                e.target === e.currentTarget && W.getState().closeVideo()
            },
            children: (0, X.jsxs)(`div`, {
                className: `gd-pl`,
                style: {
                    position: `relative`
                },
                children: [(0, X.jsx)(M, {
                    asChild: !0,
                    children: (0, X.jsx)(`button`, {
                        ref: r,
                        type: `button`,
                        className: `gd-pl-x`,
                        "aria-label": `Close video`,
                        children: `✕`
                    })
                }), (0, X.jsx)(`div`, {
                    className: `gd-pl-main`,
                    children: m ? (0, X.jsx)(`iframe`, {
                        title: e.t,
                        src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(m)}${l?`?start=${l}`:``}`,
                        allow: `encrypted-media; picture-in-picture; fullscreen`,
                        allowFullScreen: !0,
                        referrerPolicy: `strict-origin-when-cross-origin`
                    }) : (0, X.jsxs)(X.Fragment, {
                        children: [(0, X.jsx)(`video`, {
                            id: `gdVideoEl`,
                            ref: n,
                            controls: !0,
                            playsInline: !0,
                            preload: `metadata`,
                            poster: e.poster,
                            src: e.src ? ? void 0,
                            onTimeUpdate: h,
                            onError: () => c(!0)
                        }), (0, X.jsx)(`div`, {
                            className: `gd-pl-err${s?` on`:``}`,
                            id: `gdVideoErr`,
                            children: (0, X.jsxs)(`div`, {
                                children: [(0, X.jsx)(`b`, {
                                    children: `This video could not load`
                                }), (0, X.jsx)(`br`, {}), `Check your connection and try again.`]
                            })
                        })]
                    })
                }), (0, X.jsxs)(`div`, {
                    className: `gd-pl-side`,
                    children: [(0, X.jsx)(j, {
                        asChild: !0,
                        children: (0, X.jsx)(`div`, {
                            className: `gd-pl-t`,
                            children: e.t
                        })
                    }), (0, X.jsx)(A, {
                        asChild: !0,
                        children: (0, X.jsxs)(`div`, {
                            className: `gd-pl-d`,
                            children: [e.d, e.dur ? ` · ${e.dur}` : ``]
                        })
                    }), f.length > 0 && (0, X.jsxs)(X.Fragment, {
                        children: [(0, X.jsx)(`div`, {
                            className: `gd-sec-h`,
                            children: `Chapters`
                        }), f.map((e, t) => (0, X.jsxs)(`button`, {
                            type: `button`,
                            className: `gd-ch${t===a?` cur`:``}`,
                            "data-at": e.at,
                            onClick: () => g(e.at, t),
                            children: [(0, X.jsx)(`time`, {
                                children: Sr(e.at)
                            }), (0, X.jsx)(`span`, {
                                children: e.t
                            })]
                        }, `${e.at}-${e.t}`))]
                    }), p.length > 0 && (0, X.jsxs)(X.Fragment, {
                        children: [(0, X.jsx)(`div`, {
                            className: `gd-sec-h`,
                            style: {
                                marginTop: 14
                            },
                            children: `Now try it yourself`
                        }), p.map(e => e ? (0, X.jsxs)(`button`, {
                            type: `button`,
                            className: `gd-mini pri`,
                            style: {
                                marginBottom: 6,
                                padding: `8px 10px`,
                                textAlign: `left`
                            },
                            onClick: () => _(e.id),
                            children: [`▶ Tour: `, e.t]
                        }, e.id) : null)]
                    })]
                })]
            })
        })
    })
}

function Tr({
    userId: e
}) {
    return an(e), (0, Y.useEffect)(() => dn(), []), (0, X.jsxs)(X.Fragment, {
        children: [(0, X.jsx)(Vn, {}), (0, X.jsx)(Gn, {}), (0, X.jsx)(nr, {}), (0, X.jsx)(xr, {})]
    })
}
var Er = 3e4,
    Dr = {
        link: typeof window > `u` ? null : Jt(window.location.search),
        at: Date.now()
    };

function Or() {
    let {
        link: e,
        at: t
    } = Dr;
    return Dr.link = null, e && Date.now() - t < Er ? e : null
}

function kr(e) {
    return e.org ? .id ? `${e.org.id}:${e.id}` : e.id
}

function Ar({
    user: e,
    shell: t = !1
}) {
    let n = a(),
        [r, i] = (0, Y.useState)(() => Or() ? ? Jt(window.location.search)),
        {
            role: o,
            capabilities: s,
            isAttendanceAdmin: c,
            isLeaveAdmin: l
        } = e,
        u = kr(e);
    return (0, Y.useEffect)(() => {
        let e = W.getState();
        e.load(Ce(u), de({
            role: o,
            capabilities: s,
            isAttendanceAdmin: c,
            isLeaveAdmin: l
        })), t || e.markSynced();
        let n = () => W.getState().flush();
        return window.addEventListener(`pagehide`, n), () => {
            window.removeEventListener(`pagehide`, n);
            let e = W.getState();
            e.tourId && e.end(`unmount`), e.flush(), S(), e.reset()
        }
    }, [u, o, s, c, l, t]), (0, Y.useEffect)(() => {
        let e = Ce(u),
            t = t => {
                if (t.key !== e || t.newValue == null) return;
                let n = W.getState();
                n.userKey === e && n.adopt(G(e))
            };
        return window.addEventListener(`storage`, t), () => window.removeEventListener(`storage`, t)
    }, [u]), (0, Y.useEffect)(() => n.subscribe(`onBeforeNavigate`, e => {
        let t = e.toLocation,
            n = Jt(t.searchStr ? ? ``) ? ? Jt(t.href ? ? ``);
        n && i(n)
    }), [n]), (0, Y.useEffect)(() => {
        r && (qt(window.location.search) && n.navigate({
            to: `.`,
            search: e => {
                let {
                    guide: t,
                    guide_from: n,
                    ...r
                } = e ? ? {};
                return r
            },
            replace: !0
        }).catch(() => {
            window.history.replaceState(window.history.state, ``, window.location.pathname + Yt(window.location.search) + window.location.hash)
        }), W.getState().start(r.id, r.from), i(null))
    }, [r, n]), (0, X.jsxs)(X.Fragment, {
        children: [(0, X.jsx)(_r, {}), t && (0, X.jsx)(Tr, {
            userId: u
        })]
    })
}

function jr({
    user: e
}) {
    return T(`guide.v1`) ? (0, X.jsx)(Ar, {
        user: e,
        shell: !0
    }, kr(e)) : null
}

function Mr(e) {
    return e === `localhost` || e.startsWith(`127.`) || e.split(`.`)[0] === `app`
}

function Nr(e) {
    return {
        len: e.length >= 8,
        low: /[a-z]/.test(e),
        up: /[A-Z]/.test(e),
        num: /[0-9]/.test(e) || /[!@#$%^&*()?_\-+=/{}[\]|\\:;'"<>,.]/.test(e)
    }
}
var Pr = {
    len: `At least 8 characters long`,
    low: `One lowercase character`,
    up: `One uppercase character`,
    num: `One number or symbol`
};

function Fr({
    onClose: e
}) {
    let {
        toast: t
    } = _(), [n, r] = (0, Y.useState)(``), [i, a] = (0, Y.useState)(``), [o, s] = (0, Y.useState)(``), [c, l] = (0, Y.useState)(!1), d = Nr(i), f = d.len && d.low && d.up && d.num;
    async function p() {
        if (!n) {
            t({
                title: `Enter your old password`,
                variant: `error`
            });
            return
        }
        if (!f) {
            t({
                title: `New password does not meet all requirements`,
                variant: `error`
            });
            return
        }
        if (i !== o) {
            t({
                title: `New and confirm passwords do not match`,
                variant: `error`
            });
            return
        }
        if (i === n) {
            t({
                title: `New password must differ from the old one`,
                variant: `error`
            });
            return
        }
        l(!0);
        try {
            await u(`/kapi/v1/auth/change-password/`, {
                method: `POST`,
                body: JSON.stringify({
                    old_password: n,
                    new_password: i,
                    confirm_password: o
                })
            }), t({
                title: `Password updated successfully`,
                variant: `success`
            }), e()
        } catch (e) {
            t({
                title: e ? .error || e ? .message || `Failed to update password`,
                variant: `error`
            })
        } finally {
            l(!1)
        }
    }
    return (0, X.jsx)(`div`, {
        style: {
            position: `fixed`,
            inset: 0,
            background: `rgba(15,18,30,.52)`,
            backdropFilter: `blur(6px)`,
            zIndex: 1e3,
            display: `flex`,
            alignItems: `center`,
            justifyContent: `center`
        },
        onMouseDown: t => {
            t.target === t.currentTarget && e()
        },
        children: (0, X.jsxs)(`div`, {
            style: {
                background: `var(--surface, #fff)`,
                borderRadius: 16,
                width: 420,
                maxWidth: `92vw`,
                boxShadow: `0 24px 64px rgba(15,18,30,.28)`,
                padding: `22px 24px`
            },
            children: [(0, X.jsx)(`div`, {
                style: {
                    fontSize: 16,
                    fontWeight: 800,
                    marginBottom: 16
                },
                children: `Change Password`
            }), (0, X.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, X.jsx)(`label`, {
                    className: `form-label`,
                    children: `Old Password`
                }), (0, X.jsx)(`input`, {
                    type: `password`,
                    className: `form-input`,
                    autoComplete: `current-password`,
                    placeholder: `Enter current password`,
                    value: n,
                    onChange: e => r(e.target.value)
                })]
            }), (0, X.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, X.jsx)(`label`, {
                    className: `form-label`,
                    children: `New Password`
                }), (0, X.jsx)(`input`, {
                    type: `password`,
                    className: `form-input`,
                    autoComplete: `new-password`,
                    placeholder: `Enter new password`,
                    value: i,
                    onChange: e => a(e.target.value)
                })]
            }), (0, X.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, X.jsx)(`label`, {
                    className: `form-label`,
                    children: `Confirm Password`
                }), (0, X.jsx)(`input`, {
                    type: `password`,
                    className: `form-input`,
                    autoComplete: `new-password`,
                    placeholder: `Re-enter new password`,
                    value: o,
                    onChange: e => s(e.target.value)
                })]
            }), (0, X.jsx)(`div`, {
                style: {
                    display: `flex`,
                    flexDirection: `column`,
                    gap: 6,
                    margin: `4px 0 4px`
                },
                children: Object.keys(Pr).map(e => (0, X.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 8,
                        fontSize: 12,
                        color: d[e] ? `var(--success, #16a34a)` : `var(--ink-muted, #667085)`
                    },
                    children: [(0, X.jsx)(`span`, {
                        style: {
                            width: 8,
                            height: 8,
                            borderRadius: `50%`,
                            flexShrink: 0,
                            background: d[e] ? `var(--success, #16a34a)` : `rgba(15,18,30,.2)`
                        }
                    }), Pr[e]]
                }, e))
            }), (0, X.jsxs)(`div`, {
                className: `modal-footer`,
                children: [(0, X.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs`,
                    onClick: e,
                    disabled: c,
                    children: `Cancel`
                }), (0, X.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp`,
                    onClick: () => void p(),
                    disabled: c,
                    children: c ? `Updating…` : `Update Password`
                })]
            })]
        })
    })
}

function Ir() {
    let e = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/);
    return e ? decodeURIComponent(e[1]) : ``
}

function Lr() {
    let [e, t] = (0, Y.useState)(!1), [n, r] = (0, Y.useState)([]), [i, a] = (0, Y.useState)(0), [s, c] = (0, Y.useState)(`idle`), l = (0, Y.useRef)(null), u = o();
    async function d() {
        c(`loading`);
        try {
            let e = await fetch(`/notifications/`, {
                credentials: `include`,
                headers: {
                    Accept: `application/json`
                }
            });
            if (!e.ok) throw Error(String(e.status));
            let t = await e.json();
            r(Array.isArray(t.notifications) ? t.notifications : []), a(typeof t.count == `number` ? t.count : 0), c(`idle`)
        } catch {
            c(`error`)
        }
    }(0, Y.useEffect)(() => {
        d()
    }, []), (0, Y.useEffect)(() => {
        if (!e) return;

        function n(e) {
            l.current && !l.current.contains(e.target) && t(!1)
        }

        function r(e) {
            e.key === `Escape` && t(!1)
        }
        return document.addEventListener(`mousedown`, n), document.addEventListener(`keydown`, r), () => {
            document.removeEventListener(`mousedown`, n), document.removeEventListener(`keydown`, r)
        }
    }, [e]);

    function f(e) {
        fetch(`/notifications/markAsRead/`, {
            method: `PUT`,
            credentials: `include`,
            headers: {
                "Content-Type": `application/json`,
                "X-CSRFToken": Ir()
            },
            body: JSON.stringify([e.uuid])
        }).then(() => d()).catch(() => {}), t(!1), u({
            to: Be({
                link: e.link || ``,
                category: e.category ? ? `system`
            })
        })
    }
    return (0, X.jsxs)(`div`, {
        ref: l,
        style: {
            position: `relative`
        },
        children: [(0, X.jsxs)(`button`, {
            type: `button`,
            className: `t-icon-btn`,
            title: `Notifications`,
            "aria-label": `Notifications`,
            onClick: () => {
                t(e => !e), e || d()
            },
            children: [(0, X.jsxs)(`svg`, {
                width: `18`,
                height: `18`,
                viewBox: `0 0 20 20`,
                fill: `none`,
                stroke: `currentColor`,
                strokeWidth: `1.6`,
                children: [(0, X.jsx)(`path`, {
                    d: `M10 2a5 5 0 0 0-5 5c0 4-1.5 5.5-2 6h14c-.5-.5-2-2-2-6a5 5 0 0 0-5-5Z`,
                    strokeLinejoin: `round`
                }), (0, X.jsx)(`path`, {
                    d: `M8 16a2 2 0 0 0 4 0`,
                    strokeLinecap: `round`
                })]
            }), i > 0 && (0, X.jsx)(`span`, {
                className: `t-notif-dot`,
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    justifyContent: `center`,
                    minWidth: 15,
                    height: 15,
                    padding: `0 3px`,
                    borderRadius: 8,
                    background: `var(--danger, #E0353B)`,
                    color: `#fff`,
                    fontSize: 9,
                    fontWeight: 800,
                    lineHeight: 1
                },
                children: i > 9 ? `9+` : i
            })]
        }), e && (0, X.jsxs)(`div`, {
            style: {
                position: `absolute`,
                top: `calc(100% + 8px)`,
                right: 0,
                width: 320,
                maxHeight: 420,
                overflowY: `auto`,
                background: `var(--surface, #fff)`,
                border: `1px solid var(--edge, rgba(15,18,30,.12))`,
                borderRadius: 14,
                boxShadow: `0 16px 40px -8px rgba(15,18,30,.22)`,
                zIndex: 1e4,
                backdropFilter: `blur(16px)`
            },
            children: [(0, X.jsxs)(`div`, {
                style: {
                    padding: `11px 14px`,
                    fontSize: 13,
                    fontWeight: 700,
                    borderBottom: `1px solid var(--edge, rgba(15,18,30,.1))`,
                    display: `flex`,
                    justifyContent: `space-between`,
                    alignItems: `center`
                },
                children: [(0, X.jsx)(`span`, {
                    children: `Notifications`
                }), i > 0 && (0, X.jsxs)(`span`, {
                    style: {
                        fontSize: 11,
                        color: `var(--ink-muted)`
                    },
                    children: [i, ` unread`]
                })]
            }), s === `loading` && (0, X.jsx)(`div`, {
                style: {
                    padding: `18px 14px`,
                    fontSize: 12.5,
                    color: `var(--ink-muted)`
                },
                children: `Loading…`
            }), s === `error` && (0, X.jsx)(`div`, {
                style: {
                    padding: `18px 14px`,
                    fontSize: 12.5,
                    color: `var(--danger)`
                },
                children: `Couldn’t load notifications.`
            }), s === `idle` && n.length === 0 && (0, X.jsx)(`div`, {
                style: {
                    padding: `26px 14px`,
                    fontSize: 12.5,
                    color: `var(--ink-muted)`,
                    textAlign: `center`
                },
                children: `You’re all caught up 🎉`
            }), s === `idle` && n.map(e => (0, X.jsxs)(`button`, {
                type: `button`,
                onClick: () => f(e),
                style: {
                    display: `block`,
                    width: `100%`,
                    textAlign: `left`,
                    padding: `11px 14px`,
                    border: `none`,
                    borderBottom: `1px solid var(--edge-soft, rgba(15,18,30,.06))`,
                    background: `transparent`,
                    cursor: `pointer`
                },
                children: [(0, X.jsx)(`div`, {
                    style: {
                        fontSize: 12.5,
                        fontWeight: 600,
                        color: `var(--ink)`,
                        marginBottom: 2
                    },
                    children: e.title || `Notification`
                }), (0, X.jsx)(`div`, {
                    style: {
                        fontSize: 11.5,
                        color: `var(--ink-muted)`,
                        lineHeight: 1.45
                    },
                    children: e.message
                })]
            }, e.uuid))]
        })]
    })
}

function Rr() {
    let e = T(`copilot`),
        t = T(`onboarding.v2`),
        {
            data: n
        } = rt(t && !e),
        r = n ? .onboarding_kai,
        i = !e && t && (r ? .e2e === !0 || r ? .setup_grace === !0);
    return (0, Y.useEffect)(() => {
        ot.getState().setupOnly !== i && ot.setState({
            setupOnly: i
        }), i && at()
    }, [i]), {
        full: e,
        setup: i
    }
}

function zr() {
    return (0, X.jsx)(`svg`, {
        fill: `currentColor`,
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        children: (0, X.jsx)(`path`, {
            d: `M2 11l8-9 8 9v7a1 1 0 01-1 1h-4v-5H7v5H3a1 1 0 01-1-1z`
        })
    })
}

function Br() {
    return (0, X.jsxs)(`svg`, {
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        children: [(0, X.jsx)(`path`, {
            d: `M3 4h14M3 10h14M3 16h14`
        }), (0, X.jsx)(`circle`, {
            cx: `6`,
            cy: `4`,
            r: `1.4`,
            fill: `currentColor`
        }), (0, X.jsx)(`circle`, {
            cx: `13`,
            cy: `10`,
            r: `1.4`,
            fill: `currentColor`
        }), (0, X.jsx)(`circle`, {
            cx: `9`,
            cy: `16`,
            r: `1.4`,
            fill: `currentColor`
        })]
    })
}

function Vr() {
    return (0, X.jsxs)(`svg`, {
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        children: [(0, X.jsx)(`path`, {
            d: `M4 4h12v12H4z`,
            opacity: `.4`
        }), (0, X.jsx)(`path`, {
            d: `M7 4v12M13 4v12M4 8h12M4 12h12`
        }), (0, X.jsx)(`circle`, {
            cx: `10`,
            cy: `10`,
            r: `1.6`,
            fill: `currentColor`
        })]
    })
}

function Hr() {
    return (0, X.jsxs)(`svg`, {
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        children: [(0, X.jsx)(`rect`, {
            x: `3`,
            y: `3`,
            width: `14`,
            height: `14`,
            rx: `3`
        }), (0, X.jsx)(`path`, {
            d: `M6 8h8M6 11h5M10 14h4`
        }), (0, X.jsx)(`circle`, {
            cx: `14.5`,
            cy: `11`,
            r: `.9`,
            fill: `currentColor`
        })]
    })
}

function Ur() {
    return (0, X.jsxs)(`svg`, {
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        children: [(0, X.jsx)(`circle`, {
            cx: `10`,
            cy: `6`,
            r: `2.6`
        }), (0, X.jsx)(`path`, {
            d: `M5 17c0-2.76 2.24-5 5-5s5 2.24 5 5`
        }), (0, X.jsx)(`circle`, {
            cx: `4`,
            cy: `9`,
            r: `1.6`
        }), (0, X.jsx)(`circle`, {
            cx: `16`,
            cy: `9`,
            r: `1.6`
        }), (0, X.jsx)(`path`, {
            d: `M1.5 14.5c.5-1.6 1.8-2.5 3-2.5M18.5 14.5c-.5-1.6-1.8-2.5-3-2.5`
        })]
    })
}

function Wr() {
    return (0, X.jsxs)(`svg`, {
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        children: [(0, X.jsx)(`rect`, {
            x: `2.5`,
            y: `4`,
            width: `15`,
            height: `12`,
            rx: `2`
        }), (0, X.jsx)(`circle`, {
            cx: `7`,
            cy: `9`,
            r: `1.8`
        }), (0, X.jsx)(`path`, {
            d: `M4.6 14c.3-1.4 1.3-2.2 2.4-2.2s2.1.8 2.4 2.2`
        }), (0, X.jsx)(`path`, {
            d: `M12 8.5h3.5M12 11h2.5`
        })]
    })
}

function Gr() {
    return (0, X.jsxs)(`svg`, {
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        children: [(0, X.jsx)(`circle`, {
            cx: `10`,
            cy: `7`,
            r: `2.5`
        }), (0, X.jsx)(`path`, {
            d: `M5 17c0-2.76 2.24-5 5-5s5 2.24 5 5`
        }), (0, X.jsx)(`path`, {
            d: `M10 14l2 3M10 14l-2 3`,
            strokeWidth: `1`,
            opacity: `.5`
        })]
    })
}

function Kr() {
    return (0, X.jsxs)(`svg`, {
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        children: [(0, X.jsx)(`path`, {
            d: `M10 2l6 2.2v4.3c0 4-2.7 6.6-6 8.3-3.3-1.7-6-4.3-6-8.3V4.2L10 2z`
        }), (0, X.jsx)(`path`, {
            d: `M7.3 10l1.9 1.9 3.6-3.8`,
            strokeLinecap: `round`,
            strokeLinejoin: `round`
        })]
    })
}

function qr() {
    return (0, X.jsxs)(`svg`, {
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        children: [(0, X.jsx)(`rect`, {
            x: `2`,
            y: `2`,
            width: `16`,
            height: `16`,
            rx: `3`
        }), (0, X.jsx)(`path`, {
            d: `M6 7h8M6 10h8M6 13h5`
        })]
    })
}

function Jr() {
    return (0, X.jsxs)(`svg`, {
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        children: [(0, X.jsx)(`rect`, {
            x: `4`,
            y: `2.5`,
            width: `12`,
            height: `15`,
            rx: `1.5`
        }), (0, X.jsx)(`path`, {
            d: `M7 6.5h6M7 9.5h6M7 12.5h4`
        })]
    })
}

function Yr() {
    return (0, X.jsxs)(`svg`, {
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        children: [(0, X.jsx)(`path`, {
            d: `M5 2.5h10v15l-2-1.2-2 1.2-2-1.2-2 1.2-2-1.2z`
        }), (0, X.jsx)(`path`, {
            d: `M8 7h4M8 10h4`
        })]
    })
}

function Xr() {
    return (0, X.jsxs)(`svg`, {
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        children: [(0, X.jsx)(`path`, {
            d: `M10 2.5l6 2.2v4.6c0 3.6-2.5 6.2-6 8.2-3.5-2-6-4.6-6-8.2V4.7z`
        }), (0, X.jsx)(`path`, {
            d: `M7.6 10l1.8 1.8 3.2-3.6`
        })]
    })
}

function Zr() {
    return (0, X.jsxs)(`svg`, {
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        children: [(0, X.jsx)(`circle`, {
            cx: `10`,
            cy: `10`,
            r: `7.5`
        }), (0, X.jsx)(`path`, {
            d: `M10 5.5V10l3 2`
        })]
    })
}

function Qr() {
    return (0, X.jsxs)(`svg`, {
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.7`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        children: [(0, X.jsx)(`rect`, {
            x: `3`,
            y: `4.6`,
            width: `14`,
            height: `12.4`,
            rx: `2`
        }), (0, X.jsx)(`path`, {
            d: `M3 8.4h14M6.8 2.8v3.2M13.2 2.8v3.2`
        }), (0, X.jsx)(`path`, {
            d: `M9.1 11.2l.62 1.4 1.5.2-1.1 1.05.28 1.5-1.3-.72-1.3.72.28-1.5-1.1-1.05 1.5-.2z`,
            fill: `currentColor`,
            stroke: `none`
        })]
    })
}

function $r() {
    return (0, X.jsxs)(`svg`, {
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        children: [(0, X.jsx)(`rect`, {
            x: `3`,
            y: `4`,
            width: `14`,
            height: `9`,
            rx: `1.5`
        }), (0, X.jsx)(`path`, {
            d: `M7 16.5h6M10 13v3.5`
        })]
    })
}

function ei() {
    return (0, X.jsxs)(`svg`, {
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        "aria-hidden": `true`,
        children: [(0, X.jsx)(`path`, {
            d: `M4.5 2.5h11v15h-11z`
        }), (0, X.jsx)(`path`, {
            d: `M7 6.5h6M7 10h6M7 13.5h3.5`
        })]
    })
}

function ti() {
    return (0, X.jsxs)(`svg`, {
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        children: [(0, X.jsx)(`rect`, {
            x: `3`,
            y: `3`,
            width: `14`,
            height: `14`,
            rx: `2`
        }), (0, X.jsx)(`path`, {
            d: `M7 10h6M7 13h4M7 7h4`
        })]
    })
}

function ni() {
    return (0, X.jsxs)(`svg`, {
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        children: [(0, X.jsx)(`rect`, {
            x: `3`,
            y: `4.5`,
            width: `14`,
            height: `11`,
            rx: `2`
        }), (0, X.jsx)(`path`, {
            d: `M3.5 5.5 10 11l6.5-5.5`
        })]
    })
}

function ri() {
    return (0, X.jsxs)(`svg`, {
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        children: [(0, X.jsx)(`path`, {
            d: `M10 2a6 6 0 016 6c0 5 2 6 2 6H2s2-1 2-6a6 6 0 016-6z`
        }), (0, X.jsx)(`path`, {
            d: `M8.5 17.5a1.5 1.5 0 003 0`
        })]
    })
}

function ii() {
    return (0, X.jsxs)(`svg`, {
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        children: [(0, X.jsx)(`circle`, {
            cx: `10`,
            cy: `10`,
            r: `3`
        }), (0, X.jsx)(`path`, {
            d: `M10 1v2m0 14v2M1 10h2m14 0h2m-2.93-6.07l-1.41 1.41M4.34 15.66l-1.41 1.41M17.07 15.66l-1.41-1.41M4.34 4.34L2.93 2.93`
        })]
    })
}

function ai() {
    return (0, X.jsxs)(`svg`, {
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        children: [(0, X.jsx)(`path`, {
            d: `M3 10l3 3 5-6`
        }), (0, X.jsx)(`path`, {
            d: `M12 4h5M12 8h5M12 12h3M12 16h5`
        })]
    })
}

function oi() {
    return (0, X.jsxs)(`svg`, {
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        children: [(0, X.jsx)(`path`, {
            d: `M6 4h8a1 1 0 011 1v12l-5-2.4L5 17V5a1 1 0 011-1z`
        }), (0, X.jsx)(`path`, {
            d: `M7.6 8.2h4.8M7.6 11h3.2`
        })]
    })
}

function si() {
    return (0, X.jsxs)(`svg`, {
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        children: [(0, X.jsx)(`path`, {
            d: `M10 2l1.8 4.6L16.5 8l-4.7 1.4L10 14l-1.8-4.6L3.5 8l4.7-1.4z`
        }), (0, X.jsx)(`path`, {
            d: `M15.5 13l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z`
        })]
    })
}

function ci() {
    return (0, X.jsx)(`svg`, {
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `2`,
        viewBox: `0 0 16 16`,
        width: `16`,
        height: `16`,
        children: (0, X.jsx)(`path`, {
            d: `M2 4h12M2 8h12M2 12h12`
        })
    })
}

function li() {
    return (0, X.jsxs)(`svg`, {
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `2`,
        viewBox: `0 0 16 16`,
        width: `16`,
        height: `16`,
        children: [(0, X.jsx)(`circle`, {
            cx: `6.5`,
            cy: `6.5`,
            r: `5`
        }), (0, X.jsx)(`path`, {
            d: `M11 11l3 3`
        })]
    })
}

function ui() {
    return (0, X.jsx)(`svg`, {
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `2`,
        viewBox: `0 0 10 10`,
        width: `9`,
        height: `9`,
        children: (0, X.jsx)(`path`, {
            d: `M2 3.5l3 3 3-3`
        })
    })
}

function di() {
    return (0, X.jsxs)(`svg`, {
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
        children: [(0, X.jsx)(`path`, {
            d: `M10 9.25v4.5`
        }), (0, X.jsx)(`path`, {
            d: `M7 7.6a5 5 0 0 1 6 0M7.2 11.4a3 3 0 0 1 5.6 0`
        }), (0, X.jsx)(`path`, {
            d: `M4.6 5.6a8 8 0 0 1 10.8 0`
        })]
    })
}

function fi() {
    return (0, X.jsxs)(`svg`, {
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        children: [(0, X.jsx)(`path`, {
            d: `M2.5 5.5h15v9h-15z`
        }), (0, X.jsx)(`path`, {
            d: `M2.5 6l7.5 5 7.5-5`
        })]
    })
}

function pi() {
    return (0, X.jsxs)(`svg`, {
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        children: [(0, X.jsx)(`path`, {
            d: `M2.5 4.5h15v11h-15z`
        }), (0, X.jsx)(`path`, {
            d: `M2.5 8h15`
        }), (0, X.jsx)(`path`, {
            d: `M5.5 12h4`
        })]
    })
}

function mi() {
    return (0, X.jsxs)(`svg`, {
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        children: [(0, X.jsx)(`path`, {
            d: `M3 10a7 7 0 0 1 14 0`
        }), (0, X.jsx)(`path`, {
            d: `M3 10v3.5a1.5 1.5 0 0 0 1.5 1.5H6v-5H3z`
        }), (0, X.jsx)(`path`, {
            d: `M17 10v3.5a1.5 1.5 0 0 1-1.5 1.5H14v-5h3z`
        })]
    })
}

function hi() {
    return (0, X.jsxs)(`svg`, {
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        children: [(0, X.jsx)(`path`, {
            d: `M10 3L2 7l8 4 8-4-8-4z`
        }), (0, X.jsx)(`path`, {
            d: `M5.5 8.8V13c0 1.2 2 2.4 4.5 2.4s4.5-1.2 4.5-2.4V8.8M18 7v4.5`
        })]
    })
}

function gi() {
    return (0, X.jsx)(`svg`, {
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        children: (0, X.jsx)(`path`, {
            d: `M10 2l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4L2.2 7.7l5.4-.8z`
        })
    })
}

function _i() {
    return (0, X.jsx)(`svg`, {
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        children: (0, X.jsx)(`path`, {
            d: `M12 3H5v14h7M9 10h8m0 0l-3-3m3 3l-3 3`
        })
    })
}
var vi = () => [{
    label: `Dashboard`,
    href: `/dashboard`,
    icon: zr,
    title: `Dashboard`
}, ...E(`onboarding.v2`) ? [{
    label: `Onboarding`,
    href: `/onboarding`,
    icon: ai,
    title: `Onboarding · Setup OS (Preview)`
}] : [], ...E(`attendance.v2`) ? [{
    label: `Attendance`,
    href: `/attendance`,
    icon: Br,
    title: `Attendance · Command Center (Preview)`
}] : [], ...E(`kredsync.v3`) ? [{
    label: `Biometric`,
    href: `/biometric`,
    icon: di,
    title: `Biometric — devices, sites, agents and the punch inbox`
}] : [], ...E(`leave.v2`) ? [{
    label: `Leave`,
    href: `/leave`,
    icon: Vr,
    title: `Leave · Reimagined (Preview)`,
    hideForRoleKeys: [`finance_admin`]
}] : [], ...E(`holiday.v2`) ? [{
    label: `Holiday Calendar`,
    href: `/holiday`,
    icon: Qr,
    title: `Holiday Calendar — company holidays & multi-location calendars`
}] : [], ...E(`payroll.v2`) ? [{
    label: `Payroll`,
    href: `/payroll`,
    icon: Hr,
    title: `Payroll · Command Center (Preview)`,
    hideForRoleKeys: [`hr_executive`]
}] : [], {
    label: `Payslip Generator`,
    href: ct,
    icon: Hr,
    title: `Payroll · Payslip Generator`
}, ...E(`ca.managed`) ? [{
    label: `Payroll Inputs`,
    href: `/ca-inputs`,
    icon: Hr,
    title: `Payroll inputs for your CA`
}] : [], {
    label: `People`,
    href: `/directory`,
    icon: Ur,
    title: `People · Directory (Preview)`,
    hideForRoleKeys: [`finance_admin`]
}, ...E(`peoplexp.v2`) ? [{
    label: `PeopleXP`,
    href: `/peoplexp`,
    icon: Gr,
    title: `PeopleXP · Culture & Engagement`,
    feature: `rewards`
}] : [], ...E(`bgv.v2`) ? [{
    label: `BGV`,
    href: `/verification`,
    icon: Kr,
    title: `BGV · Background Verification (Preview)`,
    feature: `bgv`
}] : [], {
    label: `Performance`,
    href: `/pms`,
    icon: gi,
    title: `Performance · PMS (Preview)`,
    feature: `pms`
}, ...E(`learn.v2`) ? [{
    label: `Learn`,
    href: `/learn`,
    icon: hi,
    badge: `New`,
    title: `Learn · Learning Journeys (Preview)`,
    feature: `learn`
}] : [], {
    label: `Company Profile`,
    href: `/company-profile`,
    icon: qr,
    title: `Company Profile (Preview)`
}, {
    label: `My Profile`,
    href: `/my-profile`,
    icon: Ur,
    title: `My Profile (Preview)`
}, ...E(`statutory.v2`) ? [{
    label: `Compliance`,
    href: `/statutory`,
    icon: Jr,
    title: `Compliance · Statutory Engine (Preview)`
}] : [], {
    label: `Expense`,
    href: `/expense`,
    icon: Yr,
    title: `Expense · Reimagined (Preview)`,
    feature: `expense`
}, E(`timesheet.legacy`) ? {
    label: `Timesheet`,
    href: `/timesheet`,
    icon: Zr,
    title: `Timesheet`
} : {
    label: `Timesheet`,
    href: `/timesheet`,
    icon: Zr,
    title: `Timesheet · Time & Billing (Preview)`,
    feature: `timesheet`
}, {
    label: `Loans`,
    href: `/loans`,
    icon: yi,
    title: `Loans & Advances · payroll-native lending (Preview)`,
    feature: `loans`
}, ...E(`letters.v2`) ? [{
    label: `Letters`,
    href: `/letters`,
    icon: ni,
    title: `Letters · Letter Studio (Preview)`,
    feature: `letters`
}] : [], ...E(`notifications.v2`) ? [{
    label: `Notifications`,
    href: `/notifications`,
    icon: ri,
    title: `Notifications · Notification Centre`
}] : [], ...E(`exit.v2`) ? [{
    label: `E-Exit`,
    href: `/exit`,
    icon: _i,
    badge: `New`,
    title: `E-Exit · Offboarding (Preview)`,
    feature: `exit`
}] : [], {
    label: `My joining`,
    href: `/joining`,
    icon: ai,
    title: `Your onboarding steps`
}, ...E(`insurance.v2`) ? [{
    label: `Insurance`,
    href: `/insurance`,
    icon: Xr,
    title: `Insurance · Group Health (Preview)`,
    feature: `insurance`
}] : [], ...E(`assets.v2`) ? [{
    label: `Assets`,
    href: `/assets`,
    icon: $r,
    title: `Assets · Asset Management (Preview)`,
    feature: `assets`
}] : [], ...E(`surveys.v2`) ? [{
    label: `Surveys 2.0`,
    href: `/surveys`,
    icon: ei,
    badge: `New`,
    title: `Surveys · Employee Listening 2.0 (Preview)`,
    feature: `surveys`
}] : [], ...E(`hiring.v2`) ? [{
    label: `Hiring OS`,
    href: `/hiring`,
    icon: oi,
    title: `Hiring OS · ATS (Preview)`,
    feature: `hiring`
}] : [], ...E(`kaihub.v2`) ? [{
    label: `Kai Hub`,
    href: `/kaihub`,
    icon: si,
    title: `Kai Hub · AI Credits & Metering (Preview)`,
    feature: `kaihub`
}] : [], ...E(`referrals.v2`) ? [{
    label: `Referrals`,
    href: `/referrals`,
    icon: bi,
    title: `Referrals — Kredily Circle referral engine`,
    feature: `referral`
}] : [], ...E(`idstudio.v2`) ? [{
    label: `ID Studio`,
    href: `/idstudio`,
    icon: Wr,
    title: `ID Studio · Identity & Cards (Preview)`,
    feature: `idstudio`
}] : []];

function yi() {
    return (0, X.jsxs)(`svg`, {
        viewBox: `0 0 20 20`,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.7`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
        width: `16`,
        height: `16`,
        children: [(0, X.jsx)(`rect`, {
            x: `2.6`,
            y: `5`,
            width: `14.8`,
            height: `10.4`,
            rx: `2`
        }), (0, X.jsx)(`circle`, {
            cx: `10`,
            cy: `10.2`,
            r: `2.5`
        }), (0, X.jsx)(`path`, {
            d: `M5.2 7.6h.01M14.8 12.8h.01`
        })]
    })
}

function bi() {
    return (0, X.jsxs)(`svg`, {
        viewBox: `0 0 20 20`,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.7`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
        width: `16`,
        height: `16`,
        children: [(0, X.jsx)(`rect`, {
            x: `3`,
            y: `8`,
            width: `14`,
            height: `8.6`,
            rx: `1.6`
        }), (0, X.jsx)(`path`, {
            d: `M3 11h14M10 8v8.6`
        }), (0, X.jsx)(`path`, {
            d: `M10 8C8.2 8 6.3 7.2 6.3 5.6 6.3 4.5 7.2 3.7 8.2 3.7c1.3 0 1.8 1.5 1.8 4.3 0-2.8.5-4.3 1.8-4.3 1 0 1.9.8 1.9 1.9C13.7 7.2 11.8 8 10 8z`
        })]
    })
}

function xi() {
    return (0, X.jsxs)(`svg`, {
        viewBox: `0 0 20 20`,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.7`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
        width: `16`,
        height: `16`,
        children: [(0, X.jsx)(`rect`, {
            x: `2.5`,
            y: `4.5`,
            width: `15`,
            height: `11`,
            rx: `2.2`
        }), (0, X.jsx)(`path`, {
            d: `M2.5 8.2h15M5.5 12.2h3`
        })]
    })
}

function Si() {
    return (0, X.jsx)(`svg`, {
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        children: (0, X.jsx)(`path`, {
            d: `M3 16V9m4 7V5m4 11v-4m4 4V7`
        })
    })
}
var Ci = () => [...E(`wi.v2`) ? [{
        label: `Workforce Intelligence`,
        href: `/wi`,
        icon: Si,
        title: `Workforce Intelligence · analyze & ask (Preview)`,
        feature: `wi`
    }] : [], ...E(`reports.v2`) ? [{
        label: `Reports`,
        href: `/reports`,
        icon: ti,
        title: `Reports`,
        feature: `reports`
    }] : [], {
        label: `Subscription`,
        href: `/subscription`,
        icon: xi,
        title: `Subscription — plans, add-ons & billing`
    }, {
        label: `Settings`,
        href: `/settings`,
        icon: ii,
        title: `Settings`
    }, ...E(`comms.ops`) ? [{
        label: `Communications`,
        href: `/staff/communications`,
        icon: fi,
        badge: `Internal`,
        title: `Kredily Internal · campaigns, flows & nudges across all accounts`,
        showForOps: `isKredilyOps`
    }] : [], {
        label: `Subscription`,
        href: `/staff/subscription`,
        icon: pi,
        badge: `Internal`,
        title: `Kredily Internal · billing, invoices & plan changes across all accounts`,
        showForOps: `isSubscriptionOps`
    }, {
        label: `Kai Desk`,
        href: `/staff/kai-desk`,
        icon: mi,
        badge: `Internal`,
        title: `Kredily Internal · escalated Kai chats across all accounts`,
        showForOps: `isSupportStaff`
    }],
    wi = new Set([`/company-profile`, `/my-profile`, `/letters`, `/verification`, `/joining`]),
    Ti = (e, t) => t !== `prejoinee` || wi.has(e),
    Ei = [`Overview`, `Core HR`, `Time & Attendance`, `Payroll & Expenses`, `Talent`, `Insights & Reports`, `Administration`, `Kredily Internal`, `More`],
    Di = {
        "/dashboard": `Overview`,
        "/onboarding": `Core HR`,
        "/directory": `Core HR`,
        "/company-profile": `Core HR`,
        "/my-profile": `Core HR`,
        "/letters": `Core HR`,
        "/insurance": `Core HR`,
        "/exit": `Core HR`,
        "/joining": `Core HR`,
        "/notifications": `Overview`,
        "/attendance": `Time & Attendance`,
        "/leave": `Time & Attendance`,
        "/timesheet": `Time & Attendance`,
        "/holiday": `Time & Attendance`,
        "/biometric": `Time & Attendance`,
        "/payroll": `Payroll & Expenses`,
        [ct]: `Payroll & Expenses`,
        "/expense": `Payroll & Expenses`,
        "/assets": `Payroll & Expenses`,
        "/loans": `Payroll & Expenses`,
        "/ca-inputs": `Payroll & Expenses`,
        "/peoplexp": `Talent`,
        "/verification": `Talent`,
        "/pms": `Talent`,
        "/hiring": `Talent`,
        "/learn": `Talent`,
        "/surveys": `Talent`,
        "/wi": `Insights & Reports`,
        "/reports": `Insights & Reports`,
        "/statutory": `Administration`,
        "/kaihub": `Administration`,
        "/referrals": `Administration`,
        "/settings": `Administration`,
        "/subscription": `Administration`,
        "/staff/communications": `Kredily Internal`,
        "/staff/subscription": `Kredily Internal`,
        "/staff/kai-desk": `Kredily Internal`
    },
    Oi = {
        dawn: `🌅`,
        morning: `☀️`,
        midday: `🔆`,
        afternoon: `🌤`,
        dusk: `🌇`,
        night: `🌙`
    },
    ki = {
        clear: {
            icon: `☀️`,
            label: `Clear`
        },
        cloudy: {
            icon: `☁️`,
            label: `Cloudy`
        },
        rain: {
            icon: `🌧️`,
            label: `Rain`
        },
        storm: {
            icon: `⛈️`,
            label: `Storm`
        },
        fog: {
            icon: `🌫️`,
            label: `Fog`
        },
        snow: {
            icon: `❄️`,
            label: `Snow`
        },
        haze: {
            icon: `🌁`,
            label: `Haze`
        }
    },
    Ai = [`dawn`, `morning`, `midday`, `afternoon`, `dusk`, `night`],
    ji = [`clear`, `cloudy`, `rain`, `storm`, `fog`, `snow`, `haze`];

function Mi(e) {
    return e < 5 ? `night` : e < 7 ? `dawn` : e < 12 ? `morning` : e < 15 ? `midday` : e < 18 ? `afternoon` : e < 20 ? `dusk` : `night`
}
var Ni = `kredily-scene`;

function Pi() {
    let e = localStorage.getItem(Ni);
    return e && Ai.includes(e) ? e : null
}

function Fi(e, t) {
    document.documentElement.setAttribute(`data-scene`, e), document.documentElement.setAttribute(`data-weather`, t), document.body.setAttribute(`data-scene`, e), document.body.setAttribute(`data-weather`, t), e === `night` ? (document.documentElement.setAttribute(`data-night3`, ``), document.body.setAttribute(`data-night3`, ``)) : (document.documentElement.removeAttribute(`data-night3`), document.body.removeAttribute(`data-night3`), document.body.removeAttribute(`data-night2`))
}

function Ii(e) {
    let t = e.trim().split(/\s+/).filter(Boolean);
    return t.length === 0 ? `` : t.length === 1 ? t[0].slice(0, 2).toUpperCase() : (t[0][0] + t[t.length - 1][0]).toUpperCase()
}

function Li() {
    return (0, X.jsxs)(`svg`, {
        "data-testid": `av-person`,
        width: `60%`,
        height: `60%`,
        viewBox: `0 0 24 24`,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `2`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
        "aria-hidden": `true`,
        children: [(0, X.jsx)(`circle`, {
            cx: `12`,
            cy: `8`,
            r: `4`
        }), (0, X.jsx)(`path`, {
            d: `M4 21a8 8 0 0 1 16 0`
        })]
    })
}

function Ri({
    photo: e,
    initials: t
}) {
    return (0, X.jsxs)(X.Fragment, {
        children: [t, e ? (0, X.jsx)(`img`, {
            src: e,
            alt: ``,
            onError: e => {
                e.currentTarget.style.display = `none`
            },
            style: {
                position: `absolute`,
                inset: 0,
                width: `100%`,
                height: `100%`,
                objectFit: `cover`,
                borderRadius: `inherit`
            }
        }) : null]
    })
}

function zi() {
    return (0, X.jsxs)(`div`, {
        id: `app`,
        style: {
            pointerEvents: `none`
        },
        children: [(0, X.jsxs)(`div`, {
            id: `sidebar`,
            style: {
                width: 240
            },
            children: [(0, X.jsx)(`div`, {
                className: `s-logo`,
                children: (0, X.jsx)(`div`, {
                    className: `s-mark`,
                    children: `K`
                })
            }), [...[, , , , , ]].map((e, t) => (0, X.jsx)(`div`, {
                style: {
                    height: 36,
                    margin: `4px 12px`,
                    borderRadius: 10,
                    background: `rgba(91,91,255,.08)`,
                    animation: `pulse 1.5s ease-in-out infinite`
                }
            }, t))]
        }), (0, X.jsxs)(`div`, {
            id: `main`,
            children: [(0, X.jsx)(`div`, {
                id: `topbar`,
                style: {
                    background: `var(--glass-strong)`
                }
            }), (0, X.jsx)(`div`, {
                style: {
                    flex: 1,
                    padding: 24,
                    display: `flex`,
                    flexDirection: `column`,
                    gap: 16
                },
                children: [180, 80, 240, 120].map(e => (0, X.jsx)(`div`, {
                    style: {
                        height: e,
                        borderRadius: 18,
                        background: `rgba(91,91,255,.06)`,
                        animation: `pulse 1.5s ease-in-out infinite`
                    }
                }, e))
            })]
        })]
    })
}

function Bi() {
    let {
        user: e,
        isLoading: t
    } = g(), {
        open: i,
        setOpen: a
    } = Pt(), s = Ve(), l = Re();
    if (t) return (0, X.jsx)(zi, {});
    let u = c().location.pathname,
        m = T(`pms.v2`),
        _ = Ne(),
        v = e => e === `expense` && _.map && Ke(_.map.expense) !== `open` && Ke(_.map.expense_payouts) === `open` ? `expense_payouts` : e,
        y = e => {
            if (!e || !_.map) return !0;
            let t = Ke(_.map[v(e)]);
            return t === `hidden` ? !1 : t === `open` || _.full
        },
        b = T(`pms.legacy`),
        x = Le(),
        S = T(`notifications.v2`),
        C = e ? .roleKey === `ceo` || e ? .roleKey === `hr_admin` || !!e ? .isMultiCompany,
        ee = E(`onboarding.v2`),
        te = Je({
            enabled: ee
        }),
        ne = e ? .roleKey === `ceo` || e ? .roleKey === `hr_admin` || !!e ? .isMultiCompany,
        O = e ? .actualRole ? ? e ? .role ? ? `employee`,
        k = O === `admin` || O === `ceo` || !!e ? .isMultiCompany,
        re = e ? .isSettingsAdmin ? ? !1,
        A = Me(),
        j = re && e ? .actualRole !== `partner` && A.data ? .enabled === !0,
        M = et().data ? .has_journey === !0,
        ie = e ? .isAttendanceAdmin === !0,
        ae = T(`directory.v2`),
        se = T(`directory.all`),
        N = T(`directory.managers`),
        ce = k || ae && (O === `manager` ? se || N : se),
        le = (0, Y.useRef)(null),
        P = (0, Y.useRef)(null),
        [F, ue] = (0, Y.useState)(() => Pi() ? ? Mi(new Date().getHours())),
        [I, L] = (0, Y.useState)(() => localStorage.getItem(`kredily-weather`) ? ? `clear`),
        [de, R] = (0, Y.useState)(!1),
        [fe, z] = (0, Y.useState)(!1),
        [pe, B] = (0, Y.useState)(!1),
        [V, me] = (0, Y.useState)(() => {
            let e = localStorage.getItem(`kredily-sidebar-collapsed`);
            return e === null ? !0 : e === `true`
        }),
        {
            isMobile: H,
            open: he,
            setOpen: ge
        } = pt(u),
        _e = Rr(),
        ve = _e.full || _e.setup && u.startsWith(`/onboarding`),
        U = gt(u, H, ve),
        [ye, be] = (0, Y.useState)(!1);
    (0, Y.useEffect)(() => {
        U || be(!1)
    }, [U]);
    let W = U ? !ye : V,
        G = o(),
        xe = (0, Y.useRef)(F === `night` ? `morning` : F),
        Se = (0, Y.useRef)(Pi() !== null),
        Ce = () => {
            me(e => {
                let t = !e;
                return localStorage.setItem(`kredily-sidebar-collapsed`, String(t)), t
            })
        },
        we = () => {
            H ? ge(e => {
                let t = !e;
                return t && (R(!1), z(!1)), t
            }) : U ? be(e => !e) : Ce()
        };
    (0, Y.useEffect)(() => {
        Fi(F, I), localStorage.setItem(`kredily-weather`, I)
    }, [F, I]), (0, Y.useEffect)(() => {
        let e = setInterval(() => {
            if (Se.current) return;
            let e = Mi(new Date().getHours());
            ue(t => t === e ? t : e)
        }, 3e4);
        return () => clearInterval(e)
    }, []), (0, Y.useEffect)(() => {
        if (!de) return;
        let e = e => {
            le.current ? .contains(e.target) || R(!1)
        };
        return document.addEventListener(`click`, e), () => document.removeEventListener(`click`, e)
    }, [de]), (0, Y.useEffect)(() => {
        if (!fe) return;
        let e = e => {
            P.current ? .contains(e.target) || z(!1)
        };
        return document.addEventListener(`click`, e), () => document.removeEventListener(`click`, e)
    }, [fe]);
    let Te = e => {
            e !== `night` && (xe.current = e), Se.current = !0, localStorage.setItem(Ni, e), ue(e), R(!1)
        },
        Ee = e => {
            L(e), R(!1)
        },
        De = () => {
            if (F === `night`) {
                let e = Mi(new Date().getHours());
                Te(e === `night` ? xe.current : e)
            } else xe.current = F, Te(`night`)
        },
        Oe = Oi[F],
        {
            role: K,
            setRole: ke
        } = f(),
        Ae = d(e ? .actualRole ? ? `employee`).filter(e => !(u.startsWith(`/payroll`) && !lt(u) && e === `manager`));
    (0, Y.useEffect)(() => {
        u.startsWith(`/payroll`) && !lt(u) && K === `manager` && (ke(`employee`), G({
            to: `/payroll/employee/hub`
        }))
    }, [G, u, K, ke]), (0, Y.useEffect)(() => {
        let e = u.match(/^\/expense\/(employee|manager|admin)(\/|$)/);
        if (!e) return;
        let t = e[1] === `admin` ? Ae.find(e => e === `admin` || e === `ceo`) : Ae.find(t => t === e[1]);
        t && t !== K && ke(t)
    }, [u, K, Ae, ke]), (0, Y.useEffect)(() => {
        e && vi().some(t => t.hideForRoleKeys && t.hideForRoleKeys.includes(e.roleKey) && K !== `employee` && K !== `manager` && (u === t.href || u.startsWith(`${t.href}/`))) && G({
            to: `/dashboard`
        })
    }, [K, u, e, G]), (0, Y.useEffect)(() => {
        e && e.roleKey === `partner` && E(`ca.v2`) && Mr(window.location.hostname) && !u.startsWith(`/partner`) && G({
            to: `/partner`
        })
    }, [e, u, G]);

    function je(e) {
        if (ke(e), u.startsWith(`/hiring`)) {
            G(e === `admin` || e === `ceo` ? {
                to: `/hiring/admin/overview`
            } : e === `manager` ? {
                to: `/hiring/manager/overview`
            } : {
                to: `/dashboard`
            });
            return
        }
        if (!u.startsWith(`/company-profile`)) {
            if (u.startsWith(`/expense`)) {
                G(e === `admin` || e === `ceo` ? {
                    to: `/expense/admin`
                } : e === `manager` ? {
                    to: `/expense/manager`
                } : {
                    to: `/expense/employee`
                });
                return
            }
            if (u.startsWith(`/timesheet`)) {
                G(e === `admin` || e === `ceo` ? {
                    to: `/timesheet/admin`
                } : e === `manager` ? {
                    to: `/timesheet/manager`
                } : {
                    to: `/timesheet/employee`
                });
                return
            }
            if (u.startsWith(`/loans`)) {
                G(e === `admin` || e === `ceo` ? {
                    to: `/loans/admin`
                } : e === `manager` ? {
                    to: `/loans/manager`
                } : {
                    to: `/loans/employee`
                });
                return
            }
            if (u.startsWith(`/holiday`)) {
                G(e === `admin` || e === `ceo` ? {
                    to: `/holiday/admin`
                } : e === `manager` ? {
                    to: `/holiday/manager`
                } : {
                    to: `/holiday/employee`
                });
                return
            }
            if (u.startsWith(`/learn`)) {
                G(e === `admin` || e === `ceo` ? {
                    to: `/learn/admin/overview`
                } : e === `manager` ? {
                    to: `/learn/manager/my`
                } : {
                    to: `/learn/employee/home`
                });
                return
            }
            if (u.startsWith(`/letters`)) {
                G(e === `admin` || e === `ceo` ? {
                    to: `/letters/admin`
                } : e === `manager` ? {
                    to: `/letters/manager`
                } : {
                    to: `/letters/employee`
                });
                return
            }
            if (u.startsWith(`/insurance`)) {
                G(e === `admin` || e === `ceo` ? {
                    to: `/insurance/admin`
                } : e === `manager` ? {
                    to: `/insurance/manager`
                } : {
                    to: `/insurance/employee`
                });
                return
            }
            if (u.startsWith(`/assets`)) {
                G(e === `admin` || e === `ceo` ? {
                    to: `/assets/admin`
                } : e === `manager` ? {
                    to: `/assets/manager`
                } : {
                    to: `/assets/employee`
                });
                return
            }!u.startsWith(`/payroll`) || lt(u) || G(e === `admin` || e === `ceo` ? {
                to: `/payroll/admin/hub`
            } : e === `manager` ? {
                to: `/payroll/manager/hub`
            } : {
                to: `/payroll/employee/hub`
            })
        }
    }
    let Pe = () => {
            Fe(), h(), window.location.href = `/accounts/logout/`
        },
        q = e ? Ii(e.name ? ? ``) || (0, X.jsx)(Li, {}) : p[K].initials;
    return (0, X.jsxs)(`div`, {
        id: `app`,
        children: [(0, X.jsx)(`div`, {
            className: `bg`
        }), (0, X.jsxs)(`div`, {
            id: `sidebar`,
            ...oe(`shell.sidebar`),
            className: D(!H && W && `collapsed`, H && he && `mobile-open`),
            "aria-hidden": H && !he,
            children: [(0, X.jsxs)(`div`, {
                className: `s-logo`,
                title: e ? .org.name ? ? `Your organization`,
                children: [e ? .org.logo ? (0, X.jsx)(`img`, {
                    src: e.org.logo,
                    alt: e.org.name,
                    className: `s-mark s-mark-img`
                }) : (0, X.jsx)(`div`, {
                    className: `s-mark`,
                    children: (e ? .org.name || `K`)[0].toUpperCase()
                }), (0, X.jsxs)(`div`, {
                    className: `s-name-wrap`,
                    children: [(0, X.jsx)(`span`, {
                        className: `s-name`,
                        children: e ? .org.name || `Kredily`
                    }), (0, X.jsx)(`span`, {
                        className: `s-client-sub`,
                        children: `Powered by Kredily`
                    })]
                })]
            }), (0, X.jsx)(`nav`, {
                className: `s-nav`,
                children: (() => {
                    let t = [...vi(), ...Ci()].filter(t => (t.href === `/pms` && b || y(t.feature)) && (t.href !== `/pms` || m || b) && (t.href !== `/onboarding` || C) && (t.href !== `/ca-inputs` || ne) && (t.href !== `/expense` || Ge(l, s)) && (t.href !== `/statutory` || k) && (t.href !== `/wi` || k) && (t.href !== `/settings` || re) && (t.href !== `/subscription` || j) && (t.href !== `/joining` || M) && (t.href !== `/directory` || ce) && (t.href !== `/biometric` || ie) && (t.href !== `/payroll/payslip-generator` || st(e)) && !(t.hideForRoleKeys && e && t.hideForRoleKeys.includes(e.roleKey) && K !== `employee` && K !== `manager`) && (!t.showForOps || e ? .[t.showForOps] === !0) && (t.href !== `/my-profile` || e ? .actualRole !== `partner`) && Ti(t.href, e ? .roleKey)),
                        n = t.map(e => e.href).filter(e => u === e || u.startsWith(`${e}/`)).sort((e, t) => t.length - e.length)[0];
                    return Ei.map(e => {
                        let i = t.filter(t => (Di[t.href] ? ? `More`) === e);
                        return i.length === 0 ? null : (0, X.jsxs)(`div`, {
                            children: [(0, X.jsx)(`div`, {
                                className: `s-sec`,
                                children: e
                            }), i.map(({
                                label: e,
                                href: t,
                                icon: i,
                                badge: a,
                                title: o,
                                feature: s
                            }) => {
                                let c = t === n;
                                return s && _.loading ? (0, X.jsxs)(`div`, {
                                    className: `s-item mon-nav-skel`,
                                    "aria-hidden": `true`,
                                    children: [(0, X.jsx)(`span`, {
                                        className: `mon-skel`
                                    }), (0, X.jsx)(`span`, {
                                        className: `mon-skel`,
                                        style: {
                                            width: 70
                                        }
                                    })]
                                }, t) : (0, X.jsxs)(r, {
                                    to: t,
                                    title: o,
                                    className: D(`s-item`, c && `active`, t === `/onboarding` && te && `kob-pulse`),
                                    "data-kob": t === `/onboarding` ? Ye : void 0,
                                    onClick: t === `/timesheet` && E(`timesheet.legacy`) ? e => {
                                        e.preventDefault(), dt()
                                    } : void 0,
                                    children: [(0, X.jsx)(i, {}), (0, X.jsx)(`span`, {
                                        className: `s-item-text`,
                                        children: e
                                    }), a && (0, X.jsx)(`span`, {
                                        className: `s-badge new`,
                                        children: a
                                    }), s && !(t === `/pms` && b) && (0, X.jsx)(qe, {
                                        feature: v(s),
                                        asSpan: !0
                                    })]
                                }, t)
                            })]
                        }, e)
                    })
                })()
            }), (0, X.jsxs)(`div`, {
                className: `s-footer`,
                children: [x && (0, X.jsxs)(`div`, {
                    className: `s-upgrade`,
                    children: [(0, X.jsx)(`div`, {
                        className: `s-upgrade-label`,
                        children: `Current Plan`
                    }), (0, X.jsx)(`div`, {
                        className: `s-upgrade-title`,
                        children: x.title
                    }), x.showUpgradeCta && j && (0, X.jsx)(`button`, {
                        className: `s-upgrade-btn`,
                        type: `button`,
                        "aria-label": `Upgrade to Enterprise`,
                        onClick: () => void G({
                            to: `/subscription/plans`
                        }),
                        children: (0, X.jsx)(`span`, {
                            className: `s-upgrade-btn-text`,
                            children: `✦ Upgrade to Enterprise`
                        })
                    })]
                }), (0, X.jsxs)(`div`, {
                    className: `s-user`,
                    children: [(0, X.jsx)(`div`, {
                        className: `av av-sm av0`,
                        style: {
                            position: `relative`,
                            overflow: `hidden`
                        },
                        children: (0, X.jsx)(Ri, {
                            photo: e ? .photo,
                            initials: q
                        })
                    }), (0, X.jsxs)(`div`, {
                        style: {
                            flex: 1,
                            minWidth: 0
                        },
                        children: [(0, X.jsx)(`div`, {
                            style: {
                                fontSize: `12.5px`,
                                fontWeight: 600,
                                overflow: `hidden`,
                                textOverflow: `ellipsis`,
                                whiteSpace: `nowrap`
                            },
                            children: e ? e.name || `Account` : `Arjun Devraj`
                        }), (0, X.jsx)(`div`, {
                            style: {
                                fontSize: `11px`,
                                color: `var(--ink-muted)`
                            },
                            children: p[K].label
                        })]
                    })]
                })]
            })]
        }), (0, X.jsx)(`div`, {
            className: D(`s-scrim`, he && `open`),
            onClick: () => ge(!1),
            "aria-hidden": !0
        }), (0, X.jsxs)(`div`, {
            id: `main`,
            children: [(0, X.jsx)($e, {}), (0, X.jsxs)(`div`, {
                id: `topbar`,
                children: [(0, X.jsx)(`button`, {
                    className: `t-menu`,
                    type: `button`,
                    title: H ? `Menu` : `Toggle sidebar`,
                    "aria-label": H ? he ? `Close navigation` : `Open navigation` : `Toggle sidebar`,
                    "aria-expanded": H ? he : void 0,
                    onClick: we,
                    children: (0, X.jsx)(ci, {})
                }), (0, X.jsx)(`div`, {
                    className: `t-brand`,
                    title: `Kredily HRMS`,
                    children: (0, X.jsx)(ft, {})
                }), (0, X.jsxs)(`button`, {
                    type: `button`,
                    className: `t-search`,
                    ...oe(`shell.search`),
                    onClick: () => a(!0),
                    title: `Global search (${E(`search.v2`)?`⌘K`:`⌘/`})`,
                    children: [(0, X.jsx)(li, {}), (0, X.jsx)(`span`, {
                        className: `t-search-ph`,
                        children: E(`search.v2`) ? `Search employees, payslips…` : `Search employees, pages…`
                    }), (0, X.jsx)(`kbd`, { ...oe(`shell.searchKbd`),
                        children: E(`search.v2`) ? `⌘K` : `⌘/`
                    })]
                }), (0, X.jsx)(`div`, {
                    className: `t-role-grp`,
                    style: {
                        marginLeft: `auto`
                    },
                    children: Ae.map(e => (0, X.jsx)(`button`, {
                        type: `button`,
                        className: D(`t-role-btn`, K === e && `active`),
                        onClick: () => je(e),
                        children: p[e].label
                    }, e))
                }), (0, X.jsxs)(`div`, {
                    id: `ep-wrap`,
                    ref: le,
                    style: {
                        position: `relative`
                    },
                    children: [(0, X.jsxs)(`button`, {
                        type: `button`,
                        className: `t-icon-btn`,
                        id: `epBtn`,
                        onClick: () => R(e => !e),
                        style: {
                            width: `auto`,
                            padding: `0 10px`,
                            gap: `5px`,
                            fontSize: `14px`
                        },
                        children: [(0, X.jsx)(`span`, {
                            id: `epIcon`,
                            children: Oe
                        }), (0, X.jsx)(ui, {})]
                    }), de && (0, X.jsxs)(`div`, {
                        id: `ep-menu`,
                        style: {
                            display: `block`,
                            position: `absolute`,
                            right: 0,
                            top: `calc(100% + 6px)`,
                            zIndex: 100
                        },
                        children: [(0, X.jsx)(`div`, {
                            className: `ep-label`,
                            children: `Scene`
                        }), (0, X.jsx)(`div`, {
                            className: `ep-grid g3`,
                            children: Ai.map(e => (0, X.jsxs)(`button`, {
                                type: `button`,
                                className: D(`ep-btn`, F === e && `active`),
                                onClick: () => Te(e),
                                children: [Oi[e], ` `, e.charAt(0).toUpperCase() + e.slice(1)]
                            }, e))
                        }), (0, X.jsx)(`div`, {
                            className: `ep-label`,
                            children: `Weather`
                        }), (0, X.jsx)(`div`, {
                            className: `ep-grid g4`,
                            children: ji.map(e => (0, X.jsxs)(`button`, {
                                type: `button`,
                                className: D(`ep-btn`, I === e && `active`),
                                onClick: () => Ee(e),
                                children: [ki[e].icon, ` `, e.charAt(0).toUpperCase() + e.slice(1)]
                            }, e))
                        }), (0, X.jsx)(`div`, {
                            style: {
                                borderTop: `1px solid rgba(0,0,0,.07)`,
                                marginTop: 6,
                                paddingTop: 8
                            },
                            children: (0, X.jsx)(`button`, {
                                type: `button`,
                                className: `ep-btn`,
                                onClick: De,
                                style: {
                                    width: `100%`,
                                    padding: 7
                                },
                                children: `🌓 Dark / Light`
                            })
                        })]
                    })]
                }), (0, X.jsx)(Vt, {}), (0, X.jsx)(Ie, {}), !S && (0, X.jsx)(Lr, {}), (0, X.jsxs)(`div`, {
                    ref: P,
                    style: {
                        position: `relative`
                    },
                    children: [(0, X.jsx)(`button`, {
                        type: `button`,
                        className: `t-av`,
                        title: `Account`,
                        onClick: () => z(e => !e),
                        style: {
                            cursor: `pointer`,
                            border: `none`,
                            padding: 0,
                            position: `relative`,
                            overflow: `hidden`
                        },
                        children: (0, X.jsx)(Ri, {
                            photo: e ? .photo,
                            initials: q
                        })
                    }), fe && (0, X.jsxs)(`div`, {
                        id: `av-menu`,
                        className: `open`,
                        style: {
                            position: `absolute`,
                            right: 0,
                            top: `calc(100% + 8px)`,
                            zIndex: 100
                        },
                        children: [(0, X.jsxs)(`div`, {
                            className: `av-menu-head`,
                            children: [(0, X.jsx)(`div`, {
                                className: `av av-sm av0`,
                                style: {
                                    position: `relative`,
                                    overflow: `hidden`
                                },
                                children: (0, X.jsx)(Ri, {
                                    photo: e ? .photo,
                                    initials: q
                                })
                            }), (0, X.jsxs)(`div`, {
                                style: {
                                    minWidth: 0
                                },
                                children: [(0, X.jsx)(`div`, {
                                    className: `av-menu-name`,
                                    children: e ? .name || `Account`
                                }), (0, X.jsx)(`div`, {
                                    className: `av-menu-sub`,
                                    children: e ? .email ? ? (e ? .actualRole === `partner` ? `Partner` : p[e ? .actualRole ? ? `employee`].label)
                                })]
                            })]
                        }), e ? .actualRole !== `partner` && (0, X.jsxs)(`button`, {
                            type: `button`,
                            className: `av-menu-item`,
                            onClick: () => {
                                z(!1), G({
                                    to: `/my-profile`
                                })
                            },
                            children: [(0, X.jsxs)(`svg`, {
                                viewBox: `0 0 20 20`,
                                fill: `none`,
                                stroke: `currentColor`,
                                strokeWidth: `1.8`,
                                width: `16`,
                                height: `16`,
                                children: [(0, X.jsx)(`circle`, {
                                    cx: `10`,
                                    cy: `6.5`,
                                    r: `3`
                                }), (0, X.jsx)(`path`, {
                                    d: `M4 17c0-3.3 2.7-6 6-6s6 2.7 6 6`
                                })]
                            }), `My Profile`]
                        }), (0, X.jsxs)(`button`, {
                            type: `button`,
                            className: `av-menu-item`,
                            onClick: () => {
                                z(!1), B(!0)
                            },
                            children: [(0, X.jsxs)(`svg`, {
                                viewBox: `0 0 20 20`,
                                fill: `none`,
                                stroke: `currentColor`,
                                strokeWidth: `1.8`,
                                width: `16`,
                                height: `16`,
                                children: [(0, X.jsx)(`rect`, {
                                    x: `4`,
                                    y: `9`,
                                    width: `12`,
                                    height: `8`,
                                    rx: `2`
                                }), (0, X.jsx)(`path`, {
                                    d: `M7 9V6.5a3 3 0 016 0V9`
                                })]
                            }), `Change Password`]
                        }), (0, X.jsx)(`div`, {
                            className: `av-menu-sep`
                        }), (0, X.jsxs)(`button`, {
                            type: `button`,
                            className: `av-menu-item danger`,
                            onClick: Pe,
                            children: [(0, X.jsxs)(`svg`, {
                                viewBox: `0 0 20 20`,
                                fill: `none`,
                                stroke: `currentColor`,
                                strokeWidth: `1.8`,
                                width: `16`,
                                height: `16`,
                                children: [(0, X.jsx)(`path`, {
                                    d: `M13 4h2a2 2 0 012 2v8a2 2 0 01-2 2h-2`
                                }), (0, X.jsx)(`path`, {
                                    d: `M9 14l-4-4 4-4M5 10h8`
                                })]
                            }), `Sign Out`]
                        })]
                    })]
                })]
            }), (0, X.jsxs)(`div`, {
                id: `content`,
                children: [(0, X.jsx)(Qe, {}), (0, X.jsx)(n, {})]
            })]
        }), (0, X.jsx)(Tt, {
            open: i,
            onOpenChange: a
        }), pe && (0, X.jsx)(Fr, {
            onClose: () => B(!1)
        }), T(`surveys.intercept`) && (0, X.jsx)(ut, {}), (0, X.jsx)(We, {}), ve && (0, X.jsx)(w, {}), e && (0, X.jsx)(jr, {
            user: e
        }), (0, X.jsx)(Xe, {
            enabled: ee
        })]
    })
}

function Vi() {
    let {
        data: e
    } = et(), {
        user: t
    } = g(), n = o(), r = nt({
        enabled: e,
        path: c({
            select: e => e.location.pathname
        }),
        roleKey: t ? .roleKey
    });
    return (0, Y.useEffect)(() => {
        r && (tt(), n({
            to: `/joining`,
            replace: !0
        }))
    }, [r, n]), null
}

function Hi({
    children: e
}) {
    let {
        user: t
    } = g();
    return !He() || ze(t ? .roleKey) ? (0, X.jsx)(X.Fragment, {
        children: e
    }) : (0, X.jsxs)(`div`, {
        style: {
            position: `fixed`,
            inset: 0,
            display: `flex`,
            flexDirection: `column`,
            alignItems: `center`,
            justifyContent: `center`,
            gap: 12,
            textAlign: `center`,
            padding: 24,
            background: `var(--bg, #f5f5f7)`
        },
        children: [(0, X.jsx)(`img`, {
            src: mt,
            alt: `Kredily`,
            style: {
                height: 36,
                opacity: .9
            }
        }), (0, X.jsx)(`h1`, {
            style: {
                fontSize: 20,
                fontWeight: 600,
                margin: 0
            },
            children: `Use the Kredily app`
        }), (0, X.jsx)(`p`, {
            style: {
                color: `#666`,
                margin: 0,
                maxWidth: 320
            },
            children: `This app is for company admins. Open the Kredily app for attendance, leave and payslips.`
        }), (0, X.jsx)(`a`, {
            href: Ue(),
            style: {
                background: `var(--accent, #4f46e5)`,
                color: `#fff`,
                padding: `10px 20px`,
                borderRadius: 10,
                textDecoration: `none`,
                fontWeight: 600
            },
            children: `Open the Kredily app`
        }), (0, X.jsx)(`a`, {
            href: `/accounts/logout/`,
            style: {
                color: `#666`,
                fontSize: 14
            },
            children: `Log out and sign in as a different user`
        })]
    })
}
var Ui = () => (0, X.jsx)(ht, {
    children: (0, X.jsxs)(Hi, {
        children: [(0, X.jsx)(Vi, {}), (0, X.jsx)(Bi, {})]
    })
});
export {
    Ui as component
};