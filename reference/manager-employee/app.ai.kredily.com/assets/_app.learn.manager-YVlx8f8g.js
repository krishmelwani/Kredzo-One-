import {
    n as e
} from "./Match-dddoHV7C.js";
import {
    t
} from "./jsx-runtime-BqYSgJeI.js";
import {
    n
} from "./useNavigate-BdPvFcYt.js";
import {
    t as r
} from "./useRouterState-BgxL1LA3.js";
import {
    t as i
} from "./ModuleRoleGate-TmLHWIsH.js";
var a = t(),
    o = [{
        key: `ov`,
        label: `Team Overview`,
        to: `/learn/manager/ov`
    }, {
        key: `gaps`,
        label: `Skill Gaps`,
        to: `/learn/manager/gaps`
    }, {
        key: `team`,
        label: `Team Learners`,
        to: `/learn/manager/team`
    }, {
        key: `my`,
        label: `My Learning`,
        to: `/learn/manager/my`
    }];

function s() {
    let t = n(),
        i = r({
            select: e => e.location.pathname
        }).replace(/\/$/, ``).split(`/`)[3] ? ? `my`;
    return (0, a.jsxs)(`div`, {
        className: `role-panel active`,
        id: `lrn-manager`,
        children: [(0, a.jsxs)(`div`, {
            className: `p2-hdr`,
            children: [(0, a.jsx)(`div`, {
                className: `p2-hdr-top`,
                children: (0, a.jsxs)(`div`, {
                    className: `p2-title`,
                    children: [(0, a.jsx)(`h2`, {
                        children: `Learn · Team`
                    }), (0, a.jsx)(`div`, {
                        style: {
                            marginLeft: 12
                        },
                        children: (0, a.jsx)(`p`, {
                            children: `Team progress, skill gaps & assignments`
                        })
                    })]
                })
            }), (0, a.jsx)(`div`, {
                className: `p2-subtabs`,
                children: o.map(e => (0, a.jsx)(`button`, {
                    type: `button`,
                    className: `p2-stab${e.key===i?` active`:``}`,
                    onClick: () => t({
                        to: e.to
                    }),
                    children: e.label
                }, e.key))
            })]
        }), (0, a.jsx)(`div`, {
            className: `screen active`,
            children: (0, a.jsx)(e, {})
        })]
    })
}

function c() {
    return (0, a.jsx)(i, {
        allow: [`manager`],
        to: `/learn`,
        children: (0, a.jsx)(s, {})
    })
}
export {
    c as component
};