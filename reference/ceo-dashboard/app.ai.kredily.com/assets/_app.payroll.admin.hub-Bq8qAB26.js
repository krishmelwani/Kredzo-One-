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
    T as i,
    t as a
} from "./useQuery-DNYBQ5CA.js";
import {
    o
} from "./schemas-IsLlSFHx.js";
import {
    n as s
} from "./anchors-4hyAoLnb.js";
import {
    Da as c,
    Ea as l,
    Si as u,
    bi as d,
    yi as f
} from "./index-BxvwRR6o.js";
import {
    n as p
} from "./run-steps-ELS_ghsk.js";
var m = e(t(), 1),
    h = class extends Error {
        status;
        constructor(e) {
            super(`Failed to fetch annual component totals`), this.status = e
        }
    };
async function g(e) {
    let t = e ? `?fy=${e}` : ``,
        n = await fetch(`/kapi/v1/payroll/core/admin/hub/component-totals/${t}`, {
            credentials: `include`
        });
    if (!n.ok) throw new h(n.status);
    let r = await n.json();
    return o.parse(r.data)
}

function _(e, t) {
    return a({
        queryKey: [`payroll`, `admin`, `hub`, `component-totals`, e ? ? `current`],
        queryFn: () => g(e),
        enabled: t,
        staleTime: 6e4,
        retry: !1,
        placeholderData: i
    })
}
var v = n(),
    y = e => `₹${e.toLocaleString(`en-IN`)}`;

function b({
    canUpgrade: e,
    expired: t
}) {
    return (0, v.jsxs)(`div`, {
        className: `p2-card`,
        "data-testid": `annual-totals-locked`,
        children: [(0, v.jsxs)(`div`, {
            className: `p2-card-title`,
            children: [`Annual component totals `, (0, v.jsx)(f, {
                feature: `payroll_component_totals`
            })]
        }), (0, v.jsxs)(`div`, {
            className: `p2-task-meta`,
            children: [`See the total paid in the year for every salary component (Basic, HRA and more) across all employees.`, t ? ` Your plan has expired: renew it to see them.` : ` Included in the Elite plan.`]
        }), e && (0, v.jsx)(`button`, {
            type: `button`,
            className: `btn bp bsm`,
            style: {
                marginTop: 10
            },
            onClick: () => d(`payroll_component_totals`),
            children: t ? `Renew plan` : `Upgrade to Elite`
        })]
    })
}

function x() {
    let [e, t] = (0, m.useState)(void 0), {
        data: n,
        isLoading: r,
        isError: i,
        error: a,
        isPlaceholderData: o,
        refetch: s
    } = _(e, !0), c = a instanceof h && a.status === 403, [l, u] = (0, m.useState)([]);
    n && n.availableFys !== l && u(n.availableFys);
    let d = i ? void 0 : n;
    return (0, v.jsxs)(`div`, {
        className: `p2-card`,
        "data-testid": `annual-totals`,
        children: [(0, v.jsxs)(`div`, {
            className: `p2-card-title`,
            children: [`Annual component totals`, l.length > 0 && (0, v.jsx)(`select`, {
                "aria-label": `Financial year`,
                value: e ? ? n ? .fy.start ? ? l[0].start,
                onChange: e => t(Number(e.target.value)),
                style: {
                    float: `right`,
                    fontSize: 12
                },
                children: l.map(e => (0, v.jsx)(`option`, {
                    value: e.start,
                    children: e.label
                }, e.start))
            })]
        }), (r || o) && (0, v.jsx)(`div`, {
            className: `p2-task-meta`,
            children: `Loading annual totals…`
        }), i && c && (0, v.jsx)(`div`, {
            className: `p2-task-meta`,
            children: `Annual component totals are not available for your plan or role.`
        }), i && !c && (0, v.jsxs)(`div`, {
            className: `p2-task-meta`,
            children: [`Couldn't load annual totals. `, (0, v.jsx)(`button`, {
                type: `button`,
                className: `p2-link`,
                onClick: () => s(),
                children: `Try again`
            })]
        }), d && !o && d.monthsCounted === 0 && (0, v.jsxs)(`div`, {
            className: `p2-task-meta`,
            children: [`No processed payroll in `, d.fy.label, `.`]
        }), d && !o && d.monthsCounted > 0 && (0, v.jsxs)(v.Fragment, {
            children: [(0, v.jsxs)(`div`, {
                className: `p2-task-meta`,
                children: [d.fy.label, ` · `, d.monthsCounted, ` month`, d.monthsCounted === 1 ? `` : `s`, ` processed · `, d.employeesPaid, ` employee`, d.employeesPaid === 1 ? `` : `s`, ` paid`]
            }), d.sections.filter(e => e.rows.length > 0).map(e => (0, v.jsxs)(`div`, {
                children: [(0, v.jsx)(`div`, {
                    className: `p2-task-meta`,
                    style: {
                        marginTop: 10,
                        fontWeight: 700
                    },
                    children: e.label
                }), e.rows.map(t => (0, v.jsxs)(`div`, {
                    className: `p2-task`,
                    children: [(0, v.jsx)(`div`, {
                        className: `p2-task-body`,
                        children: (0, v.jsx)(`div`, {
                            className: `p2-task-title`,
                            children: t.name
                        })
                    }), (0, v.jsx)(`div`, {
                        className: `p2-task-title`,
                        style: {
                            flexShrink: 0
                        },
                        children: y(t.total)
                    })]
                }, `${e.key}:${t.group}:${t.name}`))]
            }, e.key)), (0, v.jsxs)(`div`, {
                className: `p2-task`,
                children: [(0, v.jsx)(`div`, {
                    className: `p2-task-body`,
                    children: (0, v.jsx)(`div`, {
                        className: `p2-task-title`,
                        children: `Total gross`
                    })
                }), (0, v.jsx)(`div`, {
                    className: `p2-task-title`,
                    style: {
                        flexShrink: 0
                    },
                    children: y(d.gross)
                })]
            }), (0, v.jsxs)(`div`, {
                className: `p2-task`,
                children: [(0, v.jsx)(`div`, {
                    className: `p2-task-body`,
                    children: (0, v.jsx)(`div`, {
                        className: `p2-task-title`,
                        children: `Total net pay`
                    })
                }), (0, v.jsx)(`div`, {
                    className: `p2-task-title`,
                    style: {
                        flexShrink: 0
                    },
                    children: y(d.netpay)
                })]
            })]
        })]
    })
}

function S() {
    let e = u(`payroll_component_totals`);
    return e.status === `loading` || e.status === `hidden` || e.status === `blocked` ? null : e.status === `locked` || e.status === `expired` ? (0, v.jsx)(b, {
        canUpgrade: e.canUpgrade,
        expired: e.status === `expired`
    }) : (0, v.jsx)(x, {})
}
var C = [{
        icon: `▶`,
        iconBg: `rgba(91,91,255,.14)`,
        iconColor: `var(--accent)`,
        title: `Run Payroll`,
        sub: `Stepped flow`,
        target: `run`
    }, {
        icon: `＋`,
        iconBg: `rgba(22,163,74,.14)`,
        iconColor: `var(--success)`,
        title: `Add to Payroll`,
        sub: `Onboard new joiners`,
        target: `people`
    }, {
        icon: `↗`,
        iconBg: `rgba(46,99,255,.14)`,
        iconColor: `var(--info)`,
        title: `Salary Revision`,
        sub: `Revise CTC`,
        target: `people`
    }, {
        icon: `📄`,
        iconBg: `rgba(138,77,255,.14)`,
        iconColor: `var(--accent-2)`,
        title: `Generate Payslips`,
        sub: `Bulk PDF · email`,
        target: `reg`
    }, {
        icon: `🎯`,
        iconBg: `rgba(13,148,136,.14)`,
        iconColor: `var(--teal,#0d9488)`,
        title: `Bonus Run`,
        sub: `Off-cycle disbursement`,
        target: `run`
    }, {
        icon: `📥`,
        iconBg: `rgba(224,138,0,.14)`,
        iconColor: `var(--warning)`,
        title: `LOP Import`,
        sub: `XLSX · adjustments`,
        target: `run`
    }, {
        icon: `🏦`,
        iconBg: `rgba(8,40,88,.14)`,
        iconColor: `var(--info)`,
        title: `Bank Advice`,
        sub: `HDFC · ICICI · NEFT file`,
        target: `payout`
    }, {
        icon: `✦`,
        iconBg: `linear-gradient(135deg,rgba(91,91,255,.18),rgba(138,77,255,.14))`,
        iconColor: `var(--accent)`,
        title: `AI Setup Wizard`,
        sub: `Structure auto-design`,
        target: `onboarding`
    }],
    w = {
        success: `var(--success)`,
        warning: `var(--warning)`,
        danger: `var(--danger)`,
        info: `var(--info)`,
        brand: `var(--accent)`,
        neutral: `var(--ink)`
    },
    T = {
        red: {
            bg: `rgba(254,226,226,.7)`,
            color: `var(--danger)`
        },
        amber: {
            bg: `rgba(254,243,199,.7)`,
            color: `var(--warning)`
        },
        green: {
            bg: `rgba(220,252,231,.7)`,
            color: `var(--success)`
        },
        blue: {
            bg: `rgba(219,234,254,.7)`,
            color: `var(--info)`
        }
    },
    E = {
        "view-tasks": `run`
    };

function D({
    label: e,
    text: t,
    chips: n,
    onAction: r
}) {
    return (0, v.jsxs)(`div`, {
        className: `p2-ai`,
        ...s(`payroll.alerts`),
        children: [(0, v.jsx)(`div`, {
            className: `p2-ai-icon`,
            children: `✦`
        }), (0, v.jsxs)(`div`, {
            className: `p2-ai-body`,
            children: [(0, v.jsx)(`div`, {
                className: `p2-ai-label`,
                children: e
            }), (0, v.jsx)(`div`, {
                className: `p2-ai-text`,
                dangerouslySetInnerHTML: {
                    __html: t.replace(/\d+ employees/g, `<b>$&</b>`).replace(/\d+ salary/g, `<b>$&</b>`)
                }
            })]
        }), (0, v.jsx)(`div`, {
            className: `p2-ai-chips`,
            children: n.map(e => {
                let t = E[e.action];
                return t ? (0, v.jsx)(`button`, {
                    type: `button`,
                    className: `p2-ai-chip`,
                    onClick: () => r(t),
                    children: e.label
                }, e.action) : (0, v.jsx)(`button`, {
                    type: `button`,
                    className: `p2-ai-chip`,
                    disabled: !0,
                    title: `Not available in this build`,
                    children: e.label
                }, e.action)
            })
        })]
    })
}

function O({
    cycle: e,
    onContinueRun: t
}) {
    let n = e.status === `completed`;
    return (0, v.jsx)(`div`, {
        className: `p2-hero`,
        ...s(`payroll.hero`),
        children: (0, v.jsxs)(`div`, {
            className: `p2-hero-grid`,
            children: [(0, v.jsxs)(`div`, {
                className: `p2-hero-left`,
                children: [(0, v.jsxs)(`div`, {
                    className: `p2-hero-period`,
                    children: [`CURRENT CYCLE · `, e.startDate, ` – `, e.endDate]
                }), (0, v.jsx)(`div`, {
                    className: `p2-hero-h`,
                    children: n ? `Payroll completed · ${e.month}` : e.status === `not_started` ? `Ready to run` : e.status === `inputs` ? `Inputs open` : `Payroll in progress`
                }), (0, v.jsx)(`div`, {
                    className: `p2-hero-sub`,
                    children: n ? (0, v.jsxs)(v.Fragment, {
                        children: [`All 5 steps done — `, e.employeeCount, ` employees`]
                    }) : (0, v.jsxs)(v.Fragment, {
                        children: [`Step `, e.currentStep, ` of 5 · `, (0, v.jsx)(`b`, {
                            children: e.currentStepLabel
                        }), ` — `, e.employeeCount, ` employees · `, e.needsAttentionCount, ` needing attention`]
                    })
                }), (0, v.jsx)(`div`, {
                    className: `p2-hero-steps`,
                    children: Array.from({
                        length: 5
                    }, (t, r) => {
                        let i = n || r + 1 < e.currentStep ? `done` : r + 1 === e.currentStep ? `active` : ``;
                        return (0, v.jsx)(`div`, {
                            className: `p2-hero-step${i?` `+i:``}`
                        }, r)
                    })
                }), (0, v.jsx)(`div`, {
                    className: `p2-hero-step-lbls`,
                    children: p.map((t, r) => (0, v.jsx)(`span`, {
                        className: !n && r + 1 === e.currentStep ? `cur` : void 0,
                        style: n || r + 1 !== e.currentStep ? {
                            display: `var(--step-lbl-display,inline)`
                        } : void 0,
                        children: t
                    }, t))
                }), (0, v.jsx)(`style`, {
                    children: `@media(max-width:1200px){.p2-hero-step-lbls span:not(.cur){display:none!important}.p2-hero-step-lbls{justify-content:center}}`
                }), (0, v.jsx)(`div`, {
                    className: `p2-hero-cta`,
                    children: (0, v.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        onClick: t,
                        children: n ? `View Run →` : `Continue Run →`
                    })
                })]
            }), (0, v.jsxs)(`div`, {
                style: {
                    textAlign: `right`
                },
                children: [(0, v.jsx)(`div`, {
                    className: `p2-hero-amount-lbl`,
                    children: `NET PAYOUT`
                }), (0, v.jsx)(`div`, {
                    className: `p2-hero-amount`,
                    children: e.netPayout
                }), (0, v.jsxs)(`div`, {
                    style: {
                        fontSize: 13,
                        color: `var(--ink-muted)`,
                        marginTop: 4
                    },
                    children: [`Gross `, e.grossPay, ` · Deductions `, e.deductions]
                })]
            })]
        })
    })
}

function k({
    kpis: e
}) {
    return (0, v.jsx)(`div`, {
        className: `p2-kpi`,
        children: e.map(e => (0, v.jsxs)(`div`, {
            className: `p2-kpi-tile`,
            children: [(0, v.jsx)(`div`, {
                className: `p2-kpi-lbl`,
                children: e.label
            }), (0, v.jsx)(`div`, {
                className: `p2-kpi-val`,
                style: {
                    color: w[e.tone] ? ? `var(--ink)`
                },
                children: e.value
            }), (0, v.jsx)(`div`, {
                className: `p2-kpi-sub`,
                children: e.sub
            })]
        }, e.label))
    })
}

function A({
    cycleMonth: e,
    onAction: t
}) {
    return (0, v.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, v.jsx)(`div`, {
            className: `p2-card-title`,
            children: `Quick Actions`
        }), (0, v.jsx)(`div`, {
            className: `p2-action-grid`,
            children: C.map(n => (0, v.jsxs)(`button`, {
                type: `button`,
                className: `p2-action`,
                ...n.title === `AI Setup Wizard` ? s(`payroll.aiSetup`) : {},
                onClick: () => t(n.target),
                children: [(0, v.jsx)(`div`, {
                    className: `p2-action-icon`,
                    style: {
                        background: n.iconBg,
                        color: n.iconColor
                    },
                    children: n.icon
                }), (0, v.jsx)(`div`, {
                    className: `p2-action-title`,
                    children: n.title
                }), (0, v.jsx)(`div`, {
                    className: `p2-action-sub`,
                    children: n.title === `Run Payroll` && e ? `${n.sub} · ${e}` : n.sub
                })]
            }, n.title))
        })]
    })
}

function j({
    tasks: e,
    onSeeAll: t
}) {
    return e.length ? (0, v.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, v.jsxs)(`div`, {
            className: `p2-card-title`,
            children: [`Needs Your Attention `, (0, v.jsxs)(`span`, {
                className: `p2-link`,
                onClick: t,
                children: [`See all (`, e.length, `) →`]
            })]
        }), e.map(e => (0, v.jsxs)(`div`, {
            className: `p2-task`,
            children: [(0, v.jsx)(`div`, {
                className: `p2-task-icon`,
                style: {
                    background: e.iconBg
                },
                children: e.icon
            }), (0, v.jsxs)(`div`, {
                className: `p2-task-body`,
                children: [(0, v.jsx)(`div`, {
                    className: `p2-task-title`,
                    children: e.title
                }), (0, v.jsx)(`div`, {
                    className: `p2-task-meta`,
                    children: e.meta
                })]
            }), e.chip && e.chipTone && (0, v.jsx)(`div`, {
                className: `p2-task-chip`,
                style: { ...T[e.chipTone]
                },
                children: e.chip
            })]
        }, e.id))]
    }) : null
}

function M({
    activity: e
}) {
    return (0, v.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, v.jsx)(`div`, {
            className: `p2-card-title`,
            children: `Recent Activity`
        }), e.map(e => (0, v.jsxs)(`div`, {
            className: `p2-task`,
            children: [(0, v.jsx)(`div`, {
                className: `p2-task-icon`,
                style: {
                    background: `rgba(91,91,255,.08)`
                },
                children: e.icon
            }), (0, v.jsxs)(`div`, {
                className: `p2-task-body`,
                children: [(0, v.jsx)(`div`, {
                    className: `p2-task-title`,
                    children: e.title
                }), (0, v.jsx)(`div`, {
                    className: `p2-task-meta`,
                    children: e.meta
                })]
            }), (0, v.jsx)(`div`, {
                style: {
                    fontSize: 11,
                    color: `var(--ink-subtle)`,
                    flexShrink: 0
                },
                children: e.time
            })]
        }, e.id))]
    })
}
var N = `rgba(91,91,255,.07)`;

function P({
    w: e = `100%`,
    h: t = 14,
    r: n = 8,
    style: r = {}
}) {
    return (0, v.jsx)(`div`, {
        style: {
            width: e,
            height: t,
            borderRadius: n,
            background: N,
            overflow: `hidden`,
            position: `relative`,
            flexShrink: 0,
            ...r
        },
        children: (0, v.jsx)(`div`, {
            style: {
                position: `absolute`,
                inset: 0,
                background: `linear-gradient(90deg,transparent 0%,rgba(255,255,255,.55) 50%,transparent 100%)`,
                animation: `p2shimmer 1.4s ease-in-out infinite`
            }
        })
    })
}

function F() {
    return (0, v.jsxs)(v.Fragment, {
        children: [(0, v.jsx)(`style`, {
            children: `@keyframes p2shimmer{0%{transform:translateX(-100%)}100%{transform:translateX(100%)}}`
        }), (0, v.jsxs)(`div`, {
            style: {
                background: `linear-gradient(135deg,rgba(91,91,255,.07),rgba(138,77,255,.04))`,
                border: `1px solid rgba(91,91,255,.12)`,
                borderRadius: 18,
                padding: `14px 16px`,
                display: `flex`,
                alignItems: `center`,
                gap: 13,
                marginBottom: 14
            },
            children: [(0, v.jsx)(P, {
                w: 38,
                h: 38,
                r: 12
            }), (0, v.jsxs)(`div`, {
                style: {
                    flex: 1,
                    display: `flex`,
                    flexDirection: `column`,
                    gap: 7
                },
                children: [(0, v.jsx)(P, {
                    w: 120,
                    h: 10,
                    r: 5
                }), (0, v.jsx)(P, {
                    w: `80%`,
                    h: 13,
                    r: 6
                })]
            }), (0, v.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8
                },
                children: [(0, v.jsx)(P, {
                    w: 90,
                    h: 30,
                    r: 20
                }), (0, v.jsx)(P, {
                    w: 100,
                    h: 30,
                    r: 20
                })]
            })]
        }), (0, v.jsxs)(`div`, {
            style: {
                display: `grid`,
                gridTemplateColumns: `1.65fr 1fr`,
                gap: 14,
                alignItems: `start`
            },
            children: [(0, v.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    flexDirection: `column`,
                    gap: 14
                },
                children: [(0, v.jsxs)(`div`, {
                    style: {
                        background: `rgba(255,255,255,.6)`,
                        border: `1px solid rgba(255,255,255,.9)`,
                        borderRadius: 22,
                        padding: `20px 22px`,
                        display: `flex`,
                        flexDirection: `column`,
                        gap: 12
                    },
                    children: [(0, v.jsx)(P, {
                        w: 180,
                        h: 11,
                        r: 5
                    }), (0, v.jsx)(P, {
                        w: `60%`,
                        h: 32,
                        r: 8
                    }), (0, v.jsx)(P, {
                        w: `90%`,
                        h: 13,
                        r: 6
                    }), (0, v.jsx)(`div`, {
                        style: {
                            display: `flex`,
                            gap: 7,
                            marginTop: 4
                        },
                        children: [1, 2, 3, 4, 5].map(e => (0, v.jsx)(P, {
                            h: 6,
                            r: 20,
                            style: {
                                flex: 1
                            }
                        }, e))
                    }), (0, v.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            gap: 8,
                            marginTop: 4
                        },
                        children: [(0, v.jsx)(P, {
                            w: 120,
                            h: 32,
                            r: 10
                        }), (0, v.jsx)(P, {
                            w: 90,
                            h: 32,
                            r: 10
                        })]
                    })]
                }), (0, v.jsx)(`div`, {
                    style: {
                        display: `grid`,
                        gridTemplateColumns: `repeat(4,1fr)`,
                        gap: 10
                    },
                    children: [0, 1, 2, 3].map(e => (0, v.jsxs)(`div`, {
                        style: {
                            background: `rgba(255,255,255,.7)`,
                            border: `1px solid rgba(255,255,255,.9)`,
                            borderRadius: 14,
                            padding: `13px 14px`,
                            display: `flex`,
                            flexDirection: `column`,
                            gap: 8
                        },
                        children: [(0, v.jsx)(P, {
                            w: `60%`,
                            h: 10,
                            r: 5
                        }), (0, v.jsx)(P, {
                            w: `80%`,
                            h: 22,
                            r: 6
                        }), (0, v.jsx)(P, {
                            w: `70%`,
                            h: 10,
                            r: 5
                        })]
                    }, e))
                }), (0, v.jsxs)(`div`, {
                    style: {
                        background: `rgba(255,255,255,.6)`,
                        border: `1px solid rgba(255,255,255,.9)`,
                        borderRadius: 18,
                        padding: `16px 18px`
                    },
                    children: [(0, v.jsx)(P, {
                        w: 140,
                        h: 13,
                        r: 6,
                        style: {
                            marginBottom: 14
                        }
                    }), (0, v.jsx)(`div`, {
                        style: {
                            display: `grid`,
                            gridTemplateColumns: `repeat(4,1fr)`,
                            gap: 10
                        },
                        children: [0, 1, 2, 3, 4, 5, 6, 7].map(e => (0, v.jsxs)(`div`, {
                            style: {
                                display: `flex`,
                                flexDirection: `column`,
                                alignItems: `center`,
                                gap: 8,
                                padding: `12px 8px`,
                                borderRadius: 14,
                                background: N
                            },
                            children: [(0, v.jsx)(P, {
                                w: 40,
                                h: 40,
                                r: 12
                            }), (0, v.jsx)(P, {
                                w: `80%`,
                                h: 11,
                                r: 5
                            }), (0, v.jsx)(P, {
                                w: `65%`,
                                h: 10,
                                r: 5
                            })]
                        }, e))
                    })]
                }), (0, v.jsxs)(`div`, {
                    style: {
                        background: `rgba(255,255,255,.6)`,
                        border: `1px solid rgba(255,255,255,.9)`,
                        borderRadius: 18,
                        padding: `16px 18px`
                    },
                    children: [(0, v.jsx)(P, {
                        w: 180,
                        h: 13,
                        r: 6,
                        style: {
                            marginBottom: 14
                        }
                    }), [0, 1, 2, 3].map(e => (0, v.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            gap: 12,
                            padding: `10px 0`,
                            borderTop: e > 0 ? `1px solid rgba(0,0,0,.05)` : `none`
                        },
                        children: [(0, v.jsx)(P, {
                            w: 36,
                            h: 36,
                            r: 10
                        }), (0, v.jsxs)(`div`, {
                            style: {
                                flex: 1,
                                display: `flex`,
                                flexDirection: `column`,
                                gap: 7
                            },
                            children: [(0, v.jsx)(P, {
                                w: `70%`,
                                h: 12,
                                r: 5
                            }), (0, v.jsx)(P, {
                                w: `50%`,
                                h: 10,
                                r: 5
                            })]
                        }), (0, v.jsx)(P, {
                            w: 60,
                            h: 22,
                            r: 20
                        })]
                    }, e))]
                })]
            }), (0, v.jsx)(`div`, {
                style: {
                    display: `flex`,
                    flexDirection: `column`,
                    gap: 14
                },
                children: (0, v.jsxs)(`div`, {
                    style: {
                        background: `rgba(255,255,255,.6)`,
                        border: `1px solid rgba(255,255,255,.9)`,
                        borderRadius: 18,
                        padding: `16px 18px`
                    },
                    children: [(0, v.jsx)(P, {
                        w: 130,
                        h: 13,
                        r: 6,
                        style: {
                            marginBottom: 14
                        }
                    }), [0, 1, 2, 3].map(e => (0, v.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            gap: 12,
                            padding: `9px 0`,
                            borderTop: e > 0 ? `1px solid rgba(0,0,0,.05)` : `none`
                        },
                        children: [(0, v.jsx)(P, {
                            w: 32,
                            h: 32,
                            r: 10
                        }), (0, v.jsxs)(`div`, {
                            style: {
                                flex: 1,
                                display: `flex`,
                                flexDirection: `column`,
                                gap: 6
                            },
                            children: [(0, v.jsx)(P, {
                                w: `65%`,
                                h: 12,
                                r: 5
                            }), (0, v.jsx)(P, {
                                w: `45%`,
                                h: 10,
                                r: 5
                            })]
                        }), (0, v.jsx)(P, {
                            w: 55,
                            h: 10,
                            r: 5
                        })]
                    }, e))]
                })
            })]
        })]
    })
}

function I({
    onRetry: e
}) {
    return (0, v.jsxs)(`div`, {
        style: {
            display: `flex`,
            flexDirection: `column`,
            alignItems: `center`,
            justifyContent: `center`,
            gap: 16,
            padding: `60px 24px`,
            background: `linear-gradient(180deg,rgba(255,255,255,.72),rgba(255,255,255,.52))`,
            border: `1px solid rgba(255,255,255,.9)`,
            borderRadius: 22,
            textAlign: `center`,
            marginTop: 14
        },
        children: [(0, v.jsx)(`div`, {
            style: {
                width: 52,
                height: 52,
                borderRadius: 16,
                background: `rgba(224,53,59,.1)`,
                display: `flex`,
                alignItems: `center`,
                justifyContent: `center`,
                fontSize: 24
            },
            children: `⚠`
        }), (0, v.jsxs)(`div`, {
            children: [(0, v.jsx)(`div`, {
                style: {
                    fontSize: 15,
                    fontWeight: 800,
                    color: `var(--ink)`,
                    marginBottom: 6
                },
                children: `Couldn't load payroll data`
            }), (0, v.jsx)(`div`, {
                style: {
                    fontSize: 13,
                    color: `var(--ink-muted)`,
                    lineHeight: 1.5,
                    maxWidth: 340
                },
                children: `Something went wrong while fetching your payroll hub. This is usually a network hiccup — try refreshing.`
            })]
        }), (0, v.jsx)(`button`, {
            type: `button`,
            className: `btn bp bsm`,
            onClick: e,
            style: {
                marginTop: 4
            },
            children: `↺ Try again`
        })]
    })
}

function L({
    onSwitchScreen: e,
    onNavigateOnboarding: t,
    month: n,
    year: r
}) {
    let {
        data: i,
        isLoading: a,
        isFetching: o,
        isError: s,
        refetch: c
    } = l(n, r);
    if (a || o) return (0, v.jsx)(F, {});
    if (s || !i) return (0, v.jsx)(I, {
        onRetry: () => c()
    });
    let u = n => n === `onboarding` ? t() : e(n);
    return (0, v.jsxs)(v.Fragment, {
        children: [(0, v.jsx)(`style`, {
            children: `@keyframes p2sweep{from{transform:translateX(-100%)}to{transform:translateX(100%)}}`
        }), (0, v.jsx)(D, { ...i.aiInsight,
            onAction: e
        }), (0, v.jsxs)(`div`, {
            className: `p2-hub`,
            children: [(0, v.jsxs)(`div`, {
                className: `p2-hub-main`,
                children: [(0, v.jsx)(O, {
                    cycle: i.cycle,
                    onContinueRun: () => e(`run`)
                }), (0, v.jsx)(k, {
                    kpis: i.kpis
                }), (0, v.jsx)(A, {
                    cycleMonth: i.cycle.month,
                    onAction: u
                }), (0, v.jsx)(j, {
                    tasks: i.tasks,
                    onSeeAll: () => e(`run`)
                }), (0, v.jsx)(S, {})]
            }), (0, v.jsx)(`div`, {
                className: `p2-hub-side`,
                children: (0, v.jsx)(M, {
                    activity: i.recentActivity
                })
            })]
        })]
    })
}

function R() {
    let e = r(),
        {
            month: t,
            year: n
        } = c.useSearch();
    return (0, v.jsx)(L, {
        month: t,
        year: n,
        onSwitchScreen: r => e({
            to: `/payroll/admin/${r}`,
            search: {
                month: t,
                year: n
            }
        }),
        onNavigateOnboarding: () => e({
            to: `/onboarding`
        })
    })
}
export {
    R as component
};