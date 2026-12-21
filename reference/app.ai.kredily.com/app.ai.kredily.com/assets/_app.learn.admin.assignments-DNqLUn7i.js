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
    t as o
} from "./use-directory-bootstrap-BZTb6O7y.js";
import {
    B as s,
    V as c,
    at as l,
    ct as u,
    et as d,
    m as f,
    x as p
} from "./use-learn-CLzHll5K.js";
import {
    t as m
} from "./AssignOverlay-2j_ISt6v.js";
var h = e(t(), 1),
    g = n();

function _() {
    let {
        formatNumber: e
    } = r(), {
        toast: t
    } = i(), n = c({
        limit: 100
    }), a = d(), [o, s] = (0, h.useState)(null), [l, u] = (0, h.useState)(!1);
    if (n.isError) return (0, g.jsx)(`div`, {
        className: `p2-card`,
        children: `Couldn’t load rules. Please retry.`
    });
    if (!n.data) return (0, g.jsx)(`div`, {
        className: `p2-card`,
        style: {
            color: `var(--ink-muted)`
        },
        children: `Loading…`
    });
    let f = n.data.items.filter(e => e.active).length,
        p = n.data.items.reduce((e, t) => e + t.matched_count, 0),
        _ = e => {
            let t = e.audience,
                n = [];
            return t.departments.length && n.push(`${t.departments.length} dept${t.departments.length>1?`s`:``}`), t.locations.length && n.push(`${t.locations.length} location${t.locations.length>1?`s`:``}`), t.designations.length && n.push(`${t.designations.length} designation${t.designations.length>1?`s`:``}`), t.employee_ids.length && n.push(`${t.employee_ids.length} people`), n.length ? n.join(` · `) : `Everyone`
        };
    return (0, g.jsxs)(g.Fragment, {
        children: [(0, g.jsxs)(`div`, {
            className: `p2-ai`,
            children: [(0, g.jsx)(`div`, {
                className: `p2-ai-icon`,
                children: `⚙️`
            }), (0, g.jsxs)(`div`, {
                className: `p2-ai-body`,
                children: [(0, g.jsx)(`div`, {
                    className: `p2-ai-label`,
                    children: `HRMS-native automation`
                }), (0, g.jsxs)(`div`, {
                    className: `p2-ai-text`,
                    children: [`Rules read the Directory live — `, (0, g.jsx)(`b`, {
                        children: `set once, never chase a new hire again`
                    }), `. `, f, ` active rule`, f === 1 ? `` : `s`, ` currently match `, (0, g.jsx)(`b`, {
                        children: e(p, 0)
                    }), ` employees.`]
                })]
            }), (0, g.jsxs)(`div`, {
                className: `p2-ai-chips`,
                children: [(0, g.jsx)(`button`, {
                    type: `button`,
                    className: `p2-ai-chip`,
                    onClick: () => s(`new`),
                    children: `＋ New rule`
                }), (0, g.jsx)(`button`, {
                    type: `button`,
                    className: `p2-ai-chip`,
                    onClick: () => u(!0),
                    children: `Manual assign`
                })]
            })]
        }), (0, g.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, g.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [(0, g.jsx)(`span`, {
                    children: `Assignment rules`
                }), (0, g.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp bsm`,
                    onClick: () => s(`new`),
                    children: `＋ New rule`
                })]
            }), (0, g.jsx)(`div`, {
                className: `p2-tbl`,
                children: (0, g.jsx)(`div`, {
                    className: `lrn-tbl-scroll`,
                    children: (0, g.jsxs)(`table`, {
                        className: `tbl-std no-std`,
                        children: [(0, g.jsx)(`thead`, {
                            children: (0, g.jsxs)(`tr`, {
                                children: [(0, g.jsx)(`th`, {
                                    children: `Rule`
                                }), (0, g.jsx)(`th`, {
                                    children: `Assigns`
                                }), (0, g.jsx)(`th`, {
                                    children: `Trigger`
                                }), (0, g.jsx)(`th`, {
                                    children: `Due`
                                }), (0, g.jsx)(`th`, {
                                    children: `Recurrence`
                                }), (0, g.jsx)(`th`, {
                                    children: `Matched`
                                }), (0, g.jsx)(`th`, {
                                    children: `Active`
                                }), (0, g.jsx)(`th`, {
                                    style: {
                                        textAlign: `right`
                                    }
                                })]
                            })
                        }), (0, g.jsxs)(`tbody`, {
                            children: [n.data.items.map(e => (0, g.jsxs)(`tr`, {
                                children: [(0, g.jsxs)(`td`, {
                                    style: {
                                        fontWeight: 700
                                    },
                                    children: [e.name, (0, g.jsx)(`div`, {
                                        style: {
                                            fontSize: 10.5,
                                            color: `var(--ink-muted)`,
                                            fontWeight: 500
                                        },
                                        children: _(e)
                                    })]
                                }), (0, g.jsxs)(`td`, {
                                    children: [e.journey_id == null ? `📗` : `🛤`, ` `, e.journey_title ? ? e.course_title ? ? `—`]
                                }), (0, g.jsx)(`td`, {
                                    children: e.trigger === `on_joining` ? `On joining` : `Immediate`
                                }), (0, g.jsx)(`td`, {
                                    children: e.due_offset_days == null ? `—` : `+${e.due_offset_days}d`
                                }), (0, g.jsx)(`td`, {
                                    children: e.recurrence === `once` ? `Once` : `Every new match`
                                }), (0, g.jsx)(`td`, {
                                    children: (0, g.jsx)(`b`, {
                                        children: e.matched_count
                                    })
                                }), (0, g.jsx)(`td`, {
                                    children: (0, g.jsx)(`span`, {
                                        className: `p2-sw ${e.active?`on`:``}`,
                                        onClick: () => a.mutate(e.id, {
                                            onSuccess: n => t({
                                                variant: `info`,
                                                title: e.recurrence === `once` && !e.active && !n.active ? `Rule ran once and parked itself again` : `Rule ${n.active?`activated`:`paused`}`
                                            })
                                        })
                                    })
                                }), (0, g.jsx)(`td`, {
                                    style: {
                                        textAlign: `right`,
                                        whiteSpace: `nowrap`
                                    },
                                    children: (0, g.jsx)(`button`, {
                                        type: `button`,
                                        className: `btn bs bxs`,
                                        onClick: () => s(e),
                                        children: `✎`
                                    })
                                })]
                            }, e.id)), !n.data.items.length && (0, g.jsx)(`tr`, {
                                children: (0, g.jsx)(`td`, {
                                    colSpan: 7,
                                    style: {
                                        color: `var(--ink-muted)`
                                    },
                                    children: `No rules yet — create one to auto-enroll.`
                                })
                            })]
                        })]
                    })
                })
            })]
        }), o !== null && (0, g.jsx)(v, {
            rule: o === `new` ? null : o,
            onClose: () => s(null)
        }), l && (0, g.jsx)(m, {
            onClose: () => u(!1)
        })]
    })
}

function v({
    rule: e,
    onClose: t
}) {
    let {
        formatNumber: n
    } = r(), {
        toast: c
    } = i(), d = p({
        limit: 100
    }), m = o(), _ = f(), v = l(), [y, b] = (0, h.useState)(e ? .journey_id ? ? null), [x, S] = (0, h.useState)(e ? .trigger ? ? `immediate`), [C, w] = (0, h.useState)(e ? .due_offset_days ? ? 30), [T, E] = (0, h.useState)(e ? .recurrence ? ? `every_new_match`), D = e => e.length > 1 ? `custom` : e.length ? String(e[0]) : `any`, [O, k] = (0, h.useState)(D(e ? .audience.departments ? ? [])), [A, j] = (0, h.useState)(D(e ? .audience.locations ? ? [])), [M, N] = (0, h.useState)(D(e ? .audience.designations ? ? [])), P = (e, t) => e === `any` ? [] : e === `custom` ? t : [Number(e)], F = P(O, e ? .audience.departments ? ? []), I = P(A, e ? .audience.locations ? ? []), L = P(M, e ? .audience.designations ? ? []), [R, z] = (0, h.useState)({});
    (0, h.useEffect)(() => {
        let e = setTimeout(() => z({
            departments: F.join(`,`) || void 0,
            locations: I.join(`,`) || void 0,
            designations: L.join(`,`) || void 0
        }), 400);
        return () => clearTimeout(e)
    }, [O, A, M]);
    let B = s(R),
        V = (0, h.useMemo)(() => (d.data ? .items ? ? []).filter(e => e.status === `published`), [d.data]),
        H = (e, t) => e ? .find(e => e.value === t) ? .label,
        U = () => {
            if (y == null) {
                c({
                    variant: `error`,
                    title: `Pick a journey to assign`
                });
                return
            }
            let n = e ? .audience.employee_ids ? ? [],
                r = [H(m.data ? .department, O) ? ? (O === `custom` ? `${F.length} departments` : null), H(m.data ? .designation, M) ? ? (M === `custom` ? `${L.length} roles` : null), H(m.data ? .location, A) ? ? (A === `custom` ? `${I.length} locations` : null), n.length ? `${n.length} people` : null, x === `on_joining` ? `new joiners` : null].filter(Boolean),
                i = {
                    name: r.length ? r.join(` · `) : `Everyone`,
                    journey_id: y,
                    trigger: x,
                    recurrence: T,
                    due_offset_days: C,
                    audience: {
                        departments: F,
                        locations: I,
                        designations: L,
                        employee_ids: e ? .audience.employee_ids ? ? []
                    }
                },
                a = e => c({
                    variant: `error`,
                    title: e instanceof u ? e.message : `Save failed`
                });
            e ? v.mutate({
                id: e.id,
                ...i
            }, {
                onSuccess: () => {
                    c({
                        variant: `success`,
                        title: `Rule updated ⚙️`
                    }), t()
                },
                onError: a
            }) : _.mutate(i, {
                onSuccess: () => {
                    c({
                        variant: `success`,
                        title: `Rule created ⚙️`
                    }), t()
                },
                onError: a
            })
        },
        W = (e, t, n, r, i, a) => (0, g.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, g.jsx)(`label`, {
                className: `form-label`,
                htmlFor: e,
                children: t
            }), (0, g.jsxs)(`select`, {
                id: e,
                className: `form-input`,
                value: n,
                onChange: e => r(e.target.value),
                children: [(0, g.jsx)(`option`, {
                    value: `any`,
                    children: `Any`
                }), n === `custom` && (0, g.jsxs)(`option`, {
                    value: `custom`,
                    children: [`Custom · `, a, ` selected`]
                }), (i ? ? []).map(e => (0, g.jsx)(`option`, {
                    value: e.value,
                    children: e.label
                }, e.value))]
            })]
        });
    return (0, g.jsxs)(a, {
        open: !0,
        onOpenChange: e => !e && t(),
        icon: `⚙️`,
        title: e ? `Edit rule` : `New assignment rule`,
        subtitle: `Audience × journey × trigger — runs forever`,
        footer: (0, g.jsxs)(g.Fragment, {
            children: [(0, g.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: t,
                children: `Cancel`
            }), (0, g.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                disabled: _.isPending || v.isPending,
                onClick: U,
                children: e ? `Save rule` : `Create rule`
            })]
        }),
        children: [(0, g.jsxs)(`div`, {
            className: `form-row`,
            children: [W(`lrn-rl-dept`, `Department`, O, k, m.data ? .department, (e ? .audience.departments ? ? []).length), W(`lrn-rl-loc`, `Location`, A, j, m.data ? .location, (e ? .audience.locations ? ? []).length)]
        }), (0, g.jsxs)(`div`, {
            className: `form-row`,
            children: [W(`lrn-rl-grade`, `Role / grade`, M, N, m.data ? .designation, (e ? .audience.designations ? ? []).length), (0, g.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, g.jsx)(`label`, {
                    className: `form-label`,
                    htmlFor: `lrn-rl-join`,
                    children: `Joining window`
                }), (0, g.jsxs)(`select`, {
                    id: `lrn-rl-join`,
                    className: `form-input`,
                    value: x,
                    onChange: e => S(e.target.value),
                    children: [(0, g.jsx)(`option`, {
                        value: `on_joining`,
                        children: `New joiners (on joining)`
                    }), (0, g.jsx)(`option`, {
                        value: `immediate`,
                        children: `Everyone (immediate)`
                    })]
                })]
            })]
        }), (0, g.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, g.jsx)(`label`, {
                className: `form-label`,
                htmlFor: `lrn-rl-jny`,
                children: `Assign journey`
            }), (0, g.jsxs)(`select`, {
                id: `lrn-rl-jny`,
                className: `form-input`,
                value: y ? ? ``,
                onChange: e => b(Number(e.target.value)),
                children: [(0, g.jsx)(`option`, {
                    value: ``,
                    disabled: !0,
                    children: `Pick a journey…`
                }), V.map(e => (0, g.jsx)(`option`, {
                    value: e.id,
                    children: e.title
                }, e.id))]
            })]
        }), (0, g.jsxs)(`div`, {
            className: `form-row`,
            children: [(0, g.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, g.jsx)(`label`, {
                    className: `form-label`,
                    htmlFor: `lrn-rl-due`,
                    children: `Due offset`
                }), (0, g.jsx)(`input`, {
                    id: `lrn-rl-due`,
                    className: `form-input`,
                    value: `+${C}d`,
                    onChange: e => w(parseInt(e.target.value.replace(/[^0-9]/g, ``), 10) || 30)
                })]
            }), (0, g.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, g.jsx)(`label`, {
                    className: `form-label`,
                    htmlFor: `lrn-rl-rec`,
                    children: `Recurrence`
                }), (0, g.jsxs)(`select`, {
                    id: `lrn-rl-rec`,
                    className: `form-input`,
                    value: T,
                    onChange: e => E(e.target.value),
                    children: [(0, g.jsx)(`option`, {
                        value: `every_new_match`,
                        children: `Every new match`
                    }), (0, g.jsx)(`option`, {
                        value: `once`,
                        children: `Once`
                    })]
                })]
            })]
        }), (0, g.jsxs)(`div`, {
            style: {
                background: `rgba(91,91,255,.06)`,
                borderRadius: 12,
                padding: `10px 12px`,
                fontSize: 12
            },
            children: [(0, g.jsx)(`b`, {
                children: `Live preview:`
            }), ` matches `, (0, g.jsx)(`b`, {
                children: B.data ? n(B.data.matched_count, 0) : `…`
            }), ` current employees · `, T === `once` ? `runs once, then parks itself` : `will auto-enroll future matches`]
        })]
    })
}
var y = _;
export {
    y as component
};