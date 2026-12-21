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
    t as r
} from "./ModuleRoleGate-TmLHWIsH.js";
import {
    d as i,
    f as a,
    i as o,
    l as s,
    u as c,
    y as l
} from "./Feedback-Bc6XKMxu.js";
import {
    n as u,
    t as d
} from "./ApprovalsInbox-DS38yObQ.js";
var f = e(t(), 1),
    p = n();

function m() {
    return (0, p.jsxs)(i, {
        children: [(0, p.jsx)(o, {
            icon: `👥`,
            title: `Team loans are not available yet`,
            children: `This release gives approvers the context to decide on requests routed to them. A manager-wide view of reportees’ active loans needs a backend surface that does not exist yet.`
        }), (0, p.jsx)(c, {
            tone: `dim`,
            children: `In the meantime, an employee can share their own statement, and your loan admin can see the full book.`
        })]
    })
}

function h() {
    let [e, t] = (0, f.useState)(`inbox`), [n, r] = (0, f.useState)(null);
    return (0, p.jsxs)(`div`, {
        className: `role-panel`,
        style: {
            display: `flex`,
            flexDirection: `column`,
            flex: 1,
            minHeight: 0
        },
        children: [(0, p.jsx)(s, {
            title: `Loans & Advances`,
            pill: `Approvals`,
            blurb: `Loan requests routed to your step — with the context to decide well`,
            children: (0, p.jsx)(a, {
                tabs: [{
                    key: `inbox`,
                    label: `Approvals`,
                    count: l().data ? .total
                }, {
                    key: `team`,
                    label: `Team loans`
                }],
                active: e,
                onChange: e => {
                    t(e), r(null)
                }
            })
        }), e === `inbox` && (n ? (0, p.jsx)(u, {
            uu: n,
            onBack: () => r(null)
        }) : (0, p.jsx)(d, {
            onOpen: r
        })), e === `team` && (0, p.jsx)(m, {})]
    })
}

function g() {
    return (0, p.jsx)(r, {
        allow: [`manager`],
        to: `/loans`,
        children: (0, p.jsx)(h, {})
    })
}
export {
    g as component
};