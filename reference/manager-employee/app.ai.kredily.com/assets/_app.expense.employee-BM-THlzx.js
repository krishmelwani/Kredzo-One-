import {
    t as e
} from "./jsx-runtime-BqYSgJeI.js";
import {
    t
} from "./useNavigate-BdPvFcYt.js";
import {
    dt as n,
    ft as r,
    gt as i,
    li as a,
    mt as o,
    pt as s,
    vt as c
} from "./index-BxvwRR6o.js";
var l = e();

function u() {
    let e = o(),
        u = s();
    return !u.loading && !r(e) && !n(u) ? (0, l.jsx)(t, {
        to: `/dashboard`,
        replace: !0
    }) : (0, l.jsx)(a, {
        feature: `expense`,
        preview: (0, l.jsx)(i, {}),
        children: (0, l.jsx)(c, {})
    })
}
export {
    u as component
};