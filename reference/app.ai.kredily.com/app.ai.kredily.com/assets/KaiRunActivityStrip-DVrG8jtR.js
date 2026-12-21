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
} from "./useAuth-DkEkuI-s.js";
import {
    D as i,
    o as a,
    s as o,
    u as s
} from "./use-run-refresh-BZ-TEcMQ.js";
var c = e(t(), 1),
    l = n(),
    u = new Set([`approval_pending`, `blocked`, `ready`]),
    d = `kai.runstrip.dismissed.`;

function f(e) {
    return e ? `${d}${e}` : null
}

function p(e) {
    let t = f(e);
    if (!t) return [];
    try {
        let e = localStorage.getItem(t),
            n = e ? JSON.parse(e) : [];
        return Array.isArray(n) ? n.filter(e => typeof e == `string`) : []
    } catch {
        return []
    }
}

function m(e, t) {
    let n = f(e);
    if (n) try {
        localStorage.setItem(n, JSON.stringify(t.slice(-20)))
    } catch {}
}

function h(e) {
    return e.state === `completed` ? `done` : e.state === `failed` ? `failed` : s.has(e.state) ? `stopped` : u.has(e.state) ? `wait` : `live`
}

function g(e, t, n) {
    let r = n ? ? (e.month && e.year ? `${o[e.month-1]??``} ${e.year} payroll`.trim() : `payroll`);
    switch (t) {
        case `live`:
            return `Kai · Working on ${r}`;
        case `wait`:
            return `Kai · Your turn: check and confirm below`;
        case `done`:
            return `Kai · ${r} done`;
        case `failed`:
            return `Kai · ${r} failed`;
        default:
            return `Kai · ${r} stopped`
    }
}

function _(e, t) {
    if (!t || t.index == null) return e;
    let n = `Step ${t.index} of ${t.total} · ${t.label}`,
        r = e.indexOf(n);
    return r < 0 ? e : e.slice(r + n.length).replace(/^\s*[—–-]\s*/, ``).trim() || e
}

function v(e) {
    if (e.progress) return null;
    let t = e.e2e ? .flow === `payroll` ? a(e.e2e) : null;
    if (t) {
        let e = t.current ? t.steps.findIndex(e => e.key === t.current) : -1;
        return e < 0 ? null : `Step ${e+1} of ${t.steps.length} · ${t.steps[e].label}`
    }
    if (!Array.isArray(e.phases) || e.phases.length === 0) return null;
    let n = e.phases.findIndex(e => e.current);
    return n < 0 ? null : `Phase ${n+1} of ${e.phases.length} · ${e.phases[n].label}`
}

function y(e) {
    let t = e.import_progress;
    return !t || typeof t.total != `number` || t.total <= 0 ? null : `Importing ${Math.max(0,Math.min(t.processed,t.total))} of ${t.total}`
}

function b({
    run: e,
    failing: t,
    subject: n
}) {
    let {
        user: a
    } = r(), o = a ? .id ? ? null, [s, u] = (0, c.useState)(() => p(o));
    (0, c.useEffect)(() => u(p(o)), [o]);
    let d = (0, c.useCallback)(() => {
        if (!e ? .conversation_id) return;
        let t = i.getState();
        t.openConversation(e.conversation_id), t.setOpen(!0)
    }, [e ? .conversation_id]);
    if (!e) return null;
    let f = h(e),
        b = f === `done` || f === `stopped` || f === `failed`;
    if (b && s.includes(e.run_id)) return null;
    let x = () => {
            let t = [...s.filter(t => t !== e.run_id), e.run_id];
            m(o, t), u(t)
        },
        S = f === `live` ? t ? ` · reconnecting…` : e.next_check_in ? ` · checks every ${e.next_check_in} s` : `` : ``,
        C = f === `live` ? `` : f === `wait` ? ` wait` : ` off`;
    return (0, l.jsxs)(`div`, {
        className: `p2-ai`,
        "data-testid": `kai-run-strip`,
        "data-state": e.state,
        "data-tone": f,
        children: [(0, l.jsx)(`div`, {
            className: `p2-ai-icon`,
            children: `✦`
        }), (0, l.jsxs)(`div`, {
            className: `p2-ai-body`,
            children: [(0, l.jsxs)(`div`, {
                className: `p2-ai-label`,
                children: [(0, l.jsxs)(`span`, {
                    className: `p2-kai-live${C}`,
                    children: [(0, l.jsx)(`i`, {
                        "aria-hidden": `true`
                    }), g(e, f, n)]
                }), e.progress && (0, l.jsxs)(`span`, {
                    className: `p2-kai-step`,
                    "data-testid": `kai-run-step`,
                    children: [e.progress.index == null ? `` : `Step ${e.progress.index} of ${e.progress.total} · `, e.progress.label]
                }), v(e) && (0, l.jsx)(`span`, {
                    className: `p2-kai-step`,
                    "data-testid": `kai-run-phase`,
                    children: v(e)
                }), y(e) && (0, l.jsx)(`span`, {
                    className: `p2-kai-step`,
                    "data-testid": `kai-run-import`,
                    children: y(e)
                })]
            }), (0, l.jsxs)(`div`, {
                className: `p2-ai-text`,
                "aria-live": `polite`,
                title: e.attention_steps ? .length ? e.attention_steps.map(e => e.label).join(`, `) : void 0,
                "data-attention": e.attention_steps ? .length ? e.attention_steps.length : void 0,
                children: [_(e.activity, e.progress), S]
            })]
        }), (0, l.jsxs)(`div`, {
            className: `p2-ai-chips`,
            children: [e.conversation_id && (0, l.jsx)(`button`, {
                type: `button`,
                className: `p2-ai-chip`,
                onClick: d,
                children: `Open in Kai ›`
            }), b && (0, l.jsx)(`button`, {
                type: `button`,
                className: `p2-ai-chip`,
                onClick: x,
                children: `Dismiss`
            })]
        })]
    })
}
export {
    _ as n, b as t
};