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
    n as r
} from "./useNavigate-BdPvFcYt.js";
import {
    n as i
} from "./OrgLocaleProvider-DNA7X0rP.js";
import {
    n as a
} from "./Toast-3fL0CG5X.js";
import "./ui-DNbO7hJK.js";
import {
    t as o
} from "./bits-AUt4oddJ.js";
import {
    $ as s,
    Q as c,
    Z as l,
    ct as u
} from "./use-learn-CLzHll5K.js";
import {
    t as d
} from "./PersonDrillModal-BO235-WE.js";
var f = e(t(), 1),
    p = n(),
    m = e => e == null ? `—` : `${e}%`,
    h = e => e == null || e <= 0 ? `hc-z` : e >= 80 ? `hc-g` : e >= 40 ? `hc-a` : `hc-r`;

function g({
    what: e
}) {
    return (0, p.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, p.jsx)(`div`, {
            className: `p2-card-title`,
            children: (0, p.jsx)(`span`, {
                children: e
            })
        }), (0, p.jsx)(`div`, {
            style: {
                fontSize: 12.5,
                color: `var(--ink-muted)`
            },
            children: `No direct reports are assigned to you yet — this fills in once someone reports to you.`
        })]
    })
}

function _() {
    let {
        toast: e
    } = a(), t = c(), n = s();
    return {
        nudge: (n, r) => t.mutate(n, {
            onSuccess: () => e({
                variant: `success`,
                title: `Nudge sent to ${r} 🔔`
            }),
            onError: t => {
                let n = t instanceof u ? t.code : ``;
                e(n === `THROTTLED` ? {
                    variant: `info`,
                    title: `Already reminded today`
                } : n === `NOTHING_PENDING` ? {
                    variant: `info`,
                    title: `Nothing pending for this person`
                } : n === `NOT_IN_TEAM` ? {
                    variant: `error`,
                    title: `Not one of your direct reports`
                } : {
                    variant: `error`,
                    title: `Couldn’t send the nudge — please retry`
                })
            }
        }),
        nudgeAll: () => n.mutate(void 0, {
            onSuccess: t => e({
                variant: t.queued ? `success` : `info`,
                title: t.queued ? `Nudges sent to ${t.queued} overdue ${t.queued===1?`learner`:`learners`} 🔔` : t.already_reminded_today ? `Everyone overdue was already reminded today` : `Nobody overdue 🎉`
            }),
            onError: () => e({
                variant: `error`,
                title: `Couldn’t send nudges — please retry`
            })
        }),
        pending: t.isPending || n.isPending
    }
}

function v() {
    let {
        formatNumber: e
    } = i(), t = r(), n = l(), {
        nudge: a,
        nudgeAll: s,
        pending: c
    } = _(), [v, y] = (0, f.useState)(null);
    if (n.isError) return (0, p.jsx)(`div`, {
        className: `p2-card`,
        children: (n.error instanceof u ? n.error.code : ``) === `FORBIDDEN` ? `Team Overview needs an employee context — partner accounts have no team.` : `Couldn’t load your team. Please retry.`
    });
    if (!n.data) return (0, p.jsx)(`div`, {
        className: `p2-card`,
        style: {
            color: `var(--ink-muted)`
        },
        children: `Loading…`
    });
    let b = n.data;
    if (b.kpis.team_learners === 0) return (0, p.jsx)(g, {
        what: `Team Overview`
    });
    let x = b.kpis;
    return (0, p.jsxs)(p.Fragment, {
        children: [(0, p.jsxs)(`div`, {
            className: `p2-kpi k4`,
            children: [(0, p.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, p.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Team learners`
                }), (0, p.jsx)(`div`, {
                    className: `p2-kpi-val`,
                    children: e(x.team_learners, 0)
                }), (0, p.jsxs)(`div`, {
                    className: `p2-kpi-sub`,
                    children: [e(x.enrolled_learners, 0), ` enrolled`]
                })]
            }), (0, p.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, p.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Completion`
                }), (0, p.jsx)(`div`, {
                    className: `p2-kpi-val ${x.completion_pct!=null&&x.completion_pct>=70?`v-green`:`v-amber`}`,
                    children: m(x.completion_pct)
                }), (0, p.jsxs)(`div`, {
                    className: `p2-kpi-sub`,
                    children: [`avg across `, b.journeys.length, ` `, b.journeys.length === 1 ? `journey` : `journeys`]
                })]
            }), (0, p.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, p.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Overdue`
                }), (0, p.jsx)(`div`, {
                    className: `p2-kpi-val v-red`,
                    children: x.overdue_total
                }), (0, p.jsxs)(`div`, {
                    className: `p2-kpi-sub`,
                    children: [x.overdue_people, ` `, x.overdue_people === 1 ? `person` : `people`]
                })]
            }), (0, p.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, p.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Team learning score`
                }), (0, p.jsx)(`div`, {
                    className: `p2-kpi-val v-brand`,
                    children: x.grade ? ? `—`
                }), (0, p.jsx)(`div`, {
                    className: `p2-kpi-sub`,
                    children: x.org_avg_pct == null ? `org avg —` : `vs org avg ${x.org_avg_pct}%`
                })]
            })]
        }), b.insight && (0, p.jsxs)(`div`, {
            className: `p2-ai`,
            children: [(0, p.jsx)(`div`, {
                className: `p2-ai-icon`,
                children: `✦`
            }), (0, p.jsxs)(`div`, {
                className: `p2-ai-body`,
                children: [(0, p.jsx)(`div`, {
                    className: `p2-ai-label`,
                    children: `Team insight`
                }), (0, p.jsxs)(`div`, {
                    className: `p2-ai-text`,
                    children: [(0, p.jsx)(`b`, {
                        children: b.insight.title
                    }), ` is your weakest track — team average `, (0, p.jsx)(`b`, {
                        children: m(b.insight.avg_pct)
                    }), b.insight.stalled_people ? (0, p.jsxs)(p.Fragment, {
                        children: [`, with `, (0, p.jsxs)(`b`, {
                            children: [b.insight.stalled_people, ` `, b.insight.stalled_people === 1 ? `person` : `people`]
                        }), ` inactive for `, b.insight.stall_days, `+ days`]
                    }) : ``, `.`, x.overdue_total ? ` ${x.overdue_total} ${x.overdue_total===1?`item is`:`items are`} already overdue.` : ``]
                })]
            }), (0, p.jsx)(`div`, {
                className: `p2-ai-chips`,
                children: (0, p.jsxs)(`button`, {
                    type: `button`,
                    className: `p2-ai-chip`,
                    disabled: c || !x.overdue_total,
                    onClick: s,
                    children: [`Nudge `, x.overdue_total || `all`]
                })
            })]
        }), (0, p.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, p.jsx)(`div`, {
                className: `p2-card-title`,
                children: (0, p.jsx)(`span`, {
                    children: `Completion heatmap · people × journeys`
                })
            }), (0, p.jsx)(`div`, {
                className: `lrn-tbl-scroll`,
                children: (0, p.jsxs)(`table`, {
                    className: `lrn-heat`,
                    children: [(0, p.jsx)(`thead`, {
                        children: (0, p.jsxs)(`tr`, {
                            children: [(0, p.jsx)(`th`, {
                                children: `Person`
                            }), b.journeys.map(e => (0, p.jsxs)(`th`, {
                                children: [e.icon, ` `, e.title.replace(` Journey`, ``)]
                            }, e.journey_id))]
                        })
                    }), (0, p.jsx)(`tbody`, {
                        children: b.heatmap.map(e => (0, p.jsxs)(`tr`, {
                            children: [(0, p.jsxs)(`td`, {
                                style: {
                                    fontWeight: 700,
                                    whiteSpace: `nowrap`
                                },
                                children: [(0, p.jsx)(o, {
                                    name: e.name,
                                    seed: e.employee_id
                                }), ` `, e.name]
                            }), e.cells.map((t, n) => (0, p.jsx)(`td`, {
                                children: (0, p.jsx)(`button`, {
                                    type: `button`,
                                    className: `lrn-hcell ${h(t)}`,
                                    style: {
                                        cursor: `pointer`,
                                        border: 0,
                                        font: `inherit`
                                    },
                                    onClick: () => y({
                                        id: e.employee_id,
                                        name: e.name
                                    }),
                                    children: t != null && t > 0 ? `${t}%` : `—`
                                })
                            }, b.journeys[n] ? .journey_id ? ? n))]
                        }, e.employee_id))
                    })]
                })
            })]
        }), (0, p.jsxs)(`div`, {
            className: `lrn-two`,
            children: [(0, p.jsxs)(`div`, {
                className: `p2-card`,
                style: {
                    marginBottom: 0
                },
                children: [(0, p.jsxs)(`div`, {
                    className: `p2-card-title`,
                    children: [(0, p.jsx)(`span`, {
                        children: `⚠️ Overdue — needs a nudge`
                    }), b.overdue.length > 0 && (0, p.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        disabled: c,
                        onClick: s,
                        children: `Nudge all`
                    })]
                }), b.overdue.map(e => (0, p.jsxs)(`div`, {
                    className: `lrn-row`,
                    children: [(0, p.jsx)(o, {
                        name: e.name,
                        seed: e.employee_id
                    }), (0, p.jsxs)(`div`, {
                        style: {
                            flex: 1,
                            minWidth: 0
                        },
                        children: [(0, p.jsx)(`div`, {
                            className: `lrn-row-t`,
                            children: e.name
                        }), (0, p.jsxs)(`div`, {
                            className: `lrn-row-s`,
                            children: [e.target, e.days_overdue == null ? `` : ` · ${e.days_overdue}d overdue`]
                        })]
                    }), (0, p.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bxs`,
                        disabled: c,
                        onClick: () => a(e.employee_id, e.name),
                        children: `Nudge`
                    })]
                }, e.enrollment_id)), b.overdue.length === 0 && (0, p.jsx)(`div`, {
                    style: {
                        fontSize: 12.5,
                        color: `var(--ink-muted)`
                    },
                    children: `Nobody overdue — your team is on track 🎉`
                }), x.overdue_total > b.overdue.length && (0, p.jsxs)(`div`, {
                    style: {
                        fontSize: 11,
                        color: `var(--ink-subtle)`,
                        marginTop: 6
                    },
                    children: [`showing `, b.overdue.length, ` of `, x.overdue_total, ` overdue items — Nudge all covers every one`]
                })]
            }), (0, p.jsxs)(`div`, {
                className: `p2-card`,
                style: {
                    marginBottom: 0
                },
                children: [(0, p.jsx)(`div`, {
                    className: `p2-card-title`,
                    children: (0, p.jsx)(`span`, {
                        children: `🏆 Top performers`
                    })
                }), b.top.map((e, n) => (0, p.jsxs)(`div`, {
                    className: `lrn-row`,
                    children: [(0, p.jsx)(`span`, {
                        className: `lrn-rank r${n+1}`,
                        children: n + 1
                    }), (0, p.jsx)(o, {
                        name: e.name,
                        seed: e.employee_id
                    }), (0, p.jsxs)(`div`, {
                        style: {
                            flex: 1,
                            minWidth: 0
                        },
                        children: [(0, p.jsx)(`div`, {
                            className: `lrn-row-t`,
                            children: e.name
                        }), (0, p.jsxs)(`div`, {
                            className: `lrn-row-s`,
                            children: [m(e.avg_pct), ` avg completion · `, e.completed_this_quarter, ` completed this quarter`]
                        })]
                    }), (0, p.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        onClick: () => t({
                            to: `/peoplexp`
                        }),
                        children: `🏅 Recognize`
                    })]
                }, e.employee_id)), b.top.length === 0 && (0, p.jsx)(`div`, {
                    style: {
                        fontSize: 12.5,
                        color: `var(--ink-muted)`
                    },
                    children: `No journey enrollments on your team yet.`
                })]
            })]
        }), v && (0, p.jsx)(d, {
            scope: `team`,
            employeeId: v.id,
            name: v.name,
            meta: `Your team`,
            onClose: () => y(null)
        })]
    })
}
export {
    v as n, _ as r, g as t
};