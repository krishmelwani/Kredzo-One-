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
    E as i,
    V as a,
    _t as o,
    at as s,
    gt as c,
    l,
    m as u,
    p as d,
    t as f
} from "./toasts-C2otENUH.js";
var p = e(t(), 1),
    m = n();

function h() {
    return (0, m.jsxs)(`div`, {
        style: {
            fontSize: 11,
            color: `var(--ink-subtle)`,
            marginTop: 6
        },
        children: [`🔒 Downloaded PDFs are password protected. Password = the first 4 letters of your name in CAPITALS (your full first name if it is shorter) + your date of birth as DDMMYYYY — e.g.`, ` `, (0, m.jsx)(`b`, {
            children: `SASI01011990`
        }), `.`]
    })
}

function g({
    ns: e
}) {
    let {
        fmtDate: t
    } = i(), {
        toast: n
    } = r(), {
        data: g
    } = o(), {
        data: _
    } = s(), v = a(), y = c(), [b, x] = (0, p.useState)(``), [S, C] = (0, p.useState)(``), [w, T] = (0, p.useState)(null), E = g ? .types ? ? [], D = _ ? .results ? ? [], O = () => {
        let e = b === `` ? E[0] ? .letter_type_id : b;
        if (e) {
            if (!S.trim()) {
                n({
                    variant: `success`,
                    title: `Add a short reason for the request`
                });
                return
            }
            v.mutate({
                letter_type_id: e,
                reason: S
            }, {
                onSuccess: () => {
                    C(``), n({
                        variant: `success`,
                        title: `Request sent to HR`
                    })
                },
                onError: f(n, `Request failed`)
            })
        }
    }, k = e => e.status === `released` ? `released` : e.steps.generated ? `generated` : `requested`;
    return (0, m.jsxs)(m.Fragment, {
        children: [(0, m.jsxs)(`div`, {
            className: `ltr-card`,
            style: {
                maxWidth: 640
            },
            children: [(0, m.jsx)(`div`, {
                className: `ltr-card-title`,
                children: `Request a Letter`
            }), (0, m.jsxs)(`div`, {
                style: {
                    display: `grid`,
                    gridTemplateColumns: `minmax(0,1fr) minmax(0,1.4fr) auto`,
                    gap: 10,
                    alignItems: `end`
                },
                children: [(0, m.jsxs)(`div`, {
                    className: `form-group`,
                    style: {
                        margin: 0
                    },
                    children: [(0, m.jsx)(`label`, {
                        className: `form-label`,
                        children: `Letter Type`
                    }), (0, m.jsx)(`select`, {
                        className: `form-input`,
                        id: `${e}-rq-type`,
                        value: b,
                        onChange: e => x(e.target.value ? Number(e.target.value) : ``),
                        children: E.map(e => (0, m.jsx)(`option`, {
                            value: e.letter_type_id,
                            children: e.name
                        }, e.letter_type_id))
                    })]
                }), (0, m.jsxs)(`div`, {
                    className: `form-group`,
                    style: {
                        margin: 0
                    },
                    children: [(0, m.jsx)(`label`, {
                        className: `form-label`,
                        children: `Reason`
                    }), (0, m.jsx)(`input`, {
                        className: `form-input`,
                        id: `${e}-rq-reason`,
                        placeholder: `Why do you need this letter?`,
                        value: S,
                        onChange: e => C(e.target.value)
                    })]
                }), (0, m.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp`,
                    disabled: v.isPending,
                    onClick: O,
                    children: `Send Request`
                })]
            }), (0, m.jsx)(`div`, {
                style: {
                    fontSize: 11,
                    color: `var(--ink-subtle)`,
                    marginTop: 8
                },
                children: `HR typically releases letters within 3 working days. You'll get an email with a protected PDF.`
            }), (0, m.jsx)(h, {})]
        }), (0, m.jsxs)(`div`, {
            className: `ltr-card`,
            children: [(0, m.jsxs)(`div`, {
                className: `ltr-card-title`,
                children: [`My Letters `, (0, m.jsxs)(`span`, {
                    style: {
                        marginLeft: `auto`,
                        fontWeight: 600,
                        fontSize: 11,
                        color: `var(--ink-subtle)`
                    },
                    children: [D.length, ` total`]
                })]
            }), (0, m.jsx)(`div`, {
                className: `ltr-tbl`,
                children: (0, m.jsxs)(`table`, {
                    children: [(0, m.jsx)(`thead`, {
                        children: (0, m.jsxs)(`tr`, {
                            children: [(0, m.jsx)(`th`, {
                                style: {
                                    padding: `8px 12px`,
                                    textAlign: `left`
                                },
                                children: `Letter Type`
                            }), (0, m.jsx)(`th`, {
                                style: {
                                    padding: `8px 12px`,
                                    textAlign: `left`
                                },
                                children: `Reason`
                            }), (0, m.jsx)(`th`, {
                                style: {
                                    padding: `8px 12px`,
                                    textAlign: `left`
                                },
                                children: `Requested`
                            }), (0, m.jsx)(`th`, {
                                style: {
                                    padding: `8px 12px`,
                                    textAlign: `left`
                                },
                                children: `Released`
                            }), (0, m.jsx)(`th`, {
                                style: {
                                    padding: `8px 12px`,
                                    textAlign: `left`
                                },
                                children: `Status`
                            }), (0, m.jsx)(`th`, {
                                style: {
                                    padding: `8px 12px`,
                                    textAlign: `left`
                                },
                                children: `Action`
                            })]
                        })
                    }), (0, m.jsx)(`tbody`, {
                        children: D.length ? D.map(e => (0, m.jsxs)(`tr`, {
                            children: [(0, m.jsx)(`td`, {
                                style: {
                                    fontWeight: 700
                                },
                                children: e.letter_type
                            }), (0, m.jsx)(`td`, {
                                style: {
                                    color: `var(--ink-muted)`
                                },
                                children: e.reason ? ? `—`
                            }), (0, m.jsx)(`td`, {
                                children: t(e.requested_on)
                            }), (0, m.jsx)(`td`, {
                                children: t(e.release_date)
                            }), (0, m.jsx)(`td`, {
                                children: (0, m.jsx)(d, {
                                    status: k(e)
                                })
                            }), (0, m.jsxs)(`td`, {
                                style: {
                                    whiteSpace: `nowrap`
                                },
                                children: [(0, m.jsx)(`button`, {
                                    type: `button`,
                                    className: `ltr-caret`,
                                    title: `Track`,
                                    onClick: () => T(e),
                                    children: `👁`
                                }), ` `, e.status === `released` && e.letter_uu ? (0, m.jsx)(`button`, {
                                    type: `button`,
                                    className: `btn bp bxs`,
                                    onClick: () => {
                                        y.mutate(e.letter_uu, {
                                            onSuccess: t => {
                                                window.open(t.doc_url || e.doc_url || ``, `_blank`), n({
                                                    variant: `success`,
                                                    title: `Downloading protected PDF — password: first 4 of your name + DOB`
                                                })
                                            },
                                            onError: f(n, `Download failed`)
                                        })
                                    },
                                    children: `⬇ Download`
                                }) : null]
                            })]
                        }, e.request_uu)) : (0, m.jsx)(`tr`, {
                            children: (0, m.jsx)(`td`, {
                                colSpan: 6,
                                style: {
                                    padding: 16,
                                    textAlign: `center`,
                                    color: `var(--ink-subtle)`
                                },
                                children: `No letters yet — request one above`
                            })
                        })
                    })]
                })
            })]
        }), w ? (0, m.jsxs)(l, {
            open: !0,
            onClose: () => T(null),
            children: [(0, m.jsx)(`div`, {
                style: {
                    fontSize: 15,
                    fontWeight: 800,
                    marginBottom: 2
                },
                children: w.letter_type
            }), (0, m.jsxs)(`div`, {
                style: {
                    fontSize: 11.5,
                    color: `var(--ink-muted)`
                },
                children: [`Requested `, t(w.requested_on), w.release_date ? ` · released ${t(w.release_date)}` : ``]
            }), (0, m.jsx)(u, {
                status: k(w),
                stamps: w.steps
            }), w.status === `released` && w.doc_url ? (0, m.jsxs)(m.Fragment, {
                children: [(0, m.jsx)(`div`, {
                    style: {
                        fontSize: 12,
                        color: `var(--ink-muted)`,
                        marginTop: 8
                    },
                    children: `Your letter is released — download the protected PDF below.`
                }), (0, m.jsx)(h, {})]
            }) : (0, m.jsx)(`div`, {
                style: {
                    fontSize: 12,
                    color: `var(--ink-muted)`,
                    marginTop: 8
                },
                children: w.steps.generated ? `HR has generated your letter — it will unlock here the moment it is released.` : `Waiting for HR to pick this up. You will be notified by email.`
            }), (0, m.jsxs)(`div`, {
                className: `modal-footer`,
                style: {
                    marginTop: 12
                },
                children: [w.status === `released` && w.doc_url ? (0, m.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp`,
                    onClick: () => window.open(w.doc_url ? ? ``, `_blank`),
                    children: `⬇ Download PDF`
                }) : null, (0, m.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs`,
                    onClick: () => T(null),
                    children: `Close`
                })]
            })]
        }) : null]
    })
}
export {
    g as t
};