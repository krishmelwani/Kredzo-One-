import {
    i as e
} from "./chunk-aKtaBQYM.js";
import {
    t
} from "./react-DxZHKUKd.js";
import {
    n
} from "./Match-dddoHV7C.js";
import {
    t as r
} from "./jsx-runtime-BqYSgJeI.js";
import {
    n as i
} from "./useNavigate-BdPvFcYt.js";
import {
    t as a
} from "./useRouterState-BgxL1LA3.js";
import {
    n as o
} from "./Toast-3fL0CG5X.js";
import "./ui-DNbO7hJK.js";
import {
    ht as s,
    li as c
} from "./index-BxvwRR6o.js";
import {
    a as l,
    d as u,
    n as d,
    o as f,
    r as p,
    t as m,
    u as h
} from "./ShareDialog-BL-taYVv.js";
var g = e(t(), 1),
    _ = r();

function v() {
    let {
        toast: e
    } = o();
    return (0, _.jsx)(`div`, {
        className: `role-panel`,
        id: `ref-manager`,
        style: {
            display: `flex`,
            flexDirection: `column`,
            flex: 1
        },
        children: (0, _.jsx)(`div`, {
            className: `screen active`,
            style: {
                display: `flex`
            },
            children: (0, _.jsxs)(`div`, {
                className: `ref-empty`,
                children: [(0, _.jsx)(`div`, {
                    className: `ref-empty-ic`,
                    children: `🤝`
                }), (0, _.jsx)(`h3`, {
                    children: `Referrals are managed by company admins`
                }), (0, _.jsxs)(`p`, {
                    children: [`KredFlow Circle rewards accrue to `, (0, _.jsx)(`b`, {
                        children: `your company`
                    }), `, so the program lives with your admin team. Know a founder who'd love KredFlow? Share their details with your HR admin — they can send a gifted 60-day Elite trial in one tap.`]
                }), (0, _.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp bsm`,
                    style: {
                        marginTop: 14
                    },
                    onClick: () => e({
                        variant: `info`,
                        title: `Ask your HR admin to send the invite — in-app suggestions are coming`
                    }),
                    children: `Suggest a company to refer`
                })]
            })
        })
    })
}

function y() {
    let {
        toast: e
    } = o();
    return (0, _.jsx)(`div`, {
        className: `role-panel`,
        id: `ref-employee`,
        style: {
            display: `flex`,
            flexDirection: `column`,
            flex: 1
        },
        children: (0, _.jsx)(`div`, {
            className: `screen active`,
            style: {
                display: `flex`
            },
            children: (0, _.jsxs)(`div`, {
                className: `ref-empty`,
                children: [(0, _.jsx)(`div`, {
                    className: `ref-empty-ic`,
                    children: `🎁`
                }), (0, _.jsx)(`h3`, {
                    children: `Employee referrals are coming`
                }), (0, _.jsx)(`p`, {
                    children: `Right now, referral rewards are earned by your company and its admins. An employee referral program — where you can gift companies you know 60 days of KredFlow Elite — is planned as an opt-in pilot in a later phase.`
                }), (0, _.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    style: {
                        marginTop: 14
                    },
                    onClick: () => e({
                        variant: `info`,
                        title: `The employee pilot hasn’t opened yet — watch this space`
                    }),
                    children: `Join the waitlist`
                })]
            })
        })
    })
}

function b() {
    let e = s(),
        t = i(),
        {
            toast: r
        } = o(),
        c = a({
            select: e => e.location.pathname
        }),
        [b, x] = (0, g.useState)(null),
        S = e === `admin` || e === `ceo`,
        C = u(S),
        w = h(l, S),
        T = C.data ?? null;
    if (!e) return null;
    let E = c.startsWith(`/referrals/list`);
    return (0, _.jsx)(`div`, {
        id: `view-referrals`,
        className: `view active`,
        style: {
            display: `flex`,
            flexDirection: `column`,
            height: `100%`
        },
        children: S ? (0, _.jsxs)(`div`, {
            className: `role-panel`,
            id: `ref-admin`,
            style: {
                display: `flex`,
                flexDirection: `column`,
                flex: 1,
                minHeight: 0
            },
            children: [(0, _.jsxs)(`div`, {
                className: `p2-hdr`,
                children: [(0, _.jsxs)(`div`, {
                    className: `p2-hdr-top`,
                    children: [(0, _.jsxs)(`div`, {
                        className: `p2-title`,
                        children: [(0, _.jsx)(`h2`, {
                            children: `Referrals`
                        }), (0, _.jsx)(`span`, {
                            className: `p2-pill`,
                            children: `KredFlow Circle`
                        }), (0, _.jsx)(`div`, {
                            style: {
                                marginLeft: 12
                            },
                            children: (0, _.jsx)(`p`, {
                                children: `Refer companies you know — earn cash & unlock KredFlow free`
                            })
                        })]
                    }), (0, _.jsxs)(`span`, {
                        style: {
                            display: `flex`,
                            gap: 8,
                            flexWrap: `wrap`
                        },
                        children: [(0, _.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bsm`,
                            onClick: () => x(`program`),
                            children: `ⓘ How rewards work`
                        }), (0, _.jsx)(`button`, {
                            type: `button`,
                            className: `btn bp bsm`,
                            onClick: () => T ? x(`share`) : r({
                                variant: `info`,
                                title: `Your referral code is still loading`
                            }),
                            children: `📤 Share your link`
                        })]
                    })]
                }), (0, _.jsxs)(`div`, {
                    className: `p2-subtabs`,
                    id: `ref-subtabs`,
                    children: [(0, _.jsx)(`button`, {
                        type: `button`,
                        className: `p2-stab${E?``:` active`}`,
                        onClick: () => t({
                            to: `/referrals`
                        }),
                        children: `Overview`
                    }), (0, _.jsxs)(`button`, {
                        type: `button`,
                        className: `p2-stab${E?` active`:``}`,
                        onClick: () => t({
                            to: `/referrals/list`,
                            search: f
                        }),
                        children: [`Your Referrals`, w.data ? (0, _.jsx)(`span`, {
                            className: `p2-stab-n`,
                            children: w.data.total
                        }) : null]
                    })]
                })]
            }), (0, _.jsx)(n, {}), T ? (0, _.jsxs)(_.Fragment, {
                children: [(0, _.jsx)(m, {
                    open: b === `share`,
                    me: T,
                    onClose: () => x(null),
                    onQr: () => x(`qr`)
                }), (0, _.jsx)(p, {
                    open: b === `qr`,
                    me: T,
                    onClose: () => x(null)
                })]
            }) : null, (0, _.jsx)(d, {
                open: b === `program`,
                onClose: () => x(null),
                onShare: () => x(`share`)
            })]
        }) : e === `manager` ? (0, _.jsx)(v, {}) : (0, _.jsx)(y, {})
    })
}

function x() {
    return (0, _.jsx)(c, {
        feature: `referral`,
        children: (0, _.jsx)(b, {})
    })
}
export {
    x as component
};