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
    a as i
} from "./flags-cTElMGO7.js";
import {
    D as a,
    m as o,
    p as s,
    t as c,
    u as l
} from "./use-run-refresh-BZ-TEcMQ.js";
import {
    n as u
} from "./KaiRunActivityStrip-DVrG8jtR.js";
var d = e(t(), 1),
    f = n(),
    p = [`January`, `February`, `March`, `April`, `May`, `June`, `July`, `August`, `September`, `October`, `November`, `December`],
    m = new Set([`approval_pending`, `blocked`, `ready`]),
    h = `kai.runstrip.dismissed.`;

function g(e) {
    return e ? `${h}${e}` : null
}

function _(e) {
    let t = g(e);
    if (!t) return [];
    try {
        let e = localStorage.getItem(t),
            n = e ? JSON.parse(e) : [];
        return Array.isArray(n) ? n.filter(e => typeof e == `string`) : []
    } catch {
        return []
    }
}

function v(e, t) {
    let n = g(e);
    if (n) try {
        localStorage.setItem(n, JSON.stringify(t.slice(-20)))
    } catch {}
}

function y(e) {
    return e.state === `completed` ? `done` : e.state === `failed` ? `failed` : l.has(e.state) ? `stopped` : m.has(e.state) ? `wait` : `live`
}

function b(e, t) {
    let n = e.month && e.year ? `${p[e.month-1]??``} ${e.year} payroll`.trim() : `payroll`;
    switch (t) {
        case `live`:
            return `Kai · Running ${n}`;
        case `wait`:
            return `Kai · Waiting for you`;
        case `done`:
            return `Kai · ${n} done`;
        case `failed`:
            return `Kai · ${n} failed`;
        default:
            return `Kai · ${n} stopped`
    }
}

function x(e, t, n) {
    if (!t) return e;
    let r = typeof n.month == `number` || typeof n.year == `number`,
        i = typeof t.month == `number` && typeof t.year == `number`;
    if (r && !i && (!e || e.run_id !== t.runId) || typeof n.month == `number` && typeof t.month == `number` && t.month !== n.month || typeof n.year == `number` && typeof t.year == `number` && t.year !== n.year) return e;
    if (e && e.run_id !== t.runId) {
        let r = t.freshness ? Date.parse(t.freshness) : NaN,
            i = e.updated_at ? Date.parse(e.updated_at) : NaN;
        return Number.isNaN(r) || !Number.isNaN(i) && i > r ? e : S(null, t, n.workflow)
    }
    return S(e, t, n.workflow)
}

function S(e, t, n) {
    let r = t.payrollMode ? ? e ? .payroll_mode ? ? null;
    if (r === null && n === `payroll`) return null;
    let i = t.progress ? t.sequence.find(e => e.gate === t.progress ? .gate) : void 0;
    return {
        run_id: t.runId,
        workflow: t.workflow,
        state: t.state || e ? .state || ``,
        payroll_mode: r ? ? `auto`,
        month: t.month ? ? e ? .month ? ? null,
        year: t.year ? ? e ? .year ? ? null,
        conversation_id: t.conversationId ? ? e ? .conversation_id ? ? null,
        progress: t.progress ? ? e ? .progress ? ? null,
        sequence: t.sequence,
        activity: t.activity ? ? e ? .activity ? ? i ? .summary ? ? i ? .focus ? .text ? ? t.progress ? .label ? ? ``,
        next_check_in: t.nextCheckIn ? ? e ? .next_check_in ? ? null,
        observed_at: e ? .observed_at ? ? ``,
        last_turn: t.lastTurn ? ? e ? .last_turn ? ? null,
        updated_at: t.freshness ? ? e ? .updated_at ? ? null
    }
}

function C({
    month: e,
    year: t,
    workflow: n = `payroll`
}) {
    let l = i(`copilot`),
        {
            data: p
        } = o(l),
        {
            run: m,
            failing: h,
            observed: g
        } = s(e, t, l && p ? .payroll_mode ? .available === !0, n),
        S = a(e => e.runs[n]),
        C = a(e => e.dismissRun),
        w = x(m, S, {
            workflow: n,
            month: e,
            year: t
        });
    c(w, g);
    let {
        user: T
    } = r(), E = T ? .id ? ? null, [D, O] = (0, d.useState)(() => _(E));
    (0, d.useEffect)(() => O(_(E)), [E]);
    let k = (0, d.useCallback)(() => {
        if (!w ? .conversation_id) return;
        let e = a.getState();
        e.openConversation(w.conversation_id), e.setOpen(!0)
    }, [w ? .conversation_id]);
    if (!w || n === `payroll` && w.payroll_mode !== `auto`) return null;
    let A = y(w),
        j = A === `done` || A === `stopped` || A === `failed`;
    if (j && D.includes(w.run_id)) return null;
    let M = () => {
            let e = [...D.filter(e => e !== w.run_id), w.run_id];
            v(E, e), O(e), C(w.run_id)
        },
        N = A === `live` ? h ? ` · reconnecting…` : w.next_check_in ? ` · checks every ${w.next_check_in} s` : `` : ``,
        P = A === `live` ? `` : A === `wait` ? ` wait` : ` off`;
    return (0, f.jsxs)(`div`, {
        className: `p2-ai`,
        "data-testid": `kai-run-strip`,
        "data-state": w.state,
        "data-tone": A,
        children: [(0, f.jsx)(`div`, {
            className: `p2-ai-icon`,
            children: `✦`
        }), (0, f.jsxs)(`div`, {
            className: `p2-ai-body`,
            children: [(0, f.jsxs)(`div`, {
                className: `p2-ai-label`,
                children: [(0, f.jsxs)(`span`, {
                    className: `p2-kai-live${P}`,
                    children: [(0, f.jsx)(`i`, {
                        "aria-hidden": `true`
                    }), b(w, A)]
                }), w.progress && (0, f.jsxs)(`span`, {
                    className: `p2-kai-step`,
                    "data-testid": `kai-run-step`,
                    children: [w.progress.index == null ? `` : `Step ${w.progress.index} of ${w.progress.total} · `, w.progress.label]
                })]
            }), (0, f.jsxs)(`div`, {
                className: `p2-ai-text`,
                "aria-live": `polite`,
                children: [u(w.activity, w.progress), N]
            })]
        }), (0, f.jsxs)(`div`, {
            className: `p2-ai-chips`,
            children: [w.conversation_id && (0, f.jsx)(`button`, {
                type: `button`,
                className: `p2-ai-chip`,
                onClick: k,
                children: `Open in Kai ›`
            }), j && (0, f.jsx)(`button`, {
                type: `button`,
                className: `p2-ai-chip`,
                onClick: M,
                children: `Dismiss`
            })]
        })]
    })
}
export {
    C as t
};