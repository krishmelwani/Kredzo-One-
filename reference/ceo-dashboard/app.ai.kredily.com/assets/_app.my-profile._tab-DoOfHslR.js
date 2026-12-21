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
} from "./useAuth-DkEkuI-s.js";
import {
    a as i
} from "./flags-cTElMGO7.js";
import "./flags-NQsAO1qb.js";
import {
    _ as a,
    k as o,
    v as s,
    y as c
} from "./index-BxvwRR6o.js";
var l = e(t()),
    u = n();

function d() {
    if (!i(`my-profile.v2`)) return window.location.href = `/legacy/my-profile`, null;
    let {
        user: e,
        isLoading: t
    } = r();
    if (t) return (0, u.jsx)(o, {});
    let n = e ? .actualRole ? ? e ? .role ? ? `employee`;
    return (0, u.jsx)(l.Suspense, {
        fallback: (0, u.jsx)(o, {}),
        children: n === `admin` || n === `ceo` ? (0, u.jsx)(s, {}) : n === `manager` ? (0, u.jsx)(a, {}) : (0, u.jsx)(c, {})
    })
}
export {
    d as component
};