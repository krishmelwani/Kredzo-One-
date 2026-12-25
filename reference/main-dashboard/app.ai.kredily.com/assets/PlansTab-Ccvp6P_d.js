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
    n as a
} from "./Toast-3fL0CG5X.js";
import "./ui-DNbO7hJK.js";
import {
    Bi as o,
    Fi as s,
    Ji as c,
    Mi as l,
    Xi as u,
    Zi as d,
    ki as f,
    na as p
} from "./index-CDYoroAT.js";
import {
    n as m
} from "./OverviewTab-CTRYOD-p.js";
var h = e(t(), 1),
    g = e(i(), 1),
    _ = r(),
    v = [`free`, `payroll_os`, `professional`, `enterprise`, `elite`],
    y = e => v.indexOf(e ? ? ``);

function b() {
    let e = s(),
        t = c(),
        n = u(),
        [r, i] = (0, h.useState)(null);
    if (e.isLoading || t.isLoading) return (0, _.jsx)(`div`, {
        className: `sub-card`,
        children: (0, _.jsx)(`div`, {
            className: `sub-muted`,
            children: `Loading plans…`
        })
    });
    if (e.isError) return (0, _.jsx)(`div`, {
        className: `sub-card`,
        children: (0, _.jsxs)(`div`, {
            className: `sub-warn red`,
            children: [(0, _.jsx)(`span`, {
                className: `wi`,
                children: `⚠️`
            }), (0, _.jsxs)(`div`, {
                children: [(0, _.jsx)(`b`, {
                    children: `Plans could not be loaded.`
                }), ` This is a load failure, not an empty catalogue — your current plan is unaffected. Retry, and tell us if it persists.`]
            })]
        })
    });
    if (!e.data) return null;
    let a = t.data ? .subscription.plan_key ? ? null,
        o = y(a),
        l = e.data.plans.find(e => e.plan_key === a) ? ? null,
        d = l ? .name ? ? t.data ? .subscription.plan_name ? ? `your plan`,
        m = t.data ? .subscription.end ? f(t.data.subscription.end) : `renewal`,
        g = t.data ? .subscription.pending_plan ? ? null,
        v = g ? e.data.plans.find(e => e.plan_key === g.plan_key) ? .name ? ? g.plan_key : null;
    return (0, _.jsxs)(_.Fragment, {
        children: [g ? (0, _.jsxs)(`div`, {
            className: `sub-warn`,
            children: [(0, _.jsx)(`span`, {
                className: `wi`,
                children: `🗓️`
            }), (0, _.jsxs)(`div`, {
                children: [(0, _.jsxs)(`b`, {
                    children: [v, ` scheduled from `, m, `.`]
                }), ` `, `You keep every `, d, ` feature until then — nothing is switched off mid-term.`, (0, _.jsxs)(`button`, {
                    type: `button`,
                    className: `btn bs bxs`,
                    style: {
                        marginLeft: 8
                    },
                    disabled: n.isPending,
                    onClick: () => n.mutate({
                        plan_key: null
                    }),
                    children: [`Keep `, d]
                }), n.isError && !r ? (0, _.jsx)(`div`, {
                    style: {
                        marginTop: 6,
                        color: `var(--danger, #d33)`,
                        fontWeight: 600
                    },
                    children: n.error instanceof p && n.error.status === 400 ? n.error.message : `The scheduled switch could not be cancelled. Retry, and tell us if it persists.`
                }) : null]
            })]
        }) : null, (0, _.jsx)(`div`, {
            className: `sub-grid sub-g4`,
            children: e.data.plans.map(t => (0, _.jsx)(x, {
                plan: t,
                employees: e.data.employees,
                seatFloor: e.data.seat_floor,
                isCurrent: t.plan_key === a,
                isUpgrade: y(t.plan_key) > o,
                isDowngrade: y(t.plan_key) >= 0 && o >= 0 && y(t.plan_key) < o,
                isScheduled: g ? .plan_key === t.plan_key,
                onDowngrade: () => {
                    n.reset(), i(t)
                },
                labels: e.data.feature_labels
            }, t.plan_key))
        }), (0, _.jsx)(E, {
            plans: e.data.plans,
            labels: e.data.feature_labels,
            table: e.data.compare_table ? ? null
        }), r ? (0, _.jsx)(S, {
            target: r,
            current: l,
            currentName: d,
            renewal: m,
            addons: e.data.addons,
            schedule: n,
            onClose: () => {
                i(null), n.reset()
            }
        }) : null]
    })
}

function x({
    plan: e,
    employees: t,
    seatFloor: r,
    isCurrent: i,
    isUpgrade: s,
    isDowngrade: c,
    isScheduled: u,
    onDowngrade: m,
    labels: h
}) {
    let g = e.plan_key === `enterprise`,
        v = o(g),
        y = d(),
        {
            toast: b
        } = a(),
        x = g && v.data ? .eligible === !0,
        S = async () => {
            try {
                b({
                    variant: `success`,
                    title: `Enterprise trial started, ends ${f((await y.mutateAsync()).trial.ends_on)}`
                })
            } catch (e) {
                b({
                    variant: `error`,
                    title: e instanceof p ? e.message : `The trial could not be started.`
                })
            }
        };
    return (0, _.jsxs)(`div`, {
        className: `sub-plan${i?` cur`:``}${e.plan_key===`professional`?` pop`:``}`,
        children: [e.plan_key === `professional` ? (0, _.jsx)(`span`, {
            className: `sub-plan-badge`,
            children: `Most popular`
        }) : null, (0, _.jsx)(`div`, {
            className: `sub-plan-name`,
            children: e.name
        }), (0, _.jsx)(`div`, {
            className: `sub-muted`,
            children: w(e)
        }), (0, _.jsx)(`div`, {
            className: `sub-plan-price`,
            children: e.price_display
        }), (0, _.jsx)(`div`, {
            className: `sub-muted`,
            children: e.per_user ? `Billed per user · no seat block` : `${e.included_seats} seats · ${l(e.per_extra_seat)}/extra seat`
        }), e.projected_monthly != null && t != null ? (0, _.jsx)(`div`, {
            className: `sub-plan-emp`,
            children: r != null && r > t ? `Your ${r} licensed seats → ${l(e.projected_monthly)}/mo` : `Your ${t} employees → ${l(e.projected_monthly)}/mo`
        }) : null, (0, _.jsx)(`ul`, {
            children: e.features.slice(0, 6).map(e => (0, _.jsx)(`li`, {
                children: T(e, h)
            }, e))
        }), (0, _.jsxs)(`div`, {
            style: {
                marginTop: `auto`
            },
            children: [x ? (0, _.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                style: {
                    width: `100%`,
                    marginBottom: 8
                },
                disabled: y.isPending,
                onClick: () => void S(),
                children: y.isPending ? `Starting…` : `Try free for 7 days`
            }) : null, u ? (0, _.jsx)(`span`, {
                className: `chip cw`,
                children: `Scheduled at renewal`
            }) : i ? (0, _.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                disabled: !0,
                style: {
                    opacity: .6
                },
                children: `Your plan`
            }) : s ? (0, _.jsx)(n, {
                to: `/subscription/cart`,
                search: {
                    intent: `plan_upgrade`,
                    plan_key: e.plan_key
                },
                className: `btn bp bsm`,
                children: `Upgrade →`
            }) : c ? (0, _.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: m,
                children: `Switch at renewal`
            }) : (0, _.jsx)(`a`, {
                className: `btn bs bsm`,
                href: `mailto:sales@kredily.com?subject=${encodeURIComponent(`Enquiry: ${e.name}`)}`,
                children: `Contact sales`
            })]
        })]
    })
}

function S({
    target: e,
    current: t,
    currentName: n,
    renewal: r,
    addons: i,
    schedule: a,
    onClose: o
}) {
    let s = a.data,
        c = new Map(i.map(e => [e.feature_key, e])),
        u = t ? t.features.filter(t => !e.features.includes(t) && c.has(t)).sort() : [];
    return (0, _.jsxs)(C, {
        onClose: o,
        children: [(0, _.jsxs)(`div`, {
            className: `ex2cl-head`,
            children: [(0, _.jsx)(`div`, {
                className: `ex2cl-head-ic`,
                children: `🗓️`
            }), (0, _.jsxs)(`div`, {
                className: `ex2cl-head-tx`,
                children: [(0, _.jsxs)(`div`, {
                    className: `ex2cl-head-t`,
                    children: [`Switch to `, e.name]
                }), (0, _.jsxs)(`div`, {
                    className: `ex2cl-head-s`,
                    children: [`Takes effect at renewal · `, r]
                })]
            }), (0, _.jsx)(`button`, {
                type: `button`,
                className: `ex2cl-x`,
                onClick: o,
                "aria-label": `Close`,
                children: `✕`
            })]
        }), (0, _.jsx)(`div`, {
            style: {
                padding: 2
            },
            children: s ? (0, _.jsxs)(_.Fragment, {
                children: [s.current_monthly != null && s.new_monthly != null ? (0, _.jsxs)(_.Fragment, {
                    children: [(0, _.jsxs)(`div`, {
                        className: `sub-est-row`,
                        children: [(0, _.jsx)(`span`, {
                            className: `er-lbl`,
                            children: `Today`
                        }), (0, _.jsxs)(`span`, {
                            className: `er-amt`,
                            children: [n, ` · `, l(s.current_monthly), `/mo`]
                        })]
                    }), (0, _.jsxs)(`div`, {
                        className: `sub-est-row`,
                        children: [(0, _.jsxs)(`span`, {
                            className: `er-lbl`,
                            children: [`From `, r]
                        }), (0, _.jsxs)(`span`, {
                            className: `er-amt`,
                            children: [e.name, ` · `, l(s.new_monthly), `/mo`]
                        })]
                    })]
                }) : null, s.monthly_saving == null ? null : (0, _.jsxs)(`div`, {
                    className: `sub-est-total`,
                    children: [(0, _.jsx)(`span`, {
                        className: `sub-muted`,
                        children: s.monthly_saving.startsWith(`-`) ? `You pay more` : `You save`
                    }), (0, _.jsxs)(`span`, {
                        className: `er-amt`,
                        children: [l(s.monthly_saving.replace(/^-/, ``)), `/mo`]
                    })]
                }), s.features_ending ? .length ? (0, _.jsxs)(`div`, {
                    className: `sub-warn`,
                    style: {
                        marginTop: 12
                    },
                    children: [(0, _.jsx)(`span`, {
                        className: `wi`,
                        children: `⚠️`
                    }), (0, _.jsxs)(`div`, {
                        children: [(0, _.jsxs)(`b`, {
                            children: [s.features_ending.length, ` bundled add-on`, s.features_ending.length > 1 ? `s stop` : ` stops`]
                        }), ` `, `at renewal: `, s.features_ending.map(e => e.name === e.feature_key ? m(e.feature_key) : e.name).join(`, `), `. You can keep any of them as a paid add-on from the Add-ons tab.`]
                    })]
                }) : null, (0, _.jsxs)(`div`, {
                    className: `sub-note`,
                    children: [e.name, ` scheduled from `, s.applies_at ? f(s.applies_at) : r, `. Nothing changes today — you can cancel this switch any time before then from this page.`]
                }), (0, _.jsx)(`div`, {
                    className: `modal-footer`,
                    children: (0, _.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp`,
                        onClick: o,
                        children: `Done`
                    })
                })]
            }) : (0, _.jsxs)(_.Fragment, {
                children: [u.length > 0 ? (0, _.jsxs)(`div`, {
                    className: `sub-warn`,
                    style: {
                        marginTop: 12
                    },
                    children: [(0, _.jsx)(`span`, {
                        className: `wi`,
                        children: `⚠️`
                    }), (0, _.jsxs)(`div`, {
                        children: [(0, _.jsxs)(`b`, {
                            children: [u.length, ` bundled add-on`, u.length > 1 ? `s` : ``, ` would stop`]
                        }), ` `, `at renewal: `, u.map(e => c.get(e) ? .name ? ? m(e)).join(`, `), `. You can keep any of them as a paid add-on from the Add-ons tab.`]
                    })]
                }) : null, a.isError ? (0, _.jsxs)(`div`, {
                    className: `sub-warn red`,
                    style: {
                        marginTop: 12
                    },
                    children: [(0, _.jsx)(`span`, {
                        className: `wi`,
                        children: `⚠️`
                    }), (0, _.jsx)(`div`, {
                        children: a.error instanceof p && a.error.status === 400 ? a.error.message : `The switch could not be scheduled. Retry, and tell us if it persists.`
                    })]
                }) : null, (0, _.jsxs)(`div`, {
                    className: `sub-note`,
                    children: [`Nothing changes today — payroll, attendance and every feature keep running until `, r, `. You can cancel this switch any time before then.`]
                }), (0, _.jsxs)(`div`, {
                    className: `modal-footer`,
                    children: [(0, _.jsxs)(`button`, {
                        type: `button`,
                        className: `btn bs`,
                        onClick: o,
                        children: [`Keep `, n]
                    }), (0, _.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp`,
                        disabled: a.isPending,
                        onClick: () => a.mutate({
                            plan_key: e.plan_key
                        }),
                        children: a.isPending ? `Scheduling…` : `Schedule switch`
                    })]
                })]
            })
        })]
    })
}

function C({
    onClose: e,
    children: t
}) {
    return (0, g.createPortal)((0, _.jsx)(`div`, {
        id: `modal-overlay`,
        className: `open`,
        onClick: e,
        children: (0, _.jsx)(`div`, {
            className: `modal`,
            onClick: e => e.stopPropagation(),
            role: `dialog`,
            "aria-modal": `true`,
            children: (0, _.jsx)(`div`, {
                id: `modal-inner`,
                children: t
            })
        })
    }), document.body)
}

function w(e) {
    return e.per_user ? `Every module, one flat per-user price.` : e.base_monthly === `0.00` ? `Get started at no cost.` : `${e.included_seats} users included.`
}

function T(e, t) {
    return t ? .[e] ? .label ? ? m(e)
}

function E({
    plans: e,
    labels: t,
    table: n
}) {
    let [r, i] = (0, h.useState)(!0), a = n ? [] : Array.from(new Set(e.flatMap(e => e.features))).sort((e, n) => (t ? .[e] ? .order ? ? 9999) - (t ? .[n] ? .order ? ? 9999) || T(e, t).localeCompare(T(n, t)));
    if (!n && a.length === 0) return (0, _.jsxs)(`div`, {
        className: `sub-card`,
        children: [(0, _.jsx)(`div`, {
            className: `sub-ct`,
            children: `Compare features`
        }), (0, _.jsx)(`div`, {
            className: `sub-muted`,
            children: `Feature comparison is unavailable — the catalogue returned no per-plan feature list.`
        })]
    });
    let o = n ? n.columns : e.map(e => ({
        plan_key: e.plan_key,
        name: e.name
    }));
    return (0, _.jsxs)(`div`, {
        className: `sub-card`,
        children: [(0, _.jsxs)(`div`, {
            className: `sub-ct`,
            children: [`Compare features`, (0, _.jsx)(`span`, {
                className: `sub-ct-r`,
                children: (0, _.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bxs`,
                    onClick: () => i(!r),
                    children: r ? `Hide comparison` : `Show comparison`
                })
            })]
        }), (0, _.jsx)(`div`, {
            style: {
                overflowX: `auto`,
                display: r ? void 0 : `none`
            },
            children: (0, _.jsxs)(`table`, {
                className: `sub-tbl`,
                children: [(0, _.jsx)(`thead`, {
                    children: (0, _.jsxs)(`tr`, {
                        children: [(0, _.jsx)(`th`, {
                            children: `Feature`
                        }), o.map(e => (0, _.jsx)(`th`, {
                            className: `num`,
                            children: e.name
                        }, e.plan_key))]
                    })
                }), (0, _.jsx)(`tbody`, {
                    children: n ? n.rows.map(e => (0, _.jsxs)(`tr`, {
                        children: [(0, _.jsx)(`td`, {
                            style: {
                                fontWeight: 600
                            },
                            children: e.label
                        }), o.map(t => (0, _.jsx)(`td`, {
                            className: `num`,
                            children: (0, _.jsx)(D, {
                                cell: e.cells[t.plan_key]
                            })
                        }, t.plan_key))]
                    }, e.feature_key ? ? e.label)) : a.map(n => (0, _.jsxs)(`tr`, {
                        children: [(0, _.jsx)(`td`, {
                            style: {
                                fontWeight: 600
                            },
                            children: T(n, t)
                        }), e.map(e => (0, _.jsx)(`td`, {
                            className: `num`,
                            children: e.features.includes(n) ? (0, _.jsx)(`span`, {
                                style: {
                                    color: `var(--success)`,
                                    fontWeight: 800
                                },
                                children: `✓`
                            }) : (0, _.jsx)(`span`, {
                                style: {
                                    color: `var(--ink-subtle)`
                                },
                                children: `—`
                            })
                        }, e.plan_key))]
                    }, n))
                })]
            })
        })]
    })
}

function D({
    cell: e
}) {
    return !e || e.type === `no` ? (0, _.jsx)(`span`, {
        style: {
            color: `var(--ink-subtle)`
        },
        children: `—`
    }) : e.type === `included` ? (0, _.jsx)(`span`, {
        style: {
            color: `var(--success)`,
            fontWeight: 800
        },
        children: `✓`
    }) : e.type === `addon` ? (0, _.jsxs)(`span`, {
        className: `chip cl`,
        children: [`Add-on`, e.pepm == null ? `` : ` ₹${e.pepm}`]
    }) : e.type === `metered` ? (0, _.jsx)(`span`, {
        className: `chip ci`,
        children: `Metered`
    }) : (0, _.jsx)(`span`, {
        style: {
            fontWeight: 600
        },
        children: e.text ? ? ``
    })
}
export {
    b as t
};