import {
    i as e
} from "./chunk-aKtaBQYM.js";
import {
    t
} from "./react-DxZHKUKd.js";
import {
    f as n,
    h as r,
    v as i,
    y as a
} from "./useAuth-DkEkuI-s.js";
import {
    n as o
} from "./OrgLocaleProvider-DNA7X0rP.js";
var s = e(t(), 1);

function c(e, t = n) {
    if (e == null) return `—`;
    let r = typeof e == `string` ? parseFloat(e) : e;
    return isNaN(r) ? `—` : Math.abs(r) >= 1e3 ? a(r, t) : i(r, t, 0)
}

function l(e, t = n) {
    if (e == null) return `—`;
    let r = typeof e == `string` ? parseFloat(e) : e;
    return Number.isNaN(r) ? `—` : a(r, t)
}

function u(e, t = n) {
    return e && r(e, t, `medium`) || `—`
}

function d() {
    let {
        locale: e
    } = o();
    return (0, s.useMemo)(() => ({
        formatCurrency: t => c(t, e),
        atsL: t => l(t, e),
        formatDate: t => u(t, e),
        locale: e
    }), [e])
}
export {
    d as t
};