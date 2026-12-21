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
} from "./OrgLocaleProvider-DNA7X0rP.js";
import {
    n as i
} from "./Toast-3fL0CG5X.js";
import "./ui-DNbO7hJK.js";
import {
    H as a,
    I as o,
    R as s,
    _ as c,
    j as l,
    s as u,
    x as d,
    y as f,
    z as p
} from "./constants-DGegSzAF.js";
import {
    i as m,
    l as h,
    u as g
} from "./atoms-DRm8jihV.js";
import {
    S as _,
    r as v
} from "./mutations-BU570E9L.js";
import {
    t as y
} from "./format-Di0JtVRW.js";
var b = e(t(), 1),
    x = n(),
    S = (e, t) => e == null ? `—` : t(Number(e)),
    C = e => `${Math.round(e)}%`;

function w() {
    let {
        atsL: e
    } = y(), {
        currencySymbol: t
    } = r(), n = t => S(t, e), {
        data: w
    } = u(), {
        data: E
    } = l(), {
        data: D
    } = s(), {
        data: O
    } = o(), {
        data: k
    } = a(), {
        data: ee
    } = d(), {
        data: te
    } = f(), {
        data: A
    } = c(), {
        data: j
    } = p(), {
        toast: M
    } = i(), N = v(), P = _(), [F, I] = (0, b.useState)(``), [L, R] = (0, b.useState)(``), [z, B] = (0, b.useState)(null), V = te ? ? {}, H = V.reasons ? ? [], U = Math.max(1, ...H.map(e => e.count)), W = A ? ? {}, G = W.sources ? ? [], K = j ? ? [], q = () => {
        let e = Number(L);
        if (!F.trim() || !Number.isFinite(e) || e <= 0) {
            M({
                variant: `info`,
                title: `Enter a source and a positive amount`
            });
            return
        }
        let t = !!z,
            n = () => N.mutate({
                source: F.trim(),
                amount: e
            }, {
                onSuccess: () => {
                    I(``), R(``), B(null), M({
                        variant: `success`,
                        title: t ? `Spend updated` : `Spend recorded`
                    })
                },
                onError: e => {
                    B(null), M({
                        variant: `error`,
                        title: e instanceof Error ? e.message : `Could not record spend — retry to re-add`
                    })
                }
            });
        z ? P.mutate(z, {
            onSuccess: n,
            onError: () => M({
                variant: `error`,
                title: `Could not update spend`
            })
        }) : n()
    }, J = w ? ? {}, Y = E ? .funnel ? ? [], X = D ? .sources ? ? [], Z = O ? .recruiters ? ? [], Q = k ? .byRole ? ? [], ne = k ? .overallAvgDays ? ? 0, $ = ee ? ? {}, re = Y[0] ? .count ? ? 0, ie = Math.max(1, ...X.map(e => e.total)), ae = Math.max(1, ...Q.map(e => e.avgDays)), oe = $.totalInterviews ? $.reschedules / $.totalInterviews * 100 : 0;
    return (0, x.jsxs)(`div`, {
        className: `atsx-body`,
        children: [(0, x.jsxs)(`div`, {
            className: `atsx-kpis`,
            style: {
                gridTemplateColumns: `repeat(6,1fr)`
            },
            children: [(0, x.jsx)(g, {
                ic: `🎯`,
                val: C(J.hireRate ? ? 0),
                lbl: `Hire Rate`,
                tone: `green`
            }), (0, x.jsx)(g, {
                ic: `📈`,
                val: C(J.offerAcceptanceRate ? ? 0),
                lbl: `Offer Accept`,
                tone: `green`
            }), (0, x.jsx)(g, {
                ic: `⏱️`,
                val: `${ne}d`,
                lbl: `Avg Time-to-Hire`,
                tone: `blue`
            }), (0, x.jsx)(g, {
                ic: `✅`,
                val: J.hired ? ? 0,
                lbl: `Total Hired`,
                tone: `green`
            }), (0, x.jsx)(g, {
                ic: `🗣️`,
                val: $.completed ? ? J.interviewsCompleted ? ? 0,
                lbl: `Interviews Done`,
                tone: `blue`
            }), (0, x.jsx)(g, {
                ic: `📨`,
                val: J.offersSent ? ? 0,
                lbl: `Offers Sent`,
                tone: `accent`
            })]
        }), (0, x.jsxs)(`div`, {
            className: `atsx-kpis`,
            style: {
                gridTemplateColumns: `repeat(3,1fr)`
            },
            children: [(0, x.jsx)(g, {
                ic: `🚫`,
                val: C($.noShowRate ? ? 0),
                lbl: `Interview no-show`,
                tone: `red`
            }), (0, x.jsx)(g, {
                ic: `🔁`,
                val: C(oe),
                lbl: `Reschedule rate`,
                tone: `amber`
            }), (0, x.jsx)(g, {
                ic: `✅`,
                val: C($.passRate ? ? 0),
                lbl: `Interview pass rate`,
                tone: `green`
            })]
        }), (0, x.jsxs)(`div`, {
            className: `atsx-grid2`,
            children: [(0, x.jsxs)(`div`, {
                className: `atsx-card`,
                children: [(0, x.jsx)(`div`, {
                    className: `atsx-card-h`,
                    children: (0, x.jsx)(`div`, {
                        className: `atsx-card-t`,
                        children: `Pipeline Conversion`
                    })
                }), Y.length === 0 ? (0, x.jsx)(T, {}) : Y.map((e, t) => (0, x.jsx)(h, {
                    stage: e.stage,
                    count: e.count,
                    max: re,
                    conv: t === 0 ? null : Math.round(e.conversionRate)
                }, e.stage))]
            }), (0, x.jsxs)(`div`, {
                className: `atsx-card`,
                children: [(0, x.jsx)(`div`, {
                    className: `atsx-card-h`,
                    children: (0, x.jsx)(`div`, {
                        className: `atsx-card-t`,
                        children: `Source Effectiveness`
                    })
                }), X.length === 0 ? (0, x.jsx)(T, {}) : X.map(e => (0, x.jsx)(m, {
                    label: e.source,
                    pct: Math.round(e.total / ie * 100),
                    val: `${e.total} · ${Math.round(e.conversionRate)}% hire`
                }, e.source))]
            })]
        }), (0, x.jsxs)(`div`, {
            className: `atsx-grid2`,
            children: [(0, x.jsxs)(`div`, {
                className: `atsx-card`,
                children: [(0, x.jsx)(`div`, {
                    className: `atsx-card-h`,
                    children: (0, x.jsx)(`div`, {
                        className: `atsx-card-t`,
                        children: `Time to Hire by Role`
                    })
                }), Q.length === 0 ? (0, x.jsx)(T, {}) : Q.map(e => (0, x.jsx)(m, {
                    label: e.role,
                    pct: Math.round(e.avgDays / ae * 100),
                    val: `${e.avgDays}d`
                }, e.role))]
            }), (0, x.jsxs)(`div`, {
                className: `atsx-card`,
                children: [(0, x.jsx)(`div`, {
                    className: `atsx-card-h`,
                    children: (0, x.jsx)(`div`, {
                        className: `atsx-card-t`,
                        children: `Recruiter Performance`
                    })
                }), (0, x.jsx)(`div`, {
                    className: `atsx-tbl-wrap`,
                    children: (0, x.jsxs)(`table`, {
                        className: `atsx-tbl`,
                        children: [(0, x.jsx)(`thead`, {
                            children: (0, x.jsxs)(`tr`, {
                                children: [(0, x.jsx)(`th`, {
                                    children: `Recruiter`
                                }), (0, x.jsx)(`th`, {
                                    children: `Candidates`
                                }), (0, x.jsx)(`th`, {
                                    children: `Hired`
                                }), (0, x.jsx)(`th`, {
                                    children: `Hire rate`
                                })]
                            })
                        }), (0, x.jsx)(`tbody`, {
                            children: Z.length === 0 ? (0, x.jsx)(`tr`, {
                                children: (0, x.jsx)(`td`, {
                                    colSpan: 4,
                                    style: {
                                        textAlign: `center`,
                                        color: `var(--ink-muted)`,
                                        padding: `18px 0`
                                    },
                                    children: `No recruiter activity yet.`
                                })
                            }) : Z.map(e => (0, x.jsxs)(`tr`, {
                                children: [(0, x.jsx)(`td`, {
                                    children: e.name || `Employee ${e.employeeId??`—`}`
                                }), (0, x.jsx)(`td`, {
                                    children: e.total
                                }), (0, x.jsx)(`td`, {
                                    children: e.hired
                                }), (0, x.jsx)(`td`, {
                                    children: C(e.hireRate)
                                })]
                            }, e.employeeId ? ? e.name))
                        })]
                    })
                })]
            })]
        }), (0, x.jsxs)(`div`, {
            className: `atsx-grid2`,
            children: [(0, x.jsxs)(`div`, {
                className: `atsx-card`,
                children: [(0, x.jsx)(`div`, {
                    className: `atsx-card-h`,
                    children: (0, x.jsxs)(`div`, {
                        className: `atsx-card-t`,
                        children: [`Offer decline reasons `, (0, x.jsxs)(`small`, {
                            children: [V.totalDeclined ? ? 0, ` declined offers`]
                        })]
                    })
                }), H.length === 0 ? (0, x.jsx)(T, {}) : (0, x.jsxs)(x.Fragment, {
                    children: [H.map(e => (0, x.jsx)(m, {
                        label: e.label,
                        pct: Math.round(e.count / U * 100),
                        val: String(e.count)
                    }, e.reason)), V.topReason ? (0, x.jsxs)(`div`, {
                        style: {
                            fontSize: 11.5,
                            color: `var(--ink-muted)`,
                            marginTop: 6
                        },
                        children: [V.topReason, ` is the top decline driver — revisit that lever.`]
                    }) : null]
                })]
            }), (0, x.jsxs)(`div`, {
                className: `atsx-card`,
                children: [(0, x.jsx)(`div`, {
                    className: `atsx-card-h`,
                    children: (0, x.jsxs)(`div`, {
                        className: `atsx-card-t`,
                        children: [`Cost per hire by source `, (0, x.jsxs)(`small`, {
                            children: [`overall `, n(W.overallCostPerHire)]
                        })]
                    })
                }), (0, x.jsx)(`div`, {
                    className: `atsx-tbl-wrap`,
                    children: (0, x.jsxs)(`table`, {
                        className: `atsx-tbl`,
                        children: [(0, x.jsx)(`thead`, {
                            children: (0, x.jsxs)(`tr`, {
                                children: [(0, x.jsx)(`th`, {
                                    children: `Source`
                                }), (0, x.jsx)(`th`, {
                                    children: `Hires`
                                }), (0, x.jsx)(`th`, {
                                    children: `Spend`
                                }), (0, x.jsx)(`th`, {
                                    children: `Cost / hire`
                                }), (0, x.jsx)(`th`, {})]
                            })
                        }), (0, x.jsx)(`tbody`, {
                            children: G.length === 0 ? (0, x.jsx)(`tr`, {
                                children: (0, x.jsx)(`td`, {
                                    colSpan: 5,
                                    style: {
                                        textAlign: `center`,
                                        color: `var(--ink-muted)`,
                                        padding: `14px 0`
                                    },
                                    children: `Record recruiting spend below to see cost per hire.`
                                })
                            }) : G.map(e => {
                                let t = K.find(t => t.source === e.source);
                                return (0, x.jsxs)(`tr`, {
                                    children: [(0, x.jsx)(`td`, {
                                        children: e.source
                                    }), (0, x.jsx)(`td`, {
                                        children: e.hires
                                    }), (0, x.jsx)(`td`, {
                                        children: n(e.spend)
                                    }), (0, x.jsx)(`td`, {
                                        children: e.costPerHire == null && e.hires === 0 ? (0, x.jsx)(`span`, {
                                            style: {
                                                color: `var(--ink-muted)`,
                                                fontSize: 12
                                            },
                                            children: `no hires yet`
                                        }) : (0, x.jsx)(`b`, {
                                            children: n(e.costPerHire)
                                        })
                                    }), (0, x.jsx)(`td`, {
                                        style: {
                                            display: `flex`,
                                            gap: 4
                                        },
                                        children: t ? (0, x.jsxs)(x.Fragment, {
                                            children: [(0, x.jsx)(`button`, {
                                                type: `button`,
                                                className: `btn bs bxs`,
                                                onClick: () => {
                                                    I(t.source), R(t.amount), B(t.id)
                                                },
                                                children: `✎`
                                            }), (0, x.jsx)(`button`, {
                                                type: `button`,
                                                className: `btn bs bxs`,
                                                onClick: () => P.mutate(t.id),
                                                children: `✕`
                                            })]
                                        }) : null
                                    })]
                                }, e.source)
                            })
                        })]
                    })
                }), (0, x.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 6,
                        flexWrap: `wrap`,
                        marginTop: 10
                    },
                    children: [(0, x.jsx)(`input`, {
                        className: `atsx-srch`,
                        style: {
                            flex: 1,
                            minWidth: 120
                        },
                        placeholder: `Source (e.g. Naukri)`,
                        value: F,
                        onChange: e => I(e.target.value)
                    }), (0, x.jsx)(`input`, {
                        className: `atsx-srch`,
                        style: {
                            width: 120
                        },
                        type: `number`,
                        min: `0`,
                        placeholder: `Spend ${t}`,
                        value: L,
                        onChange: e => R(e.target.value)
                    }), (0, x.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        disabled: N.isPending || P.isPending,
                        onClick: q,
                        children: z ? `✓ Update spend` : `＋ Add spend`
                    }), z ? (0, x.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: () => {
                            B(null), I(``), R(``)
                        },
                        children: `Cancel`
                    }) : null]
                })]
            })]
        })]
    })
}

function T() {
    return (0, x.jsx)(`div`, {
        style: {
            color: `var(--ink-muted)`,
            padding: `18px 4px`
        },
        children: `No data yet.`
    })
}
var E = () => (0, x.jsx)(w, {});
export {
    E as component
};