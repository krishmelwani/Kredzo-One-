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
    t as a
} from "./Modal-C3p2NS52.js";
import {
    a as o,
    l as s,
    r as ee,
    t as c,
    u as l
} from "./bits-AUt4oddJ.js";
import {
    F as te,
    I as u,
    b as d,
    ct as f,
    t as p
} from "./use-learn-CLzHll5K.js";
import {
    a as m,
    c as h,
    i as g,
    n as ne,
    o as re,
    r as _,
    s as v,
    t as ie
} from "./table-C8Wxrdig.js";
import {
    t as ae
} from "./AssignOverlay-2j_ISt6v.js";
import {
    t as oe
} from "./PersonDrillModal-BO235-WE.js";
var y = e(t(), 1),
    b = n(),
    x = {
        not_started: `Not started`,
        in_progress: `In progress`,
        completed: `Completed`,
        overdue: `Overdue`
    },
    S = [`department`, `learning`, `status`, `src`];

function C() {
    let {
        dayLabel: e
    } = l(), {
        formatNumber: t
    } = r(), {
        toast: n
    } = i(), [C, w] = (0, y.useState)(``), [T, E] = (0, y.useState)(``), [D, O] = (0, y.useState)({}), [k, A] = (0, y.useState)(null), [j, M] = (0, y.useState)(null), [N, P] = (0, y.useState)({
        col: null,
        dir: 1
    }), [F, I] = (0, y.useState)(1), [L, R] = (0, y.useState)(25), [z, B] = (0, y.useState)(!1), [V, H] = (0, y.useState)(null), [U, W] = (0, y.useState)(!1), G = te(), K = u();
    (0, y.useEffect)(() => {
        let e = setTimeout(() => {
            E(C), I(1)
        }, 300);
        return () => clearTimeout(e)
    }, [C]);
    let q = e => {
            P(t => t.col === e ? {
                col: e,
                dir: t.dir === 1 ? -1 : 1
            } : {
                col: e,
                dir: 1
            }), I(1)
        },
        se = (0, y.useMemo)(() => {
            let e = {};
            for (let t of S) D[t] ? .length && (e[t] = D[t]);
            return e
        }, [D]),
        J = {
            q: T || void 0,
            ...se,
            ordering: N.col ? `${N.dir===-1?`-`:``}${N.col}` : void 0,
            limit: L,
            offset: (F - 1) * L
        },
        Y = d(J),
        X = Y.data,
        Z = X ? .facets,
        Q = X ? .aggregates,
        ce = X ? .total ? ? 0,
        le = Q ? .total ? Math.round(100 * Q.rule_sourced / Q.total) : 0,
        ue = Q ? .total ? Math.round(100 * Q.completed / Q.total) : 0,
        de = {
            department: Z ? .departments ? ? [],
            learning: (Z ? .learning ? ? []).filter(e => e.id != null).map(e => ({
                value: `${e.kind}:${e.id}`,
                label: `${e.kind===`journey`?`🛤`:`📗`} ${e.title}`
            })),
            status: (Z ? .statuses ? ? []).map(e => ({
                value: e,
                label: x[e] ? ? e
            })),
            src: (Z ? .sources ? ? []).map(e => ({
                value: e,
                label: s(e)
            }))
        },
        $ = (e, t) => A({
            col: e,
            anchor: h(t)
        }),
        fe = (e, t) => G.mutate(e, {
            onSuccess: () => n({
                variant: `success`,
                title: `Reminder queued for ${t} 🔔`
            }),
            onError: e => {
                let t = e instanceof f ? e.code : ``;
                n(t === `THROTTLED` ? {
                    variant: `info`,
                    title: `Already reminded today`
                } : t === `NOTHING_PENDING` ? {
                    variant: `info`,
                    title: `Nothing pending for this person`
                } : {
                    variant: `error`,
                    title: `Couldn’t queue the reminder — please retry`
                })
            }
        });
    return Y.isError ? (0, b.jsx)(`div`, {
        className: `p2-card`,
        children: `Couldn’t load enrollments. Please retry.`
    }) : (0, b.jsxs)(b.Fragment, {
        children: [(0, b.jsxs)(`div`, {
            className: `p2-kpi k4`,
            children: [(0, b.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, b.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Enrollments`
                }), (0, b.jsx)(`div`, {
                    className: `p2-kpi-val`,
                    children: t(Q ? .total ? ? 0, 0)
                }), (0, b.jsxs)(`div`, {
                    className: `p2-kpi-sub`,
                    children: [`across `, t(Q ? .people ? ? 0, 0), ` people`]
                })]
            }), (0, b.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, b.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Rule-sourced`
                }), (0, b.jsxs)(`div`, {
                    className: `p2-kpi-val v-brand`,
                    children: [le, `%`]
                }), (0, b.jsx)(`div`, {
                    className: `p2-kpi-sub`,
                    children: `automation wedge`
                })]
            }), (0, b.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, b.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Completed`
                }), (0, b.jsx)(`div`, {
                    className: `p2-kpi-val v-green`,
                    children: t(Q ? .completed ? ? 0, 0)
                }), (0, b.jsxs)(`div`, {
                    className: `p2-kpi-sub`,
                    children: [ue, `% all time`]
                })]
            }), (0, b.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, b.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Overdue`
                }), (0, b.jsx)(`div`, {
                    className: `p2-kpi-val v-red`,
                    children: Q ? .overdue ? ? 0
                }), (0, b.jsx)(`div`, {
                    className: `p2-kpi-sub`,
                    children: `nudge-eligible`
                })]
            })]
        }), (0, b.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, b.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [(0, b.jsx)(`span`, {
                    children: `All enrollments`
                }), (0, b.jsxs)(`span`, {
                    style: {
                        display: `flex`,
                        gap: 8,
                        flexWrap: `wrap`
                    },
                    children: [(0, b.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        disabled: !Q ? .overdue_people,
                        title: Q ? .overdue_people ? `${Q.overdue_people} overdue ${Q.overdue_people===1?`learner`:`learners`}` : `No overdue learners right now`,
                        onClick: () => W(!0),
                        children: `🔔 Bulk reminders`
                    }), (0, b.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        onClick: () => B(!0),
                        children: `＋ Assign learning`
                    })]
                })]
            }), (0, b.jsxs)(`div`, {
                className: `tbl-toolbar`,
                children: [(0, b.jsx)(re, {
                    value: C,
                    onChange: w,
                    placeholder: `Search employees…`
                }), (0, b.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    style: {
                        flexShrink: 0
                    },
                    onClick: e => M(h(e)),
                    children: `⨁ Filter`
                }), (0, b.jsx)(`span`, {
                    style: {
                        marginLeft: `auto`
                    },
                    children: (0, b.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: async () => {
                            try {
                                let {
                                    text: e,
                                    filename: r,
                                    total: i,
                                    returned: a
                                } = await p(J), o = URL.createObjectURL(new Blob([e], {
                                    type: `text/csv`
                                })), s = document.createElement(`a`);
                                s.href = o, s.download = r, s.click(), URL.revokeObjectURL(o), n({
                                    variant: `success`,
                                    title: a < i ? `Exported ${t(a,0)} of ${t(i,0)} rows (server cap)` : `Exported ${t(a,0)} rows`
                                })
                            } catch {
                                n({
                                    variant: `error`,
                                    title: `Export failed — please retry`
                                })
                            }
                        },
                        children: `⬇ Export`
                    })
                })]
            }), (0, b.jsx)(`div`, {
                className: `p2-tbl`,
                children: (0, b.jsx)(`div`, {
                    className: `lrn-tbl-scroll`,
                    children: (0, b.jsxs)(`table`, {
                        className: `tbl-std no-std`,
                        children: [(0, b.jsx)(`thead`, {
                            children: (0, b.jsxs)(`tr`, {
                                children: [(0, b.jsx)(v, {
                                    label: `Employee`,
                                    col: `employee_name`,
                                    sort: N,
                                    onSort: q
                                }), (0, b.jsx)(_, {
                                    label: `Dept`,
                                    col: `department`,
                                    sort: N,
                                    onSort: q,
                                    onFunnel: $,
                                    filtered: !!D.department ? .length
                                }), (0, b.jsx)(_, {
                                    label: `Learning`,
                                    col: `learning`,
                                    sort: N,
                                    sortable: !1,
                                    onFunnel: $,
                                    filtered: !!D.learning ? .length
                                }), (0, b.jsx)(v, {
                                    label: `Progress`,
                                    col: `progress_pct`,
                                    sort: N,
                                    onSort: q
                                }), (0, b.jsx)(_, {
                                    label: `Status`,
                                    col: `status`,
                                    sort: N,
                                    onSort: q,
                                    onFunnel: $,
                                    filtered: !!D.status ? .length
                                }), (0, b.jsx)(m, {
                                    label: `Score`
                                }), (0, b.jsx)(v, {
                                    label: `Due`,
                                    col: `due_date`,
                                    sort: N,
                                    onSort: q
                                }), (0, b.jsx)(_, {
                                    label: `Source`,
                                    col: `src`,
                                    sort: N,
                                    onSort: q,
                                    onFunnel: $,
                                    filtered: !!D.src ? .length
                                }), (0, b.jsx)(m, {})]
                            })
                        }), (0, b.jsxs)(`tbody`, {
                            children: [(X ? .items ? ? []).map(t => (0, b.jsxs)(`tr`, {
                                children: [(0, b.jsxs)(`td`, {
                                    style: {
                                        fontWeight: 700,
                                        whiteSpace: `nowrap`
                                    },
                                    children: [(0, b.jsx)(c, {
                                        name: t.employee_name,
                                        seed: t.employee_id
                                    }), ` `, t.employee_name, (0, b.jsx)(`div`, {
                                        style: {
                                            fontSize: 10,
                                            color: `var(--ink-subtle)`,
                                            fontWeight: 600,
                                            marginLeft: 34
                                        },
                                        children: t.employee_number
                                    })]
                                }), (0, b.jsx)(`td`, {
                                    children: t.department || `—`
                                }), (0, b.jsxs)(`td`, {
                                    style: {
                                        fontSize: 12
                                    },
                                    children: [t.journey_id == null ? `📗` : `🛤`, ` `, t.journey_title ? ? t.course_title ? ? `—`]
                                }), (0, b.jsx)(`td`, {
                                    children: (0, b.jsxs)(`div`, {
                                        style: {
                                            display: `flex`,
                                            alignItems: `center`,
                                            gap: 8
                                        },
                                        children: [(0, b.jsx)(ee, {
                                            pct: t.progress_pct,
                                            width: 70
                                        }), (0, b.jsxs)(`b`, {
                                            style: {
                                                fontSize: 11
                                            },
                                            children: [t.progress_pct, `%`]
                                        })]
                                    })
                                }), (0, b.jsx)(`td`, {
                                    children: (0, b.jsx)(o, {
                                        status: t.status
                                    })
                                }), (0, b.jsx)(`td`, {
                                    children: t.score_pct == null ? `—` : (0, b.jsxs)(`b`, {
                                        className: t.score_pct >= 75 ? `v-green` : `v-amber`,
                                        children: [t.score_pct, `%`]
                                    })
                                }), (0, b.jsx)(`td`, {
                                    children: e(t.due_date)
                                }), (0, b.jsx)(`td`, {
                                    children: (0, b.jsx)(`span`, {
                                        className: `chip ${t.src===`rule`?`ci`:`cl`}`,
                                        children: s(t.src)
                                    })
                                }), (0, b.jsxs)(`td`, {
                                    style: {
                                        textAlign: `right`,
                                        whiteSpace: `nowrap`
                                    },
                                    children: [t.status !== `completed` && (0, b.jsx)(`button`, {
                                        type: `button`,
                                        className: `btn bs bxs`,
                                        title: `Send reminder`,
                                        onClick: () => fe(t.employee_id, t.employee_name),
                                        children: `🔔`
                                    }), ` `, (0, b.jsx)(`button`, {
                                        type: `button`,
                                        className: `btn bs bxs`,
                                        onClick: () => H({
                                            id: t.employee_id,
                                            name: t.employee_name,
                                            meta: [t.employee_number, t.department].filter(Boolean).join(` · `)
                                        }),
                                        children: `View`
                                    })]
                                })]
                            }, t.id)), !X ? .items.length && (0, b.jsx)(`tr`, {
                                children: (0, b.jsx)(`td`, {
                                    colSpan: 9,
                                    style: {
                                        color: `var(--ink-muted)`
                                    },
                                    children: Y.isLoading ? `Loading…` : `No enrollments match`
                                })
                            })]
                        })]
                    })
                })
            }), (0, b.jsx)(g, {
                total: ce,
                page: F,
                pageSize: L,
                onPage: I,
                onPageSize: e => {
                    R(e), I(1)
                }
            })]
        }), k && (0, b.jsx)(ne, {
            anchor: k.anchor,
            values: de[k.col] ? ? [],
            current: D[k.col] ? ? [],
            onApply: e => {
                O(t => ({ ...t,
                    [k.col]: e
                })), I(1)
            },
            onClose: () => A(null)
        }), j && (0, b.jsx)(ie, {
            anchor: j,
            columns: [
                [`department`, `Dept`],
                [`learning`, `Learning`],
                [`status`, `Status`],
                [`src`, `Source`]
            ].map(([e, t]) => ({
                key: e,
                label: D[e] ? .length ? `${t} · ${D[e].length}` : t
            })),
            onPick: (e, t) => $(e, t),
            onClose: () => M(null)
        }), U && (0, b.jsx)(a, {
            open: !0,
            onOpenChange: e => !e && W(!1),
            icon: `🔔`,
            title: `Bulk reminders`,
            subtitle: `Company-wide, not just the filtered table`,
            footer: (0, b.jsxs)(b.Fragment, {
                children: [(0, b.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs`,
                    onClick: () => W(!1),
                    children: `Cancel`
                }), (0, b.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp`,
                    disabled: K.isPending,
                    onClick: () => K.mutate(void 0, {
                        onSuccess: e => {
                            W(!1), n({
                                variant: `success`,
                                title: e.queued ? `Reminders queued for ${e.queued} overdue ${e.queued===1?`learner`:`learners`}` : `Everyone overdue was already reminded today`
                            })
                        },
                        onError: () => n({
                            variant: `error`,
                            title: `Couldn’t queue bulk reminders — please retry`
                        })
                    }),
                    children: `Send reminders`
                })]
            }),
            children: (0, b.jsxs)(`div`, {
                style: {
                    fontSize: 13
                },
                children: [`Remind `, (0, b.jsx)(`b`, {
                    children: `all overdue learners company-wide`
                }), `? `, t(Q ? .overdue_people ? ? 0, 0), ` `, Q ? .overdue_people === 1 ? `person` : `people`, ` will each get one nudge (people already reminded today are skipped).`]
            })
        }), V && (0, b.jsx)(oe, {
            employeeId: V.id,
            name: V.name,
            meta: V.meta,
            onClose: () => H(null)
        }), z && (0, b.jsx)(ae, {
            onClose: () => B(!1)
        })]
    })
}
var w = C;
export {
    w as component
};