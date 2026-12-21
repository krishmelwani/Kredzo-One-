import "./chunk-aKtaBQYM.js";
import {
    t as e
} from "./react-DxZHKUKd.js";
import {
    t
} from "./jsx-runtime-BqYSgJeI.js";
import {
    j as n
} from "./useAuth-DkEkuI-s.js";
import {
    a as r
} from "./flags-cTElMGO7.js";
import "./flags-NQsAO1qb.js";
import {
    at as i,
    li as a,
    ot as o,
    st as s
} from "./index-BxvwRR6o.js";
e();
var c = t(),
    l = [{
        n: `Riya Sharma`,
        d: `Software Engineer · EMP-1021`
    }, {
        n: `Arjun Mehta`,
        d: `Sales Lead · EMP-1034`
    }, {
        n: `Neha Iyer`,
        d: `Product Designer · EMP-1048`
    }];

function u() {
    return (0, c.jsxs)(`div`, {
        style: {
            padding: 24
        },
        children: [(0, c.jsx)(`div`, {
            style: {
                fontSize: 20,
                fontWeight: 800,
                marginBottom: 4
            },
            children: `ID Studio`
        }), (0, c.jsx)(`div`, {
            style: {
                fontSize: 13,
                color: `var(--ink-muted)`,
                marginBottom: 18
            },
            children: `Design employee ID cards once, roll them out to everyone, and print or download in bulk.`
        }), (0, c.jsx)(`div`, {
            style: {
                display: `flex`,
                gap: 14,
                flexWrap: `wrap`
            },
            children: l.map(e => (0, c.jsxs)(`div`, {
                style: {
                    width: 200,
                    border: `1px solid var(--edge)`,
                    borderRadius: 14,
                    background: `#fff`,
                    padding: 16
                },
                children: [(0, c.jsx)(`div`, {
                    style: {
                        width: 56,
                        height: 56,
                        borderRadius: 28,
                        background: `rgba(91,91,255,.10)`,
                        marginBottom: 10
                    }
                }), (0, c.jsx)(`div`, {
                    style: {
                        fontSize: 13,
                        fontWeight: 700
                    },
                    children: e.n
                }), (0, c.jsx)(`div`, {
                    style: {
                        fontSize: 12,
                        color: `var(--ink-muted)`
                    },
                    children: e.d
                })]
            }, e.n))
        })]
    })
}

function d() {
    let e = r(`idstudio.v2`),
        {
            role: t
        } = n();
    if (!e) return window.location.href = `/legacy/stationery`, null;
    let l = t === `ceo` ? `admin` : t,
        d;
    return d = l === `admin` ? (0, c.jsx)(s, {}) : l === `manager` ? (0, c.jsx)(o, {}) : (0, c.jsx)(i, {}), (0, c.jsx)(`div`, {
        id: `view-idstudio2`,
        className: `view active`,
        "data-opt-logo": `1`,
        "data-opt-qr": `1`,
        "data-opt-valid": `1`,
        "data-opt-nfc": `1`,
        children: (0, c.jsx)(a, {
            feature: `idstudio`,
            preview: (0, c.jsx)(u, {}),
            children: d
        })
    })
}
export {
    d as component
};