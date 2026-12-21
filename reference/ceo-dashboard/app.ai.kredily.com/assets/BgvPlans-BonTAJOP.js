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
    p as r
} from "./useQuery-DNYBQ5CA.js";
import {
    t as i
} from "./createLucideIcon-BEDrRoWd.js";
import {
    t as a
} from "./check-C-6R51ME.js";
import {
    n as o,
    r as s,
    t as ee
} from "./shield-check-Cj-wOqJH.js";
import {
    t as c
} from "./bgv-tokens-Btd3u5kZ.js";
import {
    t as l
} from "./info-B4YokhJs.js";
import {
    t as u
} from "./triangle-alert-H5981UVF.js";
import {
    t as te
} from "./Modal-C3p2NS52.js";
import {
    Fi as d,
    Ii as ne,
    Ki as f,
    Mi as p,
    Ri as re,
    Ui as ie,
    ea as ae,
    fi as m,
    gi as oe,
    mi as h,
    na as g,
    qi as se,
    ta as ce
} from "./index-BxvwRR6o.js";
import {
    t as le
} from "./use-directory-license-t3M3r07u.js";
import {
    i as _,
    r as v,
    t as ue
} from "./CheckoutTab-DfYp5fwu.js";
var de = i(`circle-pause`, [
        [`circle`, {
            cx: `12`,
            cy: `12`,
            r: `10`,
            key: `1mglay`
        }],
        [`line`, {
            x1: `10`,
            x2: `10`,
            y1: `15`,
            y2: `9`,
            key: `c1nkhi`
        }],
        [`line`, {
            x1: `14`,
            x2: `14`,
            y1: `15`,
            y2: `9`,
            key: `h65svq`
        }]
    ]),
    y = i(`landmark`, [
        [`path`, {
            d: `M10 18v-7`,
            key: `wt116b`
        }],
        [`path`, {
            d: `M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z`,
            key: `yxxwt6`
        }],
        [`path`, {
            d: `M14 18v-7`,
            key: `vav6t3`
        }],
        [`path`, {
            d: `M18 18v-7`,
            key: `aexdmj`
        }],
        [`path`, {
            d: `M3 22h18`,
            key: `8prr45`
        }],
        [`path`, {
            d: `M6 18v-7`,
            key: `1ivflk`
        }]
    ]),
    b = i(`sparkles`, [
        [`path`, {
            d: `M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z`,
            key: `1s2grr`
        }],
        [`path`, {
            d: `M20 2v4`,
            key: `1rf3ol`
        }],
        [`path`, {
            d: `M22 4h-4`,
            key: `gwowj6`
        }],
        [`circle`, {
            cx: `4`,
            cy: `20`,
            r: `2`,
            key: `6kqj1y`
        }]
    ]),
    x = e(t(), 1),
    S = n();

function fe() {
    let e = h();
    return e ? .intent !== `addon` || !e.bgv ? null : Date.now() - e.created_at > C ? (m(), null) : {
        order_uu: e.order_uu,
        razorpay_order_id: e.razorpay_order_id,
        ...e.bgv
    }
}
var C = 1440 * 60 * 1e3;

function w(e, t) {
    return e.balances[t] ? ? 0
}

function T(e) {
    return `${e} BGV${e===1?``:`s`}`
}

function pe(e) {
    let t = e.trim();
    return t.startsWith(`-`) ? `−${p(t.slice(1))}` : p(t)
}

function E(e, t) {
    return e.coverage && e.coverage.length > 0 ? e.coverage.some(e => e.type === t) : e.allowed_check_types === null || e.allowed_check_types.includes(t)
}

function D(e, t) {
    return e.coverage ? .find(e => e.type === t)
}

function me(e, t) {
    let n = e.check_types.filter(e => E(t, e.key)).map(e => e.key);
    if (!t.runs) return {
        total: n.length,
        auto: null,
        hr: null
    };
    let r = n.filter(e => t.runs ? .[e] === `partner`).length;
    return {
        total: n.length,
        auto: r,
        hr: n.length - r
    }
}

function O({
    tone: e,
    icon: t,
    children: n,
    role: r
}) {
    return (0, S.jsxs)(`div`, {
        className: `bgvp-banner ${e}`,
        role: r,
        children: [(0, S.jsx)(`span`, {
            className: `ic`,
            "aria-hidden": `true`,
            children: t
        }), (0, S.jsx)(`div`, {
            children: n
        })]
    })
}

function k({
    compact: e = !1
}) {
    let t = d(),
        n = ne(),
        [r, i] = (0, x.useState)(null);
    if (t.isError) return (0, S.jsx)(O, {
        tone: `bad`,
        icon: (0, S.jsx)(u, {
            size: 16
        }),
        children: t.error instanceof g && t.error.status === 403 ? `Only your company’s account admin can see and buy BGV plans.` : `The BGV plans could not be loaded. Nothing on your account has changed — please retry.`
    });
    if (!t.data) return (0, S.jsx)(`div`, {
        className: `bgvp-muted`,
        children: `Loading plans…`
    });
    let a = t.data.bgv;
    if (!a || a.plans.length === 0) return (0, S.jsx)(`div`, {
        className: `bgvp-muted`,
        children: `BGV plans are not on sale yet — contact Kredily to get started.`
    });
    let o = a.plans.filter(e => w(a, e.code) > 0);
    return (0, S.jsxs)(`div`, {
        className: `bgvp-wrap`,
        children: [e ? null : (0, S.jsxs)(`div`, {
            className: `bgvp-hero`,
            children: [(0, S.jsxs)(`div`, {
                children: [(0, S.jsx)(`div`, {
                    className: `bgvp-h1`,
                    children: `Background Verification plans`
                }), (0, S.jsx)(`div`, {
                    className: `bgvp-sub`,
                    children: `Verify candidates and employees with checks run by our verification partners. Pay once per BGV: each one verifies one person with every check its plan includes, and never expires. Re-running a finished verification uses another BGV.`
                })]
            }), o.length > 0 ? (0, S.jsx)(`span`, {
                className: `bgvp-chip ok`,
                children: o.map(e => `${e.name} · ${T(w(a,e.code))} left`).join(`  ·  `)
            }) : a.current_plan ? (0, S.jsxs)(`span`, {
                className: `bgvp-chip warn`,
                children: [(0, S.jsx)(u, {
                    size: 12,
                    "aria-hidden": `true`
                }), `No BGVs left`]
            }) : null]
        }), (0, S.jsx)(A, {
            offer: a,
            canBuy: n === !0,
            onBuy: i
        }), a.addons.length > 0 ? (0, S.jsx)(he, {
            offer: a
        }) : null, n === !1 ? (0, S.jsx)(`div`, {
            className: `bgvp-muted`,
            children: `Online purchase is switched off for your account — contact your Kredily account manager to change your BGV plan.`
        }) : null, r ? (0, S.jsx)(j, {
            offer: a,
            initialPlan: r,
            onClose: () => i(null)
        }) : null]
    })
}

function A({
    offer: e,
    canBuy: t,
    onBuy: n
}) {
    let r = t => e.methods.filter(e => e.check_type === t),
        i = e.methods.some(e => e.coming_soon) || e.plans.some(e => (e.coverage ? ? []).some(e => e.coming_soon)),
        o = e.plans.some(e => e.runs),
        s = e.check_types.filter(t => e.plans.some(e => E(e, t.key))),
        ee = s.length,
        c = t => w(e, t.code) > 0 ? `cur` : void 0,
        l = (0, S.jsxs)(S.Fragment, {
            children: [(0, S.jsx)(`span`, {
                className: `bgvp-no`,
                "aria-hidden": `true`,
                children: `—`
            }), (0, S.jsx)(`span`, {
                className: `bgvp-sr`,
                children: `Not included`
            })]
        }),
        u = (0, S.jsxs)(S.Fragment, {
            children: [(0, S.jsx)(a, {
                className: `bgvp-yes`,
                size: 16,
                "aria-hidden": `true`
            }), (0, S.jsx)(`span`, {
                className: `bgvp-sr`,
                children: `Included`
            })]
        }),
        te = (e, t) => {
            if (!E(e, t)) return l;
            let n = e.runs ? .[t],
                r = D(e, t),
                i = [r ? .mode === `digital` ? `Digital` : r ? .mode === `physical` ? `Physical` : null, r ? .scope].filter(Boolean).join(` · `);
            return (0, S.jsxs)(S.Fragment, {
                children: [r ? .coming_soon ? (0, S.jsx)(`span`, {
                    className: `bgvp-soon`,
                    children: `Soon`
                }) : u, i ? (0, S.jsx)(`span`, {
                    className: `bgvp-cov`,
                    children: i
                }) : null, n ? (0, S.jsx)(`span`, {
                    className: `bgvp-run ${n===`partner`?`ok`:`idle`}`,
                    children: n === `partner` ? `Automatic` : `You verify`
                }) : null]
            })
        },
        d = t => {
            let n = r(t).map(e => ({
                    key: `m:${e.key}`,
                    label: e.label,
                    soon: e.coming_soon,
                    has: e => E(e, t)
                })),
                i = new Map;
            for (let n of e.plans)
                for (let e of n.checks ? ? []) e.type === t && !i.has(e.method) && i.set(e.method, e.label);
            for (let [e, r] of i) n.push({
                key: `c:${e}`,
                label: r,
                soon: !1,
                has: n => (n.checks ? ? []).some(n => n.type === t && n.method === e)
            });
            return n.map(t => (0, S.jsxs)(`tr`, {
                className: `bgvp-mrow`,
                children: [(0, S.jsx)(`th`, {
                    scope: `row`,
                    children: (0, S.jsxs)(`span`, {
                        className: `bgvp-ml${t.soon?` dim`:``}`,
                        children: [(0, S.jsx)(`span`, {
                            className: `bgvp-via`,
                            "aria-hidden": `true`,
                            children: `↳`
                        }), (0, S.jsx)(`span`, {
                            children: t.label
                        }), t.soon ? (0, S.jsxs)(`span`, {
                            className: `bgvp-soon`,
                            children: [(0, S.jsx)(b, {
                                size: 11,
                                "aria-hidden": `true`
                            }), `Coming soon`]
                        }) : null]
                    })
                }), e.plans.map(e => (0, S.jsx)(`td`, {
                    className: c(e),
                    children: t.has(e) ? t.soon ? (0, S.jsx)(`span`, {
                        className: `bgvp-soon`,
                        children: `Soon`
                    }) : u : l
                }, e.code))]
            }, t.key))
        };
    return (0, S.jsxs)(S.Fragment, {
        children: [(0, S.jsx)(`div`, {
            className: `bgvp-scroll`,
            children: (0, S.jsxs)(`table`, {
                className: `bgvp-tbl`,
                children: [(0, S.jsx)(`thead`, {
                    children: (0, S.jsxs)(`tr`, {
                        children: [(0, S.jsx)(`th`, {
                            scope: `col`,
                            children: (0, S.jsx)(`span`, {
                                className: `bgvp-cap`,
                                children: `Compare plans`
                            })
                        }), e.plans.map(r => {
                            let i = w(e, r.code);
                            return (0, S.jsx)(`th`, {
                                scope: `col`,
                                className: c(r),
                                children: (0, S.jsxs)(`div`, {
                                    className: `bgvp-ph`,
                                    children: [(0, S.jsx)(`span`, {
                                        className: `bgvp-pn`,
                                        children: r.name
                                    }), (0, S.jsx)(`span`, {
                                        className: `bgvp-pp`,
                                        children: r.price_display
                                    }), (0, S.jsx)(`span`, {
                                        className: `bgvp-pu`,
                                        children: r.price_unit
                                    }), (0, S.jsx)(`span`, {
                                        className: `bgvp-pc`,
                                        children: i > 0 ? `${T(i)} left` : `One person · ${me(e,r).total} of ${ee} checks`
                                    }), (0, S.jsxs)(`button`, {
                                        type: `button`,
                                        className: `btn bp bsm`,
                                        disabled: !t,
                                        onClick: () => n(r.code),
                                        children: [`Buy `, r.name, ` BGVs`]
                                    })]
                                })
                            }, r.code)
                        })]
                    })
                }), (0, S.jsxs)(`tbody`, {
                    children: [(0, S.jsx)(`tr`, {
                        className: `bgvp-sec`,
                        children: (0, S.jsx)(`td`, {
                            colSpan: e.plans.length + 1,
                            children: `Checks you can run`
                        })
                    }), s.map(t => (0, S.jsxs)(x.Fragment, {
                        children: [(0, S.jsxs)(`tr`, {
                            children: [(0, S.jsxs)(`th`, {
                                scope: `row`,
                                children: [t.label, r(t.key).length > 0 ? (0, S.jsx)(`span`, {
                                    className: `bgvp-how`,
                                    children: `You pick one method per person`
                                }) : null]
                            }), e.plans.map(e => (0, S.jsx)(`td`, {
                                className: c(e),
                                children: te(e, t.key)
                            }, e.code))]
                        }), d(t.key)]
                    }, t.key))]
                })]
            })
        }), o ? (0, S.jsxs)(`div`, {
            className: `bgvp-legend`,
            children: [(0, S.jsxs)(`span`, {
                children: [(0, S.jsx)(`span`, {
                    className: `bgvp-run ok`,
                    children: `Automatic`
                }), ` a verification partner runs the check and the result comes back by itself.`]
            }), (0, S.jsxs)(`span`, {
                children: [(0, S.jsx)(`span`, {
                    className: `bgvp-run idle`,
                    children: `You verify`
                }), ` your HR team checks the documents and marks it passed or failed.`]
            })]
        }) : null, i ? (0, S.jsxs)(`div`, {
            className: `bgvp-note`,
            children: [(0, S.jsx)(b, {
                className: `ic`,
                size: 18,
                "aria-hidden": `true`
            }), (0, S.jsxs)(`div`, {
                children: [(0, S.jsx)(`b`, {
                    children: `More ways to verify are on the way.`
                }), ` We are bringing more verification partners online. Methods marked `, (0, S.jsx)(`span`, {
                    className: `bgvp-soon`,
                    children: `Coming soon`
                }), ` switch on for your plan as soon as they launch — at no extra cost, nothing to set up.`]
            })]
        }) : null]
    })
}

function he({
    offer: e
}) {
    let t = t => e.plans.find(e => e.code === t) ? .name ? ? t;
    return (0, S.jsxs)(`div`, {
        children: [(0, S.jsx)(`div`, {
            className: `bgvp-scroll`,
            children: (0, S.jsxs)(`table`, {
                className: `bgvp-tbl bgvp-addons`,
                children: [(0, S.jsxs)(`thead`, {
                    children: [(0, S.jsx)(`tr`, {
                        className: `bgvp-sec`,
                        children: (0, S.jsx)(`td`, {
                            colSpan: 4,
                            children: `Add-ons`
                        })
                    }), (0, S.jsxs)(`tr`, {
                        children: [(0, S.jsx)(`th`, {
                            scope: `col`,
                            children: (0, S.jsx)(`span`, {
                                className: `bgvp-cap`,
                                children: `Extra check`
                            })
                        }), (0, S.jsx)(`th`, {
                            scope: `col`,
                            children: (0, S.jsx)(`span`, {
                                className: `bgvp-cap`,
                                children: `Price`
                            })
                        }), (0, S.jsx)(`th`, {
                            scope: `col`,
                            children: (0, S.jsx)(`span`, {
                                className: `bgvp-cap`,
                                children: `Bought with`
                            })
                        }), (0, S.jsx)(`th`, {
                            scope: `col`,
                            children: (0, S.jsx)(`span`, {
                                className: `bgvp-cap`,
                                children: `You have`
                            })
                        })]
                    })]
                }), (0, S.jsx)(`tbody`, {
                    children: e.addons.map(n => (0, S.jsxs)(`tr`, {
                        children: [(0, S.jsx)(`td`, {
                            children: n.coming_soon ? (0, S.jsxs)(`span`, {
                                className: `bgvp-ml`,
                                children: [(0, S.jsx)(`span`, {
                                    className: `bgvp-dim`,
                                    children: n.name
                                }), (0, S.jsx)(`span`, {
                                    className: `bgvp-soon`,
                                    children: `Coming soon`
                                })]
                            }) : n.name
                        }), (0, S.jsxs)(`td`, {
                            children: [(0, S.jsx)(`b`, {
                                children: n.price_display
                            }), ` `, (0, S.jsx)(`span`, {
                                className: `bgvp-muted`,
                                children: n.price_unit
                            })]
                        }), (0, S.jsx)(`td`, {
                            children: n.plans.map(t).join(`, `)
                        }), (0, S.jsx)(`td`, {
                            children: e.addon_balances[n.code] ? ? 0
                        })]
                    }, n.code))
                })]
            })
        }), (0, S.jsx)(`div`, {
            className: `bgvp-muted`,
            children: e.addons.every(e => e.coming_soon) ? `Add-ons are coming soon. Each will add its check to one verification and never expire.` : `Add them when you buy BGVs. Each add-on adds its check to one verification and never expires.`
        })]
    })
}

function j({
    offer: e,
    initialPlan: t,
    onClose: n
}) {
    let i = r(),
        [a] = (0, x.useState)(fe),
        [o, ne] = (0, x.useState)(a ? .plan ? ? (e.plans.some(e => e.code === t) ? t : e.plans[0] ? .code ? ? ``)),
        [f, h] = (0, x.useState)(a ? .quantity ? ? 1),
        [y, b] = (0, x.useState)(null),
        [C, E] = (0, x.useState)(``),
        [D, k] = (0, x.useState)(``),
        [A, he] = (0, x.useState)(a ? .addons ? ? {}),
        [j, M] = (0, x.useState)(null),
        [_e, ve] = (0, x.useState)(null),
        [N, P] = (0, x.useState)(a ? .order_uu ? ? null),
        F = (0, x.useRef)(a),
        [ye, I] = (0, x.useState)(!1),
        [be, xe] = (0, x.useState)(!1),
        [L, Se] = (0, x.useState)(!1),
        [Ce, we] = (0, x.useState)(!1),
        R = (0, x.useRef)(!1),
        [Te, Ee] = (0, x.useState)(!1),
        [De, z] = (0, x.useState)(null),
        B = ie(),
        V = re(),
        Oe = ae(),
        ke = d().data ? .gst_rate,
        H = se(N, {
            poll: N !== null && !L && !Ce
        }),
        Ae = _(H.data ? .payment_status),
        je = H.data ? v(H.data) : null,
        U = Ae && je === `activating`,
        Me = a !== null && N === a.order_uu && !H.data && H.error instanceof g && [403, 404].includes(H.error.status);
    (0, x.useEffect)(() => {
        Me && (m(), F.current = null, P(null))
    }, [Me]), (0, x.useEffect)(() => {
        if (!U) return;
        let e = window.setTimeout(() => we(!0), ue);
        return () => window.clearTimeout(e)
    }, [U]);
    let Ne = e.addons.filter(e => e.plans.includes(o) && !e.coming_soon),
        W = (0, x.useMemo)(() => {
            let t = Object.fromEntries(e.addons.filter(e => e.plans.includes(o) && !e.coming_soon && (A[e.code] ? ? 0) > 0).map(e => [e.code, A[e.code]]));
            return Object.keys(t).length > 0 ? t : void 0
        }, [e.addons, o, A]),
        G = (e, t) => he(n => ({ ...n,
            [e.code]: Math.max(0, Math.min(999, Number.isFinite(t) ? t : 0))
        })),
        Pe = {
            intent: `addon`,
            feature_keys: [`bgv`],
            quantity: f,
            bgv_plan: o,
            bgv_addons: W,
            coupon_code: D || void 0
        },
        {
            mutate: Fe,
            reset: Ie
        } = B,
        {
            reset: Le
        } = V;
    (0, x.useEffect)(() => {
        if (!o || N) return;
        Ie(), Le();
        let e = window.setTimeout(() => Fe({
            intent: `addon`,
            feature_keys: [`bgv`],
            quantity: f,
            bgv_plan: o,
            bgv_addons: W,
            coupon_code: D || void 0
        }, {
            onError: e => {
                !(e instanceof g) || e.code !== `COUPON_INVALID` || !D || (M(e.message), k(e => e === D ? `` : e))
            }
        }), 250);
        return () => window.clearTimeout(e)
    }, [o, f, W, D, N, Fe, Ie, Le]), (0, x.useEffect)(() => {
        if (!H.data) return;
        let e = v(H.data),
            t = _(H.data.payment_status) && e === `active`;
        !t && e !== `held` || (Se(!0), m(), t && (i.invalidateQueries({
            queryKey: [`bgv`]
        }), i.invalidateQueries({
            queryKey: ce.catalog()
        })))
    }, [H.data, i]);
    let K = e => {
            M(null), E(e), k(e)
        },
        q = B.data,
        Re = q ? .gst_percent ? ? (ke === void 0 ? 18 : Number((ke * 100).toFixed(2))),
        J = y !== null && Number(y) !== f,
        Y = q ? .gateway ? .offline_required === !0 || V.error instanceof g && V.error.code === `OFFLINE_REQUIRED`,
        X = e.plans.find(e => e.code === o),
        ze = `${X?.name??``} × ${T(f)}`.trim(),
        Z = async () => {
            if (!(R.current || !q && !F.current)) {
                R.current = !0, ve(null), I(!1);
                try {
                    if (!await le()) {
                        ve(`Could not load the payment window. Check your connection and retry — nothing has been charged.`);
                        return
                    }
                    let e = F.current;
                    if (!e) {
                        let t = await V.mutateAsync(Pe).catch(() => null);
                        if (!t) return;
                        F.current = t, oe({
                            order_uu: t.order_uu,
                            razorpay_order_id: t.razorpay_order_id,
                            intent: t.intent,
                            bgv: {
                                plan: o,
                                quantity: f,
                                addons: W,
                                key_id: t.key_id,
                                amount_paisa: t.amount_paisa,
                                currency: t.currency
                            }
                        }), P(t.order_uu), e = t
                    }
                    let t = window.Razorpay;
                    new t({
                        key: e.key_id,
                        amount: e.amount_paisa,
                        currency: e.currency,
                        order_id: e.razorpay_order_id,
                        name: `Kredily`,
                        description: `${T(f)} ${X?.name??``}`.trim(),
                        theme: {
                            color: `#5b5bff`
                        },
                        handler: t => {
                            xe(!0), Oe.mutate({
                                order_uu: e.order_uu,
                                ...t
                            })
                        },
                        modal: {
                            ondismiss: () => I(!0)
                        }
                    }).open()
                } finally {
                    R.current = !1
                }
            }
        },
        Be = async () => {
            if (!Te) {
                Ee(!0), z(null);
                try {
                    let e = await H.refetch(),
                        t = e.data;
                    if (e.error || !t) {
                        z(`Could not check whether this order was paid. Try again in a moment; nothing new has been started.`);
                        return
                    }
                    if (_(t.payment_status) || v(t) === `held`) {
                        z(`This order was paid, so it was not cancelled. You do not need to pay again.`);
                        return
                    }
                    m(), F.current = null, I(!1), P(null)
                } finally {
                    Ee(!1)
                }
            }
        },
        Q, $;
    if (L && H.data && je === `held`) Q = (0, S.jsxs)(O, {
        tone: `bad`,
        role: `status`,
        icon: (0, S.jsx)(de, {
            size: 16
        }),
        children: [(0, S.jsx)(`b`, {
            children: `Payment received. Adding your BGVs is on hold, our team will contact you.`
        }), ` `, `We will reach out within 1 working day. You do not need to pay again.`]
    }), $ = (0, S.jsxs)(`div`, {
        className: `bgvp-foot`,
        children: [(0, S.jsx)(`a`, {
            href: `/subscription/billing`,
            className: `btn bs bsm`,
            children: `View in billing`
        }), (0, S.jsx)(`button`, {
            type: `button`,
            className: `btn bp bsm`,
            onClick: n,
            children: `Close`
        })]
    });
    else if (L && H.data) Q = (0, S.jsxs)(`div`, {
        className: `bgvp-done`,
        children: [(0, S.jsx)(s, {
            className: `big`,
            size: 40,
            "aria-hidden": `true`
        }), (0, S.jsxs)(`div`, {
            className: `t`,
            children: [T(f), ` `, X ? .name, ` added`]
        }), (0, S.jsxs)(`div`, {
            className: `bgvp-muted`,
            children: [p(H.data.total), ` paid. Each BGV verifies one person with every check the `, X ? .name, ` plan includes, and never expires.`]
        }), W ? (0, S.jsxs)(`div`, {
            className: `bgvp-muted`,
            children: [`Add-ons added: `, e.addons.filter(e => W[e.code]).map(e => `${e.name} × ${W[e.code]}`).join(`, `), `.`]
        }) : null]
    }), $ = (0, S.jsxs)(`div`, {
        className: `bgvp-foot`,
        children: [(0, S.jsx)(`a`, {
            href: `/subscription/billing`,
            className: `btn bs bsm`,
            children: `View in billing`
        }), (0, S.jsx)(`a`, {
            href: `/verification`,
            className: `btn bp bsm`,
            children: `Start verifying`
        })]
    });
    else if (N && U) Q = (0, S.jsxs)(O, {
        tone: `warn`,
        role: `status`,
        icon: (0, S.jsx)(c, {
            size: 16
        }),
        children: [(0, S.jsx)(`b`, {
            children: `Payment received. Adding your BGVs…`
        }), ` `, Ce ? `This is taking longer than usual. Refresh this page to check again.` : `This updates by itself.`, ` `, `We will email you when they are added. You do not need to pay again.`]
    }), $ = (0, S.jsxs)(`div`, {
        className: `bgvp-foot`,
        children: [(0, S.jsx)(`a`, {
            href: `/subscription/billing`,
            className: `btn bs bsm`,
            children: `View in billing`
        }), (0, S.jsx)(`button`, {
            type: `button`,
            className: `btn bp bsm`,
            onClick: n,
            children: `Close`
        })]
    });
    else if (N) {
        let t = H.data ? .razorpay.order_status,
            r = !!H.data ? .razorpay.last_payment_error,
            i = t === `created` && !r && !be && (ye || a !== null),
            o = (0, S.jsxs)(`div`, {
                className: `bgvp-lines`,
                children: [(0, S.jsxs)(`div`, {
                    className: `fixed`,
                    children: [(0, S.jsx)(`span`, {
                        children: ze
                    }), (0, S.jsxs)(`span`, {
                        children: [`Order `, N.slice(0, 8)]
                    })]
                }), W ? e.addons.filter(e => W[e.code]).map(e => (0, S.jsxs)(`div`, {
                    children: [(0, S.jsxs)(`span`, {
                        children: [e.name, ` × `, W[e.code]]
                    }), (0, S.jsx)(`span`, {})]
                }, e.code)) : null, H.data ? (0, S.jsxs)(`div`, {
                    className: `tot`,
                    children: [(0, S.jsx)(`span`, {
                        children: `Total incl. GST`
                    }), (0, S.jsx)(`span`, {
                        children: p(H.data.total)
                    })]
                }) : null]
            });
        i ? (Q = (0, S.jsxs)(`div`, {
            className: `bgvp-form`,
            children: [(0, S.jsx)(O, {
                tone: `info`,
                role: `status`,
                icon: (0, S.jsx)(l, {
                    size: 16
                }),
                children: ye ? `You closed the payment window. Nothing has been charged.` : `This order is waiting for payment. Nothing has been charged.`
            }), De ? (0, S.jsx)(O, {
                tone: `warn`,
                role: `alert`,
                icon: (0, S.jsx)(u, {
                    size: 16
                }),
                children: De
            }) : null, o]
        }), $ = (0, S.jsxs)(`div`, {
            className: `bgvp-foot`,
            children: [(0, S.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                disabled: Te,
                onClick: Be,
                children: `Cancel order`
            }), (0, S.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                disabled: !F.current,
                onClick: Z,
                children: `Resume payment`
            })]
        })) : (Q = (0, S.jsxs)(`div`, {
            className: `bgvp-form`,
            children: [r ? (0, S.jsxs)(O, {
                tone: `warn`,
                icon: (0, S.jsx)(u, {
                    size: 16
                }),
                children: [(0, S.jsx)(`b`, {
                    children: `Waiting for your payment to confirm.`
                }), ` A previous attempt did not go through and was not charged; you can try again.`]
            }) : be || t != null && t !== `created` ? (0, S.jsxs)(O, {
                tone: `warn`,
                icon: (0, S.jsx)(c, {
                    size: 16
                }),
                children: [(0, S.jsx)(`b`, {
                    children: `Waiting for your payment to confirm.`
                }), ` This updates by itself — if you completed the payment, do not pay again.`]
            }) : (0, S.jsxs)(O, {
                tone: `info`,
                icon: (0, S.jsx)(c, {
                    size: 16
                }),
                children: [(0, S.jsx)(`b`, {
                    children: `Waiting for your payment to confirm.`
                }), ` This updates by itself.`]
            }), o]
        }), $ = (0, S.jsxs)(`div`, {
            className: `bgvp-foot`,
            children: [(0, S.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: n,
                children: `Close`
            }), r ? (0, S.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                disabled: !F.current,
                onClick: Z,
                children: `Pay again`
            }) : null]
        }))
    } else Q = (0, S.jsxs)(`div`, {
        className: `bgvp-form`,
        children: [(0, S.jsxs)(`div`, {
            children: [(0, S.jsx)(`div`, {
                className: `bgvp-lbl`,
                children: `Plan`
            }), (0, S.jsx)(`div`, {
                className: `bgvp-plans`,
                role: `radiogroup`,
                "aria-label": `BGV plan`,
                children: e.plans.map(t => {
                    let n = me(e, t),
                        r = w(e, t.code);
                    return (0, S.jsxs)(`label`, {
                        className: `bgvp-opt${o===t.code?` on`:``}`,
                        children: [(0, S.jsx)(`input`, {
                            type: `radio`,
                            name: `bgv-buy-plan`,
                            value: t.code,
                            checked: o === t.code,
                            onChange: () => {
                                ne(t.code), M(null)
                            }
                        }), (0, S.jsx)(`span`, {
                            className: `rd`,
                            "aria-hidden": `true`
                        }), (0, S.jsxs)(`span`, {
                            className: `t`,
                            children: [(0, S.jsx)(`b`, {
                                children: t.name
                            }), (0, S.jsxs)(`small`, {
                                children: [`${n.total} check${n.total===1?``:`s`}`, n.auto === null ? `` : ` · ${n.auto} automatic`]
                            }), r > 0 ? (0, S.jsxs)(`small`, {
                                children: [`You have `, T(r), ` left`]
                            }) : null]
                        }), (0, S.jsxs)(`span`, {
                            className: `p`,
                            children: [t.price_display, (0, S.jsx)(`small`, {
                                children: t.price_unit
                            })]
                        })]
                    }, t.code)
                })
            })]
        }), (0, S.jsxs)(`div`, {
            children: [(0, S.jsx)(`div`, {
                className: `bgvp-lbl`,
                children: `Number of BGVs`
            }), (0, S.jsxs)(`div`, {
                className: `bgvp-row`,
                children: [(0, S.jsx)(`button`, {
                    type: `button`,
                    className: `bgvp-step`,
                    "aria-label": `Fewer BGVs`,
                    onClick: () => {
                        b(null), h(e => Math.max(1, e - 1))
                    },
                    children: `−`
                }), (0, S.jsx)(`input`, {
                    className: `bgvp-in qty`,
                    type: `number`,
                    min: 1,
                    max: 999,
                    value: y ? ? f,
                    "aria-label": `Number of BGVs`,
                    onChange: e => {
                        b(e.target.value);
                        let t = Number.parseInt(e.target.value, 10);
                        t >= 1 && h(Math.min(999, t))
                    },
                    onBlur: () => b(null)
                }), (0, S.jsx)(`button`, {
                    type: `button`,
                    className: `bgvp-step`,
                    "aria-label": `More BGVs`,
                    onClick: () => {
                        b(null), h(e => Math.min(999, e + 1))
                    },
                    children: `+`
                }), (0, S.jsx)(`span`, {
                    className: `bgvp-muted`,
                    children: `1 BGV verifies 1 person`
                })]
            }), J ? (0, S.jsx)(`div`, {
                className: `bgvp-cerr`,
                role: `alert`,
                children: `Enter a whole number from 1 to 999.`
            }) : null]
        }), Ne.length > 0 ? (0, S.jsxs)(`div`, {
            children: [(0, S.jsx)(`div`, {
                className: `bgvp-lbl`,
                children: `Add-ons`
            }), (0, S.jsx)(`div`, {
                className: `bgvp-adds`,
                children: Ne.map(e => (0, S.jsxs)(`div`, {
                    className: `bgvp-add`,
                    children: [(0, S.jsxs)(`span`, {
                        className: `l`,
                        children: [(0, S.jsx)(`b`, {
                            children: e.name
                        }), (0, S.jsxs)(`span`, {
                            children: [e.price_display, ` `, e.price_unit]
                        })]
                    }), (0, S.jsxs)(`div`, {
                        className: `bgvp-row`,
                        children: [(0, S.jsx)(`button`, {
                            type: `button`,
                            className: `bgvp-step`,
                            "aria-label": `Fewer ${e.name}`,
                            onClick: () => G(e, (A[e.code] ? ? 0) - 1),
                            children: `−`
                        }), (0, S.jsx)(`input`, {
                            className: `bgvp-in qty`,
                            type: `number`,
                            min: 0,
                            max: 999,
                            value: A[e.code] ? ? 0,
                            "aria-label": `${e.name} add-ons`,
                            onChange: t => G(e, Number.parseInt(t.target.value, 10))
                        }), (0, S.jsx)(`button`, {
                            type: `button`,
                            className: `bgvp-step`,
                            "aria-label": `More ${e.name}`,
                            onClick: () => G(e, (A[e.code] ? ? 0) + 1),
                            children: `+`
                        })]
                    })]
                }, e.code))
            })]
        }) : null, (0, S.jsxs)(`div`, {
            children: [(0, S.jsx)(`div`, {
                className: `bgvp-lbl`,
                children: `Coupon`
            }), (0, S.jsxs)(`div`, {
                className: `bgvp-row`,
                children: [(0, S.jsx)(`input`, {
                    className: `bgvp-in code`,
                    placeholder: `Coupon code`,
                    "aria-label": `Coupon code`,
                    value: C,
                    maxLength: 40,
                    "aria-invalid": j ? !0 : void 0,
                    onChange: e => {
                        E(e.target.value), M(null)
                    },
                    onKeyDown: e => {
                        e.key === `Enter` && C.trim() && K(C.trim().toUpperCase())
                    }
                }), D && C.trim().toUpperCase() === D ? (0, S.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    onClick: () => K(``),
                    children: `Remove`
                }) : (0, S.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    disabled: !C.trim(),
                    onClick: () => K(C.trim().toUpperCase()),
                    children: `Apply`
                })]
            }), j ? (0, S.jsx)(`div`, {
                className: `bgvp-cerr`,
                role: `alert`,
                children: j
            }) : null]
        }), (0, S.jsxs)(`div`, {
            "aria-live": `polite`,
            children: [J ? (0, S.jsx)(`div`, {
                className: `bgvp-placeholder`,
                children: `Enter how many BGVs to see the price`
            }) : B.isError && !(B.error instanceof g && B.error.code === `COUPON_INVALID`) ? (0, S.jsx)(O, {
                tone: `bad`,
                role: `alert`,
                icon: (0, S.jsx)(u, {
                    size: 16
                }),
                children: B.error instanceof g && B.error.status === 400 ? B.error.message : `We could not price this order. Nothing has been charged — please retry.`
            }) : (0, S.jsxs)(`div`, {
                className: `bgvp-lines`,
                children: [(0, S.jsxs)(`div`, {
                    className: `fixed`,
                    children: [(0, S.jsx)(`span`, {
                        children: ze
                    }), (0, S.jsx)(`span`, {
                        children: `you’re buying`
                    })]
                }), !q || B.isPending ? (0, S.jsxs)(`div`, {
                    children: [(0, S.jsx)(`span`, {
                        className: `bgvp-muted`,
                        children: `Pricing…`
                    }), (0, S.jsx)(`span`, {})]
                }) : (0, S.jsxs)(S.Fragment, {
                    children: [q.line_items.map(e => (0, S.jsxs)(`div`, {
                        children: [(0, S.jsxs)(`span`, {
                            className: `l`,
                            children: [e.label, e.unit_price_display ? (0, S.jsx)(`span`, {
                                className: `n`,
                                children: e.unit_price_display
                            }) : null]
                        }), (0, S.jsx)(`span`, {
                            className: `a`,
                            children: pe(e.amount)
                        })]
                    }, e.label)), (0, S.jsxs)(`div`, {
                        children: [(0, S.jsxs)(`span`, {
                            className: `l`,
                            children: [`GST `, Re, `%`]
                        }), (0, S.jsx)(`span`, {
                            className: `a`,
                            children: p(q.gst)
                        })]
                    }), (0, S.jsxs)(`div`, {
                        className: `tot`,
                        children: [(0, S.jsx)(`span`, {
                            className: `l`,
                            children: `Total payable`
                        }), (0, S.jsx)(`span`, {
                            className: `a`,
                            children: p(q.total)
                        })]
                    })]
                })]
            }), !J && q && !B.isPending ? (q.notes ? ? []).map(e => (0, S.jsx)(`div`, {
                className: `bgvp-muted bgvp-note-line`,
                children: e
            }, e)) : null]
        }), _e ? (0, S.jsx)(O, {
            tone: `bad`,
            icon: (0, S.jsx)(u, {
                size: 16
            }),
            children: _e
        }) : null, V.isError && !Y ? (0, S.jsx)(O, {
            tone: `bad`,
            icon: (0, S.jsx)(u, {
                size: 16
            }),
            children: V.error instanceof g && V.error.status !== 502 ? V.error.message : `The payment gateway did not accept the order. Nothing has been charged — please retry.`
        }) : null, Y ? (0, S.jsx)(ge, {
            input: Pe
        }) : null]
    }), $ = (0, S.jsxs)(`div`, {
        className: `bgvp-foot`,
        children: [(0, S.jsx)(`button`, {
            type: `button`,
            className: `btn bs bsm`,
            onClick: n,
            children: `Cancel`
        }), Y ? null : (0, S.jsx)(`button`, {
            type: `button`,
            className: `btn bp bsm`,
            disabled: !q || J || B.isPending || V.isPending,
            onClick: Z,
            children: V.isPending ? `Creating your order…` : q && !J ? `Pay ${p(q.total)} securely` : `Pay securely`
        })]
    });
    return (0, S.jsx)(te, {
        open: !0,
        onOpenChange: e => {
            e || n()
        },
        icon: (0, S.jsx)(ee, {
            size: 18,
            "aria-hidden": `true`
        }),
        title: `Buy BGVs`,
        subtitle: `Pay once per BGV — one person verified with every check its plan includes. BGVs never expire.`,
        footer: $,
        className: `bgvp-modal`,
        children: Q
    })
}

function ge({
    input: e
}) {
    let t = f();
    return t.data ? (0, S.jsxs)(O, {
        tone: `info`,
        icon: (0, S.jsx)(o, {
            size: 16
        }),
        children: [(0, S.jsx)(`b`, {
            children: t.data.already_requested ? `Already requested.` : `Quote request sent.`
        }), ` `, `Our team will reach out with an invoice for `, p(t.data.total), `. Nothing has been charged.`]
    }) : (0, S.jsxs)(O, {
        tone: `info`,
        icon: (0, S.jsx)(y, {
            size: 16
        }),
        children: [`This order is above the online payment limit. Request an invoice and our team will complete it with you.`, ` `, (0, S.jsx)(`button`, {
            type: `button`,
            className: `btn bs bsm`,
            disabled: t.isPending,
            onClick: () => t.mutate(e),
            children: t.isPending ? `Sending…` : `Request an invoice`
        })]
    })
}
export {
    k as t
};