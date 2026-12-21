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
    k as i
} from "./use-learn-CLzHll5K.js";
var a = t(),
    o = [{
        key: `home`,
        label: `Home`,
        to: `/learn/employee/home`
    }, {
        key: `journeys`,
        label: `My Journeys`,
        to: `/learn/employee/journeys`
    }, {
        key: `explore`,
        label: `Explore`,
        to: `/learn/employee/explore`
    }, {
        key: `cal`,
        label: `Calendar`,
        to: `/learn/employee/cal`
    }, {
        key: `me`,
        label: `Me`,
        to: `/learn/employee/me`
    }];

function s() {
    let t = n(),
        s = r({
            select: e => e.location.pathname
        }).replace(/\/$/, ``).split(`/`)[3] ? ? `home`,
        {
            data: c
        } = i(),
        l = (c ? .items ? ? []).filter(e => e.journey_id != null).length;
    return (0, a.jsxs)(`div`, {
        className: `role-panel active`,
        id: `lrn-employee`,
        children: [(0, a.jsxs)(`div`, {
            className: `p2-hdr`,
            children: [(0, a.jsx)(`div`, {
                className: `p2-hdr-top`,
                children: (0, a.jsxs)(`div`, {
                    className: `p2-title`,
                    children: [(0, a.jsx)(`h2`, {
                        children: `Learn`
                    }), (0, a.jsx)(`div`, {
                        style: {
                            marginLeft: 12
                        },
                        children: (0, a.jsx)(`p`, {
                            children: `Your learning journeys, skills & achievements`
                        })
                    })]
                })
            }), (0, a.jsx)(`div`, {
                className: `p2-subtabs`,
                children: o.map(e => (0, a.jsxs)(`button`, {
                    type: `button`,
                    className: `p2-stab${e.key===s?` active`:``}`,
                    onClick: () => t({
                        to: e.to
                    }),
                    children: [e.label, e.key === `journeys` && l > 0 && (0, a.jsx)(`span`, {
                        className: `p2-stab-n`,
                        children: l
                    })]
                }, e.key))
            })]
        }), (0, a.jsx)(`div`, {
            className: `screen active`,
            children: (0, a.jsx)(e, {})
        })]
    })
}
export {
    s as component
};