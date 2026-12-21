import {
    t as e
} from "./jsx-runtime-BqYSgJeI.js";
import {
    Aa as t
} from "./index-BxvwRR6o.js";
import {
    n
} from "./screens-gm46P_Ff.js";
var r = e();

function i() {
    let e = t.useSearch(),
        i = t.useNavigate();
    return (0, r.jsx)(n, {
        search: e,
        onSearchChange: e => {
            i({
                search: t => ({ ...t,
                    ...e
                }),
                replace: !0
            })
        }
    })
}
export {
    i as component
};