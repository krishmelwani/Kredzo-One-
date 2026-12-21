import "./chunk-aKtaBQYM.js";
import {
    t as e
} from "./react-DxZHKUKd.js";
import {
    t
} from "./jsx-runtime-BqYSgJeI.js";
import {
    n
} from "./useNavigate-BdPvFcYt.js";
import {
    j as r,
    t as i
} from "./useAuth-DkEkuI-s.js";
import {
    a
} from "./flags-cTElMGO7.js";
import "./flags-NQsAO1qb.js";
import {
    $t as o,
    Mn as s,
    Qt as c,
    Si as l,
    Zt as u,
    ao as d,
    in as f,
    li as p,
    nn as m
} from "./index-BxvwRR6o.js";
e();
var h = t(),
    g = [`hub`, `calendar`, `rule`, `requests`, `insights`, `logs`],
    _ = [`overview`, `logs`, `approvals`, `rules`, `roster`, `analytics`, `fieldteam`, `devices`, `settings`],
    v = [`overview`, `logs`, `roster`, `approvals`, `rules`, `fieldteam`, `insights`];

function y() {
    let e = a(`attendance.v2`),
        {
            role: t
        } = r(),
        {
            user: y
        } = i(),
        b = n(),
        {
            tab: x,
            uu: S,
            sub: C,
            geofence: w,
            rule: T
        } = d.useSearch(),
        {
            data: E,
            isLoading: D,
            error: O
        } = f(S);
    u([`attendance`]);
    let k = l(`attendance`).status;
    if (!e) return k === `loading` ? (0, h.jsx)(c, {}) : k === `open` ? (window.location.href = `/legacy/attendance`, null) : (0, h.jsx)(p, {
        feature: `attendance`,
        preview: (0, h.jsx)(c, {}),
        children: null
    });
    if (D) return (0, h.jsx)(c, {});
    if (O || !E) return (0, h.jsxs)(`div`, {
        className: `flex flex-col items-center justify-center h-64 gap-2 text-center`,
        children: [(0, h.jsx)(`p`, {
            className: `text-sm font-semibold text-[var(--danger)]`,
            children: `Failed to load attendance data.`
        }), (0, h.jsx)(`p`, {
            className: `text-xs text-[var(--ink-muted)]`,
            children: O instanceof Error ? O.message : `Unknown error`
        })]
    });
    let A = t === `ceo` ? `admin` : t;
    A === `admin` && !y ? .isAttendanceAdmin && (A = `employee`);
    let j;
    return j = A === `admin` ? (0, h.jsx)(m, {
        shell: E,
        tab: _.includes(x) ? x : `overview`,
        onTabChange: e => void b({
            to: `/attendance`,
            search: t => ({ ...t,
                tab: e,
                sub: void 0
            })
        }),
        sub: C,
        onSubChange: e => void b({
            to: `/attendance`,
            search: t => ({ ...t,
                tab: x,
                sub: e
            })
        }),
        geofence: w,
        rule: T,
        onDeepLinkConsumed: () => void b({
            to: `/attendance`,
            search: e => ({ ...e,
                tab: x,
                geofence: void 0,
                rule: void 0
            }),
            replace: !0
        })
    }) : y ? .actualRole === `partner` ? (0, h.jsxs)(`div`, {
        className: `flex flex-col items-center justify-center h-64 gap-2 text-center`,
        children: [(0, h.jsx)(`p`, {
            className: `text-sm font-semibold`,
            children: `There's no attendance of your own here`
        }), (0, h.jsxs)(`p`, {
            className: `text-xs text-[var(--ink-muted)]`,
            children: [`You're signed in as a partner, not as an employee of this company.`, !y.isAttendanceAdmin && ` Your partner access doesn't include managing its attendance.`]
        })]
    }) : A === `manager` ? (0, h.jsx)(o, {
        shell: E,
        tab: v.includes(x) ? x : `overview`,
        onTabChange: e => void b({
            to: `/attendance`,
            search: t => ({ ...t,
                tab: e
            })
        })
    }) : (0, h.jsx)(s, {
        shell: E,
        tab: g.includes(x) ? x : `hub`,
        onTabChange: e => void b({
            to: `/attendance`,
            search: t => ({ ...t,
                tab: e,
                sub: void 0
            })
        }),
        uu: S,
        sub: C,
        onSubChange: e => void b({
            to: `/attendance`,
            search: t => ({ ...t,
                tab: x,
                sub: e
            })
        })
    }), (0, h.jsx)(`div`, {
        id: `view-attendance2`,
        className: `view active`,
        children: j
    })
}
export {
    y as component
};