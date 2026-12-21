import {
    t as e
} from "./jsx-runtime-BqYSgJeI.js";
var t = e();

function n({
    onRetry: e
}) {
    return (0, t.jsxs)(`div`, {
        style: {
            display: `flex`,
            flexDirection: `column`,
            alignItems: `center`,
            justifyContent: `center`,
            gap: 12,
            minHeight: `60vh`,
            textAlign: `center`,
            padding: 24
        },
        children: [(0, t.jsx)(`div`, {
            style: {
                fontSize: 40
            },
            children: `⚠️`
        }), (0, t.jsx)(`h2`, {
            style: {
                fontSize: 18,
                fontWeight: 600,
                margin: 0
            },
            children: `We couldn't load your dashboard`
        }), (0, t.jsx)(`p`, {
            style: {
                color: `var(--ink-muted)`,
                margin: 0,
                maxWidth: 420
            },
            children: `Something went wrong fetching your dashboard data. Please try again.`
        }), (0, t.jsx)(`button`, {
            className: `btn bp bsm`,
            type: `button`,
            onClick: e,
            children: `Retry`
        })]
    })
}
export {
    n as t
};