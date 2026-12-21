import {
    t as e
} from "./jsx-runtime-BqYSgJeI.js";
import {
    t
} from "./useNavigate-BdPvFcYt.js";
import {
    _t as n,
    dt as r,
    ft as i,
    gt as a,
    li as o,
    mt as s,
    pt as c
} from "./index-BxvwRR6o.js";
import {
    t as l
} from "./ModuleRoleGate-TmLHWIsH.js";
var u = e();

function d() {
    let e = s(),
        d = c();
    return !d.loading && !i(e) && !r(d) ? (0, u.jsx)(t, {
        to: `/dashboard`,
        replace: !0
    }) : (0, u.jsx)(l, {
        allow: [`manager`],
        to: `/expense`,
        children: (0, u.jsx)(o, {
            feature: `expense`,
            preview: (0, u.jsx)(a, {}),
            children: (0, u.jsx)(n, {})
        })
    })
}
export {
    d as component
};