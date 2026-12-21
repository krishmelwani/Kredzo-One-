import {
    t as e
} from "./jsx-runtime-BqYSgJeI.js";
import {
    n as t
} from "./OrgLocaleProvider-DNA7X0rP.js";
import {
    D as n,
    E as r
} from "./constants-DGegSzAF.js";
import {
    u as i
} from "./atoms-DRm8jihV.js";
var a = e(),
    o = [`Resume auto-parse on apply`, `Kai scoring on new candidates`, `Kai Auto-Pilot shortlists`, `Smart natural-language search`, `Feedback synthesis`],
    s = (e, t) => e == null ? `—` : t(e / 1e3, 1);

function c() {
    let {
        formatNumber: e
    } = t(), c = t => s(t, e), l = n(), u = r({
        range: 30
    }), d = l.data, f = u.data, p = l.isSuccess && d != null, m = d ? .balance_milli ? ? (d ? (d.sub_pool_milli ? ? 0) + (d.reserve_milli ? ? 0) + (d.topup_pool_milli ? ? 0) : void 0), h = d ? (d.sub_used_milli ? ? 0) + (d.reserve_used_milli ? ? 0) + (d.topup_used_milli ? ? 0) : void 0, g = f ? .by_module ? ? [], _ = g.find(e => e.module === `hiring`);
    return (0, a.jsxs)(`div`, {
        className: `atsx-body`,
        children: [(0, a.jsxs)(`div`, {
            className: `atsx-card`,
            children: [(0, a.jsxs)(`div`, {
                className: `atsx-card-h`,
                children: [(0, a.jsxs)(`div`, {
                    className: `atsx-card-t`,
                    children: [`AI Hub `, (0, a.jsx)(`small`, {
                        children: `Kai credits & usage across hiring`
                    })]
                }), p && d ? .plan ? (0, a.jsxs)(`span`, {
                    className: `atsx-chip`,
                    style: {
                        marginLeft: `auto`
                    },
                    children: [d.plan, ` plan`]
                }) : null]
            }), p ? (0, a.jsxs)(a.Fragment, {
                children: [(0, a.jsxs)(`div`, {
                    className: `atsx-kpis`,
                    style: {
                        gridTemplateColumns: `repeat(4,1fr)`
                    },
                    children: [(0, a.jsx)(i, {
                        ic: `✦`,
                        val: c(m),
                        lbl: `Credits available`
                    }), (0, a.jsx)(i, {
                        ic: `📉`,
                        val: c(h),
                        lbl: `Used this cycle`
                    }), (0, a.jsx)(i, {
                        ic: `🧠`,
                        val: c(_ ? .credits_milli ? ? 0),
                        lbl: `Hiring usage · 30d`
                    }), (0, a.jsx)(i, {
                        ic: `⚡`,
                        val: String(_ ? .calls ? ? 0),
                        lbl: `Hiring AI calls · 30d`
                    })]
                }), d ? .cycle_end ? (0, a.jsxs)(`div`, {
                    style: {
                        fontSize: 11.5,
                        color: `var(--ink-muted)`,
                        marginTop: 8
                    },
                    children: [`Cycle `, d.cycle_start ? ? `—`, ` → `, d.cycle_end, `. Credits are shared across your workspace; hiring is one consumer.`]
                }) : null]
            }) : (0, a.jsxs)(`div`, {
                className: `atsx-ai`,
                style: {
                    marginTop: 4
                },
                children: [(0, a.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 10,
                        marginBottom: 6,
                        flexWrap: `wrap`
                    },
                    children: [(0, a.jsx)(`span`, {
                        className: `atsx-ai-tag`,
                        children: `✦ Kai`
                    }), (0, a.jsx)(`span`, {
                        style: {
                            fontSize: 11,
                            color: `var(--ink-muted)`
                        },
                        children: `metered platform-wide`
                    })]
                }), (0, a.jsx)(`div`, {
                    style: {
                        fontSize: 13,
                        color: `var(--ink)`,
                        lineHeight: 1.55
                    },
                    children: `Kai-powered hiring features are metered by credits shared across your workspace. Credit balance, per-feature usage, and top-ups will appear here once your Kai / AI plan is connected. This ATS is wired for it — activation is a workspace-level switch, no per-tenant setup.`
                })]
            })]
        }), p && g.length > 0 ? (0, a.jsxs)(`div`, {
            className: `atsx-card`,
            children: [(0, a.jsx)(`div`, {
                className: `atsx-card-h`,
                children: (0, a.jsxs)(`div`, {
                    className: `atsx-card-t`,
                    children: [`Usage by module `, (0, a.jsx)(`small`, {
                        children: `last 30 days`
                    })]
                })
            }), g.map(e => (0, a.jsxs)(`div`, {
                className: `atsx-set-row`,
                children: [(0, a.jsx)(`div`, {
                    className: `atsx-set-lbl`,
                    children: e.module_name ? ? e.module
                }), (0, a.jsxs)(`span`, {
                    style: {
                        marginLeft: `auto`,
                        fontSize: 12.5,
                        color: `var(--ink-muted)`
                    },
                    children: [e.calls, ` calls · `, (0, a.jsx)(`b`, {
                        children: c(e.credits_milli)
                    }), ` credits`]
                })]
            }, e.module))]
        }) : null, (0, a.jsxs)(`div`, {
            className: `atsx-card`,
            children: [(0, a.jsx)(`div`, {
                className: `atsx-card-h`,
                children: (0, a.jsxs)(`div`, {
                    className: `atsx-card-t`,
                    children: [`AI features`, ` `, (0, a.jsx)(`small`, {
                        children: p ? `live on this workspace` : `activate with your Kai plan`
                    })]
                })
            }), o.map(e => (0, a.jsxs)(`div`, {
                className: `atsx-set-row`,
                children: [(0, a.jsx)(`div`, {
                    className: `atsx-set-lbl`,
                    children: e
                }), (0, a.jsx)(`span`, {
                    className: `atsx-chip`,
                    style: {
                        marginLeft: `auto`
                    },
                    children: p ? `✦ Active` : `Awaiting Kai`
                })]
            }, e))]
        })]
    })
}
var l = () => (0, a.jsx)(c, {});
export {
    l as component
};