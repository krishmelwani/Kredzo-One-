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
} from "./bits-AUt4oddJ.js";
import {
    Y as i,
    ct as a
} from "./use-learn-CLzHll5K.js";
import {
    t as o
} from "./MgrOverview-PCD0sXrn.js";
import {
    t as s
} from "./TeamAssignModal-BEuwn8i2.js";
var c = e(t(), 1),
    l = n(),
    u = {
        fontSize: 12.5,
        color: `var(--ink-muted)`
    };

function d() {
    let e = i(),
        [t, n] = (0, c.useState)(null);
    if (e.isError) return (0, l.jsx)(`div`, {
        className: `p2-card`,
        children: (e.error instanceof a ? e.error.code : ``) === `FORBIDDEN` ? `Skill Gaps needs an employee context — partner accounts have no team.` : `Couldn’t load your team’s skills. Please retry.`
    });
    if (!e.data) return (0, l.jsx)(`div`, {
        className: `p2-card`,
        style: {
            color: `var(--ink-muted)`
        },
        children: `Loading…`
    });
    let d = e.data;
    if (d.team_size === 0) return (0, l.jsx)(o, {
        what: `Skill Gaps`
    });
    let f = d.insight,
        p = e => e.gap > .5 ? e.covering_course ? (0, l.jsx)(`button`, {
            type: `button`,
            className: `btn bp bxs`,
            onClick: () => n(e.covering_course),
            children: `Assign in 2 clicks`
        }) : (0, l.jsx)(`span`, {
            style: {
                fontSize: 11,
                color: `var(--ink-muted)`
            },
            title: `No published course covers this skill at the required level`,
            children: `No covering course`
        }) : (0, l.jsx)(`button`, {
            type: `button`,
            className: `btn bs bxs`,
            disabled: !0,
            title: `Already covered`,
            children: `—`
        });
    return (0, l.jsxs)(l.Fragment, {
        children: [f ? (0, l.jsxs)(`div`, {
            className: `p2-ai`,
            children: [(0, l.jsx)(`div`, {
                className: `p2-ai-icon`,
                children: `✦`
            }), (0, l.jsxs)(`div`, {
                className: `p2-ai-body`,
                children: [(0, l.jsx)(`div`, {
                    className: `p2-ai-label`,
                    children: `Skill insight`
                }), (0, l.jsxs)(`div`, {
                    className: `p2-ai-text`,
                    children: [`Biggest team gap: `, (0, l.jsx)(`b`, {
                        children: f.skill
                    }), ` (avg L`, f.team_avg, ` vs required L`, f.required, `).`, f.covering_course ? ` One covering course closes it for ${f.people_below} ${f.people_below===1?`person`:`people`}.` : ` No published course covers it yet.`]
                })]
            }), f.covering_course && (0, l.jsx)(`div`, {
                className: `p2-ai-chips`,
                children: (0, l.jsx)(`button`, {
                    type: `button`,
                    className: `p2-ai-chip`,
                    onClick: () => n(f.covering_course),
                    children: `Assign to team`
                })
            })]
        }) : d.rows.length > 0 && (0, l.jsxs)(`div`, {
            className: `p2-ai`,
            children: [(0, l.jsx)(`div`, {
                className: `p2-ai-icon`,
                children: `✦`
            }), (0, l.jsxs)(`div`, {
                className: `p2-ai-body`,
                children: [(0, l.jsx)(`div`, {
                    className: `p2-ai-label`,
                    children: `Skill insight`
                }), (0, l.jsx)(`div`, {
                    className: `p2-ai-text`,
                    children: `Every required skill is covered on average — no gap to close.`
                })]
            })]
        }), (0, l.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, l.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [(0, l.jsx)(`span`, {
                    children: `Role requirements vs team proficiency`
                }), (0, l.jsx)(`span`, {
                    style: {
                        fontSize: 10.5,
                        color: `var(--ink-muted)`,
                        fontWeight: 600
                    },
                    children: `reads the proficiency ledger — PMS-ready seam`
                })]
            }), (0, l.jsx)(`div`, {
                className: `p2-tbl`,
                children: (0, l.jsx)(`div`, {
                    className: `lrn-tbl-scroll`,
                    children: (0, l.jsxs)(`table`, {
                        className: `tbl-std no-std`,
                        children: [(0, l.jsx)(`thead`, {
                            children: (0, l.jsxs)(`tr`, {
                                children: [(0, l.jsx)(`th`, {
                                    children: `Skill`
                                }), (0, l.jsx)(`th`, {
                                    children: `Required`
                                }), (0, l.jsx)(`th`, {
                                    children: `Team avg`
                                }), (0, l.jsx)(`th`, {
                                    children: `Gap`
                                }), (0, l.jsx)(`th`, {
                                    children: `Covering course`
                                }), (0, l.jsx)(`th`, {
                                    style: {
                                        textAlign: `right`
                                    },
                                    children: `Action`
                                })]
                            })
                        }), (0, l.jsxs)(`tbody`, {
                            children: [d.rows.map(e => (0, l.jsxs)(`tr`, {
                                children: [(0, l.jsx)(`td`, {
                                    style: {
                                        fontWeight: 700
                                    },
                                    children: e.skill
                                }), (0, l.jsxs)(`td`, {
                                    children: [(0, l.jsx)(r, {
                                        level: e.required
                                    }), ` L`, e.required]
                                }), (0, l.jsxs)(`td`, {
                                    children: [(0, l.jsx)(r, {
                                        level: Math.round(e.team_avg)
                                    }), ` L`, e.team_avg.toFixed(1)]
                                }), (0, l.jsx)(`td`, {
                                    children: e.gap > .5 ? (0, l.jsxs)(`span`, {
                                        className: `chip ca`,
                                        children: [`−`, e.gap.toFixed(1)]
                                    }) : (0, l.jsx)(`span`, {
                                        className: `chip cp`,
                                        children: `OK`
                                    })
                                }), (0, l.jsx)(`td`, {
                                    children: e.covering_course ? `${e.covering_course.icon} ${e.covering_course.title}` : `—`
                                }), (0, l.jsx)(`td`, {
                                    style: {
                                        textAlign: `right`
                                    },
                                    children: p(e)
                                })]
                            }, e.skill_id)), d.rows.length === 0 && (0, l.jsx)(`tr`, {
                                children: (0, l.jsx)(`td`, {
                                    colSpan: 6,
                                    style: u,
                                    children: `No skill is required of your team’s designations yet — HR sets role requirements under Learn › Skills.`
                                })
                            })]
                        })]
                    })
                })
            }), d.not_measured.length > 0 && (0, l.jsxs)(`div`, {
                style: {
                    fontSize: 11,
                    color: `var(--ink-subtle)`,
                    marginTop: 8
                },
                children: [`Not measured — no designation set for `, d.not_measured.join(`, `), `.`]
            })]
        }), t && (0, l.jsx)(s, {
            course: t,
            onClose: () => n(null)
        })]
    })
}
var f = d;
export {
    f as component
};