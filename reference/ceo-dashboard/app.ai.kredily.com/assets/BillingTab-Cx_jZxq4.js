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
    Mi as r,
    Wi as i,
    ki as a
} from "./index-BxvwRR6o.js";
import {
    t as o
} from "./Pager-D2zFbM_r.js";
var s = e(t(), 1),
    c = n(),
    l = 25;

function u() {
    let e = i(),
        [t, n] = (0, s.useState)(``),
        [u, h] = (0, s.useState)(``),
        [g, _] = (0, s.useState)(1),
        [v, y] = (0, s.useState)(l),
        b = e.data ? .invoices ? ? [],
        x = (0, s.useMemo)(() => Array.from(new Set(b.map(e => e.payment_status))).sort(), [b]),
        S = (0, s.useMemo)(() => {
            let e = t.trim().toLowerCase();
            return b.filter(t => u && t.payment_status !== u ? !1 : e ? `${t.ref??``}${f(t)}${p(t)}${t.date}`.toLowerCase().includes(e) : !0)
        }, [b, t, u]),
        C = Math.max(1, Math.ceil(S.length / v)),
        w = Math.min(g, C),
        T = S.slice((w - 1) * v, w * v);
    return (0, c.jsxs)(`div`, {
        className: `sub-card`,
        children: [(0, c.jsxs)(`div`, {
            className: `sub-ct`,
            children: [`Billing history`, (0, c.jsxs)(`span`, {
                className: `sub-ct-r`,
                children: [(0, c.jsxs)(`span`, {
                    className: `srch`,
                    children: [(0, c.jsxs)(`svg`, {
                        viewBox: `0 0 20 20`,
                        fill: `none`,
                        stroke: `currentColor`,
                        strokeWidth: `2`,
                        "aria-hidden": `true`,
                        children: [(0, c.jsx)(`circle`, {
                            cx: `9`,
                            cy: `9`,
                            r: `6`
                        }), (0, c.jsx)(`path`, {
                            d: `M14 14l4 4`
                        })]
                    }), (0, c.jsx)(`input`, {
                        placeholder: `Search invoices…`,
                        "aria-label": `Search invoices`,
                        value: t,
                        onChange: e => {
                            n(e.target.value), _(1)
                        }
                    })]
                }), (0, c.jsxs)(`select`, {
                    className: `form-input`,
                    style: {
                        width: `auto`
                    },
                    "aria-label": `Filter by status`,
                    value: u,
                    onChange: e => {
                        h(e.target.value), _(1)
                    },
                    children: [(0, c.jsx)(`option`, {
                        value: ``,
                        children: `All statuses`
                    }), x.map(e => (0, c.jsx)(`option`, {
                        value: e,
                        children: e
                    }, e))]
                })]
            })]
        }), (0, c.jsx)(`div`, {
            style: {
                overflowX: `auto`
            },
            children: (0, c.jsxs)(`table`, {
                className: `sub-tbl`,
                children: [(0, c.jsx)(`thead`, {
                    children: (0, c.jsxs)(`tr`, {
                        children: [(0, c.jsx)(`th`, {
                            children: `Date`
                        }), (0, c.jsx)(`th`, {
                            children: `Reference`
                        }), (0, c.jsx)(`th`, {
                            children: `Kind`
                        }), (0, c.jsx)(`th`, {
                            children: `Method`
                        }), (0, c.jsx)(`th`, {
                            className: `num`,
                            children: `Amount`
                        }), (0, c.jsx)(`th`, {
                            children: `Status`
                        }), (0, c.jsx)(`th`, {
                            children: `Receipt`
                        })]
                    })
                }), (0, c.jsxs)(`tbody`, {
                    children: [T.map(e => (0, c.jsxs)(`tr`, {
                        children: [(0, c.jsx)(`td`, {
                            children: a(e.date)
                        }), (0, c.jsx)(`td`, {
                            style: {
                                fontWeight: 600
                            },
                            children: e.ref || `—`
                        }), (0, c.jsx)(`td`, {
                            children: f(e)
                        }), (0, c.jsx)(`td`, {
                            children: p(e)
                        }), (0, c.jsxs)(`td`, {
                            className: `num`,
                            children: [r(e.amount), e.kind === `self_serve_order` && e.coupon ? (0, c.jsxs)(`div`, {
                                className: `sub-muted`,
                                style: {
                                    fontSize: 11
                                },
                                children: [e.coupon.offer_name ? `Offer ${e.coupon.offer_name}` : `Coupon ${e.coupon.code} (${e.coupon.percent}%)`, ` −`, r(e.coupon.discount)]
                            }) : null]
                        }), (0, c.jsx)(`td`, {
                            children: (0, c.jsx)(`span`, {
                                className: `chip ${m(e.payment_status)}`,
                                children: e.payment_status
                            })
                        }), (0, c.jsx)(`td`, {
                            children: e.receipt && e.ref ? (0, c.jsx)(d, {
                                row: e
                            }) : (0, c.jsx)(`span`, {
                                style: {
                                    color: `var(--ink-subtle)`
                                },
                                children: `—`
                            })
                        })]
                    }, `${e.kind}-${e.ref}-${e.date}`)), T.length === 0 && (0, c.jsx)(`tr`, {
                        children: (0, c.jsx)(`td`, {
                            colSpan: 7,
                            style: {
                                textAlign: `center`,
                                padding: 20,
                                color: `var(--ink-subtle)`
                            },
                            children: e.isError ? `Your invoices could not be loaded — this is a load failure, not an empty history. Retry, and tell us if it persists.` : e.isLoading ? `Loading…` : b.length === 0 ? `No invoices yet.` : `No invoices match this search.`
                        })
                    })]
                })]
            })
        }), (0, c.jsx)(o, {
            page: w,
            pageSize: v,
            total: S.length,
            onPage: _,
            onPageSize: y
        }), (0, c.jsx)(`div`, {
            className: `sub-note`,
            children: `Shows online payments and PayU invoices raised on your account. An invoice sent to you directly by our finance team may not appear here — reply to that email for a copy.`
        })]
    })
}

function d({
    row: e
}) {
    let [t, n] = (0, s.useState)(null), [r, i] = (0, s.useState)(!1), a = `/kapi/v1/subscription/receipts/${e.kind}/${encodeURIComponent(e.ref??``)}/`, o = async t => {
        i(!0), n(null);
        let r = t ? null : window.open(``, `_blank`);
        try {
            let n = await fetch(t ? `${a}?download=1` : a, {
                credentials: `include`,
                headers: {
                    Accept: `application/pdf`
                }
            });
            if (!n.ok) throw Error(`HTTP ${n.status}`);
            let i = URL.createObjectURL(await n.blob());
            if (t) {
                let t = document.createElement(`a`);
                t.href = i, t.download = `kredily-receipt-${e.ref}.pdf`, t.click()
            } else r ? r.location.href = i : window.location.assign(i);
            setTimeout(() => URL.revokeObjectURL(i), 6e4)
        } catch {
            r ? .close(), n(`Could not load the receipt — retry, and tell us if it persists.`)
        } finally {
            i(!1)
        }
    };
    return (0, c.jsxs)(`span`, {
        style: {
            display: `inline-flex`,
            gap: 6,
            alignItems: `center`
        },
        children: [(0, c.jsx)(`button`, {
            type: `button`,
            className: `btn bs bxs`,
            disabled: r,
            onClick: () => void o(!1),
            children: `View`
        }), (0, c.jsx)(`button`, {
            type: `button`,
            className: `btn bs bxs`,
            disabled: r,
            onClick: () => void o(!0),
            children: `PDF`
        }), t ? (0, c.jsx)(`span`, {
            style: {
                color: `var(--danger, #d33)`,
                fontSize: 11
            },
            children: t
        }) : null]
    })
}

function f(e) {
    return e.kind === `self_serve_order` ? e.product_type || `Self-serve` : `Invoice`
}

function p(e) {
    return e.kind === `self_serve_order` ? `Razorpay` : `PayU / bank`
}

function m(e) {
    let t = e.toLowerCase();
    return t.includes(`paid`) || t.includes(`success`) ? `cp` : t.includes(`pend`) || t.includes(`process`) ? `cl` : t.includes(`fail`) || t.includes(`declin`) ? `ca` : t.includes(`cancel`) || t.includes(`refund`) ? `ci` : `cn`
}
export {
    u as t
};