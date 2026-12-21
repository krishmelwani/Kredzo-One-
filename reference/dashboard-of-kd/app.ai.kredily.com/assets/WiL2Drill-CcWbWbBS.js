import {
    t as e
} from "./jsx-runtime-BqYSgJeI.js";
import {
    n as t
} from "./OrgLocaleProvider-DNA7X0rP.js";
import {
    n
} from "./Toast-3fL0CG5X.js";
import "./ui-DNbO7hJK.js";
import {
    Ft as r,
    It as i,
    Lt as a,
    Mt as o,
    Nt as s,
    Pt as c,
    Rt as l,
    jt as u,
    zt as d
} from "./index-BxvwRR6o.js";
var f = {
        attrition: `Attrition & retention`,
        headcount: `Headcount & growth`,
        wellbeing: `Wellbeing & attendance`,
        cost: `Cost & payroll`
    },
    p = {
        headcount: 0,
        netYtd: 0,
        attritionAnnual: 0,
        flightHigh: 0,
        monthlyCostCr: 0,
        avgTenureYrs: 0,
        depts: []
    },
    m = e => e.reduce((e, t) => e + (t ? ? 0), 0),
    h = e => e.reduce((e, t) => t ? ? e, null),
    g = (e, t) => t ? `${(e/t*100).toFixed(0)}%` : `—`;

function _(e, t, n = e => `₹${e}`, u = e => String(e)) {
    let f = t ? ? p,
        _ = e.m,
        v = f.headcount || (e.headcount.length ? e.headcount[e.headcount.length - 1] : 0),
        y = [...e.depts].sort((e, t) => t.c - e.c),
        b = [...e.depts].filter(e => e.attr != null).sort((e, t) => (t.attr ? ? 0) - (e.attr ? ? 0)),
        x = [...e.depts].sort((e, t) => t.cost - e.cost),
        S = v ? f.monthlyCostCr * d / v : 0,
        C = e.flight ? ? [];
    return {
        attrition: {
            title: `Attrition & retention`,
            kpis: [
                [`Attrition (annualized)`, `${f.attritionAnnual}%`, `wi-up`],
                [`High flight-risk`, String(f.flightHigh), `wi-up`],
                [`Avg tenure`, `${f.avgTenureYrs} yrs`, `wi-down`],
                [`Net growth YTD`, `${f.netYtd>=0?`+`:``}${f.netYtd}`, f.netYtd >= 0 ? `wi-down` : `wi-up`]
            ],
            charts: [{
                id: `cx1`,
                t: `Attrition trend`,
                s: `monthly %`,
                build: t => a(_, [{
                    name: `Attrition`,
                    data: e.attrTotal,
                    color: `#FF5C6C`
                }], !1, t)
            }, {
                id: `cx2`,
                t: `By department`,
                s: `attrition %`,
                build: e => s(b.map(e => [e.n, e.attr ? ? 0]), l, `%`, null, e)
            }],
            table: {
                kind: `emp`,
                title: `Flight-risk watchlist`,
                sub: `model-scored · click a row for the full profile`,
                col: `Top driver`,
                rows: C
            }
        },
        headcount: {
            title: `Headcount & growth`,
            kpis: [
                [`Headcount`, u(v, 0), `wi-down`],
                [`Net growth YTD`, `${f.netYtd>=0?`+`:``}${f.netYtd}`, `wi-down`],
                [`Hires YTD`, String(Math.round(m(e.hires))), `wi-down`],
                [`Exits YTD`, String(Math.round(m(e.exits))), `wi-up`]
            ],
            charts: [{
                id: `cx1`,
                t: `Headcount trajectory`,
                s: `hiring vs exits`,
                build: t => i(e.headcount, e.hires, e.exits, t)
            }, {
                id: `cx2`,
                t: `By department`,
                s: `headcount`,
                build: e => s(y.map(e => [e.n, e.c]), null, ``, null, e)
            }, {
                id: `cx3`,
                t: `By location`,
                s: `headcount`,
                build: t => s(e.locs.map(e => [e.n, e.c]), null, ``, [`#34D9C6`, `#4D8DFF`], t)
            }, {
                id: `cx4`,
                t: `Tenure distribution`,
                s: `people`,
                build: t => c(e.tenLbl.map((t, n) => [t, e.tenCt[n] ? ? 0]), [`#9A6BFF`, `#6E6BFF`], ``, t)
            }],
            table: {
                kind: `dept`,
                title: `Department breakdown`,
                cols: [`Department`, `Headcount`, `Share`, `Attrition`],
                rows: y.map(e => [e.n, e.c, g(e.c, v), `${e.attr??0}%`])
            }
        },
        wellbeing: {
            title: `Wellbeing & attendance`,
            kpis: [
                [`Avg presence`, h(e.presence) == null ? `—` : `${h(e.presence)}%`, `wi-down`],
                [`High flight-risk`, String(f.flightHigh), `wi-up`],
                [`Avg tenure`, `${f.avgTenureYrs} yrs`, `wi-flat`]
            ],
            charts: [{
                id: `cx1`,
                t: `Presence trend`,
                s: `monthly %`,
                build: t => a(_, [{
                    name: `Presence`,
                    data: e.presence,
                    color: `#34D9C6`
                }], !1, t)
            }],
            table: {
                kind: `emp`,
                title: `Burnout & flight-risk watch`,
                sub: `attendance + comp + tenure signals · click for profile`,
                col: `Top signal`,
                rows: C
            }
        },
        cost: {
            title: `Cost & payroll`,
            kpis: [
                [`Monthly cost`, `₹${f.monthlyCostCr} Cr`, `wi-flat`],
                [`Cost / head`, n(S), `wi-down`],
                [`On payroll`, u(v, 0), `wi-flat`]
            ],
            charts: [{
                id: `cx1`,
                t: `Cost to company`,
                s: `₹ crore / month`,
                build: t => a(_, [{
                    name: `Cost`,
                    data: e.ctc,
                    color: `#6E6BFF`
                }], !1, t)
            }, {
                id: `cx2`,
                t: `Cost by department`,
                s: `₹ crore`,
                build: e => r(x.map((e, t) => ({
                    v: e.cost,
                    n: e.n,
                    c: o[t % o.length]
                })), `₹${f.monthlyCostCr}\nCr`, e)
            }],
            table: {
                kind: `dept`,
                title: `Department cost`,
                cols: [`Department`, `Monthly cost`, `Share`],
                rows: x.map(e => [e.n, `₹${e.cost} Cr`, g(e.cost, f.monthlyCostCr)])
            }
        }
    }
}
var v = e();

function y(e) {
    return e.split(` `).map(e => e[0]).slice(0, 2).join(``)
}

function b({
    table: e,
    onRow: t
}) {
    let {
        toast: r
    } = n();
    return e.kind === `emp` ? (0, v.jsxs)(`div`, {
        className: `wi-card`,
        style: {
            marginTop: 16
        },
        children: [(0, v.jsxs)(`div`, {
            className: `wi-card-h`,
            children: [(0, v.jsx)(`h3`, {
                children: e.title
            }), (0, v.jsx)(`span`, {
                className: `wi-csub`,
                children: e.sub
            }), (0, v.jsx)(`div`, {
                className: `wi-right`,
                children: (0, v.jsx)(`button`, {
                    type: `button`,
                    className: `wi-explore`,
                    onClick: () => r({
                        variant: `info`,
                        title: `Exporting list…`
                    }),
                    children: `Export`
                })
            })]
        }), (0, v.jsx)(`div`, {
            style: {
                padding: `6px 14px 16px`,
                overflowX: `auto`
            },
            children: (0, v.jsxs)(`table`, {
                className: `wi-l2-tbl`,
                children: [(0, v.jsx)(`thead`, {
                    children: (0, v.jsxs)(`tr`, {
                        children: [(0, v.jsx)(`th`, {
                            children: `Employee`
                        }), (0, v.jsx)(`th`, {
                            children: `Role · dept · location`
                        }), (0, v.jsx)(`th`, {
                            children: `Score`
                        }), (0, v.jsx)(`th`, {
                            children: e.col
                        }), (0, v.jsx)(`th`, {})]
                    })
                }), (0, v.jsx)(`tbody`, {
                    children: e.rows.map(e => (0, v.jsxs)(`tr`, {
                        className: `wi-l2-row`,
                        "data-emp": e.n,
                        onClick: () => t(e.n),
                        children: [(0, v.jsx)(`td`, {
                            children: (0, v.jsxs)(`div`, {
                                style: {
                                    display: `flex`,
                                    alignItems: `center`,
                                    gap: 9
                                },
                                children: [(0, v.jsx)(`div`, {
                                    className: `wi-av wi-av${e.av}`,
                                    children: y(e.n)
                                }), (0, v.jsx)(`b`, {
                                    style: {
                                        fontWeight: 600
                                    },
                                    children: e.n
                                })]
                            })
                        }), (0, v.jsx)(`td`, {
                            style: {
                                color: `var(--wmut)`
                            },
                            children: e.r
                        }), (0, v.jsx)(`td`, {
                            children: (0, v.jsxs)(`div`, {
                                className: `wi-rsc`,
                                children: [(0, v.jsx)(`div`, {
                                    className: `bar`,
                                    children: (0, v.jsx)(`i`, {
                                        style: {
                                            width: `${e.s}%`,
                                            background: l(e.s)
                                        }
                                    })
                                }), (0, v.jsx)(`b`, {
                                    style: {
                                        color: l(e.s)
                                    },
                                    children: e.s
                                })]
                            })
                        }), (0, v.jsx)(`td`, {
                            style: {
                                color: `var(--wmut)`
                            },
                            children: e.d
                        }), (0, v.jsx)(`td`, {
                            className: `wi-chev`,
                            children: `›`
                        })]
                    }, e.n))
                })]
            })
        })]
    }) : (0, v.jsxs)(`div`, {
        className: `wi-card`,
        style: {
            marginTop: 16
        },
        children: [(0, v.jsx)(`div`, {
            className: `wi-card-h`,
            children: (0, v.jsx)(`h3`, {
                children: e.title
            })
        }), (0, v.jsx)(`div`, {
            style: {
                padding: `6px 14px 16px`,
                overflowX: `auto`
            },
            children: (0, v.jsxs)(`table`, {
                className: `wi-l2-tbl`,
                children: [(0, v.jsx)(`thead`, {
                    children: (0, v.jsx)(`tr`, {
                        children: e.cols.map(e => (0, v.jsx)(`th`, {
                            children: e
                        }, e))
                    })
                }), (0, v.jsx)(`tbody`, {
                    children: e.rows.map(e => (0, v.jsxs)(`tr`, {
                        children: [(0, v.jsx)(`td`, {
                            children: (0, v.jsx)(`b`, {
                                style: {
                                    fontWeight: 600
                                },
                                children: e[0]
                            })
                        }), e.slice(1).map((t, n) => (0, v.jsx)(`td`, {
                            children: t
                        }, `${e[0]}-${n}`))]
                    }, String(e[0])))
                })]
            })
        })]
    })
}

function x({
    theme: e,
    scopeText: n,
    isNight: r,
    onBack: i,
    onExport: a,
    onRow: o,
    series: s,
    live: c,
    embedded: l = !1
}) {
    let {
        formatMoneyCompact: d,
        formatNumber: p
    } = t(), m = _(s, c, d, e => p(e, 0))[e], h = m.charts.slice(0, 2), g = m.charts.slice(2);
    return (0, v.jsxs)(`div`, {
        id: `wiDrill`,
        style: l ? {
            display: `block`
        } : void 0,
        children: [!l && (0, v.jsxs)(`div`, {
            className: `wi-bc`,
            children: [(0, v.jsxs)(`button`, {
                type: `button`,
                className: `wi-back`,
                onClick: i,
                children: [(0, v.jsx)(`svg`, {
                    viewBox: `0 0 16 16`,
                    fill: `none`,
                    stroke: `currentColor`,
                    strokeWidth: `2`,
                    children: (0, v.jsx)(`path`, {
                        d: `M10 3L5 8l5 5`
                    })
                }), `Back`]
            }), (0, v.jsxs)(`div`, {
                className: `wi-crumb`,
                children: [(0, v.jsx)(`b`, {
                    children: `Workforce Intelligence`
                }), (0, v.jsx)(`span`, {
                    className: `sep`,
                    children: `❯`
                }), f[e]]
            }), (0, v.jsx)(`span`, {
                className: `wi-grow`,
                style: {
                    flex: 1
                }
            }), (0, v.jsx)(`button`, {
                type: `button`,
                className: `wi-explore`,
                onClick: a,
                children: `⬇ Export as report`
            })]
        }), (0, v.jsxs)(`div`, {
            className: `wi-l2-h`,
            children: [(0, v.jsx)(`h2`, {
                children: m.title
            }), (0, v.jsx)(`span`, {
                className: `ls`,
                children: n
            })]
        }), (0, v.jsx)(`div`, {
            style: {
                display: `flex`,
                gap: 12,
                flexWrap: `wrap`,
                marginBottom: 16
            },
            children: m.kpis.map(e => (0, v.jsxs)(`div`, {
                className: `wi-ans-stat`,
                children: [(0, v.jsx)(`div`, {
                    className: `sl`,
                    children: e[0]
                }), (0, v.jsx)(`div`, {
                    className: `sv ${e[2]}`,
                    children: e[1]
                })]
            }, e[0]))
        }), (0, v.jsx)(`div`, {
            className: `wi-g2`,
            children: h.map((e, t) => (0, v.jsxs)(`div`, {
                className: `wi-card`,
                children: [(0, v.jsxs)(`div`, {
                    className: `wi-card-h`,
                    children: [(0, v.jsx)(`h3`, {
                        children: e.t
                    }), e.s ? (0, v.jsx)(`span`, {
                        className: `wi-csub`,
                        children: e.s
                    }) : null]
                }), (0, v.jsx)(`div`, {
                    className: `wi-cb`,
                    children: (0, v.jsx)(u, {
                        id: e.id,
                        height: t === 0 ? 230 : 200,
                        option: e.build(r)
                    })
                })]
            }, e.id))
        }), g.length ? (0, v.jsx)(`div`, {
            className: `wi-g3`,
            style: {
                marginTop: 16
            },
            children: g.map(e => (0, v.jsxs)(`div`, {
                className: `wi-card`,
                children: [(0, v.jsxs)(`div`, {
                    className: `wi-card-h`,
                    children: [(0, v.jsx)(`h3`, {
                        children: e.t
                    }), e.s ? (0, v.jsx)(`span`, {
                        className: `wi-csub`,
                        children: e.s
                    }) : null]
                }), (0, v.jsx)(`div`, {
                    className: `wi-cb`,
                    children: (0, v.jsx)(u, {
                        id: e.id,
                        height: 200,
                        option: e.build(r)
                    })
                })]
            }, e.id))
        }) : null, (0, v.jsx)(b, {
            table: m.table,
            onRow: o
        })]
    })
}
export {
    x as t
};