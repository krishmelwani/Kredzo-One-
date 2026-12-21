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
    a as r,
    r as i,
    t as a,
    u as o
} from "./bits-AUt4oddJ.js";
import {
    X as s,
    ct as c
} from "./use-learn-CLzHll5K.js";
import {
    a as l,
    c as u,
    i as d,
    l as f,
    n as p,
    o as m,
    r as h,
    s as g,
    t as _
} from "./table-C8Wxrdig.js";
import {
    t as v
} from "./PersonDrillModal-BO235-WE.js";
import {
    r as y,
    t as b
} from "./MgrOverview-PCD0sXrn.js";
import {
    t as x
} from "./TeamAssignModal-BEuwn8i2.js";
var S = e(t(), 1),
    C = n(),
    w = {
        not_started: `Not started`,
        in_progress: `In progress`,
        completed: `Completed`,
        overdue: `Overdue`
    },
    T = e => e.journey_title ? ? e.course_title ? ? `—`;

function E() {
    let {
        dayLabel: e
    } = o(), t = s(), {
        nudge: n,
        nudgeAll: E,
        pending: D
    } = y(), [O, k] = (0, S.useState)({}), [A, j] = (0, S.useState)(null), [M, N] = (0, S.useState)(null), [P, F] = (0, S.useState)(!1), [I, L] = (0, S.useState)(null), R = t.data ? .items ? ? [], z = f((0, S.useMemo)(() => R.filter(e => (!O.tgt ? .length || O.tgt.includes(T(e))) && (!O.st ? .length || O.st.includes(e.status))), [R, O]), {
        search: (e, t) => e.employee_name.toLowerCase().includes(t) || T(e).toLowerCase().includes(t),
        sortVals: {
            name: e => e.employee_name,
            tgt: T,
            prog: e => e.progress_pct,
            st: e => e.status,
            due: e => e.due_date ? ? ``,
            sc: e => e.score_pct ? ? -1
        },
        pageSize: 10
    }), B = {
        tgt: [...new Set(R.map(T))].sort().map(e => ({
            value: e,
            label: e
        })),
        st: [...new Set(R.map(e => e.status))].map(e => ({
            value: e,
            label: w[e] ? ? e
        }))
    }, V = (e, t) => j({
        col: e,
        anchor: u(t)
    }), H = R.filter(e => e.status === `overdue`).length;
    return t.isError ? (0, C.jsx)(`div`, {
        className: `p2-card`,
        children: (t.error instanceof c ? t.error.code : ``) === `FORBIDDEN` ? `Team Learners needs an employee context — partner accounts have no team.` : `Couldn’t load your team. Please retry.`
    }) : t.data ? t.data.team_size === 0 ? (0, C.jsx)(b, {
        what: `Team Learners`
    }) : (0, C.jsxs)(C.Fragment, {
        children: [(0, C.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, C.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [(0, C.jsx)(`span`, {
                    children: `Team enrollments`
                }), (0, C.jsxs)(`span`, {
                    style: {
                        display: `flex`,
                        gap: 8,
                        flexWrap: `wrap`
                    },
                    children: [(0, C.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        disabled: D || !H,
                        title: H ? `${H} overdue ${H===1?`enrollment`:`enrollments`}` : `Nobody overdue right now`,
                        onClick: E,
                        children: `🔔 Nudge overdue`
                    }), (0, C.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        onClick: () => F(!0),
                        children: `＋ Assign learning`
                    })]
                })]
            }), (0, C.jsxs)(`div`, {
                className: `tbl-toolbar`,
                children: [(0, C.jsx)(m, {
                    value: z.q,
                    onChange: z.setQ,
                    placeholder: `Search person, journey…`
                }), (0, C.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    style: {
                        flexShrink: 0
                    },
                    onClick: e => N(u(e)),
                    children: `⨁ Filter`
                })]
            }), (0, C.jsx)(`div`, {
                className: `p2-tbl`,
                children: (0, C.jsx)(`div`, {
                    className: `lrn-tbl-scroll`,
                    children: (0, C.jsxs)(`table`, {
                        className: `tbl-std no-std`,
                        children: [(0, C.jsx)(`thead`, {
                            children: (0, C.jsxs)(`tr`, {
                                children: [(0, C.jsx)(g, {
                                    label: `Person`,
                                    col: `name`,
                                    sort: z.sort,
                                    onSort: z.onSort
                                }), (0, C.jsx)(h, {
                                    label: `Journey`,
                                    col: `tgt`,
                                    sort: z.sort,
                                    onSort: z.onSort,
                                    onFunnel: V,
                                    filtered: !!O.tgt ? .length
                                }), (0, C.jsx)(g, {
                                    label: `Progress`,
                                    col: `prog`,
                                    sort: z.sort,
                                    onSort: z.onSort
                                }), (0, C.jsx)(h, {
                                    label: `Status`,
                                    col: `st`,
                                    sort: z.sort,
                                    onSort: z.onSort,
                                    onFunnel: V,
                                    filtered: !!O.st ? .length
                                }), (0, C.jsx)(g, {
                                    label: `Due`,
                                    col: `due`,
                                    sort: z.sort,
                                    onSort: z.onSort
                                }), (0, C.jsx)(g, {
                                    label: `Avg score`,
                                    col: `sc`,
                                    sort: z.sort,
                                    onSort: z.onSort
                                }), (0, C.jsx)(l, {})]
                            })
                        }), (0, C.jsxs)(`tbody`, {
                            children: [z.pageRows.map(t => (0, C.jsxs)(`tr`, {
                                children: [(0, C.jsxs)(`td`, {
                                    style: {
                                        fontWeight: 700,
                                        whiteSpace: `nowrap`
                                    },
                                    children: [(0, C.jsx)(a, {
                                        name: t.employee_name,
                                        seed: t.employee_id
                                    }), ` `, t.employee_name]
                                }), (0, C.jsx)(`td`, {
                                    children: T(t)
                                }), (0, C.jsx)(`td`, {
                                    children: (0, C.jsxs)(`div`, {
                                        style: {
                                            display: `flex`,
                                            alignItems: `center`,
                                            gap: 9
                                        },
                                        children: [(0, C.jsx)(i, {
                                            pct: t.progress_pct,
                                            width: `90px`
                                        }), (0, C.jsxs)(`b`, {
                                            style: {
                                                fontSize: 11.5
                                            },
                                            children: [t.progress_pct, `%`]
                                        })]
                                    })
                                }), (0, C.jsx)(`td`, {
                                    children: (0, C.jsx)(r, {
                                        status: t.status
                                    })
                                }), (0, C.jsx)(`td`, {
                                    children: e(t.due_date)
                                }), (0, C.jsx)(`td`, {
                                    children: t.score_pct == null ? `—` : (0, C.jsxs)(`b`, {
                                        className: t.score_pct >= 75 ? `v-green` : `v-amber`,
                                        children: [t.score_pct, `%`]
                                    })
                                }), (0, C.jsxs)(`td`, {
                                    style: {
                                        textAlign: `right`,
                                        whiteSpace: `nowrap`
                                    },
                                    children: [t.status !== `completed` && (0, C.jsx)(`button`, {
                                        type: `button`,
                                        className: `btn bs bxs`,
                                        title: `Send nudge`,
                                        disabled: D,
                                        onClick: () => n(t.employee_id, t.employee_name),
                                        children: `🔔`
                                    }), ` `, (0, C.jsx)(`button`, {
                                        type: `button`,
                                        className: `btn bs bxs`,
                                        onClick: () => L({
                                            id: t.employee_id,
                                            name: t.employee_name,
                                            meta: [t.employee_number, t.department].filter(Boolean).join(` · `) || `Your team`
                                        }),
                                        children: `View`
                                    })]
                                })]
                            }, t.id)), z.pageRows.length === 0 && (0, C.jsx)(`tr`, {
                                children: (0, C.jsx)(`td`, {
                                    colSpan: 7,
                                    style: {
                                        color: `var(--ink-muted)`
                                    },
                                    children: R.length ? `No team enrollments match` : `No team enrollments`
                                })
                            })]
                        })]
                    })
                })
            }), (0, C.jsx)(d, {
                total: z.filtered.length,
                page: z.page,
                pageSize: z.pageSize,
                onPage: z.setPage,
                onPageSize: z.setPageSize
            }), !t.data.complete && (0, C.jsxs)(`div`, {
                style: {
                    fontSize: 11,
                    color: `var(--ink-subtle)`,
                    marginTop: 6
                },
                children: [`showing `, R.length, ` of `, t.data.total, ` enrollments — the rest did not load; refresh to retry`]
            })]
        }), A && (0, C.jsx)(p, {
            anchor: A.anchor,
            values: B[A.col] ? ? [],
            current: O[A.col] ? ? [],
            onApply: e => {
                k(t => ({ ...t,
                    [A.col]: e
                })), z.setPage(1)
            },
            onClose: () => j(null)
        }), M && (0, C.jsx)(_, {
            anchor: M,
            columns: [
                [`tgt`, `Journey`],
                [`st`, `Status`]
            ].map(([e, t]) => ({
                key: e,
                label: O[e] ? .length ? `${t} · ${O[e].length}` : t
            })),
            onPick: (e, t) => V(e, t),
            onClose: () => N(null)
        }), I && (0, C.jsx)(v, {
            scope: `team`,
            employeeId: I.id,
            name: I.name,
            meta: I.meta,
            onClose: () => L(null)
        }), P && (0, C.jsx)(x, {
            onClose: () => F(!1)
        })]
    }) : (0, C.jsx)(`div`, {
        className: `p2-card`,
        style: {
            color: `var(--ink-muted)`
        },
        children: `Loading…`
    })
}
var D = E;
export {
    D as component
};