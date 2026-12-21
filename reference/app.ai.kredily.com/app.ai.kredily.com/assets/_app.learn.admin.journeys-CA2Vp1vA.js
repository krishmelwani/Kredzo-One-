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
    ct as c,
    p as l,
    rt as u,
    u as d,
    x as f
} from "./use-learn-CLzHll5K.js";
var p = e(t(), 1),
    m = n();

function h() {
    let {
        toast: e
    } = r(), t = f({
        limit: 100
    }), [n, i] = (0, p.useState)(null), a = l(), [u, d] = (0, p.useState)(null), h = t => {
        d(t.id), a.mutate({
            title: `${t.title} (copy)`,
            description: t.description,
            has_certificate: t.has_certificate,
            courses: t.courses.map((e, t) => ({
                course_id: e.course_id,
                order: t + 1,
                order_type: e.order_type,
                due_offset_days: e.due_offset_days ? ? 14
            }))
        }, {
            onSuccess: () => e({
                variant: `success`,
                title: `Duplicated — “${t.title} (copy)”`
            }),
            onError: t => e({
                variant: `error`,
                title: t instanceof c ? t.message : `Duplicate failed — please retry`
            }),
            onSettled: () => d(null)
        })
    }, _ = e => i(e ? {
        id: e.id,
        title: e.title,
        description: e.description,
        cert: e.has_certificate,
        courses: e.courses.map(e => ({
            course_id: e.course_id,
            title: e.title,
            duration_minutes: e.duration_minutes,
            due_offset_days: e.due_offset_days ? ? 14,
            order_type: e.order_type,
            icon: e.icon,
            gradient: e.gradient
        }))
    } : {
        id: null,
        title: ``,
        description: ``,
        cert: !0,
        courses: []
    });
    return t.isError ? (0, m.jsx)(`div`, {
        className: `p2-card`,
        children: `Couldn’t load journeys. Please retry.`
    }) : t.data ? (0, m.jsxs)(m.Fragment, {
        children: [(0, m.jsx)(`div`, {
            style: {
                display: `flex`,
                justifyContent: `flex-end`,
                marginBottom: 12
            },
            children: (0, m.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                onClick: () => _(),
                children: `＋ New journey`
            })
        }), t.data.items.map(e => (0, m.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, m.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [(0, m.jsxs)(`span`, {
                    style: {
                        display: `inline-flex`,
                        alignItems: `center`,
                        gap: 9
                    },
                    children: [(0, m.jsx)(`span`, {
                        className: `lrn-row-ic`,
                        style: {
                            background: s(e.gradient)
                        },
                        children: e.icon || `🛤`
                    }), e.title]
                }), (0, m.jsxs)(`span`, {
                    style: {
                        display: `flex`,
                        gap: 7,
                        alignItems: `center`,
                        flexWrap: `wrap`
                    },
                    children: [e.stats && (0, m.jsxs)(`span`, {
                        className: `chip ci`,
                        children: [e.stats.enrolled, ` enrolled`]
                    }), e.stats && (0, m.jsxs)(`span`, {
                        className: `chip ${e.stats.completed_pct>=70?`cp`:`cl`}`,
                        children: [e.stats.completed_pct, `% completion`]
                    }), e.has_certificate && (0, m.jsx)(`span`, {
                        className: `chip ci`,
                        children: `🎓 cert`
                    }), (0, m.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        onClick: () => _(e),
                        children: `✎ Edit`
                    }), (0, m.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        title: `Duplicate`,
                        disabled: u === e.id,
                        onClick: () => h(e),
                        children: `⧉`
                    })]
                })]
            }), e.description && (0, m.jsx)(`div`, {
                style: {
                    fontSize: 12,
                    color: `var(--ink-muted)`,
                    fontWeight: 500,
                    margin: `-6px 0 4px`
                },
                children: e.description
            }), (0, m.jsx)(`div`, {
                className: `lrn-jmap`,
                children: e.courses.map((t, n) => (0, m.jsxs)(`span`, {
                    style: {
                        display: `contents`
                    },
                    children: [n > 0 && (0, m.jsx)(`div`, {
                        className: `lrn-jconn done`
                    }), (0, m.jsxs)(`div`, {
                        className: `lrn-jnode done`,
                        onClick: () => _(e),
                        children: [(0, m.jsx)(`div`, {
                            className: `lrn-jdot`,
                            style: {
                                background: s(t.gradient),
                                border: `none`,
                                color: `#fff`
                            },
                            children: t.icon
                        }), (0, m.jsx)(`div`, {
                            className: `lrn-jlbl`,
                            children: t.title
                        }), (0, m.jsxs)(`div`, {
                            className: `lrn-jsub`,
                            children: [t.due_offset_days == null ? o(t.duration_minutes) : `due +${t.due_offset_days}d`, ` · prereq `, t.order_type === `sequential` ? `sequential` : `—`]
                        })]
                    })]
                }, t.course_id))
            })]
        }, e.id)), !t.data.items.length && (0, m.jsx)(`div`, {
            className: `p2-card`,
            style: {
                color: `var(--ink-muted)`,
                fontSize: 12.5
            },
            children: `No journeys yet — compose published courses into your first journey.`
        }), n && (0, m.jsx)(g, {
            state: n,
            onChange: i,
            onClose: () => i(null),
            onSaved: t => {
                i(null), e({
                    variant: `success`,
                    title: t ? `Journey created ✅` : `Journey updated ✅`
                })
            }
        })]
    }) : (0, m.jsx)(`div`, {
        className: `p2-card`,
        style: {
            color: `var(--ink-muted)`
        },
        children: `Loading…`
    })
}

function g({
    state: e,
    onChange: t,
    onClose: n,
    onSaved: s
}) {
    let {
        toast: f
    } = r(), [h, g] = (0, p.useState)(!1), _ = d({
        status: `published`,
        limit: 200
    }), v = l(), y = u(), b = v.isPending || y.isPending, x = (_.data ? .items ? ? []).filter(t => !e.courses.some(e => e.course_id === t.id));
    return (0, m.jsx)(i, {
        open: !0,
        onOpenChange: e => !e && n(),
        icon: `🛤`,
        title: e.id == null ? `New Learning Journey` : `Edit journey`,
        subtitle: e.id == null ? `Compose courses into a guided journey` : e.title,
        size: `wide`,
        className: `lrn-journey-modal`,
        footer: h ? (0, m.jsx)(`button`, {
            type: `button`,
            className: `btn bs`,
            onClick: () => g(!1),
            children: `‹ Back to journey`
        }) : (0, m.jsxs)(m.Fragment, {
            children: [(0, m.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: n,
                children: `Cancel`
            }), (0, m.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                disabled: b,
                onClick: () => {
                    if (!e.title.trim()) {
                        f({
                            variant: `error`,
                            title: `Give the journey a name`
                        });
                        return
                    }
                    if (!e.courses.length) {
                        f({
                            variant: `error`,
                            title: `A journey needs at least one course`
                        });
                        return
                    }
                    let t = {
                            title: e.title.trim(),
                            description: e.description,
                            has_certificate: e.cert,
                            courses: e.courses.map((e, t) => ({
                                course_id: e.course_id,
                                order: t + 1,
                                order_type: e.order_type,
                                due_offset_days: e.due_offset_days
                            }))
                        },
                        n = e => f({
                            variant: `error`,
                            title: e instanceof c ? e.message : `Save failed — please retry`
                        });
                    e.id == null ? v.mutate(t, {
                        onSuccess: () => s(!0),
                        onError: n
                    }) : y.mutate({
                        id: e.id,
                        ...t
                    }, {
                        onSuccess: () => s(!1),
                        onError: n
                    })
                },
                children: e.id == null ? `Create journey` : `Save changes`
            })]
        }),
        children: h ? (0, m.jsxs)(m.Fragment, {
            children: [(0, m.jsx)(`div`, {
                style: {
                    fontSize: 12,
                    color: `var(--ink-muted)`,
                    marginBottom: 10
                },
                children: `Published courses only`
            }), x.map(n => (0, m.jsxs)(`div`, {
                className: `lrn-row`,
                children: [(0, m.jsx)(a, {
                    g: n.gradient,
                    children: n.icon
                }), (0, m.jsxs)(`div`, {
                    style: {
                        flex: 1,
                        minWidth: 0
                    },
                    children: [(0, m.jsx)(`div`, {
                        className: `lrn-row-t`,
                        children: n.title
                    }), (0, m.jsxs)(`div`, {
                        className: `lrn-row-s`,
                        children: [n.category, ` · `, o(n.duration_minutes)]
                    })]
                }), (0, m.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp bxs`,
                    onClick: () => {
                        t({ ...e,
                            courses: [...e.courses, {
                                course_id: n.id,
                                title: n.title,
                                duration_minutes: n.duration_minutes,
                                due_offset_days: (e.courses.length + 1) * 14,
                                order_type: e.courses.length === 0 ? `free` : `sequential`,
                                icon: n.icon,
                                gradient: n.gradient
                            }]
                        }), g(!1)
                    },
                    children: `Add`
                })]
            }, n.id)), !x.length && (0, m.jsx)(`div`, {
                style: {
                    fontSize: 12,
                    color: `var(--ink-muted)`
                },
                children: `Every published course is already in this journey.`
            })]
        }) : (0, m.jsxs)(m.Fragment, {
            children: [(0, m.jsxs)(`div`, {
                className: `form-row`,
                children: [(0, m.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, m.jsx)(`label`, {
                        className: `form-label`,
                        children: `Journey name`
                    }), (0, m.jsx)(`input`, {
                        className: `form-input`,
                        value: e.title,
                        placeholder: `e.g. New Sales Hire Journey`,
                        onChange: n => t({ ...e,
                            title: n.target.value
                        })
                    })]
                }), (0, m.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, m.jsx)(`label`, {
                        className: `form-label`,
                        children: `Certificate on completion`
                    }), (0, m.jsxs)(`select`, {
                        className: `form-input`,
                        value: e.cert ? `yes` : `no`,
                        onChange: n => t({ ...e,
                            cert: n.target.value === `yes`
                        }),
                        children: [(0, m.jsx)(`option`, {
                            value: `yes`,
                            children: `Yes — journey certificate`
                        }), (0, m.jsx)(`option`, {
                            value: `no`,
                            children: `No`
                        })]
                    })]
                })]
            }), (0, m.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, m.jsx)(`label`, {
                    className: `form-label`,
                    children: `Description / audience blurb`
                }), (0, m.jsx)(`input`, {
                    className: `form-input`,
                    value: e.description,
                    placeholder: `Who is this for?`,
                    onChange: n => t({ ...e,
                        description: n.target.value
                    })
                })]
            }), (0, m.jsx)(`label`, {
                className: `form-label`,
                style: {
                    marginTop: 6
                },
                children: `Course sequence · prerequisites & due offsets`
            }), e.courses.map((n, r) => (0, m.jsxs)(`div`, {
                className: `lrn-row`,
                style: {
                    border: `1px solid rgba(15,18,30,.08)`,
                    borderRadius: 12,
                    padding: `8px 10px`,
                    marginBottom: 7
                },
                children: [(0, m.jsx)(`span`, {
                    style: {
                        fontWeight: 800,
                        color: `var(--ink-subtle)`
                    },
                    children: r + 1
                }), (0, m.jsx)(a, {
                    g: n.gradient ? ? r,
                    children: n.icon || `📗`
                }), (0, m.jsxs)(`div`, {
                    style: {
                        flex: 1,
                        minWidth: 0
                    },
                    children: [(0, m.jsx)(`div`, {
                        className: `lrn-row-t`,
                        children: n.title
                    }), (0, m.jsx)(`div`, {
                        className: `lrn-row-s`,
                        children: o(n.duration_minutes)
                    })]
                }), (0, m.jsxs)(`select`, {
                    className: `form-input`,
                    style: {
                        width: 120,
                        fontSize: 11.5
                    },
                    value: n.order_type,
                    onChange: i => {
                        let a = e.courses.slice();
                        a[r] = { ...n,
                            order_type: i.target.value
                        }, t({ ...e,
                            courses: a
                        })
                    },
                    children: [(0, m.jsx)(`option`, {
                        value: `sequential`,
                        children: `Sequential`
                    }), (0, m.jsx)(`option`, {
                        value: `free`,
                        children: `Free order`
                    })]
                }), (0, m.jsx)(`input`, {
                    className: `form-input`,
                    style: {
                        width: 86,
                        fontSize: 11.5
                    },
                    value: `+${n.due_offset_days}d`,
                    onChange: i => {
                        let a = parseInt(i.target.value.replace(/[^0-9]/g, ``), 10) || 14,
                            o = e.courses.slice();
                        o[r] = { ...n,
                            due_offset_days: a
                        }, t({ ...e,
                            courses: o
                        })
                    }
                }), (0, m.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bxs`,
                    onClick: () => {
                        if (e.courses.length <= 1) {
                            f({
                                variant: `info`,
                                title: `A journey needs at least one course`
                            });
                            return
                        }
                        t({ ...e,
                            courses: e.courses.filter((e, t) => t !== r)
                        })
                    },
                    children: `✕`
                })]
            }, n.course_id)), (0, m.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: () => g(!0),
                children: `＋ Add course`
            })]
        })
    })
}
var _ = h;
export {
    _ as component
};