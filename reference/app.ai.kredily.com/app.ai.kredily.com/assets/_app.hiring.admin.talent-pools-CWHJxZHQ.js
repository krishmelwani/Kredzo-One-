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
    N as a,
    P as o,
    b as s,
    m as c
} from "./constants-DGegSzAF.js";
import {
    p as l,
    r as u
} from "./atoms-DRm8jihV.js";
import {
    f as d,
    t as f,
    y as p
} from "./mutations-BU570E9L.js";
import {
    t as m
} from "./AtsModal-CWYd4rLs.js";
var h = e(t(), 1),
    g = n();

function _() {
    let {
        toast: e
    } = r(), {
        data: t
    } = o(), [n, s] = (0, h.useState)(), [c, d] = (0, h.useState)(!1), [f, m] = (0, h.useState)(null), [_, x] = (0, h.useState)(!1), S = p(), C = i(t);
    (0, h.useEffect)(() => {
        !n && C.length && s(C[0].id)
    }, [C, n]);
    let {
        data: w
    } = a(n), T = w, E = T ? .candidates ? ? [];
    return (0, g.jsxs)(`div`, {
        className: `atsx-body`,
        children: [(0, g.jsxs)(`div`, {
            className: `atsx-grid2`,
            children: [(0, g.jsxs)(`div`, {
                className: `atsx-card`,
                children: [(0, g.jsxs)(`div`, {
                    className: `atsx-card-h`,
                    children: [(0, g.jsx)(`div`, {
                        className: `atsx-card-t`,
                        children: `Talent Pools`
                    }), (0, g.jsx)(`span`, {
                        style: {
                            marginLeft: `auto`
                        },
                        children: (0, g.jsx)(`button`, {
                            type: `button`,
                            className: `btn bp bsm`,
                            onClick: () => d(!0),
                            children: `＋ New Pool`
                        })
                    })]
                }), C.length === 0 ? (0, g.jsx)(`div`, {
                    style: {
                        color: `var(--ink-muted)`,
                        padding: `20px 4px`
                    },
                    children: `No pools yet — create one to group candidates for nurture & re-engagement.`
                }) : C.map(e => (0, g.jsxs)(`button`, {
                    type: `button`,
                    className: `atsx-pool${e.id===n?` sel`:``}`,
                    style: {
                        width: `100%`,
                        textAlign: `left`,
                        font: `inherit`,
                        cursor: `pointer`
                    },
                    onClick: () => s(e.id),
                    children: [(0, g.jsx)(`div`, {
                        className: `atsx-pool-ic`,
                        children: `📁`
                    }), (0, g.jsxs)(`div`, {
                        style: {
                            flex: 1
                        },
                        children: [(0, g.jsx)(`div`, {
                            style: {
                                fontSize: 13,
                                fontWeight: 800
                            },
                            children: e.name
                        }), (0, g.jsx)(`div`, {
                            style: {
                                fontSize: 11,
                                color: `var(--ink-muted)`
                            },
                            children: (e.tags ? ? []).map(e => `#${e}`).join(` `)
                        })]
                    }), (0, g.jsxs)(`span`, {
                        className: `atsx-chip`,
                        children: [`👤 `, e.candidateCount]
                    })]
                }, e.id))]
            }), (0, g.jsx)(`div`, {
                className: `atsx-card`,
                children: T ? (0, g.jsxs)(g.Fragment, {
                    children: [(0, g.jsx)(`div`, {
                        className: `atsx-card-h`,
                        children: (0, g.jsxs)(`div`, {
                            className: `atsx-card-t`,
                            children: [T.name, ` `, (0, g.jsxs)(`small`, {
                                children: [T.candidateCount, ` candidates · nurture & re-engage`]
                            })]
                        })
                    }), E.length === 0 ? (0, g.jsx)(`div`, {
                        style: {
                            color: `var(--ink-muted)`,
                            padding: `16px 4px`
                        },
                        children: `No candidates in this pool yet.`
                    }) : E.map(e => (0, g.jsxs)(`div`, {
                        className: `atsx-feed-item`,
                        children: [(0, g.jsx)(u, {
                            name: `${e.firstName} ${e.lastName}`
                        }), (0, g.jsxs)(`div`, {
                            style: {
                                flex: 1
                            },
                            children: [(0, g.jsx)(`div`, {
                                className: `atsx-feed-tt`,
                                children: (0, g.jsxs)(`b`, {
                                    children: [e.firstName, ` `, e.lastName]
                                })
                            }), (0, g.jsx)(`div`, {
                                className: `atsx-feed-tm`,
                                children: e.currentTitle || e.jobTitle || `—`
                            })]
                        }), (0, g.jsx)(l, {
                            pct: e.aiScore
                        })]
                    }, e.id)), (0, g.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            gap: 8,
                            marginTop: 10
                        },
                        children: [(0, g.jsx)(`button`, {
                            type: `button`,
                            className: `btn bp bsm`,
                            onClick: () => x(!0),
                            children: `＋ Add Candidate`
                        }), (0, g.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bsm`,
                            onClick: () => m(T),
                            children: `✉ Bulk email pool`
                        })]
                    })]
                }) : (0, g.jsx)(`div`, {
                    style: {
                        color: `var(--ink-muted)`,
                        padding: `20px 4px`
                    },
                    children: `Select a pool to see its candidates.`
                })
            })]
        }), c ? (0, g.jsx)(v, {
            onClose: () => d(!1),
            onCreate: t => S.mutate(t, {
                onSuccess: t => {
                    d(!1);
                    let n = t ? .id;
                    n && s(n), e({
                        variant: `success`,
                        title: `Pool created`
                    })
                },
                onError: () => e({
                    variant: `error`,
                    title: `Could not create pool`
                })
            })
        }) : null, f ? (0, g.jsx)(b, {
            pool: f,
            onClose: () => m(null)
        }) : null, _ && n ? (0, g.jsx)(y, {
            poolId: n,
            existingIds: E.map(e => e.id),
            onClose: () => x(!1)
        }) : null]
    })
}

function v({
    onClose: e,
    onCreate: t
}) {
    let [n, r] = (0, h.useState)(``), [i, a] = (0, h.useState)(``);
    return (0, g.jsxs)(m, {
        open: !0,
        onClose: e,
        icon: `📁`,
        title: `New talent pool`,
        sub: `Group candidates to nurture and re-engage later.`,
        foot: (0, g.jsxs)(g.Fragment, {
            children: [(0, g.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: e,
                children: `Cancel`
            }), (0, g.jsx)(`button`, {
                type: `button`,
                className: `ex2cl-btn`,
                onClick: () => {
                    n.trim() && t({
                        name: n.trim(),
                        tags: i.split(`,`).map(e => e.trim()).filter(Boolean)
                    })
                },
                disabled: !n.trim(),
                children: `Create pool`
            })]
        }),
        children: [(0, g.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, g.jsx)(`label`, {
                className: `form-label`,
                htmlFor: `pool-name`,
                children: `Pool name`
            }), (0, g.jsx)(`input`, {
                id: `pool-name`,
                className: `form-input`,
                placeholder: `e.g. Design leaders`,
                value: n,
                onChange: e => r(e.target.value)
            })]
        }), (0, g.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, g.jsx)(`label`, {
                className: `form-label`,
                htmlFor: `pool-tags`,
                children: `Tags`
            }), (0, g.jsx)(`input`, {
                id: `pool-tags`,
                className: `form-input`,
                placeholder: `e.g. design, senior, bengaluru`,
                value: i,
                onChange: e => a(e.target.value)
            })]
        })]
    })
}

function y({
    poolId: e,
    existingIds: t,
    onClose: n
}) {
    let {
        toast: a
    } = r(), {
        data: o
    } = c({
        pageSize: 200
    }), s = f(), [l, d] = (0, h.useState)([]), [p, _] = (0, h.useState)(``), v = (0, h.useMemo)(() => i(o).filter(e => !t.includes(e.id)), [o, t]), y = (0, h.useMemo)(() => {
        if (!p.trim()) return v;
        let e = p.toLowerCase();
        return v.filter(t => `${t.firstName} ${t.lastName}`.toLowerCase().includes(e) || t.email.toLowerCase().includes(e))
    }, [v, p]), b = e => d(t => t.includes(e) ? t.filter(t => t !== e) : [...t, e]);
    return (0, g.jsxs)(m, {
        open: !0,
        onClose: n,
        icon: `👤`,
        title: `Add candidates to pool`,
        sub: `Select candidates to add to this talent pool.`,
        foot: (0, g.jsxs)(g.Fragment, {
            children: [(0, g.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: n,
                children: `Cancel`
            }), (0, g.jsxs)(`button`, {
                type: `button`,
                className: `ex2cl-btn`,
                onClick: () => {
                    l.length && s.mutate({
                        id: e,
                        candidateIds: l
                    }, {
                        onSuccess: () => {
                            a({
                                variant: `success`,
                                title: `${l.length} candidate(s) added`
                            }), n()
                        },
                        onError: () => a({
                            variant: `error`,
                            title: `Could not add candidates`
                        })
                    })
                },
                disabled: !l.length || s.isPending,
                children: [`Add `, l.length || ``, ` candidate`, l.length === 1 ? `` : `s`]
            })]
        }),
        children: [(0, g.jsx)(`input`, {
            className: `form-input`,
            placeholder: `Search candidates…`,
            value: p,
            onChange: e => _(e.target.value),
            style: {
                marginBottom: 10
            }
        }), (0, g.jsx)(`div`, {
            style: {
                maxHeight: 300,
                overflowY: `auto`
            },
            children: y.length === 0 ? (0, g.jsx)(`div`, {
                style: {
                    color: `var(--ink-muted)`,
                    padding: `12px 4px`,
                    fontSize: 13
                },
                children: v.length === 0 ? `All candidates are already in this pool.` : `No matches.`
            }) : y.map(e => (0, g.jsxs)(`label`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 10,
                    padding: `6px 4px`,
                    cursor: `pointer`
                },
                children: [(0, g.jsx)(`input`, {
                    type: `checkbox`,
                    checked: l.includes(e.id),
                    onChange: () => b(e.id)
                }), (0, g.jsx)(u, {
                    name: `${e.firstName} ${e.lastName}`
                }), (0, g.jsxs)(`div`, {
                    style: {
                        flex: 1
                    },
                    children: [(0, g.jsxs)(`div`, {
                        style: {
                            fontSize: 13,
                            fontWeight: 600
                        },
                        children: [e.firstName, ` `, e.lastName]
                    }), (0, g.jsx)(`div`, {
                        style: {
                            fontSize: 11,
                            color: `var(--ink-muted)`
                        },
                        children: e.email
                    })]
                })]
            }, e.id))
        })]
    })
}

function b({
    pool: e,
    onClose: t
}) {
    let {
        toast: n
    } = r(), {
        data: a
    } = s(), o = d(), c = i(a), [l, u] = (0, h.useState)(``);
    return (0, h.useEffect)(() => {
        !l && c.length && u(c[0].id)
    }, [c, l]), (0, g.jsx)(m, {
        open: !0,
        onClose: t,
        icon: `✉`,
        title: `Bulk email · ${e.name}`,
        sub: `Send a templated email to everyone in this pool.`,
        foot: (0, g.jsxs)(g.Fragment, {
            children: [(0, g.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: t,
                children: `Cancel`
            }), (0, g.jsx)(`button`, {
                type: `button`,
                className: `ex2cl-btn`,
                onClick: () => {
                    l && o.mutate({
                        id: e.id,
                        templateId: l
                    }, {
                        onSuccess: r => {
                            n({
                                variant: `success`,
                                title: `Queued ${r?.queued??0} emails to ${e.name}`
                            }), t()
                        },
                        onError: () => n({
                            variant: `error`,
                            title: `Could not queue emails`
                        })
                    })
                },
                disabled: !l || o.isPending,
                children: `Queue emails`
            })]
        }),
        children: (0, g.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, g.jsx)(`label`, {
                className: `form-label`,
                htmlFor: `bulk-tpl`,
                children: `Email template`
            }), (0, g.jsx)(`select`, {
                id: `bulk-tpl`,
                className: `form-input`,
                value: l,
                onChange: e => u(e.target.value),
                children: c.map(e => (0, g.jsx)(`option`, {
                    value: e.id,
                    children: e.name
                }, e.id))
            })]
        })
    })
}
var x = () => (0, g.jsx)(_, {});
export {
    x as component
};