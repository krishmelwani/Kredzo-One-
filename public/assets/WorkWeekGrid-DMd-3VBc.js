import {
    t as e
} from "./jsx-runtime-BqYSgJeI.js";
var t = [`Mon`, `Tue`, `Wed`, `Thu`, `Fri`, `Sat`, `Sun`],
    n = {
        2: `wk`,
        1: `hd`,
        0: `off`
    },
    r = {
        2: `1`,
        1: `0`,
        0: `2`
    },
    i = e => e.map(e => e.split(``).map(e => e === `w` ? `2` : e === `o` ? `0` : `1`)),
    a = [{
        key: `sat_sun`,
        name: `Saturday & Sunday off`,
        desc: `5-day week — weekly off on Saturday and Sunday.`,
        rows: [`wwwwwoo`, `wwwwwoo`, `wwwwwoo`, `wwwwwoo`, `wwwwwoo`]
    }, {
        key: `sun`,
        name: `Sunday off`,
        desc: `6-day week — weekly off on Sunday only.`,
        rows: [`wwwwwwo`, `wwwwwwo`, `wwwwwwo`, `wwwwwwo`, `wwwwwwo`]
    }, {
        key: `even_sat`,
        name: `2nd & 4th Saturday off`,
        desc: `2nd and 4th Saturday off, plus every Sunday.`,
        rows: [`wwwwwwo`, `wwwwwoo`, `wwwwwwo`, `wwwwwoo`, `wwwwwwo`]
    }, {
        key: `odd_sat`,
        name: `1st, 3rd & 5th Saturday off`,
        desc: `1st, 3rd and 5th Saturday off, plus every Sunday.`,
        rows: [`wwwwwoo`, `wwwwwwo`, `wwwwwoo`, `wwwwwwo`, `wwwwwoo`]
    }, {
        key: `sat_half`,
        name: `Saturday half-day`,
        desc: `Every Saturday a half day, weekly off on Sunday.`,
        rows: [`wwwwwho`, `wwwwwho`, `wwwwwho`, `wwwwwho`, `wwwwwho`]
    }, {
        key: `all`,
        name: `All days working`,
        desc: `7-day week — no weekly off (rotational shifts).`,
        rows: [`wwwwwww`, `wwwwwww`, `wwwwwww`, `wwwwwww`, `wwwwwww`]
    }],
    o = e();

function s({
    grid: e,
    editable: r,
    onCycle: i
}) {
    return (0, o.jsxs)(`table`, {
        className: `ww-grid no-std`,
        children: [(0, o.jsx)(`thead`, {
            children: (0, o.jsxs)(`tr`, {
                children: [(0, o.jsx)(`th`, {
                    children: `Week`
                }), t.map(e => (0, o.jsx)(`th`, {
                    children: e
                }, e))]
            })
        }), (0, o.jsx)(`tbody`, {
            children: e.map((e, t) => (0, o.jsxs)(`tr`, {
                children: [(0, o.jsx)(`td`, {
                    children: t + 1
                }), e.map((e, a) => (0, o.jsx)(`td`, {
                    children: (0, o.jsx)(`span`, {
                        className: `set-c ${n[e]}`,
                        style: r ? void 0 : {
                            cursor: `default`
                        },
                        onClick: () => r && i(t, a)
                    })
                }, a))]
            }, t))
        })]
    })
}

function c({
    row: e
}) {
    return (0, o.jsx)(`span`, {
        className: `ww-preset-mini`,
        children: e.split(``).map((e, t) => (0, o.jsx)(`i`, {
            style: {
                background: e === `w` ? `#22c55e` : e === `o` ? `#ef4444` : `#eab308`
            }
        }, t))
    })
}
export {
    i as a, a as i, c as n, r, s as t
};