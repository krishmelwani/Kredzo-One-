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
    C as r,
    E as i,
    _ as a,
    b as o,
    d as s,
    f as c,
    h as l,
    m as u,
    t as d,
    v as f,
    w as p,
    x as m,
    y as h
} from "./useAuth-DkEkuI-s.js";
var g = e(t(), 1),
    _ = n(),
    v = (0, g.createContext)(null);

function y(e, t) {
    return {
        locale: e,
        setLocale: t,
        formatMoney: (t, n) => f(t, e, n),
        formatNumber: (t, n) => o(t, e, n),
        formatCompact: t => u(t, e),
        formatMoneyCompact: t => h(t, e),
        formatDate: (t, n) => l(t, e, n),
        formatTime: t => m(t, e),
        formatDateTime: (t, n = `medium`) => {
            let r = l(t, e, n),
                i = m(t, e);
            return r && i ? `${r}, ${i}` : r || i
        },
        formatWallClock: t => p(t, e),
        formatDuration: e => a(e),
        timeZoneAbbr: () => r(e),
        currencySymbol: (s[e.currency] ? ? s.INR).symbol
    }
}

function b({
    children: e
}) {
    let {
        user: t
    } = d(), [n, r] = (0, g.useState)(null), a = t ? .localization, o = t ? .id ? ? ``, s = (0, g.useCallback)(e => {
        r({
            userId: o,
            locale: i(e)
        })
    }, [o]), c = (0, g.useMemo)(() => y(n && n.userId === o ? n.locale : i(a), s), [n, o, a, s]);
    return (0, _.jsx)(v.Provider, {
        value: c,
        children: e
    })
}
var x = y(c, () => {});

function S() {
    return (0, g.useContext)(v) ? ? x
}
export {
    S as n, b as t
};