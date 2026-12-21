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
    i as a,
    o,
    s
} from "./bits-AUt4oddJ.js";
import {
    H as c,
    O as l,
    k as u,
    x as d
} from "./use-learn-CLzHll5K.js";
import {
    t as f
} from "./CourseCard-Jt5C16e4.js";
var p = e(t(), 1),
    m = n(),
    h = [`All`, `Onboarding`, `Compliance`, `Sales`, `Tools`, `Soft Skills`, `Management`, `Product`, `Support`];

function g() {
    let {
        toast: e
    } = r(), [t, n] = (0, p.useState)(`All`), [g, _] = (0, p.useState)(``), [v, y] = (0, p.useState)(``), [b, x] = (0, p.useState)(null), S = l({
        category: t === `All` ? void 0 : t,
        q: v || void 0,
        limit: 200
    }), C = d({
        limit: 100
    }), w = u(), T = c(), E = new Set((w.data ? .items ? ? []).map(e => e.journey_id).filter(Boolean));
    return (0, m.jsxs)(m.Fragment, {
        children: [(0, m.jsx)(`div`, {
            className: `p2-card`,
            children: (0, m.jsxs)(`div`, {
                className: `tbl-toolbar`,
                style: {
                    marginBottom: 0
                },
                children: [(0, m.jsxs)(`div`, {
                    className: `srch lrn-expsrch`,
                    children: [(0, m.jsxs)(`svg`, {
                        viewBox: `0 0 16 16`,
                        fill: `none`,
                        stroke: `currentColor`,
                        strokeWidth: `2`,
                        children: [(0, m.jsx)(`circle`, {
                            cx: `6.5`,
                            cy: `6.5`,
                            r: `5`
                        }), (0, m.jsx)(`path`, {
                            d: `M11 11l3 3`
                        })]
                    }), (0, m.jsx)(`input`, {
                        type: `text`,
                        placeholder: `Search courses — try "PF" or "negotiation"…`,
                        value: g,
                        onChange: e => _(e.target.value),
                        onKeyDown: e => e.key === `Enter` && y(g)
                    })]
                }), (0, m.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp bsm`,
                    style: {
                        flexShrink: 0
                    },
                    onClick: () => y(g),
                    children: `Search`
                })]
            })
        }), (0, m.jsx)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                flexWrap: `wrap`,
                marginBottom: 14
            },
            children: h.map(e => (0, m.jsx)(`button`, {
                type: `button`,
                className: `lrn-cat ${t===e?`on`:``}`,
                onClick: () => n(e),
                children: e
            }, e))
        }), t === `All` && !v && (0, m.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, m.jsx)(`div`, {
                className: `p2-card-title`,
                children: (0, m.jsx)(`span`, {
                    children: `🛤️ Journeys`
                })
            }), (0, m.jsx)(`div`, {
                className: `lrn-railwrap`,
                children: (0, m.jsx)(`div`, {
                    className: `lrn-rail`,
                    children: (C.data ? .items ? ? []).filter(e => e.status === `published`).map(e => (0, m.jsxs)(`div`, {
                        className: `lrn-ccard`,
                        onClick: () => x(e),
                        children: [(0, m.jsx)(`div`, {
                            className: `lrn-cover`,
                            style: {
                                background: s(e.gradient)
                            },
                            children: e.icon
                        }), (0, m.jsxs)(`div`, {
                            className: `lrn-cbody`,
                            children: [(0, m.jsx)(`div`, {
                                className: `lrn-ct`,
                                children: e.title
                            }), (0, m.jsxs)(`div`, {
                                className: `lrn-cm`,
                                children: [e.courses.length, ` courses`, e.has_certificate ? ` · 🎓` : ``, e.stats ? ` · ${e.stats.enrolled} enrolled` : ``]
                            })]
                        })]
                    }, e.id))
                })
            })]
        }), (0, m.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, m.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [(0, m.jsxs)(`span`, {
                    children: [`Courses `, t === `All` ? `` : `· ${t}`]
                }), (0, m.jsxs)(`span`, {
                    style: {
                        fontSize: 11,
                        color: `var(--ink-muted)`,
                        fontWeight: 600
                    },
                    children: [S.data ? .total ? ? 0, ` available`]
                })]
            }), S.isError ? (0, m.jsx)(`div`, {
                style: {
                    fontSize: 12.5
                },
                children: `Couldn’t load courses. Please retry.`
            }) : (0, m.jsxs)(`div`, {
                className: `lrn-grid`,
                children: [(S.data ? .items ? ? []).map(e => (0, m.jsx)(f, {
                    course: e
                }, e.id)), S.data && !S.data.items.length && (0, m.jsx)(`div`, {
                    style: {
                        fontSize: 12,
                        color: `var(--ink-muted)`
                    },
                    children: `No courses match.`
                })]
            })]
        }), b && (0, m.jsxs)(i, {
            open: !0,
            onOpenChange: e => !e && x(null),
            icon: b.icon,
            title: b.title,
            subtitle: `${b.courses.length} courses${b.has_certificate?` · 🎓 certificate`:``}${b.stats?` · ${b.stats.enrolled} enrolled`:``}`,
            footer: (0, m.jsxs)(m.Fragment, {
                children: [(0, m.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs`,
                    onClick: () => x(null),
                    children: `Close`
                }), E.has(b.id) ? (0, m.jsx)(`span`, {
                    className: `chip cp`,
                    children: `Enrolled ✓`
                }) : (0, m.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp`,
                    onClick: () => T.mutate(b.id, {
                        onSuccess: () => {
                            x(null), e({
                                variant: `success`,
                                title: `Enrolled in ${b.title} 🎉`
                            })
                        },
                        onError: () => e({
                            variant: `error`,
                            title: `Could not enroll — please retry`
                        })
                    }),
                    children: `＋ Enroll`
                })]
            }),
            children: [b.description && (0, m.jsx)(`div`, {
                style: {
                    fontSize: 12.5,
                    color: `var(--ink-muted)`,
                    marginBottom: 12
                },
                children: b.description
            }), b.courses.map((e, t) => (0, m.jsxs)(`div`, {
                className: `lrn-row`,
                children: [(0, m.jsx)(`span`, {
                    style: {
                        fontWeight: 800,
                        color: `var(--ink-subtle)`
                    },
                    children: t + 1
                }), (0, m.jsx)(a, {
                    g: t,
                    children: `📗`
                }), (0, m.jsxs)(`div`, {
                    style: {
                        flex: 1,
                        minWidth: 0
                    },
                    children: [(0, m.jsx)(`div`, {
                        className: `lrn-row-t`,
                        children: e.title
                    }), (0, m.jsxs)(`div`, {
                        className: `lrn-row-s`,
                        children: [o(e.duration_minutes), e.due_offset_days == null ? `` : ` · due +${e.due_offset_days}d`, e.order_type === `sequential` ? ` · sequential` : ``]
                    })]
                })]
            }, e.course_id))]
        })]
    })
}
var _ = g;
export {
    _ as component
};