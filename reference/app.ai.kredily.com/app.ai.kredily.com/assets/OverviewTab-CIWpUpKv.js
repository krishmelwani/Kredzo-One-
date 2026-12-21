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
} from "./react-dom-rMUovVdx.js";
import {
    Gi as a,
    Ji as o,
    Vi as s,
    ca as c,
    ki as l
} from "./index-BxvwRR6o.js";
import {
    t as u
} from "./nudges-BaS3_D3b.js";
var d = e(t(), 1),
    f = e(i(), 1),
    p = r();

function m() {
    let e = o(),
        t = a(),
        r = s(),
        i = !!c([`subscription`]).data ? .nudges ? .subscription,
        [f, m] = (0, d.useState)(!1);
    if (e.isLoading) return (0, p.jsx)(T, {});
    if (!e.data) return null;
    let C = e.data.subscription,
        w = e.data.seats,
        E = C.status === `legacy`,
        D = e.data.is_free_forever === !0,
        O = C.end ? v(C.end) : null,
        k = !D && O !== null && O <= 30 && [`active`, `grace`, `legacy`].includes(C.status);
    return (0, p.jsxs)(p.Fragment, {
        children: [(0, p.jsx)(u, {}), (0, p.jsxs)(`div`, {
            className: `sub-grid sub-g2`,
            children: [(0, p.jsxs)(`div`, {
                className: `sub-card`,
                children: [(0, p.jsxs)(`div`, {
                    className: `sub-ct`,
                    children: [`Current plan`, (0, p.jsx)(`span`, {
                        className: `sub-ct-r`,
                        children: D ? null : (0, p.jsx)(S, {
                            status: C.status
                        })
                    })]
                }), (0, p.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `flex-end`,
                        gap: 14,
                        flexWrap: `wrap`
                    },
                    children: [(0, p.jsxs)(`div`, {
                        children: [(0, p.jsx)(`div`, {
                            className: `sub-big`,
                            children: g(C)
                        }), (0, p.jsx)(`div`, {
                            className: `sub-muted`,
                            children: _(w)
                        }), C.queued_purchase ? .starts_on ? (0, p.jsxs)(`div`, {
                            className: `sub-muted`,
                            children: [`Next: `, C.queued_purchase.plan_name, ` from`, ` `, l(C.queued_purchase.starts_on), ` (paid)`]
                        }) : null]
                    }), (0, p.jsxs)(`div`, {
                        style: {
                            marginLeft: `auto`,
                            textAlign: `right`
                        },
                        children: [(0, p.jsx)(`div`, {
                            className: `sub-lbl`,
                            children: D || E ? `Started` : `Renews`
                        }), (0, p.jsx)(`b`, {
                            children: l(D || E ? C.start ? ? null : C.end ? ? null)
                        }), D ? null : (0, p.jsx)(y, {
                            end: C.end ? ? null
                        })]
                    })]
                }), (0, p.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 8,
                        marginTop: 16,
                        flexWrap: `wrap`
                    },
                    children: [(0, p.jsx)(n, {
                        to: `/subscription/plans`,
                        className: `btn bp bsm`,
                        children: `Upgrade plan`
                    }), (0, p.jsx)(n, {
                        to: `/subscription/addons`,
                        className: `btn bs bsm`,
                        children: `Manage add-ons`
                    }), e.data.can_buy_seats ? (0, p.jsx)(n, {
                        to: `/subscription/cart`,
                        search: {
                            intent: `seats`
                        },
                        className: `btn bs bsm`,
                        children: `Buy seats`
                    }) : null, k ? (0, p.jsx)(n, {
                        to: `/subscription/checkout`,
                        search: {
                            intent: `renew`
                        },
                        className: `btn bp bsm`,
                        children: `Renew`
                    }) : null, (0, p.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: () => m(!0),
                        children: `Renew (contact sales)`
                    })]
                })]
            }), (0, p.jsxs)(`div`, {
                className: `sub-card`,
                children: [(0, p.jsx)(`div`, {
                    className: `sub-ct`,
                    children: `Seat usage`
                }), (0, p.jsx)(b, {
                    seats: w,
                    canBuySeats: e.data.can_buy_seats === !0
                }), (0, p.jsx)(`div`, {
                    className: `divider`
                }), (0, p.jsx)(`div`, {
                    className: `sub-ct`,
                    style: {
                        fontSize: 12.5
                    },
                    children: `Active add-ons`
                }), (0, p.jsx)(`div`, {
                    style: {
                        display: `flex`,
                        flexWrap: `wrap`,
                        gap: 7
                    },
                    children: r.isLoading ? (0, p.jsx)(`span`, {
                        className: `sub-muted`,
                        children: `Loading…`
                    }) : r.isError ? (0, p.jsx)(`span`, {
                        className: `sub-muted`,
                        children: `Add-ons could not be loaded — this is not an empty list.`
                    }) : r.data && r.data.length > 0 ? r.data.map(e => (0, p.jsxs)(`span`, {
                        className: `chip cn`,
                        children: [e.display_name, e.expires_on ? ` · to ${l(e.expires_on)}` : ``]
                    }, e.feature_key)) : (0, p.jsx)(`span`, {
                        className: `sub-muted`,
                        children: `No add-ons active.`
                    })
                })]
            })]
        }), (0, p.jsxs)(`div`, {
            className: `sub-card`,
            children: [(0, p.jsx)(`div`, {
                className: `sub-ct`,
                children: `Notices`
            }), (0, p.jsx)(x, {
                notices: t.data ? .notices ? ? [],
                isLoading: t.isLoading,
                isError: t.isError,
                sub: C,
                seats: w,
                hasNudgeNotice: i
            })]
        }), f ? (0, p.jsx)(h, {
            sub: C,
            onClose: () => m(!1)
        }) : null]
    })
}

function h({
    sub: e,
    onClose: t
}) {
    let n = `sales@kredily.com`,
        r = [`I would like to renew my Kredily subscription.`, ``, `Current plan: ${g(e)}`, e.end ? `Renewal date: ${l(e.end)}` : null].filter(Boolean).join(`
`),
        i = `mailto:${n}?subject=Renewal%20enquiry&body=${encodeURIComponent(r)}`;
    return (0, f.createPortal)((0, p.jsx)(`div`, {
        id: `modal-overlay`,
        className: `open`,
        onClick: t,
        children: (0, p.jsx)(`div`, {
            className: `modal`,
            onClick: e => e.stopPropagation(),
            role: `dialog`,
            "aria-modal": `true`,
            "aria-label": `Renew — contact sales`,
            children: (0, p.jsxs)(`div`, {
                id: `modal-inner`,
                children: [(0, p.jsxs)(`div`, {
                    className: `ex2cl-head`,
                    children: [(0, p.jsx)(`div`, {
                        className: `ex2cl-head-ic`,
                        children: `🗓️`
                    }), (0, p.jsxs)(`div`, {
                        className: `ex2cl-head-tx`,
                        children: [(0, p.jsx)(`div`, {
                            className: `ex2cl-head-t`,
                            children: `Renew your plan`
                        }), (0, p.jsx)(`div`, {
                            className: `ex2cl-head-s`,
                            children: `Renewals are handled by our sales team`
                        })]
                    })]
                }), (0, p.jsx)(`div`, {
                    className: `sub-note`,
                    style: {
                        marginTop: 12
                    },
                    children: `Self-serve checkout covers upgrades and add-ons. A renewal is arranged with sales so your term, seat count and any negotiated pricing carry over correctly — nothing changes on your account until you agree it with them.`
                }), (0, p.jsxs)(`div`, {
                    className: `sub-card`,
                    style: {
                        marginTop: 12
                    },
                    children: [(0, p.jsx)(`div`, {
                        className: `sub-lbl`,
                        children: `Current plan`
                    }), (0, p.jsx)(`b`, {
                        children: g(e)
                    }), e.end ? (0, p.jsxs)(p.Fragment, {
                        children: [(0, p.jsx)(`div`, {
                            className: `sub-lbl`,
                            style: {
                                marginTop: 8
                            },
                            children: `Renews`
                        }), (0, p.jsx)(`b`, {
                            children: l(e.end)
                        })]
                    }) : null, (0, p.jsx)(`div`, {
                        className: `sub-lbl`,
                        style: {
                            marginTop: 8
                        },
                        children: `Email`
                    }), (0, p.jsx)(`b`, {
                        children: n
                    })]
                }), (0, p.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 8,
                        marginTop: 16,
                        flexWrap: `wrap`
                    },
                    children: [(0, p.jsx)(`a`, {
                        className: `btn bp bsm`,
                        href: i,
                        children: `Open in email app`
                    }), (0, p.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: t,
                        children: `Close`
                    })]
                })]
            })
        })
    }), document.body)
}

function g(e) {
    return e.plan_name || e.plan_key || `Your current plan`
}

function _(e) {
    return e.seats_total === null || !e.seat_enforced_plan ? `${e.seats_used} users` : `${e.seats_total} seats included · ${e.seats_used} in use`
}

function v(e) {
    let t = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e.trim());
    if (!t) return null;
    let n = new Date(Number(t[1]), Number(t[2]) - 1, Number(t[3])),
        r = new Date;
    return Math.ceil((n.getTime() - new Date(r.getFullYear(), r.getMonth(), r.getDate()).getTime()) / 864e5)
}

function y({
    end: e
}) {
    if (!e) return null;
    let t = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e.trim());
    if (!t) return null;
    let n = new Date(Number(t[1]), Number(t[2]) - 1, Number(t[3])),
        r = new Date,
        i = Math.ceil((n.getTime() - new Date(r.getFullYear(), r.getMonth(), r.getDate()).getTime()) / 864e5);
    return i < 0 ? (0, p.jsx)(`div`, {
        className: `sub-muted`,
        style: {
            marginTop: 2
        },
        children: `Expired`
    }) : (0, p.jsxs)(`div`, {
        className: `sub-muted`,
        style: {
            marginTop: 2
        },
        children: [i, ` days left`]
    })
}

function b({
    seats: e,
    canBuySeats: t
}) {
    let r = e.seats_total;
    if (r === null || !e.seat_enforced_plan) return (0, p.jsxs)(p.Fragment, {
        children: [(0, p.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `baseline`,
                gap: 6
            },
            children: [(0, p.jsx)(`span`, {
                className: `sub-big`,
                children: e.seats_used
            }), (0, p.jsx)(`span`, {
                className: `sub-muted`,
                children: `users`
            })]
        }), (0, p.jsx)(`div`, {
            className: `sub-muted`,
            children: `This plan has no seat limit.`
        })]
    });
    let i = e.over_limit ? Math.max(0, e.seats_used - r) : 0,
        a = r ? Math.min(100, e.seats_used / r * 100) : 100,
        o = i > 0 ? `linear-gradient(90deg,#f97316,#ef4444)` : a > 80 ? `linear-gradient(90deg,#f5a524,#f97316)` : `linear-gradient(90deg,#10b981,#22c55e)`;
    return (0, p.jsxs)(p.Fragment, {
        children: [(0, p.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `baseline`,
                gap: 6
            },
            children: [(0, p.jsx)(`span`, {
                className: `sub-big`,
                children: e.seats_used
            }), (0, p.jsxs)(`span`, {
                className: `sub-muted`,
                children: [`/ `, r, ` included`]
            })]
        }), (0, p.jsx)(`div`, {
            className: `sub-meter`,
            children: (0, p.jsx)(`div`, {
                className: `sub-meter-fill`,
                style: {
                    width: `${a}%`,
                    background: o
                }
            })
        }), i > 0 ? (0, p.jsxs)(`div`, {
            className: `sub-warn red`,
            children: [(0, p.jsx)(`span`, {
                className: `wi`,
                children: `⚠️`
            }), (0, p.jsxs)(`div`, {
                children: [(0, p.jsxs)(`b`, {
                    children: [i, ` seats over your plan limit.`]
                }), ` Extra seats are billed per user.`, ` `, t ? (0, p.jsx)(n, {
                    to: `/subscription/cart`,
                    search: {
                        intent: `seats`
                    },
                    style: {
                        color: `var(--accent)`,
                        fontWeight: 700
                    },
                    children: `Buy seats →`
                }) : null]
            })]
        }) : (0, p.jsxs)(`div`, {
            className: `sub-muted`,
            children: [`You have `, e.seats_available, ` seats remaining.`]
        })]
    })
}

function x({
    notices: e,
    isLoading: t,
    isError: n,
    sub: r,
    seats: i,
    hasNudgeNotice: a
}) {
    if (t) return (0, p.jsx)(`div`, {
        className: `sub-muted`,
        children: `Loading…`
    });
    if (n) return (0, p.jsxs)(`div`, {
        className: `sub-warn red`,
        children: [(0, p.jsx)(`span`, {
            className: `wi`,
            children: `⚠️`
        }), (0, p.jsx)(`div`, {
            children: `Notices could not be loaded — assume nothing has been dismissed.`
        })]
    });
    let o = e.map(e => {
        switch (e.code) {
            case `PLAN_EXPIRING`:
                return {
                    icon: `🗓️`,
                    text: (0, p.jsxs)(p.Fragment, {
                        children: [`Your plan expires in `, (0, p.jsxs)(`b`, {
                            children: [e.days_left, ` days`]
                        }), ` (`, l(e.end ? ? null), `).`]
                    })
                };
            case `PLAN_EXPIRED`:
                return {
                    icon: `⛔`,
                    text: (0, p.jsxs)(p.Fragment, {
                        children: [`Your plan expired on `, (0, p.jsx)(`b`, {
                            children: l(e.end ? ? null)
                        }), `.`]
                    })
                };
            case `FEATURE_IN_GRACE`:
                return {
                    icon: `⏳`,
                    text: (0, p.jsxs)(p.Fragment, {
                        children: [(0, p.jsx)(`b`, {
                            children: w(e.feature ? ? ``)
                        }), ` is running on grace access.`]
                    })
                };
            case `FEATURE_EXPIRING`:
                return {
                    icon: `⚠️`,
                    text: (0, p.jsxs)(p.Fragment, {
                        children: [(0, p.jsx)(`b`, {
                            children: w(e.feature ? ? ``)
                        }), ` expires in `, e.days_left, ` days.`]
                    })
                };
            default:
                return {
                    icon: `ℹ️`,
                    text: (0, p.jsx)(p.Fragment, {
                        children: e.code
                    })
                }
        }
    });
    return o.length === 0 && i.over_limit ? (0, p.jsxs)(`div`, {
        className: `sub-warn`,
        children: [(0, p.jsx)(`span`, {
            className: `wi`,
            children: `👥`
        }), (0, p.jsx)(`div`, {
            children: i.seats_total != null && i.seats_used > i.seats_total ? (0, p.jsxs)(p.Fragment, {
                children: [i.seats_used, ` seats in use — `, i.seats_used - i.seats_total, ` over your`, ` `, i.seats_total, ` included seats. Extra seats are billed per user; add seats or upgrade.`]
            }) : (0, p.jsxs)(p.Fragment, {
                children: [`Seat count (`, i.seats_used, `) has reached your included seats. Add seats or upgrade to avoid overage billing.`]
            })
        })]
    }) : o.length === 0 && a ? null : o.length === 0 ? (0, p.jsxs)(`div`, {
        className: `sub-warn`,
        children: [(0, p.jsx)(`span`, {
            className: `wi`,
            children: `🗓️`
        }), (0, p.jsx)(`div`, {
            children: r.end ? (0, p.jsxs)(p.Fragment, {
                children: [`Your subscription runs to `, (0, p.jsx)(`b`, {
                    children: l(r.end)
                }), `. Nothing needs your attention.`]
            }) : (0, p.jsx)(p.Fragment, {
                children: `Nothing needs your attention.`
            })
        })]
    }) : (0, p.jsx)(p.Fragment, {
        children: o.map((e, t) => (0, p.jsxs)(`div`, {
            className: `sub-warn`,
            children: [(0, p.jsx)(`span`, {
                className: `wi`,
                children: e.icon
            }), (0, p.jsx)(`div`, {
                children: e.text
            })]
        }, t))
    })
}

function S({
    status: e
}) {
    return (0, p.jsx)(`span`, {
        className: `chip ${{active:`cp`,trial:`cl`,grace:`cw`,expired:`ca`,cancelled:`ci`,legacy:`cn`}[e]??`
        cn `}`,
        children: C(e)
    })
}

function C(e) {
    if (!e) return `—`;
    let t = e.toLowerCase();
    return t.charAt(0).toUpperCase() + t.slice(1).replace(/_/g, ` `)
}

function w(e) {
    return C(e)
}

function T() {
    return (0, p.jsx)(`div`, {
        className: `sub-card`,
        children: (0, p.jsx)(`div`, {
            className: `sub-muted`,
            children: `Loading your subscription…`
        })
    })
}
export {
    w as n, m as t
};