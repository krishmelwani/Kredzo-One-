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
        t: `Salary advance`,
        d: `Riya Sharma · ₹40,000 · 4 EMIs`,
        s: `Active`
    }, {
        t: `Personal loan`,
        d: `Arjun Mehta · ₹1,20,000 · 12 EMIs`,
        s: `Active`
    }, {
        t: `Medical advance`,
        d: `Neha Iyer · ₹25,000 · 3 EMIs`,
        s: `Pending approval`
    }, {
        t: `Salary advance`,
        d: `Karan Das · ₹15,000 · 2 EMIs`,
        s: `Closed`
    }];

function a() {
    return (0, r.jsxs)(`div`, {
        style: {
            padding: 24
        },
        children: [(0, r.jsx)(`div`, {
            style: {
                fontSize: 20,
                fontWeight: 800,
                marginBottom: 4
            },
            children: `Loans & Advances`
        }), (0, r.jsx)(`div`, {
            style: {
                fontSize: 13,
                color: `var(--ink-muted)`,
                marginBottom: 18
            },
            children: `Payroll-native lending: apply, approve, disburse and recover through salary.`
        }), (0, r.jsx)(`div`, {
            style: {
                border: `1px solid var(--edge)`,
                borderRadius: 14,
                background: `#fff`
            },
            children: i.map(e => (0, r.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 12,
                    padding: `12px 16px`,
                    borderBottom: `1px solid rgba(15,18,30,.05)`
                },
                children: [(0, r.jsx)(`div`, {
                    style: {
                        width: 32,
                        height: 32,
                        borderRadius: 9,
                        background: `rgba(91,91,255,.10)`
                    }
                }), (0, r.jsxs)(`div`, {
                    style: {
                        flex: 1
                    },
                    children: [(0, r.jsx)(`div`, {
                        style: {
                            fontSize: 13,
                            fontWeight: 700
                        },
                        children: e.t
                    }), (0, r.jsx)(`div`, {
                        style: {
                            fontSize: 12,
                            color: `var(--ink-muted)`
                        },
                        children: e.d
                    })]
                }), (0, r.jsx)(`span`, {
                    style: {
                        fontSize: 11,
                        fontWeight: 700,
                        color: `var(--accent)`
                    },
                    children: e.s
                })]
            }, e.t + e.d))
        })]
    })
}

function o() {
    return (0, r.jsx)(`div`, {
        id: `view-loans`,
        className: `view active`,
        style: {
            display: `flex`,
            flexDirection: `column`,
            height: `100%`
        },
        children: (0, r.jsx)(n, {
            feature: `loans`,
            preview: (0, r.jsx)(a, {}),
            children: (0, r.jsx)(e, {})
        })
    })
}
export {
    o as component
};