import {
    i as e
} from "./chunk-aKtaBQYM.js";
import {
    t
} from "./react-DxZHKUKd.js";
import {
    t as n
} from "./link-5quioLes.js";
import {
    t as r
} from "./jsx-runtime-BqYSgJeI.js";
import {
    t as i
} from "./useSearch-6ERlZQp-.js";
import {
    Ai as ee,
    Ii as a,
    Ki as o,
    Mi as s,
    Pi as te,
    Ri as ne,
    Ui as c,
    Yi as re,
    di as l,
    ea as u,
    fi as d,
    gi as ie,
    hi as f,
    ki as p,
    mi as m,
    na as h,
    pi as g,
    qi as ae
} from "./index-BxvwRR6o.js";
import {
    t as _
} from "./use-directory-license-t3M3r07u.js";
import {
    n as v,
    t as y
} from "./checkout-shared-BMilrNdU.js";
var b = e(t(), 1),
    x = r();

function S() {
    let e = a(),
        t = c(),
        r = ne(),
        [o, p] = (0, b.useState)(() => m()),
        [S, O] = (0, b.useState)(null),
        j = u(),
        [M, N] = (0, b.useState)(() => g()),
        P = i({
            strict: !1
        }),
        F = P.offer == null ? void 0 : String(P.offer),
        I = Math.min(3, Math.max(1, Number(P.years) || 1)),
        L = typeof P.order == `string` && P.order ? P.order : void 0,
        R = re(L && e === !0 && !o ? L : null),
        [z, B] = (0, b.useState)(!1);
    (0, b.useEffect)(() => {
        if (!L || z || o) return;
        let e = R.data;
        if (!e) {
            R.isError && (l(), N(null), B(!0));
            return
        }
        if (e.resumable && !e.is_bgv && e.intent) {
            let t = {
                intent: e.intent,
                ...e.plan_key ? {
                    plan_key: e.plan_key
                } : {},
                ...e.feature_keys.length ? {
                    feature_keys: e.feature_keys
                } : {},
                ...e.intent === `cart` && e.seats != null ? {
                    seats: e.seats
                } : {},
                ...e.intent === `seats` && e.seats != null ? {
                    quantity: e.seats
                } : {},
                ...e.years == null ? {} : {
                    years: e.years
                },
                ...e.coupon_code ? {
                    coupon_code: e.coupon_code
                } : e.offer ? {
                    coupon_code: `OFFER:${e.offer}`
                } : {}
            };
            f(t), N(t)
        } else l(), N(null);
        B(!0)
    }, [L, z, o, R.data, R.isError]);
    let V = L && z && !M ? R.data && !R.data.resumable ? R.data.message : `This order can't be resumed.` : null,
        H = F ? `OFFER:${F}` : null,
        U = te(!!F && e === !0 && !o),
        [W, G] = (0, b.useState)(null);
    (0, b.useEffect)(() => {
        if (!F || !H || !U.data || o || M ? .coupon_code === H) return;
        let e = U.data.offers.find(e => String(e.id) === F);
        if (!e) {
            G(`This offer isn’t available for your account right now.`);
            return
        }
        let t = M ? .plan_key && e.target_plans.includes(M.plan_key) ? M.plan_key : e.target_plans[0],
            n = {
                intent: `plan_upgrade`,
                years: 1,
                ...M && M.plan_key === t ? M : {},
                plan_key: t,
                coupon_code: H
            };
        f(n), N(n)
    }, [F, H, U.data, o, M]);
    let K = (0, b.useRef)(!1),
        [q, oe] = (0, b.useState)(!1);
    (0, b.useEffect)(() => {
        if (P.intent !== `renew` || o || q || M ? .intent === `renew` && M.years === I) return;
        let e = {
            intent: `renew`,
            years: I
        };
        f(e), N(e)
    }, [P.intent, I, o, q, M]);
    let [J, se] = (0, b.useState)(!1), Y = ae(o ? .order_uu ? ? null, {
        poll: o !== null && !q && !J
    }), X = !!Y.data && w(Y.data.payment_status) && E(Y.data) === `activating`;
    (0, b.useEffect)(() => {
        if (!X) return;
        let e = window.setTimeout(() => se(!0), T);
        return () => window.clearTimeout(e)
    }, [X]);
    let {
        mutate: Z
    } = t;
    if ((0, b.useEffect)(() => {
            !M || e !== !0 || o || Z(M)
        }, [M, e, o, Z]), (0, b.useEffect)(() => {
            if (!Y.data) return;
            let e = w(Y.data.payment_status),
                t = E(Y.data) === `held`;
            (e || t) && l(), (e && D(Y.data) || t) && (d(), oe(!0))
        }, [Y.data]), e === !1) return (0, x.jsx)(y, {
        step: 2
    });
    if (o && Y.data) return (0, x.jsx)(A, {
        status: Y.data,
        pollStopped: J,
        onDismiss: () => {
            d(), p(null)
        }
    });
    if (L && !z) return (0, x.jsxs)(x.Fragment, {
        children: [(0, x.jsx)(v, {
            active: 2
        }), (0, x.jsx)(`div`, {
            className: `sub-card`,
            children: (0, x.jsxs)(`div`, {
                className: `sub-warn`,
                children: [(0, x.jsx)(`span`, {
                    className: `wi`,
                    children: `🛒`
                }), (0, x.jsx)(`div`, {
                    children: `Loading your order…`
                })]
            })
        })]
    });
    if (V) return (0, x.jsxs)(x.Fragment, {
        children: [(0, x.jsx)(v, {
            active: 2
        }), (0, x.jsx)(`div`, {
            className: `sub-card`,
            children: (0, x.jsxs)(`div`, {
                className: `sub-warn`,
                children: [(0, x.jsx)(`span`, {
                    className: `wi`,
                    children: `🛒`
                }), (0, x.jsxs)(`div`, {
                    children: [V, ` `, (0, x.jsx)(n, {
                        to: `/subscription/plans`,
                        style: {
                            color: `var(--accent)`,
                            fontWeight: 700
                        },
                        children: `Start again →`
                    })]
                })]
            })
        })]
    });
    if (!M) return (0, x.jsxs)(x.Fragment, {
        children: [(0, x.jsx)(v, {
            active: 2
        }), (0, x.jsx)(`div`, {
            className: `sub-card`,
            children: (0, x.jsxs)(`div`, {
                className: `sub-warn`,
                children: [(0, x.jsx)(`span`, {
                    className: `wi`,
                    children: `🛒`
                }), (0, x.jsxs)(`div`, {
                    children: [W ? (0, x.jsxs)(x.Fragment, {
                        children: [W, ` `]
                    }) : null, `Nothing to check out.`, ` `, (0, x.jsx)(n, {
                        to: `/subscription/plans`,
                        style: {
                            color: `var(--accent)`,
                            fontWeight: 700
                        },
                        children: `Browse plans →`
                    })]
                })]
            })
        })]
    });
    let Q = t.data,
        ce = Q ? .gateway ? .max_order_paisa ? ? (r.error instanceof h && r.error.code === `OFFLINE_REQUIRED` && Number(r.error.details ? .max_order_paisa) || null),
        $ = Q ? .gateway ? .offline_required === !0 || r.error instanceof h && r.error.code === `OFFLINE_REQUIRED`,
        le = !!M ? .coupon_code && [t.error, r.error].some(e => e instanceof h && e.code === `COUPON_INVALID`);
    return (0, x.jsxs)(x.Fragment, {
        children: [(0, x.jsx)(v, {
            active: 2
        }), (0, x.jsxs)(`div`, {
            className: `sub-grid sub-g2`,
            children: [(0, x.jsxs)(`div`, {
                className: `sub-card`,
                children: [(0, x.jsx)(`div`, {
                    className: `sub-ct`,
                    children: `Payment method`
                }), (0, x.jsx)(`div`, {
                    className: `sub-pay`,
                    children: (0, x.jsxs)(`label`, {
                        className: `on`,
                        children: [(0, x.jsx)(`input`, {
                            type: `radio`,
                            name: `subpm`,
                            checked: !0,
                            readOnly: !0
                        }), (0, x.jsxs)(`div`, {
                            children: [(0, x.jsx)(`b`, {
                                children: `Pay online · Razorpay`
                            }), (0, x.jsx)(`div`, {
                                className: `sub-muted`,
                                children: `Card / UPI / netbanking · instant activation`
                            })]
                        })]
                    })
                }), (0, x.jsx)(`div`, {
                    className: `sub-note`,
                    children: `Paying by bank transfer? Our finance team raises those invoices directly — contact your account manager and they will send one.`
                })]
            }), (0, x.jsxs)(`div`, {
                className: `sub-card`,
                children: [(0, x.jsx)(`div`, {
                    className: `sub-ct`,
                    children: `Order summary`
                }), t.isPending ? (0, x.jsx)(`div`, {
                    className: `sub-muted`,
                    children: `Pricing…`
                }) : null, t.isError ? (0, x.jsxs)(`div`, {
                    className: `sub-warn red`,
                    children: [(0, x.jsx)(`span`, {
                        className: `wi`,
                        children: `⚠️`
                    }), (0, x.jsx)(`div`, {
                        children: t.error instanceof h && t.error.status === 400 ? t.error.message : `We could not price this order. Nothing has been charged.`
                    })]
                }) : null, Q ? (0, x.jsxs)(x.Fragment, {
                    children: [Q.line_items.map(e => (0, x.jsxs)(`div`, {
                        className: `sub-est-row`,
                        children: [(0, x.jsx)(`span`, {
                            className: `er-lbl`,
                            children: e.label
                        }), (0, x.jsx)(`span`, {
                            className: `er-amt`,
                            children: ee(e.amount)
                        })]
                    }, e.label)), (0, x.jsxs)(`div`, {
                        className: `sub-est-row`,
                        children: [(0, x.jsx)(`span`, {
                            className: `er-lbl`,
                            children: `Subtotal`
                        }), (0, x.jsx)(`span`, {
                            className: `er-amt`,
                            children: s(Q.base)
                        })]
                    }), (0, x.jsxs)(`div`, {
                        className: `sub-est-row`,
                        children: [(0, x.jsx)(`span`, {
                            className: `er-lbl`,
                            children: `GST 18%`
                        }), (0, x.jsx)(`span`, {
                            className: `er-amt`,
                            children: s(Q.gst)
                        })]
                    }), (0, x.jsxs)(`div`, {
                        className: `sub-est-total`,
                        children: [(0, x.jsx)(`span`, {
                            className: `sub-muted`,
                            children: `Total payable`
                        }), (0, x.jsx)(`span`, {
                            className: `er-amt`,
                            children: s(Q.total)
                        })]
                    }), Q.remaining_months || Q.starts_on ? (Q.notes ? ? []).map(e => (0, x.jsx)(`div`, {
                        className: `sub-note`,
                        children: e
                    }, e)) : null]
                }) : null, S ? (0, x.jsxs)(`div`, {
                    className: `sub-warn red`,
                    style: {
                        marginTop: 12
                    },
                    children: [(0, x.jsx)(`span`, {
                        className: `wi`,
                        children: `⚠️`
                    }), (0, x.jsx)(`div`, {
                        children: S
                    })]
                }) : null, r.isError && !$ ? (0, x.jsxs)(`div`, {
                    className: `sub-warn red`,
                    style: {
                        marginTop: 12
                    },
                    children: [(0, x.jsx)(`span`, {
                        className: `wi`,
                        children: `⚠️`
                    }), (0, x.jsx)(`div`, {
                        children: r.error instanceof h && r.error.status === 502 ? `The payment gateway did not accept the order. Nothing has been charged — please retry in a moment.` : r.error instanceof h ? r.error.message : `We could not create your order. Nothing has been charged.`
                    })]
                }) : null, le ? (0, x.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    style: {
                        width: `100%`,
                        justifyContent: `center`,
                        marginTop: 8
                    },
                    onClick: () => {
                        if (!M) return;
                        let e = { ...M
                        };
                        delete e.coupon_code, f(e), r.reset(), N(e)
                    },
                    children: `Remove coupon and pay the full price`
                }) : null, $ && M ? (0, x.jsx)(C, {
                    cart: M,
                    capPaisa: ce,
                    total: Q ? .total ? ? null
                }) : (0, x.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp`,
                    style: {
                        width: `100%`,
                        justifyContent: `center`,
                        marginTop: 16
                    },
                    disabled: !Q || r.isPending,
                    onClick: async () => {
                        if (!(K.current || !M)) {
                            K.current = !0, O(null);
                            try {
                                if (!await _()) {
                                    O(`Could not load the payment window. Check your connection and retry — nothing has been charged.`);
                                    return
                                }
                                let e = await r.mutateAsync(M).catch(() => null);
                                if (!e) return;
                                ie({
                                    order_uu: e.order_uu,
                                    razorpay_order_id: e.razorpay_order_id,
                                    intent: e.intent
                                }), p(m());
                                let t = window.Razorpay;
                                new t({
                                    key: e.key_id,
                                    amount: e.amount_paisa,
                                    currency: e.currency,
                                    order_id: e.razorpay_order_id,
                                    name: `Kredily`,
                                    description: k(e.intent),
                                    theme: {
                                        color: `#5b5bff`
                                    },
                                    handler: t => {
                                        j.mutate({
                                            order_uu: e.order_uu,
                                            ...t
                                        })
                                    },
                                    modal: {
                                        ondismiss: () => {}
                                    }
                                }).open()
                            } finally {
                                K.current = !1
                            }
                        }
                    },
                    children: r.isPending ? `Creating your order…` : Q ? `Pay ${s(Q.total)} securely` : `Pay securely`
                }), (0, x.jsx)(n, {
                    to: `/subscription/cart`,
                    className: `btn bs bsm`,
                    style: {
                        width: `100%`,
                        justifyContent: `center`,
                        marginTop: 8
                    },
                    children: `← Back to cart`
                })]
            })]
        })]
    })
}

function C({
    cart: e,
    capPaisa: t,
    total: n
}) {
    let r = o(),
        i = t === null ? null : s((t / 100).toFixed(2));
    return r.data ? (0, x.jsxs)(`div`, {
        className: `sub-warn`,
        style: {
            marginTop: 12
        },
        children: [(0, x.jsx)(`span`, {
            className: `wi`,
            children: `📨`
        }), (0, x.jsxs)(`div`, {
            children: [(0, x.jsx)(`b`, {
                children: r.data.already_requested ? `Already requested — our team has your quote.` : `Quote request sent.`
            }), ` `, `Our team will reach out with an invoice for `, s(r.data.total), `. Nothing has been charged.`]
        })]
    }) : (0, x.jsxs)(x.Fragment, {
        children: [(0, x.jsxs)(`div`, {
            className: `sub-warn`,
            style: {
                marginTop: 12
            },
            children: [(0, x.jsx)(`span`, {
                className: `wi`,
                children: `🏦`
            }), (0, x.jsxs)(`div`, {
                children: [(0, x.jsxs)(`b`, {
                    children: [`This order`, n ? ` (${s(n)})` : ``, ` is above the online payment limit`, i ? ` of ${i}` : ``, `.`]
                }), ` `, `Request an invoice and our team will complete it with you offline — nothing is charged online.`]
            })]
        }), r.isError ? (0, x.jsxs)(`div`, {
            className: `sub-warn red`,
            style: {
                marginTop: 8
            },
            children: [(0, x.jsx)(`span`, {
                className: `wi`,
                children: `⚠️`
            }), (0, x.jsx)(`div`, {
                children: r.error instanceof h && r.error.status === 400 ? r.error.message : `The quote request could not be sent. Retry, and tell us if it persists.`
            })]
        }) : null, (0, x.jsx)(`button`, {
            type: `button`,
            className: `btn bp`,
            style: {
                width: `100%`,
                justifyContent: `center`,
                marginTop: 12
            },
            disabled: r.isPending,
            onClick: () => r.mutate(e),
            children: r.isPending ? `Sending…` : `Request an offline invoice`
        })]
    })
}

function w(e) {
    return e === `P` || e === `MP`
}
var T = 600 * 1e3;

function E(e) {
    return e.status === `H` ? `held` : e.status === `D` ? `active` : `activating`
}

function D(e) {
    return E(e) !== `activating`
}

function O({
    status: e,
    held: t,
    pollStopped: n
}) {
    return (0, x.jsxs)(x.Fragment, {
        children: [(0, x.jsx)(v, {
            active: 2
        }), (0, x.jsxs)(`div`, {
            className: `sub-card`,
            children: [(0, x.jsxs)(`div`, {
                className: `sub-ct`,
                children: [`Your order`, (0, x.jsx)(`span`, {
                    className: `sub-ct-r`,
                    children: (0, x.jsx)(`span`, {
                        className: `chip ${t?`cl`:`cp`}`,
                        children: t ? `On hold` : `Paid`
                    })
                })]
            }), (0, x.jsxs)(`div`, {
                className: `sub-warn${t?` red`:``}`,
                children: [(0, x.jsx)(`span`, {
                    className: `wi`,
                    children: t ? `⏸️` : `⏳`
                }), (0, x.jsxs)(`div`, {
                    children: [t ? (0, x.jsxs)(x.Fragment, {
                        children: [(0, x.jsx)(`b`, {
                            children: `Payment received. Activation is on hold, our team will contact you.`
                        }), ` `, `We will reach out within 1 working day. You do not need to pay again.`]
                    }) : (0, x.jsxs)(x.Fragment, {
                        children: [(0, x.jsx)(`b`, {
                            children: `Payment received. Activating your plan…`
                        }), ` `, n ? `This is taking longer than usual. Refresh this page to check again.` : `This page updates by itself.`, ` `, `We will email you when it is active. You do not need to pay again.`]
                    }), ` `, `Order `, (0, x.jsx)(`b`, {
                        children: e.order_uu.slice(0, 8)
                    }), ` for `, s(e.total), `.`]
                })]
            }), (0, x.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    justifyContent: `center`,
                    marginTop: 12
                },
                children: [(0, x.jsx)(`a`, {
                    href: `/subscription/billing`,
                    className: `btn bs bsm`,
                    children: `View in billing`
                }), (0, x.jsx)(`a`, {
                    href: `/subscription`,
                    className: `btn bs bsm`,
                    children: `Back to overview`
                })]
            })]
        })]
    })
}

function k(e) {
    return e === `plan_upgrade` ? `Kredily plan upgrade` : e === `addon` ? `Kredily add-ons` : e === `seats` ? `Kredily licences` : `Kredily subscription`
}

function A({
    status: e,
    onDismiss: t,
    pollStopped: n = !1
}) {
    let r = w(e.payment_status),
        i = E(e);
    return i === `held` || r && i === `activating` ? (0, x.jsx)(O, {
        status: e,
        held: i === `held`,
        pollStopped: n
    }) : (0, x.jsxs)(x.Fragment, {
        children: [(0, x.jsx)(v, {
            active: 2
        }), (0, x.jsxs)(`div`, {
            className: `sub-card`,
            children: [(0, x.jsxs)(`div`, {
                className: `sub-ct`,
                children: [`Your order`, (0, x.jsx)(`span`, {
                    className: `sub-ct-r`,
                    children: (0, x.jsx)(`span`, {
                        className: `chip ${r?`cp`:`cl`}`,
                        children: r ? `Paid` : `Awaiting payment`
                    })
                })]
            }), r ? (0, x.jsxs)(x.Fragment, {
                children: [(0, x.jsxs)(`div`, {
                    style: {
                        textAlign: `center`,
                        padding: `10px 6px`
                    },
                    children: [(0, x.jsx)(`div`, {
                        style: {
                            fontSize: 40
                        },
                        children: `🎉`
                    }), (0, x.jsx)(`div`, {
                        style: {
                            fontSize: 17,
                            fontWeight: 800,
                            margin: `6px 0`
                        },
                        children: `Payment successful`
                    }), (0, x.jsxs)(`div`, {
                        className: `sub-muted`,
                        children: [s(e.total), ` paid ·`, ` `, e.starts_on ? `your new plan starts on ${p(e.starts_on)}, when your trial ends. You keep your current plan until then.` : `your new entitlements are active.`]
                    })]
                }), (0, x.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 8,
                        justifyContent: `center`,
                        marginTop: 12
                    },
                    children: [(0, x.jsx)(`a`, {
                        href: `/subscription/billing`,
                        className: `btn bp bsm`,
                        children: `View in billing`
                    }), (0, x.jsx)(`a`, {
                        href: `/subscription`,
                        className: `btn bs bsm`,
                        children: `Back to overview`
                    })]
                })]
            }) : (0, x.jsxs)(x.Fragment, {
                children: [(0, x.jsxs)(`div`, {
                    className: `sub-warn`,
                    children: [(0, x.jsx)(`span`, {
                        className: `wi`,
                        children: `⏳`
                    }), (0, x.jsxs)(`div`, {
                        children: [(0, x.jsx)(`b`, {
                            children: `We are waiting for your payment to confirm.`
                        }), ` This page updates by itself — if you completed the payment, do not pay again. Order`, ` `, (0, x.jsx)(`b`, {
                            children: e.order_uu.slice(0, 8)
                        }), ` for `, s(e.total), `.`]
                    })]
                }), e.razorpay.last_payment_error ? (0, x.jsx)(`div`, {
                    className: `sub-note`,
                    children: `A previous attempt did not go through. You can try paying again — that attempt was not charged.`
                }) : null, (0, x.jsx)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 8,
                        marginTop: 12
                    },
                    children: (0, x.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: t,
                        children: `Start over`
                    })
                })]
            })]
        })]
    })
}
export {
    w as i, S as n, E as r, T as t
};