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
} from "./ModuleRoleGate-TmLHWIsH.js";
import {
    A as i,
    i as a,
    r as o
} from "./HolidayListCells-Dgqw1Li-.js";
import {
    t as s
} from "./MyHolidaysScreen-D2n5rIF_.js";
var c = e(t(), 1),
    l = n(),
    u = {
        long_weekend: `Long weekend`,
        bridge: `Bridge day`,
        midweek: `Midweek`,
        on_weekend: `Falls on a weekend`
    },
    d = {
        long_weekend: `cp`,
        bridge: `cl`,
        midweek: `ci`,
        on_weekend: `ci`
    },
    f = {
        coverage_risk: {
            cls: `ca`,
            label: `Coverage risk`
        },
        covered: {
            cls: `cp`,
            label: `Covered`
        }
    };

function p(e) {
    let t = (e || ``).trim().split(/\s+/);
    return ((t[0] ? .[0] ? ? ``) + (t.length > 1 ? t[t.length - 1][0] : ``)).toUpperCase()
}

function m() {
    return (0, l.jsx)(`div`, {
        style: {
            width: 36,
            height: 36,
            borderRadius: 10,
            background: `linear-gradient(135deg, var(--accent), var(--accent-2))`,
            display: `flex`,
            alignItems: `center`,
            justifyContent: `center`,
            color: `#fff`,
            flexShrink: 0,
            boxShadow: `0 3px 10px rgba(91,91,255,.24)`
        },
        children: (0, l.jsxs)(`svg`, {
            width: `16`,
            height: `16`,
            viewBox: `0 0 16 16`,
            fill: `none`,
            children: [(0, l.jsx)(`rect`, {
                x: `1`,
                y: `3`,
                width: `14`,
                height: `12`,
                rx: `2`,
                stroke: `currentColor`,
                strokeWidth: `1.5`
            }), (0, l.jsx)(`path`, {
                d: `M1 7h14`,
                stroke: `currentColor`,
                strokeWidth: `1.5`
            }), (0, l.jsx)(`path`, {
                d: `M5 1v4M11 1v4`,
                stroke: `currentColor`,
                strokeWidth: `1.5`,
                strokeLinecap: `round`
            })]
        })
    })
}

function h({
    label: e,
    people: t
}) {
    return t.length ? (0, l.jsxs)(`div`, {
        style: {
            fontSize: `12px`,
            marginTop: `4px`
        },
        children: [(0, l.jsxs)(`span`, {
            style: {
                color: `var(--ink-muted)`
            },
            children: [e, `: `]
        }), (0, l.jsx)(`span`, {
            style: {
                display: `inline-flex`,
                flexWrap: `wrap`,
                gap: `6px`,
                alignItems: `center`,
                marginTop: `4px`
            },
            children: t.map((e, t) => (0, l.jsxs)(`span`, {
                style: {
                    display: `inline-flex`,
                    alignItems: `center`,
                    gap: `4px`
                },
                children: [e.profile_pic ? (0, l.jsx)(`img`, {
                    className: `av av-sm av${t%7}`,
                    style: {
                        objectFit: `cover`
                    },
                    src: e.profile_pic,
                    alt: ``
                }) : (0, l.jsx)(`div`, {
                    className: `av av-sm av${t%7}`,
                    children: p(e.name)
                }), (0, l.jsx)(`span`, {
                    children: e.name
                })]
            }, e.id))
        })]
    }) : null
}

function g({
    h: e,
    onViewDay: t
}) {
    let n = f[e.verdict];
    return (0, l.jsxs)(`div`, {
        className: `p2-card`,
        style: {
            display: `flex`,
            gap: `14px`,
            alignItems: `flex-start`
        },
        children: [(0, l.jsx)(m, {}), (0, l.jsxs)(`div`, {
            style: {
                flex: 1,
                minWidth: 0
            },
            children: [(0, l.jsxs)(`div`, {
                className: `p2-card-title`,
                style: {
                    marginBottom: `8px`
                },
                children: [(0, l.jsxs)(`span`, {
                    children: [e.title, (0, l.jsx)(`span`, {
                        className: `chip ${d[e.kind]??`ci`}`,
                        style: {
                            marginLeft: `7px`
                        },
                        children: u[e.kind] ? ? e.kind
                    }), n && (0, l.jsx)(`span`, {
                        className: `chip ${n.cls}`,
                        style: {
                            marginLeft: `5px`
                        },
                        children: n.label
                    })]
                }), (0, l.jsx)(`span`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: `10px`,
                        flexShrink: 0
                    },
                    children: t && (0, l.jsx)(`button`, {
                        type: `button`,
                        className: `hol-icon-btn`,
                        style: {
                            width: `auto`,
                            padding: `4px 10px`,
                            fontSize: `11.5px`,
                            fontWeight: 600
                        },
                        onClick: () => t(e.date),
                        children: `View day`
                    })
                })]
            }), e.kind === `on_weekend` && (0, l.jsx)(`p`, {
                style: {
                    fontSize: `12px`,
                    color: `var(--ink-muted)`
                },
                children: `This holiday falls on a weekend, so it does not add a day off.`
            }), e.bridge_date && (0, l.jsxs)(`p`, {
                style: {
                    fontSize: `12px`
                },
                children: [`Bridge day: `, (0, l.jsx)(`b`, {
                    children: e.bridge_date
                }), ` — expect leave requests.`]
            }), (0, l.jsx)(h, {
                label: `Off the day before`,
                people: e.off_day_before
            }), (0, l.jsx)(h, {
                label: `Off the day after`,
                people: e.off_day_after
            }), (0, l.jsx)(h, {
                label: `Off on the bridge day`,
                people: e.off_on_bridge
            }), e.verdict === `covered` && !e.off_day_before.length && !e.off_day_after.length && (0, l.jsx)(`p`, {
                style: {
                    fontSize: `12px`,
                    color: `var(--ink-muted)`,
                    marginTop: `4px`
                },
                children: `Nobody on leave either side.`
            })]
        })]
    })
}

function _({
    year: e,
    onViewDay: t
}) {
    let [n] = (0, c.useState)(e), r = i(n);
    if (r.isError) return (0, l.jsxs)(`div`, {
        className: `hol-warn crit`,
        children: [(0, l.jsx)(`span`, {
            className: `hol-warn-ic`,
            children: `⚠`
        }), `Could not load team coverage.`]
    });
    let a = r.data ? .kpis,
        o = r.data ? .holidays ? ? [];
    return (0, l.jsxs)(l.Fragment, {
        children: [a && (0, l.jsxs)(`div`, {
            className: `p2-kpi k4`,
            children: [(0, l.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, l.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Team size`
                }), (0, l.jsx)(`div`, {
                    className: `p2-kpi-val`,
                    children: a.team_size
                }), (0, l.jsx)(`div`, {
                    className: `p2-kpi-sub`,
                    children: `direct reportees`
                })]
            }), (0, l.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, l.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Next holiday`
                }), (0, l.jsx)(`div`, {
                    className: `p2-kpi-val v-blue`,
                    style: {
                        fontSize: `15px`
                    },
                    children: a.next_holiday ? ? `—`
                }), (0, l.jsx)(`div`, {
                    className: `p2-kpi-sub`,
                    children: o[0] ? .title ? ? `none left this year`
                })]
            }), (0, l.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, l.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Bridge days ahead`
                }), (0, l.jsx)(`div`, {
                    className: `p2-kpi-val${a.bridge_days_ahead?` v-amber`:``}`,
                    children: a.bridge_days_ahead
                }), (0, l.jsx)(`div`, {
                    className: `p2-kpi-sub`,
                    children: `expect leave requests`
                })]
            }), (0, l.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, l.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Holidays left`
                }), (0, l.jsx)(`div`, {
                    className: `p2-kpi-val`,
                    children: a.holidays_ahead
                }), (0, l.jsx)(`div`, {
                    className: `p2-kpi-sub`,
                    children: r.data ? .meta.city ? `in ${r.data.meta.city}` : `this year`
                })]
            })]
        }), o.length > 0 && (0, l.jsx)(`div`, {
            style: {
                margin: `10px 0 14px`,
                paddingTop: `6px`
            },
            children: (0, l.jsx)(`h3`, {
                style: {
                    fontSize: `14px`,
                    fontWeight: 800,
                    color: `var(--ink)`,
                    letterSpacing: `-.01em`,
                    margin: 0
                },
                children: `Upcoming holidays & team coverage`
            })
        }), o.map(e => (0, l.jsx)(g, {
            h: e,
            onViewDay: t
        }, e.holiday_uu)), r.data && !o.length && (0, l.jsx)(`div`, {
            className: `p2-card`,
            children: (0, l.jsxs)(`div`, {
                className: `hol-empty`,
                children: [(0, l.jsx)(`div`, {
                    className: `hol-empty-t`,
                    children: `No holidays left this year`
                }), (0, l.jsx)(`div`, {
                    className: `hol-empty-s`,
                    children: `Next year’s calendar appears here once HR publishes it.`
                })]
            })
        }), r.data && (0, l.jsx)(`p`, {
            style: {
                fontSize: `11.5px`,
                color: `var(--ink-muted)`
            },
            children: r.data.meta.note
        })]
    })
}

function v({
    today: e
}) {
    let [t, n] = (0, c.useState)(`cal`), [r, u] = (0, c.useState)(), d = Number(e.slice(0, 4));
    return (0, l.jsxs)(o, {
        panelId: `hol-manager`,
        subtitle: `Team calendar, coverage and company holidays`,
        activeTab: t,
        onTabChange: n,
        tabs: [{
            key: `cal`,
            label: `Team Calendar`
        }, {
            key: `coverage`,
            label: `Coverage`,
            count: i(d).data ? .kpis.holidays_ahead ? ? null
        }, {
            key: `list`,
            label: `Holidays`
        }],
        children: [t === `cal` && (0, l.jsx)(a, {
            today: e,
            focusDate: r
        }), t === `coverage` && (0, l.jsx)(_, {
            year: d,
            onViewDay: e => {
                u(e), n(`cal`)
            }
        }), t === `list` && (0, l.jsx)(s, {
            year: d
        })]
    })
}

function y() {
    let e = new Date,
        t = e => String(e).padStart(2, `0`);
    return `${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`
}

function b() {
    return (0, l.jsx)(r, {
        allow: [`manager`],
        to: `/holiday`,
        children: (0, l.jsx)(v, {
            today: y()
        })
    })
}
export {
    b as component
};