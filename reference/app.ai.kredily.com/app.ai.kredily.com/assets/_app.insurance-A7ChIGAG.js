import {
    n as e
} from "./Match-dddoHV7C.js";
import {
    t
} from "./jsx-runtime-BqYSgJeI.js";
import {
    li as n
} from "./index-BxvwRR6o.js";
var r = t(),
    i = [{
        label: `Members covered`,
        value: `212`
    }, {
        label: `Policies`,
        value: `3`
    }, {
        label: `Renewal in`,
        value: `94 days`
    }, {
        label: `Claims open`,
        value: `4`
    }],
    a = [`Policy`, `Insurer`, `Members`, `Status`],
    o = [
        [`Group Health`, `Sample Insurer`, `212`, `Active`],
        [`Group Accident`, `Sample Insurer`, `212`, `Active`],
        [`Group Term Life`, `Sample Insurer`, `180`, `Renewing`]
    ];

function s() {
    return (0, r.jsxs)(`div`, {
        id: `view-insurance`,
        className: `view active`,
        style: {
            padding: 24
        },
        children: [(0, r.jsx)(`h2`, {
            style: {
                margin: `0 0 16px`
            },
            children: `Insurance`
        }), (0, r.jsx)(`div`, {
            style: {
                display: `flex`,
                gap: 12,
                marginBottom: 20
            },
            children: i.map(e => (0, r.jsxs)(`div`, {
                style: {
                    flex: 1,
                    padding: 16,
                    border: `1px solid #e5e7eb`,
                    borderRadius: 8
                },
                children: [(0, r.jsx)(`div`, {
                    style: {
                        fontSize: 24,
                        fontWeight: 600
                    },
                    children: e.value
                }), (0, r.jsx)(`div`, {
                    style: {
                        fontSize: 12,
                        opacity: .7
                    },
                    children: e.label
                })]
            }, e.label))
        }), (0, r.jsxs)(`table`, {
            style: {
                width: `100%`,
                borderCollapse: `collapse`
            },
            children: [(0, r.jsx)(`thead`, {
                children: (0, r.jsx)(`tr`, {
                    style: {
                        textAlign: `left`,
                        fontSize: 12,
                        opacity: .7
                    },
                    children: a.map(e => (0, r.jsx)(`th`, {
                        children: e
                    }, e))
                })
            }), (0, r.jsx)(`tbody`, {
                children: o.map(e => (0, r.jsx)(`tr`, {
                    style: {
                        borderTop: `1px solid #e5e7eb`
                    },
                    children: e.map(e => (0, r.jsx)(`td`, {
                        style: {
                            padding: `10px 0`
                        },
                        children: e
                    }, e))
                }, e[0]))
            })]
        })]
    })
}
var c = () => (0, r.jsx)(`div`, {
    id: `view-insurance`,
    className: `view active`,
    style: {
        display: `flex`,
        flexDirection: `column`,
        height: `100%`
    },
    children: (0, r.jsx)(n, {
        feature: `insurance`,
        preview: (0, r.jsx)(s, {}),
        children: (0, r.jsx)(e, {})
    })
});
export {
    c as component
};