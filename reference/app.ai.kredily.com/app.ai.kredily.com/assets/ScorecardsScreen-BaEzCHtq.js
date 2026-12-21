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
    C as o,
    L as s,
    m as c,
    r as l
} from "./constants-DGegSzAF.js";
import {
    a as u,
    g as d,
    m as f,
    r as p,
    u as m
} from "./atoms-DRm8jihV.js";
import {
    N as h
} from "./mutations-BU570E9L.js";
import {
    c as g
} from "./modals-C6e2KPv3.js";
var _ = e(t(), 1),
    v = n(),
    y = {
        hire: `Strong Yes`,
        maybe: `Maybe`,
        no_hire: `No Hire`
    },
    b = {
        hire: `ok`,
        maybe: `warn`,
        no_hire: `bad`
    };

function x({
    role: e
}) {
    let {
        toast: t
    } = a(), n = r(), {
        formatDate: x
    } = i(), {
        data: S
    } = s(), {
        data: C
    } = o(), {
        data: w
    } = c({
        pageSize: 100
    }), T = h(), [E, D] = (0, _.useState)(null), [O, k] = (0, _.useState)(!1), A = (0, _.useMemo)(() => S ? .data ? ? [], [S]), j = (0, _.useMemo)(() => C ? .data ? ? [], [C]), M = (0, _.useMemo)(() => w ? .data ? ? [], [w]), N = e => j.find(t => t.id === e), P = e => {
        let t = N(e.interviewId);
        return t ? M.find(e => e.id === t.candidateId) : void 0
    }, F = e => {
        let t = P(e);
        return t ? `${t.firstName} ${t.lastName}` : `Candidate`
    }, I = A.filter(e => e.recommendation === `hire`).length, L = A.filter(e => e.recommendation === `maybe`).length, R = j.filter(e => e.status === `completed` && !A.some(t => t.interviewId === e.id)), z = (0, _.useMemo)(() => {
        let e = new Map;
        for (let t of A) {
            let n = P(t);
            if (!n) continue;
            let r = e.get(n.id) ? ? [];
            r.push(t), e.set(n.id, r)
        }
        return [...e.entries()].map(([e, t]) => ({
            cand: M.find(t => t.id === e),
            cards: t,
            ov: t.reduce((e, t) => e + t.overallRating, 0) / t.length
        }))
    }, [A, M, j]);
    return (0, v.jsxs)(`div`, {
        className: `atsx-body`,
        children: [(0, v.jsxs)(`div`, {
            className: `atsx-kpis`,
            style: {
                gridTemplateColumns: `repeat(3,1fr)`
            },
            children: [(0, v.jsx)(m, {
                ic: `👍`,
                val: I,
                lbl: `Strong Yes`,
                tone: `green`
            }), (0, v.jsx)(m, {
                ic: `🤔`,
                val: L,
                lbl: `Maybe`,
                tone: `amber`
            }), (0, v.jsx)(m, {
                ic: `📝`,
                val: A.length,
                lbl: `Submissions`,
                tone: `accent`
            })]
        }), (0, v.jsxs)(`div`, {
            className: `atsx-card`,
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 10
            },
            children: [(0, v.jsx)(`div`, {
                className: `atsx-card-t`,
                style: {
                    marginRight: `auto`
                },
                children: `Interview Scorecards`
            }), e === `admin` ? (0, v.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: () => n({
                    to: `/hiring/admin/feedback`
                }),
                children: `Feedback Board`
            }) : null, (0, v.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                onClick: () => k(!0),
                children: `＋ New Scorecard`
            })]
        }), (0, v.jsxs)(`div`, {
            className: `atsx-card`,
            children: [(0, v.jsx)(`div`, {
                className: `atsx-card-h`,
                children: (0, v.jsxs)(`div`, {
                    className: `atsx-card-t`,
                    children: [`Awaiting scorecards `, (0, v.jsx)(`small`, {
                        children: `chase overdue interviewer feedback`
                    })]
                })
            }), R.length ? R.map(e => {
                let n = M.find(t => t.id === e.candidateId),
                    r = e.interviewerNames[0] ? ? `Interviewer`;
                return (0, v.jsxs)(f, {
                    children: [(0, v.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            gap: 10,
                            flex: 1
                        },
                        children: [(0, v.jsx)(p, {
                            name: r
                        }), (0, v.jsxs)(`div`, {
                            children: [(0, v.jsx)(`div`, {
                                className: `atsx-set-lbl`,
                                children: r
                            }), (0, v.jsxs)(`div`, {
                                className: `atsx-set-hint`,
                                children: [n ? `${n.firstName} ${n.lastName}` : `Candidate`, ` · `, e.type]
                            })]
                        })]
                    }), (0, v.jsxs)(`span`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            gap: 7,
                            marginLeft: `auto`
                        },
                        children: [(0, v.jsx)(d, {
                            cls: `warn`,
                            children: `due`
                        }), (0, v.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bxs`,
                            onClick: () => t({
                                variant: `success`,
                                title: `Reminder sent to ${r}`
                            }),
                            children: `Nudge`
                        })]
                    })]
                }, e.id)
            }) : (0, v.jsx)(`div`, {
                className: `atsx-empty`,
                children: `No overdue feedback — all caught up.`
            })]
        }), (0, v.jsxs)(`div`, {
            className: `atsx-card`,
            children: [(0, v.jsx)(`div`, {
                className: `atsx-card-h`,
                children: (0, v.jsxs)(`div`, {
                    className: `atsx-card-t`,
                    children: [`Interview Feedback `, (0, v.jsx)(`small`, {
                        children: `feedback across all rounds, per candidate`
                    })]
                })
            }), z.length ? z.map(e => (0, v.jsxs)(f, {
                children: [(0, v.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 10,
                        flex: 1,
                        flexWrap: `wrap`
                    },
                    children: [(0, v.jsx)(p, {
                        name: e.cand ? `${e.cand.firstName} ${e.cand.lastName}` : `?`
                    }), (0, v.jsxs)(`div`, {
                        children: [(0, v.jsx)(`div`, {
                            className: `atsx-set-lbl`,
                            children: e.cand ? `${e.cand.firstName} ${e.cand.lastName}` : `Candidate`
                        }), (0, v.jsx)(`div`, {
                            className: `atsx-set-hint`,
                            children: e.cand ? .jobTitle ? ? ``
                        })]
                    }), (0, v.jsx)(`div`, {
                        style: {
                            display: `flex`,
                            gap: 5,
                            flexWrap: `wrap`,
                            marginLeft: 6
                        },
                        children: e.cards.map((e, t) => (0, v.jsxs)(u, {
                            style: {
                                background: `rgba(16,185,129,.14)`,
                                color: `#0d8a63`
                            },
                            children: [`✓ R`, t + 1, ` `, N(e.interviewId) ? .type ? ? ``]
                        }, e.id))
                    })]
                }), (0, v.jsxs)(`span`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 7,
                        marginLeft: `auto`
                    },
                    children: [(0, v.jsxs)(`b`, {
                        style: {
                            fontSize: 14
                        },
                        children: [`⭐ `, e.ov.toFixed(1)]
                    }), (0, v.jsx)(d, {
                        cls: b[e.cards[0].recommendation] ? ? `ok`,
                        children: y[e.cards[0].recommendation] ? ? e.cards[0].recommendation
                    })]
                })]
            }, e.cand ? .id ? ? Math.random())) : (0, v.jsx)(`div`, {
                className: `atsx-empty`,
                children: `No scorecards submitted yet.`
            })]
        }), A.map(e => (0, v.jsxs)(`div`, {
            className: `atsx-card`,
            children: [(0, v.jsxs)(`div`, {
                className: `atsx-card-h`,
                children: [(0, v.jsx)(p, {
                    name: F(e)
                }), (0, v.jsxs)(`div`, {
                    className: `atsx-card-t`,
                    style: {
                        marginLeft: 2
                    },
                    children: [F(e), (0, v.jsxs)(`small`, {
                        children: [P(e) ? .jobTitle ? ? ``, ` · `, N(e.interviewId) ? .type ? ? ``]
                    })]
                }), (0, v.jsxs)(`span`, {
                    style: {
                        marginLeft: `auto`,
                        display: `flex`,
                        alignItems: `center`,
                        gap: 8
                    },
                    children: [(0, v.jsxs)(`b`, {
                        style: {
                            fontSize: 16
                        },
                        children: [`⭐ `, e.overallRating]
                    }), (0, v.jsx)(`span`, {
                        style: {
                            fontSize: 11,
                            color: `var(--ink-subtle)`
                        },
                        children: `/5`
                    }), (0, v.jsx)(d, {
                        cls: b[e.recommendation] ? ? `ok`,
                        children: y[e.recommendation] ? ? e.recommendation
                    })]
                })]
            }), Object.entries(e.scores).map(([e, t]) => (0, v.jsxs)(`div`, {
                className: `atsx-crit`,
                children: [(0, v.jsx)(`div`, {
                    className: `atsx-crit-lbl`,
                    children: e
                }), (0, v.jsx)(`div`, {
                    className: `atsx-crit-tk`,
                    children: (0, v.jsx)(`div`, {
                        className: `atsx-crit-fl`,
                        style: {
                            width: `${t/5*100}%`
                        }
                    })
                }), (0, v.jsx)(`div`, {
                    className: `atsx-crit-vl`,
                    children: t
                })]
            }, e)), (0, v.jsxs)(`div`, {
                className: `atsx-grid2`,
                style: {
                    marginTop: 10
                },
                children: [(0, v.jsxs)(`div`, {
                    className: `atsx-note good`,
                    children: [(0, v.jsx)(`b`, {
                        children: `Strengths`
                    }), (0, v.jsx)(`br`, {}), e.strengths]
                }), (0, v.jsxs)(`div`, {
                    className: `atsx-note imp`,
                    children: [(0, v.jsx)(`b`, {
                        children: `To improve`
                    }), (0, v.jsx)(`br`, {}), e.weaknesses]
                })]
            }), e.notes ? (0, v.jsxs)(`div`, {
                className: `atsx-note cmt`,
                style: {
                    marginTop: 8
                },
                children: [(0, v.jsx)(`b`, {
                    children: `Comment`
                }), ` — `, e.notes, ` `, (0, v.jsxs)(`span`, {
                    style: {
                        float: `right`,
                        fontStyle: `italic`
                    },
                    children: [`— `, e.interviewerName || `Interviewer`]
                })]
            }) : null]
        }, e.id)), E || O ? (0, v.jsx)(g, {
            open: !0,
            onClose: () => {
                D(null), k(!1)
            },
            interviewId: E ? .id,
            interviews: E ? void 0 : j.map(e => ({
                id: e.id,
                label: `${F({interviewId:e.id})} · ${l[e.type]??e.type} · ${x(e.scheduledAt)}`
            })),
            onSubmit: e => {
                T.isPending || T.mutate(e, {
                    onSuccess: () => {
                        D(null), k(!1), t({
                            variant: `success`,
                            title: `Scorecard submitted`
                        })
                    },
                    onError: e => t({
                        variant: `error`,
                        title: e instanceof Error && e.message ? e.message : `Could not submit the scorecard`
                    })
                })
            }
        }) : null]
    })
}
export {
    x as t
};