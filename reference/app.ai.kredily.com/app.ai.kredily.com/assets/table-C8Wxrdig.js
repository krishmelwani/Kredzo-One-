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
} from "./react-dom-rMUovVdx.js";
import {
    n as i
} from "./OrgLocaleProvider-DNA7X0rP.js";
var a = e(t(), 1),
    o = e(r(), 1),
    s = n();

function c({
    label: e,
    col: t,
    sort: n,
    onSort: r,
    className: i,
    style: a
}) {
    let o = n.col === t;
    return (0, s.jsx)(`th`, {
        className: `std-sort${o?` on`:``}${i?` ${i}`:``}`,
        style: a,
        children: (0, s.jsx)(`span`, {
            className: `std-th-inner`,
            children: (0, s.jsxs)(`span`, {
                className: `std-th-lbl`,
                onClick: () => r(t),
                children: [e, (0, s.jsx)(`span`, {
                    className: `std-sind`,
                    children: o ? n.dir === 1 ? `▲` : `▼` : `⇅`
                })]
            })
        })
    })
}

function l({
    label: e,
    className: t,
    style: n
}) {
    return (0, s.jsx)(`th`, {
        className: t,
        style: n,
        children: (0, s.jsx)(`span`, {
            className: `std-th-inner`,
            children: (0, s.jsx)(`span`, {
                children: e
            })
        })
    })
}

function u({
    label: e,
    col: t,
    sort: n,
    onSort: r,
    onFunnel: i,
    filtered: a,
    sortable: o = !0
}) {
    let c = o && n.col === t;
    return (0, s.jsx)(`th`, {
        className: `${o?`std-sort`:``} ${c?`on`:``}`.trim(),
        children: (0, s.jsxs)(`span`, {
            className: `std-th-inner`,
            children: [o && r ? (0, s.jsxs)(`span`, {
                className: `std-th-lbl`,
                onClick: () => r(t),
                children: [e, (0, s.jsx)(`span`, {
                    className: `std-sind`,
                    children: c ? n.dir === 1 ? `▲` : `▼` : `⇅`
                })]
            }) : (0, s.jsx)(`span`, {
                children: e
            }), i ? (0, s.jsx)(`button`, {
                type: `button`,
                className: `std-funnel ${a?`on`:``}`.trim(),
                title: `Filter ${e}`,
                "aria-label": `Filter ${e}`,
                onClick: e => {
                    e.stopPropagation(), i(t, e)
                },
                children: `▾`
            }) : null]
        })
    })
}
var d = e => typeof e == `string` ? e : e.value,
    f = e => typeof e == `string` ? e : e.label;

function p({
    anchor: e,
    values: t,
    current: n,
    onApply: r,
    onClose: i
}) {
    let [c, l] = (0, a.useState)(() => new Set(n)), u = (0, a.useRef)(null);
    return (0, a.useEffect)(() => {
        let e = e => {
                u.current && !u.current.contains(e.target) && i()
            },
            t = setTimeout(() => document.addEventListener(`click`, e), 0);
        return () => {
            clearTimeout(t), document.removeEventListener(`click`, e)
        }
    }, [i]), (0, o.createPortal)((0, s.jsxs)(`div`, {
        ref: u,
        className: `std-funpop`,
        style: {
            top: e.y,
            left: e.x
        },
        children: [t.map(e => {
            let t = d(e);
            return (0, s.jsxs)(`label`, {
                className: `std-funpop-item`,
                children: [(0, s.jsx)(`input`, {
                    type: `checkbox`,
                    checked: c.has(t),
                    onChange: () => l(e => {
                        let n = new Set(e);
                        return n.has(t) ? n.delete(t) : n.add(t), n
                    })
                }), f(e)]
            }, t)
        }), (0, s.jsxs)(`div`, {
            className: `std-funpop-foot`,
            children: [(0, s.jsx)(`button`, {
                type: `button`,
                className: `btn bs bxs`,
                onClick: () => l(new Set),
                children: `Clear`
            }), (0, s.jsx)(`button`, {
                type: `button`,
                className: `btn bp bxs`,
                onClick: () => {
                    r([...c]), i()
                },
                children: `Apply`
            })]
        })]
    }), document.body)
}

function m({
    anchor: e,
    columns: t,
    onPick: n,
    onClose: r
}) {
    let i = (0, a.useRef)(null);
    return (0, a.useEffect)(() => {
        let e = e => {
                i.current && !i.current.contains(e.target) && r()
            },
            t = setTimeout(() => document.addEventListener(`click`, e), 0);
        return () => {
            clearTimeout(t), document.removeEventListener(`click`, e)
        }
    }, [r]), (0, o.createPortal)((0, s.jsx)(`div`, {
        ref: i,
        className: `std-funpop`,
        style: {
            top: e.y,
            left: e.x,
            position: `fixed`
        },
        children: t.map(({
            key: e,
            label: t
        }) => (0, s.jsx)(`button`, {
            type: `button`,
            className: `std-funpop-item`,
            style: {
                display: `block`,
                width: `100%`,
                textAlign: `left`,
                background: `none`,
                border: 0,
                cursor: `pointer`
            },
            onClick: t => {
                r(), n(e, t)
            },
            children: t
        }, e))
    }), document.body)
}

function h(e) {
    let t = e.currentTarget.getBoundingClientRect();
    return {
        x: Math.max(12, Math.min(t.left, window.innerWidth - 292)),
        y: t.bottom + 6
    }
}

function g(e, t) {
    if (t <= 7) return Array.from({
        length: t
    }, (e, t) => t + 1);
    let n = [1],
        r = Math.max(2, e - 1),
        i = Math.min(t - 1, e + 1);
    r > 2 && n.push(`…`);
    for (let e = r; e <= i; e++) n.push(e);
    return i < t - 1 && n.push(`…`), n.push(t), n
}

function _({
    total: e,
    page: t,
    pageSize: n,
    onPage: r,
    onPageSize: a
}) {
    let {
        formatNumber: o
    } = i(), c = Math.max(1, Math.ceil(e / n)), l = (t - 1) * n, u = Math.min(e, l + n);
    return (0, s.jsx)(`div`, {
        className: `pgr-wrap`,
        children: (0, s.jsxs)(`div`, {
            className: `pgr`,
            children: [(0, s.jsxs)(`div`, {
                className: `pgr-info`,
                children: [(0, s.jsxs)(`b`, {
                    children: [e ? l + 1 : 0, `–`, u]
                }), ` of `, (0, s.jsx)(`b`, {
                    children: o(e, 0)
                })]
            }), (0, s.jsxs)(`div`, {
                className: `pgr-ctrls`,
                children: [(0, s.jsx)(`button`, {
                    type: `button`,
                    className: `pgr-btn pgr-arrow`,
                    disabled: t <= 1,
                    onClick: () => r(1),
                    "aria-label": `First page`,
                    children: `«`
                }), (0, s.jsx)(`button`, {
                    type: `button`,
                    className: `pgr-btn pgr-arrow`,
                    disabled: t <= 1,
                    onClick: () => r(t - 1),
                    "aria-label": `Previous page`,
                    children: `‹`
                }), g(t, c).map((e, n) => e === `…` ? (0, s.jsx)(`span`, {
                    className: `pgr-gap`,
                    children: `…`
                }, `gap-${n}`) : (0, s.jsx)(`button`, {
                    type: `button`,
                    className: `pgr-num${e===t?` on`:``}`,
                    onClick: () => r(e),
                    children: e
                }, e)), (0, s.jsx)(`button`, {
                    type: `button`,
                    className: `pgr-btn pgr-arrow`,
                    disabled: t >= c,
                    onClick: () => r(t + 1),
                    "aria-label": `Next page`,
                    children: `›`
                }), (0, s.jsx)(`button`, {
                    type: `button`,
                    className: `pgr-btn pgr-arrow`,
                    disabled: t >= c,
                    onClick: () => r(c),
                    "aria-label": `Last page`,
                    children: `»`
                })]
            }), (0, s.jsxs)(`select`, {
                className: `pgr-size f-input f-select`,
                value: n,
                onChange: e => a(+e.target.value),
                children: [(0, s.jsx)(`option`, {
                    value: 10,
                    children: `10 / page`
                }), (0, s.jsx)(`option`, {
                    value: 25,
                    children: `25 / page`
                }), (0, s.jsx)(`option`, {
                    value: 50,
                    children: `50 / page`
                })]
            })]
        })
    })
}

function v(e, t) {
    let [n, r] = (0, a.useState)(``), [i, o] = (0, a.useState)({
        col: null,
        dir: 1
    }), [s, c] = (0, a.useState)(1), [l, u] = (0, a.useState)(t.pageSize ? ? 10), d = (0, a.useMemo)(() => {
        let r = n.trim().toLowerCase(),
            a = r ? e.filter(e => t.search(e, r)) : e.slice();
        if (i.col && t.sortVals[i.col]) {
            let e = t.sortVals[i.col];
            a = a.slice().sort((t, n) => {
                let r = e(t),
                    a = e(n);
                return (r < a ? -1 : +(r > a)) * i.dir
            })
        }
        return a
    }, [e, n, i, t]);
    return {
        q: n,
        setQ: e => {
            r(e), c(1)
        },
        sort: i,
        onSort: e => o(t => t.col === e ? {
            col: e,
            dir: t.dir * -1
        } : {
            col: e,
            dir: 1
        }),
        page: s,
        setPage: c,
        pageSize: l,
        setPageSize: e => {
            u(e), c(1)
        },
        filtered: d,
        pageRows: d.slice((s - 1) * l, s * l)
    }
}

function y({
    value: e,
    onChange: t,
    placeholder: n
}) {
    return (0, s.jsxs)(`div`, {
        className: `srch`,
        children: [(0, s.jsxs)(`svg`, {
            viewBox: `0 0 16 16`,
            fill: `none`,
            stroke: `currentColor`,
            strokeWidth: `2`,
            children: [(0, s.jsx)(`circle`, {
                cx: `6.5`,
                cy: `6.5`,
                r: `5`
            }), (0, s.jsx)(`path`, {
                d: `M11 11l3 3`
            })]
        }), (0, s.jsx)(`input`, {
            type: `text`,
            placeholder: n,
            value: e,
            onChange: e => t(e.target.value)
        })]
    })
}
export {
    l as a, h as c, _ as i, v as l, p as n, y as o, u as r, c as s, m as t
};