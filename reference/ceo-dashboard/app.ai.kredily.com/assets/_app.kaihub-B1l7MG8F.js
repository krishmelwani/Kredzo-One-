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
        label: `Credits left`,
        value: `8,400`
    }, {
        label: `Used (30d)`,
        value: `3,120`
    }, {
        label: `Active users`,
        value: `46`
    }, {
        label: `Top-up due`,
        value: `No`
    }],
    a = [`Module`, `Users`, `Credits`, `Share`],
    o = [
        [`Payroll`, `12`, `1,240`, `40%`],
        [`Attendance`, `18`, `880`, `28%`],
        [`Leave`, `9`, `620`, `20%`],
        [`Reports`, `7`, `380`, `12%`]
    ];

function s() {
    return (0, r.jsxs)(`div`, {
        id: `view-kaihub`,
        className: `view active`,
        style: {
            padding: 24
        },
        children: [(0, r.jsx)(`h2`, {
            style: {
                margin: `0 0 16px`
            },
            children: `Kai Hub`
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
    id: `view-kaihub`,
    className: `view active`,
    children: (0, r.jsx)(n, {
        feature: `kaihub`,
        preview: (0, r.jsx)(s, {}),
        children: (0, r.jsx)(e, {})
    })
});
export {
    c as component
};