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
    n as r
} from "./useNavigate-BdPvFcYt.js";
import {
    va as i
} from "./index-BxvwRR6o.js";
import {
    t as a
} from "./ModuleRoleGate-TmLHWIsH.js";
import {
    i as o
} from "./use-settings-rsIBjUWj.js";
var s = e(t()),
    c = n();

function l() {
    let e = r(),
        {
            data: t
        } = o(),
        n = !!t && t.payroll_manager ? .is_active !== !0;
    return (0, s.useEffect)(() => {
        n && e({
            to: `/payroll/setup`,
            replace: !0
        })
    }, [n]), !t || n ? null : (0, c.jsx)(i, {})
}

function u() {
    return (0, c.jsx)(a, {
        allow: [`admin`, `ceo`],
        to: `/payroll`,
        children: (0, c.jsx)(l, {})
    })
}
export {
    u as component
};