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
import {
    i as a
} from "./ui-DNbO7hJK.js";
import {
    n as o,
    r as s,
    t as c
} from "./client-DjNKjmhe.js";
import {
    S as l,
    n as u
} from "./constants-DGegSzAF.js";
import {
    n as d,
    p as f,
    r as p,
    u as m
} from "./atoms-DRm8jihV.js";
import {
    C as h,
    s as g
} from "./mutations-BU570E9L.js";
import {
    t as _
} from "./format-Di0JtVRW.js";
import {
    i as v,
    n as y,
    t as b
} from "./salaryBand-Dqb7QKww.js";
import {
    t as x
} from "./AtsModal-CWYd4rLs.js";
var S = e(t(), 1),
    C = /^[=+\-@\t\r]/,
    w = /^-\d+(\.\d+)?$/;

function T(e) {
    let t = String(e ? ? ``);
    return C.test(t) && !w.test(t) && (t = `'${t}`), `"${t.replace(/"/g,`""`)}"`
}

function E(e, t) {
    let n = URL.createObjectURL(new Blob([t], {
            type: `text/csv;charset=utf-8;`
        })),
        r = document.createElement(`a`);
    r.href = n, r.download = e, document.body.appendChild(r), r.click(), r.remove(), URL.revokeObjectURL(n)
}
var D = `candidate-import-errors.csv`,
    O = `﻿`,
    k = `Original values not included: the file was too large to return them all. Copy this row from your file.`,
    A = `Some columns weren't included in this file (it had too many); copy them from your original.`,
    j = e => (e.reason || e.error || ``).trim() || `Unknown error.`;

function M(e) {
    let t = new Map;
    for (let n of e) {
        let e = j(n),
            r = t.get(e);
        r ? r.push(n.row) : t.set(e, [n.row])
    }
    return [...t.entries()].map(([e, t]) => {
        let n = [...t].sort((e, t) => e - t);
        return {
            reason: e,
            count: n.length,
            rows: n
        }
    }).sort((e, t) => t.count - e.count || e.rows[0] - t.rows[0])
}

function N(e, t = 4) {
    let n = [...new Set(e)].sort((e, t) => e - t);
    if (n.length === 0) return ``;
    if (n.length === 1) return `row ${n[0]}`;
    let r = [];
    for (let e of n) {
        let t = r[r.length - 1];
        t && e === t[1] + 1 ? t[1] = e : r.push([e, e])
    }
    let i = r.slice(0, t),
        a = i.reduce((e, [t, n]) => e + (n - t + 1), 0),
        o = i.map(([e, t]) => e === t ? String(e) : `${e}–${t}`).join(`, `),
        s = n.length - a;
    return `rows ${o}${s>0?` +${s} more`:``}`
}
var P = new Set([`row_no`, `error_reason`]);

function F(e, {
    columnsTruncated: t = !1
} = {}) {
    let n = [],
        r = new Set;
    for (let t of e)
        for (let e of Object.keys(t.data ? ? {})) P.has(I(e)) || r.has(e) || (r.add(e), n.push(e));
    return `${O}${[[`Row No`,...n,`Error Reason`],...[...e].sort((e,t)=>e.row-t.row).map(e=>{let r=[e.error||j(e)];return e.data===null&&r.push(k),t&&r.push(A),[e.row,...n.map(t=>e.data?.[t]??``),r.join(` `)]})].map(e=>e.map(T).join(`, `)).join(`\
    r
        `)}`
}
var I = e => e.trim().toLowerCase().replace(/[\s-]+/g, `_`);

function L(e) {
    let t = e ? ? {},
        n = e => {
            for (let n of Object.keys(t))
                if (I(n) === e && t[n]) return t[n];
            return ``
        };
    return {
        name: [n(`first_name`), n(`last_name`)].filter(Boolean).join(` `),
        email: n(`email`)
    }
}
var R = n(),
    z = (e, t, n) => e === 1 ? t : n,
    B = {
        padding: `6px 8px`,
        fontSize: 12,
        verticalAlign: `top`
    },
    V = {
        padding: `6px 8px`,
        fontSize: 10.5
    };

function H({
    errors: e,
    dataTruncated: t = !1,
    columnsTruncated: n = !1
}) {
    let [r, i] = (0, S.useState)(1), o = (0, S.useMemo)(() => M(e), [e]), s = (0, S.useMemo)(() => [...e].sort((e, t) => e.row - t.row), [e]), c = Math.max(1, Math.ceil(s.length / 10)), l = Math.min(r, c), u = s.slice((l - 1) * 10, l * 10);
    return e.length === 0 ? null : (0, R.jsxs)(R.Fragment, {
        children: [(0, R.jsxs)(`div`, {
            role: `alert`,
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 10,
                flexWrap: `wrap`,
                padding: `9px 12px`,
                marginBottom: 12,
                borderRadius: 8,
                border: `1px solid var(--danger)`,
                color: `var(--danger)`,
                fontSize: 12.5
            },
            children: [(0, R.jsxs)(`span`, {
                style: {
                    flex: 1,
                    minWidth: 200
                },
                children: [e.length, ` `, z(e.length, `row`, `rows`), ` could not be imported. Download the error file to see why, fix the rows and upload them again.`, t ? ` Some rows are listed by row number only, as the file was too large to return all their values.` : ``, n ? ` Some columns weren't included in the error file, as the file had too many.` : ``]
            }), (0, R.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: () => E(D, F(e, {
                    columnsTruncated: n
                })),
                "aria-label": `Download error file (${e.length} ${z(e.length,`row`,`rows`)})`,
                children: `⬇ Download error file`
            })]
        }), (0, R.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, R.jsx)(`div`, {
                className: `form-label`,
                id: `import-why-label`,
                children: `Why rows were rejected`
            }), (0, R.jsx)(`ul`, {
                "aria-labelledby": `import-why-label`,
                style: {
                    margin: 0,
                    paddingLeft: 18,
                    fontSize: 12.5,
                    lineHeight: 1.6
                },
                children: o.map(e => (0, R.jsxs)(`li`, {
                    children: [(0, R.jsx)(`strong`, {
                        children: e.reason.replace(/\.$/, ``)
                    }), (0, R.jsxs)(`span`, {
                        style: {
                            color: `var(--ink-muted)`
                        },
                        children: [` `, `— `, e.count, ` `, z(e.count, `row`, `rows`), ` (`, N(e.rows), `)`]
                    })]
                }, e.reason))
            })]
        }), (0, R.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, R.jsx)(`div`, {
                className: `form-label`,
                id: `import-rejected-label`,
                children: `Rejected rows`
            }), (0, R.jsx)(`div`, {
                className: `tbl-wrap`,
                children: (0, R.jsxs)(`table`, {
                    "aria-labelledby": `import-rejected-label`,
                    children: [(0, R.jsx)(`thead`, {
                        children: (0, R.jsxs)(`tr`, {
                            children: [(0, R.jsx)(`th`, {
                                style: V,
                                children: `Row`
                            }), (0, R.jsx)(`th`, {
                                style: V,
                                children: `Name`
                            }), (0, R.jsx)(`th`, {
                                style: V,
                                children: `Email`
                            }), (0, R.jsx)(`th`, {
                                style: V,
                                children: `Reason`
                            })]
                        })
                    }), (0, R.jsx)(`tbody`, {
                        children: u.map(e => {
                            let {
                                name: t,
                                email: n
                            } = L(e.data);
                            return (0, R.jsxs)(`tr`, {
                                children: [(0, R.jsx)(`td`, {
                                    style: { ...B,
                                        fontWeight: 700
                                    },
                                    children: e.row
                                }), (0, R.jsx)(`td`, {
                                    style: B,
                                    children: t || `—`
                                }), (0, R.jsx)(`td`, {
                                    style: { ...B,
                                        wordBreak: `break-all`
                                    },
                                    children: n || `—`
                                }), (0, R.jsxs)(`td`, {
                                    style: B,
                                    children: [(0, R.jsx)(`span`, {
                                        className: `chip ca`,
                                        title: e.error,
                                        style: {
                                            marginRight: 6
                                        },
                                        children: `Failed`
                                    }), (0, R.jsx)(`span`, {
                                        title: e.error,
                                        children: e.error
                                    })]
                                })]
                            }, `${e.row}-${e.error}`)
                        })
                    })]
                })
            }), s.length > 10 ? (0, R.jsx)(`div`, {
                className: `pgr-wrap`,
                children: (0, R.jsx)(a, {
                    count: s.length,
                    page: l,
                    pageSize: 10,
                    onPageChange: i
                })
            }) : null]
        })]
    })
}
var U = {
    recruiter: `Recruiter`,
    hiring_manager: `Hiring Manager`,
    interviewer: `Interviewer`
};

function W({
    open: e,
    onClose: t,
    job: n,
    onSave: r,
    team: a = []
}) {
    let {
        toast: o
    } = i(), [s, c] = (0, S.useState)(n ? .title ? ? ``), [l, u] = (0, S.useState)(n ? .dept ? ? ``), [f, p] = (0, S.useState)(n ? .loc ? ? ``), [m, h] = (0, S.useState)(n ? .openings ? ? 1), [_, C] = (0, S.useState)(n ? y(n.salMin, n.salMax) : ``), [w, T] = (0, S.useState)(null), [E, D] = (0, S.useState)(n ? .description ? ? ``), [O, k] = (0, S.useState)(n ? .hiringManagerId ? ? null);
    (0, S.useEffect)(() => {
        e || (T(null), k(n ? .hiringManagerId ? ? null))
    }, [e, n]);
    let A = g(),
        j = (0, S.useMemo)(() => a.filter(e => e.status === `active` && e.name), [a]);
    return e ? (0, R.jsxs)(x, {
        open: e,
        onClose: t,
        icon: `💼`,
        title: `New Job Requisition`,
        sub: `Create a job opening — AI can draft the JD.`,
        foot: (0, R.jsxs)(R.Fragment, {
            children: [(0, R.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: t,
                children: `Cancel`
            }), (0, R.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                onClick: () => {
                    let e = v(_);
                    if (e === void 0) {
                        T(b), o({
                            variant: `error`,
                            title: `Check the salary band`,
                            description: b
                        });
                        return
                    }
                    r({
                        title: s,
                        dept: l,
                        loc: f,
                        type: n ? .type ? ? `full-time`,
                        openings: m,
                        salMin: e ? String(e.minRupees) : null,
                        salMax: e ? String(e.maxRupees) : null,
                        description: E,
                        skills: n ? .skills ? ? [],
                        hiringManagerId: O
                    })
                },
                children: `Create job`
            })]
        }),
        children: [(0, R.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, R.jsx)(`label`, {
                className: `form-label`,
                children: `Job title`
            }), (0, R.jsx)(`input`, {
                className: `form-input`,
                placeholder: `e.g. Senior Software Engineer`,
                value: s,
                onChange: e => c(e.target.value)
            })]
        }), (0, R.jsxs)(`div`, {
            className: `form-row`,
            children: [(0, R.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, R.jsx)(`label`, {
                    className: `form-label`,
                    children: `Department`
                }), (0, R.jsx)(`input`, {
                    className: `form-input`,
                    placeholder: `Engineering`,
                    value: l,
                    onChange: e => u(e.target.value)
                })]
            }), (0, R.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, R.jsx)(`label`, {
                    className: `form-label`,
                    children: `Location`
                }), (0, R.jsx)(`input`, {
                    className: `form-input`,
                    placeholder: `Bangalore`,
                    value: f,
                    onChange: e => p(e.target.value)
                })]
            })]
        }), (0, R.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, R.jsx)(`label`, {
                className: `form-label`,
                htmlFor: `job-hm`,
                children: `Hiring manager`
            }), (0, R.jsxs)(`select`, {
                id: `job-hm`,
                className: `form-input`,
                value: O ? ? ``,
                onChange: e => k(e.target.value ? Number(e.target.value) : null),
                disabled: j.length === 0,
                children: [(0, R.jsx)(`option`, {
                    value: ``,
                    children: j.length === 0 ? `No active hiring team members` : `Unassigned`
                }), j.map(e => (0, R.jsxs)(`option`, {
                    value: e.employeeId,
                    children: [e.name, e.atsRole ? ` · ${U[e.atsRole]??e.atsRole}` : ``]
                }, e.id))]
            }), j.length === 0 ? (0, R.jsx)(`div`, {
                style: {
                    fontSize: 11.5,
                    color: `var(--ink-muted)`,
                    marginTop: 4
                },
                children: `Add people to the hiring team first — Recruitment › Team.`
            }) : null]
        }), (0, R.jsxs)(`div`, {
            className: `form-row`,
            children: [(0, R.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, R.jsx)(`label`, {
                    className: `form-label`,
                    children: `Openings`
                }), (0, R.jsx)(`input`, {
                    className: `form-input`,
                    type: `number`,
                    value: m,
                    onChange: e => h(Number(e.target.value))
                })]
            }), (0, R.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, R.jsx)(`label`, {
                    className: `form-label`,
                    children: `Salary band (₹L)`
                }), (0, R.jsx)(`input`, {
                    className: `form-input`,
                    placeholder: `15 – 30`,
                    value: _,
                    "aria-invalid": w ? !0 : void 0,
                    "aria-describedby": w ? `ats-job-band-error` : void 0,
                    onChange: e => {
                        C(e.target.value), w && T(null)
                    }
                }), w && (0, R.jsx)(`div`, {
                    id: `ats-job-band-error`,
                    role: `alert`,
                    style: {
                        color: `var(--danger)`,
                        fontSize: 12,
                        marginTop: 4
                    },
                    children: w
                })]
            })]
        }), (0, R.jsxs)(`div`, {
            style: {
                marginTop: 8,
                display: `flex`,
                alignItems: `center`,
                gap: 8
            },
            children: [(0, R.jsx)(d, {
                children: `✦ Kai`
            }), (0, R.jsx)(`button`, {
                type: `button`,
                className: `btn bs bxs`,
                disabled: A.isPending,
                onClick: () => {
                    if (!s.trim()) {
                        o({
                            variant: `info`,
                            title: `Give the job a title first`
                        });
                        return
                    }
                    A.mutate({
                        promptType: `jd_generator`,
                        context: `Job title: ${s}. Department: ${l||`—`}. Location: ${f||`—`}. Openings: ${m}. Salary band (₹L): ${_||`—`}.`
                    }, {
                        onSuccess: e => {
                            let t = e;
                            t.content && D(t.content), o({
                                variant: `success`,
                                title: `Kai drafted the job description`
                            })
                        },
                        onError: e => o({
                            variant: `error`,
                            title: e instanceof Error ? e.message : `Kai could not draft the JD right now`
                        })
                    })
                },
                children: A.isPending ? `Kai is drafting…` : `Draft JD with Kai`
            })]
        }), (0, R.jsxs)(`div`, {
            className: `form-group`,
            style: {
                marginTop: 8
            },
            children: [(0, R.jsx)(`label`, {
                className: `form-label`,
                htmlFor: `ats-job-desc`,
                children: `Job description`
            }), (0, R.jsx)(`textarea`, {
                id: `ats-job-desc`,
                className: `form-input`,
                style: {
                    minHeight: 120
                },
                placeholder: `Write the job description, or let Kai draft it above.`,
                value: E,
                onChange: e => D(e.target.value)
            })]
        })]
    }) : null
}
var G = [`R1 · Technical Screen`, `R2 · Deep Dive`, `R3 · Managerial`, `R4 · HR / Offer`],
    ee = [
        [`Technical`, `technical`],
        [`Cultural`, `video`],
        [`HR`, `hr`],
        [`Assignment`, `onsite`]
    ];

function te(e, t) {
    let n = (n, r, i) => {
        let a = new Date;
        return a.setDate(a.getDate() + n), a.setHours(r, i, 0, 0), {
            label: `${e(a,`dayMonth`)}, ${t(a)}`,
            iso: a.toISOString()
        }
    };
    return [n(2, 10, 0), n(2, 14, 30), n(3, 11, 0), n(3, 16, 0)]
}
var K = -1;

function q() {
    let e = new Date;
    return new Date(e.getTime() - e.getTimezoneOffset() * 6e4).toISOString().slice(0, 16)
}

function J(e) {
    if (!e) return {};
    let t = new Date(e);
    return Number.isNaN(t.getTime()) ? {
        error: `That is not a valid date and time.`
    } : t.getTime() < Date.now() ? {
        error: `Pick a time in the future — the invite goes out as soon as you send.`
    } : {
        iso: t.toISOString()
    }
}

function ne({
    open: e,
    onClose: t,
    candidate: n,
    candidates: i,
    onSchedule: a,
    isPending: o = !1
}) {
    let {
        formatDate: c,
        formatTime: u,
        timeZoneAbbr: f
    } = r(), [p, m] = (0, S.useState)(G[0]), [h, g] = (0, S.useState)(`technical`), _ = (0, S.useMemo)(() => te(c, u), [c, u]), [v, y] = (0, S.useState)(0), [b, C] = (0, S.useState)(``), [w, T] = (0, S.useState)(``), {
        data: E
    } = l(e), D = s(E), [O, k] = (0, S.useState)([]), [A, j] = (0, S.useState)(``), M = e => k(t => t.includes(e) ? t.filter(t => t !== e) : [...t, e]);
    if ((0, S.useEffect)(() => {
            e || (k([]), j(``), T(``), y(0), C(``))
        }, [e]), !e) return null;
    let N = i ? ? [],
        P = n ? ? N.find(e => e.id === w),
        F = P ? `${P.firstName} ${P.lastName}` : `candidate`,
        I = v === K,
        L = I ? J(b) : {},
        z = I ? L.iso : _[v] ? .iso,
        B = !!P && O.length > 0 && !!z && !o;
    return (0, R.jsxs)(x, {
        open: e,
        onClose: t,
        icon: `📅`,
        title: `Schedule interview · ${F}`,
        sub: `Pick a round, interviewers and slot — invite sent automatically.`,
        foot: (0, R.jsxs)(R.Fragment, {
            children: [(0, R.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: t,
                disabled: o,
                children: `Cancel`
            }), (0, R.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                disabled: !B,
                onClick: () => {
                    !P || !O.length || !z || a({
                        candidateId: P.id,
                        jobId: P.jobId,
                        type: h,
                        scheduledAt: z,
                        durationMinutes: 60,
                        notes: p,
                        interviewerIds: O,
                        location: A
                    })
                },
                children: o ? `Scheduling…` : `Send invite`
            })]
        }),
        children: [n ? null : (0, R.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, R.jsx)(`label`, {
                className: `form-label`,
                htmlFor: `ats-sched-cand`,
                children: `Candidate`
            }), (0, R.jsxs)(`select`, {
                id: `ats-sched-cand`,
                className: `form-input`,
                value: w,
                onChange: e => T(e.target.value),
                children: [(0, R.jsx)(`option`, {
                    value: ``,
                    children: N.length ? `Choose a candidate…` : `No candidates yet — add one first`
                }), N.map(e => (0, R.jsxs)(`option`, {
                    value: e.id,
                    children: [e.firstName, ` `, e.lastName]
                }, e.id))]
            })]
        }), (0, R.jsxs)(`div`, {
            className: `form-row`,
            children: [(0, R.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, R.jsx)(`label`, {
                    className: `form-label`,
                    children: `Round`
                }), (0, R.jsx)(`select`, {
                    className: `form-input`,
                    value: p,
                    onChange: e => m(e.target.value),
                    children: G.map(e => (0, R.jsx)(`option`, {
                        children: e
                    }, e))
                })]
            }), (0, R.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, R.jsx)(`label`, {
                    className: `form-label`,
                    children: `Type`
                }), (0, R.jsx)(`select`, {
                    className: `form-input`,
                    value: h,
                    onChange: e => g(e.target.value),
                    children: ee.map(([e, t]) => (0, R.jsx)(`option`, {
                        value: t,
                        children: e
                    }, t))
                })]
            })]
        }), (0, R.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, R.jsx)(`span`, {
                className: `form-label`,
                id: `ats-sched-ivs`,
                children: `Interviewers`
            }), (0, R.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 6,
                    flexWrap: `wrap`
                },
                role: `group`,
                "aria-labelledby": `ats-sched-ivs`,
                children: [D.map(e => {
                    let t = O.includes(e.employeeId);
                    return (0, R.jsx)(`button`, {
                        type: `button`,
                        className: `btn ${t?`bp`:`bs`} bxs`,
                        "aria-pressed": t,
                        onClick: () => M(e.employeeId),
                        children: e.name || `Employee ${e.employeeId}`
                    }, e.employeeId)
                }), D.length ? null : (0, R.jsx)(`span`, {
                    style: {
                        fontSize: 11.5,
                        color: `var(--ink-muted)`
                    },
                    children: `No interviewers yet — add people under Settings → Team first.`
                })]
            })]
        }), (0, R.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, R.jsx)(`label`, {
                className: `form-label`,
                children: `Pick a slot`
            }), (0, R.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 6,
                    flexWrap: `wrap`
                },
                children: [_.map((e, t) => (0, R.jsx)(`button`, {
                    type: `button`,
                    className: `btn ${t===v?`bp`:`bs`} bxs`,
                    onClick: () => y(t),
                    children: e.label
                }, e.iso)), (0, R.jsx)(`button`, {
                    type: `button`,
                    className: `btn ${I?`bp`:`bs`} bxs`,
                    onClick: () => y(K),
                    children: `Custom date & time`
                })]
            }), I ? (0, R.jsxs)(`div`, {
                style: {
                    marginTop: 8
                },
                children: [(0, R.jsx)(`label`, {
                    className: `form-label`,
                    htmlFor: `ats-sched-custom`,
                    children: `Date and time`
                }), (0, R.jsx)(`input`, {
                    id: `ats-sched-custom`,
                    className: `form-input`,
                    type: `datetime-local`,
                    value: b,
                    min: q(),
                    "aria-invalid": L.error ? !0 : void 0,
                    "aria-describedby": L.error ? `ats-sched-custom-error` : void 0,
                    onChange: e => C(e.target.value)
                }), L.error ? (0, R.jsx)(`div`, {
                    id: `ats-sched-custom-error`,
                    role: `alert`,
                    style: {
                        color: `var(--danger)`,
                        fontSize: 12,
                        marginTop: 4
                    },
                    children: L.error
                }) : (0, R.jsx)(`span`, {
                    style: {
                        display: `block`,
                        fontSize: 11.5,
                        color: `var(--ink-muted)`,
                        marginTop: 4
                    },
                    children: L.iso ? `Interview at ${c(L.iso,`dayMonth`)}, ${u(L.iso)} (${f()})` : `Pick a date and time — it is saved in your company clock (${f()}).`
                })]
            }) : null]
        }), (0, R.jsxs)(`div`, {
            className: `form-group`,
            style: {
                marginTop: 12
            },
            children: [(0, R.jsx)(`label`, {
                className: `form-label`,
                children: `Meeting link (optional)`
            }), (0, R.jsx)(`input`, {
                className: `form-input`,
                placeholder: `https://meet.google.com/… or office address`,
                value: A,
                onChange: e => j(e.target.value)
            })]
        }), (0, R.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 8,
                marginTop: 4
            },
            children: [(0, R.jsx)(d, {
                children: `✦ Invite`
            }), (0, R.jsx)(`span`, {
                style: {
                    fontSize: 11.5,
                    color: `var(--ink-muted)`
                },
                children: `Calendar invite + WhatsApp reminder sent automatically.`
            })]
        })]
    })
}
var Y = [`Technical`, `Communication`, `Problem Solving`, `Culture Fit`, `Domain`],
    X = [
        [`Strong Yes`, `hire`],
        [`Yes`, `hire`],
        [`Maybe`, `maybe`],
        [`No`, `no_hire`]
    ];

function re({
    open: e,
    onClose: t,
    interviewId: n,
    interviews: r,
    onSubmit: i
}) {
    let [a, o] = (0, S.useState)(Object.fromEntries(Y.map(e => [e, 5]))), [s, c] = (0, S.useState)(0), [l, u] = (0, S.useState)(``), [d, f] = (0, S.useState)(``);
    if (!e) return null;
    let p = r ? ? [],
        m = p.find(e => e.id === d),
        h = n ? ? m ? .id ? ? ``,
        g = Math.round(Object.values(a).reduce((e, t) => e + t, 0) / Y.length * 10) / 10;
    return (0, R.jsxs)(x, {
        open: e,
        onClose: t,
        icon: `📋`,
        title: `Submit scorecard`,
        sub: `Rate each competency 1–5 and give a recommendation.`,
        foot: (0, R.jsxs)(R.Fragment, {
            children: [(0, R.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: t,
                children: `Cancel`
            }), (0, R.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                disabled: !h,
                onClick: () => {
                    h && i({
                        interviewId: h,
                        scores: a,
                        overallRating: g,
                        recommendation: X[s][1],
                        strengths: l,
                        weaknesses: ``,
                        notes: l || null
                    })
                },
                children: `Submit scorecard`
            })]
        }),
        children: [n === void 0 ? (0, R.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, R.jsx)(`label`, {
                className: `form-label`,
                htmlFor: `ats-sc-int`,
                children: `Interview`
            }), (0, R.jsxs)(`select`, {
                id: `ats-sc-int`,
                className: `form-input`,
                value: d,
                onChange: e => f(e.target.value),
                children: [(0, R.jsx)(`option`, {
                    value: ``,
                    children: p.length ? `Choose an interview…` : `No interviews yet — schedule one first`
                }), p.map(e => (0, R.jsx)(`option`, {
                    value: e.id,
                    children: e.label
                }, e.id))]
            })]
        }) : null, Y.map(e => (0, R.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 10,
                padding: `6px 0`
            },
            children: [(0, R.jsx)(`div`, {
                style: {
                    flex: 1,
                    fontSize: 13,
                    fontWeight: 600
                },
                children: e
            }), (0, R.jsx)(`select`, {
                className: `form-input`,
                style: {
                    width: 80
                },
                value: a[e],
                onChange: t => o(n => ({ ...n,
                    [e]: Number(t.target.value)
                })),
                children: [5, 4, 3, 2, 1].map(e => (0, R.jsx)(`option`, {
                    value: e,
                    children: e
                }, e))
            })]
        }, e)), (0, R.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 10,
                padding: `6px 0`
            },
            children: [(0, R.jsx)(`div`, {
                style: {
                    flex: 1,
                    fontSize: 13,
                    fontWeight: 600
                },
                children: `Recommendation`
            }), (0, R.jsx)(`select`, {
                className: `form-input`,
                style: {
                    width: 150
                },
                value: s,
                onChange: e => c(Number(e.target.value)),
                children: X.map(([e], t) => (0, R.jsx)(`option`, {
                    value: t,
                    children: e
                }, e))
            })]
        }), (0, R.jsxs)(`div`, {
            className: `form-group`,
            style: {
                marginTop: 6
            },
            children: [(0, R.jsx)(`label`, {
                className: `form-label`,
                children: `Comments`
            }), (0, R.jsx)(`textarea`, {
                className: `form-input`,
                placeholder: `Strengths, concerns, next steps…`,
                value: l,
                onChange: e => u(e.target.value)
            })]
        })]
    })
}
var Z = [`Skills mismatch`, `Experience below bar`, `Compensation expectations`, `Position filled`, `Better-fit candidate selected`, `Failed assessment`];

function ie({
    open: e,
    onClose: t,
    candidates: n,
    onReject: r
}) {
    let [i, a] = (0, S.useState)(Z[0]);
    if (!e) return null;
    let o = n.length;
    return (0, R.jsx)(x, {
        open: e,
        onClose: t,
        icon: `⚠️`,
        title: `Reject ${o} candidate${o>1?`s`:``}`,
        sub: `A templated rejection email is sent and reason logged for reporting.`,
        foot: (0, R.jsxs)(R.Fragment, {
            children: [(0, R.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: t,
                children: `Cancel`
            }), (0, R.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                onClick: () => r({
                    candidateIds: n.map(e => e.id),
                    reason: i
                }),
                children: `Reject & notify`
            })]
        }),
        children: (0, R.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, R.jsx)(`label`, {
                className: `form-label`,
                children: `Reason`
            }), (0, R.jsx)(`select`, {
                className: `form-input`,
                value: i,
                onChange: e => a(e.target.value),
                children: Z.map(e => (0, R.jsx)(`option`, {
                    children: e
                }, e))
            })]
        })
    })
}

function ae({
    open: e,
    onClose: t,
    offer: n,
    candidateId: r,
    jobId: a,
    candidates: o,
    jobs: s,
    onSave: c,
    onTransition: l
}) {
    let {
        atsL: f
    } = _(), {
        toast: p
    } = i(), [h, g] = (0, S.useState)(!1), [v, y] = (0, S.useState)(`compensation_gap`), [b, C] = (0, S.useState)(``), [w, T] = (0, S.useState)(r), [E, D] = (0, S.useState)(a), [O, k] = (0, S.useState)(n ? .joiningDate ? ? ``), A = n ? Number(n.ctc) : 0, [j, M] = (0, S.useState)(n ? Number(n.baseSalary) : Math.round(A * .75)), [N, P] = (0, S.useState)(n ? .bonus == null ? Math.round(A * .18) : Number(n.bonus)), [F, I] = (0, S.useState)(n ? .joiningBonus == null ? Math.max(0, A - Math.round(A * .75) - Math.round(A * .18)) : Number(n.joiningBonus)), L = !n, z = L ? w : r, B = L ? E : a;
    if (!e) return null;
    let V = (j || 0) + (N || 0) + (F || 0),
        H = n ? .status === `accepted`,
        U = n ? .status === `sent`,
        W = (e, t, n) => (0, R.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 10,
                padding: `5px 0`
            },
            children: [(0, R.jsx)(`div`, {
                style: {
                    flex: 1,
                    fontSize: 13,
                    fontWeight: 600
                },
                children: e
            }), (0, R.jsx)(`span`, {
                style: {
                    color: `var(--ink-muted)`
                },
                children: `₹`
            }), (0, R.jsx)(`input`, {
                className: `form-input`,
                style: {
                    width: 110
                },
                type: `number`,
                value: t,
                onChange: e => n(Number(e.target.value))
            })]
        });
    return (0, R.jsxs)(x, {
        open: e,
        onClose: t,
        icon: `📨`,
        title: n ? `Offer` : `New Offer`,
        sub: `${f(V)} CTC`,
        foot: (0, R.jsxs)(R.Fragment, {
            children: [(0, R.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: t,
                children: `Close`
            }), (0, R.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: () => p({
                    variant: `success`,
                    title: `Offer letter (PDF) generated`
                }),
                children: `Offer letter`
            }), U && l ? (0, R.jsxs)(R.Fragment, {
                children: [(0, R.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs`,
                    onClick: () => g(e => !e),
                    children: `Candidate declined`
                }), (0, R.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp`,
                    onClick: () => {
                        l(n.id, `accepted`), t()
                    },
                    children: `Mark accepted`
                })]
            }) : (0, R.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                onClick: () => H ? p({
                    variant: `success`,
                    title: `Converted to Payroll employee`
                }) : L && (!z || !B) ? p({
                    variant: `error`,
                    title: `Select a candidate and job role`
                }) : c({
                    candidateId: z,
                    jobId: B,
                    ctc: String(V),
                    baseSalary: String(j),
                    bonus: String(N),
                    joiningBonus: String(F),
                    joiningDate: n ? .joiningDate ? ? (O || null),
                    expiryDate: n ? .expiryDate ? ? null
                }),
                children: H ? `Convert to employee` : n ? `Send offer` : `Create offer`
            })]
        }),
        children: [L && o && s ? (0, R.jsxs)(`div`, {
            style: {
                marginBottom: 16
            },
            children: [(0, R.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, R.jsx)(`label`, {
                    className: `form-label`,
                    children: `Candidate`
                }), (0, R.jsxs)(`select`, {
                    className: `form-input`,
                    value: w,
                    onChange: e => T(e.target.value),
                    children: [(0, R.jsx)(`option`, {
                        value: ``,
                        children: `— Select candidate —`
                    }), o.map(e => (0, R.jsxs)(`option`, {
                        value: e.id,
                        children: [e.firstName, ` `, e.lastName, e.email ? ` (${e.email})` : ``]
                    }, e.id))]
                })]
            }), (0, R.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, R.jsx)(`label`, {
                    className: `form-label`,
                    children: `Job Role`
                }), (0, R.jsxs)(`select`, {
                    className: `form-input`,
                    value: E,
                    onChange: e => D(e.target.value),
                    children: [(0, R.jsx)(`option`, {
                        value: ``,
                        children: `— Select role —`
                    }), s.map(e => (0, R.jsxs)(`option`, {
                        value: e.id,
                        children: [e.title, e.dept ? ` · ${e.dept}` : ``]
                    }, e.id))]
                })]
            }), (0, R.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, R.jsx)(`label`, {
                    className: `form-label`,
                    children: `Joining Date`
                }), (0, R.jsx)(`input`, {
                    className: `form-input`,
                    type: `date`,
                    value: O,
                    onChange: e => k(e.target.value)
                })]
            })]
        }) : null, (0, R.jsxs)(`div`, {
            className: `atsx-kpis`,
            style: {
                gridTemplateColumns: `repeat(3,1fr)`
            },
            children: [(0, R.jsx)(m, {
                ic: `💰`,
                val: f(V),
                lbl: `Annual CTC`
            }), (0, R.jsx)(m, {
                ic: `📅`,
                val: n ? .joiningDate ? ? (O || `—`),
                lbl: `Joining`
            }), (0, R.jsx)(m, {
                ic: `🏢`,
                val: n ? .status ? ? `draft`,
                lbl: `Status`
            })]
        }), (0, R.jsxs)(`div`, {
            style: {
                margin: `12px 0`
            },
            children: [(0, R.jsxs)(`div`, {
                className: `atsx-card-t`,
                style: {
                    marginBottom: 8
                },
                children: [`CTC breakdown `, (0, R.jsx)(`small`, {
                    children: `editable — total recomputes live`
                })]
            }), W(`Base salary`, j, M), W(`Performance bonus`, N, P), W(`Joining bonus`, F, I), (0, R.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 10,
                    padding: `8px 0`,
                    borderTop: `1px solid rgba(15,18,30,.08)`,
                    marginTop: 4
                },
                children: [(0, R.jsx)(`div`, {
                    style: {
                        flex: 1,
                        fontSize: 13,
                        fontWeight: 800
                    },
                    children: `Annual CTC`
                }), (0, R.jsx)(`b`, {
                    style: {
                        fontSize: 15,
                        color: `var(--accent)`
                    },
                    children: f(V)
                })]
            })]
        }), h && U && l ? (0, R.jsxs)(`div`, {
            className: `atsx-card`,
            style: {
                margin: `4px 0 12px`,
                border: `1px solid rgba(194,48,48,.3)`
            },
            children: [(0, R.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, R.jsx)(`label`, {
                    className: `form-label`,
                    children: `Decline reason`
                }), (0, R.jsx)(`select`, {
                    className: `form-input`,
                    value: v,
                    onChange: e => y(e.target.value),
                    children: u.map(e => (0, R.jsx)(`option`, {
                        value: e.value,
                        children: e.label
                    }, e.value))
                })]
            }), (0, R.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, R.jsx)(`label`, {
                    className: `form-label`,
                    children: `Details (optional)`
                }), (0, R.jsx)(`textarea`, {
                    className: `form-input`,
                    rows: 2,
                    placeholder: `Any context for reporting…`,
                    value: b,
                    onChange: e => C(e.target.value)
                })]
            }), (0, R.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                onClick: () => {
                    l(n.id, `rejected`, {
                        declineReason: v,
                        declineReasonDetail: b || void 0
                    }), t()
                },
                children: `Confirm decline`
            })]
        }) : null, (0, R.jsxs)(`div`, {
            className: `atsx-ai`,
            children: [(0, R.jsx)(d, {
                children: `✦ Offer → Payroll`
            }), (0, R.jsx)(`div`, {
                style: {
                    fontSize: 12.5,
                    color: `var(--ink)`,
                    marginTop: 6
                },
                children: H ? `Accepted — convert to a Kredily Payroll employee in one click.` : `On acceptance, this offer converts to a Payroll employee automatically.`
            })]
        })]
    })
}

function Q({
    label: e,
    jobs: t,
    value: n,
    onChange: r,
    loading: i,
    error: a
}) {
    let o = !i && !a && t.length === 0,
        s = a ? `Could not load your jobs. Close the dialog and try again.` : o ? `No jobs are available to you yet. Create a job, or ask an admin to add you to one, then reopen this dialog.` : null;
    return (0, R.jsxs)(`div`, {
        className: `form-group`,
        children: [(0, R.jsx)(`label`, {
            className: `form-label`,
            children: e
        }), (0, R.jsx)(`select`, {
            className: `form-input`,
            value: n,
            onChange: e => r(e.target.value),
            disabled: !!(i || a || o),
            children: i ? (0, R.jsx)(`option`, {
                value: ``,
                children: `Loading jobs…`
            }) : a ? (0, R.jsx)(`option`, {
                value: ``,
                children: `Could not load jobs`
            }) : o ? (0, R.jsx)(`option`, {
                value: ``,
                children: `No jobs available`
            }) : t.map(e => (0, R.jsx)(`option`, {
                value: e.id,
                children: e.title
            }, e.id))
        }), s ? (0, R.jsx)(`div`, {
            style: {
                fontSize: 11.5,
                color: `var(--ink-muted)`,
                marginTop: 5
            },
            children: s
        }) : null]
    })
}

function $({
    msg: e
}) {
    return (0, R.jsx)(`div`, {
        role: `alert`,
        style: {
            fontSize: 11.5,
            color: `#c23030`,
            marginTop: 5
        },
        children: e
    })
}

function oe({
    open: e,
    onClose: t,
    jobs: n,
    jobsLoading: r,
    jobsError: i,
    parsed: a,
    fromCv: o,
    onSave: s
}) {
    let [c, l] = (0, S.useState)(a ? .firstName ? ? ``), [u, f] = (0, S.useState)(a ? .lastName ? ? ``), [p, m] = (0, S.useState)(a ? .email ? ? ``), [h, g] = (0, S.useState)(a ? .phone ? ? ``), [_, v] = (0, S.useState)(a ? .currentCompany ? ? ``), [y, b] = (0, S.useState)(a ? .currentTitle ? ? ``), [C, w] = (0, S.useState)(a ? .totalExp == null ? `` : String(Math.round(a.totalExp / 12 * 10) / 10)), [T, E] = (0, S.useState)((a ? .skills ? ? []).join(`, `)), [D, O] = (0, S.useState)(``), k = D || n[0] ? .id || ``, [A, j] = (0, S.useState)({}), [M, N] = (0, S.useState)(e);
    if (e !== M && (N(e), e && (l(a ? .firstName ? ? ``), f(a ? .lastName ? ? ``), m(a ? .email ? ? ``), g(a ? .phone ? ? ``), v(a ? .currentCompany ? ? ``), b(a ? .currentTitle ? ? ``), w(a ? .totalExp == null ? `` : String(Math.round(a.totalExp / 12 * 10) / 10)), E((a ? .skills ? ? []).join(`, `)), O(``), j({}))), !e) return null;
    let P = () => {
        let e = {};
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.trim()) || (e.email = `Enter a valid email address.`);
        let t = h.trim();
        if (t) {
            let n = (t.match(/\d/g) ? ? []).length;
            (!/^\+?[\d\s\-().]+$/.test(t) || n < 7 || n > 15) && (e.phone = `Enter a valid phone number (7–15 digits).`)
        }
        if (C.trim()) {
            let t = parseFloat(C);
            (!Number.isFinite(t) || t < 0 || t > 60) && (e.exp = `Experience must be between 0 and 60 years.`)
        }
        return j(e), Object.keys(e).length === 0
    };
    return (0, R.jsxs)(x, {
        open: e,
        onClose: t,
        icon: `👤`,
        title: o ? `New candidate from CV` : `Add candidate`,
        sub: o ? `Kai parsed the resume — review the extracted fields, pick the job, and create.` : `Add a candidate manually to a job pipeline.`,
        foot: (0, R.jsxs)(R.Fragment, {
            children: [(0, R.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: t,
                children: `Cancel`
            }), (0, R.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                disabled: !c.trim() || !p.trim() || !k,
                onClick: () => {
                    if (!P()) return;
                    let e = parseFloat(C);
                    s({
                        job_id: k,
                        first_name: c.trim(),
                        last_name: u.trim(),
                        email: p.trim(),
                        phone: h.trim(),
                        current_company: _.trim(),
                        current_title: y.trim(),
                        total_experience: Number.isFinite(e) ? Math.round(e * 12) : void 0,
                        skills: T.split(`,`).map(e => e.trim()).filter(Boolean),
                        source: o ? `resume_upload` : `website`
                    })
                },
                children: `Create candidate`
            })]
        }),
        children: [o ? (0, R.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 8,
                marginBottom: 10
            },
            children: [(0, R.jsx)(d, {
                children: `✦ Kai`
            }), (0, R.jsx)(`span`, {
                style: {
                    fontSize: 11.5,
                    color: `var(--ink-muted)`
                },
                children: `Fields below were extracted from the resume — edit anything that looks off.`
            })]
        }) : null, (0, R.jsxs)(`div`, {
            className: `form-row`,
            children: [(0, R.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, R.jsx)(`label`, {
                    className: `form-label`,
                    children: `First name`
                }), (0, R.jsx)(`input`, {
                    className: `form-input`,
                    value: c,
                    onChange: e => l(e.target.value)
                })]
            }), (0, R.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, R.jsx)(`label`, {
                    className: `form-label`,
                    children: `Last name`
                }), (0, R.jsx)(`input`, {
                    className: `form-input`,
                    value: u,
                    onChange: e => f(e.target.value)
                })]
            })]
        }), (0, R.jsxs)(`div`, {
            className: `form-row`,
            children: [(0, R.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, R.jsx)(`label`, {
                    className: `form-label`,
                    children: `Email`
                }), (0, R.jsx)(`input`, {
                    className: `form-input`,
                    type: `email`,
                    value: p,
                    "aria-invalid": !!A.email,
                    onChange: e => {
                        m(e.target.value), A.email && j(e => ({ ...e,
                            email: void 0
                        }))
                    }
                }), A.email ? (0, R.jsx)($, {
                    msg: A.email
                }) : null]
            }), (0, R.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, R.jsx)(`label`, {
                    className: `form-label`,
                    children: `Phone`
                }), (0, R.jsx)(`input`, {
                    className: `form-input`,
                    value: h,
                    "aria-invalid": !!A.phone,
                    onChange: e => {
                        g(e.target.value), A.phone && j(e => ({ ...e,
                            phone: void 0
                        }))
                    }
                }), A.phone ? (0, R.jsx)($, {
                    msg: A.phone
                }) : null]
            })]
        }), (0, R.jsxs)(`div`, {
            className: `form-row`,
            children: [(0, R.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, R.jsx)(`label`, {
                    className: `form-label`,
                    children: `Current company`
                }), (0, R.jsx)(`input`, {
                    className: `form-input`,
                    value: _,
                    onChange: e => v(e.target.value)
                })]
            }), (0, R.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, R.jsx)(`label`, {
                    className: `form-label`,
                    children: `Current title`
                }), (0, R.jsx)(`input`, {
                    className: `form-input`,
                    value: y,
                    onChange: e => b(e.target.value)
                })]
            })]
        }), (0, R.jsxs)(`div`, {
            className: `form-row`,
            children: [(0, R.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, R.jsx)(`label`, {
                    className: `form-label`,
                    children: `Experience (years)`
                }), (0, R.jsx)(`input`, {
                    className: `form-input`,
                    type: `number`,
                    min: `0`,
                    step: `0.5`,
                    value: C,
                    "aria-invalid": !!A.exp,
                    onChange: e => {
                        w(e.target.value), A.exp && j(e => ({ ...e,
                            exp: void 0
                        }))
                    }
                }), A.exp ? (0, R.jsx)($, {
                    msg: A.exp
                }) : null]
            }), (0, R.jsx)(Q, {
                label: `Job`,
                jobs: n,
                value: k,
                onChange: O,
                loading: r,
                error: i
            })]
        }), (0, R.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, R.jsx)(`label`, {
                className: `form-label`,
                children: `Skills (comma-separated)`
            }), (0, R.jsx)(`input`, {
                className: `form-input`,
                value: T,
                onChange: e => E(e.target.value)
            })]
        })]
    })
}

function se({
    open: e,
    onClose: t,
    jobs: n,
    jobsLoading: r,
    jobsError: i
}) {
    let a = h(),
        [s, l] = (0, S.useState)(``),
        [u, d] = (0, S.useState)(null),
        [f, p] = (0, S.useState)(null),
        [m, g] = (0, S.useState)(null),
        [_, v] = (0, S.useState)(0),
        [y, b] = (0, S.useState)(!1),
        C = s || n[0] ? .id || ``;
    if (!e) return null;
    let w = async () => {
            b(!0);
            try {
                let e = await o.fetchCandidateCsvTemplate(),
                    t = URL.createObjectURL(e),
                    n = document.createElement(`a`);
                n.href = t, n.download = `candidate_import_template.csv`, document.body.appendChild(n), n.click(), n.remove(), URL.revokeObjectURL(t)
            } catch (e) {
                g(e instanceof c ? e.message : `Could not download the template. Try again, or contact support.`)
            } finally {
                b(!1)
            }
        },
        T = () => {
            d(null), p(null), g(null), v(e => e + 1)
        },
        E = () => {
            a.isPending || (T(), l(``), t())
        },
        D = () => {
            !u || !C || (g(null), a.mutate({
                jobId: C,
                file: u
            }, {
                onSuccess: e => p(e ? ? {}),
                onError: e => g(e instanceof Error ? e.message : `Import failed. Try again.`)
            }))
        },
        O = f ? .errors ? ? [],
        k = (f ? .imported ? ? 0) === 0 && O.length > 0;
    return (0, R.jsx)(x, {
        open: e,
        onClose: E,
        icon: `⬆`,
        title: `Import candidates`,
        sub: `Upload a CSV of candidates into one job's pipeline. Good rows import; rows that can't be imported come back in an error file you can fix and upload again.`,
        foot: f ? (0, R.jsxs)(R.Fragment, {
            children: [(0, R.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: T,
                children: `Import another file`
            }), (0, R.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                onClick: E,
                children: `Done`
            })]
        }) : (0, R.jsxs)(R.Fragment, {
            children: [(0, R.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                disabled: a.isPending,
                onClick: E,
                children: `Cancel`
            }), (0, R.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                disabled: !u || !C || a.isPending,
                onClick: D,
                children: a.isPending ? `Importing…` : `Import candidates`
            })]
        }),
        children: f ? (0, R.jsxs)(R.Fragment, {
            children: [(0, R.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, R.jsx)(`label`, {
                    className: `form-label`,
                    children: `Result`
                }), k ? (0, R.jsx)(`div`, {
                    style: {
                        fontSize: 14,
                        fontWeight: 700,
                        marginBottom: 4
                    },
                    children: `No candidates were imported`
                }) : null, k ? null : (0, R.jsxs)(`div`, {
                    style: {
                        fontSize: 12.5
                    },
                    children: [(0, R.jsx)(`strong`, {
                        children: f.imported ? ? 0
                    }), ` candidate`, (f.imported ? ? 0) === 1 ? `` : `s`, ` imported`, O.length > 0 ? (0, R.jsxs)(R.Fragment, {
                        children: [` · `, (0, R.jsx)(`strong`, {
                            children: O.length
                        }), ` row`, O.length === 1 ? `` : `s`, ` rejected`]
                    }) : null, f.message ? (0, R.jsx)(`div`, {
                        style: {
                            color: `var(--ink-muted)`,
                            marginTop: 4
                        },
                        children: f.message
                    }) : null]
                }), f.notice ? (0, R.jsx)(`div`, {
                    style: {
                        fontSize: 12,
                        color: `var(--warning)`,
                        marginTop: 6
                    },
                    children: f.notice
                }) : null]
            }), (0, R.jsx)(H, {
                errors: O,
                dataTruncated: !!f.data_truncated,
                columnsTruncated: !!f.columns_truncated
            })]
        }) : (0, R.jsxs)(R.Fragment, {
            children: [(0, R.jsx)(Q, {
                label: `Job (imported candidates join this pipeline)`,
                jobs: n,
                value: C,
                onChange: l,
                loading: r,
                error: i
            }), (0, R.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, R.jsx)(`label`, {
                    className: `form-label`,
                    children: `CSV file (UTF-8, max 2 MB / 2,000 rows)`
                }), (0, R.jsx)(`input`, {
                    className: `form-input`,
                    type: `file`,
                    accept: `.csv,text/csv`,
                    onChange: e => d(e.target.files ? .[0] ? ? null)
                }, _)]
            }), (0, R.jsxs)(`div`, {
                style: {
                    fontSize: 11.5,
                    color: `var(--ink-muted)`,
                    marginBottom: 4
                },
                children: [`Required columns: `, (0, R.jsx)(`code`, {
                    children: `first_name`
                }), `, `, (0, R.jsx)(`code`, {
                    children: `email`
                }), `. Optional: last_name, phone, source, source_detail, current_company, current_title, current_ctc, expected_ctc, notice_period, total_experience, relevant_experience, skills.`, ` `, (0, R.jsx)(`code`, {
                    children: `source_detail`
                }), ` accepts a LinkedIn profile URL (e.g.\xA0linkedin.com/in/name). Excel sheets: save as CSV first.`]
            }), (0, R.jsx)(`div`, {
                style: {
                    marginBottom: 8
                },
                children: (0, R.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bxs`,
                    onClick: w,
                    disabled: y,
                    children: y ? `Preparing…` : `⬇ Download template`
                })
            }), m ? (0, R.jsx)(`div`, {
                className: `form-group`,
                style: {
                    color: `var(--danger, #c0392b)`,
                    fontSize: 12
                },
                children: m
            }) : null]
        })
    })
}

function ce({
    open: e,
    onClose: t,
    jobTitle: n,
    loading: r,
    result: a
}) {
    let {
        toast: o
    } = i(), [s, c] = (0, S.useState)(null);
    if (!e) return null;
    let l = a ? .top_5 ? ? [];
    return (0, R.jsx)(x, {
        open: e,
        onClose: t,
        icon: `✦`,
        title: `Top ${l.length||5} matches · ${n}`,
        sub: `Kai Auto-Pilot — ranked by skills, experience and stage signals.`,
        foot: (0, R.jsxs)(R.Fragment, {
            children: [(0, R.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: t,
                children: `Close`
            }), (0, R.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                disabled: r,
                onClick: () => {
                    if (l.length === 0) {
                        o({
                            variant: `error`,
                            title: `No eligible candidates available`
                        });
                        return
                    }
                    c((l.find(e => e.outreach_email_body) ? ? l[0]).candidate_id), o({
                        variant: `info`,
                        title: `Review each ✉ Draft below and send from the candidate — bulk queueing arrives with Auto-Pilot`
                    })
                },
                children: `Queue all outreach`
            })]
        }),
        children: r ? (0, R.jsx)(`div`, {
            style: {
                padding: `18px 0`,
                fontSize: 13,
                color: `var(--ink-muted)`
            },
            children: `✦ Kai is analysing the candidate pool…`
        }) : l.length === 0 ? (0, R.jsx)(`div`, {
            style: {
                padding: `18px 0`,
                fontSize: 13,
                color: `var(--ink-muted)`
            },
            children: a ? .job_insights ? ? `No candidates to analyse for this job yet.`
        }) : (0, R.jsxs)(R.Fragment, {
            children: [a ? .job_insights ? (0, R.jsx)(`div`, {
                style: {
                    fontSize: 12.5,
                    color: `var(--ink-muted)`,
                    marginBottom: 6
                },
                children: a.job_insights
            }) : null, l.map((e, t) => (0, R.jsxs)(`div`, {
                children: [(0, R.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 11,
                        padding: `10px 0`,
                        borderTop: `1px solid rgba(15,18,30,.07)`
                    },
                    children: [(0, R.jsx)(`span`, {
                        style: {
                            fontSize: 13,
                            fontWeight: 800,
                            color: `var(--ink-muted)`,
                            width: 18
                        },
                        children: t + 1
                    }), (0, R.jsx)(p, {
                        name: e.name
                    }), (0, R.jsxs)(`div`, {
                        style: {
                            flex: 1
                        },
                        children: [(0, R.jsx)(`div`, {
                            style: {
                                fontSize: 13,
                                fontWeight: 700
                            },
                            children: e.name
                        }), (0, R.jsx)(`div`, {
                            style: {
                                fontSize: 11,
                                color: `var(--ink-subtle)`
                            },
                            children: e.reasoning ? ? ``
                        })]
                    }), e.score == null ? null : (0, R.jsx)(f, {
                        pct: e.score
                    }), (0, R.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        onClick: () => c(s === e.candidate_id ? null : e.candidate_id),
                        children: `✉ Draft`
                    })]
                }), s === e.candidate_id && e.outreach_email_body ? (0, R.jsxs)(`div`, {
                    style: {
                        margin: `0 0 8px 29px`,
                        padding: `8px 10px`,
                        fontSize: 12,
                        lineHeight: 1.5,
                        background: `rgba(15,18,30,.04)`,
                        borderRadius: 8
                    },
                    children: [(0, R.jsx)(`b`, {
                        children: e.outreach_email_subject ? ? `Outreach`
                    }), (0, R.jsx)(`div`, {
                        style: {
                            marginTop: 4,
                            whiteSpace: `pre-wrap`
                        },
                        children: e.outreach_email_body
                    })]
                }) : null]
            }, e.candidate_id))]
        })
    })
}
export {
    ae as a, re as c, W as i, oe as n, ie as o, se as r, ne as s, ce as t
};