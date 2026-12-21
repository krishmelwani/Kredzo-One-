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
} from "./Toast-3fL0CG5X.js";
import "./ui-DNbO7hJK.js";
import {
    t as i
} from "./Modal-C3p2NS52.js";
import {
    t as a
} from "./bits-AUt4oddJ.js";
import {
    J as o,
    O as s,
    Z as c,
    ct as l
} from "./use-learn-CLzHll5K.js";
var u = e(t(), 1),
    d = n();

function f({
    course: e,
    onClose: t
}) {
    let {
        toast: n
    } = r(), f = c(), p = s({
        limit: 200
    }), m = o(), [h, g] = (0, u.useState)(e ? .id ? ? ``), [_, v] = (0, u.useState)(new Set), [y, b] = (0, u.useState)(``), x = f.data ? .heatmap ? ? [], S = e => v(t => {
        let n = new Set(t);
        return n.has(e) ? n.delete(e) : n.add(e), n
    }), C = x.length > 0 && x.every(e => _.has(e.employee_id));
    return (0, d.jsxs)(i, {
        open: !0,
        onOpenChange: e => !e && t(),
        icon: `🎯`,
        title: `Assign learning`,
        subtitle: `Your direct reports · one published course`,
        footer: (0, d.jsxs)(d.Fragment, {
            children: [(0, d.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: t,
                children: `Cancel`
            }), (0, d.jsxs)(`button`, {
                type: `button`,
                className: `btn bp`,
                disabled: m.isPending || !h || _.size === 0,
                onClick: () => m.mutate({
                    course_id: Number(h),
                    employee_ids: [..._],
                    ...y ? {
                        due_date: y
                    } : {}
                }, {
                    onSuccess: e => {
                        n({
                            variant: `success`,
                            title: e.created ? `Assigned to ${e.created} ${e.created===1?`person`:`people`}${e.skipped_existing?` · ${e.skipped_existing} already enrolled`:``}` : `Everyone selected was already enrolled`
                        }), t()
                    },
                    onError: e => {
                        let t = e instanceof l ? e.code : ``;
                        n({
                            variant: `error`,
                            title: t === `NOT_IN_TEAM` ? `Only your direct reports can be assigned` : t === `NOT_FOUND` ? `That course is not published` : `Couldn’t assign — please retry`
                        })
                    }
                }),
                children: [`Assign to `, _.size || ``, ` `, _.size === 1 ? `person` : `people`]
            })]
        }),
        children: [(0, d.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, d.jsx)(`label`, {
                className: `form-label`,
                htmlFor: `lrn-team-assign-course`,
                children: `Course`
            }), e ? (0, d.jsx)(`input`, {
                id: `lrn-team-assign-course`,
                className: `form-input`,
                value: e.title,
                readOnly: !0
            }) : (0, d.jsxs)(`select`, {
                id: `lrn-team-assign-course`,
                className: `form-input`,
                value: h,
                onChange: e => g(e.target.value ? Number(e.target.value) : ``),
                children: [(0, d.jsx)(`option`, {
                    value: ``,
                    children: `Pick a published course…`
                }), (p.data ? .items ? ? []).map(e => (0, d.jsxs)(`option`, {
                    value: e.id,
                    children: [e.icon, ` `, e.title]
                }, e.id))]
            })]
        }), (0, d.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, d.jsx)(`label`, {
                className: `form-label`,
                htmlFor: `lrn-team-assign-due`,
                children: `Due date (optional)`
            }), (0, d.jsx)(`input`, {
                id: `lrn-team-assign-due`,
                className: `form-input`,
                type: `date`,
                value: y,
                onChange: e => b(e.target.value)
            })]
        }), (0, d.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, d.jsxs)(`div`, {
                className: `form-label`,
                style: {
                    display: `flex`,
                    justifyContent: `space-between`
                },
                children: [(0, d.jsx)(`span`, {
                    children: `People`
                }), x.length > 0 && (0, d.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bxs`,
                    onClick: () => v(C ? new Set : new Set(x.map(e => e.employee_id))),
                    children: C ? `Clear` : `Select all`
                })]
            }), x.map(e => (0, d.jsxs)(`label`, {
                className: `lrn-row`,
                style: {
                    cursor: `pointer`
                },
                children: [(0, d.jsx)(`input`, {
                    type: `checkbox`,
                    checked: _.has(e.employee_id),
                    onChange: () => S(e.employee_id)
                }), (0, d.jsx)(a, {
                    name: e.name,
                    seed: e.employee_id
                }), (0, d.jsx)(`div`, {
                    style: {
                        flex: 1,
                        minWidth: 0
                    },
                    children: (0, d.jsx)(`div`, {
                        className: `lrn-row-t`,
                        children: e.name
                    })
                })]
            }, e.employee_id)), f.isLoading && (0, d.jsx)(`div`, {
                style: {
                    fontSize: 12,
                    color: `var(--ink-muted)`
                },
                children: `Loading your team…`
            }), !f.isLoading && x.length === 0 && (0, d.jsx)(`div`, {
                style: {
                    fontSize: 12,
                    color: `var(--ink-muted)`
                },
                children: `No direct reports are assigned to you.`
            })]
        })]
    })
}
export {
    f as t
};