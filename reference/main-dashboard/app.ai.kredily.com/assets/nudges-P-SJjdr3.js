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
} from "./useRouterState-BgxL1LA3.js";
import {
    _i as i,
    aa as a,
    bi as o,
    ca as s,
    fa as c,
    oa as l,
    pa as u,
    rn as d,
    sa as f,
    wi as p,
    zo as m
} from "./index-CDYoroAT.js";
var h = e(t(), 1),
    g = n();

function _({
    nudge: e,
    onAction: t,
    onClose: n
}) {
    return (0, g.jsx)(`div`, {
        className: `nz nz-ov`,
        role: `dialog`,
        "aria-modal": `true`,
        "aria-label": e.title,
        children: (0, g.jsxs)(`div`, {
            className: `nz-modal${e.tone===`urgent`?` urgent`:``}`,
            children: [(0, g.jsx)(`button`, {
                type: `button`,
                className: `nz-x`,
                "aria-label": `Close`,
                onClick: n,
                children: `✕`
            }), (0, g.jsxs)(`div`, {
                className: `nz-top`,
                children: [e.tag ? (0, g.jsx)(`span`, {
                    className: `nz-tg`,
                    children: e.tag
                }) : null, (0, g.jsx)(`b`, {
                    children: e.title
                })]
            }), (0, g.jsxs)(`div`, {
                className: `nz-bd`,
                children: [e.message ? (0, g.jsx)(`div`, {
                    children: m(e.message)
                }) : null, (0, g.jsx)(`button`, {
                    type: `button`,
                    className: `nz-btn nz-bg`,
                    onClick: t,
                    children: e.cta_label
                })]
            })]
        })
    })
}
var v = 4e3,
    y = `nudge-modal-seen:`;

function b() {
    try {
        return Object.keys(sessionStorage).filter(e => e.startsWith(y)).map(e => e.slice(17))
    } catch {
        return []
    }
}

function x() {
    let {
        data: e,
        isError: t
    } = s([`dashboard`, `modal`]), n = p(), r = a(), [i, o] = (0, h.useState)(0), [c, l] = (0, h.useState)(!1), [u, d] = (0, h.useState)(!1), [f, x] = (0, h.useState)(b), C = e ? .nudges ? .dashboard, w = e ? .nudges ? .modal, T = [...C ? C.carousel.length ? C.carousel : [C] : [], ...w && w.modal_trigger === `click` ? [w] : []], E = !!w && w.modal_trigger === `auto` && !f.includes(w.key), D = E ? w.key : ``;
    (0, h.useEffect)(() => {
        if (D) try {
            sessionStorage.setItem(`${y}${D}`, `1`)
        } catch {}
    }, [D]);
    let O = u || E,
        k = () => {
            d(!1), w && x(e => [...e, w.key])
        };
    if ((0, h.useEffect)(() => {
            if (T.length < 2 || c) return;
            let e = window.setInterval(() => o(e => (e + 1) % T.length), v);
            return () => window.clearInterval(e)
        }, [T.length, c]), t) return null;
    let A = Math.min(i, Math.max(T.length - 1, 0)),
        j = e => {
            if (e.slot === `modal`) {
                d(!0);
                return
            }
            n(e, `dashboard`)
        };
    return (0, g.jsxs)(g.Fragment, {
        children: [T.length > 0 ? (0, g.jsxs)(`div`, {
            className: `nz`,
            onMouseEnter: () => l(!0),
            onMouseLeave: () => l(!1),
            style: {
                marginBottom: 14
            },
            children: [(0, g.jsx)(`div`, {
                className: `nz-car`,
                children: (0, g.jsx)(`div`, {
                    className: `nz-track`,
                    style: {
                        transform: `translateX(-${A*100}%)`
                    },
                    children: T.map(e => (0, g.jsx)(`div`, {
                        className: `nz-slide`,
                        children: e.banner ? (0, g.jsx)(`button`, {
                            type: `button`,
                            className: `nz-img`,
                            onClick: () => j(e),
                            children: [!0, !1].map(t => (0, g.jsxs)(`picture`, {
                                className: t ? `nz-bl` : void 0,
                                "aria-hidden": t || void 0,
                                children: [e.banner_mobile ? (0, g.jsx)(`source`, {
                                    media: `(max-width: 640px)`,
                                    srcSet: e.banner_mobile
                                }) : null, (0, g.jsx)(`img`, {
                                    src: e.banner,
                                    alt: t ? `` : e.title
                                })]
                            }, String(t)))
                        }) : (0, g.jsxs)(`div`, {
                            className: `nz-b${e.tone===`urgent`?` urgent`:``}`,
                            children: [(0, g.jsx)(`div`, {
                                className: `nz-art`,
                                "aria-hidden": `true`,
                                children: e.icon
                            }), (0, g.jsxs)(`div`, {
                                className: `nz-body`,
                                children: [e.tag ? (0, g.jsx)(`span`, {
                                    className: `nz-tag`,
                                    children: e.tag
                                }) : null, (0, g.jsx)(`div`, {
                                    className: `nz-h`,
                                    children: e.title
                                }), e.message ? (0, g.jsx)(`div`, {
                                    className: `nz-m`,
                                    children: m(e.message)
                                }) : null, e.kind === `tier` ? (0, g.jsx)(S, {
                                    item: e,
                                    onMore: () => j(e)
                                }) : null, (0, g.jsx)(`div`, {
                                    className: `nz-acts`,
                                    children: (0, g.jsx)(`button`, {
                                        type: `button`,
                                        className: `nz-btn nz-bg`,
                                        onClick: () => j(e),
                                        children: e.cta_label
                                    })
                                })]
                            })]
                        })
                    }, e.key))
                })
            }), T.length > 1 ? (0, g.jsx)(`div`, {
                className: `nz-dots`,
                children: T.map((e, t) => (0, g.jsx)(`button`, {
                    type: `button`,
                    className: t === A ? `on` : ``,
                    "aria-label": `Show offer ${t+1}`,
                    onClick: () => o(t)
                }, e.key))
            }) : null]
        }) : null, w && O ? (0, g.jsx)(_, {
            nudge: w,
            onAction: () => {
                k(), n(w, `modal`)
            },
            onClose: () => {
                k(), r.mutate({
                    key: w.key
                })
            }
        }) : null]
    })
}

function S({
    item: e,
    onMore: t
}) {
    let {
        data: n
    } = f(e.sells || void 0, !0), r = l(), i = n ? .gap ? .items ? ? [];
    return (0, g.jsx)(d, {
        items: i,
        onMore: t,
        onOpen: t => {
            r.mutate([{
                event: `plan_gap_viewed`,
                rule_key: e.key,
                variant: e.variant,
                slot: `dashboard`,
                payload: {
                    tier: e.sells,
                    gap_count: i.length,
                    gate: t
                }
            }]), o(t)
        }
    })
}

function C({
    nudge: e
}) {
    return (0, g.jsxs)(g.Fragment, {
        children: [(0, g.jsx)(`b`, {
            children: e.title
        }), e.message ? (0, g.jsxs)(g.Fragment, {
            children: [` `, m(e.message)]
        }) : null]
    })
}

function w() {
    let {
        data: e,
        isError: t
    } = s([`app-top`]), n = a(), r = p(), [i, o] = (0, h.useState)(null), c = e ? .nudges ? .[`app-top`];
    return t || !c || i === c.key ? null : (0, g.jsx)(`div`, {
        className: `nz`,
        children: (0, g.jsxs)(`div`, {
            className: `nz-strip${c.tone===`urgent`?` urgent`:``}`,
            role: `status`,
            children: [(0, g.jsx)(`span`, {
                "aria-hidden": `true`,
                children: c.icon
            }), (0, g.jsx)(`span`, {
                children: (0, g.jsx)(C, {
                    nudge: c
                })
            }), (0, g.jsx)(`button`, {
                type: `button`,
                className: `nz-btn`,
                onClick: () => void r(c, `app-top`),
                children: c.cta_label
            }), c.closable ? (0, g.jsx)(`button`, {
                type: `button`,
                className: `nz-sx`,
                "aria-label": `Close`,
                title: `Hide for 7 days`,
                onClick: () => {
                    o(c.key), n.mutate({
                        key: c.key
                    })
                },
                children: `✕`
            }) : null]
        })
    })
}
var T = new Set([``, `dashboard`, `subscription`, `login`, `onboarding`, `ops`, `staff`, `partner`]);

function E() {
    let e = r({
            select: e => e.location.pathname
        }).split(`/`)[1] ? ? ``,
        t = i(e),
        n = t ? c[t] : void 0,
        o = {
            page: e,
            ...n ? {
                feature: n.featureKey || t,
                feature_label: n.name,
                plan_label: u[n.need]
            } : {}
        },
        l = !T.has(e),
        {
            data: d,
            isError: f
        } = s([`page-top`], o, {
            enabled: l
        }),
        m = a(),
        _ = p(),
        [v, y] = (0, h.useState)(null),
        b = d ? .nudges ? .[`page-top`];
    return !l || f || !b || v === b.key ? null : (0, g.jsx)(`div`, {
        className: `nz`,
        children: (0, g.jsxs)(`div`, {
            className: `nz-c${b.tone===`urgent`?` urgent`:``}`,
            children: [b.closable ? (0, g.jsx)(`button`, {
                type: `button`,
                className: `nz-x`,
                "aria-label": `Close`,
                title: `Hide for 7 days`,
                onClick: () => {
                    y(b.key), m.mutate({
                        key: b.key
                    })
                },
                children: `✕`
            }) : null, (0, g.jsx)(`div`, {
                className: `nz-ic`,
                "aria-hidden": `true`,
                children: b.icon
            }), (0, g.jsx)(`div`, {
                className: `nz-t`,
                children: (0, g.jsx)(C, {
                    nudge: b
                })
            }), (0, g.jsx)(`button`, {
                type: `button`,
                className: `nz-btn nz-bg`,
                onClick: () => void _(b, `page-top`, {
                    feature: o.feature,
                    featureLabel: o.feature_label
                }),
                children: b.cta_label
            })]
        })
    })
}

function D() {
    let {
        data: e,
        isError: t
    } = s([`subscription`]), n = a(), r = p(), [i, o] = (0, h.useState)(null), c = e ? .nudges ? .subscription;
    return t || !c || i === c.key ? null : (0, g.jsx)(`div`, {
        className: `nz`,
        children: (0, g.jsxs)(`div`, {
            className: `nz-f${c.tone===`urgent`?` urgent`:``}`,
            children: [c.closable ? (0, g.jsx)(`button`, {
                type: `button`,
                className: `nz-x`,
                "aria-label": `Close`,
                title: `Hide for 7 days`,
                onClick: () => {
                    o(c.key), n.mutate({
                        key: c.key
                    })
                },
                children: `✕`
            }) : null, (0, g.jsx)(`div`, {
                className: `nz-ic`,
                "aria-hidden": `true`,
                children: c.icon
            }), (0, g.jsx)(`span`, {
                children: (0, g.jsx)(C, {
                    nudge: c
                })
            }), (0, g.jsx)(`button`, {
                type: `button`,
                className: `nz-btn ${c.tone===`urgent`?`nz-bg`:`nz-bo`}`,
                onClick: () => void r(c, `subscription`),
                children: c.cta_label
            })]
        })
    })
}
export {
    x as i, E as n, w as r, D as t
};