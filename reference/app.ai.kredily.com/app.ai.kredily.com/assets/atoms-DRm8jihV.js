import {
    t as e
} from "./jsx-runtime-BqYSgJeI.js";
import {
    a as t
} from "./constants-DGegSzAF.js";
var n = e();

function r(e) {
    return (e || `?`).trim().split(/\s+/).map(e => e[0]).slice(0, 2).join(``).toUpperCase()
}

function i(e) {
    return e >= 80 ? `#0d8a63` : e >= 60 ? `#2563c9` : e >= 40 ? `#b4690e` : `#c23030`
}

function a({
    name: e,
    style: t
}) {
    return (0, n.jsx)(`span`, {
        className: `atsx-av`,
        style: t,
        children: r(e)
    })
}

function o({
    name: e,
    sub: t
}) {
    return (0, n.jsxs)(`span`, {
        className: `atsx-name`,
        children: [(0, n.jsx)(a, {
            name: e
        }), (0, n.jsxs)(`span`, {
            children: [(0, n.jsx)(`b`, {
                children: e
            }), t ? (0, n.jsx)(`small`, {
                children: t
            }) : null]
        })]
    })
}

function s({
    pct: e
}) {
    if (e == null) return (0, n.jsx)(`span`, {
        style: {
            color: `var(--ink-subtle)`,
            fontSize: 12
        },
        children: `—`
    });
    let t = i(e);
    return (0, n.jsxs)(`span`, {
        className: `atsx-score`,
        title: `AI fit score ${e}%`,
        "aria-label": `AI fit score ${e} percent`,
        children: [(0, n.jsx)(`span`, {
            className: `atsx-score-tk`,
            children: (0, n.jsx)(`span`, {
                className: `atsx-score-fl`,
                style: {
                    width: `${e}%`,
                    background: t
                }
            })
        }), (0, n.jsxs)(`b`, {
            style: {
                color: t
            },
            children: [e, `%`]
        })]
    })
}

function c({
    stage: e
}) {
    let r = t[e] ? ? {
        l: e,
        c: `#64748b`
    };
    return (0, n.jsx)(`span`, {
        className: `atsx-st`,
        style: {
            background: `${r.c}22`,
            color: r.c
        },
        children: r.l
    })
}

function l({
    cls: e,
    children: t
}) {
    return (0, n.jsx)(`span`, {
        className: `atsx-st ${e}`,
        children: t
    })
}
var u = [`hired`, `rejected`, `offer_accepted`, `withdrawn`];

function d(e, t) {
    return e > 14 && !u.includes(t)
}

function f({
    days: e,
    stage: r
}) {
    let i = d(e, r),
        a = t[r] ? ? {
            l: r,
            c: `#64748b`
        };
    return (0, n.jsxs)(`span`, {
        className: `atsx-age${i?` stale`:``}`,
        title: `${e} days in ${a.l}`,
        children: [i ? `⚠ ` : ``, e, `d`]
    })
}
var p = {
    accent: `v-brand`,
    brand: `v-brand`,
    blue: `v-blue`,
    green: `v-green`,
    amber: `v-amber`,
    red: `v-red`,
    violet: `v-violet`,
    teal: `v-blue`,
    ink: ``
};

function m(e, t) {
    let n = t;
    return n && p[n] !== void 0 && (n = p[n]), n || ([`✅`, `✓`, `📈`, `🎯`, `💰`].includes(e) ? n = `v-green` : [`⏳`, `🚫`, `🔁`, `🟡`, `🔴`, `💲`].includes(e) ? n = `v-amber` : [`📋`, `🔗`, `⭐`, `📨`, `⚡`, `🧩`].includes(e) ? n = `v-brand` : [`👥`, `👤`, `📅`, `🗓️`, `⏱️`, `🌐`, `👁️`, `📝`, `🗣️`, `🔤`].includes(e) && (n = `v-blue`)), n || ``
}

function h({
    ic: e,
    val: t,
    lbl: r,
    tone: i,
    onClick: a,
    title: o
}) {
    let s = m(e, i);
    return (0, n.jsxs)(`div`, {
        className: `atsx-kpi`,
        onClick: a,
        title: o,
        role: a ? `button` : void 0,
        tabIndex: a ? 0 : void 0,
        onKeyDown: a ? e => {
            (e.key === `Enter` || e.key === ` `) && (e.preventDefault(), a())
        } : void 0,
        style: a ? {
            cursor: `pointer`
        } : void 0,
        children: [(0, n.jsx)(`div`, {
            className: `atsx-kpi-ic`,
            children: e
        }), (0, n.jsx)(`div`, {
            className: `atsx-kpi-val${s?` ${s}`:``}`,
            children: t
        }), (0, n.jsx)(`div`, {
            className: `atsx-kpi-lbl`,
            children: r
        })]
    })
}

function g({
    label: e,
    pct: t,
    val: r,
    color: i,
    labelNode: a
}) {
    return (0, n.jsxs)(`div`, {
        className: `atsx-bar`,
        children: [(0, n.jsx)(`div`, {
            className: `atsx-bar-lbl`,
            children: a ? ? e
        }), (0, n.jsx)(`div`, {
            className: `atsx-bar-tk`,
            children: (0, n.jsx)(`div`, {
                className: `atsx-bar-fl`,
                style: {
                    width: `${t}%`,
                    ...i ? {
                        background: i
                    } : {}
                }
            })
        }), (0, n.jsx)(`div`, {
            className: `atsx-bar-vl`,
            children: r
        })]
    })
}

function _({
    stage: e,
    count: r,
    max: i,
    conv: a
}) {
    let o = Math.max(6, Math.round(r / (i || 1) * 100)),
        s = t[e] ? ? {
            l: e,
            c: `#5b5bff`
        };
    return (0, n.jsxs)(`div`, {
        className: `atsx-fnl`,
        children: [(0, n.jsx)(`div`, {
            className: `atsx-fnl-lbl`,
            children: s.l
        }), (0, n.jsx)(`div`, {
            className: `atsx-fnl-tk`,
            children: (0, n.jsx)(`div`, {
                className: `atsx-fnl-fl`,
                style: {
                    width: `${o}%`,
                    background: `linear-gradient(90deg,${s.c},${s.c}cc)`
                },
                children: r
            })
        }), (0, n.jsx)(`div`, {
            className: `atsx-fnl-cv`,
            children: a == null ? `` : `${a}%`
        })]
    })
}

function v({
    segs: e
}) {
    let t = e.reduce((e, t) => e + t.v, 0) || 1,
        r = 0;
    return (0, n.jsx)(`div`, {
        className: `atsx-donut`,
        style: {
            background: `conic-gradient(${e.map(e=>{let n=r/t*360;r+=e.v;let i=r/t*360;return`${e.color} ${n}deg ${i}deg`}).join(`,
            `)})`
        },
        children: (0, n.jsxs)(`div`, {
            className: `atsx-donut-hole`,
            children: [(0, n.jsx)(`div`, {
                className: `atsx-donut-val`,
                children: t
            }), (0, n.jsx)(`div`, {
                className: `atsx-donut-lbl`,
                children: `candidates`
            })]
        })
    })
}

function y({
    segs: e
}) {
    return (0, n.jsx)(`div`, {
        className: `atsx-legend`,
        children: e.map(e => (0, n.jsxs)(`div`, {
            className: `atsx-leg`,
            children: [(0, n.jsx)(`span`, {
                className: `atsx-leg-dot`,
                style: {
                    background: e.color
                }
            }), e.label, (0, n.jsx)(`b`, {
                children: e.v
            })]
        }, e.label))
    })
}

function b({
    avName: e,
    title: t,
    meta: r,
    right: i
}) {
    return (0, n.jsxs)(`div`, {
        className: `atsx-feed-item`,
        children: [e ? (0, n.jsx)(a, {
            name: e
        }) : null, (0, n.jsxs)(`div`, {
            style: {
                flex: 1
            },
            children: [(0, n.jsx)(`div`, {
                className: `atsx-feed-tt`,
                children: t
            }), r == null ? null : (0, n.jsx)(`div`, {
                className: `atsx-feed-tm`,
                children: r
            })]
        }), i]
    })
}

function x({
    children: e,
    style: t
}) {
    return (0, n.jsx)(`span`, {
        className: `atsx-chip`,
        style: t,
        children: e
    })
}

function S({
    children: e
}) {
    return (0, n.jsx)(`span`, {
        className: `atsx-ai-tag`,
        children: e
    })
}

function C({
    children: e = `Nothing here yet`
}) {
    return (0, n.jsx)(`div`, {
        className: `atsx-empty`,
        children: e
    })
}

function w({
    label: e,
    active: t,
    dir: r,
    onSort: i
}) {
    return (0, n.jsx)(`th`, {
        className: `std-sort${t?` on`:``}`,
        children: (0, n.jsx)(`span`, {
            className: `std-th-inner`,
            children: (0, n.jsxs)(`span`, {
                className: `std-th-lbl`,
                onClick: i,
                children: [e, (0, n.jsx)(`span`, {
                    className: `std-sind`,
                    children: t ? r > 0 ? `▲` : `▼` : `⇅`
                })]
            })
        })
    })
}

function T(e, t) {
    let n = parseFloat(e.replace(/[₹,\s%]/g, ``)),
        r = parseFloat(t.replace(/[₹,\s%]/g, ``));
    if (!Number.isNaN(n) && !Number.isNaN(r) && /\d/.test(e) && /\d/.test(t)) return n - r;
    let i = e.toLowerCase(),
        a = t.toLowerCase();
    return i < a ? -1 : +(i > a)
}

function E({
    children: e,
    style: t,
    onClick: r
}) {
    return (0, n.jsx)(`div`, {
        className: `atsx-set-row`,
        style: t,
        onClick: r,
        children: e
    })
}
export {
    w as _, x as a, i as b, b as c, y as d, o as f, l as g, c as h, g as i, _ as l, E as m, S as n, v as o, s as p, a as r, C as s, f as t, h as u, r as v, T as x, d as y
};