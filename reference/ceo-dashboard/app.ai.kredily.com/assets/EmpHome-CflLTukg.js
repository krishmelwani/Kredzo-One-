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
    i as o,
    u as s
} from "./bits-AUt4oddJ.js";
import {
    A as c,
    O as l
} from "./use-learn-CLzHll5K.js";
import {
    t as u
} from "./CourseCard-Jt5C16e4.js";
var d = e(t(), 1),
    f = n(),
    p = e => ({
        id: e.course_id,
        title: e.title,
        category: e.category,
        level: e.level,
        icon: e.icon,
        gradient: e.gradient,
        duration_minutes: e.duration_minutes,
        version: 1,
        status: `published`,
        skills: [],
        has_certificate: !1,
        pass_pct: null,
        description: ``,
        cover_url: null
    }),
    m = e => (0, f.jsx)(`div`, {
        style: {
            fontSize: 12,
            color: `var(--ink-muted)`
        },
        children: e
    });

function h({
    who: e = `emp`
}) {
    let {
        dayLabel: t
    } = s(), {
        formatNumber: n,
        formatDate: h
    } = i(), g = r(), {
        toast: _
    } = a(), v = c(), y = l({
        limit: 200
    }), b = (0, d.useMemo)(() => new Map((y.data ? .items ? ? []).map(e => [e.id, e])), [y.data]);
    if (v.isError) return (0, f.jsx)(`div`, {
        className: `p2-card`,
        children: `Couldn’t load your learning home. Please retry.`
    });
    if (!v.data) return (0, f.jsx)(`div`, {
        className: `p2-card`,
        style: {
            color: `var(--ink-muted)`
        },
        children: `Loading…`
    });
    let x = v.data,
        S = x.resume[0],
        C = x.leaderboard_period ? h(`${x.leaderboard_period}-01`, `monthOnly`) : ``;
    return (0, f.jsxs)(f.Fragment, {
        children: [(0, f.jsxs)(`div`, {
            className: `lrn-hero`,
            children: [(0, f.jsxs)(`div`, {
                className: `lrn-hero-tx`,
                children: [(0, f.jsx)(`div`, {
                    className: `lrn-hero-eyebrow`,
                    children: `Today's learning`
                }), (0, f.jsx)(`div`, {
                    className: `lrn-hero-t`,
                    children: S ? S.title : `Pick your next course`
                }), (0, f.jsx)(`div`, {
                    className: `lrn-hero-s`,
                    children: S ? `Resume at lesson ${S.lesson_order} · ${S.progress_pct}% complete` : `Browse Explore to start a journey or course`
                }), (0, f.jsxs)(`div`, {
                    style: {
                        marginTop: 10,
                        display: `flex`,
                        gap: 8,
                        flexWrap: `wrap`
                    },
                    children: [S ? (0, f.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        onClick: () => g({
                            to: `/learn/employee/player/$courseId`,
                            params: {
                                courseId: String(S.course_id)
                            },
                            search: {
                                les: Math.max(0, S.lesson_order - 1)
                            }
                        }),
                        children: `▶ Resume lesson`
                    }) : (0, f.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        onClick: () => g({
                            to: `/learn/employee/explore`
                        }),
                        children: `▶ Start learning`
                    }), (0, f.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: () => g({
                            to: e === `mgr` ? `/learn/manager/my` : `/learn/employee/journeys`
                        }),
                        children: `View journey`
                    })]
                })]
            }), (0, f.jsxs)(`div`, {
                className: `lrn-hstats`,
                children: [(0, f.jsxs)(`div`, {
                    className: `lrn-hstat`,
                    children: [(0, f.jsxs)(`b`, {
                        children: [`🔥 `, x.streak_weeks, `w`]
                    }), (0, f.jsx)(`span`, {
                        children: `Streak`
                    })]
                }), (0, f.jsxs)(`div`, {
                    className: `lrn-hstat`,
                    children: [(0, f.jsx)(`b`, {
                        className: `v-brand`,
                        children: n(x.points, 0)
                    }), (0, f.jsx)(`span`, {
                        children: `Points`
                    })]
                }), (0, f.jsxs)(`div`, {
                    className: `lrn-hstat`,
                    children: [(0, f.jsxs)(`b`, {
                        className: `v-green`,
                        children: [x.week_pct, `%`]
                    }), (0, f.jsx)(`span`, {
                        children: `Weekly goal`
                    })]
                }), (0, f.jsxs)(`div`, {
                    className: `lrn-hstat`,
                    children: [(0, f.jsx)(`b`, {
                        children: x.org_rank == null ? `—` : `#${x.org_rank}`
                    }), (0, f.jsx)(`span`, {
                        children: `Org rank`
                    })]
                })]
            })]
        }), (0, f.jsxs)(`div`, {
            className: `lrn-home-grid`,
            children: [(0, f.jsxs)(`div`, {
                children: [(0, f.jsxs)(`div`, {
                    className: `p2-card`,
                    children: [(0, f.jsx)(`div`, {
                        className: `p2-card-title`,
                        children: (0, f.jsx)(`span`, {
                            children: `▶ Continue watching`
                        })
                    }), (0, f.jsx)(`div`, {
                        className: `lrn-railwrap`,
                        children: (0, f.jsxs)(`div`, {
                            className: `lrn-rail`,
                            children: [x.resume.map(e => {
                                let t = b.get(e.course_id);
                                return t ? (0, f.jsx)(u, {
                                    course: t,
                                    progress: e.progress_pct,
                                    lesson: Math.max(0, e.lesson_order - 1)
                                }, e.course_id) : null
                            }), !x.resume.length && m(`Nothing in progress — explore a course to begin.`)]
                        })
                    })]
                }), (0, f.jsxs)(`div`, {
                    className: `p2-card`,
                    children: [(0, f.jsxs)(`div`, {
                        className: `p2-card-title`,
                        children: [(0, f.jsx)(`span`, {
                            children: `✦ Recommended for you`
                        }), (0, f.jsx)(`span`, {
                            style: {
                                fontWeight: 600,
                                fontSize: 11,
                                color: `var(--ink-muted)`
                            },
                            children: `deterministic · with reasons`
                        })]
                    }), (0, f.jsx)(`div`, {
                        className: `lrn-railwrap`,
                        children: (0, f.jsxs)(`div`, {
                            className: `lrn-rail`,
                            children: [x.recommended.map(e => (0, f.jsx)(u, {
                                course: p(e),
                                reason: e.reason
                            }, e.course_id)), !x.recommended.length && m(`Nothing to recommend yet — finish a course and we’ll suggest what’s next.`)]
                        })
                    })]
                }), (0, f.jsxs)(`div`, {
                    className: `p2-card`,
                    children: [(0, f.jsx)(`div`, {
                        className: `p2-card-title`,
                        children: (0, f.jsx)(`span`, {
                            children: `🕘 Recently viewed`
                        })
                    }), (0, f.jsx)(`div`, {
                        className: `lrn-railwrap`,
                        children: (0, f.jsxs)(`div`, {
                            className: `lrn-rail`,
                            children: [x.recently_viewed.map(e => (0, f.jsx)(u, {
                                course: p(e)
                            }, e.course_id)), !x.recently_viewed.length && m(`Nothing viewed yet — courses you open show up here.`)]
                        })
                    })]
                })]
            }), (0, f.jsxs)(`div`, {
                children: [(0, f.jsxs)(`div`, {
                    className: `p2-card`,
                    children: [(0, f.jsx)(`div`, {
                        className: `p2-card-title`,
                        children: (0, f.jsx)(`span`, {
                            children: `⏰ Due this week`
                        })
                    }), x.due_this_week.map((e, n) => {
                        let r = e.course_id == null ? void 0 : b.get(e.course_id);
                        return (0, f.jsxs)(`div`, {
                            className: `lrn-row`,
                            children: [(0, f.jsx)(o, {
                                g: r ? .gradient ? ? null,
                                children: r ? .icon ? ? `🛤`
                            }), (0, f.jsxs)(`div`, {
                                style: {
                                    flex: 1,
                                    minWidth: 0
                                },
                                children: [(0, f.jsx)(`div`, {
                                    className: `lrn-row-t`,
                                    children: e.title
                                }), (0, f.jsxs)(`div`, {
                                    className: `lrn-row-s`,
                                    children: [`Due `, t(e.due_date)]
                                })]
                            }), (0, f.jsx)(`span`, {
                                className: `chip ${e.days_left!=null&&e.days_left<=3?`ca`:`cl`}`,
                                children: e.days_left == null ? `—` : `${e.days_left}d`
                            })]
                        }, n)
                    }), !x.due_this_week.length && m(`Nothing due this week 🎉`)]
                }), (0, f.jsxs)(`div`, {
                    className: `p2-card`,
                    children: [(0, f.jsxs)(`div`, {
                        className: `p2-card-title`,
                        children: [(0, f.jsxs)(`span`, {
                            children: [`🏆 Leaderboard`, C ? ` · ${C}` : ``]
                        }), (0, f.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bxs`,
                            onClick: () => e === `mgr` ? _({
                                variant: `info`,
                                title: `Full leaderboard → Me › Achievements`
                            }) : g({
                                to: `/learn/employee/me`
                            }),
                            children: `All`
                        })]
                    }), x.leaderboard.map(e => (0, f.jsxs)(`div`, {
                        className: `lrn-row${e.is_me?` lrn-lb-you`:``}`,
                        children: [(0, f.jsx)(`span`, {
                            className: `lrn-rank r${e.rank}`,
                            children: e.rank
                        }), (0, f.jsxs)(`div`, {
                            style: {
                                flex: 1,
                                minWidth: 0
                            },
                            children: [(0, f.jsx)(`div`, {
                                className: `lrn-row-t`,
                                children: e.is_me ? `You` : e.name
                            }), (0, f.jsx)(`div`, {
                                className: `lrn-row-s`,
                                children: e.department
                            })]
                        }), (0, f.jsx)(`b`, {
                            style: {
                                fontSize: 12
                            },
                            children: n(e.points, 0)
                        })]
                    }, e.employee_id)), !x.leaderboard.length && m(`No points earned this month yet — complete a course to get on the board.`)]
                })]
            })]
        })]
    })
}
export {
    h as t
};