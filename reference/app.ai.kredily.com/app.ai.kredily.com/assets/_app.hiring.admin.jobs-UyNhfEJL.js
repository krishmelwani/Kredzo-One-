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
    t as r
} from "./react-dom-rMUovVdx.js";
import {
    n as i
} from "./Toast-3fL0CG5X.js";
import "./ui-DNbO7hJK.js";
import {
    B as a,
    T as o
} from "./constants-DGegSzAF.js";
import {
    a as s,
    g as c
} from "./atoms-DRm8jihV.js";
import {
    R as l,
    g as u,
    p as d,
    x as f
} from "./mutations-BU570E9L.js";
import {
    t as p
} from "./format-Di0JtVRW.js";
import {
    r as m
} from "./salaryBand-Dqb7QKww.js";
import {
    i as h
} from "./modals-C6e2KPv3.js";
import {
    t as g
} from "./JobViewModal-BruOCc9B.js";
var _ = e(t(), 1),
    v = e(r(), 1),
    y = n();

function b({
    job: e,
    anchorRef: t,
    onClose: n,
    onEdit: r,
    onStatusChange: i,
    onDelete: a,
    isPending: o
}) {
    let s = (0, _.useRef)(null),
        [c, l] = (0, _.useState)(null);
    if ((0, _.useEffect)(() => {
            if (!t.current) return;
            let e = t.current.getBoundingClientRect();
            l({
                top: e.bottom + 4,
                left: e.right
            })
        }, [t]), (0, _.useEffect)(() => {
            let e = e => {
                s.current && !s.current.contains(e.target) && t.current && !t.current.contains(e.target) && n()
            };
            return document.addEventListener(`mousedown`, e), () => document.removeEventListener(`mousedown`, e)
        }, [n, t]), (0, _.useEffect)(() => {
            let e = e => {
                e.key === `Escape` && n()
            };
            return document.addEventListener(`keydown`, e), () => document.removeEventListener(`keydown`, e)
        }, [n]), !c) return null;
    let u = [{
        label: `Edit`,
        icon: `✏️`,
        onClick: r
    }];
    return e.status === `draft` && u.push({
        label: `Publish`,
        icon: `🚀`,
        onClick: () => i(`active`)
    }), e.status === `active` && u.push({
        label: `Close`,
        icon: `🔒`,
        onClick: () => i(`closed`)
    }), (e.status === `closed` || e.status === `paused`) && u.push({
        label: `Reopen`,
        icon: `🔓`,
        onClick: () => i(`active`)
    }), u.push({
        label: `Delete`,
        icon: `🗑️`,
        onClick: a,
        danger: !0
    }), (0, v.createPortal)((0, y.jsxs)(`div`, {
        ref: s,
        style: {
            position: `fixed`,
            top: c.top,
            left: c.left,
            transform: `translateX(-100%)`,
            background: `#fff`,
            border: `1px solid rgba(0,0,0,.08)`,
            borderRadius: 10,
            boxShadow: `0 8px 24px rgba(0,0,0,.12), 0 2px 6px rgba(0,0,0,.06)`,
            zIndex: 9999,
            minWidth: 170,
            padding: `6px 0`,
            animation: `fadeInMenu .12s ease-out`
        },
        children: [(0, y.jsx)(`style`, {
            children: `
        @keyframes fadeInMenu { from { opacity: 0; transform: translateX(-100%) translateY(-4px); } to { opacity: 1; transform: translateX(-100%) translateY(0); } }
        .job-menu-item { display: flex; align-items: center; gap: 8px; width: 100%; text-align: left; padding: 8px 14px; background: none; border: none; cursor: pointer; font-size: 13px; font-weight: 500; color: #1a1a2e; transition: background .1s; }
        .job-menu-item:hover { background: rgba(99,102,241,.08); }
        .job-menu-item:active { background: rgba(99,102,241,.14); }
        .job-menu-item.danger { color: #dc2626; }
        .job-menu-item.danger:hover { background: rgba(220,38,38,.08); }
        .job-menu-item:disabled { opacity: .5; cursor: not-allowed; }
        .job-menu-item:disabled:hover { background: none; }
      `
        }), u.map(e => (0, y.jsxs)(`div`, {
            children: [e.danger && (0, y.jsx)(`div`, {
                style: {
                    borderTop: `1px solid rgba(0,0,0,.08)`,
                    margin: `4px 0`
                }
            }), (0, y.jsxs)(`button`, {
                type: `button`,
                className: `job-menu-item${e.danger?` danger`:``}`,
                disabled: o,
                onClick: t => {
                    t.stopPropagation(), e.onClick()
                },
                children: [(0, y.jsx)(`span`, {
                    style: {
                        fontSize: 14,
                        lineHeight: 1
                    },
                    children: e.icon
                }), e.label]
            })]
        }, e.label))]
    }), document.body)
}

function x({
    role: e
}) {
    let {
        atsL: t
    } = p(), {
        data: n,
        isLoading: r
    } = o(), {
        toast: v
    } = i(), {
        data: x
    } = a({
        pageSize: 200
    }), S = u(), C = d(), w = l(), T = f(), [E, D] = (0, _.useState)(``), [O, k] = (0, _.useState)(!1), [A, j] = (0, _.useState)(null), [M, N] = (0, _.useState)(null), [P, F] = (0, _.useState)(null), I = (0, _.useRef)(null), L = (0, _.useCallback)(() => F(null), []), R = (0, _.useMemo)(() => n ? .data ? ? [], [n]), z = (0, _.useMemo)(() => x ? .data ? ? [], [x]), B = (0, _.useMemo)(() => {
        let t = e === `manager` ? R.slice(0, 4) : R;
        if (!E.trim()) return t;
        let n = E.toLowerCase();
        return t.filter(e => e.title.toLowerCase().includes(n) || e.dept.toLowerCase().includes(n) || e.loc.toLowerCase().includes(n))
    }, [R, E, e]);
    return r ? (0, y.jsx)(`div`, {
        className: `atsx-body`,
        children: (0, y.jsx)(`div`, {
            className: `atsx-card`,
            children: (0, y.jsx)(`p`, {
                style: {
                    color: `var(--ink-muted)`,
                    fontSize: 13
                },
                children: `Loading jobs…`
            })
        })
    }) : (0, y.jsxs)(`div`, {
        className: `atsx-body`,
        children: [(0, y.jsxs)(`div`, {
            className: `atsx-card`,
            children: [(0, y.jsxs)(`div`, {
                className: `atsx-card-h`,
                children: [(0, y.jsxs)(`div`, {
                    className: `atsx-card-t`,
                    children: [e === `manager` ? `My Requisitions` : `Job Requisitions`, ` `, (0, y.jsxs)(`small`, {
                        children: [B.length, ` positions`]
                    })]
                }), (0, y.jsxs)(`span`, {
                    style: {
                        marginLeft: `auto`,
                        display: `flex`,
                        gap: 8
                    },
                    children: [(0, y.jsx)(`input`, {
                        className: `atsx-srch`,
                        placeholder: `Search jobs…`,
                        value: E,
                        onChange: e => D(e.target.value)
                    }), (0, y.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        onClick: () => k(!0),
                        children: `＋ New Job`
                    })]
                })]
            }), (0, y.jsx)(`div`, {
                className: `atsx-jobs`,
                children: B.map(e => (0, y.jsxs)(`div`, {
                    className: `atsx-job`,
                    onClick: () => j(e),
                    children: [(0, y.jsxs)(`div`, {
                        className: `atsx-job-h`,
                        children: [(0, y.jsx)(`div`, {
                            className: `atsx-job-t`,
                            children: e.title
                        }), (0, y.jsxs)(`div`, {
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                gap: 6
                            },
                            children: [(0, y.jsx)(c, {
                                cls: e.status === `active` ? `ok` : `idle`,
                                children: e.status
                            }), (0, y.jsx)(`button`, {
                                type: `button`,
                                ref: P === e.id ? I : void 0,
                                style: {
                                    display: `inline-flex`,
                                    alignItems: `center`,
                                    justifyContent: `center`,
                                    width: 28,
                                    height: 28,
                                    borderRadius: 6,
                                    border: `none`,
                                    cursor: `pointer`,
                                    fontSize: 16,
                                    lineHeight: 1,
                                    color: `var(--ink-muted, #666)`,
                                    background: P === e.id ? `rgba(99,102,241,.1)` : `transparent`,
                                    transition: `background .12s`
                                },
                                onMouseEnter: t => {
                                    P !== e.id && (t.currentTarget.style.background = `rgba(0,0,0,.06)`)
                                },
                                onMouseLeave: t => {
                                    P !== e.id && (t.currentTarget.style.background = `transparent`)
                                },
                                onClick: t => {
                                    t.stopPropagation(), F(P === e.id ? null : e.id)
                                },
                                title: `Actions`,
                                children: `⋮`
                            }), P === e.id && (0, y.jsx)(b, {
                                job: e,
                                anchorRef: I,
                                onClose: L,
                                onEdit: () => {
                                    F(null), N(e)
                                },
                                onStatusChange: t => {
                                    F(null);
                                    let n = {
                                        active: e.status === `draft` ? {
                                            ok: `${e.title} published`,
                                            err: `Could not publish job`
                                        } : {
                                            ok: `${e.title} reopened`,
                                            err: `Could not reopen job`
                                        },
                                        closed: {
                                            ok: `${e.title} closed`,
                                            err: `Could not close job`
                                        }
                                    }[t] ? ? {
                                        ok: `Status updated`,
                                        err: `Could not update status`
                                    };
                                    C.mutate({
                                        id: e.id,
                                        status: t
                                    }, {
                                        onSuccess: () => v({
                                            variant: `success`,
                                            title: n.ok
                                        }),
                                        onError: () => v({
                                            variant: `error`,
                                            title: n.err
                                        })
                                    })
                                },
                                onDelete: () => {
                                    F(null), window.confirm(`Delete "${e.title}"? This cannot be undone.`) && T.mutate(e.id, {
                                        onSuccess: () => v({
                                            variant: `success`,
                                            title: `${e.title} deleted`
                                        }),
                                        onError: () => v({
                                            variant: `error`,
                                            title: `Could not delete job`
                                        })
                                    })
                                },
                                isPending: C.isPending || T.isPending
                            })]
                        })]
                    }), (0, y.jsxs)(`div`, {
                        className: `atsx-job-d`,
                        children: [e.dept, ` · `, e.loc]
                    }), (0, y.jsxs)(`div`, {
                        className: `atsx-job-meta`,
                        children: [(0, y.jsxs)(`span`, {
                            children: [`👤 `, (0, y.jsx)(`b`, {
                                children: e.openings
                            }), ` openings`]
                        }), (0, y.jsxs)(`span`, {
                            children: [`🎯 `, (0, y.jsx)(`b`, {
                                children: e.candidatesCount
                            }), ` applicants`]
                        }), (0, y.jsxs)(`span`, {
                            children: [`💰`, ` `, (0, y.jsx)(`b`, {
                                children: m(e.salMin, e.salMax, t)
                            })]
                        }), e.expMin != null && e.expMax != null ? (0, y.jsxs)(`span`, {
                            children: [`🧭 `, e.expMin, `-`, e.expMax, ` yrs`]
                        }) : null]
                    }), e.priority ? (0, y.jsx)(`div`, {
                        style: {
                            marginTop: 10
                        },
                        children: (0, y.jsxs)(s, {
                            children: [e.priority, ` priority`]
                        })
                    }) : null]
                }, e.id))
            })]
        }), (0, y.jsx)(h, {
            open: O,
            onClose: () => k(!1),
            team: z,
            onSave: e => {
                S.mutate(e), k(!1)
            }
        }), (0, y.jsx)(g, {
            job: A,
            onClose: () => j(null),
            onEdit: e => N(e)
        }), M ? (0, y.jsx)(h, {
            open: !0,
            onClose: () => N(null),
            job: M,
            onSave: e => {
                w.mutate({
                    id: M.id,
                    ...e
                }), N(null)
            }
        }) : null]
    })
}
var S = () => (0, y.jsx)(x, {
    role: `admin`
});
export {
    S as component
};