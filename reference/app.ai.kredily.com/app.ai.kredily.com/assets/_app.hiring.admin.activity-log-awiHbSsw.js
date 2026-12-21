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
    o as r
} from "./constants-DGegSzAF.js";
import {
    a as i
} from "./atoms-DRm8jihV.js";
var a = e(t(), 1),
    o = n(),
    s = e => e.replace(/_/g, ` `);

function c(e) {
    if (!e) return ``;
    let t = new Date(e).getTime(),
        n = Math.max(0, Math.round((Date.now() - t) / 1e3));
    if (n < 60) return `just now`;
    let r = Math.round(n / 60);
    if (r < 60) return `${r}m ago`;
    let i = Math.round(r / 60);
    return i < 24 ? `${i}h ago` : `${Math.round(i/24)}d ago`
}
var l = e => e.actorName ? ? (e.actorEmployeeId ? `Employee #${e.actorEmployeeId}` : `System`),
    u = e => {
        let t = e.entityLabel ? ? s(e.entityType);
        return e.toValue ? `${t} → ${s(e.toValue)}` : t
    };

function d() {
    let {
        data: e
    } = r(200), [t, n] = (0, a.useState)(``), d = e ? ? [], f = (0, a.useMemo)(() => [...new Set(d.map(e => e.verb))], [d]), p = t ? d.filter(e => e.verb === t) : d;
    return (0, o.jsxs)(`div`, {
        className: `atsx-body`,
        children: [(0, o.jsxs)(`div`, {
            className: `atsx-card`,
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 10,
                flexWrap: `wrap`
            },
            children: [(0, o.jsxs)(`div`, {
                className: `atsx-card-t`,
                style: {
                    marginRight: `auto`
                },
                children: [`Activity Log `, (0, o.jsxs)(`small`, {
                    children: [d.length, ` activities recorded`]
                })]
            }), (0, o.jsxs)(`select`, {
                className: `atsx-sel`,
                value: t,
                onChange: e => n(e.target.value),
                "aria-label": `Filter by type`,
                children: [(0, o.jsx)(`option`, {
                    value: ``,
                    children: `All Types`
                }), f.map(e => (0, o.jsx)(`option`, {
                    value: e,
                    children: s(e)
                }, e))]
            })]
        }), (0, o.jsx)(`div`, {
            className: `atsx-card`,
            children: p.length === 0 ? (0, o.jsx)(`div`, {
                style: {
                    color: `var(--ink-muted)`,
                    padding: `20px 4px`
                },
                children: `No activity recorded yet.`
            }) : p.map(e => (0, o.jsxs)(`div`, {
                className: `atsx-feed-item`,
                children: [(0, o.jsx)(`div`, {
                    style: {
                        flex: 1
                    },
                    children: (0, o.jsxs)(`div`, {
                        className: `atsx-feed-tt`,
                        children: [(0, o.jsx)(`b`, {
                            children: l(e)
                        }), ` `, (0, o.jsx)(i, {
                            children: s(e.verb)
                        }), ` `, u(e)]
                    })
                }), (0, o.jsx)(`span`, {
                    className: `atsx-feed-tm`,
                    children: c(e.createdAt)
                })]
            }, e.id))
        })]
    })
}
var f = () => (0, o.jsx)(d, {});
export {
    f as component
};