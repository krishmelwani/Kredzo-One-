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
    f as i
} from "./dist-DjueOovs.js";
import {
    t as a
} from "./cn-BtRqtsxU.js";
var o = e(t(), 1),
    s = n(),
    c = {
        primary: `bg-gradient-to-br from-[var(--accent)] to-[var(--accent-2)] text-white shadow-[var(--drop-sm)] hover:-translate-y-px active:translate-y-0`,
        secondary: `bg-[var(--glass)] backdrop-blur-sm border border-[var(--edge-soft)] text-[var(--ink)] hover:bg-[var(--glass-strong)]`,
        ghost: `text-[var(--ink-muted)] hover:bg-[var(--accent-50)] hover:text-[var(--accent)]`,
        success: `bg-[var(--success)] text-white shadow-[var(--drop-sm)] hover:-translate-y-px`,
        danger: `bg-[var(--danger)] text-white shadow-[var(--drop-sm)] hover:-translate-y-px`
    },
    l = {
        xs: `h-6 px-2 text-xs rounded-[var(--r-xs)] gap-1`,
        sm: `h-7 px-3 text-xs rounded-[var(--r-sm)] gap-1.5`,
        md: `h-9 px-4 text-sm rounded-[var(--r-sm)] gap-2`,
        lg: `h-11 px-6 text-base rounded-[var(--r-md)] gap-2`
    },
    u = (0, o.forwardRef)(({
        variant: e = `primary`,
        size: t = `md`,
        loading: n,
        asChild: r,
        className: o,
        children: u,
        disabled: d,
        ...f
    }, p) => (0, s.jsxs)(r ? i : `button`, {
        ref: p,
        disabled: d || n,
        className: a(`inline-flex items-center justify-center font-medium transition-all duration-150 select-none`, `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2`, `disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none`, c[e], l[t], o),
        ...f,
        children: [n ? (0, s.jsx)(`span`, {
            className: `inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin`
        }) : null, u]
    }));
u.displayName = `Button`;
var d = e(r(), 1);

function f({
    open: e,
    title: t,
    message: n = `This action cannot be undone.`,
    confirmLabel: r = `OK`,
    cancelLabel: i = `Cancel`,
    variant: a = `primary`,
    onConfirm: o,
    onCancel: c
}) {
    return e ? (0, d.createPortal)((0, s.jsx)(`div`, {
        style: {
            position: `fixed`,
            inset: 0,
            zIndex: 2e3,
            background: `rgba(15,18,30,.52)`,
            backdropFilter: `blur(5px)`,
            display: `flex`,
            alignItems: `center`,
            justifyContent: `center`
        },
        onClick: c,
        children: (0, s.jsxs)(`div`, {
            style: {
                background: `rgba(255,255,255,.99)`,
                borderRadius: 16,
                width: 360,
                maxWidth: `calc(100vw - 32px)`,
                boxShadow: `0 24px 64px rgba(15,18,30,.28)`,
                padding: `26px 26px 22px`
            },
            onClick: e => e.stopPropagation(),
            children: [(0, s.jsx)(`div`, {
                style: {
                    fontSize: 15,
                    fontWeight: 800,
                    color: `var(--ink)`,
                    marginBottom: 10,
                    letterSpacing: `-0.01em`
                },
                children: t
            }), (0, s.jsx)(`div`, {
                style: {
                    fontSize: 13,
                    color: `var(--ink-muted)`,
                    lineHeight: 1.55,
                    marginBottom: 24
                },
                children: n
            }), (0, s.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    justifyContent: `flex-end`,
                    gap: 10
                },
                children: [i !== null && (0, s.jsx)(`button`, {
                    onClick: c,
                    style: {
                        padding: `9px 20px`,
                        borderRadius: 9,
                        border: `1.5px solid rgba(15,18,30,.14)`,
                        background: `transparent`,
                        fontSize: 13,
                        fontWeight: 600,
                        cursor: `pointer`,
                        color: `var(--ink-muted)`
                    },
                    children: i
                }), (0, s.jsx)(`button`, {
                    onClick: () => {
                        o(), c()
                    },
                    style: {
                        padding: `9px 22px`,
                        borderRadius: 9,
                        border: `none`,
                        background: a === `danger` ? `var(--danger)` : a === `success` ? `var(--success)` : `var(--accent)`,
                        color: `#fff`,
                        fontSize: 13,
                        fontWeight: 700,
                        cursor: `pointer`
                    },
                    children: r
                })]
            })]
        })
    }), document.body) : null
}
export {
    u as n, f as t
};