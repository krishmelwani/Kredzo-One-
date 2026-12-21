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
    r as i
} from "./client-DjNKjmhe.js";
import {
    M as a,
    T as o
} from "./constants-DGegSzAF.js";
import {
    g as s,
    i as c,
    u as l
} from "./atoms-DRm8jihV.js";
import {
    M as u,
    v as d
} from "./mutations-BU570E9L.js";
import {
    t as f
} from "./format-Di0JtVRW.js";
import {
    t as p
} from "./AtsModal-CWYd4rLs.js";
var m = e(t(), 1),
    h = n(),
    g = {
        draft: `idle`,
        pending_approval: `prog`,
        active: `ok`,
        rejected: `bad`
    },
    _ = {
        draft: `draft`,
        pending_approval: `pending approval`,
        active: `active`,
        rejected: `rejected`
    },
    v = e => e.departmentTargets.reduce((e, t) => e + (t.budget ? ? 0), 0);

function y() {
    let {
        atsL: e
    } = f(), {
        toast: t
    } = r(), {
        data: n
    } = a(), {
        data: p
    } = o({
        pageSize: 500
    }), y = d(), x = u(), [S, C] = (0, m.useState)(!1), w = i(n), T = (0, m.useMemo)(() => [...new Set(i(p).map(e => e.dept).filter(e => !!e))].sort(), [p]), E = e => x.mutate(e.id, {
        onSuccess: () => t({
            variant: `success`,
            title: `Plan submitted for approval`
        }),
        onError: () => t({
            variant: `error`,
            title: `Could not submit — an approver must be configured`
        })
    });
    return (0, h.jsxs)(`div`, {
        className: `atsx-body`,
        children: [(0, h.jsxs)(`div`, {
            className: `atsx-card`,
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 10,
                flexWrap: `wrap`
            },
            children: [(0, h.jsxs)(`div`, {
                className: `atsx-card-t`,
                style: {
                    marginRight: `auto`
                },
                children: [`Hiring Plans `, (0, h.jsx)(`small`, {
                    children: `plan headcount by department for month, quarter, or year`
                })]
            }), (0, h.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                onClick: () => C(!0),
                children: `＋ New Plan`
            })]
        }), w.length === 0 ? (0, h.jsx)(`div`, {
            className: `atsx-card`,
            style: {
                textAlign: `center`,
                color: `var(--ink-muted)`,
                padding: `28px 0`
            },
            children: `No hiring plans yet — create one to plan headcount by department.`
        }) : w.map(t => {
            let n = t.headcountTarget || 0,
                r = t.headcountFilled ? ? 0,
                i = Math.round(r / Math.max(1, n) * 100),
                a = v(t);
            return (0, h.jsxs)(`div`, {
                className: `atsx-card`,
                children: [(0, h.jsxs)(`div`, {
                    className: `atsx-card-h`,
                    children: [(0, h.jsxs)(`div`, {
                        className: `atsx-card-t`,
                        children: [t.name, ` `, (0, h.jsx)(`small`, {
                            children: t.periodLabel || t.periodType
                        })]
                    }), (0, h.jsxs)(`span`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            gap: 8,
                            marginLeft: `auto`
                        },
                        children: [(0, h.jsx)(s, {
                            cls: g[t.status] ? ? `idle`,
                            children: _[t.status] ? ? t.status
                        }), t.status === `draft` ? (0, h.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bxs`,
                            onClick: () => E(t),
                            children: `Submit for Approval`
                        }) : null]
                    })]
                }), (0, h.jsxs)(`div`, {
                    className: `atsx-kpis`,
                    style: {
                        gridTemplateColumns: `repeat(4,1fr)`
                    },
                    children: [(0, h.jsx)(l, {
                        ic: `🎯`,
                        val: n,
                        lbl: `Target`,
                        tone: `accent`
                    }), (0, h.jsx)(l, {
                        ic: `✅`,
                        val: r,
                        lbl: `Hired`,
                        tone: `green`
                    }), (0, h.jsx)(l, {
                        ic: `📈`,
                        val: `${i}%`,
                        lbl: `Progress`,
                        tone: `blue`
                    }), (0, h.jsx)(l, {
                        ic: `💰`,
                        val: a ? e(a) : `—`,
                        lbl: `Budget`,
                        tone: `amber`
                    })]
                }), (0, h.jsx)(`div`, {
                    style: {
                        marginTop: 10
                    },
                    children: t.departmentTargets.map(t => (0, h.jsx)(c, {
                        label: t.department,
                        pct: Math.round((t.hired ? ? 0) / Math.max(1, t.headcount) * 100),
                        val: `${t.hired??0}/${t.headcount}${t.budget?` · ${e(t.budget)}`:``}`
                    }, t.department))
                })]
            }, t.id)
        }), S ? (0, h.jsx)(b, {
            departments: T,
            onClose: () => C(!1),
            onCreate: e => y.mutate(e, {
                onSuccess: () => {
                    C(!1), t({
                        variant: `success`,
                        title: `Plan created as draft`
                    })
                },
                onError: () => t({
                    variant: `error`,
                    title: `Could not create plan`
                })
            })
        }) : null]
    })
}

function b({
    departments: e,
    onClose: t,
    onCreate: n
}) {
    let [r, i] = (0, m.useState)(``), [a, o] = (0, m.useState)(`quarter`), [s, c] = (0, m.useState)([{
        department: e[0] ? ? ``,
        headcount: 5,
        budget: 50
    }]), l = (e, t) => c(n => n.map((n, r) => r === e ? { ...n,
        ...t
    } : n)), u = () => c(e => [...e, {
        department: ``,
        headcount: 1,
        budget: 0
    }]), d = e => c(t => t.filter((t, n) => n !== e)), f = s.filter(e => e.department.trim()), g = f.reduce((e, t) => e + (t.headcount || 0), 0), _ = new Set(f.map(e => e.department.trim().toLowerCase())).size !== f.length, v = !!r.trim() && f.length === s.length && f.length > 0 && !_ && g > 0;
    return (0, h.jsxs)(p, {
        open: !0,
        onClose: t,
        icon: `🗺️`,
        title: `New hiring plan`,
        sub: `Plan headcount by department for a month, quarter or year.`,
        foot: (0, h.jsxs)(h.Fragment, {
            children: [(0, h.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: t,
                children: `Cancel`
            }), (0, h.jsx)(`button`, {
                type: `button`,
                className: `ex2cl-btn`,
                onClick: () => {
                    v && n({
                        name: r.trim(),
                        periodType: a,
                        headcountTarget: g,
                        departmentTargets: f.map(e => ({
                            department: e.department.trim(),
                            headcount: e.headcount || 0,
                            budget: e.budget ? e.budget * 1e5 : 0
                        }))
                    })
                },
                disabled: !v,
                children: `Create plan`
            })]
        }),
        children: [(0, h.jsxs)(`div`, {
            className: `form-row`,
            children: [(0, h.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, h.jsx)(`label`, {
                    className: `form-label`,
                    htmlFor: `pl-name`,
                    children: `Plan name`
                }), (0, h.jsx)(`input`, {
                    id: `pl-name`,
                    className: `form-input`,
                    placeholder: `e.g. Q4 2026 Hiring`,
                    value: r,
                    onChange: e => i(e.target.value)
                })]
            }), (0, h.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, h.jsx)(`label`, {
                    className: `form-label`,
                    htmlFor: `pl-period`,
                    children: `Period`
                }), (0, h.jsxs)(`select`, {
                    id: `pl-period`,
                    className: `form-input`,
                    value: a,
                    onChange: e => o(e.target.value),
                    children: [(0, h.jsx)(`option`, {
                        value: `quarter`,
                        children: `Quarter`
                    }), (0, h.jsx)(`option`, {
                        value: `month`,
                        children: `Month`
                    }), (0, h.jsx)(`option`, {
                        value: `year`,
                        children: `Year`
                    })]
                })]
            })]
        }), (0, h.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, h.jsxs)(`label`, {
                className: `form-label`,
                children: [`Headcount by department `, (0, h.jsx)(`small`, {
                    children: `progress is tracked against these`
                })]
            }), s.map((e, t) => (0, h.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    alignItems: `center`,
                    marginBottom: 6,
                    flexWrap: `wrap`
                },
                children: [(0, h.jsx)(`input`, {
                    className: `form-input`,
                    style: {
                        flex: `1 1 160px`
                    },
                    list: `hp-departments`,
                    placeholder: `Department`,
                    value: e.department,
                    onChange: e => l(t, {
                        department: e.target.value
                    }),
                    "aria-label": `Department for row ${t+1}`
                }), (0, h.jsx)(`input`, {
                    className: `form-input`,
                    style: {
                        width: 92
                    },
                    type: `number`,
                    min: 0,
                    value: e.headcount,
                    onChange: e => l(t, {
                        headcount: Math.max(0, Number(e.target.value) || 0)
                    }),
                    "aria-label": `Headcount for row ${t+1}`
                }), (0, h.jsx)(`input`, {
                    className: `form-input`,
                    style: {
                        width: 110
                    },
                    type: `number`,
                    min: 0,
                    value: e.budget,
                    onChange: e => l(t, {
                        budget: Math.max(0, Number(e.target.value) || 0)
                    }),
                    "aria-label": `Budget in lakhs for row ${t+1}`
                }), s.length > 1 ? (0, h.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bxs`,
                    onClick: () => d(t),
                    "aria-label": `Remove row ${t+1}`,
                    children: `✕`
                }) : null]
            }, t)), (0, h.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 10,
                    alignItems: `center`,
                    flexWrap: `wrap`
                },
                children: [(0, h.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bxs`,
                    onClick: u,
                    children: `＋ Add department`
                }), (0, h.jsxs)(`span`, {
                    style: {
                        fontSize: 11.5,
                        color: `var(--ink-muted)`
                    },
                    children: [`Headcount · Budget (₹L). Total target: `, (0, h.jsx)(`b`, {
                        children: g
                    })]
                })]
            }), (0, h.jsx)(`datalist`, {
                id: `hp-departments`,
                children: e.map(e => (0, h.jsx)(`option`, {
                    value: e
                }, e))
            }), (0, h.jsx)(`div`, {
                style: {
                    fontSize: 11.5,
                    color: `var(--ink-muted)`,
                    marginTop: 6
                },
                children: e.length === 0 ? `No requisitions yet. A department typed here only counts hires once a job is opened under the same name.` : `Hires count towards a department only when a requisition uses the same name — pick from the suggestions where you can.`
            }), _ ? (0, h.jsx)(`div`, {
                style: {
                    fontSize: 11.5,
                    color: `var(--danger, #c0392b)`,
                    marginTop: 6
                },
                children: `Each department can appear only once.`
            }) : null]
        })]
    })
}
var x = () => (0, h.jsx)(y, {});
export {
    x as component
};