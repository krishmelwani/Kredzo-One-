import {
    t as e
} from "./jsx-runtime-BqYSgJeI.js";
import {
    t
} from "./useNavigate-BdPvFcYt.js";
import {
    j as n
} from "./useAuth-DkEkuI-s.js";
import {
    t as r
} from "./access-DlJBo1_k.js";
import {
    t as i
} from "./access-ku-Qnjhd.js";
var a = e();

function o() {
    let {
        role: e
    } = n(), o = i();
    return e === `admin` || e === `ceo` ? (0, a.jsx)(t, {
        to: `/hiring/admin/overview`,
        replace: !0
    }) : o === null ? null : o === `recruiter` ? (0, a.jsx)(t, {
        to: r,
        replace: !0
    }) : e === `manager` ? (0, a.jsx)(t, {
        to: `/hiring/manager/overview`,
        replace: !0
    }) : e === `employee` ? (0, a.jsx)(t, {
        to: `/dashboard`,
        replace: !0
    }) : (0, a.jsx)(t, {
        to: `/hiring/admin/overview`,
        replace: !0
    })
}
export {
    o as component
};