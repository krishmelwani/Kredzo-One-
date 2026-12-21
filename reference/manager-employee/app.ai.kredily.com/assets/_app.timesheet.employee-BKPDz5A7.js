import {
    i as e
} from "./chunk-aKtaBQYM.js";
import {
    t
} from "./react-DxZHKUKd.js";
import {
    t as n
} from "./jsx-runtime-BqYSgJeI.js";
import {
    n as r,
    t as i
} from "./TimTracker-1zRmhA9R.js";
import {
    t as a
} from "./TimNoSeat-8IQ5PFvR.js";
var o = e(t(), 1),
    s = n(),
    c = [
        [`tracker`, `Time Tracker`],
        [`approvals`, `Approvals`]
    ];

function l() {
    let [e, t] = (0, o.useState)(`tracker`);
    return (0, s.jsx)(a, {
        title: `My Timesheet`,
        children: (0, s.jsxs)(`div`, {
            className: `role-panel active`,
            id: `tim-employee`,
            children: [(0, s.jsx)(`div`, {
                className: `tim-head`,
                children: (0, s.jsx)(`div`, {
                    className: `tim-title`,
                    children: `My Timesheet`
                })
            }), (0, s.jsx)(`div`, {
                className: `p2-subtabs`,
                children: c.map(([n, r]) => (0, s.jsx)(`button`, {
                    type: `button`,
                    className: `p2-stab${n===e?` active`:``}`,
                    onClick: () => t(n),
                    children: r
                }, n))
            }), e === `tracker` && (0, s.jsx)(`div`, {
                className: `screen active`,
                children: (0, s.jsx)(i, {})
            }), e === `approvals` && (0, s.jsx)(`div`, {
                className: `screen active`,
                children: (0, s.jsx)(r, {})
            })]
        })
    })
}
var u = l;
export {
    u as component
};