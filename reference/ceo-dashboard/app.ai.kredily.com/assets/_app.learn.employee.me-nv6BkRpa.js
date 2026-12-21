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
    s as o
} from "./proto-BD_StoX0.js";
import {
    i as s,
    n as c,
    u as l
} from "./bits-AUt4oddJ.js";
import {
    A as u,
    L as d,
    O as f,
    T as p,
    j as m
} from "./use-learn-CLzHll5K.js";
import {
    t as h
} from "./CertModal-BZApSCmr.js";
var g = e(t(), 1),
    _ = n();

function v() {
    let {
        dayLabel: e,
        dayYearLabel: t
    } = l(), {
        formatNumber: n
    } = i(), v = r(), {
        toast: y
    } = a(), b = m(), x = u(), S = p(), C = d(), w = f({
        limit: 200
    }), T = (0, g.useMemo)(() => new Map((w.data ? .items ? ? []).map(e => [e.id, e])), [w.data]), [E, D] = (0, g.useState)(null);
    if (b.isError) return (0, _.jsx)(`div`, {
        className: `p2-card`,
        children: `Couldn’t load your profile. Please retry.`
    });
    if (!b.data) return (0, _.jsx)(`div`, {
        className: `p2-card`,
        style: {
            color: `var(--ink-muted)`
        },
        children: `Loading…`
    });
    let O = b.data,
        k = x.data ? .points ? ? 0,
        A = x.data ? .streak_weeks ? ? 0,
        j = O.history.reduce((e, t) => e + t.minutes_spent, 0),
        M = O.badges.filter(e => e.earned).length;
    return (0, _.jsxs)(_.Fragment, {
        children: [(0, _.jsxs)(`div`, {
            className: `lrn-hero`,
            children: [(0, _.jsxs)(`div`, {
                className: `lrn-hero-tx`,
                children: [(0, _.jsx)(`div`, {
                    className: `lrn-hero-eyebrow`,
                    children: `My learning`
                }), (0, _.jsx)(`div`, {
                    className: `lrn-hero-t`,
                    children: `Your learning profile`
                }), (0, _.jsxs)(`div`, {
                    className: `lrn-hero-s`,
                    children: [n(k, 0), ` points · 🔥 `, A, `-week streak · `, O.certificates.length, ` certificate`, O.certificates.length === 1 ? `` : `s`, ` · `, Math.floor(j / 60), `h `, j % 60, `m total`]
                })]
            }), (0, _.jsx)(`div`, {
                style: {
                    flexShrink: 0
                },
                children: (0, _.jsx)(o, {
                    pct: x.data ? .week_pct ? ? 0,
                    size: 96,
                    label: `weekly goal`
                })
            })]
        }), (0, _.jsxs)(`div`, {
            className: `lrn-two`,
            children: [(0, _.jsxs)(`div`, {
                children: [(0, _.jsxs)(`div`, {
                    className: `p2-card`,
                    children: [(0, _.jsxs)(`div`, {
                        className: `p2-card-title`,
                        children: [(0, _.jsx)(`span`, {
                            children: `🏅 Badges`
                        }), (0, _.jsxs)(`span`, {
                            style: {
                                display: `inline-flex`,
                                alignItems: `center`,
                                gap: 8
                            },
                            children: [(0, _.jsxs)(`span`, {
                                style: {
                                    fontSize: 11,
                                    color: `var(--ink-muted)`,
                                    fontWeight: 600
                                },
                                children: [M, ` of `, O.badges.length, ` earned`]
                            }), (0, _.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                onClick: () => v({
                                    to: `/peoplexp`
                                }),
                                children: `PeopleXP →`
                            })]
                        })]
                    }), (0, _.jsx)(`div`, {
                        style: {
                            fontSize: 11,
                            color: `var(--ink-muted)`,
                            fontWeight: 500,
                            margin: `-4px 0 8px`
                        },
                        children: `One economy with PeopleXP — learning badges & points land in your recognition wallet.`
                    }), (0, _.jsx)(`div`, {
                        className: `lrn-bgrid`,
                        children: O.badges.map(t => (0, _.jsxs)(`div`, {
                            className: `lrn-btile${t.earned?``:` off`}`,
                            children: [(0, _.jsx)(`div`, {
                                className: `bi`,
                                children: t.icon
                            }), (0, _.jsx)(`div`, {
                                className: `bt`,
                                children: t.title
                            }), (0, _.jsx)(`div`, {
                                className: `bs2`,
                                children: t.earned ? t.earned_at ? e(t.earned_at) : t.caption ? ? `Earned` : `Locked`
                            })]
                        }, t.key))
                    }), !O.badges.length && (0, _.jsx)(`div`, {
                        style: {
                            fontSize: 12,
                            color: `var(--ink-muted)`
                        },
                        children: `No badges yet.`
                    })]
                }), (0, _.jsxs)(`div`, {
                    className: `p2-card`,
                    children: [(0, _.jsx)(`div`, {
                        className: `p2-card-title`,
                        children: (0, _.jsx)(`span`, {
                            children: `📖 Learning history`
                        })
                    }), (0, _.jsx)(`div`, {
                        className: `p2-tbl`,
                        children: (0, _.jsxs)(`table`, {
                            className: `tbl-std no-std`,
                            children: [(0, _.jsx)(`thead`, {
                                children: (0, _.jsxs)(`tr`, {
                                    children: [(0, _.jsx)(`th`, {
                                        children: `Course`
                                    }), (0, _.jsx)(`th`, {
                                        children: `Date`
                                    }), (0, _.jsx)(`th`, {
                                        children: `Time spent`
                                    }), (0, _.jsx)(`th`, {
                                        children: `Score`
                                    })]
                                })
                            }), (0, _.jsxs)(`tbody`, {
                                children: [O.history.map(t => {
                                    let n = t.course_id == null ? void 0 : T.get(t.course_id);
                                    return (0, _.jsxs)(`tr`, {
                                        children: [(0, _.jsxs)(`td`, {
                                            style: {
                                                fontWeight: 700
                                            },
                                            children: [t.icon || n ? .icon || (t.journey_id != null && t.course_id == null ? `🛤` : `📗`), ` `, t.title]
                                        }), (0, _.jsx)(`td`, {
                                            children: e(t.completed_at)
                                        }), (0, _.jsxs)(`td`, {
                                            children: [t.minutes_spent, `m`]
                                        }), (0, _.jsx)(`td`, {
                                            children: t.score_pct == null ? `—` : (0, _.jsxs)(`b`, {
                                                className: `v-green`,
                                                children: [t.score_pct, `%`]
                                            })
                                        })]
                                    }, `${t.course_id??`j`}:${t.journey_id??``}:${t.completed_at??``}`)
                                }), !O.history.length && (0, _.jsx)(`tr`, {
                                    children: (0, _.jsx)(`td`, {
                                        colSpan: 4,
                                        style: {
                                            color: `var(--ink-muted)`
                                        },
                                        children: `Nothing completed yet.`
                                    })
                                })]
                            })]
                        })
                    })]
                })]
            }), (0, _.jsxs)(`div`, {
                children: [(0, _.jsxs)(`div`, {
                    className: `p2-card`,
                    children: [(0, _.jsxs)(`div`, {
                        className: `p2-card-title`,
                        children: [(0, _.jsx)(`span`, {
                            children: `🧠 My skills`
                        }), (0, _.jsx)(`span`, {
                            style: {
                                fontSize: 10.5,
                                color: `var(--ink-muted)`,
                                fontWeight: 600
                            },
                            children: `from proficiency ledger`
                        })]
                    }), O.skills.map(e => {
                        let t = e.level_required != null && e.level_required > e.level_have;
                        return (0, _.jsxs)(`div`, {
                            className: `lrn-skillrow`,
                            children: [(0, _.jsxs)(`div`, {
                                style: {
                                    flex: 1,
                                    minWidth: 0
                                },
                                children: [(0, _.jsx)(`div`, {
                                    className: `lrn-row-t`,
                                    children: e.name
                                }), (0, _.jsxs)(`div`, {
                                    className: `lrn-row-s`,
                                    children: [`Level `, e.level_have, ` of 5`, t ? ` · role needs L${e.level_required}` : ` · meets role`]
                                })]
                            }), (0, _.jsx)(c, {
                                level: e.level_have
                            }), t ? (0, _.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                onClick: () => v({
                                    to: `/learn/employee/explore`
                                }),
                                children: `Close gap`
                            }) : (0, _.jsx)(`span`, {
                                className: `chip cp`,
                                children: `✓`
                            })]
                        }, e.skill_id)
                    }), !O.skills.length && (0, _.jsx)(`div`, {
                        style: {
                            fontSize: 12,
                            color: `var(--ink-muted)`
                        },
                        children: `Complete a course to start your ledger.`
                    })]
                }), (0, _.jsxs)(`div`, {
                    className: `p2-card`,
                    children: [(0, _.jsx)(`div`, {
                        className: `p2-card-title`,
                        children: (0, _.jsx)(`span`, {
                            children: `🎓 Certificates`
                        })
                    }), O.certificates.map(e => (0, _.jsxs)(`div`, {
                        className: `lrn-cert`,
                        style: {
                            marginBottom: 9
                        },
                        children: [(0, _.jsx)(`div`, {
                            style: {
                                fontSize: 22
                            },
                            children: `🎓`
                        }), (0, _.jsxs)(`div`, {
                            style: {
                                flex: 1,
                                minWidth: 0
                            },
                            children: [(0, _.jsx)(`div`, {
                                className: `lrn-row-t`,
                                children: e.title
                            }), (0, _.jsxs)(`div`, {
                                className: `lrn-row-s`,
                                children: [t(e.issued_at), ` · `, e.display_id]
                            })]
                        }), (0, _.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bxs`,
                            onClick: () => D(e),
                            children: `View`
                        })]
                    }, e.id)), !O.certificates.length && (0, _.jsx)(`div`, {
                        style: {
                            fontSize: 12,
                            color: `var(--ink-muted)`
                        },
                        children: `No certificates yet.`
                    })]
                }), (0, _.jsxs)(`div`, {
                    className: `p2-card`,
                    children: [(0, _.jsx)(`div`, {
                        className: `p2-card-title`,
                        children: (0, _.jsx)(`span`, {
                            children: `🔖 Bookmarks`
                        })
                    }), (S.data ? .items ? ? []).map(e => {
                        let t = T.get(e.course_id);
                        return (0, _.jsxs)(`div`, {
                            className: `lrn-row`,
                            children: [(0, _.jsx)(s, {
                                g: t ? .gradient ? ? null,
                                children: t ? .icon ? ? `📗`
                            }), (0, _.jsxs)(`div`, {
                                style: {
                                    flex: 1,
                                    minWidth: 0
                                },
                                children: [(0, _.jsx)(`div`, {
                                    className: `lrn-row-t`,
                                    children: e.course_title || t ? .title
                                }), (0, _.jsx)(`div`, {
                                    className: `lrn-row-s`,
                                    children: `Saved course`
                                })]
                            }), (0, _.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                onClick: () => v({
                                    to: `/learn/employee/player/$courseId`,
                                    params: {
                                        courseId: String(e.course_id)
                                    },
                                    search: {
                                        les: 0
                                    }
                                }),
                                children: `Resume`
                            }), (0, _.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                onClick: () => C.mutate(e.id, {
                                    onSuccess: () => y({
                                        variant: `info`,
                                        title: `Bookmark removed`
                                    })
                                }),
                                children: `✕`
                            })]
                        }, e.id)
                    }), !(S.data ? .items ? ? []).length && (0, _.jsx)(`div`, {
                        style: {
                            fontSize: 12,
                            color: `var(--ink-muted)`
                        },
                        children: `Nothing saved yet.`
                    })]
                })]
            })]
        }), E && (0, _.jsx)(h, {
            cert: E,
            holder: `You`,
            template: b.data ? .cert_template,
            onClose: () => D(null)
        })]
    })
}
var y = v;
export {
    y as component
};