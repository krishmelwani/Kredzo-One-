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
    f as r,
    h as i
} from "./useAuth-DkEkuI-s.js";
import {
    n as a
} from "./OrgLocaleProvider-DNA7X0rP.js";
import {
    t as o
} from "./purify.es-D-kBbLew.js";
var s = e(t(), 1),
    c = n();

function l(e) {
    return o.sanitize(e, {
        USE_PROFILES: {
            html: !0
        }
    })
}
var u = [`linear-gradient(135deg,#5b5bff,#8a4dff)`, `linear-gradient(135deg,#0ea5e9,#6366f1)`, `linear-gradient(135deg,#22c55e,#0d9488)`, `linear-gradient(135deg,#f59e0b,#ef4444)`, `linear-gradient(135deg,#ec4899,#8b5cf6)`, `linear-gradient(135deg,#14b8a6,#0ea5e9)`],
    d = e => u[(e ? ? 0) % u.length];

function f({
    pct: e,
    width: t
}) {
    return (0, c.jsx)(`div`, {
        className: `lrn-prog`,
        style: t ? {
            width: t
        } : void 0,
        children: (0, c.jsx)(`div`, {
            className: `lrn-prog-b`,
            style: {
                width: `${Math.max(0,Math.min(100,e))}%`
            }
        })
    })
}
var p = {
    published: [`PUBLISHED`, `rgba(34,197,94,.14)`, `#15803d`],
    draft: [`DRAFT`, `rgba(15,18,30,.08)`, `var(--ink-muted)`],
    in_review: [`IN REVIEW`, `rgba(234,179,8,.16)`, `#a16207`],
    archived: [`ARCHIVED`, `rgba(15,18,30,.06)`, `var(--ink-subtle)`],
    completed: [`COMPLETED`, `rgba(34,197,94,.14)`, `#15803d`],
    in_progress: [`IN PROGRESS`, `rgba(91,91,255,.13)`, `var(--accent)`],
    overdue: [`OVERDUE`, `rgba(239,68,68,.13)`, `#dc2626`],
    not_started: [`NOT STARTED`, `rgba(15,18,30,.07)`, `var(--ink-muted)`]
};

function m({
    status: e
}) {
    let [t, n, r] = p[e] ? ? [String(e).toUpperCase(), `rgba(15,18,30,.07)`, `var(--ink-muted)`];
    return (0, c.jsx)(`span`, {
        className: `lrn-statuschip`,
        style: {
            background: n,
            color: r
        },
        children: t
    })
}

function h({
    level: e,
    max: t = 5
}) {
    return (0, c.jsx)(`span`, {
        className: `lrn-lvlpips`,
        children: Array.from({
            length: t
        }, (t, n) => (0, c.jsx)(`i`, {
            className: n < e ? `on` : ``
        }, n))
    })
}

function g(e, t = r) {
    return y(e, `dayMonth`, t)
}

function _(e, t = r) {
    return y(e, `medium`, t)
}

function v() {
    let {
        locale: e
    } = a();
    return (0, s.useMemo)(() => ({
        dayLabel: t => g(t, e),
        dayYearLabel: t => _(t, e)
    }), [e])
}

function y(e, t, n = r) {
    return e && i(e, n, t) || `—`
}

function b(e) {
    return e ? e.charAt(0).toUpperCase() + e.slice(1) : `—`
}

function x(e) {
    let t = e ? ? 0;
    return t < 60 ? `${t}m` : `${Math.floor(t/60)}h${t%60?` ${t%60}m`:``}`
}

function S({
    name: e,
    seed: t
}) {
    let n = (e || `?`).split(` `).map(e => e[0]).join(``).slice(0, 2).toUpperCase();
    return (0, c.jsx)(`div`, {
        className: `av av-sm av${Math.abs(t)%7}`,
        children: n
    })
}

function C({
    g: e,
    children: t,
    size: n,
    fontSize: r
}) {
    return (0, c.jsx)(`div`, {
        className: `lrn-row-ic`,
        style: {
            background: e == null ? `rgba(91,91,255,.1)` : d(e),
            ...n ? {
                width: n,
                height: n,
                fontSize: r ? ? n * .47
            } : {}
        },
        children: t
    })
}
export {
    m as a, l as c, C as i, b as l, h as n, x as o, f as r, d as s, S as t, v as u
};