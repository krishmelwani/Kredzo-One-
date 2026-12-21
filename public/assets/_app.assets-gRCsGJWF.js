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
        label: `Total assets`,
        value: `128`
    }, {
        label: `Assigned`,
        value: `96`
    }, {
        label: `In stock`,
        value: `27`
    }, {
        label: `Under repair`,
        value: `5`
    }],
    a = [`Asset`, `Category`, `Assigned to`, `Status`],
    o = [
        [`MacBook Pro 14`, `Laptop`, `Aditi Rao`, `Assigned`],
        [`Dell U2723QE`, `Monitor`, `Rohit Verma`, `Assigned`],
        [`iPhone 15`, `Mobile`, `Meera Iyer`, `In stock`],
        [`ThinkPad T14`, `Laptop`, `Sameer Khan`, `Under repair`]
    ];

function s() {
    return (0, r.jsxs)(`div`, {
        id: `view-assets2`,
        className: `view active`,
        style: {
            padding: 24
        },
        children: [(0, r.jsx)(`h2`, {
            style: {
                margin: `0 0 16px`
            },
            children: `Assets · Asset Management`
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

function c() {
    return (0, r.jsx)(`div`, {
        id: `view-assets2`,
        style: {
            display: `flex`,
            flexDirection: `column`,
            height: `100%`
        },
        children: (0, r.jsx)(n, {
            feature: `assets`,
            preview: (0, r.jsx)(s, {}),
            children: (0, r.jsx)(e, {})
        })
    })
}
export {
    c as component
};