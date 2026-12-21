import {
    t as e
} from "./jsx-runtime-BqYSgJeI.js";
import {
    li as t
} from "./index-BxvwRR6o.js";
import {
    t as n
} from "./ModuleRoleGate-TmLHWIsH.js";
import {
    r
} from "./surveys-D9QJmhTk.js";
import {
    t as i
} from "./SurveysPreview-Dmdd3hZH.js";
var a = e();

function o() {
    return (0, a.jsx)(n, {
        allow: [`admin`, `ceo`],
        to: `/surveys`,
        children: (0, a.jsx)(t, {
            feature: `surveys`,
            preview: (0, a.jsx)(i, {}),
            children: (0, a.jsx)(r, {})
        })
    })
}
export {
    o as component
};