import {
    t as e
} from "./jsx-runtime-BqYSgJeI.js";
import {
    n as t
} from "./Toast-3fL0CG5X.js";
import "./ui-DNbO7hJK.js";
import {
    t as n
} from "./Modal-C3p2NS52.js";
import {
    u as r
} from "./bits-AUt4oddJ.js";
import {
    U as i
} from "./use-learn-CLzHll5K.js";
var a = e();

function o({
    cert: e,
    holder: o,
    template: s,
    onClose: c
}) {
    let {
        dayYearLabel: l
    } = r(), {
        toast: u
    } = t(), d = l(e.issued_at), f = i(s ? .logo_file_key || null), p = i(s ? .signature_file_key || null), m = s ? .accent || `var(--accent)`, h = s ? .signature_name ? ? ``, g = s ? .signature_title ? ? ``, _ = !!(p.data ? .url || h || g);
    return (0, a.jsx)(n, {
        open: !0,
        onOpenChange: e => !e && c(),
        icon: `🎓`,
        title: `Certificate of Completion`,
        subtitle: `Org-branded · verifiable`,
        footer: (0, a.jsxs)(a.Fragment, {
            children: [(0, a.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: c,
                children: `Close`
            }), (0, a.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                onClick: () => u({
                    variant: `success`,
                    title: `Certificate PDF downloaded 🎓`
                }),
                children: `⬇ Download PDF`
            })]
        }),
        children: (0, a.jsxs)(`div`, {
            style: {
                border: `2px solid rgba(91,91,255,.3)`,
                borderRadius: 16,
                padding: 26,
                textAlign: `center`,
                background: `linear-gradient(135deg,rgba(91,91,255,.05),rgba(138,77,255,.03))`
            },
            children: [f.data ? .url && (0, a.jsx)(`img`, {
                src: f.data.url,
                alt: `Organisation logo`,
                style: {
                    maxHeight: 44,
                    maxWidth: 180,
                    objectFit: `contain`,
                    marginBottom: 12
                }
            }), (0, a.jsx)(`div`, {
                style: {
                    fontSize: 10,
                    fontWeight: 800,
                    letterSpacing: `.18em`,
                    color: m,
                    textTransform: `uppercase`
                },
                children: `Kredily · Learn`
            }), (0, a.jsx)(`div`, {
                style: {
                    fontSize: 12,
                    color: `var(--ink-muted)`,
                    margin: `12px 0 4px`
                },
                children: `This certifies that`
            }), (0, a.jsx)(`div`, {
                style: {
                    fontSize: 20,
                    fontWeight: 800
                },
                children: o
            }), (0, a.jsx)(`div`, {
                style: {
                    fontSize: 12,
                    color: `var(--ink-muted)`,
                    margin: `4px 0`
                },
                children: `has successfully completed`
            }), (0, a.jsx)(`div`, {
                style: {
                    fontSize: 15,
                    fontWeight: 800,
                    marginBottom: 12
                },
                children: e.title
            }), _ && (0, a.jsxs)(`div`, {
                style: {
                    marginBottom: 12
                },
                children: [p.data ? .url && (0, a.jsx)(`img`, {
                    src: p.data.url,
                    alt: h ? `Signature of ${h}` : `Authorised signature`,
                    style: {
                        maxHeight: 38,
                        maxWidth: 180,
                        objectFit: `contain`,
                        display: `block`,
                        margin: `0 auto 2px`
                    }
                }), (0, a.jsx)(`div`, {
                    style: {
                        borderTop: `1px solid ${m}`,
                        width: 160,
                        margin: `0 auto 5px`
                    }
                }), h && (0, a.jsx)(`div`, {
                    style: {
                        fontSize: 12,
                        fontWeight: 700
                    },
                    children: h
                }), g && (0, a.jsx)(`div`, {
                    style: {
                        fontSize: 10.5,
                        color: `var(--ink-muted)`
                    },
                    children: g
                })]
            }), (0, a.jsxs)(`div`, {
                style: {
                    fontSize: 10.5,
                    color: `var(--ink-subtle)`
                },
                children: [d, ` · ID `, e.display_id, ` · verify at kredily.in/verify`]
            })]
        })
    })
}
export {
    o as t
};