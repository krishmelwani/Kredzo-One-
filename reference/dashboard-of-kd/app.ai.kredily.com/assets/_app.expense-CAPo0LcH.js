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
    ft as r,
    gt as i,
    li as a,
    mt as o,
    pt as s,
    ut as c
} from "./index-BxvwRR6o.js";
var l = t();

function u() {
    let t = o(),
        u = s();
    if (!t || u.loading) return null;
    if (!c(t, u)) return (0, l.jsx)(n, {
        to: `/dashboard`,
        replace: !0
    });
    let d = u.payout && !u.claims;
    return (0, l.jsx)(`div`, {
        id: `view-expense2`,
        style: {
            display: `flex`,
            flexDirection: `column`,
            height: `100%`
        },
        children: r(t) && d ? (0, l.jsx)(e, {}) : (0, l.jsx)(a, {
            feature: `expense`,
            preview: (0, l.jsx)(i, {}),
            children: (0, l.jsx)(e, {})
        })
    })
}
export {
    u as component
};