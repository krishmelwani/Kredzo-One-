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
    t as r
} from "./useRouter-CuzZg9k9.js";
import {
    a as i
} from "./flags-cTElMGO7.js";
import {
    D as a,
    b as o,
    m as s,
    w as c
} from "./use-run-refresh-BZ-TEcMQ.js";
import {
    t as l
} from "./auto-navigate-CJpsRk4-.js";
var u = e(t(), 1),
    d = {
        "01": {
            screen: `run`,
            tab: `ov`,
            tiles: [0]
        },
        "02": {
            screen: `run`,
            tab: `att`
        },
        "03": {
            screen: `run`,
            tab: `var`
        },
        "04": {
            screen: `run`,
            tab: `sal`
        },
        "05": {
            screen: `run`,
            tab: `tax`
        },
        "06": {
            screen: `run`,
            tab: `hold`
        },
        "07": {
            screen: `run`,
            tab: `wage`
        },
        "07z": {
            screen: `run`,
            tab: `ov`,
            tiles: [0]
        },
        "08": {
            screen: `run`,
            tab: `ov`,
            tiles: [1, 2, 3, 4]
        },
        "09": {
            screen: `register`
        },
        10: {
            screen: `register`
        }
    },
    f = {
        "01": {
            screen: `compliance`,
            tab: `filings`
        },
        "02": {
            screen: `compliance`,
            tab: `filings`
        },
        "03": {
            screen: `compliance`,
            tab: `filings`
        },
        "04": {
            screen: `compliance`,
            tab: `stat`
        },
        "05": {
            screen: `compliance`,
            tab: `stat`
        }
    };

function p(e, t) {
    return t ? (e === `compliance_cop` ? f : d)[t] ? ? null : null
}

function m(e, t, n) {
    let r = e === `run` ? `/payroll/admin/run` : e === `register` ? `/payroll/admin/reg` : `/payroll/admin/comp`;
    return typeof t == `number` && typeof n == `number` ? `${r}?month=${t}&year=${n}` : r
}

function h(e) {
    return e === `compliance` ? `compliance_cop` : `payroll`
}
var g = {
        ov: `Overview`,
        att: `Attendance & Leave`,
        var: `Variable & Adhoc`,
        sal: `Salary Revisions`,
        tax: `Tax Override`,
        hold: `Salary on Hold`,
        wage: `Wage based inputs`
    },
    _ = {
        filings: `Filings & Challans`,
        stat: `Statutory Files & Reports`,
        jv: `Journal Voucher`
    },
    v = n();

function y(e) {
    let t = h(e),
        n = a(e => e.runs[t]),
        r = a(e => e.pinned),
        i = a(e => e.runs),
        s = a(e => e.dismissedRuns);
    if (!n || o.has(n.state) && s.includes(n.runId)) return null;
    let l = c({
            runs: i,
            pinned: r
        }, n.runId),
        u = l ? n.sequence.find(e => e.gate === l) : void 0;
    return u ? {
        run: n,
        gate: u.gate,
        entry: u,
        home: p(t, u.gate)
    } : null
}

function b() {
    let e = a(e => e.follow),
        t = a(e => e.setFollow),
        [n, r] = (0, u.useState)(!1);
    return (0, u.useEffect)(() => {
        if (!e) return;
        r(!0);
        let n = setTimeout(() => {
            r(!1), t(null)
        }, 2400);
        return () => clearTimeout(n)
    }, [e, t]), n ? (0, v.jsx)(`span`, {
        className: `kai-drives`,
        role: `status`,
        "aria-live": `polite`,
        "data-testid": `kai-drives`,
        children: `✦ Kai drives the screen`
    }) : null
}

function x({
    screen: e,
    activeTab: t,
    setTab: n
}) {
    let r = y(e);
    if (!r ? .entry.focus || !r.home || r.home.screen !== e) return null;
    let {
        focus: i
    } = r.entry, a = i.kind === `warn` || i.kind === `ok` ? i.kind : ``, o = r.home.tab, s = !!o && !!t && o !== t, c = o ? ? ``, l = g[c] ? ? _[c] ? ? c;
    return (0, v.jsxs)(`div`, {
        className: `kai-focus${a?` ${a}`:``}`,
        "data-testid": `kai-focus`,
        "data-gate": r.gate,
        "data-kind": a,
        role: `status`,
        "aria-live": `polite`,
        children: [(0, v.jsx)(`span`, {
            className: `kai-focus-ic`,
            "aria-hidden": `true`,
            children: `✦`
        }), (0, v.jsxs)(`span`, {
            className: `kai-focus-body`,
            children: [(0, v.jsx)(`span`, {
                className: `kai-focus-k`,
                children: `Kai is on this`
            }), (0, v.jsx)(`span`, {
                className: `kai-focus-tx`,
                children: i.who ? .name ? (0, v.jsxs)(v.Fragment, {
                    children: [(0, v.jsx)(`b`, {
                        children: i.who.name
                    }), i.text.startsWith(i.who.name) ? i.text.slice(i.who.name.length) : ` · ${i.text}`]
                }) : i.text
            })]
        }), s && n && (0, v.jsxs)(`button`, {
            type: `button`,
            className: `kai-focus-open`,
            onClick: () => n(o),
            children: [`Open `, l, ` ›`]
        })]
    })
}
var S = 200,
    C = [];

function w(e) {
    return C.includes(e) ? !1 : (C.push(e), C.length > S && C.shift(), !0)
}

function T(e = typeof document < `u` ? document : void 0) {
    return !!e ? .querySelector(`[role="dialog"][data-state="open"]`)
}

function E(e, t) {
    let n = r(),
        c = i(`copilot`),
        {
            data: d
        } = s(c),
        f = c && d ? .auto_navigate === !0,
        g = h(e),
        _ = a(e => e.runs[g]),
        v = a(e => e.setFollow),
        y = (0, u.useRef)(t.setTab);
    y.current = t.setTab;
    let b = _ && !o.has(_.state) ? _.progress ? .gate ? ? null : null,
        x = _ ? .runId ? ? null;
    (0, u.useEffect)(() => {
        if (!f || !x || !b) return;
        let r = p(g, b);
        if (!r) return;
        let i = `${x}:${b}:${e}`;
        if (T()) return;
        if (r.screen === e) {
            if (!r.tab || !y.current || l() || !w(i)) return;
            y.current(r.tab), v({
                [e]: r.tab,
                gate: b
            });
            return
        }
        if (l()) return;
        let a = m(r.screen, t.month ? ? _ ? .month, t.year ? ? _ ? .year),
            o = a.split(`?`)[0];
        (t.pathname ? ? (typeof window < `u` ? window.location.pathname : ``)) !== o && w(`${x}:${b}:move`) && (v({
            gate: b
        }), n.history.push(a))
    }, [f, x, b, _ ? .freshness ? ? null, e, g, n, v, t.month, t.year, t.pathname, _ ? .month, _ ? .year])
}
export {
    b as n, x as r, E as t
};