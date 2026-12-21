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
    n as i
} from "./Toast-3fL0CG5X.js";
import "./ui-DNbO7hJK.js";
import {
    o as a,
    s as o
} from "./bits-AUt4oddJ.js";
import {
    H as s,
    j as c,
    k as l,
    x as u
} from "./use-learn-CLzHll5K.js";
import {
    t as d
} from "./CertModal-BZApSCmr.js";
var f = e(t(), 1),
    p = n();

function m() {
    let {
        toast: e
    } = i(), t = l(), n = u({
        limit: 100
    }), r = c(), a = s(), [m, g] = (0, f.useState)(null);
    if (t.isError) return (0, p.jsx)(`div`, {
        className: `p2-card`,
        children: `Couldn’t load your journeys. Please retry.`
    });
    if (!t.data) return (0, p.jsx)(`div`, {
        className: `p2-card`,
        style: {
            color: `var(--ink-muted)`
        },
        children: `Loading…`
    });
    let _ = t.data.items.filter(e => e.journey_id != null),
        v = new Map((n.data ? .items ? ? []).map(e => [e.id, e])),
        y = (n.data ? .items ? ? []).filter(e => e.status === `published` && !_.some(t => t.journey_id === e.id));
    return (0, p.jsxs)(p.Fragment, {
        children: [_.map(t => {
            let n = t.journey_id == null ? void 0 : v.get(t.journey_id),
                r = new Map((n ? .courses ? ? []).map(e => [e.course_id, {
                    title: e.title,
                    minutes: e.duration_minutes,
                    due: e.due_offset_days
                }]));
            return (0, p.jsxs)(`div`, {
                className: `p2-card lrn-jcard`,
                children: [(0, p.jsxs)(`div`, {
                    className: `p2-card-title`,
                    children: [(0, p.jsxs)(`span`, {
                        style: {
                            display: `inline-flex`,
                            alignItems: `center`,
                            gap: 9
                        },
                        children: [(0, p.jsx)(`span`, {
                            className: `lrn-row-ic`,
                            style: {
                                background: o(n ? .gradient ? ? 0)
                            },
                            children: n ? .icon || `🛤`
                        }), t.journey_title, ` `, t.progress_pct === 100 ? (0, p.jsx)(`span`, {
                            className: `chip cp`,
                            children: `Completed`
                        }) : (0, p.jsxs)(`span`, {
                            className: `chip ci`,
                            children: [t.progress_pct, `%`]
                        })]
                    }), n ? .has_certificate && (0, p.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        onClick: () => t.progress_pct === 100 ? g(t.journey_title ? ? ``) : e({
                            variant: `info`,
                            title: `Finish the journey to earn the certificate`
                        }),
                        children: `🎓 Certificate`
                    })]
                }), n ? .description && (0, p.jsx)(`div`, {
                    style: {
                        fontSize: 12,
                        color: `var(--ink-muted)`,
                        fontWeight: 500,
                        margin: `-6px 0 4px`
                    },
                    children: n.description
                }), (0, p.jsx)(`div`, {
                    className: `lrn-jmap`,
                    children: t.courses.map((e, n) => {
                        let i = r.get(e.course_id),
                            a = e.status === `completed`,
                            o = n > 0 ? t.courses[n - 1] : null,
                            s = e.locked;
                        return (0, p.jsxs)(`span`, {
                            style: {
                                display: `contents`
                            },
                            children: [n > 0 && (0, p.jsx)(`div`, {
                                className: `lrn-jconn ${o?.status===`completed`?`done`:``}`
                            }), (0, p.jsx)(h, {
                                node: e,
                                meta: i,
                                done: a,
                                lock: s
                            })]
                        }, e.course_id)
                    })
                })]
            }, t.id)
        }), !_.length && (0, p.jsx)(`div`, {
            className: `p2-card`,
            style: {
                color: `var(--ink-muted)`,
                fontSize: 12.5
            },
            children: `No journeys yet — self-enroll below, or your admin’s assignment rules will place you automatically.`
        }), (0, p.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, p.jsx)(`div`, {
                className: `p2-card-title`,
                children: (0, p.jsx)(`span`, {
                    children: `Discover more journeys`
                })
            }), (0, p.jsx)(`div`, {
                className: `lrn-railwrap`,
                children: (0, p.jsxs)(`div`, {
                    className: `lrn-rail`,
                    children: [y.map(t => (0, p.jsxs)(`div`, {
                        className: `lrn-ccard`,
                        onClick: () => a.mutate(t.id, {
                            onSuccess: () => e({
                                variant: `success`,
                                title: `Enrolled in ${t.title} 🎉`
                            }),
                            onError: () => e({
                                variant: `error`,
                                title: `Could not enroll — please retry`
                            })
                        }),
                        children: [(0, p.jsx)(`div`, {
                            className: `lrn-cover`,
                            style: {
                                background: o(t.gradient)
                            },
                            children: t.icon || `🛤`
                        }), (0, p.jsxs)(`div`, {
                            className: `lrn-cbody`,
                            children: [(0, p.jsx)(`div`, {
                                className: `lrn-ct`,
                                children: t.title
                            }), (0, p.jsxs)(`div`, {
                                className: `lrn-cm`,
                                children: [t.courses.length, ` courses`, t.has_certificate ? ` · 🎓 certificate` : ``]
                            }), (0, p.jsx)(`span`, {
                                className: `lrn-reason`,
                                children: `＋ Self-enroll`
                            })]
                        })]
                    }, t.id)), !y.length && (0, p.jsx)(`div`, {
                        style: {
                            fontSize: 12,
                            color: `var(--ink-muted)`
                        },
                        children: `You’re enrolled in every published journey 🎉`
                    })]
                })
            })]
        }), m != null && (0, p.jsx)(d, {
            cert: {
                title: m,
                display_id: `—`,
                issued_at: null
            },
            holder: `You`,
            template: r.data ? .cert_template,
            onClose: () => g(null)
        })]
    })
}

function h({
    node: e,
    meta: t,
    done: n,
    lock: o
}) {
    let s = r(),
        {
            toast: c
        } = i();
    return (0, p.jsxs)(`div`, {
        className: `lrn-jnode ${n?`done`:o?`lock`:`cur`}`,
        onClick: () => o ? c({
            variant: `info`,
            title: e.locked_reason ? ? `Locked — finish the previous course first`
        }) : s({
            to: `/learn/employee/player/$courseId`,
            params: {
                courseId: String(e.course_id)
            },
            search: {
                les: 0
            }
        }),
        children: [(0, p.jsx)(`div`, {
            className: `lrn-jdot`,
            children: n ? `✓` : o ? `🔒` : `📗`
        }), (0, p.jsx)(`div`, {
            className: `lrn-jlbl`,
            children: t ? .title ? ? `Course ${e.course_id}`
        }), (0, p.jsxs)(`div`, {
            className: `lrn-jsub`,
            children: [t ? .minutes == null ? `${e.progress_pct}%` : a(t.minutes), t ? .due == null ? `` : ` · due +${t.due}d`]
        })]
    })
}
var g = m;
export {
    g as component
};