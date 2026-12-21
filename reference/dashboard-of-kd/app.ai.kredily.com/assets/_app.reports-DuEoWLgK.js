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
} from "./useQuery-DNYBQ5CA.js";
import {
    f as a,
    h as o
} from "./useAuth-DkEkuI-s.js";
import {
    n as s
} from "./Toast-3fL0CG5X.js";
import "./ui-DNbO7hJK.js";
import {
    _ as c,
    d as l,
    f as u,
    h as d,
    m as f,
    o as p,
    r as m,
    s as h
} from "./schemas-0EXweDvc.js";
import {
    li as g
} from "./index-BxvwRR6o.js";
var _ = e(t(), 1),
    v = u({
        id: d(),
        name: d(),
        desc: d(),
        params: p(d()),
        formats: p(d()),
        plan: m([`pro`, `ent`]).nullable(),
        builder: h(),
        runnable: h(),
        bridge: h()
    }),
    y = u({
        categories: p(u({
            id: d(),
            name: d(),
            reports: p(v),
            link: d().optional()
        })),
        paramMeta: f(d(), d()),
        builderFields: p(u({
            key: d(),
            label: d()
        })).default([])
    }),
    b = u({
        id: l(),
        name: d()
    }),
    x = u({
        departments: p(b),
        locations: p(b)
    }),
    S = u({
        reportId: d(),
        reportName: d(),
        confidence: d()
    }),
    C = u({
        mode: m([`report`, `build`, `qa`]),
        reportId: d().nullable(),
        reportName: d().optional(),
        category: d().optional(),
        params: f(d(), l()).optional(),
        inferred: f(d(), h()).optional(),
        filters: f(d(), c()).optional(),
        confidence: m([`high`, `good`, `low`, `none`]),
        scopeLabel: d().optional(),
        alternatives: p(S)
    }),
    w = u({
        jobId: l().nullable(),
        status: d()
    }),
    T = u({
        status: m([`pending`, `ready`, `failed`]),
        url: d().optional(),
        format: d().optional()
    }),
    E = u({
        recent: p(u({
            jobId: l(),
            name: d(),
            format: d(),
            status: m([`pending`, `ready`, `failed`]).catch(`pending`),
            generatedAt: d().nullable(),
            url: d().optional()
        }))
    }),
    D = u({
        type: m([`up`, `down`, `info`, `warn`]).catch(`info`),
        text: d()
    }),
    O = u({
        kind: m([`wi_cockpit`, `note`]),
        wiLink: h(),
        module: d().optional(),
        insights: p(D).optional(),
        cockpit: c().optional()
    }),
    k = u({
        grounded: h(),
        sourceReportId: d().optional(),
        module: d().optional(),
        answer: d().optional(),
        result: c().optional()
    }),
    A = `/kapi/v1/reports`;

function j() {
    let e = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/);
    return e ? decodeURIComponent(e[1]) : ``
}
var M = class extends Error {
    status;
    code;
    body;
    constructor(e, t, n, r) {
        super(e), this.name = `ReportsApiError`, this.status = t, this.code = n, this.body = r
    }
};
async function N(e, t) {
    let n = await fetch(`${A}${e}`, {
            credentials: `include`,
            headers: {
                Accept: `application/json`
            }
        }),
        r = await n.json().catch(() => ({}));
    if (!n.ok) throw new M(r ? .error ? .message || `GET ${e} → ${n.status}`, n.status, r ? .error ? .code || `ERROR`, r);
    return t.parse(r.data)
}
async function P(e, t, n) {
    let r = await fetch(`${A}${e}`, {
            method: `POST`,
            credentials: `include`,
            headers: {
                "Content-Type": `application/json`,
                "X-CSRFToken": j(),
                Accept: `application/json`
            },
            body: t == null ? void 0 : JSON.stringify(t)
        }),
        i = await r.json().catch(() => ({}));
    if (!r.ok) throw new M(i ? .error ? .message || `POST ${e} → ${r.status}`, r.status, i ? .error ? .code || `ERROR`, i);
    return n ? n.parse(i.data) : i.data
}

function F() {
    return i({
        queryKey: [`reports`, `catalog`],
        queryFn: () => N(`/catalog/`, y),
        staleTime: 30 * 6e4
    })
}

function ee() {
    return i({
        queryKey: [`reports`, `filters`],
        queryFn: () => N(`/filters/`, x),
        staleTime: 5 * 6e4
    })
}

function te(e) {
    return P(`/resolve/`, {
        text: e
    }, C)
}

function ne(e, t) {
    return P(`/generate/`, {
        reportId: e,
        params: t
    }, w)
}

function I(e) {
    return N(`/generate/${e}/status/`, T)
}

function re() {
    return i({
        queryKey: [`reports`, `recent`],
        queryFn: () => N(`/recent/`, E),
        staleTime: 3e4
    })
}

function ie(e) {
    return N(`/insights/?reportId=${encodeURIComponent(e)}`, O)
}

function ae(e, t) {
    return P(`/ask/`, {
        reportId: e,
        question: t
    }, k)
}
var L = n(),
    R = {
        attendance: `M3 4h14v13H3z|M3 8h14|M7 2v4M13 2v4`,
        directory: `M6 2h6l4 4v12H6z|M12 2v4h4`,
        leave: `M4 5h12v3a2 2 0 000 4v3H4v-3a2 2 0 000-4z`,
        payroll: `M3 6h14v10H3z|M3 6l2-3h9l2 3M14 11h.01`,
        expense: `M6 2h8v16l-2-1.4L10 18l-2-1.4L6 18z|M8.5 6h3M8.5 9h3`,
        compliance: `M10 2l6 2.2v4.3c0 4-2.6 7.6-6 9.3-3.4-1.7-6-5.3-6-9.3V4.2z|M7.6 9.6l1.8 1.8 3.4-3.6`,
        wi: `M3 16V9m4 7V5m4 11v-4m4 4V7`,
        custom: `M10 4v12M4 10h12`
    },
    z = `M10 3l1.6 4.4L16 9l-4.4 1.6L10 15l-1.6-4.4L4 9l4.4-1.6z`,
    oe = `M10 4a6 6 0 100 12 6 6 0 000-12|M10 6.5V10l2.5 1.5`;

function B({
    d: e
}) {
    return (0, L.jsx)(`svg`, {
        viewBox: `0 0 20 20`,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.7`,
        children: e.split(`|`).map((e, t) => (0, L.jsx)(`path`, {
            d: e
        }, t))
    })
}
var se = {
    registers: `compliance`
};

function V(e) {
    return R[e ? se[e] ? ? e : `custom`] ? ? R.custom
}
var H = [`January`, `February`, `March`, `April`, `May`, `June`, `July`, `August`, `September`, `October`, `November`, `December`],
    ce = 2022;

function U() {
    let e = [];
    for (let t = new Date().getFullYear(); t >= ce; --t) e.push(String(t));
    return e
}
U();
var W = {
    xlsx: `Excel`,
    pdf: `PDF`,
    csv: `CSV`,
    zip: `ZIP`,
    txt: `Text`
};

function G(e) {
    return e < 30 ? 2e3 : 5e3
}
var le = `employee_id,name,department,designation,location,date_of_join`;

function K({
    label: e,
    children: t
}) {
    return (0, L.jsxs)(`div`, {
        className: `rx-field`,
        children: [(0, L.jsx)(`label`, {
            children: e
        }), t]
    })
}

function q({
    value: e,
    options: t,
    onChange: n
}) {
    return (0, L.jsx)(`select`, {
        value: e,
        onChange: e => n(e.target.value),
        children: t.map(e => (0, L.jsx)(`option`, {
            value: e,
            children: e
        }, e))
    })
}

function J(e, t) {
    let n = t.length ? t : [`xlsx`];
    return n.includes(e) ? e : n[0]
}

function ue({
    fmt: e,
    formats: t,
    onFmt: n
}) {
    let r = t.length ? t : [`xlsx`];
    return (0, L.jsx)(`div`, {
        className: `rx-fmtsel`,
        children: r.map(t => (0, L.jsx)(`button`, {
            className: J(e, r) === t ? `on` : ``,
            onClick: () => n(t),
            children: W[t] ? ? t.toUpperCase()
        }, t))
    })
}
var Y = {
        excludeZeroPt: {
            key: `exclude_zero_pt`,
            label: `Hide employees with zero PT`
        },
        includeOnHold: {
            key: `include_on_hold`,
            label: `Include employees on hold`
        }
    },
    X = [
        [`active`, `Active`],
        [`inactive`, `Inactive`],
        [`all`, `All`]
    ];

function Z(e) {
    return `${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`
}

function Q(e) {
    let t = new Date,
        n = t.getFullYear(),
        r = {};
    for (let i of e) i === `monthYear` || i === `monthlyToggle` ? (r.month = t.getMonth() + 1, r.year = n) : i === `year` ? r.year = n : i === `quarter` ? (r.year = n, r.quarter = Math.floor((t.getMonth() + 1 + 8) % 12 / 3) + 1) : i === `dateRange` ? (r.start_date = Z(new Date(t.getFullYear(), t.getMonth(), 1)), r.end_date = Z(t)) : i === `asOf` ? r.as_of = Z(t) : Y[i] ? r[Y[i].key] = !1 : i === `salaryBasis` ? r.basis = `net` : i === `sortBy` ? r.sort_by = `` : i === `employeeStatus` ? r.employee_status = `active` : i === `fieldPicker` && (r.fields = le);
    return r
}

function de(e, t) {
    let n = [],
        r = t ? .departments.find(t => String(t.id) === String(e.department_id ? ? ``)),
        i = t ? .locations.find(t => String(t.id) === String(e.location_id ? ? ``));
    return r && n.push(r.name), i && n.push(i.name), n
}

function fe({
    value: e,
    all: t,
    options: n,
    onChange: r
}) {
    return (0, L.jsxs)(`select`, {
        value: e,
        onChange: e => r(e.target.value),
        children: [(0, L.jsx)(`option`, {
            value: ``,
            children: t
        }), n.map(e => (0, L.jsx)(`option`, {
            value: String(e.id),
            children: e.name
        }, e.id))]
    })
}

function pe(e, t, n) {
    let r = n.getMonth() + 1,
        i = n.getFullYear();
    t === `last` && (--r, r === 0 && (r = 12, --i));
    let a = `${H[r-1].slice(0,3)} ${i}`;
    return e.includes(`monthYear`) || e.includes(`monthlyToggle`) ? {
        params: {
            month: r,
            year: i
        },
        label: a
    } : e.includes(`dateRange`) ? {
        params: {
            start_date: Z(new Date(i, r - 1, 1)),
            end_date: Z(t === `this` ? n : new Date(i, r, 0))
        },
        label: a
    } : null
}

function me(e) {
    return String(e).replace(/&/g, `&amp;`).replace(/</g, `&lt;`).replace(/>/g, `&gt;`).replace(/&lt;(\/?)b&gt;/g, `<$1b>`)
}

function he({
    kinds: e,
    values: t,
    setValue: n,
    filters: r,
    fieldOptions: i
}) {
    if (!e.length) return (0, L.jsx)(`div`, {
        className: `rx-hint`,
        children: `No parameters needed — exports the full current dataset.`
    });
    let a = typeof t.month == `number` ? t.month : void 0,
        o = a ? H[a - 1] : H[new Date().getMonth()],
        s = U(),
        c = String(t.year ? ? s[0]),
        l = typeof t.quarter == `number` ? t.quarter : 1,
        u = [];
    for (let a of e)
        if (a === `monthYear` || a === `monthlyToggle`) u.push((0, L.jsx)(K, {
            label: `Year`,
            children: (0, L.jsx)(q, {
                value: c,
                options: s,
                onChange: e => n(`year`, +e)
            })
        }, `year`), (0, L.jsx)(K, {
            label: `Month`,
            children: (0, L.jsx)(q, {
                value: o,
                options: H,
                onChange: e => n(`month`, H.indexOf(e) + 1)
            })
        }, `month`));
        else if (a === `year`) u.push((0, L.jsx)(K, {
        label: `Financial year`,
        children: (0, L.jsx)(q, {
            value: c,
            options: s,
            onChange: e => n(`year`, +e)
        })
    }, `fy`));
    else if (a === `quarter`) {
        let e = [`Q1 (Apr–Jun)`, `Q2 (Jul–Sep)`, `Q3 (Oct–Dec)`, `Q4 (Jan–Mar)`];
        u.push((0, L.jsx)(K, {
            label: `Year`,
            children: (0, L.jsx)(q, {
                value: c,
                options: s,
                onChange: e => n(`year`, +e)
            })
        }, `qy`), (0, L.jsx)(K, {
            label: `Quarter`,
            children: (0, L.jsx)(q, {
                value: e[l - 1],
                options: e,
                onChange: t => n(`quarter`, e.indexOf(t) + 1)
            })
        }, `q`))
    } else if (a === `dateRange`) u.push((0, L.jsx)(K, {
        label: `From`,
        children: (0, L.jsx)(`input`, {
            type: `date`,
            value: String(t.start_date ? ? ``),
            onChange: e => n(`start_date`, e.target.value)
        })
    }, `from`), (0, L.jsx)(K, {
        label: `To`,
        children: (0, L.jsx)(`input`, {
            type: `date`,
            value: String(t.end_date ? ? ``),
            onChange: e => n(`end_date`, e.target.value)
        })
    }, `to`));
    else if (a === `asOf`) u.push((0, L.jsx)(K, {
        label: `As of date`,
        children: (0, L.jsx)(`input`, {
            type: `date`,
            value: String(t.as_of ? ? ``),
            onChange: e => n(`as_of`, e.target.value)
        })
    }, `asof`));
    else if (a === `orgFilters`) u.push((0, L.jsx)(K, {
        label: `Department`,
        children: (0, L.jsx)(fe, {
            value: String(t.department_id ? ? ``),
            all: `All departments`,
            options: r ? .departments ? ? [],
            onChange: e => n(`department_id`, e)
        })
    }, `dept`), (0, L.jsx)(K, {
        label: `Location`,
        children: (0, L.jsx)(fe, {
            value: String(t.location_id ? ? ``),
            all: `All locations`,
            options: r ? .locations ? ? [],
            onChange: e => n(`location_id`, e)
        })
    }, `loc`));
    else if (a === `employeeStatus`) {
        let e = X.find(([e]) => e === t.employee_status) ? ? X[0];
        u.push((0, L.jsx)(K, {
            label: `Employees`,
            children: (0, L.jsx)(q, {
                value: e[1],
                options: X.map(([, e]) => e),
                onChange: e => n(`employee_status`, X.find(([, t]) => t === e)[0])
            })
        }, `status`))
    } else if (a === `sortBy`) u.push((0, L.jsx)(K, {
        label: `Sort by`,
        children: (0, L.jsx)(q, {
            value: t.sort_by === `employee_number` ? `Employee ID` : `Default order`,
            options: [`Default order`, `Employee ID`],
            onChange: e => n(`sort_by`, e === `Employee ID` ? `employee_number` : ``)
        })
    }, `sort`));
    else if (a === `salaryBasis`) u.push((0, L.jsx)(K, {
        label: `Salary basis`,
        children: (0, L.jsx)(q, {
            value: t.basis === `gross` ? `Gross salary` : `Net pay`,
            options: [`Net pay`, `Gross salary`],
            onChange: e => n(`basis`, e === `Gross salary` ? `gross` : `net`)
        })
    }, `basis`));
    else if (a === `fieldPicker`) {
        let e = String(t.fields ? ? ``).split(`,`).filter(Boolean),
            r = t => {
                n(`fields`, (e.includes(t) ? e.filter(e => e !== t) : [...e, t]).join(`,`))
            };
        u.push((0, L.jsxs)(`div`, {
            className: `rx-field`,
            style: {
                gridColumn: `1 / -1`,
                flexBasis: `100%`
            },
            children: [(0, L.jsxs)(`label`, {
                children: [`Fields (`, e.length, ` selected — exported in this order)`]
            }), (0, L.jsx)(`div`, {
                className: `rx-picks`,
                children: (i ? ? []).map(t => (0, L.jsxs)(`label`, {
                    className: `rx-check`,
                    children: [(0, L.jsx)(`input`, {
                        type: `checkbox`,
                        checked: e.includes(t.key),
                        onChange: () => r(t.key)
                    }), ` `, t.label]
                }, t.key))
            })]
        }, `fields`))
    } else if (Y[a]) {
        let {
            key: e,
            label: r
        } = Y[a];
        u.push((0, L.jsx)(`div`, {
            className: `rx-field`,
            children: (0, L.jsxs)(`label`, {
                className: `rx-check`,
                children: [(0, L.jsx)(`input`, {
                    type: `checkbox`,
                    checked: t[e] === !0,
                    onChange: t => n(e, t.target.checked)
                }), ` `, r]
            })
        }, e))
    }
    return (0, L.jsx)(L.Fragment, {
        children: u
    })
}
var ge = {
    up: `▲`,
    down: `▼`,
    info: `✦`,
    warn: `!`
};

function _e({
    reportId: e,
    onOpenWi: t
}) {
    let [n, r] = (0, _.useState)(null), [i, a] = (0, _.useState)(!1), [o, s] = (0, _.useState)(null);
    return (0, _.useEffect)(() => {
        let t = !0;
        return r(null), s(null), ie(e).then(e => {
            t && (a(e.wiLink), e.insights ? .length ? r(e.insights) : e.kind === `wi_cockpit` ? r([{
                type: `info`,
                text: `Grounded in Workforce Intelligence — the <b>${e.module}</b> module. Open WI for the full trend and drivers.`
            }]) : r([]))
        }).catch(e => {
            t && s(e ? .message || `Insights unavailable.`)
        }), () => {
            t = !1
        }
    }, [e]), (0, L.jsxs)(`div`, {
        className: `rxa-card`,
        children: [(0, L.jsxs)(`div`, {
            className: `rxa-insight-h`,
            children: [(0, L.jsx)(`span`, {
                className: `sp`,
                children: (0, L.jsx)(B, {
                    d: z
                })
            }), `AI insights`]
        }), o && (0, L.jsxs)(`div`, {
            className: `rxa-ins info`,
            children: [(0, L.jsx)(`div`, {
                className: `dot`,
                children: `✦`
            }), (0, L.jsx)(`div`, {
                children: o
            })]
        }), !o && n === null && (0, L.jsxs)(`div`, {
            className: `rxa-ins info`,
            children: [(0, L.jsx)(`div`, {
                className: `dot`,
                children: `✦`
            }), (0, L.jsx)(`div`, {
                children: `Reading the underlying dataset…`
            })]
        }), !o && n ? .map((e, t) => (0, L.jsxs)(`div`, {
            className: `rxa-ins ${e.type}`,
            children: [(0, L.jsx)(`div`, {
                className: `dot`,
                children: ge[e.type] ? ? `✦`
            }), (0, L.jsx)(`div`, {
                dangerouslySetInnerHTML: {
                    __html: me(e.text)
                }
            })]
        }, t)), (0, L.jsx)(`div`, {
            className: `rxa-pfoot`,
            children: `Generated by KAI from the underlying dataset. Review before sharing.`
        }), i && (0, L.jsx)(`div`, {
            style: {
                marginTop: 12
            },
            children: (0, L.jsx)(`a`, {
                onClick: t,
                style: {
                    color: `var(--rac)`,
                    cursor: `pointer`,
                    fontWeight: 700,
                    fontSize: `12.5px`
                },
                children: `Explore the trend in Workforce Intelligence →`
            })
        })]
    })
}
var ve = [`PF register for June`, `Attrition by department last quarter`, `Net pay summary this month`, `Who has probation ending this month`, `Build a report with employee, department, net pay & PF grouped by location`],
    ye = [
        [R.attendance, `Ask for any report`, `Type what you want in plain words — “TDS report for June”, “leave balance as of today” — and I map it to the right report with the right filters.`],
        [R.wi, `Instant insights`, `Every result comes with an AI read-out: what moved, where the outliers are, and what needs attention.`],
        [R.compliance, `Proactive recommendations`, `I surface the reports that matter this period — month-end filings, probation confirmations, attrition spikes.`],
        [R.custom, `Build without the builder`, `Describe the columns and grouping you want and I draft a custom report you can save and schedule.`]
    ],
    be = [
        [R.compliance, `Month-end filings due`, `PF ECR & ESI returns for this month are ready to generate.`, `PF ECR for this month`],
        [R.wi, `Attrition rising in Support`, `Support attrition is up this quarter — worth a look.`, `Attrition by department last quarter`],
        [R.directory, `Confirmations due`, `Employees finishing probation this month.`, `Probation ending this month`],
        [R.payroll, `Net pay ready`, `Generate the consolidated net pay for this month.`, `Net pay summary this month`]
    ],
    xe = {
        high: `High`,
        good: `Good`,
        low: `Low`,
        none: ``
    };

function Se({
    catalog: e,
    onClose: t,
    onOpenWi: n
}) {
    let {
        toast: r
    } = s(), i = ee(), [a, o] = (0, _.useState)(``), [c, l] = (0, _.useState)([]), [u, d] = (0, _.useState)([]), [f, p] = (0, _.useState)(`xlsx`), [m, h] = (0, _.useState)({
        busy: !1
    }), [g, v] = (0, _.useState)(``), y = (0, _.useRef)(null);
    (0, _.useEffect)(() => () => {
        y.current = null
    }, []);
    let b = e.categories.flatMap(e => e.reports.map(t => ({
            report: t,
            categoryId: e.id,
            categoryName: e.name
        }))),
        x = e => b.find(t => t.report.id === e),
        S = (() => {
            let e = -1;
            return c.forEach((t, n) => {
                t.t === `report` && (e = n)
            }), e
        })(),
        C = S >= 0 ? c[S].ctx : null;

    function w(e, t, n, r, i) {
        let a = x(e);
        return a ? {
            report: a.report,
            categoryId: a.categoryId,
            categoryName: a.categoryName,
            params: { ...Q(a.report.params),
                ...t
            },
            confLabel: n,
            scopeLabel: r,
            alternatives: i
        } : null
    }
    let T = e => /^(only|just|sort|sorted|order|as (an? )?(pdf|csv|excel|xlsx|text)|in (pdf|csv|excel)|for (last|this) month|last month|this month)\b/i.test(e.trim()) || /\bsort(ed)? by\b/i.test(e),
        E = e => /\?\s*$/.test(e.trim()) || /^(which|what|who|why|how many|how much|top|highest|lowest|average|mean|total|compare|is |are |does )/i.test(e.trim());
    async function D(e) {
        let t = e.trim();
        if (!t) {
            r({
                variant: `info`,
                title: `Ask for a report, or a question about a result`
            });
            return
        }
        if (o(``), d(e => [t, ...e.filter(e => e !== t)].slice(0, 8)), l(e => [...e, {
                t: `user`,
                text: t
            }]), C && T(t)) {
            N(t);
            return
        }
        if (C && E(t)) {
            try {
                let e = await ae(C.report.id, t),
                    n = e.grounded ? Ce(e.result) || `Answered from Workforce Intelligence.` : e.answer || `Open the generated file for row-level figures.`;
                l(e => [...e, {
                    t: `qa`,
                    answer: n
                }])
            } catch (e) {
                l(t => [...t, {
                    t: `qa`,
                    answer: $(e)
                }])
            }
            return
        }
        try {
            let e = await te(t);
            if (!e.reportId) {
                l(e => [...e, {
                    t: `qa`,
                    answer: `I couldn’t match that to a report. Try “PF register”, “net pay”, “attrition”, “leave balance”…`
                }]);
                return
            }
            let n = w(e.reportId, e.params ? ? {}, xe[e.confidence] ? ? ``, e.scopeLabel ? ? ``, e.alternatives.map(e => ({
                reportId: e.reportId,
                reportName: e.reportName
            })));
            if (!n) {
                l(e => [...e, {
                    t: `qa`,
                    answer: `I couldn’t open that report — please try again.`
                }]);
                return
            }
            y.current = null, h({
                busy: !1
            }), l(e => [...e, {
                t: `report`,
                ctx: n
            }])
        } catch (e) {
            l(t => [...t, {
                t: `qa`,
                answer: $(e)
            }])
        }
    }

    function O(e, t, n) {
        l(t => [...t, {
            t: `user`,
            text: `Open: ${e.name}`
        }]);
        let r = {
            report: e,
            categoryId: t,
            categoryName: n,
            params: Q(e.params),
            confLabel: `Selected`,
            scopeLabel: ``,
            alternatives: []
        };
        y.current = null, h({
            busy: !1
        }), l(e => [...e, {
            t: `report`,
            ctx: r
        }])
    }

    function k(e) {
        S < 0 || l(t => t.map((t, n) => n === S && t.t === `report` ? {
            t: `report`,
            ctx: { ...t.ctx,
                ...e
            }
        } : t))
    }

    function A(e, t) {
        C && k({
            params: { ...C.params,
                [e]: t
            }
        })
    }
    async function j(e) {
        h({
            busy: !0
        });
        try {
            let t = J(f, e.report.formats),
                n = { ...e.params,
                    format: t
                },
                i = await ne(e.report.id, n);
            if (i.jobId == null) {
                h({
                    busy: !1,
                    error: `Could not queue the export.`
                });
                return
            }
            y.current = i.jobId, r({
                variant: `success`,
                title: `Generating “${e.report.name}” · ${t.toUpperCase()}`
            }), M(i.jobId)
        } catch (e) {
            h({
                busy: !1,
                error: $(e)
            })
        }
    }

    function M(e, t = 0, n = 0) {
        I(e).then(n => {
            if (y.current === e) {
                if (n.status === `ready`) {
                    h({
                        busy: !1,
                        status: `ready`,
                        url: n.url,
                        format: n.format
                    });
                    return
                }
                if (n.status === `failed`) {
                    h({
                        busy: !1,
                        status: `failed`,
                        error: `Export failed — try again.`
                    });
                    return
                }
                t < 370 ? (h({
                    busy: !0,
                    status: `pending`
                }), setTimeout(() => M(e, t + 1), G(t))) : h({
                    busy: !1,
                    status: `pending`
                })
            }
        }).catch(() => {
            y.current === e && (n < 5 && t < 370 ? setTimeout(() => M(e, t + 1, n + 1), G(t)) : h({
                busy: !1,
                status: `pending`
            }))
        })
    }

    function N(e) {
        let t = e.trim();
        if (v(``), !C || !t) {
            r({
                variant: `info`,
                title: `Type a refinement, e.g. “only Support” or “only Bengaluru”`
            });
            return
        }
        let {
            report: n
        } = C, a = t.toLowerCase(), o = [], s = n.params.includes(`orgFilters`), c = i.data ? .departments.find(e => e.name && a.includes(e.name.toLowerCase())), l = i.data ? .locations.find(e => e.name && a.includes(e.name.toLowerCase())), u = n.params.includes(`sortBy`) && /\b(employee id|emp id|employee code)\b/.test(a), d = /\bpdf\b/.test(a) ? `pdf` : /\bcsv\b/.test(a) ? `csv` : /\b(excel|xlsx)\b/.test(a) ? `xlsx` : null, f = n.formats.length ? n.formats : [`xlsx`];
        d && f.includes(d) && (p(d), o.push(W[d] ? ? d.toUpperCase()));
        let m = {},
            h = {};
        s && c && (h.department_id = String(c.id), o.push(c.name)), s && l && (h.location_id = String(l.id), o.push(l.name)), u && (h.sort_by = `employee_number`, o.push(`Sorted by Employee ID`)), Object.keys(h).length && (m.params = { ...C.params,
            ...h
        });
        let g = !s && !!(c || l),
            _ = /\blast month\b/.test(a) ? `last` : /\bthis month\b/.test(a) ? `this` : null,
            y = !1;
        if (_) {
            let e = pe(n.params, _, new Date);
            e ? (m.params = { ...m.params ? ? C.params,
                ...e.params
            }, m.scopeLabel = e.label, o.push(e.label)) : y = !0
        }
        if (Object.keys(m).length && k(m), d && !f.includes(d)) {
            let e = f.map(e => W[e] ? ? e.toUpperCase()).join(`, `);
            r({
                variant: `info`,
                title: `${n.name} exports as ${e} only${o.length?` — updated ${o.join(` · `)}`:``}`
            });
            return
        }
        if (g) {
            r({
                variant: `info`,
                title: `${n.name} can't be filtered by department or location${o.length?` — updated ${o.join(` · `)}`:``}`
            });
            return
        }
        if (y) {
            r({
                variant: `info`,
                title: `${n.name} doesn't take a month period${o.length?` — updated ${o.join(` · `)}`:``}`
            });
            return
        }
        r({
            variant: `info`,
            title: o.length ? `Updated ${o.join(` · `)} — Generate & export to apply` : `Nothing to change — try “only Support” or “only Bengaluru”`
        })
    }
    let P = b.length;
    return (0, L.jsxs)(`div`, {
        className: `rx-ai-inner`,
        children: [(0, L.jsxs)(`div`, {
            className: `rxa-head`,
            children: [(0, L.jsx)(`button`, {
                className: `rxa-back`,
                onClick: t,
                children: `← Reports`
            }), (0, L.jsx)(`div`, {
                className: `rxa-badge`,
                children: (0, L.jsx)(B, {
                    d: z
                })
            }), (0, L.jsxs)(`div`, {
                children: [(0, L.jsx)(`h2`, {
                    children: `AI Report Studio`
                }), (0, L.jsx)(`div`, {
                    className: `rxa-sub`,
                    children: `Describe the report you need in plain English — I’ll find the right one, run it, explain what it means, and suggest what to look at next.`
                })]
            })]
        }), (0, L.jsxs)(`div`, {
            className: `rxa-composer`,
            children: [(0, L.jsx)(`textarea`, {
                rows: 2,
                value: a,
                placeholder: `Ask for a report, ask about a result, or refine — e.g. “PF register for June”, then “which dept is highest?”`,
                onChange: e => o(e.target.value),
                onKeyDown: e => {
                    e.key === `Enter` && !e.shiftKey && (e.preventDefault(), D(a))
                }
            }), (0, L.jsxs)(`div`, {
                className: `rxa-comp-foot`,
                children: [(0, L.jsx)(`div`, {
                    className: `rxa-chips`,
                    children: ve.map(e => (0, L.jsx)(`button`, {
                        className: `rxa-chip`,
                        onClick: () => D(e),
                        children: e
                    }, e))
                }), (0, L.jsx)(`button`, {
                    className: `rx-ghost`,
                    onClick: () => l([]),
                    children: `Browse all`
                }), (0, L.jsxs)(`button`, {
                    className: `rx-gen`,
                    onClick: () => D(a),
                    children: [(0, L.jsx)(B, {
                        d: z
                    }), `Generate`]
                })]
            })]
        }), (0, L.jsxs)(`div`, {
            className: `rxa-body`,
            children: [(0, L.jsx)(`div`, {
                children: c.length === 0 ? (0, L.jsxs)(L.Fragment, {
                    children: [(0, L.jsx)(`div`, {
                        className: `rxa-card rxa-empty`,
                        children: ye.map((e, t) => (0, L.jsxs)(`div`, {
                            className: `rxa-cap`,
                            children: [(0, L.jsx)(`div`, {
                                className: `ci`,
                                children: (0, L.jsx)(B, {
                                    d: e[0]
                                })
                            }), (0, L.jsxs)(`div`, {
                                children: [(0, L.jsx)(`b`, {
                                    children: e[1]
                                }), (0, L.jsx)(`span`, {
                                    children: e[2]
                                })]
                            })]
                        }, t))
                    }), (0, L.jsxs)(`div`, {
                        className: `rxa-card`,
                        children: [(0, L.jsxs)(`div`, {
                            className: `rxa-insight-h`,
                            children: [(0, L.jsx)(`span`, {
                                className: `sp`,
                                children: (0, L.jsx)(B, {
                                    d: R.attendance
                                })
                            }), `Browse all `, P, ` reports`]
                        }), e.categories.map(e => (0, L.jsxs)(`div`, {
                            className: `rxa-catcat`,
                            children: [(0, L.jsxs)(`div`, {
                                className: `rxa-catname`,
                                children: [(0, L.jsx)(B, {
                                    d: V(e.id)
                                }), e.name]
                            }), (0, L.jsx)(`div`, {
                                className: `rxa-catchips`,
                                children: e.reports.map(t => (0, L.jsx)(`button`, {
                                    className: `rxa-chip`,
                                    onClick: () => O(t, e.id, e.name),
                                    children: t.name
                                }, t.id))
                            })]
                        }, e.id))]
                    })]
                }) : c.map((e, t) => {
                    if (e.t === `user`) return (0, L.jsx)(`div`, {
                        className: `rxa-tu`,
                        children: (0, L.jsx)(`div`, {
                            className: `rxa-ub`,
                            children: e.text
                        })
                    }, t);
                    if (e.t === `qa`) return (0, L.jsx)(`div`, {
                        className: `rxa-ta`,
                        children: (0, L.jsx)(`div`, {
                            className: `rxa-card rxa-qa`,
                            children: (0, L.jsxs)(`div`, {
                                className: `rxa-qa-a`,
                                children: [(0, L.jsx)(`div`, {
                                    className: `sp`,
                                    children: (0, L.jsx)(B, {
                                        d: z
                                    })
                                }), (0, L.jsx)(`div`, {
                                    dangerouslySetInnerHTML: {
                                        __html: me(e.answer)
                                    }
                                })]
                            })
                        })
                    }, t);
                    let n = t === S;
                    return (0, L.jsx)(`div`, {
                        className: `rxa-ta`,
                        children: F(e.ctx, n)
                    }, t)
                })
            }), (0, L.jsxs)(`div`, {
                children: [(0, L.jsxs)(`div`, {
                    className: `rxa-reco`,
                    children: [(0, L.jsx)(`div`, {
                        className: `rxa-side-h`,
                        children: `Recommended for you`
                    }), be.map((e, t) => (0, L.jsxs)(`div`, {
                        className: `rxa-rc`,
                        onClick: () => D(e[3]),
                        children: [(0, L.jsx)(`div`, {
                            className: `ic`,
                            children: (0, L.jsx)(B, {
                                d: e[0]
                            })
                        }), (0, L.jsxs)(`div`, {
                            children: [(0, L.jsx)(`b`, {
                                children: e[1]
                            }), (0, L.jsx)(`span`, {
                                children: e[2]
                            })]
                        })]
                    }, t))]
                }), (0, L.jsxs)(`div`, {
                    className: `rxa-hist`,
                    children: [(0, L.jsx)(`div`, {
                        className: `rxa-side-h`,
                        children: `Recent AI queries`
                    }), u.length === 0 ? (0, L.jsx)(`div`, {
                        className: `rxa-hrow`,
                        style: {
                            cursor: `default`
                        },
                        children: `Nothing yet.`
                    }) : u.slice(0, 6).map((e, t) => (0, L.jsxs)(`div`, {
                        className: `rxa-hrow`,
                        onClick: () => D(e),
                        children: [(0, L.jsx)(B, {
                            d: oe
                        }), (0, L.jsx)(`span`, {
                            children: e
                        })]
                    }, t))]
                })]
            })]
        })]
    });

    function F(t, r) {
        let {
            report: a
        } = t, o = a.plan ? (0, L.jsx)(`span`, {
            className: `rx-plan ${a.plan}`,
            style: {
                marginLeft: 6
            },
            children: a.plan === `ent` ? `Enterprise` : `Pro`
        }) : null, s = t.confLabel === `Selected` ? `Selected` : t.confLabel ? `${t.confLabel} match` : ``, c = (0, L.jsxs)(`div`, {
            className: `rxa-pchips`,
            children: [t.scopeLabel && (0, L.jsxs)(`span`, {
                className: `rxa-pchip`,
                children: [`Period `, (0, L.jsx)(`b`, {
                    children: t.scopeLabel
                })]
            }), de(t.params, i.data).map(e => (0, L.jsxs)(`span`, {
                className: `rxa-pchip`,
                children: [`Filter `, (0, L.jsx)(`b`, {
                    children: e
                })]
            }, e)), !a.bridge && (0, L.jsxs)(`span`, {
                className: `rxa-pchip`,
                children: [`Format `, (0, L.jsx)(`b`, {
                    children: J(f, a.formats).toUpperCase()
                })]
            })]
        }), u = (0, L.jsxs)(`div`, {
            className: `rxa-intent`,
            children: [(0, L.jsx)(`div`, {
                className: `pic`,
                children: (0, L.jsx)(B, {
                    d: V(t.categoryId)
                })
            }), (0, L.jsxs)(`div`, {
                style: {
                    flex: 1,
                    minWidth: 0
                },
                children: [(0, L.jsxs)(`h3`, {
                    children: [a.name, o]
                }), (0, L.jsx)(`div`, {
                    className: `rxa-sub`,
                    style: {
                        marginTop: 3
                    },
                    children: a.desc
                })]
            }), s && (0, L.jsx)(`span`, {
                className: `rxa-conf`,
                children: s
            })]
        });
        return r ? (0, L.jsxs)(L.Fragment, {
            children: [(0, L.jsxs)(`div`, {
                className: `rxa-card`,
                children: [u, c, t.alternatives.length > 0 && (0, L.jsxs)(`div`, {
                    className: `rxa-pfoot`,
                    children: [`Not what you meant?`, ` `, t.alternatives.map((e, t) => (0, L.jsxs)(`span`, {
                        children: [t > 0 && ` · `, (0, L.jsx)(`a`, {
                            onClick: () => D(e.reportName),
                            style: {
                                color: `var(--rac)`,
                                cursor: `pointer`,
                                fontWeight: 600
                            },
                            children: e.reportName
                        })]
                    }, e.reportId))]
                }), a.bridge ? (0, L.jsx)(`div`, {
                    className: `rx-actions`,
                    style: {
                        marginTop: 18
                    },
                    children: (0, L.jsxs)(`button`, {
                        className: `rx-gen`,
                        onClick: n,
                        children: [(0, L.jsx)(B, {
                            d: R.wi
                        }), `Open in Workforce Intelligence`]
                    })
                }) : (0, L.jsxs)(L.Fragment, {
                    children: [(0, L.jsxs)(`div`, {
                        className: `rxa-sec2`,
                        children: [(0, L.jsx)(`div`, {
                            className: `rxa-side-h`,
                            children: `Parameters`
                        }), (0, L.jsx)(`div`, {
                            className: `rx-form`,
                            children: (0, L.jsx)(he, {
                                kinds: a.params,
                                values: t.params,
                                filters: i.data,
                                fieldOptions: e.builderFields,
                                setValue: A
                            })
                        }), (0, L.jsx)(`div`, {
                            className: `rxa-side-h`,
                            children: `Format`
                        }), (0, L.jsx)(ue, {
                            fmt: f,
                            formats: a.formats,
                            onFmt: p
                        })]
                    }), (0, L.jsxs)(`div`, {
                        className: `rx-actions`,
                        style: {
                            marginTop: 18
                        },
                        children: [(0, L.jsxs)(`button`, {
                            className: `rx-gen`,
                            disabled: m.busy || !a.runnable,
                            onClick: () => j(t),
                            children: [(0, L.jsx)(B, {
                                d: `M10 3v9m0 0l-3.2-3.2M10 12l3.2-3.2M4 16h12`
                            }), m.busy ? `Generating…` : `Generate & export`]
                        }), (0, L.jsx)(`button`, {
                            className: `rx-ghost`,
                            onClick: () => l([]),
                            children: `← Browse all reports`
                        })]
                    }), !a.runnable && (0, L.jsx)(`div`, {
                        className: `rx-hint`,
                        children: `This report isn’t runnable in the Studio yet — it will export once its generator is wired.`
                    }), m.status === `ready` && m.url && (0, L.jsx)(`div`, {
                        className: `rxa-pchips`,
                        children: (0, L.jsxs)(`a`, {
                            className: `rxa-pchip`,
                            href: m.url,
                            style: {
                                color: `var(--rac)`,
                                cursor: `pointer`
                            },
                            children: [`Download `, m.format || f.toUpperCase(), ` →`]
                        })
                    }), m.status === `pending` && (0, L.jsx)(`div`, {
                        className: `rx-hint`,
                        children: m.busy ? `Generating — large reports can take a few minutes. You can leave this page; it will appear in Recently generated and File Manager.` : `Still running — it will appear in Recently generated and File Manager once ready.`
                    }), m.error && (0, L.jsx)(`div`, {
                        className: `rx-hint`,
                        style: {
                            color: `var(--rdang)`
                        },
                        children: m.error
                    })]
                })]
            }), (0, L.jsx)(_e, {
                reportId: a.id,
                onOpenWi: n
            }), (0, L.jsxs)(`div`, {
                className: `rxa-card`,
                children: [(0, L.jsx)(`div`, {
                    className: `rxa-side-h`,
                    children: `Refine — I’ll keep this report and adjust it`
                }), (0, L.jsxs)(`div`, {
                    className: `rxa-refine`,
                    children: [(0, L.jsx)(`input`, {
                        value: g,
                        placeholder: `e.g. only Support, only Bengaluru, as PDF, last month`,
                        onChange: e => v(e.target.value),
                        onKeyDown: e => {
                            e.key === `Enter` && (e.preventDefault(), N(g))
                        }
                    }), (0, L.jsxs)(`button`, {
                        className: `rx-gen`,
                        onClick: () => N(g),
                        children: [(0, L.jsx)(B, {
                            d: `M4 10h9m0 0l-3-3m3 3l-3 3M16 4v12`
                        }), `Refine`]
                    })]
                }), (0, L.jsx)(`div`, {
                    className: `rxa-chips`,
                    style: {
                        marginTop: 11
                    },
                    children: [`Only Support`, `Only Bengaluru`, `As PDF`, `Last month`].map(e => (0, L.jsx)(`button`, {
                        className: `rxa-chip`,
                        onClick: () => N(e),
                        children: e
                    }, e))
                }), (0, L.jsx)(`div`, {
                    className: `rxa-side-h`,
                    style: {
                        marginTop: 15
                    },
                    children: `Ask about this data`
                }), (0, L.jsx)(`div`, {
                    className: `rxa-chips`,
                    children: [`Which department is highest?`, `Why did it change?`, `What is the average?`].map(e => (0, L.jsx)(`button`, {
                        className: `rxa-chip`,
                        onClick: () => D(e),
                        children: e
                    }, e))
                })]
            })]
        }) : (0, L.jsxs)(`div`, {
            className: `rxa-card`,
            children: [u, c]
        })
    }
}

function Ce(e) {
    if (e && typeof e == `object`) {
        let t = e;
        if (typeof t.narr == `string`) return t.narr;
        if (typeof t.answer == `string`) return t.answer
    }
    return null
}

function $(e) {
    return e ? .message || `Something went wrong — try again.`
}

function we({
    catalog: e,
    query: t,
    onClearQuery: n,
    onOpenAi: r,
    onOpenWi: i
}) {
    let {
        toast: a
    } = s(), o = re(), c = ee(), l = e.categories, [u, d] = (0, _.useState)(0), [f, p] = (0, _.useState)(0), [m, h] = (0, _.useState)({}), [g, v] = (0, _.useState)(`xlsx`), [y, b] = (0, _.useState)({
        busy: !1
    }), x = (0, _.useRef)(null);
    (0, _.useEffect)(() => () => {
        x.current = null
    }, []);
    let S = (0, _.useMemo)(() => l.flatMap(e => e.reports.map(t => ({
            r: t,
            cat: e.name,
            catId: e.id
        }))), [l]),
        C = l[u],
        w = C ? .reports[f];
    (0, _.useEffect)(() => {
        h(Q(w ? .params ? ? []))
    }, [w ? .id]);

    function T(e, t) {
        d(e), p(t), n(), x.current = null, b({
            busy: !1
        })
    }
    async function E() {
        if (w) {
            b({
                busy: !0
            });
            try {
                let e = J(g, w.formats),
                    t = { ...m,
                        format: e
                    },
                    n = await ne(w.id, t);
                if (n.jobId == null) {
                    b({
                        busy: !1,
                        error: `Could not queue the export.`
                    });
                    return
                }
                x.current = n.jobId, a({
                    variant: `success`,
                    title: `Generating “${w.name}” · ${e.toUpperCase()}`
                }), D(n.jobId)
            } catch (e) {
                b({
                    busy: !1,
                    error: e ? .message || `Export failed.`
                })
            }
        }
    }

    function D(e, t = 0, n = 0) {
        I(e).then(n => {
            if (x.current === e) {
                if (n.status === `ready`) {
                    b({
                        busy: !1,
                        status: `ready`,
                        url: n.url
                    }), o.refetch();
                    return
                }
                if (n.status === `failed`) {
                    b({
                        busy: !1,
                        status: `failed`,
                        error: `Export failed.`
                    });
                    return
                }
                t < 370 ? (b({
                    busy: !0,
                    status: `pending`
                }), setTimeout(() => D(e, t + 1), G(t))) : b({
                    busy: !1,
                    status: `pending`
                })
            }
        }).catch(() => {
            x.current === e && (n < 5 && t < 370 ? setTimeout(() => D(e, t + 1, n + 1), G(t)) : b({
                busy: !1,
                status: `pending`
            }))
        })
    }
    let O = t.trim().toLowerCase(),
        k = O ? S.filter(e => `${e.r.name} ${e.r.desc} ${e.cat}`.toLowerCase().includes(O)) : [];

    function A(e) {
        return (0, L.jsxs)(`div`, {
            className: `rmeta`,
            children: [(0, L.jsx)(`span`, {
                className: `rx-pmt`,
                children: e.params.length ? Ee(e.params[0]) : `No params`
            }), e.plan && (0, L.jsx)(`span`, {
                className: `rx-plan ${e.plan}`,
                children: e.plan === `ent` ? `Enterprise` : `Pro`
            }), (0, L.jsx)(`span`, {
                className: `rx-fmts`,
                children: e.formats.map(e => (0, L.jsx)(`span`, {
                    children: e.toUpperCase()
                }, e))
            })]
        })
    }
    return (0, L.jsxs)(`div`, {
        className: `rx-main`,
        children: [(0, L.jsx)(`div`, {
            className: `rx-rail`,
            children: l.map((e, n) => (0, L.jsxs)(`div`, {
                className: `rx-cat${n===u&&!t?` on`:``}`,
                onClick: () => T(n, 0),
                children: [(0, L.jsx)(`div`, {
                    className: `ci`,
                    children: (0, L.jsx)(B, {
                        d: V(e.id)
                    })
                }), (0, L.jsx)(`div`, {
                    className: `cn`,
                    children: e.name
                }), (0, L.jsx)(`span`, {
                    className: `cc`,
                    children: e.reports.length
                })]
            }, e.id))
        }), (0, L.jsx)(`div`, {
            className: `rx-list`,
            children: t ? (0, L.jsxs)(L.Fragment, {
                children: [(0, L.jsxs)(`div`, {
                    className: `rx-list-h`,
                    children: [k.length, ` result`, k.length === 1 ? `` : `s`, ` for “`, t, `”`]
                }), k.length === 0 ? (0, L.jsx)(`div`, {
                    className: `rd`,
                    style: {
                        padding: `14px 6px`,
                        color: `var(--rsub)`
                    },
                    children: `No reports match. Try “salary”, “leave”, “PF”, “attrition”…`
                }) : k.map(e => (0, L.jsxs)(`div`, {
                    className: `rx-rep`,
                    onClick: () => T(l.findIndex(t => t.id === e.catId), l.find(t => t.id === e.catId).reports.findIndex(t => t.id === e.r.id)),
                    children: [(0, L.jsx)(`div`, {
                        className: `rcat`,
                        children: e.cat
                    }), (0, L.jsx)(`div`, {
                        className: `rn`,
                        children: e.r.name
                    }), (0, L.jsx)(`div`, {
                        className: `rd`,
                        children: e.r.desc
                    }), A(e.r)]
                }, e.r.id))]
            }) : (0, L.jsxs)(L.Fragment, {
                children: [(0, L.jsxs)(`div`, {
                    className: `rx-list-h`,
                    children: [C ? .name, ` · `, C ? .reports.length, ` reports`]
                }), C ? .reports.map((e, t) => (0, L.jsxs)(`div`, {
                    className: `rx-rep${t===f?` on`:``}`,
                    onClick: () => {
                        p(t), b({
                            busy: !1
                        })
                    },
                    children: [(0, L.jsx)(`div`, {
                        className: `rn`,
                        children: e.name
                    }), (0, L.jsx)(`div`, {
                        className: `rd`,
                        children: e.desc
                    }), A(e)]
                }, e.id))]
            })
        }), (0, L.jsx)(`div`, {
            className: `rx-panel`,
            children: w && (0, L.jsxs)(`div`, {
                className: `rx-card`,
                children: [(0, L.jsxs)(`div`, {
                    className: `rx-ptitle`,
                    children: [(0, L.jsx)(`div`, {
                        className: `pic`,
                        children: (0, L.jsx)(B, {
                            d: V(C ? .id)
                        })
                    }), (0, L.jsx)(`h3`, {
                        children: w.name
                    }), w.plan && (0, L.jsx)(`span`, {
                        className: `rx-plan ${w.plan}`,
                        style: {
                            marginLeft: 4
                        },
                        children: w.plan === `ent` ? `Enterprise` : `Pro`
                    })]
                }), (0, L.jsx)(`div`, {
                    className: `rx-pdesc`,
                    children: w.desc
                }), w.bridge ? (0, L.jsx)(`div`, {
                    className: `rx-actions`,
                    children: (0, L.jsxs)(`button`, {
                        className: `rx-gen`,
                        onClick: i,
                        children: [(0, L.jsx)(B, {
                            d: V(`wi`)
                        }), `Open in `, C ? .name, ` →`]
                    })
                }) : (0, L.jsxs)(L.Fragment, {
                    children: [(0, L.jsx)(`div`, {
                        className: `rx-sec-l`,
                        children: `Parameters`
                    }), (0, L.jsx)(`div`, {
                        className: `rx-form`,
                        children: (0, L.jsx)(he, {
                            kinds: w.params,
                            values: m,
                            filters: c.data,
                            fieldOptions: e.builderFields,
                            setValue: (e, t) => h(n => ({ ...n,
                                [e]: t
                            }))
                        })
                    }), (0, L.jsx)(`div`, {
                        className: `rx-sec-l`,
                        children: `Format`
                    }), (0, L.jsx)(ue, {
                        fmt: g,
                        formats: w.formats,
                        onFmt: v
                    }), (0, L.jsxs)(`div`, {
                        className: `rx-actions`,
                        children: [(0, L.jsxs)(`button`, {
                            className: `rx-gen`,
                            disabled: y.busy || !w.runnable,
                            onClick: E,
                            children: [(0, L.jsx)(B, {
                                d: `M10 3v9m0 0l-3.2-3.2M10 12l3.2-3.2M4 16h12`
                            }), y.busy ? `Generating…` : `Generate & export`]
                        }), (0, L.jsx)(`button`, {
                            className: `rx-ghost`,
                            onClick: r,
                            children: `✦ AI Report Studio`
                        })]
                    }), !w.runnable && (0, L.jsx)(`div`, {
                        className: `rx-hint`,
                        children: `This report isn’t runnable yet — it will export once its generator is wired.`
                    }), y.status === `ready` && y.url && (0, L.jsx)(`div`, {
                        className: `rx-hint`,
                        children: (0, L.jsx)(`a`, {
                            href: y.url,
                            style: {
                                color: `var(--rac)`
                            },
                            children: `Download →`
                        })
                    }), y.status === `pending` && (0, L.jsx)(`div`, {
                        className: `rx-hint`,
                        children: y.busy ? `Generating — large reports can take a few minutes. You can leave this page; it will appear in Recently generated and File Manager.` : `Still running — it will appear in Recently generated and File Manager once ready.`
                    }), y.error && (0, L.jsx)(`div`, {
                        className: `rx-hint`,
                        style: {
                            color: `var(--rdang)`
                        },
                        children: y.error
                    })]
                }), (0, L.jsxs)(`div`, {
                    className: `rx-recent`,
                    children: [(0, L.jsx)(`div`, {
                        className: `rx-sec-l`,
                        children: `Recently generated`
                    }), o.isError ? (0, L.jsx)(`div`, {
                        className: `rx-hint`,
                        children: `Couldn’t load recent exports.`
                    }) : o.isLoading || !o.data ? (0, L.jsx)(`div`, {
                        className: `rx-hint`,
                        children: `Loading recent exports…`
                    }) : o.data.recent.length === 0 ? (0, L.jsx)(`div`, {
                        className: `rx-hint`,
                        children: `Nothing generated yet — exports you run will appear here.`
                    }) : o.data.recent.map(e => (0, L.jsxs)(`div`, {
                        className: `rx-rec-row`,
                        children: [(0, L.jsx)(`div`, {
                            className: `ri`,
                            children: e.format.slice(0, 3).toUpperCase()
                        }), (0, L.jsxs)(`div`, {
                            children: [(0, L.jsx)(`b`, {
                                children: e.name
                            }), ` `, (0, L.jsxs)(`span`, {
                                children: [`· `, Te(e)]
                            })]
                        }), e.status === `ready` && e.url ? (0, L.jsx)(`a`, {
                            className: `rget`,
                            href: e.url,
                            children: `Download`
                        }) : (0, L.jsx)(`span`, {
                            className: `rget`,
                            style: {
                                opacity: .55,
                                cursor: `default`
                            },
                            children: e.status === `failed` ? `Failed` : `Preparing…`
                        })]
                    }, e.jobId))]
                })]
            })
        })]
    })
}

function Te(e) {
    let t = e.format.toUpperCase();
    if (!e.generatedAt) return t;
    let n = new Date(e.generatedAt);
    return Number.isNaN(n.getTime()) ? t : `${o(n,a,`dayMonth`)} · ${t}`
}

function Ee(e) {
    return {
        dateRange: `Date range`,
        monthYear: `Month`,
        year: `Year`,
        quarter: `Quarter`,
        asOf: `As-of date`,
        monthlyToggle: `Monthly / range`,
        sortBy: `Sort`,
        orgFilters: `Filters`,
        employeeStatus: `Status`,
        fieldPicker: `Fields`
    }[e] || `Params`
}

function De() {
    let {
        data: e,
        isLoading: t,
        isError: n
    } = F(), {
        toast: i
    } = s(), a = r(), [o, c] = (0, _.useState)(!1), [l, u] = (0, _.useState)(``), d = () => {
        a({
            to: `/wi`
        })
    }, f = e ? .categories.reduce((e, t) => e + t.reports.length, 0) ? ? 0, p = t ? `Loading…` : n ? `Reports are unavailable right now.` : `${f} reports across ${e.categories.length} categories`;
    return (0, L.jsxs)(`div`, {
        id: `view-reports`,
        className: `view active${o?` ai-on`:``}`,
        children: [(0, L.jsxs)(`div`, {
            className: `rx-top`,
            children: [(0, L.jsxs)(`div`, {
                children: [(0, L.jsx)(`h2`, {
                    children: `Reports`
                }), (0, L.jsx)(`div`, {
                    className: `rx-sub`,
                    children: p
                })]
            }), (0, L.jsx)(`span`, {
                className: `rx-grow`
            }), (0, L.jsxs)(`div`, {
                className: `rx-search`,
                children: [(0, L.jsxs)(`svg`, {
                    viewBox: `0 0 20 20`,
                    fill: `none`,
                    stroke: `currentColor`,
                    strokeWidth: `1.8`,
                    children: [(0, L.jsx)(`circle`, {
                        cx: `9`,
                        cy: `9`,
                        r: `6`
                    }), (0, L.jsx)(`path`, {
                        d: `M14 14l3 3`
                    })]
                }), (0, L.jsx)(`input`, {
                    value: l,
                    placeholder: `Search all reports…`,
                    onChange: e => {
                        u(e.target.value), e.target.value && c(!1)
                    }
                })]
            }), (0, L.jsxs)(`button`, {
                className: `rx-ai-open`,
                onClick: () => c(!0),
                children: [(0, L.jsx)(`svg`, {
                    viewBox: `0 0 20 20`,
                    fill: `none`,
                    stroke: `currentColor`,
                    strokeWidth: `1.7`,
                    children: (0, L.jsx)(`path`, {
                        d: `M10 3l1.6 4.4L16 9l-4.4 1.6L10 15l-1.6-4.4L4 9l4.4-1.6z`
                    })
                }), ` AI Report Studio`]
            }), (0, L.jsx)(`button`, {
                className: `rx-ghost`,
                onClick: () => i({
                    variant: `info`,
                    title: `Scheduled reports — manage recurring auto-exports`
                }),
                children: `⏰ Scheduled`
            })]
        }), t && (0, L.jsx)(`div`, {
            className: `rx-main`,
            children: (0, L.jsx)(`div`, {
                className: `rx-list-h`,
                style: {
                    padding: 24
                },
                children: `Loading the report catalog…`
            })
        }), n && (0, L.jsx)(`div`, {
            className: `rx-main`,
            children: (0, L.jsx)(`div`, {
                className: `rx-list-h`,
                style: {
                    padding: 24
                },
                children: `Couldn’t load reports. Refresh to try again.`
            })
        }), e && (0, L.jsxs)(L.Fragment, {
            children: [(0, L.jsx)(we, {
                catalog: e,
                query: l,
                onClearQuery: () => u(``),
                onOpenAi: () => c(!0),
                onOpenWi: d
            }), (0, L.jsx)(`div`, {
                className: `rx-ai`,
                children: o && (0, L.jsx)(Se, {
                    catalog: e,
                    onClose: () => c(!1),
                    onOpenWi: d
                })
            })]
        })]
    })
}
var Oe = [{
    t: `Salary register`,
    d: `Payroll · monthly`,
    s: `Excel`
}, {
    t: `Attendance summary`,
    d: `Attendance · by department`,
    s: `PDF`
}, {
    t: `Leave balance`,
    d: `Leave · all employees`,
    s: `Excel`
}, {
    t: `Headcount movement`,
    d: `People · joiners and leavers`,
    s: `PDF`
}, {
    t: `Statutory challan`,
    d: `Compliance · PF / ESI`,
    s: `Excel`
}];

function ke() {
    return (0, L.jsxs)(`div`, {
        style: {
            padding: 24
        },
        children: [(0, L.jsx)(`div`, {
            style: {
                fontSize: 20,
                fontWeight: 800,
                marginBottom: 4
            },
            children: `Reports`
        }), (0, L.jsx)(`div`, {
            style: {
                fontSize: 13,
                color: `var(--ink-muted)`,
                marginBottom: 18
            },
            children: `Ready-made and AI-built reports across payroll, attendance, leave and people.`
        }), (0, L.jsx)(`div`, {
            style: {
                border: `1px solid var(--edge)`,
                borderRadius: 14,
                background: `#fff`
            },
            children: Oe.map(e => (0, L.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 12,
                    padding: `12px 16px`,
                    borderBottom: `1px solid rgba(15,18,30,.05)`
                },
                children: [(0, L.jsx)(`div`, {
                    style: {
                        width: 32,
                        height: 32,
                        borderRadius: 9,
                        background: `rgba(91,91,255,.10)`
                    }
                }), (0, L.jsxs)(`div`, {
                    style: {
                        flex: 1
                    },
                    children: [(0, L.jsx)(`div`, {
                        style: {
                            fontSize: 13,
                            fontWeight: 700
                        },
                        children: e.t
                    }), (0, L.jsx)(`div`, {
                        style: {
                            fontSize: 12,
                            color: `var(--ink-muted)`
                        },
                        children: e.d
                    })]
                }), (0, L.jsx)(`span`, {
                    style: {
                        fontSize: 11,
                        fontWeight: 700,
                        color: `var(--accent)`
                    },
                    children: e.s
                })]
            }, e.t))
        })]
    })
}
var Ae = () => (0, L.jsx)(g, {
    feature: `reports`,
    preview: (0, L.jsx)(ke, {}),
    children: (0, L.jsx)(De, {})
});
export {
    Ae as component
};