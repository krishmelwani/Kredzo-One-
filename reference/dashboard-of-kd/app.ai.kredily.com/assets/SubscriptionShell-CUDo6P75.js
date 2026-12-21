import {
    n as e
} from "./Match-dddoHV7C.js";
import {
    t
} from "./link-5quioLes.js";
import {
    t as n
} from "./jsx-runtime-BqYSgJeI.js";
import {
    t as r
} from "./useLocation-UvCxe_KU.js";
import {
    Ji as i,
    ia as a,
    ra as o
} from "./index-BxvwRR6o.js";
var s = n(),
    c = [{
        to: `/subscription`,
        label: `Overview`,
        exact: !0
    }, {
        to: `/subscription/plans`,
        label: `Plans`
    }, {
        to: `/subscription/addons`,
        label: `Add-ons`
    }, {
        to: `/subscription/bgv`,
        label: `Background Verification`
    }, {
        to: `/subscription/cart`,
        label: `Cart & Estimate`
    }, {
        to: `/subscription/checkout`,
        label: `Checkout`
    }, {
        to: `/subscription/billing`,
        label: `Billing`
    }];

function l() {
    let n = r(),
        a = i();
    return (0, s.jsxs)(`div`, {
        id: `view-subscription`,
        children: [(0, s.jsxs)(`div`, {
            className: `sub-hdr`,
            children: [(0, s.jsxs)(`div`, {
                className: `sub-hdr-top`,
                children: [(0, s.jsxs)(`div`, {
                    className: `sub-title`,
                    children: [(0, s.jsx)(`h2`, {
                        children: `Subscription`
                    }), (0, s.jsx)(`span`, {
                        className: `sub-pill`,
                        children: `Billing OS`
                    })]
                }), (0, s.jsx)(`p`, {
                    className: `sub-tag`,
                    children: `Self-serve plan, add-ons & billing for your company.`
                })]
            }), (0, s.jsx)(`div`, {
                className: `sub-subtabs`,
                role: `tablist`,
                "aria-label": `Customer portal sections`,
                children: c.map(e => {
                    let r = e.exact ? n.pathname === e.to || n.pathname === `${e.to}/` : n.pathname.startsWith(e.to);
                    return (0, s.jsx)(t, {
                        to: e.to,
                        activeOptions: {
                            exact: !!e.exact,
                            includeSearch: !1
                        },
                        role: `tab`,
                        "aria-selected": r,
                        className: `sub-stab${r?` active`:``}`,
                        children: e.label
                    }, e.to)
                })
            })]
        }), (0, s.jsx)(`div`, {
            className: `sub-scene active`,
            children: (0, s.jsx)(`div`, {
                className: `sub-screen active`,
                children: a.isError ? (0, s.jsx)(u, {
                    error: a.error
                }) : (0, s.jsx)(e, {})
            })
        })]
    })
}

function u({
    error: e
}) {
    return o(e) ? (0, s.jsxs)(`div`, {
        className: `sub-card`,
        children: [(0, s.jsx)(`div`, {
            className: `sub-ct`,
            children: `Subscription`
        }), (0, s.jsxs)(`div`, {
            className: `sub-warn`,
            children: [(0, s.jsx)(`span`, {
                className: `wi`,
                children: `🔒`
            }), (0, s.jsxs)(`div`, {
                children: [(0, s.jsx)(`b`, {
                    children: `Your account cannot manage the subscription.`
                }), ` Billing and purchasing are limited to a company admin. Ask a company admin to open this page — they can add seats, change the plan and download invoices.`]
            })]
        })]
    }) : a(e) ? (0, s.jsxs)(`div`, {
        className: `sub-card`,
        children: [(0, s.jsx)(`div`, {
            className: `sub-ct`,
            children: `Subscription`
        }), (0, s.jsxs)(`div`, {
            className: `sub-warn`,
            children: [(0, s.jsx)(`span`, {
                className: `wi`,
                children: `🚧`
            }), (0, s.jsxs)(`div`, {
                children: [(0, s.jsx)(`b`, {
                    children: `Subscriptions are not enabled on this environment.`
                }), ` Nothing is wrong with your account — this module has not been switched on here yet.`]
            })]
        })]
    }) : (0, s.jsxs)(`div`, {
        className: `sub-card`,
        children: [(0, s.jsx)(`div`, {
            className: `sub-ct`,
            children: `Subscription`
        }), (0, s.jsxs)(`div`, {
            className: `sub-warn red`,
            children: [(0, s.jsx)(`span`, {
                className: `wi`,
                children: `⚠️`
            }), (0, s.jsxs)(`div`, {
                children: [(0, s.jsx)(`b`, {
                    children: `We could not load your subscription.`
                }), ` This is a load failure, not an empty account — nothing about your plan has changed. Retry, and tell us if it persists.`]
            })]
        })]
    })
}
export {
    l as t
};