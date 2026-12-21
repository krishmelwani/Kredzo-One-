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
} from "./Toast-3fL0CG5X.js";
import "./ui-DNbO7hJK.js";
import "./copilot-BKzq28S8.js";
import {
    a
} from "./flags-cTElMGO7.js";
import {
    A as o,
    C as s,
    L as ee,
    m as te,
    r as ne,
    t as re,
    v as ie
} from "./constants-DGegSzAF.js";
import {
    a as c,
    c as l,
    d as ae,
    h as oe,
    l as se,
    n as u,
    o as ce,
    p as le,
    r as ue,
    u as d,
    y as de
} from "./atoms-DRm8jihV.js";
import {
    t as fe
} from "./format-Di0JtVRW.js";
import {
    t as f
} from "./AtsModal-CWYd4rLs.js";
import {
    n as pe
} from "./access-DlJBo1_k.js";
import {
    D as me
} from "./use-run-refresh-BZ-TEcMQ.js";
var p = e(t(), 1),
    m = n(),
    he = [`#5b5bff`, `#8b5cf6`, `#10b981`, `#f59e0b`, `#ef4444`],
    ge = 8,
    h = [`Today`, `Tomorrow`, `This week`];

function _e(e) {
    if (!e) return 0;
    let t = new Date(e).getTime();
    return Number.isNaN(t) ? 0 : Math.max(0, Math.floor((Date.now() - t) / 864e5))
}
var ve = [`interview_1`, `interview_2`, `interview_3`, `hr_round`];

function g({
    role: e,
    recruiterOnly: t = !1
}) {
    let {
        formatDate: n
    } = fe(), g = r(), {
        toast: _
    } = i(), be = a(`copilot`), xe = me(e => e.setOpen), {
        data: v,
        isLoading: Se
    } = ie(), {
        data: y
    } = te({
        pageSize: 100
    }), {
        data: b
    } = s(), {
        data: x
    } = o(), {
        data: S
    } = ee(), [C, Ce] = (0, p.useState)([]), [w, we] = (0, p.useState)(new Set), [Te, T] = (0, p.useState)(!1), [Ee, E] = (0, p.useState)(!1), [D, O] = (0, p.useState)(``), [k, A] = (0, p.useState)(h[0]), j = (0, p.useMemo)(() => y ? .data ? ? [], [y]), M = (0, p.useMemo)(() => b ? .data ? ? [], [b]), N = (0, p.useMemo)(() => x ? .data ? ? [], [x]), P = (0, p.useMemo)(() => S ? .data ? ? [], [S]), F = (0, p.useMemo)(() => {
        let e = e => {
                let t = j.find(t => t.id === e);
                return t ? `${t.firstName} ${t.lastName}`.trim() : null
            },
            t = [];
        for (let n of N) {
            let r = n.status === `draft` ? e(n.candidateId) : null;
            r && t.push({
                id: `offer-${n.id}`,
                t: `Send offer to ${r}`,
                due: `Today`,
                done: !1
            })
        }
        let n = new Set(P.map(e => e.interviewId)),
            r = Date.now();
        for (let i of M) {
            let a = e(i.candidateId);
            if (a) {
                if (i.status === `completed` && !n.has(i.id)) {
                    let e = i.interviewerNames.length ? ` from ${i.interviewerNames.join(`, `)}` : ``;
                    t.push({
                        id: `sc-${i.id}`,
                        t: `Chase scorecard for ${a}${e}`,
                        due: `Overdue`,
                        done: !1
                    })
                } else if (i.status === `scheduled`) {
                    let e = new Date(i.scheduledAt).getTime(),
                        n = (e - r) / 36e5;
                    if (n >= 0 && n <= 48) {
                        let n = new Date(r).setHours(0, 0, 0, 0),
                            o = Math.floor((e - n) / 864e5),
                            s = o <= 0 ? `Today` : o === 1 ? `Tomorrow` : `This week`;
                        t.push({
                            id: `iv-${i.id}`,
                            t: `Confirm ${a} interview slot`,
                            due: s,
                            done: !1
                        })
                    }
                }
            }
        }
        let i = new Map;
        for (let e of j) e.stage === `applied` && i.set(e.jobTitle ? ? ``, (i.get(e.jobTitle ? ? ``) ? ? 0) + 1);
        for (let [e, n] of i) t.push({
            id: `rev-${e}`,
            t: `Review ${n} new applicant${n===1?``:`s`}${e?` · ${e}`:``}`,
            due: `Today`,
            done: !1
        });
        return t.slice(0, ge)
    }, [j, M, N, P]), I = (0, p.useMemo)(() => [...C, ...F].map(e => ({ ...e,
        done: w.has(e.id)
    })), [C, F, w]), L = e => {
        let t = j.find(t => t.id === e);
        return t ? `${t.firstName} ${t.lastName}` : `Candidate`
    }, De = e => j.find(t => t.id === e) ? .jobTitle ? ? ``;
    if (Se || !v) return (0, m.jsx)(`div`, {
        className: `atsx-body`,
        children: (0, m.jsx)(`div`, {
            className: `atsx-card`,
            children: (0, m.jsx)(`p`, {
                style: {
                    color: `var(--ink-muted)`,
                    fontSize: 13
                },
                children: `Loading dashboard…`
            })
        })
    });
    let R = v.stageBreakdown ? ? {},
        z = M.filter(e => e.status === `scheduled`),
        Oe = M.filter(e => e.status === `completed`),
        B = N.filter(e => e.status === `sent`).length,
        V = R.applied ? ? 0,
        H = j.filter(e => de(_e(e.updatedAt), e.stage)).length,
        ke = Math.max(0, j.filter(e => ve.includes(e.stage)).length - z.length),
        U = B,
        W = Math.max(0, Oe.length - P.length),
        G = e === `admin` ? `/hiring/admin` : `/hiring/manager`,
        Ae = e === `admin` && t,
        je = (e, t) => {
            g(t ? {
                to: `${G}/candidates`,
                search: {
                    stage: t
                }
            } : {
                to: `${G}/${e}`
            })
        },
        K = (e, t, n, r, i, a) => Ae && !pe(n) ? null : (0, m.jsxs)(`div`, {
            className: `atsx-na-tile${i&&e>0?` alert`:``}`,
            onClick: () => je(n, r),
            children: [(0, m.jsx)(`div`, {
                className: `atsx-na-n`,
                style: {
                    color: {
                        blue: `var(--blue)`,
                        red: `var(--red)`,
                        amber: `var(--amber)`,
                        accent: `var(--accent)`,
                        green: `var(--green)`,
                        violet: `var(--violet)`,
                        teal: `var(--teal)`
                    }[a] ? ? `var(--ink)`
                },
                children: e
            }), (0, m.jsx)(`div`, {
                className: `atsx-na-l`,
                children: t
            })]
        }),
        q = re.map(e => [e, R[e] ? ? 0]),
        Me = Math.max(q[0][1], 1),
        Ne = Me,
        J = new Map;
    for (let e of j) J.set(e.source, (J.get(e.source) ? ? 0) + 1);
    let Pe = [...J.entries()].sort((e, t) => t[1] - e[1]).slice(0, 5).map(([e, t], n) => ({
            label: e,
            v: t,
            color: he[n]
        })),
        Y = j.filter(e => e.score != null).slice().sort((e, t) => (t.score ? ? 0) - (e.score ? ? 0)),
        X = Y[0],
        Z = X ? Y.filter(e => e.jobId === X.jobId).slice(0, 5) : [],
        Q = X ? .jobTitle ? ? `your open roles`,
        Fe = X ? j.filter(e => e.jobId === X.jobId).length : 0,
        Ie = () => {
            O(``), A(h[0]), E(!0)
        },
        Le = () => {
            let e = D.trim();
            if (!e) {
                _({
                    variant: `info`,
                    title: `Give the task a name`
                });
                return
            }
            Ce(t => [{
                id: `t-${t.length}-${e}`,
                t: e,
                due: k,
                done: !1
            }, ...t]), E(!1), _({
                variant: `success`,
                title: `Task added`
            })
        },
        $ = e => {
            let t = I[e].id,
                n = !w.has(t);
            we(e => {
                let r = new Set(e);
                return n ? r.add(t) : r.delete(t), r
            }), _({
                variant: `success`,
                title: n ? `Task completed` : `Task reopened`
            })
        },
        Re = e === `manager` ? (0, m.jsxs)(m.Fragment, {
            children: [(0, m.jsx)(d, {
                ic: `📋`,
                val: 4,
                lbl: `My Requisitions`,
                tone: `accent`
            }), (0, m.jsx)(d, {
                ic: `👥`,
                val: v.activeCandidates,
                lbl: `In My Pipeline`,
                tone: `blue`
            }), (0, m.jsx)(d, {
                ic: `📅`,
                val: v.interviewsThisWeek,
                lbl: `Interviews This Week`,
                tone: `blue`
            }), (0, m.jsx)(d, {
                ic: `✅`,
                val: W,
                lbl: `Awaiting My Review`,
                tone: `amber`
            }), (0, m.jsx)(d, {
                ic: `📨`,
                val: B,
                lbl: `Offers Out`,
                tone: `green`
            })]
        }) : (0, m.jsxs)(m.Fragment, {
            children: [(0, m.jsx)(d, {
                ic: `💼`,
                val: v.openJobs,
                lbl: `Active Jobs`,
                tone: `accent`
            }), (0, m.jsx)(d, {
                ic: `👥`,
                val: v.activeCandidates,
                lbl: `Candidates`,
                tone: `blue`
            }), (0, m.jsx)(d, {
                ic: `📅`,
                val: v.interviewsThisWeek,
                lbl: `Interviews`,
                tone: `blue`
            }), (0, m.jsx)(d, {
                ic: `📨`,
                val: B,
                lbl: `Pending Offers`,
                tone: `amber`
            }), (0, m.jsx)(d, {
                ic: `🎯`,
                val: R.hired ? ? 0,
                lbl: `Hired`,
                tone: `green`
            })]
        });
    return (0, m.jsxs)(`div`, {
        className: `atsx-body`,
        children: [(0, m.jsxs)(`div`, {
            className: `atsx-ai`,
            children: [(0, m.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 10,
                    marginBottom: 6,
                    flexWrap: `wrap`
                },
                children: [(0, m.jsx)(u, {
                    children: `✦ Kai briefing`
                }), (0, m.jsx)(`span`, {
                    style: {
                        fontSize: 11,
                        color: `var(--ink-muted)`
                    },
                    children: `live across your pipeline`
                }), be ? (0, m.jsx)(`span`, {
                    style: {
                        marginLeft: `auto`
                    },
                    children: (0, m.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bxs`,
                        onClick: () => xe(!0),
                        children: `✦ Ask Kai`
                    })
                }) : null]
            }), (0, m.jsxs)(`div`, {
                style: {
                    fontSize: 13,
                    color: `var(--ink)`,
                    lineHeight: 1.55
                },
                children: [e === `manager` ? (0, m.jsxs)(m.Fragment, {
                    children: [(0, m.jsxs)(`b`, {
                        children: [W, ` candidates`]
                    }), ` await your review and `, (0, m.jsxs)(`b`, {
                        children: [U, ` offer approvals`]
                    }), ` `, `are pending.`]
                }) : (0, m.jsxs)(m.Fragment, {
                    children: [(0, m.jsxs)(`b`, {
                        children: [V, ` new applicants`]
                    }), ` to review and `, (0, m.jsxs)(`b`, {
                        children: [H, ` candidates stalled`]
                    }), ` past SLA.`]
                }), X ? (0, m.jsxs)(m.Fragment, {
                    children: [` `, `Top match`, ` `, (0, m.jsxs)(`b`, {
                        children: [X.firstName, ` `, X.lastName, ` (`, X.score, `%)`]
                    }), ` — `, Q, `.`]
                }) : null]
            })]
        }), (0, m.jsx)(`div`, {
            className: `atsx-kpis`,
            children: Re
        }), (0, m.jsxs)(`div`, {
            className: `atsx-card`,
            children: [(0, m.jsx)(`div`, {
                className: `atsx-card-h`,
                children: (0, m.jsxs)(`div`, {
                    className: `atsx-card-t`,
                    children: [`Needs Action `, (0, m.jsx)(`small`, {
                        children: `your queue right now`
                    })]
                })
            }), (0, m.jsxs)(`div`, {
                className: `atsx-na`,
                children: [K(V, `New to review`, `candidates`, `applied`, !1, `blue`), K(H, `Stalled · SLA`, `pipeline`, ``, !0, `red`), K(ke, `To schedule`, `interviews`, ``, !1, `amber`), K(U, `Offers pending`, `offers`, ``, !1, `accent`), K(W, `Scorecards due`, `scorecards`, ``, !1, `amber`)]
            })]
        }), e === `manager` ? null : (0, m.jsxs)(`div`, {
            className: `atsx-card`,
            children: [(0, m.jsxs)(`div`, {
                className: `atsx-card-h`,
                children: [(0, m.jsxs)(`div`, {
                    className: `atsx-card-t`,
                    children: [`My Tasks `, (0, m.jsx)(`small`, {
                        children: `follow-ups & reminders`
                    })]
                }), (0, m.jsx)(`span`, {
                    style: {
                        marginLeft: `auto`
                    },
                    children: (0, m.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        onClick: Ie,
                        children: `＋ Task`
                    })
                })]
            }), I.length === 0 && (0, m.jsx)(`div`, {
                style: {
                    padding: `10px 0`,
                    color: `var(--ink-muted)`,
                    fontSize: 13
                },
                children: `No open tasks — you're all caught up.`
            }), I.map((e, t) => (0, m.jsxs)(`div`, {
                className: `atsx-set-row`,
                style: {
                    cursor: `pointer`
                },
                onClick: () => $(t),
                children: [(0, m.jsx)(`input`, {
                    type: `checkbox`,
                    className: `atsx-chkbx`,
                    checked: e.done,
                    onChange: () => {},
                    onClick: e => {
                        e.stopPropagation(), $(t)
                    }
                }), (0, m.jsx)(`div`, {
                    className: `atsx-set-lbl`,
                    style: e.done ? {
                        textDecoration: `line-through`,
                        color: `var(--ink-subtle)`
                    } : void 0,
                    children: e.t
                }), (0, m.jsx)(c, {
                    style: {
                        marginLeft: `auto`,
                        ...e.due === `Overdue` ? {
                            background: `rgba(239,68,68,.16)`,
                            color: `#c23030`
                        } : {}
                    },
                    children: e.due
                })]
            }, e.id))]
        }), (0, m.jsxs)(`div`, {
            className: `atsx-ai`,
            children: [(0, m.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 10,
                    marginBottom: 6
                },
                children: [(0, m.jsx)(u, {
                    children: `✦ Kai Auto-Pilot`
                }), (0, m.jsxs)(`span`, {
                    style: {
                        fontSize: 11,
                        color: `var(--ink-muted)`
                    },
                    children: [Q, ` · `, Fe, ` candidates analysed`]
                })]
            }), (0, m.jsx)(`div`, {
                style: {
                    fontSize: 13,
                    color: `var(--ink)`,
                    lineHeight: 1.5
                },
                children: X ? (0, m.jsxs)(m.Fragment, {
                    children: [(0, m.jsxs)(`b`, {
                        children: [X.firstName, ` `, X.lastName, ` (`, X.score, `%)`]
                    }), ` `, `is your top match — outreach email drafted.`, Y[1] ? (0, m.jsxs)(m.Fragment, {
                        children: [` `, (0, m.jsxs)(`b`, {
                            children: [Y[1].firstName, ` `, Y[1].lastName, ` (`, Y[1].score, `%)`]
                        }), Y[2] ? (0, m.jsxs)(m.Fragment, {
                            children: [` `, `and`, ` `, (0, m.jsxs)(`b`, {
                                children: [Y[2].firstName, ` `, Y[2].lastName, ` (`, Y[2].score, `%)`]
                            })]
                        }) : null, ` `, `round out the shortlist.`]
                    }) : null]
                }) : `AI screening runs automatically as new candidates apply.`
            }), (0, m.jsxs)(`div`, {
                style: {
                    marginTop: 10,
                    display: `flex`,
                    gap: 8,
                    flexWrap: `wrap`
                },
                children: [(0, m.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp bxs`,
                    onClick: () => T(!0),
                    children: `Review top 5`
                }), (0, m.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bxs`,
                    onClick: () => {
                        if (Z.length === 0) {
                            _({
                                variant: `error`,
                                title: `No eligible candidates available`
                            });
                            return
                        }
                        g({
                            to: `${G}/candidates`,
                            search: X ? .jobTitle ? {
                                search: X.jobTitle
                            } : void 0
                        })
                    },
                    children: `Draft outreach`
                })]
            })]
        }), (0, m.jsxs)(`div`, {
            className: `atsx-grid21`,
            children: [(0, m.jsxs)(`div`, {
                className: `atsx-card`,
                children: [(0, m.jsxs)(`div`, {
                    className: `atsx-card-h`,
                    children: [(0, m.jsxs)(`div`, {
                        className: `atsx-card-t`,
                        children: [`Pipeline Funnel `, (0, m.jsx)(`small`, {
                            children: `conversion from Applied`
                        })]
                    }), (0, m.jsx)(`span`, {
                        style: {
                            marginLeft: `auto`
                        },
                        children: (0, m.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bxs`,
                            onClick: () => g({
                                to: `${G}/pipeline`
                            }),
                            children: `Kanban view ›`
                        })
                    })]
                }), q.map(([e, t], n) => (0, m.jsx)(se, {
                    stage: e,
                    count: t,
                    max: Me,
                    conv: n === 0 ? null : Math.round(t / Ne * 100)
                }, e))]
            }), (0, m.jsxs)(`div`, {
                className: `atsx-card`,
                children: [(0, m.jsx)(`div`, {
                    className: `atsx-card-h`,
                    children: (0, m.jsx)(`div`, {
                        className: `atsx-card-t`,
                        children: `Source Breakdown`
                    })
                }), (0, m.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 14,
                        alignItems: `center`,
                        flexWrap: `wrap`
                    },
                    children: [(0, m.jsx)(ce, {
                        segs: Pe
                    }), (0, m.jsx)(ae, {
                        segs: Pe
                    })]
                })]
            })]
        }), (0, m.jsxs)(`div`, {
            className: `atsx-grid2`,
            children: [(0, m.jsxs)(`div`, {
                className: `atsx-card`,
                children: [(0, m.jsxs)(`div`, {
                    className: `atsx-card-h`,
                    children: [(0, m.jsx)(`div`, {
                        className: `atsx-card-t`,
                        children: `Recent Candidates`
                    }), (0, m.jsx)(`span`, {
                        style: {
                            marginLeft: `auto`
                        },
                        children: (0, m.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bxs`,
                            onClick: () => g({
                                to: `${G}/candidates`
                            }),
                            children: `View all`
                        })
                    })]
                }), j.slice(0, 5).map(e => (0, m.jsx)(l, {
                    avName: `${e.firstName} ${e.lastName}`,
                    title: (0, m.jsxs)(m.Fragment, {
                        children: [(0, m.jsxs)(`b`, {
                            children: [e.firstName, ` `, e.lastName]
                        }), ` `, `· `, e.jobTitle]
                    }),
                    meta: `${e.source} · applied ${n(e.createdAt)}`,
                    right: (0, m.jsx)(oe, {
                        stage: e.stage
                    })
                }, e.id))]
            }), (0, m.jsxs)(`div`, {
                className: `atsx-card`,
                children: [(0, m.jsx)(`div`, {
                    className: `atsx-card-h`,
                    children: (0, m.jsx)(`div`, {
                        className: `atsx-card-t`,
                        children: `Upcoming Interviews`
                    })
                }), z.map(e => (0, m.jsx)(l, {
                    avName: L(e.candidateId),
                    title: (0, m.jsxs)(m.Fragment, {
                        children: [(0, m.jsx)(`b`, {
                            children: L(e.candidateId)
                        }), ` ·`, ` `, ne[e.type] ? ? e.type]
                    }),
                    meta: De(e.candidateId),
                    right: (0, m.jsx)(c, {
                        children: n(e.scheduledAt)
                    })
                }, e.id))]
            })]
        }), (0, m.jsx)(f, {
            open: Te,
            onClose: () => T(!1),
            icon: `✦`,
            title: `Top 5 matches · ${Q}`,
            sub: `Kai Auto-Pilot — ranked by skills, experience and stage signals.`,
            foot: (0, m.jsxs)(m.Fragment, {
                children: [(0, m.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs`,
                    onClick: () => T(!1),
                    children: `Close`
                }), (0, m.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp`,
                    onClick: () => {
                        if (Z.length === 0) {
                            _({
                                variant: `error`,
                                title: `No eligible candidates available`
                            });
                            return
                        }
                        T(!1), g({
                            to: `${G}/candidates`,
                            search: X ? .jobTitle ? {
                                search: X.jobTitle
                            } : void 0
                        })
                    },
                    children: `Queue all outreach`
                })]
            }),
            children: Z.length === 0 ? (0, m.jsx)(`div`, {
                style: {
                    padding: `12px 0`,
                    fontSize: 13,
                    color: `var(--ink-muted)`
                },
                children: `No scored candidates yet. Kai ranks applicants as they come in.`
            }) : Z.map((t, n) => (0, m.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 11,
                    padding: `10px 0`,
                    borderTop: `1px solid rgba(15,18,30,.07)`
                },
                children: [(0, m.jsx)(`span`, {
                    style: {
                        fontSize: 13,
                        fontWeight: 800,
                        color: `var(--ink-muted)`,
                        width: 18
                    },
                    children: n + 1
                }), (0, m.jsx)(ue, {
                    name: `${t.firstName} ${t.lastName}`
                }), (0, m.jsxs)(`div`, {
                    style: {
                        flex: 1
                    },
                    children: [(0, m.jsxs)(`div`, {
                        style: {
                            fontSize: 13,
                            fontWeight: 700
                        },
                        children: [t.firstName, ` `, t.lastName]
                    }), (0, m.jsx)(`div`, {
                        style: {
                            fontSize: 11,
                            color: `var(--ink-subtle)`
                        },
                        children: ye(t)
                    })]
                }), (0, m.jsx)(le, {
                    pct: t.score
                }), (0, m.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bxs`,
                    onClick: () => {
                        T(!1), g({
                            to: e === `admin` ? `/hiring/admin/candidates/$candId` : `/hiring/manager/candidates/$candId`,
                            params: {
                                candId: t.id
                            }
                        })
                    },
                    children: `✉ Draft`
                })]
            }, t.id))
        }), (0, m.jsxs)(f, {
            open: Ee,
            onClose: () => E(!1),
            icon: `☑️`,
            title: `New task`,
            sub: `Follow-ups and reminders on your hiring queue.`,
            foot: (0, m.jsxs)(m.Fragment, {
                children: [(0, m.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs`,
                    onClick: () => E(!1),
                    children: `Cancel`
                }), (0, m.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp`,
                    onClick: Le,
                    children: `Add task`
                })]
            }),
            children: [(0, m.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, m.jsx)(`label`, {
                    className: `form-label`,
                    htmlFor: `ats-nt-t`,
                    children: `Task`
                }), (0, m.jsx)(`input`, {
                    id: `ats-nt-t`,
                    className: `form-input`,
                    placeholder: `e.g. Call Vikram about the offer`,
                    value: D,
                    onChange: e => O(e.target.value),
                    onKeyDown: e => {
                        e.key === `Enter` && Le()
                    }
                })]
            }), (0, m.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, m.jsx)(`label`, {
                    className: `form-label`,
                    htmlFor: `ats-nt-due`,
                    children: `Due`
                }), (0, m.jsx)(`select`, {
                    id: `ats-nt-due`,
                    className: `form-input`,
                    value: k,
                    onChange: e => A(e.target.value),
                    children: h.map(e => (0, m.jsx)(`option`, {
                        value: e,
                        children: e
                    }, e))
                })]
            })]
        })]
    })
}

function ye(e) {
    let t = e.currentTitle && e.currentCompany ? `${e.currentTitle} at ${e.currentCompany}` : e.currentCompany ? ? e.email,
        n = e.totalExp == null ? null : Math.round(e.totalExp / 12 * 10) / 10;
    return n == null ? t : `${t} · ${n} yrs`
}
export {
    g as t
};