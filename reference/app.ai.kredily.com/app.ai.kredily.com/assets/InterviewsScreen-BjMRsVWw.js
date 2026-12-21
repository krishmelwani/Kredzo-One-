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
} from "./OrgLocaleProvider-DNA7X0rP.js";
import {
    n as i
} from "./Toast-3fL0CG5X.js";
import "./ui-DNbO7hJK.js";
import {
    C as a,
    m as o,
    r as s
} from "./constants-DGegSzAF.js";
import {
    _ as c,
    a as l,
    c as ee,
    f as u,
    g as te,
    u as d,
    x as f
} from "./atoms-DRm8jihV.js";
import {
    A as ne,
    N as re
} from "./mutations-BU570E9L.js";
import {
    c as ie,
    s as p
} from "./modals-C6e2KPv3.js";
import {
    n as m
} from "./clipboard-_frHMv_h.js";
var h = e(t(), 1),
    g = n(),
    _ = {
        technical: `#3b82f6`,
        hr: `#8b5cf6`,
        video: `#10b981`,
        phone: `#10b981`,
        onsite: `#f59e0b`
    },
    ae = [`Sun`, `Mon`, `Tue`, `Wed`, `Thu`, `Fri`, `Sat`];

function v(e, t, n) {
    let r = t(e, `dayMonth`),
        i = n(e);
    return r && i ? `${r}, ${i}` : `—`
}

function y(e) {
    let {
        formatDate: t,
        formatTime: n
    } = r(), y = e => v(e, t, n), {
        toast: b
    } = i(), {
        data: x
    } = a({
        pageSize: 500
    }), {
        data: S
    } = o({
        pageSize: 500
    }), C = ne(), w = re(), [T, E] = (0, h.useState)(`cal`), [oe, D] = (0, h.useState)(!1), [O, k] = (0, h.useState)(null), [A, se] = (0, h.useState)({
        col: -1,
        dir: 1
    }), [j, M] = (0, h.useState)(``), [N, P] = (0, h.useState)(``), [F, I] = (0, h.useState)(``), [L, R] = (0, h.useState)(``), z = (0, h.useMemo)(() => x ? .data ? ? [], [x]), B = x ? .total ? ? z.length, V = (0, h.useMemo)(() => S ? .data ? ? [], [S]), H = S ? .total ? ? V.length, U = B > z.length || H > V.length, W = e => V.find(t => t.id === e), G = e => {
        let t = W(e);
        return t ? `${t.firstName} ${t.lastName}` : `Candidate`
    }, K = z.filter(e => e.status === `scheduled`), ce = z.filter(e => e.status === `completed`), q = new Date, le = t(q, `monthYear`), ue = new Date(q.getFullYear(), q.getMonth() + 1, 0).getDate(), de = (0, h.useMemo)(() => {
        let e = new Map;
        for (let t of z) {
            let n = new Date(t.scheduledAt);
            if (n.getMonth() !== q.getMonth() || n.getFullYear() !== q.getFullYear()) continue;
            let r = n.getDate(),
                i = W(t.candidateId),
                a = i ? `${i.firstName} ${i.lastName.charAt(0)}` : `TBD`,
                o = e.get(r) ? ? [];
            o.push({
                name: a,
                color: _[t.type] ? ? `#3b82f6`
            }), e.set(r, o)
        }
        return e
    }, [z, V]), J = q.getDate(), Y = e => (0, g.jsx)(`button`, {
        type: `button`,
        className: `btn bp ${e}`,
        onClick: () => D(!0),
        children: `＋ Schedule`
    }), fe = (0, g.jsxs)(`div`, {
        className: `atsx-card`,
        children: [(0, g.jsxs)(`div`, {
            className: `atsx-card-h`,
            children: [(0, g.jsx)(`div`, {
                className: `atsx-card-t`,
                children: `Upcoming`
            }), (0, g.jsx)(`span`, {
                style: {
                    marginLeft: `auto`
                },
                children: Y(`bxs`)
            })]
        }), K.map(e => (0, g.jsx)(ee, {
            avName: G(e.candidateId),
            title: (0, g.jsxs)(g.Fragment, {
                children: [(0, g.jsx)(`b`, {
                    children: G(e.candidateId)
                }), ` · `, s[e.type] ? ? e.type]
            }),
            meta: W(e.candidateId) ? .jobTitle ? ? ``,
            right: (0, g.jsx)(l, {
                children: y(e.scheduledAt)
            })
        }, e.id))]
    }), pe = (0, g.jsxs)(`div`, {
        className: `atsx-card`,
        children: [(0, g.jsxs)(`div`, {
            className: `atsx-card-h`,
            children: [(0, g.jsx)(`div`, {
                className: `atsx-card-t`,
                children: le
            }), (0, g.jsx)(`span`, {
                style: {
                    marginLeft: `auto`,
                    display: `flex`,
                    gap: 8
                },
                children: Object.entries(_).filter(([e]) => [`technical`, `hr`, `video`, `onsite`].includes(e)).map(([e, t]) => (0, g.jsxs)(`span`, {
                    style: {
                        fontSize: 10.5,
                        color: `var(--ink-muted)`,
                        display: `inline-flex`,
                        alignItems: `center`,
                        gap: 4
                    },
                    children: [(0, g.jsx)(`span`, {
                        style: {
                            width: 8,
                            height: 8,
                            borderRadius: `50%`,
                            background: t
                        }
                    }), s[e] ? ? e]
                }, e))
            })]
        }), (0, g.jsxs)(`div`, {
            className: `atsx-cal`,
            children: [ae.map(e => (0, g.jsx)(`div`, {
                className: `atsx-cal-dow`,
                children: e
            }, e)), Array.from({
                length: ue
            }, (e, t) => {
                let n = t + 1,
                    r = de.get(n) ? ? [];
                return (0, g.jsxs)(`div`, {
                    className: `atsx-cal-d${n===J?` today`:``}`,
                    children: [n, r.map(e => (0, g.jsx)(`div`, {
                        className: `atsx-cal-ev`,
                        style: {
                            background: e.color
                        },
                        children: e.name
                    }, `${n}-${e.name}`))]
                }, n)
            })]
        })]
    }), X = (e, t) => {
        switch (t) {
            case 0:
                return G(e.candidateId);
            case 1:
                return W(e.candidateId) ? .jobTitle ? ? ``;
            case 2:
                return `${e.durationMinutes}`;
            case 3:
                return s[e.type] ? ? e.type;
            case 4:
                return y(e.scheduledAt);
            case 5:
                return e.interviewerNames.join(`, `);
            default:
                return e.status
        }
    }, me = (0, h.useMemo)(() => [...new Set(z.map(e => e.status))].sort(), [z]), he = (0, h.useMemo)(() => [...new Set(z.map(e => e.type))].sort(), [z]), ge = (0, h.useMemo)(() => [...new Set(z.flatMap(e => e.interviewerNames))].filter(Boolean).sort(), [z]), Z = (0, h.useMemo)(() => {
        let e = j.trim().toLowerCase();
        return z.filter(t => {
            if (N && t.status !== N || F && t.type !== F || L && !t.interviewerNames.includes(L)) return !1;
            if (!e) return !0;
            let n = W(t.candidateId);
            return n ? `${n.firstName} ${n.lastName} ${n.jobTitle??``}`.toLowerCase().includes(e) : !1
        })
    }, [z, V, j, N, F, L]), Q = !!(j.trim() || N || F || L), _e = () => {
        M(``), P(``), I(``), R(``)
    }, $ = A.col < 0 ? Z : Z.slice().sort((e, t) => f(X(e, A.col), X(t, A.col)) * A.dir), ve = (0, g.jsxs)(`div`, {
        className: `atsx-card`,
        children: [(0, g.jsxs)(`div`, {
            className: `atsx-card-h`,
            children: [(0, g.jsxs)(`div`, {
                className: `atsx-card-t`,
                children: [`All interviews`, ` `, Q ? (0, g.jsxs)(`small`, {
                    children: [$.length, ` of `, z.length, ` loaded`]
                }) : null]
            }), (0, g.jsx)(`span`, {
                style: {
                    marginLeft: `auto`
                },
                children: Y(`bsm`)
            })]
        }), (0, g.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                flexWrap: `wrap`,
                alignItems: `center`,
                margin: `0 0 10px`
            },
            children: [(0, g.jsx)(`input`, {
                className: `form-input`,
                style: {
                    maxWidth: 240
                },
                placeholder: `Search candidate or role`,
                value: j,
                onChange: e => M(e.target.value),
                "aria-label": `Search interviews by candidate or role`
            }), (0, g.jsxs)(`select`, {
                className: `form-input`,
                style: {
                    maxWidth: 150
                },
                value: N,
                onChange: e => P(e.target.value),
                "aria-label": `Filter by status`,
                children: [(0, g.jsx)(`option`, {
                    value: ``,
                    children: `All statuses`
                }), me.map(e => (0, g.jsx)(`option`, {
                    value: e,
                    children: e
                }, e))]
            }), (0, g.jsxs)(`select`, {
                className: `form-input`,
                style: {
                    maxWidth: 150
                },
                value: F,
                onChange: e => I(e.target.value),
                "aria-label": `Filter by interview type`,
                children: [(0, g.jsx)(`option`, {
                    value: ``,
                    children: `All types`
                }), he.map(e => (0, g.jsx)(`option`, {
                    value: e,
                    children: s[e] ? ? e
                }, e))]
            }), (0, g.jsxs)(`select`, {
                className: `form-input`,
                style: {
                    maxWidth: 180
                },
                value: L,
                onChange: e => R(e.target.value),
                "aria-label": `Filter by interviewer`,
                children: [(0, g.jsx)(`option`, {
                    value: ``,
                    children: `All interviewers`
                }), ge.map(e => (0, g.jsx)(`option`, {
                    value: e,
                    children: e
                }, e))]
            }), Q ? (0, g.jsx)(`button`, {
                type: `button`,
                className: `btn bs bxs`,
                onClick: _e,
                children: `Clear`
            }) : null]
        }), (0, g.jsx)(`div`, {
            className: `atsx-tbl-wrap`,
            children: (0, g.jsxs)(`table`, {
                className: `atsx-tbl tbl-std`,
                children: [(0, g.jsx)(`thead`, {
                    children: (0, g.jsxs)(`tr`, {
                        children: [
                            [`Candidate`, `Role`, `Duration`, `Type`, `When`, `Interviewer`, `Status`].map((e, t) => (0, g.jsx)(c, {
                                label: e,
                                active: A.col === t,
                                dir: A.dir,
                                onSort: () => se(e => e.col === t ? {
                                    col: t,
                                    dir: e.dir * -1
                                } : {
                                    col: t,
                                    dir: 1
                                })
                            }, e)), (0, g.jsx)(`th`, {})
                        ]
                    })
                }), (0, g.jsx)(`tbody`, {
                    children: $.map(e => (0, g.jsxs)(`tr`, {
                        children: [(0, g.jsx)(`td`, {
                            children: (0, g.jsx)(u, {
                                name: G(e.candidateId)
                            })
                        }), (0, g.jsx)(`td`, {
                            children: W(e.candidateId) ? .jobTitle ? ? ``
                        }), (0, g.jsxs)(`td`, {
                            children: [e.durationMinutes, `m`]
                        }), (0, g.jsx)(`td`, {
                            children: (0, g.jsx)(l, {
                                children: s[e.type] ? ? e.type
                            })
                        }), (0, g.jsx)(`td`, {
                            children: y(e.scheduledAt)
                        }), (0, g.jsx)(`td`, {
                            children: e.interviewerNames.join(`, `) || `—`
                        }), (0, g.jsx)(`td`, {
                            children: (0, g.jsx)(te, {
                                cls: e.status === `completed` ? `ok` : `prog`,
                                children: e.status
                            })
                        }), (0, g.jsx)(`td`, {
                            children: e.status === `completed` ? (0, g.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                onClick: () => k(e),
                                children: `＋ Scorecard`
                            }) : (0, g.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                onClick: () => e.location ? m(e.location, /^https?:/i.test(e.location) ? `Join link copied` : `Interview location copied`, b) : b({
                                    variant: `info`,
                                    title: `No meeting link on this interview yet`
                                }),
                                children: `Join`
                            })
                        })]
                    }, e.id))
                })]
            })
        }), $.length === 0 ? (0, g.jsx)(`div`, {
            className: `atsx-empty`,
            children: z.length === 0 ? `No interviews scheduled yet.` : `No interviews match these filters.`
        }) : null, U ? (0, g.jsxs)(`div`, {
            style: {
                fontSize: 11.5,
                color: `var(--ink-muted)`,
                marginTop: 8
            },
            children: [B > z.length ? (0, g.jsxs)(g.Fragment, {
                children: [`Showing `, z.length, ` of `, B, ` interviews — search and filters apply to what is loaded here.`, ` `]
            }) : null, H > V.length ? (0, g.jsxs)(g.Fragment, {
                children: [`Candidate names are loaded for `, V.length, ` of `, H, ` candidates; interviews for anyone outside that set will not match a name search.`]
            }) : null]
        }) : null]
    });
    return (0, g.jsxs)(`div`, {
        className: `atsx-body`,
        children: [(0, g.jsxs)(`div`, {
            className: `atsx-kpis`,
            style: {
                gridTemplateColumns: `repeat(4,1fr)`
            },
            children: [(0, g.jsx)(d, {
                ic: `📅`,
                val: K.filter(e => new Date(e.scheduledAt).getDate() === J).length,
                lbl: `Today`,
                tone: `accent`
            }), (0, g.jsx)(d, {
                ic: `🗓️`,
                val: K.length,
                lbl: `Scheduled`,
                tone: `blue`
            }), (0, g.jsx)(d, {
                ic: `✅`,
                val: ce.length,
                lbl: `Completed`,
                tone: `green`
            }), (0, g.jsx)(d, {
                ic: `⭐`,
                val: `4.0`,
                lbl: `Avg Score`,
                tone: `amber`
            })]
        }), (0, g.jsxs)(`div`, {
            className: `atsx-card`,
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 10,
                flexWrap: `wrap`
            },
            children: [(0, g.jsx)(`div`, {
                className: `atsx-card-t`,
                style: {
                    marginRight: `auto`
                },
                children: `Interviews`
            }), (0, g.jsxs)(`div`, {
                className: `atsx-subtabs`,
                style: {
                    margin: 0
                },
                children: [(0, g.jsx)(`button`, {
                    type: `button`,
                    className: `atsx-stab${T===`cal`?` active`:``}`,
                    onClick: () => E(`cal`),
                    children: `📅 Calendar`
                }), (0, g.jsx)(`button`, {
                    type: `button`,
                    className: `atsx-stab${T===`list`?` active`:``}`,
                    onClick: () => E(`list`),
                    children: `☰ List`
                })]
            })]
        }), (0, g.jsx)(`div`, {
            style: {
                display: T === `cal` ? void 0 : `none`
            },
            children: (0, g.jsxs)(`div`, {
                className: `atsx-grid21`,
                children: [pe, fe]
            })
        }), (0, g.jsx)(`div`, {
            style: {
                display: T === `list` ? void 0 : `none`
            },
            children: ve
        }), oe ? (0, g.jsx)(p, {
            open: !0,
            onClose: () => D(!1),
            candidates: V.map(e => ({
                id: e.id,
                firstName: e.firstName,
                lastName: e.lastName,
                jobId: e.jobId
            })),
            isPending: C.isPending,
            onSchedule: e => {
                C.mutate(e, {
                    onSuccess: () => {
                        D(!1), b({
                            variant: `success`,
                            title: `Interview scheduled · invite sent`
                        })
                    },
                    onError: e => b({
                        variant: `error`,
                        title: e instanceof Error && e.message ? e.message : `Could not schedule the interview`
                    })
                })
            }
        }) : null, O ? (0, g.jsx)(ie, {
            open: !0,
            onClose: () => k(null),
            interviewId: O.id,
            onSubmit: e => {
                w.isPending || w.mutate(e, {
                    onSuccess: () => {
                        k(null), b({
                            variant: `success`,
                            title: `Scorecard submitted`
                        })
                    },
                    onError: e => b({
                        variant: `error`,
                        title: e instanceof Error && e.message ? e.message : `Could not submit the scorecard`
                    })
                })
            }
        }) : null]
    })
}
export {
    y as t
};