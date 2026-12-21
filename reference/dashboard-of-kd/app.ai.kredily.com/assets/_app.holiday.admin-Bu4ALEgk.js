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
    c as r
} from "./client-CDgxSnfv.js";
import {
    n as i
} from "./Toast-3fL0CG5X.js";
import {
    t as a
} from "./Modal-C3p2NS52.js";
import {
    Yt as o
} from "./index-BxvwRR6o.js";
import {
    t as s
} from "./ModuleRoleGate-TmLHWIsH.js";
import {
    D as c,
    E as l,
    M as u,
    O as d,
    S as f,
    T as p,
    _ as m,
    a as h,
    b as g,
    c as _,
    d as v,
    f as y,
    g as b,
    h as x,
    i as S,
    j as C,
    k as w,
    l as T,
    m as E,
    n as D,
    o as O,
    p as k,
    r as A,
    s as j,
    t as M,
    u as N,
    v as P,
    x as F,
    y as I
} from "./HolidayListCells-Dgqw1Li-.js";
import {
    t as L
} from "./HolidayFormModal-CnKjQpss.js";
var R = e(t(), 1),
    z = n();

function B(e, t) {
    if (!e) return ``;
    let [n, r, i] = e.split(`-`);
    if (!t) return `${i}/${r}/${n} 12:00 AM`;
    let [a, o] = t.split(`:`).map(Number), s = a >= 12 ? `PM` : `AM`, c = a === 0 ? 12 : a > 12 ? a - 12 : a;
    return `${i}/${r}/${n} ${String(c).padStart(2,`0`)}:${String(o).padStart(2,`0`)} ${s}`
}

function V({
    presetDate: e,
    saving: t = !1,
    errorMessage: n,
    onCancel: r,
    onSave: i
}) {
    let [a, o] = (0, R.useState)(``), [s, c] = (0, R.useState)(``), [l, u] = (0, R.useState)(e ? ? ``), [d, f] = (0, R.useState)(`09:00`), [p, m] = (0, R.useState)(e ? ? ``), [h, g] = (0, R.useState)(`10:00`), [_, v] = (0, R.useState)(null);
    return (0, z.jsxs)(`div`, {
        children: [(0, z.jsxs)(`div`, {
            style: {
                display: `grid`,
                gap: `12px`
            },
            children: [(0, z.jsxs)(`div`, {
                children: [(0, z.jsx)(`label`, {
                    className: `hol-lbl`,
                    htmlFor: `evt-f-title`,
                    children: `Event Name`
                }), (0, z.jsx)(`input`, {
                    id: `evt-f-title`,
                    className: `hol-in`,
                    value: a,
                    onChange: e => o(e.target.value),
                    placeholder: `e.g. Town Hall, Team Outing`
                })]
            }), (0, z.jsxs)(`div`, {
                children: [(0, z.jsx)(`label`, {
                    className: `hol-lbl`,
                    htmlFor: `evt-f-desc`,
                    children: `Description`
                }), (0, z.jsx)(`textarea`, {
                    id: `evt-f-desc`,
                    className: `hol-in`,
                    rows: 3,
                    value: s,
                    onChange: e => c(e.target.value),
                    placeholder: `Optional details about the event`,
                    style: {
                        resize: `vertical`
                    }
                })]
            }), (0, z.jsxs)(`div`, {
                style: {
                    display: `grid`,
                    gridTemplateColumns: `1fr 1fr`,
                    gap: `10px`
                },
                children: [(0, z.jsxs)(`div`, {
                    children: [(0, z.jsx)(`label`, {
                        className: `hol-lbl`,
                        htmlFor: `evt-f-sd`,
                        children: `Start Date`
                    }), (0, z.jsx)(`input`, {
                        id: `evt-f-sd`,
                        className: `hol-in`,
                        type: `date`,
                        value: l,
                        onChange: e => u(e.target.value)
                    })]
                }), (0, z.jsxs)(`div`, {
                    children: [(0, z.jsx)(`label`, {
                        className: `hol-lbl`,
                        htmlFor: `evt-f-st`,
                        children: `Start Time`
                    }), (0, z.jsx)(`input`, {
                        id: `evt-f-st`,
                        className: `hol-in`,
                        type: `time`,
                        value: d,
                        onChange: e => f(e.target.value)
                    })]
                })]
            }), (0, z.jsxs)(`div`, {
                style: {
                    display: `grid`,
                    gridTemplateColumns: `1fr 1fr`,
                    gap: `10px`
                },
                children: [(0, z.jsxs)(`div`, {
                    children: [(0, z.jsx)(`label`, {
                        className: `hol-lbl`,
                        htmlFor: `evt-f-ed`,
                        children: `End Date`
                    }), (0, z.jsx)(`input`, {
                        id: `evt-f-ed`,
                        className: `hol-in`,
                        type: `date`,
                        value: p,
                        onChange: e => m(e.target.value)
                    })]
                }), (0, z.jsxs)(`div`, {
                    children: [(0, z.jsx)(`label`, {
                        className: `hol-lbl`,
                        htmlFor: `evt-f-et`,
                        children: `End Time`
                    }), (0, z.jsx)(`input`, {
                        id: `evt-f-et`,
                        className: `hol-in`,
                        type: `time`,
                        value: h,
                        onChange: e => g(e.target.value)
                    })]
                })]
            }), (_ || n) && (0, z.jsxs)(`div`, {
                className: `hol-warn crit`,
                children: [(0, z.jsx)(`span`, {
                    className: `hol-warn-ic`,
                    children: `⚠`
                }), _ ? ? n]
            })]
        }), (0, z.jsxs)(`div`, {
            className: `ex2cl-foot`,
            children: [(0, z.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: r,
                children: `Cancel`
            }), (0, z.jsx)(`button`, {
                type: `button`,
                className: `ex2cl-btn`,
                onClick: () => {
                    if (!a.trim()) {
                        v(`Event name is required.`);
                        return
                    }
                    if (!l || !p) {
                        v(`Both start and end dates are required.`);
                        return
                    }
                    if (l > p || l === p && d >= h) {
                        v(`End must be after start.`);
                        return
                    }
                    v(null), i({
                        title: a.trim(),
                        description: s.trim(),
                        start_date: B(l, d),
                        end_date: B(p, h)
                    })
                },
                disabled: t,
                children: t ? `Saving…` : `Create Event`
            })]
        })]
    })
}

function H() {
    let e = new Date,
        t = e => String(e).padStart(2, `0`);
    return `${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`
}

function U({
    rules: e
}) {
    let [t, n] = (0, R.useState)(1), [r, a] = (0, R.useState)(``), [s, c] = (0, R.useState)(!1), [l, u] = (0, R.useState)(new Set), [d, f] = (0, R.useState)(``), [m, h] = (0, R.useState)(H()), [g, _] = (0, R.useState)(!1), v = p({
        page: t,
        q: r,
        unassignedOnly: s
    }), y = N(), {
        toast: b
    } = i(), x = (0, R.useRef)(null), S = (0, R.useRef)(null), C = (0, R.useRef)(void 0);
    (0, R.useEffect)(() => () => clearTimeout(C.current), []);

    function w() {
        if (l.size === 0) {
            b({
                variant: `info`,
                title: `Tick the employees you want first, then pick a rule`
            });
            return
        }
        S.current ? .focus();
        let e = x.current;
        e && (e.classList.remove(`kai-ref-flash`), e.offsetWidth, e.classList.add(`kai-ref-flash`), clearTimeout(C.current), C.current = setTimeout(() => e.classList.remove(`kai-ref-flash`), 2600), e.scrollIntoView ? .({
            block: `nearest`,
            behavior: `smooth`
        }))
    }
    async function T() {
        _(!0);
        try {
            let e = await j({
                    q: r,
                    unassignedOnly: s
                }),
                t = o(`holiday-employee-assignments.csv`, [{
                    label: `Employee ID`,
                    val: e => e.employee_number ? ? ``
                }, {
                    label: `Employee`,
                    val: e => e.name
                }, {
                    label: `Designation`,
                    val: e => e.designation ? ? ``
                }, {
                    label: `Work location`,
                    val: e => e.work_location ? ? ``
                }, {
                    label: `Calendar rule`,
                    val: e => e.rule_name ? ? ``
                }, {
                    label: `Effective from`,
                    val: e => e.effective_date ? ? ``
                }, {
                    label: `Assigned`,
                    val: e => e.is_assigned ? `Yes` : `No`
                }], l.size > 0 ? e.filter(e => l.has(e.employee_uu)) : e);
            b({
                variant: t ? `success` : `info`,
                title: t ? `Exported ${t} assignment${t===1?``:`s`} to CSV` : `No assignments to export`
            })
        } catch (e) {
            b({
                variant: `error`,
                title: e instanceof Error && e.name === `ZodError` ? `The server returned an unexpected response — please retry.` : e instanceof Error ? e.message : `Could not export assignments`
            })
        } finally {
            _(!1)
        }
    }
    let E = m > H(),
        D = v.data ? .rows ? ? [],
        O = v.data ? .total ? ? 0,
        k = v.data ? .page_size ? ? 25,
        A = Math.max(1, Math.ceil(O / k));

    function M(e) {
        u(t => {
            let n = new Set(t);
            return n.has(e) ? n.delete(e) : n.add(e), n
        })
    }

    function P(e) {
        e(), n(1), u(new Set)
    }
    if (v.isError) return (0, z.jsxs)(`div`, {
        className: `hol-warn crit`,
        children: [(0, z.jsx)(`span`, {
            className: `hol-warn-ic`,
            children: `⚠`
        }), `Could not load employee assignments.`]
    });
    let F = y.data;
    return (0, z.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, z.jsxs)(`div`, {
            className: `p2-card-title`,
            children: [(0, z.jsx)(`span`, {
                children: `Employee assignments`
            }), (0, z.jsxs)(`span`, {
                style: {
                    display: `flex`,
                    gap: `8px`,
                    flexWrap: `wrap`,
                    alignItems: `center`
                },
                children: [l.size > 0 && (0, z.jsxs)(`span`, {
                    className: `tbl-selcount`,
                    style: {
                        fontSize: `12px`,
                        fontWeight: 700
                    },
                    children: [(0, z.jsx)(`b`, {
                        children: l.size
                    }), ` selected`]
                }), (0, z.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    onClick: w,
                    children: l.size > 0 ? `＋ Assign rule to ${l.size}` : `＋ Assign rule`
                }), (0, z.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    onClick: () => P(() => c(e => !e)),
                    children: s ? `Show all` : `Show unassigned only`
                }), (0, z.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    disabled: g,
                    "aria-busy": g,
                    title: l.size > 0 ? `Export the ${l.size} selected to CSV` : `Export every assignment matching the current filters to CSV`,
                    onClick: T,
                    children: g ? `Exporting…` : `⬇ Export`
                })]
            })]
        }), (0, z.jsxs)(`div`, {
            className: `tbl-toolbar`,
            children: [(0, z.jsxs)(`div`, {
                className: `srch`,
                children: [(0, z.jsxs)(`svg`, {
                    viewBox: `0 0 16 16`,
                    fill: `none`,
                    stroke: `currentColor`,
                    strokeWidth: `2`,
                    "aria-hidden": `true`,
                    children: [(0, z.jsx)(`circle`, {
                        cx: `6.5`,
                        cy: `6.5`,
                        r: `5`
                    }), (0, z.jsx)(`path`, {
                        d: `M11 11l3 3`
                    })]
                }), (0, z.jsx)(`input`, {
                    type: `text`,
                    placeholder: `Search employee, ID…`,
                    value: r,
                    onChange: e => {
                        let t = e.target.value;
                        P(() => a(t))
                    }
                })]
            }), (0, z.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                style: {
                    flexShrink: 0
                },
                disabled: !0,
                title: `Filter — coming soon`,
                children: `⨁ Filter`
            })]
        }), l.size > 0 && (0, z.jsxs)(`div`, {
            ref: x,
            className: `hol-warn`,
            style: {
                display: `flex`,
                gap: `8px`,
                alignItems: `center`,
                flexWrap: `wrap`,
                borderRadius: 12
            },
            children: [(0, z.jsxs)(`span`, {
                style: {
                    flex: 1,
                    minWidth: `160px`
                },
                children: [(0, z.jsx)(`b`, {
                    children: l.size
                }), ` selected`]
            }), (0, z.jsxs)(`select`, {
                ref: S,
                className: `hol-sel`,
                value: d,
                onChange: e => f(e.target.value),
                "aria-label": `Calendar rule`,
                children: [(0, z.jsx)(`option`, {
                    value: ``,
                    children: `Choose a rule…`
                }), e.map(e => (0, z.jsxs)(`option`, {
                    value: e.rule_uu,
                    children: [e.name, e.holiday_count === 0 ? ` (no holidays)` : ``]
                }, e.rule_uu))]
            }), (0, z.jsx)(`input`, {
                type: `date`,
                className: `hol-in`,
                style: {
                    maxWidth: `170px`
                },
                value: m,
                max: H(),
                onChange: e => h(e.target.value),
                "aria-label": `Effective date`
            }), (0, z.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                disabled: !d || !m || E || y.isPending,
                onClick: () => y.mutate({
                    rule_uu: d,
                    employee_uus: Array.from(l),
                    effective_date: m
                }, {
                    onSuccess: e => u(t => {
                        let n = new Set(t);
                        for (let t of e.assigned_employee_uus) n.delete(t);
                        return n
                    })
                }),
                children: y.isPending ? `Assigning…` : `Assign rule`
            }), E && (0, z.jsx)(`span`, {
                style: {
                    fontSize: `11.5px`,
                    color: `var(--ink-muted)`,
                    width: `100%`
                },
                children: `Scheduling ahead is not supported yet — pick today or a past date.`
            })]
        }), y.isError && (0, z.jsxs)(`div`, {
            className: `hol-warn crit`,
            children: [(0, z.jsx)(`span`, {
                className: `hol-warn-ic`,
                children: `⚠`
            }), y.error instanceof Error ? y.error.message : `Could not assign the rule.`]
        }), F && (0, z.jsxs)(`div`, {
            className: `hol-warn${F.failed.length?` crit`:``}`,
            children: [(0, z.jsx)(`span`, {
                className: `hol-warn-ic`,
                children: F.failed.length ? `⚠` : `✓`
            }), (0, z.jsxs)(`span`, {
                style: {
                    flex: 1,
                    minWidth: `200px`
                },
                children: [`Assigned `, (0, z.jsx)(`b`, {
                    children: F.rule_name
                }), ` to `, (0, z.jsx)(`b`, {
                    children: F.assigned
                }), ` employee`, F.assigned === 1 ? `` : `s`, F.failed.length > 0 && (0, z.jsxs)(z.Fragment, {
                    children: [` — `, (0, z.jsx)(`b`, {
                        children: F.failed.length
                    }), ` could not be assigned:`, ` `, F.failed.map(e => e.error).join(`; `)]
                })]
            })]
        }), (0, z.jsx)(`div`, {
            className: `p2-tbl`,
            children: (0, z.jsx)(`div`, {
                className: `hol-tbl-scroll`,
                children: (0, z.jsxs)(`table`, {
                    className: `tbl-std no-std`,
                    children: [(0, z.jsx)(`thead`, {
                        children: (0, z.jsxs)(`tr`, {
                            children: [(0, z.jsx)(`th`, {}), (0, z.jsx)(`th`, {
                                children: `Employee`
                            }), (0, z.jsx)(`th`, {
                                children: `ID`
                            }), (0, z.jsx)(`th`, {
                                children: `Designation`
                            }), (0, z.jsx)(`th`, {
                                children: `Work location`
                            }), (0, z.jsx)(`th`, {
                                children: `Calendar rule`
                            }), (0, z.jsx)(`th`, {
                                children: `Effective`
                            })]
                        })
                    }), (0, z.jsxs)(`tbody`, {
                        children: [D.map(e => (0, z.jsxs)(`tr`, {
                            children: [(0, z.jsx)(`td`, {
                                children: (0, z.jsx)(`input`, {
                                    type: `checkbox`,
                                    checked: l.has(e.employee_uu),
                                    onChange: () => M(e.employee_uu),
                                    "aria-label": `Select ${e.name}`
                                })
                            }), (0, z.jsx)(`td`, {
                                children: e.name
                            }), (0, z.jsx)(`td`, {
                                children: e.employee_number || `—`
                            }), (0, z.jsx)(`td`, {
                                children: e.designation || `—`
                            }), (0, z.jsx)(`td`, {
                                children: e.work_location || `—`
                            }), (0, z.jsx)(`td`, {
                                children: e.is_assigned ? e.rule_name : (0, z.jsx)(`span`, {
                                    className: `chip cl`,
                                    children: `Unassigned`
                                })
                            }), (0, z.jsx)(`td`, {
                                children: e.effective_date || `—`
                            })]
                        }, e.employee_uu)), v.isLoading && (0, z.jsx)(`tr`, {
                            children: (0, z.jsx)(`td`, {
                                colSpan: 7,
                                children: (0, z.jsx)(`div`, {
                                    className: `hol-empty`,
                                    children: (0, z.jsx)(`div`, {
                                        className: `hol-empty-t`,
                                        children: `Loading…`
                                    })
                                })
                            })
                        }), !v.isLoading && D.length === 0 && (0, z.jsx)(`tr`, {
                            children: (0, z.jsx)(`td`, {
                                colSpan: 7,
                                children: (0, z.jsx)(`div`, {
                                    className: `hol-empty`,
                                    children: (0, z.jsx)(`div`, {
                                        className: `hol-empty-t`,
                                        children: s ? `Every employee is on a calendar rule` : `No employees match that search`
                                    })
                                })
                            })
                        })]
                    })]
                })
            })
        }), (0, z.jsxs)(`div`, {
            className: `pgr-wrap`,
            children: [(0, z.jsxs)(`span`, {
                style: {
                    fontSize: `12px`,
                    color: `var(--ink-muted)`
                },
                children: [O, ` employee`, O === 1 ? `` : `s`, ` · page `, t, ` of `, A]
            }), (0, z.jsxs)(`span`, {
                style: {
                    display: `flex`,
                    gap: `6px`
                },
                children: [(0, z.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bxs`,
                    disabled: t <= 1,
                    onClick: () => {
                        n(e => Math.max(1, e - 1)), u(new Set)
                    },
                    children: `Previous`
                }), (0, z.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bxs`,
                    disabled: t >= A,
                    onClick: () => {
                        n(e => e + 1), u(new Set)
                    },
                    children: `Next`
                })]
            })]
        })]
    })
}

function W(e) {
    let t = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e || ``);
    if (!t) return ``;
    let n = new Date(Number(t[1]), Number(t[2]) - 1, Number(t[3]));
    return Number.isNaN(n.getTime()) ? `` : [`Sunday`, `Monday`, `Tuesday`, `Wednesday`, `Thursday`, `Friday`, `Saturday`][n.getDay()]
}

function G(e, t, n) {
    return `${e}:${t}:${n}`
}

function K({
    existing: e,
    saving: t,
    errors: n,
    errorMessage: r,
    onCancel: i,
    onSave: a
}) {
    let [o, s] = (0, R.useState)(e ? .name ? ? ``), [c, u] = (0, R.useState)(e ? .description ? ? ``), [d, p] = (0, R.useState)(!1), [m, g] = (0, R.useState)(new Date().getFullYear()), _ = l(e ? .rule_uu ? ? null), v = f(m), y = v.data ? .available_years, [b, x] = (0, R.useState)(void 0);
    (0, R.useEffect)(() => {
        v.data !== void 0 && x(v.data.available_years)
    }, [v.data]);
    let S = (0, R.useMemo)(() => {
            let e = v.data === void 0 ? b : y;
            return e && e.length === 0 ? [m] : h(e, m)
        }, [v.data, y, b, m]),
        [C, w] = (0, R.useState)(!1);
    (0, R.useEffect)(() => {
        if (C || e || !v.data) return;
        w(!0);
        let t = v.data.available_years ? ? [];
        t.length === 0 || t.includes(m) || g(t.reduce((e, t) => Math.abs(t - m) < Math.abs(e - m) ? t : e))
    }, [C, e, v.data, m]);
    let T = (0, R.useMemo)(() => v.data ? .master_holidays ? ? [], [v.data]),
        E = (0, R.useMemo)(() => v.data ? .company_holidays ? ? [], [v.data]),
        [D, O] = (0, R.useState)(!1);
    (0, R.useEffect)(() => {
        if (D || !e || !_.data) return;
        let t = _.data.holidays.find(e => e.event_year) ? .event_year;
        t && g(t), O(!0)
    }, [D, e, _.data]);
    let [k, A] = (0, R.useState)({}), [j, M] = (0, R.useState)(!1);
    (0, R.useEffect)(() => {
        if (T.length === 0 && E.length === 0 || e && !_.data) return;
        let t = (_.data ? .holidays ? ? []).filter(e => e.event_year === m),
            n = new Map(t.filter(e => e.picker_master_id != null).map(e => [e.picker_master_id, e.date ? ? ``])),
            r = new Map(t.filter(e => e.picker_master_id == null && e.holiday_uu).map(e => [e.holiday_uu, e.date ? ? ``]));
        A(e => {
            let t = !1,
                i = { ...e
                };
            for (let e of T) {
                let r = G(m, `m`, e.id);
                if (i[r] !== void 0) continue;
                let a = n.get(e.id);
                i[r] = {
                    checked: a !== void 0,
                    date: (a || e.date) ? ? ``
                }, t = !0
            }
            for (let e of E) {
                let n = G(m, `c`, e.holiday_uu);
                i[n] === void 0 && (i[n] = {
                    checked: r.has(e.holiday_uu),
                    date: e.date ? ? ``
                }, t = !0)
            }
            return t ? i : e
        })
    }, [T, E, m, e, _.data]);
    let N = T.filter(e => k[G(m, `m`, e.id)] ? .checked).length,
        P = E.filter(e => k[G(m, `c`, e.holiday_uu)] ? .checked).length,
        F = N + P,
        I = T.length + E.length;

    function L(e) {
        M(!0), A(t => {
            let n = { ...t
            };
            for (let t of T) {
                let r = G(m, `m`, t.id);
                n[r] = {
                    checked: e,
                    date: n[r] ? .date ? ? t.date ? ? ``
                }
            }
            for (let t of E) {
                let r = G(m, `c`, t.holiday_uu);
                n[r] = {
                    checked: e,
                    date: t.date ? ? ``
                }
            }
            return n
        })
    }
    let B = o.trim().length === 0,
        V = F === 0,
        H = v.isPending || e !== null && _.isPending,
        U = e !== null && _.isError;

    function K() {
        if (p(!0), U || B) return;
        let t = e === null || j;
        t && V || a({
            name: o.trim(),
            description: (c ? ? ``).trim(),
            year: m,
            ...t ? {
                holidays: [...T.filter(e => k[G(m, `m`, e.id)] ? .checked).map(e => ({
                    master_holiday_id: e.id,
                    date: k[G(m, `m`, e.id)] ? .date || e.date || null
                })), ...E.filter(e => k[G(m, `c`, e.holiday_uu)] ? .checked).map(e => ({
                    holiday_uu: e.holiday_uu,
                    date: e.date ? ? null
                }))]
            } : {}
        })
    }
    return (0, z.jsxs)(`div`, {
        children: [r && (0, z.jsxs)(`div`, {
            className: `hol-warn crit`,
            children: [(0, z.jsx)(`span`, {
                className: `hol-warn-ic`,
                children: `⚠`
            }), r]
        }), U && (0, z.jsxs)(`div`, {
            className: `hol-warn crit`,
            children: [(0, z.jsx)(`span`, {
                className: `hol-warn-ic`,
                children: `⚠`
            }), `Could not load this rule’s current holidays, so saving would replace them with whatever is ticked below. Close and reopen to retry.`]
        }), (0, z.jsxs)(`div`, {
            className: `ex2cl-grid`,
            children: [(0, z.jsxs)(`div`, {
                className: `ex2cl-field`,
                children: [(0, z.jsx)(`label`, {
                    className: `hol-lbl`,
                    htmlFor: `hol-rule-name`,
                    children: `Rule name`
                }), (0, z.jsx)(`input`, {
                    id: `hol-rule-name`,
                    className: `hol-in`,
                    value: o,
                    onChange: e => s(e.target.value),
                    placeholder: `e.g. Karnataka — Bengaluru HQ`
                }), d && B && (0, z.jsxs)(`div`, {
                    className: `hol-warn crit`,
                    children: [(0, z.jsx)(`span`, {
                        className: `hol-warn-ic`,
                        children: `⚠`
                    }), `Rule name is required`]
                }), n ? .name ? .map(e => (0, z.jsxs)(`div`, {
                    className: `hol-warn crit`,
                    children: [(0, z.jsx)(`span`, {
                        className: `hol-warn-ic`,
                        children: `⚠`
                    }), e]
                }, e))]
            }), (0, z.jsxs)(`div`, {
                className: `ex2cl-field`,
                children: [(0, z.jsx)(`label`, {
                    className: `hol-lbl`,
                    htmlFor: `hol-rule-year`,
                    children: `Calendar year`
                }), (0, z.jsx)(`select`, {
                    id: `hol-rule-year`,
                    className: `hol-sel`,
                    value: m,
                    onChange: e => g(Number(e.target.value)),
                    children: S.map(e => (0, z.jsx)(`option`, {
                        value: e,
                        children: e
                    }, e))
                })]
            }), (0, z.jsxs)(`div`, {
                className: `ex2cl-field`,
                style: {
                    gridColumn: `1/-1`
                },
                children: [(0, z.jsx)(`label`, {
                    className: `hol-lbl`,
                    htmlFor: `hol-rule-desc`,
                    children: `Description`
                }), (0, z.jsx)(`input`, {
                    id: `hol-rule-desc`,
                    className: `hol-in`,
                    value: c ? ? ``,
                    onChange: e => u(e.target.value),
                    placeholder: `What makes this rule different?`
                }), n ? .description ? .map(e => (0, z.jsxs)(`div`, {
                    className: `hol-warn crit`,
                    children: [(0, z.jsx)(`span`, {
                        className: `hol-warn-ic`,
                        children: `⚠`
                    }), e]
                }, e))]
            })]
        }), (0, z.jsxs)(`div`, {
            style: {
                marginTop: `16px`
            },
            children: [(0, z.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: `10px`,
                    marginBottom: `9px`,
                    flexWrap: `wrap`
                },
                children: [(0, z.jsx)(`span`, {
                    style: {
                        fontSize: `12.5px`,
                        fontWeight: 800
                    },
                    children: `Holidays in this rule`
                }), (0, z.jsxs)(`span`, {
                    style: {
                        fontSize: `11.5px`,
                        color: `var(--ink-muted)`
                    },
                    children: [F, ` of `, I, ` selected`]
                }), (0, z.jsxs)(`span`, {
                    style: {
                        marginLeft: `auto`,
                        display: `flex`,
                        gap: `6px`
                    },
                    children: [(0, z.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        disabled: I === 0,
                        onClick: () => L(!0),
                        children: `Select all`
                    }), (0, z.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        disabled: I === 0,
                        onClick: () => L(!1),
                        children: `Clear`
                    })]
                })]
            }), (0, z.jsx)(`p`, {
                style: {
                    fontSize: `11.5px`,
                    color: `var(--ink-muted)`,
                    marginBottom: `9px`
                },
                children: `Tick from Kredily’s curated list or from your own holiday list. Master dates can be overridden here; your own holidays are dated by their Holiday List entry.`
            }), (0, z.jsx)(`div`, {
                style: {
                    maxHeight: `290px`,
                    overflowY: `auto`
                },
                children: v.isError ? (0, z.jsxs)(`div`, {
                    className: `hol-warn crit`,
                    children: [(0, z.jsx)(`span`, {
                        className: `hol-warn-ic`,
                        children: `⚠`
                    }), `Could not load the holiday lists. Close and reopen to retry.`]
                }) : H ? (0, z.jsx)(`p`, {
                    style: {
                        fontSize: `11.5px`,
                        color: `var(--ink-muted)`
                    },
                    children: `Loading…`
                }) : (0, z.jsxs)(z.Fragment, {
                    children: [(0, z.jsxs)(`div`, {
                        className: `hol-pick-sec`,
                        children: [(0, z.jsx)(`span`, {
                            className: `hol-pick-sec-n`,
                            children: `Kredily master list`
                        }), (0, z.jsxs)(`span`, {
                            className: `hol-pick-sec-c`,
                            children: [N, ` of `, T.length]
                        })]
                    }), T.length === 0 ? (0, z.jsx)(`p`, {
                        style: {
                            fontSize: `11.5px`,
                            color: `var(--ink-muted)`
                        },
                        children: v.data ? .available_years ? .length === 0 ? `No master holiday list has been published yet. Pick from your own holiday list below, or ask Kredily to publish the master list.` : `No holidays are published in the master list for ${m}. Pick another year, or use your own holiday list below.`
                    }) : T.map(e => {
                        let t = G(m, `m`, e.id),
                            n = k[t],
                            r = n ? .date ? ? e.date ? ? ``;
                        return (0, z.jsxs)(`div`, {
                            className: `hol-cty`,
                            children: [(0, z.jsx)(`input`, {
                                type: `checkbox`,
                                "aria-label": e.name,
                                checked: n ? .checked ? ? !1,
                                onChange: e => {
                                    M(!0), A(n => ({ ...n,
                                        [t]: {
                                            checked: e.target.checked,
                                            date: r
                                        }
                                    }))
                                }
                            }), (0, z.jsx)(`span`, {
                                className: `hol-cty-n`,
                                children: e.name
                            }), (0, z.jsx)(`input`, {
                                className: `hol-in`,
                                type: `date`,
                                style: {
                                    width: `150px`
                                },
                                "aria-label": `${e.name} date`,
                                value: r,
                                onChange: e => {
                                    M(!0), A(n => ({ ...n,
                                        [t]: {
                                            checked: n[t] ? .checked ? ? !1,
                                            date: e.target.value
                                        }
                                    }))
                                }
                            }), (0, z.jsx)(`span`, {
                                style: {
                                    fontSize: `11px`,
                                    color: `var(--ink-muted)`,
                                    fontWeight: 700,
                                    minWidth: `66px`
                                },
                                children: W(r)
                            })]
                        }, e.id)
                    }), (0, z.jsxs)(`div`, {
                        className: `hol-pick-sec`,
                        children: [(0, z.jsx)(`span`, {
                            className: `hol-pick-sec-n`,
                            children: `Your holiday list`
                        }), (0, z.jsxs)(`span`, {
                            className: `hol-pick-sec-c`,
                            children: [P, ` of `, E.length]
                        })]
                    }), E.length === 0 ? (0, z.jsxs)(`p`, {
                        style: {
                            fontSize: `11.5px`,
                            color: `var(--ink-muted)`
                        },
                        children: [`No holidays of your own in `, m, ` yet. Add them in the Holiday List tab and they will appear here.`]
                    }) : E.map(e => {
                        let t = G(m, `c`, e.holiday_uu),
                            n = k[t],
                            r = e.date ? ? ``;
                        return (0, z.jsxs)(`div`, {
                            className: `hol-cty`,
                            children: [(0, z.jsx)(`input`, {
                                type: `checkbox`,
                                "aria-label": e.title,
                                checked: n ? .checked ? ? !1,
                                onChange: e => {
                                    M(!0), A(n => ({ ...n,
                                        [t]: {
                                            checked: e.target.checked,
                                            date: r
                                        }
                                    }))
                                }
                            }), (0, z.jsx)(`span`, {
                                className: `hol-cty-n`,
                                children: e.title
                            }), (0, z.jsx)(`span`, {
                                style: {
                                    width: `150px`,
                                    fontSize: `11.5px`,
                                    fontWeight: 600
                                },
                                children: r || `—`
                            }), (0, z.jsx)(`span`, {
                                style: {
                                    fontSize: `11px`,
                                    color: `var(--ink-muted)`,
                                    fontWeight: 700,
                                    minWidth: `66px`
                                },
                                children: e.day || W(r)
                            })]
                        }, e.holiday_uu)
                    })]
                })
            }), d && V && !H && (e === null || j) && (0, z.jsxs)(`div`, {
                className: `hol-warn crit`,
                children: [(0, z.jsx)(`span`, {
                    className: `hol-warn-ic`,
                    children: `⚠`
                }), `please add atleast one holiday`]
            })]
        }), (0, z.jsxs)(`div`, {
            className: `ex2cl-foot`,
            children: [(0, z.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: i,
                disabled: t,
                children: `✕ Cancel`
            }), (0, z.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                disabled: t || U,
                onClick: K,
                children: t ? `Saving…` : e ? `✓ Update rule` : `✓ Create rule`
            })]
        })]
    })
}

function q(e, t) {
    return e instanceof Error && e.message ? e.message : t
}

function J(e) {
    return e instanceof Error && e.message ? e.message : null
}

function ee({
    rule: e,
    busy: t,
    onEdit: n,
    onLocations: r,
    onDuplicate: i,
    onToggleDefault: a,
    onDelete: o
}) {
    return (0, z.jsxs)(`div`, {
        className: `hol-rule${e.is_default?` dflt`:``}`,
        children: [(0, z.jsx)(`button`, {
            type: `button`,
            className: `hol-rule-x`,
            title: `Delete rule`,
            onClick: o,
            disabled: t,
            children: `🗑`
        }), (0, z.jsxs)(`div`, {
            className: `hol-rule-n`,
            style: {
                paddingRight: `28px`
            },
            children: [e.name, e.is_default && (0, z.jsx)(`span`, {
                className: `chip cp`,
                children: `Default`
            }), !e.is_processed && (0, z.jsx)(`span`, {
                className: `chip cl`,
                children: `Assigning…`
            })]
        }), e.description && (0, z.jsx)(`div`, {
            className: `hol-rule-d`,
            children: e.description
        }), (0, z.jsxs)(`div`, {
            className: `hol-rule-locs`,
            children: [e.locations.length > 0 ? e.locations.map(e => (0, z.jsxs)(`span`, {
                className: `hol-loctag`,
                children: [`📍 `, e.city || e.title]
            }, e.work_location_id)) : e.is_default ? (0, z.jsx)(`span`, {
                className: `hol-loctag fb`,
                children: `↩ Fallback for every other location`
            }) : (0, z.jsx)(`span`, {
                className: `hol-loctag none`,
                children: `No location mapped`
            }), (0, z.jsx)(`button`, {
                type: `button`,
                className: `hol-loctag edit`,
                onClick: r,
                disabled: t,
                children: `Edit locations`
            })]
        }), (0, z.jsxs)(`div`, {
            className: `hol-rule-m`,
            children: [(0, z.jsxs)(`div`, {
                children: [(0, z.jsx)(`div`, {
                    className: `hol-rule-mv`,
                    children: e.holiday_count
                }), (0, z.jsx)(`div`, {
                    className: `hol-rule-ml`,
                    children: `Holidays`
                })]
            }), (0, z.jsxs)(`div`, {
                children: [(0, z.jsx)(`div`, {
                    className: `hol-rule-mv${e.employee_count?``:` v-amber`}`,
                    children: e.is_processed ? e.employee_count : `—`
                }), (0, z.jsx)(`div`, {
                    className: `hol-rule-ml`,
                    children: `Employees`
                })]
            }), (0, z.jsxs)(`div`, {
                children: [(0, z.jsx)(`div`, {
                    className: `hol-rule-mv`,
                    style: {
                        fontSize: `12.5px`,
                        paddingTop: `3px`
                    },
                    children: e.holiday_count > 0 ? `Ready` : `Add holidays`
                }), (0, z.jsx)(`div`, {
                    className: `hol-rule-ml`,
                    children: `Status`
                })]
            })]
        }), (0, z.jsxs)(`div`, {
            className: `hol-rule-a`,
            children: [(0, z.jsx)(`button`, {
                type: `button`,
                className: `btn bs bxs`,
                onClick: n,
                disabled: t,
                children: `Edit`
            }), (0, z.jsx)(`button`, {
                type: `button`,
                className: `btn bs bxs`,
                onClick: i,
                disabled: t,
                children: `Duplicate`
            }), (0, z.jsx)(`button`, {
                type: `button`,
                className: `btn bs bxs`,
                onClick: a,
                disabled: t,
                children: e.is_default ? `Unset default` : `Set default`
            })]
        })]
    })
}

function Y({
    rows: e,
    onCreate: t
}) {
    return e.length ? (0, z.jsxs)(`div`, {
        className: `hol-warn`,
        children: [(0, z.jsx)(`span`, {
            className: `hol-warn-ic`,
            children: `📍`
        }), (0, z.jsxs)(`span`, {
            style: {
                flex: 1,
                minWidth: `200px`
            },
            children: [(0, z.jsx)(`b`, {
                children: e.map(e => `${e.city||e.title} (${e.headcount})`).join(`, `)
            }), ` `, e.length === 1 ? `has` : `have`, ` no regional calendar rule — those employees fall back to the company default.`]
        }), (0, z.jsx)(`button`, {
            type: `button`,
            className: `btn bs bxs`,
            onClick: t,
            children: `Create a rule`
        })]
    }) : null
}
var te = e => (e ? ? ``).trim().toLowerCase(),
    X = e => e.event_year ? ? (e.date ? Number(e.date.slice(0, 4)) : null),
    Z = e => `${X(e)??``}|${e.date??``}|${te(e.title)}`;

function ne(e, t) {
    let n = new Map;
    for (let e of t) {
        if (!e.holiday_uu) continue;
        let t = n.get(e.holiday_uu);
        t ? t.push(e) : n.set(e.holiday_uu, [e])
    }
    let r = new Set,
        i = [],
        a = [];
    for (let t of e) {
        let e = t.holiday_uu ? n.get(t.holiday_uu) ? .shift() : void 0;
        e ? (i.push(t), r.add(e.calendar_holiday_id)) : a.push(t)
    }
    let o = new Map;
    for (let e of t) {
        if (r.has(e.calendar_holiday_id)) continue;
        let t = Z(e),
            n = o.get(t);
        n ? n.push(e) : o.set(t, [e])
    }
    let s = [];
    for (let e of a) {
        let t = o.get(Z(e)) ? .shift();
        t ? (i.push(e), r.add(t.calendar_holiday_id)) : s.push(e)
    }
    let c = (e, t) => (e.date ? ? ``).localeCompare(t.date ? ? ``);
    return {
        onlyA: s.sort(c),
        onlyB: t.filter(e => !r.has(e.calendar_holiday_id)).sort(c),
        shared: i.sort(c)
    }
}

function Q({
    title: e,
    rows: t,
    tone: n
}) {
    return (0, z.jsxs)(`div`, {
        style: {
            flex: 1,
            minWidth: `180px`
        },
        children: [(0, z.jsxs)(`div`, {
            style: {
                fontSize: `12px`,
                fontWeight: 700,
                textTransform: `uppercase`,
                color: `var(--ink-muted)`,
                marginBottom: `6px`
            },
            children: [e, ` `, (0, z.jsx)(`span`, {
                className: n === `both` ? `chip ci` : n === `left` ? `chip cw` : `chip cv`,
                children: t.length
            })]
        }), t.length === 0 ? (0, z.jsx)(`div`, {
            style: {
                fontSize: `12px`,
                color: `var(--ink-muted)`
            },
            children: `None`
        }) : (0, z.jsx)(`ul`, {
            style: {
                margin: 0,
                paddingLeft: `16px`,
                fontSize: `12px`
            },
            children: t.map(e => (0, z.jsxs)(`li`, {
                style: {
                    marginBottom: `3px`
                },
                children: [e.title || e.date || `Untitled holiday`, e.date && (0, z.jsxs)(`span`, {
                    style: {
                        color: `var(--ink-muted)`
                    },
                    children: [` · `, e.date]
                })]
            }, e.calendar_holiday_id))
        })]
    })
}

function re({
    rules: e
}) {
    let [t, n] = (0, R.useState)(e[0] ? .rule_uu ? ? null), [r, i] = (0, R.useState)(e[1] ? .rule_uu ? ? null), a = t => t !== null && e.some(e => e.rule_uu === t), o = a(t) ? t : e[0] ? .rule_uu ? ? null, s = a(r) ? r : e[1] ? .rule_uu ? ? null, c = l(o), u = l(s), d = (0, R.useMemo)(() => c.data && u.data ? ne(c.data.holidays, u.data.holidays) : null, [c.data, u.data]), f = (t, n, r) => (0, z.jsxs)(`label`, {
        style: {
            flex: 1,
            minWidth: `180px`,
            fontSize: `12px`,
            fontWeight: 700
        },
        children: [r, (0, z.jsx)(`select`, {
            className: `hol-sel`,
            style: {
                width: `100%`,
                marginTop: `4px`
            },
            value: t ? ? ``,
            onChange: e => n(e.target.value),
            children: e.map(e => (0, z.jsx)(`option`, {
                value: e.rule_uu,
                children: e.name
            }, e.rule_uu))
        })]
    }), p = c.isError || u.isError, m = o !== null && o === s;
    return (0, z.jsxs)(`div`, {
        children: [(0, z.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: `12px`,
                flexWrap: `wrap`
            },
            children: [f(o, n, `Rule A`), f(s, i, `Rule B`)]
        }), m && (0, z.jsxs)(`div`, {
            className: `hol-warn`,
            style: {
                marginTop: `12px`
            },
            children: [(0, z.jsx)(`span`, {
                className: `hol-warn-ic`,
                children: `ℹ`
            }), `Pick two different rules to see a difference.`]
        }), p && (0, z.jsxs)(`div`, {
            className: `hol-warn crit`,
            style: {
                marginTop: `12px`
            },
            children: [(0, z.jsx)(`span`, {
                className: `hol-warn-ic`,
                children: `⚠`
            }), (0, z.jsx)(`span`, {
                style: {
                    flex: 1,
                    minWidth: `200px`
                },
                children: `Could not load one of the rules.`
            }), (0, z.jsx)(`button`, {
                type: `button`,
                className: `btn bs bxs`,
                onClick: () => {
                    c.isError && c.refetch(), u.isError && u.refetch()
                },
                children: `Retry`
            })]
        }), !p && !m && (c.isLoading || u.isLoading) && (0, z.jsx)(`p`, {
            style: {
                fontSize: `13px`,
                marginTop: `12px`
            },
            children: `Loading both rules…`
        }), d && !m && (0, z.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: `16px`,
                flexWrap: `wrap`,
                marginTop: `16px`
            },
            children: [(0, z.jsx)(Q, {
                title: `Only in ${c.data?.name??`A`}`,
                rows: d.onlyA,
                tone: `left`
            }), (0, z.jsx)(Q, {
                title: `Only in ${u.data?.name??`B`}`,
                rows: d.onlyB,
                tone: `right`
            }), (0, z.jsx)(Q, {
                title: `On both`,
                rows: d.shared,
                tone: `both`
            })]
        })]
    })
}

function ie({
    multicityEnabled: e
}) {
    let [t, n] = (0, R.useState)(`library`), [r, i] = (0, R.useState)(null), [o, s] = (0, R.useState)(null), [l, f] = (0, R.useState)(null), [p, h] = (0, R.useState)(!1), g = c(e), _ = E(), v = u(), y = b(), x = m(), S = d(), C = w(), T = g.data ? .rules ? ? [], D = _.isPending || v.isPending || y.isPending || x.isPending || S.isPending || C.isPending, O = (0, R.useMemo)(() => {
        let e = new Map;
        for (let t of T)
            for (let n of t.locations) e.set(n.work_location_id, {
                id: n.work_location_id,
                label: n.city || n.title || `Location ${n.work_location_id}`,
                ownerRule: t.name
            });
        for (let t of g.data ? .uncovered_locations ? ? []) e.has(t.work_location_id) || e.set(t.work_location_id, {
            id: t.work_location_id,
            label: t.city || t.title || `Location ${t.work_location_id}`,
            ownerRule: null
        });
        return Array.from(e.values()).sort((e, t) => e.label.localeCompare(t.label))
    }, [T, g.data ? .uncovered_locations]), k = (0, R.useMemo)(() => {
        let e = T.reduce((e, t) => e + t.employee_count, 0),
            t = T.filter(e => e.is_default).length,
            n = (g.data ? .uncovered_locations ? ? []).reduce((e, t) => e + t.headcount, 0);
        return {
            total: T.length,
            assigned: e,
            defaults: t,
            noRule: n
        }
    }, [T, g.data ? .uncovered_locations]);
    if (!e) return (0, z.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, z.jsx)(`div`, {
            className: `p2-card-title`,
            children: `Multicity Calendar`
        }), (0, z.jsx)(`p`, {
            style: {
                fontSize: `13px`,
                color: `var(--ink-muted)`
            },
            children: `Give each office its own holiday calendar, so Bengaluru and Pune do not share one list. Employees are assigned automatically by work location.`
        }), (0, z.jsx)(`p`, {
            style: {
                fontSize: `13px`,
                fontWeight: 700,
                marginTop: `8px`
            },
            children: `₹10 per employee · included on Enterprise`
        }), (0, z.jsx)(`a`, {
            href: `/subscription`,
            className: `ex2cl-btn`,
            style: {
                marginTop: `10px`,
                display: `inline-flex`
            },
            children: `Enable Multicity Calendar`
        })]
    });
    if (g.isError) return (0, z.jsxs)(`div`, {
        className: `hol-warn crit`,
        children: [(0, z.jsx)(`span`, {
            className: `hol-warn-ic`,
            children: `⚠`
        }), `Could not load calendar rules. If the module was just enabled, the database migration may still be pending.`]
    });
    let A = _.error || v.error || y.error || x.error || S.error || C.error;
    return (0, z.jsxs)(z.Fragment, {
        children: [g.data && (0, z.jsxs)(`div`, {
            className: `p2-kpi k4`,
            children: [(0, z.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, z.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Calendar rules`
                }), (0, z.jsx)(`div`, {
                    className: `p2-kpi-val`,
                    children: k.total
                }), (0, z.jsxs)(`div`, {
                    className: `p2-kpi-sub`,
                    children: [k.defaults, ` set as company default`]
                })]
            }), (0, z.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, z.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Employees assigned`
                }), (0, z.jsx)(`div`, {
                    className: `p2-kpi-val v-green`,
                    children: k.assigned
                }), (0, z.jsxs)(`div`, {
                    className: `p2-kpi-sub`,
                    children: [`across `, k.total, ` rules`]
                })]
            }), (0, z.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, z.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `No rule assigned`
                }), (0, z.jsx)(`div`, {
                    className: `p2-kpi-val${k.noRule?` v-red`:` v-green`}`,
                    children: k.noRule
                }), (0, z.jsx)(`div`, {
                    className: `p2-kpi-sub`,
                    children: `fall back to the flat list`
                })]
            }), (0, z.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, z.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Assigned manually`
                }), (0, z.jsx)(`div`, {
                    className: `p2-kpi-val`,
                    children: `—`
                }), (0, z.jsx)(`div`, {
                    className: `p2-kpi-sub`,
                    children: `view in assignments tab`
                })]
            })]
        }), (0, z.jsx)(Y, {
            rows: g.data ? .uncovered_locations ? ? [],
            onCreate: () => i({
                mode: `create`
            })
        }), (0, z.jsxs)(`div`, {
            className: `p2-itabs`,
            children: [(0, z.jsx)(`button`, {
                type: `button`,
                className: `p2-itab${t===`library`?` active`:``}`,
                onClick: () => n(`library`),
                children: `Rule library`
            }), (0, z.jsx)(`button`, {
                type: `button`,
                className: `p2-itab${t===`assignments`?` active`:``}`,
                onClick: () => n(`assignments`),
                children: `Employee assignments`
            })]
        }), A && (0, z.jsxs)(`div`, {
            className: `hol-warn crit`,
            children: [(0, z.jsx)(`span`, {
                className: `hol-warn-ic`,
                children: `⚠`
            }), q(A, `That change could not be saved.`)]
        }), t === `library` && (0, z.jsx)(z.Fragment, {
            children: (0, z.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, z.jsxs)(`div`, {
                    className: `p2-card-title`,
                    children: [(0, z.jsx)(`span`, {
                        children: `Rule library`
                    }), (0, z.jsxs)(`span`, {
                        style: {
                            display: `flex`,
                            gap: `8px`,
                            flexWrap: `wrap`
                        },
                        children: [T.length >= 2 && (0, z.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bsm`,
                            onClick: () => h(!0),
                            title: `Compare two rules holiday by holiday`,
                            children: `⇄ Compare rules`
                        }), (0, z.jsx)(`button`, {
                            type: `button`,
                            className: `btn bp bsm`,
                            onClick: () => i({
                                mode: `create`
                            }),
                            disabled: D,
                            children: `＋ Create rule`
                        })]
                    })]
                }), (0, z.jsx)(`div`, {
                    className: `hol-rules`,
                    children: T.map(e => (0, z.jsx)(ee, {
                        rule: e,
                        busy: D,
                        onEdit: () => i({
                            mode: `edit`,
                            rule: e
                        }),
                        onLocations: () => s(e),
                        onDuplicate: () => x.mutate(e.rule_uu),
                        onToggleDefault: () => S.mutate({
                            uu: e.rule_uu,
                            isDefault: !e.is_default
                        }),
                        onDelete: () => f(e)
                    }, e.rule_uu))
                }), g.data && T.length === 0 && (0, z.jsxs)(`div`, {
                    className: `hol-empty`,
                    children: [(0, z.jsx)(`div`, {
                        className: `hol-empty-t`,
                        children: `No calendar rules yet`
                    }), (0, z.jsx)(`div`, {
                        className: `hol-empty-s`,
                        children: `Create one per region, then map its offices. Employees resolve to a rule by work location.`
                    })]
                })]
            })
        }), t === `assignments` && (0, z.jsx)(U, {
            rules: T
        }), (0, z.jsx)(a, {
            open: r !== null,
            onOpenChange: e => {
                e || i(null)
            },
            icon: `🌐`,
            title: r ? .mode === `edit` ? `Edit calendar rule` : `Create calendar rule`,
            subtitle: `Pick the holidays this rule grants, then assign it to employees`,
            size: `wide`,
            children: r !== null && (0, z.jsx)(K, {
                existing: r.mode === `edit` ? r.rule : null,
                saving: _.isPending || v.isPending,
                errorMessage: J(r.mode === `edit` ? v.error : _.error),
                onCancel: () => i(null),
                onSave: e => {
                    r.mode === `edit` ? v.mutate({
                        uu: r.rule.rule_uu,
                        payload: e
                    }, {
                        onSuccess: () => i(null)
                    }) : _.mutate(e, {
                        onSuccess: () => i(null)
                    })
                }
            }, r.mode === `edit` ? r.rule.rule_uu : `create`)
        }), (0, z.jsx)(a, {
            open: p,
            onOpenChange: h,
            icon: `⇄`,
            title: `Compare calendar rules`,
            subtitle: `Pick two rules to see which holidays differ between them`,
            size: `wide`,
            children: p && (0, z.jsx)(re, {
                rules: T
            })
        }), (0, z.jsx)(a, {
            open: o !== null,
            onOpenChange: e => {
                e || s(null)
            },
            icon: `📍`,
            title: `Offices on this rule`,
            subtitle: `An office belongs to exactly one rule. Release it from its current rule first.`,
            children: o !== null && (0, z.jsx)(ae, {
                rule: o,
                options: O,
                saving: C.isPending,
                errorMessage: J(C.error),
                onCancel: () => s(null),
                onSave: e => C.mutate({
                    uu: o.rule_uu,
                    ids: e
                }, {
                    onSuccess: () => s(null)
                })
            }, o.rule_uu)
        }), (0, z.jsx)(a, {
            open: l !== null,
            onOpenChange: e => {
                e || f(null)
            },
            icon: `🗑`,
            title: `Delete calendar rule`,
            subtitle: `This cannot be undone.`,
            children: l !== null && (0, z.jsxs)(`div`, {
                children: [(0, z.jsxs)(`p`, {
                    style: {
                        fontSize: `13px`
                    },
                    children: [`Delete `, (0, z.jsx)(`b`, {
                        children: l.name
                    }), `? Employees on it fall back to the company default calendar.`]
                }), l.employee_count > 0 && (0, z.jsxs)(`div`, {
                    className: `hol-warn crit`,
                    children: [(0, z.jsx)(`span`, {
                        className: `hol-warn-ic`,
                        children: `⚠`
                    }), l.employee_count, ` employee`, l.employee_count === 1 ? ` is` : `s are`, ` still on this rule. Unassign them first — the server will refuse otherwise.`]
                }), (0, z.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        gap: `8px`,
                        justifyContent: `flex-end`,
                        marginTop: `16px`
                    },
                    children: [(0, z.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: () => f(null),
                        disabled: y.isPending,
                        children: `Keep it`
                    }), (0, z.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        disabled: y.isPending || l.employee_count > 0,
                        onClick: () => y.mutate(l.rule_uu, {
                            onSuccess: () => f(null)
                        }),
                        children: y.isPending ? `Deleting…` : `Delete rule`
                    })]
                })]
            })
        })]
    })
}

function ae({
    rule: e,
    options: t,
    saving: n,
    errorMessage: r,
    onCancel: i,
    onSave: a
}) {
    let [o, s] = (0, R.useState)(() => new Set(e.locations.map(e => e.work_location_id)));
    return t.length === 0 ? (0, z.jsx)(`p`, {
        style: {
            fontSize: `13px`
        },
        children: `This company has no work locations yet. Add offices in Company Profile first.`
    }) : (0, z.jsxs)(`div`, {
        children: [r && (0, z.jsxs)(`div`, {
            className: `hol-warn crit`,
            children: [(0, z.jsx)(`span`, {
                className: `hol-warn-ic`,
                children: `⚠`
            }), r]
        }), (0, z.jsx)(`div`, {
            className: `hol-cgrid`,
            children: t.map(t => {
                let n = o.has(t.id),
                    r = t.ownerRule && t.ownerRule !== e.name ? t.ownerRule : null;
                return (0, z.jsx)(`div`, {
                    className: `hol-crow${n?` on`:``}${r?` hol-crow-conflict`:``}`,
                    children: (0, z.jsxs)(`label`, {
                        className: `hol-crow-l`,
                        children: [(0, z.jsx)(`input`, {
                            type: `checkbox`,
                            checked: n,
                            disabled: !!r,
                            onChange: () => s(e => {
                                let n = new Set(e);
                                return n.has(t.id) ? n.delete(t.id) : n.add(t.id), n
                            })
                        }), (0, z.jsx)(`span`, {
                            className: `hol-crow-n`,
                            children: t.label
                        }), r && (0, z.jsxs)(`span`, {
                            className: `hol-crow-w`,
                            title: `On ${r}. Remove it from that rule first.`,
                            children: [`on `, r, ` — remove it there first`]
                        })]
                    })
                }, t.id)
            })
        }), (0, z.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: `8px`,
                justifyContent: `flex-end`,
                marginTop: `16px`
            },
            children: [(0, z.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: i,
                disabled: n,
                children: `Cancel`
            }), (0, z.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                disabled: n,
                onClick: () => a(Array.from(o)),
                children: n ? `Saving…` : `Save offices`
            })]
        })]
    })
}
var oe = [`Upload`, `Preview`, `Commit`];

function se({
    step: e
}) {
    return (0, z.jsx)(`div`, {
        className: `hol-steps`,
        children: oe.map((t, n) => (0, z.jsxs)(`span`, {
            style: {
                display: `contents`
            },
            children: [n > 0 && (0, z.jsx)(`div`, {
                className: `hol-stepline ${n<=e?`dn`:``}`
            }), (0, z.jsxs)(`div`, {
                className: `hol-step ${n<e?`dn`:n===e?`on`:``}`,
                children: [(0, z.jsx)(`div`, {
                    className: `d`,
                    children: n < e ? `✓` : n + 1
                }), (0, z.jsx)(`div`, {
                    className: `l`,
                    children: t
                })]
            })]
        }, t))
    })
}

function ce({
    rows: e,
    title: t
}) {
    return e.length ? (0, z.jsx)(`div`, {
        className: `p2-tbl`,
        style: {
            marginTop: `10px`
        },
        children: (0, z.jsx)(`div`, {
            className: `hol-tbl-scroll`,
            children: (0, z.jsxs)(`table`, {
                children: [(0, z.jsx)(`thead`, {
                    children: (0, z.jsxs)(`tr`, {
                        children: [(0, z.jsx)(`th`, {
                            style: {
                                width: `90px`
                            },
                            children: `Row`
                        }), (0, z.jsx)(`th`, {
                            children: t
                        })]
                    })
                }), (0, z.jsx)(`tbody`, {
                    children: e.map(e => (0, z.jsxs)(`tr`, {
                        children: [(0, z.jsx)(`td`, {
                            children: e.row_number
                        }), (0, z.jsxs)(`td`, {
                            children: [e.title ? (0, z.jsx)(`b`, {
                                children: e.title
                            }) : null, ` `, e.errors.join(` `)]
                        })]
                    }, e.row_number))
                })]
            })
        })
    }) : null
}

function le({
    onDownloadTemplate: e,
    onPreview: t,
    onCommit: n,
    onClose: r
}) {
    let [i, a] = (0, R.useState)(0), [o, s] = (0, R.useState)(null), [c, l] = (0, R.useState)(null), [u, d] = (0, R.useState)(null), [f, p] = (0, R.useState)(`skip`), [m, h] = (0, R.useState)(!1), [g, _] = (0, R.useState)(null), v = async e => {
        h(!0), _(null);
        try {
            l(await t(e)), a(1)
        } catch (e) {
            _(e instanceof Error ? e.message : `Could not read that file.`)
        } finally {
            h(!1)
        }
    }, y = async () => {
        if (o) {
            h(!0), _(null);
            try {
                d(await n(o, f)), a(2)
            } catch (e) {
                _(e instanceof Error ? e.message : `The import failed.`)
            } finally {
                h(!1)
            }
        }
    };
    return (0, z.jsxs)(`div`, {
        children: [(0, z.jsx)(se, {
            step: i
        }), g && (0, z.jsxs)(`div`, {
            className: `hol-warn crit`,
            children: [(0, z.jsx)(`span`, {
                className: `hol-warn-ic`,
                children: `⚠`
            }), g]
        }), i === 0 && (0, z.jsxs)(z.Fragment, {
            children: [(0, z.jsxs)(`div`, {
                className: `hol-drop`,
                children: [(0, z.jsx)(`input`, {
                    type: `file`,
                    accept: `.xlsx`,
                    onChange: e => {
                        let t = e.target.files ? .[0] ? ? null;
                        s(t), t && v(t)
                    }
                }), (0, z.jsx)(`p`, {
                    children: `Drop an .xlsx here, or choose a file.`
                })]
            }), (0, z.jsxs)(`p`, {
                style: {
                    fontSize: `11.5px`,
                    color: `var(--ink-muted)`,
                    marginTop: `9px`
                },
                children: [`Columns: `, (0, z.jsx)(`b`, {
                    children: `Name of Holiday`
                }), ` · `, (0, z.jsx)(`b`, {
                    children: `Date (DD/MM/YYYY)`
                }), ` · one column per office city, marked `, (0, z.jsx)(`b`, {
                    children: `M`
                }), ` for mandatory or `, (0, z.jsx)(`b`, {
                    children: `O`
                }), ` for optional. Leave a cell blank where the holiday does not apply.`]
            }), (0, z.jsx)(`button`, {
                type: `button`,
                className: `btn bs bxs`,
                onClick: e,
                children: `Download template`
            })]
        }), i === 1 && c && (0, z.jsxs)(z.Fragment, {
            children: [(0, z.jsxs)(`div`, {
                className: `p2-kpi k4`,
                children: [(0, z.jsxs)(`div`, {
                    className: `p2-kpi-tile`,
                    children: [(0, z.jsx)(`div`, {
                        className: `p2-kpi-lbl`,
                        children: `Ready`
                    }), (0, z.jsx)(`div`, {
                        className: `p2-kpi-val`,
                        children: c.counts.ready
                    })]
                }), (0, z.jsxs)(`div`, {
                    className: `p2-kpi-tile`,
                    children: [(0, z.jsx)(`div`, {
                        className: `p2-kpi-lbl`,
                        children: `Already exists`
                    }), (0, z.jsx)(`div`, {
                        className: `p2-kpi-val`,
                        children: c.counts.duplicates
                    })]
                }), (0, z.jsxs)(`div`, {
                    className: `p2-kpi-tile`,
                    children: [(0, z.jsx)(`div`, {
                        className: `p2-kpi-lbl`,
                        children: `Skipped`
                    }), (0, z.jsx)(`div`, {
                        className: `p2-kpi-val${c.counts.skipped?` v-amber`:``}`,
                        children: c.counts.skipped
                    })]
                }), (0, z.jsxs)(`div`, {
                    className: `p2-kpi-tile`,
                    children: [(0, z.jsx)(`div`, {
                        className: `p2-kpi-lbl`,
                        children: `Rows read`
                    }), (0, z.jsx)(`div`, {
                        className: `p2-kpi-val`,
                        children: c.counts.total
                    })]
                })]
            }), c.past_dated > 0 && (0, z.jsxs)(`div`, {
                className: `hol-warn`,
                children: [(0, z.jsx)(`span`, {
                    className: `hol-warn-ic`,
                    children: `⏱`
                }), c.past_dated, ` row`, c.past_dated === 1 ? `` : `s`, ` are past-dated — attendance will be re-processed for every active employee.`]
            }), c.counts.duplicates > 0 && (0, z.jsxs)(`div`, {
                style: {
                    margin: `10px 0`
                },
                children: [(0, z.jsx)(`label`, {
                    className: `hol-lbl`,
                    children: `Holidays that already exist`
                }), (0, z.jsxs)(`select`, {
                    className: `hol-sel`,
                    value: f,
                    onChange: e => p(e.target.value),
                    children: [(0, z.jsx)(`option`, {
                        value: `skip`,
                        children: `Skip them — leave the existing rows alone`
                    }), (0, z.jsx)(`option`, {
                        value: `overwrite`,
                        children: `Overwrite their locations from this sheet`
                    })]
                }), (0, z.jsx)(`p`, {
                    style: {
                        fontSize: `11.5px`,
                        color: `var(--ink-muted)`,
                        marginTop: `4px`
                    },
                    children: `Legacy always skipped, and never updated locations — so re-uploading a corrected sheet silently did nothing.`
                })]
            }), (0, z.jsx)(ce, {
                rows: c.skipped,
                title: `Why this row was skipped`
            }), (0, z.jsxs)(`div`, {
                className: `ex2cl-foot`,
                children: [(0, z.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs`,
                    onClick: () => a(0),
                    children: `Back`
                }), (() => {
                    let e = c.counts.ready > 0,
                        t = c.counts.duplicates > 0 && f === `overwrite`,
                        n = !e && !t,
                        r = e ? `Import ${c.counts.ready} holiday${c.counts.ready===1?``:`s`}` : t ? `Update ${c.counts.duplicates} existing` : `Nothing to import`;
                    return (0, z.jsx)(`button`, {
                        type: `button`,
                        className: `ex2cl-btn`,
                        onClick: y,
                        disabled: m || n,
                        children: m ? `Importing…` : r
                    })
                })()]
            })]
        }), i === 2 && u && (0, z.jsxs)(z.Fragment, {
            children: [(0, z.jsxs)(`div`, {
                className: `p2-kpi k4`,
                children: [(0, z.jsxs)(`div`, {
                    className: `p2-kpi-tile`,
                    children: [(0, z.jsx)(`div`, {
                        className: `p2-kpi-lbl`,
                        children: `Created`
                    }), (0, z.jsx)(`div`, {
                        className: `p2-kpi-val v-green`,
                        children: u.counts.created
                    })]
                }), (0, z.jsxs)(`div`, {
                    className: `p2-kpi-tile`,
                    children: [(0, z.jsx)(`div`, {
                        className: `p2-kpi-lbl`,
                        children: `Updated`
                    }), (0, z.jsx)(`div`, {
                        className: `p2-kpi-val`,
                        children: u.counts.updated
                    })]
                }), (0, z.jsxs)(`div`, {
                    className: `p2-kpi-tile`,
                    children: [(0, z.jsx)(`div`, {
                        className: `p2-kpi-lbl`,
                        children: `Skipped`
                    }), (0, z.jsx)(`div`, {
                        className: `p2-kpi-val`,
                        children: u.counts.skipped
                    })]
                }), (0, z.jsxs)(`div`, {
                    className: `p2-kpi-tile`,
                    children: [(0, z.jsx)(`div`, {
                        className: `p2-kpi-lbl`,
                        children: `Failed`
                    }), (0, z.jsx)(`div`, {
                        className: `p2-kpi-val${u.counts.failed?` v-red`:``}`,
                        children: u.counts.failed
                    })]
                })]
            }), (0, z.jsx)(ce, {
                rows: u.failed,
                title: `Why this row failed`
            }), (0, z.jsx)(`div`, {
                className: `ex2cl-foot`,
                children: (0, z.jsx)(`button`, {
                    type: `button`,
                    className: `ex2cl-btn`,
                    onClick: r,
                    children: `Done`
                })
            })]
        })]
    })
}

function ue(e) {
    let t = e == null ? `` : String(e);
    return typeof e == `string` && /^[=+\-@\t\r]/.test(t) && (t = `'${t}`), /[",\n\r]/.test(t) ? `"${t.replace(/"/g,`""`)}"` : t
}

function de(e, t, n) {
    let r = t.map(e => ue(e.label)).join(`,`),
        i = n.map(e => t.map(t => ue(t.val(e))).join(`,`)).join(`
`),
        a = new Blob([`\ufeff${r}\n${i}`], {
            type: `text/csv;charset=utf-8;`
        }),
        o = URL.createObjectURL(a),
        s = document.createElement(`a`);
    return s.href = o, s.download = e.endsWith(`.csv`) ? e : `${e}.csv`, document.body.appendChild(s), s.click(), s.remove(), setTimeout(() => URL.revokeObjectURL(o), 1e3), n.length
}

function fe({
    noLocation: e,
    duplicateCities: t,
    onAssignLocations: n,
    onReviewDuplicates: r
}) {
    return !e.length && !t.length ? null : (0, z.jsxs)(z.Fragment, {
        children: [e.length > 0 && (0, z.jsxs)(`div`, {
            className: `hol-warn crit`,
            children: [(0, z.jsx)(`span`, {
                className: `hol-warn-ic`,
                children: `⚠️`
            }), (0, z.jsxs)(`span`, {
                style: {
                    flex: 1,
                    minWidth: `200px`
                },
                children: [(0, z.jsxs)(`b`, {
                    children: [e.length, ` holiday`, e.length === 1 ? `` : `s`, ` with no location`]
                }), ` `, `— invisible on every calendar and ignored by attendance & payroll (`, e.map(e => e.title).join(`, `), `).`]
            }), n && (0, z.jsx)(`button`, {
                type: `button`,
                className: `btn bs bxs`,
                onClick: n,
                children: `Assign locations`
            })]
        }), t.length > 0 && (0, z.jsxs)(`div`, {
            className: `hol-warn`,
            children: [(0, z.jsx)(`span`, {
                className: `hol-warn-ic`,
                children: `🔁`
            }), (0, z.jsxs)(`span`, {
                style: {
                    flex: 1,
                    minWidth: `200px`
                },
                children: [(0, z.jsxs)(`b`, {
                    children: [`Possible duplicate location`, t.length === 1 ? `` : `s`]
                }), ` `, `— `, t.map(e => e.spellings.join(` ⇄ `)).join(`, `), `. Employees in one will not see holidays tagged to the other.`]
            }), r && (0, z.jsx)(`button`, {
                type: `button`,
                className: `btn bs bxs`,
                onClick: r,
                children: `Review`
            })]
        })]
    })
}
var $ = {
        type: `all`,
        scope: `all`
    },
    pe = {
        all: `All types`,
        mandatory: `Mandatory only`,
        optional: `Optional only`,
        mixed: `Mixed by location`
    },
    me = {
        all: `All holidays`,
        no_location: `No location mapped`,
        duplicate_city: `In a duplicate city`,
        weekend: `Falls on a weekend`
    },
    he = {
        cursor: `pointer`,
        userSelect: `none`
    };

function ge({
    active: e,
    asc: t
}) {
    return (0, z.jsx)(`span`, {
        "aria-hidden": `true`,
        style: {
            fontSize: `9px`,
            opacity: e ? .9 : .35,
            marginLeft: `2px`
        },
        children: e ? t ? `↑` : `↓` : `⇅`
    })
}

function _e({
    year: e,
    onYearChange: t,
    onEdit: n,
    onDelete: r,
    onCalendars: i,
    onAdd: a,
    onImport: o,
    onBulkDelete: s
}) {
    let c = P(e),
        [l, u] = (0, R.useState)(``),
        [d, f] = (0, R.useState)({
            key: `date`,
            asc: !0
        }),
        [p, m] = (0, R.useState)(new Set),
        [g, _] = (0, R.useState)($),
        [v, y] = (0, R.useState)(!1),
        b = (0, R.useRef)(null);
    (0, R.useEffect)(() => {
        if (!v) return;
        let e = e => {
                b.current ? .contains(e.target) || y(!1)
            },
            t = e => {
                if (e.key !== `Escape`) return;
                let t = document.activeElement;
                t instanceof HTMLSelectElement && b.current ? .contains(t) || y(!1)
            };
        return document.addEventListener(`mousedown`, e), document.addEventListener(`keydown`, t), () => {
            document.removeEventListener(`mousedown`, e), document.removeEventListener(`keydown`, t)
        }
    }, [v]);
    let x = (0, R.useMemo)(() => new Set((c.data ? .warnings.no_location ? ? []).map(e => e.holiday_uu)), [c.data]),
        S = (0, R.useMemo)(() => {
            let e = new Set;
            for (let t of c.data ? .warnings.duplicate_cities ? ? [])
                for (let n of t.spellings) e.add(n);
            return e
        }, [c.data]),
        C = (0, R.useMemo)(() => {
            let e = c.data ? .holidays ? ? [],
                t = l.trim().toLowerCase(),
                n = t ? e.filter(e => e.title.toLowerCase().includes(t) || e.location_names.some(e => e.toLowerCase().includes(t))) : e;
            g.type !== `all` && (n = n.filter(e => g.type === `mixed` ? e.optional === `mixed` : g.type === `optional` ? e.optional === !0 : e.optional === !1)), g.scope === `no_location` ? n = n.filter(e => e.has_no_location || x.has(e.holiday_uu)) : g.scope === `duplicate_city` ? n = n.filter(e => [...e.location_names, ...e.locations.map(e => e.name)].some(e => S.has(e))) : g.scope === `weekend` && (n = n.filter(e => e.is_weekend));
            let r = d.asc ? 1 : -1;
            return [...n].sort((e, t) => {
                let n = d.key === `date` ? e.date ? ? `` : String(e[d.key] ? ? ``),
                    i = d.key === `date` ? t.date ? ? `` : String(t[d.key] ? ? ``);
                return n < i ? -r : n > i ? r : 0
            })
        }, [c.data, l, d, g, S, x]),
        w = (0, R.useMemo)(() => {
            let e = c.data ? .holidays ? ? [];
            if (!e.length) return null;
            let t = new Set;
            for (let n of e)
                for (let e of n.locations) t.add(e.name);
            for (let e of c.data ? .warnings.uncovered_locations ? ? []) t.add(e);
            return t.size ? {
                holidays: e,
                locations: [...t].sort((e, t) => e.localeCompare(t))
            } : null
        }, [c.data]),
        T = (0, R.useMemo)(() => {
            let e = new Set(C.map(e => e.holiday_uu));
            return [...p].filter(t => e.has(t))
        }, [C, p]),
        E = e => f(t => ({
            key: e,
            asc: t.key === e ? !t.asc : !0
        })),
        O = e => ({
            style: he,
            role: `columnheader`,
            tabIndex: 0,
            "aria-sort": d.key === e ? d.asc ? `ascending` : `descending` : `none`,
            onClick: () => E(e),
            onKeyDown: t => {
                (t.key === `Enter` || t.key === ` `) && (t.preventDefault(), E(e))
            }
        }),
        k = e => m(t => {
            let n = new Set(t);
            return n.has(e) ? n.delete(e) : n.add(e), n
        });
    if (c.isError) return (0, z.jsxs)(`div`, {
        className: `hol-warn crit`,
        children: [(0, z.jsx)(`span`, {
            className: `hol-warn-ic`,
            children: `⚠`
        }), `Could not load the holiday list.`]
    });
    let A = c.data ? .kpis,
        j = h(c.data ? .available_years, e),
        N = g.type !== `all` || g.scope !== `all`,
        F = l.trim() !== `` || N,
        I = c.data ? .holidays.length ? ? 0,
        L = c.data ? .warnings.uncovered_locations ? .length ? ? 0;
    return (0, z.jsxs)(z.Fragment, {
        children: [(0, z.jsx)(fe, {
            noLocation: c.data ? .warnings.no_location ? ? [],
            duplicateCities: c.data ? .warnings.duplicate_cities ? ? [],
            onAssignLocations: () => {
                m(new Set), _({
                    type: `all`,
                    scope: `no_location`
                })
            },
            onReviewDuplicates: () => {
                m(new Set), _({
                    type: `all`,
                    scope: `duplicate_city`
                })
            }
        }), A && (0, z.jsxs)(`div`, {
            className: `p2-kpi`,
            children: [(0, z.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, z.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Total holidays`
                }), (0, z.jsx)(`div`, {
                    className: `p2-kpi-val`,
                    children: A.total
                }), (0, z.jsxs)(`div`, {
                    className: `p2-kpi-sub`,
                    children: [`declared for `, e]
                })]
            }), (0, z.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, z.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Mandatory`
                }), (0, z.jsx)(`div`, {
                    className: `p2-kpi-val v-brand`,
                    children: A.mandatory
                }), (0, z.jsx)(`div`, {
                    className: `p2-kpi-sub`,
                    children: `company-wide off`
                })]
            }), (0, z.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, z.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Optional`
                }), (0, z.jsx)(`div`, {
                    className: `p2-kpi-val v-green`,
                    children: A.optional
                }), (0, z.jsx)(`div`, {
                    className: `p2-kpi-sub`,
                    children: A.mixed > 0 ? `${A.mixed} mixed by location` : `employee may avail`
                })]
            }), (0, z.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, z.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Locations covered`
                }), (0, z.jsx)(`div`, {
                    className: `p2-kpi-val`,
                    children: A.locations_covered
                }), (0, z.jsx)(`div`, {
                    className: `p2-kpi-sub`,
                    children: L > 0 ? `${L} office${L===1?``:`s`} with no holiday` : `have at least one holiday`
                })]
            }), (0, z.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, z.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Long weekends`
                }), (0, z.jsx)(`div`, {
                    className: `p2-kpi-val${A.long_weekends?` v-amber`:``}`,
                    children: A.long_weekends
                }), (0, z.jsx)(`div`, {
                    className: `p2-kpi-sub`,
                    children: A.long_weekends ? `bridge day available` : `none this year`
                })]
            })]
        }), (0, z.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, z.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [(0, z.jsxs)(`span`, {
                    children: [`Holiday list · `, e]
                }), (0, z.jsxs)(`span`, {
                    style: {
                        display: `flex`,
                        gap: `7px`,
                        flexWrap: `wrap`
                    },
                    children: [(0, z.jsx)(`select`, {
                        className: `hol-sel`,
                        style: {
                            width: `auto`
                        },
                        value: e,
                        onChange: e => {
                            m(new Set), _($), y(!1), t(Number(e.target.value))
                        },
                        children: j.map(e => (0, z.jsx)(`option`, {
                            value: e,
                            children: e
                        }, e))
                    }), s && T.length > 0 && (0, z.jsxs)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        onClick: () => s(T),
                        children: [`Delete `, T.length]
                    }), o && (0, z.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        onClick: o,
                        children: `Import`
                    }), a && (0, z.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        onClick: a,
                        children: `＋ Add Holiday`
                    })]
                })]
            }), (0, z.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: `8px`,
                    flexWrap: `wrap`,
                    margin: `0 0 10px`
                },
                children: [(0, z.jsxs)(`span`, {
                    style: {
                        position: `relative`,
                        display: `inline-flex`
                    },
                    children: [(0, z.jsx)(`span`, {
                        "aria-hidden": `true`,
                        style: {
                            position: `absolute`,
                            left: `9px`,
                            top: `50%`,
                            transform: `translateY(-50%)`,
                            fontSize: `12px`,
                            opacity: .45,
                            pointerEvents: `none`
                        },
                        children: `🔍`
                    }), (0, z.jsx)(`input`, {
                        className: `hol-in`,
                        style: {
                            width: `260px`,
                            paddingLeft: `26px`
                        },
                        placeholder: `Search holiday, location…`,
                        "aria-label": `Search holidays`,
                        value: l,
                        onChange: e => u(e.target.value)
                    })]
                }), (0, z.jsxs)(`span`, {
                    ref: b,
                    style: {
                        position: `relative`,
                        display: `inline-flex`
                    },
                    children: [(0, z.jsxs)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        "aria-expanded": v,
                        "aria-haspopup": `dialog`,
                        onClick: () => y(e => !e),
                        children: [`⛭ Filter`, N ? ` · on` : ``]
                    }), v && (0, z.jsxs)(`div`, {
                        className: `p2-card`,
                        role: `dialog`,
                        "aria-label": `Filter holidays`,
                        style: {
                            position: `absolute`,
                            top: `calc(100% + 6px)`,
                            left: 0,
                            zIndex: 40,
                            minWidth: `210px`,
                            padding: `10px`,
                            display: `grid`,
                            gap: `8px`
                        },
                        children: [(0, z.jsxs)(`label`, {
                            style: {
                                fontSize: `11px`,
                                fontWeight: 700
                            },
                            children: [`Type`, (0, z.jsx)(`select`, {
                                className: `hol-sel`,
                                style: {
                                    width: `100%`,
                                    marginTop: `3px`
                                },
                                value: g.type,
                                onChange: e => {
                                    m(new Set), _(t => ({ ...t,
                                        type: e.target.value
                                    }))
                                },
                                children: Object.keys(pe).map(e => (0, z.jsx)(`option`, {
                                    value: e,
                                    children: pe[e]
                                }, e))
                            })]
                        }), (0, z.jsxs)(`label`, {
                            style: {
                                fontSize: `11px`,
                                fontWeight: 700
                            },
                            children: [`Show`, (0, z.jsx)(`select`, {
                                className: `hol-sel`,
                                style: {
                                    width: `100%`,
                                    marginTop: `3px`
                                },
                                value: g.scope,
                                onChange: e => {
                                    m(new Set), _(t => ({ ...t,
                                        scope: e.target.value
                                    }))
                                },
                                children: Object.keys(me).map(e => (0, z.jsx)(`option`, {
                                    value: e,
                                    children: me[e]
                                }, e))
                            })]
                        }), (0, z.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bxs`,
                            disabled: !N,
                            onClick: () => {
                                m(new Set), _($)
                            },
                            children: `Clear filters`
                        })]
                    })]
                }), F && c.data && (0, z.jsxs)(`span`, {
                    style: {
                        fontSize: `11px`,
                        color: `var(--ink-muted)`
                    },
                    children: [C.length, ` of `, I, ` shown`]
                }), (0, z.jsx)(`span`, {
                    style: {
                        marginLeft: `auto`
                    },
                    children: (0, z.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        disabled: C.length === 0,
                        onClick: () => de(`holidays-${e}`, [{
                            label: `Name`,
                            val: e => e.title
                        }, {
                            label: `Date`,
                            val: e => e.date ? ? ``
                        }, {
                            label: `Day`,
                            val: e => e.day ? ? ``
                        }, {
                            label: `Type`,
                            val: e => e.type
                        }, {
                            label: `Location(s)`,
                            val: e => {
                                let t = e.locations.map(e => e.name);
                                return t.length ? t.join(`; `) : `Not specified`
                            }
                        }], C),
                        children: `⬇ Export`
                    })
                })]
            }), (0, z.jsx)(`div`, {
                className: `p2-tbl`,
                children: (0, z.jsx)(`div`, {
                    className: `hol-tbl-scroll`,
                    children: (0, z.jsxs)(`table`, {
                        children: [(0, z.jsx)(`thead`, {
                            children: (0, z.jsxs)(`tr`, {
                                children: [(0, z.jsx)(`th`, {
                                    style: {
                                        width: `34px`
                                    },
                                    children: (0, z.jsx)(`input`, {
                                        type: `checkbox`,
                                        checked: C.length > 0 && T.length === C.length,
                                        onChange: e => m(e.target.checked ? new Set(C.map(e => e.holiday_uu)) : new Set),
                                        "aria-label": `Select all`
                                    })
                                }), (0, z.jsxs)(`th`, { ...O(`title`),
                                    children: [`Name `, (0, z.jsx)(ge, {
                                        active: d.key === `title`,
                                        asc: d.asc
                                    })]
                                }), (0, z.jsxs)(`th`, { ...O(`date`),
                                    children: [`Date `, (0, z.jsx)(ge, {
                                        active: d.key === `date`,
                                        asc: d.asc
                                    })]
                                }), (0, z.jsx)(`th`, {
                                    children: `Day`
                                }), (0, z.jsxs)(`th`, { ...O(`type`),
                                    children: [`Type `, (0, z.jsx)(ge, {
                                        active: d.key === `type`,
                                        asc: d.asc
                                    })]
                                }), (0, z.jsx)(`th`, {
                                    children: `Location(s)`
                                }), (0, z.jsx)(`th`, {
                                    style: {
                                        width: `116px`,
                                        textTransform: `uppercase`,
                                        fontSize: `11px`,
                                        letterSpacing: `0.04em`
                                    },
                                    children: `Action`
                                })]
                            })
                        }), (0, z.jsxs)(`tbody`, {
                            children: [C.map(e => (0, z.jsxs)(`tr`, {
                                children: [(0, z.jsx)(`td`, {
                                    children: (0, z.jsx)(`input`, {
                                        type: `checkbox`,
                                        checked: p.has(e.holiday_uu),
                                        onChange: () => k(e.holiday_uu),
                                        "aria-label": `Select ${e.title}`
                                    })
                                }), (0, z.jsx)(`td`, {
                                    children: e.title
                                }), (0, z.jsx)(`td`, {
                                    style: {
                                        whiteSpace: `nowrap`
                                    },
                                    children: e.date
                                }), (0, z.jsxs)(`td`, {
                                    style: {
                                        whiteSpace: `nowrap`
                                    },
                                    children: [e.day, e.is_weekend && (0, z.jsx)(`span`, {
                                        className: `chip cl`,
                                        style: {
                                            marginLeft: `6px`
                                        },
                                        children: `weekend`
                                    })]
                                }), (0, z.jsx)(`td`, {
                                    children: (0, z.jsx)(D, {
                                        type: e.type
                                    })
                                }), (0, z.jsx)(`td`, {
                                    children: (0, z.jsx)(M, {
                                        locations: e.locations,
                                        duplicateNames: S
                                    })
                                }), (0, z.jsx)(`td`, {
                                    children: (0, z.jsxs)(`span`, {
                                        style: {
                                            display: `inline-flex`,
                                            gap: `6px`,
                                            alignItems: `center`
                                        },
                                        children: [i && (0, z.jsx)(`button`, {
                                            type: `button`,
                                            className: `hol-icon-btn`,
                                            title: `Calendars`,
                                            "aria-label": `Calendars for ${e.title}`,
                                            onClick: () => i(e),
                                            children: (0, z.jsxs)(`svg`, {
                                                width: `14`,
                                                height: `14`,
                                                viewBox: `0 0 16 16`,
                                                fill: `none`,
                                                stroke: `currentColor`,
                                                strokeWidth: `1.5`,
                                                strokeLinecap: `round`,
                                                strokeLinejoin: `round`,
                                                children: [(0, z.jsx)(`rect`, {
                                                    x: `2`,
                                                    y: `2.67`,
                                                    width: `12`,
                                                    height: `11.33`,
                                                    rx: `1.33`
                                                }), (0, z.jsx)(`path`, {
                                                    d: `M2 6h12M5.33 1v2.67M10.67 1v2.67`
                                                })]
                                            })
                                        }), n && (0, z.jsx)(`button`, {
                                            type: `button`,
                                            className: `hol-icon-btn`,
                                            title: `Edit`,
                                            "aria-label": `Edit ${e.title}`,
                                            onClick: () => n(e),
                                            children: (0, z.jsx)(`svg`, {
                                                width: `14`,
                                                height: `14`,
                                                viewBox: `0 0 16 16`,
                                                fill: `none`,
                                                stroke: `currentColor`,
                                                strokeWidth: `1.5`,
                                                strokeLinecap: `round`,
                                                strokeLinejoin: `round`,
                                                children: (0, z.jsx)(`path`, {
                                                    d: `M11.5 1.5l3 3L5 14H2v-3L11.5 1.5z`
                                                })
                                            })
                                        }), r && (0, z.jsx)(`button`, {
                                            type: `button`,
                                            className: `hol-icon-btn`,
                                            title: `Delete`,
                                            "aria-label": `Delete ${e.title}`,
                                            onClick: () => r(e),
                                            children: (0, z.jsx)(`svg`, {
                                                width: `14`,
                                                height: `14`,
                                                viewBox: `0 0 16 16`,
                                                fill: `none`,
                                                stroke: `currentColor`,
                                                strokeWidth: `1.5`,
                                                strokeLinecap: `round`,
                                                strokeLinejoin: `round`,
                                                children: (0, z.jsx)(`path`, {
                                                    d: `M2 4h12M5.33 4V2.67a1.33 1.33 0 011.34-1.34h2.66a1.33 1.33 0 011.34 1.34V4m2 0v9.33a1.33 1.33 0 01-1.34 1.34H4.67a1.33 1.33 0 01-1.34-1.34V4h9.34z`
                                                })
                                            })
                                        })]
                                    })
                                })]
                            }, e.holiday_uu)), !C.length && (0, z.jsx)(`tr`, {
                                children: (0, z.jsx)(`td`, {
                                    colSpan: 7,
                                    children: (0, z.jsx)(`div`, {
                                        className: `hol-empty`,
                                        children: c.data ? (0, z.jsxs)(z.Fragment, {
                                            children: [(0, z.jsx)(`div`, {
                                                className: `hol-empty-t`,
                                                children: N ? `No holidays match these filters` : F ? `No holidays match that search` : `No holidays yet`
                                            }), (0, z.jsx)(`div`, {
                                                className: `hol-empty-s`,
                                                children: N ? `Clear the filter, or widen the search.` : F ? `Try a different name or location.` : `Add one, or import a sheet for ${e}.`
                                            })]
                                        }) : (0, z.jsxs)(`div`, {
                                            className: `hol-empty-t`,
                                            children: [`Loading `, e, `…`]
                                        })
                                    })
                                })
                            })]
                        })]
                    })
                })
            })]
        }), w && (0, z.jsxs)(`div`, {
            className: `p2-card`,
            style: {
                marginTop: `16px`
            },
            children: [(0, z.jsx)(`div`, {
                className: `p2-card-title`,
                children: (0, z.jsxs)(`span`, {
                    children: [`Location Coverage Matrix · `, e]
                })
            }), (0, z.jsx)(`div`, {
                className: `hol-mx`,
                children: (0, z.jsxs)(`table`, {
                    children: [(0, z.jsx)(`thead`, {
                        children: (0, z.jsxs)(`tr`, {
                            children: [(0, z.jsx)(`th`, {
                                className: `hol-mx-h1`,
                                children: `Location`
                            }), w.holidays.map(e => (0, z.jsx)(`th`, {
                                title: e.date ? ? ``,
                                children: e.title
                            }, e.holiday_uu))]
                        })
                    }), (0, z.jsx)(`tbody`, {
                        children: w.locations.map(e => (0, z.jsxs)(`tr`, {
                            children: [(0, z.jsx)(`td`, {
                                className: `hol-mx-c1`,
                                children: e
                            }), w.holidays.map(t => {
                                let n = t.locations.find(t => t.name === e);
                                return n ? (0, z.jsx)(`td`, {
                                    children: (0, z.jsx)(`span`, {
                                        className: `hol-mx-m${n.is_optional?` o`:``}`,
                                        "aria-label": n.is_optional ? `Optional` : `Mandatory`,
                                        children: n.is_optional ? `O` : `M`
                                    })
                                }, t.holiday_uu) : (0, z.jsx)(`td`, {
                                    children: (0, z.jsx)(`span`, {
                                        className: `hol-mx-m n`,
                                        "aria-label": `Not included`,
                                        children: `—`
                                    })
                                }, t.holiday_uu)
                            })]
                        }, e))
                    })]
                })
            })]
        })]
    })
}

function ve({
    today: e,
    locations: t = []
}) {
    let [n, o] = (0, R.useState)(`cal`), [s, l] = (0, R.useState)(() => Number(e.slice(0, 4))), [u, d] = (0, R.useState)(null), [f, p] = (0, R.useState)(null), [m, h] = (0, R.useState)(new Map), [b, w] = (0, R.useState)(null), [E, D] = (0, R.useState)(!1), j = g(), {
        toast: M
    } = i(), N = I(), B = t.length ? t : N.data ? .locations ? ? [], H = c(j.data ? .multicity_enabled ? ? !1).data ? .rules, U = P(s), W = (0, R.useMemo)(() => {
        let e = new Set;
        for (let t of U.data ? .warnings.duplicate_cities ? ? [])
            for (let n of t.spellings) e.add(n);
        return e
    }, [U.data]), G = F(), K = k(), q = C(), J = x(), ee = v(), Y = y(), te = K.isPending || q.isPending, X = K.error ? ? q.error, Z = r(X), ne = X instanceof Error && !Z ? X.message : null, Q = () => {
        d(null), K.reset(), q.reset()
    };
    return (0, z.jsxs)(z.Fragment, {
        children: [(0, z.jsxs)(A, {
            panelId: `hol-admin`,
            subtitle: `Company holidays, multi-location calendars & absence overlay`,
            activeTab: n,
            onTabChange: o,
            showV2: !1,
            tabs: [{
                key: `cal`,
                label: `Calendar`
            }, {
                key: `list`,
                label: `Holiday List`,
                count: U.data ? .kpis.total ? ? null
            }, {
                key: `rules`,
                label: `Calendar Rules`
            }, {
                key: `kai`,
                label: `✨ Kai`,
                v2only: !0
            }],
            children: [n === `cal` && (0, z.jsx)(S, {
                isAdmin: !0,
                locations: B,
                rules: H,
                today: e,
                onAddHoliday: e => d({
                    mode: `create`,
                    presetDate: e
                }),
                onAddEvent: e => w(e)
            }), n === `list` && (0, z.jsx)(_e, {
                year: s,
                onYearChange: l,
                onAdd: () => d({
                    mode: `create`
                }),
                onEdit: e => d({
                    mode: `edit`,
                    row: e
                }),
                onDelete: e => {
                    J.mutate(e.holiday_uu, {
                        onSuccess: () => M({
                            variant: `success`,
                            title: `Deleted “${e.title}”`
                        }),
                        onError: e => M({
                            variant: `error`,
                            title: e instanceof Error ? e.message : `Delete failed`
                        })
                    })
                },
                onCalendars: e => {
                    p(e);
                    let t = new Map;
                    for (let n of e.calendar_rule_uus) t.set(n, !1);
                    h(t)
                },
                onBulkDelete: e => {
                    ee.mutate(e, {
                        onSuccess: e => {
                            if (e.failed.length) {
                                M({
                                    variant: `error`,
                                    title: `Deleted ${e.deleted.length}, ${e.failed.length} failed`
                                });
                                return
                            }
                            M({
                                variant: `success`,
                                title: `Deleted ${e.deleted.length} holidays`
                            })
                        },
                        onError: e => M({
                            variant: `error`,
                            title: e instanceof Error ? e.message : `Bulk delete failed`
                        })
                    })
                },
                onImport: () => D(!0)
            }), n === `rules` && (0, z.jsx)(ie, {
                multicityEnabled: j.data ? .multicity_enabled ? ? !1
            })]
        }), (0, z.jsx)(a, {
            open: u !== null,
            onOpenChange: e => {
                e || Q()
            },
            icon: `📅`,
            title: u ? .mode === `edit` ? `Edit Holiday` : `Add Holiday`,
            subtitle: `Declare a holiday and pick the locations it applies to.`,
            size: `wide`,
            children: u !== null && (0, z.jsx)(L, {
                locations: B,
                duplicateNames: W,
                rules: H ? .length ? H : void 0,
                existing: u.mode === `edit` ? u.row : null,
                presetDate: u.mode === `create` ? u.presetDate : null,
                saving: te,
                errors: Z,
                errorMessage: ne,
                onCancel: Q,
                onSave: e => {
                    if (u ? .mode === `edit`) {
                        q.mutate({
                            uu: u.row.holiday_uu,
                            payload: e
                        }, {
                            onSuccess: () => {
                                Q(), M({
                                    variant: `success`,
                                    title: `Holiday updated`
                                })
                            }
                        });
                        return
                    }
                    K.mutate(e, {
                        onSuccess: () => {
                            Q(), M({
                                variant: `success`,
                                title: `Holiday created`
                            })
                        }
                    })
                }
            }, u.mode === `edit` ? u.row.holiday_uu : `create`)
        }), (0, z.jsx)(a, {
            open: b !== null,
            onOpenChange: e => {
                e || (w(null), Y.reset())
            },
            icon: `📅`,
            title: `Add Event`,
            subtitle: `Create a company event for the selected day.`,
            children: b !== null && (0, z.jsx)(V, {
                presetDate: b,
                saving: Y.isPending,
                errorMessage: Y.error instanceof Error ? Y.error.message : null,
                onCancel: () => {
                    w(null), Y.reset()
                },
                onSave: e => {
                    Y.mutate(e, {
                        onSuccess: () => {
                            w(null), Y.reset(), M({
                                variant: `success`,
                                title: `Event created`
                            })
                        },
                        onError: e => M({
                            variant: `error`,
                            title: e instanceof Error ? e.message : `Event creation failed`
                        })
                    })
                }
            }, b)
        }), (0, z.jsx)(a, {
            open: E,
            onOpenChange: D,
            icon: `📥`,
            title: `Import Holidays`,
            subtitle: `Upload a sheet, review what will change, then commit.`,
            size: `xwide`,
            children: E && (0, z.jsx)(le, {
                onDownloadTemplate: () => {
                    window.location.href = _()
                },
                onPreview: T,
                onCommit: async (e, t) => {
                    let n = await O(e, t);
                    return await G(), n
                },
                onClose: () => D(!1)
            })
        }), (0, z.jsxs)(a, {
            open: f !== null,
            onOpenChange: e => {
                e || p(null)
            },
            icon: `📅`,
            title: `Calendars for «${f?.title??``}»`,
            subtitle: f ? .date && f ? .day ? `${f.date} · ${f.day}` : void 0,
            size: `wide`,
            footer: (0, z.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    justifyContent: `space-between`
                },
                children: [(0, z.jsx)(`button`, {
                    className: `btn bs bsm`,
                    onClick: () => p(null),
                    children: `Close`
                }), (0, z.jsx)(`button`, {
                    className: `btn bp bsm`,
                    disabled: q.isPending,
                    onClick: () => {
                        f && q.mutate({
                            uu: f.holiday_uu,
                            payload: {
                                title: f.title,
                                start_date: f.date ? ? ``,
                                cities: f.locations.map(e => ({
                                    name: e.name,
                                    is_optional: !!e.is_optional
                                })),
                                calendar_rule_uus: [...m.keys()]
                            }
                        }, {
                            onSuccess: () => {
                                p(null), M({
                                    variant: `success`,
                                    title: `Calendars updated`
                                })
                            }
                        })
                    },
                    children: q.isPending ? `Saving…` : `✓ Done`
                })]
            }),
            children: [f && H && H.length > 0 && (0, z.jsxs)(`div`, {
                children: [(0, z.jsxs)(`p`, {
                    style: {
                        fontSize: `12.5px`,
                        color: `var(--ink-muted)`,
                        marginBottom: `14px`
                    },
                    children: [`A holiday is only visible to employees whose assigned calendar contains it. Optional/Mandatory is set `, (0, z.jsx)(`b`, {
                        children: `per calendar`
                    }), ` — the same day can be optional for one team and mandatory for another.`]
                }), (0, z.jsx)(`div`, {
                    className: `hol-cgrid`,
                    children: H.map(e => {
                        let t = m.has(e.rule_uu),
                            n = m.get(e.rule_uu) ? ? !1;
                        return (0, z.jsxs)(`div`, {
                            className: `hol-crow${t?` on`:``}`,
                            children: [(0, z.jsxs)(`label`, {
                                className: `hol-crow-l`,
                                children: [(0, z.jsx)(`input`, {
                                    type: `checkbox`,
                                    checked: t,
                                    onChange: t => h(n => {
                                        let r = new Map(n);
                                        return t.target.checked ? r.set(e.rule_uu, !1) : r.delete(e.rule_uu), r
                                    })
                                }), (0, z.jsxs)(`span`, {
                                    className: `hol-crow-n`,
                                    children: [e.name, e.is_default && (0, z.jsx)(`span`, {
                                        style: {
                                            marginLeft: 8,
                                            fontSize: `10.5px`,
                                            fontWeight: 700,
                                            color: `var(--success, #22c55e)`
                                        },
                                        children: `● Default`
                                    })]
                                })]
                            }), (0, z.jsxs)(`span`, {
                                style: {
                                    fontSize: `11.5px`,
                                    color: `var(--ink-muted)`,
                                    whiteSpace: `nowrap`
                                },
                                children: [e.employee_count, ` employees`]
                            }), (0, z.jsxs)(`span`, {
                                className: `hol-seg`,
                                children: [(0, z.jsx)(`button`, {
                                    type: `button`,
                                    className: `hol-segb${n?``:` on`}`,
                                    disabled: !t,
                                    onClick: () => h(t => {
                                        let n = new Map(t);
                                        return n.set(e.rule_uu, !1), n
                                    }),
                                    children: `Mandatory`
                                }), (0, z.jsx)(`button`, {
                                    type: `button`,
                                    className: `hol-segb opt${n?` on`:``}`,
                                    disabled: !t,
                                    onClick: () => h(t => {
                                        let n = new Map(t);
                                        return n.set(e.rule_uu, !0), n
                                    }),
                                    children: `Optional`
                                })]
                            })]
                        }, e.rule_uu)
                    })
                }), (0, z.jsxs)(`p`, {
                    style: {
                        fontSize: `11.5px`,
                        fontWeight: 600,
                        marginTop: `10px`
                    },
                    children: [`In `, m.size, ` `, m.size === 1 ? `calendar` : `calendars`, ` · reaches `, H.filter(e => m.has(e.rule_uu)).reduce((e, t) => e + t.employee_count, 0), ` `, `employees`]
                })]
            }), f && (!H || H.length === 0) && (0, z.jsxs)(`div`, {
                className: `hol-empty`,
                children: [(0, z.jsx)(`div`, {
                    className: `hol-empty-t`,
                    children: `No calendar rules`
                }), (0, z.jsx)(`div`, {
                    className: `hol-empty-s`,
                    children: `Calendar rules are not enabled. Go to the Calendar Rules tab to create one.`
                })]
            })]
        })]
    })
}

function ye() {
    let e = new Date,
        t = e => String(e).padStart(2, `0`);
    return `${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`
}

function be() {
    return (0, z.jsx)(s, {
        allow: [`admin`, `ceo`],
        to: `/holiday`,
        children: (0, z.jsx)(ve, {
            today: ye()
        })
    })
}
export {
    be as component
};