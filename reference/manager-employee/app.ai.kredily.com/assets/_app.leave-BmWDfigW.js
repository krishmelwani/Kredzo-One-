import {
    t as e
} from "./jsx-runtime-BqYSgJeI.js";
import {
    j as t
} from "./useAuth-DkEkuI-s.js";
import {
    a as n
} from "./flags-cTElMGO7.js";
import "./flags-NQsAO1qb.js";
import {
    Xt as r,
    Zt as i,
    bt as a,
    lo as o,
    xt as s,
    yt as c
} from "./index-BxvwRR6o.js";
var l = e();

function u() {
    let e = n(`leave.v2`),
        {
            role: u
        } = t(),
        {
            view: d
        } = o.useSearch(),
        f = i([`leave`]),
        p = r(),
        m = f ? `${f}:${p??``}` : void 0,
        h = `${m??``}|${d??``}`;
    if (!e) return window.location.href = `/legacy/leave`, null;
    let g;
    switch (u) {
        case `admin`:
        case `ceo`:
            g = (0, l.jsx)(s, {
                initialView: d,
                initialScreen: f ? `req` : void 0
            }, h);
            break;
        case `manager`:
            g = (0, l.jsx)(a, {
                initialScreen: f ? `app` : void 0
            }, m);
            break;
        case `employee`:
            g = (0, l.jsx)(c, {
                initialScreen: f ? `req` : void 0
            }, m);
            break;
        default:
            g = (0, l.jsx)(c, {
                initialScreen: f ? `req` : void 0
            }, m);
            break
    }
    return (0, l.jsx)(`div`, {
        id: `view-leave2`,
        className: `view active`,
        children: g
    })
}
export {
    u as component
};