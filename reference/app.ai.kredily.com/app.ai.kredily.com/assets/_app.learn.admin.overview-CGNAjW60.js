import {
    t as e
} from "./jsx-runtime-BqYSgJeI.js";
import {
    n as t
} from "./useNavigate-BdPvFcYt.js";
import {
    n
} from "./OrgLocaleProvider-DNA7X0rP.js";
import {
    i as r,
    r as i
} from "./bits-AUt4oddJ.js";
import {
    a,
    b as o,
    r as s,
    u as c
} from "./use-learn-CLzHll5K.js";
var l = e();

function u(e) {
    let t = Date.now() - new Date(e).getTime();
    if (Number.isNaN(t) || t < 0) return ``;
    let n = Math.floor(t / 6e4);
    return n < 1 ? `just now` : n < 60 ? `${n}m ago` : n < 1440 ? `${Math.floor(n/60)}h ago` : `${Math.floor(n/1440)}d ago`
}

function d(e) {
    let t = e => `“${e}”`;
    switch (e.kind) {
        case `course_in_review`:
            return e.ai_assisted ? {
                icon: `✦`,
                text: `Kai drafted ${t(e.title)} — awaiting review`
            } : {
                icon: `📝`,
                text: `${t(e.title)} is awaiting review`
            };
        case `course_published`:
            return {
                icon: `📚`,
                text: `${t(e.title)} published`
            };
        case `certificate`:
            return {
                icon: `🎓`,
                text: `${e.employee_name||`A learner`} earned the ${t(e.title)} certificate`
            };
        case `rule_run`:
            return {
                icon: `⚙️`,
                text: `Rule ${t(e.title)} enrolled ${e.created??0} ${e.created===1?`employee`:`employees`}`
            };
        case `completion`:
            return {
                icon: `✅`,
                text: `${e.employee_name||`A learner`} completed ${t(e.title)}`
            };
        default:
            return {
                icon: `•`,
                text: e.title
            }
    }
}

function f() {
    let {
        formatNumber: e
    } = n(), f = t(), p = a(), m = o({
        limit: 1
    }), h = c({
        status: `in_review`,
        limit: 50
    }), g = s();
    if (p.isError) return (0, l.jsx)(`div`, {
        className: `p2-card`,
        children: `Couldn’t load analytics. Please retry.`
    });
    if (!p.data) return (0, l.jsx)(`div`, {
        className: `p2-card`,
        style: {
            color: `var(--ink-muted)`
        },
        children: `Loading…`
    });
    let _ = p.data,
        v = m.isError ? `failed` : m.data ? `ready` : `loading`,
        y = m.data ? .total ? ? 0,
        b = h.isError ? `failed` : h.data ? `ready` : `loading`,
        x = b === `ready` ? h.data ? .items ? ? [] : [],
        S = h.data ? .total ? ? x.length,
        C = e => e === `failed` ? `Couldn’t load` : `Loading…`,
        w = _.kpis,
        T = _.ai_quality,
        E = (e, t) => w[e] === void 0 ? `not available on this build` : t,
        D = _.by_journey.map(e => {
            let t = e.funnel.not_started + e.funnel.in_progress + e.funnel.completed + e.funnel.overdue;
            return {
                title: e.title,
                total: t,
                pct: t ? Math.round(100 * e.funnel.completed / t) : 0,
                overdue: e.funnel.overdue
            }
        }).filter(e => e.total > 0).sort((e, t) => e.pct - t.pct)[0];
    return (0, l.jsxs)(l.Fragment, {
        children: [(0, l.jsxs)(`div`, {
            className: `p2-kpi`,
            children: [(0, l.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, l.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Active learners`
                }), (0, l.jsx)(`div`, {
                    className: `p2-kpi-val`,
                    children: e(_.kpis.active_learners, 0)
                }), (0, l.jsx)(`div`, {
                    className: `p2-kpi-sub`,
                    children: v === `ready` ? `${e(y,0)} enrollments` : C(v)
                })]
            }), (0, l.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, l.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Completion`
                }), (0, l.jsxs)(`div`, {
                    className: `p2-kpi-val ${_.kpis.completion_pct>=70?`v-green`:`v-amber`}`,
                    children: [_.kpis.completion_pct, `%`]
                }), (0, l.jsx)(`div`, {
                    className: `p2-kpi-sub`,
                    children: `all enrollments`
                })]
            }), (0, l.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, l.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Overdue`
                }), (0, l.jsx)(`div`, {
                    className: `p2-kpi-val v-red`,
                    children: _.kpis.overdue
                }), (0, l.jsx)(`div`, {
                    className: `p2-kpi-sub`,
                    children: `nudge-eligible`
                })]
            }), (0, l.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, l.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Avg score`
                }), (0, l.jsx)(`div`, {
                    className: `p2-kpi-val v-brand`,
                    children: w.avg_score_pct == null ? `—` : `${w.avg_score_pct}%`
                }), (0, l.jsx)(`div`, {
                    className: `p2-kpi-sub`,
                    children: w.avg_score_pct == null ? E(`avg_score_pct`, `no quiz attempts yet`) : `${e(w.scored_learners??0,0)} learners · latest attempt`
                })]
            }), (0, l.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, l.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Points earned`
                }), (0, l.jsx)(`div`, {
                    className: `p2-kpi-val v-amber`,
                    children: w.points_earned == null ? `—` : e(w.points_earned, 0)
                }), (0, l.jsx)(`div`, {
                    className: `p2-kpi-sub`,
                    children: `awarded by Learn`
                })]
            })]
        }), (0, l.jsxs)(`div`, {
            className: `p2-ai`,
            children: [(0, l.jsx)(`div`, {
                className: `p2-ai-icon`,
                children: `✦`
            }), (0, l.jsxs)(`div`, {
                className: `p2-ai-body`,
                children: [(0, l.jsx)(`div`, {
                    className: `p2-ai-label`,
                    children: `Kai · L&D insights`
                }), (0, l.jsxs)(`div`, {
                    className: `p2-ai-text`,
                    children: [D ? (0, l.jsxs)(l.Fragment, {
                        children: [(0, l.jsxs)(`b`, {
                            children: [D.title, ` has the lowest completion among your recent journeys — `, D.pct, `%`, D.overdue > 0 ? `, ${D.overdue} overdue` : ``, `.`]
                        }), ` `, D.pct >= 100 ? `Every recent journey is fully completed — nothing needs rescuing.` : D.overdue > 0 ? `Nudging its ${D.overdue} overdue ${D.overdue===1?`learner`:`learners`} is the highest-leverage fix.` : `A reminder to its enrolled learners is the highest-leverage fix.`]
                    }) : (0, l.jsx)(l.Fragment, {
                        children: `No journey funnels to compare yet — enroll people into a journey and the insight appears here.`
                    }), S > 0 && b === `ready` ? (0, l.jsxs)(l.Fragment, {
                        children: [` Also: `, (0, l.jsxs)(`b`, {
                            children: [S, ` course`, S > 1 ? `s` : ``]
                        }), ` awaiting your review.`]
                    }) : null]
                })]
            }), (0, l.jsxs)(`div`, {
                className: `p2-ai-chips`,
                children: [(0, l.jsx)(`button`, {
                    type: `button`,
                    className: `p2-ai-chip`,
                    onClick: () => f({
                        to: `/learn/admin/analytics`
                    }),
                    children: `Open content lens`
                }), (0, l.jsx)(`button`, {
                    type: `button`,
                    className: `p2-ai-chip`,
                    onClick: () => f({
                        to: `/learn/admin/courses`,
                        search: {
                            sub: `blocks`
                        }
                    }),
                    children: `Review blocks`
                }), (0, l.jsx)(`button`, {
                    type: `button`,
                    className: `p2-ai-chip`,
                    onClick: () => window.dispatchEvent(new CustomEvent(`lrn:kai-wizard`)),
                    children: `✦ Generate course`
                })]
            })]
        }), (0, l.jsxs)(`div`, {
            className: `lrn-two`,
            children: [(0, l.jsxs)(`div`, {
                children: [(0, l.jsxs)(`div`, {
                    className: `p2-card`,
                    children: [(0, l.jsxs)(`div`, {
                        className: `p2-card-title`,
                        children: [(0, l.jsx)(`span`, {
                            children: `🛤 Top journeys`
                        }), (0, l.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bxs`,
                            onClick: () => f({
                                to: `/learn/admin/journeys`
                            }),
                            children: `All`
                        })]
                    }), (0, l.jsx)(`div`, {
                        className: `p2-tbl`,
                        children: (0, l.jsxs)(`table`, {
                            className: `tbl-std no-std`,
                            children: [(0, l.jsx)(`thead`, {
                                children: (0, l.jsxs)(`tr`, {
                                    children: [(0, l.jsx)(`th`, {
                                        children: `Journey`
                                    }), (0, l.jsx)(`th`, {
                                        children: `Enrolled`
                                    }), (0, l.jsx)(`th`, {
                                        children: `Completion`
                                    }), (0, l.jsx)(`th`, {
                                        children: `Overdue`
                                    })]
                                })
                            }), (0, l.jsxs)(`tbody`, {
                                children: [_.by_journey.slice(0, 4).map(e => {
                                    let t = e.funnel.not_started + e.funnel.in_progress + e.funnel.completed + e.funnel.overdue,
                                        n = t ? Math.round(100 * e.funnel.completed / t) : 0;
                                    return (0, l.jsxs)(`tr`, {
                                        children: [(0, l.jsxs)(`td`, {
                                            style: {
                                                fontWeight: 700
                                            },
                                            children: [`🛤 `, e.title]
                                        }), (0, l.jsx)(`td`, {
                                            children: t
                                        }), (0, l.jsx)(`td`, {
                                            children: (0, l.jsxs)(`div`, {
                                                style: {
                                                    display: `flex`,
                                                    alignItems: `center`,
                                                    gap: 8
                                                },
                                                children: [(0, l.jsx)(i, {
                                                    pct: n,
                                                    width: 80
                                                }), (0, l.jsxs)(`b`, {
                                                    style: {
                                                        fontSize: 11.5
                                                    },
                                                    className: n >= 70 ? `v-green` : `v-amber`,
                                                    children: [n, `%`]
                                                })]
                                            })
                                        }), (0, l.jsx)(`td`, {
                                            children: (0, l.jsx)(`span`, {
                                                className: `chip ${e.funnel.overdue>8?`ca`:`cp`}`,
                                                children: e.funnel.overdue
                                            })
                                        })]
                                    }, e.journey_id)
                                }), !_.by_journey.length && (0, l.jsx)(`tr`, {
                                    children: (0, l.jsx)(`td`, {
                                        colSpan: 4,
                                        style: {
                                            color: `var(--ink-muted)`
                                        },
                                        children: `No journeys yet.`
                                    })
                                })]
                            })]
                        })
                    })]
                }), (0, l.jsxs)(`div`, {
                    className: `p2-card`,
                    style: {
                        marginBottom: 0
                    },
                    children: [(0, l.jsx)(`div`, {
                        className: `p2-card-title`,
                        children: (0, l.jsx)(`span`, {
                            children: `Recent activity`
                        })
                    }), !g.isError && (g.data ? .items ? ? []).map(e => {
                        let t = d(e);
                        return (0, l.jsxs)(`div`, {
                            className: `lrn-row`,
                            children: [(0, l.jsx)(`div`, {
                                className: `lrn-row-ic`,
                                style: {
                                    background: `rgba(91,91,255,.1)`
                                },
                                children: t.icon
                            }), (0, l.jsxs)(`div`, {
                                style: {
                                    flex: 1
                                },
                                children: [(0, l.jsx)(`div`, {
                                    className: `lrn-row-t`,
                                    children: t.text
                                }), (0, l.jsx)(`div`, {
                                    className: `lrn-row-s`,
                                    children: u(e.at)
                                })]
                            })]
                        }, `${e.kind}-${e.at}-${e.title}-${e.employee_name??``}`)
                    }), g.isError ? (0, l.jsx)(`div`, {
                        style: {
                            fontSize: 12,
                            color: `var(--ink-muted)`
                        },
                        children: `Couldn’t load recent activity. Please retry.`
                    }) : g.data ? !g.data.items.length && (0, l.jsx)(`div`, {
                        style: {
                            fontSize: 12,
                            color: `var(--ink-muted)`
                        },
                        children: `No activity yet — rows appear as courses are reviewed and published, learners finish, and rules enroll.`
                    }) : (0, l.jsx)(`div`, {
                        style: {
                            fontSize: 12,
                            color: `var(--ink-muted)`
                        },
                        children: `Loading…`
                    })]
                })]
            }), (0, l.jsxs)(`div`, {
                children: [(0, l.jsxs)(`div`, {
                    className: `p2-card`,
                    children: [(0, l.jsxs)(`div`, {
                        className: `p2-card-title`,
                        children: [(0, l.jsx)(`span`, {
                            children: `📝 Pending review`
                        }), (0, l.jsx)(`span`, {
                            className: `p2-stab-n`,
                            children: b === `ready` ? S : `—`
                        })]
                    }), x.map(e => (0, l.jsxs)(`div`, {
                        className: `lrn-row`,
                        children: [(0, l.jsx)(r, {
                            g: e.gradient,
                            children: e.icon
                        }), (0, l.jsxs)(`div`, {
                            style: {
                                flex: 1,
                                minWidth: 0
                            },
                            children: [(0, l.jsx)(`div`, {
                                className: `lrn-row-t`,
                                children: e.title
                            }), (0, l.jsx)(`div`, {
                                className: `lrn-row-s`,
                                children: e.ai_assisted ? `✦ Kai-drafted · AI-assisted` : `Awaiting publish`
                            })]
                        }), (0, l.jsx)(`button`, {
                            type: `button`,
                            className: `btn bp bxs`,
                            onClick: () => f({
                                to: `/learn/admin/courses`
                            }),
                            children: `Review`
                        })]
                    }, e.id)), b === `ready` ? !x.length && (0, l.jsx)(`div`, {
                        style: {
                            fontSize: 12,
                            color: `var(--ink-muted)`
                        },
                        children: `Queue clear — nothing awaiting review 🎉`
                    }) : (0, l.jsx)(`div`, {
                        style: {
                            fontSize: 12,
                            color: `var(--ink-muted)`
                        },
                        children: b === `failed` ? `Couldn’t load the review queue. Please retry.` : `Loading…`
                    })]
                }), (0, l.jsxs)(`div`, {
                    className: `p2-card`,
                    style: {
                        marginBottom: 0
                    },
                    children: [(0, l.jsxs)(`div`, {
                        className: `p2-card-title`,
                        children: [(0, l.jsx)(`span`, {
                            children: `AI quality watch`
                        }), (0, l.jsx)(`span`, {
                            style: {
                                fontSize: 10,
                                color: `var(--ink-muted)`,
                                fontWeight: 700
                            },
                            children: `Kai drafts`
                        })]
                    }), (0, l.jsx)(`div`, {
                        style: {
                            fontSize: 12,
                            color: `var(--ink-muted)`,
                            fontWeight: 500,
                            marginBottom: 8
                        },
                        children: `Kai-drafted courses that reached publication`
                    }), T && T.pct != null ? (0, l.jsxs)(l.Fragment, {
                        children: [(0, l.jsxs)(`div`, {
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                gap: 10
                            },
                            children: [(0, l.jsx)(i, {
                                pct: T.pct
                            }), (0, l.jsxs)(`b`, {
                                className: T.pct >= 70 ? `v-green` : `v-amber`,
                                style: {
                                    fontSize: 15
                                },
                                children: [T.pct, `%`]
                            })]
                        }), (0, l.jsxs)(`div`, {
                            style: {
                                fontSize: 11,
                                color: `var(--ink-muted)`,
                                marginTop: 8
                            },
                            children: [T.published, ` of `, T.drafted, ` Kai draft`, T.drafted === 1 ? `` : `s`, ` published`]
                        })]
                    }) : (0, l.jsx)(`div`, {
                        style: {
                            fontSize: 11,
                            color: `var(--ink-muted)`
                        },
                        children: T === void 0 ? `Not available on this build.` : `Nothing drafted with Kai yet — no quality signal to report.`
                    })]
                })]
            })]
        })]
    })
}
var p = f;
export {
    p as component
};