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
} from "./ModuleRoleGate-TmLHWIsH.js";
import {
    E as a,
    R as o,
    _t as s,
    ft as c,
    l,
    p as u,
    r as d,
    t as f,
    ut as p
} from "./toasts-C2otENUH.js";
import {
    t as m
} from "./WalletCard-BW5XR56T.js";
var h = e(t(), 1),
    g = n();

function _() {
    let [e, t] = (0, h.useState)(`mine`);
    return (0, g.jsxs)(`div`, {
        className: `role-panel active`,
        id: `let-manager`,
        children: [(0, g.jsxs)(`div`, {
            className: `ltr-hdr`,
            children: [(0, g.jsxs)(`div`, {
                className: `ltr-hdr-top`,
                children: [(0, g.jsx)(`h2`, {
                    children: `Letters`
                }), (0, g.jsx)(`span`, {
                    className: `ltr-pill`,
                    children: `Team & Me`
                })]
            }), (0, g.jsx)(`p`, {
                className: `ltr-tag`,
                children: `Request letters for yourself or on behalf of your team, and track every request to release.`
            }), (0, g.jsxs)(`div`, {
                className: `ltr-subtabs`,
                children: [(0, g.jsx)(`button`, {
                    type: `button`,
                    className: `ltr-stab ${e===`mine`?`active`:``}`,
                    "data-k": `mine`,
                    onClick: () => t(`mine`),
                    children: `My Letters`
                }), (0, g.jsx)(`button`, {
                    type: `button`,
                    className: `ltr-stab ${e===`team`?`active`:``}`,
                    "data-k": `team`,
                    onClick: () => t(`team`),
                    children: `Team Letters`
                })]
            })]
        }), (0, g.jsx)(`div`, {
            className: `ltr-screen ${e===`mine`?`active`:``}`,
            id: `ltr-m-mine`,
            children: e === `mine` ? (0, g.jsx)(m, {
                ns: `ltrm`
            }) : null
        }), (0, g.jsx)(`div`, {
            className: `ltr-screen ${e===`team`?`active`:``}`,
            id: `ltr-m-team`,
            children: e === `team` ? (0, g.jsx)(v, {}) : null
        })]
    })
}

function v() {
    let {
        fmtDate: e
    } = a(), {
        data: t
    } = c({
        status: `pending`,
        pageSize: 50
    }), [n, r] = (0, h.useState)(!1), i = t ? .results ? ? [];
    return (0, g.jsxs)(`div`, {
        className: `ltr-card`,
        children: [(0, g.jsxs)(`div`, {
            className: `ltr-card-title`,
            children: [`Team Letter Requests`, ` `, (0, g.jsx)(`span`, {
                style: {
                    marginLeft: `auto`
                },
                children: (0, g.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp bsm`,
                    onClick: () => r(!0),
                    children: `＋ Request for team member`
                })
            })]
        }), (0, g.jsx)(`div`, {
            className: `ltr-tbl`,
            children: (0, g.jsxs)(`table`, {
                children: [(0, g.jsx)(`thead`, {
                    children: (0, g.jsxs)(`tr`, {
                        children: [(0, g.jsx)(`th`, {
                            style: {
                                padding: `8px 12px`,
                                textAlign: `left`
                            },
                            children: `Team member`
                        }), (0, g.jsx)(`th`, {
                            style: {
                                padding: `8px 12px`,
                                textAlign: `left`
                            },
                            children: `Letter Type`
                        }), (0, g.jsx)(`th`, {
                            style: {
                                padding: `8px 12px`,
                                textAlign: `left`
                            },
                            children: `Reason`
                        }), (0, g.jsx)(`th`, {
                            style: {
                                padding: `8px 12px`,
                                textAlign: `left`
                            },
                            children: `Requested`
                        }), (0, g.jsx)(`th`, {
                            style: {
                                padding: `8px 12px`,
                                textAlign: `left`
                            },
                            children: `Status`
                        })]
                    })
                }), (0, g.jsx)(`tbody`, {
                    children: i.length ? i.map(t => (0, g.jsxs)(`tr`, {
                        children: [(0, g.jsx)(`td`, {
                            style: {
                                whiteSpace: `nowrap`
                            },
                            children: (0, g.jsxs)(`span`, {
                                style: {
                                    display: `inline-flex`,
                                    alignItems: `center`,
                                    gap: 8
                                },
                                children: [(0, g.jsx)(d, {
                                    seed: t.employee_id,
                                    name: t.employee_name
                                }), (0, g.jsx)(`b`, {
                                    children: t.employee_name
                                })]
                            })
                        }), (0, g.jsx)(`td`, {
                            style: {
                                fontWeight: 700
                            },
                            children: t.letter_type
                        }), (0, g.jsx)(`td`, {
                            style: {
                                color: `var(--ink-muted)`
                            },
                            children: t.reason ? ? `—`
                        }), (0, g.jsx)(`td`, {
                            children: e(t.requested_on)
                        }), (0, g.jsx)(`td`, {
                            children: (0, g.jsx)(u, {
                                status: t.released ? `released` : t.letter_uu ? `generated` : `requested`
                            })
                        })]
                    }, t.request_uu ? ? t.letter_uu)) : (0, g.jsx)(`tr`, {
                        children: (0, g.jsx)(`td`, {
                            colSpan: 5,
                            style: {
                                padding: 16,
                                textAlign: `center`,
                                color: `var(--ink-subtle)`
                            },
                            children: `No team requests yet`
                        })
                    })
                })]
            })
        }), (0, g.jsx)(`div`, {
            style: {
                fontSize: 11,
                color: `var(--ink-subtle)`,
                marginTop: 8
            },
            children: `Requests you raise for your team route to HR exactly like employee self-requests — you can track them here.`
        }), n ? (0, g.jsx)(y, {
            onClose: () => r(!1)
        }) : null]
    })
}

function y({
    onClose: e
}) {
    let {
        toast: t
    } = r(), {
        data: n
    } = s(), i = o(), a = p(), [c, u] = (0, h.useState)([]), [d, m] = (0, h.useState)(``), [_, v] = (0, h.useState)(``), [y, b] = (0, h.useState)(``);
    return (0, h.useEffect)(() => {
        a.mutate(``, {
            onSuccess: e => {
                u(e.employees), e.employees[0] && m(e.employees[0].uu)
            }
        })
    }, []), (0, g.jsxs)(l, {
        open: !0,
        onClose: e,
        children: [(0, g.jsx)(`div`, {
            style: {
                fontSize: 15,
                fontWeight: 800,
                marginBottom: 10
            },
            children: `Request letter for a team member`
        }), (0, g.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, g.jsx)(`label`, {
                className: `form-label`,
                children: `Team member`
            }), (0, g.jsx)(`select`, {
                className: `form-input`,
                id: `ltr-mg-emp`,
                value: d,
                onChange: e => m(e.target.value),
                children: c.map(e => (0, g.jsxs)(`option`, {
                    value: e.uu,
                    children: [e.first_name, ` `, e.last_name, ` · `, e.employee_number]
                }, e.uu))
            })]
        }), (0, g.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, g.jsx)(`label`, {
                className: `form-label`,
                children: `Letter Type`
            }), (0, g.jsx)(`select`, {
                className: `form-input`,
                id: `ltr-mg-type`,
                value: _,
                onChange: e => v(e.target.value ? Number(e.target.value) : ``),
                children: (n ? .types ? ? []).map(e => (0, g.jsx)(`option`, {
                    value: e.letter_type_id,
                    children: e.name
                }, e.letter_type_id))
            })]
        }), (0, g.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, g.jsx)(`label`, {
                className: `form-label`,
                children: `Reason`
            }), (0, g.jsx)(`input`, {
                className: `form-input`,
                id: `ltr-mg-reason`,
                placeholder: `Why does your team member need this?`,
                value: y,
                onChange: e => b(e.target.value)
            })]
        }), (0, g.jsxs)(`div`, {
            className: `modal-footer`,
            style: {
                marginTop: 12
            },
            children: [(0, g.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: e,
                children: `Cancel`
            }), (0, g.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                disabled: i.isPending,
                onClick: () => {
                    let r = _ === `` ? n ? .types[0] ? .letter_type_id : _;
                    if (!(!d || !r)) {
                        if (!y.trim()) {
                            t({
                                variant: `success`,
                                title: `Add a short reason`
                            });
                            return
                        }
                        i.mutate({
                            employee_uu: d,
                            letter_type_id: r,
                            reason: y
                        }, {
                            onSuccess: () => {
                                t({
                                    variant: `success`,
                                    title: `Request sent to HR`
                                }), e()
                            },
                            onError: f(t, `Request failed`)
                        })
                    }
                },
                children: `Send Request`
            })]
        })]
    })
}

function b() {
    return (0, g.jsx)(i, {
        allow: [`manager`],
        to: `/letters`,
        children: (0, g.jsx)(_, {})
    })
}
export {
    b as component
};