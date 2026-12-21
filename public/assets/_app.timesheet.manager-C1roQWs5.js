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
    ht as r
} from "./index-BxvwRR6o.js";
import {
    t as i
} from "./ModuleRoleGate-TmLHWIsH.js";
import {
    n as a,
    r as o,
    t as s
} from "./TimTracker-1zRmhA9R.js";
import {
    n as c,
    t as l
} from "./use-bootstrap-DCBq_PnX.js";
import {
    n as u,
    r as d,
    t as f
} from "./TimWorkspace-DlOUxPFN.js";
import {
    t as p
} from "./TimNoSeat-8IQ5PFvR.js";
var m = e(t(), 1),
    h = n(),
    g = [
        [`dashboard`, `Dashboard`],
        [`tracker`, `Time Tracker`],
        [`approvals`, `Team Approvals`],
        [`workspace`, `Workspace`],
        [`reports`, `Reports`]
    ],
    _ = [
        [`tracker`, `Time Tracker`],
        [`mine`, `My Approvals`],
        [`approvals`, `Team Approvals`]
    ];

function v() {
    let e = r() !== `manager`;
    return (0, h.jsx)(y, {
        projectOnly: e
    }, e ? `project` : `team`)
}

function y({
    projectOnly: e
}) {
    let t = e ? _ : g,
        [n, r] = (0, m.useState)(e ? `tracker` : `dashboard`);
    return (0, h.jsx)(p, {
        title: `Timesheet`,
        children: (0, h.jsxs)(`div`, {
            className: `role-panel active`,
            id: `tim-manager`,
            children: [(0, h.jsx)(`div`, {
                className: `tim-head`,
                children: (0, h.jsx)(`div`, {
                    className: `tim-title`,
                    children: `Timesheet`
                })
            }), (0, h.jsx)(`div`, {
                className: `p2-subtabs`,
                children: t.map(([e, t]) => (0, h.jsx)(`button`, {
                    type: `button`,
                    className: `p2-stab${e===n?` active`:``}`,
                    onClick: () => r(e),
                    children: t
                }, e))
            }), n === `dashboard` && (0, h.jsx)(`div`, {
                className: `screen active`,
                children: (0, h.jsx)(d, {
                    role: `manager`,
                    onReviewAll: () => r(`approvals`)
                })
            }), n === `tracker` && (0, h.jsx)(`div`, {
                className: `screen active`,
                children: (0, h.jsx)(s, {})
            }), n === `mine` && (0, h.jsx)(`div`, {
                className: `screen active`,
                children: (0, h.jsx)(a, {})
            }), n === `approvals` && (0, h.jsx)(`div`, {
                className: `screen active`,
                children: (0, h.jsx)(o, {
                    role: `manager`
                })
            }), n === `workspace` && (0, h.jsx)(`div`, {
                className: `screen active`,
                children: (0, h.jsx)(f, {
                    role: `manager`
                })
            }), n === `reports` && (0, h.jsx)(`div`, {
                className: `screen active`,
                children: (0, h.jsx)(u, {})
            })]
        })
    })
}

function b() {
    let e = c();
    return (0, h.jsx)(i, {
        allow: [`manager`],
        to: `/timesheet`,
        alsoAllow: e.isPending ? null : l(e.data),
        children: (0, h.jsx)(v, {})
    })
}
export {
    b as component
};