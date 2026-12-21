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
    f as r,
    h as i
} from "./useAuth-DkEkuI-s.js";
import {
    C as a,
    b as o,
    i as s,
    n as c,
    r as l,
    w as u
} from "./HolidayListCells-Dgqw1Li-.js";
import {
    t as d
} from "./MyHolidaysScreen-D2n5rIF_.js";
var f = e(t(), 1),
    p = n();

function m(e) {
    let [t, n, r] = e.split(`-`);
    return `${r}/${n}/${t}`
}

function h(e) {
    return i(e, r, `weekdayOnly`)
}

function g() {
    return (0, p.jsx)(`div`, {
        className: `hol-empty-ic`,
        children: (0, p.jsxs)(`svg`, {
            viewBox: `0 0 24 24`,
            width: `30`,
            height: `30`,
            fill: `none`,
            stroke: `currentColor`,
            strokeWidth: `1.6`,
            strokeLinecap: `round`,
            strokeLinejoin: `round`,
            "aria-hidden": `true`,
            children: [(0, p.jsx)(`path`, {
                d: `M9 3.5 3.5 5.6v14.9L9 18.4l6 2.1 5.5-2.1V3.6L15 5.7z`
            }), (0, p.jsx)(`path`, {
                d: `M9 3.5v14.9M15 5.7v14.9`
            })]
        })
    })
}

function _({
    year: e,
    multicityEnabled: t
}) {
    let n = u(t),
        r = a(e),
        i = r.isPending || r.isError ? `—` : r.data ? .location ? ? `Not set`;
    if (!t) return (0, p.jsx)(`div`, {
        className: `p2-card`,
        children: (0, p.jsxs)(`div`, {
            className: `hol-empty`,
            children: [(0, p.jsx)(g, {}), (0, p.jsx)(`div`, {
                className: `hol-empty-t`,
                children: `No calendar rule assigned`
            }), (0, p.jsx)(`div`, {
                className: `hol-empty-s`,
                children: `Your company uses a single company-wide holiday list.`
            })]
        })
    });
    if (n.isError) return (0, p.jsxs)(`div`, {
        className: `hol-warn crit`,
        children: [(0, p.jsx)(`span`, {
            className: `hol-warn-ic`,
            children: `⚠`
        }), `Could not load your calendar rule.`]
    });
    if (!n.data) return (0, p.jsx)(`div`, {
        className: `hol-empty-s`,
        children: `Loading…`
    });
    let o = n.data.rule;
    if (o === null) return (0, p.jsx)(`div`, {
        className: `p2-card`,
        children: (0, p.jsxs)(`div`, {
            className: `hol-empty`,
            children: [(0, p.jsx)(g, {}), (0, p.jsx)(`div`, {
                className: `hol-empty-t`,
                children: `No calendar rule assigned yet`
            }), (0, p.jsx)(`div`, {
                className: `hol-empty-s`,
                children: `Your holidays currently come from the company-wide list. If your office city should have its own calendar, ask HR to assign one.`
            })]
        })
    });
    let s = n.data.holidays.filter(t => (t.event_year ? ? (t.date ? Number(t.date.slice(0, 4)) : null)) === e),
        l = n.data.holidays.length > s.length;
    return (0, p.jsxs)(p.Fragment, {
        children: [(0, p.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, p.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [(0, p.jsx)(`span`, {
                    children: `My calendar rule`
                }), (0, p.jsx)(`span`, {
                    className: `chip ci`,
                    children: `Assigned by HR`
                })]
            }), (0, p.jsxs)(`div`, {
                className: `hol-rule dflt`,
                style: {
                    maxWidth: `520px`
                },
                children: [(0, p.jsxs)(`div`, {
                    className: `hol-rule-n`,
                    children: [o.name, (0, p.jsxs)(`span`, {
                        className: `chip ci`,
                        children: [`FY `, e]
                    }), o.is_default && (0, p.jsx)(`span`, {
                        className: `chip ci`,
                        children: `Default`
                    })]
                }), o.description && (0, p.jsx)(`div`, {
                    className: `hol-rule-d`,
                    children: o.description
                }), (0, p.jsxs)(`div`, {
                    className: `hol-rule-m`,
                    children: [(0, p.jsxs)(`div`, {
                        children: [(0, p.jsx)(`div`, {
                            className: `hol-rule-mv`,
                            children: s.length
                        }), (0, p.jsx)(`div`, {
                            className: `hol-rule-ml`,
                            children: `Holidays`
                        })]
                    }), (0, p.jsxs)(`div`, {
                        children: [(0, p.jsx)(`div`, {
                            className: `hol-rule-mv`,
                            style: {
                                fontSize: `12.5px`,
                                paddingTop: `3px`
                            },
                            children: o.effective_date ? m(o.effective_date.slice(0, 10)) : `—`
                        }), (0, p.jsx)(`div`, {
                            className: `hol-rule-ml`,
                            children: `Effective from`
                        })]
                    }), (0, p.jsxs)(`div`, {
                        children: [(0, p.jsx)(`div`, {
                            className: `hol-rule-mv`,
                            style: {
                                fontSize: `12.5px`,
                                paddingTop: `3px`
                            },
                            children: i
                        }), (0, p.jsx)(`div`, {
                            className: `hol-rule-ml`,
                            children: `Applies to`
                        })]
                    })]
                })]
            }), !o.is_processed && (0, p.jsxs)(`div`, {
                className: `hol-warn`,
                style: {
                    marginTop: `10px`
                },
                children: [(0, p.jsx)(`span`, {
                    className: `hol-warn-ic`,
                    children: `⏳`
                }), `This rule is still being applied — the list below may be incomplete for a few minutes.`]
            }), (0, p.jsx)(`p`, {
                style: {
                    fontSize: `11.5px`,
                    color: `var(--ink-muted)`,
                    marginTop: `10px`
                },
                children: `Your holidays come from this rule. To change it, contact HR.`
            })]
        }), (0, p.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, p.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [`Holidays in this calendar · `, e]
            }), (0, p.jsx)(`div`, {
                className: `hol-mx`,
                children: (0, p.jsxs)(`table`, {
                    className: `no-std`,
                    children: [(0, p.jsx)(`thead`, {
                        children: (0, p.jsxs)(`tr`, {
                            children: [(0, p.jsx)(`th`, {
                                className: `hol-mx-h1`,
                                children: `Holiday`
                            }), (0, p.jsx)(`th`, {
                                children: `Date`
                            }), (0, p.jsx)(`th`, {
                                children: `Day`
                            }), (0, p.jsx)(`th`, {
                                children: `Type`
                            })]
                        })
                    }), (0, p.jsxs)(`tbody`, {
                        children: [s.length === 0 && (0, p.jsxs)(`tr`, {
                            children: [(0, p.jsx)(`td`, {
                                className: `hol-mx-c1`,
                                children: l ? `No holidays in this rule for ${e}` : `No holidays in this rule yet`
                            }), (0, p.jsx)(`td`, {}), (0, p.jsx)(`td`, {}), (0, p.jsx)(`td`, {})]
                        }), s.filter(e => e.date).map(e => (0, p.jsxs)(`tr`, {
                            children: [(0, p.jsx)(`td`, {
                                className: `hol-mx-c1`,
                                children: e.title ? ? `—`
                            }), (0, p.jsx)(`td`, {
                                style: {
                                    color: `var(--ink-muted)`,
                                    fontVariantNumeric: `tabular-nums`
                                },
                                children: m(e.date)
                            }), (0, p.jsx)(`td`, {
                                style: {
                                    color: `var(--ink-muted)`
                                },
                                children: h(e.date)
                            }), (0, p.jsx)(`td`, {
                                children: (0, p.jsx)(c, {
                                    type: `Mandatory`
                                })
                            })]
                        }, `${e.date}-${e.title}`))]
                    })]
                })
            })]
        })]
    })
}

function v({
    today: e
}) {
    let [t, n] = (0, f.useState)(`cal`), r = o().data ? .multicity_enabled ? ? !1, i = Number(e.slice(0, 4));
    return (0, p.jsxs)(l, {
        panelId: `hol-employee`,
        subtitle: `Your holidays, leave and long weekends`,
        activeTab: t,
        onTabChange: n,
        tabs: [{
            key: `cal`,
            label: `My Calendar`
        }, {
            key: `list`,
            label: `My Holidays`,
            count: a(i).data ? .counts.total
        }, ...r ? [{
            key: `rule`,
            label: `My Calendar Rule`
        }] : []],
        children: [t === `cal` && (0, p.jsx)(s, {
            today: e
        }), t === `list` && (0, p.jsx)(d, {
            year: i
        }), t === `rule` && (0, p.jsx)(_, {
            year: i,
            multicityEnabled: r
        })]
    })
}

function y() {
    let e = new Date,
        t = e => String(e).padStart(2, `0`);
    return `${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`
}
var b = () => (0, p.jsx)(v, {
    today: y()
});
export {
    b as component
};