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
    s as w,
    t as T
} from "./copilot-BKzq28S8.js";
import {
    a as E,
    n as D
} from "./flags-cTElMGO7.js";
import "./flags-NQsAO1qb.js";
import {
    t as O
} from "./cn-BtRqtsxU.js";
import {
    a as k,
    i as A,
    n as j,
    o as te,
    r as M,
    s as N,
    t as P
} from "./dist-CyobRlBJ2.js";
import {
    f as ne,
    s as re
} from "./schemas-0EXweDvc.js";
import {
    n as ie
} from "./anchors-4hyAoLnb.js";
import {
    A as F,
    B as ae,
    C as oe,
    D as se,
    E as I,
    F as L,
    G as ce,
    H as R,
    I as le,
    J as ue,
    K as de,
    L as fe,
    M as z,
    N as pe,
    O as me,
    P as he,
    S as ge,
    T as B,
    U as V,
    V as _e,
    W as ve,
    Y as H,
    _ as U,
    b as ye,
    c as be,
    d as xe,
    f as W,
    g as Se,
    h as Ce,
    i as we,
    j as Te,
    k as Ee,
    l as De,
    m as Oe,
    n as ke,
    p as G,
    q as K,
    r as Ae,
    s as je,
    t as Me,
    u as Ne,
    v as Pe,
    w as Fe,
    x as Ie,
    y as Le,
    z as Re
} from "./api-J6LtgQA3.js";
import {
    $i as ze,
    Ci as Be,
    Dt as Ve,
    Gn as He,
    eo as q,
    fo as Ue,
    la as We,
    mt as Ge,
    n as Ke,
    po as qe,
    pt as Je,
    r as Ye,
    t as Xe,
    ui as Ze,
    ut as Qe,
    xi as $e,
    yi as et
} from "./index-BxvwRR6o.js";
import {
    i as tt,
    s as nt,
    t as rt
} from "./activation-DwKKCpmM.js";
import {
    k as it
} from "./hooks-BR6DqM2E.js";
import {
    n as at,
    r as ot
} from "./nudges-BaS3_D3b.js";
import {
    i as st,
    n as ct,
    t as lt
} from "./hooks-TMFbGxt4.js";
import {
    D as J,
    m as ut,
    x as dt
} from "./use-run-refresh-BZ-TEcMQ.js";
import {
    J as ft,
    q as pt
} from "./company-draft-sync-DB_y1oRQ.js";
import {
    S as mt,
    i as ht,
    m as gt
} from "./payslip-generator-2FNUk3t9.js";
import "./MarketplaceTab-UQM0ZUVL.js";
import "./CheckoutTab-DfYp5fwu.js";
import "./BillingTab-Cx_jZxq4.js";
import "./OverviewTab-CIWpUpKv.js";
import "./CartTab-BWLWb6-z.js";
import "./PlansTab-C9JHr1KE.js";
import "./SubscriptionShell-CUDo6P75.js";
import {
    h as _t
} from "./surveys-D9QJmhTk.js";
import {
    n as vt
} from "./legacy-timesheet-e0FOdYZG.js";
import {
    t as yt
} from "./BrandLockup-CkSjPAs3.js";
import {
    t as bt
} from "./useMobileDrawer-DADtX2Ic.js";
import {
    t as xt
} from "./kredily-logo-BeC7yeG8.js";
import {
    t as St
} from "./guards-CmAE2vYD.js";
var Y = e(t(), 1);

function Ct(e, t, n) {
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
            let e = dt(a, window.innerWidth);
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
        !n || t || i !== null || w(e) && !J.getState().open && s(!0)
    }, [e, t, n, i, s]), c
}
var X = i(),
    wt = [{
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

function Tt(e) {
    return l({
        queryKey: [`employee-search`],
        queryFn: async () => (await u(`/kapi/v1/company/dashboard/employee-search/`)).data.employee_list,
        enabled: e,
        staleTime: 5 * 6e4
    })
}

function Et(e, t) {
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

function Dt(e) {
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

function Ot() {
    let e = E(`guide.v1`),
        t = he((0, Y.useContext)(m) ? .user ? ? null);
    return !e || !t ? [] : fe(t)
}
var kt = e => `Take a tour: ${e.t}`;

function At(e) {
    return (0, Y.useCallback)(t => {
        e(!1), setTimeout(() => ke(t, `palette`), 0)
    }, [e])
}

function jt({
    tour: e,
    onTake: t
}) {
    return (0, X.jsxs)(q.Item, {
        value: `tour ${e.id} ${kt(e)}`,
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
            children: kt(e)
        }), (0, X.jsx)(`span`, {
            className: `cmdk-item-meta`,
            children: e.mins
        })]
    })
}

function Mt({
    open: e,
    onOpenChange: t
}) {
    return E(`search.v2`) ? (0, X.jsx)(Rt, {
        open: e,
        onOpenChange: t
    }) : (0, X.jsx)(zt, {
        open: e,
        onOpenChange: t
    })
}
var Nt = [{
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
    Pt = `kredily-search-recent`;

function Ft() {
    try {
        let e = JSON.parse(localStorage.getItem(Pt) || `[]`);
        return Array.isArray(e) ? e.slice(0, 5) : []
    } catch {
        return []
    }
}

function It(e) {
    let t = Ft().filter(t => t.toLowerCase() !== e.toLowerCase());
    localStorage.setItem(Pt, JSON.stringify([e, ...t].slice(0, 5)))
}

function Lt(e) {
    return Ve(e || ``)
}

function Rt({
    open: e,
    onOpenChange: t
}) {
    let n = E(`search.ai`),
        [r, i] = (0, Y.useState)(``),
        {
            data: a,
            loading: o
        } = Et(e, r),
        [s, c] = (0, Y.useState)(null),
        [l, d] = (0, Y.useState)(!1),
        f = (0, Y.useRef)(null),
        [p, m] = (0, Y.useState)(Ft),
        h = Dt(t),
        g = Ot(),
        _ = At(t);
    (0, Y.useEffect)(() => {
        e ? m(Ft()) : i(``)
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
                }), It(t), m(Ft())
            } catch {} finally {
                n.signal.aborted || d(!1)
            }
        },
        b = a ? .groups ? ? [],
        x = v.length >= 2 ? Nt.filter(e => e.label.toLowerCase().includes(v.toLowerCase())) : [],
        S = v.length >= 2 ? g.filter(e => `${kt(e)} ${e.d}`.toLowerCase().includes(v.toLowerCase())) : [],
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
                    children: Nt.map(e => (0, X.jsxs)(q.Item, {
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
                    children: g.map(e => (0, X.jsx)(jt, {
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
                        __html: Lt(s.narr)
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
                children: S.map(e => (0, X.jsx)(jt, {
                    tour: e,
                    onTake: _
                }, e.id))
            })]
        })]
    })
}

function zt({
    open: e,
    onOpenChange: t
}) {
    let n = o(),
        r = Tt(e),
        {
            user: i
        } = g(),
        a = wt.filter(e => e.href !== `/settings` || i ? .isSettingsAdmin),
        s = Ot(),
        c = At(t),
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
                children: s.map(e => (0, X.jsx)(jt, {
                    tour: e,
                    onTake: c
                }, e.id))
            })]
        })]
    })
}

function Bt(e) {
    (0, Y.useEffect)(() => {
        let t = t => {
            let n = t.key === `/`,
                r = (t.key === `k` || t.key === `K`) && D(`search.v2`);
            (n || r) && (t.metaKey || t.ctrlKey) && (t.preventDefault(), e(e => !e))
        };
        return document.addEventListener(`keydown`, t), () => document.removeEventListener(`keydown`, t)
    }, [e])
}

function Vt() {
    let [e, t] = (0, Y.useState)(!1);
    return Bt(t), {
        open: e,
        setOpen: t
    }
}

function Ht() {
    return E(`guide.v1`) ? (0, X.jsx)(Ut, {}) : null
}

function Ut() {
    let e = U(e => e.center.open),
        t = Pe();
    return (0, X.jsxs)(`button`, {
        type: `button`,
        className: [`t-icon-btn`, U(e => xe(t, e.seen_news_at) > 0) && `has-new`, e && `on`].filter(Boolean).join(` `),
        id: `gdBtn`,
        title: `Guide — tours, videos and help`,
        "aria-label": `Guide`,
        "aria-haspopup": `dialog`,
        "aria-expanded": e,
        ...ie(`shell.guide`),
        onClick: e => {
            e.stopPropagation();
            let t = U.getState();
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
var Wt = `guide`,
    Gt = `guide_from`,
    Kt = new Set([`kai`]),
    qt = e => new URLSearchParams(e.startsWith(`?`) ? e : `?${e.split(`?`).pop()??``}`);

function Jt(e) {
    try {
        let t = qt(e).get(Wt);
        return t && t.length <= 64 ? t : null
    } catch {
        return null
    }
}

function Yt(e) {
    let t = Jt(e);
    if (!t) return null;
    let n = `link`;
    try {
        let t = qt(e).get(Gt);
        t && Kt.has(t) && (n = t)
    } catch {}
    return {
        id: t,
        from: n
    }
}

function Xt(e) {
    let t = new URLSearchParams(e.startsWith(`?`) ? e : `?${e}`);
    t.delete(Wt), t.delete(Gt);
    let n = t.toString();
    return n ? `?${n}` : ``
}
var Zt = `/kapi/v1/guide/state/`,
    Qt = 1e3,
    $t = 60 * 1024,
    en = e => ({
        done: e.done,
        progress: e.progress,
        left: e.left,
        dismissed: e.dismissed,
        seen_hotspots: e.seen_hotspots,
        seen_news_at: e.seen_news_at,
        intro_views: e.intro_views
    }),
    tn = (e, t) => e.done === t.done && e.progress === t.progress && e.left === t.left && e.dismissed === t.dismissed && e.seen_hotspots === t.seen_hotspots && e.seen_news_at === t.seen_news_at && e.intro_views === t.intro_views,
    nn = ne({
        exists: re(),
        data: Le
    });
async function rn() {
    let e = await u(Zt),
        t = nn.safeParse(e ? .data);
    if (!t.success) throw Error(`guide state: unexpected shape`);
    return t.data
}

function an(e, t = !1) {
    let n = JSON.stringify(e);
    t && n.length > $t || u(Zt, {
        method: `PUT`,
        body: n,
        ...t ? {
            keepalive: !0
        } : {}
    }).catch(() => void 0)
}

function on(e) {
    let t = Ie(e),
        n = l({
            queryKey: [`guide`, `state`, e],
            queryFn: rn,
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
        let i = U.getState();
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
        e.ready = !0, e.last = ye(o), ye(s) !== e.last && (e.last = ye(s), an(s))
    }, [n.status, n.data, t]), (0, Y.useEffect)(() => {
        let e = r.current,
            n = n => {
                a.current && = (clearTimeout(a.current), null);
                let r = i.current;
                if (i.current = null, !r || r.key !== t) return;
                let o = ye(r.body);
                o !== e.last && (e.last = o, an(r.body, n))
            },
            o = U.subscribe((r, o) => {
                !e.ready || e.hydrating || r.userKey !== t || tn(en(r), en(o)) || (i.current = {
                    key: t,
                    body: en(r)
                }, a.current && clearTimeout(a.current), a.current = setTimeout(() => n(!1), Qt))
            }),
            s = () => {
                i.current && n(!0)
            };
        return window.addEventListener(`pagehide`, s), () => {
            window.removeEventListener(`pagehide`, s), o(), a.current && clearTimeout(a.current), a.current = null, i.current = null
        }
    }, [t])
}
var sn = `/kapi/v1/guide/events/`,
    cn = 5e3,
    ln = 30 * 1024;

function un(e) {
    let t = {};
    for (let [n, r] of Object.entries(e.data ? ? {})) n !== `q` && (typeof r == `string` && r !== `` || typeof r == `boolean` || typeof r == `number` && Number.isFinite(r)) && (t[n] = r);
    return {
        ev: e.ev,
        data: t,
        t: e.t
    }
}

function dn(e) {
    let t = [],
        n = [],
        r = 0;
    for (let i of e) {
        let e = JSON.stringify(i).length + 1;
        e > ln || ((n.length === 50 || r + e > ln) && (t.push(n), n = [], r = 0), n.push(i), r += e)
    }
    return n.length && t.push(n), t
}

function fn() {
    let e = [],
        t = (t = !1) => {
            if (!e.length) return;
            let n = e;
            e = [];
            for (let e of dn(n)) u(sn, {
                method: `POST`,
                body: JSON.stringify({
                    events: e
                }),
                ...t ? {
                    keepalive: !0
                } : {}
            }).catch(() => void 0)
        };
    I(n => {
        e.push(un(n)), e.length >= 50 && t()
    });
    let n = setInterval(() => t(), cn),
        r = () => t(!0);
    return window.addEventListener(`pagehide`, r), () => {
        I(null), clearInterval(n), window.removeEventListener(`pagehide`, r), t(!0)
    }
}
var pn = `/ai-copilot/asking-the-copilot-and-privacy.html,/ai-copilot/what-it-can-do.html,/assets/my-assets-employee.html,/attendance/clock-in-not-working.html,/attendance/face-clock-in-troubleshooting.html,/attendance/overtime-and-comp-off.html,/attendance/regularize-attendance.html,/bgv/complete-your-verification.html,/documents/upload-and-verify-documents.html,/employee/complete-your-joining-journey.html,/employee/update-profile-and-bank-details.html,/exit/handovers-and-clearances-waiting-on-you.html,/exit/how-offboarding-works.html,/exit/resign-track-and-withdraw.html,/expense/submit-a-claim.html,/expense/track-claim-status.html,/holiday/holiday-list.html,/holiday/my-calendar-and-my-holidays.html,/idstudio/view-flip-and-share-your-cards.html,/insurance/my-insurance.html,/learn/take-a-course-and-get-a-certificate.html,/learn/your-learning-home.html,/leave/apply-for-leave.html,/leave/holidays-and-holiday-list.html,/loans/apply-for-a-loan.html,/loans/my-loans-and-statements.html,/login/login-and-access.html,/mobile-app/cant-clock-in-on-the-app.html,/mobile-app/clock-in-on-mobile.html,/mobile-app/delete-your-account.html,/mobile-app/expense-claims-on-mobile.html,/mobile-app/find-a-colleague-and-check-your-profile.html,/mobile-app/holidays-and-id-card-on-mobile.html,/mobile-app/install-and-login.html,/mobile-app/leave-and-payslip-on-mobile.html,/mobile-app/live-tracking-on-mobile.html,/mobile-app/location-and-background-tracking.html,/mobile-app/notifications.html,/mobile-app/payslip-and-salary-on-mobile.html,/mobile-app/see-attendance-and-request-regularization.html,/mobile-app/timesheet-on-mobile.html,/notifications/bell-and-notification-centre.html,/payroll/download-payslip.html,/payroll/tax-declaration-and-regime.html,/peoplexp/give-and-receive-recognition.html,/peoplexp/leaderboard-and-daily-pulse.html,/peoplexp/points-wallet-and-reward-store.html,/peoplexp/social-feed-and-announcements.html,/peoplexp/what-is-peoplexp.html,/performance/360-feedback.html,/performance/goals-and-okrs.html,/performance/self-and-manager-review.html,/statutory/tds-and-form-16.html,/timesheet/log-time-and-submit-your-week.html`.split(`,`),
    mn = [...pn, `/assets/team-assets-manager.html`, `/exit/review-and-approve-a-resignation.html`, `/expense/approve-or-reject-claims.html`, `/holiday/team-calendar-and-coverage.html`, `/learn/team-learning-and-skill-gaps.html`, `/mobile-app/approve-requests-on-mobile.html`, `/peoplexp/engagement-and-culture-insights.html`, `/peoplexp/manage-badges-and-approvals.html`, `/recruitment/hiring-for-managers.html`, `/timesheet/approve-time-logs.html`],
    hn = new Set(pn),
    gn = new Set(mn);

function _n(e, t) {
    return de(`admin`, t.role) ? !0 : (t.role === `manager` ? gn : hn).has(e)
}
var vn = [`onboarding`, `journey`];

function yn(e) {
    return l({
        queryKey: vn,
        queryFn: () => it(`/journey`),
        staleTime: 6e4,
        enabled: e
    })
}

function bn({
    tour: e,
    from: t = `center`
}) {
    let n = U(t => t.done.includes(e.id)),
        r = U(t => t.left && t.left.id === e.id ? t.left.idx : null),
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
        onClick: () => U.getState().start(e.id, t, i ? r : void 0),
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

function xn() {
    return (0, X.jsx)(`div`, {
        className: `gd-none`,
        children: (0, X.jsx)(`b`, {
            children: `Nothing here yet`
        })
    })
}
var Sn = [{
    key: `start`,
    label: `Start here`
}, {
    key: `setup`,
    label: `Set up`
}, {
    key: `daily`,
    label: `Day to day`
}];

function Cn({
    viewer: e
}) {
    let t = fe(e),
        [n, r] = (0, Y.useState)(``);
    if (!t.length) return (0, X.jsx)(xn, {});
    let i = Ne(n, e);
    return (0, X.jsxs)(X.Fragment, {
        children: [(0, X.jsxs)(`label`, {
            className: `gd-srch`,
            style: {
                margin: `0 0 12px`
            },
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
                id: `gdToursQ`,
                placeholder: `Filter tours`,
                autoComplete: `off`,
                "aria-label": `Filter tours`,
                value: n,
                onChange: e => r(e.target.value)
            })]
        }), i ? i.length ? (0, X.jsx)(`div`, {
            className: `gd-sec`,
            children: i.map(e => (0, X.jsx)(bn, {
                tour: e
            }, e.id))
        }) : (0, X.jsx)(`div`, {
            className: `gd-none`,
            children: (0, X.jsx)(`b`, {
                children: `No tours match`
            })
        }) : Sn.map(({
            key: e,
            label: n
        }) => {
            let r = t.filter(t => t.group === e);
            return r.length ? (0, X.jsxs)(`div`, {
                className: `gd-sec`,
                children: [(0, X.jsx)(`div`, {
                    className: `gd-sec-h`,
                    children: n
                }), r.map(e => (0, X.jsx)(bn, {
                    tour: e
                }, e.id))]
            }, e) : null
        })]
    })
}

function wn(e) {
    return new Date(`${e}T00:00:00`).toLocaleDateString(`en-IN`, {
        day: `numeric`,
        month: `short`,
        year: `numeric`
    })
}

function Tn({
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
        onClick: () => U.getState().start(i.tour, `news`),
        children: `▶ Try it`
    }) : `go` in i ? (0, X.jsx)(`button`, {
        type: `button`,
        className: `gd-mini`,
        onClick: () => {
            U.getState().closeCenter(), n({
                to: i.go
            })
        },
        children: `Open it →`
    }) : (0, X.jsx)(`button`, {
        type: `button`,
        className: `gd-mini`,
        onClick: () => {
            let e = U.getState();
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
                children: wn(e.date)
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

function En({
    viewer: e
}) {
    let [t] = (0, Y.useState)(() => U.getState().seen_news_at), n = G(e);
    return (0, Y.useEffect)(() => {
        let t = be(e);
        t && U.getState().markNewsSeen(t)
    }, [e]), n.length ? (0, X.jsx)(X.Fragment, {
        children: n.map(e => (0, X.jsx)(Tn, {
            n: e,
            seenAt: t
        }, e.id))
    }) : (0, X.jsx)(xn, {})
}

function Dn({
    v: e,
    from: t = `center`
}) {
    return (0, X.jsxs)(`button`, {
        type: `button`,
        className: `gd-row`,
        onClick: () => U.getState().openVideo(e.id, t),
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

function On({
    q: e,
    viewer: t,
    onAskKai: n
}) {
    let r = E(`copilot`),
        i = (0, Y.useMemo)(() => De(e, t), [e, t]),
        a = U(e => e.seen_news_at);
    return (0, Y.useEffect)(() => {
        let t = e.length,
            n = i.total,
            r = setTimeout(() => B(`guide_search`, {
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
            }), i.tours.map(e => (0, X.jsx)(bn, {
                tour: e,
                from: `search`
            }, e.id))]
        }), i.videos.length > 0 && (0, X.jsxs)(`div`, {
            className: `gd-sec`,
            children: [(0, X.jsx)(`div`, {
                className: `gd-sec-h`,
                children: `Videos`
            }), i.videos.map(e => (0, X.jsx)(Dn, {
                v: e
            }, e.id))]
        }), i.news.length > 0 && (0, X.jsxs)(`div`, {
            className: `gd-sec`,
            children: [(0, X.jsx)(`div`, {
                className: `gd-sec-h`,
                children: `What's new`
            }), i.news.map(e => (0, X.jsx)(Tn, {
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
var kn = 2 * Math.PI * 21;

function An({
    viewer: e,
    enabled: t
}) {
    let {
        data: n,
        isError: r
    } = yn(t);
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
                            strokeDasharray: kn.toFixed(1),
                            strokeDashoffset: (kn * (1 - o / 100)).toFixed(1)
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
                    i = Ae(t.id),
                    a = i ? H(i) : void 0,
                    o = a && Te(a, e) ? a : void 0,
                    c = o ? .video && we(o.video, e) ? V(o.video) : void 0,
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
                        onClick: () => U.getState().openVideo(c.id, `setup`),
                        children: [`▶ `, c.dur ? ? `Watch`]
                    }), o && (0, X.jsx)(`button`, {
                        type: `button`,
                        className: `gd-mini${l?` pri`:``}`,
                        "aria-label": `Show me: ${o.t}`,
                        onClick: () => U.getState().start(o.id, `setup`),
                        children: `Show me`
                    })]
                }, t.id)
            })]
        })]
    })
}

function jn({
    viewer: e,
    path: t,
    tab: n = ``
}) {
    let r = U(e => e.left),
        i = U(e => e.seen_news_at),
        a = U(e => e.center.open),
        {
            module: o
        } = C(!0),
        s = e.role === `admin`,
        c = r ? H(r.id) : void 0,
        l = c && Te(c, e) ? c : void 0,
        u = z(t, e),
        d = [];
    for (let t of u) {
        let n = t.video ? V(t.video) : void 0;
        n && we(n.id, e) && !d.includes(n) && d.push(n)
    }
    for (let r of W(t, n, e)) d.includes(r) || d.push(r);
    let f = o.articles.filter(t => _n(t.url, e)).map(e => ({
            t: e.title,
            u: v(e.url)
        })).filter(e => !!e.u).slice(0, 3),
        p = Mn(t),
        m = s ? [] : fe(e).filter(e => e.group === `start` && !pe(t, e.route)),
        h = s ? [] : _e.filter(t => t.role === e.role && we(t.id, e)),
        g = [...G(e)].sort((e, t) => e.date < t.date ? 1 : e.date > t.date ? -1 : 0)[0];
    return (0, X.jsxs)(X.Fragment, {
        children: [l && (0, X.jsxs)(`div`, {
            className: `gd-sec`,
            children: [(0, X.jsx)(`div`, {
                className: `gd-sec-h`,
                children: `Continue`
            }), (0, X.jsx)(bn, {
                tour: l,
                from: `resume`
            })]
        }), (u.length > 0 || d.length > 0 || f.length > 0) && (0, X.jsxs)(`div`, {
            className: `gd-sec`,
            children: [(0, X.jsxs)(`div`, {
                className: `gd-sec-h`,
                children: [`On this screen`, p ? ` · ${p}` : ``]
            }), u.map(e => (0, X.jsx)(bn, {
                tour: e,
                from: `screen`
            }, e.id)), d.map(e => (0, X.jsx)(Dn, {
                v: e
            }, e.id)), f.map(e => (0, X.jsxs)(`a`, {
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
        }), s ? (0, X.jsx)(An, {
            viewer: e,
            enabled: a
        }) : (m.length > 0 || h.length > 0) && (0, X.jsxs)(`div`, {
            className: `gd-sec`,
            children: [(0, X.jsx)(`div`, {
                className: `gd-sec-h`,
                children: `Start here`
            }), m.map(e => (0, X.jsx)(bn, {
                tour: e,
                from: `start`
            }, e.id)), h.map(e => (0, X.jsx)(Dn, {
                v: e
            }, e.id))]
        }), g && (0, X.jsxs)(`div`, {
            className: `gd-sec`,
            children: [(0, X.jsxs)(`div`, {
                className: `gd-sec-h`,
                children: [`Latest`, (0, X.jsx)(`button`, {
                    type: `button`,
                    className: `r`,
                    onClick: () => {
                        let e = U.getState();
                        e.setQuery(``), e.setTab(`news`)
                    },
                    children: `See all →`
                })]
            }), (0, X.jsx)(Tn, {
                n: g,
                seenAt: i
            })]
        })]
    })
}

function Mn(e) {
    let t = F(e);
    return t ? t.charAt(0).toUpperCase() + t.slice(1) : null
}
var Nn = {
        admin: `HR Admin`,
        manager: `Manager`,
        employee: `Employee`,
        all: `Everyone`
    },
    Pn = e => `${e<10?`0`:``}${e}`;

function Fn({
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
                children: Nn[e.role]
            })
        })]
    })
}

function In({
    v: e
}) {
    return (0, X.jsxs)(`button`, {
        type: `button`,
        className: `gd-vcard`,
        onClick: () => U.getState().openVideo(e.id, `center`),
        children: [(0, X.jsxs)(`div`, {
            className: `gd-vthumb`,
            style: e.poster ? {
                backgroundImage: `url(${JSON.stringify(e.poster)})`
            } : void 0,
            children: [(0, X.jsx)(`span`, {
                className: `gd-vnum`,
                children: Pn(e.n)
            }), (0, X.jsx)(`span`, {
                className: `gd-vplay`,
                "aria-hidden": `true`,
                children: `▶`
            }), e.dur && (0, X.jsx)(`span`, {
                className: `gd-vdur`,
                children: e.dur
            })]
        }), (0, X.jsx)(Fn, {
            v: e
        })]
    })
}

function Ln({
    v: e
}) {
    return (0, X.jsxs)(`div`, {
        className: `gd-vcard soon`,
        "data-video": e.id,
        children: [(0, X.jsxs)(`div`, {
            className: `gd-vthumb soon`,
            children: [(0, X.jsx)(`span`, {
                className: `gd-vnum`,
                children: Pn(e.n)
            }), (0, X.jsx)(`span`, {
                className: `gd-pill soon`,
                children: `Coming soon`
            })]
        }), (0, X.jsx)(Fn, {
            v: e
        })]
    })
}
var Rn = `Watch now`;

function zn(e) {
    let t = new Map;
    for (let n of e) {
        let e = n.section ? ? Rn;
        t.set(e, [...t.get(e) ? ? [], n])
    }
    let n = e => {
        let t = ae.indexOf(e);
        return t === -1 ? ae.length : t
    };
    return [...t.entries()].sort((e, t) => n(e[0]) - n(t[0]))
}

function Bn() {
    let e = Pe(),
        [t, n] = (0, Y.useState)(``),
        r = _e.filter(t => L(t, e)),
        i = r.filter(e => R(e)),
        a = je(i, t),
        o = a ? ? i,
        s = a ? [] : r.filter(e => !R(e));
    return r.length ? (0, X.jsxs)(X.Fragment, {
        children: [i.length > 8 && (0, X.jsxs)(`label`, {
            className: `gd-srch`,
            style: {
                margin: `0 0 12px`
            },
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
                id: `gdVideosQ`,
                placeholder: `Filter videos`,
                autoComplete: `off`,
                "aria-label": `Filter videos`,
                value: t,
                onChange: e => n(e.target.value)
            })]
        }), a && o.length === 0 && (0, X.jsx)(`div`, {
            className: `gd-none`,
            children: (0, X.jsx)(`b`, {
                children: `No videos match`
            })
        }), zn(o).map(([e, t]) => (0, X.jsxs)(`div`, {
            className: `gd-sec`,
            children: [(0, X.jsxs)(`div`, {
                className: `gd-sec-h`,
                children: [e, e !== Rn && (0, X.jsxs)(`span`, {
                    style: {
                        fontWeight: 400,
                        opacity: .6
                    },
                    children: [` · `, t.length]
                })]
            }), (0, X.jsx)(`div`, {
                className: `gd-vgrid`,
                children: t.map(e => (0, X.jsx)(In, {
                    v: e
                }, e.id))
            })]
        }, e)), s.length > 0 && (0, X.jsxs)(`div`, {
            className: `gd-sec`,
            children: [(0, X.jsx)(`div`, {
                className: `gd-sec-h`,
                children: `Being recorded`
            }), (0, X.jsx)(`div`, {
                className: `gd-vgrid`,
                children: s.map(e => (0, X.jsx)(Ln, {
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
var Vn = {
        admin: `HR Admin`,
        ceo: `CEO`,
        manager: `Manager`,
        employee: `Employee`
    },
    Hn = [{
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
    Un = `gdBtn`;

function Wn() {
    let e = U(e => e.center.open),
        t = U(e => e.center.tab),
        n = U(e => e.center.q),
        r = Pe(),
        i = U(e => e.seen_news_at),
        a = c({
            select: e => e.location.pathname
        }),
        o = c({
            select: e => {
                let t = e.location.search ? .tab;
                return typeof t == `string` ? t : ``
            }
        }),
        s = E(`copilot`),
        l = (0, Y.useContext)(m) ? .user ? .actualRole,
        u = (0, Y.useRef)(null);
    (0, Y.useEffect)(() => U.subscribe((e, t) => {
        if (e.center.open && !t.center.open) {
            let e = typeof document > `u` ? null : document.activeElement;
            u.current = e instanceof HTMLElement && e !== document.body ? e : null
        }
    }), []);
    let [d, f] = (0, Y.useState)(!1), [p, h] = (0, Y.useState)(!1), g = (0, Y.useRef)(null);
    if ((0, Y.useEffect)(() => {
            if (!e) {
                f(!1), h(!1);
                return
            }
            let t = typeof requestAnimationFrame == `function` ? requestAnimationFrame : e => setTimeout(e, 16),
                n = typeof cancelAnimationFrame == `function` ? cancelAnimationFrame : clearTimeout,
                r = t(() => f(!0));
            return () => n(r)
        }, [e]), (0, Y.useEffect)(() => {
            d && g.current ? .focus()
        }, [d]), (0, Y.useEffect)(() => {
            let e = document.getElementById(`gdBody`);
            e && (e.scrollTop = 0)
        }, [t, n]), !r) return null;
    let _ = n.trim(),
        v = xe(r, i),
        y = Mn(a),
        S = () => U.getState().closeCenter(),
        C = e => {
            let t = U.getState();
            t.setQuery(``), t.setTab(e)
        },
        w = e => {
            S(), e && ee(e), J.getState().setOpen(!0)
        },
        T = () => {
            S();
            let e = J.getState();
            e.setOpen(!0), e.requestHuman()
        },
        D = () => window.open(`${b}/`, `_blank`, `noopener,noreferrer`),
        O = e => {
            if (e.key !== `ArrowRight` && e.key !== `ArrowLeft`) return;
            e.preventDefault();
            let n = Hn[(Hn.findIndex(e => e.key === t) + (e.key === `ArrowRight` ? 1 : Hn.length - 1)) % Hn.length];
            C(n.key), document.getElementById(`gdTab-${n.key}`) ? .focus()
        },
        M;
    return M = _ ? (0, X.jsx)(On, {
        q: _,
        viewer: r,
        onAskKai: w
    }) : t === `home` ? (0, X.jsx)(jn, {
        viewer: r,
        path: a,
        tab: o
    }) : t === `tours` ? (0, X.jsx)(Cn, {
        viewer: r
    }) : t === `videos` ? (0, X.jsx)(Bn, {}) : (0, X.jsx)(En, {
        viewer: r
    }), (0, X.jsx)(te, {
        open: e,
        onOpenChange: e => {
            e || S()
        },
        children: (0, X.jsxs)(k, {
            children: [(0, X.jsx)(A, {
                id: `gdScrim`,
                className: `on`
            }), (0, X.jsxs)(j, {
                id: `gdPanel`,
                className: d ? `on` : void 0,
                "aria-describedby": void 0,
                [oe]: ``,
                onOpenAutoFocus: e => e.preventDefault(),
                onCloseAutoFocus: e => {
                    if (e.preventDefault(), U.getState().tourId || J.getState().open) return;
                    let t = u.current;
                    (t ? .isConnected ? t : document.getElementById(Un)) ? .focus()
                },
                children: [(0, X.jsxs)(`div`, {
                    className: `gd-hd`,
                    children: [(0, X.jsx)(`div`, {
                        className: `gd-hd-ic`,
                        "aria-hidden": `true`,
                        children: `🎓`
                    }), (0, X.jsxs)(`div`, {
                        children: [(0, X.jsx)(N, {
                            asChild: !0,
                            children: (0, X.jsx)(`div`, {
                                className: `gd-hd-t`,
                                children: `Guide`
                            })
                        }), (0, X.jsxs)(`div`, {
                            className: `gd-hd-s`,
                            id: `gdHdSub`,
                            children: [`For `, Vn[r.role] ? ? r.role, y ? ` · ${y}` : ``]
                        })]
                    }), (0, X.jsx)(`button`, {
                        ref: g,
                        type: `button`,
                        className: `gd-hd-x`,
                        onClick: S,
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
                        onChange: e => U.getState().setQuery(e.target.value)
                    })]
                }), (0, X.jsx)(`div`, {
                    className: `gd-tabs`,
                    role: `tablist`,
                    id: `gdTabs`,
                    "aria-label": `Guide sections`,
                    onKeyDown: O,
                    children: Hn.map(e => {
                        let n = t === e.key && !_;
                        return (0, X.jsxs)(`button`, {
                            type: `button`,
                            id: `gdTab-${e.key}`,
                            className: `gd-tab${n?` on`:``}`,
                            role: `tab`,
                            "aria-selected": t === e.key,
                            "aria-controls": `gdBody`,
                            tabIndex: t === e.key ? 0 : -1,
                            onClick: () => C(e.key),
                            children: [e.label, e.key === `news` && v > 0 && (0, X.jsx)(`span`, {
                                className: `n`,
                                children: v
                            })]
                        }, e.key)
                    })
                }), (0, X.jsx)(`div`, {
                    className: `gd-body`,
                    id: `gdBody`,
                    ..._ ? {
                        role: `region`,
                        "aria-label": `Search results`
                    } : {
                        role: `tabpanel`,
                        "aria-labelledby": `gdTab-${t}`
                    },
                    children: M
                }), p ? (0, X.jsxs)(`div`, {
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
                        onClick: () => h(!1),
                        children: `Cancel`
                    }), (0, X.jsx)(`button`, {
                        type: `button`,
                        className: `gd-mini pri`,
                        "aria-describedby": `gdHumanQ`,
                        onClick: T,
                        children: `Yes, connect me`
                    })]
                }) : (0, X.jsxs)(`div`, {
                    className: `gd-foot`,
                    children: [s && (0, X.jsx)(`button`, {
                        type: `button`,
                        className: `gd-mini`,
                        onClick: () => w(),
                        children: `✦ Ask Kai`
                    }), (0, X.jsx)(`button`, {
                        type: `button`,
                        className: `gd-mini`,
                        onClick: D,
                        children: `Help centre ↗`
                    }), s && x(l ? ? r.role) && (0, X.jsx)(`button`, {
                        type: `button`,
                        className: `gd-mini`,
                        onClick: () => h(!0),
                        children: `Talk to a human`
                    })]
                })]
            })]
        })
    })
}
var Gn = e(s(), 1);

function Kn() {
    return c({
        select: e => e.location.pathname
    })
}

function qn() {
    let e = U(e => e.synced),
        t = U(e => e.tourId),
        n = U(e => e.center.open),
        r = U(e => e.video),
        i = U(e => e.viewer);
    f(e => e.role);
    let a = Fe(!0);
    return !e || !!t || n || !!r || a || !Ee(i)
}

function Jn() {
    let e = Kn(),
        t = qn(),
        n = U(e => e.viewer),
        r = U(e => e.left),
        i = U(e => e.done),
        a = U(e => e.dismissed),
        o = U(e => e.introShown),
        s = U(e => e.intro_views),
        [c, l] = (0, Y.useState)(null);
    (0, Y.useEffect)(() => {
        c !== null && c !== e && l(null)
    }, [c, e]);
    let u = c === e,
        d = r ? H(r.id) : void 0,
        f = !!r && !!d && Te(d, n),
        p = f ? void 0 : z(e, n).find(e => !i.includes(e.id) && !a.includes(e.id) && Ce({
            introShown: o,
            intro_views: s
        }, e.id)),
        m = p ? .id ? ? null;
    (0, Y.useEffect)(() => {
        t || u || !m || U.getState().claimIntro(m, e)
    }, [t, u, m, e]);
    let h = U.getState,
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
            let t = p.video ? V(p.video) : void 0,
                r = p.group === `start` ? `New here?` : `First time in ${F(e)??`this screen`}?`;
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
                        B(`guide_intro_started`, {
                            tour: p.id
                        }), h().start(p.id, `intro`)
                    },
                    children: `Show me`
                }), R(t) && L(t, n) && (0, X.jsxs)(`button`, {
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
    return (0, Gn.createPortal)((0, X.jsx)(`div`, {
        id: `gdNudge`,
        role: `status`,
        className: _ ? `on` : void 0,
        children: _
    }), document.body)
}

function Yn(e) {
    if (!e ? .isConnected) return !1;
    let t = e.getBoundingClientRect();
    return t.width > 1 && t.height > 1 && getComputedStyle(e).visibility !== `hidden`
}

function Xn(e) {
    for (let t of e) {
        let e = Array.from(document.querySelectorAll(`[data-guide="${t}"]`)).find(Yn);
        if (e) return e
    }
    return null
}

function Zn(e) {
    return e.some(e => !!document.querySelector(`[data-guide-pending="${e}"]`))
}

function Qn(e) {
    if (typeof document.elementsFromPoint != `function`) return !1;
    let t = e.getBoundingClientRect(),
        n = Math.min(Math.max((t.left + t.right) / 2, 1), window.innerWidth - 1),
        r = Math.min(Math.max((t.top + t.bottom) / 2, 1), window.innerHeight - 1);
    if (n < t.left || n > t.right || r < t.top || r > t.bottom) return !0;
    let i = document.elementsFromPoint(n, r).find(e => !e.closest(`#gdTour`));
    return !!i && i !== e && !e.contains(i)
}
var $n = 2,
    er = 250,
    tr = 276,
    nr = (e, t) => {
        let n = Object.keys(e);
        return n.length === Object.keys(t).length ? n.every(n => t[n] && e[n].x === t[n].x && e[n].y === t[n].y && e[n].on === t[n].on) : !1
    },
    rr = e => !!e.closest ? .(`#gdHotPop, .gd-hot`);

function ir(e, t) {
    let n = Xn([e.anchor]);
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
            a = !!e && (n === e || n.contains(e) || e.contains(n) || e === t || rr(e))
        }
    return {
        x: Math.round(r.right - 3),
        y: Math.round(r.top + 3),
        on: i && a
    }
}

function ar() {
    let e = Kn(),
        t = qn(),
        n = U(e => e.viewer),
        r = U(e => e.seen_hotspots),
        i = (0, Y.useMemo)(() => Re.filter(t => pe(e, t.route) && me(t.role, n, t.tour) && (!t.requires || D(t.requires)) && !r.includes(t.id)).slice(0, $n), [e, n, r]),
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
        for (let t of h.current) e[t.id] = ir(t, p.current.get(t.id) ? ? null);
        c(t => nr(t, e) ? t : e)
    }, []);
    (0, Y.useLayoutEffect)(() => {
        if (g(), !o) return;
        let e = () => g();
        window.addEventListener(`resize`, e), window.addEventListener(`scroll`, e, !0);
        let t = setInterval(g, er);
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
            r = Math.max(12, Math.min(window.innerWidth - tr - 12, t.left + 11 - tr / 2)),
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
            u(e), B(`guide_hotspot_seen`, {
                hotspot: e
            })
        },
        C = (e, t) => {
            let n = U.getState();
            n.seeHotspot(e.id), u(null), B(`guide_hotspot_clicked`, {
                hotspot: e.id,
                action: t ? `show_me` : `got_it`
            }), t && e.tour && n.start(e.tour, `hotspot`)
        };
    return a.length ? (0, Gn.createPortal)((0, X.jsxs)(X.Fragment, {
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
    or = 5,
    sr = 7,
    cr = (e, t, n) => Math.max(t, Math.min(n, e)),
    $ = (e, t, n, r, i = !0) => ({
        x: e,
        y: t,
        w: Math.max(0, n),
        h: Math.max(0, r),
        show: i
    }),
    lr = () => $(0, 0, 0, 0, !1);

function ur(e, t, n) {
    return [Math.round(e.left), Math.round(e.top), Math.round(e.right - e.left), Math.round(e.bottom - e.top), t, n].join(`,`)
}

function dr(e) {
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
            R: lr(),
            B: lr(),
            L: lr(),
            H: lr()
        },
        sig: `card`
    };
    let c = e.pad ? ? sr,
        l = Math.max(or, t.left - c),
        u = Math.max(or, t.top - c),
        d = Math.min(n - or, t.right + c),
        f = Math.min(r - or, t.bottom + c),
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
    return h === `bottom` || h === `top` ? (v = cr(g - i / 2, Z, n - i - Z), y = h === `bottom` ? f + Q : u - Q - a, b = cr(g - v - 7, 20, i - 34)) : h === `right` || h === `left` ? (v = h === `right` ? d + Q : l - Q - i, y = cr(_ - a / 2, 70, r - a - Z), y < Z && (y = Z), x = cr(_ - y - 7, 20, a - 34)) : (v = cr(d - i - 18, Z, n - i - Z), y = cr(f - a - 18, Z, r - a - Z)), {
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
        sig: ur(t, n, r)
    }
}
var fr = 100,
    pr = 25,
    mr = 100,
    hr = 8,
    gr = 250,
    _r = 260,
    vr = 66,
    yr = e => {
        let t = e,
            n = t ? .tagName ? ? ``;
        return n === `INPUT` || n === `TEXTAREA` || n === `SELECT` || !!t ? .isContentEditable
    };

function br() {
    let e = a(),
        t = U(e => e.tourId),
        n = U(e => e.idx),
        r = U(e => e.phase),
        i = U(e => e.gen),
        [o, s] = (0, Y.useState)(null),
        c = U(e => e.run),
        l = t ? H(t) : void 0,
        u = l && r === `step` ? ue(ce(l, n)) : null,
        d = !!o && o.tourId === t && o.run === c,
        f = !!o && (o.kind === `finish` ? r === `finish` : r === `step` && o.idx === n),
        p = o && d && (f || o.kind === `step` && r === `step` && l && ue(ce(l, o.idx)) === u) ? o : null,
        [m, h] = (0, Y.useState)(null),
        [g, _] = (0, Y.useState)(!1),
        v = (0, Y.useRef)(!1),
        b = (0, Y.useCallback)(e => {
            v.current = e, _(e)
        }, []),
        [x, S] = (0, Y.useState)(!1),
        [C, w] = (0, Y.useState)(``),
        T = (0, Y.useRef)(null),
        E = (0, Y.useRef)(null),
        D = p ? m : null,
        O = !p,
        k = (0, Y.useRef)(null),
        A = (0, Y.useRef)(null),
        j = (0, Y.useRef)(null),
        te = (0, Y.useRef)(null),
        M = (0, Y.useCallback)(e => {
            T.current = e, s(e)
        }, []),
        N = (0, Y.useCallback)(() => {
            let e = A.current;
            e && e.el.removeEventListener(`click`, e.fn), A.current = null
        }, []),
        P = (0, Y.useCallback)(() => {
            let e = T.current,
                t = k.current;
            if (!e || !t) return;
            let n, r = null;
            if (e.kind === `step`) {
                if (e.el && !Yn(e.el)) return;
                n = H(e.tourId) ? .steps[e.idx], r = e.el ? e.el.getBoundingClientRect() : null
            }
            let i = dr({
                rect: r,
                vw: window.innerWidth,
                vh: window.innerHeight,
                popW: t.offsetWidth,
                popH: t.offsetHeight,
                pref: n ? .place,
                pad: n ? .pad,
                isTry: n ? .act === `click`
            });
            E.current = i, h(i)
        }, []);
    (0, Y.useEffect)(() => {
        if (!t) return;
        j.current = document.activeElement, S(!0);
        let e = setTimeout(() => S(!1), 60);
        return () => {
            clearTimeout(e);
            let t = j.current;
            if (j.current = null, t && t !== document.body && t.isConnected) try {
                t.focus({
                    preventScroll: !0
                })
            } catch {}
            M(null), h(null), E.current = null, w(``)
        }
    }, [t, M]), (0, Y.useEffect)(() => {
        if (!t) return;
        let a = H(t);
        if (!a) return;
        let o = !1,
            s = [],
            c = 0,
            l = U.getState,
            u = l().run,
            d = () => o || l().gen !== i || l().run !== u;
        if (r === `finish`) return N(), b(!1), M({
            kind: `finish`,
            tourId: t,
            run: l().run
        }), w(`Tour complete. ${a.doneT}`), () => {
            o = !0
        };
        let f = a.steps[n],
            p = K(f);
        N(), b(!0);
        let m = t => {
                let n = e.state.location,
                    r = e.latestLocation;
                return ve(t, n.pathname, n.search) || !!r && ve(t, r.pathname, r.search)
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
                    if (t.top < vr || t.bottom > n - 10 || t.left < 0 || t.right > window.innerWidth || Qn(e)) try {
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
                    if (e && !Yn(e)) {
                        _();
                        return
                    }
                    e && l().noteShown(), b(!1), M({
                        kind: `step`,
                        tourId: t,
                        run: l().run,
                        idx: n,
                        el: e,
                        alt: r
                    });
                    let c = r ? f.ifMissing : void 0,
                        u = Se(a, n, l().skipped);
                    if (w(c ? `${c.t}. ${c.b}` : `Step ${u.n} of ${u.m}. ${f.t}. ${f.b}`), B(`guide_step_viewed`, {
                            tour: a.id,
                            step: n
                        }), f.act === `click` && e) {
                        let t = () => {
                            A.current = null, s.push(setTimeout(() => {
                                !o && l().gen === i && l().next()
                            }, _r))
                        };
                        e.addEventListener(`click`, t, {
                            once: !0
                        }), A.current = {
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
                        let i = Xn(p);
                        if (!i) {
                            let i = Zn(p);
                            if (i && ++t < mr) {
                                s.push(setTimeout(r, fr));
                                return
                            }
                            if (!i && ++e < (l().explain ? hr : pr)) {
                                s.push(setTimeout(r, fr));
                                return
                            }
                            B(`guide_step_missing`, {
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
            let t = ce(a, n);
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
            o = !0, s.forEach(clearTimeout), c && cancelAnimationFrame(c), N()
        }
    }, [t, n, r, i, e, M, b, N]), (0, Y.useLayoutEffect)(() => {
        if (O) {
            E.current = null, h(null);
            return
        }
        p && P()
    }, [p, O, P]), (0, Y.useEffect)(() => {
        if (!p) return;
        let e = k.current ? .querySelector(`.gd-b.pri`);
        if (e) try {
            e.focus({
                preventScroll: !0
            })
        } catch {}
    }, [p]), (0, Y.useEffect)(() => {
        if (!t) return;
        let e = () => {
                let e = T.current;
                if (!e || e.kind !== `step` || !e.el) return;
                let t = e.el;
                if (!Yn(t)) {
                    let n = H(e.tourId) ? .steps[e.idx],
                        r = n ? Xn(K(n)) : null;
                    if (r) {
                        let i = U.getState();
                        if (n ? .act === `click` && A.current && i.idx === e.idx && i.run === e.run) {
                            i.show(e.idx, i.dir);
                            return
                        }
                        t = r, M({ ...e,
                            el: r
                        });
                        return
                    }
                    if (te.current !== e && n ? .act !== `click`) {
                        te.current = e;
                        let t = U.getState();
                        t.tourId === e.tourId && t.run === e.run && t.idx === e.idx && t.phase === `step` && t.show(e.idx, t.dir)
                    }
                    return
                }
                let n = t.getBoundingClientRect();
                [Math.round(n.left), Math.round(n.top), Math.round(n.right - n.left), Math.round(n.bottom - n.top), window.innerWidth, window.innerHeight].join(`,`) !== E.current ? .sig && P()
            },
            n = () => {
                T.current && P()
            },
            r = e => {
                let t = U.getState(),
                    n = T.current,
                    r = n ? .kind === `step` && !!n.alt;
                if (e.key === `Escape`) {
                    e.preventDefault(), e.stopPropagation(), t.end(r ? `unavailable` : `esc`);
                    return
                }
                let i = n ? .kind === `step` && n.idx !== t.idx || v.current;
                t.phase === `finish` || r || i || yr(e.target) || (e.key === `ArrowRight` ? (e.preventDefault(), re.current()) : e.key === `ArrowLeft` && (e.preventDefault(), t.back()))
            },
            i = setInterval(e, gr);
        return window.addEventListener(`resize`, n), window.addEventListener(`scroll`, n, !0), document.addEventListener(`keydown`, r, !0), () => {
            clearInterval(i), window.removeEventListener(`resize`, n), window.removeEventListener(`scroll`, n, !0), document.removeEventListener(`keydown`, r, !0)
        }
    }, [t, P, M]);
    let ne = (0, Y.useCallback)(() => {
            let e = U.getState(),
                t = T.current,
                n = t ? .kind === `step` ? H(t.tourId) ? .steps[t.idx] : void 0,
                r = A.current;
            if (n ? .act === `click` && r && Yn(r.el)) {
                let t = e.gen;
                r.el.click(), setTimeout(() => {
                    let e = U.getState();
                    e.gen === t && A.current === r && (N(), e.next())
                }, 600);
                return
            }
            e.next()
        }, [N]),
        re = (0, Y.useRef)(ne);
    re.current = ne;
    let ie = (0, Y.useCallback)(() => {
        let e = U.getState(),
            t = T.current,
            n = t ? .kind === `step` ? H(t.tourId) ? .steps[t.idx] : void 0,
            r = t ? .kind === `step` && t.alt ? n ? .ifMissing ? .kai : n ? .kai;
        !e.tourId || !r || (B(`guide_kai_handoff`, {
            tour: e.tourId,
            step: e.idx
        }), e.end(`kai`), ee(r), J.getState().setOpen(!0))
    }, []);
    if (!t || !H(t)) return null;
    let F = H(t),
        ae = p ? .kind === `step` && !p.el && !!F.steps[p.idx] ? .anchor,
        oe = !p || p.kind === `finish` || ae || p.kind === `step` && (!!p.alt || !F.steps[p.idx] ? .anchor),
        se = (p ? .kind === `step` ? F.steps[p.idx] : void 0) ? .act === `click`,
        I = D ? .blockers,
        L = e => e ? {
            left: e.x,
            top: e.y,
            width: e.w,
            height: e.h,
            display: e.show ? `block` : `none`
        } : {},
        R = { ...D ? {
                left: D.left,
                top: D.top
            } : {},
            ...D ? .arrowX === void 0 ? {} : {
                "--gd-ax": `${D.arrowX}px`
            },
            ...D ? .arrowY === void 0 ? {} : {
                "--gd-ay": `${D.arrowY}px`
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
        le = `${D&&D.side!==`none`?`p-${D.side}`:`p-none`}${g&&p?` fade`:``}`;
    return (0, Gn.createPortal)((0, X.jsxs)(`div`, {
        id: `gdTour`,
        className: [`on`, oe ? `gd-cardmode` : ``, se && !oe ? `gd-trymode` : ``].filter(Boolean).join(` `),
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
            style: { ...D ? .hole ? {
                    left: D.hole.left,
                    top: D.hole.top,
                    width: D.hole.width,
                    height: D.hole.height
                } : {},
                ...x ? {
                    transition: `none`
                } : {}
            }
        }), (0, X.jsxs)(`div`, {
            id: `gdPop`,
            ref: k,
            className: le,
            style: R,
            role: `dialog`,
            "aria-modal": `false`,
            "aria-labelledby": `gdPopT`,
            "aria-describedby": `gdPopB`,
            tabIndex: -1,
            children: [p ? .kind === `finish` && (0, X.jsx)(Cr, {
                tour: F
            }), p ? .kind === `step` && (0, X.jsx)(Sr, {
                tour: F,
                idx: p.idx,
                alt: !!p.alt,
                flat: ae,
                onNext: ne,
                onKai: ie
            })]
        }), (0, X.jsx)(`div`, {
            className: `gd-sr`,
            id: `gdLive`,
            "aria-live": `polite`,
            children: C
        })]
    }), document.body)
}
var xr = e => () => U.getState().end(e);

function Sr({
    tour: e,
    idx: t,
    alt: n,
    flat: r,
    onNext: i,
    onKai: a
}) {
    let o = e.steps[t],
        s = Se(e, t, U(e => e.skipped)),
        c = !o.anchor,
        l = D(`copilot`),
        u = n ? o.ifMissing : void 0;
    if (u) {
        let e = xr(`unavailable`);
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
                    onClick: () => U.getState().explainAll(),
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
            onClick: xr(`close`),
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
                onClick: xr(`later`),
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
                onClick: xr(`close`),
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
                onClick: () => U.getState().back(),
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

function Cr({
    tour: e
}) {
    let t = U.getState(),
        n = e.next ? H(e.next) : void 0,
        r = n && !t.done.includes(n.id) && !Oe(n, se(t.viewer)) ? n : null,
        i = () => U.getState().end(`done`);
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
            }), e.video && we(e.video, se(t.viewer)) && (0, X.jsxs)(`button`, {
                type: `button`,
                className: `gd-b sec`,
                onClick: () => {
                    let t = e.video;
                    i(), Me(t, `finish`)
                },
                children: [`▶ Watch`, V(e.video) ? .dur ? ` · ${V(e.video)?.dur}` : ``]
            }), r && (0, X.jsxs)(`button`, {
                type: `button`,
                className: `gd-b pri`,
                onClick: () => U.getState().start(r.id, `next`),
                children: [`Next: `, r.t, ` →`]
            })]
        })]
    })
}

function wr() {
    let e = U(e => e.video),
        t = e ? V(e) : void 0,
        n = R(t);
    return (0, X.jsx)(te, {
        open: n,
        onOpenChange: e => {
            e || U.getState().closeVideo()
        },
        children: n && t ? (0, X.jsx)(Dr, {
            v: t
        }, t.id) : null
    })
}
var Tr = e => `${Math.floor(e/60)}:${`0${Math.floor(e%60)}`.slice(-2)}`,
    Er = [25, 50, 75, 100];

function Dr({
    v: e
}) {
    let t = Pe(),
        n = (0, Y.useRef)(null),
        r = (0, Y.useRef)(null),
        i = (0, Y.useRef)(new Set),
        [a, o] = (0, Y.useState)(-1),
        [s, c] = (0, Y.useState)(!1),
        [l, u] = (0, Y.useState)(0),
        [d] = (0, Y.useState)(() => typeof document > `u` ? null : document.activeElement),
        f = e.chapters ? ? [],
        p = (e.tours ? ? []).map(H).filter(e => e && Te(e, t)),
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
                for (let t of Er) !i.current.has(t) && r / a * 100 >= t - .5 && (i.current.add(t), B(`guide_video_progress`, {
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
            let t = U.getState();
            t.closeVideo(), t.start(e, `video`)
        };
    return (0, X.jsx)(k, {
        children: (0, X.jsx)(j, {
            id: `gdPlayer`,
            className: `on`,
            [oe]: ``,
            onOpenAutoFocus: e => {
                e.preventDefault(), r.current ? .focus()
            },
            onCloseAutoFocus: e => {
                e.preventDefault(), d ? .isConnected && d.focus()
            },
            onClick: e => {
                e.target === e.currentTarget && U.getState().closeVideo()
            },
            children: (0, X.jsxs)(`div`, {
                className: `gd-pl`,
                style: {
                    position: `relative`
                },
                children: [(0, X.jsx)(P, {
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
                    children: [(0, X.jsx)(N, {
                        asChild: !0,
                        children: (0, X.jsx)(`div`, {
                            className: `gd-pl-t`,
                            children: e.t
                        })
                    }), (0, X.jsx)(M, {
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
                                children: Tr(e.at)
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

function Or({
    userId: e
}) {
    return on(e), (0, Y.useEffect)(() => fn(), []), (0, X.jsxs)(X.Fragment, {
        children: [(0, X.jsx)(Wn, {}), (0, X.jsx)(Jn, {}), (0, X.jsx)(ar, {}), (0, X.jsx)(wr, {})]
    })
}
var kr = 3e4,
    Ar = {
        link: typeof window > `u` ? null : Yt(window.location.search),
        at: Date.now()
    };

function jr() {
    let {
        link: e,
        at: t
    } = Ar;
    return Ar.link = null, e && Date.now() - t < kr ? e : null
}

function Mr(e) {
    return e.org ? .id ? `${e.org.id}:${e.id}` : e.id
}

function Nr({
    user: e,
    shell: t = !1
}) {
    let n = a(),
        [r, i] = (0, Y.useState)(() => jr() ? ? Yt(window.location.search)),
        {
            role: o,
            capabilities: s,
            isAttendanceAdmin: c,
            isLeaveAdmin: l
        } = e,
        u = Mr(e);
    return (0, Y.useEffect)(() => {
        let e = U.getState();
        e.load(Ie(u), le({
            role: o,
            capabilities: s,
            isAttendanceAdmin: c,
            isLeaveAdmin: l
        })), t || e.markSynced();
        let n = () => U.getState().flush();
        return window.addEventListener(`pagehide`, n), () => {
            window.removeEventListener(`pagehide`, n);
            let e = U.getState();
            e.tourId && e.end(`unmount`), e.flush(), S(), e.reset()
        }
    }, [u, o, s, c, l, t]), (0, Y.useEffect)(() => {
        let e = Ie(u),
            t = t => {
                if (t.key !== e || t.newValue == null) return;
                let n = U.getState();
                n.userKey === e && n.adopt(ge(e))
            };
        return window.addEventListener(`storage`, t), () => window.removeEventListener(`storage`, t)
    }, [u]), (0, Y.useEffect)(() => n.subscribe(`onBeforeNavigate`, e => {
        let t = e.toLocation,
            n = Yt(t.searchStr ? ? ``) ? ? Yt(t.href ? ? ``);
        n && i(n)
    }), [n]), (0, Y.useEffect)(() => {
        r && (Jt(window.location.search) && n.navigate({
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
            window.history.replaceState(window.history.state, ``, window.location.pathname + Xt(window.location.search) + window.location.hash)
        }), U.getState().start(r.id, r.from), i(null))
    }, [r, n]), (0, X.jsxs)(X.Fragment, {
        children: [(0, X.jsx)(br, {}), t && (0, X.jsx)(Or, {
            userId: u
        })]
    })
}

function Pr({
    user: e
}) {
    return E(`guide.v1`) ? (0, X.jsx)(Nr, {
        user: e,
        shell: !0
    }, Mr(e)) : null
}

function Fr(e) {
    return e === `localhost` || e.startsWith(`127.`) || e.split(`.`)[0] === `app`
}

function Ir(e) {
    return {
        len: e.length >= 8,
        low: /[a-z]/.test(e),
        up: /[A-Z]/.test(e),
        num: /[0-9]/.test(e) || /[!@#$%^&*()?_\-+=/{}[\]|\\:;'"<>,.]/.test(e)
    }
}
var Lr = {
    len: `At least 8 characters long`,
    low: `One lowercase character`,
    up: `One uppercase character`,
    num: `One number or symbol`
};

function Rr({
    onClose: e
}) {
    let {
        toast: t
    } = _(), [n, r] = (0, Y.useState)(``), [i, a] = (0, Y.useState)(``), [o, s] = (0, Y.useState)(``), [c, l] = (0, Y.useState)(!1), d = Ir(i), f = d.len && d.low && d.up && d.num;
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
                children: Object.keys(Lr).map(e => (0, X.jsxs)(`div`, {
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
                    }), Lr[e]]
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

function zr() {
    let e = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/);
    return e ? decodeURIComponent(e[1]) : ``
}

function Br() {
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
                "X-CSRFToken": zr()
            },
            body: JSON.stringify([e.uuid])
        }).then(() => d()).catch(() => {}), t(!1), u({
            to: qe({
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

function Vr() {
    let e = E(`copilot`),
        t = E(`onboarding.v2`),
        {
            data: n
        } = ut(t && !e),
        r = n ? .onboarding_kai,
        i = !e && t && (r ? .e2e === !0 || r ? .setup_grace === !0);
    return (0, Y.useEffect)(() => {
        pt.getState().setupOnly !== i && pt.setState({
            setupOnly: i
        }), i && ft()
    }, [i]), {
        full: e,
        setup: i
    }
}

function Hr() {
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

function Ur() {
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

function Wr() {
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

function Gr() {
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

function Kr() {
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

function qr() {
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

function Jr() {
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

function Yr() {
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

function Xr() {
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

function Zr() {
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

function Qr() {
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

function $r() {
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

function ei() {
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

function ti() {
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
            y: `4`,
            width: `14`,
            height: `9`,
            rx: `1.5`
        }), (0, X.jsx)(`path`, {
            d: `M7 16.5h6M10 13v3.5`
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
        "aria-hidden": `true`,
        children: [(0, X.jsx)(`path`, {
            d: `M4.5 2.5h11v15h-11z`
        }), (0, X.jsx)(`path`, {
            d: `M7 6.5h6M7 10h6M7 13.5h3.5`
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

function ai() {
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

function oi() {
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

function si() {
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

function ci() {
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

function li() {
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

function ui() {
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

function di() {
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

function fi() {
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

function pi() {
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

function mi() {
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

function hi() {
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

function gi() {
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

function _i() {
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

function vi() {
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

function yi() {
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

function bi() {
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
var xi = () => [{
    label: `Dashboard`,
    href: `/dashboard`,
    icon: Hr,
    title: `Dashboard`
}, ...D(`onboarding.v2`) ? [{
    label: `Onboarding`,
    href: `/onboarding`,
    icon: ci,
    title: `Onboarding · Setup OS (Preview)`
}] : [], ...D(`attendance.v2`) ? [{
    label: `Attendance`,
    href: `/attendance`,
    icon: Ur,
    title: `Attendance · Command Center (Preview)`
}] : [], ...D(`kredsync.v3`) ? [{
    label: `Biometric`,
    href: `/biometric`,
    icon: mi,
    title: `Biometric — devices, sites, agents and the punch inbox`
}] : [], ...D(`leave.v2`) ? [{
    label: `Leave`,
    href: `/leave`,
    icon: Wr,
    title: `Leave · Reimagined (Preview)`,
    hideForRoleKeys: [`finance_admin`]
}] : [], ...D(`holiday.v2`) ? [{
    label: `Holiday Calendar`,
    href: `/holiday`,
    icon: ti,
    title: `Holiday Calendar — company holidays & multi-location calendars`
}] : [], ...D(`payroll.v2`) ? [{
    label: `Payroll`,
    href: `/payroll`,
    icon: Gr,
    title: `Payroll · Command Center (Preview)`,
    hideForRoleKeys: [`hr_executive`]
}] : [], {
    label: `Payslip Generator`,
    href: ht,
    icon: Gr,
    title: `Payroll · Payslip Generator`
}, ...D(`ca.managed`) ? [{
    label: `Payroll Inputs`,
    href: `/ca-inputs`,
    icon: Gr,
    title: `Payroll inputs for your CA`
}] : [], {
    label: `People`,
    href: `/directory`,
    icon: Kr,
    title: `People · Directory (Preview)`,
    hideForRoleKeys: [`finance_admin`]
}, ...D(`peoplexp.v2`) ? [{
    label: `PeopleXP`,
    href: `/peoplexp`,
    icon: Jr,
    title: `PeopleXP · Culture & Engagement`,
    feature: `rewards`
}] : [], ...D(`bgv.v2`) ? [{
    label: `BGV`,
    href: `/verification`,
    icon: Yr,
    title: `BGV · Background Verification (Preview)`,
    feature: `bgv`
}] : [], {
    label: `Performance`,
    href: `/pms`,
    icon: yi,
    title: `Performance · PMS (Preview)`,
    feature: `pms`
}, ...D(`learn.v2`) ? [{
    label: `Learn`,
    href: `/learn`,
    icon: vi,
    badge: `New`,
    title: `Learn · Learning Journeys (Preview)`,
    feature: `learn`
}] : [], {
    label: `Company Profile`,
    href: `/company-profile`,
    icon: Xr,
    title: `Company Profile (Preview)`
}, {
    label: `My Profile`,
    href: `/my-profile`,
    icon: Kr,
    title: `My Profile (Preview)`
}, ...D(`statutory.v2`) ? [{
    label: `Compliance`,
    href: `/statutory`,
    icon: Zr,
    title: `Compliance · Statutory Engine (Preview)`
}] : [], {
    label: `Expense`,
    href: `/expense`,
    icon: Qr,
    title: `Expense · Reimagined (Preview)`,
    feature: `expense`
}, D(`timesheet.legacy`) ? {
    label: `Timesheet`,
    href: `/timesheet`,
    icon: ei,
    title: `Timesheet`
} : {
    label: `Timesheet`,
    href: `/timesheet`,
    icon: ei,
    title: `Timesheet · Time & Billing (Preview)`,
    feature: `timesheet`
}, {
    label: `Loans`,
    href: `/loans`,
    icon: Si,
    title: `Loans & Advances · payroll-native lending (Preview)`,
    feature: `loans`
}, ...D(`letters.v2`) ? [{
    label: `Letters`,
    href: `/letters`,
    icon: ai,
    title: `Letters · Letter Studio (Preview)`,
    feature: `letters`
}] : [], ...D(`notifications.v2`) ? [{
    label: `Notifications`,
    href: `/notifications`,
    icon: oi,
    title: `Notifications · Notification Centre`
}] : [], ...D(`exit.v2`) ? [{
    label: `E-Exit`,
    href: `/exit`,
    icon: bi,
    badge: `New`,
    title: `E-Exit · Offboarding (Preview)`,
    feature: `exit`
}] : [], {
    label: `My joining`,
    href: `/joining`,
    icon: ci,
    title: `Your onboarding steps`
}, ...D(`insurance.v2`) ? [{
    label: `Insurance`,
    href: `/insurance`,
    icon: $r,
    title: `Insurance · Group Health (Preview)`,
    feature: `insurance`
}] : [], ...D(`assets.v2`) ? [{
    label: `Assets`,
    href: `/assets`,
    icon: ni,
    title: `Assets · Asset Management (Preview)`,
    feature: `assets`
}] : [], ...D(`surveys.v2`) ? [{
    label: `Surveys 2.0`,
    href: `/surveys`,
    icon: ri,
    badge: `New`,
    title: `Surveys · Employee Listening 2.0 (Preview)`,
    feature: `surveys`
}] : [], ...D(`hiring.v2`) ? [{
    label: `Hiring OS`,
    href: `/hiring`,
    icon: li,
    title: `Hiring OS · ATS (Preview)`,
    feature: `hiring`
}] : [], ...D(`kaihub.v2`) ? [{
    label: `Kai Hub`,
    href: `/kaihub`,
    icon: ui,
    title: `Kai Hub · AI Credits & Metering (Preview)`,
    feature: `kaihub`
}] : [], ...D(`referrals.v2`) ? [{
    label: `Referrals`,
    href: `/referrals`,
    icon: Ci,
    title: `Referrals — Kredily Circle referral engine`,
    feature: `referral`
}] : [], ...D(`idstudio.v2`) ? [{
    label: `ID Studio`,
    href: `/idstudio`,
    icon: qr,
    title: `ID Studio · Identity & Cards (Preview)`,
    feature: `idstudio`
}] : []];

function Si() {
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

function Ci() {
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

function wi() {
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

function Ti() {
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
var Ei = () => [...D(`wi.v2`) ? [{
        label: `Workforce Intelligence`,
        href: `/wi`,
        icon: Ti,
        title: `Workforce Intelligence · analyze & ask (Preview)`,
        feature: `wi`
    }] : [], ...D(`reports.v2`) ? [{
        label: `Reports`,
        href: `/reports`,
        icon: ii,
        title: `Reports`,
        feature: `reports`
    }] : [], {
        label: `Subscription`,
        href: `/subscription`,
        icon: wi,
        title: `Subscription — plans, add-ons & billing`
    }, {
        label: `Settings`,
        href: `/settings`,
        icon: si,
        title: `Settings`
    }, ...D(`comms.ops`) ? [{
        label: `Communications`,
        href: `/staff/communications`,
        icon: hi,
        badge: `Internal`,
        title: `Kredily Internal · campaigns, flows & nudges across all accounts`,
        showForOps: `isKredilyOps`
    }] : [], {
        label: `Subscription`,
        href: `/staff/subscription`,
        icon: gi,
        badge: `Internal`,
        title: `Kredily Internal · billing, invoices & plan changes across all accounts`,
        showForOps: `isSubscriptionOps`
    }, {
        label: `Kai Desk`,
        href: `/staff/kai-desk`,
        icon: _i,
        badge: `Internal`,
        title: `Kredily Internal · escalated Kai chats across all accounts`,
        showForOps: `isSupportStaff`
    }],
    Di = new Set([`/company-profile`, `/my-profile`, `/letters`, `/verification`, `/joining`]),
    Oi = (e, t) => t !== `prejoinee` || Di.has(e),
    ki = [`Overview`, `Core HR`, `Time & Attendance`, `Payroll & Expenses`, `Talent`, `Insights & Reports`, `Administration`, `Kredily Internal`, `More`],
    Ai = {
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
        [ht]: `Payroll & Expenses`,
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
    ji = {
        dawn: `🌅`,
        morning: `☀️`,
        midday: `🔆`,
        afternoon: `🌤`,
        dusk: `🌇`,
        night: `🌙`
    },
    Mi = {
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
    Ni = [`dawn`, `morning`, `midday`, `afternoon`, `dusk`, `night`],
    Pi = [`clear`, `cloudy`, `rain`, `storm`, `fog`, `snow`, `haze`];

function Fi(e) {
    return e < 5 ? `night` : e < 7 ? `dawn` : e < 12 ? `morning` : e < 15 ? `midday` : e < 18 ? `afternoon` : e < 20 ? `dusk` : `night`
}
var Ii = `kredily-scene`;

function Li() {
    let e = localStorage.getItem(Ii);
    return e && Ni.includes(e) ? e : null
}

function Ri(e, t) {
    document.documentElement.setAttribute(`data-scene`, e), document.documentElement.setAttribute(`data-weather`, t), document.body.setAttribute(`data-scene`, e), document.body.setAttribute(`data-weather`, t), e === `night` ? (document.documentElement.setAttribute(`data-night3`, ``), document.body.setAttribute(`data-night3`, ``)) : (document.documentElement.removeAttribute(`data-night3`), document.body.removeAttribute(`data-night3`), document.body.removeAttribute(`data-night2`))
}

function zi(e) {
    let t = e.trim().split(/\s+/).filter(Boolean);
    return t.length === 0 ? `` : t.length === 1 ? t[0].slice(0, 2).toUpperCase() : (t[0][0] + t[t.length - 1][0]).toUpperCase()
}

function Bi() {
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

function Vi({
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

function Hi() {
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

function Ui() {
    let {
        user: e,
        isLoading: t
    } = g(), {
        open: i,
        setOpen: a
    } = Vt(), s = Je(), l = Ge();
    if (t) return (0, X.jsx)(Hi, {});
    let u = c().location.pathname,
        m = E(`pms.v2`),
        _ = Be(),
        v = e => e === `expense` && _.map && $e(_.map.expense) !== `open` && $e(_.map.expense_payouts) === `open` ? `expense_payouts` : e,
        y = e => {
            if (!e || !_.map) return !0;
            let t = $e(_.map[v(e)]);
            return t === `hidden` ? !1 : t === `open` || _.full
        },
        b = E(`pms.legacy`),
        x = We(),
        S = E(`notifications.v2`),
        C = e ? .roleKey === `ceo` || e ? .roleKey === `hr_admin` || !!e ? .isMultiCompany,
        ee = D(`onboarding.v2`),
        w = tt({
            enabled: ee
        }),
        k = e ? .roleKey === `ceo` || e ? .roleKey === `hr_admin` || !!e ? .isMultiCompany,
        A = e ? .actualRole ? ? e ? .role ? ? `employee`,
        j = A === `admin` || A === `ceo` || !!e ? .isMultiCompany,
        te = e ? .isSettingsAdmin ? ? !1,
        M = ze(),
        N = te && e ? .actualRole !== `partner` && M.data ? .enabled === !0,
        P = st().data ? .has_journey === !0,
        ne = e ? .isAttendanceAdmin === !0,
        re = E(`directory.v2`),
        F = E(`directory.all`),
        ae = E(`directory.managers`),
        oe = j || re && (A === `manager` ? F || ae : F),
        se = (0, Y.useRef)(null),
        I = (0, Y.useRef)(null),
        [L, ce] = (0, Y.useState)(() => Li() ? ? Fi(new Date().getHours())),
        [R, le] = (0, Y.useState)(() => localStorage.getItem(`kredily-weather`) ? ? `clear`),
        [ue, de] = (0, Y.useState)(!1),
        [fe, z] = (0, Y.useState)(!1),
        [pe, me] = (0, Y.useState)(!1),
        [he, ge] = (0, Y.useState)(() => {
            let e = localStorage.getItem(`kredily-sidebar-collapsed`);
            return e === null ? !0 : e === `true`
        }),
        {
            isMobile: B,
            open: V,
            setOpen: _e
        } = bt(u),
        ve = Vr(),
        H = ve.full || ve.setup && u.startsWith(`/onboarding`),
        U = Ct(u, B, H),
        [ye, be] = (0, Y.useState)(!1);
    (0, Y.useEffect)(() => {
        U || be(!1)
    }, [U]);
    let xe = U ? !ye : he,
        W = o(),
        Se = (0, Y.useRef)(L === `night` ? `morning` : L),
        Ce = (0, Y.useRef)(Li() !== null),
        we = () => {
            ge(e => {
                let t = !e;
                return localStorage.setItem(`kredily-sidebar-collapsed`, String(t)), t
            })
        },
        Te = () => {
            B ? _e(e => {
                let t = !e;
                return t && (de(!1), z(!1)), t
            }) : U ? be(e => !e) : we()
        };
    (0, Y.useEffect)(() => {
        Ri(L, R), localStorage.setItem(`kredily-weather`, R)
    }, [L, R]), (0, Y.useEffect)(() => {
        let e = setInterval(() => {
            if (Ce.current) return;
            let e = Fi(new Date().getHours());
            ce(t => t === e ? t : e)
        }, 3e4);
        return () => clearInterval(e)
    }, []), (0, Y.useEffect)(() => {
        if (!ue) return;
        let e = e => {
            se.current ? .contains(e.target) || de(!1)
        };
        return document.addEventListener(`click`, e), () => document.removeEventListener(`click`, e)
    }, [ue]), (0, Y.useEffect)(() => {
        if (!fe) return;
        let e = e => {
            I.current ? .contains(e.target) || z(!1)
        };
        return document.addEventListener(`click`, e), () => document.removeEventListener(`click`, e)
    }, [fe]);
    let Ee = e => {
            e !== `night` && (Se.current = e), Ce.current = !0, localStorage.setItem(Ii, e), ce(e), de(!1)
        },
        De = e => {
            le(e), de(!1)
        },
        Oe = () => {
            if (L === `night`) {
                let e = Fi(new Date().getHours());
                Ee(e === `night` ? Se.current : e)
            } else Se.current = L, Ee(`night`)
        },
        ke = ji[L],
        {
            role: G,
            setRole: K
        } = f(),
        Ae = d(e ? .actualRole ? ? `employee`).filter(e => !(u.startsWith(`/payroll`) && !gt(u) && e === `manager`));
    (0, Y.useEffect)(() => {
        u.startsWith(`/payroll`) && !gt(u) && G === `manager` && (K(`employee`), W({
            to: `/payroll/employee/hub`
        }))
    }, [W, u, G, K]), (0, Y.useEffect)(() => {
        let e = u.match(/^\/expense\/(employee|manager|admin)(\/|$)/);
        if (!e) return;
        let t = e[1] === `admin` ? Ae.find(e => e === `admin` || e === `ceo`) : Ae.find(t => t === e[1]);
        t && t !== G && K(t)
    }, [u, G, Ae, K]), (0, Y.useEffect)(() => {
        e && xi().some(t => t.hideForRoleKeys && t.hideForRoleKeys.includes(e.roleKey) && G !== `employee` && G !== `manager` && (u === t.href || u.startsWith(`${t.href}/`))) && W({
            to: `/dashboard`
        })
    }, [G, u, e, W]), (0, Y.useEffect)(() => {
        e && e.roleKey === `partner` && D(`ca.v2`) && Fr(window.location.hostname) && !u.startsWith(`/partner`) && W({
            to: `/partner`
        })
    }, [e, u, W]);

    function je(e) {
        if (K(e), u.startsWith(`/hiring`)) {
            W(e === `admin` || e === `ceo` ? {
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
                W(e === `admin` || e === `ceo` ? {
                    to: `/expense/admin`
                } : e === `manager` ? {
                    to: `/expense/manager`
                } : {
                    to: `/expense/employee`
                });
                return
            }
            if (u.startsWith(`/timesheet`)) {
                W(e === `admin` || e === `ceo` ? {
                    to: `/timesheet/admin`
                } : e === `manager` ? {
                    to: `/timesheet/manager`
                } : {
                    to: `/timesheet/employee`
                });
                return
            }
            if (u.startsWith(`/loans`)) {
                W(e === `admin` || e === `ceo` ? {
                    to: `/loans/admin`
                } : e === `manager` ? {
                    to: `/loans/manager`
                } : {
                    to: `/loans/employee`
                });
                return
            }
            if (u.startsWith(`/holiday`)) {
                W(e === `admin` || e === `ceo` ? {
                    to: `/holiday/admin`
                } : e === `manager` ? {
                    to: `/holiday/manager`
                } : {
                    to: `/holiday/employee`
                });
                return
            }
            if (u.startsWith(`/learn`)) {
                W(e === `admin` || e === `ceo` ? {
                    to: `/learn/admin/overview`
                } : e === `manager` ? {
                    to: `/learn/manager/my`
                } : {
                    to: `/learn/employee/home`
                });
                return
            }
            if (u.startsWith(`/letters`)) {
                W(e === `admin` || e === `ceo` ? {
                    to: `/letters/admin`
                } : e === `manager` ? {
                    to: `/letters/manager`
                } : {
                    to: `/letters/employee`
                });
                return
            }
            if (u.startsWith(`/insurance`)) {
                W(e === `admin` || e === `ceo` ? {
                    to: `/insurance/admin`
                } : e === `manager` ? {
                    to: `/insurance/manager`
                } : {
                    to: `/insurance/employee`
                });
                return
            }
            if (u.startsWith(`/assets`)) {
                W(e === `admin` || e === `ceo` ? {
                    to: `/assets/admin`
                } : e === `manager` ? {
                    to: `/assets/manager`
                } : {
                    to: `/assets/employee`
                });
                return
            }!u.startsWith(`/payroll`) || gt(u) || W(e === `admin` || e === `ceo` ? {
                to: `/payroll/admin/hub`
            } : e === `manager` ? {
                to: `/payroll/manager/hub`
            } : {
                to: `/payroll/employee/hub`
            })
        }
    }
    let Me = () => {
            He(), h(), window.location.href = `/accounts/logout/`
        },
        Ne = e ? zi(e.name ? ? ``) || (0, X.jsx)(Bi, {}) : p[G].initials;
    return (0, X.jsxs)(`div`, {
        id: `app`,
        children: [(0, X.jsx)(`div`, {
            className: `bg`
        }), (0, X.jsxs)(`div`, {
            id: `sidebar`,
            ...ie(`shell.sidebar`),
            className: O(!B && xe && `collapsed`, B && V && `mobile-open`),
            "aria-hidden": B && !V,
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
                    let t = [...xi(), ...Ei()].filter(t => (t.href === `/pms` && b || y(t.feature)) && (t.href !== `/pms` || m || b) && (t.href !== `/onboarding` || C) && (t.href !== `/ca-inputs` || k) && (t.href !== `/expense` || Qe(l, s)) && (t.href !== `/statutory` || j) && (t.href !== `/wi` || j) && (t.href !== `/settings` || te) && (t.href !== `/subscription` || N) && (t.href !== `/joining` || P) && (t.href !== `/directory` || oe) && (t.href !== `/biometric` || ne) && (t.href !== `/payroll/payslip-generator` || mt(e)) && !(t.hideForRoleKeys && e && t.hideForRoleKeys.includes(e.roleKey) && G !== `employee` && G !== `manager`) && (!t.showForOps || e ? .[t.showForOps] === !0) && (t.href !== `/my-profile` || e ? .actualRole !== `partner`) && Oi(t.href, e ? .roleKey)),
                        n = t.map(e => e.href).filter(e => u === e || u.startsWith(`${e}/`)).sort((e, t) => t.length - e.length)[0];
                    return ki.map(e => {
                        let i = t.filter(t => (Ai[t.href] ? ? `More`) === e);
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
                                    className: O(`s-item`, c && `active`, t === `/onboarding` && w && `kob-pulse`),
                                    "data-kob": t === `/onboarding` ? nt : void 0,
                                    onClick: t === `/timesheet` && D(`timesheet.legacy`) ? e => {
                                        e.preventDefault(), vt()
                                    } : void 0,
                                    children: [(0, X.jsx)(i, {}), (0, X.jsx)(`span`, {
                                        className: `s-item-text`,
                                        children: e
                                    }), a && (0, X.jsx)(`span`, {
                                        className: `s-badge new`,
                                        children: a
                                    }), s && !(t === `/pms` && b) && (0, X.jsx)(et, {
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
                    }), x.showUpgradeCta && N && (0, X.jsx)(`button`, {
                        className: `s-upgrade-btn`,
                        type: `button`,
                        "aria-label": `Upgrade to Enterprise`,
                        onClick: () => void W({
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
                        children: (0, X.jsx)(Vi, {
                            photo: e ? .photo,
                            initials: Ne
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
                            children: p[G].label
                        })]
                    })]
                })]
            })]
        }), (0, X.jsx)(`div`, {
            className: O(`s-scrim`, V && `open`),
            onClick: () => _e(!1),
            "aria-hidden": !0
        }), (0, X.jsxs)(`div`, {
            id: `main`,
            children: [(0, X.jsx)(ot, {}), (0, X.jsxs)(`div`, {
                id: `topbar`,
                children: [(0, X.jsx)(`button`, {
                    className: `t-menu`,
                    type: `button`,
                    title: B ? `Menu` : `Toggle sidebar`,
                    "aria-label": B ? V ? `Close navigation` : `Open navigation` : `Toggle sidebar`,
                    "aria-expanded": B ? V : void 0,
                    onClick: Te,
                    children: (0, X.jsx)(di, {})
                }), (0, X.jsx)(`div`, {
                    className: `t-brand`,
                    title: `Kredily HRMS`,
                    children: (0, X.jsx)(yt, {})
                }), (0, X.jsxs)(`button`, {
                    type: `button`,
                    className: `t-search`,
                    ...ie(`shell.search`),
                    onClick: () => a(!0),
                    title: `Global search (${D(`search.v2`)?`⌘K`:`⌘/`})`,
                    children: [(0, X.jsx)(fi, {}), (0, X.jsx)(`span`, {
                        className: `t-search-ph`,
                        children: D(`search.v2`) ? `Search employees, payslips…` : `Search employees, pages…`
                    }), (0, X.jsx)(`kbd`, { ...ie(`shell.searchKbd`),
                        children: D(`search.v2`) ? `⌘K` : `⌘/`
                    })]
                }), (0, X.jsx)(`div`, {
                    className: `t-role-grp`,
                    style: {
                        marginLeft: `auto`
                    },
                    children: Ae.map(e => (0, X.jsx)(`button`, {
                        type: `button`,
                        className: O(`t-role-btn`, G === e && `active`),
                        onClick: () => je(e),
                        children: p[e].label
                    }, e))
                }), (0, X.jsxs)(`div`, {
                    id: `ep-wrap`,
                    ref: se,
                    style: {
                        position: `relative`
                    },
                    children: [(0, X.jsxs)(`button`, {
                        type: `button`,
                        className: `t-icon-btn`,
                        id: `epBtn`,
                        onClick: () => de(e => !e),
                        style: {
                            width: `auto`,
                            padding: `0 10px`,
                            gap: `5px`,
                            fontSize: `14px`
                        },
                        children: [(0, X.jsx)(`span`, {
                            id: `epIcon`,
                            children: ke
                        }), (0, X.jsx)(pi, {})]
                    }), ue && (0, X.jsxs)(`div`, {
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
                            children: Ni.map(e => (0, X.jsxs)(`button`, {
                                type: `button`,
                                className: O(`ep-btn`, L === e && `active`),
                                onClick: () => Ee(e),
                                children: [ji[e], ` `, e.charAt(0).toUpperCase() + e.slice(1)]
                            }, e))
                        }), (0, X.jsx)(`div`, {
                            className: `ep-label`,
                            children: `Weather`
                        }), (0, X.jsx)(`div`, {
                            className: `ep-grid g4`,
                            children: Pi.map(e => (0, X.jsxs)(`button`, {
                                type: `button`,
                                className: O(`ep-btn`, R === e && `active`),
                                onClick: () => De(e),
                                children: [Mi[e].icon, ` `, e.charAt(0).toUpperCase() + e.slice(1)]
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
                                onClick: Oe,
                                style: {
                                    width: `100%`,
                                    padding: 7
                                },
                                children: `🌓 Dark / Light`
                            })
                        })]
                    })]
                }), (0, X.jsx)(Ht, {}), (0, X.jsx)(Ue, {}), !S && (0, X.jsx)(Br, {}), (0, X.jsxs)(`div`, {
                    ref: I,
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
                        children: (0, X.jsx)(Vi, {
                            photo: e ? .photo,
                            initials: Ne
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
                                children: (0, X.jsx)(Vi, {
                                    photo: e ? .photo,
                                    initials: Ne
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
                                z(!1), W({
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
                                z(!1), me(!0)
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
                            onClick: Me,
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
                children: [(0, X.jsx)(at, {}), (0, X.jsx)(n, {})]
            })]
        }), (0, X.jsx)(Mt, {
            open: i,
            onOpenChange: a
        }), pe && (0, X.jsx)(Rr, {
            onClose: () => me(!1)
        }), E(`surveys.intercept`) && (0, X.jsx)(_t, {}), (0, X.jsx)(Ze, {}), H && (0, X.jsx)(T, {}), e && (0, X.jsx)(Pr, {
            user: e
        }), (0, X.jsx)(rt, {
            enabled: ee
        })]
    })
}

function Wi() {
    let {
        data: e
    } = st(), {
        user: t
    } = g(), n = o(), r = lt({
        enabled: e,
        path: c({
            select: e => e.location.pathname
        }),
        roleKey: t ? .roleKey
    });
    return (0, Y.useEffect)(() => {
        r && (ct(), n({
            to: `/joining`,
            replace: !0
        }))
    }, [r, n]), null
}

function Gi({
    children: e
}) {
    let {
        user: t
    } = g();
    return !Ye() || Ke(t ? .roleKey) ? (0, X.jsx)(X.Fragment, {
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
            src: xt,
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
            href: Xe(),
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
var Ki = () => (0, X.jsx)(St, {
    children: (0, X.jsxs)(Gi, {
        children: [(0, X.jsx)(Wi, {}), (0, X.jsx)(Ui, {})]
    })
});
export {
    Ki as component
};