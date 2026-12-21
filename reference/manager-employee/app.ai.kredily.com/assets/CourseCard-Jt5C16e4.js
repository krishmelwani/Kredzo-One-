import {
    t as e
} from "./jsx-runtime-BqYSgJeI.js";
import {
    n as t
} from "./useNavigate-BdPvFcYt.js";
import {
    n
} from "./Toast-3fL0CG5X.js";
import "./ui-DNbO7hJK.js";
import {
    o as r,
    r as i,
    s as a
} from "./bits-AUt4oddJ.js";
import {
    L as o,
    T as s,
    n as c
} from "./use-learn-CLzHll5K.js";
var l = e();

function u({
    course: e,
    progress: u,
    reason: d,
    lesson: f
}) {
    let p = t(),
        {
            toast: m
        } = n(),
        {
            data: h
        } = s(),
        g = c(),
        _ = o(),
        v = (h ? .items ? ? []).find(t => t.course_id === e.id);
    return (0, l.jsxs)(`div`, {
        className: `lrn-ccard`,
        onClick: () => p({
            to: `/learn/employee/player/$courseId`,
            params: {
                courseId: String(e.id)
            },
            search: {
                les: f ? ? 0
            }
        }),
        children: [(0, l.jsxs)(`div`, {
            className: `lrn-cover`,
            style: {
                background: a(e.gradient)
            },
            children: [e.icon, (0, l.jsx)(`span`, {
                className: `lrn-dur`,
                children: r(e.duration_minutes)
            }), (0, l.jsx)(`button`, {
                type: `button`,
                className: `lrn-bmk`,
                title: `Bookmark`,
                onClick: t => {
                    t.stopPropagation(), v ? _.mutate(v.id, {
                        onSuccess: () => m({
                            variant: `info`,
                            title: `Bookmark removed`
                        })
                    }) : g.mutate({
                        course_id: e.id
                    }, {
                        onSuccess: () => m({
                            variant: `success`,
                            title: `Saved to bookmarks 🔖`
                        })
                    })
                },
                children: v ? `🔖` : `📑`
            })]
        }), (0, l.jsxs)(`div`, {
            className: `lrn-cbody`,
            children: [(0, l.jsx)(`div`, {
                className: `lrn-ct`,
                children: e.title
            }), (0, l.jsxs)(`div`, {
                className: `lrn-cm`,
                children: [e.category, e.level ? ` · ${e.level}` : ``]
            }), u != null && (0, l.jsxs)(l.Fragment, {
                children: [(0, l.jsx)(i, {
                    pct: u
                }), (0, l.jsxs)(`div`, {
                    className: `lrn-cm`,
                    style: {
                        marginTop: 4
                    },
                    children: [u, `% complete`]
                })]
            }), d && (0, l.jsxs)(`span`, {
                className: `lrn-reason`,
                children: [`✦ `, d]
            })]
        })]
    })
}
export {
    u as t
};