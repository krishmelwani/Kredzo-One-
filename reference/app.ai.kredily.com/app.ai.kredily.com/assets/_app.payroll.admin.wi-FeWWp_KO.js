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
} from "./useNavigate-BdPvFcYt.js";
import {
    n as i
} from "./Toast-3fL0CG5X.js";
import "./ui-DNbO7hJK.js";
import {
    a
} from "./flags-cTElMGO7.js";
import "./flags-NQsAO1qb.js";
import {
    At as o,
    Bt as s,
    Ct as c,
    Et as l,
    Gt as u,
    St as d,
    Tt as f,
    qt as p,
    wt as m
} from "./index-BxvwRR6o.js";
import {
    t as h
} from "./WiL2Drill-CcWbWbBS.js";
var g = e(t(), 1),
    _ = n(),
    v = [`cost`, `headcount`],
    y = {
        cost: {
            q: `What is driving payroll cost?`,
            chart: `cost`,
            narr: ``,
            stats: [],
            follow: [],
            followText: []
        },
        headcount: {
            q: `How is cost tracking against headcount?`,
            chart: `cost`,
            narr: ``,
            stats: [],
            follow: [],
            followText: []
        }
    };

function b() {
    let {
        data: e,
        isLoading: t,
        isError: n
    } = m(`payroll`), r = p(), {
        toast: a
    } = i(), b = f(`payroll`), [x, S] = (0, g.useState)(null), [C, w] = (0, g.useState)(`normal`), T = e => {
        let t = e.trim();
        t && (S({
            q: t,
            chart: `cost`,
            narr: `Reading your payroll cost signals across departments…`,
            stats: [],
            follow: [],
            followText: []
        }), b.mutate({
            question: t,
            mode: C
        }, {
            onSuccess: e => S(e),
            onError: () => S({
                q: t,
                chart: `cost`,
                narr: `The Copilot is temporarily unavailable — the cost analytics below remain accurate.`,
                stats: [],
                follow: [],
                followText: []
            })
        }))
    }, E = e => T(y[e] ? .q ? ? e), D = () => S(null);
    if (t) return (0, _.jsx)(`div`, {
        id: `view-wi`,
        className: `view active`,
        children: (0, _.jsx)(`div`, {
            className: `wi-foot-note`,
            style: {
                marginTop: 60
            },
            children: `Loading payroll intelligence…`
        })
    });
    if (n || !e) return (0, _.jsx)(`div`, {
        id: `view-wi`,
        className: `view active`,
        children: (0, _.jsxs)(`div`, {
            className: `wi-card`,
            style: {
                marginTop: 24,
                padding: 24
            },
            children: [(0, _.jsx)(`h3`, {
                children: `Payroll intelligence is restricted`
            }), (0, _.jsx)(`p`, {
                className: `wi-foot-note`,
                style: {
                    marginTop: 8
                },
                children: `Cost analytics is available to finance and admin roles. If you believe you should have access, contact your administrator.`
            })]
        })
    });
    let O = c(e),
        k = d(e),
        A = u(s, k),
        j = O.ctc.length > 0,
        M = `${e.company.name} · ${e.company.totalPeople.toLocaleString()} on payroll`,
        N = x != null,
        P = x ? ? y.cost;
    return (0, _.jsxs)(`div`, {
        id: `view-wi`,
        className: `view active`,
        children: [(0, _.jsxs)(`div`, {
            className: `wi-copilot${N?` has-answer`:``}`,
            children: [(0, _.jsx)(o, {
                suggest: v,
                answers: y,
                onAskText: T,
                onPick: E,
                busy: b.isPending,
                mode: C,
                onMode: w,
                compact: N,
                onBack: N ? D : void 0
            }), N && (0, _.jsx)(l, {
                answer: P,
                answers: y,
                series: O,
                scope: A,
                isNight: r,
                scopeSuffix: ``,
                onPick: E,
                onAsk: T,
                onExport: () => a({
                    variant: `info`,
                    title: `Exporting payroll report…`
                }),
                onRetention: () => void 0,
                onRow: () => void 0,
                loading: b.isPending
            })]
        }), j ? (0, _.jsx)(h, {
            theme: `cost`,
            embedded: !0,
            scopeText: M,
            isNight: r,
            onBack: () => void 0,
            onExport: () => a({
                variant: `info`,
                title: `Exporting payroll report…`
            }),
            onRow: () => void 0,
            series: O,
            live: k
        }) : (0, _.jsxs)(`div`, {
            className: `wi-card`,
            style: {
                marginTop: 16,
                padding: 24
            },
            children: [(0, _.jsx)(`h3`, {
                children: `Cost analytics is still collecting`
            }), (0, _.jsx)(`p`, {
                className: `wi-foot-note`,
                style: {
                    marginTop: 8
                },
                children: `We’re assembling this company’s payroll cost trends. Check back once a pay cycle has run.`
            })]
        })]
    })
}

function x() {
    return a(`wi.v2`) ? (0, _.jsx)(b, {}) : (0, _.jsx)(r, {
        to: `/payroll/admin/hub`
    })
}
export {
    x as component
};