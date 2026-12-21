import {
    t as e
} from "./jsx-runtime-BqYSgJeI.js";
import {
    t
} from "./useNavigate-BdPvFcYt.js";
import {
    ht as n
} from "./index-BxvwRR6o.js";
var r = e();

function i({
    allow: e,
    to: i,
    alsoAllow: a,
    children: o
}) {
    let s = n();
    return s ? e.includes(s) ? (0, r.jsx)(r.Fragment, {
        children: o
    }) : a === null ? null : a === !0 ? (0, r.jsx)(r.Fragment, {
        children: o
    }) : (0, r.jsx)(t, {
        to: i,
        replace: !0
    }) : null
}
export {
    i as t
};