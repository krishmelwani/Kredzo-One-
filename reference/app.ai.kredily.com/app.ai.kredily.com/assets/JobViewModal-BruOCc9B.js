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
import {
    B as a,
    a as o,
    g as s,
    m as c,
    t as l
} from "./constants-DGegSzAF.js";
import {
    a as u,
    c as d,
    i as f,
    n as p,
    u as m
} from "./atoms-DRm8jihV.js";
import {
    t as h
} from "./format-Di0JtVRW.js";
import {
    r as g
} from "./salaryBand-Dqb7QKww.js";
import {
    t as _
} from "./AtsModal-CWYd4rLs.js";
import {
    n as v,
    t as y
} from "./clipboard-_frHMv_h.js";
var b = e(t(), 1),
    x = n(),
    S = {
        recruiter: `Recruiter`,
        hiring_manager: `Hiring Manager`,
        interviewer: `Interviewer`
    },
    C = [`R1 · Technical Screen`, `R2 · Deep Dive`, `R3 · Managerial`, `R4 · HR / Offer`];

function w({
    job: e,
    onClose: t,
    onEdit: n
}) {
    let {
        atsL: w,
        formatDate: T
    } = h(), E = r(), {
        toast: D
    } = i(), {
        data: O
    } = c(e ? {
        jobId: e.id,
        pageSize: 100
    } : void 0), k = (0, b.useMemo)(() => O ? .data ? ? [], [O]), {
        data: A
    } = a(), j = (0, b.useMemo)(() => (A ? .data ? ? []).filter(e => e.status === `active`), [A]), {
        refetch: M
    } = s({
        enabled: !!e
    }), [N, P] = (0, b.useState)(!1), F = (0, b.useMemo)(() => e ? .hiringManagerId ? j.find(t => t.employeeId === e.hiringManagerId) : void 0, [j, e]), I = async () => {
        P(!0);
        try {
            let e = await M();
            if (e.isError || !e.data) {
                D({
                    variant: `error`,
                    title: `Could not reach board settings — try again`
                });
                return
            }
            let t = e.data.filter(e => e.enabled).map(e => e.lastFetchedAt).filter(e => !!e).map(e => Date.parse(e)).filter(e => !Number.isNaN(e)).sort((e, t) => e - t).at(-1);
            D({
                variant: `info`,
                title: t ? `Job feed last crawled on ${T(new Date(t).toISOString())}` : `No enabled board has crawled the job feed yet`
            })
        } finally {
            P(!1)
        }
    };
    if (!e) return null;
    let L = l.map(e => {
        let t = o[e],
            n = k.filter(t => t.stage === e).length;
        if (!n) return null;
        let r = Math.max(4, Math.round(n / Math.max(1, k.length) * 100));
        return (0, x.jsx)(f, {
            labelNode: (0, x.jsxs)(x.Fragment, {
                children: [(0, x.jsx)(`span`, {
                    className: `atsx-kcol-dot`,
                    style: {
                        background: t.c
                    }
                }), t.l]
            }),
            pct: r,
            val: n,
            color: t.c
        }, e)
    }).filter(Boolean);
    return (0, x.jsxs)(_, {
        open: !0,
        onClose: t,
        icon: `💼`,
        title: e.title,
        sub: `${e.dept} · ${e.loc} · ${e.type}`,
        foot: (0, x.jsxs)(x.Fragment, {
            children: [(0, x.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: t,
                children: `Close`
            }), (0, x.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: () => {
                    n && e && (t(), n(e))
                },
                children: `Edit`
            }), (0, x.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                onClick: () => {
                    t(), E({
                        to: `/hiring/admin/pipeline`
                    })
                },
                children: `View pipeline`
            })]
        }),
        children: [(0, x.jsxs)(`div`, {
            className: `atsx-kpis`,
            style: {
                gridTemplateColumns: `repeat(3,1fr)`
            },
            children: [(0, x.jsx)(m, {
                ic: `👤`,
                val: e.openings,
                lbl: `Openings`
            }), (0, x.jsx)(m, {
                ic: `🎯`,
                val: k.length,
                lbl: `In pipeline`
            }), (0, x.jsx)(m, {
                ic: `💰`,
                val: g(e.salMin, e.salMax, w),
                lbl: `Salary band`
            })]
        }), (0, x.jsxs)(`div`, {
            className: `atsx-grid2`,
            style: {
                marginTop: 12
            },
            children: [(0, x.jsxs)(`div`, {
                children: [(0, x.jsx)(`div`, {
                    className: `atsx-card-t`,
                    style: {
                        marginBottom: 8
                    },
                    children: `Pipeline for this role`
                }), L.length ? L : (0, x.jsx)(`div`, {
                    className: `atsx-empty`,
                    children: `No applicants yet.`
                })]
            }), (0, x.jsxs)(`div`, {
                children: [(0, x.jsx)(`div`, {
                    className: `atsx-card-t`,
                    style: {
                        marginBottom: 8
                    },
                    children: `Hiring team`
                }), F ? (0, x.jsx)(d, {
                    avName: F.name || `?`,
                    title: (0, x.jsx)(`b`, {
                        children: F.name || `(unnamed)`
                    }),
                    meta: `Hiring manager for this job`
                }) : e.hiringManagerId ? (0, x.jsxs)(`div`, {
                    style: {
                        fontSize: 11.5,
                        color: `var(--ink-muted)`,
                        marginBottom: 6
                    },
                    children: [`Hiring manager (employee #`, e.hiringManagerId, `) is not on the active hiring team.`]
                }) : (0, x.jsx)(`div`, {
                    style: {
                        fontSize: 11.5,
                        color: `var(--ink-muted)`,
                        marginBottom: 6
                    },
                    children: `No hiring manager assigned to this job.`
                }), j.length ? j.filter(t => t.employeeId !== e.hiringManagerId).map(e => (0, x.jsx)(d, {
                    avName: e.name || `?`,
                    title: (0, x.jsx)(`b`, {
                        children: e.name || `(unnamed)`
                    }),
                    meta: S[e.atsRole] ? ? e.atsRole
                }, e.id)) : (0, x.jsx)(`div`, {
                    className: `atsx-empty`,
                    children: `No hiring team assigned.`
                })]
            })]
        }), (0, x.jsx)(`div`, {
            className: `atsx-card-t`,
            style: {
                margin: `14px 0 8px`
            },
            children: `Interview plan`
        }), (0, x.jsx)(`div`, {
            style: {
                display: `flex`,
                gap: 6,
                flexWrap: `wrap`
            },
            children: C.map(e => (0, x.jsx)(u, {
                children: e
            }, e))
        }), (0, x.jsxs)(`div`, {
            className: `atsx-ai`,
            style: {
                marginTop: 12
            },
            children: [(0, x.jsx)(p, {
                children: `✦ Publish`
            }), (0, x.jsx)(`div`, {
                style: {
                    fontSize: 12.5,
                    marginTop: 6
                },
                children: `Live on the Careers page. Naukri · LinkedIn · Indeed crawl the job feed on their own schedule — share the branded link, or check when they last pulled it.`
            }), (0, x.jsxs)(`div`, {
                style: {
                    marginTop: 9,
                    display: `flex`,
                    gap: 6,
                    flexWrap: `wrap`
                },
                children: [(0, x.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bxs`,
                    onClick: () => v(y(), `Careers link copied`, D),
                    children: `🔗 Copy link`
                }), (0, x.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bxs`,
                    onClick: I,
                    disabled: N,
                    children: N ? `Checking…` : `↻ Check board sync`
                })]
            })]
        })]
    })
}
export {
    w as t
};