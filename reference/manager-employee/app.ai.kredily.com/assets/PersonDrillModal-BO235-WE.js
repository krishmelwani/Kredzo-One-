import {
    t as e
} from "./jsx-runtime-BqYSgJeI.js";
import {
    n as t
} from "./Toast-3fL0CG5X.js";
import "./ui-DNbO7hJK.js";
import {
    t as n
} from "./Modal-C3p2NS52.js";
import {
    a as r,
    l as i,
    r as a,
    u as o
} from "./bits-AUt4oddJ.js";
import {
    _ as s,
    ct as c,
    v as l
} from "./use-learn-CLzHll5K.js";
var u = e(),
    d = {
        border: `1px solid rgba(15,18,30,.08)`,
        borderRadius: 12,
        padding: 10
    };

function f({
    employeeId: e,
    name: f,
    meta: p,
    onClose: m,
    scope: h = `admin`
}) {
    let {
        dayLabel: g
    } = o(), {
        toast: _
    } = t(), v = s(h, e), y = l(h), b = v.data, x = b ? .items ? ? [], S = b ? .total ? ? 0, C = b ? .funnels ? .completed ? ? x.filter(e => e.status === `completed`).length, w = b ? .avg_score;
    return (0, u.jsxs)(n, {
        open: !0,
        onOpenChange: e => !e && m(),
        icon: `👤`,
        title: f,
        subtitle: `${p} · proficiency & enrollments`,
        footer: (0, u.jsxs)(u.Fragment, {
            children: [(0, u.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: m,
                children: `Close`
            }), (0, u.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                disabled: y.isPending || !b || S - C <= 0,
                title: b && S - C <= 0 ? `Nothing pending for this person` : void 0,
                onClick: () => y.mutate(e, {
                    onSuccess: () => _({
                        variant: `success`,
                        title: `Reminder queued for ${f} 🔔`
                    }),
                    onError: e => {
                        let t = e instanceof c ? e.code : ``;
                        _(t === `THROTTLED` ? {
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
                }),
                children: `Send reminder`
            })]
        }),
        children: [(0, u.jsx)(`div`, {
            style: {
                display: `grid`,
                gridTemplateColumns: `repeat(3,1fr)`,
                gap: 9,
                marginBottom: 14
            },
            children: [
                [`Enrollments`, String(S)],
                [`Completed`, String(C)],
                [`Avg score`, w == null ? `—` : `${w}%`]
            ].map(([e, t]) => (0, u.jsxs)(`div`, {
                style: d,
                children: [(0, u.jsx)(`div`, {
                    style: {
                        fontSize: 9.5,
                        fontWeight: 800,
                        textTransform: `uppercase`,
                        color: `var(--ink-subtle)`
                    },
                    children: e
                }), (0, u.jsx)(`div`, {
                    style: {
                        fontSize: 17,
                        fontWeight: 800
                    },
                    children: t
                })]
            }, e))
        }), v.isError ? (0, u.jsx)(`div`, {
            style: {
                fontSize: 12.5,
                color: `var(--ink-muted)`
            },
            children: `Couldn’t load this person’s enrollments. Please retry.`
        }) : x.length ? (0, u.jsxs)(u.Fragment, {
            children: [x.map(e => (0, u.jsxs)(`div`, {
                className: `lrn-row`,
                children: [(0, u.jsxs)(`div`, {
                    style: {
                        flex: 1,
                        minWidth: 0
                    },
                    children: [(0, u.jsxs)(`div`, {
                        className: `lrn-row-t`,
                        children: [e.journey_id == null ? `📗` : `🛤`, ` `, e.journey_title ? ? e.course_title ? ? `—`]
                    }), (0, u.jsxs)(`div`, {
                        className: `lrn-row-s`,
                        children: [`Due `, e.due_date ? g(e.due_date) : `—`, ` · `, i(e.src), `-assigned`, e.score_pct == null ? `` : ` · score ${e.score_pct}%`]
                    })]
                }), (0, u.jsx)(a, {
                    pct: e.progress_pct,
                    width: 110
                }), (0, u.jsxs)(`b`, {
                    style: {
                        fontSize: 11.5,
                        width: 34,
                        textAlign: `right`
                    },
                    children: [e.progress_pct, `%`]
                }), (0, u.jsx)(r, {
                    status: e.status
                })]
            }, e.id)), S > x.length && (0, u.jsxs)(`div`, {
                style: {
                    fontSize: 11,
                    color: `var(--ink-subtle)`,
                    marginTop: 6
                },
                children: [`showing `, x.length, ` of `, S, ` enrollments — KPIs above cover all of them`]
            })]
        }) : v.isLoading ? (0, u.jsx)(`div`, {
            style: {
                fontSize: 12.5,
                color: `var(--ink-muted)`
            },
            children: `Loading…`
        }) : (0, u.jsx)(`div`, {
            style: {
                fontSize: 12.5,
                color: `var(--ink-muted)`
            },
            children: `No enrollments yet — assign a journey to get them started.`
        })]
    })
}
export {
    f as t
};