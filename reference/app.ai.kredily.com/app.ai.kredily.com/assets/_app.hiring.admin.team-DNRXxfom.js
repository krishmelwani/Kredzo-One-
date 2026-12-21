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
    r as a
} from "./client-DjNKjmhe.js";
import {
    B as o,
    V as s
} from "./constants-DGegSzAF.js";
import {
    f as c,
    x as l
} from "./atoms-DRm8jihV.js";
import {
    O as u,
    i as d,
    z as f
} from "./mutations-BU570E9L.js";
import {
    t as p
} from "./AtsModal-CWYd4rLs.js";
var m = e(t(), 1),
    h = e(r(), 1),
    g = n(),
    _ = [{
        v: `recruiter`,
        l: `Recruiter`
    }, {
        v: `hiring_manager`,
        l: `Hiring Manager`
    }, {
        v: `interviewer`,
        l: `Interviewer`
    }],
    v = e => _.find(t => t.v === e) ? .l ? ? e,
    y = e => _[(_.findIndex(t => t.v === e) + 1) % _.length].v,
    b = (e, t) => {
        switch (t) {
            case 0:
                return e.name;
            case 1:
                return e.email;
            case 2:
                return v(e.atsRole);
            default:
                return e.status
        }
    },
    x = [{
        key: `name`,
        label: `Member`
    }, {
        key: `email`,
        label: `Email`
    }, {
        key: `role`,
        label: `ATS Role`,
        funnel: !0
    }, {
        key: `status`,
        label: `Status`,
        funnel: !0
    }],
    S = e => e.status === `active` ? `Active` : `Inactive`,
    C = (e, t) => t === `role` ? v(e.atsRole) : S(e);

function w() {
    let {
        toast: e
    } = i(), {
        data: t
    } = o(), n = f(), r = u(), [s, d] = (0, m.useState)(``), [p, _] = (0, m.useState)({
        col: -1,
        dir: 1
    }), [w, D] = (0, m.useState)(!1), [O, k] = (0, m.useState)(null), [A, j] = (0, m.useState)(null), [M, N] = (0, m.useState)({}), P = (0, m.useRef)(new Set), [F, I] = (0, m.useState)(null), [L, R] = (0, m.useState)(new Set), z = (0, m.useMemo)(() => a(t), [t]), B = (0, m.useMemo)(() => {
        let e = s.trim().toLowerCase(),
            t = e ? z.filter(t => [t.name, t.email, v(t.atsRole)].some(t => t.toLowerCase().includes(e))) : z;
        for (let e of [`role`, `status`]) {
            let n = M[e];
            n ? .size && (t = t.filter(t => n.has(C(t, e))))
        }
        return p.col < 0 ? t : t.slice().sort((e, t) => l(b(e, p.col), b(t, p.col)) * p.dir)
    }, [z, s, p, M]), V = x.filter(e => !L.has(e.key)), H = (e, t) => Math.max(12, Math.min(e, window.innerWidth - t)), U = (e, t, n = 0) => {
        let r = e.currentTarget.getBoundingClientRect();
        return {
            x: H(r.left - n, t),
            y: r.bottom + 6,
            left: r.left - n
        }
    }, W = e => {
        let t = window.innerHeight,
            n = t - e.y - 12 >= 160 ? e.y : Math.max(12, t - 160 - 12);
        return {
            left: e.x,
            top: n,
            maxHeight: Math.max(160, t - n - 12)
        }
    }, G = (e, t) => {
        P.current = new Set(M[e] ? ? []), k(null), j({
            key: e,
            ...t
        })
    }, K = A ? [...new Set(z.map(e => C(e, A.key)))].filter(Boolean).sort() : [], q = Object.values(M).some(e => (e ? .size ? ? 0) > 0), J = e => _(t => t.col === e ? {
        col: e,
        dir: t.dir * -1
    } : {
        col: e,
        dir: 1
    }), Y = t => {
        let r = y(t.atsRole);
        n.mutate({
            id: t.id,
            atsRole: r
        }, {
            onSuccess: () => e({
                variant: `success`,
                title: `${t.name} → ${v(r)}`
            })
        })
    }, X = t => r.mutate(t.id, {
        onSuccess: () => e({
            variant: `info`,
            title: `${t.name} removed from Hiring OS`
        })
    });
    return (0, g.jsxs)(`div`, {
        className: `atsx-body`,
        children: [(0, g.jsxs)(`div`, {
            className: `atsx-card`,
            children: [(0, g.jsxs)(`div`, {
                className: `atsx-card-h`,
                children: [(0, g.jsxs)(`div`, {
                    className: `atsx-card-t`,
                    children: [`Team`, ` `, (0, g.jsxs)(`small`, {
                        children: [z.length, ` members · straight from your Kredily directory`]
                    })]
                }), (0, g.jsx)(`span`, {
                    style: {
                        marginLeft: `auto`
                    },
                    children: (0, g.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        onClick: () => D(!0),
                        children: `＋ Add from directory`
                    })
                })]
            }), (0, g.jsxs)(`div`, {
                className: `uni-bar`,
                style: {
                    marginBottom: 12
                },
                children: [(0, g.jsx)(`div`, {
                    className: `uni-ic`,
                    children: `✦`
                }), (0, g.jsx)(`input`, {
                    className: `uni-search`,
                    placeholder: `Search team…`,
                    value: s,
                    onChange: e => d(e.target.value)
                }), (0, g.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm${q?` on`:``}`,
                    onClick: e => {
                        I(null), k(t => t ? null : U(e, 216))
                    },
                    children: `⨁ Filter`
                }), (0, g.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm uni-ico`,
                    title: `Columns`,
                    "aria-label": `Choose columns`,
                    onClick: e => {
                        k(null), I(t => t ? null : U(e, 272, 180))
                    },
                    children: `⊞`
                }), (0, g.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm uni-ico`,
                    title: `Save view`,
                    "aria-label": `Save view`,
                    onClick: () => e({
                        variant: `info`,
                        title: `View saved`
                    }),
                    children: `★`
                })]
            }), (0, g.jsx)(`div`, {
                className: `atsx-tbl-wrap`,
                children: (0, g.jsxs)(`table`, {
                    className: `atsx-tbl tbl-std`,
                    children: [(0, g.jsx)(`thead`, {
                        children: (0, g.jsxs)(`tr`, {
                            children: [V.map(e => {
                                let t = x.indexOf(e),
                                    n = (M[e.key] ? .size ? ? 0) > 0;
                                return (0, g.jsx)(`th`, {
                                    className: `std-sort${p.col===t||n?` on`:``}`,
                                    children: (0, g.jsxs)(`span`, {
                                        className: `std-th-inner`,
                                        children: [(0, g.jsxs)(`span`, {
                                            className: `std-th-lbl`,
                                            role: `button`,
                                            tabIndex: 0,
                                            onClick: () => J(t),
                                            onKeyDown: e => {
                                                (e.key === `Enter` || e.key === ` `) && J(t)
                                            },
                                            children: [e.label, (0, g.jsx)(`span`, {
                                                className: `std-sind`,
                                                children: p.col === t ? p.dir > 0 ? `▲` : `▼` : `⇅`
                                            })]
                                        }), e.funnel ? (0, g.jsx)(`button`, {
                                            type: `button`,
                                            className: `std-funnel${n?` on`:``}`,
                                            title: `Filter ${e.label}`,
                                            "aria-label": `Filter ${e.label}`,
                                            onClick: t => {
                                                t.stopPropagation(), G(e.key, U(t, 292))
                                            },
                                            children: `▾`
                                        }) : null]
                                    })
                                }, e.key)
                            }), (0, g.jsx)(`th`, {})]
                        })
                    }), (0, g.jsxs)(`tbody`, {
                        children: [B.map(e => (0, g.jsxs)(`tr`, {
                            children: [V.map(t => {
                                switch (t.key) {
                                    case `name`:
                                        return (0, g.jsx)(`td`, {
                                            children: (0, g.jsx)(c, {
                                                name: e.name
                                            })
                                        }, t.key);
                                    case `email`:
                                        return (0, g.jsx)(`td`, {
                                            style: {
                                                color: `var(--ink-muted)`
                                            },
                                            children: e.email
                                        }, t.key);
                                    case `role`:
                                        return (0, g.jsx)(`td`, {
                                            children: (0, g.jsx)(`span`, {
                                                className: `atsx-chip`,
                                                children: v(e.atsRole)
                                            })
                                        }, t.key);
                                    default:
                                        return (0, g.jsx)(`td`, {
                                            children: (0, g.jsxs)(`span`, {
                                                className: `st-chip ${e.status===`active`?`st-approved`:`st-ci`}`,
                                                children: [(0, g.jsx)(`span`, {
                                                    className: `st-dot`
                                                }), S(e)]
                                            })
                                        }, t.key)
                                }
                            }), (0, g.jsxs)(`td`, {
                                style: {
                                    textAlign: `right`,
                                    whiteSpace: `nowrap`
                                },
                                children: [(0, g.jsx)(`button`, {
                                    type: `button`,
                                    className: `btn bs bxs`,
                                    onClick: () => Y(e),
                                    children: `Change role`
                                }), ` `, (0, g.jsx)(`button`, {
                                    type: `button`,
                                    className: `btn bs bxs`,
                                    title: `Remove`,
                                    "aria-label": `Remove`,
                                    onClick: () => X(e),
                                    children: `✕`
                                })]
                            })]
                        }, e.id)), B.length === 0 ? (0, g.jsx)(`tr`, {
                            children: (0, g.jsx)(`td`, {
                                colSpan: V.length + 1,
                                style: {
                                    textAlign: `center`,
                                    color: `var(--ink-muted)`,
                                    padding: `28px 0`
                                },
                                children: z.length ? `No team members match your filters.` : `No team members yet — add from the directory.`
                            })
                        }) : null]
                    })]
                })
            })]
        }), w ? (0, g.jsx)(E, {
            onClose: () => D(!1)
        }) : null, O ? (0, h.createPortal)((0, g.jsxs)(g.Fragment, {
            children: [(0, g.jsx)(`button`, {
                type: `button`,
                "aria-label": `Close filter menu`,
                onClick: () => k(null),
                style: T
            }), (0, g.jsxs)(`div`, {
                className: `std-funpop`,
                style: { ...W(O),
                    minWidth: 200
                },
                children: [(0, g.jsx)(`div`, {
                    className: `a2sv-hd`,
                    children: `Filter by`
                }), x.filter(e => e.funnel).map(e => (0, g.jsxs)(`button`, {
                    type: `button`,
                    className: `a2sv-opt`,
                    onClick: () => G(e.key, {
                        x: H(O.left, 292),
                        y: O.y
                    }),
                    children: [(0, g.jsx)(`span`, {
                        className: `a2sv-tx`,
                        children: (0, g.jsx)(`b`, {
                            children: e.label
                        })
                    }), (0, g.jsx)(`span`, {
                        style: {
                            color: `var(--ink-subtle)`
                        },
                        children: `▾`
                    })]
                }, e.key))]
            })]
        }), document.body) : null, A ? (0, h.createPortal)((0, g.jsxs)(g.Fragment, {
            children: [(0, g.jsx)(`button`, {
                type: `button`,
                "aria-label": `Close filter`,
                onClick: () => j(null),
                style: T
            }), (0, g.jsxs)(`div`, {
                className: `std-funpop`,
                style: W(A),
                children: [K.map(e => (0, g.jsxs)(`label`, {
                    className: `std-funpop-item`,
                    children: [(0, g.jsx)(`input`, {
                        type: `checkbox`,
                        defaultChecked: P.current.has(e),
                        onChange: t => {
                            t.target.checked ? P.current.add(e) : P.current.delete(e)
                        }
                    }), e]
                }, e)), K.length ? null : (0, g.jsx)(`div`, {
                    className: `std-funpop-item`,
                    style: {
                        color: `var(--ink-muted)`
                    },
                    children: `No values`
                }), (0, g.jsxs)(`div`, {
                    className: `std-funpop-foot`,
                    children: [(0, g.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        onClick: () => {
                            N(e => ({ ...e,
                                [A.key]: new Set
                            })), j(null)
                        },
                        children: `Clear`
                    }), (0, g.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bxs`,
                        onClick: () => {
                            N(e => ({ ...e,
                                [A.key]: new Set(P.current)
                            })), j(null)
                        },
                        children: `Apply`
                    })]
                })]
            })]
        }), document.body) : null, F ? (0, h.createPortal)((0, g.jsxs)(g.Fragment, {
            children: [(0, g.jsx)(`button`, {
                type: `button`,
                "aria-label": `Close columns`,
                onClick: () => I(null),
                style: T
            }), (0, g.jsxs)(`div`, {
                className: `std-funpop`,
                style: W(F),
                children: [x.map(e => (0, g.jsxs)(`label`, {
                    className: `std-funpop-item`,
                    children: [(0, g.jsx)(`input`, {
                        type: `checkbox`,
                        checked: !L.has(e.key),
                        onChange: t => R(n => {
                            let r = new Set(n);
                            return t.target.checked ? r.delete(e.key) : r.add(e.key), r
                        })
                    }), e.label]
                }, e.key)), (0, g.jsxs)(`div`, {
                    className: `std-funpop-foot`,
                    children: [(0, g.jsx)(`span`, {
                        style: {
                            fontSize: 11,
                            color: `var(--ink-muted)`
                        },
                        children: `Columns`
                    }), (0, g.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bxs`,
                        onClick: () => I(null),
                        children: `Done`
                    })]
                })]
            })]
        }), document.body) : null]
    })
}
var T = {
    position: `fixed`,
    inset: 0,
    zIndex: 9998,
    background: `transparent`,
    border: 0,
    cursor: `default`
};

function E({
    onClose: e
}) {
    let {
        toast: t
    } = i(), [n, r] = (0, m.useState)(``), [o, l] = (0, m.useState)(new Set), [u, f] = (0, m.useState)(`recruiter`), {
        data: h,
        isLoading: y
    } = s(n.trim() ? {
        q: n.trim()
    } : void 0), b = d(), x = a(h), S = e => l(t => {
        let n = new Set(t);
        return n.has(e) ? n.delete(e) : n.add(e), n
    });
    return (0, g.jsxs)(p, {
        open: !0,
        onClose: e,
        icon: `👥`,
        title: `Add team members`,
        sub: `Pick people from your Kredily directory and give them a hiring role — no invites or sync needed.`,
        foot: (0, g.jsxs)(g.Fragment, {
            children: [(0, g.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: e,
                children: `Cancel`
            }), (0, g.jsxs)(`button`, {
                type: `button`,
                className: `ex2cl-btn`,
                onClick: async () => {
                    let n = [...o];
                    if (!n.length) return;
                    let r = await Promise.all(n.map(e => b.mutateAsync({
                            employeeId: e,
                            atsRole: u
                        }).then(() => !0).catch(() => !1))),
                        i = r.filter(Boolean).length,
                        a = r.length - i;
                    i && t({
                        variant: `success`,
                        title: `${i} added to Hiring OS as ${v(u)}`
                    }), a ? (t({
                        variant: `error`,
                        title: `${a} could not be added — try again`
                    }), l(new Set(n.filter((e, t) => !r[t])))) : e()
                },
                disabled: !o.size || b.isPending,
                children: [`Add`, o.size ? ` (${o.size})` : ``]
            })]
        }),
        children: [(0, g.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, g.jsx)(`label`, {
                className: `form-label`,
                htmlFor: `ats-inv-role`,
                children: `Hiring role`
            }), (0, g.jsx)(`select`, {
                id: `ats-inv-role`,
                className: `form-input`,
                value: u,
                onChange: e => f(e.target.value),
                children: _.map(e => (0, g.jsx)(`option`, {
                    value: e.v,
                    children: e.l
                }, e.v))
            })]
        }), (0, g.jsxs)(`div`, {
            className: `uni-bar`,
            style: {
                margin: `4px 0 10px`
            },
            children: [(0, g.jsx)(`div`, {
                className: `uni-ic`,
                children: `✦`
            }), (0, g.jsx)(`input`, {
                className: `uni-search`,
                placeholder: `Search directory…`,
                value: n,
                onChange: e => r(e.target.value)
            })]
        }), (0, g.jsx)(`div`, {
            style: {
                maxHeight: 320,
                overflowY: `auto`
            },
            children: y ? (0, g.jsx)(`div`, {
                style: {
                    padding: 16,
                    color: `var(--ink-muted)`
                },
                children: `Loading directory…`
            }) : x.length === 0 ? (0, g.jsx)(`div`, {
                style: {
                    padding: 16,
                    color: `var(--ink-muted)`
                },
                children: n.trim() ? `No employees match “${n.trim()}”.` : `Everyone is already on the team.`
            }) : x.map(e => (0, g.jsxs)(`div`, {
                className: `atsx-set-row`,
                children: [(0, g.jsx)(`input`, {
                    type: `checkbox`,
                    className: `atsx-chkbx`,
                    "aria-label": `Select ${e.name}`,
                    checked: o.has(e.employeeId),
                    onChange: () => S(e.employeeId)
                }), (0, g.jsx)(c, {
                    name: e.name,
                    sub: e.designation || e.email
                })]
            }, e.employeeId))
        })]
    })
}
var D = () => (0, g.jsx)(w, {});
export {
    D as component
};