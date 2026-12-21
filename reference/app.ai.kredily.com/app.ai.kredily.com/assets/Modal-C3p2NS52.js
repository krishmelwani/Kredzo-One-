import {
    t as e
} from "./jsx-runtime-BqYSgJeI.js";
import {
    a as t,
    i as n,
    n as r,
    o as i,
    r as a,
    s as o,
    t as s
} from "./dist-CyobRlBJ2.js";
var c = e(),
    l = {
        narrow: 520,
        wide: 880,
        xwide: 960,
        sm: 520,
        md: 520,
        lg: 880,
        xl: 960
    },
    u = {
        narrow: `narrow`,
        sm: `narrow`,
        md: `narrow`,
        wide: `wide`,
        lg: `wide`,
        xwide: `xwide`,
        xl: `xwide`
    },
    d = {
        narrow: `24px 26px`,
        wide: `26px 28px`,
        xwide: `26px 30px`
    },
    f = 1e5,
    p = 100001,
    m = 100002,
    h = 100003,
    g = 100004;

function _({
    open: e,
    onOpenChange: m,
    icon: _,
    title: v,
    subtitle: y,
    description: b,
    children: x,
    footer: S,
    size: C = `narrow`,
    className: w,
    layer: T = `base`,
    onEscapeKeyDown: E
}) {
    let D = T === `raised`,
        O = y ? ? b,
        k = l[C] ? ? 520,
        A = u[C] ? ? `narrow`,
        j = {
            position: `fixed`,
            inset: 0,
            zIndex: D ? h : f,
            background: `radial-gradient(ellipse at center,rgba(15,18,30,.25) 0%,rgba(15,18,30,.55) 100%)`,
            backdropFilter: `blur(8px)`
        },
        M = {
            position: `fixed`,
            left: `50%`,
            top: `50%`,
            transform: `translate(-50%,-50%)`,
            zIndex: D ? g : p,
            width: `min(${k}px, 94vw)`,
            maxHeight: `88vh`,
            display: `flex`,
            flexDirection: `column`,
            backdropFilter: `blur(28px) saturate(180%)`,
            borderRadius: `var(--r-lg)`,
            boxShadow: `var(--gloss-strong),var(--drop-xl)`,
            padding: d[A],
            overflow: `hidden`
        };
    return (0, c.jsx)(i, {
        open: e,
        onOpenChange: m,
        children: (0, c.jsxs)(t, {
            children: [(0, c.jsx)(n, {
                style: j
            }), (0, c.jsxs)(r, {
                style: M,
                className: [`ex2cl-modal-card`, w].filter(Boolean).join(` `),
                "data-size": A,
                onEscapeKeyDown: E,
                children: [(_ || v || O) && (0, c.jsxs)(`div`, {
                    className: `ex2cl-head`,
                    children: [_ != null && (0, c.jsx)(`div`, {
                        className: `ex2cl-head-ic`,
                        children: _
                    }), (0, c.jsxs)(`div`, {
                        className: `ex2cl-head-tx`,
                        children: [v != null && (0, c.jsx)(o, {
                            className: `ex2cl-head-t`,
                            children: v
                        }), O != null && (0, c.jsx)(a, {
                            className: `ex2cl-head-s`,
                            children: O
                        })]
                    }), (0, c.jsx)(s, {
                        "aria-label": `Close`,
                        className: `ex2cl-x`,
                        children: `×`
                    })]
                }), (0, c.jsx)(`div`, {
                    style: {
                        flex: `1 1 auto`,
                        minHeight: 0,
                        overflowY: `auto`
                    },
                    children: x
                }), S && (0, c.jsx)(`div`, {
                    className: `ex2cl-foot`,
                    children: S
                })]
            })]
        })
    })
}
export {
    m as n, _ as t
};