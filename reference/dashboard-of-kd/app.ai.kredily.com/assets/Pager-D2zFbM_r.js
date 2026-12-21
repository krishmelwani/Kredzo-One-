import {
    t as e
} from "./jsx-runtime-BqYSgJeI.js";
var t = e();

function n(e, t) {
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
var r = [25, 50, 100];

function i({
    total: e,
    page: i,
    pageSize: a,
    onPage: o,
    onPageSize: s
}) {
    let c = Math.max(1, Math.ceil(e / a)),
        l = Math.min((i - 1) * a, (c - 1) * a),
        u = Math.min(e, l + a);
    return (0, t.jsx)(`div`, {
        className: `pgr-wrap`,
        children: (0, t.jsxs)(`div`, {
            className: `pgr`,
            children: [(0, t.jsxs)(`div`, {
                className: `pgr-info`,
                children: [(0, t.jsxs)(`b`, {
                    children: [e ? l + 1 : 0, `–`, u]
                }), ` of `, (0, t.jsx)(`b`, {
                    children: e.toLocaleString(`en-IN`)
                })]
            }), (0, t.jsxs)(`div`, {
                className: `pgr-ctrls`,
                children: [(0, t.jsx)(`button`, {
                    type: `button`,
                    className: `pgr-btn pgr-arrow`,
                    disabled: i <= 1,
                    onClick: () => o(1),
                    "aria-label": `First page`,
                    children: `«`
                }), (0, t.jsx)(`button`, {
                    type: `button`,
                    className: `pgr-btn pgr-arrow`,
                    disabled: i <= 1,
                    onClick: () => o(i - 1),
                    "aria-label": `Previous page`,
                    children: `‹`
                }), n(i, c).map((e, n) => e === `…` ? (0, t.jsx)(`span`, {
                    className: `pgr-gap`,
                    children: `…`
                }, `gap-${n}`) : (0, t.jsx)(`button`, {
                    type: `button`,
                    className: `pgr-num${e===i?` on`:``}`,
                    onClick: () => o(e),
                    children: e
                }, e)), (0, t.jsx)(`button`, {
                    type: `button`,
                    className: `pgr-btn pgr-arrow`,
                    disabled: i >= c,
                    onClick: () => o(i + 1),
                    "aria-label": `Next page`,
                    children: `›`
                }), (0, t.jsx)(`button`, {
                    type: `button`,
                    className: `pgr-btn pgr-arrow`,
                    disabled: i >= c,
                    onClick: () => o(c),
                    "aria-label": `Last page`,
                    children: `»`
                })]
            }), s ? (0, t.jsx)(`select`, {
                className: `pgr-size f-input f-select`,
                "aria-label": `Rows per page`,
                value: a,
                onChange: e => {
                    s(Number(e.target.value)), o(1)
                },
                children: r.map(e => (0, t.jsxs)(`option`, {
                    value: e,
                    children: [e, ` / page`]
                }, e))
            }) : null]
        })
    })
}
export {
    i as t
};