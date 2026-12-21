import {
    t as e
} from "./jsx-runtime-BqYSgJeI.js";
var t = e(),
    n = [{
        label: `Active surveys`,
        value: `3`
    }, {
        label: `Responses`,
        value: `428`
    }, {
        label: `Response rate`,
        value: `71%`
    }, {
        label: `Actions open`,
        value: `6`
    }],
    r = [`Survey`, `Audience`, `Responses`, `Status`],
    i = [
        [`Quarterly pulse`, `All staff`, `212`, `Live`],
        [`Onboarding check-in`, `New joiners`, `38`, `Live`],
        [`Exit feedback`, `Leavers`, `24`, `Closed`]
    ];

function a() {
    return (0, t.jsxs)(`div`, {
        id: `view-surveys`,
        className: `view active`,
        style: {
            padding: 24
        },
        children: [(0, t.jsx)(`h2`, {
            style: {
                margin: `0 0 16px`
            },
            children: `Surveys`
        }), (0, t.jsx)(`div`, {
            style: {
                display: `flex`,
                gap: 12,
                marginBottom: 20
            },
            children: n.map(e => (0, t.jsxs)(`div`, {
                style: {
                    flex: 1,
                    padding: 16,
                    border: `1px solid #e5e7eb`,
                    borderRadius: 8
                },
                children: [(0, t.jsx)(`div`, {
                    style: {
                        fontSize: 24,
                        fontWeight: 600
                    },
                    children: e.value
                }), (0, t.jsx)(`div`, {
                    style: {
                        fontSize: 12,
                        opacity: .7
                    },
                    children: e.label
                })]
            }, e.label))
        }), (0, t.jsxs)(`table`, {
            style: {
                width: `100%`,
                borderCollapse: `collapse`
            },
            children: [(0, t.jsx)(`thead`, {
                children: (0, t.jsx)(`tr`, {
                    style: {
                        textAlign: `left`,
                        fontSize: 12,
                        opacity: .7
                    },
                    children: r.map(e => (0, t.jsx)(`th`, {
                        children: e
                    }, e))
                })
            }), (0, t.jsx)(`tbody`, {
                children: i.map(e => (0, t.jsx)(`tr`, {
                    style: {
                        borderTop: `1px solid #e5e7eb`
                    },
                    children: e.map(e => (0, t.jsx)(`td`, {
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
export {
    a as t
};