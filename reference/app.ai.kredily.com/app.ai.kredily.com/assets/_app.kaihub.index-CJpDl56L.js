import {
    i as e
} from "./chunk-aKtaBQYM.js";
import {
    t
} from "./react-DxZHKUKd.js";
import {
    r as n
} from "./route-ohC5rtM0.js";
import {
    t as r
} from "./jsx-runtime-BqYSgJeI.js";
import {
    p as i,
    t as a
} from "./useQuery-DNYBQ5CA.js";
import {
    t as o
} from "./useMutation-BkznPyBG.js";
import {
    b as s,
    f as c,
    h as l,
    j as u
} from "./useAuth-DkEkuI-s.js";
import {
    n as d
} from "./OrgLocaleProvider-DNA7X0rP.js";
import {
    n as f
} from "./Toast-3fL0CG5X.js";
import {
    i as p,
    r as m
} from "./ui-DNbO7hJK.js";
import {
    a as h
} from "./flags-cTElMGO7.js";
import {
    t as g
} from "./Modal-C3p2NS52.js";
import {
    d as _,
    f as v,
    g as y,
    h as b,
    m as x,
    o as S,
    r as C,
    s as w
} from "./schemas-0EXweDvc.js";
import {
    t as T
} from "./useDebounce-DbuPVcLN.js";
var E = v({
        enabled: w(),
        threshold: _().int(),
        pack: b(),
        monthly_cap: _().int()
    }),
    D = v({
        key: b(),
        name: b(),
        price_inr: _(),
        credits_milli: _(),
        bonus: b()
    }),
    ee = v({
        date: b(),
        pack: b(),
        credits_milli: _(),
        price_inr: _(),
        auto: w(),
        status: b(),
        invoice_id: b()
    }),
    te = v({
        initialized: w(),
        plan: b(),
        emp_count: _().int(),
        grant_milli: _(),
        sub_pool_milli: _(),
        reserve_milli: _(),
        topup_pool_milli: _(),
        sub_used_milli: _(),
        reserve_used_milli: _(),
        topup_used_milli: _(),
        cycle_start: b(),
        cycle_end: b(),
        balance_milli: _(),
        burn_milli_per_day: _(),
        days_to_depletion: _().nullable(),
        auto_recharge: E,
        purchase_history: S(ee),
        packs: S(D)
    }),
    ne = v({
        module: b(),
        module_name: b(),
        calls: _(),
        credits_milli: _(),
        swift_milli: _(),
        genius_milli: _(),
        trend: x(b(), _())
    }),
    re = v({
        feature: b(),
        name: b(),
        mode: b(),
        calls: _(),
        credits_milli: _(),
        price_milli: _()
    }),
    ie = v({
        user_id: _(),
        role: b(),
        calls: _(),
        credits_milli: _(),
        name: b(),
        department: b().optional().default(``),
        top_feature: b()
    }),
    ae = v({
        range_days: _(),
        show_department: w().optional().default(!1),
        kpis: v({
            calls: _(),
            credits_milli: _(),
            features_used: _(),
            active_users: _()
        }),
        by_module: S(ne),
        drill_module: b().nullable(),
        by_feature: S(re),
        daily: S(v({
            day: b(),
            calls: _(),
            credits_milli: _()
        })),
        by_user: v({
            rows: S(ie),
            total: _(),
            page: _(),
            page_size: _()
        })
    }),
    oe = v({
        user_id: _(),
        range_days: _(),
        calls: _(),
        credits_milli: _(),
        by_feature: S(v({
            feature: b(),
            name: b(),
            mode: b(),
            calls: _(),
            credits_milli: _()
        }))
    }),
    se = v({
        features: S(v({
            feature: b(),
            name: b(),
            module: b(),
            module_name: b(),
            locked: w(),
            enabled: w(),
            enforceable: w().default(!0),
            modes: x(b(), v({
                credits_milli: _(),
                version: _()
            }))
        })),
        packs: S(D),
        enforcement_active: w().default(!1)
    }),
    ce = v({
        type: C([`Org`, `Dept`, `Role`, `User`]),
        name: b(),
        cap: _().int().nullable(),
        note: b().optional(),
        target_id: y([_(), b()]).nullish(),
        enforceable: w().optional().default(!1),
        used_milli: _().nullish(),
        used_pct: _().nullish(),
        status: C([`ok`, `near`, `capped`, `unlimited`, `unenforced`]).optional().default(`unenforced`),
        users_over: _().nullish(),
        users_near: _().nullish(),
        used: _().optional()
    }),
    le = v({
        ok: _().optional().default(0),
        near: _().optional().default(0),
        capped: _().optional().default(0),
        unlimited: _().optional().default(0),
        unenforced: _().optional().default(0),
        total: _().optional().default(0)
    }),
    ue = v({
        target_id: y([_(), b()]),
        name: b(),
        employee_number: b().optional().default(``)
    }),
    de = v({
        scope: b(),
        targets: S(ue)
    }),
    fe = v({
        company_band_pct: _().nullable(),
        source: C([`admin`, `default`, `unreadable`]),
        default_pct: _(),
        per_employee_band_pct: _(),
        min_pct: _(),
        max_pct: _(),
        updated_at: b().nullable().optional(),
        can_edit: w()
    }),
    O = v({
        feature_toggles: x(b(), w()),
        mode_overrides: x(b(), w()),
        reserve_pct: _().int(),
        caps: S(ce),
        caps_summary: le.optional(),
        alerts: v({
            thresholds: S(_()),
            recipients_admins: w(),
            reserve_depletion: w(),
            cap_hit: w(),
            auto_recharge_receipts: w()
        }),
        auto_recharge: E,
        payroll_guardrails: fe.optional()
    }),
    k = class extends Error {
        code;
        status;
        constructor(e, t, n) {
            super(t), this.code = e, this.status = n
        }
    };

function pe() {
    let e = document.cookie.match(/csrftoken=([^;]+)/);
    return e ? e[1] : ``
}
async function A(e) {
    let t = await e.json().catch(() => null);
    if (!e.ok || t ? .status === `error`) throw new k(t ? .error ? .code ? ? `REQUEST_FAILED`, t ? .error ? .message ? ? `Request failed (${e.status})`, e.status);
    return t.data
}
async function j(e) {
    return A(await fetch(e, {
        credentials: `include`,
        headers: {
            Accept: `application/json`
        }
    }))
}
async function M(e, t, n) {
    return A(await fetch(t, {
        method: e,
        credentials: `include`,
        headers: {
            "Content-Type": `application/json`,
            "X-CSRFToken": pe()
        },
        body: JSON.stringify(n)
    }))
}

function me(e) {
    if (!e) return null;
    let t = e.match(/filename="?([^";]+)"?/);
    return t ? t[1] : null
}
async function N(e, t) {
    let n = await fetch(e, {
        credentials: `include`,
        headers: {
            Accept: `text/csv`
        }
    });
    if (!n.ok) {
        let e = await n.json().catch(() => null);
        throw new k(e ? .error ? .code ? ? `REQUEST_FAILED`, e ? .error ? .message ? ? `Export failed (${n.status})`, n.status)
    }
    if (!(n.headers.get(`Content-Type`) ? ? ``).includes(`csv`)) throw new k(`BAD_RESPONSE`, `Export is unavailable on this build — reload and try again.`, n.status);
    let r = await n.blob(),
        i = URL.createObjectURL(r),
        a = document.createElement(`a`);
    a.href = i, a.download = me(n.headers.get(`Content-Disposition`)) ? ? t, document.body.appendChild(a), a.click(), a.remove(), setTimeout(() => URL.revokeObjectURL(i), 0)
}
var P = `/kapi/v1/kai`;

function F() {
    return a({
        queryKey: [`kaihub`, `wallet`],
        queryFn: async () => te.parse(await j(`${P}/wallet/`)),
        staleTime: 3e4
    })
}

function I(e) {
    let t = new URLSearchParams({
        range: String(e.range)
    });
    return e.module && t.set(`module`, e.module), e.page && e.page > 1 && t.set(`page`, String(e.page)), e.pageSize && t.set(`page_size`, String(e.pageSize)), e.q && t.set(`q`, e.q), e.role && t.set(`role`, e.role), e.sort && t.set(`sort`, e.sort), a({
        queryKey: [`kaihub`, `usage`, e],
        queryFn: async () => ae.parse(await j(`${P}/usage/?${t}`)),
        staleTime: 3e4,
        placeholderData: e => e
    })
}

function he(e, t) {
    return a({
        queryKey: [`kaihub`, `user-drill`, e, t],
        queryFn: async () => oe.parse(await j(`${P}/usage/?user=${e}&range=${t}`)),
        enabled: e != null,
        staleTime: 3e4
    })
}

function ge() {
    return a({
        queryKey: [`kaihub`, `pricebook`],
        queryFn: async () => se.parse(await j(`${P}/pricebook/`)),
        staleTime: 6e4
    })
}

function L() {
    return a({
        queryKey: [`kaihub`, `policies`],
        queryFn: async () => O.parse(await j(`${P}/policies/`)),
        staleTime: 3e4
    })
}

function R() {
    let e = i();
    return o({
        mutationFn: async e => O.parse(await M(`PUT`, `${P}/policies/`, e)),
        onSuccess: t => {
            e.setQueryData([`kaihub`, `policies`], t), e.invalidateQueries({
                queryKey: [`kaihub`, `pricebook`]
            }), e.invalidateQueries({
                queryKey: [`kaihub`, `wallet`]
            })
        }
    })
}

function _e(e, t, n = !0) {
    let r = new URLSearchParams({
        scope: e ? ? ``
    });
    return t.trim() && r.set(`q`, t.trim()), a({
        queryKey: [`kaihub`, `targets`, e, t.trim()],
        queryFn: async () => de.parse(await j(`${P}/targets/?${r}`)),
        enabled: n && e != null && e !== `Org`,
        staleTime: 6e4,
        placeholderData: e => e
    })
}

function ve() {
    return o({
        mutationFn: async e => M(`POST`, `${P}/topup/`, {
            pack: e
        })
    })
}
var z = e(t(), 1);

function ye(e, t = c) {
    return s(Math.round(e / 1e3), t, 0)
}

function B(e, t = c) {
    return s(Math.round(e), t, 0)
}

function be(e, t = c) {
    return `₹${B(e,t)}`
}

function xe(e, t = c) {
    return l(e, t, `dayMonth`)
}

function Se(e, t = c) {
    let n = new Date(`${e}T00:00:00`);
    return n.setDate(n.getDate() + 1), l(`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,`0`)}-${String(n.getDate()).padStart(2,`0`)}`, t, `dayMonth`)
}

function V() {
    let {
        locale: e
    } = d();
    return (0, z.useMemo)(() => ({
        fmtCredits: t => ye(t, e),
        fmtNum: t => B(t, e),
        fmtINR: t => be(t, e),
        fmtShortDate: t => xe(t, e),
        grantResetDate: t => Se(t, e)
    }), [e])
}
var H = r();

function U() {
    return (0, H.jsxs)(`div`, {
        className: `flex flex-col gap-4`,
        role: `status`,
        "aria-busy": `true`,
        "aria-label": `Loading Kai Hub`,
        children: [(0, H.jsx)(m, {
            h: 120,
            r: 20
        }), (0, H.jsx)(`div`, {
            className: `grid grid-cols-2 gap-4 md:grid-cols-5`,
            children: Array.from({
                length: 5
            }, (e, t) => (0, H.jsx)(m, {
                h: 72,
                r: 16
            }, t))
        }), (0, H.jsx)(m, {
            h: 220,
            r: 18
        })]
    })
}
var W = n(`/_app/kaihub`);

function Ce() {
    let {
        range: e
    } = W.useSearch(), t = F(), n = I({
        range: e
    });
    return t.isLoading || n.isLoading ? (0, H.jsx)(U, {}) : t.isError || !t.data || n.isError || !n.data ? (0, H.jsxs)(`div`, {
        className: `kai-card kai-empty`,
        children: [(0, H.jsx)(`div`, {
            className: `big`,
            children: `⚠️`
        }), (0, H.jsx)(`div`, {
            className: `text-[15px] font-bold`,
            children: `Kai Hub is unavailable`
        }), (0, H.jsx)(`div`, {
            className: `kai-set-hint max-w-[420px]`,
            children: (t.error ? ? n.error) ? .message ? ? `Could not load the wallet.`
        })]
    }) : (0, H.jsx)(we, {
        wallet: t.data,
        usage: n.data
    })
}

function we({
    wallet: e,
    usage: t
}) {
    let {
        fmtCredits: n,
        fmtNum: r,
        grantResetDate: i
    } = V(), a = W.useNavigate(), o = () => a({
        search: e => ({ ...e,
            tab: `topup`
        }),
        resetScroll: !1
    }), s = () => a({
        search: e => ({ ...e,
            tab: `usage`
        }),
        resetScroll: !1
    }), c = e.grant_milli + e.topup_pool_milli + e.topup_used_milli, l = c > 0 ? e.balance_milli / c : 1, u = e.sub_used_milli + e.reserve_used_milli + e.topup_used_milli, d = e => Math.max(1.2, c > 0 ? e / c * 100 : 1.2), f = e.days_to_depletion, p = [{
        label: `Total AI calls`,
        value: r(t.kpis.calls),
        tone: `v-brand`
    }, {
        label: `Credits burned`,
        value: n(t.kpis.credits_milli),
        tone: `v-violet`,
        onClick: s
    }, {
        label: `Est. value`,
        value: `₹${n(t.kpis.credits_milli)}`,
        tone: `v-amber`
    }, {
        label: `Features used`,
        value: r(t.kpis.features_used),
        tone: `v-green`
    }, {
        label: `Active users`,
        value: r(t.kpis.active_users),
        tone: `v-blue`
    }];
    return (0, H.jsxs)(H.Fragment, {
        children: [l < .5 && (0, H.jsxs)(`div`, {
            className: `kai-warn`,
            children: [`⚠️`, ` `, (0, H.jsxs)(`span`, {
                children: [(0, H.jsxs)(`b`, {
                    children: [Math.round(l * 100), `% of credits left`]
                }), ` — at the current burn (~`, n(e.burn_milli_per_day), ` cr/day) the wallet lasts ~`, f ? ? `—`, ` more days.`]
            }), (0, H.jsx)(`span`, {
                style: {
                    marginLeft: `auto`
                },
                children: (0, H.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp bxs`,
                    onClick: o,
                    children: `Top up now`
                })
            })]
        }), (0, H.jsx)(`div`, {
            className: `kai-hero`,
            children: (0, H.jsxs)(`div`, {
                className: `kai-hero-grid`,
                children: [(0, H.jsxs)(`div`, {
                    children: [(0, H.jsx)(`div`, {
                        className: `kai-bal-lbl`,
                        children: `Available credits`
                    }), (0, H.jsx)(`div`, {
                        className: `kai-bal-num v-brand`,
                        children: n(e.balance_milli)
                    }), (0, H.jsxs)(`div`, {
                        className: `text-[11.5px] text-[var(--ink-subtle)]`,
                        style: {
                            marginTop: 4
                        },
                        children: [e.plan.charAt(0).toUpperCase() + e.plan.slice(1), ` ·`, ` `, r(e.emp_count), ` employees ·`, ` `, e.emp_count > 0 ? `${n(e.grant_milli/Math.max(e.emp_count,1))} cr/emp/mo pooled` : `pooled grant`]
                    })]
                }), (0, H.jsxs)(`div`, {
                    children: [(0, H.jsxs)(`div`, {
                        className: `kai-pool`,
                        children: [(0, H.jsx)(`span`, {
                            className: `w-[var(--seg-used)] bg-[rgba(15,18,30,.22)]`,
                            style: {
                                "--seg-used": `${d(u)}%`
                            },
                            title: `Used · subscription`
                        }), (0, H.jsx)(`span`, {
                            className: `w-[var(--seg-sub)] bg-[linear-gradient(90deg,#5b5bff,#7c4dff)]`,
                            style: {
                                "--seg-sub": `${d(e.sub_pool_milli)}%`
                            },
                            title: `Subscription pool left`
                        }), (0, H.jsx)(`span`, {
                            className: `w-[var(--seg-res)] bg-[linear-gradient(90deg,#10b981,#22c55e)]`,
                            style: {
                                "--seg-res": `${d(e.reserve_milli)}%`
                            },
                            title: `Employee reserve left`
                        }), (0, H.jsx)(`span`, {
                            className: `w-[var(--seg-top)] bg-[linear-gradient(90deg,#f5a524,#f97316)]`,
                            style: {
                                "--seg-top": `${d(e.topup_pool_milli)}%`
                            },
                            title: `Top-up (never expires)`
                        })]
                    }), (0, H.jsxs)(`div`, {
                        className: `kai-legend`,
                        children: [(0, H.jsxs)(`span`, {
                            children: [(0, H.jsx)(`span`, {
                                className: `kai-dot bg-[rgba(15,18,30,.25)]`
                            }), `Used `, (0, H.jsx)(`b`, {
                                children: n(u)
                            })]
                        }), (0, H.jsxs)(`span`, {
                            children: [(0, H.jsx)(`span`, {
                                className: `kai-dot bg-[#5b5bff]`
                            }), `Grant left `, (0, H.jsx)(`b`, {
                                children: n(e.sub_pool_milli)
                            })]
                        }), (0, H.jsxs)(`span`, {
                            children: [(0, H.jsx)(`span`, {
                                className: `kai-dot bg-[#22c55e]`
                            }), `Reserve left `, (0, H.jsx)(`b`, {
                                children: n(e.reserve_milli)
                            })]
                        }), (0, H.jsxs)(`span`, {
                            children: [(0, H.jsx)(`span`, {
                                className: `kai-dot bg-[#f97316]`
                            }), `Top-up `, (0, H.jsx)(`b`, {
                                children: n(e.topup_pool_milli)
                            })]
                        })]
                    }), (0, H.jsxs)(`div`, {
                        className: `text-[11.5px] text-[var(--ink-muted)]`,
                        style: {
                            marginTop: 6
                        },
                        children: [`Grant resets on `, i(e.cycle_end), ` · top-up credits never expire`, f != null && (0, H.jsxs)(H.Fragment, {
                            children: [` `, `· ~`, (0, H.jsxs)(`b`, {
                                children: [f, ` days`]
                            }), ` to depletion at current burn`]
                        })]
                    })]
                }), (0, H.jsxs)(`div`, {
                    className: `flex flex-col gap-2`,
                    children: [(0, H.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp`,
                        onClick: o,
                        children: `⚡ Top up credits`
                    }), (0, H.jsx)(`span`, {
                        className: `chip ${e.auto_recharge.enabled?`cp`:`ci`} justify-center`,
                        children: e.auto_recharge.enabled ? `Auto-recharge on` : `Auto-recharge off`
                    })]
                })]
            })
        }), (0, H.jsx)(`div`, {
            className: `kai-kpis`,
            children: p.map(e => e.onClick ? (0, H.jsxs)(`button`, {
                type: `button`,
                className: `kai-kpi cursor-pointer text-start`,
                title: `See usage breakdown`,
                onClick: e.onClick,
                children: [(0, H.jsx)(`div`, {
                    className: `kai-kpi-val ${e.tone}`,
                    children: e.value
                }), (0, H.jsx)(`div`, {
                    className: `kai-kpi-lbl`,
                    children: e.label
                })]
            }, e.label) : (0, H.jsxs)(`div`, {
                className: `kai-kpi`,
                children: [(0, H.jsx)(`div`, {
                    className: `kai-kpi-val ${e.tone}`,
                    children: e.value
                }), (0, H.jsx)(`div`, {
                    className: `kai-kpi-lbl`,
                    children: e.label
                })]
            }, e.label))
        }), (0, H.jsxs)(`div`, {
            className: `kai-2col`,
            children: [(0, H.jsxs)(`div`, {
                className: `kai-card`,
                children: [(0, H.jsxs)(`div`, {
                    className: `kai-card-title`,
                    children: [`Credit burn-down · this cycle`, (0, H.jsxs)(`span`, {
                        className: `text-[11px] text-[var(--ink-subtle)]`,
                        style: {
                            marginLeft: `auto`
                        },
                        children: [Te(e), `reserve floor`, ` `, n(e.reserve_milli + e.reserve_used_milli), ` cr`]
                    })]
                }), (0, H.jsx)(Ee, {
                    wallet: e,
                    usage: t
                })]
            }), (0, H.jsxs)(`div`, {
                className: `kai-card`,
                children: [(0, H.jsx)(`div`, {
                    className: `kai-card-title`,
                    children: `Daily AI calls`
                }), (0, H.jsx)(Oe, {
                    usage: t
                })]
            })]
        })]
    })
}

function Te(e) {
    let t = new Date(`${e.cycle_start}T00:00:00`),
        n = new Date(`${e.cycle_end}T00:00:00`),
        r = Math.max(Math.round((n - +t) / 864e5) + 1, 2),
        i = e => Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / 864e5,
        a = i(new Date) - i(t) + 1;
    return a >= 1 ? `day ${Math.min(a,r)} of ${r} · ` : ``
}

function Ee({
    wallet: e,
    usage: t
}) {
    let {
        fmtShortDate: n
    } = V(), {
        formatDate: r
    } = d(), i = new Date(`${e.cycle_start}T00:00:00`), a = new Date(`${e.cycle_end}T00:00:00`), o = Math.max(Math.round((a - +i) / 864e5) + 1, 2), s = e.grant_milli + e.topup_pool_milli + e.topup_used_milli, c = t.daily.filter(t => t.day >= e.cycle_start);
    if (s <= 0 || c.length === 0) return (0, H.jsx)(`div`, {
        className: `kai-empty`,
        style: {
            padding: `32px 0`
        },
        children: (0, H.jsx)(`div`, {
            className: `kai-set-hint`,
            children: `No metered usage in this cycle yet.`
        })
    });
    let l = e.reserve_milli + e.reserve_used_milli,
        u = (e, t) => `${(e/(o-1)*460).toFixed(1)},${(142-t/s*130).toFixed(1)}`,
        f = e => Math.min(Math.round((new Date(`${e}T00:00:00`) - +i) / 864e5), o - 2),
        p = s,
        m = [u(0, p)],
        h = f(c[0].day);
    h > 0 && m.push(u(h, p)), c.forEach(e => {
        p -= e.credits_milli, m.push(u(f(e.day) + 1, Math.max(p, 0)))
    });
    let g = (142 - l / s * 130).toFixed(1),
        _ = ((f(c[c.length - 1].day) + 1) / (o - 1) * 460).toFixed(1),
        v = m[m.length - 1].split(`,`)[1],
        y = new Date(+i + (a - +i) / 2);
    return (0, H.jsxs)(`svg`, {
        viewBox: `0 0 460 150`,
        className: `w-full h-auto`,
        preserveAspectRatio: `none`,
        role: `img`,
        "aria-label": `Credit burn-down chart`,
        children: [(0, H.jsx)(`defs`, {
            children: (0, H.jsxs)(`linearGradient`, {
                id: `kaibg`,
                x1: `0`,
                y1: `0`,
                x2: `0`,
                y2: `1`,
                children: [(0, H.jsx)(`stop`, {
                    offset: `0`,
                    stopColor: `#5b5bff`,
                    stopOpacity: `.28`
                }), (0, H.jsx)(`stop`, {
                    offset: `1`,
                    stopColor: `#5b5bff`,
                    stopOpacity: `0`
                })]
            })
        }), (0, H.jsx)(`line`, {
            x1: `0`,
            y1: g,
            x2: 460,
            y2: g,
            stroke: `#22c55e`,
            strokeWidth: `1`,
            strokeDasharray: `5 4`,
            opacity: `.7`
        }), (0, H.jsx)(`text`, {
            x: `4`,
            y: Number(g) - 5,
            fontSize: `9`,
            fill: `#16a34a`,
            children: `employee reserve floor`
        }), (0, H.jsx)(`polygon`, {
            points: `0,142 ${m.join(` `)} ${_},142`,
            fill: `url(#kaibg)`
        }), (0, H.jsx)(`polyline`, {
            points: m.join(` `),
            fill: `none`,
            stroke: `#5b5bff`,
            strokeWidth: `2.4`,
            strokeLinecap: `round`
        }), (0, H.jsx)(`circle`, {
            cx: _,
            cy: v,
            r: `3.6`,
            fill: `#5b5bff`
        }), (0, H.jsx)(`text`, {
            x: `2`,
            y: 149,
            fontSize: `9`,
            fill: `var(--ink-subtle)`,
            children: n(e.cycle_start)
        }), (0, H.jsx)(`text`, {
            x: 460 / 2 - 14,
            y: 149,
            fontSize: `9`,
            fill: `var(--ink-subtle)`,
            children: r(y, `dayMonth`)
        }), (0, H.jsx)(`text`, {
            x: 430,
            y: 149,
            fontSize: `9`,
            fill: `var(--ink-subtle)`,
            children: n(e.cycle_end)
        })]
    })
}
var De = e => `${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`;

function Oe({
    usage: e
}) {
    let {
        fmtNum: t,
        fmtShortDate: n
    } = V(), r = new Map(e.daily.map(e => [e.day, e.calls])), i = new Date;
    i.setHours(0, 0, 0, 0);
    let a = e.daily[e.daily.length - 1] ? .day,
        o = a && new Date(`${a}T00:00:00`) > i ? new Date(`${a}T00:00:00`) : i,
        s = new Date(o);
    s.setDate(s.getDate() - (e.range_days - 1));
    let c = e.daily[0] ? .day;
    if (c) {
        let t = new Date(`${c}T00:00:00`),
            n = new Date(o);
        n.setDate(n.getDate() - e.range_days), t < s && t >= n && s.setTime(+t)
    }
    let l = [];
    for (let e = new Date(s); e <= o; e.setDate(e.getDate() + 1)) {
        let t = De(e);
        l.push({
            day: t,
            calls: r.get(t) ? ? 0
        })
    }
    if (e.daily.length === 0) return (0, H.jsx)(`div`, {
        className: `kai-empty`,
        style: {
            padding: `32px 0`
        },
        children: (0, H.jsx)(`div`, {
            className: `kai-set-hint`,
            children: `No AI calls in this range yet.`
        })
    });
    let u = Math.max(...l.map(e => e.calls), 1);
    return (0, H.jsxs)(H.Fragment, {
        children: [(0, H.jsx)(`div`, {
            className: `flex items-end gap-1 h-[150px]`,
            children: l.map((e, n) => (0, H.jsx)(`div`, {
                title: `${t(e.calls)} calls`,
                className: `flex-1 rounded-[5px_5px_2px_2px] bg-[linear-gradient(180deg,#8a4dff,#5b5bff)] h-[var(--bar-h)]`,
                style: {
                    "--bar-h": e.calls === 0 ? `0%` : `${Math.max(6,e.calls/u*100)}%`,
                    opacity: n === l.length - 1 ? 1 : .75
                }
            }, e.day))
        }), (0, H.jsxs)(`div`, {
            className: `flex justify-between text-[10px] text-[var(--ink-subtle)]`,
            style: {
                marginTop: 5
            },
            children: [(0, H.jsx)(`span`, {
                children: n(l[0].day)
            }), l.length > 2 && (0, H.jsx)(`span`, {
                children: n(l[Math.floor(l.length / 2)].day)
            }), (0, H.jsx)(`span`, {
                children: n(l[l.length - 1].day)
            })]
        })]
    })
}
var ke = n(`/_app/kaihub`);

function Ae({
    user: e,
    range: t,
    onClose: n
}) {
    let {
        fmtCredits: r,
        fmtNum: i
    } = V(), a = ke.useNavigate(), {
        toast: o
    } = f(), s = he(e ? .id ? ? null, t), c = L(), [l, u] = (0, z.useState)(!1), d = (0, z.useRef)(!1);
    if (!e) return null;
    let p = c.data ? .caps.find(t => t.type === `User` && t.name === e.name),
        m = s.data ? .by_feature ? ? [],
        h = Math.max(...m.map(e => e.credits_milli), 1);
    return (0, H.jsx)(g, {
        open: !0,
        onOpenChange: e => {
            e || n()
        },
        size: `narrow`,
        children: (0, H.jsxs)(`div`, {
            className: `kai-modal`,
            style: {
                padding: `4px 2px`
            },
            children: [(0, H.jsxs)(`div`, {
                className: `flex items-center gap-3`,
                style: {
                    marginBottom: 4
                },
                children: [(0, H.jsxs)(`div`, {
                    children: [(0, H.jsx)(`div`, {
                        className: `text-[16px] font-extrabold`,
                        children: e.name
                    }), (0, H.jsxs)(`div`, {
                        className: `text-[12px] text-[var(--ink-subtle)]`,
                        children: [`this cycle · last `, t, ` days`]
                    })]
                }), (0, H.jsxs)(`span`, {
                    className: `text-right`,
                    style: {
                        marginLeft: `auto`
                    },
                    children: [(0, H.jsxs)(`div`, {
                        className: `text-[20px] font-extrabold`,
                        children: [r(s.data ? .credits_milli ? ? 0), ` cr`]
                    }), (0, H.jsxs)(`div`, {
                        className: `text-[11px] text-[var(--ink-subtle)]`,
                        children: [i(s.data ? .calls ? ? 0), ` calls`]
                    })]
                }), (0, H.jsx)(`button`, {
                    type: `button`,
                    className: `ex2cl-x`,
                    onClick: n,
                    "aria-label": `Close`,
                    children: `✕`
                })]
            }), (0, H.jsx)(`div`, {
                className: `text-[11px] font-extrabold tracking-[.07em] uppercase text-[var(--ink-subtle)]`,
                style: {
                    margin: `12px 0 4px`
                },
                children: `By feature`
            }), s.isLoading && (0, H.jsx)(`div`, {
                className: `kai-set-hint`,
                style: {
                    padding: `12px 0`
                },
                children: `Loading usage…`
            }), !s.isLoading && m.length === 0 && (0, H.jsx)(`div`, {
                className: `kai-set-hint`,
                style: {
                    padding: `12px 0`
                },
                children: `No metered usage in this range.`
            }), m.map(e => (0, H.jsxs)(`div`, {
                className: `flex items-center gap-2.5`,
                style: {
                    padding: `6px 0`
                },
                children: [(0, H.jsxs)(`div`, {
                    className: `w-[220px] text-[12.5px] font-semibold flex items-center gap-[7px]`,
                    children: [e.name, (0, H.jsx)(`span`, {
                        className: `kai-mode ${e.mode===`genius`?`genius`:`swift`}`,
                        children: e.mode === `genius` ? `◆ Genius` : `⚡ Swift`
                    })]
                }), (0, H.jsx)(`div`, {
                    className: `kai-fbar flex-1`,
                    children: (0, H.jsx)(`span`, {
                        className: `w-[var(--pc)]`,
                        style: {
                            "--pc": `${Math.max(3,e.credits_milli/h*100)}%`
                        }
                    })
                }), (0, H.jsx)(`div`, {
                    className: `w-[90px] text-right text-[12px]`,
                    children: (0, H.jsxs)(`b`, {
                        children: [r(e.credits_milli), ` cr`]
                    })
                })]
            }, `${e.feature}-${e.mode}`)), (0, H.jsxs)(`div`, {
                className: `flex items-center gap-2 border-t border-[var(--edge-soft)]`,
                style: {
                    marginTop: 12,
                    paddingTop: 12
                },
                children: [(0, H.jsx)(`span`, {
                    className: `chip ${p?p.cap?`cl`:`cp`:`ci`}`,
                    children: p ? p.cap ? `Cap: ${i(p.cap)} cr/mo` : `Unlimited exception` : `No individual cap`
                }), (0, H.jsxs)(`span`, {
                    className: `flex gap-2`,
                    style: {
                        marginLeft: `auto`
                    },
                    children: [(0, H.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        disabled: l,
                        onClick: async () => {
                            if (!d.current) {
                                d.current = !0, u(!0);
                                try {
                                    await N(`/kapi/v1/kai/usage/export/user/${e.id}/?range=${t}`, `kai-usage-user-${e.id}.csv`)
                                } catch (e) {
                                    o({
                                        variant: `error`,
                                        title: e instanceof Error ? e.message : `Usage export failed`
                                    })
                                } finally {
                                    d.current = !1, u(!1)
                                }
                            }
                        },
                        children: l ? `Exporting…` : `Export`
                    }), (0, H.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        onClick: () => {
                            n(), a({
                                search: e => ({ ...e,
                                    tab: `settings`,
                                    sub: `caps`
                                }),
                                resetScroll: !1
                            }), o({
                                variant: `info`,
                                title: `Add a cap for ${e.name} from Caps & limits`
                            })
                        },
                        children: `Set cap`
                    })]
                })]
            })]
        })
    })
}
var G = n(`/_app/kaihub`),
    K = 8;

function je() {
    let {
        fmtCredits: e,
        fmtNum: t
    } = V(), {
        range: n,
        mod: r,
        upage: i,
        uq: a
    } = G.useSearch(), o = G.useNavigate(), {
        toast: s
    } = f(), [c, l] = (0, z.useState)(``), [u, d] = (0, z.useState)(`-credits`), [m, h] = (0, z.useState)(null), [g, _] = (0, z.useState)(!1), v = (0, z.useRef)(!1), y = T(a ? ? ``, 250), b = I({
        range: n,
        module: r,
        page: i ? ? 1,
        pageSize: K,
        q: y,
        role: c,
        sort: u
    });
    if (b.isLoading) return (0, H.jsx)(U, {});
    if (b.isError || !b.data) return (0, H.jsxs)(`div`, {
        className: `kai-card kai-empty`,
        children: [(0, H.jsx)(`div`, {
            className: `big`,
            children: `⚠️`
        }), (0, H.jsx)(`div`, {
            className: `kai-set-hint`,
            children: b.error ? .message ? ? `Could not load usage.`
        })]
    });
    let x = b.data,
        S = x.by_module.reduce((e, t) => e + t.credits_milli, 0),
        C = e => o({
            search: t => ({ ...t,
                ...e
            }),
            resetScroll: !1
        });
    return (0, H.jsxs)(H.Fragment, {
        children: [(0, H.jsxs)(`div`, {
            className: `kai-card`,
            children: [(0, H.jsxs)(`div`, {
                className: `kai-card-title`,
                children: [`Usage by module`, (0, H.jsx)(`span`, {
                    style: {
                        marginLeft: `auto`
                    },
                    children: (0, H.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        disabled: g,
                        onClick: async () => {
                            if (!v.current) {
                                v.current = !0, _(!0);
                                try {
                                    await N(`/kapi/v1/kai/usage/export/?range=${n}`, `kai-usage.csv`)
                                } catch (e) {
                                    s({
                                        variant: `error`,
                                        title: e instanceof Error ? e.message : `Usage export failed`
                                    })
                                } finally {
                                    v.current = !1, _(!1)
                                }
                            }
                        },
                        children: g ? `⇩ Exporting…` : `⇩ Export`
                    })
                })]
            }), x.by_module.length === 0 ? (0, H.jsxs)(`div`, {
                className: `kai-empty`,
                style: {
                    padding: `32px 0`
                },
                children: [(0, H.jsx)(`div`, {
                    className: `big`,
                    children: `✨`
                }), (0, H.jsx)(`div`, {
                    className: `text-[15px] font-bold`,
                    children: `No metered AI usage yet`
                }), (0, H.jsx)(`div`, {
                    className: `kai-set-hint max-w-[420px]`,
                    children: `Once Kai features start running, every call lands here with its credit cost.`
                })]
            }) : (0, H.jsx)(`div`, {
                className: `overflow-x-auto`,
                children: (0, H.jsxs)(`table`, {
                    className: `kai-tbl`,
                    children: [(0, H.jsx)(`thead`, {
                        children: (0, H.jsxs)(`tr`, {
                            children: [(0, H.jsx)(`th`, {
                                children: `Module`
                            }), (0, H.jsx)(`th`, {
                                children: `Calls`
                            }), (0, H.jsx)(`th`, {
                                children: `Credits`
                            }), (0, H.jsx)(`th`, {
                                children: `% of burn`
                            }), (0, H.jsx)(`th`, {
                                children: `Mode split`
                            }), (0, H.jsx)(`th`, {
                                children: `Trend`
                            })]
                        })
                    }), (0, H.jsx)(`tbody`, {
                        children: x.by_module.map(e => (0, H.jsx)(Me, {
                            m: e,
                            total: S,
                            selected: x.drill_module === e.module,
                            onClick: () => C({
                                mod: e.module
                            })
                        }, e.module))
                    })]
                })
            })]
        }), x.by_feature.length > 0 && (0, H.jsxs)(`div`, {
            className: `kai-card`,
            children: [(0, H.jsxs)(`div`, {
                className: `kai-drill-head`,
                children: [(0, H.jsxs)(`div`, {
                    className: `kai-card-title m-0`,
                    children: [`↳ `, x.by_module.find(e => e.module === x.drill_module) ? .module_name ? ? x.drill_module, ` · by feature`]
                }), (0, H.jsx)(`span`, {
                    className: `text-[11.5px] text-[var(--ink-subtle)]`,
                    style: {
                        marginLeft: `auto`
                    },
                    children: `click a module row to switch`
                })]
            }), (0, H.jsx)(Pe, {
                data: x
            })]
        }), (0, H.jsxs)(`div`, {
            className: `kai-card`,
            children: [(0, H.jsxs)(`div`, {
                className: `kai-card-title`,
                children: [`Usage by user`, (0, H.jsxs)(`span`, {
                    className: `flex gap-2 items-center flex-wrap`,
                    style: {
                        marginLeft: `auto`
                    },
                    children: [(0, H.jsxs)(`span`, {
                        className: `srch m-0`,
                        children: [(0, H.jsxs)(`svg`, {
                            viewBox: `0 0 16 16`,
                            fill: `none`,
                            stroke: `currentColor`,
                            strokeWidth: `2`,
                            "aria-hidden": `true`,
                            children: [(0, H.jsx)(`circle`, {
                                cx: `6.5`,
                                cy: `6.5`,
                                r: `5`
                            }), (0, H.jsx)(`path`, {
                                d: `M11 11l3 3`
                            })]
                        }), (0, H.jsx)(`input`, {
                            type: `text`,
                            placeholder: `Search user…`,
                            value: a ? ? ``,
                            onChange: e => C({
                                uq: e.target.value || void 0,
                                upage: void 0
                            })
                        })]
                    }), (0, H.jsxs)(`select`, {
                        className: `kai-sel`,
                        value: c,
                        "aria-label": `Filter by role`,
                        onChange: e => {
                            l(e.target.value), C({
                                upage: void 0
                            })
                        },
                        children: [(0, H.jsx)(`option`, {
                            value: ``,
                            children: `All roles`
                        }), (0, H.jsx)(`option`, {
                            value: `admin`,
                            children: `Admin`
                        }), (0, H.jsx)(`option`, {
                            value: `manager`,
                            children: `Manager`
                        }), (0, H.jsx)(`option`, {
                            value: `employee`,
                            children: `Employee`
                        })]
                    })]
                })]
            }), (0, H.jsx)(`div`, {
                className: `overflow-x-auto`,
                children: (0, H.jsxs)(`table`, {
                    className: `kai-tbl`,
                    children: [(0, H.jsx)(`thead`, {
                        children: (0, H.jsxs)(`tr`, {
                            children: [(0, H.jsx)(q, {
                                label: `User`,
                                k: `name`,
                                sort: u,
                                onSort: d
                            }), x.show_department && (0, H.jsx)(`th`, {
                                children: `Department`
                            }), (0, H.jsx)(`th`, {
                                children: `Role`
                            }), (0, H.jsx)(q, {
                                label: `Calls`,
                                k: `calls`,
                                sort: u,
                                onSort: d
                            }), (0, H.jsx)(q, {
                                label: `Credits`,
                                k: `credits`,
                                sort: u,
                                onSort: d
                            }), (0, H.jsx)(`th`, {
                                children: `Top feature`
                            })]
                        })
                    }), (0, H.jsx)(`tbody`, {
                        children: x.by_user.rows.length === 0 ? (0, H.jsx)(`tr`, {
                            children: (0, H.jsx)(`td`, {
                                colSpan: x.show_department ? 6 : 5,
                                className: `text-center text-[var(--ink-subtle)]`,
                                style: {
                                    padding: 18
                                },
                                children: `No users match`
                            })
                        }) : x.by_user.rows.map(n => (0, H.jsxs)(`tr`, {
                            className: `kai-row`,
                            onClick: () => h({
                                id: n.user_id,
                                name: n.name
                            }),
                            children: [(0, H.jsx)(`td`, {
                                children: (0, H.jsx)(`b`, {
                                    children: n.name
                                })
                            }), x.show_department && (0, H.jsx)(`td`, {
                                className: `text-[var(--ink-muted)]`,
                                children: n.department || `—`
                            }), (0, H.jsx)(`td`, {
                                children: (0, H.jsx)(`span`, {
                                    className: `chip ${n.role===`admin`?`ci`:`cp`} capitalize`,
                                    children: n.role
                                })
                            }), (0, H.jsx)(`td`, {
                                children: t(n.calls)
                            }), (0, H.jsxs)(`td`, {
                                className: `font-bold`,
                                children: [e(n.credits_milli), ` cr`]
                            }), (0, H.jsx)(`td`, {
                                className: `text-[var(--ink-muted)]`,
                                children: n.top_feature || `—`
                            })]
                        }, n.user_id))
                    })]
                })
            }), (0, H.jsx)(p, {
                count: x.by_user.total,
                page: x.by_user.page,
                pageSize: K,
                onPageChange: e => C({
                    upage: e > 1 ? e : void 0
                }),
                className: `pgr-wrap`
            })]
        }), (0, H.jsx)(Ae, {
            user: m,
            range: n,
            onClose: () => h(null)
        })]
    })
}

function q({
    label: e,
    k: t,
    sort: n,
    onSort: r
}) {
    let i = n.replace(`-`, ``) === t,
        a = n === `-${t}`;
    return (0, H.jsxs)(`th`, {
        className: `cursor-pointer select-none`,
        onClick: () => r(i && a ? t : `-${t}`),
        title: `Sort by ${e}`,
        children: [e, i ? a ? ` ↓` : ` ↑` : ``]
    })
}

function Me({
    m: e,
    total: t,
    selected: n,
    onClick: r
}) {
    let {
        fmtCredits: i,
        fmtNum: a
    } = V(), o = t > 0 ? e.credits_milli / t * 100 : 0, s = e.credits_milli > 0 ? Math.round(e.swift_milli / e.credits_milli * 100) : 0;
    return (0, H.jsxs)(`tr`, {
        className: `kai-row ${n?`sel`:``}`,
        onClick: r,
        children: [(0, H.jsx)(`td`, {
            className: `font-bold`,
            children: e.module_name
        }), (0, H.jsx)(`td`, {
            children: a(e.calls)
        }), (0, H.jsxs)(`td`, {
            className: `font-bold`,
            children: [i(e.credits_milli), ` cr`]
        }), (0, H.jsx)(`td`, {
            className: `min-w-[130px]`,
            children: (0, H.jsxs)(`div`, {
                className: `flex items-center gap-2`,
                children: [(0, H.jsx)(`div`, {
                    className: `kai-fbar flex-1`,
                    children: (0, H.jsx)(`span`, {
                        className: `w-[var(--pc)]`,
                        style: {
                            "--pc": `${o.toFixed(1)}%`
                        }
                    })
                }), (0, H.jsxs)(`span`, {
                    className: `text-[11px] text-[var(--ink-muted)] w-9`,
                    children: [o.toFixed(0), `%`]
                })]
            })
        }), (0, H.jsxs)(`td`, {
            children: [(0, H.jsxs)(`span`, {
                className: `kai-mode swift`,
                children: [`⚡ `, s, `%`]
            }), ` `, (0, H.jsxs)(`span`, {
                className: `kai-mode genius`,
                children: [`◆ `, 100 - s, `%`]
            })]
        }), (0, H.jsx)(`td`, {
            children: (0, H.jsx)(Ne, {
                trend: e.trend
            })
        })]
    })
}

function Ne({
    trend: e
}) {
    let t = Object.keys(e).sort().map(t => e[t]);
    if (t.length === 0) return (0, H.jsx)(`span`, {
        className: `text-[var(--ink-subtle)]`,
        children: `—`
    });
    let n = Math.max(...t, 1),
        r = Math.max(t.length, 2);
    return t.length === 1 ? (0, H.jsx)(`svg`, {
        className: `kai-spark`,
        viewBox: `0 0 96 26`,
        preserveAspectRatio: `none`,
        "aria-hidden": `true`,
        children: (0, H.jsx)(`circle`, {
            cx: `48`,
            cy: 22 - t[0] / n * 16,
            r: `2.5`,
            fill: `var(--accent)`,
            opacity: `.8`
        })
    }) : (0, H.jsx)(`svg`, {
        className: `kai-spark`,
        viewBox: `0 0 96 26`,
        preserveAspectRatio: `none`,
        "aria-hidden": `true`,
        children: (0, H.jsx)(`polyline`, {
            points: t.map((e, t) => `${t*96/(r-1)},${22-e/n*16}`).join(` `),
            fill: `none`,
            stroke: `var(--accent)`,
            strokeWidth: `2`,
            strokeLinecap: `round`,
            opacity: `.8`
        })
    })
}

function Pe({
    data: e
}) {
    let {
        fmtCredits: t,
        fmtNum: n
    } = V(), r = Math.max(...e.by_feature.map(e => e.credits_milli), 1);
    return (0, H.jsx)(H.Fragment, {
        children: e.by_feature.map(e => (0, H.jsxs)(`div`, {
            className: `flex items-center gap-2.5`,
            style: {
                padding: `7px 0`
            },
            children: [(0, H.jsxs)(`div`, {
                className: `w-[220px] text-[12.5px] font-[650] flex items-center gap-[7px]`,
                children: [e.name, (0, H.jsx)(`span`, {
                    className: `kai-mode ${e.mode}`,
                    children: e.mode === `genius` ? `◆ Genius` : `⚡ Swift`
                })]
            }), (0, H.jsx)(`div`, {
                className: `kai-fbar flex-1`,
                children: (0, H.jsx)(`span`, {
                    className: `w-[var(--pc)]`,
                    style: {
                        "--pc": `${Math.max(2,e.credits_milli/r*100).toFixed(1)}%`
                    }
                })
            }), (0, H.jsxs)(`div`, {
                className: `w-[150px] text-right text-[12px]`,
                children: [(0, H.jsxs)(`b`, {
                    children: [t(e.credits_milli), ` cr`]
                }), ` · `, n(e.calls), ` ×`, ` `, e.price_milli / 1e3, ` cr`]
            })]
        }, `${e.feature}-${e.mode}`))
    })
}
var Fe = .18;

function Ie() {
    let e = F();
    return e.isLoading ? (0, H.jsx)(U, {}) : e.isError || !e.data ? (0, H.jsxs)(`div`, {
        className: `kai-card kai-empty`,
        children: [(0, H.jsx)(`div`, {
            className: `big`,
            children: `⚠️`
        }), (0, H.jsx)(`div`, {
            className: `kai-set-hint`,
            children: e.error ? .message ? ? `Could not load the wallet.`
        })]
    }) : (0, H.jsx)(Le, {
        wallet: e.data
    })
}

function Le({
    wallet: e
}) {
    let {
        fmtCredits: t,
        fmtINR: n
    } = V(), {
        toast: r
    } = f(), [i, a] = (0, z.useState)(null);
    return (0, H.jsxs)(H.Fragment, {
        children: [(0, H.jsx)(`div`, {
            className: `kai-packs`,
            children: e.packs.map((e, r) => (0, H.jsxs)(`div`, {
                className: `kai-pack ${r===1?`hot`:``}`,
                children: [e.bonus && (0, H.jsx)(`span`, {
                    className: `kai-badge`,
                    children: e.bonus
                }), (0, H.jsx)(`div`, {
                    className: `text-[12px] font-bold text-[var(--ink-subtle)] uppercase tracking-[.06em]`,
                    children: e.name
                }), (0, H.jsx)(`div`, {
                    className: `kai-pack-price`,
                    children: n(e.price_inr)
                }), (0, H.jsxs)(`div`, {
                    className: `kai-pack-cr`,
                    children: [(0, H.jsx)(`b`, {
                        children: t(e.credits_milli)
                    }), ` credits · ₹`, (e.price_inr / (e.credits_milli / 1e3)).toFixed(2), `/cr · never expire`]
                }), (0, H.jsxs)(`button`, {
                    type: `button`,
                    className: `btn ${r===1?`bp`:`bs`} bsm`,
                    style: {
                        marginTop: 8
                    },
                    onClick: () => a(e),
                    children: [`Buy `, e.name]
                })]
            }, e.key))
        }), (0, H.jsxs)(`div`, {
            className: `kai-2col`,
            children: [(0, H.jsx)(ze, {
                current: e.auto_recharge,
                packs: e.packs
            }), (0, H.jsxs)(`div`, {
                className: `kai-card`,
                children: [(0, H.jsxs)(`div`, {
                    className: `kai-card-title`,
                    children: [`Purchase history`, (0, H.jsx)(`span`, {
                        style: {
                            marginLeft: `auto`
                        },
                        children: (0, H.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bxs`,
                            onClick: () => r({
                                variant: `info`,
                                title: `Invoice export is coming soon`
                            }),
                            children: `⇩ Export`
                        })
                    })]
                }), e.purchase_history.length === 0 ? (0, H.jsx)(`div`, {
                    className: `kai-set-hint`,
                    style: {
                        padding: `12px 0`
                    },
                    children: `No credit activity yet — the first monthly grant appears here once Kai usage starts.`
                }) : (0, H.jsx)(`div`, {
                    className: `overflow-x-auto`,
                    children: (0, H.jsxs)(`table`, {
                        className: `kai-tbl`,
                        children: [(0, H.jsx)(`thead`, {
                            children: (0, H.jsxs)(`tr`, {
                                children: [(0, H.jsx)(`th`, {
                                    children: `Date`
                                }), (0, H.jsx)(`th`, {
                                    children: `Pack`
                                }), (0, H.jsx)(`th`, {
                                    children: `Credits`
                                }), (0, H.jsx)(`th`, {
                                    children: `Amount`
                                }), (0, H.jsx)(`th`, {
                                    children: `Type`
                                }), (0, H.jsx)(`th`, {
                                    children: `Invoice`
                                })]
                            })
                        }), (0, H.jsx)(`tbody`, {
                            children: e.purchase_history.map(e => {
                                let r = e.pack === `grant` ? `Subscription` : e.auto ? `Auto-recharge` : `Manual`;
                                return (0, H.jsxs)(`tr`, {
                                    children: [(0, H.jsx)(`td`, {
                                        children: e.date
                                    }), (0, H.jsx)(`td`, {
                                        className: `font-[650] capitalize`,
                                        children: e.pack === `grant` ? `Monthly grant` : e.pack
                                    }), (0, H.jsxs)(`td`, {
                                        children: [`+`, t(e.credits_milli)]
                                    }), (0, H.jsx)(`td`, {
                                        children: e.price_inr ? n(e.price_inr) : `—`
                                    }), (0, H.jsx)(`td`, {
                                        children: (0, H.jsx)(`span`, {
                                            className: `chip ${r===`Subscription`?`cp`:r===`Auto-recharge`?`cl`:`ci`}`,
                                            children: r
                                        })
                                    }), (0, H.jsx)(`td`, {
                                        children: e.invoice_id || `—`
                                    })]
                                }, `${e.date}-${e.pack}-${e.credits_milli}`)
                            })
                        })]
                    })
                })]
            })]
        }), (0, H.jsx)(Re, {
            pack: i,
            onClose: () => a(null)
        })]
    })
}

function Re({
    pack: e,
    onClose: t
}) {
    let {
        fmtCredits: n,
        fmtINR: r
    } = V(), {
        toast: i
    } = f(), a = ve();
    if (!e) return null;
    let o = e.price_inr * Fe,
        s = e.price_inr * 1.18;
    return (0, H.jsx)(g, {
        open: !0,
        onOpenChange: e => {
            e || t()
        },
        size: `narrow`,
        children: (0, H.jsxs)(`div`, {
            className: `kai-modal`,
            style: {
                padding: `4px 2px`
            },
            children: [(0, H.jsxs)(`div`, {
                className: `flex items-center gap-3`,
                style: {
                    marginBottom: 14
                },
                children: [(0, H.jsx)(`div`, {
                    className: `w-11 h-11 rounded-[13px] bg-[linear-gradient(135deg,#5b5bff,#8a4dff)] flex items-center justify-center text-[20px] text-white`,
                    children: `⚡`
                }), (0, H.jsxs)(`div`, {
                    children: [(0, H.jsxs)(`div`, {
                        className: `text-[16px] font-extrabold`,
                        children: [`Buy `, e.name, ` pack`]
                    }), (0, H.jsxs)(`div`, {
                        className: `text-[12px] text-[var(--ink-subtle)]`,
                        children: [n(e.credits_milli), ` credits · added to the org wallet instantly`]
                    })]
                })]
            }), (0, H.jsx)(`table`, {
                className: `kai-tbl`,
                style: {
                    marginBottom: 12
                },
                children: (0, H.jsxs)(`tbody`, {
                    children: [(0, H.jsxs)(`tr`, {
                        children: [(0, H.jsx)(`td`, {
                            children: `Pack price`
                        }), (0, H.jsx)(`td`, {
                            className: `text-right`,
                            children: r(e.price_inr)
                        })]
                    }), (0, H.jsxs)(`tr`, {
                        children: [(0, H.jsx)(`td`, {
                            children: `GST (18%)`
                        }), (0, H.jsx)(`td`, {
                            className: `text-right`,
                            children: r(o)
                        })]
                    }), (0, H.jsxs)(`tr`, {
                        children: [(0, H.jsx)(`td`, {
                            className: `font-extrabold`,
                            children: `Total`
                        }), (0, H.jsx)(`td`, {
                            className: `text-right font-extrabold`,
                            children: r(s)
                        })]
                    })]
                })
            }), (0, H.jsx)(`div`, {
                className: `text-[11.5px] text-[var(--ink-subtle)]`,
                style: {
                    marginBottom: 14
                },
                children: `Billed to the card on file (Subscription · Billing). GST invoice emailed to billing contacts. Top-up credits never expire and are consumed after monthly grant credits.`
            }), (0, H.jsxs)(`div`, {
                className: `flex gap-2 justify-end`,
                children: [(0, H.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs`,
                    onClick: t,
                    children: `Cancel`
                }), (0, H.jsxs)(`button`, {
                    type: `button`,
                    className: `btn bp`,
                    disabled: a.isPending,
                    onClick: () => {
                        a.mutate(e.key, {
                            onSettled: (e, n) => {
                                t(), i({
                                    variant: `info`,
                                    title: `Top-ups are coming soon`,
                                    description: n ? .message ? ? `Checkout ships with the Subscription billing rails — no charge was made.`
                                })
                            }
                        })
                    },
                    children: [`Pay `, r(s)]
                })]
            })]
        })
    })
}

function ze({
    current: e,
    packs: t
}) {
    let {
        fmtINR: n,
        fmtNum: r
    } = V(), {
        toast: i
    } = f(), a = R(), [o, s] = (0, z.useState)(e);
    return (0, z.useEffect)(() => s(e), [e]), (0, H.jsxs)(`div`, {
        className: `kai-card`,
        children: [(0, H.jsx)(`div`, {
            className: `kai-card-title`,
            children: `⚡ Auto-recharge`
        }), (0, H.jsxs)(`div`, {
            className: `kai-set-row`,
            children: [(0, H.jsxs)(`div`, {
                children: [(0, H.jsx)(`div`, {
                    className: `kai-set-lbl`,
                    children: `Enable auto-recharge`
                }), (0, H.jsx)(`div`, {
                    className: `kai-set-hint`,
                    children: `When balance drops below the threshold, buy a pack automatically. Billing contact is emailed on every purchase.`
                })]
            }), (0, H.jsx)(`button`, {
                type: `button`,
                className: `kai-sw ${o.enabled?`on`:``}`,
                role: `switch`,
                "aria-checked": o.enabled,
                "aria-label": `Enable auto-recharge`,
                onClick: () => s(e => ({ ...e,
                    enabled: !e.enabled
                }))
            })]
        }), (0, H.jsxs)(`div`, {
            className: `kai-set-row`,
            children: [(0, H.jsx)(`div`, {
                className: `kai-set-lbl min-w-[150px]`,
                children: `Threshold`
            }), (0, H.jsxs)(`span`, {
                className: `flex gap-1.5 items-center`,
                style: {
                    marginLeft: `auto`
                },
                children: [(0, H.jsx)(`input`, {
                    className: `kai-in`,
                    type: `number`,
                    min: 1,
                    value: o.threshold,
                    "aria-label": `Auto-recharge threshold in credits`,
                    onChange: e => s(t => ({ ...t,
                        threshold: Number(e.target.value) || 0
                    }))
                }), ` `, `credits`]
            })]
        }), (0, H.jsxs)(`div`, {
            className: `kai-set-row`,
            children: [(0, H.jsx)(`div`, {
                className: `kai-set-lbl min-w-[150px]`,
                children: `Pack to buy`
            }), (0, H.jsx)(`span`, {
                style: {
                    marginLeft: `auto`
                },
                children: (0, H.jsx)(`select`, {
                    className: `kai-sel`,
                    value: o.pack,
                    "aria-label": `Auto-recharge pack`,
                    onChange: e => s(t => ({ ...t,
                        pack: e.target.value
                    })),
                    children: t.map(e => (0, H.jsxs)(`option`, {
                        value: e.key,
                        children: [e.name, ` · `, n(e.price_inr)]
                    }, e.key))
                })
            })]
        }), (0, H.jsxs)(`div`, {
            className: `kai-set-row`,
            children: [(0, H.jsx)(`div`, {
                className: `kai-set-lbl min-w-[150px]`,
                children: `Monthly cap`
            }), (0, H.jsxs)(`span`, {
                className: `flex gap-1.5 items-center`,
                style: {
                    marginLeft: `auto`
                },
                children: [(0, H.jsx)(`input`, {
                    className: `kai-in`,
                    type: `number`,
                    min: 1,
                    max: 100,
                    value: o.monthly_cap,
                    "aria-label": `Auto-recharge monthly purchase cap`,
                    onChange: e => s(t => ({ ...t,
                        monthly_cap: Number(e.target.value) || 1
                    }))
                }), ` `, `purchases / month`]
            })]
        }), (0, H.jsx)(`div`, {
            className: `text-right`,
            style: {
                marginTop: 10
            },
            children: (0, H.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                disabled: a.isPending,
                onClick: () => a.mutate({
                    auto_recharge: o
                }, {
                    onSuccess: () => {
                        let e = t.find(e => e.key === o.pack);
                        i({
                            variant: `success`,
                            title: o.enabled ? `Auto-recharge saved · below ${r(o.threshold)} cr buy ${e?.name??o.pack} (max ${o.monthly_cap}/mo)` : `Auto-recharge saved · disabled`
                        })
                    },
                    onError: e => i({
                        variant: `error`,
                        title: e.message
                    })
                }),
                children: `Save`
            })
        })]
    })
}
var J = new Set([`ArrowDown`, `ArrowUp`, `Enter`]);

function Y({
    scope: e,
    value: t,
    onPick: n,
    inputId: r
}) {
    let [i, a] = (0, z.useState)(!1), [o, s] = (0, z.useState)(``), [c, l] = (0, z.useState)(``), [u, d] = (0, z.useState)(0), [f, p] = (0, z.useState)(!1), m = (0, z.useRef)(void 0), h = `${r}-list`;
    (0, z.useEffect)(() => {
        let e = setTimeout(() => {
            l(o), d(0), p(!1)
        }, 200);
        return () => clearTimeout(e)
    }, [o]), (0, z.useEffect)(() => () => clearTimeout(m.current), []);
    let {
        data: g,
        isLoading: _,
        isError: v,
        isPlaceholderData: y,
        refetch: b
    } = _e(e, c, i), x = (0, z.useMemo)(() => g ? .targets ? ? [], [g]), S = o.trim() !== c.trim() || y, C = e => {
        S || (n(e), a(!1), s(e.name), p(!1))
    }, w = e => {
        s(e), a(!0)
    }, T = v ? `Could not load targets` : e === `Dept` ? `Search departments…` : e === `Role` ? `Choose a role…` : `Search employees…`, E = e => e.employee_number ? `${e.name} · ${e.employee_number}` : e.name;
    return (0, H.jsxs)(`div`, {
        className: `form-group`,
        style: {
            position: `relative`
        },
        children: [(0, H.jsx)(`label`, {
            className: `form-label`,
            htmlFor: r,
            children: `Target`
        }), (0, H.jsx)(`input`, {
            id: r,
            className: `form-input`,
            type: `text`,
            role: `combobox`,
            "aria-expanded": i,
            "aria-controls": h,
            "aria-autocomplete": `list`,
            "aria-activedescendant": i && !S && x[u] ? `${r}-opt-${x[u].target_id}` : void 0,
            autoComplete: `off`,
            placeholder: T,
            value: i ? o : t ? E(t) : ``,
            onFocus: () => {
                clearTimeout(m.current), w(``)
            },
            onClick: () => {
                i || w(``)
            },
            onChange: e => {
                t && n(null), w(e.target.value)
            },
            onBlur: () => {
                m.current = setTimeout(() => a(!1), 150)
            },
            onKeyDown: e => {
                if (e.key === `Escape`) {
                    a(!1);
                    return
                }
                if (!i && (e.key === `ArrowDown` || e.key === `ArrowUp`)) {
                    w(``);
                    return
                }
                if (i) {
                    if (S && J.has(e.key)) {
                        e.preventDefault();
                        return
                    }
                    if (x.length === 0 && J.has(e.key)) {
                        e.preventDefault();
                        return
                    }
                    if (e.key === `ArrowDown`) {
                        e.preventDefault(), p(!0), d(e => Math.min(e + 1, x.length - 1));
                        return
                    }
                    if (e.key === `ArrowUp`) {
                        e.preventDefault(), p(!0), d(e => Math.max(e - 1, 0));
                        return
                    }
                    e.key === `Enter` && (e.preventDefault(), x.length === 1 ? C(x[0]) : f && x[u] && C(x[u]))
                }
            }
        }), t && !i ? (0, H.jsxs)(`div`, {
            className: `kai-set-hint`,
            style: {
                marginTop: 4
            },
            children: [`Selected: `, (0, H.jsx)(`b`, {
                children: E(t)
            }), ` `, (0, H.jsx)(`button`, {
                type: `button`,
                style: {
                    background: `none`,
                    border: 0,
                    padding: 0,
                    cursor: `pointer`,
                    color: `var(--accent)`,
                    font: `inherit`
                },
                onClick: () => {
                    n(null), s(``)
                },
                children: `Change`
            })]
        }) : null, i ? (0, H.jsx)(`div`, {
            id: h,
            role: `listbox`,
            "aria-label": `${e} targets`,
            className: `std-funpop`,
            onMouseDown: e => {
                e.preventDefault(), clearTimeout(m.current)
            },
            style: {
                position: `absolute`,
                top: `100%`,
                left: 0,
                right: 0,
                minWidth: 0,
                maxHeight: 240,
                marginTop: 2,
                zIndex: 5
            },
            children: _ ? (0, H.jsx)(`div`, {
                style: {
                    padding: `10px 12px`,
                    fontSize: 12.5,
                    color: `var(--ink-muted)`
                },
                children: `Searching…`
            }) : v ? (0, H.jsxs)(`div`, {
                style: {
                    padding: `10px 12px`,
                    fontSize: 12.5,
                    color: `var(--ink-muted)`
                },
                children: [`Could not load targets.`, ` `, (0, H.jsx)(`button`, {
                    type: `button`,
                    onClick: () => b(),
                    style: {
                        background: `none`,
                        border: 0,
                        padding: 0,
                        cursor: `pointer`,
                        color: `var(--accent)`,
                        font: `inherit`
                    },
                    children: `Retry`
                })]
            }) : x.length === 0 ? (0, H.jsxs)(`div`, {
                style: {
                    padding: `10px 12px`,
                    fontSize: 12.5,
                    color: `var(--ink-muted)`
                },
                children: [`No `, e === `Dept` ? `departments` : `employees`, ` match`]
            }) : (0, H.jsxs)(H.Fragment, {
                children: [S ? (0, H.jsx)(`div`, {
                    style: {
                        padding: `8px 12px`,
                        fontSize: 11.5,
                        color: `var(--ink-muted)`
                    },
                    children: `Searching…`
                }) : null, x.map((e, n) => (0, H.jsxs)(`div`, {
                    id: `${r}-opt-${e.target_id}`,
                    role: `option`,
                    "aria-selected": String(t ? .target_id) === String(e.target_id),
                    "aria-disabled": S || void 0,
                    className: `std-funpop-item`,
                    onClick: () => C(e),
                    onMouseEnter: () => {
                        S || d(n)
                    },
                    style: {
                        display: `block`,
                        opacity: S ? .45 : void 0,
                        pointerEvents: S ? `none` : void 0,
                        background: !S && (n === u || String(t ? .target_id) === String(e.target_id)) ? `rgba(91,91,255,.1)` : void 0
                    },
                    children: [(0, H.jsx)(`div`, {
                        style: {
                            fontWeight: 600
                        },
                        children: e.name
                    }), e.employee_number ? (0, H.jsx)(`div`, {
                        style: {
                            fontSize: 11,
                            color: `var(--ink-muted)`
                        },
                        children: e.employee_number
                    }) : null]
                }, String(e.target_id))), x.length >= 20 ? (0, H.jsxs)(`div`, {
                    style: {
                        padding: `8px 12px`,
                        fontSize: 11.5,
                        color: `var(--ink-muted)`
                    },
                    children: [`Showing the first `, x.length, ` matches — keep typing to narrow.`]
                }) : null]
            })
        }) : null]
    })
}
var X = {
        Org: 0,
        Dept: 1,
        Role: 2,
        User: 3
    },
    Be = {
        Org: `🏢`,
        Dept: `👥`,
        Role: `🧩`,
        User: `👤`
    },
    Z = {
        unlimited: {
            cls: `chip cp`,
            label: `Unlimited`
        },
        capped: {
            cls: `chip ca`,
            label: `Capped · paused`
        },
        near: {
            cls: `chip cl`,
            label: `Near limit`
        },
        ok: {
            cls: `chip cp`,
            label: `OK`
        },
        unenforced: {
            cls: `chip cw`,
            label: `Not enforced · pick a target`
        }
    };

function Ve(e) {
    let t = Z[e.status] ? ? Z.unenforced;
    return (0, H.jsx)(`span`, {
        className: t.cls,
        children: t.label
    })
}

function He(e) {
    return e.used_pct ? ? -1
}

function Ue(e) {
    return e.target_id == null ? `${e.type}-name-${e.name}` : `${e.type}-id-${e.target_id}`
}

function We(e, t, n, r = -1) {
    return e.some((e, i) => i !== r && e.type === t && e.target_id != null && String(e.target_id) === String(n))
}

function Ge({
    policies: e
}) {
    let {
        fmtNum: t
    } = V(), {
        toast: n
    } = f(), r = R(), i = e.caps, [a, o] = (0, z.useState)(``), [s, c] = (0, z.useState)(``), [l, u] = (0, z.useState)(null), [d, p] = (0, z.useState)(!1), m = (0, z.useMemo)(() => {
        let e = a.trim().toLowerCase();
        return i.map((e, t) => ({
            c: e,
            i: t
        })).filter(e => !s || e.c.type === s).filter(t => !e || t.c.name.toLowerCase().includes(e) || t.c.type.toLowerCase().includes(e)).sort((e, t) => X[e.c.type] - X[t.c.type] || He(t.c) - He(e.c))
    }, [i, a, s]), h = (e, t) => r.mutate({
        caps: e
    }, {
        onSuccess: () => n({
            variant: `success`,
            title: t
        }),
        onError: e => n({
            variant: `error`,
            title: e.message
        })
    }), g = (0, z.useMemo)(() => {
        if (e.caps_summary) return e.caps_summary;
        let t = e => i.filter(t => t.status === e).length;
        return {
            ok: t(`ok`),
            near: t(`near`),
            capped: t(`capped`),
            unlimited: t(`unlimited`),
            unenforced: t(`unenforced`),
            total: i.length
        }
    }, [e.caps_summary, i]), _ = i.reduce((e, t) => e + (t.cap ? ? 0), 0), v = [
        [`Active caps`, g.total, `v-brand`],
        [`Near limit (≥85%)`, g.near, g.near ? `v-amber` : `v-green`],
        [`Capped · paused`, g.capped, g.capped ? `v-red` : `v-green`],
        [`Credits governed`, `${t(_)} cr`, `v-violet`],
        [`Unlimited exceptions`, g.unlimited, `v-blue`]
    ];
    return g.unenforced && v.push([`Not enforced`, g.unenforced, `v-amber`]), (0, H.jsxs)(H.Fragment, {
        children: [(0, H.jsx)(`div`, {
            className: `kai-kpis`,
            children: v.map(([e, t, n]) => (0, H.jsxs)(`div`, {
                className: `kai-kpi`,
                children: [(0, H.jsx)(`div`, {
                    className: `kai-kpi-val ${n}`,
                    children: t
                }), (0, H.jsx)(`div`, {
                    className: `kai-kpi-lbl`,
                    children: e
                })]
            }, e))
        }), (0, H.jsxs)(`div`, {
            className: `kai-card`,
            children: [(0, H.jsxs)(`div`, {
                className: `kai-card-title`,
                children: [`Caps & limits`, (0, H.jsxs)(`span`, {
                    className: `flex gap-2 items-center flex-wrap`,
                    style: {
                        marginLeft: `auto`
                    },
                    children: [(0, H.jsxs)(`span`, {
                        className: `srch m-0`,
                        children: [(0, H.jsxs)(`svg`, {
                            viewBox: `0 0 16 16`,
                            fill: `none`,
                            stroke: `currentColor`,
                            strokeWidth: `2`,
                            "aria-hidden": `true`,
                            children: [(0, H.jsx)(`circle`, {
                                cx: `6.5`,
                                cy: `6.5`,
                                r: `5`
                            }), (0, H.jsx)(`path`, {
                                d: `M11 11l3 3`
                            })]
                        }), (0, H.jsx)(`input`, {
                            type: `text`,
                            placeholder: `Search scope…`,
                            value: a,
                            onChange: e => o(e.target.value)
                        })]
                    }), (0, H.jsxs)(`select`, {
                        className: `kai-sel`,
                        value: s,
                        "aria-label": `Filter cap scope`,
                        onChange: e => c(e.target.value),
                        children: [(0, H.jsx)(`option`, {
                            value: ``,
                            children: `All scopes`
                        }), (0, H.jsx)(`option`, {
                            children: `Org`
                        }), (0, H.jsx)(`option`, {
                            children: `Dept`
                        }), (0, H.jsx)(`option`, {
                            children: `Role`
                        }), (0, H.jsx)(`option`, {
                            children: `User`
                        })]
                    }), (0, H.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        onClick: () => p(!0),
                        children: `＋ Add cap`
                    })]
                })]
            }), (0, H.jsx)(`div`, {
                className: `kai-set-hint`,
                style: {
                    marginBottom: 10
                },
                children: `Order of enforcement: feature toggle → user cap → role/dept cap → wallet balance. A capped scope pauses premium AI until cycle reset or a cap raise — employee-reserve flows are never affected.`
            }), (0, H.jsx)(`div`, {
                className: `overflow-x-auto`,
                children: (0, H.jsxs)(`table`, {
                    className: `kai-tbl`,
                    children: [(0, H.jsx)(`thead`, {
                        children: (0, H.jsxs)(`tr`, {
                            children: [(0, H.jsx)(`th`, {
                                children: `Scope`
                            }), (0, H.jsx)(`th`, {
                                children: `Type`
                            }), (0, H.jsx)(`th`, {
                                children: `Cap / month`
                            }), (0, H.jsx)(`th`, {
                                children: `Used`
                            }), (0, H.jsx)(`th`, {
                                children: `Remaining`
                            }), (0, H.jsx)(`th`, {
                                children: `Status`
                            }), (0, H.jsx)(`th`, {
                                "aria-label": `Actions`
                            })]
                        })
                    }), (0, H.jsx)(`tbody`, {
                        children: m.length === 0 ? (0, H.jsx)(`tr`, {
                            children: (0, H.jsx)(`td`, {
                                colSpan: 7,
                                className: `text-center text-[var(--ink-subtle)]`,
                                style: {
                                    padding: 18
                                },
                                children: `No caps match`
                            })
                        }) : m.map(({
                            c: e,
                            i: t
                        }) => (0, H.jsx)(Ke, {
                            c: e,
                            onEdit: () => u(t)
                        }, Ue(e)))
                    })]
                })
            })]
        }), l != null && i[l] && (0, H.jsx)(qe, {
            cap: i[l],
            onClose: () => u(null),
            onSave: (e, r) => {
                if (r && We(i, i[l].type, r.target_id, l)) {
                    n({
                        variant: `info`,
                        title: `That target already has a cap — edit that one instead`
                    });
                    return
                }
                let a = i.map((t, n) => n === l ? { ...t,
                    cap: e,
                    ...r ? {
                        target_id: r.target_id,
                        name: r.name,
                        enforceable: !0
                    } : {},
                    note: e == null ? `exception · unlimited` : t.note
                } : t);
                u(null), h(a, e == null ? `Set to unlimited` : `Cap set to ${t(e)} cr / month`)
            },
            onRemove: () => {
                if (i[l].type === `Org`) {
                    u(null), n({
                        variant: `info`,
                        title: `Org default cannot be removed — edit the value instead`
                    });
                    return
                }
                let e = i.filter((e, t) => t !== l);
                u(null), h(e, `Cap removed — scope falls back to the org default`)
            }
        }), d && (0, H.jsx)(Je, {
            onClose: () => p(!1),
            onCreate: e => {
                if (We(i, e.type, e.target_id)) {
                    n({
                        variant: `info`,
                        title: `A cap for this target already exists — edit it instead`
                    });
                    return
                }
                p(!1), h([...i, e], `Cap added · ${e.name} → ${t(e.cap??0)} cr / month`)
            }
        })]
    })
}

function Ke({
    c: e,
    onEdit: t
}) {
    let {
        fmtCredits: n,
        fmtNum: r
    } = V(), i = e.used_milli != null, a = e.used_pct ? ? 0, o = Math.min(100, a), s = a >= 100 ? `bg-[linear-gradient(90deg,#ef4444,#f97316)]` : a >= 85 ? `bg-[linear-gradient(90deg,#f5a524,#f97316)]` : `bg-[linear-gradient(90deg,#5b5bff,#8a4dff)]`, c = e.cap != null && e.used_milli != null ? Math.max(0, e.cap * 1e3 - e.used_milli) : null;
    return (0, H.jsxs)(`tr`, {
        children: [(0, H.jsxs)(`td`, {
            className: `font-[650]`,
            children: [e.name, e.note && (0, H.jsx)(`div`, {
                className: `text-[10.5px] font-medium text-[var(--ink-subtle)]`,
                children: e.note
            })]
        }), (0, H.jsx)(`td`, {
            children: (0, H.jsxs)(`span`, {
                className: `chip ci text-[10.5px]`,
                children: [Be[e.type], ` `, e.type]
            })
        }), (0, H.jsx)(`td`, {
            className: `font-[650]`,
            children: e.cap == null ? `—` : `${r(e.cap)} cr`
        }), (0, H.jsx)(`td`, {
            className: `min-w-[170px]`,
            children: e.type === `Org` ? (0, H.jsx)(`span`, {
                className: `text-[11.5px]`,
                children: e.users_over == null ? (0, H.jsx)(`b`, {
                    children: `Everyone`
                }) : e.users_over || e.users_near ? (0, H.jsxs)(H.Fragment, {
                    children: [(0, H.jsx)(`b`, {
                        children: r(e.users_over)
                    }), ` over ·`, ` `, (0, H.jsx)(`b`, {
                        children: r(e.users_near ? ? 0)
                    }), ` near`]
                }) : (0, H.jsx)(`span`, {
                    className: `text-[var(--ink-subtle)]`,
                    children: `Everyone under the limit`
                })
            }) : i ? e.cap == null ? `${n(e.used_milli??0)} cr used` : (0, H.jsxs)(`div`, {
                className: `flex items-center gap-[9px]`,
                children: [(0, H.jsx)(`div`, {
                    className: `kai-fbar flex-1 max-w-[130px]`,
                    children: (0, H.jsx)(`span`, {
                        className: `w-[var(--pc)] ${s}`,
                        style: {
                            "--pc": `${o}%`
                        }
                    })
                }), (0, H.jsxs)(`span`, {
                    className: `text-[11.5px] w-16`,
                    children: [n(e.used_milli ? ? 0), ` · `, a.toFixed(0), `%`]
                })]
            }) : (0, H.jsx)(`span`, {
                className: `text-[11.5px] text-[var(--ink-subtle)]`,
                children: `Not measured`
            })
        }), (0, H.jsx)(`td`, {
            children: e.type === `Org` ? (0, H.jsx)(`span`, {
                className: `text-[var(--ink-subtle)]`,
                children: `per user`
            }) : c === null ? (0, H.jsx)(`span`, {
                className: `text-[var(--ink-subtle)]`,
                children: e.cap == null ? `∞` : `—`
            }) : (0, H.jsxs)(H.Fragment, {
                children: [(0, H.jsx)(`b`, {
                    children: n(c)
                }), ` cr`]
            })
        }), (0, H.jsx)(`td`, {
            children: Ve(e)
        }), (0, H.jsx)(`td`, {
            className: `text-right whitespace-nowrap`,
            children: (0, H.jsx)(`button`, {
                type: `button`,
                className: `btn bs bxs`,
                onClick: t,
                children: `Edit`
            })
        })]
    })
}

function qe({
    cap: e,
    onClose: t,
    onSave: n,
    onRemove: r
}) {
    let {
        fmtCredits: i
    } = V(), [a, o] = (0, z.useState)(e.cap == null ? `` : String(e.cap)), [s, c] = (0, z.useState)(null), l = e.type !== `Org` && !e.enforceable;
    return (0, H.jsx)(g, {
        open: !0,
        onOpenChange: e => {
            e || t()
        },
        size: `narrow`,
        children: (0, H.jsxs)(`div`, {
            className: `kai-modal`,
            style: {
                padding: `4px 2px`
            },
            children: [(0, H.jsxs)(`div`, {
                className: `text-[16px] font-extrabold`,
                style: {
                    marginBottom: 2
                },
                children: [`Edit cap · `, e.name]
            }), (0, H.jsxs)(`div`, {
                className: `text-[12px] text-[var(--ink-subtle)]`,
                style: {
                    marginBottom: 12
                },
                children: [e.type, ` scope ·`, ` `, e.used_milli == null ? `usage not measured for this cap` : `used ${i(e.used_milli)} cr this cycle`]
            }), l ? (0, H.jsxs)(H.Fragment, {
                children: [(0, H.jsxs)(`div`, {
                    className: `kai-set-hint`,
                    style: {
                        marginBottom: 10
                    },
                    children: [`This cap was saved before targets existed, so it is not being enforced. Pick the `, e.type.toLowerCase(), ` it applies to and it starts working.`]
                }), (0, H.jsx)(Y, {
                    scope: e.type,
                    value: s,
                    onPick: c,
                    inputId: `kai-cap-edit-target`
                })]
            }) : null, (0, H.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, H.jsx)(`label`, {
                    className: `form-label`,
                    htmlFor: `kai-cap-val`,
                    children: `Monthly cap (credits)`
                }), (0, H.jsx)(`input`, {
                    id: `kai-cap-val`,
                    className: `form-input`,
                    type: `number`,
                    min: 0,
                    value: a,
                    placeholder: `Leave empty = unlimited`,
                    onChange: e => o(e.target.value)
                })]
            }), (0, H.jsxs)(`div`, {
                className: `flex gap-2 justify-between`,
                style: {
                    marginTop: 14
                },
                children: [(0, H.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs text-[var(--danger)]`,
                    onClick: r,
                    children: `Remove cap`
                }), (0, H.jsxs)(`span`, {
                    className: `flex gap-2`,
                    children: [(0, H.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs`,
                        onClick: t,
                        children: `Cancel`
                    }), (0, H.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp`,
                        disabled: l && !s,
                        onClick: () => n(Number(a) > 0 ? Number(a) : null, s),
                        children: `Save`
                    })]
                })]
            })]
        })
    })
}

function Je({
    onClose: e,
    onCreate: t
}) {
    let [n, r] = (0, z.useState)(`Dept`), [i, a] = (0, z.useState)(null), [o, s] = (0, z.useState)(`1000`);
    return (0, H.jsx)(g, {
        open: !0,
        onOpenChange: t => {
            t || e()
        },
        size: `narrow`,
        children: (0, H.jsxs)(`div`, {
            className: `kai-modal`,
            style: {
                padding: `4px 2px`
            },
            children: [(0, H.jsx)(`div`, {
                className: `text-[16px] font-extrabold`,
                style: {
                    marginBottom: 12
                },
                children: `Add credit cap`
            }), (0, H.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, H.jsx)(`label`, {
                    className: `form-label`,
                    htmlFor: `kai-cap-scope`,
                    children: `Scope`
                }), (0, H.jsxs)(`select`, {
                    id: `kai-cap-scope`,
                    className: `form-input`,
                    value: n,
                    onChange: e => {
                        r(e.target.value), a(null)
                    },
                    children: [(0, H.jsx)(`option`, {
                        children: `Dept`
                    }), (0, H.jsx)(`option`, {
                        children: `Role`
                    }), (0, H.jsx)(`option`, {
                        children: `User`
                    })]
                })]
            }), (0, H.jsx)(Y, {
                scope: n,
                value: i,
                onPick: a,
                inputId: `kai-cap-target`
            }, n), (0, H.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, H.jsx)(`label`, {
                    className: `form-label`,
                    htmlFor: `kai-cap-new`,
                    children: `Monthly cap (credits)`
                }), (0, H.jsx)(`input`, {
                    id: `kai-cap-new`,
                    className: `form-input`,
                    type: `number`,
                    min: 0,
                    value: o,
                    onChange: e => s(e.target.value)
                })]
            }), (0, H.jsxs)(`div`, {
                className: `flex gap-2 justify-end`,
                style: {
                    marginTop: 14
                },
                children: [(0, H.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs`,
                    onClick: e,
                    children: `Cancel`
                }), (0, H.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp`,
                    disabled: !i,
                    onClick: () => i && t({
                        type: n,
                        target_id: i.target_id,
                        name: i.name,
                        cap: Number(o) > 0 ? Number(o) : null,
                        enforceable: !0,
                        status: `ok`
                    }),
                    children: `Add cap`
                })]
            })]
        })
    })
}
var Ye = n(`/_app/kaihub`),
    Xe = [{
        key: `features`,
        label: `🧩 AI Features`
    }, {
        key: `modes`,
        label: `⚡ Modes`
    }, {
        key: `guardrails`,
        label: `🎯 Payroll guardrails`
    }, {
        key: `reserve`,
        label: `🛡️ Employee Reserve`
    }, {
        key: `caps`,
        label: `📏 Caps & Limits`
    }, {
        key: `alerts`,
        label: `🔔 Alerts`
    }],
    Ze = {
        "Kai Copilot": `✨`,
        "Workforce Intelligence": `📊`,
        "ATS · Hiring": `🧲`,
        Letters: `✉️`,
        Payroll: `💸`,
        Performance: `🎯`
    };

function Qe() {
    let {
        sub: e
    } = Ye.useSearch(), t = Ye.useNavigate(), n = L(), r = ge();
    return n.isLoading || r.isLoading ? (0, H.jsx)(U, {}) : !n.data || !r.data ? (0, H.jsxs)(`div`, {
        className: `kai-card kai-empty`,
        children: [(0, H.jsx)(`div`, {
            className: `big`,
            children: `⚠️`
        }), (0, H.jsx)(`div`, {
            className: `kai-set-hint`,
            children: (n.error ? ? r.error) ? .message ? ? `Could not load settings.`
        })]
    }) : (0, H.jsxs)(H.Fragment, {
        children: [(0, H.jsx)(`div`, {
            className: `kai-subrow`,
            children: Xe.map(n => (0, H.jsx)(`button`, {
                type: `button`,
                className: `kai-sstab ${e===n.key?`active`:``}`,
                onClick: () => t({
                    search: e => ({ ...e,
                        sub: n.key
                    }),
                    resetScroll: !1
                }),
                children: n.label
            }, n.key))
        }), (0, H.jsx)(`div`, {
            className: `kai-setpanel ${e===`features`?`active`:``}`,
            children: e === `features` && (0, H.jsx)($e, {
                pricebook: r.data,
                policies: n.data
            })
        }), (0, H.jsx)(`div`, {
            className: `kai-setpanel ${e===`modes`?`active`:``}`,
            children: e === `modes` && (0, H.jsx)(et, {
                policies: n.data
            })
        }), (0, H.jsx)(`div`, {
            className: `kai-setpanel ${e===`guardrails`?`active`:``}`,
            children: e === `guardrails` && (0, H.jsx)(nt, {
                guardrails: n.data.payroll_guardrails
            })
        }), (0, H.jsx)(`div`, {
            className: `kai-setpanel ${e===`reserve`?`active`:``}`,
            children: e === `reserve` && (0, H.jsx)(rt, {
                policies: n.data
            })
        }), (0, H.jsx)(`div`, {
            className: `kai-setpanel ${e===`caps`?`active`:``}`,
            children: e === `caps` && (0, H.jsx)(Ge, {
                policies: n.data
            })
        }), (0, H.jsx)(`div`, {
            className: `kai-setpanel ${e===`alerts`?`active`:``}`,
            children: e === `alerts` && (0, H.jsx)(it, {
                policies: n.data
            })
        })]
    })
}

function $e({
    pricebook: e,
    policies: t
}) {
    let {
        toast: n
    } = f(), r = R(), [i, a] = (0, z.useState)(t.feature_toggles);
    (0, z.useEffect)(() => a(t.feature_toggles), [t.feature_toggles]);
    let o = new Map;
    for (let t of e.features) {
        let e = o.get(t.module_name) ? ? [];
        e.push(t), o.set(t.module_name, e)
    }
    let s = (e, t) => {
        let r = { ...i,
            [e]: !i[e]
        };
        a(r), n({
            variant: `info`,
            title: `${t} ${r[e]?`enabled`:`disabled`}`
        })
    };
    return (0, H.jsxs)(`div`, {
        className: `kai-card`,
        children: [(0, H.jsxs)(`div`, {
            className: `kai-card-title`,
            children: [`AI features · per-module toggles`, (0, H.jsx)(`span`, {
                style: {
                    marginLeft: `auto`
                },
                children: (0, H.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp bsm`,
                    disabled: r.isPending,
                    onClick: () => r.mutate({
                        feature_toggles: i
                    }, {
                        onSuccess: () => n({
                            variant: `success`,
                            title: `Feature settings saved`
                        }),
                        onError: e => n({
                            variant: `error`,
                            title: e.message
                        })
                    }),
                    children: `Save`
                })
            })]
        }), !e.enforcement_active && (0, H.jsx)(`div`, {
            className: `kai-set-hint`,
            style: {
                marginBottom: 10
            },
            children: `These switches are saved, but Kai Hub is not enforcing them yet — no feature is currently being blocked and no cap is stopping a request. Rows marked “Not enforced” will stay unenforced even once enforcement is active.`
        }), (0, H.jsx)(`div`, {
            className: `kai-feat-grid`,
            children: [...o.entries()].map(([e, t]) => (0, H.jsxs)(`div`, {
                style: {
                    marginBottom: 6
                },
                children: [(0, H.jsxs)(`div`, {
                    className: `text-[11px] font-extrabold uppercase tracking-[.07em] text-[var(--ink-subtle)]`,
                    style: {
                        padding: `8px 4px 2px`
                    },
                    children: [Ze[e] ? ? `⚙️`, ` `, e]
                }), t.flatMap(e => Object.entries(e.modes).map(([t, n]) => (0, H.jsxs)(`div`, {
                    className: `kai-set-row`,
                    children: [(0, H.jsxs)(`div`, {
                        children: [(0, H.jsxs)(`div`, {
                            className: `kai-set-lbl`,
                            children: [e.name, Object.keys(e.modes).length > 1 ? ` · ${t}` : ``, ` `, (0, H.jsx)(`span`, {
                                className: `kai-mode ${t}`,
                                children: t === `genius` ? `◆ Genius` : `⚡ Swift`
                            }), !e.enforceable && (0, H.jsx)(`span`, {
                                className: `chip cl text-[10.5px]`,
                                style: {
                                    marginLeft: 6
                                },
                                title: `No code path consults this switch. It is saved, but it does not block anything.`,
                                children: `Not enforced`
                            })]
                        }), (0, H.jsxs)(`div`, {
                            className: `kai-set-hint`,
                            children: [n.credits_milli / 1e3, ` cr per action`]
                        })]
                    }), (0, H.jsx)(`button`, {
                        type: `button`,
                        className: `kai-sw ${i[e.feature]?`on`:``}`,
                        role: `switch`,
                        "aria-checked": !!i[e.feature],
                        "aria-label": `Toggle ${e.name}`,
                        onClick: () => s(e.feature, e.name)
                    })]
                }, `${e.feature}-${t}`)))]
            }, e))
        })]
    })
}

function et({
    policies: e
}) {
    let {
        toast: t
    } = f(), n = R(), r = e.mode_overrides.copilot_genius ? ? !0, i = () => n.mutate({
        mode_overrides: {
            copilot_genius: !r
        }
    }, {
        onSuccess: () => t({
            variant: `success`,
            title: `Kai Copilot Genius responses ${r?`disabled`:`enabled`}`
        }),
        onError: e => t({
            variant: `error`,
            title: e.message
        })
    }), a = e => t({
        variant: `info`,
        title: e
    });
    return (0, H.jsxs)(`div`, {
        className: `kai-card max-w-[820px]`,
        children: [(0, H.jsx)(`div`, {
            className: `kai-card-title`,
            children: `Execution modes`
        }), (0, H.jsx)(`div`, {
            className: `kai-set-hint`,
            style: {
                marginBottom: 8
            },
            children: `Kai Swift = fast, low-cost models for everyday actions. Kai Genius = frontier models with extended tool use, reserved for the three features where depth pays for itself.`
        }), (0, H.jsxs)(`div`, {
            className: `kai-set-row`,
            children: [(0, H.jsxs)(`div`, {
                children: [(0, H.jsxs)(`div`, {
                    className: `kai-set-lbl`,
                    children: [`Kai Copilot · Genius responses `, (0, H.jsx)(`span`, {
                        className: `kai-mode genius`,
                        children: `◆ Genius`
                    })]
                }), (0, H.jsx)(`div`, {
                    className: `kai-set-hint`,
                    children: `Frontier model + extended tool use for admin copilot · 7 cr/msg (token-capped)`
                })]
            }), (0, H.jsx)(`button`, {
                type: `button`,
                className: `kai-sw ${r?`on`:``}`,
                role: `switch`,
                "aria-checked": r,
                "aria-label": `Toggle Kai Copilot Genius responses`,
                onClick: i
            })]
        }), (0, H.jsxs)(`div`, {
            className: `kai-set-row`,
            children: [(0, H.jsxs)(`div`, {
                children: [(0, H.jsxs)(`div`, {
                    className: `kai-set-lbl`,
                    children: [`Workforce Intelligence `, (0, H.jsx)(`span`, {
                        className: `kai-mode genius`,
                        children: `◆ Genius`
                    })]
                }), (0, H.jsx)(`div`, {
                    className: `kai-set-hint`,
                    children: `Always Genius — advanced analytics is the promise`
                })]
            }), (0, H.jsx)(`button`, {
                type: `button`,
                className: `kai-sw on lock`,
                "aria-label": `Workforce Intelligence always runs on Kai Genius`,
                onClick: () => a(`WI always runs on Kai Genius`)
            })]
        }), (0, H.jsxs)(`div`, {
            className: `kai-set-row`,
            children: [(0, H.jsxs)(`div`, {
                children: [(0, H.jsxs)(`div`, {
                    className: `kai-set-lbl`,
                    children: [`Payroll Auto-Pilot `, (0, H.jsx)(`span`, {
                        className: `kai-mode genius`,
                        children: `◆ Genius`
                    })]
                }), (0, H.jsx)(`div`, {
                    className: `kai-set-hint`,
                    children: `Always Genius — high-stakes reasoning`
                })]
            }), (0, H.jsx)(`button`, {
                type: `button`,
                className: `kai-sw on lock`,
                "aria-label": `Payroll Auto-Pilot always runs on Kai Genius`,
                onClick: () => a(`Payroll Auto-Pilot always runs on Kai Genius`)
            })]
        }), (0, H.jsxs)(`div`, {
            className: `kai-set-row`,
            children: [(0, H.jsxs)(`div`, {
                children: [(0, H.jsxs)(`div`, {
                    className: `kai-set-lbl`,
                    children: [`Everything else `, (0, H.jsx)(`span`, {
                        className: `kai-mode swift`,
                        children: `⚡ Swift`
                    })]
                }), (0, H.jsx)(`div`, {
                    className: `kai-set-hint`,
                    children: `Fast, low-cost models · employee flows are always Swift`
                })]
            }), (0, H.jsx)(`button`, {
                type: `button`,
                className: `kai-sw on lock`,
                "aria-label": `Swift is the platform default`,
                onClick: () => a(`Swift is the platform default`)
            })]
        })]
    })
}

function tt(e, t) {
    if (e.trim() === ``) return `Enter a percentage`;
    let n = Number(e);
    return Number.isFinite(n) ? n < t.min_pct || n > t.max_pct ? `Between ${t.min_pct}% and ${t.max_pct}%` : Math.round(n * 10) === n * 10 ? null : `At most one decimal place (e.g. 7.5)` : `Enter a number`
}

function nt({
    guardrails: e
}) {
    let {
        toast: t
    } = f(), n = R(), r = e ? .company_band_pct, [i, a] = (0, z.useState)(r == null ? `` : String(r));
    (0, z.useEffect)(() => a(r == null ? `` : String(r)), [r]);
    let o = (0, z.useRef)(!1);
    if (!e) return (0, H.jsxs)(`div`, {
        className: `kai-card max-w-[820px]`,
        children: [(0, H.jsx)(`div`, {
            className: `kai-card-title`,
            children: `Payroll guardrails`
        }), (0, H.jsx)(`div`, {
            className: `kai-set-hint`,
            children: `Not available on this server yet — the company variance band arrives with the next backend deploy.`
        })]
    });
    let s = e,
        c = tt(i, s),
        l = r != null && Number(i) === r,
        u = s.source === `unreadable` ? `Kai could not read the band — runs stop for review until it can` : s.source === `admin` ? `Kai currently stops at ±${s.company_band_pct}% · set by an admin` : `Kai currently stops at ±${s.company_band_pct}% · Kredily default`,
        d = e => {
            o.current || (o.current = !0, n.mutate({
                payroll_guardrails: e == null ? null : {
                    company_band_pct: e
                }
            }, {
                onSettled: () => {
                    o.current = !1
                },
                onSuccess: () => t({
                    variant: `success`,
                    title: e == null ? `Company variance band reset to ${s.default_pct}%` : `Company variance band set to ${e}%`
                }),
                onError: e => t({
                    variant: `error`,
                    title: e.message
                })
            }))
        };
    return (0, H.jsxs)(`div`, {
        className: `kai-card max-w-[820px]`,
        children: [(0, H.jsx)(`div`, {
            className: `kai-card-title`,
            children: `Payroll guardrails`
        }), (0, H.jsxs)(`div`, {
            className: `kai-set-hint`,
            style: {
                marginBottom: 10
            },
            children: [`When a payroll run's company net pay moves more than this vs last month, Kai stops and asks a person — even in Auto. Employee-level swings stop at `, s.per_employee_band_pct, `% (fixed).`]
        }), (0, H.jsxs)(`div`, {
            className: `kai-set-row`,
            children: [(0, H.jsxs)(`div`, {
                children: [(0, H.jsx)(`div`, {
                    className: `kai-set-lbl`,
                    children: `Company variance band`
                }), (0, H.jsx)(`div`, {
                    className: `kai-set-hint`,
                    children: u
                })]
            }), s.can_edit ? (0, H.jsxs)(`form`, {
                className: `flex items-center gap-2`,
                style: {
                    marginLeft: `auto`
                },
                onSubmit: e => {
                    e.preventDefault(), !(c || n.isPending || l) && d(Number(i))
                },
                children: [(0, H.jsx)(`span`, {
                    className: `kai-in`,
                    style: {
                        width: 96
                    },
                    children: (0, H.jsx)(`input`, {
                        type: `number`,
                        inputMode: `decimal`,
                        min: s.min_pct,
                        max: s.max_pct,
                        step: .1,
                        value: i,
                        "aria-label": `Company variance band percentage`,
                        "aria-invalid": !!c,
                        onChange: e => a(e.target.value)
                    })
                }), (0, H.jsx)(`span`, {
                    className: `text-[12px]`,
                    children: `%`
                }), (0, H.jsx)(`button`, {
                    type: `submit`,
                    className: `btn bp bsm`,
                    disabled: !!c || n.isPending || l,
                    children: n.isPending ? `Saving…` : `Save`
                })]
            }) : (0, H.jsx)(`b`, {
                style: {
                    marginLeft: `auto`
                },
                children: s.company_band_pct == null ? `—` : `${s.company_band_pct}%`
            })]
        }), s.can_edit && c && i !== `` && (0, H.jsx)(`div`, {
            className: `kai-set-hint`,
            role: `alert`,
            style: {
                color: `var(--kai-danger, #b42318)`
            },
            children: c
        }), s.can_edit && s.source === `admin` && (0, H.jsx)(`div`, {
            className: `kai-set-hint`,
            style: {
                marginTop: 8
            },
            children: (0, H.jsxs)(`button`, {
                type: `button`,
                className: `btn bs bxs`,
                disabled: n.isPending,
                onClick: () => d(null),
                children: [`Reset to `, s.default_pct, `%`]
            })
        }), !s.can_edit && (0, H.jsx)(`div`, {
            className: `kai-set-hint`,
            style: {
                marginTop: 8
            },
            children: `Only payroll admins can change this band.`
        })]
    })
}

function rt({
    policies: e
}) {
    let {
        fmtCredits: t,
        fmtNum: n
    } = V(), {
        toast: r
    } = f(), i = R(), a = F(), [o, s] = (0, z.useState)(e.reserve_pct);
    (0, z.useEffect)(() => s(e.reserve_pct), [e.reserve_pct]);
    let c = a.data ? .grant_milli ? ? 0,
        l = Math.floor(c * o / 100),
        u = (a.data ? .reserve_milli ? ? 0) + (a.data ? .reserve_used_milli ? ? 0),
        d = () => i.mutate({
            reserve_pct: o
        }, {
            onSuccess: () => r({
                variant: `success`,
                title: `Employee reserve set to ${o}% (next cycle)`
            }),
            onError: e => r({
                variant: `error`,
                title: e.message
            })
        });
    return (0, H.jsxs)(`div`, {
        className: `kai-card max-w-[820px]`,
        children: [(0, H.jsx)(`div`, {
            className: `kai-card-title`,
            children: `Employee reserve`
        }), (0, H.jsx)(`div`, {
            className: `kai-set-hint`,
            style: {
                marginBottom: 10
            },
            children: `Ring-fenced share of the monthly grant for employee-role AI (leave, attendance, policy Q&A). Employees are never blocked before admins — even at zero balance, the reserve keeps their flows alive until cycle end.`
        }), (0, H.jsx)(`input`, {
            type: `range`,
            className: `kai-range [--p:var(--pos)]`,
            min: 10,
            max: 40,
            value: o,
            "aria-label": `Employee reserve percentage`,
            style: {
                "--pos": `${(o-10)/30*100}%`
            },
            onChange: e => s(Number(e.target.value)),
            onMouseUp: d,
            onTouchEnd: d,
            onKeyUp: e => {
                (e.key === `ArrowLeft` || e.key === `ArrowRight`) && d()
            }
        }), (0, H.jsxs)(`div`, {
            className: `flex justify-between text-[12px]`,
            style: {
                marginTop: 6
            },
            children: [(0, H.jsx)(`span`, {
                children: `Floor 10%`
            }), (0, H.jsxs)(`b`, {
                children: [o, `% · ≈`, t(l), ` cr from next cycle · this cycle`, ` `, t(u), ` cr`]
            }), (0, H.jsx)(`span`, {
                children: `Max 40%`
            })]
        }), (0, H.jsxs)(`div`, {
            className: `flex gap-2.5 flex-wrap`,
            style: {
                marginTop: 14
            },
            children: [(0, H.jsx)(`span`, {
                className: `chip cp`,
                children: `Employee msg ≈ 0.5 cr`
            }), (0, H.jsxs)(`span`, {
                className: `chip ci`,
                children: [`Reserve covers ~`, n(l / 500), ` employee messages`]
            }), (0, H.jsx)(`span`, {
                className: `chip cl`,
                children: `Recomputed each cycle`
            })]
        })]
    })
}

function it({
    policies: e
}) {
    let {
        toast: t
    } = f(), n = R(), r = e.alerts, i = (e, i) => {
        e !== `thresholds` && n.mutate({
            alerts: { ...r,
                [e]: !r[e]
            }
        }, {
            onSuccess: () => t({
                variant: `success`,
                title: `${i} ${r[e]?`disabled`:`enabled`}`
            }),
            onError: e => t({
                variant: `error`,
                title: e.message
            })
        })
    }, a = [{
        key: `recipients_admins`,
        label: `Recipients`,
        hint: `Admins + billing contacts`
    }, {
        key: `reserve_depletion`,
        label: `Reserve-depletion alert`,
        hint: `Notify when the employee reserve crosses 80% used`
    }, {
        key: `cap_hit`,
        label: `Cap-hit alert`,
        hint: `Notify the scope owner + admins when a cap pauses a team`
    }, {
        key: `auto_recharge_receipts`,
        label: `Auto-recharge receipts`,
        hint: `Email billing contacts on every automatic purchase`
    }], o = [`ci`, `cl`, `ca`];
    return (0, H.jsxs)(`div`, {
        className: `kai-card max-w-[820px]`,
        children: [(0, H.jsx)(`div`, {
            className: `kai-card-title`,
            children: `Low-balance alerts`
        }), (0, H.jsxs)(`div`, {
            className: `kai-set-row`,
            children: [(0, H.jsx)(`div`, {
                className: `kai-set-lbl`,
                children: `Alert thresholds`
            }), (0, H.jsx)(`span`, {
                className: `flex gap-1.5`,
                style: {
                    marginLeft: `auto`
                },
                children: r.thresholds.map((e, t) => (0, H.jsxs)(`span`, {
                    className: `chip ${o[t%o.length]}`,
                    children: [e, `%`]
                }, e))
            })]
        }), a.map(e => (0, H.jsxs)(`div`, {
            className: `kai-set-row`,
            children: [(0, H.jsxs)(`div`, {
                children: [(0, H.jsx)(`div`, {
                    className: `kai-set-lbl`,
                    children: e.label
                }), (0, H.jsx)(`div`, {
                    className: `kai-set-hint`,
                    children: e.hint
                })]
            }), (0, H.jsx)(`button`, {
                type: `button`,
                className: `kai-sw ${r[e.key]?`on`:``}`,
                role: `switch`,
                "aria-checked": !!r[e.key],
                "aria-label": `Toggle ${e.label}`,
                onClick: () => i(e.key, e.label)
            })]
        }, e.key))]
    })
}
var Q = `/kapi/v1/ai-connector`,
    at = v({
        enabled: w(),
        mcp_url: b(),
        discovery_url: b(),
        is_admin: w()
    }),
    ot = v({
        grants: S(v({
            id: _().int(),
            client_name: b(),
            user_id: _().int(),
            user_name: b(),
            user_email: b(),
            created_at: b(),
            last_used_at: b().nullable()
        })),
        is_admin: w()
    });

function st() {
    return a({
        queryKey: [`kaihub`, `connector`, `status`],
        queryFn: async () => at.parse(await j(`${Q}/status/`)),
        staleTime: 3e4
    })
}

function ct() {
    return a({
        queryKey: [`kaihub`, `connector`, `grants`],
        queryFn: async () => ot.parse(await j(`${Q}/grants/`)),
        staleTime: 3e4
    })
}

function lt() {
    let e = i();
    return o({
        mutationFn: async e => M(`POST`, `${Q}/${e?`enable`:`disable`}/`, {}),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`kaihub`, `connector`]
        })
    })
}

function ut() {
    let e = i();
    return o({
        mutationFn: async e => M(`POST`, `${Q}/grants/${e}/revoke/`, {}),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`kaihub`, `connector`, `grants`]
        })
    })
}

function dt(e) {
    if (!e) return `—`;
    let t = new Date(e);
    return Number.isNaN(t.getTime()) ? `—` : l(t, c, `medium`)
}

function ft(e) {
    return JSON.stringify({
        mcpServers: {
            kredily: {
                type: `http`,
                url: e
            }
        }
    }, null, 2)
}

function pt() {
    let {
        toast: e
    } = f(), t = st(), n = ct(), r = lt(), i = ut(), [a, o] = (0, z.useState)(null);
    if (t.isError) return (0, H.jsxs)(`div`, {
        className: `kai-card kai-empty`,
        children: [(0, H.jsx)(`div`, {
            className: `big`,
            children: `⚠️`
        }), (0, H.jsx)(`div`, {
            className: `kai-set-hint`,
            children: t.error.message
        })]
    });
    if (t.isLoading || !t.data) return (0, H.jsx)(U, {});
    let {
        enabled: s,
        mcp_url: c,
        discovery_url: l,
        is_admin: u
    } = t.data, d = (t, n) => {
        if (!navigator.clipboard ? .writeText) {
            e({
                variant: `error`,
                title: `Copy not supported — select the text manually`
            });
            return
        }
        navigator.clipboard.writeText(t).then(() => e({
            variant: `success`,
            title: `${n} copied`
        })).catch(() => e({
            variant: `error`,
            title: `Copy failed`
        }))
    }, p = () => r.mutate(!s, {
        onSuccess: () => e({
            variant: `success`,
            title: s ? `Connector disabled` : `Connector enabled`
        }),
        onError: t => e({
            variant: `error`,
            title: t.message
        })
    }), m = t => i.mutate(t.id, {
        onSuccess: () => {
            o(null), e({
                variant: `success`,
                title: `${t.client_name} disconnected`
            })
        },
        onError: t => {
            o(null), e({
                variant: `error`,
                title: t.message
            })
        }
    });
    return (0, H.jsxs)(H.Fragment, {
        children: [(0, H.jsxs)(`div`, {
            className: `kai-card`,
            children: [(0, H.jsxs)(`div`, {
                className: `kai-card-title`,
                children: [`🔌 Remote MCP connector`, s ? (0, H.jsx)(`span`, {
                    className: `chip cp`,
                    style: {
                        marginLeft: 8
                    },
                    children: `Enabled`
                }) : (0, H.jsx)(`span`, {
                    className: `chip ca`,
                    style: {
                        marginLeft: 8
                    },
                    children: `Disabled`
                }), u && (0, H.jsx)(`button`, {
                    type: `button`,
                    className: `btn bsm`,
                    style: {
                        marginLeft: `auto`
                    },
                    disabled: r.isPending,
                    onClick: p,
                    children: s ? `Disable` : `Enable`
                })]
            }), (0, H.jsx)(`div`, {
                className: `kai-set-hint`,
                children: `Let external AI clients (claude.ai, Claude Desktop, ChatGPT, Cursor) use Kredily's tools as the signed-in user, over OAuth. Every connection acts with that user's own permissions and is listed below.`
            }), (0, H.jsxs)(`div`, {
                className: `kai-set-hint`,
                style: {
                    marginTop: 10
                },
                children: [(0, H.jsx)(`strong`, {
                    children: `MCP endpoint`
                }), `: `, (0, H.jsx)(`code`, {
                    children: c
                }), ` `, (0, H.jsx)(`button`, {
                    type: `button`,
                    className: `btn bsm`,
                    onClick: () => d(c, `MCP URL`),
                    children: `Copy`
                })]
            }), (0, H.jsxs)(`details`, {
                style: {
                    marginTop: 12
                },
                children: [(0, H.jsx)(`summary`, {
                    children: `Set up in claude.ai (custom connector)`
                }), (0, H.jsxs)(`div`, {
                    className: `kai-set-hint`,
                    children: [`Settings → Connectors → `, (0, H.jsx)(`em`, {
                        children: `Add custom connector`
                    }), ` → paste`, ` `, (0, H.jsx)(`code`, {
                        children: c
                    }), `. Sign-in and consent happen on this Kredily domain; no client ID or secret is needed (dynamic registration).`]
                })]
            }), (0, H.jsxs)(`details`, {
                style: {
                    marginTop: 6
                },
                children: [(0, H.jsx)(`summary`, {
                    children: `Set up in Claude Desktop`
                }), (0, H.jsxs)(`div`, {
                    className: `kai-set-hint`,
                    children: [`Add to `, (0, H.jsx)(`code`, {
                        children: `claude_desktop_config.json`
                    }), `:`, ` `, (0, H.jsx)(`button`, {
                        type: `button`,
                        className: `btn bsm`,
                        onClick: () => d(ft(c), `Config`),
                        children: `Copy config`
                    }), (0, H.jsx)(`pre`, {
                        style: {
                            overflowX: `auto`
                        },
                        children: ft(c)
                    })]
                })]
            }), (0, H.jsxs)(`details`, {
                style: {
                    marginTop: 6
                },
                children: [(0, H.jsx)(`summary`, {
                    children: `Set up in ChatGPT (best-effort)`
                }), (0, H.jsxs)(`div`, {
                    className: `kai-set-hint`,
                    children: [`Settings → Connectors → add an MCP server with URL `, (0, H.jsx)(`code`, {
                        children: c
                    }), `. Discovery document: `, (0, H.jsx)(`code`, {
                        children: l
                    }), `.`]
                })]
            })]
        }), (0, H.jsxs)(`div`, {
            className: `kai-card`,
            style: {
                marginTop: 14
            },
            children: [(0, H.jsxs)(`div`, {
                className: `kai-card-title`,
                children: [`🔗 Active connections`, n.data ? ` · ${n.data.grants.length}` : ``]
            }), n.isError ? (0, H.jsx)(`div`, {
                className: `kai-empty`,
                style: {
                    padding: `24px 0`
                },
                children: (0, H.jsx)(`div`, {
                    className: `kai-set-hint`,
                    children: n.error.message
                })
            }) : n.isLoading || !n.data ? (0, H.jsx)(U, {}) : n.data.grants.length === 0 ? (0, H.jsxs)(`div`, {
                className: `kai-empty`,
                style: {
                    padding: `24px 0`
                },
                children: [(0, H.jsx)(`div`, {
                    className: `big`,
                    children: `🪫`
                }), (0, H.jsx)(`div`, {
                    className: `kai-set-hint`,
                    children: `No AI clients are connected yet. Connections appear here after a user completes the OAuth consent from an external client.`
                })]
            }) : (0, H.jsx)(`div`, {
                style: {
                    overflowX: `auto`
                },
                children: (0, H.jsxs)(`table`, {
                    className: `kai-tbl`,
                    children: [(0, H.jsx)(`thead`, {
                        children: (0, H.jsxs)(`tr`, {
                            children: [(0, H.jsx)(`th`, {
                                children: `Client`
                            }), n.data.is_admin && (0, H.jsx)(`th`, {
                                children: `User`
                            }), (0, H.jsx)(`th`, {
                                children: `Connected`
                            }), (0, H.jsx)(`th`, {
                                children: `Last used`
                            }), (0, H.jsx)(`th`, {
                                "aria-label": `actions`
                            })]
                        })
                    }), (0, H.jsx)(`tbody`, {
                        children: n.data.grants.map(e => (0, H.jsxs)(`tr`, {
                            children: [(0, H.jsx)(`td`, {
                                children: e.client_name
                            }), n.data.is_admin && (0, H.jsx)(`td`, {
                                title: e.user_email,
                                children: e.user_name || e.user_email
                            }), (0, H.jsx)(`td`, {
                                children: dt(e.created_at)
                            }), (0, H.jsx)(`td`, {
                                children: dt(e.last_used_at)
                            }), (0, H.jsx)(`td`, {
                                style: {
                                    textAlign: `right`
                                },
                                children: a === e.id ? (0, H.jsxs)(H.Fragment, {
                                    children: [(0, H.jsx)(`button`, {
                                        type: `button`,
                                        className: `btn bsm`,
                                        disabled: i.isPending,
                                        onClick: () => m(e),
                                        children: `Confirm revoke`
                                    }), (0, H.jsx)(`button`, {
                                        type: `button`,
                                        className: `btn bsm`,
                                        style: {
                                            marginLeft: 6
                                        },
                                        onClick: () => o(null),
                                        children: `Cancel`
                                    })]
                                }) : (0, H.jsx)(`button`, {
                                    type: `button`,
                                    className: `btn bsm`,
                                    onClick: () => o(e.id),
                                    children: `Revoke`
                                })
                            })]
                        }, e.id))
                    })]
                })
            })]
        })]
    })
}
var mt = n(`/_app/kaihub`),
    $ = [{
        key: `overview`,
        label: `Overview`
    }, {
        key: `usage`,
        label: `Usage`
    }, {
        key: `topup`,
        label: `Top-up & Billing`
    }, {
        key: `settings`,
        label: `Settings`
    }, {
        key: `connectors`,
        label: `Connectors`
    }];

function ht() {
    let {
        tab: e,
        range: t
    } = mt.useSearch(), n = mt.useNavigate(), r = h(`kaihub.connectors`), i = r ? $ : $.filter(e => e.key !== `connectors`), a = e === `connectors` && !r ? `overview` : e, o = e => n({
        search: t => ({ ...t,
            tab: e
        }),
        resetScroll: !1
    });
    return (0, H.jsxs)(`div`, {
        className: `p-[18px_24px]`,
        children: [(0, H.jsxs)(`div`, {
            className: `kai-hdr`,
            children: [(0, H.jsxs)(`div`, {
                children: [(0, H.jsx)(`h2`, {
                    children: `Kai Hub`
                }), (0, H.jsx)(`div`, {
                    className: `kai-sub`,
                    children: `AI credits, metering & controls · one wallet for every Kai feature`
                })]
            }), (0, H.jsxs)(`span`, {
                className: `flex gap-2 items-center`,
                style: {
                    marginLeft: `auto`
                },
                children: [(0, H.jsxs)(`select`, {
                    className: `kai-sel`,
                    value: String(t),
                    "aria-label": `Usage range`,
                    onChange: e => n({
                        search: t => ({ ...t,
                            range: Number(e.target.value)
                        }),
                        resetScroll: !1
                    }),
                    children: [(0, H.jsx)(`option`, {
                        value: `30`,
                        children: `Last 30 days`
                    }), (0, H.jsx)(`option`, {
                        value: `7`,
                        children: `Last 7 days`
                    }), (0, H.jsx)(`option`, {
                        value: `90`,
                        children: `Last 90 days`
                    })]
                }), (0, H.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp bsm`,
                    onClick: () => o(`topup`),
                    children: `⚡ Top up`
                })]
            })]
        }), (0, H.jsx)(`div`, {
            className: `kai-subtabs`,
            children: i.map(e => (0, H.jsx)(`button`, {
                type: `button`,
                className: `kai-stab ${a===e.key?`active`:``}`,
                onClick: () => o(e.key),
                children: e.label
            }, e.key))
        }), (0, H.jsx)(`div`, {
            className: `kai-screen ${a===`overview`?`active`:``}`,
            children: a === `overview` && (0, H.jsx)(Ce, {})
        }), (0, H.jsx)(`div`, {
            className: `kai-screen ${a===`usage`?`active`:``}`,
            children: a === `usage` && (0, H.jsx)(je, {})
        }), (0, H.jsx)(`div`, {
            className: `kai-screen ${a===`topup`?`active`:``}`,
            children: a === `topup` && (0, H.jsx)(Ie, {})
        }), (0, H.jsx)(`div`, {
            className: `kai-screen ${a===`settings`?`active`:``}`,
            children: a === `settings` && (0, H.jsx)(Qe, {})
        }), (0, H.jsx)(`div`, {
            className: `kai-screen ${a===`connectors`?`active`:``}`,
            children: a === `connectors` && r && (0, H.jsx)(pt, {})
        })]
    })
}

function gt() {
    return (0, H.jsx)(`div`, {
        className: `p-[18px_24px]`,
        children: (0, H.jsxs)(`div`, {
            className: `kai-card kai-empty`,
            children: [(0, H.jsx)(`div`, {
                className: `big`,
                children: `✨`
            }), (0, H.jsx)(`div`, {
                className: `text-[15px] font-bold`,
                children: `Kai works quietly for your team`
            }), (0, H.jsx)(`div`, {
                className: `kai-set-hint max-w-[420px]`,
                children: `AI credits and metering are managed by your company admin. Every Kai feature in your modules just works — no balances to think about.`
            })]
        })
    })
}

function _t() {
    return (0, H.jsx)(`div`, {
        className: `p-[18px_24px]`,
        children: (0, H.jsxs)(`div`, {
            className: `kai-card kai-empty`,
            children: [(0, H.jsx)(`div`, {
                className: `big`,
                children: `✨`
            }), (0, H.jsx)(`div`, {
                className: `text-[15px] font-bold`,
                children: `Kai is included in your workspace`
            }), (0, H.jsx)(`div`, {
                className: `kai-set-hint max-w-[420px]`,
                children: `Ask Kai about leave, attendance or policies anytime. Usage is covered by your company — nothing for you to manage.`
            })]
        })
    })
}

function vt() {
    let {
        role: e
    } = u();
    switch (e) {
        case `admin`:
        case `ceo`:
            return (0, H.jsx)(ht, {});
        case `manager`:
            return (0, H.jsx)(gt, {});
        default:
            return (0, H.jsx)(_t, {})
    }
}
export {
    vt as component
};