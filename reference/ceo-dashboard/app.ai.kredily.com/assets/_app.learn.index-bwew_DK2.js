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

function i() {
    let e = n();
    return e ? e === `admin` || e === `ceo` ? (0, r.jsx)(t, {
        to: `/learn/admin/overview`,
        replace: !0
    }) : e === `manager` ? (0, r.jsx)(t, {
        to: `/learn/manager/my`,
        replace: !0
    }) : (0, r.jsx)(t, {
        to: `/learn/employee/home`,
        replace: !0
    }) : null
}
export {
    i as component
};