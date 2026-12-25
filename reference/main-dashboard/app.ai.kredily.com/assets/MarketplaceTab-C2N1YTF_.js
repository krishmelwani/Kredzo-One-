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
    Fi as i,
    Hi as a,
    Ji as o,
    Mi as s,
    Qi as c,
    Vi as l,
    da as u,
    di as d,
    hi as f,
    ki as p,
    na as m,
    pi as h,
    zi as g
} from "./index-CDYoroAT.js";
var _ = e(t(), 1),
    v = r();

function y(e, t) {
    return (e ? .intent === `cart` || e ? .intent === `plan_upgrade`) && e.plan_key || t
}
var b = e => s(String(e));

function x() {
    let e = i(),
        t = o(),
        r = l(),
        s = u(),
        c = a(),
        p = g(),
        [m, x] = (0, _.useState)(() => h()),
        [C, w] = (0, _.useState)(``),
        [T, E] = (0, _.useState)(`all`),
        [D, O] = (0, _.useState)(!1);
    if ((0, _.useEffect)(() => {
            let e = () => x(h());
            return window.addEventListener(`focus`, e), () => window.removeEventListener(`focus`, e)
        }, []), e.isError || t.isError || r.isError) return (0, v.jsx)(`div`, {
        className: `sub-card`,
        children: (0, v.jsxs)(`div`, {
            className: `sub-warn red`,
            children: [(0, v.jsx)(`span`, {
                className: `wi`,
                children: `⚠️`
            }), (0, v.jsxs)(`div`, {
                children: [(0, v.jsx)(`b`, {
                    children: `The marketplace could not be loaded.`
                }), ` This is a load failure, not an empty catalogue — nothing you already own has changed.`]
            })]
        })
    });
    if (!e.data || !t.data || !r.data) return (0, v.jsx)(`div`, {
        className: `sub-card`,
        children: (0, v.jsx)(`div`, {
            className: `sub-muted`,
            children: `Loading add-ons…`
        })
    });
    let k = t.data.seats ? .seats_used ? ? 0,
        A = t.data.subscription ? .plan_key ? ? null,
        j = y(m, A),
        M = e.data.plans.find(e => e.plan_key === j) ? ? null,
        N = j !== A,
        P = !N && c ? .key === j ? c : null,
        F = (N ? M ? .name : P ? .name ? ? M ? .name) ? ? `your plan`,
        I = N ? M ? .features ? ? [] : P ? .features ? ? M ? .features ? ? [],
        L = r.data.filter(e => e.allowed),
        R = new Set(L.map(e => e.feature_key)),
        z = new Map(L.filter(e => e.source === `trial`).map(e => [e.feature_key, e.expires_on ? ? ``])),
        B = new Set([...s.data ? .trials_used ? ? [], ...(s.data ? .entitlements ? ? []).filter(e => e.source === `trial`).map(e => e.feature_key)]),
        V = new Set(I),
        H = new Set(m ? .intent === `cart` || m ? .intent === `addon` ? m.feature_keys ? ? [] : []),
        U = e.data.addons.filter(e => e.feature_key !== `bgv`),
        W = U.filter(e => !V.has(e.feature_key)),
        G = U.filter(e => V.has(e.feature_key)),
        K = W.filter(e => R.has(e.feature_key)),
        q = [...new Set(W.map(e => e.category ? ? `Other`))],
        J = C.trim().toLowerCase(),
        Y = W.filter(e => (T === `all` || (e.category ? ? `Other`) === T) && (!J || `${e.name??e.feature_key} ${e.blurb??``} ${e.category??``}`.toLowerCase().includes(J))),
        X = e => {
            let t = m ? .intent === `cart` || m ? .intent === `plan_upgrade`,
                n = t ? m.plan_key : void 0,
                r = t ? m.years : void 0,
                i = m ? .intent === `cart` ? m.seats : void 0,
                a = t ? m.coupon_code : void 0,
                o = [...e].filter(e => e !== `bgv`),
                s = n ? {
                    intent: `cart`,
                    plan_key: n,
                    years: r,
                    seats: i,
                    feature_keys: o,
                    coupon_code: a
                } : {
                    intent: `addon`,
                    feature_keys: o
                };
            if (!n && o.length === 0) {
                d(), x(null);
                return
            }
            f(s), x(s)
        },
        Z = e => X(new Set([...H, e])),
        Q = e => {
            let t = new Set(H);
            t.delete(e), X(t)
        },
        $ = H.size + ((m ? .intent === `cart` || m ? .intent === `plan_upgrade`) && m.plan_key ? 1 : 0);
    return (0, v.jsxs)(`div`, {
        className: `sub-mkwrap`,
        children: [(0, v.jsxs)(`div`, {
            className: `sub-mk-hero`,
            children: [(0, v.jsxs)(`div`, {
                children: [(0, v.jsx)(`div`, {
                    className: `sub-mk-h1`,
                    children: `Add-ons`
                }), (0, v.jsxs)(`div`, {
                    className: `sub-mk-sub`,
                    children: [`Everything that isn't already bundled in `, (0, v.jsx)(`b`, {
                        children: F
                    }), N ? (0, v.jsxs)(v.Fragment, {
                        children: [` `, (0, v.jsx)(`span`, {
                            className: `chip cw`,
                            children: `staged in cart`
                        })]
                    }) : null, `. Add it yourself — pay only for what you switch on.`]
                })]
            }), (0, v.jsxs)(`div`, {
                className: `sub-mk-heroR`,
                children: [(0, v.jsxs)(`div`, {
                    className: `sub-kpi`,
                    children: [(0, v.jsx)(`span`, {
                        className: `sub-lbl`,
                        children: `Active add-ons`
                    }), (0, v.jsx)(`b`, {
                        className: `v-brand`,
                        children: K.length
                    })]
                }), (0, v.jsxs)(`div`, {
                    className: `sub-kpi`,
                    children: [(0, v.jsx)(`span`, {
                        className: `sub-lbl`,
                        children: `Bundled in plan`
                    }), (0, v.jsx)(`b`, {
                        className: `v-green`,
                        children: G.length
                    })]
                }), (0, v.jsxs)(`div`, {
                    className: `sub-kpi`,
                    children: [(0, v.jsx)(`span`, {
                        className: `sub-lbl`,
                        children: `Available to add`
                    }), (0, v.jsx)(`b`, {
                        children: W.length
                    })]
                })]
            })]
        }), (0, v.jsxs)(`div`, {
            className: `sub-mk-bar`,
            children: [(0, v.jsxs)(`span`, {
                className: `srch`,
                children: [(0, v.jsxs)(`svg`, {
                    viewBox: `0 0 20 20`,
                    fill: `none`,
                    stroke: `currentColor`,
                    strokeWidth: `2`,
                    children: [(0, v.jsx)(`circle`, {
                        cx: `9`,
                        cy: `9`,
                        r: `6`
                    }), (0, v.jsx)(`path`, {
                        d: `M14 14l4 4`
                    })]
                }), (0, v.jsx)(`input`, {
                    placeholder: `Search add-ons…`,
                    value: C,
                    onChange: e => w(e.target.value),
                    "aria-label": `Search add-ons`
                })]
            }), (0, v.jsxs)(`div`, {
                className: `sub-mk-chips`,
                children: [(0, v.jsx)(`button`, {
                    type: `button`,
                    className: `sub-mk-chip${T===`all`?` on`:``}`,
                    onClick: () => E(`all`),
                    children: `All`
                }), q.map(e => (0, v.jsx)(`button`, {
                    type: `button`,
                    className: `sub-mk-chip${T===e?` on`:``}`,
                    onClick: () => E(e),
                    children: e
                }, e))]
            })]
        }), p && !N && P ? (0, v.jsxs)(`div`, {
            className: `sub-mk-elite`,
            children: [(0, v.jsx)(`span`, {
                className: `mk-el-ic`,
                children: `👑`
            }), p.save_positive ? (0, v.jsxs)(v.Fragment, {
                children: [(0, v.jsxs)(`div`, {
                    children: [(0, v.jsxs)(`b`, {
                        children: [`Elite bundles `, p.count, ` of these add-ons`]
                    }), ` — adding them one by one costs `, (0, v.jsxs)(`b`, {
                        children: [b(p.ala_carte_monthly), `/mo`]
                    }), `; Elite is`, ` `, (0, v.jsxs)(`b`, {
                        children: [b(p.delta_monthly), `/mo`]
                    }), ` more than your plan.`, (0, v.jsxs)(`div`, {
                        className: `sub-muted`,
                        children: [`Elite pricing · `, p.price_display, `. Live Tracking, Hiring OS and BGV stay metered on every plan.`]
                    })]
                }), (0, v.jsxs)(`span`, {
                    className: `mk-el-save`,
                    children: [`Save `, b(p.save_monthly), `/mo`]
                })]
            }) : (0, v.jsxs)(`div`, {
                children: [(0, v.jsxs)(`b`, {
                    children: [`Elite bundles `, p.count, ` add-ons into one plan`]
                }), ` — get everything included, no individual purchases needed.`, (0, v.jsxs)(`div`, {
                    className: `sub-muted`,
                    children: [`Elite pricing · `, p.price_display, `. Live Tracking, Hiring OS and BGV stay metered on every plan.`]
                })]
            }), (0, v.jsx)(n, {
                to: `/subscription/plans`,
                className: `btn bp bsm`,
                children: p.save_positive ? `Switch to Elite →` : `Explore Elite →`
            })]
        }) : null, Y.length === 0 ? (0, v.jsxs)(`div`, {
            className: `sub-mk-empty`,
            children: [`🔍`, (0, v.jsxs)(`div`, {
                children: [`No add-on matches “`, C, `”.`]
            }), (0, v.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: () => w(``),
                children: `Clear search`
            })]
        }) : q.filter(e => Y.some(t => (t.category ? ? `Other`) === e)).map(e => (0, v.jsxs)(`div`, {
            children: [(0, v.jsxs)(`div`, {
                className: `sub-mk-cat`,
                children: [e, (0, v.jsx)(`span`, {
                    children: Y.filter(t => (t.category ? ? `Other`) === e).length
                })]
            }), (0, v.jsx)(`div`, {
                className: `sub-mk-grid`,
                children: Y.filter(t => (t.category ? ? `Other`) === e).map(e => (0, v.jsx)(S, {
                    addon: e,
                    employees: k,
                    owned: R.has(e.feature_key),
                    trialEnd: z.get(e.feature_key) ? ? null,
                    trialUsed: B.has(e.feature_key),
                    staged: H.has(e.feature_key),
                    onAdd: Z,
                    onRemove: Q
                }, e.feature_key))
            })]
        }, e)), G.length > 0 ? (0, v.jsxs)(`div`, {
            className: `sub-mk-inc${D?` open`:``}`,
            children: [(0, v.jsxs)(`button`, {
                type: `button`,
                className: `mk-inc-hd`,
                onClick: () => O(e => !e),
                "aria-expanded": D,
                children: [(0, v.jsx)(`span`, {
                    className: `mk-inc-ic`,
                    children: `✓`
                }), (0, v.jsxs)(`span`, {
                    children: [(0, v.jsxs)(`b`, {
                        children: [G.length, ` add-ons `, N ? `become included` : `already included`]
                    }), ` in`, ` `, F, ` — nothing to buy`, N ? `, they drop off your bill` : ``]
                }), !N && (P ? .bundled_worth_monthly ? ? 0) > 0 ? (0, v.jsxs)(`span`, {
                    className: `sub-muted`,
                    style: {
                        marginLeft: `auto`
                    },
                    children: [`worth `, b(P.bundled_worth_monthly), `/mo`]
                }) : null, (0, v.jsx)(`span`, {
                    className: `mk-inc-car`,
                    style: !N && (P ? .bundled_worth_monthly ? ? 0) > 0 ? void 0 : {
                        marginLeft: `auto`
                    },
                    children: D ? `▴` : `▾`
                })]
            }), D ? (0, v.jsx)(`div`, {
                className: `mk-inc-body`,
                children: G.map(e => (0, v.jsxs)(`span`, {
                    className: `mk-inc-chip`,
                    children: [e.icon ? ? ``, ` `, e.name ? ? e.feature_key]
                }, e.feature_key))
            }) : null]
        }) : null, $ > 0 ? (0, v.jsxs)(`div`, {
            className: `sub-mk-dock`,
            children: [(0, v.jsxs)(`div`, {
                className: `sub-mk-dockL`,
                children: [(0, v.jsx)(`b`, {
                    children: $
                }), ` change`, $ > 1 ? `s` : ``, ` staged`, ` `, (0, v.jsx)(`span`, {
                    className: `sub-muted`,
                    children: `priced by the server in your cart`
                })]
            }), (0, v.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: () => {
                    d(), x(null)
                },
                children: `Clear`
            }), (0, v.jsx)(n, {
                to: `/subscription/cart`,
                className: `btn bp bsm`,
                children: `Review & checkout →`
            })]
        }) : null]
    })
}

function S({
    addon: e,
    employees: t,
    owned: n,
    trialEnd: r,
    trialUsed: i,
    staged: a,
    onAdd: o,
    onRemove: s
}) {
    let l = c(),
        u = e.name ? ? e.feature_key,
        d = e.pepm === null ? null : Number(e.pepm),
        f = d !== null && d > 0,
        h = f ? d * t : 0,
        g = r !== null,
        _ = !n && !a && !g && !i && e.model === `pepm` && f && e.trial_days !== null && e.trial_days > 0,
        y = e.trial_days ? ? 0,
        x = r ? /^(\d{4})-(\d{2})-(\d{2})/.exec(r) : null,
        S = new Date,
        C = x ? Math.max(0, Math.ceil((new Date(Number(x[1]), Number(x[2]) - 1, Number(x[3])).getTime() - new Date(S.getFullYear(), S.getMonth(), S.getDate()).getTime()) / 864e5)) : 0,
        w = y > 0 ? Math.min(y, Math.max(0, y - C)) : 0,
        T = y > 0 ? w / y * 100 : 0,
        E = g && !a;
    return (0, v.jsxs)(`div`, {
        className: `sub-mk-card${n?` owned`:``}${a?` staged`:``}${E?` on-trial`:``}`,
        children: [E ? (0, v.jsxs)(`span`, {
            className: `mk-ribbon`,
            children: [`On trial · `, C, ` day`, C === 1 ? `` : `s`, ` left`]
        }) : _ ? (0, v.jsxs)(`span`, {
            className: `mk-ribbon`,
            children: [e.trial_days, `-day free trial`]
        }) : null, (0, v.jsxs)(`div`, {
            className: `mk-top`,
            children: [(0, v.jsx)(`span`, {
                className: `mk-ic`,
                children: e.icon ? ? `🧩`
            }), (0, v.jsxs)(`div`, {
                className: `mk-nm`,
                children: [u, (0, v.jsxs)(`div`, {
                    className: `mk-chips`,
                    children: [n && !g ? (0, v.jsx)(`span`, {
                        className: `chip cp`,
                        children: `✓ Active`
                    }) : null, i && !n && !g ? (0, v.jsx)(`span`, {
                        className: `chip ci`,
                        children: `Trial used`
                    }) : null, a ? (0, v.jsx)(`span`, {
                        className: `chip cv`,
                        children: `In cart`
                    }) : null, e.model === `pepm` ? null : (0, v.jsx)(`span`, {
                        className: `chip ci`,
                        children: e.model === `pack` ? `Prepaid` : `Per ${e.unit??`unit`}`
                    })]
                })]
            })]
        }), (0, v.jsx)(`div`, {
            className: `mk-blurb`,
            children: e.blurb ? ? ``
        }), (0, v.jsx)(`div`, {
            className: `mk-price`,
            children: f ? (0, v.jsxs)(v.Fragment, {
                children: [(0, v.jsxs)(`span`, {
                    className: `mk-rate`,
                    children: [`₹`, d]
                }), (0, v.jsx)(`span`, {
                    className: `mk-unit`,
                    children: `/ employee / month`
                }), (0, v.jsxs)(`div`, {
                    className: `mk-calc`,
                    children: [`₹`, d, ` × `, t, ` employees = `, (0, v.jsxs)(`b`, {
                        children: [b(h), `/mo`]
                    })]
                })]
            }) : (0, v.jsxs)(v.Fragment, {
                children: [(0, v.jsx)(`span`, {
                    className: `mk-rate`,
                    children: `—`
                }), (0, v.jsx)(`div`, {
                    className: `mk-calc`,
                    children: `Not sold online — contact sales.`
                })]
            })
        }), E ? (0, v.jsxs)(`div`, {
            className: `mk-trialbar`,
            children: [(0, v.jsxs)(`div`, {
                className: `mk-trialbar-t`,
                children: [`Ends `, p(r), ` · `, w, ` of `, y, ` days`]
            }), (0, v.jsx)(`div`, {
                className: `mk-trialbar-track`,
                children: (0, v.jsx)(`div`, {
                    className: `mk-trialbar-fill`,
                    style: {
                        width: `${T}%`
                    }
                })
            })]
        }) : null, (0, v.jsx)(`div`, {
            className: `mk-ctl${_&&f?` mk-ctl-pair`:``}`,
            children: e.model === `pepm` ? n && !g ? (0, v.jsx)(`span`, {
                className: `sub-muted`,
                children: `Active on your account`
            }) : f ? a ? (0, v.jsxs)(`button`, {
                type: `button`,
                className: `btn bp bsm mk-added`,
                onClick: () => s(e.feature_key),
                children: [`✓ Added · `, b(h), `/mo`]
            }) : (0, v.jsxs)(v.Fragment, {
                children: [_ ? (0, v.jsxs)(`button`, {
                    type: `button`,
                    className: `btn bsm mk-trial-btn`,
                    disabled: l.isPending,
                    onClick: () => l.mutate(e.feature_key),
                    children: [(0, v.jsxs)(`svg`, {
                        viewBox: `0 0 20 20`,
                        width: `14`,
                        height: `14`,
                        fill: `none`,
                        stroke: `currentColor`,
                        strokeWidth: `1.8`,
                        "aria-hidden": `true`,
                        children: [(0, v.jsx)(`rect`, {
                            x: `3`,
                            y: `8`,
                            width: `14`,
                            height: `9`,
                            rx: `1.5`
                        }), (0, v.jsx)(`path`, {
                            d: `M10 8v9M2.5 5.5h15V8h-15zM10 5.5C8.5 2.5 5 3 5.5 5.5M10 5.5C11.5 2.5 15 3 14.5 5.5`
                        })]
                    }), l.isPending ? `Starting…` : `Start trial`]
                }) : null, (0, v.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp bsm`,
                    onClick: () => o(e.feature_key),
                    children: g ? `Keep it · ${b(h)}/mo` : `Add to plan`
                })]
            }) : (0, v.jsx)(`a`, {
                className: `btn bs bsm`,
                href: `mailto:sales@kredily.com`,
                children: `Enquire`
            }) : (0, v.jsx)(`a`, {
                className: `btn bs bsm`,
                href: `mailto:sales@kredily.com`,
                children: `Contact sales`
            })
        }), _ && l.isError ? (0, v.jsx)(`div`, {
            className: `mk-trialnote`,
            children: l.error instanceof m && l.error.status === 400 ? l.error.message : `The trial could not be started. Retry, and tell us if it persists.`
        }) : null]
    })
}
export {
    x as t
};