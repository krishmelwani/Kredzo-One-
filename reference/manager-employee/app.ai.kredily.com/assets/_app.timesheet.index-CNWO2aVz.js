import {
    t as e
} from "./jsx-runtime-BqYSgJeI.js";
import {
    t
} from "./useNavigate-BdPvFcYt.js";
import {
    ht as n
} from "./index-BxvwRR6o.js";
import {
    n as r,
    t as i
} from "./use-bootstrap-DCBq_PnX.js";
var a = e();

function o() {
    let e = n(),
        o = r();
    return e ? e === `admin` || e === `ceo` ? (0, a.jsx)(t, {
        to: `/timesheet/admin`,
        replace: !0
    }) : e === `manager` ? (0, a.jsx)(t, {
        to: `/timesheet/manager`,
        replace: !0
    }) : o.isPending ? null : i(o.data) ? (0, a.jsx)(t, {
        to: `/timesheet/manager`,
        replace: !0
    }) : (0, a.jsx)(t, {
        to: `/timesheet/employee`,
        replace: !0
    }) : null
}
export {
    o as component
};