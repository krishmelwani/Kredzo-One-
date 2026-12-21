import {
    t as e
} from "./jsx-runtime-BqYSgJeI.js";
var t = e();

function n({
    active: e
}) {
    return (0, t.jsx)(`div`, {
        className: `sub-steps`,
        children: [
            [`1`, `Review`],
            [`2`, `Estimate`],
            [`3`, `Checkout`]
        ].map(([n, r], i) => (0, t.jsxs)(`span`, {
            style: {
                display: `contents`
            },
            children: [i ? (0, t.jsx)(`div`, {
                className: `sub-step-conn`
            }) : null, (0, t.jsxs)(`div`, {
                className: `sub-step${i<=e?` on`:``}`,
                children: [(0, t.jsx)(`span`, {
                    className: `sn`,
                    children: n
                }), r]
            })]
        }, n))
    })
}

function r({
    step: e
}) {
    return (0, t.jsxs)(t.Fragment, {
        children: [(0, t.jsx)(n, {
            active: e
        }), (0, t.jsxs)(`div`, {
            className: `sub-card`,
            children: [(0, t.jsxs)(`div`, {
                className: `sub-warn`,
                children: [(0, t.jsx)(`span`, {
                    className: `wi`,
                    children: `🚧`
                }), (0, t.jsxs)(`div`, {
                    children: [(0, t.jsx)(`b`, {
                        children: `Online purchasing is not enabled on this environment yet.`
                    }), ` Your plan, add-ons and billing history all work normally — only self-serve checkout is switched off. To change your plan today, contact your account manager.`]
                })]
            }), (0, t.jsx)(`div`, {
                style: {
                    marginTop: 12
                },
                children: (0, t.jsx)(`a`, {
                    className: `btn bp bsm`,
                    href: `mailto:sales@kredily.com?subject=Plan%20change%20request`,
                    children: `Contact sales`
                })
            })]
        })]
    })
}
export {
    n,
    r as t
};