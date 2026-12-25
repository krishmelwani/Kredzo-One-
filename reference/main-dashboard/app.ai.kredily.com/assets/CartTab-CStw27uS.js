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
    n as a
} from "./useNavigate-BdPvFcYt.js";
import {
    Ai as o,
    Fi as s,
    Ii as c,
    Ji as l,
    Li as u,
    Mi as d,
    Ui as f,
    di as p,
    hi as m,
    na as h,
    pi as g
} from "./index-CDYoroAT.js";
import {
    n as _,
    t as v
} from "./checkout-shared-BMilrNdU.js";
import {
    n as y
} from "./OverviewTab-CTRYOD-p.js";
var b = e(t(), 1),
    x = r(),
    S = [1, 2, 3];

function C() {
    let e = a(),
        t = c(),
        r = f(),
        o = s(),
        d = l(),
        y = i({
            strict: !1
        }),
        [C, A] = (0, b.useState)(() => {
            if (y.intent === `plan_upgrade` && y.plan_key) {
                let e = {
                    intent: `plan_upgrade`,
                    plan_key: y.plan_key,
                    years: 1
                };
                return m(e), e
            }
            if (y.intent === `seats`) {
                let e = {
                    intent: `seats`,
                    seats: 5
                };
                return m(e), e
            }
            return g()
        }),
        j = C ? .intent,
        M = C ? .years ? ? 1,
        [N, P] = (0, b.useState)(() => C ? .coupon_code ? ? ``),
        [F, I] = (0, b.useState)(null),
        L = C !== null && T(C),
        R = L || C !== null && w(C),
        z = u(L && t === !0),
        {
            mutate: B,
            reset: V
        } = r;
    if ((0, b.useEffect)(() => {
            if (!C || t !== !0) return;
            V();
            let e = setTimeout(() => B(C, {
                onError: e => {
                    if (!(e instanceof h) || e.code !== `COUPON_INVALID` || !C.coupon_code) return;
                    I(e.message);
                    let t = C.coupon_code;
                    A(e => {
                        if (!e || e.coupon_code !== t) return e;
                        let n = { ...e
                        };
                        return delete n.coupon_code, m(n), n
                    })
                }
            }), 300);
            return () => clearTimeout(e)
        }, [C, t, B, V]), t === !1) return (0, x.jsx)(v, {
        step: 1
    });
    let H = e => {
        if (!C) return;
        let t = { ...C,
            ...e
        };
        m(t), A(t)
    };
    return (0, x.jsxs)(x.Fragment, {
        children: [(0, x.jsx)(_, {
            active: 1
        }), (0, x.jsxs)(`div`, {
            className: `sub-grid sub-g2`,
            children: [(0, x.jsxs)(`div`, {
                className: `sub-card`,
                children: [(0, x.jsx)(`div`, {
                    className: `sub-ct`,
                    children: `Your changes`
                }), C ? (0, x.jsx)(O, {
                    cart: C,
                    est: r.data,
                    catalog: o.data,
                    overview: d.data
                }) : (0, x.jsxs)(`div`, {
                    className: `sub-warn`,
                    children: [(0, x.jsx)(`span`, {
                        className: `wi`,
                        children: `🛒`
                    }), (0, x.jsxs)(`div`, {
                        children: [`Nothing staged yet. `, (0, x.jsx)(n, {
                            to: `/subscription/plans`,
                            style: {
                                color: `var(--accent)`,
                                fontWeight: 700
                            },
                            children: `Change your plan`
                        }), `, add seats, or pick add-ons from the `, (0, x.jsx)(n, {
                            to: `/subscription/addons`,
                            style: {
                                color: `var(--accent)`,
                                fontWeight: 700
                            },
                            children: `Add-ons tab`
                        }), `.`]
                    })]
                }), j === `plan_upgrade` || j === `cart` && C ? .plan_key ? (0, x.jsxs)(x.Fragment, {
                    children: [(0, x.jsx)(`div`, {
                        className: `divider`
                    }), (0, x.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            gap: 10,
                            marginBottom: 12,
                            flexWrap: `wrap`
                        },
                        children: [(0, x.jsx)(`span`, {
                            className: `sub-muted`,
                            children: `Billing cycle`
                        }), (0, x.jsx)(`span`, {
                            className: `sub-seg`,
                            children: S.map(e => (0, x.jsx)(`button`, {
                                type: `button`,
                                className: M === e ? `on` : ``,
                                onClick: () => H({
                                    years: e
                                }),
                                children: e === 1 ? `Yearly` : `${e} Years`
                            }, e))
                        }), (0, x.jsx)(`span`, {
                            className: `sub-muted`,
                            children: `Billed for the whole term, up front`
                        })]
                    })]
                }) : null, j === `seats` ? (0, x.jsxs)(x.Fragment, {
                    children: [(0, x.jsx)(`div`, {
                        className: `divider`
                    }), (0, x.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            gap: 10,
                            marginBottom: 12
                        },
                        children: [(0, x.jsx)(`span`, {
                            className: `sub-muted`,
                            children: `Extra seats`
                        }), (0, x.jsx)(`input`, {
                            className: `sub-in`,
                            type: `number`,
                            min: 1,
                            max: 999,
                            "aria-label": `Extra seats`,
                            value: C ? .seats ? ? 1,
                            onChange: e => {
                                H({
                                    seats: Math.max(1, Math.min(999, Number.parseInt(e.target.value, 10) || 1))
                                })
                            },
                            style: {
                                textAlign: `center`,
                                width: 80
                            }
                        }), (0, x.jsx)(`span`, {
                            className: `sub-muted`,
                            children: `Pro-rated to your plan expiry`
                        })]
                    })]
                }) : null, C ? .plan_key && (j === `cart` || j === `plan_upgrade`) ? (0, x.jsx)(k, {
                    cart: C,
                    est: r.data,
                    catalog: o.data,
                    overview: d.data,
                    onSeats: e => {
                        let t = Math.max(0, Math.min(999, e)) || void 0;
                        if (C.intent === `plan_upgrade`) {
                            let e = {
                                intent: `cart`,
                                plan_key: C.plan_key,
                                years: C.years,
                                seats: t,
                                coupon_code: C.coupon_code
                            };
                            m(e), A(e);
                            return
                        }
                        H({
                            seats: t
                        })
                    }
                }) : null, R ? (0, x.jsx)(E, {
                    value: N,
                    applied: C ? .coupon_code ? ? ``,
                    error: F,
                    offers: L ? z.data ? .coupons ? ? [] : [],
                    onChange: e => {
                        P(e), I(null)
                    },
                    onApply: e => {
                        I(null), P(e), H({
                            coupon_code: e || void 0
                        })
                    }
                }) : null]
            }), (0, x.jsxs)(`div`, {
                className: `sub-card`,
                children: [(0, x.jsx)(`div`, {
                    className: `sub-ct`,
                    children: `Estimate`
                }), (0, x.jsx)(D, {
                    estimate: r,
                    hasCart: C !== null,
                    pricingScheduled: t === !0
                }), (0, x.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 8,
                        marginTop: 16
                    },
                    children: [(0, x.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: () => {
                            p(), A(null), P(``), I(null), r.reset()
                        },
                        disabled: !C,
                        children: `Reset`
                    }), (0, x.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        style: {
                            marginLeft: `auto`
                        },
                        disabled: !C || !r.data,
                        onClick: () => e({
                            to: `/subscription/checkout`
                        }),
                        children: `Proceed to checkout →`
                    })]
                }), (0, x.jsx)(`div`, {
                    className: `sub-note`,
                    children: `This price is computed by the server and re-computed when the order is placed — what you see here is what you pay.`
                })]
            })]
        })]
    })
}

function w(e) {
    return e.intent === `addon` && e.feature_keys ? .length === 1 && e.feature_keys[0] === `bgv`
}

function T(e) {
    return e.intent === `plan_upgrade` || e.intent === `cart` && !!e.plan_key
}

function E({
    value: e,
    applied: t,
    error: n,
    offers: r,
    onChange: i,
    onApply: a
}) {
    let o = e.trim().toUpperCase();
    return (0, x.jsxs)(x.Fragment, {
        children: [(0, x.jsx)(`div`, {
            className: `divider`
        }), (0, x.jsx)(`div`, {
            className: `sub-ct`,
            style: {
                fontSize: 13,
                marginBottom: 10
            },
            children: `Coupon`
        }), (0, x.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 10,
                marginBottom: 8
            },
            children: [(0, x.jsx)(`input`, {
                className: `sub-in`,
                placeholder: `Coupon code`,
                "aria-label": `Coupon code`,
                "aria-invalid": n ? !0 : void 0,
                value: e,
                maxLength: 100,
                onChange: e => i(e.target.value),
                onKeyDown: e => {
                    e.key === `Enter` && o && a(o)
                },
                style: {
                    flex: 1,
                    textAlign: `left`
                }
            }), t && o === t ? (0, x.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: () => a(``),
                children: `Remove`
            }) : (0, x.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                disabled: !o,
                onClick: () => a(o),
                children: `Apply`
            })]
        }), n ? (0, x.jsx)(`div`, {
            role: `alert`,
            style: {
                color: `var(--red)`,
                fontSize: 12,
                marginBottom: 8
            },
            children: n
        }) : null, r.length > 0 ? (0, x.jsxs)(`div`, {
            style: {
                marginBottom: 12
            },
            children: [(0, x.jsx)(`div`, {
                className: `sub-muted`,
                style: {
                    marginBottom: 6
                },
                children: `Available offers`
            }), (0, x.jsx)(`div`, {
                style: {
                    display: `flex`,
                    gap: 6,
                    flexWrap: `wrap`
                },
                children: r.map(e => (0, x.jsxs)(`button`, {
                    type: `button`,
                    className: `chip ${e.code===t?`cp`:`cv`}`,
                    style: {
                        cursor: `pointer`,
                        border: 0
                    },
                    onClick: () => a(e.code),
                    children: [e.code, ` · `, e.description]
                }, e.code))
            })]
        }) : null]
    })
}

function D({
    estimate: e,
    hasCart: t,
    pricingScheduled: r
}) {
    if (!t) return (0, x.jsx)(`div`, {
        className: `sub-muted`,
        children: `Nothing to price yet.`
    });
    if (e.isPending || e.isError && e.error instanceof h && e.error.code === `COUPON_INVALID`) return (0, x.jsx)(`div`, {
        className: `sub-muted`,
        children: `Pricing…`
    });
    if (e.isError) {
        let t = e.error;
        return t instanceof h && t.status === 400 && t.message.includes(`active paid plan`) ? (0, x.jsxs)(`div`, {
            className: `sub-warn`,
            children: [(0, x.jsx)(`span`, {
                className: `wi`,
                children: `🧭`
            }), (0, x.jsxs)(`div`, {
                children: [(0, x.jsx)(`b`, {
                    children: `Add-ons run with a paid plan.`
                }), ` `, t.message, ` `, (0, x.jsx)(n, {
                    to: `/subscription/plans`,
                    style: {
                        color: `var(--accent)`,
                        fontWeight: 700
                    },
                    children: `Choose a plan →`
                }), ` `, `Your staged add-ons stay in the cart and join the plan.`]
            })]
        }) : (0, x.jsxs)(`div`, {
            className: `sub-warn red`,
            children: [(0, x.jsx)(`span`, {
                className: `wi`,
                children: `⚠️`
            }), (0, x.jsx)(`div`, {
                children: t instanceof h && t.status === 400 ? t.message : `We could not price this change. Nothing has been ordered — please retry.`
            })]
        })
    }
    if (!e.data) return r ? (0, x.jsx)(`div`, {
        className: `sub-muted`,
        children: `Pricing…`
    }) : (0, x.jsx)(`div`, {
        className: `sub-muted`,
        children: `Your selection is saved — checking checkout availability…`
    });
    let i = e.data;
    return (0, x.jsxs)(x.Fragment, {
        children: [i.line_items.map(e => (0, x.jsxs)(`div`, {
            className: `sub-est-row`,
            children: [(0, x.jsx)(`span`, {
                className: `er-lbl`,
                children: e.label
            }), e.unit_price_display ? (0, x.jsx)(`span`, {
                className: `er-note`,
                children: e.unit_price_display
            }) : null, (0, x.jsx)(`span`, {
                className: `er-amt`,
                children: o(e.amount)
            })]
        }, e.label)), (0, x.jsxs)(`div`, {
            className: `sub-est-row`,
            children: [(0, x.jsx)(`span`, {
                className: `er-lbl`,
                children: `Subtotal`
            }), (0, x.jsx)(`span`, {
                className: `er-amt`,
                children: d(i.base)
            })]
        }), (0, x.jsxs)(`div`, {
            className: `sub-est-row`,
            children: [(0, x.jsx)(`span`, {
                className: `er-lbl`,
                children: `GST · CGST 9% + SGST 9%`
            }), (0, x.jsx)(`span`, {
                className: `er-amt`,
                children: d(i.gst)
            })]
        }), (0, x.jsxs)(`div`, {
            className: `sub-est-total`,
            children: [(0, x.jsx)(`span`, {
                className: `sub-muted`,
                children: `Total payable`
            }), (0, x.jsx)(`span`, {
                className: `er-amt`,
                children: d(i.total)
            })]
        }), (i.notes ? ? []).map(e => (0, x.jsx)(`div`, {
            className: `sub-note`,
            children: e
        }, e))]
    })
}

function O({
    cart: e,
    est: t,
    catalog: n,
    overview: r
}) {
    let i = n ? .plans ? ? [],
        a = n ? .addons ? ? [],
        o = r ? .subscription.plan_key ? ? null,
        s = i.find(e => e.plan_key === o) ? ? null,
        c = s ? .name ? ? r ? .subscription.plan_name ? ? `Current plan`,
        l = e.plan_key ? i.find(t => t.plan_key === e.plan_key) ? ? null : null,
        u = l ? .name ? ? e.plan_key ? ? ``,
        f = t ? .bundled_now ? ? [],
        p = new Set(f.map(e => e.feature_key)),
        m = (e.feature_keys ? ? []).filter(e => !p.has(e)).map(e => ({
            key: e,
            addon: a.find(t => t.feature_key === e) ? ? null,
            line: t ? .line_items.find(t => t.feature_key === e) ? ? null
        })),
        h = t ? .seat_count_billed != null && l ? Math.max(0, t.seat_count_billed - l.included_seats) : 0;
    return (0, x.jsxs)(`div`, {
        className: `sub-ch`,
        children: [e.plan_key ? (0, x.jsxs)(`div`, {
            className: `sub-ch-grp`,
            children: [(0, x.jsx)(`span`, {
                className: `sub-ch-k`,
                children: `Plan`
            }), (0, x.jsxs)(`div`, {
                className: `sub-ch-v`,
                children: [(0, x.jsxs)(`b`, {
                    children: [c, ` → `, u]
                }), s && l ? (0, x.jsxs)(`div`, {
                    className: `sub-muted`,
                    children: [s.price_display, ` → `, l.price_display, ` base`]
                }) : null]
            })]
        }) : null, e.plan_key && t ? .seat_count_billed != null ? (0, x.jsxs)(`div`, {
            className: `sub-ch-grp`,
            children: [(0, x.jsx)(`span`, {
                className: `sub-ch-k`,
                children: `Seats`
            }), (0, x.jsxs)(`div`, {
                className: `sub-ch-v`,
                children: [(0, x.jsxs)(`b`, {
                    children: [t.seat_count_billed, ` licensed`]
                }), (0, x.jsxs)(`div`, {
                    className: `sub-muted`,
                    children: [r ? `${r.seats.seats_used} employees today` : ``, e.seats ? ` + ${e.seats} for growth` : ``, l ? ` · ${l.included_seats} included in ${u}` : ``, h > 0 && l ? ` · ${h} extra @ ${d(l.per_extra_seat)}/mo` : ``]
                })]
            })]
        }) : null, e.intent === `seats` && e.seats ? (0, x.jsxs)(`div`, {
            className: `sub-ch-grp`,
            children: [(0, x.jsx)(`span`, {
                className: `sub-ch-k`,
                children: `Seats`
            }), (0, x.jsx)(`div`, {
                className: `sub-ch-v`,
                children: (0, x.jsxs)(`b`, {
                    children: [`+`, e.seats, ` seats`]
                })
            })]
        }) : null, m.length > 0 ? (0, x.jsxs)(`div`, {
            className: `sub-ch-grp`,
            children: [(0, x.jsx)(`span`, {
                className: `sub-ch-k`,
                children: `Adding`
            }), (0, x.jsx)(`div`, {
                className: `sub-ch-v`,
                children: m.map(({
                    key: e,
                    addon: t,
                    line: n
                }) => (0, x.jsxs)(`div`, {
                    children: [(0, x.jsxs)(`b`, {
                        children: [t ? .icon ? `${t.icon} ` : ``, t ? .name ? ? y(e)]
                    }), e === `bgv` && n ? (0, x.jsxs)(x.Fragment, {
                        children: [` `, (0, x.jsx)(`span`, {
                            className: `sub-muted`,
                            children: n.label
                        })]
                    }) : null, n ? .unit_price_display ? (0, x.jsxs)(x.Fragment, {
                        children: [` `, (0, x.jsx)(`span`, {
                            className: `sub-muted`,
                            children: n.unit_price_display
                        })]
                    }) : null]
                }, e))
            })]
        }) : null, f.length > 0 ? (0, x.jsxs)(`div`, {
            className: `sub-ch-grp free`,
            children: [(0, x.jsx)(`span`, {
                className: `sub-ch-k`,
                children: `Now bundled`
            }), (0, x.jsxs)(`div`, {
                className: `sub-ch-v`,
                children: [f.map(e => (0, x.jsxs)(`div`, {
                    children: [(0, x.jsx)(`b`, {
                        children: e.name
                    }), ` `, (0, x.jsxs)(`span`, {
                        className: `chip cp`,
                        children: [`included in `, u]
                    })]
                }, e.feature_key)), (0, x.jsx)(`div`, {
                    className: `sub-muted`,
                    children: `No longer billed separately once the new plan starts.`
                })]
            })]
        }) : null]
    })
}

function k({
    cart: e,
    est: t,
    catalog: n,
    overview: r,
    onSeats: i
}) {
    let a = n ? .plans.find(t => t.plan_key === e.plan_key) ? ? null,
        o = a ? .name ? ? e.plan_key ? ? ``,
        s = t ? .seat_count_billed != null && a ? Math.max(0, t.seat_count_billed - a.included_seats) : null,
        c = e.seats ? ? 0;
    return (0, x.jsxs)(x.Fragment, {
        children: [(0, x.jsx)(`div`, {
            className: `divider`
        }), (0, x.jsx)(`div`, {
            className: `sub-ct`,
            style: {
                fontSize: 13,
                marginBottom: 10
            },
            children: `Seats`
        }), (0, x.jsxs)(`div`, {
            className: `sub-seats`,
            children: [(0, x.jsxs)(`div`, {
                className: `sub-ch-row`,
                children: [(0, x.jsx)(`span`, {
                    children: `Employees today`
                }), (0, x.jsx)(`b`, {
                    children: r ? r.seats.seats_used : `—`
                })]
            }), (0, x.jsxs)(`div`, {
                className: `sub-ch-row`,
                children: [(0, x.jsxs)(`span`, {
                    children: [`Included in `, o]
                }), (0, x.jsx)(`b`, {
                    children: a ? .included_seats ? ? 0
                })]
            }), (0, x.jsxs)(`div`, {
                className: `sub-ch-row`,
                children: [(0, x.jsx)(`span`, {
                    children: `Extra seats billed`
                }), (0, x.jsx)(`b`, {
                    className: s ? `v-amber` : ``,
                    children: s == null ? `—` : s > 0 && a ? `${s} × ${d(a.per_extra_seat)}/mo` : s
                })]
            }), (0, x.jsxs)(`div`, {
                className: `sub-ch-row`,
                children: [(0, x.jsx)(`span`, {
                    children: `Add seats for growth`
                }), (0, x.jsxs)(`span`, {
                    className: `mk-qty`,
                    style: {
                        padding: `4px 6px`
                    },
                    children: [(0, x.jsx)(`button`, {
                        type: `button`,
                        className: `mk-step`,
                        "aria-label": `Fewer seats`,
                        onClick: () => i(c - 5),
                        children: `−`
                    }), (0, x.jsx)(`input`, {
                        className: `mk-qin`,
                        type: `number`,
                        min: 0,
                        value: c,
                        "aria-label": `Extra seats`,
                        onChange: e => i(Number.parseInt(e.target.value, 10) || 0)
                    }), (0, x.jsx)(`button`, {
                        type: `button`,
                        className: `mk-step`,
                        "aria-label": `More seats`,
                        onClick: () => i(c + 5),
                        children: `+`
                    })]
                })]
            })]
        })]
    })
}
export {
    C as t
};