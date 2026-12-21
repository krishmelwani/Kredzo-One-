import {
    t as e
} from "./jsx-runtime-BqYSgJeI.js";
import {
    n as t
} from "./use-bootstrap-DCBq_PnX.js";
var n = e();

function r({
    title: e,
    children: r
}) {
    let i = t().data;
    return !i || i.is_admin || i.has_seat || !i.is_member ? (0, n.jsx)(n.Fragment, {
        children: r
    }) : (0, n.jsxs)(`div`, {
        className: `role-panel active`,
        children: [(0, n.jsx)(`div`, {
            className: `tim-head`,
            children: (0, n.jsx)(`div`, {
                className: `tim-title`,
                children: e
            })
        }), (0, n.jsx)(`div`, {
            className: `tim-card`,
            children: (0, n.jsxs)(`div`, {
                className: `tim-gate`,
                children: [`🔒`, (0, n.jsxs)(`div`, {
                    children: [(0, n.jsx)(`b`, {
                        children: `You don’t have a Timesheet seat`
                    }), (0, n.jsx)(`div`, {
                        className: `tim-tiny`,
                        children: `Timesheet is available only to members with an active seat. Ask your admin to assign you one under Workspace → Members.`
                    })]
                })]
            })
        })]
    })
}
export {
    r as t
};