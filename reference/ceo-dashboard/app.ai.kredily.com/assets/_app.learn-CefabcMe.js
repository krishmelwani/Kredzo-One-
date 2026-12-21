import {
    n as e
} from "./Match-dddoHV7C.js";
import {
    t
} from "./jsx-runtime-BqYSgJeI.js";
import {
    t as n
} from "./useNavigate-BdPvFcYt.js";
import {
    n as r
} from "./flags-cTElMGO7.js";
import "./flags-NQsAO1qb.js";
import {
    li as i
} from "./index-BxvwRR6o.js";
var a = t(),
    o = [{
        label: `Active learners`,
        value: `212`
    }, {
        label: `Courses live`,
        value: `18`
    }, {
        label: `Completion rate`,
        value: `68%`
    }, {
        label: `In review`,
        value: `3`
    }],
    s = [`Course`, `Category`, `Enrolled`, `Completion`],
    c = [
        [`POSH awareness`, `Compliance`, `212`, `91%`],
        [`Leading a team`, `Leadership`, `64`, `52%`],
        [`Data privacy basics`, `Compliance`, `180`, `77%`],
        [`Sales onboarding`, `Role skills`, `41`, `38%`]
    ];

function l() {
    return (0, a.jsxs)(`div`, {
        id: `view-learn`,
        className: `view active`,
        style: {
            padding: 24
        },
        children: [(0, a.jsx)(`h2`, {
            style: {
                margin: `0 0 16px`
            },
            children: `Learn · Learning Journeys`
        }), (0, a.jsx)(`div`, {
            style: {
                display: `flex`,
                gap: 12,
                marginBottom: 20
            },
            children: o.map(e => (0, a.jsxs)(`div`, {
                style: {
                    flex: 1,
                    padding: 16,
                    border: `1px solid #e5e7eb`,
                    borderRadius: 8
                },
                children: [(0, a.jsx)(`div`, {
                    style: {
                        fontSize: 24,
                        fontWeight: 600
                    },
                    children: e.value
                }), (0, a.jsx)(`div`, {
                    style: {
                        fontSize: 12,
                        opacity: .7
                    },
                    children: e.label
                })]
            }, e.label))
        }), (0, a.jsxs)(`table`, {
            style: {
                width: `100%`,
                borderCollapse: `collapse`
            },
            children: [(0, a.jsx)(`thead`, {
                children: (0, a.jsx)(`tr`, {
                    style: {
                        textAlign: `left`,
                        fontSize: 12,
                        opacity: .7
                    },
                    children: s.map(e => (0, a.jsx)(`th`, {
                        children: e
                    }, e))
                })
            }), (0, a.jsx)(`tbody`, {
                children: c.map(e => (0, a.jsx)(`tr`, {
                    style: {
                        borderTop: `1px solid #e5e7eb`
                    },
                    children: e.map(e => (0, a.jsx)(`td`, {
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

function u() {
    return r(`learn.v2`) ? (0, a.jsx)(`div`, {
        id: `view-learn`,
        style: {
            display: `flex`,
            flexDirection: `column`,
            height: `100%`
        },
        children: (0, a.jsx)(i, {
            feature: `learn`,
            preview: (0, a.jsx)(l, {}),
            children: (0, a.jsx)(e, {})
        })
    }) : (0, a.jsx)(n, {
        to: `/dashboard`,
        replace: !0
    })
}
export {
    u as component
};