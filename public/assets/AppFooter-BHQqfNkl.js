import {
    t as e
} from "./jsx-runtime-BqYSgJeI.js";
var t = e(),
    n = `https://kredily.com/terms-and-conditions/`,
    r = `https://kredily.com/privacy-policy/`;

function i({
    pinToBottom: e = !0
} = {}) {
    return (0, t.jsxs)(`footer`, {
        className: `app-footer`,
        style: e ? {
            marginTop: `auto`
        } : void 0,
        children: [(0, t.jsxs)(`span`, {
            children: [`© PeopleProsper Technologies Pvt. Ltd. `, new Date().getFullYear()]
        }), (0, t.jsx)(`a`, {
            className: `app-foot-link`,
            href: n,
            target: `_blank`,
            rel: `noreferrer`,
            children: `Terms & Conditions`
        }), (0, t.jsx)(`a`, {
            className: `app-foot-link`,
            href: r,
            target: `_blank`,
            rel: `noreferrer`,
            children: `Privacy Policy`
        })]
    })
}
export {
    r as n, n as r, i as t
};