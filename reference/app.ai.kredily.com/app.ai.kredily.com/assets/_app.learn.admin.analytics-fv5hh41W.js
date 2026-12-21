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
    r
} from "./bits-AUt4oddJ.js";
import {
    a as i,
    i as a
} from "./use-learn-CLzHll5K.js";
var o = e(t(), 1),
    s = n(),
    c = e => e >= 75 ? `linear-gradient(90deg,#22c55e,#16a34a)` : e >= 60 ? `linear-gradient(90deg,#eab308,#f59e0b)` : `linear-gradient(90deg,#ef4444,#f87171)`,
    l = e => e >= 70 ? `linear-gradient(90deg,#22c55e,#16a34a)` : e >= 50 ? `linear-gradient(90deg,#eab308,#f59e0b)` : `linear-gradient(90deg,#ef4444,#f87171)`,
    u = {
        fontSize: 12,
        color: `var(--ink-muted)`
    },
    d = {
        fontSize: 11.5,
        color: `var(--ink-muted)`,
        marginTop: 8
    },
    f = e => e == null ? `—` : `${e}%`;

function p({
    rows: e
}) {
    return e.length ? (0, s.jsx)(`div`, {
        style: d,
        children: e.map(e => (0, s.jsxs)(`div`, {
            children: [`⃠ `, (0, s.jsx)(`b`, {
                children: e.metric
            }), ` — not recorded: `, e.reason]
        }, e.metric))
    }) : null
}

function m({
    A: e
}) {
    return (0, s.jsxs)(`div`, {
        className: `lrn-two`,
        children: [(0, s.jsxs)(`div`, {
            children: [(0, s.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, s.jsx)(`div`, {
                    className: `p2-card-title`,
                    children: (0, s.jsx)(`span`, {
                        children: `Completion by department`
                    })
                }), e.by_department.map(e => (0, s.jsxs)(`div`, {
                    className: `lrn-drop`,
                    children: [(0, s.jsx)(`span`, {
                        style: {
                            minWidth: 96,
                            maxWidth: 140,
                            fontSize: 11.5,
                            fontWeight: 700,
                            overflow: `hidden`,
                            textOverflow: `ellipsis`,
                            whiteSpace: `nowrap`
                        },
                        children: e.department
                    }), (0, s.jsx)(`div`, {
                        className: `lrn-drop-bar`,
                        children: (0, s.jsx)(`div`, {
                            className: `lrn-drop-fill`,
                            style: {
                                width: `${e.completion_pct}%`,
                                background: c(e.completion_pct)
                            }
                        })
                    }), (0, s.jsxs)(`b`, {
                        style: {
                            minWidth: 40,
                            textAlign: `right`,
                            fontSize: 12
                        },
                        className: e.completion_pct >= 75 ? `v-green` : e.completion_pct >= 60 ? `v-amber` : `v-red`,
                        children: [e.completion_pct, `%`]
                    })]
                }, e.department)), !e.by_department.length && (0, s.jsx)(`div`, {
                    style: u,
                    children: `No enrollments yet.`
                })]
            }), (0, s.jsxs)(`div`, {
                className: `p2-card`,
                style: {
                    marginBottom: 0
                },
                children: [(0, s.jsx)(`div`, {
                    className: `p2-card-title`,
                    children: (0, s.jsx)(`span`, {
                        children: `Journey funnels`
                    })
                }), e.by_journey.map(e => {
                    let t = e.funnel.not_started + e.funnel.in_progress + e.funnel.completed + e.funnel.overdue,
                        n = t ? Math.round(100 * e.funnel.completed / t) : 0;
                    return (0, s.jsxs)(`div`, {
                        className: `lrn-drop`,
                        children: [(0, s.jsx)(`span`, {
                            style: {
                                width: 160,
                                fontSize: 11.5,
                                fontWeight: 700
                            },
                            children: e.title
                        }), (0, s.jsx)(`div`, {
                            className: `lrn-drop-bar`,
                            children: (0, s.jsx)(`div`, {
                                className: `lrn-drop-fill`,
                                style: {
                                    width: `${n}%`,
                                    background: `linear-gradient(90deg,var(--accent),var(--accent-2))`
                                }
                            })
                        }), (0, s.jsxs)(`b`, {
                            style: {
                                width: 64,
                                textAlign: `right`,
                                fontSize: 12
                            },
                            children: [e.funnel.completed, ` · `, n, `%`]
                        })]
                    }, e.journey_id)
                }), !e.by_journey.length && (0, s.jsx)(`div`, {
                    style: u,
                    children: `No journeys yet.`
                })]
            })]
        }), (0, s.jsxs)(`div`, {
            children: [(0, s.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, s.jsx)(`div`, {
                    className: `p2-card-title`,
                    children: (0, s.jsx)(`span`, {
                        children: `Skill coverage vs required`
                    })
                }), e.skill_coverage ? (0, s.jsxs)(s.Fragment, {
                    children: [e.skill_coverage.rows.map(e => (0, s.jsxs)(`div`, {
                        className: `lrn-skillrow`,
                        children: [(0, s.jsxs)(`div`, {
                            style: {
                                flex: 1,
                                minWidth: 0
                            },
                            children: [(0, s.jsx)(`div`, {
                                className: `lrn-row-t`,
                                children: e.skill
                            }), (0, s.jsxs)(`div`, {
                                className: `lrn-row-s`,
                                children: [e.covered, ` of `, e.required, ` `, e.required === 1 ? `person` : `people`, ` required to hold it`]
                            })]
                        }), (0, s.jsxs)(`div`, {
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                gap: 8
                            },
                            children: [(0, s.jsx)(r, {
                                pct: e.coverage_pct ? ? 0,
                                width: `100px`
                            }), (0, s.jsx)(`b`, {
                                style: {
                                    fontSize: 11.5
                                },
                                className: e.coverage_pct === null || e.coverage_pct === void 0 ? `` : e.coverage_pct >= 70 ? `v-green` : `v-amber`,
                                children: f(e.coverage_pct)
                            })]
                        })]
                    }, e.skill_id)), !e.skill_coverage.rows.length && (0, s.jsxs)(`div`, {
                        style: u,
                        children: [`No skill has been required of a designation yet.`, (0, s.jsx)(`div`, {
                            style: {
                                marginTop: 4
                            },
                            children: `Set up role requirements under Skills → Role requirements to see coverage data here.`
                        })]
                    }), !!e.skill_coverage.skills_without_requirements.length && (0, s.jsxs)(`div`, {
                        style: d,
                        children: [`Not measured — no designation requires`, ` `, e.skill_coverage.skills_without_requirements.join(`, `), `.`]
                    })]
                }) : (0, s.jsx)(`div`, {
                    style: u,
                    children: `Not available from this backend yet.`
                })]
            }), (0, s.jsxs)(`div`, {
                className: `p2-card`,
                style: {
                    marginBottom: 0
                },
                children: [(0, s.jsx)(`div`, {
                    className: `p2-card-title`,
                    children: (0, s.jsx)(`span`, {
                        children: `Engagement`
                    })
                }), e.engagement ? (0, s.jsxs)(s.Fragment, {
                    children: [(0, s.jsxs)(`div`, {
                        className: `lrn-row`,
                        children: [(0, s.jsxs)(`div`, {
                            style: {
                                flex: 1
                            },
                            children: [(0, s.jsx)(`div`, {
                                className: `lrn-row-t`,
                                children: `Weekly active learners`
                            }), (0, s.jsxs)(`div`, {
                                className: `lrn-row-s`,
                                children: [e.engagement.weekly_active_learners, ` of `, e.engagement.enrolled_learners, ` enrolled ·`, ` `, e.engagement.window_start, ` → `, e.engagement.window_end]
                            })]
                        }), (0, s.jsx)(`b`, {
                            className: e.engagement.weekly_active_pct === null || e.engagement.weekly_active_pct === void 0 ? `` : e.engagement.weekly_active_pct >= 50 ? `v-green` : `v-amber`,
                            style: {
                                fontSize: 14
                            },
                            children: f(e.engagement.weekly_active_pct)
                        })]
                    }), e.engagement.not_recorded.map(e => (0, s.jsxs)(`div`, {
                        className: `lrn-row`,
                        children: [(0, s.jsxs)(`div`, {
                            style: {
                                flex: 1
                            },
                            children: [(0, s.jsx)(`div`, {
                                className: `lrn-row-t`,
                                children: e.metric
                            }), (0, s.jsxs)(`div`, {
                                className: `lrn-row-s`,
                                style: {
                                    fontStyle: `italic`
                                },
                                children: [`not recorded: `, e.reason]
                            })]
                        }), (0, s.jsx)(`b`, {
                            style: {
                                fontSize: 14,
                                color: `var(--ink-muted)`
                            },
                            children: `—`
                        })]
                    }, e.metric)), (0, s.jsxs)(`div`, {
                        className: `lrn-row`,
                        children: [(0, s.jsxs)(`div`, {
                            style: {
                                flex: 1
                            },
                            children: [(0, s.jsx)(`div`, {
                                className: `lrn-row-t`,
                                children: `Avg time per lesson`
                            }), (0, s.jsxs)(`div`, {
                                className: `lrn-row-s`,
                                children: [`over `, e.engagement.lessons_timed, ` timed lessons`]
                            })]
                        }), (0, s.jsx)(`b`, {
                            style: {
                                fontSize: 14
                            },
                            children: e.engagement.avg_lesson_minutes === null || e.engagement.avg_lesson_minutes === void 0 ? `—` : `${e.engagement.avg_lesson_minutes}m`
                        })]
                    })]
                }) : (0, s.jsx)(`div`, {
                    style: u,
                    children: `Not available from this backend yet.`
                })]
            })]
        })]
    })
}

function h() {
    let [e, t] = (0, o.useState)(void 0), n = a(e ? {
        course: e
    } : {});
    if (n.isError) return (0, s.jsx)(`div`, {
        className: `p2-card`,
        children: `Couldn't load the content lens. Please retry.`
    });
    if (!n.data) return (0, s.jsx)(`div`, {
        className: `p2-card`,
        style: u,
        children: `Loading…`
    });
    let r = n.data,
        i = r.lesson_dropoff,
        c = r.quiz_quality;
    return (0, s.jsxs)(s.Fragment, {
        children: [(0, s.jsxs)(`div`, {
            style: { ...d,
                marginTop: 0,
                marginBottom: 10
            },
            children: [r.window_defaulted ? `Showing the default period · ` : `Showing `, r.window_from, ` → `, r.window_to]
        }), (0, s.jsxs)(`div`, {
            className: `lrn-two`,
            children: [(0, s.jsxs)(`div`, {
                children: [(0, s.jsxs)(`div`, {
                    className: `p2-card`,
                    children: [(0, s.jsxs)(`div`, {
                        className: `p2-card-title`,
                        children: [(0, s.jsxs)(`span`, {
                            children: [`Lesson drop-off`, i.title ? ` · ${i.title}` : ``]
                        }), (0, s.jsxs)(`select`, {
                            className: `form-input`,
                            style: {
                                width: `auto`,
                                fontSize: 11.5
                            },
                            value: r.selected_course_id ? ? ``,
                            onChange: e => t(e.target.value ? Number(e.target.value) : void 0),
                            children: [!r.courses.length && (0, s.jsx)(`option`, {
                                value: ``,
                                children: `No courses yet`
                            }), r.courses.map(e => (0, s.jsx)(`option`, {
                                value: e.course_id,
                                children: e.title
                            }, e.course_id))]
                        })]
                    }), i.lessons.map(e => (0, s.jsxs)(`div`, {
                        className: `lrn-drop`,
                        children: [(0, s.jsxs)(`span`, {
                            style: {
                                width: 190,
                                fontSize: 11.5,
                                fontWeight: 700
                            },
                            children: [e.order, ` · `, e.title, e.minutes ? ` (${e.minutes}m)` : ``]
                        }), (0, s.jsx)(`div`, {
                            className: `lrn-drop-bar`,
                            children: (0, s.jsx)(`div`, {
                                className: `lrn-drop-fill`,
                                style: {
                                    width: `${e.reach_pct??0}%`,
                                    background: l(e.reach_pct ? ? 0)
                                }
                            })
                        }), (0, s.jsx)(`b`, {
                            style: {
                                width: 40,
                                textAlign: `right`,
                                fontSize: 12
                            },
                            children: f(e.reach_pct)
                        })]
                    }, e.lesson_id)), !i.lessons.length && (0, s.jsx)(`div`, {
                        style: u,
                        children: `This course has no lessons yet.`
                    }), i.truncated && (0, s.jsxs)(`div`, {
                        style: d,
                        children: [`Only the first `, i.lessons.length, ` lessons are shown — the rest of the curve is not drawn.`]
                    }), !!i.lessons.length && (0, s.jsx)(`div`, {
                        style: d,
                        children: i.enrolled ? `Reach is measured against the ${i.enrolled} ${i.enrolled===1?`person`:`people`} enrolled in this course.` : `Nobody is enrolled in this course yet, so there is no reach to measure.`
                    })]
                }), (0, s.jsxs)(`div`, {
                    className: `p2-card`,
                    style: {
                        marginBottom: 0
                    },
                    children: [(0, s.jsx)(`div`, {
                        className: `p2-card-title`,
                        children: (0, s.jsx)(`span`, {
                            children: `Most abandoned lessons · org-wide`
                        })
                    }), (0, s.jsx)(`div`, {
                        className: `p2-tbl`,
                        children: (0, s.jsxs)(`table`, {
                            className: `tbl-std no-std`,
                            children: [(0, s.jsx)(`thead`, {
                                children: (0, s.jsxs)(`tr`, {
                                    children: [(0, s.jsx)(`th`, {
                                        children: `Lesson`
                                    }), (0, s.jsx)(`th`, {
                                        children: `Course`
                                    }), (0, s.jsx)(`th`, {
                                        children: `Abandon`
                                    }), (0, s.jsx)(`th`, {
                                        children: `Median watch`
                                    })]
                                })
                            }), (0, s.jsxs)(`tbody`, {
                                children: [r.abandoned.map(e => (0, s.jsxs)(`tr`, {
                                    children: [(0, s.jsx)(`td`, {
                                        style: {
                                            fontWeight: 700
                                        },
                                        children: e.lesson
                                    }), (0, s.jsx)(`td`, {
                                        children: e.course
                                    }), (0, s.jsx)(`td`, {
                                        children: (0, s.jsxs)(`b`, {
                                            className: `v-red`,
                                            children: [e.abandon_pct, `%`]
                                        })
                                    }), (0, s.jsx)(`td`, {
                                        children: e.median_minutes === null || e.median_minutes === void 0 ? `—` : `${e.median_sampled?`~`:``}${e.median_minutes}m of ${e.minutes}m`
                                    })]
                                }, e.lesson_id)), !r.abandoned.length && (0, s.jsx)(`tr`, {
                                    children: (0, s.jsx)(`td`, {
                                        colSpan: 4,
                                        style: u,
                                        children: `No lesson has been started and left unfinished.`
                                    })
                                })]
                            })]
                        })
                    }), (0, s.jsxs)(`div`, {
                        style: d,
                        children: [r.abandoned_scope.lessons_with_starts > r.abandoned_scope.lessons_ranked ? `Ranked the ${r.abandoned_scope.lessons_ranked} most-started of ${r.abandoned_scope.lessons_with_starts} lessons with any starts — a rarely-started lesson may not appear. ` : ``, `"Started" counts lessons with time on them, not lessons merely opened.`, r.abandoned.some(e => e.median_sampled) && ` A ~ marks a median taken over a sample of a very popular lesson.`]
                    })]
                })]
            }), (0, s.jsxs)(`div`, {
                children: [(0, s.jsxs)(`div`, {
                    className: `p2-card`,
                    children: [(0, s.jsx)(`div`, {
                        className: `p2-card-title`,
                        children: (0, s.jsx)(`span`, {
                            children: `Quiz quality`
                        })
                    }), (0, s.jsxs)(`div`, {
                        className: `lrn-row`,
                        children: [(0, s.jsxs)(`div`, {
                            style: {
                                flex: 1
                            },
                            children: [(0, s.jsx)(`div`, {
                                className: `lrn-row-t`,
                                children: `Healthy questions`
                            }), (0, s.jsxs)(`div`, {
                                className: `lrn-row-s`,
                                children: [c.questions_measured, ` of `, c.questions_total, ` questions have been answered`]
                            })]
                        }), (0, s.jsx)(`b`, {
                            className: c.healthy_pct === null || c.healthy_pct === void 0 ? `` : c.healthy_pct >= 70 ? `v-green` : `v-amber`,
                            style: {
                                fontSize: 14
                            },
                            children: f(c.healthy_pct)
                        })]
                    }), (0, s.jsxs)(`div`, {
                        className: `lrn-row`,
                        children: [(0, s.jsxs)(`div`, {
                            style: {
                                flex: 1
                            },
                            children: [(0, s.jsx)(`div`, {
                                className: `lrn-row-t`,
                                children: `Weak discriminators`
                            }), (0, s.jsx)(`div`, {
                                className: `lrn-row-s`,
                                children: `strong learners do no better than weak ones`
                            })]
                        }), (0, s.jsxs)(`b`, {
                            className: c.weak_discriminators.length ? `v-red` : ``,
                            style: {
                                fontSize: 14
                            },
                            children: [c.weak_discriminators.length, ` flagged`]
                        })]
                    }), (0, s.jsxs)(`div`, {
                        className: `lrn-row`,
                        children: [(0, s.jsx)(`div`, {
                            style: {
                                flex: 1
                            },
                            children: (0, s.jsx)(`div`, {
                                className: `lrn-row-t`,
                                children: `Too hard (>65% miss)`
                            })
                        }), (0, s.jsx)(`b`, {
                            className: c.too_hard.length ? `v-amber` : ``,
                            style: {
                                fontSize: 14
                            },
                            children: c.too_hard.length
                        })]
                    }), (0, s.jsxs)(`div`, {
                        className: `lrn-row`,
                        children: [(0, s.jsxs)(`div`, {
                            style: {
                                flex: 1
                            },
                            children: [(0, s.jsx)(`div`, {
                                className: `lrn-row-t`,
                                children: `Avg first-try pass`
                            }), (0, s.jsxs)(`div`, {
                                className: `lrn-row-s`,
                                children: [`over `, c.first_try_attempts, ` first attempts`]
                            })]
                        }), (0, s.jsx)(`b`, {
                            style: {
                                fontSize: 14
                            },
                            children: f(c.first_try_pass_pct)
                        })]
                    }), c.attempts_total > c.attempts_considered && (0, s.jsxs)(`div`, {
                        style: d,
                        children: [`Healthy / weak / too-hard are measured over the most recent`, ` `, c.attempts_considered, ` of `, c.attempts_total, ` attempts.`]
                    }), !!c.attempts_skipped && (0, s.jsxs)(`div`, {
                        style: d,
                        children: [c.attempts_skipped, ` `, c.attempts_skipped === 1 ? `attempt was` : `attempts were`, ` not graded per question — the quiz was edited after they were taken, so the stored answers no longer line up with the current questions.`]
                    })]
                }), (0, s.jsxs)(`div`, {
                    className: `p2-card`,
                    style: {
                        marginBottom: 0
                    },
                    children: [(0, s.jsx)(`div`, {
                        className: `p2-card-title`,
                        children: (0, s.jsx)(`span`, {
                            children: `Search & coverage gaps`
                        })
                    }), (0, s.jsx)(p, {
                        rows: r.not_recorded
                    }), !r.not_recorded.length && (0, s.jsx)(`div`, {
                        style: u,
                        children: `Nothing to report.`
                    })]
                })]
            })]
        })]
    })
}

function g() {
    let [e, t] = (0, o.useState)(`hr`), n = i();
    return (0, s.jsxs)(s.Fragment, {
        children: [(0, s.jsxs)(`div`, {
            className: `p2-itabs`,
            children: [(0, s.jsx)(`button`, {
                type: `button`,
                className: `p2-itab ${e===`hr`?`active`:``}`,
                onClick: () => t(`hr`),
                children: `HR lens`
            }), (0, s.jsx)(`button`, {
                type: `button`,
                className: `p2-itab ${e===`content`?`active`:``}`,
                onClick: () => t(`content`),
                children: `Content lens`
            })]
        }), e === `content` ? (0, s.jsx)(h, {}) : n.isError ? (0, s.jsx)(`div`, {
            className: `p2-card`,
            children: `Couldn't load analytics. Please retry.`
        }) : n.data ? (0, s.jsx)(m, {
            A: n.data
        }) : (0, s.jsx)(`div`, {
            className: `p2-card`,
            style: u,
            children: `Loading…`
        })]
    })
}
var _ = g;
export {
    _ as component
};