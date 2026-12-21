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
} from "./useQuery-DNYBQ5CA.js";
import {
    t as o
} from "./useMutation-BkznPyBG.js";
import {
    n as s
} from "./OrgLocaleProvider-DNA7X0rP.js";
import {
    n as c
} from "./Toast-3fL0CG5X.js";
import "./ui-DNbO7hJK.js";
import {
    a as l
} from "./flags-cTElMGO7.js";
import "./flags-NQsAO1qb.js";
import {
    d as u,
    f as d,
    h as f,
    m as p,
    o as m,
    r as h,
    s as g
} from "./schemas-0EXweDvc.js";
import {
    At as ee,
    Bt as _,
    Et as te,
    Gt as ne,
    Ht as re,
    Kt as ie,
    Ot as v,
    Ut as y,
    Vt as b,
    Wt as ae,
    jt as x,
    kt as S,
    li as oe,
    qt as se,
    zt as C
} from "./index-BxvwRR6o.js";
import {
    t as ce
} from "./WiL2Drill-CcWbWbBS.js";
var w = e(t(), 1),
    T = h([`wi-danger`, `wi-warn`, `wi-info`, `wi-violet`]),
    E = h([`summary`, `attrition`, `burnout`, `flight`, `cost`, `headcount`]),
    le = d({
        n: f(),
        c: u(),
        cost: u(),
        attr: u().optional()
    }),
    D = d({
        n: f(),
        c: u()
    }),
    O = d({
        id: u().optional(),
        n: f(),
        r: f(),
        av: u().int(),
        s: u(),
        d: f()
    }),
    k = u().nullable(),
    A = d({
        m: m(f()),
        headcount: m(u()),
        hires: m(k),
        exits: m(k),
        attrTotal: m(k),
        attrReg: m(k),
        depts: m(le),
        presence: m(k),
        overtime: m(k),
        heatDepts: m(f()),
        heatTenure: m(f()),
        heat: m(m(u())),
        ctc: m(k),
        locs: m(D),
        tenLbl: m(f()),
        tenCt: m(u()),
        divLvl: m(f()),
        divW: m(u()),
        divM: m(u()),
        enps: m(u()),
        flight: m(O)
    }),
    j = d({
        sev: T,
        ic: f(),
        t: f(),
        s: f(),
        d: f(),
        k: E
    }),
    M = d({
        l: f(),
        v: f(),
        c: h([`wi-up`, `wi-down`, `wi-flat`])
    }),
    N = d({
        q: f(),
        chart: f(),
        narr: f(),
        stats: m(M),
        follow: m(E),
        followText: m(f()).default([])
    }),
    P = d({
        headcount: u(),
        netYtd: u(),
        attritionAnnual: u(),
        flightHigh: u(),
        monthlyCostCr: u(),
        avgTenureYrs: u()
    }),
    F = d({
        scopedBy: d({
            department: f().nullable().optional(),
            location: f().nullable().optional(),
            grade: f().nullable().optional(),
            status: f().nullable().optional()
        }),
        exact: g(),
        series: d({
            m: m(f()),
            headcount: m(u()),
            attrTotal: m(k),
            ctc: m(k)
        }).nullable(),
        kpi: P.nullable()
    }),
    I = d({
        employee_id: u(),
        name: f(),
        employee_number: f().nullable().optional(),
        role_line: f(),
        department: f().nullable().optional(),
        location: f().nullable().optional(),
        score: u().nullable().optional(),
        band: f().nullable().optional(),
        drivers: m(f()),
        stats: m(d({
            k: f(),
            v: f()
        })),
        model_version: f().nullable().optional(),
        disclaimer: f().optional()
    }),
    L = d({
        company: d({
            name: f(),
            totalPeople: u()
        }),
        asOf: f(),
        series: A,
        kpi: P.optional(),
        dims: d({
            depts: m(f()),
            locs: m(f()),
            grades: m(f())
        }).optional(),
        signals: m(j),
        copilot: d({
            suggest: m(E),
            answers: p(E, N)
        })
    }),
    ue = class extends Error {
        status;
        constructor(e, t) {
            super(e), this.status = t
        }
    };
async function R() {
    let e = await fetch(`/kapi/v1/wi/cockpit/`, {
        credentials: `include`
    });
    if (!e.ok) throw new ue((await e.json().catch(() => null)) ? .error ? .message ? ? `Failed to fetch workforce intelligence cockpit`, e.status);
    let t = await e.json();
    return L.parse(t.data)
}

function de() {
    return a({
        queryKey: [`wi`, `overview`],
        queryFn: R,
        staleTime: 5 * 6e4,
        retry: (e, t) => !(t instanceof ue && t.status === 403) && e < 3
    })
}
var z = {
    dept: `department`,
    loc: `location`,
    grade: `grade`,
    status: `status`
};

function B(e) {
    let t = new URLSearchParams;
    return Object.keys(z).forEach(n => {
        e[n] && e[n] !== `all` && t.set(z[n], e[n])
    }), t.toString()
}
async function fe(e) {
    let t = await fetch(`/kapi/v1/wi/scope/?${e}`, {
        credentials: `include`
    });
    if (!t.ok) throw Error(`Failed to fetch workforce intelligence scope`);
    let n = await t.json();
    return F.parse(n.data)
}

function pe(e) {
    let t = e ? B(e) : ``;
    return a({
        queryKey: [`wi`, `scope`, t],
        queryFn: () => fe(t),
        enabled: t.length > 0,
        staleTime: 5 * 6e4
    })
}
var V = d({
    q: f(),
    chart: f(),
    narr: f(),
    stats: m(d({
        l: f(),
        v: f(),
        c: h([`wi-up`, `wi-down`, `wi-flat`])
    })).default([]),
    follow: m(f()).default([]),
    followText: m(f()).default([]),
    source: f().optional(),
    mode: f().optional(),
    model: f().optional()
});

function me() {
    let e = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/);
    return e ? decodeURIComponent(e[1]) : ``
}
async function H({
    question: e,
    mode: t
}) {
    let n = await fetch(`/kapi/v1/wi/ask/`, {
        method: `POST`,
        credentials: `include`,
        headers: {
            "Content-Type": `application/json`,
            "X-CSRFToken": me()
        },
        body: JSON.stringify({
            question: e,
            mode: t
        })
    });
    if (!n.ok) throw Error(`Copilot request failed`);
    let r = await n.json();
    return V.parse(r.data)
}

function he() {
    return o({
        mutationFn: H
    })
}
var U = n(),
    W = {
        dept: [`Engineering`, `Sales`, `Support`, `Operations`, `Product`, `Finance`],
        des: [`Software Engineer`, `Senior Engineer`, `Engineering Manager`, `Product Manager`, `Designer`, `Account Executive`, `Sales Manager`, `HR Business Partner`, `Financial Analyst`, `Operations Lead`, `Director`],
        grade: [`L1`, `L2`, `L3`, `L4`, `L5`, `Manager`, `Director`],
        loc: [`Bengaluru`, `Mumbai`, `Delhi NCR`, `Pune`, `Remote`],
        status: [`Active`, `Probation`, `On notice`, `On long leave`]
    };

function ge(e) {
    return [{
        key: `dept`,
        id: `wiFDept`,
        allLabel: `All departments`,
        options: e ? .depts ? .length ? e.depts : W.dept
    }, {
        key: `grade`,
        id: `wiFGr`,
        allLabel: `All grades`,
        options: e ? .grades ? .length ? e.grades : W.grade
    }, {
        key: `loc`,
        id: `wiFLoc`,
        allLabel: `All locations`,
        options: e ? .locs ? .length ? e.locs : W.loc
    }, {
        key: `status`,
        id: `wiFSt`,
        allLabel: `Any status`,
        options: W.status
    }]
}

function _e({
    filters: e,
    scopeText: t,
    onSet: n,
    onClear: r,
    dims: i
}) {
    let a = ge(i);
    return (0, U.jsxs)(`div`, {
        className: `wi-filters`,
        children: [(0, U.jsx)(`svg`, {
            className: `fl-ic`,
            viewBox: `0 0 20 20`,
            fill: `none`,
            stroke: `currentColor`,
            strokeWidth: `1.8`,
            children: (0, U.jsx)(`path`, {
                d: `M3 5h14M6 10h8M9 15h2`
            })
        }), (0, U.jsx)(`b`, {
            children: `Filters`
        }), a.map(t => (0, U.jsx)(`span`, {
            className: `wi-fsel${e[t.key]===`all`?``:` act`}`,
            id: t.id,
            children: (0, U.jsxs)(`select`, {
                value: e[t.key],
                onChange: e => n(t.key, e.target.value),
                children: [(0, U.jsx)(`option`, {
                    value: `all`,
                    children: t.allLabel
                }), t.options.map(e => (0, U.jsx)(`option`, {
                    value: e,
                    children: e
                }, e))]
            })
        }, t.key)), (0, U.jsx)(`button`, {
            type: `button`,
            className: `wi-fclear`,
            onClick: r,
            children: `Clear`
        }), (0, U.jsxs)(`span`, {
            className: `wi-scope-tag`,
            id: `wiScopeTag`,
            children: [(0, U.jsx)(`i`, {}), t]
        })]
    })
}

function G({
    d: e,
    strokeWidth: t = 1.7
}) {
    return (0, U.jsx)(`svg`, {
        viewBox: `0 0 20 20`,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: t,
        children: e.split(`|`).map((e, t) => (0, U.jsx)(`path`, {
            d: e
        }, t))
    })
}

function ve({
    signals: e,
    onPick: t
}) {
    return (0, U.jsx)(`div`, {
        className: `wi-signals`,
        id: `wiSignals`,
        children: e.map(e => (0, U.jsxs)(`button`, {
            type: `button`,
            className: `wi-sig ${e.sev}`,
            onClick: () => t(e.k),
            children: [(0, U.jsx)(`div`, {
                className: `si`,
                children: (0, U.jsx)(G, {
                    d: e.ic
                })
            }), (0, U.jsxs)(`div`, {
                className: `st`,
                children: [(0, U.jsx)(`b`, {
                    children: e.t
                }), (0, U.jsx)(`span`, {
                    children: e.s
                })]
            }), (0, U.jsx)(`div`, {
                className: `sd`,
                children: e.d
            })]
        }, e.t))
    })
}

function ye({
    scope: e,
    series: t,
    onKpiClick: n
}) {
    let {
        formatMoneyCompact: r,
        formatNumber: i
    } = s();
    return (0, U.jsx)(`div`, {
        className: `wi-kpis`,
        id: `wiKpis`,
        children: ae(e, t, r, e => i(e, 0)).map((e, t) => (0, U.jsxs)(`div`, {
            className: `wi-kpi`,
            onClick: () => n(t),
            children: [(0, U.jsxs)(`div`, {
                className: `wi-lbl`,
                children: [(0, U.jsx)(`span`, {
                    className: `wi-ic`,
                    children: (0, U.jsx)(G, {
                        d: e.ic
                    })
                }), e.l]
            }), (0, U.jsxs)(`div`, {
                className: `wi-val`,
                children: [e.v, e.s ? (0, U.jsxs)(`small`, {
                    children: [` `, e.s]
                }) : null]
            }), (0, U.jsxs)(`div`, {
                className: `wi-kfoot`,
                children: [(0, U.jsx)(`span`, {
                    className: `wi-tag ${e.cls}`,
                    children: e.t
                }), (0, U.jsx)(x, {
                    className: `wi-sl`,
                    height: 24,
                    option: S(e.sp, e.sc)
                })]
            })]
        }, e.l))
    })
}
var be = {
        wiHc: `headcount`,
        wiDept: `headcount`,
        wiLoc: `headcount`,
        wiTenure: `attrition`,
        wiAttr: `attrition`,
        wiHeat: `attrition`,
        wiPres: `wellbeing`,
        wiGauge: `wellbeing`,
        wiDiv: `headcount`,
        wiCost: `cost`,
        wiDonut: `cost`,
        wiEnps: `wellbeing`
    },
    K = () => (0, U.jsx)(`span`, {
        className: `wi-explore`,
        children: `Explore →`
    }),
    q = ({
        height: e,
        label: t
    }) => (0, U.jsxs)(`div`, {
        className: `wi-collecting`,
        style: {
            display: `flex`,
            flexDirection: `column`,
            alignItems: `center`,
            justifyContent: `center`,
            height: e,
            gap: 6,
            color: `var(--wsub)`,
            textAlign: `center`,
            padding: 16,
            border: `1px dashed var(--wbd, rgba(150,150,170,.25))`,
            borderRadius: 12
        },
        children: [(0, U.jsx)(`span`, {
            "aria-hidden": !0,
            style: {
                fontSize: 22,
                opacity: .55
            },
            children: `⏳`
        }), (0, U.jsx)(`strong`, {
            style: {
                fontSize: 13
            },
            children: `Still collecting`
        }), (0, U.jsx)(`span`, {
            style: {
                fontSize: 12,
                maxWidth: 220
            },
            children: t
        })]
    });

function xe({
    series: e
}) {
    let t = e.depts.reduce((e, t) => e + t.cost, 0) || 1;
    return (0, U.jsx)(`div`, {
        className: `wi-dl-inline`,
        id: `wiDonutLeg`,
        children: e.depts.map((e, n) => (0, U.jsxs)(`span`, {
            children: [(0, U.jsx)(`i`, {
                style: {
                    background: b[n]
                }
            }), e.n.replace(` & G&A`, ``), ` `, Math.round(e.cost / t * 100), `%`]
        }, e.n))
    })
}

function Se({
    series: e,
    scope: t,
    isNight: n,
    onExplore: r
}) {
    let {
        formatMoneyCompact: i
    } = s(), a = r => v(r, e, t, n, i), o = {
        heat: e.heat.length === 0,
        tenure: e.tenLbl.length === 0,
        gauge: !0,
        div: e.divLvl.length === 0,
        enps: e.enps.length === 0
    }, c = e.depts.some(e => e.cost > 0);
    return (0, U.jsxs)(`div`, {
        onClick: e => {
            let t = e.target.closest(`.wi-card`) ? .querySelector(`.wi-ec`),
                n = t && be[t.id];
            n && r(n)
        },
        children: [(0, U.jsxs)(`div`, {
            className: `wi-g2`,
            style: {
                marginTop: 16
            },
            children: [(0, U.jsxs)(`div`, {
                className: `wi-card`,
                children: [(0, U.jsxs)(`div`, {
                    className: `wi-card-h`,
                    children: [(0, U.jsx)(`h3`, {
                        children: `Headcount trajectory`
                    }), (0, U.jsx)(`span`, {
                        className: `wi-csub`,
                        children: `monthly · hiring vs exits`
                    }), (0, U.jsx)(`div`, {
                        className: `wi-right`,
                        children: (0, U.jsx)(K, {})
                    })]
                }), (0, U.jsxs)(`div`, {
                    className: `wi-cb`,
                    children: [(0, U.jsx)(x, {
                        id: `wiHc`,
                        height: 230,
                        option: a(`hc`)
                    }), (0, U.jsxs)(`div`, {
                        className: `wi-legend`,
                        children: [(0, U.jsxs)(`span`, {
                            children: [(0, U.jsx)(`i`, {
                                style: {
                                    background: `linear-gradient(90deg,#6E6BFF,#9A6BFF)`
                                }
                            }), `Headcount`]
                        }), (0, U.jsxs)(`span`, {
                            children: [(0, U.jsx)(`i`, {
                                style: {
                                    background: `#2FCB7E`
                                }
                            }), `Hires`]
                        }), (0, U.jsxs)(`span`, {
                            children: [(0, U.jsx)(`i`, {
                                style: {
                                    background: `#FF5C6C`
                                }
                            }), `Exits`]
                        })]
                    })]
                })]
            }), (0, U.jsxs)(`div`, {
                className: `wi-card`,
                children: [(0, U.jsxs)(`div`, {
                    className: `wi-card-h`,
                    children: [(0, U.jsx)(`h3`, {
                        children: `Headcount by department`
                    }), (0, U.jsx)(`span`, {
                        className: `wi-csub`,
                        children: `share of org`
                    }), (0, U.jsx)(`div`, {
                        className: `wi-right`,
                        children: (0, U.jsx)(K, {})
                    })]
                }), (0, U.jsx)(`div`, {
                    className: `wi-cb`,
                    children: (0, U.jsx)(x, {
                        id: `wiDept`,
                        height: 230,
                        option: a(`dept`)
                    })
                })]
            })]
        }), (0, U.jsxs)(`div`, {
            className: `wi-g2b`,
            style: {
                marginTop: 16
            },
            children: [(0, U.jsxs)(`div`, {
                className: `wi-card`,
                children: [(0, U.jsxs)(`div`, {
                    className: `wi-card-h`,
                    children: [(0, U.jsx)(`h3`, {
                        children: `Attrition rate`
                    }), (0, U.jsx)(`span`, {
                        className: `wi-csub`,
                        children: `annualized · total`
                    }), (0, U.jsx)(`div`, {
                        className: `wi-right`,
                        children: (0, U.jsx)(K, {})
                    })]
                }), (0, U.jsxs)(`div`, {
                    className: `wi-cb`,
                    children: [(0, U.jsx)(x, {
                        id: `wiAttr`,
                        height: 230,
                        option: a(`attr`)
                    }), (0, U.jsx)(`div`, {
                        className: `wi-legend`,
                        children: (0, U.jsxs)(`span`, {
                            children: [(0, U.jsx)(`i`, {
                                style: {
                                    background: `#FFB23E`
                                }
                            }), `Total`]
                        })
                    })]
                })]
            }), (0, U.jsxs)(`div`, {
                className: `wi-card`,
                children: [(0, U.jsxs)(`div`, {
                    className: `wi-card-h`,
                    children: [(0, U.jsx)(`h3`, {
                        children: `Risk heatmap`
                    }), (0, U.jsx)(`span`, {
                        className: `wi-csub`,
                        children: `department × tenure · % at-risk`
                    })]
                }), (0, U.jsx)(`div`, {
                    className: `wi-cb`,
                    children: o.heat ? (0, U.jsx)(q, {
                        height: 230,
                        label: `Dept × tenure risk grid arrives once flight-risk has run across the org.`
                    }) : (0, U.jsx)(x, {
                        id: `wiHeat`,
                        height: 230,
                        option: a(`heat`)
                    })
                })]
            })]
        }), (0, U.jsxs)(`div`, {
            className: `wi-g3`,
            children: [(0, U.jsxs)(`div`, {
                className: `wi-card`,
                children: [(0, U.jsxs)(`div`, {
                    className: `wi-card-h`,
                    children: [(0, U.jsx)(`h3`, {
                        children: `By location`
                    }), (0, U.jsx)(`span`, {
                        className: `wi-csub`,
                        children: `headcount`
                    }), (0, U.jsx)(`div`, {
                        className: `wi-right`,
                        children: (0, U.jsx)(K, {})
                    })]
                }), (0, U.jsx)(`div`, {
                    className: `wi-cb`,
                    children: (0, U.jsx)(x, {
                        id: `wiLoc`,
                        height: 206,
                        option: a(`loc`)
                    })
                })]
            }), (0, U.jsxs)(`div`, {
                className: `wi-card`,
                children: [(0, U.jsxs)(`div`, {
                    className: `wi-card-h`,
                    children: [(0, U.jsx)(`h3`, {
                        children: `Tenure distribution`
                    }), (0, U.jsx)(`span`, {
                        className: `wi-csub`,
                        children: `people by tenure`
                    })]
                }), (0, U.jsx)(`div`, {
                    className: `wi-cb`,
                    children: o.tenure ? (0, U.jsx)(q, {
                        height: 206,
                        label: `Tenure-band distribution is a fast-follow metric.`
                    }) : (0, U.jsx)(x, {
                        id: `wiTenure`,
                        height: 206,
                        option: a(`tenure`)
                    })
                })]
            }), (0, U.jsxs)(`div`, {
                className: `wi-card`,
                children: [(0, U.jsxs)(`div`, {
                    className: `wi-card-h`,
                    children: [(0, U.jsx)(`h3`, {
                        children: `Cost distribution`
                    }), (0, U.jsx)(`span`, {
                        className: `wi-csub`,
                        children: `by department`
                    }), (0, U.jsx)(`div`, {
                        className: `wi-right`,
                        children: (0, U.jsx)(K, {})
                    })]
                }), c ? (0, U.jsxs)(U.Fragment, {
                    children: [(0, U.jsx)(`div`, {
                        className: `wi-cb`,
                        children: (0, U.jsx)(x, {
                            id: `wiDonut`,
                            height: 166,
                            option: a(`donut`)
                        })
                    }), (0, U.jsx)(xe, {
                        series: e
                    })]
                }) : (0, U.jsx)(`div`, {
                    className: `wi-cb`,
                    children: (0, U.jsx)(q, {
                        height: 206,
                        label: `Cost by department needs finance access + a completed payroll run.`
                    })
                })]
            })]
        }), (0, U.jsxs)(`div`, {
            className: `wi-g2`,
            style: {
                marginTop: 16
            },
            children: [(0, U.jsxs)(`div`, {
                className: `wi-card`,
                children: [(0, U.jsxs)(`div`, {
                    className: `wi-card-h`,
                    children: [(0, U.jsx)(`h3`, {
                        children: `Presence`
                    }), (0, U.jsx)(`span`, {
                        className: `wi-csub`,
                        children: `% present · monthly`
                    }), (0, U.jsx)(`div`, {
                        className: `wi-right`,
                        children: (0, U.jsx)(K, {})
                    })]
                }), (0, U.jsxs)(`div`, {
                    className: `wi-cb`,
                    children: [(0, U.jsx)(x, {
                        id: `wiPres`,
                        height: 230,
                        option: a(`pres`)
                    }), (0, U.jsx)(`div`, {
                        className: `wi-legend`,
                        children: (0, U.jsxs)(`span`, {
                            children: [(0, U.jsx)(`i`, {
                                style: {
                                    background: `#34D9C6`
                                }
                            }), `Presence %`]
                        })
                    })]
                })]
            }), (0, U.jsxs)(`div`, {
                className: `wi-card`,
                children: [(0, U.jsxs)(`div`, {
                    className: `wi-card-h`,
                    children: [(0, U.jsx)(`h3`, {
                        children: `Cost to company`
                    }), (0, U.jsx)(`span`, {
                        className: `wi-csub`,
                        children: `monthly CTC`
                    }), (0, U.jsx)(`div`, {
                        className: `wi-right`,
                        children: (0, U.jsx)(K, {})
                    })]
                }), e.ctc.length ? (0, U.jsxs)(`div`, {
                    className: `wi-cb`,
                    children: [(0, U.jsx)(x, {
                        id: `wiCost`,
                        height: 230,
                        option: a(`cost`)
                    }), (0, U.jsx)(`div`, {
                        className: `wi-legend`,
                        children: (0, U.jsxs)(`span`, {
                            children: [(0, U.jsx)(`i`, {
                                style: {
                                    background: `linear-gradient(90deg,#6E6BFF,#9A6BFF)`
                                }
                            }), `Monthly CTC`]
                        })
                    })]
                }) : (0, U.jsx)(`div`, {
                    className: `wi-cb`,
                    children: (0, U.jsx)(q, {
                        height: 230,
                        label: `Payroll cost is visible to finance/admin roles.`
                    })
                })]
            })]
        }), (0, U.jsxs)(`div`, {
            className: `wi-g2`,
            style: {
                marginTop: 16
            },
            children: [(0, U.jsxs)(`div`, {
                className: `wi-card`,
                children: [(0, U.jsxs)(`div`, {
                    className: `wi-card-h`,
                    children: [(0, U.jsx)(`h3`, {
                        children: `Wellbeing signals`
                    }), (0, U.jsx)(`span`, {
                        className: `wi-csub`,
                        children: `leave health & balance`
                    })]
                }), (0, U.jsx)(`div`, {
                    className: `wi-cb`,
                    children: o.gauge ? (0, U.jsx)(q, {
                        height: 220,
                        label: `Wellbeing index (overtime + leave + weekend load) is a planned iteration.`
                    }) : (0, U.jsx)(x, {
                        id: `wiGauge`,
                        height: 220,
                        option: a(`gauge`)
                    })
                })]
            }), (0, U.jsxs)(`div`, {
                className: `wi-card`,
                children: [(0, U.jsxs)(`div`, {
                    className: `wi-card-h`,
                    children: [(0, U.jsx)(`h3`, {
                        children: `Diversity by level`
                    }), (0, U.jsx)(`span`, {
                        className: `wi-csub`,
                        children: `gender mix across levels`
                    })]
                }), (0, U.jsx)(`div`, {
                    className: `wi-cb`,
                    children: o.div ? (0, U.jsx)(q, {
                        height: 188,
                        label: `Gender-by-grade distribution is a fast-follow metric.`
                    }) : (0, U.jsx)(x, {
                        id: `wiDiv`,
                        height: 188,
                        option: a(`div`)
                    })
                })]
            })]
        }), (0, U.jsxs)(`div`, {
            className: `wi-card`,
            style: {
                marginTop: 16
            },
            children: [(0, U.jsxs)(`div`, {
                className: `wi-card-h`,
                children: [(0, U.jsx)(`h3`, {
                    children: `Engagement (eNPS)`
                }), (0, U.jsx)(`span`, {
                    className: `wi-csub`,
                    children: `monthly · employee net promoter score`
                })]
            }), (0, U.jsx)(`div`, {
                className: `wi-cb`,
                children: o.enps ? (0, U.jsx)(q, {
                    height: 200,
                    label: `eNPS comes from PeopleXP (separate product) — integration is deferred.`
                }) : (0, U.jsx)(x, {
                    id: `wiEnps`,
                    height: 200,
                    option: a(`enps`)
                })
            })]
        })]
    })
}
var Ce = {
    att: `M3 4h14v13H3z|M3 8h14|M7 2v4M13 2v4`,
    lv: `M4 5h12v3a2 2 0 000 4v3H4v-3a2 2 0 000-4z`,
    pay: `M3 6h14v10H3z|M3 6l2-3h9l2 3M14 11h.01`,
    exp: `M6 2h8v16l-2-1.4L10 18l-2-1.4L6 18z|M8.5 6h3M8.5 9h3`,
    dir: `M10 6a2.6 2.6 0 100 5.2A2.6 2.6 0 0010 6z|M4 17c0-2.8 2.7-5 6-5s6 2.2 6 5`,
    dash: `M2 11l8-9 8 9v7a1 1 0 01-1 1h-4v-5H7v5H3a1 1 0 01-1-1z`
};

function we(e, t, n = e => `₹${e}`, r = e => String(e)) {
    let i = t ? .presence ? .reduce((e, t) => t ? ? e, null) ? ? null,
        a = e ? .monthlyCostCr,
        o = e ? .headcount,
        s = e ? .netYtd,
        c = e ? .flightHigh;
    return [{
        ic: `att`,
        name: `Attendance`,
        metric: i == null ? `Attendance, shifts & regularization` : `Avg presence <b>${i}%</b> · attendance, shifts & regularization`,
        nav: `attendance2`,
        dd: `wellbeing`
    }, {
        ic: `lv`,
        name: `Leave`,
        metric: c == null ? `Leave balances, approvals & policy` : `<b>${c}</b> high flight-risk flags · leave balances & approvals`,
        nav: `leave2`,
        dd: `wellbeing`
    }, {
        ic: `pay`,
        name: `Payroll`,
        metric: a ? `Monthly cost <b>${n(a*C)}</b>${o?` · <b>${r(o,0)}</b> on payroll`:``}` : `Salary, payslips & pay cycles`,
        nav: `payroll2`,
        dd: `cost`
    }, {
        ic: `exp`,
        name: `Expense`,
        metric: `Claims, approvals & reimbursements`,
        nav: `expense2`,
        dd: `cost`
    }, {
        ic: `dir`,
        name: `Directory`,
        metric: o == null ? `Employee master & org structure` : `<b>${r(o,0)}</b> active${s==null?``:` · <b>${s>=0?`+`:``}${s}</b> net YTD`}`,
        nav: `directory2`,
        dd: `headcount`
    }, {
        ic: `dash`,
        name: `Dashboard`,
        metric: `Org pulse, approvals & daily operations`,
        nav: `dashboard`,
        dd: null
    }]
}

function Te({
    onOpenModule: e,
    onDeepDive: t,
    live: n,
    series: r
}) {
    let {
        formatMoneyCompact: i,
        formatNumber: a
    } = s(), o = we(n, r, i, e => a(e, 0));
    return (0, U.jsxs)(U.Fragment, {
        children: [(0, U.jsxs)(`div`, {
            className: `wi-sec`,
            id: `wiHubSec`,
            children: [(0, U.jsx)(`span`, {
                className: `wi-dot`
            }), (0, U.jsx)(`h2`, {
                children: `Across your modules`
            }), (0, U.jsx)(`span`, {
                className: `wi-line`
            })]
        }), (0, U.jsx)(`div`, {
            className: `wi-hub-note`,
            children: `Workforce Intelligence unifies the analytics living across every Kredily module — jump into a module, or open the deep-dive here.`
        }), (0, U.jsx)(`div`, {
            className: `wi-modgrid`,
            id: `wiHub`,
            children: o.map(n => (0, U.jsxs)(`div`, {
                className: `wi-mod`,
                children: [(0, U.jsxs)(`div`, {
                    className: `wi-mod-top`,
                    children: [(0, U.jsx)(`div`, {
                        className: `wi-mod-ic`,
                        children: (0, U.jsx)(G, {
                            d: Ce[n.ic]
                        })
                    }), (0, U.jsx)(`b`, {
                        children: n.name
                    })]
                }), (0, U.jsx)(`div`, {
                    className: `wi-mod-metric`,
                    dangerouslySetInnerHTML: {
                        __html: n.metric
                    }
                }), (0, U.jsxs)(`div`, {
                    className: `wi-mod-foot`,
                    children: [(0, U.jsx)(`button`, {
                        type: `button`,
                        className: `wi-mod-open`,
                        onClick: () => e(n.nav),
                        children: `Open module →`
                    }), n.dd ? (0, U.jsx)(`button`, {
                        type: `button`,
                        className: `wi-mod-dd`,
                        onClick: () => t(n.dd, n.nav),
                        children: `WI deep-dive →`
                    }) : null]
                })]
            }, n.name))
        })]
    })
}
var Ee = e(i(), 1);

function J(e) {
    let t = 0;
    for (let n = 0; n < e.length; n++) t = t * 31 + e.charCodeAt(n) >>> 0;
    return t
}
var Y = [`Aarav`, `Diya`, `Vivaan`, `Ananya`, `Aditya`, `Isha`, `Kabir`, `Meera`, `Rohan`, `Sara`, `Arjun`, `Neha`, `Vikram`, `Aisha`, `Karan`, `Pooja`, `Rahul`, `Tara`, `Dev`, `Riya`, `Nikhil`, `Sneha`, `Yash`, `Kavya`],
    X = [`Sharma`, `Verma`, `Nair`, `Iyer`, `Khan`, `Mehta`, `Rao`, `Gupta`, `Joseph`, `Reddy`, `Bose`, `Menon`, `Kapoor`, `Das`, `Pillai`, `Sethi`, `Chopra`, `Bhat`, `Saxena`, `Malhotra`, `Pandey`, `Ghosh`, `Jain`, `Nanda`],
    De = [`Engineering`, `Sales`, `Support`, `Operations`, `Product`, `Finance`],
    Oe = [`Bengaluru`, `Mumbai`, `Delhi NCR`, `Pune`, `Remote`],
    ke = {
        Engineering: [`SDE-2`, `SDE-3`, `Engineering Manager`],
        Sales: [`Account Executive`, `Sr. Account Executive`, `Sales Manager`],
        Support: [`Support Engineer`, `Team Lead · Support`],
        Operations: [`Operations Analyst`, `Operations Lead`],
        Product: [`Product Manager`, `Designer`],
        Finance: [`Financial Analyst`, `Finance Manager`]
    },
    Ae = Array.from({
        length: 60
    }, (e, t) => {
        let n = `${Y[t%Y.length]} ${X[(t+Math.floor(t/X.length))%X.length]}`,
            r = De[t % De.length],
            i = `e${t}`,
            a = ke[r];
        return {
            id: i,
            name: n,
            dept: r,
            role: a[J(i) % a.length],
            loc: Oe[J(`${i}l`) % Oe.length],
            av: J(n) % 6,
            mgr: `${Y[t*3%Y.length]} ${X[t%X.length][0]}.`
        }
    });

function je(e) {
    let t = J(e.id),
        n = {
            Sales: 14,
            Support: 10,
            Engineering: 6
        }[e.dept] || 0;
    return Math.max(52, Math.min(98, 55 + t % 34 + n))
}
var Me = {
        "Rohan Mehta": {
            role: `Sr. Account Executive`,
            dept: `Sales`,
            loc: `Bengaluru`,
            score: 92,
            drivers: [`14 months since last promotion`, `Overtime up 28% this quarter`, `Total comp 11% below band median`],
            stats: {
                Tenure: `3.1 yrs`,
                "Last promotion": `14 mo ago`,
                Overtime: `29 h/wk`,
                "Leave used (90d)": `0 days`,
                "Comp ratio": `0.89`,
                Manager: `Priya S.`
            }
        },
        "Aisha Khan": {
            role: `SDE-3`,
            dept: `Engineering`,
            loc: `Bengaluru`,
            score: 88,
            drivers: [`No leave taken in 96 days`, `Averaging 31h overtime / week`, `Manager changed 2 months ago`],
            stats: {
                Tenure: `2.4 yrs`,
                "Last promotion": `19 mo ago`,
                Overtime: `31 h/wk`,
                "Leave used (90d)": `0 days`,
                "Comp ratio": `0.97`,
                Manager: `Karan M.`
            }
        },
        "Vikram Rao": {
            role: `Team Lead · Support`,
            dept: `Support`,
            loc: `Pune`,
            score: 81,
            drivers: [`Span of control of 14 reports`, `2 team members exited recently`, `On-call load in top decile`],
            stats: {
                Tenure: `4.2 yrs`,
                "Last promotion": `8 mo ago`,
                Overtime: `24 h/wk`,
                "Leave used (90d)": `2 days`,
                "Comp ratio": `1.02`,
                Manager: `Anita R.`
            }
        }
    },
    Z = [`Stalled promotion 9m+`, `Overtime ▲28%`, `Comp below band`, `Manager change`, `2 peers exited recently`, `Low recognition 6m`, `Quota miss 2 quarters`, `No leave taken 90d`, `Long commute · no WFH`, `Flat comp 2 cycles`];

function Ne(e) {
    let t = Me[e];
    if (t) return t;
    let n = Ae.find(t => t.name === e),
        r = J(e);
    return {
        role: n ? .role ? ? `Employee`,
        dept: n ? .dept ? ? `—`,
        loc: n ? .loc ? ? `—`,
        score: n ? je(n) : 60 + r % 30,
        drivers: [Z[r % Z.length], Z[(r >> 3) % Z.length], Z[(r >> 6) % Z.length]],
        stats: {
            Tenure: `${1+r%5}.${r%9} yrs`,
            "Last promotion": `${6+r%24} mo ago`,
            Overtime: `${15+r%18} h/wk`,
            "Leave used (90d)": `${r%6} days`,
            "Comp ratio": `0.${85+r%14}`,
            Manager: n ? .mgr ? ? `—`
        }
    }
}
async function Pe(e) {
    let t = await fetch(`/kapi/v1/wi/employees/${e}/detail/`, {
        credentials: `include`
    });
    if (!t.ok) throw Error(`Failed to fetch employee detail`);
    let n = await t.json();
    return I.parse(n.data)
}

function Fe(e) {
    return a({
        queryKey: [`wi`, `employee-detail`, e],
        queryFn: () => Pe(e),
        enabled: e != null,
        staleTime: 5 * 6e4
    })
}

function Ie({
    name: e,
    onClose: t,
    flight: n
}) {
    let [i, a] = (0, w.useState)(!1), o = r(), {
        toast: s
    } = c(), l = e ? n ? .find(t => t.n === e) : void 0, u = Fe(l ? .id ? ? null);
    if ((0, w.useEffect)(() => {
            if (!e) {
                a(!1);
                return
            }
            let n = requestAnimationFrame(() => a(!0)),
                r = e => {
                    e.key === `Escape` && t()
                };
            return document.addEventListener(`keydown`, r), () => {
                cancelAnimationFrame(n), document.removeEventListener(`keydown`, r)
            }
        }, [e, t]), !e) return null;
    let d = u.data,
        f = Ne(e),
        p = l ? .id != null && !d && u.isFetching,
        m = d ? .role_line ? ? (l ? l.r : `${f.role} · ${f.dept} · ${f.loc}`),
        h = d ? .score ? ? (l ? l.s : f.score),
        g = d ? .drivers ? .length ? d.drivers.slice(0, 4) : p ? [`Reading live signals…`] : l ? [l.d, ...f.drivers.filter(e => e !== l.d)].slice(0, 3) : f.drivers,
        ee = d ? .stats ? .length ? d.stats.map(e => [e.k, e.v]) : p ? [] : Object.entries(f.stats),
        _ = e.split(` `).map(e => e[0]).slice(0, 2).join(``);
    return (0, Ee.createPortal)((0, U.jsxs)(U.Fragment, {
        children: [(0, U.jsx)(`div`, {
            className: `wi-dw-ov${i?` open`:``}`,
            onClick: t
        }), (0, U.jsxs)(`div`, {
            className: `wi-dw${i?` open`:``}`,
            children: [(0, U.jsxs)(`div`, {
                className: `wi-dw-top`,
                children: [(0, U.jsx)(`div`, {
                    className: `wi-dw-av`,
                    children: _
                }), (0, U.jsxs)(`div`, {
                    children: [(0, U.jsx)(`h3`, {
                        children: e
                    }), (0, U.jsx)(`div`, {
                        className: `r`,
                        children: m
                    })]
                }), (0, U.jsx)(`button`, {
                    type: `button`,
                    className: `wi-dw-x`,
                    onClick: t,
                    children: `✕`
                })]
            }), (0, U.jsxs)(`div`, {
                className: `wi-dw-risk`,
                children: [(0, U.jsxs)(`div`, {
                    children: [(0, U.jsx)(`div`, {
                        className: `sc`,
                        children: h
                    }), (0, U.jsx)(`div`, {
                        className: `sl`,
                        children: `flight risk`
                    })]
                }), (0, U.jsx)(`div`, {
                    className: `meter`,
                    children: (0, U.jsx)(`i`, {
                        style: {
                            width: `${h}%`
                        }
                    })
                })]
            }), (0, U.jsx)(`div`, {
                className: `wi-dw-sec`,
                children: `Why flagged`
            }), g.map(e => (0, U.jsxs)(`div`, {
                className: `wi-dw-driver`,
                children: [(0, U.jsx)(`i`, {}), e]
            }, e)), (0, U.jsxs)(`div`, {
                className: `wi-dw-sec`,
                children: [`Key signals`, p ? ` …` : ``]
            }), p ? (0, U.jsx)(`div`, {
                className: `wi-dw-stats`,
                style: {
                    opacity: .6
                },
                children: (0, U.jsxs)(`div`, {
                    className: `wi-dw-stat`,
                    children: [(0, U.jsx)(`div`, {
                        className: `k`,
                        children: `Reading live signals…`
                    }), (0, U.jsx)(`div`, {
                        className: `v`,
                        children: `—`
                    })]
                })
            }) : (0, U.jsx)(`div`, {
                className: `wi-dw-stats`,
                children: ee.map(([e, t]) => (0, U.jsxs)(`div`, {
                    className: `wi-dw-stat`,
                    children: [(0, U.jsx)(`div`, {
                        className: `k`,
                        children: e
                    }), (0, U.jsx)(`div`, {
                        className: `v`,
                        children: t
                    })]
                }, e))
            }), (0, U.jsx)(`div`, {
                className: `wi-dw-sec`,
                children: `Recommended actions`
            }), (0, U.jsxs)(`div`, {
                className: `wi-dw-act`,
                children: [(0, U.jsx)(`button`, {
                    type: `button`,
                    onClick: () => s({
                        variant: `info`,
                        title: `Stay conversation scheduled`
                    }),
                    children: `＋ Schedule a stay conversation`
                }), (0, U.jsx)(`button`, {
                    type: `button`,
                    className: `ghost`,
                    onClick: () => s({
                        variant: `info`,
                        title: `Comp review requested`
                    }),
                    children: `Fast-track a compensation review`
                }), (0, U.jsx)(`button`, {
                    type: `button`,
                    className: `ghost`,
                    onClick: () => {
                        o({
                            to: `/directory`
                        }), t()
                    },
                    children: `Open profile in Directory →`
                })]
            })]
        })]
    }), document.body)
}

function Le(e) {
    let t = String(e ? ? ``);
    return typeof e == `string` && /^[=+\-@\t\r]/.test(t) && (t = `'${t}`), /[",\n\r]/.test(t) ? `"${t.replace(/"/g,`""`)}"` : t
}

function Q(...e) {
    return e.map(e => e.map(Le).join(`,`)).join(`
`)
}

function Re(e, t, n) {
    return [Q([`Workforce Intelligence — ${e}`], [`Exported ${new Date().toISOString().slice(0,10)}`], []), n ? Q([`KPI`, `Value`], [`Headcount`, n.headcount], [`Net growth YTD`, n.netYtd], [`Attrition annual %`, n.attritionAnnual], [`High flight-risk`, n.flightHigh], [`Monthly cost (Cr)`, n.monthlyCostCr], [`Avg tenure (yrs)`, n.avgTenureYrs], []) : ``, Q([`Month`, `Headcount`, `Hires`, `Exits`, `Attrition %`, `Cost (Cr)`, `Presence %`], ...t.m.map((e, n) => [e, t.headcount[n] ? ? ``, t.hires[n] ? ? ``, t.exits[n] ? ? ``, t.attrTotal[n] ? ? ``, t.ctc[n] ? ? ``, t.presence[n] ? ? ``]), []), Q([`Department`, `People`, `Cost (Cr)`, `Attrition %`], ...t.depts.map(e => [e.n, e.c, e.cost ? ? ``, e.attr ? ? ``]), []), Q([`Location`, `People`], ...t.locs.map(e => [e.n, e.c]))].filter(Boolean).join(`
`)
}

function ze(e, t) {
    let n = t.map(e => `<Row>${e.map(e=>{let t=typeof e==`number`,n=String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`);return`<Cell><Data ss:Type="${t?`Number`:`String`}">${n}</Data></Cell>`}).join(`
        `)}</Row>`).join(``);
    return `<Worksheet ss:Name="${e.replace(/[[\]:*?/\\]/g,` `).slice(0,31).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/"/g,`&quot;`)}"><Table>${n}</Table></Worksheet>`
}

function Be(e, t, n) {
    let r = [
            [`Month`, `Headcount`, `Hires`, `Exits`, `Attrition %`, `Cost (Cr)`, `Presence %`], ...t.m.map((e, n) => [e, t.headcount[n] ? ? ``, t.hires[n] ? ? ``, t.exits[n] ? ? ``, t.attrTotal[n] ? ? ``, t.ctc[n] ? ? ``, t.presence[n] ? ? ``])
        ],
        i = n ? [
            [`KPI`, `Value`],
            [`Headcount`, n.headcount],
            [`Net growth YTD`, n.netYtd],
            [`Attrition annual %`, n.attritionAnnual],
            [`High flight-risk`, n.flightHigh],
            [`Monthly cost (Cr)`, n.monthlyCostCr],
            [`Avg tenure (yrs)`, n.avgTenureYrs]
        ] : [
            [`KPI`, `Value`]
        ],
        a = [
            [`Department`, `People`, `Cost (Cr)`, `Attrition %`], ...t.depts.map(e => [e.n, e.c, e.cost ? ? ``, e.attr ? ? ``])
        ];
    return `<?xml version="1.0"?><?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
${ze(`WI ${e}`.slice(0,31),i)}${ze(`Monthly metrics`,r)}${ze(`Departments`,a)}
</Workbook>`
}

function Ve(e, t, n) {
    let r = URL.createObjectURL(new Blob([t], {
            type: n
        })),
        i = document.createElement(`a`);
    i.href = r, i.download = e, i.click(), URL.revokeObjectURL(r)
}

function $(e) {
    return String(e ? ? ``).replace(/&/g, `&amp;`).replace(/</g, `&lt;`).replace(/>/g, `&gt;`).replace(/"/g, `&quot;`)
}

function He(e, t, n, r) {
    let i = window.open(``, `_blank`, `width=900,height=700`);
    if (!i) return !1;
    let a = $(e),
        o = (n ? [
            [`Headcount`, n.headcount],
            [`Net growth YTD`, n.netYtd],
            [`Attrition (ann.)`, `${n.attritionAnnual}%`],
            [`High flight-risk`, n.flightHigh],
            [`Monthly cost`, r(Number(n.monthlyCostCr) * C)],
            [`Avg tenure`, `${n.avgTenureYrs} yrs`]
        ] : []).map(([e, t]) => `<div class="k"><span>${$(e)}</span><b>${$(t)}</b></div>`).join(``),
        s = t.m.map((e, n) => `<tr><td>${$(e)}</td><td>${$(t.headcount[n])}</td><td>${$(t.hires[n])}</td><td>${$(t.exits[n])}</td><td>${$(t.attrTotal[n])}</td><td>${$(t.ctc[n])}</td></tr>`).join(``),
        c = t.depts.map(e => `<tr><td>${$(e.n)}</td><td>${$(e.c)}</td><td>${$(e.cost)}</td><td>${$(e.attr)}</td></tr>`).join(``);
    return i.document.write(`<!doctype html><title>Workforce Intelligence — ${a}</title>
<style>body{font:13px/1.5 -apple-system,Segoe UI,sans-serif;margin:32px;color:#111}
h1{font-size:20px;margin:0 0 2px}p{color:#666;margin:0 0 18px}
.kpis{display:flex;gap:14px;flex-wrap:wrap;margin-bottom:22px}
.k{border:1px solid #ddd;border-radius:8px;padding:10px 14px;min-width:120px}
.k span{display:block;font-size:11px;color:#777}.k b{font-size:17px}
table{border-collapse:collapse;width:100%;margin-bottom:22px}h2{font-size:14px}
th,td{border:1px solid #ddd;padding:5px 9px;text-align:left;font-size:12px}th{background:#f6f6f8}</style>
<h1>Workforce Intelligence — ${a}</h1><p>Board report · ${new Date().toLocaleDateString()}</p>
<div class="kpis">${o}</div>
<h2>Monthly metrics</h2><table><tr><th>Month</th><th>Headcount</th><th>Hires</th><th>Exits</th><th>Attrition %</th><th>Cost (Cr)</th></tr>${s}</table>
<h2>Departments</h2><table><tr><th>Department</th><th>People</th><th>Cost (Cr)</th><th>Attrition %</th></tr>${c}</table>`), i.document.close(), i.focus(), i.print(), !0
}

function Ue({
    company: e,
    series: t,
    live: n,
    onReportsHub: r
}) {
    let {
        formatMoneyCompact: i
    } = s(), [a, o] = (0, w.useState)(!1), l = (0, w.useRef)(null), {
        toast: u
    } = c();
    (0, w.useEffect)(() => {
        if (!a) return;
        let e = e => {
            l.current && !l.current.contains(e.target) && o(!1)
        };
        return document.addEventListener(`click`, e), () => document.removeEventListener(`click`, e)
    }, [a]);
    let d = new Date().toISOString().slice(0, 10),
        f = r => {
            o(!1), r === `csv` ? (Ve(`wi-${d}.csv`, Re(e, t, n), `text/csv;charset=utf-8`), u({
                variant: `info`,
                title: `CSV downloaded`
            })) : r === `xlsx` ? (Ve(`wi-${d}.xls`, Be(e, t, n), `application/vnd.ms-excel`), u({
                variant: `info`,
                title: `Excel workbook downloaded`
            })) : u(r === `pdf` ? {
                variant: `info`,
                title: He(e, t, n, i) ? `Board deck ready — print or save as PDF` : `Allow pop-ups to generate the board deck`
            } : {
                variant: `info`,
                title: `Schedule request noted — monthly email delivery is coming soon.`
            })
        };
    return (0, U.jsxs)(`div`, {
        className: `wi-export${a?` open`:``}`,
        id: `wiExport`,
        ref: l,
        children: [(0, U.jsx)(`button`, {
            type: `button`,
            className: `btn bp bsm`,
            onClick: e => {
                e.stopPropagation(), o(e => !e)
            },
            children: `⬇ Export`
        }), (0, U.jsxs)(`div`, {
            className: `wi-export-menu`,
            children: [(0, U.jsx)(`h6`, {
                children: `Board-ready report`
            }), (0, U.jsxs)(`button`, {
                type: `button`,
                className: `wi-exi`,
                onClick: () => f(`pdf`),
                children: [(0, U.jsx)(`div`, {
                    className: `wi-ei`,
                    children: (0, U.jsxs)(`svg`, {
                        viewBox: `0 0 20 20`,
                        fill: `none`,
                        stroke: `currentColor`,
                        strokeWidth: `1.7`,
                        children: [(0, U.jsx)(`path`, {
                            d: `M6 2h6l4 4v12H6z`
                        }), (0, U.jsx)(`path`, {
                            d: `M12 2v4h4`
                        }), (0, U.jsx)(`path`, {
                            d: `M8.5 12h3M8.5 14.5h2`
                        })]
                    })
                }), (0, U.jsxs)(`div`, {
                    children: [(0, U.jsx)(`b`, {
                        children: `PDF board deck`
                    }), (0, U.jsx)(`span`, {
                        children: `Print-ready leadership report`
                    })]
                })]
            }), (0, U.jsxs)(`button`, {
                type: `button`,
                className: `wi-exi`,
                onClick: () => f(`xlsx`),
                children: [(0, U.jsx)(`div`, {
                    className: `wi-ei`,
                    children: (0, U.jsxs)(`svg`, {
                        viewBox: `0 0 20 20`,
                        fill: `none`,
                        stroke: `currentColor`,
                        strokeWidth: `1.7`,
                        children: [(0, U.jsx)(`rect`, {
                            x: `3`,
                            y: `3`,
                            width: `14`,
                            height: `14`,
                            rx: `2`
                        }), (0, U.jsx)(`path`, {
                            d: `M7 3v14M3 8h14`,
                            opacity: `.55`
                        })]
                    })
                }), (0, U.jsxs)(`div`, {
                    children: [(0, U.jsx)(`b`, {
                        children: `Excel workbook`
                    }), (0, U.jsx)(`span`, {
                        children: `KPIs + monthly metrics + departments`
                    })]
                })]
            }), (0, U.jsxs)(`button`, {
                type: `button`,
                className: `wi-exi`,
                onClick: () => f(`csv`),
                children: [(0, U.jsx)(`div`, {
                    className: `wi-ei`,
                    children: (0, U.jsxs)(`svg`, {
                        viewBox: `0 0 20 20`,
                        fill: `none`,
                        stroke: `currentColor`,
                        strokeWidth: `1.7`,
                        children: [(0, U.jsx)(`path`, {
                            d: `M6 2h6l4 4v12H6z`
                        }), (0, U.jsx)(`path`, {
                            d: `M9 11h2M9 14h4`
                        })]
                    })
                }), (0, U.jsxs)(`div`, {
                    children: [(0, U.jsx)(`b`, {
                        children: `CSV data`
                    }), (0, U.jsx)(`span`, {
                        children: `Flat export for analysis`
                    })]
                })]
            }), (0, U.jsx)(`h6`, {
                children: `Schedule`
            }), (0, U.jsxs)(`button`, {
                type: `button`,
                className: `wi-exi`,
                onClick: () => f(`schedule`),
                children: [(0, U.jsx)(`div`, {
                    className: `wi-ei`,
                    children: (0, U.jsxs)(`svg`, {
                        viewBox: `0 0 20 20`,
                        fill: `none`,
                        stroke: `currentColor`,
                        strokeWidth: `1.7`,
                        children: [(0, U.jsx)(`circle`, {
                            cx: `10`,
                            cy: `10`,
                            r: `7`
                        }), (0, U.jsx)(`path`, {
                            d: `M10 6v4l3 2`
                        })]
                    })
                }), (0, U.jsxs)(`div`, {
                    children: [(0, U.jsx)(`b`, {
                        children: `Email this monthly`
                    }), (0, U.jsx)(`span`, {
                        children: `Auto-send to leadership`
                    })]
                })]
            }), (0, U.jsx)(`h6`, {
                children: `More`
            }), (0, U.jsxs)(`button`, {
                type: `button`,
                className: `wi-exi`,
                onClick: () => {
                    o(!1), r()
                },
                children: [(0, U.jsx)(`div`, {
                    className: `wi-ei`,
                    children: (0, U.jsxs)(`svg`, {
                        viewBox: `0 0 20 20`,
                        fill: `none`,
                        stroke: `currentColor`,
                        strokeWidth: `1.7`,
                        children: [(0, U.jsx)(`rect`, {
                            x: `3`,
                            y: `3`,
                            width: `14`,
                            height: `14`,
                            rx: `2`
                        }), (0, U.jsx)(`path`, {
                            d: `M7 10h6M7 13h4M7 7h4`
                        })]
                    })
                }), (0, U.jsxs)(`div`, {
                    children: [(0, U.jsx)(`b`, {
                        children: `Reports hub →`
                    }), (0, U.jsx)(`span`, {
                        children: `Statutory & operational exports`
                    })]
                })]
            })]
        })]
    })
}
var We = 50;

function Ge(e) {
    return `wi.askHistory.v1.${e}`
}

function Ke(e) {
    try {
        let t = localStorage.getItem(Ge(e)),
            n = t ? JSON.parse(t) : [];
        return Array.isArray(n) ? n.filter(e => e && typeof e.q == `string`) : []
    } catch {
        return []
    }
}

function qe(e, t) {
    let n = [t, ...Ke(e).filter(e => e.q !== t.q)].slice(0, We);
    try {
        localStorage.setItem(Ge(e), JSON.stringify(n))
    } catch {}
    return n
}

function Je(e) {
    try {
        localStorage.removeItem(Ge(e))
    } catch {}
}

function Ye(e) {
    let t = Math.max(1, Math.round((Date.now() - e) / 1e3));
    if (t < 60) return `just now`;
    let n = Math.round(t / 60);
    if (n < 60) return `${n}m ago`;
    let r = Math.round(n / 60);
    return r < 24 ? `${r}h ago` : `${Math.round(r/24)}d ago`
}

function Xe({
    company: e,
    onAsk: t
}) {
    let [n, r] = (0, w.useState)(!1), [i, a] = (0, w.useState)([]), o = (0, w.useRef)(null);
    return (0, w.useEffect)(() => {
        n && a(Ke(e))
    }, [n, e]), (0, w.useEffect)(() => {
        if (!n) return;
        let e = e => {
            o.current && !o.current.contains(e.target) && r(!1)
        };
        return document.addEventListener(`click`, e), () => document.removeEventListener(`click`, e)
    }, [n]), (0, U.jsxs)(`div`, {
        className: `wi-export${n?` open`:``}`,
        id: `wiHistory`,
        ref: o,
        children: [(0, U.jsx)(`button`, {
            type: `button`,
            className: `btn bsm`,
            onClick: e => {
                e.stopPropagation(), r(e => !e)
            },
            children: `⟲ History`
        }), (0, U.jsxs)(`div`, {
            className: `wi-export-menu`,
            style: {
                maxHeight: 340,
                overflowY: `auto`,
                minWidth: 280
            },
            children: [(0, U.jsx)(`h6`, {
                children: `Recent questions`
            }), i.length === 0 && (0, U.jsx)(`div`, {
                className: `wi-foot-note`,
                style: {
                    padding: `6px 10px`
                },
                children: `No questions yet — ask the Copilot anything.`
            }), i.map(e => (0, U.jsx)(`button`, {
                type: `button`,
                className: `wi-exi`,
                title: e.narr.slice(0, 200),
                onClick: () => {
                    r(!1), t(e.q)
                },
                children: (0, U.jsxs)(`div`, {
                    style: {
                        minWidth: 0
                    },
                    children: [(0, U.jsx)(`b`, {
                        style: {
                            display: `block`,
                            whiteSpace: `nowrap`,
                            overflow: `hidden`,
                            textOverflow: `ellipsis`,
                            maxWidth: 230
                        },
                        children: e.q
                    }), (0, U.jsx)(`span`, {
                        children: Ye(e.ts)
                    })]
                })
            }, e.ts)), i.length > 0 && (0, U.jsxs)(U.Fragment, {
                children: [(0, U.jsx)(`h6`, {
                    children: `Manage`
                }), (0, U.jsx)(`button`, {
                    type: `button`,
                    className: `wi-exi`,
                    onClick: () => {
                        Je(e), a([])
                    },
                    children: (0, U.jsxs)(`div`, {
                        children: [(0, U.jsx)(`b`, {
                            children: `Clear history`
                        }), (0, U.jsx)(`span`, {
                            children: `Removes saved questions on this browser`
                        })]
                    })
                })]
            })]
        })]
    })
}
var Ze = [{
        r: `q`,
        label: `Quarter`
    }, {
        r: `ytd`,
        label: `YTD`
    }, {
        r: `12m`,
        label: `12 months`
    }],
    Qe = [`headcount`, `headcount`, `attrition`, `attrition`, `cost`, `attrition`],
    $e = {
        attendance2: `/attendance`,
        leave2: `/leave`,
        payroll2: `/payroll`,
        directory2: `/directory`,
        dashboard: `/dashboard`,
        expense2: `/expense`
    },
    et = {
        payroll2: {
            to: `/payroll/admin/wi`
        },
        attendance2: {
            to: `/attendance`,
            search: {
                tab: `intelligence`
            }
        },
        directory2: {
            to: `/directory`,
            search: {
                view: `intelligence`
            }
        },
        leave2: {
            to: `/leave`,
            search: {
                view: `intelligence`
            }
        },
        expense2: {
            to: `/expense`
        }
    };

function tt() {
    let {
        formatNumber: e
    } = s(), {
        data: t,
        isLoading: n,
        isError: i,
        error: a
    } = de(), o = se(), l = r(), {
        toast: u
    } = c(), [d, f] = (0, w.useState)(_), [p, m] = (0, w.useState)(`summary`), [h, g] = (0, w.useState)(`12m`), [v, b] = (0, w.useState)(null), [ae, x] = (0, w.useState)(null), S = he(), [oe, C] = (0, w.useState)(null), [T, E] = (0, w.useState)(`normal`), le = pe(y(d) ? d : null);
    if (i) return (0, U.jsx)(`div`, {
        className: `role-panel active`,
        id: `wi-cockpit`,
        children: (0, U.jsx)(`div`, {
            className: `wi-foot-note`,
            style: {
                marginTop: 80
            },
            children: a instanceof ue && a.status === 403 ? `Workforce Intelligence is available to leadership roles only. Contact your admin if you need access.` : `Couldn’t load workforce intelligence. Please retry.`
        })
    });
    if (n || !t) return (0, U.jsx)(`div`, {
        className: `role-panel active`,
        id: `wi-cockpit`,
        children: (0, U.jsx)(`div`, {
            className: `wi-foot-note`,
            style: {
                marginTop: 80
            },
            children: `Loading workforce intelligence…`
        })
    });
    let {
        company: D,
        series: O,
        signals: k,
        copilot: A
    } = t, j = t.kpi ? { ...t.kpi,
        depts: O.depts
    } : void 0, M = le.data, N = y(d) && M ? .exact === !0 && M.kpi != null, P = N && M.series != null ? { ...O,
        m: M.series.m,
        headcount: M.series.headcount,
        attrTotal: M.series.attrTotal,
        ctc: M.series.ctc
    } : O, F = N ? { ...M.kpi,
        depts: O.depts
    } : j, I = ne(d, F, N), L = ie(d, D.totalPeople, F, N, t => e(t, 0)), R = re(P, h), z = y(d) ? ` · ${L}` : ``, B = e => {
        C(null), m(e)
    }, fe = () => {
        C(null), m(`summary`)
    }, V = e => {
        let t = e.trim();
        t && (C({
            q: t,
            chart: `attr`,
            narr: `Thinking… reading your workforce signals across attendance, leave, payroll and exits.`,
            stats: [],
            follow: [],
            followText: []
        }), S.mutate({
            question: t,
            mode: T
        }, {
            onSuccess: e => {
                C(e), qe(D.name, {
                    q: t,
                    narr: e.narr,
                    ts: Date.now()
                })
            },
            onError: () => C({
                q: t,
                chart: `attr`,
                narr: `The copilot is temporarily unavailable — try a suggested question or open a chart below.`,
                stats: [],
                follow: [],
                followText: []
            })
        }))
    }, me = oe ? ? A.answers[p] ? ? A.answers.summary, H = oe != null || p !== `summary`, W = () => l({
        to: `/reports`
    });
    return (0, U.jsxs)(`div`, {
        className: `role-panel active${v?` wi-drilling`:``}`,
        id: `wi-cockpit`,
        children: [(0, U.jsxs)(`div`, {
            className: `wi-hdr`,
            children: [(0, U.jsx)(`h2`, {
                children: `Workforce Intelligence`
            }), (0, U.jsx)(`span`, {
                className: `wi-pill`,
                children: `AI`
            }), (0, U.jsxs)(`span`, {
                className: `wi-sub`,
                children: [D.name, ` · `, e(D.totalPeople, 0), ` people`]
            }), (0, U.jsx)(`span`, {
                className: `wi-grow`
            }), (0, U.jsx)(`div`, {
                className: `wi-seg`,
                id: `wiRange`,
                children: Ze.map(e => (0, U.jsx)(`button`, {
                    type: `button`,
                    className: h === e.r ? `on` : void 0,
                    onClick: () => {
                        g(e.r), u({
                            variant: `info`,
                            title: `Range: ${e.label}`
                        })
                    },
                    children: e.label
                }, e.r))
            }), (0, U.jsx)(Xe, {
                company: D.name,
                onAsk: V
            }), (0, U.jsx)(Ue, {
                company: D.name,
                series: P,
                live: F,
                onReportsHub: W
            })]
        }), v ? (0, U.jsx)(ce, {
            theme: v,
            scopeText: y(d) ? L : `Whole organization`,
            isNight: o,
            onBack: () => b(null),
            onExport: W,
            onRow: x,
            series: P,
            live: F
        }) : (0, U.jsxs)(U.Fragment, {
            children: [(0, U.jsxs)(`div`, {
                className: `wi-copilot${H?` has-answer`:``}`,
                children: [(0, U.jsx)(ee, {
                    suggest: A.suggest,
                    answers: A.answers,
                    onAskText: V,
                    onPick: B,
                    busy: S.isPending,
                    mode: T,
                    onMode: E,
                    compact: H,
                    onBack: H ? fe : void 0
                }), H && (0, U.jsx)(te, {
                    answer: me,
                    answers: A.answers,
                    series: O,
                    scope: I,
                    isNight: o,
                    scopeSuffix: z,
                    onPick: B,
                    onAsk: V,
                    onExport: W,
                    onRetention: e => u({
                        variant: `info`,
                        title: `Open retention plan · ${e}`
                    }),
                    onRow: x,
                    loading: S.isPending
                })]
            }), (0, U.jsx)(_e, {
                filters: d,
                scopeText: L,
                onSet: (t, n) => {
                    let r = { ...d,
                        [t]: n
                    };
                    f(r), u({
                        variant: `info`,
                        title: y(r) ? `Scoped to ${ie(r,D.totalPeople,F,!1,t=>e(t,0))}` : `Showing whole organization`
                    })
                },
                onClear: () => {
                    f(_), u({
                        variant: `info`,
                        title: `Showing whole organization`
                    })
                },
                dims: t.dims
            }), (0, U.jsxs)(`div`, {
                className: `wi-sec`,
                children: [(0, U.jsx)(`span`, {
                    className: `wi-dot`
                }), (0, U.jsx)(`h2`, {
                    children: `Signals we are watching`
                }), (0, U.jsx)(`span`, {
                    className: `wi-line`
                })]
            }), (0, U.jsx)(ve, {
                signals: k,
                onPick: B
            }), (0, U.jsx)(Te, {
                onOpenModule: e => {
                    let t = $e[e];
                    t ? l({
                        to: t
                    }) : u({
                        variant: `info`,
                        title: `Module coming soon`
                    })
                },
                onDeepDive: (e, t) => {
                    let n = et[t];
                    n ? l(n) : b(e)
                },
                live: j,
                series: O
            }), (0, U.jsxs)(`div`, {
                className: `wi-sec`,
                children: [(0, U.jsx)(`span`, {
                    className: `wi-dot`
                }), (0, U.jsx)(`h2`, {
                    children: `All analytics`
                }), (0, U.jsx)(`span`, {
                    className: `wi-line`
                })]
            }), (0, U.jsx)(ye, {
                scope: I,
                series: R,
                onKpiClick: e => b(Qe[e])
            }), (0, U.jsx)(Se, {
                series: R,
                scope: I,
                isNight: o,
                onExplore: b
            }), (0, U.jsx)(`div`, {
                className: `wi-foot-note`,
                children: `Workforce Intelligence · Liquid Glass v5 · ECharts · synthetic demo data — CHRO cockpit`
            })]
        }), (0, U.jsx)(Ie, {
            name: ae,
            onClose: () => x(null),
            flight: O.flight
        })]
    })
}
var nt = [{
        label: `Headcount`,
        value: `212`
    }, {
        label: `Attrition (12m)`,
        value: `11%`
    }, {
        label: `Avg tenure`,
        value: `2.8 yrs`
    }, {
        label: `Open roles`,
        value: `9`
    }],
    rt = [`Insight`, `Area`, `Trend`, `Impact`],
    it = [
        [`Attrition rising in Sales`, `People`, `Up`, `High`],
        [`Overtime above policy`, `Attendance`, `Up`, `Medium`],
        [`Leave balance liability`, `Payroll`, `Flat`, `Medium`],
        [`Hiring cycle time`, `Hiring`, `Down`, `Low`]
    ];

function at() {
    return (0, U.jsxs)(`div`, {
        id: `view-wi`,
        className: `view active`,
        style: {
            padding: 24
        },
        children: [(0, U.jsx)(`h2`, {
            style: {
                margin: `0 0 16px`
            },
            children: `Workforce Intelligence`
        }), (0, U.jsx)(`div`, {
            style: {
                display: `flex`,
                gap: 12,
                marginBottom: 20
            },
            children: nt.map(e => (0, U.jsxs)(`div`, {
                style: {
                    flex: 1,
                    padding: 16,
                    border: `1px solid #e5e7eb`,
                    borderRadius: 8
                },
                children: [(0, U.jsx)(`div`, {
                    style: {
                        fontSize: 24,
                        fontWeight: 600
                    },
                    children: e.value
                }), (0, U.jsx)(`div`, {
                    style: {
                        fontSize: 12,
                        opacity: .7
                    },
                    children: e.label
                })]
            }, e.label))
        }), (0, U.jsxs)(`table`, {
            style: {
                width: `100%`,
                borderCollapse: `collapse`
            },
            children: [(0, U.jsx)(`thead`, {
                children: (0, U.jsx)(`tr`, {
                    style: {
                        textAlign: `left`,
                        fontSize: 12,
                        opacity: .7
                    },
                    children: rt.map(e => (0, U.jsx)(`th`, {
                        children: e
                    }, e))
                })
            }), (0, U.jsx)(`tbody`, {
                children: it.map(e => (0, U.jsx)(`tr`, {
                    style: {
                        borderTop: `1px solid #e5e7eb`
                    },
                    children: e.map(e => (0, U.jsx)(`td`, {
                        style: {
                            padding: `10px 0`
                        },
                        children: e
                    }, e))
                }, e[0]))
            })]
        })]
    })
}

function ot() {
    return l(`wi.v2`) ? (0, U.jsx)(`div`, {
        id: `view-wi`,
        className: `view active`,
        children: (0, U.jsx)(oe, {
            feature: `wi`,
            preview: (0, U.jsx)(at, {}),
            children: (0, U.jsx)(tt, {})
        })
    }) : (window.location.href = `/legacy/wi`, null)
}
export {
    ot as component
};