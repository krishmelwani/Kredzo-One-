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
    T as i,
    f as a,
    p as o,
    t as s
} from "./useQuery-DNYBQ5CA.js";
import {
    t as c
} from "./useMutation-BkznPyBG.js";
import {
    n as l,
    s as u
} from "./client-CDgxSnfv.js";
import {
    j as d
} from "./useAuth-DkEkuI-s.js";
import {
    n as f
} from "./OrgLocaleProvider-DNA7X0rP.js";
import {
    n as p
} from "./Toast-3fL0CG5X.js";
import {
    i as m,
    t as h
} from "./ui-DNbO7hJK.js";
import {
    a as g
} from "./flags-cTElMGO7.js";
import "./flags-NQsAO1qb.js";
import {
    t as _
} from "./ConfirmDialog-DgihC2Up.js";
import {
    a as v,
    i as y,
    n as b,
    o as x,
    s as S,
    t as C
} from "./dist-CyobRlBJ2.js";
import {
    n as w,
    t as T
} from "./Modal-C3p2NS52.js";
import {
    c as E,
    d as D,
    f as O,
    g as k,
    h as A,
    l as j,
    m as M,
    o as N,
    r as P,
    s as F
} from "./schemas-0EXweDvc.js";
import {
    n as I
} from "./anchors-4hyAoLnb.js";
import {
    t as L
} from "./useDebounce-DbuPVcLN.js";
import {
    o as R
} from "./api-J6LtgQA3.js";
import {
    _o as z,
    li as B,
    qo as V
} from "./index-BxvwRR6o.js";
import {
    n as ee,
    r as H,
    t as te
} from "./use-export-download-Dm26w4Eq.js";
var U = e(t(), 1),
    W = n(),
    ne = [`goals_std`, `okr`, `cadence_multi`, `skip`, `peers`, `anonymity`, `qtypes`, `anchors`, `feedback`, `oneonone`, `nudges`, `ack`, `dispute`, `calib_norm`, `calib_session`, `payroll`, `promo`, `pip`, `career`, `ai_draft`, `ai_bias`, `mobile`, `att_context`];
O(Object.fromEntries(ne.map(e => [e, F()])));
var re = [{
        group: `Goals`,
        items: [{
            key: `goals_std`,
            title: `Goal depth — targets & progress`,
            hint: `Target / actual / unit / due date / status, check-ins. Off = KRA name + weight only.`
        }, {
            key: `okr`,
            title: `OKR mode & alignment tree`,
            hint: `Key results on each goal, an "Aligns to" objective per goal, and goals grouped by the objective they align to.`,
            requires: [`goals_std`]
        }, {
            key: `cadence_multi`,
            title: `Non-annual cycles`,
            hint: `Half-yearly, quarterly, probation, project, anniversary-based.`
        }]
    }, {
        group: `Raters & forms`,
        items: [{
            key: `skip`,
            title: `Skip-level approval`,
            hint: `After the manager, the department head approves the review or adjusts the rating (skipped when the head is the manager).`
        }, {
            key: `peers`,
            title: `Peer & upward raters (360°)`,
            hint: `Nomination → manager approval, rater weights, reviewer queue.`
        }, {
            key: `anonymity`,
            title: `Anonymous rater pools`,
            hint: `Peer responses reach the employee unnamed, and only once at least 3 peers have responded.`,
            requires: [`peers`]
        }, {
            key: `qtypes`,
            title: `Question types`,
            hint: `Text, MCQ, boolean alongside ratings.`
        }, {
            key: `anchors`,
            title: `Behavioural anchors`,
            hint: `Descriptor per scale point per competency.`,
            requires: [`qtypes`]
        }]
    }, {
        group: `Continuous layer`,
        items: [{
            key: `feedback`,
            title: `Anytime feedback & recognition`,
            hint: `Praise / constructive / request, tagged to competencies. Writes evidence.`
        }, {
            key: `oneonone`,
            title: `1:1s with shared agendas`,
            hint: `Scheduled 1:1s, talking points, carried-forward action items.`
        }, {
            key: `nudges`,
            title: `Coaching nudges`,
            hint: `Observational only — "goal not updated in 21 days". Never inferential.`,
            requires: [`goals_std`]
        }, {
            key: `att_context`,
            title: `Attendance & leave context`,
            hint: `Days present, leaves taken and loss-of-pay for the review window, shown beside the review as context. Never scored, never a rating input.`
        }]
    }, {
        group: `Sign-off & calibration`,
        items: [{
            key: `ack`,
            title: `Employee acknowledgement`,
            hint: `Employee acknowledges the released rating.`
        }, {
            key: `dispute`,
            title: `Dispute flag & reopen flow`,
            hint: `Acknowledge with disagreement; HR-approved reopen.`,
            requires: [`ack`]
        }, {
            key: `calib_norm`,
            title: `Normalization & forced curve`,
            hint: `Forced curve & tolerance gate — target distribution, soft/hard enforcement, setup-wizard choice per cycle. Automatic normalization comes in a later release.`
        }, {
            key: `calib_session`,
            title: `Live calibration session`,
            hint: `Committee mode, 9-box reposition, inline override with mandatory justification.`,
            requires: [`calib_norm`]
        }]
    }, {
        group: `Downstream & AI`,
        items: [{
            key: `payroll`,
            title: `Payroll rating handoff`,
            hint: `Final rating + recommended range → Kredily Payroll. Payroll owns bands, % and letters.`
        }, {
            key: `promo`,
            title: `Talent: promotion & succession`,
            hint: `Configurable promotion-candidate list, succession bench.`
        }, {
            key: `pip`,
            title: `PIP / growth plans`,
            hint: `Structured improvement plans with checkpoints.`
        }, {
            key: `career`,
            title: `Career profile`,
            hint: `Aspirations, preferred next role, interests.`
        }, {
            key: `ai_draft`,
            title: `AI review drafting`,
            hint: `Evidence-grounded drafts, human edit required, labelled. Never sets a rating.`
        }, {
            key: `ai_bias`,
            title: `AI quality & bias checks`,
            hint: `Advisory flags on vague or biased language.`,
            requires: [`feedback`]
        }, {
            key: `mobile`,
            title: `Mobile & WhatsApp surface`,
            hint: `Self-review, feedback and check-ins on mobile / WhatsApp.`
        }]
    }],
    ie = Object.fromEntries(re.flatMap(e => e.items.map(e => [e.key, e]))),
    ae = {
        simple: {
            label: `Simple appraisal`,
            icon: `📋`,
            blurb: `The legacy form, online: KRA · skills · questions, self → manager (dept-head approval with Skip-level approval on), annual, 9-box & bell-curve view. Zero-shock default for existing customers.`,
            on: []
        },
        standard: {
            label: `Standard`,
            icon: `🎯`,
            blurb: `Goals with targets, quarterly cycles, question types, anytime feedback, skip-level approval, coaching nudges, acknowledgement, normalization wizard, payroll handoff, AI review drafting.`,
            on: [`goals_std`, `cadence_multi`, `skip`, `qtypes`, `feedback`, `ack`, `calib_norm`, `payroll`, `ai_draft`, `ai_bias`, `mobile`, `nudges`]
        },
        full: {
            label: `Full`,
            icon: `🚀`,
            blurb: `Everything available: OKRs & alignment, 360° with anonymity, 1:1s, live calibration, dispute flow, talent & PIP, AI review drafting.`,
            on: ne
        }
    },
    oe = e => Object.fromEntries(ne.map(t => [t, ae[e].on.includes(t)])),
    se = oe(`full`),
    ce = e => {
        for (let t of [`simple`, `standard`, `full`])
            if (ne.every(n => e[n] === ae[t].on.includes(n))) return t;
        return `custom`
    },
    le = e => e ? .okr ? `Goals / OKRs` : e ? .goals_std ? `Goals` : `My KRAs`,
    G = (e, t, n) => !e.needs || e.needs.every(r => (e.scope === `cycle` ? n : t)[r]);

function ue(e, t, n = t) {
    return e.find(e => G(e, t, n)) ? ? e[0]
}
var de = (e, t, n = t) => e.filter(e => G(e, t, n));

function fe(e, t, n, r = n) {
    let i = de(e, n, r).find(e => e.key === t);
    return i ? {
        key: i.key,
        redirected: !1
    } : {
        key: ue(e, n, r).key,
        redirected: !0
    }
}
var pe = (0, U.createContext)(null);

function me({
    value: e,
    children: t
}) {
    return (0, W.jsx)(pe.Provider, {
        value: e ? ? null,
        children: t
    })
}

function he() {
    let e = (0, U.useContext)(pe),
        t = e ? .switches ? ? se,
        n = ge(e);
    return {
        sw: t,
        cycleSw: n,
        info: e,
        on: (...e) => e.every(e => t[e]),
        onCycle: (...e) => e.every(e => n[e])
    }
}

function ge(e) {
    let t = e ? .switches ? ? se;
    return e ? .cycle_switches ? { ...t,
        ...e.cycle_switches
    } : t
}

function _e(e, t, n) {
    if (!t || t.id === n) return e;
    let r = t.config ? .switches,
        {
            cycle_switches: i,
            cycle_source: a,
            ...o
        } = e;
    return r ? { ...o,
        cycle_switches: r,
        cycle_source: `cycle`
    } : { ...o,
        cycle_switches: e.switches,
        cycle_source: `company`
    }
}

function K({
    needs: e,
    scope: t = `company`,
    children: n
}) {
    let {
        on: r,
        onCycle: i
    } = he(), a = Array.isArray(e) ? e : [e];
    return (t === `cycle` ? i(...a) : r(...a)) ? (0, W.jsx)(W.Fragment, {
        children: n
    }) : null
}

function ve({
    needs: e,
    scope: t = `company`,
    children: n
}) {
    let {
        on: r,
        onCycle: i
    } = he(), a = Array.isArray(e) ? e : [e];
    return (t === `cycle` ? i(...a) : r(...a)) ? null : (0, W.jsx)(W.Fragment, {
        children: n
    })
}

function ye({
    onClick: e
}) {
    let {
        info: t
    } = he();
    if (!t) return null;
    let n = t.preset === `custom` ? `Custom preset` : ae[t.preset].label,
        r = t.source === `cycle` ? `Capabilities frozen for the active cycle at launch` : `Company capabilities — live now (no running cycle holds a frozen configuration)`;
    return e ? (0, W.jsxs)(`button`, {
        type: `button`,
        className: `pms-cyc pms-preset-chip`,
        onClick: e,
        title: r,
        "aria-label": `Capability preset: ${n} — open Config`,
        style: {
            fontFamily: `inherit`,
            lineHeight: `inherit`
        },
        children: [`🧩 `, (0, W.jsx)(`b`, {
            children: n
        })]
    }) : (0, W.jsxs)(`span`, {
        className: `pms-cyc`,
        title: r,
        children: [`🧩 `, (0, W.jsx)(`b`, {
            children: n
        })]
    })
}

function be({
    title: e,
    subtitle: t,
    cycle: n,
    actionLabel: r,
    onAction: i,
    actions: a,
    preset: o,
    children: s
}) {
    return (0, W.jsxs)(`div`, {
        className: `pms-hdr`,
        children: [(0, W.jsxs)(`div`, {
            className: `pms-hdr-top`,
            children: [(0, W.jsxs)(`div`, {
                className: `pms-title`,
                children: [(0, W.jsx)(`h2`, {
                    children: e
                }), (0, W.jsx)(`p`, {
                    children: t
                })]
            }), (0, W.jsxs)(`div`, {
                className: `pms-hdr-actions`,
                children: [o, (0, W.jsx)(`span`, {
                    className: `pms-cyc`,
                    children: n
                }), a ? ? (r ? (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    onClick: i,
                    children: r
                }) : null)]
            })]
        }), s]
    })
}

function xe({
    tabs: e,
    active: t,
    onChange: n,
    panel: r
}) {
    let {
        sw: i,
        cycleSw: a
    } = he();
    return (0, W.jsxs)(W.Fragment, {
        children: [(0, W.jsx)(`div`, {
            className: `pms-subtabs`,
            role: `tablist`,
            "aria-label": `Performance sections`,
            ...I(`pms.tabs`),
            children: de(e, i, a).map(e => (0, W.jsx)(`button`, {
                type: `button`,
                role: `tab`,
                "aria-selected": t === e.key,
                className: `pms-stab${t===e.key?` active`:``}`,
                onClick: () => n(e.key),
                children: e.label
            }, e.key))
        }), (0, W.jsx)(R, {
            route: `/pms`,
            tab: t,
            panel: r
        })]
    })
}

function Se({
    screen: e,
    mvp: t
}) {
    return (0, W.jsxs)(`div`, {
        className: `p2-card`,
        style: {
            textAlign: `center`,
            padding: `48px 18px`
        },
        children: [(0, W.jsx)(`div`, {
            style: {
                fontSize: 14,
                fontWeight: 700
            },
            children: e
        }), (0, W.jsx)(`div`, {
            className: `pms-muted`,
            style: {
                marginTop: 6
            },
            children: t ? `Building in this slice…` : `Phase 2 — not in the MVP scope.`
        })]
    })
}
var Ce = [`selfreview`, `selfappraisal`, `selfassessment`, `self`],
    we = [`peer360`, `peerreview`, `peers`, `peer`, `360`, `360feedback`, `multirater`];

function Te(e, t, n) {
    let r = (e ? ? []).findIndex(e => n.includes(e.toLowerCase().replace(/[^a-z0-9]/g, ``)));
    return r < 0 || (t ? ? 0) >= r
}

function Ee(e, t) {
    return Te(e, t, Ce)
}

function De(e, t) {
    return Te(e, t, we)
}

function Oe(e) {
    return e ? .find(e => e.role === `Self` && e.subject_id === void 0)
}

function ke(e) {
    return e ? .status === `open` ? typeof e.can_submit == `boolean` ? !e.can_submit : e.due.trim().toLowerCase() === `overdue` : !1
}

function Ae(e) {
    if (e == null) return !0;
    let t = e.trim().toLowerCase();
    return !(t.startsWith(`draft`) || t.startsWith(`signed off`) || t.startsWith(`closed`))
}

function je(e) {
    let t = null;
    for (let n of e) {
        if (n.status === `done`) continue;
        let e = (n.due || ``).trim().toLowerCase(),
            r = /^in (\d+) days?$/.exec(e),
            i = e === `overdue` ? {
                days: -1,
                value: `overdue`
            } : e === `due today` ? {
                days: 0,
                value: `today`
            } : r ? {
                days: Number(r[1]),
                value: `${r[1]}d`
            } : null;
        i && (t === null || i.days < t.days) && (t = { ...i,
            task: n
        })
    }
    return t && {
        value: t.value,
        task: t.task
    }
}

function Me(e) {
    if (!e) return null;
    let t = (e.stages ? ? []).findIndex(e => e.toLowerCase().replace(/[^a-z0-9]/g, ``).startsWith(`calib`));
    return t < 0 || (e.status ? ? ``).trim().toLowerCase().startsWith(`draft`) ? null : Ae(e.status) ? e.current_stage_index < t ? `upcoming` : e.current_stage_index === t ? `open` : `done` : `done`
}

function Ne(e) {
    let t = (e.status ? ? ``).trim();
    return t.toLowerCase().startsWith(`draft`) || !Ae(e.status) ? t : e.stage_label
}
var Pe = [`Goal-setting`, `Self-review`, `Manager review`, `Peer / 360`, `Calibration`, `Sign-off`];

function Fe({
    current: e,
    stages: t = Pe
}) {
    return (0, W.jsx)(`div`, {
        className: `pms-steps`,
        children: t.map((t, n) => (0, W.jsxs)(`span`, {
            style: {
                display: `contents`
            },
            children: [n ? (0, W.jsx)(`span`, {
                className: `pms-conn`
            }) : null, (0, W.jsxs)(`span`, {
                className: `pms-step ${n<e?`done`:n===e?`cur`:``}`,
                children: [(0, W.jsx)(`span`, {
                    className: `pms-step-dot`
                }), t]
            })]
        }, t))
    })
}

function Ie({
    pct: e,
    grad: t
}) {
    return (0, W.jsx)(`div`, {
        className: `pms-bar`,
        children: (0, W.jsx)(`div`, {
            className: `pms-bar-fill`,
            style: {
                width: `${Math.max(0,Math.min(100,e))}%`,
                background: t || `linear-gradient(90deg,var(--accent),var(--accent-2))`
            }
        })
    })
}

function q({
    children: e,
    cls: t = `ci`
}) {
    return (0, W.jsx)(`span`, {
        className: `chip ${t}`,
        children: e
    })
}

function J({
    label: e,
    value: t,
    sub: n,
    cls: r,
    valColor: i
}) {
    return (0, W.jsxs)(`div`, {
        className: r ? `pms-kpi ${r}` : `pms-kpi`,
        children: [(0, W.jsx)(`div`, {
            className: `pms-kpi-lbl`,
            children: e
        }), (0, W.jsx)(`div`, {
            className: `pms-kpi-val`,
            style: i ? {
                color: i
            } : void 0,
            children: t
        }), (0, W.jsx)(`div`, {
            className: `pms-kpi-sub`,
            children: n
        })]
    })
}

function Y({
    title: e,
    aside: t,
    style: n,
    children: r
}) {
    return (0, W.jsxs)(`div`, {
        className: `p2-card`,
        style: n,
        children: [e == null ? null : (0, W.jsxs)(`div`, {
            className: `p2-card-title`,
            children: [e, t == null ? null : (0, W.jsx)(`span`, {
                style: {
                    marginLeft: `auto`,
                    display: `inline-flex`,
                    alignItems: `center`,
                    gap: 8
                },
                children: t
            })]
        }), r]
    })
}
var Le = [`5-point`, `10-point`, `4-point`, `3-point`],
    Re = e => e ? .scale_points && e.scale_points > 0 ? e.scale_points : 5,
    ze = (e, t) => Math.max(0, Math.min(100, e / (t > 0 ? t : 5) * 100));

function Be({
    open: e,
    onOpenChange: t,
    score: n
}) {
    return (0, W.jsx)(T, {
        open: e,
        onOpenChange: t,
        icon: `📊`,
        title: `How your score is computed`,
        subtitle: `Section weights and contributions to your composite rating.`,
        size: `narrow`,
        children: (0, W.jsxs)(`div`, {
            className: `pms-portal`,
            children: [(0, W.jsxs)(`table`, {
                className: `pms-t`,
                children: [(0, W.jsx)(`thead`, {
                    children: (0, W.jsxs)(`tr`, {
                        children: [(0, W.jsx)(`th`, {
                            children: `Section`
                        }), (0, W.jsx)(`th`, {
                            children: `Score`
                        }), (0, W.jsx)(`th`, {
                            children: `Weight`
                        }), (0, W.jsx)(`th`, {
                            children: `Contribution`
                        })]
                    })
                }), (0, W.jsxs)(`tbody`, {
                    children: [n.sections.map(e => (0, W.jsxs)(`tr`, {
                        children: [(0, W.jsx)(`td`, {
                            children: e.name
                        }), (0, W.jsxs)(`td`, {
                            children: [e.score.toFixed(1), `/`, Re(n)]
                        }), (0, W.jsxs)(`td`, {
                            children: [e.weight, `%`]
                        }), (0, W.jsx)(`td`, {
                            children: (0, W.jsx)(`b`, {
                                children: (e.score * e.weight / 100).toFixed(2)
                            })
                        })]
                    }, e.name)), (0, W.jsxs)(`tr`, {
                        children: [(0, W.jsx)(`td`, {
                            colSpan: 3,
                            children: (0, W.jsx)(`b`, {
                                children: `Composite`
                            })
                        }), (0, W.jsx)(`td`, {
                            children: (0, W.jsx)(`b`, {
                                children: n.composite.toFixed(2)
                            })
                        })]
                    })]
                })]
            }), (0, W.jsxs)(`div`, {
                className: `pms-kpi-sub`,
                style: {
                    marginTop: 10
                },
                children: [`Potential (`, (0, W.jsx)(`b`, {
                    children: n.potential
                }), `) is captured separately and feeds the 9-box — never blended into performance.`]
            })]
        })
    })
}

function Ve({
    what: e,
    error: t,
    onRetry: n
}) {
    return (0, W.jsxs)(`div`, {
        className: `flex flex-col items-center justify-center h-64 gap-2 text-center`,
        children: [(0, W.jsxs)(`p`, {
            className: `text-sm font-semibold text-[var(--danger)]`,
            children: [`Failed to load `, e, `.`]
        }), (0, W.jsx)(`p`, {
            className: `text-xs text-[var(--ink-muted)]`,
            children: t instanceof Error ? t.message : `Unknown error`
        }), n ? (0, W.jsx)(`button`, {
            type: `button`,
            className: `btn bs bsm`,
            onClick: n,
            children: `Retry`
        }) : null]
    })
}

function X(e) {
    return O({
        status: j(`success`),
        data: e,
        message: A().optional().default(``)
    })
}
var He = P([`on`, `risk`, `off`]),
    Ue = X(O({
        employee: O({
            id: D().int(),
            name: A(),
            designation: A().optional().default(``),
            department: A().optional().default(``),
            resolved: F().optional()
        }),
        role: O({
            is_admin: F(),
            is_manager: F(),
            is_hr: F(),
            is_leadership: F(),
            role_value: A(),
            has_reports: F().optional(),
            reports_count: D().int().optional()
        }),
        active_cycle: O({
            id: D().int(),
            name: A(),
            type: A(),
            stage_label: A(),
            status: A().nullish(),
            stages: N(A()),
            current_stage_index: D().int(),
            population: A().nullish()
        }).nullable(),
        metrics: O({
            feedback_received: D().int(),
            evidence_count: D().int()
        }),
        capabilities: O({
            switches: M(A(), F()),
            preset: P([`simple`, `standard`, `full`, `custom`]),
            source: P([`cycle`, `company`]),
            company_preset: P([`simple`, `standard`, `full`, `custom`]).optional(),
            config_version: D().int().optional(),
            guardrails: O({
                ai_drafting: F(),
                coaching_nudges: F(),
                okr_scoring: A()
            }).partial().optional(),
            cycle_switches: M(A(), F()).optional(),
            cycle_source: P([`cycle`, `company`]).optional()
        }).passthrough().optional()
    }).passthrough()),
    We = O({
        name: A(),
        weight: D(),
        score: D()
    }),
    Ge = X(O({
        cycle_id: D().int(),
        subject_id: D().int(),
        sections: N(We),
        composite: D(),
        scale_points: D().int().optional(),
        potential: A(),
        final_rating: D().nullable().optional(),
        acknowledged: P([`agreed`, `disagreed`]).nullable().optional(),
        overridden: O({
            from: D().nullable(),
            to: D().nullable(),
            reason: A(),
            ts: A(),
            actor: A()
        }).nullable().optional()
    }).passthrough()),
    Ke = X(N(O({
        id: D().int(),
        icon: A(),
        tag: A(),
        tag_color: A(),
        head: A(),
        when: A(),
        body: A()
    }))),
    qe = O({
        id: D().int(),
        name: A(),
        target: D().nullable(),
        actual: D().nullable(),
        unit: A().optional().default(``),
        due_on: A().nullable().optional().default(null),
        weight: D().optional().default(0),
        progress: D()
    }),
    Je = [`not_started`, `active`, `done`, `missed`],
    Ye = X(N(O({
        id: D().int(),
        name: A(),
        type: P([`KPI`, `OKR`, `Goal`]),
        weight: D(),
        progress: D(),
        confidence: He,
        alignment: A(),
        color: A(),
        meta: A().optional().default(``),
        description: A().optional().default(``),
        target: D().nullable().optional().default(null),
        actual: D().nullable().optional().default(null),
        unit: A().optional().default(``),
        due_on: A().nullable().optional().default(null),
        status: P(Je).catch(`active`).optional().default(`active`),
        key_results: N(qe).optional().default([]),
        template_id: D().int().nullable().optional().default(null),
        assigned: F().optional().default(!1),
        can_edit: F().optional().default(!1),
        can_delete: F().optional().default(!1),
        lock_reason: A().optional().default(``)
    }))),
    Xe = P([`off`, `enforce`]),
    Ze = O({
        goals: D().int(),
        competencies: D().int(),
        values: D().int()
    }),
    Qe = O({
        key: A(),
        label: A(),
        seq: D().int(),
        due_on: A().nullable(),
        opens_on: A().nullable().optional(),
        status: A().optional()
    }),
    $e = O({
        departments: N(A()),
        locations: N(A()),
        employee_types: N(A()),
        probation: P([`any`, `only`, `exclude`]),
        employee_ids: N(D().int()),
        individuals_only: F()
    }),
    et = O({
        start: A().nullable(),
        end: A().nullable()
    }),
    tt = O({
        section_weights: Ze,
        exclude_tenure_days: D().int(),
        curve_mode: Xe,
        stages: N(Qe).optional(),
        curve_targets: N(D().int()).optional(),
        launched: F().optional(),
        name: A().optional(),
        eligibility: $e.optional(),
        eligibility_saved: F().optional(),
        period: et.optional(),
        source: P([`cycle`, `company`, `default`]),
        switches: M(A(), F()).optional(),
        editable: O({
            section_weights: F(),
            exclude_tenure_days: F(),
            curve_mode: F(),
            stages: F().optional(),
            stage_dates: F().optional(),
            curve_targets: F().optional(),
            name: F().optional(),
            eligibility: F().optional(),
            period: F().optional()
        })
    }),
    nt = O({
        id: D().int(),
        name: A(),
        type: A(),
        status: A(),
        population: A(),
        config: tt.nullable().optional(),
        archived: F().optional()
    }),
    rt = O({
        value: A(),
        sub: A()
    }),
    it = O({
        active: rt,
        in_flight: rt,
        completion: rt,
        deadline: rt
    }),
    at = O({
        key: A(),
        label: A(),
        seq: D().int(),
        state: P([`done`, `now`, `todo`]),
        opens_on: A().nullable(),
        due_on: A().nullable(),
        pct_done: D().nullable(),
        next_reminder_on: A().nullable(),
        next_reminder_offset: D().nullable(),
        nudged_count: D()
    }),
    ot = O({
        offsets: N(D().int()),
        escalation_days: D().int(),
        enabled: F()
    }),
    st = X(O({
        cycle_id: D().int(),
        reminders: ot,
        source: P([`cycle`, `company`]).optional()
    })),
    ct = O({
        cycle_id: D().int(),
        cycle_name: A(),
        current_stage_index: D().int(),
        reminders: ot,
        stages: N(at)
    }),
    lt = X(k([N(nt), O({
        cycles: N(nt),
        kpis: it.optional(),
        timeline: ct.nullable().optional()
    })])),
    ut = O({
        cycle_id: D().int(),
        stage: A().nullable(),
        sent: D(),
        skipped: D(),
        skipped_reasons: M(A(), D()).default({}),
        escalated: D().default(0),
        recipients_considered: D().default(0)
    }),
    dt = O({
        goals_text: A(),
        strengths_text: A(),
        development_text: A()
    }).nullable(),
    ft = O({
        id: D().int().optional(),
        who: A(),
        role: A(),
        due: A(),
        status: P([`open`, `done`]),
        subject_id: D().int().optional(),
        review_content: dt.optional(),
        review_id: D().int().optional(),
        can_submit: F().optional()
    }),
    pt = O({
        employee_id: D().int(),
        name: A(),
        dept: A()
    }),
    mt = X(O({
        peers: N(pt)
    })),
    ht = O({
        id: D().int().optional(),
        peer: A(),
        peer_employee_id: D().int().optional(),
        subject_id: D().int().optional(),
        subject: A().optional(),
        rel: A(),
        decidable: F().optional(),
        awaiting: A().optional(),
        status: P([`pending`, `approved`, `rejected`]),
        rater_submitted: F().optional()
    }),
    gt = O({
        points: D().int(),
        labels: M(A(), A()),
        sections: N(O({
            key: P([`goals`, `competencies`, `values`]),
            label: A(),
            weight: D()
        })),
        potential: N(A()),
        okr_scoring: A().optional(),
        auto_sections: N(O({
            key: P([`goals`, `competencies`, `values`]),
            label: A(),
            weight: D()
        })).optional()
    }),
    _t = A(),
    vt = O({
        id: D().int(),
        text: A(),
        qtype: _t,
        options: N(A()).default([]),
        anchors: M(A(), A()).default({}),
        weight: D().int().nullable().optional()
    }),
    yt = O({
        value: k([A(), D(), F()]).nullable().optional(),
        comment: A().optional()
    }),
    bt = O({
        set_id: D().int().nullable().optional(),
        name: A().optional(),
        scale_points: D().int().default(5),
        questions: N(vt),
        answers: M(A(), yt).default({})
    }),
    xt = X(O({
        rating_form: gt.optional(),
        tasks: N(ft),
        nominations: N(ht),
        acknowledgement: P([`agreed`, `disagreed`]).nullable(),
        released: O({
            cycle_id: D().int().optional(),
            rating: D(),
            performance_band: A(),
            potential: A(),
            under_review: F().optional()
        }).nullable(),
        self_review_draft: O({
            evidence_count: D().int(),
            goals_count: D().int(),
            feedback_count: D().int(),
            goals_text: A(),
            strengths_text: A(),
            development_text: A()
        }),
        questionnaire: bt.optional(),
        peer_responses: O({
            submitted: D().int(),
            min: D().int(),
            visible: F(),
            message: A().nullable()
        }).optional()
    })),
    St = O({
        label: A(),
        value: A(),
        sub: A()
    }),
    Ct = X(O({
        kpis: N(St),
        groups: N(O({
            grp: A(),
            icon: A(),
            color: A(),
            items: N(O({
                title: A(),
                sub: A(),
                action: A(),
                subject_id: D().int().optional()
            }))
        }))
    })),
    wt = X(O({
        tasks: N(O({
            subject_id: D().int().optional(),
            review_id: D().int().optional(),
            version: D().int().optional(),
            who: A(),
            as: A(),
            due: A(),
            status: P([`open`, `done`]),
            questionnaire: bt.optional()
        })),
        nominations: N(ht),
        rating_form: gt.optional(),
        questionnaire: bt.optional()
    })),
    Tt = O({
        id: A(),
        name: A(),
        dept: A(),
        manager: A(),
        stage: A(),
        status: P([`done`, `in_progress`, `not_started`]),
        employee_id: D().int().optional(),
        on_notice: F().optional(),
        on_pip: F().optional()
    }),
    Et = X(O({
        kpis: N(St),
        funnel: N(O({
            stage: A(),
            pct: D().nullable()
        })),
        depts: N(O({
            name: A(),
            count: D().int(),
            done: D()
        })),
        participants: N(Tt),
        empty_reason: A().nullish()
    })),
    Dt = O({
        band: A(),
        n: D().int(),
        inc: A(),
        bonus: A(),
        subjects: N(O({
            id: D().int(),
            name: A()
        })).optional()
    }),
    Ot = O({
        row_id: D().int(),
        subject_id: D().int(),
        who: A(),
        pushed_rating: D().nullable(),
        version: D().int(),
        pushed_at: A().nullable(),
        superseded_at: A().nullable(),
        reason: A(),
        latest: O({
            version: D().int(),
            rating: D().nullable(),
            submitted_at: A()
        }).nullable()
    }),
    kt = O({
        kpis: N(St),
        bands: N(Dt),
        pushed: F(),
        pending_push: D().int().optional(),
        push_blocked_reason: A().nullish(),
        reconcile: N(Ot).default([]),
        reconciled: N(O({
            who: A(),
            state: A(),
            version: D().int(),
            repushed_version: D().int().nullable()
        })).default([]),
        scale_points: D().int().default(5),
        band_config: N(O({
            band: A(),
            inc_min: D(),
            inc_max: D(),
            bonus_pct: D().nullable()
        })).optional()
    }).passthrough(),
    At = {
        subject_id: D().int(),
        cycle_id: D().int(),
        subject_name: A()
    },
    jt = X(E(`state`, [O({
        state: j(`rendered`),
        ...At,
        template_name: A(),
        html: A()
    }), O({
        state: j(`no_template`),
        ...At,
        candidates: N(O({
            id: D().int(),
            name: A()
        }))
    }).strict(), O({
        state: j(`no_increment_data`),
        ...At,
        template_name: A()
    }).strict(), O({
        state: j(`unavailable`),
        ...At,
        template_name: A()
    }).strict(), O({
        state: j(`error`),
        ...At,
        template_name: A()
    }).strict()])),
    Mt = X(kt),
    Nt = X(O({
        bands: N(O({
            band: A(),
            inc_min: D(),
            inc_max: D(),
            bonus_pct: D().nullable()
        })),
        labels: N(A()),
        limits: O({
            inc_max_pct: D(),
            bonus_max_pct: D()
        })
    }).passthrough()),
    Pt = O({
        row_id: D().int(),
        cycle_id: D().int(),
        subject_id: D().int(),
        who: A(),
        rating: D().nullable(),
        band: A(),
        version: D().int(),
        state: A(),
        inc_min: D().nullable(),
        inc_max: D().nullable(),
        bonus_pct: D().nullable(),
        inc: A(),
        bonus: A(),
        pushed_at: A().nullable()
    }),
    Ft = X(O({
        cycle_id: D().int(),
        rows: N(Pt)
    })),
    It = O({
        from: A(),
        to: A().optional(),
        role: A().optional(),
        type: P([`Praise`, `Constructive`]),
        competency: A(),
        when: A(),
        msg: A()
    }),
    Lt = O({
        id: D().int(),
        from: A(),
        subject: A(),
        subject_id: D().int(),
        competency: A(),
        due_on: A().nullable(),
        status: A(),
        decline_reason: A().optional()
    }),
    Rt = O({
        id: D().int(),
        to: A(),
        rater_employee_id: D().int().nullable(),
        subject: A(),
        competency: A(),
        due_on: A().nullable(),
        status: A(),
        last_reminded_at: A().nullable().optional(),
        reminded_today: F().optional(),
        decline_reason: A().optional()
    }),
    zt = O({
        withheld: D().int(),
        responders: D().int(),
        min: D().int(),
        message: A()
    }),
    Bt = X(O({
        received: N(It),
        peer_pending: zt.optional(),
        given: N(It),
        requests_open: D().int(),
        requests: O({
            incoming: N(Lt).default([]),
            outgoing: N(Rt).default([])
        }).default({
            incoming: [],
            outgoing: []
        })
    }).passthrough()),
    Vt = [`me`, `team`, `company`],
    Ht = O({
        id: D().int(),
        from: A(),
        to: A(),
        to_id: D().int(),
        msg: A(),
        competency: A(),
        when: A(),
        ts: A(),
        can_retract: F().optional(),
        can_hide: F().optional(),
        state: P([`visible`, `retracted`, `hidden`, `removed`]).optional(),
        hidden_by: A().optional(),
        hidden_reason: A().optional(),
        hidden_at: A().nullable().optional(),
        can_unhide: F().optional(),
        can_remove: F().optional()
    }),
    Ut = X(O({
        scope: P(Vt),
        items: N(Ht),
        counts: O({
            me: D().int(),
            team: D().int().nullable(),
            company: D().int()
        }),
        next_cursor: A().nullable()
    }).passthrough()),
    Wt = O({
        id: D().int().optional(),
        with: A(),
        when: A(),
        status: P([`upcoming`, `done`, `cancelled`]),
        agenda: N(A()),
        notes: A().optional().default(``),
        subject_id: D().int().optional(),
        counterpart_employee_id: D().int().nullable().optional()
    }),
    Gt = X(O({
        upcoming: N(Wt),
        history: N(Wt)
    })),
    Kt = X(O({
        counterparts: N(O({
            employee_id: D().int(),
            name: A(),
            relation: P([`manager`, `report`])
        }))
    })),
    qt = O({
        employee_id: D().int().optional(),
        name: A(),
        role: A(),
        progress: D(),
        status: A(),
        last_1on1: A(),
        last_1on1_days: D().int().nullish(),
        rating: D().nullable()
    }),
    Jt = X(O({
        kpis: N(St),
        members: N(qt)
    })),
    Yt = O({
        band: A(),
        target: D(),
        actual: D(),
        color: A()
    }),
    Xt = O({
        label: A(),
        count: D().int(),
        pct: D(),
        color: A(),
        tgt: D().optional()
    }),
    Zt = O({
        perf: D().int(),
        potential: D().int()
    }),
    Qt = O({
        employee_id: D().int(),
        name: A(),
        perf: k([j(1), j(2), j(3)]),
        potential: k([j(1), j(2), j(3)]),
        override: O({
            from: Zt.nullable(),
            to: Zt,
            reason: A(),
            ts: A(),
            actor: A(),
            confidential: F().optional()
        }).optional(),
        rerate_pending: F().optional(),
        rating: D().nullable().optional(),
        head_decision: P([`approved`, `adjusted`]).optional(),
        head_rating: D().nullable().optional(),
        rated: F().optional()
    }),
    $t = O({
        band: A(),
        actual: D(),
        target: D()
    }),
    en = X(O({
        distribution: N(Xt),
        nine_box: N(Qt),
        is_locked: F(),
        reopened_subjects: N(D().int()).optional(),
        curve: A().optional(),
        tolerance_pts: D().int().optional(),
        enforce: F().optional(),
        rated: D().int().optional(),
        tolerance_applies: F().optional(),
        violations: N($t).optional(),
        can_lock: F().optional(),
        lock_opens_at: A().optional(),
        scale_points: D().int().optional(),
        curve_config: O({
            cycle_id: D().int().nullable(),
            mode: Xe,
            targets: N(D().int()),
            editable: F(),
            locked_reason: A().nullable()
        }).optional(),
        scope_label: A().optional(),
        filters: O({
            dept: N(A()),
            manager: N(D().int()),
            designation: N(A())
        }).optional(),
        filter_options: O({
            departments: N(A()),
            managers: N(O({
                id: D().int(),
                name: A()
            })),
            designations: N(A())
        }).optional()
    }));
O({
    employee_id: D().int(),
    perf: D().int(),
    potential: D().int(),
    from: Zt.nullable(),
    reason: A()
}).passthrough();
var tn = O({
        employee_id: D().int(),
        from: D().nullable(),
        to: D(),
        reason: A()
    }),
    nn = X(O({
        aspiration: A().optional().default(``),
        preferred_role: A().optional().default(``),
        interests: A().optional().default(``),
        strengths: N(A()),
        development_areas: N(A()),
        ai_suggestion: A().optional().default(``),
        strengths_detail: N(O({
            competency: A(),
            mentions: D().int()
        })).optional(),
        development_detail: N(O({
            competency: A(),
            mentions: D().int()
        })).optional(),
        evidence_count: D().int().optional(),
        min_mentions: D().int().optional(),
        share_with_manager: F().optional().default(!1)
    })),
    rn = O({
        text: A(),
        due: A(),
        status: P([`open`, `met`, `missed`]).catch(`open`),
        criteria: A().optional()
    }),
    an = O({
        id: D().int(),
        d: A(),
        note: A(),
        confidential: F().optional()
    }),
    on = X(O({
        pips: N(O({
            id: D().int(),
            subject_id: D().int().optional(),
            subject_name: A(),
            manager_name: A(),
            start_date: A(),
            end_date: A(),
            goals: N(rn),
            status: P([`active`, `closed_met`, `closed_missed`, `withdrawn`]),
            checkpoints: N(an).default([]),
            at_risk: F().optional()
        }))
    })),
    sn = O({
        role: A(),
        bench_strength: P([`Strong`, `Developing`, `Gap`]),
        successors: N(A()),
        incumbent: A().optional()
    }),
    cn = O({
        id: D().int(),
        name: A(),
        role: A(),
        rating: D(),
        tenure_months: D().int(),
        nominated: F(),
        next_role: A().optional(),
        manager_confidence: P([`Strong`, `Moderate`, `Low`]).optional()
    }),
    ln = O({
        id: D().int(),
        role_key: A(),
        successor_employee_id: D().int(),
        successor: A(),
        readiness: P([`ready_now`, `1_2y`]),
        incumbent_employee_id: D().int().nullable(),
        assigned_at: A()
    }),
    un = O({
        succession: N(sn),
        promotion_candidates: N(cn),
        nine_box_summary: N(Qt),
        plans: N(ln).default([]),
        cycle_id: D().int().optional(),
        is_locked: F().optional()
    }).passthrough(),
    dn = X(O({
        people: N(pt),
        has_more: F().default(!1)
    })),
    fn = X(un);
O({
    skill: A(),
    current_level: D(),
    required_level: D()
});
var pn = O({
        manager_employee_id: D().int().nullable(),
        name: A(),
        dept: A(),
        n: D().int(),
        mean: D(),
        delta: D()
    }),
    mn = O({
        n: D().int(),
        mean: D().nullable(),
        sd: D().nullable(),
        leniency: O({
            company_mean: D().nullable(),
            min_rated: D().int(),
            managers: N(pn),
            excluded: N(O({
                name: A(),
                n: D().int()
            }))
        }),
        promotion: O({
            rate: D(),
            approved: D().int(),
            participants: D().int()
        }).nullable(),
        participants: D().int(),
        demographic_note: A()
    }).passthrough(),
    hn = O({
        dept: A(),
        n: D().int(),
        mean: D()
    }),
    gn = X(O({
        kpis: N(St),
        distribution: N(Yt),
        fairness: mn,
        distribution_by_dept: N(hn).default([]),
        scale_points: D().int().default(5)
    }).passthrough()),
    _n = O({
        name: A(),
        applies_to: A(),
        competencies: D().int(),
        anchor: A()
    }),
    vn = O({
        letter_type_id: D().int().nullable().optional(),
        rating_scale: A(),
        section_weights: A(),
        okr_scoring: A(),
        rater_weights: A(),
        ai_drafting: F(),
        ai_summarization: F(),
        bias_checks: F(),
        coaching_nudges: F(),
        frameworks: N(_n),
        preset: P([`simple`, `standard`, `full`, `custom`]).optional(),
        switches: M(A(), F()).optional(),
        config_version: D().int().optional(),
        calibration: O({
            tolerance_pts: D().int()
        }).optional(),
        reminders: ot.optional(),
        unavailable_caps: N(A()).optional(),
        unbuilt_guardrails: N(A()).optional()
    }).passthrough(),
    yn = O({
        config: vn,
        also_changed: N(A()),
        changed: N(A()),
        closed: M(A(), D().int())
    });
X(yn), O({
    key: A(),
    count: D().int(),
    examples: N(A()),
    forceable: F()
});
var bn = X(vn),
    xn = O({
        id: D().int().optional(),
        ts: A(),
        at: A().nullable().optional(),
        actor: A(),
        action: A(),
        detail: A(),
        reason: A(),
        n: D().int().optional().default(1)
    }),
    Sn = [25, 50, 100],
    Cn = X(O({
        kpis: N(St),
        entries: N(xn),
        page: D().int().optional().default(1),
        page_size: D().int().optional().default(25),
        total: D().int().optional(),
        total_rows: D().int().optional()
    }));
X(O({
    subject_id: D().int(),
    rater_type: A(),
    draft_text: A(),
    evidence_refs: N(D().int()),
    ai_assisted: j(!0)
}));
var wn = O({
        name: A(),
        progress: D(),
        at_risk: F(),
        confidence: A().optional()
    }),
    Tn = O({
        goal: A(),
        note: A(),
        value: D().nullable(),
        at_risk: F(),
        confidence: A().optional(),
        when: A()
    }),
    En = X(O({
        subject_id: D().int(),
        sections: N(A()),
        note: A(),
        goals: O({
            attainment_pct: D(),
            score_on_scale: D(),
            scale_max: D(),
            rows: N(wn)
        }).optional(),
        self_ratings: O({
            sections: N(O({
                name: A(),
                weight: D().nullable().optional(),
                score: D().nullable().optional()
            }))
        }).optional(),
        checkins: N(Tn).optional(),
        feedback: O({
            received_count: D().int(),
            rows: N(O({
                msg: A(),
                from: A(),
                role: A(),
                when: A()
            })),
            peer_pending: zt.optional()
        }).optional(),
        oneonones: O({
            done_count: D().int(),
            rows: N(O({
                notes: A(),
                when: A()
            }))
        }).optional(),
        att_context: O({
            days_present: D().int(),
            days_scheduled: D().int().nullable(),
            leave_days_total: D(),
            lop_days: D()
        }).optional(),
        att_context_unavailable: A().optional()
    })),
    Dn = O({
        review_id: D().int(),
        subject_id: D().int(),
        subject: A(),
        rater_type: A(),
        reviewer: A(),
        submitted_at: A(),
        version: D().int(),
        handed_off: F(),
        label: A()
    }),
    On = X(O({
        cycle_id: D().int(),
        items: N(Dn),
        scale_points: D().int().default(5),
        total: D().int().optional()
    })),
    kn = X(O({
        review: O({
            id: D().int(),
            cycle_id: D().int(),
            subject_id: D().int(),
            subject: A(),
            rater_type: A(),
            reviewer: A(),
            status: A(),
            submitted_at: A(),
            version: D().int(),
            reopened: O({
                by: A(),
                on: A(),
                reason: A()
            }).nullable()
        }),
        responses: N(O({
            section: A(),
            text: A(),
            score: D().nullable()
        })),
        sections: N(We),
        composite: D().nullable(),
        final_rating: D().nullable(),
        potential: A(),
        acknowledged: P([`agreed`, `disagreed`]).nullable(),
        scale: O({
            points: D().int(),
            labels: M(A(), A())
        }),
        digest: N(O({
            icon: A(),
            head: A(),
            quote: A(),
            ts: A().optional()
        })),
        rail_as_of: A()
    }).passthrough()),
    An = O({
        review_id: D().int(),
        rater_type: A(),
        kind: A(),
        reviewer: A(),
        submitted_at: A(),
        version: D().int(),
        excerpts: N(O({
            section: A(),
            text: A(),
            score: D().nullable()
        }))
    }),
    jn = X(O({
        cycle_id: D().int(),
        subject_id: D().int(),
        subject: A(),
        items: N(An),
        scale_points: D().int().optional(),
        questionnaire: bt.optional()
    })),
    Mn = vt.extend({
        qtype_label: A().optional()
    }),
    Nn = O({
        id: D().int(),
        name: A(),
        items: N(O({
            question_id: D().int(),
            text: A(),
            qtype: A(),
            weight: D().int().nullable()
        })),
        attached_cycles: N(O({
            cycle_id: D().int(),
            name: A()
        })).default([])
    }),
    Pn = X(O({
        questions: N(Mn),
        sets: N(Nn),
        qtypes: N(O({
            key: A(),
            label: A()
        }))
    })),
    Fn = X(O({
        cycle_id: D().int(),
        set_id: D().int().nullable(),
        name: A(),
        questions: N(vt),
        editable: F(),
        locked_reason: A().nullable()
    })),
    In = X(O({
        cycle_default: O({
            set_id: D().int(),
            name: A()
        }).nullable(),
        sets: N(O({
            id: D().int(),
            name: A()
        })).optional().default([]),
        rows: N(O({
            employee_id: D().int(),
            name: A(),
            dept: A().nullable().optional().default(``),
            set_id: D().int().nullable(),
            set_name: A().nullable().optional().default(``),
            locked: F().default(!1)
        })),
        departments: N(A()).optional().default([]),
        truncated: F().optional().default(!1)
    })),
    Ln = O({
        assigned: N(D().int()).default([]),
        unassigned: N(D().int()).default([]),
        skipped: N(O({
            employee_id: D().int(),
            reason: A()
        })).default([])
    }),
    Rn = O({
        name: A(),
        description: A().optional().default(``),
        weight: D().nullable().optional().default(null)
    }),
    zn = O({
        id: D().int(),
        name: A(),
        description: A().optional().default(``),
        goals: N(Rn),
        scope: P([`company`, `manager`]),
        editable: F()
    }),
    Bn = O({
        id: D().int(),
        name: A(),
        description: A().optional().default(``),
        items: N(O({
            kra_id: D().int(),
            weight: D(),
            kra_name: A().optional().default(``)
        })),
        weight_total: D(),
        scope: P([`company`, `manager`]),
        editable: F()
    }),
    Vn = X(O({
        kras: N(zn),
        templates: N(Bn)
    })),
    Hn = O({
        employee_id: D().int(),
        name: A(),
        code: A().optional().default(``),
        dept: A().optional().default(``),
        manager_name: A().optional().default(``),
        goals: D().int(),
        weight_total: D(),
        templates: N(O({
            id: D().int(),
            name: A()
        }))
    }),
    Un = X(O({
        cycle_id: D().int(),
        cycle_name: A(),
        editable: F(),
        departments: N(A()),
        rows: N(Hn)
    })),
    Wn = O({
        cycle_id: D().int(),
        stages: N(Qe),
        changed: N(A())
    }),
    Gn = O({
        employee_id: D().int(),
        name: A(),
        dept: A(),
        directory_manager_id: D().int().nullable(),
        directory_manager: A(),
        profile_uu: A().optional()
    }),
    Kn = O({
        employee_id: D().int(),
        name: A(),
        dept: A(),
        profile_uu: A().optional()
    }),
    qn = X(O({
        cycle_id: D().int(),
        launched: F(),
        terminal: F(),
        participants: D().int(),
        skipped_tenure: D().int().nullable(),
        skipped_rule: D().int().nullable().optional(),
        without_manager: D().int(),
        people: N(Gn),
        people_truncated: F(),
        undated_stages: N(A()),
        stages_total: D().int(),
        excluded: N(Kn).optional()
    })),
    Jn = X(O({
        people: N(O({
            employee_id: D().int(),
            name: A(),
            code: A(),
            dept: A()
        }))
    })),
    Yn = O({
        cycle_id: D().int(),
        employee_id: D().int(),
        reviewer_employee_id: D().int(),
        reviewer: A(),
        manager_tasks_opened: D().int()
    }),
    Xn = O({
        participants: D().int(),
        reporting_links: D().int().optional(),
        skipped_no_manager: D().int(),
        skipped_tenure: D().int().optional(),
        skipped_rule: D().int().optional()
    }).passthrough(),
    Zn = X(O({
        cycles: N(O({
            cycle_id: D().int(),
            name: A(),
            type: A(),
            status: A(),
            is_default: F(),
            released: O({
                rating: D(),
                performance_band: A(),
                potential: A()
            }).nullable(),
            reviews: N(O({
                review_id: D().int(),
                kind: A(),
                label: A(),
                about_me: F(),
                submitted_at: A().nullable()
            }))
        }))
    })),
    Qn = X(O({
        cycle_id: D().int(),
        launched: F(),
        count: D().int(),
        skipped_tenure: D().int().optional(),
        skipped_rule: D().int().optional(),
        excluded: D().int().optional(),
        unknown_ids: N(D().int()).optional(),
        sample: N(O({
            employee_id: D().int(),
            name: A(),
            dept: A(),
            on_notice: F().optional(),
            on_pip: F().optional()
        })).optional(),
        picked: N(O({
            employee_id: D().int(),
            name: A()
        })).optional(),
        rule: $e,
        summary: A(),
        options: O({
            departments: N(O({
                name: A(),
                count: D().int()
            })),
            locations: N(O({
                name: A(),
                count: D().int()
            })),
            employee_types: N(O({
                code: A(),
                name: A()
            })),
            probation: N(A()),
            active_total: D().int()
        })
    })),
    $n = O({
        count: D().int(),
        plan: N(O({
            name: A(),
            type: A(),
            start: A(),
            end: A()
        })).optional(),
        created: N(O({
            id: D().int(),
            name: A(),
            type: A(),
            status: A()
        }).passthrough()).optional()
    }).passthrough(),
    er = X(O({
        nudges: N(O({
            goal_id: D().int(),
            goal: A(),
            days: D().int(),
            progress: D()
        })),
        threshold_days: D().int(),
        enabled: F()
    })),
    Z = `/kapi/v1/pms`;
async function tr(e, t) {
    return (await l(`${Z}${e}`, {
        method: `PUT`,
        body: JSON.stringify(t ? ? {})
    })).data
}
async function nr(e, t) {
    return (await l(`${Z}${e}`, {
        method: `PATCH`,
        body: JSON.stringify(t ? ? {})
    })).data
}
async function Q(e, t) {
    return (await l(`${Z}${e}`, {
        method: `POST`,
        body: JSON.stringify(t ? ? {})
    })).data
}
var rr = `/kapi/v1/pms`;

function ir(e, t) {
    return s({
        queryKey: [`pms`, `score`, e, t],
        queryFn: async () => {
            try {
                let n = await l(`${rr}/scores/${e}/?cycle=${t}`);
                return Ge.parse(n).data
            } catch (e) {
                if (e instanceof u && e.status === 404) return null;
                throw e
            }
        },
        enabled: t > 0,
        staleTime: 6e4
    })
}

function ar() {
    let e = o();
    return c({
        mutationFn: ({
            subjectId: e,
            decision: t,
            cycleId: n,
            reason: r
        }) => Q(`/scores/${e}/acknowledge/`, t === `disagreed` ? {
            decision: t,
            cycle_id: n,
            reason: r
        } : {
            decision: t,
            cycle_id: n
        }),
        onSettled: () => {
            e.invalidateQueries({
                queryKey: [`pms`, `reviews`]
            }), e.invalidateQueries({
                queryKey: [`pms`, `score`]
            })
        }
    })
}
var or = `/kapi/v1/pms`;

function sr(e, t) {
    return s({
        queryKey: [`pms`, `goals`, e, t],
        queryFn: async () => {
            let n = await l(`${or}/goals/?employee=${e}&cycle=${t}`);
            return Ye.parse(n).data
        },
        staleTime: 3e4
    })
}

function cr() {
    let e = o();
    return c({
        mutationFn: e => Q(`/goals/`, e),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`pms`, `goals`]
        })
    })
}

function lr() {
    let e = o();
    return c({
        mutationFn: ({
            goalId: e,
            value: t,
            confidence: n,
            note: r,
            actual: i,
            key_results: a
        }) => Q(`/goals/${e}/check-in/`, {
            value: t,
            confidence: n,
            note: r,
            ...i === void 0 ? {} : {
                actual: i
            },
            ...a ? .length ? {
                key_results: a
            } : {}
        }),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [`pms`, `goals`]
            }), e.invalidateQueries({
                queryKey: [`pms`, `evidence`]
            })
        }
    })
}

function ur() {
    let e = o();
    return c({
        mutationFn: ({
            goalId: e,
            ...t
        }) => nr(`/goals/${e}/`, t),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`pms`, `goals`]
        })
    })
}

function dr() {
    let e = o();
    return c({
        mutationFn: e => l(`${Z}/goals/${e}/`, {
            method: `DELETE`
        }),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [`pms`, `goals`]
            }), e.invalidateQueries({
                queryKey: [`pms`, `goal-assignees`]
            })
        }
    })
}
var fr = `/kapi/v1/pms`;

function pr(e, t, n) {
    return s({
        queryKey: [`pms`, `evidence`, e, t],
        queryFn: async () => {
            let n = await l(`${fr}/evidence/?employee=${e}&cycle=${t}`);
            return Ke.parse(n).data
        },
        staleTime: 3e4,
        enabled: n ? .enabled ? ? !0
    })
}
var mr = `/kapi/v1/pms`;

function hr(e, t = !0, n = {}) {
    return s({
        queryKey: [`pms`, `reviews`, e],
        queryFn: async () => {
            let t = await l(`${mr}/reviews/?role=${encodeURIComponent(e)}`);
            return xt.parse(t).data
        },
        staleTime: 3e4,
        enabled: t,
        ...n
    })
}

function gr(e, t, n = `nomination`) {
    let r = e.trim();
    return s({
        queryKey: [`pms`, `peer-search`, n, r],
        queryFn: async () => {
            let e = await l(`${mr}/reviews/peers/?q=${encodeURIComponent(r)}${n===`feedback`?`&purpose=feedback`:``}`);
            return mt.parse(e).data.peers
        },
        enabled: t && r.length > 0,
        staleTime: 3e4
    })
}

function _r() {
    let e = o();
    return c({
        mutationFn: e => Q(`/reviews/nominations/`, e),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`pms`, `reviews`]
        })
    })
}

function vr() {
    let e = o();
    return c({
        mutationFn: () => Q(`/reviews/regenerate-draft/`, {}),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`pms`, `reviews`]
        })
    })
}

function yr() {
    let e = o();
    return c({
        mutationFn: e => Q(`/reviews/peer-review/`, e),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [`pms`, `reviews`]
            }), e.invalidateQueries({
                queryKey: [`pms`, `shell`]
            })
        }
    })
}

function br() {
    let e = o();
    return c({
        mutationFn: e => Q(`/reviews/self-review/`, e),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [`pms`, `reviews`]
            }), e.invalidateQueries({
                queryKey: [`pms`, `shell`]
            })
        }
    })
}

function xr(e, t) {
    return s({
        queryKey: [`pms`, `review-record`, e],
        enabled: t && typeof e == `number`,
        queryFn: async () => {
            let t = await l(`${mr}/reviews/${e}/`);
            return kn.parse(t).data
        },
        staleTime: 6e4
    })
}

function Sr(e, t, n) {
    return s({
        queryKey: [`pms`, `reviews-submitted`, e ? ? 0, t],
        enabled: n && e !== void 0,
        queryFn: async () => {
            let n = new URLSearchParams;
            e !== void 0 && n.set(`cycle_id`, String(e)), t && n.set(`q`, t), n.set(`limit`, `50`);
            let r = await l(`${mr}/reviews/submitted/?${n.toString()}`);
            return On.parse(r).data
        },
        staleTime: 3e4
    })
}

function Cr() {
    let e = o();
    return c({
        mutationFn: ({
            reviewId: e,
            reason: t,
            force: n
        }) => Q(`/reviews/${e}/reopen/`, {
            reason: t,
            force: !!n
        }),
        onSuccess: () => {
            for (let t of [`audit`, `comp`, `calibration`, `reviews`, `manager-reviews`, `review-record`, `reviews-submitted`, `tower`]) e.invalidateQueries({
                queryKey: [`pms`, t]
            })
        }
    })
}
var wr = {
        staleTime: 5 * 6e4,
        refetchOnWindowFocus: !1
    },
    Tr = [`ai_bias`, `mobile`],
    Er = [`ai_summarization`, `bias_checks`],
    Dr = `Not available yet — nothing in Performance reads this setting; it will be enabled when the feature ships`;

function Or() {
    let {
        onCycle: e,
        info: t
    } = he();
    return e(`ai_draft`) && t ? .guardrails ? .ai_drafting !== !1
}

function kr() {
    let {
        on: e,
        info: t
    } = he();
    return e(`nudges`) && t ? .guardrails ? .coaching_nudges !== !1
}

function Ar({
    children: e
}) {
    return Or() ? (0, W.jsx)(W.Fragment, {
        children: e
    }) : null
}
var jr = `/kapi/v1/pms`;

function Mr(e) {
    return s({
        queryKey: [`pms`, `nudges`],
        queryFn: async () => er.parse(await l(`${jr}/nudges/`)).data,
        enabled: e,
        staleTime: 3e5
    })
}

function Nr() {
    let e = kr(),
        {
            data: t
        } = Mr(e);
    return !e || !t ? .enabled || t.nudges.length === 0 ? null : (0, W.jsx)(Y, {
        title: `Coaching nudges`,
        style: {
            marginBottom: 16
        },
        aside: (0, W.jsx)(`span`, {
            style: {
                fontSize: 11,
                fontWeight: 500,
                color: `var(--subtle)`
            },
            children: `observational only`
        }),
        children: t.nudges.map(e => (0, W.jsx)(`div`, {
            className: `pms-ev-item`,
            "data-testid": `pms-nudge`,
            children: (0, W.jsxs)(`div`, {
                children: [(0, W.jsxs)(`b`, {
                    children: [`“`, e.goal, `”`]
                }), ` not updated in `, e.days, ` days`, (0, W.jsxs)(`div`, {
                    className: `pms-kpi-sub`,
                    children: [e.progress, `% done · a check-in keeps your evidence current`]
                })]
            })
        }, e.goal_id))
    })
}

function Pr({
    shell: e,
    onAssemble: t,
    onOpenReviews: n
}) {
    let [r, i] = (0, U.useState)(!1), a = e.employee.id, o = e.active_cycle ? .id ? ? 0, s = ir(a, o), c = sr(a, o), l = pr(a, o), u = !!e.active_cycle && Ee(e.active_cycle.stages, e.active_cycle.current_stage_index), d = hr(e.role.role_value, u, wr), f = c.data, p = l.data;
    if (!e.active_cycle) return (0, W.jsxs)(`div`, {
        className: `pms-ai`,
        "data-testid": `pms-perf-no-cycle`,
        children: [(0, W.jsx)(`span`, {
            className: `pms-ai-badge`,
            children: `No active cycle`
        }), (0, W.jsx)(`div`, {
            className: `pms-muted`,
            children: `Your goals, evidence and rating appear here once HR launches a review cycle.`
        })]
    });
    if (c.isError && !f) return (0, W.jsx)(Ve, {
        what: `your goals`,
        error: c.error
    });
    if (l.isError && !p) return (0, W.jsx)(Ve, {
        what: `your evidence`,
        error: l.error
    });
    if (!f || !p || s.isPending) return (0, W.jsx)(`div`, {
        className: `pms-kpi-sub`,
        children: `Loading your performance…`
    });
    let m = s.data ? ? null,
        h = u ? Oe(d.data ? .tasks) : void 0,
        g = h ? .status === `done` ? `submitted` : h ? .status === `open` && Ae(e.active_cycle.status) && !ke(h) ? `assemble` : null,
        _ = f.length ? Math.round(f.reduce((e, t) => e + t.progress, 0) / f.length) : 0,
        v = f.filter(e => e.confidence === `risk`).length,
        y = f.filter(e => e.confidence === `off`).length;
    return (0, W.jsxs)(W.Fragment, {
        children: [(0, W.jsxs)(`div`, {
            className: `pms-kpis`,
            children: [(0, W.jsx)(J, {
                cls: `k-green`,
                valColor: `var(--success)`,
                label: (0, W.jsx)(W.Fragment, {
                    children: `🎯 Goals progress`
                }),
                value: `${_}%`,
                sub: `${f.length} active · ${v} at risk${y?` · ${y} off track`:``}`
            }), (0, W.jsx)(J, {
                valColor: `var(--accent)`,
                label: (0, W.jsx)(W.Fragment, {
                    children: `📊 Projected score`
                }),
                value: m ? m.composite.toFixed(2) : `—`,
                sub: m ? `composite · potential ${m.potential}` : `appears after calibration`
            }), (0, W.jsx)(J, {
                cls: `k-blue`,
                valColor: `var(--info)`,
                label: (0, W.jsx)(W.Fragment, {
                    children: `💬 Feedback received`
                }),
                value: e.metrics.feedback_received,
                sub: `this cycle`
            }), (0, W.jsx)(J, {
                cls: `k-green`,
                valColor: `var(--success)`,
                label: (0, W.jsx)(W.Fragment, {
                    children: `🗂 Evidence items`
                }),
                value: e.metrics.evidence_count,
                sub: `captured automatically`
            })]
        }), (0, W.jsxs)(Y, {
            title: `Your cycle — ${e.active_cycle.name}`,
            style: {
                marginBottom: 16
            },
            children: [(0, W.jsx)(Fe, {
                current: e.active_cycle.current_stage_index,
                stages: e.active_cycle.stages
            }), g === `submitted` ? (0, W.jsx)(`div`, {
                className: `pms-ai`,
                style: {
                    marginTop: 14
                },
                "data-testid": `pms-self-review-submitted`,
                children: (0, W.jsxs)(`div`, {
                    children: [(0, W.jsx)(`b`, {
                        children: `Self-review submitted.`
                    }), ` `, (0, W.jsx)(`span`, {
                        className: `pms-muted`,
                        children: `It's a frozen record now — only an HR reopen can revise it.`
                    }), n ? (0, W.jsxs)(W.Fragment, {
                        children: [(0, W.jsx)(`br`, {}), (0, W.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bsm`,
                            style: {
                                marginTop: 8
                            },
                            onClick: n,
                            children: `View in Reviews →`
                        })]
                    }) : null]
                })
            }) : g === `assemble` ? (0, W.jsxs)(`div`, {
                className: `pms-ai`,
                style: {
                    marginTop: 14
                },
                children: [(0, W.jsx)(Ar, {
                    children: (0, W.jsx)(`span`, {
                        className: `pms-ai-badge`,
                        children: `AI-assisted`
                    })
                }), (0, W.jsxs)(`div`, {
                    children: [(0, W.jsx)(`b`, {
                        children: `Your self-review is ready to assemble.`
                    }), ` `, (0, W.jsxs)(`span`, {
                        className: `pms-muted`,
                        children: [`We've drafted it from your `, e.metrics.evidence_count, ` evidence items — goals closed, feedback received, 1:1 outcomes. Review & edit before submitting; nothing is auto-submitted.`]
                    }), (0, W.jsx)(`br`, {}), (0, W.jsx)(`button`, {
                        className: `btn bp bsm`,
                        style: {
                            marginTop: 8
                        },
                        onClick: t,
                        children: `Assemble my self-review →`
                    })]
                })]
            }) : null]
        }), (0, W.jsx)(Nr, {}), (0, W.jsxs)(`div`, {
            className: `pms-grid pms-g2`,
            children: [(0, W.jsx)(Y, {
                title: `Score transparency`,
                aside: (0, W.jsx)(`span`, {
                    style: {
                        fontSize: 11,
                        fontWeight: 500,
                        color: `var(--subtle)`
                    },
                    children: `how your rating is computed`
                }),
                children: m ? (0, W.jsxs)(W.Fragment, {
                    children: [m.sections.map(e => (0, W.jsxs)(`div`, {
                        className: `pms-score-row`,
                        children: [(0, W.jsxs)(`div`, {
                            className: `pms-score-lbl`,
                            children: [e.name, ` `, (0, W.jsxs)(`span`, {
                                className: `pms-score-wt`,
                                children: [`· `, e.weight, `%`]
                            })]
                        }), (0, W.jsx)(Ie, {
                            pct: ze(e.score, Re(m))
                        }), (0, W.jsxs)(`div`, {
                            className: `pms-score-val`,
                            children: [e.score.toFixed(1), `/`, Re(m)]
                        })]
                    }, e.name)), (0, W.jsxs)(`div`, {
                        className: `pms-final`,
                        children: [(0, W.jsxs)(`div`, {
                            children: [(0, W.jsx)(`div`, {
                                className: `pms-kpi-lbl`,
                                children: `Projected composite`
                            }), (0, W.jsx)(`div`, {
                                className: `pms-final-num`,
                                children: m.composite.toFixed(2)
                            }), (0, W.jsxs)(`div`, {
                                className: `pms-kpi-sub`,
                                children: [`on a `, Re(m), `-point scale`]
                            })]
                        }), (0, W.jsxs)(`div`, {
                            style: {
                                borderLeft: `1px solid var(--brand-100)`,
                                paddingLeft: 16
                            },
                            children: [(0, W.jsx)(`div`, {
                                className: `pms-kpi-lbl`,
                                children: `Potential (separate)`
                            }), (0, W.jsx)(`div`, {
                                style: {
                                    fontSize: 20,
                                    fontWeight: 750,
                                    marginTop: 4
                                },
                                children: m.potential
                            }), (0, W.jsx)(`div`, {
                                className: `pms-kpi-sub`,
                                children: `feeds the 9-box`
                            })]
                        }), (0, W.jsx)(`div`, {
                            style: {
                                marginLeft: `auto`
                            },
                            children: (0, W.jsx)(`button`, {
                                className: `btn bs bsm`,
                                onClick: () => i(!0),
                                children: `Explain math`
                            })
                        })]
                    }), (0, W.jsxs)(`div`, {
                        className: `pms-kpi-sub`,
                        style: {
                            marginTop: 8
                        },
                        children: [`You can `, (0, W.jsx)(`b`, {
                            children: `acknowledge with disagreement`
                        }), ` at sign-off — it's recorded on the review.`]
                    })]
                }) : s.isError ? (0, W.jsx)(Ve, {
                    what: `your score`,
                    error: s.error
                }) : (0, W.jsx)(`div`, {
                    className: `pms-muted`,
                    "data-testid": `pms-score-empty`,
                    children: `No score yet — your rating appears once your manager's review and calibration are complete.`
                })
            }), (0, W.jsxs)(Y, {
                title: `Evidence timeline`,
                aside: (0, W.jsx)(`span`, {
                    style: {
                        fontSize: 11,
                        fontWeight: 500,
                        color: `var(--subtle)`
                    },
                    children: `the primary record — reviews are assembled from this`
                }),
                children: [p.length === 0 ? (0, W.jsx)(`div`, {
                    className: `pms-muted`,
                    "data-testid": `pms-evidence-empty`,
                    children: `No evidence captured yet. Goal check-ins, feedback you receive and completed 1:1s land here automatically.`
                }) : null, (0, W.jsx)(`div`, {
                    className: `pms-tl`,
                    children: p.map(e => (0, W.jsxs)(`div`, {
                        className: `pms-tl-item`,
                        children: [(0, W.jsx)(`div`, {
                            className: `pms-tl-dot`,
                            children: e.icon
                        }), (0, W.jsxs)(`div`, {
                            className: `pms-tl-card`,
                            children: [(0, W.jsxs)(`div`, {
                                className: `pms-tl-head`,
                                children: [(0, W.jsx)(`span`, {
                                    className: `pms-tl-tag`,
                                    style: {
                                        background: `${e.tag_color}1f`,
                                        color: e.tag_color
                                    },
                                    children: e.tag
                                }), e.head, (0, W.jsx)(`span`, {
                                    className: `pms-tl-when`,
                                    children: e.when
                                })]
                            }), (0, W.jsx)(`div`, {
                                className: `pms-tl-body`,
                                children: e.body
                            })]
                        })]
                    }, e.id))
                })]
            })]
        }), m ? (0, W.jsx)(Be, {
            open: r,
            onOpenChange: i,
            score: m
        }) : null]
    })
}

function $() {
    let {
        toast: e
    } = p();
    return {
        toast: e,
        fail: t => {
            let n = t instanceof u && t.status === 403;
            e({
                variant: n ? `warning` : `error`,
                title: n ? `Not permitted` : `Action failed`,
                description: t instanceof u ? t.message : `Something went wrong. Please try again.`
            })
        },
        done: (t, n) => e({
            variant: `success`,
            title: t,
            description: n
        })
    }
}
var Fr = {
        name: ``,
        type: `Goal`,
        weight: `10`,
        alignment: ``,
        description: ``,
        target: ``,
        actual: ``,
        unit: ``,
        due_on: ``,
        status: `active`,
        key_results: []
    },
    Ir = {
        name: ``,
        target: ``,
        actual: ``,
        unit: ``,
        due_on: ``,
        weight: ``
    },
    Lr = {
        not_started: `Not started`,
        active: `In progress`,
        done: `Completed`,
        missed: `Missed`
    },
    Rr = e => e == null ? `` : String(e);

function zr(e) {
    return {
        name: e.name,
        type: e.type,
        weight: String(e.weight ? ? 0),
        alignment: e.alignment ? ? ``,
        description: e.description ? ? ``,
        target: Rr(e.target),
        actual: Rr(e.actual),
        unit: e.unit ? ? ``,
        due_on: e.due_on ? ? ``,
        status: e.status ? ? `active`,
        key_results: (e.key_results ? ? []).map(e => ({
            id: e.id,
            name: e.name,
            target: Rr(e.target),
            actual: Rr(e.actual),
            unit: e.unit ? ? ``,
            due_on: e.due_on ? ? ``,
            weight: e.weight ? String(e.weight) : ``
        }))
    }
}
var Br = e => e.trim() !== `` && Number.isFinite(Number(e)),
    Vr = e => e.trim() === `` || Br(e),
    Hr = e => e.trim() === `` || Br(e) && Number(e) >= 0 && Number(e) <= 100;

function Ur(e, t) {
    let n = {};
    return e.name.trim() || (n.name = `Goal is required`), Hr(e.weight) || (n.weight = `Weight must be 0–100`), t.depth && (e.target.trim() !== `` && (!Br(e.target) || Number(e.target) <= 0) && (n.target = `Target must be a number above 0`), Vr(e.actual) || (n.actual = `Actual must be a number`), e.actual.trim() !== `` && e.target.trim() === `` && !(t.okr && e.type === `OKR`) && (n.actual = `Set a target first`), e.unit.length > 32 && (n.unit = `Unit must be at most 32 characters`)), t.okr && e.type === `OKR` && (e.key_results.length > 10 && (n.key_results = `At most 10 key results`), e.key_results.forEach((e, t) => {
        n.key_results || (e.name.trim() ? !Br(e.target) || Number(e.target) <= 0 ? n.key_results = `Key result ${t+1} needs a target above 0` : Vr(e.actual) ? Hr(e.weight) || (n.key_results = `Key result ${t+1}: weight must be 0–100`) : n.key_results = `Key result ${t+1}: actual must be a number` : n.key_results = `Key result ${t+1} needs a name`)
    })), n
}
var Wr = e => e.trim() === `` ? null : Number(e);

function Gr(e, t) {
    let n = {
        name: e.name.trim(),
        type: e.type,
        weight: e.weight.trim() === `` ? 0 : Number(e.weight),
        alignment: e.alignment.trim(),
        description: e.description.trim()
    };
    if (t.ownerId !== void 0 && (n.owner_id = t.ownerId), t.depth) {
        let r = t.okr && e.type === `OKR` && e.key_results.length > 0;
        n.target = r ? null : Wr(e.target), n.actual = r ? null : Wr(e.actual), n.unit = r ? `` : e.unit.trim(), n.due_on = e.due_on || null, n.status = e.status
    }
    if (t.okr) {
        let r = e.type === `OKR` ? e.key_results.map(e => ({ ...e.id ? {
                id: e.id
            } : {},
            name: e.name.trim(),
            target: Number(e.target),
            actual: Wr(e.actual),
            unit: e.unit.trim(),
            due_on: e.due_on || null,
            weight: e.weight.trim() === `` ? 0 : Number(e.weight)
        })) : [];
        (r.length || t.editing) && (n.key_results = r)
    }
    return n
}

function Kr(e) {
    let t = [];
    return e.key_results ? .length ? t.push(`${e.key_results.filter(e=>e.progress>=100).length} / ${e.key_results.length} key results`) : e.target !== null && e.target !== void 0 ? t.push(`${e.actual??0} → ${e.target}${e.unit?` ${e.unit}`:``}`) : e.meta && t.push(e.meta), e.due_on && t.push(`due ${e.due_on}`), t.join(` · `)
}
var qr = {
    on: [`cp`, `On track`],
    risk: [`ca`, `At risk`],
    off: [`ca`, `Off track`]
};

function Jr({
    g: e,
    onCheckIn: t,
    onEdit: n,
    onDelete: r
}) {
    let i = qr[e.confidence] ? ? qr.on,
        a = Kr(e);
    return (0, W.jsxs)(`div`, {
        className: `pms-goal`,
        children: [(0, W.jsxs)(`div`, {
            className: `pms-goal-top`,
            children: [(0, W.jsx)(`span`, {
                className: `pms-goal-name`,
                children: e.name
            }), ` `, (0, W.jsx)(q, {
                cls: e.type === `OKR` ? `ci` : `cp`,
                children: e.type
            }), e.assigned ? (0, W.jsxs)(W.Fragment, {
                children: [` `, (0, W.jsx)(q, {
                    cls: `cl`,
                    children: e.template_id ? `From template` : `Set for you`
                })]
            }) : null]
        }), (0, W.jsx)(K, {
            needs: `okr`,
            children: (0, W.jsxs)(`div`, {
                className: `pms-align`,
                style: {
                    marginBottom: 9
                },
                children: [`↳ aligned to `, e.alignment || `—`]
            })
        }), e.description ? (0, W.jsx)(`div`, {
            className: `pms-kpi-sub`,
            style: {
                marginBottom: 8
            },
            children: e.description
        }) : null, (0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 10
            },
            children: [(0, W.jsx)(Ie, {
                pct: e.progress,
                grad: e.color
            }), (0, W.jsxs)(`b`, {
                style: {
                    fontSize: 14,
                    width: 40,
                    textAlign: `right`
                },
                children: [e.progress, `%`]
            })]
        }), (0, W.jsx)(K, {
            needs: `okr`,
            children: e.key_results ? .length ? (0, W.jsx)(`ul`, {
                className: `pms-kr-list`,
                style: {
                    listStyle: `none`,
                    padding: 0,
                    margin: `8px 0 0`
                },
                children: e.key_results.map(e => (0, W.jsxs)(`li`, {
                    className: `pms-kpi-sub`,
                    style: {
                        display: `flex`,
                        gap: 8
                    },
                    children: [(0, W.jsxs)(`span`, {
                        children: [`◦ `, e.name]
                    }), (0, W.jsxs)(`span`, {
                        style: {
                            marginLeft: `auto`
                        },
                        children: [e.actual ? ? 0, ` → `, e.target, e.unit ? ` ${e.unit}` : ``, ` · `, e.progress, `%`]
                    })]
                }, e.id))
            }) : null
        }), (0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 8,
                marginTop: 10,
                flexWrap: `wrap`
            },
            children: [(0, W.jsxs)(`span`, {
                className: `pms-kpi-sub`,
                children: [`Wt `, e.weight, `%`, a ? ` · ${a}` : ``]
            }), (0, W.jsx)(q, {
                cls: i[0],
                children: i[1]
            }), (0, W.jsx)(K, {
                needs: `goals_std`,
                children: e.status && e.status !== `active` ? (0, W.jsx)(q, {
                    cls: e.status === `done` ? `cp` : `cl`,
                    children: Lr[e.status]
                }) : null
            }), (0, W.jsx)(`span`, {
                style: {
                    marginLeft: `auto`
                }
            }), !e.can_edit && e.lock_reason && (n || r) ? (0, W.jsx)(`span`, {
                className: `pms-kpi-sub`,
                title: e.lock_reason,
                "aria-label": `Locked: ${e.lock_reason}`,
                children: `🔒`
            }) : null, n && e.can_edit ? (0, W.jsx)(`button`, {
                className: `btn bs bxs`,
                onClick: () => n(e),
                children: `Edit`
            }) : null, r && e.can_delete ? (0, W.jsx)(`button`, {
                className: `btn bs bxs`,
                onClick: () => r(e),
                children: `Delete`
            }) : null, t ? (0, W.jsx)(K, {
                needs: `goals_std`,
                children: (0, W.jsx)(`button`, {
                    className: `btn bs bxs`,
                    onClick: () => t(e),
                    children: `Check-in`
                })
            }) : null]
        })]
    })
}

function Yr({
    goal: e,
    onClose: t
}) {
    let n = dr(),
        {
            fail: r,
            done: i
        } = $(),
        [a, o] = (0, U.useState)(!1);
    return (0, W.jsx)(T, {
        open: e !== null,
        onOpenChange: e => !e && t(),
        icon: `🗑`,
        title: `Delete goal`,
        subtitle: e ? .name ? ? ``,
        size: `narrow`,
        footer: (0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                justifyContent: `flex-end`
            },
            children: [(0, W.jsx)(`button`, {
                className: `btn bs bsm`,
                onClick: t,
                children: `Cancel`
            }), (0, W.jsx)(`button`, {
                className: `btn bp bsm`,
                disabled: a || !e,
                onClick: () => {
                    e && (o(!0), n.mutate(e.id, {
                        onSuccess: () => {
                            o(!1), t(), i(`Goal deleted`, `"${e.name}" was removed.`)
                        },
                        onError: e => {
                            o(!1), r(e)
                        }
                    }))
                },
                children: a ? `Deleting…` : `Delete goal`
            })]
        }),
        children: (0, W.jsx)(`div`, {
            className: `pms-muted`,
            children: `This removes the goal and its weight from the cycle. It cannot be undone.`
        })
    })
}

function Xr(e, t) {
    return typeof t == `number` && Number.isInteger(t) && t > 0 ? { ...e,
        cycle_id: t
    } : e
}
var Zr = (e, t) => (0, W.jsx)(`div`, {
    id: e,
    className: `pms-kpi-sub`,
    role: `alert`,
    style: {
        color: `var(--danger)`,
        marginTop: -8,
        marginBottom: 12
    },
    children: t
});

function Qr({
    open: e,
    onClose: t,
    goal: n,
    seed: r,
    owner: i,
    cycleId: a
}) {
    let {
        on: o
    } = he(), s = o(`goals_std`), c = o(`okr`), l = cr(), u = ur(), {
        fail: d,
        done: f
    } = $(), [p, m] = (0, U.useState)(() => n ? zr(n) : { ...Fr,
        ...r ? ? {}
    }), h = n !== null, g = Ur(p, {
        depth: s,
        okr: c
    }), _ = Object.keys(g).length > 0, v = l.isPending || u.isPending, y = e => m(t => ({ ...t,
        ...e
    })), b = (e, t) => m(n => ({ ...n,
        key_results: n.key_results.map((n, r) => r === e ? { ...n,
            ...t
        } : n)
    })), x = c && p.type === `OKR`, S = x && p.key_results.length > 0, C = () => {
        let e = Gr(p, {
                depth: s,
                okr: c,
                editing: h,
                ownerId: h ? void 0 : i ? .id
            }),
            r = e.name;
        if (h && n) {
            u.mutate({
                goalId: n.id,
                ...e
            }, {
                onSuccess: () => {
                    t(), f(`Goal updated`, `"${r}" saved.`)
                },
                onError: d
            });
            return
        }
        l.mutate(Xr(e, a), {
            onSuccess: () => {
                t(), f(`Goal added`, i ? `"${r}" is on ${i.name}'s cycle.` : `"${r}" is on your cycle.`)
            },
            onError: d
        })
    }, w = h ? `Save goal` : `Add goal`;
    return (0, W.jsx)(T, {
        open: e,
        onOpenChange: e => !e && t(),
        icon: `🎯`,
        title: h ? `Edit goal` : i ? `Add goal for ${i.name}` : `Add goal`,
        subtitle: `Define a measurable goal and align it to a team objective.`,
        size: x ? `wide` : `narrow`,
        footer: (0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                justifyContent: `flex-end`
            },
            children: [(0, W.jsx)(`button`, {
                className: `btn bs bsm`,
                onClick: t,
                children: `Cancel`
            }), (0, W.jsx)(`button`, {
                className: `btn bp bsm`,
                disabled: v || _,
                onClick: C,
                children: v ? h ? `Saving…` : `Adding…` : w
            })]
        }),
        children: (0, W.jsxs)(`div`, {
            className: `pms-portal`,
            children: [(0, W.jsx)(`label`, {
                className: `p2-set-lbl`,
                children: `Goal`
            }), (0, W.jsx)(`input`, {
                className: `form-input`,
                style: {
                    width: `100%`,
                    marginBottom: 12
                },
                placeholder: `e.g. Cut support backlog 30%`,
                maxLength: 512,
                "aria-label": `Goal`,
                value: p.name,
                onChange: e => y({
                    name: e.target.value
                })
            }), (0, W.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 12,
                    marginBottom: 12
                },
                children: [(0, W.jsxs)(`div`, {
                    style: {
                        flex: 1
                    },
                    children: [(0, W.jsx)(`label`, {
                        className: `p2-set-lbl`,
                        children: `Type`
                    }), (0, W.jsxs)(`select`, {
                        className: `form-input`,
                        style: {
                            width: `100%`
                        },
                        "aria-label": `Type`,
                        value: p.type,
                        onChange: e => y({
                            type: e.target.value
                        }),
                        children: [(0, W.jsx)(`option`, {
                            children: `KPI`
                        }), (0, W.jsx)(`option`, {
                            children: `OKR`
                        }), (0, W.jsx)(`option`, {
                            children: `Goal`
                        })]
                    })]
                }), (0, W.jsxs)(`div`, {
                    style: {
                        flex: 1
                    },
                    children: [(0, W.jsx)(`label`, {
                        className: `p2-set-lbl`,
                        children: `Weight %`
                    }), (0, W.jsx)(`input`, {
                        className: `form-input${g.weight?` pms-just-err`:``}`,
                        type: `number`,
                        min: 0,
                        max: 100,
                        style: {
                            width: `100%`
                        },
                        "aria-label": `Weight %`,
                        "aria-invalid": g.weight ? !0 : void 0,
                        "aria-describedby": g.weight ? `pms-goal-weight-err` : void 0,
                        value: p.weight,
                        onChange: e => y({
                            weight: e.target.value
                        })
                    })]
                })]
            }), g.weight ? Zr(`pms-goal-weight-err`, g.weight) : null, (0, W.jsx)(`label`, {
                className: `p2-set-lbl`,
                children: `Aligns to`
            }), (0, W.jsx)(`input`, {
                className: `form-input`,
                style: {
                    width: `100%`,
                    marginBottom: 12
                },
                maxLength: 255,
                placeholder: `e.g. a team or company objective (optional)`,
                "aria-label": `Aligns to`,
                value: p.alignment,
                onChange: e => y({
                    alignment: e.target.value
                })
            }), (0, W.jsx)(`label`, {
                className: `p2-set-lbl`,
                children: `Description`
            }), (0, W.jsx)(`textarea`, {
                className: `form-input`,
                rows: 2,
                style: {
                    width: `100%`,
                    marginBottom: 12
                },
                maxLength: 4e3,
                "aria-label": `Description`,
                placeholder: `What does done look like? (optional)`,
                value: p.description,
                onChange: e => y({
                    description: e.target.value
                })
            }), s ? (0, W.jsxs)(W.Fragment, {
                children: [S ? null : (0, W.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 12,
                        marginBottom: 12
                    },
                    children: [(0, W.jsxs)(`div`, {
                        style: {
                            flex: 1
                        },
                        children: [(0, W.jsx)(`label`, {
                            className: `p2-set-lbl`,
                            children: `Target`
                        }), (0, W.jsx)(`input`, {
                            className: `form-input${g.target?` pms-just-err`:``}`,
                            type: `number`,
                            style: {
                                width: `100%`
                            },
                            "aria-label": `Target`,
                            placeholder: `e.g. 8`,
                            value: p.target,
                            onChange: e => y({
                                target: e.target.value
                            })
                        })]
                    }), (0, W.jsxs)(`div`, {
                        style: {
                            flex: 1
                        },
                        children: [(0, W.jsx)(`label`, {
                            className: `p2-set-lbl`,
                            children: `Actual`
                        }), (0, W.jsx)(`input`, {
                            className: `form-input${g.actual?` pms-just-err`:``}`,
                            type: `number`,
                            style: {
                                width: `100%`
                            },
                            "aria-label": `Actual`,
                            placeholder: `so far`,
                            value: p.actual,
                            onChange: e => y({
                                actual: e.target.value
                            })
                        })]
                    }), (0, W.jsxs)(`div`, {
                        style: {
                            flex: 1
                        },
                        children: [(0, W.jsx)(`label`, {
                            className: `p2-set-lbl`,
                            children: `Unit`
                        }), (0, W.jsx)(`input`, {
                            className: `form-input`,
                            style: {
                                width: `100%`
                            },
                            maxLength: 32,
                            "aria-label": `Unit`,
                            placeholder: `e.g. modules`,
                            value: p.unit,
                            onChange: e => y({
                                unit: e.target.value
                            })
                        })]
                    })]
                }), g.target ? Zr(`pms-goal-target-err`, g.target) : null, g.actual ? Zr(`pms-goal-actual-err`, g.actual) : null, (0, W.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 12,
                        marginBottom: 12
                    },
                    children: [(0, W.jsxs)(`div`, {
                        style: {
                            flex: 1
                        },
                        children: [(0, W.jsx)(`label`, {
                            className: `p2-set-lbl`,
                            children: `Due date`
                        }), (0, W.jsx)(`input`, {
                            className: `form-input`,
                            type: `date`,
                            style: {
                                width: `100%`
                            },
                            "aria-label": `Due date`,
                            value: p.due_on,
                            onChange: e => y({
                                due_on: e.target.value
                            })
                        })]
                    }), (0, W.jsxs)(`div`, {
                        style: {
                            flex: 1
                        },
                        children: [(0, W.jsx)(`label`, {
                            className: `p2-set-lbl`,
                            children: `Status`
                        }), (0, W.jsx)(`select`, {
                            className: `form-input`,
                            style: {
                                width: `100%`
                            },
                            "aria-label": `Status`,
                            value: p.status,
                            onChange: e => y({
                                status: e.target.value
                            }),
                            children: Je.map(e => (0, W.jsx)(`option`, {
                                value: e,
                                children: Lr[e]
                            }, e))
                        })]
                    })]
                })]
            }) : null, x ? (0, W.jsxs)(`div`, {
                style: {
                    marginTop: 4
                },
                children: [(0, W.jsx)(`label`, {
                    className: `p2-set-lbl`,
                    children: `Key results`
                }), p.key_results.length === 0 ? (0, W.jsx)(`div`, {
                    className: `pms-kpi-sub`,
                    style: {
                        marginBottom: 8
                    },
                    children: `No key results yet — add the measurable outcomes of this objective.`
                }) : null, p.key_results.map((e, t) => (0, W.jsxs)(`div`, {
                    style: {
                        display: `grid`,
                        gridTemplateColumns: `2fr 1fr 1fr 1fr 1fr auto`,
                        gap: 6,
                        marginBottom: 6
                    },
                    children: [(0, W.jsx)(`input`, {
                        className: `form-input`,
                        "aria-label": `Key result ${t+1}`,
                        placeholder: `Key result`,
                        maxLength: 512,
                        value: e.name,
                        onChange: e => b(t, {
                            name: e.target.value
                        })
                    }), (0, W.jsx)(`input`, {
                        className: `form-input`,
                        type: `number`,
                        "aria-label": `Key result ${t+1} target`,
                        placeholder: `Target`,
                        value: e.target,
                        onChange: e => b(t, {
                            target: e.target.value
                        })
                    }), (0, W.jsx)(`input`, {
                        className: `form-input`,
                        type: `number`,
                        "aria-label": `Key result ${t+1} actual`,
                        placeholder: `Actual`,
                        value: e.actual,
                        onChange: e => b(t, {
                            actual: e.target.value
                        })
                    }), (0, W.jsx)(`input`, {
                        className: `form-input`,
                        "aria-label": `Key result ${t+1} unit`,
                        placeholder: `Unit`,
                        maxLength: 32,
                        value: e.unit,
                        onChange: e => b(t, {
                            unit: e.target.value
                        })
                    }), (0, W.jsx)(`input`, {
                        className: `form-input`,
                        type: `number`,
                        min: 0,
                        max: 100,
                        "aria-label": `Key result ${t+1} weight`,
                        placeholder: `Wt %`,
                        value: e.weight,
                        onChange: e => b(t, {
                            weight: e.target.value
                        })
                    }), (0, W.jsx)(`button`, {
                        className: `btn bs bxs`,
                        "aria-label": `Remove key result ${t+1}`,
                        onClick: () => m(e => ({ ...e,
                            key_results: e.key_results.filter((e, n) => n !== t)
                        })),
                        children: `×`
                    })]
                }, e.id ? ? `new-${t}`)), g.key_results ? Zr(`pms-goal-kr-err`, g.key_results) : null, (0, W.jsx)(`button`, {
                    className: `btn bs bxs`,
                    disabled: p.key_results.length >= 10,
                    onClick: () => m(e => ({ ...e,
                        key_results: [...e.key_results, { ...Ir
                        }]
                    })),
                    children: `＋ Key result`
                })]
            }) : null]
        })
    })
}

function $r(e) {
    let t = new Map,
        n = [];
    for (let r of e) {
        let e = (r.alignment ? ? ``).trim();
        if (!e) {
            n.push(r);
            continue
        }
        let i = t.get(e);
        i ? i.push(r) : t.set(e, [r])
    }
    let r = [...t.entries()].map(([e, t]) => ({
        objective: e,
        goals: t
    }));
    return n.length && r.push({
        objective: null,
        goals: n
    }), r
}
var ei = e => e.trim() === `` || Number.isFinite(Number(e)) && Number(e) >= 0 && Number(e) <= 100,
    ti = (e, t) => (0, W.jsx)(`div`, {
        id: e,
        className: `pms-kpi-sub`,
        role: `alert`,
        style: {
            color: `var(--danger)`,
            marginTop: -8,
            marginBottom: 12
        },
        children: t
    });

function ni({
    shell: e
}) {
    let {
        fail: t,
        done: n
    } = $(), r = e.active_cycle ? .id ? ? 0, {
        data: i
    } = sr(e.employee.id, r), a = lr(), [o, s] = (0, U.useState)(null), [c, l] = (0, U.useState)(null), [u, d] = (0, U.useState)(null), {
        sw: f,
        on: p
    } = he();
    if (!i) return null;
    let m = i.length ? Math.round(i.reduce((e, t) => e + t.progress, 0) / i.length) : null,
        h = i.filter(e => e.confidence === `risk`).length,
        g = i.filter(e => e.confidence === `off`).length,
        _ = i.length - h - g,
        v = i.reduce((e, t) => e + (t.weight || 0), 0),
        y = v === 100,
        b = (e.active_cycle ? .current_stage_index ? ? 0) > 0,
        x = f.okr ? `My Goals & OKRs` : f.goals_std ? `My Goals` : le(f),
        S = i.filter(e => e.alignment && e.alignment !== `Custom objective`).length,
        C = e => s({
            goal: e,
            value: String(e.progress),
            confidence: e.confidence,
            note: ``,
            actual: e.actual === null || e.actual === void 0 ? `` : String(e.actual),
            krs: Object.fromEntries((e.key_results ? ? []).map(e => [e.id, e.actual === null ? `` : String(e.actual)]))
        }),
        w = o ? p(`okr`) && o.goal.key_results ? .length ? `krs` : p(`goals_std`) && o.goal.target !== null && o.goal.target !== void 0 ? `actual` : `pct` : `pct`,
        E = e => e.trim() === `` || Number.isFinite(Number(e)),
        D = o !== null && (w === `pct` ? !ei(o.value) : w === `actual` ? !E(o.actual) : Object.values(o.krs).some(e => !E(e))),
        O = e => l({
            key: Date.now(),
            goal: null,
            seed: e
        }),
        k = $r(i);
    return (0, W.jsxs)(W.Fragment, {
        children: [(0, W.jsxs)(`div`, {
            className: `pms-kpis`,
            children: [(0, W.jsx)(J, {
                valColor: `var(--accent)`,
                label: (0, W.jsx)(W.Fragment, {
                    children: `🎯 Active goals`
                }),
                value: i.length,
                sub: b ? `🔒 locked (past goal-setting)` : `editable`
            }), (0, W.jsx)(J, {
                cls: `k-orange`,
                valColor: y ? `var(--success)` : `var(--warning)`,
                label: (0, W.jsx)(W.Fragment, {
                    children: `⚖ Total weight`
                }),
                value: `${v}%`,
                sub: y ? `balanced ✓` : `must total 100%`
            }), (0, W.jsx)(J, {
                cls: `k-green`,
                valColor: `var(--success)`,
                label: (0, W.jsx)(W.Fragment, {
                    children: `📈 Avg progress`
                }),
                value: m === null ? `—` : `${m}%`,
                sub: `${_} on track · ${h} at risk${g?` · ${g} off track`:``}`
            }), (0, W.jsx)(J, {
                cls: `k-blue`,
                valColor: `var(--info)`,
                label: (0, W.jsx)(W.Fragment, {
                    children: `🧭 Aligned`
                }),
                value: `${S}/${i.length}`,
                sub: `to a parent objective`
            })]
        }), y ? null : (0, W.jsxs)(`div`, {
            className: `pms-ai`,
            style: {
                marginBottom: 14,
                borderColor: `rgba(217,119,6,.3)`,
                background: `rgba(217,119,6,.07)`
            },
            children: [(0, W.jsx)(`span`, {
                className: `pms-ai-badge`,
                style: {
                    background: `#d97706`
                },
                children: `Action`
            }), (0, W.jsxs)(`div`, {
                className: `pms-muted`,
                children: [`Goal weights total `, (0, W.jsxs)(`b`, {
                    children: [v, `%`]
                }), ` — adjust to `, (0, W.jsx)(`b`, {
                    children: `100%`
                }), ` before the cycle locks.`]
            })]
        }), (0, W.jsx)(Y, {
            title: (0, W.jsxs)(W.Fragment, {
                children: [x, e.active_cycle ? .name ? ` — ${e.active_cycle.name}` : ``, ` `, (0, W.jsxs)(`span`, {
                    className: `pms-kpi-sub`,
                    style: {
                        fontWeight: 600,
                        marginLeft: 8,
                        color: y ? `#16a34a` : `#d97706`
                    },
                    children: [v, `% weight `, y ? `✓` : `⚠`]
                })]
            }),
            aside: (0, W.jsx)(W.Fragment, {
                children: (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    onClick: () => O(null),
                    children: `＋ Add goal`
                })
            }),
            children: (0, W.jsx)(`div`, {
                className: `pms-grid pms-g2`,
                style: {
                    marginTop: 4
                },
                children: i.map(e => (0, W.jsx)(Jr, {
                    g: e,
                    onCheckIn: C,
                    onEdit: e => l({
                        key: Date.now(),
                        goal: e,
                        seed: null
                    }),
                    onDelete: d
                }, e.id))
            })
        }), (0, W.jsx)(Y, {
            title: (0, W.jsx)(W.Fragment, {
                children: `Goal alignment`
            }),
            aside: (0, W.jsx)(`span`, {
                style: {
                    fontSize: 11,
                    fontWeight: 500,
                    color: `var(--subtle)`
                },
                children: `your goals, grouped by the objective each aligns to`
            }),
            style: {
                marginBottom: 16
            },
            children: k.length === 0 ? (0, W.jsx)(`div`, {
                className: `pms-muted`,
                "data-testid": `pms-alignment-empty`,
                children: `No objectives yet — goals you add with an "Aligns to" objective appear here.`
            }) : (0, W.jsx)(`div`, {
                className: `pms-tl`,
                style: {
                    paddingLeft: 20
                },
                children: k.map(e => (0, W.jsxs)(`div`, {
                    children: [(0, W.jsxs)(`div`, {
                        className: `pms-tl-item`,
                        children: [(0, W.jsx)(`div`, {
                            className: `pms-tl-dot`,
                            style: {
                                borderColor: `#5B5BFF`
                            },
                            children: e.objective ? `🧭` : `·`
                        }), (0, W.jsx)(`div`, {
                            className: `pms-tl-card`,
                            children: (0, W.jsx)(`b`, {
                                children: e.objective ? ? `Not aligned to an objective`
                            })
                        })]
                    }), e.goals.map(e => (0, W.jsxs)(`div`, {
                        className: `pms-tl-item`,
                        style: {
                            marginLeft: 18
                        },
                        children: [(0, W.jsx)(`div`, {
                            className: `pms-tl-dot`,
                            children: `🎯`
                        }), (0, W.jsx)(`div`, {
                            className: `pms-tl-card`,
                            children: (0, W.jsxs)(`div`, {
                                className: `pms-tl-head`,
                                children: [e.name, ` `, (0, W.jsxs)(`span`, {
                                    className: `pms-tl-when`,
                                    children: [`wt `, e.weight, `%`]
                                })]
                            })
                        })]
                    }, e.id))]
                }, e.objective ? ? `__unaligned`))
            })
        }), (0, W.jsx)(T, {
            open: o !== null,
            onOpenChange: e => !e && s(null),
            icon: `📈`,
            title: `Check-in`,
            subtitle: o ? o.goal.name : ``,
            size: `narrow`,
            footer: (0, W.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    justifyContent: `flex-end`
                },
                children: [(0, W.jsx)(`button`, {
                    className: `btn bs bsm`,
                    onClick: () => s(null),
                    children: `Cancel`
                }), (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    disabled: a.isPending || D,
                    onClick: () => {
                        if (!o) return;
                        let e = w === `actual` ? o.actual.trim() === `` ? {} : {
                            actual: Number(o.actual)
                        } : w === `krs` ? {
                            key_results: Object.entries(o.krs).filter(([, e]) => e.trim() !== ``).map(([e, t]) => ({
                                id: Number(e),
                                actual: Number(t)
                            }))
                        } : {
                            value: o.value === `` ? void 0 : Number(o.value)
                        };
                        a.mutate({
                            goalId: o.goal.id,
                            confidence: o.confidence,
                            note: o.note,
                            ...e
                        }, {
                            onSuccess: () => {
                                s(null), n(`Check-in recorded`, `Progress on "${o.goal.name}" updated.`)
                            },
                            onError: t
                        })
                    },
                    children: a.isPending ? `Saving…` : `Record check-in`
                })]
            }),
            children: o ? (0, W.jsxs)(W.Fragment, {
                children: [w === `pct` ? (0, W.jsxs)(W.Fragment, {
                    children: [(0, W.jsx)(`label`, {
                        className: `p2-set-lbl`,
                        children: `Progress (%)`
                    }), (0, W.jsx)(`input`, {
                        className: `form-input${D?` pms-just-err`:``}`,
                        type: `number`,
                        min: 0,
                        max: 100,
                        style: {
                            width: `100%`,
                            marginBottom: 12
                        },
                        "aria-label": `Progress (%)`,
                        "aria-invalid": D || void 0,
                        "aria-describedby": D ? `pms-ci-value-err` : void 0,
                        value: o.value,
                        onChange: e => s({ ...o,
                            value: e.target.value
                        })
                    }), D ? ti(`pms-ci-value-err`, `Progress must be 0–100`) : null]
                }) : w === `actual` ? (0, W.jsxs)(W.Fragment, {
                    children: [(0, W.jsxs)(`label`, {
                        className: `p2-set-lbl`,
                        children: [`Actual`, o.goal.unit ? ` (${o.goal.unit})` : ``, ` — target `, o.goal.target]
                    }), (0, W.jsx)(`input`, {
                        className: `form-input${D?` pms-just-err`:``}`,
                        type: `number`,
                        style: {
                            width: `100%`,
                            marginBottom: 12
                        },
                        "aria-label": `Actual`,
                        "aria-invalid": D || void 0,
                        "aria-describedby": D ? `pms-ci-actual-err` : void 0,
                        value: o.actual,
                        onChange: e => s({ ...o,
                            actual: e.target.value
                        })
                    }), D ? ti(`pms-ci-actual-err`, `Actual must be a number`) : null]
                }) : (0, W.jsxs)(W.Fragment, {
                    children: [(o.goal.key_results ? ? []).map(e => (0, W.jsxs)(`div`, {
                        style: {
                            marginBottom: 10
                        },
                        children: [(0, W.jsxs)(`label`, {
                            className: `p2-set-lbl`,
                            children: [e.name, ` — target `, e.target, e.unit ? ` ${e.unit}` : ``]
                        }), (0, W.jsx)(`input`, {
                            className: `form-input`,
                            type: `number`,
                            style: {
                                width: `100%`
                            },
                            "aria-label": `${e.name} actual`,
                            value: o.krs[e.id] ? ? ``,
                            onChange: t => s({ ...o,
                                krs: { ...o.krs,
                                    [e.id]: t.target.value
                                }
                            })
                        })]
                    }, e.id)), D ? ti(`pms-ci-kr-err`, `Each actual must be a number`) : null]
                }), (0, W.jsx)(`label`, {
                    className: `p2-set-lbl`,
                    children: `Confidence`
                }), (0, W.jsxs)(`select`, {
                    className: `form-input`,
                    style: {
                        width: `100%`,
                        marginBottom: 12
                    },
                    value: o.confidence,
                    onChange: e => s({ ...o,
                        confidence: e.target.value
                    }),
                    children: [(0, W.jsx)(`option`, {
                        value: `on`,
                        children: `On track`
                    }), (0, W.jsx)(`option`, {
                        value: `risk`,
                        children: `At risk`
                    }), (0, W.jsx)(`option`, {
                        value: `off`,
                        children: `Off track`
                    })]
                }), (0, W.jsx)(`label`, {
                    className: `p2-set-lbl`,
                    children: `Note`
                }), (0, W.jsx)(`textarea`, {
                    className: `form-input`,
                    rows: 3,
                    style: {
                        width: `100%`
                    },
                    value: o.note,
                    onChange: e => s({ ...o,
                        note: e.target.value
                    })
                })]
            }) : null
        }), c ? (0, W.jsx)(Qr, {
            open: !0,
            goal: c.goal,
            seed: c.seed,
            cycleId: r,
            onClose: () => l(null)
        }, c.key) : null, (0, W.jsx)(Yr, {
            goal: u,
            onClose: () => d(null)
        })]
    })
}
var ri = `360 responses are shown only when ≥3 reviewers submit (anonymity threshold).`;

function ii(e, t = 3) {
    return `Not enough responses yet to show (${e}/${t})`
}
var ai = `/kapi/v1/pms`;

function oi(e, t, n) {
    return s({
        queryKey: [`pms`, `rail`, e ? ? 0, t ? ? 0],
        queryFn: async () => {
            let n = new URLSearchParams;
            e !== void 0 && n.set(`subject`, String(e)), t !== void 0 && n.set(`cycle`, String(t));
            let r = await l(`${ai}/reviews/rail/?${n.toString()}`);
            return En.parse(r).data
        },
        enabled: n && e !== void 0,
        staleTime: 6e4
    })
}

function si({
    pending: e
}) {
    return e ? (0, W.jsxs)(`div`, {
        className: `pms-kpi-sub`,
        "data-testid": `pms-peer-pending`,
        style: {
            marginTop: 8
        },
        children: [`🔒 `, e.message || ii(e.responders, e.min)]
    }) : null
}

function ci({
    title: e,
    count: t,
    children: n
}) {
    return (0, W.jsxs)(`div`, {
        className: `pms-rail-sec`,
        children: [(0, W.jsxs)(`div`, {
            className: `pms-rail-t`,
            children: [e, t ? (0, W.jsx)(`b`, {
                children: t
            }) : null]
        }), n]
    })
}

function li({
    left: e,
    right: t
}) {
    return (0, W.jsxs)(`div`, {
        className: `pms-rail-row`,
        children: [(0, W.jsx)(`span`, {
            children: e
        }), (0, W.jsx)(`span`, {
            className: `w`,
            children: t
        })]
    })
}
var ui = e => e.confidence === `off` ? ` · off track` : e.at_risk ? ` · at risk` : ``;

function di({
    rail: e
}) {
    return (0, W.jsxs)(`aside`, {
        className: `pms-rail`,
        children: [(0, W.jsx)(`div`, {
            className: `pms-rail-h`,
            children: `What actually happened this cycle`
        }), e.sections.map(t => {
            if (t === `goals` && e.goals) {
                let n = e.goals;
                return (0, W.jsx)(ci, {
                    title: `🎯 Goal attainment `,
                    count: `${n.attainment_pct}% → ${n.score_on_scale.toFixed(1)}`,
                    children: n.rows.map((e, t) => (0, W.jsx)(li, {
                        left: e.name,
                        right: `${e.progress}%${ui(e)}`
                    }, t))
                }, t)
            }
            if (t === `self_ratings` && e.self_ratings) {
                let n = e.self_ratings.sections;
                return (0, W.jsx)(ci, {
                    title: `📋 Self-ratings submitted `,
                    count: `${n.length} sections`,
                    children: n.map((e, t) => (0, W.jsx)(li, {
                        left: e.name,
                        right: `wt ${e.weight??`—`}% · self ${e.score??`—`}`
                    }, t))
                }, t)
            }
            if (t === `checkins` && e.checkins) return (0, W.jsx)(ci, {
                title: `📝 Check-ins `,
                count: String(e.checkins.length),
                children: e.checkins.map((e, t) => (0, W.jsx)(li, {
                    left: e.note ? `${e.goal}: ${e.note}` : e.goal,
                    right: `${e.value===null?``:`${e.value}% · `}${e.when}${ui(e)}`
                }, t))
            }, t);
            if (t === `feedback` && e.feedback) return (0, W.jsxs)(ci, {
                title: `💬 Feedback received `,
                count: String(e.feedback.received_count),
                children: [e.feedback.rows.map((e, t) => (0, W.jsxs)(`div`, {
                    className: `pms-rail-q`,
                    children: [`“`, e.msg, `”`, ` `, (0, W.jsxs)(`span`, {
                        className: `w`,
                        style: {
                            color: `var(--subtle)`,
                            fontSize: 11
                        },
                        children: [`— `, e.from, ` · `, e.when]
                    })]
                }, t)), (0, W.jsx)(si, {
                    pending: e.feedback.peer_pending
                })]
            }, t);
            if (t === `oneonones` && e.oneonones) return (0, W.jsx)(ci, {
                title: `🤝 1:1 notes `,
                count: String(e.oneonones.done_count),
                children: e.oneonones.rows.map((e, t) => (0, W.jsx)(li, {
                    left: e.notes,
                    right: e.when
                }, t))
            }, t);
            if (t === `att_context` && e.att_context) {
                let n = e.att_context,
                    r = e => `${Number.isInteger(e)?e:e.toFixed(1)} day${e===1?``:`s`}`;
                return (0, W.jsxs)(`div`, {
                    className: `pms-rail-sec ctx`,
                    "data-testid": `pms-rail-att`,
                    children: [(0, W.jsxs)(`div`, {
                        className: `pms-rail-t`,
                        children: [`🗓 Attendance & leave`, (0, W.jsx)(`span`, {
                            className: `w`,
                            style: {
                                marginLeft: `auto`,
                                fontWeight: 500,
                                fontSize: 11,
                                color: `var(--subtle)`
                            },
                            children: `context, not scored`
                        })]
                    }), (0, W.jsx)(li, {
                        left: `Days present`,
                        right: n.days_scheduled === null ? String(n.days_present) : `${n.days_present} / ${n.days_scheduled}`
                    }), (0, W.jsx)(li, {
                        left: `Leaves taken`,
                        right: r(n.leave_days_total)
                    }), (0, W.jsx)(li, {
                        left: `Loss of pay`,
                        right: r(n.lop_days)
                    }), (0, W.jsx)(`div`, {
                        className: `pms-rail-note`,
                        children: `Totals for the cycle window, read from Attendance & Leave — no leave types. Visible to the reporting chain and HR only; never scored, never fed to the AI draft.`
                    })]
                }, t)
            }
            return null
        }), (0, W.jsx)(`div`, {
            className: `pms-rail-note`,
            children: e.note
        })]
    })
}

function fi({
    open: e,
    onOpenChange: t,
    icon: n,
    title: r,
    subtitle: i,
    footer: a,
    subjectId: o,
    cycleId: s,
    children: c
}) {
    let {
        data: l,
        isError: u
    } = oi(o, s, e);
    return (0, W.jsx)(T, {
        open: e,
        onOpenChange: t,
        icon: n,
        title: r,
        subtitle: i,
        size: `wide`,
        footer: a,
        children: (0, W.jsxs)(`div`, {
            className: `pms-rev-grid`,
            children: [(0, W.jsx)(`div`, {
                children: c
            }), l ? (0, W.jsx)(di, {
                rail: l
            }) : (0, W.jsxs)(`aside`, {
                className: `pms-rail`,
                children: [(0, W.jsx)(`div`, {
                    className: `pms-rail-h`,
                    children: `What actually happened this cycle`
                }), (0, W.jsx)(`div`, {
                    className: `pms-rail-note`,
                    children: u ? `The evidence rail could not be loaded — your review is unaffected.` : `Loading this cycle’s evidence…`
                })]
            })]
        })
    })
}
var pi = {
        self: `Self-review`,
        manager: `Manager review`,
        peer: `Peer review`,
        skip_level: `Skip-level review`,
        dept_head: `Department head review`
    },
    mi = {
        manager_summary: `Manager summary`
    },
    hi = e => mi[e] ? ? e;

function gi({
    reviewId: e,
    open: t,
    onOpenChange: n,
    raised: r = !1
}) {
    let {
        data: i,
        isLoading: a,
        isError: o
    } = xr(e, t), s = i ? pi[i.review.rater_type] ? ? `Review` : `Review`, c = i && typeof i.composite == `number` ? i.composite.toFixed(2) : null, l = e => i ? .scale.labels[String(Math.max(1, Math.min(i.scale.points, Math.round(e))))] ? ? ``, u = i ? new Date(i.review.submitted_at) : null, d = u && !Number.isNaN(u.getTime()) ? u.toLocaleDateString(`en-IN`, {
        day: `2-digit`,
        month: `short`,
        year: `numeric`
    }) : i ? .review.submitted_at ? ? ``;
    return (0, W.jsx)(T, {
        open: t,
        onOpenChange: n,
        icon: `📄`,
        title: i ? `${s} — ${i.review.subject}` : `Review record`,
        subtitle: i ? `Submitted by ${i.review.reviewer} on ${d} · read-only` : `Loading…`,
        size: `wide`,
        layer: r ? `raised` : `base`,
        footer: (0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                justifyContent: `flex-end`
            },
            children: [(0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: () => n(!1),
                children: `Close`
            }), (0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: () => window.print(),
                disabled: !i,
                children: `Print`
            })]
        }),
        children: (0, W.jsx)(`div`, {
            className: `pms-portal`,
            children: o ? (0, W.jsx)(`div`, {
                className: `pms-muted`,
                role: `alert`,
                children: `This review could not be loaded — you may not have access to it, or it is not submitted yet.`
            }) : i ? (0, W.jsxs)(`div`, {
                className: `pms-rev-grid rec`,
                children: [(0, W.jsxs)(`div`, {
                    children: [i.review.version > 1 && i.review.reopened ? (0, W.jsxs)(`div`, {
                        className: `pms-rec-ver`,
                        "data-testid": `pms-rec-ver`,
                        children: [(0, W.jsxs)(`b`, {
                            children: [`↩ Version `, i.review.version]
                        }), (0, W.jsxs)(`span`, {
                            children: [`Reopened by `, i.review.reopened.by, ` on `, i.review.reopened.on, ` — “`, i.review.reopened.reason, `”`]
                        })]
                    }) : null, c === null ? (0, W.jsx)(`div`, {
                        className: `pms-muted`,
                        style: {
                            marginBottom: 10
                        },
                        children: `Not yet scored — the composite appears once this cycle’s sections are calculated.`
                    }) : (0, W.jsxs)(W.Fragment, {
                        children: [(0, W.jsxs)(`div`, {
                            className: `pms-rec-hero`,
                            "data-testid": `pms-rec-hero`,
                            children: [(0, W.jsxs)(`div`, {
                                className: `num`,
                                children: [c, (0, W.jsxs)(`small`, {
                                    children: [`/ `, i.scale.points]
                                })]
                            }), (0, W.jsxs)(`div`, {
                                className: `meta`,
                                children: [(0, W.jsxs)(`div`, {
                                    className: `chips`,
                                    children: [(0, W.jsx)(`span`, {
                                        className: `lbl`,
                                        children: `Composite`
                                    }), i.final_rating === null ? (0, W.jsx)(q, {
                                        cls: `cl`,
                                        children: `Rating pending release`
                                    }) : (0, W.jsxs)(q, {
                                        cls: `cp`,
                                        children: [`Rating `, i.final_rating, l(i.final_rating) ? ` · ${l(i.final_rating)}` : ``]
                                    }), i.potential && i.potential !== `—` ? (0, W.jsxs)(q, {
                                        cls: `ci`,
                                        children: [`Potential `, i.potential]
                                    }) : null, i.acknowledged ? (0, W.jsx)(q, {
                                        cls: i.acknowledged === `agreed` ? `cp` : `ca`,
                                        children: i.acknowledged === `agreed` ? `Acknowledged · agreed` : `Acknowledged · disagreement on record`
                                    }) : null]
                                }), i.sections.length > 0 ? (0, W.jsxs)(W.Fragment, {
                                    children: [(0, W.jsx)(`div`, {
                                        className: `pms-rec-bar`,
                                        children: i.sections.map(e => (0, W.jsx)(`span`, {
                                            style: {
                                                flex: e.weight
                                            },
                                            title: `${e.name} · ${e.weight}%`
                                        }, e.name))
                                    }), (0, W.jsx)(`div`, {
                                        className: `pms-rec-legend`,
                                        children: i.sections.map(e => (0, W.jsxs)(`span`, {
                                            children: [(0, W.jsx)(`i`, {}), e.name, ` `, (0, W.jsx)(`b`, {
                                                children: e.score.toFixed(1)
                                            }), ` · `, e.weight, `%`]
                                        }, e.name))
                                    })]
                                }) : null]
                            })]
                        }), i.sections.length > 0 ? (0, W.jsxs)(`details`, {
                            className: `pms-rec-details`,
                            children: [(0, W.jsxs)(`summary`, {
                                children: [`How the `, c, ` was calculated`]
                            }), (0, W.jsx)(`table`, {
                                children: (0, W.jsxs)(`tbody`, {
                                    children: [i.sections.map(e => (0, W.jsxs)(`tr`, {
                                        children: [(0, W.jsx)(`td`, {
                                            children: e.name
                                        }), (0, W.jsxs)(`td`, {
                                            children: [e.score.toFixed(1), ` × `, (e.weight / 100).toFixed(2)]
                                        }), (0, W.jsx)(`td`, {
                                            children: (e.score * e.weight / 100).toFixed(2)
                                        })]
                                    }, e.name)), (0, W.jsxs)(`tr`, {
                                        children: [(0, W.jsx)(`td`, {
                                            children: `Composite`
                                        }), (0, W.jsxs)(`td`, {
                                            children: [`Σ weights `, i.sections.reduce((e, t) => e + t.weight, 0), `%`]
                                        }), (0, W.jsx)(`td`, {
                                            children: c
                                        })]
                                    })]
                                })
                            }), `Section scores are weighted as configured for this cycle on its `, i.scale.points, `-point scale; the final rating is the reviewer’s call on that scale, not a rounding of the composite.`]
                        }) : null]
                    }), (0, W.jsx)(`div`, {
                        className: `pms-rec-doc`,
                        "data-testid": `pms-rec-doc`,
                        children: i.responses.map(e => (0, W.jsxs)(`div`, {
                            children: [(0, W.jsxs)(`h4`, {
                                children: [hi(e.section), e.score === null ? null : (0, W.jsxs)(`span`, {
                                    className: `pms-kpi-sub`,
                                    children: [` · `, e.score]
                                })]
                            }), e.text ? (0, W.jsx)(`p`, {
                                children: e.text
                            }) : e.score === null ? (0, W.jsx)(`p`, {
                                className: `empty`,
                                children: `Left blank by the reviewer.`
                            }) : null]
                        }, e.section))
                    })]
                }), (0, W.jsxs)(`aside`, {
                    className: `pms-rail`,
                    children: [(0, W.jsxs)(`div`, {
                        className: `pms-rail-h`,
                        children: [`Evidence as of submission `, (0, W.jsxs)(`span`, {
                            className: `pms-rail-frozen`,
                            children: [`🔒 `, d]
                        })]
                    }), (0, W.jsxs)(`div`, {
                        className: `pms-rec-dig`,
                        "data-testid": `pms-rec-dig`,
                        children: [i.digest.length === 0 ? (0, W.jsx)(`div`, {
                            className: `pms-muted`,
                            style: {
                                fontSize: 12
                            },
                            children: `No evidence had been captured by the time this review was submitted.`
                        }) : null, i.digest.map(e => (0, W.jsxs)(`div`, {
                            className: `it`,
                            children: [(0, W.jsx)(`span`, {
                                className: `ic`,
                                children: e.icon
                            }), (0, W.jsxs)(`div`, {
                                className: `tx`,
                                children: [e.head, e.quote ? (0, W.jsx)(`span`, {
                                    className: `q`,
                                    children: e.quote
                                }) : null]
                            })]
                        }, `${e.icon}-${e.head}`))]
                    })]
                })]
            }) : (0, W.jsx)(`div`, {
                className: `pms-muted`,
                children: a ? `Loading the record…` : ``
            })
        })
    })
}
var _i = `/kapi/v1/pms`;

function vi(e, t, n) {
    return s({
        queryKey: [`pms`, `subject-reviews`, e ? ? 0, t ? ? 0],
        enabled: n && typeof e == `number` && e > 0,
        queryFn: async () => {
            let n = new URLSearchParams({
                subject: String(e)
            });
            t && n.set(`cycle`, String(t));
            let r = await l(`${_i}/reviews/subject/?${n.toString()}`);
            return jn.parse(r).data
        },
        staleTime: 3e4,
        retry: !1
    })
}
var yi = e => {
    let t = new Date(e);
    return Number.isNaN(t.getTime()) ? `` : t.toLocaleDateString(`en-IN`, {
        day: `2-digit`,
        month: `short`,
        year: `numeric`
    })
};

function bi({
    employeeId: e,
    cycleId: t,
    name: n,
    enabled: r
}) {
    let {
        data: i,
        isError: a,
        error: o,
        isLoading: s
    } = vi(e, t, r), [c, l] = (0, U.useState)(null);
    return (0, W.jsxs)(`section`, {
        "data-testid": `pms-subject-reviews`,
        style: {
            marginBottom: 16
        },
        children: [(0, W.jsx)(`div`, {
            className: `pms-sec-h`,
            style: {
                marginBottom: 8
            },
            children: `Submitted reviews`
        }), a ? (0, W.jsxs)(`div`, {
            className: `pms-muted`,
            role: `alert`,
            style: {
                fontSize: 12
            },
            children: [`Couldn’t load the reviews`, o instanceof Error && o.message ? ` — ${o.message}` : `.`]
        }) : i ? i.items.length === 0 ? (0, W.jsxs)(`div`, {
            className: `pms-muted`,
            style: {
                fontSize: 12
            },
            children: [`No review of `, n ? ? i.subject, ` has been submitted on this cycle yet.`]
        }) : i.items.map(e => (0, W.jsxs)(`div`, {
            className: `pms-tl-card`,
            style: {
                marginBottom: 8
            },
            "data-testid": `pms-subject-review`,
            children: [(0, W.jsxs)(`div`, {
                className: `pms-tl-head`,
                children: [(0, W.jsx)(`span`, {
                    className: `pms-tl-tag`,
                    style: {
                        background: `#6366f11f`,
                        color: `#6366f1`
                    },
                    children: e.kind
                }), e.reviewer, (0, W.jsxs)(`span`, {
                    className: `pms-tl-when`,
                    children: [yi(e.submitted_at), e.version > 1 ? ` · v${e.version}` : ``]
                })]
            }), e.excerpts.length === 0 ? (0, W.jsx)(`div`, {
                className: `pms-tl-body pms-muted`,
                children: `Left blank by the reviewer.`
            }) : null, e.excerpts.map(e => (0, W.jsxs)(`div`, {
                className: `pms-tl-body`,
                style: {
                    marginTop: 4
                },
                children: [(0, W.jsxs)(`b`, {
                    children: [e.section, e.score === null ? `` : ` · ${e.score}`, `:`]
                }), ` `, e.text]
            }, e.section)), (0, W.jsx)(`div`, {
                style: {
                    marginTop: 6,
                    textAlign: `right`
                },
                children: (0, W.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bxs`,
                    onClick: () => l(e.review_id),
                    children: `Open record`
                })
            })]
        }, e.review_id)) : (0, W.jsx)(`div`, {
            className: `pms-muted`,
            style: {
                fontSize: 12
            },
            children: s ? `Loading reviews…` : ``
        }), c === null ? null : (0, W.jsx)(gi, {
            reviewId: c,
            open: !0,
            raised: !0,
            onOpenChange: e => !e && l(null)
        })]
    })
}

function xi() {
    let e = o();
    return c({
        mutationFn: e => Q(`/reviews/head-review/`, e),
        onSuccess: () => {
            for (let t of [`reviews`, `subject-reviews`, `shell`, `tower`]) e.invalidateQueries({
                queryKey: [`pms`, t]
            })
        }
    })
}
var Si = 4e3;

function Ci(e, t, n, r) {
    if (!n.trim() || n.length > 4e3) return !1;
    if (e === `approved`) return !0;
    let i = Number(t);
    return t !== `` && Number.isFinite(i) && i >= 1 && i <= r
}

function wi(e) {
    let t = Math.max(1, Math.floor(e));
    return Array.from({
        length: (t - 1) * 10 + 1
    }, (e, t) => (1 + t / 10).toFixed(1))
}

function Ti(e) {
    return e.head_decision === `adjusted` && typeof e.head_rating == `number` ? ` · head recommends ${e.head_rating.toFixed(1)}` : e.head_decision === `approved` ? ` · head approved` : ``
}
var Ei = [{
    value: `High`,
    label: `High potential`
}, {
    value: `Medium`,
    label: `Moderate potential`
}, {
    value: `Low`,
    label: `Low potential`
}];

function Di(e) {
    let t = [];
    for (let n = e.points; n >= 1; --n) {
        let r = e.labels[String(n)];
        t.push({
            value: String(n),
            label: r ? `${n} · ${r}` : String(n)
        })
    }
    return t
}

function Oi(e, t) {
    let n = {};
    if (!e) return n;
    for (let r of e.sections) {
        let e = t[r.key];
        e !== void 0 && e !== `` && (n[r.key] = Number(e))
    }
    return n
}

function ki(e, t) {
    return e ? e.sections.every(e => (t[e.key] ? ? ``) !== ``) : !0
}

function Ai(e) {
    return e === `Never` ? `Goal progress is not used for this rating` : e === `Informs (default)` ? `Goal progress informs this rating — not auto-scored` : null
}
var ji = {
    text: `Text`,
    mcq: `Multiple choice`,
    boolean: `Yes / No`,
    rating: `Rating`
};

function Mi(e, t, n) {
    let r = t ? .value;
    return e.qtype === `boolean` ? typeof r == `boolean` : e.qtype === `rating` ? typeof r == `number` && Number.isInteger(r) && r >= 1 && r <= n : e.qtype === `mcq` ? typeof r == `string` && e.options.includes(r) : typeof r == `string` && r.trim().length > 0
}

function Ni(e, t) {
    return e ? e.questions.every(n => Mi(n, t[String(n.id)], e.scale_points)) : !0
}

function Pi(e, t) {
    let n = e => {
        let t = e ? .value;
        return JSON.stringify([t == null || typeof t == `string` && t.trim() === `` ? null : t, (e ? .comment ? ? ``).trim()])
    };
    return [...new Set([...Object.keys(e), ...Object.keys(t)])].some(r => n(e[r]) !== n(t[r]))
}

function Fi(e, t) {
    if (e) return e.questions.map(e => {
        let n = t[String(e.id)] ? ? {};
        return {
            question_id: e.id,
            value: n.value ? ? null,
            ...n.comment ? {
                comment: n.comment
            } : {}
        }
    })
}

function Ii(e) {
    return Object.keys(e).some(e => Number(e) > 5) ? 10 : 5
}

function Li(e, t, n) {
    return Ii(e) === 10 ? n === 10 ? e[String(t)] ? ? `` : `` : n === 10 ? e[String(Math.ceil(t / 2))] ? ? `` : e[String(t)] ? ? ``
}

function Ri(e) {
    let t = Number.parseInt(e ? ? ``, 10),
        n = [3, 4, 5, 10].includes(t) ? t : 5;
    return Array.from({
        length: n
    }, (e, t) => t + 1)
}

function zi({
    form: e,
    answers: t,
    onChange: n,
    disabled: r = !1
}) {
    let i = (e, r) => n({ ...t,
            [String(e)]: { ...t[String(e)],
                ...r
            }
        }),
        a = e.questions.filter(n => !Mi(n, t[String(n.id)], e.scale_points)).length;
    return (0, W.jsxs)(`section`, {
        "data-testid": `pms-questionnaire`,
        style: {
            marginTop: 16
        },
        children: [(0, W.jsx)(`div`, {
            className: `pms-sec-h`,
            children: e.name ? `Questions — ${e.name}` : `Questions`
        }), (0, W.jsx)(`div`, {
            className: `pms-kpi-sub`,
            style: {
                marginBottom: 10
            },
            children: a === 0 ? `Every question is answered.` : `${a} of ${e.questions.length} still to answer — every question is required.`
        }), e.questions.map((n, a) => {
            let o = t[String(n.id)] ? ? {},
                s = `pms-q-${n.id}`;
            return (0, W.jsxs)(`fieldset`, {
                className: `pms-tl-card`,
                style: {
                    marginBottom: 10,
                    border: 0
                },
                disabled: r,
                children: [(0, W.jsxs)(`legend`, {
                    className: `p2-set-lbl`,
                    style: {
                        marginBottom: 6
                    },
                    children: [a + 1, `. `, n.text, n.weight ? (0, W.jsxs)(`span`, {
                        className: `pms-kpi-sub`,
                        children: [` · weight `, n.weight, `%`]
                    }) : null]
                }), n.qtype === `mcq` ? (0, W.jsx)(`div`, {
                    role: `radiogroup`,
                    "aria-label": n.text,
                    style: {
                        display: `flex`,
                        gap: 12,
                        flexWrap: `wrap`
                    },
                    children: n.options.map(e => (0, W.jsxs)(`label`, {
                        style: {
                            display: `flex`,
                            gap: 6,
                            alignItems: `center`,
                            cursor: `pointer`
                        },
                        children: [(0, W.jsx)(`input`, {
                            type: `radio`,
                            name: s,
                            checked: o.value === e,
                            onChange: () => i(n.id, {
                                value: e
                            })
                        }), e]
                    }, e))
                }) : n.qtype === `boolean` ? (0, W.jsx)(`div`, {
                    role: `radiogroup`,
                    "aria-label": n.text,
                    style: {
                        display: `flex`,
                        gap: 12
                    },
                    children: [!0, !1].map(e => (0, W.jsxs)(`label`, {
                        style: {
                            display: `flex`,
                            gap: 6,
                            alignItems: `center`,
                            cursor: `pointer`
                        },
                        children: [(0, W.jsx)(`input`, {
                            type: `radio`,
                            name: s,
                            checked: o.value === e,
                            onChange: () => i(n.id, {
                                value: e
                            })
                        }), e ? `Yes` : `No`]
                    }, String(e)))
                }) : n.qtype === `rating` ? (0, W.jsxs)(W.Fragment, {
                    children: [(0, W.jsxs)(`select`, {
                        className: `form-input`,
                        "aria-label": `Rating — ${n.text}`,
                        style: {
                            width: `100%`,
                            marginBottom: 6
                        },
                        value: typeof o.value == `number` ? String(o.value) : ``,
                        onChange: e => i(n.id, {
                            value: e.target.value === `` ? null : Number(e.target.value)
                        }),
                        children: [(0, W.jsx)(`option`, {
                            value: ``,
                            children: `Pick a rating…`
                        }), Array.from({
                            length: e.scale_points
                        }, (e, t) => t + 1).map(t => {
                            let r = Li(n.anchors, t, e.scale_points);
                            return (0, W.jsxs)(`option`, {
                                value: String(t),
                                children: [t, r ? ` — ${r}` : ``]
                            }, t)
                        })]
                    }), (0, W.jsx)(`textarea`, {
                        className: `form-input`,
                        rows: 2,
                        style: {
                            width: `100%`
                        },
                        "aria-label": `Comment — ${n.text}`,
                        placeholder: `Comment (optional)`,
                        maxLength: 4e3,
                        value: o.comment ? ? ``,
                        onChange: e => i(n.id, {
                            comment: e.target.value
                        })
                    })]
                }) : (0, W.jsx)(`textarea`, {
                    className: `form-input`,
                    rows: 3,
                    style: {
                        width: `100%`
                    },
                    "aria-label": n.text,
                    maxLength: 4e3,
                    value: typeof o.value == `string` ? o.value : ``,
                    onChange: e => i(n.id, {
                        value: e.target.value
                    })
                })]
            }, n.id)
        })]
    })
}

function Bi({
    task: e,
    cycleId: t,
    onClose: n
}) {
    let {
        done: r,
        fail: i
    } = $(), a = xi(), {
        data: o
    } = vi(e ? .subject_id, t, e !== null), s = o ? .scale_points ? ? 5, [c, l] = (0, U.useState)(`approved`), [u, d] = (0, U.useState)(``), [f, p] = (0, U.useState)(``), [m, h] = (0, U.useState)(``), [g, _] = (0, U.useState)({}), v = o ? .questionnaire, y = Ci(c, u, f, s) && Ni(v, g), b = () => {
        l(`approved`), d(``), p(``), h(``), _({}), n()
    };
    return (0, W.jsx)(fi, {
        open: e !== null,
        onOpenChange: e => !e && b(),
        icon: `🏛️`,
        title: e ? e.who : ``,
        subtitle: `Second-level review — approve the manager review or adjust the rating. Calibration owns the final number.`,
        subjectId: e ? .subject_id,
        cycleId: t,
        footer: (0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                justifyContent: `flex-end`
            },
            children: [(0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: b,
                children: `Cancel`
            }), (0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                disabled: !y || a.isPending,
                onClick: () => {
                    !e || !y || a.mutate({
                        subject_id: e.subject_id,
                        cycle_id: t,
                        decision: c,
                        comment: f.trim(),
                        ...c === `adjusted` ? {
                            rating: Number(u)
                        } : {},
                        ...m ? {
                            potential: m
                        } : {},
                        ...v ? {
                            answers: Fi(v, g)
                        } : {}
                    }, {
                        onSuccess: () => {
                            r(`Department head review submitted`, e.who), b()
                        },
                        onError: i
                    })
                },
                children: a.isPending ? `Submitting…` : `Submit head review`
            })]
        }),
        children: (0, W.jsxs)(`div`, {
            className: `pms-portal`,
            "data-testid": `pms-head-review`,
            children: [e ? (0, W.jsx)(bi, {
                employeeId: e.subject_id,
                cycleId: t,
                enabled: !0
            }) : null, v ? (0, W.jsx)(zi, {
                form: v,
                answers: g,
                onChange: _
            }) : null, (0, W.jsx)(`div`, {
                className: `pms-sec-h`,
                children: `Your decision`
            }), (0, W.jsxs)(`div`, {
                role: `radiogroup`,
                "aria-label": `Decision`,
                style: {
                    display: `flex`,
                    gap: 16,
                    marginBottom: 12,
                    flexWrap: `wrap`
                },
                children: [(0, W.jsxs)(`label`, {
                    style: {
                        display: `flex`,
                        gap: 6,
                        alignItems: `center`,
                        cursor: `pointer`
                    },
                    children: [(0, W.jsx)(`input`, {
                        type: `radio`,
                        name: `pms-head-decision`,
                        checked: c === `approved`,
                        onChange: () => l(`approved`)
                    }), `Approve the manager review`]
                }), (0, W.jsxs)(`label`, {
                    style: {
                        display: `flex`,
                        gap: 6,
                        alignItems: `center`,
                        cursor: `pointer`
                    },
                    children: [(0, W.jsx)(`input`, {
                        type: `radio`,
                        name: `pms-head-decision`,
                        checked: c === `adjusted`,
                        onChange: () => l(`adjusted`)
                    }), `Adjust the rating`]
                })]
            }), c === `adjusted` ? (0, W.jsxs)(W.Fragment, {
                children: [(0, W.jsxs)(`label`, {
                    className: `p2-set-lbl`,
                    htmlFor: `pms-head-rating`,
                    children: [`Recommended rating (1–`, s, `)`]
                }), (0, W.jsxs)(`select`, {
                    id: `pms-head-rating`,
                    className: `form-input`,
                    style: {
                        width: `100%`,
                        marginBottom: 12
                    },
                    value: u,
                    onChange: e => d(e.target.value),
                    children: [(0, W.jsx)(`option`, {
                        value: ``,
                        children: `Pick a rating…`
                    }), wi(s).map(e => (0, W.jsx)(`option`, {
                        value: e,
                        children: e
                    }, e))]
                })]
            }) : null, (0, W.jsx)(`label`, {
                className: `p2-set-lbl`,
                htmlFor: `pms-head-potential`,
                children: `Potential (optional — replaces the manager's)`
            }), (0, W.jsxs)(`select`, {
                id: `pms-head-potential`,
                className: `form-input`,
                style: {
                    width: `100%`,
                    marginBottom: 12
                },
                value: m,
                onChange: e => h(e.target.value),
                children: [(0, W.jsx)(`option`, {
                    value: ``,
                    children: `Keep the manager's assessment`
                }), Ei.map(e => (0, W.jsx)(`option`, {
                    value: e.value,
                    children: e.label
                }, e.value))]
            }), (0, W.jsx)(`label`, {
                className: `p2-set-lbl`,
                htmlFor: `pms-head-comment`,
                children: `Comment (required)`
            }), (0, W.jsx)(`textarea`, {
                id: `pms-head-comment`,
                className: `form-input`,
                rows: 4,
                style: {
                    width: `100%`
                },
                maxLength: Si,
                value: f,
                onChange: e => p(e.target.value),
                placeholder: `Why you agree, or why the rating should move.`
            })]
        })
    })
}
var Vi = 1e3;

function Hi({
    open: e,
    onOpenChange: t,
    onSubmit: n,
    pending: r = !1
}) {
    let [i, a] = (0, U.useState)(``), o = i.trim(), s = o.length > Vi, c = o.length > 0 && !s && !r;
    return (0, W.jsx)(T, {
        open: e,
        onOpenChange: t,
        icon: `⚖`,
        title: `Acknowledge with disagreement`,
        subtitle: `Tell HR and your manager why you disagree. Your disagreement is recorded permanently on the review (D19).`,
        footer: (0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                justifyContent: `flex-end`,
                gap: 8
            },
            children: [(0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: () => t(!1),
                children: `Cancel`
            }), (0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                disabled: !c,
                onClick: () => n(o),
                children: r ? `Recording…` : `Record disagreement`
            })]
        }),
        children: (0, W.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, W.jsx)(`label`, {
                htmlFor: `pms-dispute-reason`,
                children: `Reason (required)`
            }), (0, W.jsx)(`textarea`, {
                id: `pms-dispute-reason`,
                className: `form-input${s?` pms-just-err`:``}`,
                rows: 4,
                maxLength: Vi,
                value: i,
                placeholder: `What does the rating miss? HR and your manager will see this.`,
                onChange: e => a(e.target.value)
            }), (0, W.jsxs)(`div`, {
                className: `pms-muted`,
                style: {
                    fontSize: 11,
                    marginTop: 4,
                    textAlign: `right`
                },
                children: [o.length, ` / `, Vi]
            })]
        })
    })
}
var Ui = `/kapi/v1/pms`;

function Wi(e = {}) {
    return s({
        enabled: e.enabled ? ? !0,
        queryKey: [`pms`, `cycles`],
        queryFn: async () => {
            let e = await l(`${Ui}/cycles/`),
                t = lt.parse(e).data;
            return Array.isArray(t) ? {
                cycles: t,
                kpis: void 0
            } : t
        },
        staleTime: 6e4
    })
}

function Gi() {
    let e = o();
    return c({
        mutationFn: e => Q(`/cycles/${e}/sign-off/`),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [`pms`, `cycles`]
            }), e.invalidateQueries({
                queryKey: [`pms`, `tower`]
            }), e.invalidateQueries({
                queryKey: [`pms`, `shell`]
            })
        }
    })
}

function Ki() {
    let e = o();
    return c({
        mutationFn: e => Q(`/cycles/`, e),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`pms`, `cycles`]
        })
    })
}

function qi() {
    let e = o();
    return c({
        mutationFn: e => Q(`/cycles/${e}/clone/`),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [`pms`, `cycles`]
            }), e.invalidateQueries({
                queryKey: [`pms`, `tower`]
            }), e.invalidateQueries({
                queryKey: [`pms`, `shell`]
            })
        }
    })
}

function Ji() {
    let e = o();
    return c({
        mutationFn: e => {
            let {
                cycleId: t,
                expectedStatus: n
            } = typeof e == `number` ? {
                cycleId: e,
                expectedStatus: void 0
            } : e;
            return Q(`/cycles/${t}/advance/`, n === void 0 ? {} : {
                expected_status: n
            })
        },
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [`pms`, `cycles`]
            }), e.invalidateQueries({
                queryKey: [`pms`, `tower`]
            }), e.invalidateQueries({
                queryKey: [`pms`, `shell`]
            })
        },
        onError: () => e.invalidateQueries({
            queryKey: [`pms`, `cycles`]
        })
    })
}

function Yi() {
    let e = o();
    return c({
        mutationFn: async ({
            cycleId: e,
            employeeId: t
        }) => {
            let n = await Q(`/cycles/${e}/remind/`, t === void 0 ? {} : {
                employee_id: t
            });
            return ut.parse(n)
        },
        onSuccess: () => e.invalidateQueries({
            queryKey: [`pms`, `cycles`]
        })
    })
}

function Xi() {
    return c({
        mutationFn: async ({
            cycleId: e
        }) => {
            let t = await Q(`/cycles/${e}/remind/`, {
                dry_run: !0
            });
            return ut.parse(t)
        }
    })
}

function Zi(e) {
    return s({
        queryKey: [`pms`, `cycles`, `reminders`, e],
        queryFn: async () => {
            let t = await l(`${Ui}/cycles/${e}/reminders/`),
                n = st.parse(t).data;
            return { ...n.reminders,
                source: n.source
            }
        },
        enabled: e !== null
    })
}

function Qi() {
    let e = o();
    return c({
        mutationFn: async ({
            cycleId: e,
            policy: t
        }) => {
            let n = await tr(`/cycles/${e}/reminders/`, {
                reminders: t
            });
            return ot.parse(n.reminders)
        },
        onSuccess: () => e.invalidateQueries({
            queryKey: [`pms`, `cycles`]
        })
    })
}

function $i() {
    let e = o();
    return c({
        mutationFn: async ({
            cycleId: e,
            config: t
        }) => {
            let n = await nr(`/cycles/${e}/config/`, t);
            return tt.parse(n)
        },
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [`pms`, `cycles`]
            }), e.invalidateQueries({
                queryKey: [`pms`, `calibration`]
            }), e.invalidateQueries({
                queryKey: [`pms`, `shell`]
            })
        }
    })
}

function ea() {
    let e = o();
    return c({
        mutationFn: async ({
            cycleId: e,
            stages: t
        }) => Wn.parse(await nr(`/cycles/${e}/stage-dates/`, {
            stages: t
        })),
        onSuccess: () => {
            for (let t of [`cycles`, `tower`, `readiness`]) e.invalidateQueries({
                queryKey: [`pms`, t]
            })
        }
    })
}

function ta(e) {
    return s({
        queryKey: [`pms`, `readiness`, e],
        enabled: e !== null && e > 0,
        queryFn: async () => qn.parse(await l(`${Z}/cycles/${e}/readiness/`)).data,
        staleTime: 15e3,
        retry: !1
    })
}

function na(e, t) {
    let n = t.trim();
    return s({
        queryKey: [`pms`, `reviewers`, e, n],
        enabled: e !== null && n.length > 0,
        queryFn: async () => Jn.parse(await l(`${Z}/cycles/${e}/reviewers/?q=${encodeURIComponent(n)}`)).data.people,
        staleTime: 3e4
    })
}

function ra() {
    let e = o();
    return c({
        mutationFn: async ({
            cycleId: e,
            employeeId: t,
            reviewerId: n
        }) => Yn.parse(await Q(`/cycles/${e}/participants/${t}/reviewer/`, {
            reviewer_employee_id: n
        })),
        onSuccess: () => {
            for (let t of [`readiness`, `tower`, `manager-reviews`, `audit`]) e.invalidateQueries({
                queryKey: [`pms`, t]
            })
        }
    })
}

function ia() {
    let e = o();
    return c({
        mutationFn: async ({
            cycleId: e,
            employeeId: t,
            excluded: n
        }) => Q(`/cycles/${e}/participants/${t}/exclusion/`, {
            excluded: n
        }),
        onSuccess: () => {
            for (let t of [`readiness`, `tower`, `audit`]) e.invalidateQueries({
                queryKey: [`pms`, t]
            })
        }
    })
}

function aa() {
    return s({
        queryKey: [`pms`, `reviews`, `history`],
        queryFn: async () => Zn.parse(await l(`${Z}/reviews/history/`)).data.cycles,
        staleTime: 12e4
    })
}

function oa(e) {
    let {
        data: t
    } = Wi();
    return e === null ? null : t ? .cycles.find(t => t.id === e) ? ? null
}

function sa(e) {
    let t = e.findIndex(e => e.opens_on && e.due_on && e.opens_on > e.due_on);
    return t >= 0 ? `Stage ${t+1} “${e[t].name.trim()}” opens after it is due.` : ``
}
var ca = e => e.filter(e => e.status !== `done` && !e.due_on);

function la(e, t) {
    let n = new Map(t.filter(e => e.key).map(e => [e.key, e])),
        r = [];
    for (let t of e) {
        let e = t.key ? n.get(t.key) : void 0;
        if (!e || !t.key) continue;
        let i = {
            key: t.key
        };
        (t.opens_on ? ? null) !== (e.opens_on ? ? null) && (i.opens_on = t.opens_on || null), (t.due_on ? ? null) !== (e.due_on ? ? null) && (i.due_on = t.due_on || null), (`opens_on` in i || `due_on` in i) && r.push(i)
    }
    return r
}
var ua = (e, t, n = `${t}s`) => `${e.toLocaleString(`en-IN`)} ${e===1?t:n}`;

function da(e) {
    if (!e) return ``;
    let t = [`${ua(e.participants,`participant`)} will be enrolled`];
    e.skipped_tenure && t.push(`${e.skipped_tenure.toLocaleString(`en-IN`)} below the tenure threshold are left out`), e.skipped_rule && t.push(`${e.skipped_rule.toLocaleString(`en-IN`)} outside who this cycle reviews are left out`);
    let n = `${t.join(` · `)}.`;
    return e.without_manager && (n += ` ${ua(e.without_manager,`has`,`have`)} no reporting manager — nobody can write their manager review until a reviewer is assigned.`), e.undated_stages.length && (n += ` ${ua(e.undated_stages.length,`stage has`,`stages have`)} no due date, so no deadline or reminder runs for ${e.undated_stages.length===1?`it`:`them`}.`), n
}

function fa(e, t, n) {
    if (!n) return `${e} → ${t}`;
    let r = [`${e} → ${t}`, ua(n.participants, `participant`)];
    return n.skipped_no_manager && r.push(`${n.skipped_no_manager.toLocaleString(`en-IN`)} without a manager — assign reviewers from Manage`), r.join(` · `)
}
var pa = [`tower`, `goals`, `calib`, `comp`, `pip`, `analytics`, `audit`];

function ma(e, t) {
    if (!t || t.id === e.active_cycle ? .id) return e;
    let n = [...t.config ? .stages ? ? []].sort((e, t) => e.seq - t.seq).map(e => e.label),
        r = t.status || ``,
        i = r.includes(`·`) ? r.slice(r.indexOf(`·`) + 1).trim() : ``,
        a = r.trim().toLowerCase(),
        o = a.startsWith(`signed off`) || a.startsWith(`closed`) ? Math.max(n.length - 1, 0) : Math.max(n.indexOf(i), 0),
        s = {
            id: t.id,
            name: t.name,
            type: t.type,
            status: r,
            stage_label: r,
            stages: n,
            current_stage_index: o,
            population: t.population || null
        };
    return { ...e,
        active_cycle: s
    }
}
var ha = (e, t) => `${e.name} · ${e.status}${t?` (current)`:``}`,
    ga = (e, t) => (e ? ? []).filter(e => !e.is_default).map(e => ({ ...e,
        reviews: e.reviews.filter(e => t === `mine` ? e.about_me : !e.about_me)
    })).filter(e => e.reviews.length > 0 || t === `mine` && e.released !== null),
    _a = e => `/people/${encodeURIComponent(e)}`,
    va = e => e ? new Date(e).toLocaleDateString(`en-IN`, {
        day: `2-digit`,
        month: `short`,
        year: `numeric`
    }) : `—`;

function ya({
    mode: e,
    title: t
}) {
    let {
        data: n
    } = aa(), [r, i] = (0, U.useState)(null), a = ga(n, e);
    return a.length ? (0, W.jsxs)(Y, {
        title: t ? ? (e === `mine` ? `Past cycles` : `Reviews from past cycles`),
        children: [(0, W.jsxs)(`table`, {
            className: `pms-t`,
            "data-testid": `pms-past-cycles`,
            children: [(0, W.jsx)(`thead`, {
                children: (0, W.jsxs)(`tr`, {
                    children: [(0, W.jsx)(`th`, {
                        children: `Cycle`
                    }), e === `mine` ? (0, W.jsx)(`th`, {
                        children: `Rating`
                    }) : null, (0, W.jsx)(`th`, {
                        children: `Reviews`
                    })]
                })
            }), (0, W.jsx)(`tbody`, {
                children: a.map(t => (0, W.jsxs)(`tr`, {
                    children: [(0, W.jsxs)(`td`, {
                        children: [(0, W.jsx)(`b`, {
                            children: t.name
                        }), (0, W.jsxs)(`div`, {
                            className: `pms-kpi-sub`,
                            children: [t.type, ` · `, t.status]
                        })]
                    }), e === `mine` ? (0, W.jsx)(`td`, {
                        children: t.released ? (0, W.jsxs)(W.Fragment, {
                            children: [t.released.rating.toFixed(1), ` `, (0, W.jsxs)(`span`, {
                                className: `pms-kpi-sub`,
                                children: [`· `, t.released.performance_band]
                            })]
                        }) : (0, W.jsx)(`span`, {
                            className: `pms-kpi-sub`,
                            children: `Not released`
                        })
                    }) : null, (0, W.jsx)(`td`, {
                        children: t.reviews.length ? t.reviews.map(e => (0, W.jsxs)(`div`, {
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                gap: 6,
                                marginBottom: 2
                            },
                            children: [(0, W.jsx)(`span`, {
                                children: e.label
                            }), (0, W.jsx)(`span`, {
                                className: `pms-kpi-sub`,
                                children: va(e.submitted_at)
                            }), (0, W.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                onClick: () => i(e.review_id),
                                "aria-label": `View ${e.label} — ${t.name}`,
                                children: `View`
                            })]
                        }, e.review_id)) : (0, W.jsx)(`span`, {
                            className: `pms-kpi-sub`,
                            children: `—`
                        })
                    })]
                }, t.cycle_id))
            })]
        }), r === null ? null : (0, W.jsx)(gi, {
            reviewId: r,
            open: !0,
            onOpenChange: e => !e && i(null)
        })]
    }) : null
}

function ba({
    form: e,
    picks: t,
    onPicks: n,
    potential: r,
    onPotential: i,
    required: a = !1,
    idPrefix: o
}) {
    if (!e.sections.length && !(e.auto_sections ? ? []).length && i === void 0) return null;
    let s = Di(e);
    return (0, W.jsxs)(`div`, {
        className: `pms-rating-fields`,
        style: {
            marginBottom: 12
        },
        children: [(0, W.jsxs)(`label`, {
            className: `pms-sec-h`,
            children: [`Ratings`, a ? `` : ` (optional)`]
        }), (0, W.jsxs)(`div`, {
            className: `pms-kpi-sub`,
            style: {
                marginBottom: 8
            },
            children: [`On the cycle’s `, e.points, `-point scale · feeds the composite score; calibration releases the final rating.`]
        }), (0, W.jsxs)(`div`, {
            className: `form-row`,
            style: {
                flexWrap: `wrap`,
                gap: 8
            },
            children: [e.sections.map(r => (0, W.jsxs)(`div`, {
                className: `form-group`,
                style: {
                    minWidth: 150
                },
                children: [(0, W.jsxs)(`label`, {
                    htmlFor: `${o}-${r.key}`,
                    children: [r.label, ` `, (0, W.jsxs)(`span`, {
                        className: `pms-score-wt`,
                        children: [`· `, r.weight, `%`]
                    })]
                }), r.key === `goals` && Ai(e.okr_scoring) ? (0, W.jsx)(`div`, {
                    className: `pms-kpi-sub`,
                    children: Ai(e.okr_scoring)
                }) : null, (0, W.jsxs)(`select`, {
                    id: `${o}-${r.key}`,
                    className: `form-input`,
                    value: t[r.key] ? ? ``,
                    onChange: e => n({ ...t,
                        [r.key]: e.target.value
                    }),
                    children: [(0, W.jsx)(`option`, {
                        value: ``,
                        children: `—`
                    }), s.map(e => (0, W.jsx)(`option`, {
                        value: e.value,
                        children: e.label
                    }, e.value))]
                })]
            }, r.key)), i === void 0 ? null : (0, W.jsxs)(`div`, {
                className: `form-group`,
                style: {
                    minWidth: 150
                },
                children: [(0, W.jsx)(`label`, {
                    htmlFor: `${o}-potential`,
                    children: `Potential`
                }), (0, W.jsxs)(`select`, {
                    id: `${o}-potential`,
                    className: `form-input`,
                    value: r ? ? ``,
                    onChange: e => i(e.target.value),
                    children: [(0, W.jsx)(`option`, {
                        value: ``,
                        children: `—`
                    }), Ei.map(e => (0, W.jsx)(`option`, {
                        value: e.value,
                        children: e.label
                    }, e.value))]
                })]
            })]
        }), (e.auto_sections ? ? []).map(e => (0, W.jsxs)(`div`, {
            className: `pms-kpi-sub`,
            "data-testid": `${o}-auto-${e.key}`,
            style: {
                marginTop: 4
            },
            children: [e.label, ` `, (0, W.jsxs)(`span`, {
                className: `pms-score-wt`,
                children: [`· `, e.weight, `%`]
            }), ` — scored from goal progress (OKR scoring: Auto-score), not rated here.`]
        }, e.key))]
    })
}

function xa() {
    let e = o();
    return c({
        mutationFn: e => Q(`/reviews/self-review/draft/`, e),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`pms`, `reviews`]
        })
    })
}

function Sa() {
    let e = o();
    return c({
        mutationFn: e => Q(`/reviews/nominations/${e}/withdraw/`, {}),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [`pms`, `reviews`]
            }), e.invalidateQueries({
                queryKey: [`pms`, `manager-reviews`]
            })
        }
    })
}

function Ca() {
    let e = o();
    return c({
        mutationFn: e => Q(`/feedback/request/${e}/withdraw/`, {}),
        onSettled: () => {
            e.invalidateQueries({
                queryKey: [`pms`, `feedback`]
            }), e.invalidateQueries({
                queryKey: [`pms`, `cockpit`]
            })
        }
    })
}

function wa() {
    let e = o();
    return c({
        mutationFn: ({
            id: e,
            reason: t
        }) => Q(`/feedback/request/${e}/decline/`, {
            reason: t
        }),
        onSettled: () => {
            e.invalidateQueries({
                queryKey: [`pms`, `feedback`]
            }), e.invalidateQueries({
                queryKey: [`pms`, `cockpit`]
            })
        }
    })
}

function Ta(e) {
    return [e.goals_text, e.strengths_text, e.development_text].some(e => (e ? ? ``).trim().length > 0)
}

function Ea(e, t) {
    return e.goals_text !== t.goals_text || e.strengths_text !== t.strengths_text || e.development_text !== t.development_text
}

function Da(e) {
    return e === `approved` ? {
        decision: `rejected`,
        label: `Revoke`
    } : e === `rejected` ? {
        decision: `approved`,
        label: `Approve`
    } : null
}
var Oa = {
    open: {
        cls: `cl`,
        label: `Pending`
    },
    closed: {
        cls: `cp`,
        label: `Submitted`
    },
    withdrawn: {
        cls: `ci`,
        label: `Withdrawn`
    },
    declined: {
        cls: `ca`,
        label: `Declined`
    },
    expired: {
        cls: `ci`,
        label: `Expired`
    }
};

function ka(e) {
    return Oa[e] ? ? {
        cls: `ci`,
        label: e
    }
}

function Aa({
    shell: e,
    openEditorSeq: t = 0
}) {
    let {
        fail: n,
        done: r
    } = $(), {
        data: i
    } = hr(e.role.role_value), a = i ? .released ? .cycle_id ? ? e.active_cycle ? .id ? ? 0, {
        data: o
    } = ir(e.employee.id, a), s = ar(), c = br(), l = _r(), u = vr(), {
        onCycle: d
    } = he(), f = e.active_cycle ? .id, [p, m] = (0, U.useState)(!1), [h, g] = (0, U.useState)({
        goals_text: ``,
        strengths_text: ``,
        development_text: ``
    }), [_, v] = (0, U.useState)(!1), y = xa(), b = Sa(), x = e => {
        g(t => ({ ...t,
            ...e
        })), v(!0)
    }, [S, C] = (0, U.useState)({}), w = e => {
        C(e), v(!0)
    }, [E, D] = (0, U.useState)(!1), [O, k] = (0, U.useState)(!1), [A, j] = (0, U.useState)(null), [M, N] = (0, U.useState)(null), [P, F] = (0, U.useState)({
        q: ``,
        peer: null,
        rel: `Peer`
    }), I = gr(P.q, O && P.peer === null), L = yr(), [R, z] = (0, U.useState)(null), [B, V] = (0, U.useState)({
        goals_text: ``,
        strengths_text: ``,
        development_text: ``
    }), [ee, H] = (0, U.useState)({}), [te, ne] = (0, U.useState)({}), [re, ie] = (0, U.useState)(null), [ae, oe] = (0, U.useState)(!1), se = (0, U.useRef)(0), ce = Oe(i ? .tasks), le = ce ? .status === `done`;
    if ((0, U.useEffect)(() => {
            if (t > se.current && i) {
                if (se.current = t, le) return;
                if (!_) {
                    let e = i.self_review_draft;
                    g({
                        goals_text: e.goals_text,
                        strengths_text: e.strengths_text,
                        development_text: e.development_text
                    }), C(i.questionnaire ? .answers ? ? {})
                }
                m(!0)
            }
        }, [t, i, le, _]), !i) return null;
    let G = i.acknowledgement,
        ue = i.released ? .under_review === !0,
        de = i.tasks.filter(e => e.status !== `done`).length,
        fe = i.tasks.length - de,
        pe = je(i.tasks),
        me = i.tasks.filter(e => e.role !== `Self` && e.status === `open`).length,
        ge = i.self_review_draft,
        _e = i.rating_form,
        ve = Ee(e.active_cycle ? .stages, e.active_cycle ? .current_stage_index),
        ye = De(e.active_cycle ? .stages, e.active_cycle ? .current_stage_index),
        be = `Peer reviews open when HR advances the cycle to Peer / 360.`,
        xe = !ye && i.tasks.some(e => e.role !== `Self` && e.role !== `Head` && e.status !== `done` && e.subject_id !== void 0),
        Se = (t, i) => {
            s.mutate({
                subjectId: e.employee.id,
                decision: t,
                cycleId: a || f,
                reason: i
            }, {
                onSuccess: () => {
                    t === `disagreed` && oe(!1), r(t === `agreed` ? `Acknowledged — agreed` : `Disagreement recorded`, t === `agreed` ? `Your agreement is on the review.` : `Recorded permanently on the review (D19) — HR and your manager have been notified.`)
                },
                onError: n
            })
        },
        Ce = () => {
            _ || (g({
                goals_text: ge.goals_text,
                strengths_text: ge.strengths_text,
                development_text: ge.development_text
            }), C(i.questionnaire ? .answers ? ? {})), m(!0)
        },
        we = i.questionnaire,
        Te = Ni(we, S),
        ke = Ta(h) || !!we && Te && (Fi(we, S) ? .length ? ? 0) > 0,
        Me = _ && (Ea(h, ge) || !!we && Pi(S, we.answers ? ? {}));
    return (0, W.jsxs)(W.Fragment, {
        children: [(0, W.jsxs)(`div`, {
            className: `pms-kpis`,
            children: [(0, W.jsx)(J, {
                cls: `k-orange`,
                valColor: `var(--warning)`,
                label: (0, W.jsx)(W.Fragment, {
                    children: `📝 Tasks open`
                }),
                value: de,
                sub: `${fe} submitted`
            }), (0, W.jsx)(J, {
                cls: `k-orange`,
                valColor: `var(--warning)`,
                label: (0, W.jsx)(W.Fragment, {
                    children: `⏳ Next due`
                }),
                value: pe ? .value ? ? `—`,
                sub: pe ? pe.task.role === `Self` ? `self-review` : pe.task.role.toLowerCase() : `nothing due`
            }), (0, W.jsx)(J, {
                cls: `k-green`,
                valColor: `var(--success)`,
                label: (0, W.jsx)(W.Fragment, {
                    children: `🗂 Evidence ready`
                }),
                value: e.metrics.evidence_count,
                sub: `auto-assembled`
            }), (0, W.jsx)(J, {
                cls: `k-blue`,
                valColor: `var(--info)`,
                label: (0, W.jsx)(W.Fragment, {
                    children: `👥 As reviewer`
                }),
                value: me,
                sub: `peer · skip-level`
            })]
        }), i.released && (0, W.jsxs)(Y, {
            title: `Released rating — your sign-off`,
            aside: G ? (0, W.jsx)(q, {
                cls: G === `agreed` ? `cp` : `ca`,
                children: G === `agreed` ? `Acknowledged · agreed` : `Acknowledged · disagreement on record`
            }) : ue ? (0, W.jsx)(K, {
                needs: `ack`,
                scope: `cycle`,
                children: (0, W.jsx)(q, {
                    cls: `cl`,
                    children: `Being revised`
                })
            }) : (0, W.jsx)(K, {
                needs: `ack`,
                scope: `cycle`,
                children: (0, W.jsx)(q, {
                    cls: `cl`,
                    children: `Awaiting acknowledgement`
                })
            }),
            style: {
                marginBottom: 16
            },
            children: [(0, W.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 16,
                    flexWrap: `wrap`
                },
                children: [(0, W.jsx)(`div`, {
                    className: `pms-final-num`,
                    children: i.released.rating.toFixed(1)
                }), (0, W.jsxs)(`div`, {
                    children: [(0, W.jsxs)(`div`, {
                        className: `pms-kpi-sub`,
                        children: [`Performance · `, i.released.performance_band]
                    }), (0, W.jsxs)(`div`, {
                        className: `pms-kpi-sub`,
                        children: [`Potential · `, i.released.potential]
                    })]
                }), (0, W.jsxs)(`span`, {
                    style: {
                        marginLeft: `auto`,
                        display: `inline-flex`,
                        gap: 8
                    },
                    children: [(0, W.jsx)(`button`, {
                        className: `btn bs bsm`,
                        disabled: !o,
                        onClick: () => o && D(!0),
                        children: `Explain math`
                    }), !G && !ue ? (0, W.jsxs)(W.Fragment, {
                        children: [(0, W.jsx)(K, {
                            needs: `ack`,
                            scope: `cycle`,
                            children: (0, W.jsx)(`button`, {
                                className: `btn bp bsm`,
                                onClick: () => Se(`agreed`),
                                children: `Agree`
                            })
                        }), (0, W.jsx)(K, {
                            needs: [`ack`, `dispute`],
                            scope: `cycle`,
                            children: (0, W.jsx)(`button`, {
                                className: `btn bs bsm`,
                                onClick: () => oe(!0),
                                children: `Acknowledge with disagreement`
                            })
                        })]
                    }) : null]
                })]
            }), ue && !G ? (0, W.jsx)(K, {
                needs: `ack`,
                scope: `cycle`,
                children: (0, W.jsx)(`div`, {
                    className: `pms-kpi-sub`,
                    style: {
                        marginTop: 8
                    },
                    children: `Your rating is being revised — you can acknowledge once it is released again.`
                })
            }) : null, (0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                style: {
                    marginTop: 8
                },
                children: d(`ack`, `dispute`) ? `Your rating is transparent (full math) and your disagreement, if any, is recorded permanently on the review (D19).` : `Your rating is transparent (full math).`
            })]
        }), (0, W.jsx)(K, {
            needs: `peers`,
            scope: `cycle`,
            children: (0, W.jsxs)(Y, {
                title: `My 360 — nominated reviewers`,
                aside: Ae(e.active_cycle ? .status) ? (0, W.jsx)(K, {
                    needs: `peers`,
                    scope: `cycle`,
                    children: (0, W.jsx)(`button`, {
                        className: `btn bs bsm`,
                        onClick: () => {
                            F({
                                q: ``,
                                peer: null,
                                rel: `Peer`
                            }), k(!0)
                        },
                        children: `＋ Nominate peer`
                    })
                }) : null,
                style: {
                    marginBottom: 16
                },
                children: [i.nominations.map(e => (0, W.jsxs)(`div`, {
                    className: `pms-ev-item`,
                    children: [(0, W.jsxs)(`div`, {
                        children: [(0, W.jsx)(`b`, {
                            children: e.peer
                        }), (0, W.jsx)(`div`, {
                            className: `pms-kpi-sub`,
                            children: e.rel
                        })]
                    }), (0, W.jsxs)(`span`, {
                        style: {
                            marginLeft: `auto`
                        },
                        children: [e.status === `approved` ? (0, W.jsx)(q, {
                            cls: `cp`,
                            children: `Approved`
                        }) : e.status === `rejected` ? (0, W.jsx)(q, {
                            cls: `ca`,
                            children: `Rejected`
                        }) : (0, W.jsx)(q, {
                            cls: `cl`,
                            children: `Pending`
                        }), e.status === `pending` && e.id !== void 0 ? (0, W.jsxs)(W.Fragment, {
                            children: [` `, (0, W.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                disabled: b.isPending,
                                onClick: () => b.mutate(e.id, {
                                    onSuccess: () => r(`Nomination withdrawn`, e.peer),
                                    onError: n
                                }),
                                children: `Withdraw`
                            })]
                        }) : null]
                    })]
                }, e.id ? ? e.peer)), (0, W.jsxs)(K, {
                    needs: `anonymity`,
                    children: [(0, W.jsx)(`div`, {
                        className: `pms-kpi-sub`,
                        style: {
                            marginTop: 8
                        },
                        children: ri
                    }), i.peer_responses && !i.peer_responses.visible ? (0, W.jsxs)(`div`, {
                        className: `pms-kpi-sub`,
                        "data-testid": `pms-peer-pending`,
                        style: {
                            marginTop: 4
                        },
                        children: [`🔒 `, i.peer_responses.message || ii(i.peer_responses.submitted, i.peer_responses.min)]
                    }) : null]
                })]
            })
        }), (0, W.jsxs)(`div`, {
            className: `pms-grid pms-g2`,
            children: [(0, W.jsxs)(Y, {
                title: `My review tasks`,
                aside: (0, W.jsx)(`span`, {
                    style: {
                        fontSize: 11,
                        fontWeight: 500,
                        color: `var(--subtle)`
                    },
                    children: `self · peer · skip-level · dept head`
                }),
                children: [(0, W.jsxs)(`table`, {
                    className: `pms-t`,
                    children: [(0, W.jsx)(`thead`, {
                        children: (0, W.jsxs)(`tr`, {
                            children: [(0, W.jsx)(`th`, {
                                children: `Task`
                            }), (0, W.jsx)(`th`, {
                                children: `As`
                            }), (0, W.jsx)(`th`, {
                                children: `Status`
                            }), (0, W.jsx)(`th`, {})]
                        })
                    }), (0, W.jsx)(`tbody`, {
                        children: i.tasks.map(e => (0, W.jsxs)(`tr`, {
                            children: [(0, W.jsx)(`td`, {
                                children: (0, W.jsx)(`b`, {
                                    children: e.who
                                })
                            }), (0, W.jsx)(`td`, {
                                children: (0, W.jsx)(q, {
                                    cls: `ci`,
                                    children: e.role
                                })
                            }), (0, W.jsx)(`td`, {
                                children: e.status === `done` ? (0, W.jsx)(q, {
                                    cls: `cp`,
                                    children: `Submitted`
                                }) : (0, W.jsxs)(q, {
                                    cls: `cl`,
                                    children: [`Due `, e.due]
                                })
                            }), (0, W.jsx)(`td`, {
                                style: {
                                    textAlign: `right`
                                },
                                children: e.status === `done` ? (0, W.jsx)(`button`, {
                                    type: `button`,
                                    className: `btn bs bxs`,
                                    disabled: e.review_id === void 0 && !e.review_content,
                                    onClick: () => e.review_id === void 0 ? e.review_content && N({
                                        who: e.who,
                                        role: e.role,
                                        ...e.review_content
                                    }) : j(e.review_id),
                                    children: `View`
                                }) : e.role === `Self` ? (0, W.jsx)(`button`, {
                                    type: `button`,
                                    className: `btn bp bxs`,
                                    onClick: Ce,
                                    children: `Open`
                                }) : e.role === `Head` && e.subject_id !== void 0 ? (0, W.jsx)(`button`, {
                                    type: `button`,
                                    className: `btn bp bxs`,
                                    onClick: () => ie({
                                        who: e.who,
                                        subject_id: e.subject_id
                                    }),
                                    children: `Open`
                                }) : e.subject_id === void 0 ? (0, W.jsx)(`button`, {
                                    type: `button`,
                                    className: `btn bp bxs`,
                                    disabled: !0,
                                    style: {
                                        opacity: .55,
                                        cursor: `not-allowed`
                                    },
                                    title: `This task names no employee yet, so the review cannot be submitted against it.`,
                                    children: `Open`
                                }) : ye ? (0, W.jsx)(`button`, {
                                    type: `button`,
                                    className: `btn bp bxs`,
                                    onClick: () => {
                                        V({
                                            goals_text: ``,
                                            strengths_text: ``,
                                            development_text: ``
                                        }), ne({}), z({
                                            who: e.who,
                                            role: e.role,
                                            subject_id: e.subject_id
                                        })
                                    },
                                    children: `Open`
                                }) : (0, W.jsx)(`button`, {
                                    type: `button`,
                                    className: `btn bp bxs`,
                                    disabled: !0,
                                    style: {
                                        opacity: .55,
                                        cursor: `not-allowed`
                                    },
                                    title: be,
                                    children: `Open`
                                })
                            })]
                        }, e.id ? ? e.who))
                    })]
                }), xe ? (0, W.jsx)(`div`, {
                    className: `pms-kpi-sub`,
                    style: {
                        marginTop: 8
                    },
                    children: be
                }) : null]
            }), (0, W.jsxs)(Y, {
                title: (0, W.jsx)(W.Fragment, {
                    children: `Self-review — assembled from your evidence`
                }),
                aside: (0, W.jsx)(Ar, {
                    children: (0, W.jsx)(`span`, {
                        className: `pms-ai-badge`,
                        children: `AI-assisted draft`
                    })
                }),
                children: [(0, W.jsxs)(`div`, {
                    className: `pms-muted`,
                    style: {
                        marginBottom: 10
                    },
                    children: [`Drafted from `, ge.evidence_count, ` evidence items · `, ge.goals_count, ` goals · `, ge.feedback_count, ` feedback notes. Edit before submitting — AI never sets your rating.`]
                }), (0, W.jsx)(`div`, {
                    className: `pms-sec-h`,
                    children: `Goals & achievements`
                }), (0, W.jsx)(`div`, {
                    className: `pms-tl-card`,
                    style: {
                        marginBottom: 8
                    },
                    children: (0, W.jsx)(`div`, {
                        className: `pms-tl-body`,
                        children: ge.goals_text
                    })
                }), (0, W.jsx)(`div`, {
                    className: `pms-sec-h`,
                    children: `Strengths (cited)`
                }), (0, W.jsx)(`div`, {
                    className: `pms-tl-card`,
                    style: {
                        marginBottom: 8
                    },
                    children: (0, W.jsx)(`div`, {
                        className: `pms-tl-body`,
                        children: ge.strengths_text
                    })
                }), (0, W.jsx)(`div`, {
                    className: `pms-sec-h`,
                    children: `Development area`
                }), (0, W.jsx)(`div`, {
                    className: `pms-tl-card`,
                    children: (0, W.jsx)(`div`, {
                        className: `pms-tl-body`,
                        children: ge.development_text
                    })
                }), (0, W.jsxs)(`div`, {
                    style: {
                        marginTop: 14,
                        display: `flex`,
                        gap: 8
                    },
                    children: [le ? (0, W.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        disabled: ce ? .review_id === void 0,
                        onClick: () => ce ? .review_id !== void 0 && j(ce.review_id),
                        children: `View submitted review`
                    }) : (0, W.jsx)(`button`, {
                        className: `btn bp bsm`,
                        onClick: Ce,
                        children: `Open & edit full review`
                    }), (0, W.jsx)(Ar, {
                        children: (0, W.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bsm`,
                            disabled: u.isPending || le,
                            title: le ? `Your self-review is submitted — only an HR reopen can revise it` : void 0,
                            onClick: () => u.mutate(void 0, {
                                onSuccess: () => {
                                    v(!1), r(`Draft regenerated`, `Counts refreshed from your latest evidence, goals & feedback.`)
                                },
                                onError: n
                            }),
                            children: u.isPending ? `Regenerating…` : `↻ Regenerate`
                        })
                    })]
                })]
            })]
        }), (0, W.jsx)(fi, {
            open: p,
            onOpenChange: m,
            icon: `📝`,
            title: e.active_cycle ? .name ? `Self-review — ${e.active_cycle.name}` : `Self-review`,
            subtitle: `Assembled from your evidence · AI never sets your rating (D11). Edit, then submit.`,
            subjectId: e.employee.id,
            cycleId: f,
            footer: (0, W.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    justifyContent: `flex-end`,
                    alignItems: `center`
                },
                children: [ve ? Me ? (0, W.jsx)(`span`, {
                    className: `pms-kpi-sub`,
                    style: {
                        marginRight: `auto`
                    },
                    children: `Unsaved changes — Save draft keeps them.`
                }) : null : (0, W.jsx)(`span`, {
                    className: `pms-kpi-sub`,
                    style: {
                        marginRight: `auto`
                    },
                    children: `Self-review opens when HR advances the cycle.`
                }), (0, W.jsx)(`button`, {
                    className: `btn bs bsm`,
                    onClick: () => m(!1),
                    children: `Cancel`
                }), (0, W.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    disabled: y.isPending || !ve || le,
                    onClick: () => {
                        y.mutate({
                            cycle_id: f,
                            ...h,
                            ...we ? {
                                answers: Fi(we, S)
                            } : {}
                        }, {
                            onSuccess: () => {
                                v(!1), m(!1), r(`Draft saved`, `Your self-review is kept — submit it when you are ready.`)
                            },
                            onError: n
                        })
                    },
                    title: ve ? void 0 : `Self-review opens when HR advances the cycle`,
                    children: y.isPending ? `Saving…` : `Save draft`
                }), (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    disabled: c.isPending || !ve || le || !Te || !ke,
                    onClick: () => {
                        c.mutate({
                            cycle_id: f,
                            evidence_count: ge.evidence_count,
                            goals_count: ge.goals_count,
                            feedback_count: ge.feedback_count,
                            ...h,
                            ..._e ? {
                                scores: Oi(_e, ee)
                            } : {},
                            ...we ? {
                                answers: Fi(we, S)
                            } : {}
                        }, {
                            onSuccess: () => {
                                v(!1), m(!1), r(`Self-review submitted`, `Your self-review is on the cycle.`)
                            },
                            onError: n
                        })
                    },
                    title: ve ? Te ? ke ? void 0 : `Write at least one section first` : `Answer every question first` : `Self-review opens when HR advances the cycle`,
                    children: c.isPending ? `Submitting…` : `Submit self-review`
                })]
            }),
            children: (0, W.jsxs)(`div`, {
                className: `pms-portal`,
                children: [_e ? (0, W.jsx)(ba, {
                    form: _e,
                    picks: ee,
                    onPicks: H,
                    idPrefix: `self-rating`
                }) : null, (0, W.jsx)(`label`, {
                    className: `pms-sec-h`,
                    children: `Goals & achievements`
                }), (0, W.jsx)(`textarea`, {
                    className: `form-input`,
                    rows: 4,
                    style: {
                        width: `100%`,
                        marginBottom: 12
                    },
                    value: h.goals_text,
                    onChange: e => x({
                        goals_text: e.target.value
                    })
                }), (0, W.jsx)(`label`, {
                    className: `pms-sec-h`,
                    children: `Strengths (cited)`
                }), (0, W.jsx)(`textarea`, {
                    className: `form-input`,
                    rows: 3,
                    style: {
                        width: `100%`,
                        marginBottom: 12
                    },
                    value: h.strengths_text,
                    onChange: e => x({
                        strengths_text: e.target.value
                    })
                }), (0, W.jsx)(`label`, {
                    className: `pms-sec-h`,
                    children: `Development area`
                }), (0, W.jsx)(`textarea`, {
                    className: `form-input`,
                    rows: 3,
                    style: {
                        width: `100%`
                    },
                    value: h.development_text,
                    onChange: e => x({
                        development_text: e.target.value
                    })
                }), we ? (0, W.jsx)(zi, {
                    form: we,
                    answers: S,
                    onChange: w
                }) : null]
            })
        }), (0, W.jsx)(fi, {
            open: R !== null,
            onOpenChange: e => !e && z(null),
            icon: `📋`,
            title: R ? `Review — ${R.who}` : ``,
            subtitle: R ? `As ${R.role.toLowerCase()} rater · ${_e?`your ratings feed the composite — calibration releases the final number`:`your review does not set the rating (calibration owns the number)`}` : ``,
            subjectId: R ? .subject_id,
            cycleId: f,
            footer: (0, W.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    justifyContent: `flex-end`
                },
                children: [(0, W.jsx)(`button`, {
                    className: `btn bs bsm`,
                    onClick: () => z(null),
                    children: `Cancel`
                }), (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    disabled: L.isPending || !(B.goals_text.trim() || B.strengths_text.trim() || B.development_text.trim()),
                    onClick: () => {
                        if (!R) return;
                        let e = R;
                        L.mutate({
                            subject_id: e.subject_id,
                            cycle_id: f,
                            ...B,
                            ..._e ? {
                                scores: Oi(_e, te)
                            } : {}
                        }, {
                            onSuccess: () => {
                                z(t => t && t.subject_id === e.subject_id ? null : t), r(`Review submitted`, e.who)
                            },
                            onError: n
                        })
                    },
                    children: L.isPending ? `Submitting…` : `Submit review`
                })]
            }),
            children: (0, W.jsxs)(`div`, {
                className: `pms-portal`,
                children: [_e ? (0, W.jsx)(ba, {
                    form: _e,
                    picks: te,
                    onPicks: ne,
                    idPrefix: `peer-rating`
                }) : null, (0, W.jsx)(`label`, {
                    className: `pms-sec-h`,
                    children: `Goals & achievements`
                }), (0, W.jsx)(`textarea`, {
                    className: `form-input`,
                    rows: 3,
                    style: {
                        width: `100%`,
                        marginBottom: 12
                    },
                    value: B.goals_text,
                    onChange: e => V(t => ({ ...t,
                        goals_text: e.target.value
                    }))
                }), (0, W.jsx)(`label`, {
                    className: `pms-sec-h`,
                    children: `Strengths`
                }), (0, W.jsx)(`textarea`, {
                    className: `form-input`,
                    rows: 2,
                    style: {
                        width: `100%`,
                        marginBottom: 12
                    },
                    value: B.strengths_text,
                    onChange: e => V(t => ({ ...t,
                        strengths_text: e.target.value
                    }))
                }), (0, W.jsx)(`label`, {
                    className: `pms-sec-h`,
                    children: `Development area`
                }), (0, W.jsx)(`textarea`, {
                    className: `form-input`,
                    rows: 2,
                    style: {
                        width: `100%`
                    },
                    value: B.development_text,
                    onChange: e => V(t => ({ ...t,
                        development_text: e.target.value
                    }))
                })]
            })
        }), ae ? (0, W.jsx)(Hi, {
            open: !0,
            onOpenChange: oe,
            pending: s.isPending,
            onSubmit: e => Se(`disagreed`, e)
        }) : null, re ? (0, W.jsx)(Bi, {
            task: re,
            cycleId: f,
            onClose: () => ie(null)
        }) : null, o ? (0, W.jsx)(Be, {
            open: E,
            onOpenChange: D,
            score: o
        }) : null, (0, W.jsx)(T, {
            open: O,
            onOpenChange: k,
            icon: `🗳️`,
            title: `Nominate a peer reviewer`,
            subtitle: `Add a peer for your 360 review — pending manager approval.`,
            size: `narrow`,
            footer: (0, W.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    justifyContent: `flex-end`
                },
                children: [(0, W.jsx)(`button`, {
                    className: `btn bs bsm`,
                    onClick: () => k(!1),
                    children: `Cancel`
                }), (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    disabled: l.isPending || P.peer === null,
                    onClick: () => {
                        if (P.peer === null) return;
                        let e = P.peer;
                        l.mutate(Xr({
                            peer_employee_id: e.employee_id,
                            rel: P.rel
                        }, f), {
                            onSuccess: () => {
                                k(!1), r(`Nominated ${e.name}`, `Pending manager approval.`)
                            },
                            onError: n
                        })
                    },
                    children: l.isPending ? `Nominating…` : `Nominate`
                })]
            }),
            children: (0, W.jsxs)(`div`, {
                className: `pms-portal`,
                children: [(0, W.jsx)(`label`, {
                    className: `p2-set-lbl`,
                    children: `Peer`
                }), P.peer === null ? (0, W.jsxs)(W.Fragment, {
                    children: [(0, W.jsx)(`input`, {
                        className: `form-input`,
                        style: {
                            width: `100%`,
                            marginBottom: 6
                        },
                        placeholder: `Search colleague…`,
                        value: P.q,
                        onChange: e => F(t => ({ ...t,
                            q: e.target.value
                        }))
                    }), (0, W.jsx)(`div`, {
                        style: {
                            marginBottom: 12
                        },
                        "data-testid": `peer-matches`,
                        children: P.q.trim() && I.data ? .length === 0 ? (0, W.jsxs)(`div`, {
                            className: `pms-kpi-sub`,
                            children: [`No enrolled colleague matches “`, P.q.trim(), `”.`]
                        }) : (I.data ? ? []).map(e => (0, W.jsx)(`button`, {
                            type: `button`,
                            className: `pms-ev-item`,
                            style: {
                                width: `100%`,
                                textAlign: `left`,
                                cursor: `pointer`
                            },
                            onClick: () => F(t => ({ ...t,
                                peer: e
                            })),
                            children: (0, W.jsxs)(`div`, {
                                children: [(0, W.jsx)(`b`, {
                                    children: e.name
                                }), (0, W.jsx)(`div`, {
                                    className: `pms-kpi-sub`,
                                    children: e.dept
                                })]
                            })
                        }, e.employee_id))
                    })]
                }) : (0, W.jsxs)(`div`, {
                    className: `pms-ev-item`,
                    style: {
                        marginBottom: 12
                    },
                    children: [(0, W.jsxs)(`div`, {
                        children: [(0, W.jsx)(`b`, {
                            children: P.peer.name
                        }), (0, W.jsx)(`div`, {
                            className: `pms-kpi-sub`,
                            children: P.peer.dept
                        })]
                    }), (0, W.jsx)(`span`, {
                        style: {
                            marginLeft: `auto`
                        },
                        children: (0, W.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bxs`,
                            onClick: () => F(e => ({ ...e,
                                peer: null,
                                q: ``
                            })),
                            children: `Change`
                        })
                    })]
                }), (0, W.jsx)(`label`, {
                    className: `p2-set-lbl`,
                    children: `Relationship`
                }), (0, W.jsxs)(`select`, {
                    className: `form-input`,
                    style: {
                        width: `100%`
                    },
                    value: P.rel,
                    onChange: e => F(t => ({ ...t,
                        rel: e.target.value
                    })),
                    children: [(0, W.jsx)(`option`, {
                        children: `Peer`
                    }), (0, W.jsx)(`option`, {
                        children: `Cross-team`
                    }), (0, W.jsx)(`option`, {
                        children: `Skip-level`
                    }), (0, W.jsx)(`option`, {
                        children: `Direct report (upward)`
                    })]
                })]
            })
        }), (0, W.jsx)(ya, {
            mode: `mine`
        }), A === null ? null : (0, W.jsx)(gi, {
            reviewId: A,
            open: !0,
            onOpenChange: e => !e && j(null)
        }), (0, W.jsx)(T, {
            open: !!M,
            onOpenChange: e => {
                e || N(null)
            },
            icon: `📄`,
            title: M ? `${M.who} — ${M.role} review` : ``,
            subtitle: `Read-only view of the submitted review.`,
            size: `wide`,
            footer: (0, W.jsx)(`div`, {
                style: {
                    display: `flex`,
                    justifyContent: `flex-end`
                },
                children: (0, W.jsx)(`button`, {
                    className: `btn bs bsm`,
                    onClick: () => N(null),
                    children: `Close`
                })
            }),
            children: M && (0, W.jsxs)(`div`, {
                className: `pms-portal`,
                children: [(0, W.jsx)(`div`, {
                    className: `pms-sec-h`,
                    children: `Goals & achievements`
                }), (0, W.jsx)(`div`, {
                    className: `pms-tl-card`,
                    style: {
                        marginBottom: 12
                    },
                    children: (0, W.jsx)(`div`, {
                        className: `pms-tl-body`,
                        children: M.goals_text || `—`
                    })
                }), (0, W.jsx)(`div`, {
                    className: `pms-sec-h`,
                    children: `Strengths (cited)`
                }), (0, W.jsx)(`div`, {
                    className: `pms-tl-card`,
                    style: {
                        marginBottom: 12
                    },
                    children: (0, W.jsx)(`div`, {
                        className: `pms-tl-body`,
                        children: M.strengths_text || `—`
                    })
                }), (0, W.jsx)(`div`, {
                    className: `pms-sec-h`,
                    children: `Development area`
                }), (0, W.jsx)(`div`, {
                    className: `pms-tl-card`,
                    children: (0, W.jsx)(`div`, {
                        className: `pms-tl-body`,
                        children: M.development_text || `—`
                    })
                })]
            })
        })]
    })
}
var ja = `/kapi/v1/pms`;

function Ma(e, t) {
    return s({
        queryKey: [`pms`, `feedback`, e, t],
        queryFn: async () => {
            let n = await l(`${ja}/feedback/?subject_id=${e}&cycle_id=${t}`);
            return Bt.parse(n).data
        },
        staleTime: 12e4
    })
}

function Na() {
    let e = o();
    return c({
        mutationFn: e => Q(`/feedback/`, e),
        onSuccess: () => {
            for (let t of [`feedback`, `recognition`, `rail`, `evidence`]) e.invalidateQueries({
                queryKey: [`pms`, t]
            })
        }
    })
}

function Pa() {
    let e = o();
    return c({
        mutationFn: e => Q(`/feedback/request/`, e),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`pms`, `feedback`]
        })
    })
}

function Fa() {
    let e = o();
    return c({
        mutationFn: e => Q(`/feedback/request/${e}/remind/`),
        onSettled: () => e.invalidateQueries({
            queryKey: [`pms`, `feedback`]
        })
    })
}
var Ia = e => {
    if (!e) return `—`;
    let t = new Date(e);
    return t.toLocaleDateString(`en-IN`, {
        day: `2-digit`,
        month: `short`,
        ...t.getFullYear() === new Date().getFullYear() ? {} : {
            year: `numeric`
        }
    })
};

function La({
    panel: e,
    incoming: t,
    outgoing: n,
    onRespond: r,
    onRequest: i
}) {
    let a = Fa(),
        o = Ca(),
        s = wa(),
        [c, l] = (0, U.useState)(null),
        [u, d] = (0, U.useState)(``),
        {
            done: f,
            fail: p
        } = $(),
        [m, h] = (0, U.useState)([]),
        g = e => e.reminded_today === !0 || m.includes(e.id),
        _ = t.filter(e => e.status === `open`),
        v = t.filter(e => e.status !== `open`),
        y = n.filter(e => e.status === `open`),
        b = e => a.mutate(e.id, {
            onSuccess: t => {
                let n = t,
                    r = Object.values(n ? .skipped ? ? {}).reduce((e, t) => e + t, 0);
                n ? .sent && h(t => [...t, e.id]), f(`Reminder ${n?.sent?`sent`:`not sent`} to ${e.to}`, `${n?.sent??0} sent · ${r} skipped`)
            },
            onError: p
        }),
        x = e => o.mutate(e.id, {
            onSuccess: () => f(`Request withdrawn`, `${e.to} no longer has this task.`),
            onError: p
        }),
        S = () => {
            if (!c || !u.trim()) return;
            let e = c;
            s.mutate({
                id: e.id,
                reason: u.trim()
            }, {
                onSuccess: () => {
                    l(null), d(``), f(`Request declined`, `${e.from} sees your reason.`)
                },
                onError: p
            })
        },
        C = (e, t, n, r) => e === `declined` ? `${t===`in`?`you declined`:`declined`}${r?` · “${r}”`:``}` : e === `withdrawn` ? t === `in` ? `withdrawn by ${n}` : `withdrawn` : e === `expired` ? `expired · the cycle closed` : t === `in` ? `answered · in their evidence now` : `answered`;
    return (0, W.jsxs)(`div`, {
        id: `pms-fb-reqs-${e}`,
        "data-testid": `pms-fb-reqs`,
        children: [(0, W.jsxs)(Y, {
            style: {
                marginTop: 14
            },
            title: (0, W.jsxs)(W.Fragment, {
                children: [`Feedback requests `, (0, W.jsx)(`span`, {
                    className: `pms-kpi-sub`,
                    style: {
                        fontWeight: 500,
                        marginLeft: 6
                    },
                    children: `assigned tasks — a request names a rater, a competency and a due date`
                })]
            }),
            aside: (0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: i,
                children: `＋ Request`
            }),
            children: [(0, W.jsxs)(`div`, {
                className: `pms-grid pms-g2`,
                style: {
                    gap: 18
                },
                children: [(0, W.jsxs)(`div`, {
                    children: [(0, W.jsxs)(`div`, {
                        className: `pms-sec-h`,
                        children: [`Requested from you `, (0, W.jsx)(`span`, {
                            className: `pms-audit-n`,
                            children: _.length
                        })]
                    }), _.length === 0 ? (0, W.jsx)(`div`, {
                        className: `pms-req`,
                        children: (0, W.jsx)(`div`, {
                            className: `m pms-kpi-sub`,
                            children: `Nothing waiting on you.`
                        })
                    }) : null, _.map(e => (0, W.jsxs)(`div`, {
                        className: `pms-req`,
                        "data-req": e.id,
                        children: [(0, W.jsxs)(`div`, {
                            className: `m`,
                            children: [(0, W.jsx)(`b`, {
                                children: e.from
                            }), ` asked for your feedback on `, (0, W.jsx)(`b`, {
                                children: e.competency
                            }), (0, W.jsxs)(`div`, {
                                className: `s`,
                                children: [`about `, e.subject, ` · due `, Ia(e.due_on)]
                            })]
                        }), (0, W.jsxs)(`div`, {
                            className: `a`,
                            children: [(0, W.jsx)(`button`, {
                                type: `button`,
                                className: `btn bp bxs`,
                                onClick: () => r(e),
                                children: `Respond`
                            }), (0, W.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                onClick: () => {
                                    d(``), l(e)
                                },
                                children: `Decline`
                            })]
                        })]
                    }, e.id)), v.map(e => (0, W.jsxs)(`div`, {
                        className: `pms-req`,
                        children: [(0, W.jsxs)(`div`, {
                            className: `m`,
                            style: {
                                color: `var(--muted)`
                            },
                            children: [(0, W.jsx)(`b`, {
                                children: e.from
                            }), ` · `, e.competency, (0, W.jsx)(`div`, {
                                className: `s`,
                                children: C(e.status, `in`, e.from, e.decline_reason)
                            })]
                        }), (0, W.jsx)(`div`, {
                            className: `a`,
                            children: (0, W.jsx)(q, {
                                cls: ka(e.status).cls,
                                children: ka(e.status).label
                            })
                        })]
                    }, e.id))]
                }), (0, W.jsxs)(`div`, {
                    children: [(0, W.jsxs)(`div`, {
                        className: `pms-sec-h`,
                        children: [`You requested `, (0, W.jsxs)(`span`, {
                            className: `pms-audit-n`,
                            children: [y.length, ` open`]
                        })]
                    }), n.length === 0 ? (0, W.jsx)(`div`, {
                        className: `pms-req`,
                        children: (0, W.jsx)(`div`, {
                            className: `m pms-kpi-sub`,
                            children: `No open requests.`
                        })
                    }) : null, n.map(e => (0, W.jsxs)(`div`, {
                        className: `pms-req`,
                        children: [(0, W.jsxs)(`div`, {
                            className: `m`,
                            style: e.status === `open` ? void 0 : {
                                color: `var(--muted)`
                            },
                            children: [(0, W.jsx)(`b`, {
                                children: e.to
                            }), ` · `, e.competency, (0, W.jsx)(`div`, {
                                className: `s`,
                                children: e.status === `open` ? `due ${Ia(e.due_on)}` : C(e.status, `out`, e.to, e.decline_reason)
                            })]
                        }), (0, W.jsxs)(`div`, {
                            className: `a`,
                            children: [(0, W.jsx)(q, {
                                cls: ka(e.status).cls,
                                children: ka(e.status).label
                            }), e.status === `open` && g(e) ? (0, W.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                disabled: !0,
                                title: `One reminder a day — the next can go tomorrow`,
                                children: `Reminded today`
                            }) : null, e.status === `open` && !g(e) ? (0, W.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                disabled: a.isPending,
                                onClick: () => b(e),
                                children: `Remind`
                            }) : null, e.status === `open` ? (0, W.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                disabled: o.isPending,
                                onClick: () => x(e),
                                children: `Withdraw`
                            }) : null]
                        })]
                    }, e.id))]
                })]
            }), (0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                style: {
                    marginTop: 8
                },
                children: `A request is a task in the rater’s queue with a due date — not a line in the audit trail. Answers write to the requester’s evidence and show in the review rail.`
            })]
        }), (0, W.jsx)(T, {
            open: c !== null,
            onOpenChange: e => {
                e || l(null)
            },
            icon: `🙅`,
            size: `narrow`,
            title: `Decline this request`,
            subtitle: c ? `${c.from} asked about ${c.subject} · ${c.competency}. They see your reason.` : ``,
            footer: (0, W.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    justifyContent: `flex-end`
                },
                children: [(0, W.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    onClick: () => l(null),
                    children: `Cancel`
                }), (0, W.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp bsm`,
                    disabled: !u.trim() || s.isPending,
                    onClick: S,
                    title: u.trim() ? void 0 : `Say why — the requester sees it`,
                    children: s.isPending ? `Declining…` : `Decline request`
                })]
            }),
            children: (0, W.jsxs)(`div`, {
                className: `pms-portal`,
                children: [(0, W.jsxs)(`label`, {
                    className: `p2-set-lbl`,
                    htmlFor: `pmsrf-decline`,
                    children: [`Reason `, (0, W.jsx)(`span`, {
                        style: {
                            color: `var(--warning)`
                        },
                        children: `· required`
                    })]
                }), (0, W.jsx)(`textarea`, {
                    id: `pmsrf-decline`,
                    className: `form-input`,
                    rows: 3,
                    style: {
                        width: `100%`
                    },
                    maxLength: 500,
                    placeholder: `e.g. I have not worked with them this cycle`,
                    value: u,
                    onChange: e => d(e.target.value)
                })]
            })
        })]
    })
}
var Ra = e => {
    let t = new Date;
    return t.setDate(t.getDate() + e), `${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,`0`)}-${String(t.getDate()).padStart(2,`0`)}`
};

function za({
    id: e,
    value: t,
    onChange: n,
    invalid: r = !1,
    excludeId: i,
    locked: a = !1,
    testIdPrefix: o = `rater`,
    onQueryChange: s
}) {
    let [c, l] = (0, U.useState)(``), u = gr(c, t === null, `feedback`), d = (u.data ? ? []).filter(e => e.employee_id !== i);
    return t === null ? (0, W.jsxs)(W.Fragment, {
        children: [(0, W.jsx)(`input`, {
            id: e,
            className: `form-input${r?` pms-just-err`:``}`,
            style: {
                width: `100%`,
                marginBottom: 6
            },
            placeholder: `Search colleague…`,
            value: c,
            onChange: e => {
                l(e.target.value), s ? .()
            }
        }), (0, W.jsx)(`div`, {
            style: {
                marginBottom: 12
            },
            "data-testid": `${o}-matches`,
            children: c.trim() && u.data && d.length === 0 ? (0, W.jsxs)(`div`, {
                className: `pms-kpi-sub`,
                children: [`No enrolled colleague matches “`, c.trim(), `”.`]
            }) : d.map(e => (0, W.jsx)(`button`, {
                type: `button`,
                className: `pms-ev-item`,
                style: {
                    width: `100%`,
                    textAlign: `left`,
                    cursor: `pointer`
                },
                onClick: () => n(e),
                children: (0, W.jsxs)(`div`, {
                    children: [(0, W.jsx)(`b`, {
                        children: e.name
                    }), (0, W.jsx)(`div`, {
                        className: `pms-kpi-sub`,
                        children: e.dept
                    })]
                })
            }, e.employee_id))
        })]
    }) : (0, W.jsxs)(`div`, {
        className: `pms-ev-item`,
        style: {
            marginBottom: 12
        },
        "data-testid": `${o}-picked`,
        children: [(0, W.jsxs)(`div`, {
            children: [(0, W.jsx)(`b`, {
                children: t.name
            }), t.dept ? (0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                children: t.dept
            }) : null]
        }), a ? null : (0, W.jsx)(`span`, {
            style: {
                marginLeft: `auto`
            },
            children: (0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bs bxs`,
                onClick: () => n(null),
                children: `Change`
            })
        })]
    })
}

function Ba({
    open: e,
    onOpenChange: t,
    subjectId: n,
    about: r,
    cycleId: i
}) {
    let [a, o] = (0, U.useState)(``), [s, c] = (0, U.useState)(null), [l, u] = (0, U.useState)(``), [d, f] = (0, U.useState)(() => Ra(7)), [p, m] = (0, U.useState)(null), h = Pa(), {
        done: g,
        fail: _
    } = $(), v = () => {
        o(``), c(null), u(``), f(Ra(7)), m(null)
    }, y = n === void 0 && (r ? .length ? ? 0) > 0, b = n ? ? (y && a ? Number(a) : void 0), x = e => {
        e || v(), t(e)
    }, S = d !== `` && d < Ra(0), C = s !== null && l.trim().length > 0 && !S && !h.isPending;
    return (0, W.jsx)(T, {
        open: e,
        onOpenChange: x,
        icon: `📩`,
        title: `Request feedback`,
        subtitle: `Each rater gets a task — one competency, one due date — in their Feedback queue.`,
        footer: (0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                justifyContent: `flex-end`
            },
            children: [(0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: () => x(!1),
                children: `Cancel`
            }), (0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                disabled: !C,
                onClick: () => {
                    if (!s) {
                        m(`Name the rater — a request is a task for someone`);
                        return
                    }
                    if (!l.trim()) {
                        m(`Name the competency — the rater must know what to speak to`);
                        return
                    }
                    h.mutate(Xr({ ...b === void 0 ? {} : {
                            subject_id: b
                        },
                        rater_employee_id: s.employee_id,
                        competency: l.trim(),
                        due_on: d || void 0
                    }, i), {
                        onSuccess: () => {
                            g(`Feedback requested`, `${s.name} has a task on ${l.trim()} due ${Ia(d)}.`), x(!1)
                        },
                        onError: _
                    })
                },
                title: s === null ? `Name the rater — a request is a task for someone` : void 0,
                children: h.isPending ? `Sending…` : `Send request`
            })]
        }),
        children: (0, W.jsxs)(`div`, {
            className: `pms-portal`,
            children: [y ? (0, W.jsxs)(W.Fragment, {
                children: [(0, W.jsx)(`label`, {
                    className: `p2-set-lbl`,
                    htmlFor: `pmsrf-about`,
                    children: `About`
                }), (0, W.jsxs)(`select`, {
                    id: `pmsrf-about`,
                    className: `form-input`,
                    style: {
                        width: `100%`,
                        marginBottom: 12
                    },
                    value: a,
                    onChange: e => o(e.target.value),
                    children: [(0, W.jsx)(`option`, {
                        value: ``,
                        children: `Myself`
                    }), (r ? ? []).map(e => (0, W.jsx)(`option`, {
                        value: String(e.id),
                        children: e.name
                    }, e.id))]
                })]
            }) : null, (0, W.jsxs)(`label`, {
                className: `p2-set-lbl`,
                htmlFor: `pmsrf-who`,
                children: [`Rater `, (0, W.jsx)(`span`, {
                    style: {
                        color: `var(--warning)`
                    },
                    children: `· required`
                })]
            }), (0, W.jsx)(za, {
                id: `pmsrf-who`,
                value: s,
                onChange: c,
                invalid: p !== null,
                onQueryChange: () => m(null)
            }), (0, W.jsxs)(`div`, {
                className: `pms-grid pms-g2`,
                children: [(0, W.jsxs)(`div`, {
                    children: [(0, W.jsx)(`label`, {
                        className: `p2-set-lbl`,
                        htmlFor: `pmsrf-comp`,
                        children: `Competency`
                    }), (0, W.jsx)(`input`, {
                        id: `pmsrf-comp`,
                        className: `form-input`,
                        style: {
                            width: `100%`
                        },
                        placeholder: `e.g. Collaboration`,
                        maxLength: 128,
                        value: l,
                        onChange: e => {
                            u(e.target.value), m(null)
                        }
                    })]
                }), (0, W.jsxs)(`div`, {
                    children: [(0, W.jsx)(`label`, {
                        className: `p2-set-lbl`,
                        htmlFor: `pmsrf-due`,
                        children: `Due`
                    }), (0, W.jsx)(`input`, {
                        id: `pmsrf-due`,
                        className: `form-input${S?` pms-just-err`:``}`,
                        type: `date`,
                        min: Ra(0),
                        style: {
                            width: `100%`
                        },
                        "aria-invalid": S || void 0,
                        "aria-describedby": S ? `pmsrf-due-err` : void 0,
                        value: d,
                        onChange: e => f(e.target.value)
                    }), S ? (0, W.jsx)(`div`, {
                        id: `pmsrf-due-err`,
                        className: `pms-kpi-sub`,
                        role: `alert`,
                        style: {
                            color: `var(--danger)`,
                            marginTop: 4
                        },
                        children: `Due date can’t be in the past`
                    }) : null]
                })]
            }), p ? (0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                role: `alert`,
                style: {
                    marginTop: 8,
                    color: `var(--warning)`
                },
                children: p
            }) : null]
        })
    })
}
var Va = `/kapi/v1/pms`;

function Ha(e, t = 5) {
    return s({
        queryKey: [`pms`, `recognition`, e, t],
        queryFn: async () => {
            let n = await l(`${Va}/recognition/?scope=${e}&limit=${t}`);
            return Ut.parse(n).data
        },
        staleTime: 6e4
    })
}

function Ua(e) {
    let t = e.trim();
    return t ? t.length > 255 ? `At most 255 characters` : null : `A reason is required`
}
var Wa = {
    visible: `Visible`,
    retracted: `Retracted by author`,
    hidden: `Hidden`,
    removed: `Removed`
};

function Ga(e) {
    let t = Wa[e.state ? ? `visible`];
    if (!e.state || e.state === `visible`) return t;
    let n = e.hidden_by ? ` by ${e.hidden_by}` : ``;
    return `${t}${e.state===`retracted`?``:n}${e.hidden_reason?` — ${e.hidden_reason}`:``}`
}

function Ka(e) {
    let t = o();
    return c({
        mutationFn: e,
        onSuccess: () => {
            t.invalidateQueries({
                queryKey: [`pms`, `recognition`]
            }), t.invalidateQueries({
                queryKey: [`pms`, `feedback`]
            }), t.invalidateQueries({
                queryKey: [`pms`, `evidence`]
            })
        }
    })
}

function qa() {
    return Ka(({
        id: e,
        reason: t
    }) => l(`${Z}/recognition/${e}/`, {
        method: `DELETE`,
        body: JSON.stringify(t ? {
            reason: t
        } : {})
    }))
}

function Ja() {
    return Ka(({
        id: e,
        hidden: t,
        reason: n
    }) => nr(`/recognition/${e}/`, {
        hidden: t,
        ...n ? {
            reason: n
        } : {}
    }))
}

function Ya(e = !0, t = 50) {
    return s({
        queryKey: [`pms`, `recognition`, `moderation`, t],
        queryFn: async () => {
            let e = await l(`${Z}/recognition/?scope=company&moderation=1&limit=${t}`);
            return Ut.parse(e).data
        },
        enabled: e
    })
}
var Xa = {
    hide: {
        title: `Hide this post`,
        button: `Hide post`,
        note: `The post leaves the wall, the Feedback tab and the evidence timeline. HR can show it again.`
    },
    remove: {
        title: `Remove this post`,
        button: `Remove for good`,
        note: `Removal is final — the post stays only on HR’s moderation view and the audit trail.`
    }
};

function Za({
    item: e,
    act: t,
    onClose: n
}) {
    let [r, i] = (0, U.useState)(``), [a, o] = (0, U.useState)(!1), s = Ja(), c = qa(), {
        done: l,
        fail: u
    } = $(), d = s.isPending || c.isPending, f = Ua(r), p = Xa[t];
    return (0, W.jsxs)(T, {
        open: !0,
        onOpenChange: e => !e && n(),
        icon: `🛡`,
        title: p.title,
        subtitle: `${e.from} → ${e.to}`,
        size: `narrow`,
        footer: (0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                justifyContent: `flex-end`
            },
            children: [(0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: n,
                children: `Cancel`
            }), (0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                disabled: d,
                onClick: () => {
                    if (o(!0), f) return;
                    let i = {
                        onSuccess: () => {
                            l(t === `hide` ? `Post hidden` : `Post removed`), n()
                        },
                        onError: u
                    };
                    t === `hide` ? s.mutate({
                        id: e.id,
                        hidden: !0,
                        reason: r.trim()
                    }, i) : c.mutate({
                        id: e.id,
                        reason: r.trim()
                    }, i)
                },
                children: p.button
            })]
        }),
        children: [(0, W.jsxs)(`div`, {
            className: `pms-kpi-sub`,
            style: {
                marginBottom: 8
            },
            children: [`“`, e.msg, `”`]
        }), (0, W.jsx)(`label`, {
            className: `form-label`,
            htmlFor: `pms-recog-reason`,
            children: `Reason`
        }), (0, W.jsx)(`textarea`, {
            id: `pms-recog-reason`,
            className: `form-input`,
            rows: 3,
            maxLength: 255,
            value: r,
            onChange: e => i(e.target.value),
            onBlur: () => o(!0)
        }), a && f ? (0, W.jsx)(`div`, {
            className: `pms-kpi-sub`,
            role: `alert`,
            style: {
                color: `var(--red, #dc2626)`
            },
            children: f
        }) : null, (0, W.jsx)(`div`, {
            className: `pms-kpi-sub`,
            style: {
                marginTop: 6
            },
            children: p.note
        })]
    })
}

function Qa({
    item: e
}) {
    return !e.can_retract && !e.can_hide ? null : (0, W.jsx)($a, {
        item: e
    })
}

function $a({
    item: e
}) {
    let [t, n] = (0, U.useState)(null), r = qa(), {
        done: i,
        fail: a
    } = $();
    return (0, W.jsxs)(`span`, {
        className: `pms-recog-actions`,
        style: {
            marginLeft: `auto`,
            display: `inline-flex`,
            gap: 6,
            flexShrink: 0
        },
        children: [e.can_retract ? (0, W.jsx)(`button`, {
            type: `button`,
            className: `btn bs bxs`,
            disabled: r.isPending,
            onClick: () => {
                window.confirm(`Retract this post? It is removed from the wall for everyone.`) && r.mutate({
                    id: e.id
                }, {
                    onSuccess: () => i(`Post retracted`),
                    onError: a
                })
            },
            children: `Retract`
        }) : null, e.can_hide ? (0, W.jsx)(`button`, {
            type: `button`,
            className: `btn bs bxs`,
            onClick: () => n(`hide`),
            children: `Hide`
        }) : null, t ? (0, W.jsx)(Za, {
            item: e,
            act: t,
            onClose: () => n(null)
        }) : null]
    })
}
var eo = {
    me: `Me`,
    team: `Team`,
    company: `Company`
};

function to({
    panel: e,
    canSeeTeam: t,
    onRecognise: n
}) {
    let [r, i] = (0, U.useState)(t ? `team` : `me`), {
        data: a,
        isError: o
    } = Ha(r), s = Vt.filter(e => e !== `team` || t);
    return (0, W.jsx)(`div`, {
        id: `pms-recog-${e}`,
        "data-testid": `pms-recog-wall`,
        children: (0, W.jsxs)(Y, {
            title: (0, W.jsxs)(W.Fragment, {
                children: [`Recognition wall`, (0, W.jsx)(`span`, {
                    className: `pms-scope`,
                    "data-testid": `pms-recog-scope`,
                    children: s.map(e => (0, W.jsxs)(`button`, {
                        type: `button`,
                        className: `chip ${r===e?`on`:`ci`}`,
                        "aria-pressed": r === e,
                        onClick: () => i(e),
                        children: [eo[e], a && a.counts[e] !== null ? (0, W.jsx)(`b`, {
                            style: {
                                marginLeft: 3
                            },
                            children: a.counts[e]
                        }) : null]
                    }, e))
                }), (0, W.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp bxs`,
                    style: {
                        marginLeft: 8
                    },
                    onClick: n,
                    children: `🙌 Recognise`
                })]
            }),
            children: [o ? (0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                role: `alert`,
                children: `The wall could not be loaded right now.`
            }) : a && a.items.length === 0 ? (0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                children: `No public praise in this scope yet.`
            }) : a ? .items.map(e => (0, W.jsxs)(`div`, {
                className: `pms-ev-item`,
                children: [(0, W.jsx)(`span`, {
                    className: `pms-tl-tag`,
                    style: {
                        background: `rgba(22,163,74,.12)`,
                        color: `#16a34a`
                    },
                    children: `🙌`
                }), (0, W.jsxs)(`div`, {
                    style: {
                        minWidth: 0
                    },
                    children: [(0, W.jsx)(`b`, {
                        children: e.from
                    }), ` `, (0, W.jsxs)(`span`, {
                        className: `pms-kpi-sub`,
                        children: [`→ `, e.to, ` · `, e.competency, ` · `, e.when]
                    }), (0, W.jsx)(`div`, {
                        className: `pms-kpi-sub`,
                        children: e.msg
                    })]
                }), (0, W.jsx)(Qa, {
                    item: e
                })]
            }, e.id)), (0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                style: {
                    marginTop: 6
                },
                children: `A browsable feed, not a separate table — praise is public by default and every item is an evidence record (D16). Constructive feedback never appears here.`
            })]
        })
    })
}

function no({
    items: e,
    caption: t
}) {
    let n = new Map;
    for (let t of e) t.competency && n.set(t.competency, (n.get(t.competency) ? ? 0) + 1);
    let r = [...n.entries()].sort((e, t) => t[1] - e[1]).slice(0, 6),
        i = Math.max(1, ...r.map(([, e]) => e));
    return (0, W.jsxs)(Y, {
        title: (0, W.jsxs)(W.Fragment, {
            children: [`Feedback by competency`, (0, W.jsx)(`span`, {
                style: {
                    marginLeft: `auto`,
                    fontSize: 11,
                    fontWeight: 500,
                    color: `var(--subtle)`
                },
                children: t
            })]
        }),
        children: [r.length === 0 ? (0, W.jsx)(`div`, {
            className: `pms-kpi-sub`,
            children: `No tagged feedback yet this cycle.`
        }) : null, r.map(([e, t]) => (0, W.jsxs)(`div`, {
            className: `pms-comp-bar`,
            children: [(0, W.jsx)(`span`, {
                className: `l`,
                title: e,
                children: e
            }), (0, W.jsx)(`span`, {
                className: `t`,
                children: (0, W.jsx)(`span`, {
                    className: `f`,
                    style: {
                        width: `${t/i*100}%`
                    }
                })
            }), (0, W.jsx)(`span`, {
                className: `n`,
                children: t
            })]
        }, e)), (0, W.jsx)(`div`, {
            className: `pms-kpi-sub`,
            style: {
                marginTop: 6
            },
            children: `Tags make feedback searchable at review time — the rail in the review editor groups by these.`
        })]
    })
}
var ro = {
    to: null,
    type: `Praise`,
    competency: ``,
    msg: ``,
    request_id: void 0
};

function io({
    shell: e,
    openComposerSeq: t = 0
}) {
    let n = e.employee.id,
        r = e.active_cycle ? .id ? ? 0,
        {
            data: i
        } = Ma(n, r),
        {
            fail: a,
            done: o
        } = $(),
        s = Na(),
        [c, l] = (0, U.useState)(null),
        [u, d] = (0, U.useState)(!1),
        f = (0, U.useRef)(0);
    if ((0, U.useEffect)(() => {
            t > f.current && (f.current = t, l({ ...ro
            }))
        }, [t]), !i) return null;
    let p = i.received.filter(e => e.type === `Praise`).length,
        m = i.requests.incoming.filter(e => e.status === `open`),
        h = i.requests.outgoing.filter(e => e.status === `open`),
        g = e => l({ ...ro,
            to: {
                employee_id: e.subject_id,
                name: e.subject,
                dept: ``
            },
            competency: e.competency,
            type: `Constructive`,
            request_id: e.id
        }),
        _ = c ? .to ? .employee_id === n,
        v = () => {
            if (!c ? .to || _) return;
            let e = c.to;
            s.mutate({
                subject_id: e.employee_id,
                type: c.type,
                competency: c.competency,
                msg: c.msg,
                request_id: c.request_id
            }, {
                onSuccess: () => {
                    l(null), o(`Feedback shared`, `${c.type} sent to ${e.name}.`)
                },
                onError: a
            })
        };
    return (0, W.jsxs)(W.Fragment, {
        children: [(0, W.jsxs)(`div`, {
            className: `pms-kpis`,
            children: [(0, W.jsx)(J, {
                label: (0, W.jsx)(W.Fragment, {
                    children: `💬 Received`
                }),
                value: i.received.length,
                sub: `this cycle`
            }), (0, W.jsx)(J, {
                label: (0, W.jsx)(W.Fragment, {
                    children: `📤 Given`
                }),
                value: i.given.length,
                sub: `keep it flowing`
            }), (0, W.jsx)(J, {
                label: (0, W.jsx)(W.Fragment, {
                    children: `🙌 Praise`
                }),
                value: p,
                sub: `recognitions`
            }), (0, W.jsx)(J, {
                label: (0, W.jsx)(W.Fragment, {
                    children: `⏳ Requests open`
                }),
                value: m.length,
                sub: `awaiting your input · ${h.length} you sent, pending`
            })]
        }), (0, W.jsxs)(`div`, {
            className: `pms-grid pms-g2`,
            children: [(0, W.jsxs)(Y, {
                title: `Received`,
                aside: (0, W.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    onClick: () => d(!0),
                    children: `Request feedback`
                }),
                children: [i.received.map((e, t) => (0, W.jsxs)(`div`, {
                    className: `pms-tl-card`,
                    style: {
                        marginBottom: 8
                    },
                    children: [(0, W.jsxs)(`div`, {
                        className: `pms-tl-head`,
                        children: [e.from, ` `, (0, W.jsxs)(`span`, {
                            className: `pms-kpi-sub`,
                            children: [`· `, e.role]
                        }), ` `, (0, W.jsx)(q, {
                            cls: e.type === `Praise` ? `cp` : `cl`,
                            children: e.type
                        }), ` `, (0, W.jsx)(`span`, {
                            className: `pms-tl-when`,
                            children: e.when
                        })]
                    }), (0, W.jsxs)(`div`, {
                        className: `pms-tl-body`,
                        children: [e.msg, ` `, (0, W.jsxs)(`span`, {
                            className: `pms-align`,
                            children: [`· `, e.competency]
                        })]
                    })]
                }, t)), (0, W.jsx)(si, {
                    pending: i.peer_pending
                })]
            }), (0, W.jsx)(Y, {
                title: `Given`,
                aside: (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    onClick: () => l({ ...ro
                    }),
                    children: `＋ Give`
                }),
                children: i.given.map((e, t) => (0, W.jsxs)(`div`, {
                    className: `pms-tl-card`,
                    style: {
                        marginBottom: 8
                    },
                    children: [(0, W.jsxs)(`div`, {
                        className: `pms-tl-head`,
                        children: [`→ `, e.to, ` `, (0, W.jsx)(q, {
                            cls: e.type === `Praise` ? `cp` : `cl`,
                            children: e.type
                        }), (0, W.jsx)(`span`, {
                            className: `pms-tl-when`,
                            children: e.when
                        })]
                    }), (0, W.jsxs)(`div`, {
                        className: `pms-tl-body`,
                        children: [e.msg, ` `, (0, W.jsxs)(`span`, {
                            className: `pms-align`,
                            children: [`· `, e.competency]
                        })]
                    })]
                }, t))
            })]
        }), (0, W.jsx)(La, {
            panel: `employee`,
            incoming: i.requests.incoming,
            outgoing: i.requests.outgoing,
            onRespond: g,
            onRequest: () => d(!0)
        }), (0, W.jsxs)(`div`, {
            className: `pms-grid pms-g2`,
            style: {
                marginTop: 14
            },
            children: [(0, W.jsx)(no, {
                items: [...i.received, ...i.given],
                caption: `you · this cycle`
            }), (0, W.jsx)(to, {
                panel: `employee`,
                canSeeTeam: !1,
                onRecognise: () => l({ ...ro,
                    type: `Praise`
                })
            })]
        }), (0, W.jsx)(T, {
            open: c !== null,
            onOpenChange: e => !e && l(null),
            icon: `💬`,
            title: `Give feedback`,
            subtitle: `Praise or constructive, tied to a competency. Shows on their timeline and your Given tab.`,
            size: `wide`,
            footer: (0, W.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    justifyContent: `flex-end`
                },
                children: [(0, W.jsx)(`button`, {
                    className: `btn bs bsm`,
                    onClick: () => l(null),
                    children: `Cancel`
                }), (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    disabled: s.isPending || !c ? .msg.trim() || !c ? .to || _,
                    onClick: v,
                    children: s.isPending ? `Sharing…` : `Share feedback`
                })]
            }),
            children: c ? (0, W.jsxs)(`div`, {
                className: `pms-portal`,
                children: [(0, W.jsx)(`label`, {
                    className: `p2-set-lbl`,
                    htmlFor: `pmsgf-to-employee`,
                    children: `Recipient`
                }), (0, W.jsx)(za, {
                    id: `pmsgf-to-employee`,
                    testIdPrefix: `recipient`,
                    value: c.to,
                    excludeId: n,
                    locked: c.request_id !== void 0,
                    onChange: e => l({ ...c,
                        to: e
                    })
                }), _ ? (0, W.jsx)(`div`, {
                    className: `pms-kpi-sub`,
                    role: `alert`,
                    style: {
                        color: `var(--warning)`
                    },
                    children: `You can’t give feedback to yourself.`
                }) : null, (0, W.jsxs)(`div`, {
                    className: `pms-grid pms-g2`,
                    style: {
                        marginTop: 12
                    },
                    children: [(0, W.jsxs)(`div`, {
                        children: [(0, W.jsx)(`label`, {
                            className: `p2-set-lbl`,
                            children: `Type`
                        }), (0, W.jsxs)(`select`, {
                            className: `form-input`,
                            style: {
                                width: `100%`
                            },
                            value: c.type,
                            onChange: e => l({ ...c,
                                type: e.target.value
                            }),
                            children: [(0, W.jsx)(`option`, {
                                value: `Praise`,
                                children: `Praise`
                            }), (0, W.jsx)(`option`, {
                                value: `Constructive`,
                                children: `Constructive`
                            })]
                        })]
                    }), (0, W.jsxs)(`div`, {
                        children: [(0, W.jsx)(`label`, {
                            className: `p2-set-lbl`,
                            children: `Competency`
                        }), (0, W.jsx)(`input`, {
                            className: `form-input`,
                            style: {
                                width: `100%`
                            },
                            maxLength: 128,
                            value: c.competency,
                            onChange: e => l({ ...c,
                                competency: e.target.value
                            })
                        })]
                    })]
                }), (0, W.jsx)(`label`, {
                    className: `p2-set-lbl`,
                    style: {
                        marginTop: 12
                    },
                    children: `Message`
                }), (0, W.jsx)(`textarea`, {
                    className: `form-input`,
                    rows: 4,
                    style: {
                        width: `100%`
                    },
                    value: c.msg,
                    onChange: e => l({ ...c,
                        msg: e.target.value
                    })
                })]
            }) : null
        }), (0, W.jsx)(Ba, {
            open: u,
            onOpenChange: d,
            cycleId: r
        })]
    })
}
var ao = `/kapi/v1/pms`;

function oo(e, t) {
    return s({
        queryKey: [`pms`, `oneonone`, e, t],
        queryFn: async () => {
            let n = await l(`${ao}/oneonone/?subject_id=${e}&cycle_id=${t}`);
            return Gt.parse(n).data
        },
        staleTime: 12e4
    })
}

function so() {
    let e = o();
    return c({
        mutationFn: e => Q(`/oneonone/`, e),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`pms`, `oneonone`]
        })
    })
}

function co() {
    let e = o();
    return c({
        mutationFn: ({
            id: e,
            notes: t
        }) => Q(`/oneonone/${e}/complete/`, {
            notes: t
        }),
        onSuccess: () => {
            for (let t of [`oneonone`, `evidence`, `rail`]) e.invalidateQueries({
                queryKey: [`pms`, t]
            })
        }
    })
}

function lo() {
    let e = o();
    return c({
        mutationFn: ({
            id: e,
            text: t
        }) => Q(`/oneonone/${e}/talking-point/`, {
            text: t
        }),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`pms`, `oneonone`]
        })
    })
}

function uo() {
    let e = o();
    return c({
        mutationFn: ({
            id: e,
            ...t
        }) => nr(`/oneonone/${e}/`, t),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`pms`, `oneonone`]
        })
    })
}

function fo() {
    let e = o();
    return c({
        mutationFn: ({
            id: e
        }) => Q(`/oneonone/${e}/cancel/`, {}),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`pms`, `oneonone`]
        })
    })
}

function po() {
    let e = o();
    return c({
        mutationFn: ({
            id: e
        }) => l(`${ao}/oneonone/${e}/`, {
            method: `DELETE`
        }),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`pms`, `oneonone`]
        })
    })
}

function mo({
    drop: e,
    onClose: t
}) {
    let n = fo(),
        r = po(),
        {
            fail: i,
            done: a
        } = $(),
        o = n.isPending || r.isPending,
        s = e ? .mode === `cancel`;
    return (0, W.jsx)(T, {
        open: e !== null,
        onOpenChange: e => !e && t(),
        icon: s ? `🚫` : `🗑`,
        title: s ? `Cancel 1:1` : `Delete 1:1`,
        subtitle: e ? `With ${e.with}${e.when?` · ${e.when}`:``}` : ``,
        size: `narrow`,
        footer: (0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                justifyContent: `flex-end`
            },
            children: [(0, W.jsx)(`button`, {
                className: `btn bs bsm`,
                onClick: t,
                children: `Keep it`
            }), (0, W.jsx)(`button`, {
                className: `btn bp bsm`,
                disabled: o,
                onClick: () => {
                    if (!e) return;
                    let o = {
                        onSuccess: () => {
                            t(), a(s ? `1:1 cancelled` : `1:1 deleted`, `With ${e.with}.`)
                        },
                        onError: i
                    };
                    s ? n.mutate({
                        id: e.id
                    }, o) : r.mutate({
                        id: e.id
                    }, o)
                },
                children: o ? `Saving…` : s ? `Cancel 1:1` : `Delete 1:1`
            })]
        }),
        children: (0, W.jsx)(`div`, {
            className: `pms-muted`,
            children: s ? `The meeting moves to History as Cancelled. It is not logged as held and does not become evidence.` : `Use this for a 1:1 entered by mistake or a duplicate. It is removed from the list; the deletion is audited.`
        })
    })
}

function ho() {
    return s({
        queryKey: [`pms`, `oneonone`, `counterparts`],
        queryFn: async () => {
            let e = await l(`/kapi/v1/pms/oneonone/counterparts/`);
            return Kt.parse(e).data.counterparts
        },
        staleTime: 3e5
    })
}

function go({
    shell: e
}) {
    let t = e.employee.id,
        {
            data: n
        } = oo(t, e.active_cycle ? .id ? ? 0),
        {
            fail: r,
            done: i
        } = $(),
        a = so(),
        o = co(),
        [s, c] = (0, U.useState)(null),
        {
            data: l
        } = ho(),
        u = l ? ? [],
        d = u.find(e => e.relation === `manager`) ? .employee_id,
        f = () => ({
            with_name: ``,
            when: ``,
            agenda: ``,
            counterpart_employee_id: d
        }),
        p = e => u.find(t => t.employee_id === e) ? .name ? ? ``,
        m = !!s && (s.linked || s.counterpart_employee_id !== void 0 || !!s.with_name.trim()),
        h = uo(),
        [g, _] = (0, U.useState)(null),
        [v, y] = (0, U.useState)(null),
        b = lo(),
        [x, S] = (0, U.useState)(null);
    if (!n) return null;
    let C = () => {
        if (!s) return;
        if (s.id !== void 0) {
            h.mutate({
                id: s.id,
                ...s.linked ? {} : {
                    with_name: s.with_name.trim()
                },
                when: s.when.trim(),
                agenda: s.agenda.split(`
`).map(e => e.trim()).filter(Boolean)
            }, {
                onSuccess: () => {
                    c(null), i(`1:1 updated`, `With ${s.with_name.trim()}.`)
                },
                onError: r
            });
            return
        }
        let e = s.agenda.split(`
`).map(e => e.trim()).filter(Boolean),
            n = s.counterpart_employee_id === void 0 ? s.with_name : p(s.counterpart_employee_id);
        a.mutate(s.counterpart_employee_id === void 0 ? {
            subject_id: t,
            with_name: s.with_name,
            when: s.when,
            agenda: e
        } : {
            counterpart_employee_id: s.counterpart_employee_id,
            when: s.when,
            agenda: e
        }, {
            onSuccess: () => {
                c(null), i(`1:1 scheduled`, `With ${n}.`)
            },
            onError: r
        })
    };
    return (0, W.jsxs)(W.Fragment, {
        children: [(0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                marginBottom: 12,
                alignItems: `center`
            },
            children: [(0, W.jsx)(`div`, {
                className: `pms-sec-h`,
                style: {
                    margin: 0
                },
                children: `1:1 cadence`
            }), (0, W.jsx)(`span`, {
                style: {
                    marginLeft: `auto`
                },
                children: (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    onClick: () => c(f()),
                    children: `🗓 Schedule 1:1`
                })
            })]
        }), (0, W.jsxs)(`div`, {
            className: `pms-grid pms-g2`,
            children: [(0, W.jsx)(`div`, {
                children: n.upcoming.length ? n.upcoming.map((e, t) => (0, W.jsxs)(Y, {
                    style: {
                        marginBottom: 12
                    },
                    children: [(0, W.jsxs)(`div`, {
                        className: `p2-card-title`,
                        children: [e.with, ` `, (0, W.jsx)(`span`, {
                            style: {
                                marginLeft: `auto`
                            },
                            children: (0, W.jsx)(q, {
                                children: e.when
                            })
                        })]
                    }), (0, W.jsx)(`div`, {
                        className: `pms-sec-h`,
                        children: `Shared agenda`
                    }), e.agenda.map((e, t) => (0, W.jsxs)(`div`, {
                        className: `pms-ev-item`,
                        children: [`• `, e]
                    }, t)), (0, W.jsxs)(`div`, {
                        style: {
                            marginTop: 10
                        },
                        children: [(0, W.jsx)(`button`, {
                            className: `btn bp bsm`,
                            disabled: e.id === void 0,
                            style: e.id === void 0 ? {
                                opacity: .55,
                                cursor: `not-allowed`
                            } : void 0,
                            title: e.id === void 0 ? `This 1:1 has no id yet, so it cannot be completed.` : void 0,
                            onClick: () => e.id !== void 0 && y({
                                id: e.id,
                                with: e.with,
                                notes: ``
                            }),
                            children: `Complete & log`
                        }), ` `, (0, W.jsx)(`button`, {
                            className: `btn bs bsm`,
                            disabled: e.id === void 0,
                            style: e.id === void 0 ? {
                                opacity: .55,
                                cursor: `not-allowed`
                            } : void 0,
                            onClick: () => e.id !== void 0 && S({
                                id: e.id,
                                with: e.with,
                                text: ``
                            }),
                            children: `＋ Talking point`
                        }), e.id === void 0 ? null : (0, W.jsxs)(W.Fragment, {
                            children: [` `, (0, W.jsx)(`button`, {
                                className: `btn bs bsm`,
                                onClick: () => e.id !== void 0 && c({
                                    id: e.id,
                                    with_name: e.with,
                                    when: e.when,
                                    agenda: e.agenda.join(`
`),
                                    linked: e.counterpart_employee_id !== null && e.counterpart_employee_id !== void 0
                                }),
                                children: `✎ Edit / reschedule`
                            }), ` `, (0, W.jsx)(`button`, {
                                className: `btn bs bsm`,
                                onClick: () => e.id !== void 0 && _({
                                    id: e.id,
                                    with: e.with,
                                    when: e.when,
                                    mode: `cancel`
                                }),
                                children: `Cancel 1:1`
                            }), ` `, (0, W.jsx)(`button`, {
                                className: `btn bs bsm`,
                                "aria-label": `Delete 1:1 with ${e.with}`,
                                onClick: () => e.id !== void 0 && _({
                                    id: e.id,
                                    with: e.with,
                                    when: e.when,
                                    mode: `delete`
                                }),
                                children: `🗑`
                            })]
                        })]
                    })]
                }, t)) : (0, W.jsx)(Y, {
                    children: (0, W.jsx)(`div`, {
                        className: `pms-muted`,
                        children: `No upcoming 1:1 — schedule one above.`
                    })
                })
            }), (0, W.jsxs)(Y, {
                title: `History`,
                children: [n.history.map((e, t) => (0, W.jsxs)(`div`, {
                    className: `pms-tl-card`,
                    style: {
                        marginBottom: 8
                    },
                    children: [(0, W.jsxs)(`div`, {
                        className: `pms-tl-head`,
                        children: [e.with, e.status === `cancelled` ? (0, W.jsxs)(W.Fragment, {
                            children: [` `, (0, W.jsx)(q, {
                                cls: `cl`,
                                children: `Cancelled`
                            })]
                        }) : null, (0, W.jsx)(`span`, {
                            className: `pms-tl-when`,
                            children: e.when
                        })]
                    }), (0, W.jsx)(`div`, {
                        className: `pms-tl-body`,
                        children: e.status === `cancelled` ? e.agenda.length ? `Agenda: ${e.agenda.join(`, `)}` : `` : e.notes
                    })]
                }, t)), (0, W.jsx)(`div`, {
                    className: `pms-kpi-sub`,
                    style: {
                        marginTop: 6
                    },
                    children: `Completed 1:1 notes become evidence.`
                })]
            })]
        }), (0, W.jsx)(T, {
            open: s !== null,
            onOpenChange: e => !e && c(null),
            icon: `🗓`,
            title: s ? .id === void 0 ? `Schedule 1:1` : `Edit 1:1`,
            subtitle: s ? .id === void 0 ? `Set the counterpart, time, and a shared agenda (one item per line).` : `Reschedule or edit this 1:1 — the same meeting, updated in place.`,
            size: `narrow`,
            footer: (0, W.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    justifyContent: `flex-end`
                },
                children: [(0, W.jsx)(`button`, {
                    className: `btn bs bsm`,
                    onClick: () => c(null),
                    children: `Cancel`
                }), s ? .id === void 0 ? (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    disabled: a.isPending || !m,
                    onClick: C,
                    children: a.isPending ? `Scheduling…` : `Schedule`
                }) : (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    disabled: h.isPending || !m,
                    onClick: C,
                    children: h.isPending ? `Saving…` : `Save changes`
                })]
            }),
            children: s ? (0, W.jsxs)(W.Fragment, {
                children: [(0, W.jsx)(`label`, {
                    className: `p2-set-lbl`,
                    htmlFor: `pms-oo-with`,
                    children: `With`
                }), s.id === void 0 && u.length ? (0, W.jsxs)(`select`, {
                    id: `pms-oo-with`,
                    className: `form-input`,
                    style: {
                        width: `100%`,
                        marginBottom: 12
                    },
                    value: s.counterpart_employee_id ? ? ``,
                    onChange: e => c({ ...s,
                        counterpart_employee_id: e.target.value ? Number(e.target.value) : void 0
                    }),
                    children: [(0, W.jsx)(`option`, {
                        value: ``,
                        children: `Choose who…`
                    }), u.map(e => (0, W.jsxs)(`option`, {
                        value: e.employee_id,
                        children: [e.name, ` · `, e.relation === `manager` ? `your manager` : `your report`]
                    }, e.employee_id))]
                }) : (0, W.jsx)(`input`, {
                    id: `pms-oo-with`,
                    className: `form-input`,
                    style: {
                        width: `100%`,
                        marginBottom: 12
                    },
                    maxLength: 255,
                    value: s.with_name,
                    readOnly: s.linked,
                    onChange: e => c({ ...s,
                        with_name: e.target.value
                    })
                }), (0, W.jsx)(`label`, {
                    className: `p2-set-lbl`,
                    htmlFor: `pms-oo-when`,
                    children: `When`
                }), (0, W.jsx)(`input`, {
                    id: `pms-oo-when`,
                    className: `form-input`,
                    style: {
                        width: `100%`,
                        marginBottom: 12
                    },
                    maxLength: 64,
                    placeholder: `e.g. This Friday · 3:00 PM`,
                    value: s.when,
                    onChange: e => c({ ...s,
                        when: e.target.value
                    })
                }), (0, W.jsx)(`label`, {
                    className: `p2-set-lbl`,
                    htmlFor: `pms-oo-agenda`,
                    children: `Agenda (one per line)`
                }), (0, W.jsx)(`textarea`, {
                    id: `pms-oo-agenda`,
                    className: `form-input`,
                    rows: 4,
                    style: {
                        width: `100%`
                    },
                    value: s.agenda,
                    onChange: e => c({ ...s,
                        agenda: e.target.value
                    })
                })]
            }) : null
        }), (0, W.jsx)(mo, {
            drop: g,
            onClose: () => _(null)
        }), (0, W.jsx)(T, {
            open: x !== null,
            onOpenChange: e => !e && S(null),
            icon: `💬`,
            title: `Add talking point`,
            subtitle: x ? `Added to the shared agenda of your 1:1 with ${x.with}.` : ``,
            size: `narrow`,
            footer: (0, W.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    justifyContent: `flex-end`
                },
                children: [(0, W.jsx)(`button`, {
                    className: `btn bs bsm`,
                    onClick: () => S(null),
                    children: `Cancel`
                }), (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    disabled: b.isPending || !x ? .text.trim(),
                    onClick: () => {
                        !x || !x.text.trim() || b.mutate({
                            id: x.id,
                            text: x.text.trim()
                        }, {
                            onSuccess: () => {
                                S(null), i(`Talking point added`, `On the agenda with ${x.with}.`)
                            },
                            onError: r
                        })
                    },
                    children: b.isPending ? `Adding…` : `Add`
                })]
            }),
            children: x ? (0, W.jsxs)(W.Fragment, {
                children: [(0, W.jsx)(`label`, {
                    className: `p2-set-lbl`,
                    htmlFor: `pms-oo-point`,
                    children: `Talking point`
                }), (0, W.jsx)(`input`, {
                    id: `pms-oo-point`,
                    className: `form-input`,
                    style: {
                        width: `100%`
                    },
                    maxLength: 500,
                    value: x.text,
                    onChange: e => S({ ...x,
                        text: e.target.value
                    })
                })]
            }) : null
        }), (0, W.jsx)(T, {
            open: v !== null,
            onOpenChange: e => !e && y(null),
            icon: `✅`,
            title: `Complete & log 1:1`,
            subtitle: v ? v.with : ``,
            size: `narrow`,
            footer: (0, W.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    justifyContent: `flex-end`
                },
                children: [(0, W.jsx)(`button`, {
                    className: `btn bs bsm`,
                    onClick: () => y(null),
                    children: `Cancel`
                }), (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    disabled: o.isPending,
                    onClick: () => {
                        v && o.mutate({
                            id: v.id,
                            notes: v.notes
                        }, {
                            onSuccess: () => {
                                y(null), i(`1:1 completed`, `Notes logged.`)
                            },
                            onError: r
                        })
                    },
                    children: o.isPending ? `Saving…` : `Complete & log`
                })]
            }),
            children: v ? (0, W.jsxs)(W.Fragment, {
                children: [(0, W.jsx)(`label`, {
                    className: `p2-set-lbl`,
                    children: `Notes`
                }), (0, W.jsx)(`textarea`, {
                    className: `form-input`,
                    rows: 5,
                    style: {
                        width: `100%`
                    },
                    value: v.notes,
                    onChange: e => y({ ...v,
                        notes: e.target.value
                    })
                })]
            }) : null
        })]
    })
}
var _o = `/kapi/v1/pms`;

function vo(e) {
    return s({
        queryKey: [`pms`, `career`, e],
        queryFn: async () => {
            let t = await l(`${_o}/career/?subject_id=${e}`);
            return nn.parse(t).data
        },
        staleTime: 12e4
    })
}

function yo() {
    let e = o();
    return c({
        mutationFn: e => Q(`/career/`, e),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`pms`, `career`]
        })
    })
}
var bo = `Not enough feedback yet — recurring themes appear here once colleagues give feedback.`;

function xo(e) {
    return e ? `Visible to you and your manager.` : `Visible to you only — turn on sharing to show your manager.`
}

function So(e, t) {
    let n = e ? .find(e => e.competency === t) ? .mentions;
    return n ? (0, W.jsxs)(`b`, {
        style: {
            marginLeft: 4
        },
        children: [`×`, n]
    }) : null
}

function Co({
    shell: e
}) {
    let {
        data: t
    } = vo(e.employee.id), {
        fail: n,
        done: r
    } = $(), i = yo(), [a, o] = (0, U.useState)(null);
    if (!t) return null;
    let s = a ? ? {
        aspiration: t.aspiration,
        preferred_role: t.preferred_role,
        interests: t.interests,
        share_with_manager: t.share_with_manager
    };
    return (0, W.jsxs)(`div`, {
        className: `pms-grid pms-g2`,
        children: [(0, W.jsxs)(Y, {
            title: `Career profile`,
            aside: (0, W.jsx)(`button`, {
                className: `btn bp bsm`,
                disabled: i.isPending,
                onClick: () => i.mutate({
                    subject_id: e.employee.id,
                    ...s
                }, {
                    onSuccess: () => {
                        o(null), r(`Career profile saved`, xo(s.share_with_manager))
                    },
                    onError: n
                }),
                children: i.isPending ? `Saving…` : `Save`
            }),
            children: [(0, W.jsxs)(`div`, {
                className: `p2-set-row`,
                children: [(0, W.jsxs)(`div`, {
                    children: [(0, W.jsx)(`label`, {
                        className: `p2-set-lbl`,
                        htmlFor: `pms-career-aspiration`,
                        children: `Aspiration`
                    }), (0, W.jsx)(`div`, {
                        className: `p2-set-hint`,
                        children: `Where you want to grow next`
                    })]
                }), (0, W.jsx)(`input`, {
                    id: `pms-career-aspiration`,
                    className: `form-input`,
                    style: {
                        maxWidth: 280
                    },
                    maxLength: 512,
                    value: s.aspiration,
                    onChange: e => o({ ...s,
                        aspiration: e.target.value
                    })
                })]
            }), (0, W.jsxs)(`div`, {
                className: `p2-set-row`,
                children: [(0, W.jsx)(`div`, {
                    children: (0, W.jsx)(`label`, {
                        className: `p2-set-lbl`,
                        htmlFor: `pms-career-role`,
                        children: `Preferred next role`
                    })
                }), (0, W.jsx)(`input`, {
                    id: `pms-career-role`,
                    className: `form-input`,
                    style: {
                        maxWidth: 280
                    },
                    maxLength: 255,
                    value: s.preferred_role,
                    onChange: e => o({ ...s,
                        preferred_role: e.target.value
                    })
                })]
            }), (0, W.jsxs)(`div`, {
                className: `p2-set-row`,
                children: [(0, W.jsx)(`div`, {
                    children: (0, W.jsx)(`label`, {
                        className: `p2-set-lbl`,
                        htmlFor: `pms-career-interests`,
                        children: `Areas of interest`
                    })
                }), (0, W.jsx)(`input`, {
                    id: `pms-career-interests`,
                    className: `form-input`,
                    style: {
                        maxWidth: 280
                    },
                    value: s.interests,
                    onChange: e => o({ ...s,
                        interests: e.target.value
                    })
                })]
            }), (0, W.jsxs)(`div`, {
                className: `p2-set-row`,
                children: [(0, W.jsxs)(`div`, {
                    children: [(0, W.jsx)(`label`, {
                        className: `p2-set-lbl`,
                        htmlFor: `pms-career-share`,
                        children: `Share with my manager`
                    }), (0, W.jsx)(`div`, {
                        className: `p2-set-hint`,
                        children: `Your manager can read this profile only while this is on`
                    })]
                }), (0, W.jsx)(`input`, {
                    id: `pms-career-share`,
                    type: `checkbox`,
                    role: `switch`,
                    checked: s.share_with_manager,
                    onChange: e => o({ ...s,
                        share_with_manager: e.target.checked
                    })
                })]
            }), (0, W.jsxs)(`div`, {
                className: `pms-kpi-sub`,
                style: {
                    marginTop: 8
                },
                children: [xo(s.share_with_manager), ` Used as context in 1:1s & succession.`, ` `, (0, W.jsx)(`b`, {
                    children: `No courses/LMS here`
                }), ` — PMS recommends, it doesn't deliver learning.`]
            })]
        }), (0, W.jsxs)(Y, {
            title: `Strengths & focus`,
            aside: (0, W.jsx)(`span`, {
                style: {
                    fontSize: 11,
                    color: `var(--subtle)`
                },
                children: `from your evidence`
            }),
            children: [(0, W.jsx)(`div`, {
                className: `pms-sec-h`,
                children: `Recurring strengths`
            }), t.strengths.length === 0 ? (0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                children: bo
            }) : null, t.strengths.map(e => (0, W.jsxs)(q, {
                cls: `cp`,
                children: [e, So(t.strengths_detail, e)]
            }, e)), (0, W.jsx)(`div`, {
                className: `pms-sec-h`,
                style: {
                    marginTop: 14
                },
                children: `Development areas`
            }), t.development_areas.length === 0 ? (0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                children: bo
            }) : null, t.development_areas.map(e => (0, W.jsxs)(q, {
                cls: `cl`,
                children: [e, So(t.development_detail, e)]
            }, e)), (0, W.jsxs)(`div`, {
                className: `pms-kpi-sub`,
                style: {
                    marginTop: 10
                },
                children: [`Recurring competency tags in the feedback you received this cycle (`, t.min_mentions ? ? 2, `+ mentions) — praise becomes a strength, constructive notes a development area.`]
            }), t.ai_suggestion ? (0, W.jsxs)(`div`, {
                className: `pms-ai`,
                style: {
                    marginTop: 14
                },
                children: [(0, W.jsx)(`span`, {
                    className: `pms-ai-badge`,
                    children: `AI-assisted`
                }), (0, W.jsx)(`div`, {
                    className: `pms-muted`,
                    children: t.ai_suggestion
                })]
            }) : null]
        })]
    })
}
var wo = `/kapi/v1/pms`;

function To(e) {
    return s({
        queryKey: e ? [`pms`, `pips`, e] : [`pms`, `pips`],
        queryFn: async () => {
            let t = await l(`${wo}/pips/${e?`?cycle_id=${e}`:``}`);
            return on.parse(t).data
        },
        staleTime: 3e4
    })
}

function Eo(e) {
    let t = /^\d{4}-\d{2}-\d{2}$/;
    return e.subject_id ? !t.test(e.start_date) || !t.test(e.end_date) ? `Set a start and an end date.` : e.end_date < e.start_date ? `The end date cannot be before the start date.` : e.goals.split(`
`).some(e => e.trim()) ? null : `Add at least one improvement goal.` : `Pick the employee.`
}

function Do(e) {
    let t = o();
    return c({
        mutationFn: t => Q(`/pips/`, Xr(t, t.cycle_id ? ? e)),
        onSuccess: () => t.invalidateQueries({
            queryKey: [`pms`, `pips`]
        })
    })
}
var Oo = e => t => {
    t instanceof u && t.status === 409 && e.invalidateQueries({
        queryKey: [`pms`, `pips`]
    })
};

function ko() {
    let e = o();
    return c({
        mutationFn: ({
            id: e,
            note: t,
            confidential: n
        }) => Q(`/pips/${e}/checkpoints/`, n ? {
            note: t,
            confidential: !0
        } : {
            note: t
        }),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`pms`, `pips`]
        }),
        onError: Oo(e)
    })
}

function Ao() {
    let e = o();
    return c({
        mutationFn: ({
            id: e,
            outcome: t
        }) => Q(`/pips/${e}/close/`, {
            outcome: t
        }),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`pms`, `pips`]
        }),
        onError: Oo(e)
    })
}

function jo() {
    let e = o();
    return c({
        mutationFn: ({
            id: e,
            ...t
        }) => nr(`/pips/${e}/`, t),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`pms`, `pips`]
        }),
        onError: Oo(e)
    })
}

function Mo() {
    let e = o();
    return c({
        mutationFn: ({
            id: e,
            reason: t
        }) => Q(`/pips/${e}/withdraw/`, {
            reason: t
        }),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`pms`, `pips`]
        }),
        onError: Oo(e)
    })
}
var No = {
        open: `In progress`,
        met: `Met`,
        missed: `At risk`
    },
    Po = (e = new Date) => `${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`;

function Fo(e, t = Po()) {
    return typeof e.at_risk == `boolean` ? e.at_risk : e.status === `active` ? e.goals.some(e => e.status === `missed`) ? !0 : /^\d{4}-\d{2}-\d{2}$/.test(e.end_date) && e.end_date < t && e.goals.some(e => e.status === `open`) : !1
}

function Io(e) {
    let t = /^\d{4}-\d{2}-\d{2}$/;
    return !t.test(e.start_date) || !t.test(e.end_date) ? `Set a start and an end date.` : e.end_date < e.start_date ? `The end date cannot be before the start date.` : e.goals.length ? e.goals.some(e => !e.text.trim()) ? `Every goal needs text.` : null : `Keep at least one improvement goal.`
}
var Lo = {
    open: `cl`,
    met: `cp`,
    missed: `ca`
};

function Ro({
    shell: e
}) {
    let {
        data: t,
        isError: n,
        error: r,
        refetch: i
    } = To();
    if (n && !t) return (0, W.jsx)(Ve, {
        what: `your growth plan`,
        error: r,
        onRetry: () => void i()
    });
    if (!t) return null;
    let a = t.pips.find(t => t.subject_id === e.employee.id && t.status === `active`);
    return a ? (0, W.jsxs)(Y, {
        title: (0, W.jsxs)(W.Fragment, {
            children: [`My Growth Plan `, (0, W.jsx)(`span`, {
                style: {
                    marginLeft: `auto`
                },
                children: (0, W.jsx)(q, {
                    cls: `cp`,
                    children: `Active`
                })
            })]
        }),
        children: [(0, W.jsxs)(`div`, {
            className: `pms-kpi-sub`,
            style: {
                marginBottom: 10
            },
            children: [`With `, a.manager_name, ` · `, a.start_date, ` → `, a.end_date]
        }), (0, W.jsx)(`div`, {
            className: `pms-sec-h`,
            children: `Improvement goals`
        }), a.goals.map((e, t) => (0, W.jsxs)(`div`, {
            className: `pms-ev-item`,
            children: [(0, W.jsxs)(`div`, {
                children: [(0, W.jsx)(`b`, {
                    children: e.text
                }), (0, W.jsxs)(`div`, {
                    className: `pms-kpi-sub`,
                    children: [`Due `, e.due]
                })]
            }), (0, W.jsx)(`span`, {
                style: {
                    marginLeft: `auto`
                },
                children: (0, W.jsx)(q, {
                    cls: Lo[e.status],
                    children: No[e.status]
                })
            })]
        }, t))]
    }) : (0, W.jsxs)(Y, {
        title: `My Growth Plan`,
        children: [(0, W.jsxs)(`div`, {
            className: `pms-ai`,
            children: [(0, W.jsx)(`span`, {
                className: `pms-ai-badge`,
                children: `Supportive`
            }), (0, W.jsxs)(`div`, {
                className: `pms-muted`,
                children: [`You have `, (0, W.jsx)(`b`, {
                    children: `no active growth plan`
                }), `. A growth plan is structured support — clear goals, regular check-ins, and resources — created together with your manager, never a penalty.`]
            })]
        }), (0, W.jsx)(`div`, {
            className: `pms-sec-h`,
            style: {
                marginTop: 14
            },
            children: `What a plan would include`
        }), (0, W.jsxs)(`div`, {
            className: `pms-ev-item`,
            children: [(0, W.jsx)(`b`, {
                children: `Clear improvement goals`
            }), (0, W.jsx)(`span`, {
                className: `pms-kpi-sub`,
                style: {
                    marginLeft: `auto`
                },
                children: `with measurable success criteria`
            })]
        }), (0, W.jsxs)(`div`, {
            className: `pms-ev-item`,
            children: [(0, W.jsx)(`b`, {
                children: `Regular checkpoints`
            }), (0, W.jsx)(`span`, {
                className: `pms-kpi-sub`,
                style: {
                    marginLeft: `auto`
                },
                children: `manager + HR support`
            })]
        }), (0, W.jsxs)(`div`, {
            className: `pms-ev-item`,
            children: [(0, W.jsx)(`b`, {
                children: `Resources & mentoring`
            }), (0, W.jsx)(`span`, {
                className: `pms-kpi-sub`,
                style: {
                    marginLeft: `auto`
                },
                children: `to help you succeed`
            })]
        })]
    })
}
var zo = [{
        key: `perf`,
        label: `★ My Performance`,
        mvp: !0
    }, {
        key: `goals`,
        label: `Goals / OKRs`,
        mvp: !0
    }, {
        key: `feedback`,
        label: `Feedback`,
        mvp: !1,
        needs: [`feedback`]
    }, {
        key: `oneonone`,
        label: `1:1s`,
        mvp: !1,
        needs: [`oneonone`]
    }, {
        key: `reviews`,
        label: `Reviews`,
        mvp: !0
    }, {
        key: `career`,
        label: `Career`,
        mvp: !1,
        needs: [`career`]
    }, {
        key: `pip`,
        label: `Growth Plan`,
        mvp: !1,
        needs: [`pip`]
    }],
    Bo = zo;

function Vo({
    shell: e,
    tab: t,
    onTabChange: n
}) {
    let {
        sw: r,
        on: i
    } = he(), a = Bo.map(e => e.key === `goals` ? { ...e,
        label: le(r)
    } : e), o = a.find(e => e.key === t) ? ? a[0], s = e.active_cycle, c = s ? Ne(s) : ``, [l, u] = (0, U.useState)(0), d = () => {
        u(e => e + 1), n(`reviews`)
    }, [f, p] = (0, U.useState)(0);
    return (0, W.jsxs)(W.Fragment, {
        children: [(0, W.jsx)(be, {
            title: `Performance`,
            subtitle: `· Your goals, feedback, growth — assembled from evidence`,
            cycle: s ? (0, W.jsxs)(W.Fragment, {
                children: [`📅 `, (0, W.jsx)(`b`, {
                    children: s.name
                }), c ? ` · ${c}` : ``]
            }) : `—`,
            preset: (0, W.jsx)(ye, {}),
            actions: (0, W.jsx)(W.Fragment, {
                children: i(`feedback`) ? (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    onClick: () => {
                        p(e => e + 1), n(`feedback`)
                    },
                    children: `＋ Give feedback`
                }) : null
            }),
            children: (0, W.jsx)(xe, {
                panel: `employee`,
                tabs: a,
                active: t,
                onChange: e => n(e)
            })
        }), (0, W.jsx)(`div`, {
            className: `screen active`,
            id: `pms-employee-${t}`,
            children: t === `perf` ? (0, W.jsx)(Pr, {
                shell: e,
                onAssemble: d,
                onOpenReviews: () => n(`reviews`)
            }) : t === `goals` ? (0, W.jsx)(ni, {
                shell: e
            }) : t === `reviews` ? (0, W.jsx)(Aa, {
                shell: e,
                openEditorSeq: l
            }) : t === `feedback` ? (0, W.jsx)(io, {
                shell: e,
                openComposerSeq: f
            }) : t === `oneonone` ? (0, W.jsx)(go, {
                shell: e
            }) : t === `career` ? (0, W.jsx)(Co, {
                shell: e
            }) : t === `pip` ? (0, W.jsx)(Ro, {
                shell: e
            }) : (0, W.jsx)(Se, {
                screen: `Employee · ${o.label.replace(`★ `,``)}`,
                mvp: o.mvp
            })
        })]
    })
}
var Ho = `/kapi/v1/pms`;

function Uo() {
    return s({
        queryKey: [`pms`, `cockpit`],
        queryFn: async () => {
            let e = await l(`${Ho}/cockpit/`);
            return Ct.parse(e).data
        },
        staleTime: 3e4
    })
}
var Wo = `/kapi/v1/pms`;

function Go() {
    return s({
        queryKey: [`pms`, `config`],
        queryFn: async () => {
            let e = await l(`${Wo}/config/`);
            return bn.parse(e).data
        },
        staleTime: 3e5
    })
}

function Ko() {
    let e = o();
    return c({
        mutationFn: e => Q(`/config/`, e),
        onMutate: async t => {
            await e.cancelQueries({
                queryKey: [`pms`, `config`]
            });
            let n = e.getQueryData([`pms`, `config`]);
            return n && e.setQueryData([`pms`, `config`], { ...n,
                ...t
            }), {
                prior: n ? Object.fromEntries(Object.keys(t).map(e => [e, n[e]])) : void 0
            }
        },
        onError: (t, n, r) => {
            r ? .prior && e.setQueryData([`pms`, `config`], e => e && { ...e,
                ...r.prior
            })
        },
        onSettled: () => {
            e.invalidateQueries({
                queryKey: [`pms`, `config`]
            }), e.invalidateQueries({
                queryKey: [`pms`, `shell`]
            })
        }
    })
}

function qo() {
    let e = o();
    return c({
        mutationFn: async e => yn.parse(await tr(`/config/switches/`, e)),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [`pms`, `config`]
            }), e.invalidateQueries({
                queryKey: [`pms`, `shell`]
            })
        }
    })
}

function Jo() {
    let e = o();
    return c({
        mutationFn: async ({
            preset: e,
            ...t
        }) => yn.parse(await Q(`/config/preset/${e}/`, t)),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [`pms`, `config`]
            }), e.invalidateQueries({
                queryKey: [`pms`, `shell`]
            })
        }
    })
}

function Yo() {
    let e = o();
    return c({
        mutationFn: e => Q(`/config/frameworks/`, e),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`pms`, `config`]
        })
    })
}

function Xo(e) {
    return e.enabled ? `🔔 Reminders: on · ${e.offsets.map(e=>`T-${e}`).join(` / `)||`none`} · escalation to the manager at +${e.escalation_days}d` : `🔔 Reminders: off for this cycle`
}
var Zo = `Reminder days must be whole numbers of days before the due date, 0–90 — e.g. 7, 3, 1`,
    Qo = `Escalation must be a whole number of days after the due date, 0–30`,
    $o = e => ({
        offsets: e.offsets.join(`, `),
        escalation_days: String(e.escalation_days),
        enabled: e.enabled
    });

function es({
    cycleId: e,
    initial: t,
    onClose: n
}) {
    return e !== null && !t ? (0, W.jsx)(ts, {
        cycleId: e,
        onClose: n
    }) : (0, W.jsx)(rs, {
        open: e !== null,
        cycleId: e,
        policy: t,
        loadFailed: !1,
        onClose: n
    }, e ? ? `none`)
}

function ts({
    cycleId: e,
    onClose: t
}) {
    let n = Zi(e);
    return (0, W.jsx)(rs, {
        open: !0,
        cycleId: e,
        policy: n.data,
        source: n.data ? .source,
        loadFailed: n.isError,
        onClose: t
    }, n.data ? `ready` : `loading`)
}

function ns({
    open: e,
    policy: t,
    onClose: n
}) {
    let {
        fail: r,
        done: i
    } = $(), a = o(), s = Ko();
    return (0, W.jsx)(is, {
        open: e,
        company: !0,
        policy: t,
        loadFailed: !1,
        onClose: n,
        onSave: e => s.mutate({
            reminders: e
        }, {
            onSuccess: () => {
                n(), a.invalidateQueries({
                    queryKey: [`pms`, `cycles`]
                }), i(`Default reminder schedule saved`, `${Xo(e).replace(`🔔 `,``)} · new cycles start with it`)
            },
            onError: r
        }),
        pending: s.isPending
    }, e ? `open` : `closed`)
}

function rs({
    cycleId: e,
    onClose: t,
    ...n
}) {
    let {
        fail: r,
        done: i
    } = $(), a = Qi(), o = n => {
        e !== null && a.mutate({
            cycleId: e,
            policy: n
        }, {
            onSuccess: e => {
                t(), i(`Reminder schedule saved`, Xo(e).replace(`🔔 `, ``))
            },
            onError: r
        })
    };
    return (0, W.jsx)(is, { ...n,
        onClose: t,
        onSave: o,
        pending: a.isPending
    })
}

function is({
    open: e,
    policy: t,
    loadFailed: n,
    onClose: r,
    onSave: i,
    pending: a,
    company: o = !1,
    source: s
}) {
    let [c, l] = (0, U.useState)(() => t ? $o(t) : null), [u, d] = (0, U.useState)(null), f = (0, U.useId)(), p = {
        offsets: `${f}-offsets`,
        escalation_days: `${f}-escalation`,
        err: `${f}-err`
    }, m = e => {
        c && (l({ ...c,
            ...e
        }), d(null))
    };
    return (0, W.jsx)(T, {
        open: e,
        onOpenChange: e => !e && r(),
        icon: `🔔`,
        title: o ? `Default reminder schedule` : `Reminder schedule`,
        subtitle: o ? `Company default — new cycles start with this schedule; a launched cycle keeps the one it froze at launch.` : `Applies to this cycle only — a cycle already running keeps the schedule it promised its participants.`,
        size: `narrow`,
        footer: (0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                justifyContent: `flex-end`
            },
            children: [(0, W.jsx)(`button`, {
                className: `btn bs bsm`,
                onClick: r,
                children: `Cancel`
            }), (0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                disabled: !c || a,
                onClick: () => {
                    if (!c) return;
                    let e = c.offsets.split(`,`).map(e => e.trim()).filter(Boolean);
                    if (!e.length || e.some(e => !/^\d+$/.test(e) || Number(e) > 90)) {
                        d({
                            field: `offsets`,
                            message: Zo
                        });
                        return
                    }
                    if (!/^\d+$/.test(c.escalation_days.trim()) || Number(c.escalation_days) > 30) {
                        d({
                            field: `escalation_days`,
                            message: Qo
                        });
                        return
                    }
                    i({
                        offsets: [...new Set(e.map(Number))].sort((e, t) => t - e),
                        escalation_days: Number(c.escalation_days),
                        enabled: c.enabled
                    })
                },
                children: a ? `Saving…` : `Save schedule`
            })]
        }),
        children: c ? (0, W.jsxs)(`div`, {
            className: `pms-portal`,
            children: [!o && s === `company` ? (0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                "data-testid": `pms-rem-company-default`,
                style: {
                    marginBottom: 10
                },
                children: `This Draft follows the company default schedule. Saving here gives it its own, which it keeps at launch.`
            }) : null, (0, W.jsx)(`label`, {
                className: `p2-set-lbl`,
                htmlFor: p.offsets,
                children: `Remind this many days before the due date`
            }), (0, W.jsx)(`input`, {
                id: p.offsets,
                className: `form-input`,
                style: {
                    width: `100%`,
                    marginBottom: 4
                },
                value: c.offsets,
                "aria-invalid": u ? .field === `offsets` || void 0,
                "aria-describedby": u ? .field === `offsets` ? p.err : void 0,
                onChange: e => m({
                    offsets: e.target.value
                })
            }), u ? .field === `offsets` ? (0, W.jsx)(`div`, {
                id: p.err,
                className: `v-red`,
                role: `alert`,
                style: {
                    fontSize: 12,
                    marginBottom: 4
                },
                children: u.message
            }) : null, (0, W.jsxs)(`div`, {
                className: `pms-kpi-sub`,
                style: {
                    marginBottom: 12
                },
                children: [`Comma-separated whole days, e.g. `, (0, W.jsx)(`b`, {
                    children: `7, 3, 1`
                }), `. Only people who have not finished the stage are reminded, and nobody is reminded twice for the same day.`]
            }), (0, W.jsx)(`label`, {
                className: `p2-set-lbl`,
                htmlFor: p.escalation_days,
                children: `Escalate to the manager this many days after the due date`
            }), (0, W.jsx)(`input`, {
                id: p.escalation_days,
                className: `form-input`,
                style: {
                    width: `100%`,
                    marginBottom: 4
                },
                value: c.escalation_days,
                "aria-invalid": u ? .field === `escalation_days` || void 0,
                "aria-describedby": u ? .field === `escalation_days` ? p.err : void 0,
                onChange: e => m({
                    escalation_days: e.target.value
                })
            }), u ? .field === `escalation_days` ? (0, W.jsx)(`div`, {
                id: p.err,
                className: `v-red`,
                role: `alert`,
                style: {
                    fontSize: 12,
                    marginBottom: 4
                },
                children: u.message
            }) : null, (0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                style: {
                    marginBottom: 12
                },
                children: `The participant's manager as frozen at launch. Someone with no manager on record is counted as skipped, not silently dropped.`
            }), (0, W.jsxs)(`label`, {
                style: {
                    display: `inline-flex`,
                    alignItems: `center`,
                    gap: 8
                },
                children: [(0, W.jsx)(`input`, {
                    type: `checkbox`,
                    checked: c.enabled,
                    onChange: e => m({
                        enabled: e.target.checked
                    })
                }), (0, W.jsx)(`span`, {
                    children: o ? `Reminders on by default` : `Reminders on for this cycle`
                })]
            })]
        }) : e ? (0, W.jsx)(`div`, {
            className: `pms-portal pms-kpi-sub`,
            role: n ? `alert` : void 0,
            children: n ? `This cycle’s reminder schedule could not be loaded — close and try again.` : `Loading the schedule…`
        }) : null
    })
}
var as = [`Jan`, `Feb`, `Mar`, `Apr`, `May`, `Jun`, `Jul`, `Aug`, `Sep`, `Oct`, `Nov`, `Dec`];

function os(e) {
    if (!e) return `—`;
    let [t, n, r] = e.split(`-`).map(Number);
    return !t || !n || !r || n < 1 || n > 12 ? `—` : `${r} ${as[n-1]}`
}

function ss(e) {
    let {
        opens_on: t,
        due_on: n
    } = e;
    if (!t && !n) return `no dates set`;
    if (!t) return `closes ${os(n)}`;
    if (!n) return `opens ${os(t)}`;
    let [, r, i] = t.split(`-`).map(Number), [, a, o] = n.split(`-`).map(Number);
    return r === a ? `${i}–${o} ${as[a-1]}` : `${os(t)}–${os(n)}`
}

function cs(e) {
    let t = [];
    if (t.push(e.pct_done == null ? `completion not measured per person` : `${e.pct_done}% done`), e.next_reminder_on) {
        let n = e.next_reminder_offset == null ? `next reminder` : `next reminder T-${e.next_reminder_offset}`;
        t.push(`${n} → ${os(e.next_reminder_on)}`)
    } else t.push(`no reminder due`);
    return t.push(`${e.nudged_count} nudged`), t.join(` · `)
}

function ls(e) {
    let t = Object.entries(e.skipped_reasons).map(([e, t]) => `${t} ${e.replace(/_/g,` `)}`).join(`, `),
        n = e.stage ? ? `the current stage`;
    return e.sent > 0 ? {
        variant: `success`,
        title: `Reminders sent`,
        description: [`${e.sent} sent for ${n}`, e.skipped ? `${e.skipped} skipped (${t})` : ``].filter(Boolean).join(` · `)
    } : e.skipped > 0 ? {
        variant: `warning`,
        title: `No reminders sent`,
        description: `${e.skipped} behind on ${n}, none reached (${t})`
    } : e.recipients_considered > 0 ? {
        variant: `warning`,
        title: `No reminders sent`,
        description: `${e.recipients_considered} behind on ${n}, none reached`
    } : {
        variant: `success`,
        title: `Nothing to send`,
        description: `Nobody is behind on ${n}`
    }
}

function us({
    timeline: e,
    canEdit: t
}) {
    let [n, r] = (0, U.useState)(!1);
    return (0, W.jsxs)(W.Fragment, {
        children: [(0, W.jsxs)(Y, {
            title: `${e.cycle_name} — stage timeline`,
            aside: (0, W.jsxs)(W.Fragment, {
                children: [(0, W.jsx)(`span`, {
                    className: `pms-cyc`,
                    children: Xo(e.reminders)
                }), t ? (0, W.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    onClick: () => r(!0),
                    children: `Edit schedule`
                }) : null]
            }),
            style: {
                marginTop: 16
            },
            children: [(0, W.jsx)(`div`, {
                className: `pms-timeline`,
                children: e.stages.map(e => (0, W.jsxs)(`div`, {
                    className: e.state === `todo` ? `pms-tstage` : `pms-tstage ${e.state}`,
                    children: [(0, W.jsxs)(`b`, {
                        children: [e.state === `done` ? `✓ ` : e.state === `now` ? `● ` : ``, e.label]
                    }), (0, W.jsx)(`span`, {
                        className: `d`,
                        children: ss(e)
                    }), e.state === `now` ? (0, W.jsx)(`div`, {
                        className: `pms-kpi-sub`,
                        style: {
                            marginTop: 6
                        },
                        children: cs(e)
                    }) : null]
                }, `${e.seq}-${e.key}`))
            }), (0, W.jsxs)(`div`, {
                className: `pms-kpi-sub`,
                style: {
                    marginTop: 8
                },
                children: [`Every stage has an open/close date, reminders at`, ` `, e.reminders.offsets.map(e => `T-${e}`).join(`/`) || `no offsets`, ` and an escalation rule — the legacy module sent none of these. Late saves after close are blocked server-side.`]
            })]
        }), (0, W.jsx)(es, {
            cycleId: n ? e.cycle_id : null,
            initial: e.reminders,
            onClose: () => r(!1)
        })]
    })
}
var ds = new Set([`Review`, `Give`, `Schedule`]),
    fs = {
        "No 1:1 in 30+ days": `oneonone`,
        "Goals overdue / not updated": `goals_std`,
        "Pending feedback requests": `feedback`,
        "Recognition due": `feedback`
    };

function ps({
    cycleId: e,
    employeeId: t
}) {
    let {
        toast: n,
        fail: r
    } = $(), i = Yi(), [a, o] = (0, U.useState)(null);
    return (0, W.jsx)(`button`, {
        type: `button`,
        className: `btn bp bxs`,
        disabled: i.isPending || a !== null,
        title: a === null ? void 0 : `Not permitted — ${a}`,
        onClick: () => i.mutate({
            cycleId: e,
            employeeId: t
        }, {
            onSuccess: e => n(ls(e)),
            onError: e => {
                e instanceof u && e.status === 403 && o(e.message), r(e)
            }
        }),
        children: i.isPending ? `Nudging…` : `Nudge`
    })
}

function ms({
    onAction: e,
    cycleId: t = null
}) {
    let {
        on: n
    } = he(), r = e => {
        let t = fs[e];
        return !t || n(t)
    }, {
        data: i
    } = Uo();
    if (!i) return null;
    let a = i.groups.filter(e => r(e.grp)).filter(e => e.items.length > 0);
    return (0, W.jsxs)(W.Fragment, {
        children: [(0, W.jsx)(`div`, {
            className: `pms-kpis`,
            children: i.kpis.map(e => (0, W.jsx)(J, {
                label: e.label,
                value: e.value,
                sub: e.sub
            }, e.label))
        }), (0, W.jsxs)(Y, {
            title: `This week — what needs you`,
            aside: (0, W.jsx)(`span`, {
                style: {
                    fontSize: 11,
                    fontWeight: 500,
                    color: `var(--subtle)`
                },
                children: `operational facts only · no predictions`
            }),
            children: [a.length === 0 ? (0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                style: {
                    textAlign: `center`,
                    padding: 18
                },
                children: `Nothing needs you this week — no reviews owed, overdue 1:1s, stale goals or feedback requests.`
            }) : null, a.map(n => (0, W.jsxs)(`div`, {
                className: `pms-cock-grp`,
                children: [(0, W.jsx)(`div`, {
                    className: `pms-sec-h`,
                    children: n.grp
                }), n.items.map((r, i) => (0, W.jsxs)(`div`, {
                    className: `pms-cock-row`,
                    children: [(0, W.jsx)(`div`, {
                        className: `pms-cock-ic`,
                        style: {
                            background: `${n.color}1f`,
                            color: n.color
                        },
                        children: n.icon
                    }), (0, W.jsxs)(`div`, {
                        className: `pms-cock-meta`,
                        children: [(0, W.jsx)(`div`, {
                            className: `pms-cock-t`,
                            children: r.title
                        }), r.sub ? (0, W.jsx)(`div`, {
                            className: `pms-cock-s`,
                            children: r.sub
                        }) : null]
                    }), r.action === `Nudge` && r.subject_id !== void 0 && t !== null ? (0, W.jsx)(ps, {
                        cycleId: t,
                        employeeId: r.subject_id
                    }) : ds.has(r.action) ? (0, W.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bxs`,
                        onClick: () => e(r.action),
                        children: r.action
                    }) : (0, W.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bxs pms-unbuilt`,
                        disabled: !0,
                        title: r.action === `Nudge` ? r.subject_id === void 0 ? `Not available — this row names no report to nudge` : `Not available — reminders go out only while a cycle is live` : `Not available yet — ${r.action.toLowerCase()} is planned for a later release`,
                        children: r.action
                    })]
                }, `${r.subject_id??``}:${r.title}:${i}`))]
            }, n.grp))]
        })]
    })
}
var hs = `blur(28px) saturate(180%)`;

function gs({
    employeeId: e,
    cycleId: t,
    name: n,
    open: r,
    onClose: i,
    showReviews: a = !0
}) {
    let {
        data: o,
        isError: s,
        error: c
    } = pr(e, t, {
        enabled: r
    }), l = (0, U.useRef)(null);
    return r ? (0, W.jsx)(x, {
        open: !0,
        onOpenChange: e => {
            e || i()
        },
        children: (0, W.jsx)(v, {
            children: (0, W.jsxs)(`div`, {
                "data-testid": `pms-evidence-drawer`,
                style: {
                    position: `fixed`,
                    inset: 0,
                    zIndex: w,
                    display: `flex`,
                    justifyContent: `flex-end`
                },
                children: [(0, W.jsx)(y, {
                    style: {
                        position: `absolute`,
                        inset: 0,
                        background: `rgba(15,23,42,.35)`
                    }
                }), (0, W.jsxs)(b, {
                    className: `pms-portal ex2cl-modal-card pms-ev-panel`,
                    style: {
                        position: `relative`,
                        width: `min(420px,92vw)`,
                        height: `100%`,
                        overflowY: `auto`,
                        backdropFilter: hs,
                        WebkitBackdropFilter: hs,
                        borderTop: 0,
                        borderRight: 0,
                        borderBottom: 0,
                        borderLeft: `1px solid var(--edge-soft)`,
                        borderRadius: 0,
                        padding: 18
                    },
                    onOpenAutoFocus: () => {
                        l.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
                    },
                    onCloseAutoFocus: e => {
                        e.preventDefault(), l.current ? .focus()
                    },
                    "aria-describedby": void 0,
                    "aria-modal": `true`,
                    children: [(0, W.jsxs)(`div`, {
                        className: `pms-tl-head`,
                        style: {
                            marginBottom: 12
                        },
                        children: [(0, W.jsx)(S, {
                            asChild: !0,
                            children: (0, W.jsxs)(`b`, {
                                children: [`Evidence pack`, n ? ` — ${n}` : ``]
                            })
                        }), (0, W.jsx)(C, {
                            asChild: !0,
                            children: (0, W.jsx)(`button`, {
                                type: `button`,
                                "aria-label": `Close`,
                                className: `pms-tl-when`,
                                style: {
                                    cursor: `pointer`,
                                    background: `none`,
                                    border: 0,
                                    padding: 0,
                                    fontFamily: `inherit`
                                },
                                children: `✕`
                            })
                        })]
                    }), (0, W.jsx)(`div`, {
                        className: `pms-muted`,
                        style: {
                            marginBottom: 12,
                            fontSize: 12
                        },
                        children: `Calibrate on evidence, not memory. Every move is logged to the audit trail.`
                    }), a ? (0, W.jsx)(bi, {
                        employeeId: e,
                        cycleId: t || void 0,
                        name: n,
                        enabled: r
                    }) : null, (0, W.jsx)(`div`, {
                        className: `pms-sec-h`,
                        style: {
                            marginBottom: 8
                        },
                        children: `Evidence timeline`
                    }), s && !o ? (0, W.jsxs)(`div`, {
                        className: `pms-ev-drawer pms-muted`,
                        role: `alert`,
                        children: [`Couldn’t open this evidence pack`, c instanceof Error && c.message ? ` — ${c.message}` : `.`]
                    }) : o ? o.length === 0 ? (0, W.jsxs)(`div`, {
                        className: `pms-ev-drawer pms-muted`,
                        children: [`No evidence captured for `, n ? ? `this person`, ` yet.`]
                    }) : (0, W.jsx)(`div`, {
                        className: `pms-tl`,
                        children: o.map(e => (0, W.jsxs)(`div`, {
                            className: `pms-tl-item`,
                            children: [(0, W.jsx)(`div`, {
                                className: `pms-tl-dot`,
                                children: e.icon
                            }), (0, W.jsxs)(`div`, {
                                className: `pms-tl-card`,
                                children: [(0, W.jsxs)(`div`, {
                                    className: `pms-tl-head`,
                                    children: [(0, W.jsx)(`span`, {
                                        className: `pms-tl-tag`,
                                        style: {
                                            background: `${e.tag_color}1f`,
                                            color: e.tag_color
                                        },
                                        children: e.tag
                                    }), e.head, (0, W.jsx)(`span`, {
                                        className: `pms-tl-when`,
                                        children: e.when
                                    })]
                                }), (0, W.jsx)(`div`, {
                                    className: `pms-tl-body`,
                                    children: e.body
                                })]
                            })]
                        }, e.id))
                    }) : (0, W.jsx)(`div`, {
                        className: `pms-ev-drawer pms-muted`,
                        children: `Loading evidence…`
                    })]
                })]
            })
        })
    }) : null
}
var _s = `/kapi/v1/pms`;

function vs(e) {
    return s({
        queryKey: [`pms`, `manager-reviews`, e ? ? ``],
        queryFn: async () => {
            let t = await l(`${_s}/manager-reviews/${e?`?role=${e}`:``}`);
            return wt.parse(t).data
        },
        staleTime: 3e4
    })
}

function ys() {
    let e = o();
    return c({
        mutationFn: ({
            id: e,
            decision: t
        }) => Q(`/reviews/nominations/${e}/decision/`, {
            decision: t
        }),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [`pms`, `manager-reviews`]
            }), e.invalidateQueries({
                queryKey: [`pms`, `reviews`]
            })
        }
    })
}

function bs() {
    let e = o();
    return c({
        mutationFn: e => Q(`/reviews/manager-review/`, e),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [`pms`, `manager-reviews`]
            }), e.invalidateQueries({
                queryKey: [`pms`, `cockpit`]
            }), e.invalidateQueries({
                queryKey: [`pms`, `calibration`]
            }), e.invalidateQueries({
                queryKey: [`pms`, `team`]
            })
        }
    })
}

function xs({
    shell: e,
    viewRole: t
}) {
    let {
        fail: n,
        done: r
    } = $(), {
        data: i
    } = vs(t), a = bs(), o = ys(), [s, c] = (0, U.useState)(null), [l, u] = (0, U.useState)(null), [d, f] = (0, U.useState)({}), [p, m] = (0, U.useState)(null), h = e.active_cycle ? .id, [g, v] = (0, U.useState)(null);
    if (!i) return null;
    let y = i.tasks.filter(e => e.status !== `done`).length,
        b = je(i.tasks),
        x = l ? l.q : i.questionnaire,
        S = Ni(x, d),
        C = Me(e.active_cycle),
        w = i.rating_form,
        T = !l || ki(w, l.picks) && (!w || l.potential !== ``),
        E = (e, t) => {
            e.id !== void 0 && o.mutate({
                id: e.id,
                decision: t
            }, {
                onSuccess: () => r(t === `approved` ? `Approved` : `Rejected`, e.peer),
                onError: n
            })
        },
        D = Ae(e.active_cycle ? .status),
        O = e => {
            let t = Da(e.status);
            if (t) {
                if (t.decision === `rejected` && e.rater_submitted) {
                    v(e);
                    return
                }
                E(e, t.decision)
            }
        };
    return (0, W.jsxs)(W.Fragment, {
        children: [(0, W.jsxs)(`div`, {
            className: `pms-kpis`,
            children: [(0, W.jsx)(J, {
                label: (0, W.jsx)(W.Fragment, {
                    children: `📝 Open reviews`
                }),
                value: y,
                sub: `${i.tasks.length-y} submitted`
            }), (0, W.jsx)(J, {
                label: (0, W.jsx)(W.Fragment, {
                    children: `⏳ Next due`
                }),
                value: b ? .value ? ? `—`,
                sub: b ? `manager reviews` : `nothing due`
            }), (0, W.jsx)(J, {
                label: (0, W.jsx)(W.Fragment, {
                    children: `🗂 Evidence ready`
                }),
                value: `—`,
                sub: `per report`
            }), (0, W.jsx)(J, {
                label: (0, W.jsx)(W.Fragment, {
                    children: `⚖ Calibration`
                }),
                value: C ? ? `—`,
                sub: C === `upcoming` ? `after submit` : `this cycle`
            })]
        }), (0, W.jsxs)(Y, {
            title: `Peer nominations — approve raters`,
            style: {
                marginBottom: 16
            },
            children: [i.nominations.map(e => (0, W.jsxs)(`div`, {
                className: `pms-ev-item`,
                children: [(0, W.jsxs)(`div`, {
                    children: [(0, W.jsx)(`b`, {
                        children: e.peer
                    }), (0, W.jsxs)(`div`, {
                        className: `pms-kpi-sub`,
                        children: [e.rel, e.subject ? ` · for ${e.subject}` : ``]
                    })]
                }), (0, W.jsx)(`span`, {
                    style: {
                        marginLeft: `auto`
                    },
                    children: e.status === `approved` || e.status === `rejected` ? (0, W.jsxs)(W.Fragment, {
                        children: [e.status === `approved` ? (0, W.jsx)(q, {
                            cls: `cp`,
                            children: `Approved`
                        }) : (0, W.jsx)(q, {
                            cls: `ca`,
                            children: `Rejected`
                        }), D && e.id !== void 0 && e.decidable !== !1 ? (0, W.jsxs)(W.Fragment, {
                            children: [` `, (0, W.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                disabled: o.isPending,
                                title: e.status === `approved` ? `Revoke this rater — their review task is withdrawn` : `Approve this rater after all`,
                                onClick: () => O(e),
                                children: Da(e.status) ? .label
                            })]
                        }) : null]
                    }) : e.id === void 0 ? (0, W.jsx)(q, {
                        cls: `cl`,
                        children: `Pending — not actionable yet`
                    }) : e.decidable === !1 ? (0, W.jsxs)(q, {
                        cls: `cl`,
                        children: [`Pending — awaiting `, e.awaiting ? ? `HR`]
                    }) : (0, W.jsxs)(W.Fragment, {
                        children: [(0, W.jsx)(`button`, {
                            className: `btn bp bxs`,
                            disabled: o.isPending,
                            onClick: () => E(e, `approved`),
                            children: `Approve`
                        }), ` `, (0, W.jsx)(`button`, {
                            className: `btn bs bxs`,
                            disabled: o.isPending,
                            onClick: () => E(e, `rejected`),
                            children: `Reject`
                        })]
                    })
                })]
            }, e.id ? ? e.peer)), (0, W.jsx)(K, {
                needs: `anonymity`,
                children: (0, W.jsxs)(`div`, {
                    className: `pms-kpi-sub`,
                    style: {
                        marginTop: 8
                    },
                    children: [`Your report sees 360 responses only once ≥`, 3, ` reviewers submit (anonymity threshold).`]
                })
            })]
        }), (0, W.jsx)(_, {
            open: g !== null,
            title: `Revoke ${g?.peer??`this rater`}?`,
            message: `They have already submitted their review. Revoking withdraws their review task and their access to the employee's evidence; the review they gave stays on record.`,
            confirmLabel: `Revoke`,
            variant: `danger`,
            onConfirm: () => {
                g && E(g, `rejected`), v(null)
            },
            onCancel: () => v(null)
        }), (0, W.jsxs)(`div`, {
            className: `pms-ai`,
            style: {
                marginBottom: 14
            },
            children: [(0, W.jsx)(Ar, {
                children: (0, W.jsx)(`span`, {
                    className: `pms-ai-badge`,
                    children: `AI-assisted`
                })
            }), (0, W.jsx)(`div`, {
                className: `pms-muted`,
                children: `Each review opens pre-assembled from the employee's evidence. Edit before submit — AI never sets the rating; your ratings feed the composite and calibration releases it.`
            })]
        }), (0, W.jsx)(Y, {
            title: `Review queue`,
            children: (0, W.jsxs)(`table`, {
                className: `pms-t`,
                children: [(0, W.jsx)(`thead`, {
                    children: (0, W.jsxs)(`tr`, {
                        children: [(0, W.jsx)(`th`, {
                            children: `Task`
                        }), (0, W.jsx)(`th`, {
                            children: `As`
                        }), (0, W.jsx)(`th`, {
                            children: `Status`
                        }), (0, W.jsx)(`th`, {})]
                    })
                }), (0, W.jsx)(`tbody`, {
                    children: i.tasks.map(e => (0, W.jsxs)(`tr`, {
                        children: [(0, W.jsx)(`td`, {
                            children: (0, W.jsx)(`b`, {
                                children: e.who
                            })
                        }), (0, W.jsx)(`td`, {
                            children: (0, W.jsx)(q, {
                                cls: `ci`,
                                children: e.as
                            })
                        }), (0, W.jsx)(`td`, {
                            children: e.status === `done` ? (0, W.jsx)(q, {
                                cls: `cp`,
                                children: `Submitted`
                            }) : e.due === `reopened` ? (0, W.jsxs)(q, {
                                cls: `ca`,
                                children: [`Reopened · v`, e.version ? ? 2]
                            }) : (0, W.jsxs)(q, {
                                cls: `cl`,
                                children: [`Due `, e.due]
                            })
                        }), (0, W.jsxs)(`td`, {
                            style: {
                                textAlign: `right`
                            },
                            children: [e.subject_id !== void 0 && h ? (0, W.jsxs)(W.Fragment, {
                                children: [(0, W.jsx)(`button`, {
                                    type: `button`,
                                    className: `btn bs bxs`,
                                    title: `Evidence and every submitted review of this report`,
                                    onClick: () => m({
                                        employeeId: e.subject_id,
                                        who: e.who.replace(/^Manager review — /, ``)
                                    }),
                                    children: `Reviews`
                                }), ` `]
                            }) : null, e.status === `done` ? e.review_id === void 0 ? (0, W.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                disabled: !0,
                                style: {
                                    opacity: .55,
                                    cursor: `not-allowed`
                                },
                                title: `The server has not sent this review's record id yet.`,
                                children: `View`
                            }) : (0, W.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                onClick: () => c(e.review_id),
                                children: `View`
                            }) : e.subject_id === void 0 ? (0, W.jsx)(`button`, {
                                className: `btn bp bxs`,
                                disabled: !0,
                                style: {
                                    opacity: .55,
                                    cursor: `not-allowed`
                                },
                                title: `This task has no employee id yet, so the review cannot be submitted against it.`,
                                children: `Open`
                            }) : (0, W.jsx)(`button`, {
                                className: `btn bp bxs`,
                                onClick: () => {
                                    f({}), u({
                                        who: e.who,
                                        subject_id: String(e.subject_id),
                                        summary: ``,
                                        picks: {},
                                        potential: ``,
                                        q: e.questionnaire ? ? i.questionnaire
                                    })
                                },
                                children: `Open`
                            })]
                        })]
                    }, e.who))
                })]
            })
        }), (0, W.jsx)(fi, {
            open: l !== null,
            onOpenChange: e => !e && u(null),
            icon: `📝`,
            title: `Manager review`,
            subtitle: l ? w ? `${l.who} · your ratings feed the composite — calibration releases the final number` : `${l.who} · does not set the rating (calibration owns the number)` : ``,
            subjectId: l && Number(l.subject_id) || void 0,
            cycleId: h,
            footer: (0, W.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    justifyContent: `flex-end`
                },
                children: [(0, W.jsx)(`button`, {
                    className: `btn bs bsm`,
                    onClick: () => u(null),
                    children: `Cancel`
                }), T ? null : (0, W.jsx)(`span`, {
                    className: `pms-kpi-sub`,
                    style: {
                        marginRight: `auto`
                    },
                    children: `Rate every section and record potential to submit.`
                }), (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    disabled: a.isPending || !l ? .subject_id || !l ? .summary.trim() || !T || !S,
                    title: S ? void 0 : `Answer every question first`,
                    onClick: () => {
                        l && a.mutate({
                            subject_id: Number(l.subject_id),
                            cycle_id: h,
                            summary: l.summary,
                            ...w ? {
                                scores: Oi(w, l.picks),
                                potential: l.potential || void 0
                            } : {},
                            ...x ? {
                                answers: Fi(x, d)
                            } : {}
                        }, {
                            onSuccess: () => {
                                u(null), r(`Manager review submitted`, l.who)
                            },
                            onError: n
                        })
                    },
                    children: a.isPending ? `Submitting…` : `Submit review`
                })]
            }),
            children: l ? (0, W.jsxs)(W.Fragment, {
                children: [(0, W.jsx)(`label`, {
                    className: `p2-set-lbl`,
                    children: `Report`
                }), (0, W.jsx)(`div`, {
                    className: `form-input`,
                    style: {
                        width: `100%`,
                        marginBottom: 12,
                        background: `var(--surface-2)`
                    },
                    children: l.who
                }), w ? (0, W.jsx)(ba, {
                    form: w,
                    picks: l.picks,
                    required: !0,
                    idPrefix: `mgr-rating`,
                    onPicks: e => u({ ...l,
                        picks: e
                    }),
                    potential: l.potential,
                    onPotential: e => u({ ...l,
                        potential: e
                    })
                }) : null, (0, W.jsx)(`label`, {
                    className: `p2-set-lbl`,
                    children: `Qualitative summary`
                }), (0, W.jsx)(`textarea`, {
                    className: `form-input`,
                    rows: 6,
                    style: {
                        width: `100%`
                    },
                    value: l.summary,
                    onChange: e => u({ ...l,
                        summary: e.target.value
                    })
                }), x ? (0, W.jsx)(zi, {
                    form: x,
                    answers: d,
                    onChange: f
                }) : null]
            }) : null
        }), (0, W.jsx)(ya, {
            mode: `written`
        }), s === null ? null : (0, W.jsx)(gi, {
            reviewId: s,
            open: !0,
            onOpenChange: e => !e && c(null)
        }), p && h ? (0, W.jsx)(gs, {
            employeeId: p.employeeId,
            cycleId: h,
            name: p.who,
            open: !0,
            onClose: () => m(null)
        }) : null]
    })
}
var Ss = `/kapi/v1/pms`;

function Cs(e, t, n) {
    let r = new URLSearchParams;
    e && r.set(`manager_id`, String(e)), t && r.set(`cycle_id`, String(t)), n && r.set(`role`, n);
    let i = r.toString();
    return i ? `?${i}` : ``
}

function ws(e, t, n) {
    return s({
        queryKey: [`pms`, `team`, e, t, n ? ? ``],
        queryFn: async () => {
            let r = await l(`${Ss}/team/${Cs(e,t,n)}`);
            return Jt.parse(r).data
        },
        staleTime: 12e4
    })
}

function Ts(e) {
    if (typeof e.last_1on1_days == `number`) return e.last_1on1_days;
    let t = parseInt(e.last_1on1, 10);
    return Number.isFinite(t) ? t : null
}

function Es(e) {
    let t = Ts(e);
    return t === null ? e.last_1on1.trim() === `` : t > 30
}
var Ds = {
    key: `reports`,
    label: `👥 My reports`,
    mvp: !0
};

function Os(e, t) {
    return t ? .role ? .has_reports ? [...e, Ds] : [...e]
}

function ks({
    shell: e,
    onReview: t,
    viewRole: n
}) {
    let r = e.employee.id,
        i = e.active_cycle ? .id ? ? 0,
        {
            data: a
        } = ws(r, i, n),
        [o, s] = (0, U.useState)(``),
        [c, l] = (0, U.useState)(null);
    if (!a) return null;
    let u = a.members.filter(e => !o || e.name.toLowerCase().includes(o.toLowerCase()) || e.role.toLowerCase().includes(o.toLowerCase())),
        d = a.members.filter(e => e.status === `Self submitted` || e.status === `Reviewed`).length,
        f = a.members.length ? Math.round(a.members.reduce((e, t) => e + t.progress, 0) / a.members.length) : null,
        p = a.members.filter(Es).length;
    return (0, W.jsxs)(W.Fragment, {
        children: [(0, W.jsxs)(`div`, {
            className: `pms-kpis`,
            children: [(0, W.jsx)(J, {
                label: (0, W.jsx)(W.Fragment, {
                    children: `👥 Team size`
                }),
                value: a.members.length,
                sub: `direct reports`
            }), (0, W.jsx)(J, {
                label: (0, W.jsx)(W.Fragment, {
                    children: `📝 Reviews done`
                }),
                value: `${d}/${a.members.length}`,
                sub: `${a.members.length-d} in progress`
            }), (0, W.jsx)(J, {
                label: (0, W.jsx)(W.Fragment, {
                    children: `📈 Avg goal progress`
                }),
                value: f === null ? `—` : `${f}%`,
                sub: `team-wide`
            }), (0, W.jsx)(J, {
                label: (0, W.jsx)(W.Fragment, {
                    children: `🤝 1:1s overdue`
                }),
                value: p,
                sub: `30+ days`
            })]
        }), (0, W.jsx)(Y, {
            title: `My Team — review status`,
            aside: (0, W.jsxs)(`span`, {
                style: {
                    marginLeft: `auto`,
                    display: `inline-flex`,
                    gap: 8
                },
                children: [(0, W.jsx)(`input`, {
                    className: `srch`,
                    placeholder: `Search member…`,
                    value: o,
                    onChange: e => s(e.target.value)
                }), (0, W.jsx)(`button`, {
                    className: `btn bs bsm`,
                    onClick: () => {
                        let e = [`Member`, `Role`, `Goal progress %`, `Review status`, `Last 1:1`, `Rating`],
                            t = e => {
                                let t = e == null ? `` : String(e);
                                return /[",\n]/.test(t) ? `"${t.replace(/"/g,`""`)}"` : t
                            },
                            n = [e, ...u.map(e => [e.name, e.role, e.progress, e.status, e.last_1on1, e.rating])].map(e => e.map(t).join(`,`)).join(`
`),
                            r = URL.createObjectURL(new Blob([`﻿${n}`], {
                                type: `text/csv;charset=utf-8`
                            })),
                            i = document.createElement(`a`);
                        i.href = r, i.download = `my-team-review-status${o?`-filtered`:``}.csv`, i.click(), URL.revokeObjectURL(r)
                    },
                    title: o ? `Exports the rows this search is showing.` : `Exports the full team roster.`,
                    children: `⬇ Export`
                })]
            }),
            children: (0, W.jsxs)(`table`, {
                className: `pms-t`,
                children: [(0, W.jsx)(`thead`, {
                    children: (0, W.jsxs)(`tr`, {
                        children: [(0, W.jsx)(`th`, {
                            children: `Member`
                        }), (0, W.jsx)(`th`, {
                            children: `Goal progress`
                        }), (0, W.jsx)(`th`, {
                            children: `Review status`
                        }), (0, W.jsx)(`th`, {
                            children: `Last 1:1`
                        }), (0, W.jsx)(`th`, {
                            children: `Rating`
                        }), (0, W.jsx)(`th`, {})]
                    })
                }), (0, W.jsx)(`tbody`, {
                    children: u.length ? u.map(e => (0, W.jsxs)(`tr`, {
                        children: [(0, W.jsxs)(`td`, {
                            children: [(0, W.jsx)(`b`, {
                                children: e.name
                            }), (0, W.jsx)(`div`, {
                                className: `pms-kpi-sub`,
                                children: e.role
                            })]
                        }), (0, W.jsxs)(`td`, {
                            style: {
                                minWidth: 140
                            },
                            children: [(0, W.jsx)(Ie, {
                                pct: e.progress
                            }), (0, W.jsxs)(`span`, {
                                className: `pms-kpi-sub`,
                                children: [e.progress, `% goals`]
                            })]
                        }), (0, W.jsx)(`td`, {
                            children: (0, W.jsx)(q, {
                                cls: e.status === `Reviewed` || e.status.includes(`submitted`) ? `cp` : `cl`,
                                children: e.status
                            })
                        }), (0, W.jsx)(`td`, {
                            children: e.last_1on1.trim() === `` ? (0, W.jsx)(q, {
                                cls: `ca`,
                                children: `No 1:1 yet`
                            }) : Es(e) ? (0, W.jsxs)(q, {
                                cls: `ca`,
                                children: [e.last_1on1, ` ago`]
                            }) : `${e.last_1on1} ago`
                        }), (0, W.jsx)(`td`, {
                            children: e.rating ? (0, W.jsx)(`b`, {
                                children: e.rating
                            }) : (0, W.jsx)(`span`, {
                                className: `pms-kpi-sub`,
                                children: `—`
                            })
                        }), (0, W.jsx)(`td`, {
                            style: {
                                textAlign: `right`
                            },
                            children: e.status === `Reviewed` ? (0, W.jsx)(`button`, {
                                className: `btn bs bxs`,
                                onClick: e.employee_id && i ? () => l({
                                    employeeId: e.employee_id,
                                    who: e.name
                                }) : t,
                                children: `View`
                            }) : (0, W.jsx)(`button`, {
                                className: `btn bp bxs`,
                                onClick: t,
                                children: `Review`
                            })
                        })]
                    }, e.employee_id ? ? e.name)) : (0, W.jsx)(`tr`, {
                        children: (0, W.jsx)(`td`, {
                            colSpan: 6,
                            className: `pms-kpi-sub`,
                            style: {
                                textAlign: `center`,
                                padding: 18
                            },
                            children: a.members.length ? `No matches` : `No direct reports in this cycle`
                        })
                    })
                })]
            })
        }), c && i ? (0, W.jsx)(gs, {
            employeeId: c.employeeId,
            cycleId: i,
            name: c.who,
            open: !0,
            onClose: () => l(null)
        }) : null]
    })
}

function As(e = !0) {
    return s({
        queryKey: [`pms`, `goal-library`],
        queryFn: async () => Vn.parse(await l(`${Z}/goals/library/`)).data,
        staleTime: 3e4,
        enabled: e
    })
}

function js(e, t = ``) {
    return s({
        queryKey: [`pms`, `goal-assignees`, e, t],
        queryFn: async () => {
            let n = new URLSearchParams;
            e && n.set(`cycle`, String(e)), t && n.set(`department`, t);
            let r = n.toString();
            return Un.parse(await l(`${Z}/goals/assignees/${r?`?${r}`:``}`)).data
        },
        staleTime: 15e3
    })
}

function Ms(e) {
    let t = o();
    return c({
        mutationFn: e,
        onSuccess: () => t.invalidateQueries({
            queryKey: [`pms`, `goal-library`]
        })
    })
}

function Ns() {
    return Ms(({
        id: e,
        ...t
    }) => e ? nr(`/goals/library/kras/${e}/`, t) : Q(`/goals/library/kras/`, t))
}

function Ps() {
    return Ms(e => l(`${Z}/goals/library/kras/${e}/`, {
        method: `DELETE`
    }))
}

function Fs() {
    return Ms(({
        id: e,
        ...t
    }) => e ? nr(`/goals/templates/${e}/`, t) : Q(`/goals/templates/`, t))
}

function Is() {
    return Ms(e => l(`${Z}/goals/templates/${e}/`, {
        method: `DELETE`
    }))
}

function Ls() {
    let e = o();
    return c({
        mutationFn: e => Q(`/goals/assign/`, e),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [`pms`, `goal-assignees`]
            }), e.invalidateQueries({
                queryKey: [`pms`, `goals`]
            })
        }
    })
}
var Rs = (e, t, n) => {
    if (e.trim() === ``) return !1;
    let r = Number(e);
    return Number.isFinite(r) && r >= t && r <= n
};

function zs(e) {
    if (!e.name.trim()) return `Name the KRA`;
    if (e.goals.length > 50) return `At most 50 goals per KRA`;
    for (let t = 0; t < e.goals.length; t += 1) {
        let n = e.goals[t];
        if (!n.name.trim()) return `Goal ${t+1} needs a name`;
        if (n.weight.trim() !== `` && !Rs(n.weight, 0, 100)) return `Goal ${t+1}: weight must be 0–100`
    }
    return null
}

function Bs(e) {
    if (!e.name.trim()) return `Name the template`;
    if (!e.items.length) return `Add at least one KRA`;
    let t = new Set;
    for (let n = 0; n < e.items.length; n += 1) {
        let r = e.items[n];
        if (!r.kra_id) return `Row ${n+1}: pick a KRA`;
        if (t.has(r.kra_id)) return `Row ${n+1}: that KRA is already in the template`;
        if (t.add(r.kra_id), !Rs(r.weight, 1, 100)) return `Row ${n+1}: weightage must be 1–100`
    }
    return null
}

function Vs(e, t) {
    let n = [t ? `${e.goals_removed} goal${e.goals_removed===1?``:`s`} removed for ${e.employees} ${e.employees===1?`person`:`people`}` : `${e.goals_created} goal${e.goals_created===1?``:`s`} set for ${e.employees} ${e.employees===1?`person`:`people`}`];
    return e.kept_with_check_ins && n.push(`${e.kept_with_check_ins} kept (they have check-ins)`), e.skipped.length && n.push(`${e.skipped.length} skipped (${[...new Set(e.skipped.map(e=>e.reason))].join(`; `)})`), e.empty_kras.length && n.push(`no goals in: ${e.empty_kras.join(`, `)}`), n.join(` · `)
}

function Hs({
    cycleId: e,
    scope: t
}) {
    let [n, r] = (0, U.useState)(``), {
        data: i
    } = js(e, n), {
        data: a
    } = As(), o = Ls(), {
        fail: s,
        done: c
    } = $(), [l, u] = (0, U.useState)(new Set), [d, f] = (0, U.useState)(``), [p, m] = (0, U.useState)(``), [h, g] = (0, U.useState)(null), _ = (0, U.useMemo)(() => (i ? .rows ? ? []).filter(e => !p || e.name.toLowerCase().includes(p.toLowerCase()) || e.code.toLowerCase().includes(p.toLowerCase())), [i, p]);
    if (!i) return null;
    let v = _.length > 0 && _.every(e => l.has(e.employee_id)),
        y = e => u(t => {
            let n = new Set(t);
            return n.has(e) ? n.delete(e) : n.add(e), n
        }),
        b = e => o.mutate({
            employee_ids: [...l],
            cycle_id: i.cycle_id,
            unassign: e,
            ...d ? {
                template_id: Number(d)
            } : {}
        }, {
            onSuccess: t => {
                u(new Set), c(e ? `Goals unassigned` : `Goals assigned`, Vs(t, e))
            },
            onError: s
        });
    return (0, W.jsxs)(W.Fragment, {
        children: [(0, W.jsxs)(Y, {
            title: (0, W.jsxs)(W.Fragment, {
                children: [`Assign goals — `, i.cycle_name]
            }),
            aside: (0, W.jsxs)(`span`, {
                style: {
                    display: `inline-flex`,
                    gap: 8,
                    flexWrap: `wrap`
                },
                children: [(0, W.jsx)(`input`, {
                    className: `srch`,
                    placeholder: `Search person…`,
                    value: p,
                    onChange: e => m(e.target.value),
                    "aria-label": `Search person`
                }), t === `admin` ? (0, W.jsxs)(`select`, {
                    className: `form-input`,
                    "aria-label": `Department`,
                    value: n,
                    onChange: e => {
                        r(e.target.value), u(new Set)
                    },
                    children: [(0, W.jsx)(`option`, {
                        value: ``,
                        children: `All departments`
                    }), i.departments.map(e => (0, W.jsx)(`option`, {
                        value: e,
                        children: e
                    }, e))]
                }) : null, (0, W.jsxs)(`select`, {
                    className: `form-input`,
                    "aria-label": `Template`,
                    value: d,
                    onChange: e => f(e.target.value),
                    children: [(0, W.jsx)(`option`, {
                        value: ``,
                        children: `Select template…`
                    }), (a ? .templates ? ? []).map(e => (0, W.jsxs)(`option`, {
                        value: e.id,
                        children: [e.name, ` (`, e.weight_total, `%)`]
                    }, e.id))]
                }), (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    disabled: !i.editable || !l.size || !d || o.isPending,
                    onClick: () => b(!1),
                    children: `Apply`
                }), (0, W.jsx)(`button`, {
                    className: `btn bs bsm`,
                    disabled: !i.editable || !l.size || o.isPending,
                    title: `Removes template-assigned goals (all templates unless one is selected); goals with check-ins stay`,
                    onClick: () => b(!0),
                    children: `Unassign`
                })]
            }),
            children: [i.editable ? null : (0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                style: {
                    marginBottom: 8
                },
                children: `This cycle is signed off — its goals are read-only.`
            }), (0, W.jsxs)(`table`, {
                className: `pms-t`,
                children: [(0, W.jsx)(`thead`, {
                    children: (0, W.jsxs)(`tr`, {
                        children: [(0, W.jsx)(`th`, {
                            style: {
                                width: 28
                            },
                            children: (0, W.jsx)(`input`, {
                                type: `checkbox`,
                                "aria-label": `Select all`,
                                checked: v,
                                onChange: () => u(v ? new Set : new Set(_.map(e => e.employee_id)))
                            })
                        }), (0, W.jsx)(`th`, {
                            children: `Person`
                        }), (0, W.jsx)(`th`, {
                            children: `Department`
                        }), (0, W.jsx)(`th`, {
                            children: `Template`
                        }), (0, W.jsx)(`th`, {
                            children: `Goals`
                        }), (0, W.jsx)(`th`, {
                            children: `Weight`
                        }), (0, W.jsx)(`th`, {})]
                    })
                }), (0, W.jsx)(`tbody`, {
                    children: _.length ? _.map(e => (0, W.jsxs)(`tr`, {
                        children: [(0, W.jsx)(`td`, {
                            children: (0, W.jsx)(`input`, {
                                type: `checkbox`,
                                "aria-label": `Select ${e.name}`,
                                checked: l.has(e.employee_id),
                                onChange: () => y(e.employee_id)
                            })
                        }), (0, W.jsxs)(`td`, {
                            children: [(0, W.jsx)(`b`, {
                                children: e.name
                            }), e.code ? (0, W.jsxs)(`div`, {
                                className: `pms-kpi-sub`,
                                children: [e.code, e.manager_name ? ` · reports to ${e.manager_name}` : ``]
                            }) : null]
                        }), (0, W.jsx)(`td`, {
                            children: e.dept || (0, W.jsx)(`span`, {
                                className: `pms-kpi-sub`,
                                children: `—`
                            })
                        }), (0, W.jsx)(`td`, {
                            children: e.templates.length ? e.templates.map(e => e.name).join(`, `) : (0, W.jsx)(`span`, {
                                className: `pms-kpi-sub`,
                                children: `—`
                            })
                        }), (0, W.jsx)(`td`, {
                            children: e.goals
                        }), (0, W.jsx)(`td`, {
                            children: (0, W.jsxs)(q, {
                                cls: e.weight_total === 100 ? `cp` : e.goals ? `ca` : `cl`,
                                children: [e.weight_total, `%`]
                            })
                        }), (0, W.jsx)(`td`, {
                            style: {
                                textAlign: `right`
                            },
                            children: (0, W.jsx)(`button`, {
                                className: `btn bs bxs`,
                                onClick: () => g(e),
                                children: `Goals`
                            })
                        })]
                    }, e.employee_id)) : (0, W.jsx)(`tr`, {
                        children: (0, W.jsx)(`td`, {
                            colSpan: 7,
                            className: `pms-kpi-sub`,
                            style: {
                                textAlign: `center`,
                                padding: 18
                            },
                            children: t === `manager` ? `No direct reports enrolled in this cycle.` : `No one enrolled in this cycle matches.`
                        })
                    })
                })]
            })]
        }), h ? (0, W.jsx)(Us, {
            person: h,
            cycleId: i.cycle_id,
            onClose: () => g(null)
        }) : null]
    })
}

function Us({
    person: e,
    cycleId: t,
    onClose: n
}) {
    let {
        data: r
    } = sr(e.employee_id, t), [i, a] = (0, U.useState)(null), [o, s] = (0, U.useState)(null), c = (r ? ? []).reduce((e, t) => e + (t.weight || 0), 0), l = {
        id: e.employee_id,
        name: e.name
    };
    return (0, W.jsxs)(W.Fragment, {
        children: [(0, W.jsx)(T, {
            open: i === null && o === null,
            onOpenChange: e => !e && n(),
            icon: `🎯`,
            title: `${e.name} — goals`,
            subtitle: `${(r??[]).length} goals · total weight ${c}%${c===100?` ✓`:` (must total 100%)`}`,
            size: `wide`,
            footer: (0, W.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    justifyContent: `flex-end`
                },
                children: [(0, W.jsx)(`button`, {
                    className: `btn bs bsm`,
                    onClick: n,
                    children: `Close`
                }), (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    onClick: () => a({
                        key: Date.now(),
                        goal: null
                    }),
                    children: `＋ Add goal`
                })]
            }),
            children: r === void 0 ? (0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                children: `Loading…`
            }) : r.length ? (0, W.jsx)(`div`, {
                className: `pms-grid pms-g2`,
                children: r.map(e => (0, W.jsx)(Jr, {
                    g: e,
                    onEdit: e => a({
                        key: Date.now(),
                        goal: e
                    }),
                    onDelete: s
                }, e.id))
            }) : (0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                children: `No goals yet for this cycle.`
            })
        }), i ? (0, W.jsx)(Qr, {
            open: !0,
            goal: i.goal,
            owner: l,
            cycleId: t,
            onClose: () => a(null)
        }, i.key) : null, (0, W.jsx)(Yr, {
            goal: o,
            onClose: () => s(null)
        })]
    })
}
var Ws = e => e ? (0, W.jsx)(`div`, {
        className: `pms-kpi-sub`,
        role: `alert`,
        style: {
            color: `var(--danger)`,
            marginTop: 6
        },
        children: e
    }) : null,
    Gs = e => (0, W.jsx)(q, {
        cls: e === `company` ? `ci` : `cl`,
        children: e === `company` ? `Company` : `Mine`
    });

function Ks() {
    let {
        data: e
    } = As(), [t, n] = (0, U.useState)(null), [r, i] = (0, U.useState)(null), a = Ps(), o = Is(), {
        fail: s,
        done: c
    } = $();
    return e ? (0, W.jsxs)(W.Fragment, {
        children: [(0, W.jsx)(Y, {
            title: `KRA library`,
            aside: (0, W.jsx)(`button`, {
                className: `btn bp bsm`,
                onClick: () => n({
                    key: Date.now(),
                    row: null
                }),
                children: `＋ Add KRA`
            }),
            children: (0, W.jsxs)(`table`, {
                className: `pms-t`,
                children: [(0, W.jsx)(`thead`, {
                    children: (0, W.jsxs)(`tr`, {
                        children: [(0, W.jsx)(`th`, {
                            children: `KRA`
                        }), (0, W.jsx)(`th`, {
                            children: `Goals`
                        }), (0, W.jsx)(`th`, {
                            children: `Owner`
                        }), (0, W.jsx)(`th`, {})]
                    })
                }), (0, W.jsx)(`tbody`, {
                    children: e.kras.length ? e.kras.map(e => (0, W.jsxs)(`tr`, {
                        children: [(0, W.jsxs)(`td`, {
                            children: [(0, W.jsx)(`b`, {
                                children: e.name
                            }), e.description ? (0, W.jsx)(`div`, {
                                className: `pms-kpi-sub`,
                                children: e.description
                            }) : null]
                        }), (0, W.jsx)(`td`, {
                            className: `pms-kpi-sub`,
                            children: e.goals.length ? e.goals.map(e => e.name).join(` · `) : `— no goals yet`
                        }), (0, W.jsx)(`td`, {
                            children: Gs(e.scope)
                        }), (0, W.jsx)(`td`, {
                            style: {
                                textAlign: `right`,
                                whiteSpace: `nowrap`
                            },
                            children: e.editable ? (0, W.jsxs)(W.Fragment, {
                                children: [(0, W.jsx)(`button`, {
                                    className: `btn bs bxs`,
                                    onClick: () => n({
                                        key: Date.now(),
                                        row: e
                                    }),
                                    children: `Edit`
                                }), ` `, (0, W.jsx)(`button`, {
                                    className: `btn bs bxs`,
                                    disabled: a.isPending,
                                    onClick: () => a.mutate(e.id, {
                                        onSuccess: () => c(`KRA deleted`, `"${e.name}" left the library.`),
                                        onError: s
                                    }),
                                    children: `Delete`
                                })]
                            }) : null
                        })]
                    }, e.id)) : (0, W.jsx)(`tr`, {
                        children: (0, W.jsx)(`td`, {
                            colSpan: 4,
                            className: `pms-kpi-sub`,
                            style: {
                                textAlign: `center`,
                                padding: 18
                            },
                            children: `No KRAs yet — add the first one.`
                        })
                    })
                })]
            })
        }), (0, W.jsx)(Y, {
            title: `Goal templates`,
            aside: (0, W.jsx)(`button`, {
                className: `btn bp bsm`,
                disabled: !e.kras.length,
                title: e.kras.length ? void 0 : `Add a KRA first`,
                onClick: () => i({
                    key: Date.now(),
                    row: null
                }),
                children: `＋ New template`
            }),
            children: (0, W.jsxs)(`table`, {
                className: `pms-t`,
                children: [(0, W.jsx)(`thead`, {
                    children: (0, W.jsxs)(`tr`, {
                        children: [(0, W.jsx)(`th`, {
                            children: `Template`
                        }), (0, W.jsx)(`th`, {
                            children: `KRAs · weightage`
                        }), (0, W.jsx)(`th`, {
                            children: `Total`
                        }), (0, W.jsx)(`th`, {
                            children: `Owner`
                        }), (0, W.jsx)(`th`, {})]
                    })
                }), (0, W.jsx)(`tbody`, {
                    children: e.templates.length ? e.templates.map(e => (0, W.jsxs)(`tr`, {
                        children: [(0, W.jsxs)(`td`, {
                            children: [(0, W.jsx)(`b`, {
                                children: e.name
                            }), e.description ? (0, W.jsx)(`div`, {
                                className: `pms-kpi-sub`,
                                children: e.description
                            }) : null]
                        }), (0, W.jsx)(`td`, {
                            className: `pms-kpi-sub`,
                            children: e.items.map(e => `${e.kra_name||`KRA ${e.kra_id}`} ${e.weight}%`).join(` · `)
                        }), (0, W.jsx)(`td`, {
                            children: (0, W.jsxs)(q, {
                                cls: e.weight_total === 100 ? `cp` : `ca`,
                                children: [e.weight_total, `%`]
                            })
                        }), (0, W.jsx)(`td`, {
                            children: Gs(e.scope)
                        }), (0, W.jsx)(`td`, {
                            style: {
                                textAlign: `right`,
                                whiteSpace: `nowrap`
                            },
                            children: e.editable ? (0, W.jsxs)(W.Fragment, {
                                children: [(0, W.jsx)(`button`, {
                                    className: `btn bs bxs`,
                                    onClick: () => i({
                                        key: Date.now(),
                                        row: e
                                    }),
                                    children: `Edit`
                                }), ` `, (0, W.jsx)(`button`, {
                                    className: `btn bs bxs`,
                                    disabled: o.isPending,
                                    onClick: () => o.mutate(e.id, {
                                        onSuccess: () => c(`Template deleted`, `"${e.name}" was removed.`),
                                        onError: s
                                    }),
                                    children: `Delete`
                                })]
                            }) : null
                        })]
                    }, e.id)) : (0, W.jsx)(`tr`, {
                        children: (0, W.jsx)(`td`, {
                            colSpan: 5,
                            className: `pms-kpi-sub`,
                            style: {
                                textAlign: `center`,
                                padding: 18
                            },
                            children: `No templates yet — group KRAs with a weightage to assign them in one go.`
                        })
                    })
                })]
            })
        }), t ? (0, W.jsx)(qs, {
            row: t.row,
            onClose: () => n(null)
        }, t.key) : null, r ? (0, W.jsx)(Js, {
            row: r.row,
            kras: e.kras,
            onClose: () => i(null)
        }, r.key) : null]
    }) : null
}

function qs({
    row: e,
    onClose: t
}) {
    let n = Ns(),
        {
            fail: r,
            done: i
        } = $(),
        [a, o] = (0, U.useState)(() => ({
            name: e ? .name ? ? ``,
            description: e ? .description ? ? ``,
            goals: e ? .goals.map(e => ({
                name: e.name,
                description: e.description ? ? ``,
                weight: e.weight === null || e.weight === void 0 ? `` : String(e.weight)
            })) ? ? [{
                name: ``,
                description: ``,
                weight: ``
            }]
        })),
        s = zs(a),
        c = (e, t) => o(n => ({ ...n,
            goals: n.goals.map((n, r) => r === e ? { ...n,
                ...t
            } : n)
        }));
    return (0, W.jsx)(T, {
        open: !0,
        onOpenChange: e => !e && t(),
        icon: `📚`,
        title: e ? `Edit KRA` : `Add KRA`,
        subtitle: `A key result area and the goals under it.`,
        size: `wide`,
        footer: (0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                justifyContent: `flex-end`
            },
            children: [(0, W.jsx)(`button`, {
                className: `btn bs bsm`,
                onClick: t,
                children: `Cancel`
            }), (0, W.jsx)(`button`, {
                className: `btn bp bsm`,
                disabled: n.isPending || s !== null,
                onClick: () => n.mutate({
                    id: e ? .id,
                    name: a.name.trim(),
                    description: a.description.trim(),
                    goals: a.goals.map(e => ({
                        name: e.name.trim(),
                        description: e.description.trim(),
                        weight: e.weight.trim() === `` ? null : Number(e.weight)
                    }))
                }, {
                    onSuccess: () => {
                        t(), i(e ? `KRA updated` : `KRA added`, `"${a.name.trim()}" is in the library.`)
                    },
                    onError: r
                }),
                children: n.isPending ? `Saving…` : `Save KRA`
            })]
        }),
        children: (0, W.jsxs)(`div`, {
            className: `pms-portal`,
            children: [(0, W.jsx)(`label`, {
                className: `p2-set-lbl`,
                children: `KRA name`
            }), (0, W.jsx)(`input`, {
                className: `form-input`,
                style: {
                    width: `100%`,
                    marginBottom: 12
                },
                maxLength: 255,
                "aria-label": `KRA name`,
                value: a.name,
                onChange: e => o({ ...a,
                    name: e.target.value
                })
            }), (0, W.jsx)(`label`, {
                className: `p2-set-lbl`,
                children: `Description`
            }), (0, W.jsx)(`textarea`, {
                className: `form-input`,
                rows: 2,
                style: {
                    width: `100%`,
                    marginBottom: 12
                },
                maxLength: 4e3,
                "aria-label": `KRA description`,
                value: a.description,
                onChange: e => o({ ...a,
                    description: e.target.value
                })
            }), (0, W.jsx)(`label`, {
                className: `p2-set-lbl`,
                children: `Goals`
            }), a.goals.map((e, t) => (0, W.jsxs)(`div`, {
                style: {
                    display: `grid`,
                    gridTemplateColumns: `2fr 3fr 90px auto`,
                    gap: 6,
                    marginBottom: 6
                },
                children: [(0, W.jsx)(`input`, {
                    className: `form-input`,
                    maxLength: 512,
                    "aria-label": `Goal ${t+1} name`,
                    placeholder: `Goal`,
                    value: e.name,
                    onChange: e => c(t, {
                        name: e.target.value
                    })
                }), (0, W.jsx)(`input`, {
                    className: `form-input`,
                    maxLength: 4e3,
                    "aria-label": `Goal ${t+1} description`,
                    placeholder: `Description (optional)`,
                    value: e.description,
                    onChange: e => c(t, {
                        description: e.target.value
                    })
                }), (0, W.jsx)(`input`, {
                    className: `form-input`,
                    type: `number`,
                    min: 0,
                    max: 100,
                    "aria-label": `Goal ${t+1} weight`,
                    placeholder: `Wt %`,
                    value: e.weight,
                    onChange: e => c(t, {
                        weight: e.target.value
                    })
                }), (0, W.jsx)(`button`, {
                    className: `btn bs bxs`,
                    "aria-label": `Remove goal ${t+1}`,
                    onClick: () => o(e => ({ ...e,
                        goals: e.goals.filter((e, n) => n !== t)
                    })),
                    children: `×`
                })]
            }, t)), (0, W.jsx)(`button`, {
                className: `btn bs bxs`,
                disabled: a.goals.length >= 50,
                onClick: () => o(e => ({ ...e,
                    goals: [...e.goals, {
                        name: ``,
                        description: ``,
                        weight: ``
                    }]
                })),
                children: `＋ Goal`
            }), (0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                style: {
                    marginTop: 8
                },
                children: `Goal weights split the KRA's weightage when a template is assigned; leave them blank for equal shares.`
            }), Ws(s)]
        })
    })
}

function Js({
    row: e,
    kras: t,
    onClose: n
}) {
    let r = Fs(),
        {
            fail: i,
            done: a
        } = $(),
        [o, s] = (0, U.useState)(() => ({
            name: e ? .name ? ? ``,
            description: e ? .description ? ? ``,
            items: e ? .items.map(e => ({
                kra_id: String(e.kra_id),
                weight: String(e.weight)
            })) ? ? [{
                kra_id: ``,
                weight: ``
            }]
        })),
        c = Bs(o),
        l = o.items.reduce((e, t) => e + (Number(t.weight) || 0), 0),
        u = (e, t) => s(n => ({ ...n,
            items: n.items.map((n, r) => r === e ? { ...n,
                ...t
            } : n)
        }));
    return (0, W.jsx)(T, {
        open: !0,
        onOpenChange: e => !e && n(),
        icon: `🧩`,
        title: e ? `Edit template` : `New goal template`,
        subtitle: `Group KRAs with a weightage %, then assign the template to many people at once.`,
        size: `wide`,
        footer: (0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                justifyContent: `flex-end`
            },
            children: [(0, W.jsx)(`button`, {
                className: `btn bs bsm`,
                onClick: n,
                children: `Cancel`
            }), (0, W.jsx)(`button`, {
                className: `btn bp bsm`,
                disabled: r.isPending || c !== null,
                onClick: () => r.mutate({
                    id: e ? .id,
                    name: o.name.trim(),
                    description: o.description.trim(),
                    items: o.items.map(e => ({
                        kra_id: Number(e.kra_id),
                        weight: Number(e.weight)
                    }))
                }, {
                    onSuccess: () => {
                        n(), a(e ? `Template updated` : `Template added`, `"${o.name.trim()}" is ready to assign.`)
                    },
                    onError: i
                }),
                children: r.isPending ? `Saving…` : `Save template`
            })]
        }),
        children: (0, W.jsxs)(`div`, {
            className: `pms-portal`,
            children: [(0, W.jsx)(`label`, {
                className: `p2-set-lbl`,
                children: `Template name`
            }), (0, W.jsx)(`input`, {
                className: `form-input`,
                style: {
                    width: `100%`,
                    marginBottom: 12
                },
                maxLength: 255,
                "aria-label": `Template name`,
                value: o.name,
                onChange: e => s({ ...o,
                    name: e.target.value
                })
            }), (0, W.jsx)(`label`, {
                className: `p2-set-lbl`,
                children: `Description`
            }), (0, W.jsx)(`textarea`, {
                className: `form-input`,
                rows: 2,
                style: {
                    width: `100%`,
                    marginBottom: 12
                },
                maxLength: 4e3,
                "aria-label": `Template description`,
                value: o.description,
                onChange: e => s({ ...o,
                    description: e.target.value
                })
            }), (0, W.jsx)(`label`, {
                className: `p2-set-lbl`,
                children: `KRAs · weightage %`
            }), o.items.map((e, n) => (0, W.jsxs)(`div`, {
                style: {
                    display: `grid`,
                    gridTemplateColumns: `3fr 110px auto`,
                    gap: 6,
                    marginBottom: 6
                },
                children: [(0, W.jsxs)(`select`, {
                    className: `form-input`,
                    "aria-label": `KRA ${n+1}`,
                    value: e.kra_id,
                    onChange: e => u(n, {
                        kra_id: e.target.value
                    }),
                    children: [(0, W.jsx)(`option`, {
                        value: ``,
                        children: `Select KRA…`
                    }), t.map(e => (0, W.jsxs)(`option`, {
                        value: e.id,
                        children: [e.name, e.goals.length ? `` : ` (no goals)`]
                    }, e.id))]
                }), (0, W.jsx)(`input`, {
                    className: `form-input`,
                    type: `number`,
                    min: 1,
                    max: 100,
                    "aria-label": `KRA ${n+1} weightage`,
                    placeholder: `%`,
                    value: e.weight,
                    onChange: e => u(n, {
                        weight: e.target.value
                    })
                }), (0, W.jsx)(`button`, {
                    className: `btn bs bxs`,
                    "aria-label": `Remove KRA ${n+1}`,
                    onClick: () => s(e => ({ ...e,
                        items: e.items.filter((e, t) => t !== n)
                    })),
                    children: `×`
                })]
            }, n)), (0, W.jsx)(`button`, {
                className: `btn bs bxs`,
                disabled: o.items.length >= 50,
                onClick: () => s(e => ({ ...e,
                    items: [...e.items, {
                        kra_id: ``,
                        weight: ``
                    }]
                })),
                children: `＋ KRA`
            }), (0, W.jsxs)(`div`, {
                className: `pms-kpi-sub`,
                style: {
                    marginTop: 8,
                    color: l === 100 ? `var(--success)` : `var(--warning)`
                },
                children: [`Total weightage `, l, `%`, l === 100 ? ` ✓` : ` — goal weights should total 100%`]
            }), Ws(c)]
        })
    })
}
async function Ys(e) {
    return (await l(`${Z}${e}`, {
        method: `DELETE`
    })).data
}

function Xs(e = !0) {
    return s({
        queryKey: [`pms`, `question-library`],
        enabled: e,
        queryFn: async () => Pn.parse(await l(`${Z}/config/questions/`)).data,
        staleTime: 3e4
    })
}

function Zs(e) {
    let t = o();
    return c({
        mutationFn: e,
        onSuccess: () => {
            t.invalidateQueries({
                queryKey: [`pms`, `question-library`]
            }), t.invalidateQueries({
                queryKey: [`pms`, `cycle-questionnaire`]
            })
        }
    })
}
var Qs = () => Zs(e => Q(`/config/questions/`, e)),
    $s = () => Zs(e => Ys(`/config/questions/${e}/`)),
    ec = () => Zs(e => Q(`/config/question-sets/`, e)),
    tc = () => Zs(e => Ys(`/config/question-sets/${e}/`));

function nc(e) {
    return s({
        queryKey: [`pms`, `cycle-questionnaire`, e ? ? 0],
        enabled: e !== null,
        queryFn: async () => Fn.parse(await l(`${Z}/cycles/${e}/questionnaire/`)).data,
        staleTime: 3e4
    })
}

function rc() {
    let e = o();
    return c({
        mutationFn: ({
            cycleId: e,
            setId: t
        }) => tr(`/cycles/${e}/questionnaire/`, {
            set_id: t
        }),
        onSuccess: () => {
            for (let t of [`cycle-questionnaire`, `question-library`, `reviews`, `manager-reviews`]) e.invalidateQueries({
                queryKey: [`pms`, t]
            })
        }
    })
}

function ic(e, t = ``) {
    return s({
        queryKey: [`pms`, `question-assignments`, e ? ? 0, t],
        enabled: e !== null,
        queryFn: async () => {
            let n = t ? `?department=${encodeURIComponent(t)}` : ``;
            return In.parse(await l(`${Z}/cycles/${e}/questionnaire/assignments/${n}`)).data
        },
        staleTime: 15e3
    })
}

function ac() {
    let e = o();
    return c({
        mutationFn: async ({
            cycleId: e,
            setId: t,
            employeeIds: n,
            department: r,
            unassign: i
        }) => Ln.parse(await Q(`/cycles/${e}/questionnaire/assign/`, { ...t === void 0 ? {} : {
                set_id: t
            },
            ...n ? {
                employee_ids: n
            } : {},
            ...r ? {
                department: r
            } : {},
            ...i ? {
                unassign: !0
            } : {}
        })),
        onSuccess: () => {
            for (let t of [`question-assignments`, `cycle-questionnaire`, `question-library`, `reviews`, `manager-reviews`]) e.invalidateQueries({
                queryKey: [`pms`, t]
            })
        }
    })
}

function oc(e) {
    let t = [];
    return e.assigned.length && t.push(`${e.assigned.length} assigned`), e.unassigned.length && t.push(`${e.unassigned.length} unassigned`), e.skipped.length && t.push(`${e.skipped.length} skipped (${[...new Set(e.skipped.map(e=>e.reason))].join(`; `)})`), t.join(` · `) || `Nothing changed`
}

function sc({
    cycleId: e,
    scope: t
}) {
    let [n, r] = (0, U.useState)(``), {
        data: i
    } = ic(e || null, ``), a = !!n && !!i ? .truncated, {
        data: o
    } = ic(a ? e : null, a ? n : ``), s = a && o ? o : i, {
        data: c
    } = Xs(t === `admin`), l = ac(), {
        fail: u,
        done: d
    } = $(), [f, p] = (0, U.useState)(new Set), [m, h] = (0, U.useState)(``), [g, _] = (0, U.useState)(!1), [v, y] = (0, U.useState)(null), [b, x] = (0, U.useState)(``), S = (0, U.useMemo)(() => (s ? .rows ? ? []).filter(e => (!n || e.dept === n) && (!b || e.name.toLowerCase().includes(b.toLowerCase()))), [s, n, b]), C = (0, U.useMemo)(() => new Map((s ? .rows ? ? []).map(e => [e.employee_id, e.name])), [s]), w = i ? .departments ? ? [];
    if (!s) return null;
    let T = S.filter(e => !e.locked),
        E = T.filter(e => f.has(e.employee_id)).map(e => e.employee_id),
        D = T.length > 0 && E.length === T.length,
        O = e => p(t => {
            let n = new Set(t);
            return n.has(e) ? n.delete(e) : n.add(e), n
        }),
        k = g ? !!n : E.length > 0,
        A = t => l.mutate({
            cycleId: e,
            ...m ? {
                setId: Number(m)
            } : {},
            unassign: t,
            ...g ? {
                department: n
            } : {
                employeeIds: E
            }
        }, {
            onSuccess: e => {
                p(new Set), y(e), d(t ? `Question set unassigned` : `Question set assigned`, oc(e))
            },
            onError: u
        });
    return (0, W.jsxs)(Y, {
        title: (0, W.jsxs)(W.Fragment, {
            children: [`Assign question sets`, s.cycle_default ? ` — default: ${s.cycle_default.name}` : ``]
        }),
        aside: (0, W.jsxs)(`span`, {
            style: {
                display: `inline-flex`,
                gap: 8,
                flexWrap: `wrap`
            },
            children: [(0, W.jsx)(`input`, {
                className: `srch`,
                placeholder: `Search person…`,
                value: b,
                onChange: e => x(e.target.value),
                "aria-label": `Search person`
            }), t === `admin` ? (0, W.jsxs)(`select`, {
                className: `form-input`,
                "aria-label": `Department`,
                value: n,
                onChange: e => {
                    r(e.target.value), p(new Set), e.target.value || _(!1)
                },
                children: [(0, W.jsx)(`option`, {
                    value: ``,
                    children: `All departments`
                }), w.map(e => (0, W.jsx)(`option`, {
                    value: e,
                    children: e
                }, e))]
            }) : null, t === `admin` ? (0, W.jsxs)(`label`, {
                style: {
                    display: `inline-flex`,
                    gap: 4,
                    alignItems: `center`
                },
                children: [(0, W.jsx)(`input`, {
                    type: `checkbox`,
                    "aria-label": `Whole department`,
                    checked: g,
                    disabled: !n,
                    onChange: e => _(e.target.checked)
                }), `Whole department`]
            }) : null, (0, W.jsxs)(`select`, {
                className: `form-input`,
                "aria-label": `Question set`,
                value: m,
                onChange: e => h(e.target.value),
                children: [(0, W.jsx)(`option`, {
                    value: ``,
                    children: `Select question set…`
                }), (t === `admin` ? c ? .sets ? ? [] : s.sets).map(e => (0, W.jsx)(`option`, {
                    value: e.id,
                    children: e.name
                }, e.id))]
            }), (0, W.jsx)(`button`, {
                className: `btn bp bsm`,
                disabled: !k || !m || l.isPending,
                onClick: () => A(!1),
                children: `Assign`
            }), g ? null : (0, W.jsxs)(`span`, {
                className: `pms-kpi-sub`,
                "data-testid": `pms-qset-count`,
                children: [E.length, ` selected`]
            }), (0, W.jsx)(`button`, {
                className: `btn bs bsm`,
                disabled: !k || l.isPending,
                title: m ? `Removes the chosen people only if they hold the picked set — they then answer the cycle default` : `Removes whatever set the chosen people hold — they answer the cycle default again`,
                onClick: () => A(!0),
                children: `Unassign`
            })]
        }),
        children: [v ? (0, W.jsxs)(`div`, {
            className: `pms-kpi-sub`,
            style: {
                marginBottom: 8
            },
            "data-testid": `pms-qset-result`,
            children: [v.assigned.length, ` assigned · `, v.unassigned.length, ` unassigned`, v.skipped.map(e => (0, W.jsxs)(`div`, {
                children: [`Skipped `, C.get(e.employee_id) ? ? `#${e.employee_id}`, `: `, e.reason]
            }, e.employee_id))]
        }) : null, i ? .truncated && !n ? (0, W.jsx)(`div`, {
            className: `pms-kpi-sub`,
            style: {
                marginBottom: 8
            },
            "data-testid": `pms-qset-truncated`,
            children: `Showing the first 2000 people. Pick a department to see everyone in it.`
        }) : null, (0, W.jsxs)(`table`, {
            className: `pms-t`,
            children: [(0, W.jsx)(`thead`, {
                children: (0, W.jsxs)(`tr`, {
                    children: [(0, W.jsx)(`th`, {
                        style: {
                            width: 28
                        },
                        children: (0, W.jsx)(`input`, {
                            type: `checkbox`,
                            "aria-label": `Select all`,
                            checked: D,
                            onChange: () => p(D ? new Set : new Set(T.map(e => e.employee_id)))
                        })
                    }), (0, W.jsx)(`th`, {
                        children: `Person`
                    }), (0, W.jsx)(`th`, {
                        children: `Department`
                    }), (0, W.jsx)(`th`, {
                        children: `Question set`
                    })]
                })
            }), (0, W.jsx)(`tbody`, {
                children: S.length ? S.map(e => (0, W.jsxs)(`tr`, {
                    "data-testid": `pms-qset-row`,
                    children: [(0, W.jsx)(`td`, {
                        children: (0, W.jsx)(`input`, {
                            type: `checkbox`,
                            "aria-label": `Select ${e.name}`,
                            checked: f.has(e.employee_id) && !e.locked,
                            disabled: e.locked,
                            onChange: () => O(e.employee_id)
                        })
                    }), (0, W.jsx)(`td`, {
                        children: (0, W.jsx)(`b`, {
                            children: e.name
                        })
                    }), (0, W.jsx)(`td`, {
                        children: e.dept || (0, W.jsx)(`span`, {
                            className: `pms-kpi-sub`,
                            children: `—`
                        })
                    }), (0, W.jsxs)(`td`, {
                        children: [e.set_id === null ? (0, W.jsx)(`span`, {
                            className: `pms-kpi-sub`,
                            children: `Cycle default (${s.cycle_default?.name??`none`})`
                        }) : e.set_name, e.locked ? (0, W.jsxs)(W.Fragment, {
                            children: [` `, (0, W.jsx)(q, {
                                cls: `cl`,
                                children: (0, W.jsx)(`span`, {
                                    title: `Their review has started — the set can no longer change`,
                                    children: `Locked`
                                })
                            })]
                        }) : null]
                    })]
                }, e.employee_id)) : (0, W.jsx)(`tr`, {
                    children: (0, W.jsx)(`td`, {
                        colSpan: 4,
                        className: `pms-kpi-sub`,
                        style: {
                            textAlign: `center`,
                            padding: 18
                        },
                        children: t === `manager` ? `No direct reports enrolled in this cycle.` : `No one enrolled in this cycle matches.`
                    })
                })
            })]
        })]
    })
}

function cc({
    shell: e
}) {
    return (0, W.jsxs)(W.Fragment, {
        children: [(0, W.jsx)(Hs, {
            cycleId: e.active_cycle ? .id ? ? 0,
            scope: `manager`
        }), e.active_cycle ? .id ? (0, W.jsx)(sc, {
            cycleId: e.active_cycle.id,
            scope: `manager`
        }, e.active_cycle.id) : null, (0, W.jsx)(Ks, {})]
    })
}

function lc({
    buckets: e,
    violations: t = [],
    tolerancePts: n,
    children: r
}) {
    let i = e.some(e => e.tgt != null),
        a = new Set(t.map(e => e.band));
    return (0, W.jsxs)(W.Fragment, {
        children: [e.map(e => {
            let t = e.tgt == null ? 0 : Math.round(e.pct - e.tgt);
            return (0, W.jsxs)(`div`, {
                className: `pms-score-row`,
                children: [(0, W.jsx)(`div`, {
                    className: `pms-score-lbl`,
                    children: e.label
                }), (0, W.jsxs)(`div`, {
                    className: `pms-score-bar`,
                    style: e.tgt == null ? void 0 : {
                        position: `relative`,
                        overflow: `visible`
                    },
                    children: [(0, W.jsx)(`div`, {
                        className: `pms-score-fill`,
                        style: {
                            width: `${e.pct}%`,
                            background: e.color
                        }
                    }), e.tgt == null ? null : (0, W.jsx)(`div`, {
                        style: {
                            position: `absolute`,
                            top: -4,
                            height: 18,
                            width: 2,
                            background: `var(--text)`,
                            left: `${e.tgt}%`
                        },
                        title: `target ${e.tgt}%`
                    })]
                }), (0, W.jsxs)(`div`, {
                    className: `pms-score-val`,
                    style: {
                        width: 120
                    },
                    children: [e.pct, `%`, ` `, (0, W.jsx)(`span`, {
                        className: `pms-score-wt`,
                        children: e.tgt == null ? (0, W.jsxs)(W.Fragment, {
                            children: [`· `, e.count]
                        }) : (0, W.jsxs)(W.Fragment, {
                            children: [`/ `, e.tgt, `%`, a.has(e.label) ? (0, W.jsxs)(W.Fragment, {
                                children: [` `, (0, W.jsx)(`span`, {
                                    className: `pms-tol-bad`,
                                    title: `outside ±${n??2} pts`,
                                    children: `⚠`
                                })]
                            }) : null, ` `, t === 0 ? null : t > 0 ? (0, W.jsxs)(`span`, {
                                style: {
                                    color: `#d97706`
                                },
                                children: [`▲`, t]
                            }) : (0, W.jsxs)(`span`, {
                                style: {
                                    color: `#0891b2`
                                },
                                children: [`▼`, -t]
                            })]
                        })
                    })]
                })]
            }, e.label)
        }), r, i ? (0, W.jsxs)(`div`, {
            className: `pms-kpi-sub`,
            style: {
                marginTop: 6
            },
            children: [(0, W.jsx)(`b`, {
                children: `Bar`
            }), ` = actual · `, (0, W.jsx)(`b`, {
                children: `│`
            }), ` tick = target. Curve is guidance-only by default; enable per cycle in the setup wizard.`]
        }) : null]
    })
}
var uc = `Not yet rated`,
    dc = e => e.rated !== !1,
    fc = [`Low performance`, `Solid performance`, `High performance`],
    pc = [`High potential`, `Moderate potential`, `Low potential`],
    mc = [3, 2, 1],
    hc = [1, 2, 3],
    gc = {
        3: {
            1: `rgba(217,119,6,.10)`,
            2: `rgba(91,91,255,.10)`,
            3: `rgba(22,163,74,.14)`
        },
        2: {
            1: `rgba(220,38,38,.06)`,
            2: `rgba(91,91,255,.06)`,
            3: `rgba(22,163,74,.10)`
        },
        1: {
            1: `rgba(220,38,38,.10)`,
            2: `rgba(120,120,140,.08)`,
            3: `rgba(22,163,74,.06)`
        }
    },
    _c = {
        3: {
            1: `Enigma`,
            2: `Growth`,
            3: `Star`
        },
        2: {
            1: `Dilemma`,
            2: `Core`,
            3: `High-Impact`
        },
        1: {
            1: `Risk`,
            2: `Effective`,
            3: `Trusted Pro`
        }
    },
    vc = (e, t) => _c[t] ? .[e] ? ? `—`;

function yc({
    placements: e,
    onSelect: t,
    onMove: n,
    locked: r = !1,
    onEvidence: i
}) {
    let [a, o] = (0, U.useState)(null), s = !!n && !r, c = e.filter(dc), l = e.filter(e => !dc(e)), u = s && a != null ? c.find(e => e.employee_id === a) ? ? null : null, d = s || !!t, f = e => {
        s ? o(t => t === e.employee_id ? null : e.employee_id) : t ? .(e)
    }, p = (e, t) => {
        !u || !n || u.perf === e && u.potential === t || (n(u, e, t), o(null))
    }, m = e.filter(e => e.override).length, h = e => t => {
        t.key !== `Enter` && t.key !== ` ` || (t.preventDefault(), t.stopPropagation(), e())
    };
    return (0, W.jsxs)(`div`, {
        style: {
            position: `relative`
        },
        children: [s && u ? (0, W.jsxs)(`div`, {
            className: `pms-9selbar`,
            children: [`🎯 `, (0, W.jsx)(`b`, {
                children: u.name
            }), ` selected — click a `, (0, W.jsx)(`span`, {
                style: {
                    color: `var(--accent)`,
                    fontWeight: 700
                },
                children: `ringed cell`
            }), ` to move; a justification is required.`, (0, W.jsxs)(`span`, {
                style: {
                    marginLeft: `auto`,
                    display: `inline-flex`,
                    gap: 6
                },
                children: [i ? (0, W.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bxs`,
                    onClick: () => i(u),
                    children: `Evidence`
                }) : null, (0, W.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bxs`,
                    onClick: () => o(null),
                    children: `Cancel`
                })]
            })]
        }) : s ? (0, W.jsx)(`div`, {
            className: `pms-kpi-sub`,
            style: {
                marginBottom: 8
            },
            children: `Click a name to select it, then a ringed cell to move — every move needs a written reason and lands in the audit trail.`
        }) : null, (0, W.jsxs)(`div`, {
            className: `pms-9box`,
            children: [(0, W.jsx)(`div`, {}), fc.map(e => (0, W.jsx)(`div`, {
                className: `pms-9cell-h`,
                children: e
            }, e)), mc.map((e, t) => (0, W.jsxs)(`span`, {
                style: {
                    display: `contents`
                },
                children: [(0, W.jsx)(`div`, {
                    className: `pms-9cell-h`,
                    children: pc[t]
                }), hc.map(t => {
                    let n = c.filter(n => n.perf === t && n.potential === e),
                        r = !!u && !(u.perf === t && u.potential === e);
                    return (0, W.jsxs)(`div`, {
                        className: `pms-9cell${r?` pms-9target`:``}`,
                        style: {
                            background: gc[e][t]
                        },
                        onClick: r ? () => p(t, e) : void 0,
                        onKeyDown: r ? h(() => p(t, e)) : void 0,
                        role: r ? `button` : void 0,
                        tabIndex: r ? 0 : void 0,
                        "aria-label": r ? `Move ${u?.name} to ${_c[e][t]}` : void 0,
                        children: [(0, W.jsx)(`div`, {
                            className: `pms-9lbl`,
                            children: _c[e][t]
                        }), n.map(e => {
                            let t = u ? .employee_id === e.employee_id,
                                n = e.override;
                            return (0, W.jsx)(`span`, {
                                className: `pms-9chip${t?` sel`:``}${n?` ovr`:``}${e.rerate_pending?` rerate`:``}`,
                                style: d ? {
                                    cursor: `pointer`
                                } : void 0,
                                onClick: t => {
                                    t.stopPropagation(), f(e)
                                },
                                role: d ? `button` : void 0,
                                tabIndex: d ? 0 : void 0,
                                "aria-pressed": s ? t : void 0,
                                onKeyDown: d ? h(() => f(e)) : void 0,
                                title: e.rerate_pending ? `${e.name} — reopened since the last calibration move · re-rate pending` : n ? `${n.from?vc(n.from.perf,n.from.potential):uc} → ${vc(n.to.perf,n.to.potential)} · ${n.reason||(n.confidential?`🔒 confidential justification (HR only)`:``)}` : s ? `Click to select, then click a ringed cell` : `Open evidence pack`,
                                children: e.name
                            }, e.employee_id)
                        })]
                    }, t)
                })]
            }, e))]
        }), l.length ? (0, W.jsxs)(`div`, {
            className: `pms-9unrated`,
            "data-testid": `pms-9box-unrated`,
            style: {
                marginTop: 10
            },
            children: [(0, W.jsxs)(`div`, {
                className: `pms-9lbl`,
                children: [uc, ` (`, l.length, `)`]
            }), (0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                style: {
                    marginBottom: 4
                },
                children: `No rating yet — not placed on the grid or counted in any cell.`
            }), l.map(e => (0, W.jsx)(`span`, {
                className: `pms-9chip`,
                style: {
                    borderStyle: `dashed`,
                    opacity: .75,
                    ...t ? {
                        cursor: `pointer`
                    } : {}
                },
                onClick: t ? () => t ? .(e) : void 0,
                role: t ? `button` : void 0,
                tabIndex: t ? 0 : void 0,
                onKeyDown: t ? h(() => t ? .(e)) : void 0,
                title: `${e.name} — not yet rated${t?` · open evidence pack`:``}`,
                children: e.name
            }, e.employee_id))]
        }) : null, (0, W.jsxs)(`div`, {
            className: `pms-kpi-sub`,
            style: {
                marginTop: 8
            },
            children: [s ? `Dashed chips with ✎ were repositioned — hover for the reason.` : (0, W.jsxs)(W.Fragment, {
                children: [`Click any name to open their `, (0, W.jsx)(`b`, {
                    children: `evidence pack`
                }), `.`]
            }), m ? (0, W.jsxs)(W.Fragment, {
                children: [` `, (0, W.jsxs)(`b`, {
                    children: [m, ` adjusted`]
                }), ` in this cycle.`]
            }) : null]
        })]
    })
}
var bc = `/kapi/v1/pms`;

function xc(e) {
    if (!e) return ``;
    let t = new URLSearchParams;
    for (let n of [`dept`, `manager`, `designation`]) {
        let r = [...e[n] ? ? []].map(String).filter(e => e.trim() !== ``).sort();
        for (let e of r) t.append(n, e)
    }
    return t.toString()
}

function Sc(e) {
    let t = e ? .scope ? ? `team`,
        n = e ? .cycleId || 0,
        r = xc(e ? .filters),
        a = n ? [`pms`, `calibration`, t, n, r] : [`pms`, `calibration`, t, r],
        o = JSON.stringify(a.slice(0, -1));
    return s({
        queryKey: a,
        queryFn: async () => {
            let e = await l(`${bc}/calibration/?scope=${t}${n?`&cycle_id=${n}`:``}${r?`&${r}`:``}`);
            return en.parse(e).data
        },
        placeholderData: (e, t) => t && JSON.stringify(t.queryKey.slice(0, -1)) === o ? i(e) : void 0,
        staleTime: 3e4
    })
}

function Cc() {
    let e = o();
    return c({
        mutationFn: e => Q(`/calibration/lock/`, typeof e == `object` ? e : {
            cycle_id: e
        }),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [`pms`, `calibration`]
            }), e.invalidateQueries({
                queryKey: [`pms`, `cycles`]
            }), e.invalidateQueries({
                queryKey: [`pms`, `talent`]
            }), e.invalidateQueries({
                queryKey: [`pms`, `comp`]
            })
        }
    })
}

function wc() {
    let e = o();
    return c({
        mutationFn: e => Q(`/calibration/move/`, e),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [`pms`, `calibration`]
            }), e.invalidateQueries({
                queryKey: [`pms`, `talent`]
            })
        }
    })
}

function Tc() {
    let e = o();
    return c({
        mutationFn: async e => tn.parse(await Q(`/calibration/override/`, e)),
        onSuccess: () => {
            for (let t of [`calibration`, `score`, `comp`, `audit`, `talent`, `analytics`]) e.invalidateQueries({
                queryKey: [`pms`, t]
            })
        }
    })
}

function Ec({
    shell: e
}) {
    let {
        data: t
    } = Sc({
        scope: `team`
    }), [n, r] = (0, U.useState)(null), i = e.active_cycle ? .id ? ? 0;
    return t ? (0, W.jsxs)(W.Fragment, {
        children: [(0, W.jsxs)(`div`, {
            className: `pms-ai`,
            style: {
                marginBottom: 14
            },
            children: [(0, W.jsx)(`span`, {
                className: `pms-ai-badge`,
                children: `Evidence-first`
            }), (0, W.jsxs)(`div`, {
                className: `pms-muted`,
                children: [`Your team's proposed ratings vs the guidance distribution. Open any person to see their`, (0, W.jsx)(`b`, {
                    children: ` evidence pack`
                }), ` — calibrate on evidence, not memory.`]
            })]
        }), (0, W.jsxs)(Y, {
            title: `Rating distribution — your team`,
            children: [(0, W.jsx)(lc, {
                buckets: t.distribution
            }), t.distribution.some(e => e.tgt != null) ? null : (0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                style: {
                    marginTop: 6
                },
                children: `Curve is guidance-only by default — it does not force a rating.`
            })]
        }), (0, W.jsx)(Y, {
            title: `9-box — Performance × Potential`,
            style: {
                marginTop: 16
            },
            children: (0, W.jsx)(yc, {
                placements: t.nine_box,
                onSelect: r,
                locked: t.is_locked
            })
        }), (0, W.jsx)(gs, {
            employeeId: n ? .employee_id ? ? 0,
            cycleId: i,
            name: n ? .name,
            open: n != null,
            onClose: () => r(null)
        })]
    }) : null
}
var Dc = {
        to: null,
        type: `Praise`,
        competency: ``,
        msg: ``,
        request_id: void 0
    },
    Oc = e => e.replace(/^.*?—\s*/, ``).trim() || e;

function kc({
    shell: e,
    openComposerSeq: t = 0
}) {
    let n = e.employee.id,
        r = e.active_cycle ? .id ? ? 0,
        {
            data: i
        } = Ma(n, r),
        {
            fail: a,
            done: o
        } = $(),
        s = Na(),
        [c, l] = (0, U.useState)(null),
        [u, d] = (0, U.useState)(!1),
        {
            data: f
        } = vs(),
        p = (f ? .tasks ? ? []).filter(e => e.subject_id !== void 0).map(e => ({
            id: e.subject_id,
            name: Oc(e.who)
        })).filter((e, t, n) => n.findIndex(t => t.id === e.id) === t),
        m = (0, U.useRef)(0);
    if ((0, U.useEffect)(() => {
            t > m.current && (m.current = t, l({ ...Dc
            }))
        }, [t]), !i) return null;
    let h = i.received.filter(e => e.type === `Praise`).length,
        g = i.requests.incoming.filter(e => e.status === `open`),
        _ = i.requests.outgoing.filter(e => e.status === `open`),
        v = e => l({ ...Dc,
            to: {
                employee_id: e.subject_id,
                name: e.subject,
                dept: ``
            },
            competency: e.competency,
            type: `Constructive`,
            request_id: e.id
        }),
        y = c ? .to ? .employee_id === n,
        b = () => {
            if (!c ? .to || y) return;
            let e = c.to;
            s.mutate({
                subject_id: e.employee_id,
                type: c.type,
                competency: c.competency,
                msg: c.msg,
                request_id: c.request_id
            }, {
                onSuccess: () => {
                    l(null), o(`Feedback shared`, `${c.type} sent to ${e.name}.`)
                },
                onError: a
            })
        };
    return (0, W.jsxs)(W.Fragment, {
        children: [(0, W.jsxs)(`div`, {
            className: `pms-kpis`,
            children: [(0, W.jsx)(J, {
                label: (0, W.jsx)(W.Fragment, {
                    children: `💬 Received`
                }),
                value: i.received.length,
                sub: `this cycle`
            }), (0, W.jsx)(J, {
                label: (0, W.jsx)(W.Fragment, {
                    children: `📤 Given`
                }),
                value: i.given.length,
                sub: `keep it flowing`
            }), (0, W.jsx)(J, {
                label: (0, W.jsx)(W.Fragment, {
                    children: `🙌 Praise`
                }),
                value: h,
                sub: `recognitions`
            }), (0, W.jsx)(J, {
                label: (0, W.jsx)(W.Fragment, {
                    children: `⏳ Requests open`
                }),
                value: g.length,
                sub: `awaiting your input · ${_.length} you sent, pending`
            })]
        }), (0, W.jsxs)(`div`, {
            className: `pms-grid pms-g2`,
            children: [(0, W.jsxs)(Y, {
                title: `Received`,
                aside: (0, W.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    onClick: () => d(!0),
                    children: `Request feedback`
                }),
                children: [i.received.map((e, t) => (0, W.jsxs)(`div`, {
                    className: `pms-tl-card`,
                    style: {
                        marginBottom: 8
                    },
                    children: [(0, W.jsxs)(`div`, {
                        className: `pms-tl-head`,
                        children: [e.from, ` `, (0, W.jsxs)(`span`, {
                            className: `pms-kpi-sub`,
                            children: [`· `, e.role]
                        }), ` `, (0, W.jsx)(q, {
                            cls: e.type === `Praise` ? `cp` : `cl`,
                            children: e.type
                        }), ` `, (0, W.jsx)(`span`, {
                            className: `pms-tl-when`,
                            children: e.when
                        })]
                    }), (0, W.jsxs)(`div`, {
                        className: `pms-tl-body`,
                        children: [e.msg, ` `, (0, W.jsxs)(`span`, {
                            className: `pms-align`,
                            children: [`· `, e.competency]
                        })]
                    })]
                }, t)), (0, W.jsx)(si, {
                    pending: i.peer_pending
                })]
            }), (0, W.jsx)(Y, {
                title: `Given`,
                aside: (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    onClick: () => l({ ...Dc
                    }),
                    children: `＋ Give`
                }),
                children: i.given.map((e, t) => (0, W.jsxs)(`div`, {
                    className: `pms-tl-card`,
                    style: {
                        marginBottom: 8
                    },
                    children: [(0, W.jsxs)(`div`, {
                        className: `pms-tl-head`,
                        children: [`→ `, e.to, ` `, (0, W.jsx)(q, {
                            cls: e.type === `Praise` ? `cp` : `cl`,
                            children: e.type
                        }), (0, W.jsx)(`span`, {
                            className: `pms-tl-when`,
                            children: e.when
                        })]
                    }), (0, W.jsxs)(`div`, {
                        className: `pms-tl-body`,
                        children: [e.msg, ` `, (0, W.jsxs)(`span`, {
                            className: `pms-align`,
                            children: [`· `, e.competency]
                        })]
                    })]
                }, t))
            })]
        }), (0, W.jsx)(La, {
            panel: `manager`,
            incoming: i.requests.incoming,
            outgoing: i.requests.outgoing,
            onRespond: v,
            onRequest: () => d(!0)
        }), (0, W.jsxs)(`div`, {
            className: `pms-grid pms-g2`,
            style: {
                marginTop: 14
            },
            children: [(0, W.jsx)(no, {
                items: [...i.received, ...i.given],
                caption: `you · this cycle`
            }), (0, W.jsx)(to, {
                panel: `manager`,
                canSeeTeam: !0,
                onRecognise: () => l({ ...Dc,
                    type: `Praise`
                })
            })]
        }), (0, W.jsx)(T, {
            open: c !== null,
            onOpenChange: e => !e && l(null),
            icon: `💬`,
            title: `Give feedback`,
            subtitle: `Praise or constructive, tied to a competency.`,
            size: `wide`,
            footer: (0, W.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    justifyContent: `flex-end`
                },
                children: [(0, W.jsx)(`button`, {
                    className: `btn bs bsm`,
                    onClick: () => l(null),
                    children: `Cancel`
                }), (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    disabled: s.isPending || !c ? .msg.trim() || !c ? .to || y,
                    onClick: b,
                    children: s.isPending ? `Sharing…` : `Share feedback`
                })]
            }),
            children: c ? (0, W.jsxs)(`div`, {
                className: `pms-portal`,
                children: [(0, W.jsx)(`label`, {
                    className: `p2-set-lbl`,
                    htmlFor: `pmsgf-to-manager`,
                    children: `Recipient`
                }), (0, W.jsx)(za, {
                    id: `pmsgf-to-manager`,
                    testIdPrefix: `recipient`,
                    value: c.to,
                    excludeId: n,
                    locked: c.request_id !== void 0,
                    onChange: e => l({ ...c,
                        to: e
                    })
                }), y ? (0, W.jsx)(`div`, {
                    className: `pms-kpi-sub`,
                    role: `alert`,
                    style: {
                        color: `var(--warning)`
                    },
                    children: `You can’t give feedback to yourself.`
                }) : null, (0, W.jsxs)(`div`, {
                    className: `pms-grid pms-g2`,
                    style: {
                        marginTop: 12
                    },
                    children: [(0, W.jsxs)(`div`, {
                        children: [(0, W.jsx)(`label`, {
                            className: `p2-set-lbl`,
                            children: `Type`
                        }), (0, W.jsxs)(`select`, {
                            className: `form-input`,
                            style: {
                                width: `100%`
                            },
                            value: c.type,
                            onChange: e => l({ ...c,
                                type: e.target.value
                            }),
                            children: [(0, W.jsx)(`option`, {
                                value: `Praise`,
                                children: `Praise`
                            }), (0, W.jsx)(`option`, {
                                value: `Constructive`,
                                children: `Constructive`
                            })]
                        })]
                    }), (0, W.jsxs)(`div`, {
                        children: [(0, W.jsx)(`label`, {
                            className: `p2-set-lbl`,
                            children: `Competency`
                        }), (0, W.jsx)(`input`, {
                            className: `form-input`,
                            style: {
                                width: `100%`
                            },
                            maxLength: 128,
                            value: c.competency,
                            onChange: e => l({ ...c,
                                competency: e.target.value
                            })
                        })]
                    })]
                }), (0, W.jsx)(`label`, {
                    className: `p2-set-lbl`,
                    style: {
                        marginTop: 12
                    },
                    children: `Message`
                }), (0, W.jsx)(`textarea`, {
                    className: `form-input`,
                    rows: 4,
                    style: {
                        width: `100%`
                    },
                    value: c.msg,
                    onChange: e => l({ ...c,
                        msg: e.target.value
                    })
                })]
            }) : null
        }), (0, W.jsx)(Ba, {
            open: u,
            onOpenChange: d,
            about: p,
            cycleId: r
        })]
    })
}

function Ac({
    shell: e,
    openScheduleSeq: t = 0
}) {
    let n = e.employee.id,
        {
            data: r
        } = oo(n, e.active_cycle ? .id ? ? 0),
        {
            fail: i,
            done: a
        } = $(),
        o = so(),
        s = co(),
        [c, l] = (0, U.useState)(null),
        {
            data: u
        } = ho(),
        d = u ? ? [],
        f = () => ({
            with_name: ``,
            when: ``,
            agenda: ``,
            counterpart_employee_id: void 0
        }),
        p = e => d.find(t => t.employee_id === e) ? .name ? ? ``,
        m = !!c && (c.linked || c.counterpart_employee_id !== void 0 || !!c.with_name.trim()),
        h = uo(),
        [g, _] = (0, U.useState)(null),
        [v, y] = (0, U.useState)(null),
        b = lo(),
        [x, S] = (0, U.useState)(null),
        C = (0, U.useRef)(0);
    if ((0, U.useEffect)(() => {
            t > C.current && (C.current = t, l(f()))
        }, [t]), !r) return null;
    let w = () => {
        if (!c) return;
        if (c.id !== void 0) {
            h.mutate({
                id: c.id,
                ...c.linked ? {} : {
                    with_name: c.with_name.trim()
                },
                when: c.when.trim(),
                agenda: c.agenda.split(`
`).map(e => e.trim()).filter(Boolean)
            }, {
                onSuccess: () => {
                    l(null), a(`1:1 updated`, `With ${c.with_name.trim()}.`)
                },
                onError: i
            });
            return
        }
        let e = c.agenda.split(`
`).map(e => e.trim()).filter(Boolean),
            t = c.counterpart_employee_id === void 0 ? c.with_name : p(c.counterpart_employee_id);
        o.mutate(c.counterpart_employee_id === void 0 ? {
            subject_id: n,
            with_name: c.with_name,
            when: c.when,
            agenda: e
        } : {
            counterpart_employee_id: c.counterpart_employee_id,
            when: c.when,
            agenda: e
        }, {
            onSuccess: () => {
                l(null), a(`1:1 scheduled`, `With ${t}.`)
            },
            onError: i
        })
    };
    return (0, W.jsxs)(W.Fragment, {
        children: [(0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                marginBottom: 12,
                alignItems: `center`
            },
            children: [(0, W.jsx)(`div`, {
                className: `pms-sec-h`,
                style: {
                    margin: 0
                },
                children: `1:1 cadence`
            }), (0, W.jsx)(`span`, {
                style: {
                    marginLeft: `auto`
                },
                children: (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    onClick: () => l(f()),
                    children: `🗓 Schedule 1:1`
                })
            })]
        }), (0, W.jsxs)(`div`, {
            className: `pms-grid pms-g2`,
            children: [(0, W.jsx)(`div`, {
                children: r.upcoming.length ? r.upcoming.map((e, t) => (0, W.jsxs)(Y, {
                    style: {
                        marginBottom: 12
                    },
                    children: [(0, W.jsxs)(`div`, {
                        className: `p2-card-title`,
                        children: [e.with, ` `, (0, W.jsx)(`span`, {
                            style: {
                                marginLeft: `auto`
                            },
                            children: (0, W.jsx)(q, {
                                children: e.when
                            })
                        })]
                    }), (0, W.jsx)(`div`, {
                        className: `pms-sec-h`,
                        children: `Shared agenda`
                    }), e.agenda.map((e, t) => (0, W.jsxs)(`div`, {
                        className: `pms-ev-item`,
                        children: [`• `, e]
                    }, t)), (0, W.jsxs)(`div`, {
                        style: {
                            marginTop: 10
                        },
                        children: [(0, W.jsx)(`button`, {
                            className: `btn bp bsm`,
                            disabled: e.id === void 0,
                            style: e.id === void 0 ? {
                                opacity: .55,
                                cursor: `not-allowed`
                            } : void 0,
                            title: e.id === void 0 ? `This 1:1 has no id yet, so it cannot be completed.` : void 0,
                            onClick: () => e.id !== void 0 && y({
                                id: e.id,
                                with: e.with,
                                notes: ``
                            }),
                            children: `Complete & log`
                        }), ` `, (0, W.jsx)(`button`, {
                            className: `btn bs bsm`,
                            disabled: e.id === void 0,
                            style: e.id === void 0 ? {
                                opacity: .55,
                                cursor: `not-allowed`
                            } : void 0,
                            onClick: () => e.id !== void 0 && S({
                                id: e.id,
                                with: e.with,
                                text: ``
                            }),
                            children: `＋ Talking point`
                        }), e.id === void 0 ? null : (0, W.jsxs)(W.Fragment, {
                            children: [` `, (0, W.jsx)(`button`, {
                                className: `btn bs bsm`,
                                onClick: () => e.id !== void 0 && l({
                                    id: e.id,
                                    with_name: e.with,
                                    when: e.when,
                                    agenda: e.agenda.join(`
`),
                                    linked: e.counterpart_employee_id !== null && e.counterpart_employee_id !== void 0
                                }),
                                children: `✎ Edit / reschedule`
                            }), ` `, (0, W.jsx)(`button`, {
                                className: `btn bs bsm`,
                                onClick: () => e.id !== void 0 && _({
                                    id: e.id,
                                    with: e.with,
                                    when: e.when,
                                    mode: `cancel`
                                }),
                                children: `Cancel 1:1`
                            }), ` `, (0, W.jsx)(`button`, {
                                className: `btn bs bsm`,
                                "aria-label": `Delete 1:1 with ${e.with}`,
                                onClick: () => e.id !== void 0 && _({
                                    id: e.id,
                                    with: e.with,
                                    when: e.when,
                                    mode: `delete`
                                }),
                                children: `🗑`
                            })]
                        })]
                    })]
                }, t)) : (0, W.jsx)(Y, {
                    children: (0, W.jsx)(`div`, {
                        className: `pms-muted`,
                        children: `No upcoming 1:1 — schedule one above.`
                    })
                })
            }), (0, W.jsxs)(Y, {
                title: `History`,
                children: [r.history.map((e, t) => (0, W.jsxs)(`div`, {
                    className: `pms-tl-card`,
                    style: {
                        marginBottom: 8
                    },
                    children: [(0, W.jsxs)(`div`, {
                        className: `pms-tl-head`,
                        children: [e.with, e.status === `cancelled` ? (0, W.jsxs)(W.Fragment, {
                            children: [` `, (0, W.jsx)(q, {
                                cls: `cl`,
                                children: `Cancelled`
                            })]
                        }) : null, (0, W.jsx)(`span`, {
                            className: `pms-tl-when`,
                            children: e.when
                        })]
                    }), (0, W.jsx)(`div`, {
                        className: `pms-tl-body`,
                        children: e.status === `cancelled` ? e.agenda.length ? `Agenda: ${e.agenda.join(`, `)}` : `` : e.notes
                    })]
                }, t)), (0, W.jsx)(`div`, {
                    className: `pms-kpi-sub`,
                    style: {
                        marginTop: 6
                    },
                    children: `Completed 1:1 notes become evidence.`
                })]
            })]
        }), (0, W.jsx)(T, {
            open: c !== null,
            onOpenChange: e => !e && l(null),
            icon: `🗓`,
            title: c ? .id === void 0 ? `Schedule 1:1` : `Edit 1:1`,
            subtitle: c ? .id === void 0 ? `Set the counterpart, time, and a shared agenda (one item per line).` : `Reschedule or edit this 1:1 — the same meeting, updated in place.`,
            size: `narrow`,
            footer: (0, W.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    justifyContent: `flex-end`
                },
                children: [(0, W.jsx)(`button`, {
                    className: `btn bs bsm`,
                    onClick: () => l(null),
                    children: `Cancel`
                }), c ? .id === void 0 ? (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    disabled: o.isPending || !m,
                    onClick: w,
                    children: o.isPending ? `Scheduling…` : `Schedule`
                }) : (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    disabled: h.isPending || !m,
                    onClick: w,
                    children: h.isPending ? `Saving…` : `Save changes`
                })]
            }),
            children: c ? (0, W.jsxs)(W.Fragment, {
                children: [(0, W.jsx)(`label`, {
                    className: `p2-set-lbl`,
                    htmlFor: `pms-oo-with`,
                    children: `With`
                }), c.id === void 0 && d.length ? (0, W.jsxs)(`select`, {
                    id: `pms-oo-with`,
                    className: `form-input`,
                    style: {
                        width: `100%`,
                        marginBottom: 12
                    },
                    value: c.counterpart_employee_id ? ? ``,
                    onChange: e => l({ ...c,
                        counterpart_employee_id: e.target.value ? Number(e.target.value) : void 0
                    }),
                    children: [(0, W.jsx)(`option`, {
                        value: ``,
                        children: `Choose who…`
                    }), d.map(e => (0, W.jsxs)(`option`, {
                        value: e.employee_id,
                        children: [e.name, ` · `, e.relation === `manager` ? `your manager` : `your report`]
                    }, e.employee_id))]
                }) : (0, W.jsx)(`input`, {
                    id: `pms-oo-with`,
                    className: `form-input`,
                    style: {
                        width: `100%`,
                        marginBottom: 12
                    },
                    maxLength: 255,
                    value: c.with_name,
                    readOnly: c.linked,
                    onChange: e => l({ ...c,
                        with_name: e.target.value
                    })
                }), (0, W.jsx)(`label`, {
                    className: `p2-set-lbl`,
                    htmlFor: `pms-oo-when`,
                    children: `When`
                }), (0, W.jsx)(`input`, {
                    id: `pms-oo-when`,
                    className: `form-input`,
                    style: {
                        width: `100%`,
                        marginBottom: 12
                    },
                    maxLength: 64,
                    placeholder: `e.g. Tue · 11:00 AM`,
                    value: c.when,
                    onChange: e => l({ ...c,
                        when: e.target.value
                    })
                }), (0, W.jsx)(`label`, {
                    className: `p2-set-lbl`,
                    htmlFor: `pms-oo-agenda`,
                    children: `Agenda (one per line)`
                }), (0, W.jsx)(`textarea`, {
                    id: `pms-oo-agenda`,
                    className: `form-input`,
                    rows: 4,
                    style: {
                        width: `100%`
                    },
                    value: c.agenda,
                    onChange: e => l({ ...c,
                        agenda: e.target.value
                    })
                })]
            }) : null
        }), (0, W.jsx)(mo, {
            drop: g,
            onClose: () => _(null)
        }), (0, W.jsx)(T, {
            open: x !== null,
            onOpenChange: e => !e && S(null),
            icon: `💬`,
            title: `Add talking point`,
            subtitle: x ? `Added to the shared agenda of your 1:1 with ${x.with}.` : ``,
            size: `narrow`,
            footer: (0, W.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    justifyContent: `flex-end`
                },
                children: [(0, W.jsx)(`button`, {
                    className: `btn bs bsm`,
                    onClick: () => S(null),
                    children: `Cancel`
                }), (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    disabled: b.isPending || !x ? .text.trim(),
                    onClick: () => {
                        !x || !x.text.trim() || b.mutate({
                            id: x.id,
                            text: x.text.trim()
                        }, {
                            onSuccess: () => {
                                S(null), a(`Talking point added`, `On the agenda with ${x.with}.`)
                            },
                            onError: i
                        })
                    },
                    children: b.isPending ? `Adding…` : `Add`
                })]
            }),
            children: x ? (0, W.jsxs)(W.Fragment, {
                children: [(0, W.jsx)(`label`, {
                    className: `p2-set-lbl`,
                    htmlFor: `pms-oo-point`,
                    children: `Talking point`
                }), (0, W.jsx)(`input`, {
                    id: `pms-oo-point`,
                    className: `form-input`,
                    style: {
                        width: `100%`
                    },
                    maxLength: 500,
                    value: x.text,
                    onChange: e => S({ ...x,
                        text: e.target.value
                    })
                })]
            }) : null
        }), (0, W.jsx)(T, {
            open: v !== null,
            onOpenChange: e => !e && y(null),
            icon: `✅`,
            title: `Complete & log 1:1`,
            subtitle: v ? v.with : ``,
            size: `narrow`,
            footer: (0, W.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    justifyContent: `flex-end`
                },
                children: [(0, W.jsx)(`button`, {
                    className: `btn bs bsm`,
                    onClick: () => y(null),
                    children: `Cancel`
                }), (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    disabled: s.isPending,
                    onClick: () => {
                        v && s.mutate({
                            id: v.id,
                            notes: v.notes
                        }, {
                            onSuccess: () => {
                                y(null), a(`1:1 completed`, `Notes logged.`)
                            },
                            onError: i
                        })
                    },
                    children: s.isPending ? `Saving…` : `Complete & log`
                })]
            }),
            children: v ? (0, W.jsxs)(W.Fragment, {
                children: [(0, W.jsx)(`label`, {
                    className: `p2-set-lbl`,
                    children: `Notes`
                }), (0, W.jsx)(`textarea`, {
                    className: `form-input`,
                    rows: 5,
                    style: {
                        width: `100%`
                    },
                    value: v.notes,
                    onChange: e => y({ ...v,
                        notes: e.target.value
                    })
                })]
            }) : null
        })]
    })
}

function jc({
    pip: e,
    index: t
}) {
    let n = jo(),
        {
            fail: r,
            done: i
        } = $(),
        a = e.goals[t];
    if (!a) return null;
    let o = o => {
        if (o === a.status) return;
        let s = e.goals.map((e, n) => n === t ? { ...e,
            status: o
        } : e);
        n.mutate({
            id: e.id,
            goals: s
        }, {
            onSuccess: () => i(`Goal updated`, `${a.text} · ${No[o]}`),
            onError: r
        })
    };
    return (0, W.jsx)(`select`, {
        className: `form-input`,
        "aria-label": `Status of goal: ${a.text}`,
        style: {
            width: `auto`,
            padding: `2px 6px`
        },
        value: a.status,
        disabled: n.isPending,
        onChange: e => o(e.target.value),
        children: Object.keys(No).map(e => (0, W.jsx)(`option`, {
            value: e,
            children: No[e]
        }, e))
    })
}

function Mc({
    pip: e,
    onClose: t
}) {
    let n = jo(),
        {
            fail: r,
            done: i
        } = $(),
        [a, o] = (0, U.useState)(e.start_date),
        [s, c] = (0, U.useState)(e.end_date),
        [l, u] = (0, U.useState)(e.goals.map(e => ({
            text: e.text,
            criteria: e.criteria ? ? ``,
            due: e.due,
            status: e.status
        }))),
        d = Io({
            start_date: a,
            end_date: s,
            goals: l
        }),
        f = (e, t) => u(l.map((n, r) => r === e ? { ...n,
            ...t
        } : n));
    return (0, W.jsx)(T, {
        open: !0,
        onOpenChange: e => !e && t(),
        icon: `✎`,
        title: `Edit growth plan`,
        subtitle: `${e.subject_name} — correct or extend the dates and goals. Every change is audited.`,
        size: `wide`,
        footer: (0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                justifyContent: `flex-end`,
                alignItems: `center`
            },
            children: [d ? (0, W.jsx)(`span`, {
                className: `pms-kpi-sub`,
                style: {
                    marginRight: `auto`
                },
                children: d
            }) : null, (0, W.jsx)(`button`, {
                className: `btn bs bsm`,
                onClick: t,
                children: `Cancel`
            }), (0, W.jsx)(`button`, {
                className: `btn bp bsm`,
                disabled: n.isPending || d !== null,
                onClick: () => {
                    d || n.mutate({
                        id: e.id,
                        start_date: a,
                        end_date: s,
                        goals: l.map(e => ({
                            text: e.text.trim(),
                            due: e.due,
                            status: e.status,
                            ...e.criteria.trim() ? {
                                criteria: e.criteria.trim()
                            } : {}
                        }))
                    }, {
                        onSuccess: () => {
                            t(), i(`Growth plan updated`, e.subject_name)
                        },
                        onError: r
                    })
                },
                children: n.isPending ? `Saving…` : `Save changes`
            })]
        }),
        children: (0, W.jsxs)(`div`, {
            className: `pms-portal`,
            children: [(0, W.jsxs)(`div`, {
                className: `pms-grid pms-g2`,
                children: [(0, W.jsxs)(`div`, {
                    children: [(0, W.jsx)(`label`, {
                        className: `p2-set-lbl`,
                        htmlFor: `pms-pip-edit-start`,
                        children: `Start date`
                    }), (0, W.jsx)(`input`, {
                        id: `pms-pip-edit-start`,
                        className: `form-input`,
                        type: `date`,
                        style: {
                            width: `100%`
                        },
                        value: a,
                        onChange: e => o(e.target.value)
                    })]
                }), (0, W.jsxs)(`div`, {
                    children: [(0, W.jsx)(`label`, {
                        className: `p2-set-lbl`,
                        htmlFor: `pms-pip-edit-end`,
                        children: `End date`
                    }), (0, W.jsx)(`input`, {
                        id: `pms-pip-edit-end`,
                        className: `form-input`,
                        type: `date`,
                        style: {
                            width: `100%`
                        },
                        min: a || void 0,
                        value: s,
                        onChange: e => c(e.target.value)
                    })]
                })]
            }), (0, W.jsx)(`div`, {
                className: `pms-sec-h`,
                style: {
                    marginTop: 14
                },
                children: `Improvement goals`
            }), l.map((e, t) => (0, W.jsxs)(`div`, {
                className: `pms-grid pms-g2`,
                style: {
                    marginBottom: 8,
                    alignItems: `end`
                },
                children: [(0, W.jsxs)(`div`, {
                    children: [(0, W.jsxs)(`label`, {
                        className: `p2-set-lbl`,
                        htmlFor: `pms-pip-goal-${t}`,
                        children: [`Goal `, t + 1]
                    }), (0, W.jsx)(`input`, {
                        id: `pms-pip-goal-${t}`,
                        className: `form-input`,
                        style: {
                            width: `100%`
                        },
                        value: e.text,
                        onChange: e => f(t, {
                            text: e.target.value
                        })
                    })]
                }), (0, W.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 8,
                        alignItems: `end`
                    },
                    children: [(0, W.jsxs)(`div`, {
                        style: {
                            flex: 1
                        },
                        children: [(0, W.jsx)(`label`, {
                            className: `p2-set-lbl`,
                            htmlFor: `pms-pip-criteria-${t}`,
                            children: `Success criteria`
                        }), (0, W.jsx)(`input`, {
                            id: `pms-pip-criteria-${t}`,
                            className: `form-input`,
                            style: {
                                width: `100%`
                            },
                            value: e.criteria,
                            onChange: e => f(t, {
                                criteria: e.target.value
                            })
                        })]
                    }), (0, W.jsx)(`button`, {
                        className: `btn bs bsm`,
                        "aria-label": `Remove goal ${t+1}`,
                        disabled: l.length === 1,
                        onClick: () => u(l.filter((e, n) => n !== t)),
                        children: `✕`
                    })]
                })]
            }, t)), (0, W.jsx)(`button`, {
                className: `btn bs bsm`,
                onClick: () => u([...l, {
                    text: ``,
                    criteria: ``,
                    due: s,
                    status: `open`
                }]),
                children: `＋ Add goal`
            })]
        })
    })
}

function Nc({
    pip: e,
    onClose: t
}) {
    let n = Mo(),
        {
            fail: r,
            done: i
        } = $(),
        [a, o] = (0, U.useState)(``);
    return (0, W.jsx)(T, {
        open: !0,
        onOpenChange: e => !e && t(),
        icon: `↩`,
        title: `Withdraw growth plan`,
        subtitle: e.subject_name,
        size: `narrow`,
        footer: (0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                justifyContent: `flex-end`
            },
            children: [(0, W.jsx)(`button`, {
                className: `btn bs bsm`,
                onClick: t,
                children: `Cancel`
            }), (0, W.jsx)(`button`, {
                className: `btn bp bsm`,
                disabled: n.isPending || !a.trim(),
                onClick: () => {
                    a.trim() && n.mutate({
                        id: e.id,
                        reason: a.trim()
                    }, {
                        onSuccess: () => {
                            t(), i(`Growth plan withdrawn`, e.subject_name)
                        },
                        onError: r
                    })
                },
                children: n.isPending ? `Withdrawing…` : `Withdraw plan`
            })]
        }),
        children: (0, W.jsxs)(`div`, {
            className: `pms-portal`,
            children: [(0, W.jsx)(`div`, {
                className: `pms-muted`,
                style: {
                    marginBottom: 10
                },
                children: `Withdrawing ends the plan without recording an outcome against the employee — for a plan opened by mistake or no longer needed. It cannot be undone.`
            }), (0, W.jsx)(`label`, {
                className: `p2-set-lbl`,
                htmlFor: `pms-pip-withdraw-reason`,
                children: `Reason`
            }), (0, W.jsx)(`textarea`, {
                id: `pms-pip-withdraw-reason`,
                className: `form-input`,
                rows: 3,
                style: {
                    width: `100%`
                },
                maxLength: 500,
                value: a,
                onChange: e => o(e.target.value)
            })]
        })
    })
}

function Pc({
    pip: e
}) {
    return (0, W.jsxs)(W.Fragment, {
        children: [(0, W.jsx)(`div`, {
            className: `pms-sec-h`,
            style: {
                marginTop: 10
            },
            children: `Checkpoints`
        }), e.checkpoints.length ? e.checkpoints.map(e => (0, W.jsxs)(`div`, {
            className: `pms-ev-item`,
            children: [(0, W.jsx)(`b`, {
                children: e.d
            }), (0, W.jsx)(`span`, {
                className: `pms-kpi-sub`,
                style: {
                    marginLeft: 8
                },
                children: e.note
            }), e.confidential ? (0, W.jsx)(`span`, {
                style: {
                    marginLeft: `auto`
                },
                title: `HR and the author only`,
                children: (0, W.jsx)(q, {
                    cls: `ca`,
                    children: `🔒 Confidential`
                })
            }) : null]
        }, e.id)) : (0, W.jsx)(`div`, {
            className: `pms-kpi-sub`,
            children: `No checkpoints logged yet.`
        })]
    })
}

function Fc({
    pip: e,
    onClose: t
}) {
    let n = ko(),
        {
            fail: r,
            done: i
        } = $(),
        [a, o] = (0, U.useState)(``),
        [s, c] = (0, U.useState)(!1),
        l = () => {
            o(``), c(!1), t()
        };
    return (0, W.jsx)(T, {
        open: e !== null,
        onOpenChange: e => {
            e || l()
        },
        icon: `📍`,
        title: `Add checkpoint`,
        subtitle: `Log a progress observation to the growth plan.`,
        size: `narrow`,
        footer: (0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                justifyContent: `flex-end`
            },
            children: [(0, W.jsx)(`button`, {
                className: `btn bs bsm`,
                onClick: l,
                children: `Cancel`
            }), (0, W.jsx)(`button`, {
                className: `btn bp bsm`,
                disabled: n.isPending || !a.trim(),
                onClick: () => {
                    !e || !a.trim() || n.mutate({
                        id: e.id,
                        note: a.trim(),
                        confidential: s
                    }, {
                        onSuccess: () => {
                            l(), i(`Checkpoint added`, e.subject_name)
                        },
                        onError: r
                    })
                },
                children: `Add`
            })]
        }),
        children: (0, W.jsxs)(`div`, {
            className: `pms-portal`,
            children: [(0, W.jsx)(`label`, {
                className: `p2-set-lbl`,
                htmlFor: `pms-pip-checkpoint-note`,
                children: `Note`
            }), (0, W.jsx)(`textarea`, {
                id: `pms-pip-checkpoint-note`,
                className: `form-input`,
                rows: 3,
                style: {
                    width: `100%`
                },
                placeholder: `Progress observed…`,
                value: a,
                onChange: e => o(e.target.value)
            }), (0, W.jsxs)(`label`, {
                className: `pms-kpi-sub`,
                style: {
                    display: `flex`,
                    gap: 6,
                    alignItems: `center`,
                    marginTop: 8
                },
                children: [(0, W.jsx)(`input`, {
                    type: `checkbox`,
                    checked: s,
                    onChange: e => c(e.target.checked)
                }), `🔒 Confidential — HR and you only (the employee never sees checkpoints; this also hides it from other managers)`]
            })]
        })
    })
}
var Ic = {
        open: {
            label: `In progress`,
            cls: `cl`
        },
        met: {
            label: `Met`,
            cls: `cp`
        },
        missed: {
            label: `At risk`,
            cls: `ca`
        }
    },
    Lc = {
        subject_id: ``,
        start_date: ``,
        end_date: ``,
        goals: ``
    };

function Rc(e) {
    return e.status === `closed_met` ? (0, W.jsx)(q, {
        cls: `cp`,
        children: `Closed · met`
    }) : e.status === `closed_missed` ? (0, W.jsx)(q, {
        cls: `ca`,
        children: `Closed · missed`
    }) : e.status === `withdrawn` ? (0, W.jsx)(q, {
        cls: `cl`,
        children: `Withdrawn`
    }) : Fo(e) ? (0, W.jsx)(q, {
        cls: `ca`,
        children: `At risk`
    }) : (0, W.jsx)(q, {
        cls: `cp`,
        children: `On track`
    })
}
var zc = e => e.employee.resolved === !1 ? void 0 : e.employee.id;

function Bc({
    viewerId: e,
    cycleId: t,
    readCycleId: n
} = {}) {
    let {
        fail: r,
        done: i
    } = $(), {
        data: a,
        isError: o,
        error: s,
        refetch: c
    } = To(n), l = Do(t), u = Ao(), [d, f] = (0, U.useState)(null), [p, m] = (0, U.useState)(null), [h, g] = (0, U.useState)(null), [_, v] = (0, U.useState)(null), [y, b] = (0, U.useState)(null);
    if (o && !a) return (0, W.jsx)(Ve, {
        what: `growth plans`,
        error: s,
        onRetry: () => void c()
    });
    if (!a) return null;
    let x = a.pips.filter(e => e.status === `active`),
        S = x.filter(e => Fo(e)).length,
        C = a.pips.filter(e => e.status === `closed_met` || e.status === `closed_missed`),
        w = C.filter(e => e.status === `closed_met`).length,
        E = () => {
            d && l.mutate({
                subject_id: Number(d.subject_id),
                start_date: d.start_date,
                end_date: d.end_date,
                goals: d.goals.split(`
`).map(e => e.trim()).filter(Boolean).map(e => ({
                    text: e,
                    due: d.end_date,
                    status: `open`
                }))
            }, {
                onSuccess: e => {
                    f(null), i(`Growth plan created`, e.subject_name)
                },
                onError: r
            })
        },
        D = e => {
            p && u.mutate({
                id: p.id,
                outcome: e
            }, {
                onSuccess: () => {
                    m(null), i(`Outcome recorded`, `${p.name} · ${e}`)
                },
                onError: r
            })
        };
    return (0, W.jsxs)(W.Fragment, {
        children: [(0, W.jsxs)(`div`, {
            className: `pms-kpis`,
            children: [(0, W.jsx)(J, {
                label: (0, W.jsx)(W.Fragment, {
                    children: `📋 Active plans`
                }),
                value: x.length,
                sub: `in progress`,
                valColor: `var(--accent)`
            }), (0, W.jsx)(J, {
                label: (0, W.jsx)(W.Fragment, {
                    children: `✅ On track`
                }),
                value: x.length - S,
                sub: `improving`,
                cls: `k-green`,
                valColor: `var(--success)`
            }), (0, W.jsx)(J, {
                label: (0, W.jsx)(W.Fragment, {
                    children: `⚠ At risk`
                }),
                value: S,
                sub: `need attention`,
                cls: `k-orange`,
                valColor: `var(--warning)`
            }), (0, W.jsx)(J, {
                label: (0, W.jsx)(W.Fragment, {
                    children: `🎓 Closed (90d)`
                }),
                value: C.length,
                sub: `${w} successful`,
                cls: `k-blue`,
                valColor: `var(--info)`
            })]
        }), (0, W.jsxs)(`div`, {
            className: `pms-ai`,
            style: {
                marginBottom: 14
            },
            children: [(0, W.jsx)(`span`, {
                className: `pms-ai-badge`,
                children: `Confidential`
            }), (0, W.jsx)(`div`, {
                className: `pms-muted`,
                children: `PIPs are private to employee, manager & HR. Framed as structured support with measurable success criteria. Every change is audited.`
            })]
        }), (0, W.jsx)(`div`, {
            style: {
                display: `flex`,
                marginBottom: 10
            },
            children: (0, W.jsx)(`span`, {
                style: {
                    marginLeft: `auto`
                },
                children: (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    onClick: () => f({ ...Lc
                    }),
                    children: `＋ Create plan`
                })
            })
        }), a.pips.map(t => (0, W.jsxs)(Y, {
            title: (0, W.jsxs)(W.Fragment, {
                children: [t.subject_name, ` `, (0, W.jsxs)(`span`, {
                    className: `pms-kpi-sub`,
                    style: {
                        fontWeight: 500
                    },
                    children: [`· mgr `, t.manager_name]
                })]
            }),
            aside: Rc(t),
            style: {
                marginBottom: 12
            },
            children: [(0, W.jsxs)(`div`, {
                className: `pms-kpi-sub`,
                style: {
                    marginBottom: 10
                },
                children: [t.start_date, ` → `, t.end_date]
            }), (0, W.jsx)(`div`, {
                className: `pms-sec-h`,
                children: `Improvement goals`
            }), t.goals.map((n, r) => {
                let i = Ic[n.status],
                    a = t.status === `active` && !(e !== void 0 && t.subject_id === e);
                return (0, W.jsxs)(`div`, {
                    className: `pms-ev-item`,
                    children: [(0, W.jsxs)(`div`, {
                        children: [(0, W.jsx)(`b`, {
                            children: n.text
                        }), (0, W.jsx)(`div`, {
                            className: `pms-kpi-sub`,
                            children: n.criteria ? `Success: ${n.criteria}` : `Due: ${n.due||`—`}`
                        })]
                    }), (0, W.jsx)(`span`, {
                        style: {
                            marginLeft: `auto`
                        },
                        children: a ? (0, W.jsx)(jc, {
                            pip: t,
                            index: r
                        }) : (0, W.jsx)(q, {
                            cls: i.cls,
                            children: i.label
                        })
                    })]
                }, r)
            }), e !== void 0 && t.subject_id === e ? (0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                style: {
                    marginTop: 10
                },
                children: `This is your own plan — your manager or another HR admin runs its checkpoints and outcome.`
            }) : (0, W.jsxs)(W.Fragment, {
                children: [(0, W.jsx)(Pc, {
                    pip: t
                }), t.status === `active` ? (0, W.jsxs)(`div`, {
                    style: {
                        marginTop: 12,
                        display: `flex`,
                        gap: 8
                    },
                    children: [(0, W.jsx)(`button`, {
                        className: `btn bs bsm`,
                        onClick: () => g(t),
                        children: `＋ Checkpoint`
                    }), (0, W.jsx)(`button`, {
                        className: `btn bs bsm`,
                        onClick: () => v(t),
                        children: `✎ Edit / extend`
                    }), (0, W.jsx)(`button`, {
                        className: `btn bs bsm`,
                        onClick: () => b(t),
                        children: `Withdraw`
                    }), (0, W.jsx)(`button`, {
                        className: `btn bp bsm`,
                        onClick: () => m({
                            id: t.id,
                            name: t.subject_name
                        }),
                        children: `Record outcome`
                    })]
                }) : null]
            })]
        }, t.id)), a.pips.length === 0 ? (0, W.jsx)(Y, {
            title: `Growth plans`,
            children: (0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                children: `No growth plans yet — create one for structured, supportive improvement.`
            })
        }) : null, (0, W.jsx)(T, {
            open: d !== null,
            onOpenChange: e => !e && f(null),
            icon: `🌱`,
            title: `Create growth plan`,
            subtitle: `Framed as structured support. Confidential to employee, manager & HR.`,
            size: `wide`,
            footer: (0, W.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    justifyContent: `flex-end`
                },
                children: [(0, W.jsx)(`button`, {
                    className: `btn bs bsm`,
                    onClick: () => f(null),
                    children: `Cancel`
                }), (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    disabled: l.isPending || !d || Eo(d) !== null,
                    onClick: E,
                    children: l.isPending ? `Creating…` : `Create plan`
                })]
            }),
            children: d ? (0, W.jsxs)(`div`, {
                className: `pms-portal`,
                children: [(0, W.jsx)(`div`, {
                    className: `pms-grid pms-g2`,
                    children: (0, W.jsxs)(`div`, {
                        children: [(0, W.jsx)(`label`, {
                            className: `p2-set-lbl`,
                            children: `Employee ID`
                        }), (0, W.jsx)(`input`, {
                            className: `form-input`,
                            type: `number`,
                            style: {
                                width: `100%`
                            },
                            value: d.subject_id,
                            onChange: e => f({ ...d,
                                subject_id: e.target.value
                            })
                        })]
                    })
                }), (0, W.jsx)(`div`, {
                    className: `pms-kpi-sub`,
                    style: {
                        marginTop: 8
                    },
                    children: `Managed by the employee's reporting manager.`
                }), (0, W.jsxs)(`div`, {
                    className: `pms-grid pms-g2`,
                    style: {
                        marginTop: 12
                    },
                    children: [(0, W.jsxs)(`div`, {
                        children: [(0, W.jsx)(`label`, {
                            className: `p2-set-lbl`,
                            children: `Start date`
                        }), (0, W.jsx)(`input`, {
                            className: `form-input`,
                            type: `date`,
                            style: {
                                width: `100%`
                            },
                            value: d.start_date,
                            onChange: e => f({ ...d,
                                start_date: e.target.value
                            })
                        })]
                    }), (0, W.jsxs)(`div`, {
                        children: [(0, W.jsx)(`label`, {
                            className: `p2-set-lbl`,
                            children: `End date`
                        }), (0, W.jsx)(`input`, {
                            className: `form-input`,
                            type: `date`,
                            style: {
                                width: `100%`
                            },
                            min: d.start_date || void 0,
                            value: d.end_date,
                            onChange: e => f({ ...d,
                                end_date: e.target.value
                            })
                        })]
                    })]
                }), (0, W.jsx)(`label`, {
                    className: `p2-set-lbl`,
                    style: {
                        marginTop: 12
                    },
                    children: `Improvement goals (one per line)`
                }), (0, W.jsx)(`textarea`, {
                    className: `form-input`,
                    rows: 4,
                    style: {
                        width: `100%`
                    },
                    value: d.goals,
                    onChange: e => f({ ...d,
                        goals: e.target.value
                    })
                })]
            }) : null
        }), (0, W.jsx)(T, {
            open: p !== null,
            onOpenChange: e => !e && m(null),
            icon: `🏁`,
            title: `Record outcome`,
            subtitle: p ? p.name : ``,
            size: `narrow`,
            footer: (0, W.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    justifyContent: `flex-end`
                },
                children: [(0, W.jsx)(`button`, {
                    className: `btn bs bsm`,
                    onClick: () => m(null),
                    children: `Cancel`
                }), (0, W.jsx)(`button`, {
                    className: `btn bs bsm`,
                    disabled: u.isPending,
                    onClick: () => D(`missed`),
                    children: `Close · missed`
                }), (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    disabled: u.isPending,
                    onClick: () => D(`met`),
                    children: `Close · met`
                })]
            }),
            children: (0, W.jsx)(`div`, {
                className: `pms-portal`,
                children: (0, W.jsx)(`div`, {
                    className: `pms-muted`,
                    children: `Recording the outcome closes the plan and writes an audited entry.`
                })
            })
        }), _ ? (0, W.jsx)(Mc, {
            pip: _,
            onClose: () => v(null)
        }, _.id) : null, y ? (0, W.jsx)(Nc, {
            pip: y,
            onClose: () => b(null)
        }, y.id) : null, (0, W.jsx)(Fc, {
            pip: h,
            onClose: () => g(null)
        }, h ? .id ? ? 0)]
    })
}
var Vc = {
        open: `cl`,
        met: `cp`,
        missed: `ca`
    },
    Hc = {
        subject_id: ``,
        start_date: ``,
        end_date: ``,
        goals: ``
    },
    Uc = e => e.replace(/^.*?—\s*/, ``).trim() || e;

function Wc({
    shell: e
}) {
    let {
        fail: t,
        done: n
    } = $(), {
        data: r,
        isError: i,
        error: a,
        refetch: o
    } = To(), {
        data: s
    } = vs(), c = (s ? .tasks ? ? []).filter(e => e.subject_id !== void 0).map(e => ({
        id: e.subject_id,
        name: Uc(e.who)
    })).filter((e, t, n) => n.findIndex(t => t.id === e.id) === t), l = Do(e.active_cycle ? .id), u = Ao(), [d, f] = (0, U.useState)(null), [p, m] = (0, U.useState)(null), [h, g] = (0, U.useState)(null), [_, v] = (0, U.useState)(null), [y, b] = (0, U.useState)(null);
    if (i && !r) return (0, W.jsx)(Ve, {
        what: `growth plans`,
        error: a,
        onRetry: () => void o()
    });
    if (!r) return null;
    let x = r.pips.filter(t => t.subject_id !== e.employee.id),
        S = x.filter(e => e.status === `active`),
        C = S.filter(e => Fo(e)).length,
        w = () => {
            d && l.mutate({
                subject_id: Number(d.subject_id),
                manager_employee_id: e.employee.id,
                start_date: d.start_date,
                end_date: d.end_date,
                goals: d.goals.split(`
`).map(e => e.trim()).filter(Boolean).map(e => ({
                    text: e,
                    due: d.end_date,
                    status: `open`
                }))
            }, {
                onSuccess: e => {
                    f(null), n(`Growth plan opened`, e.subject_name)
                },
                onError: t
            })
        },
        E = e => {
            p && u.mutate({
                id: p.id,
                outcome: e
            }, {
                onSuccess: () => {
                    m(null), n(`Growth plan closed`, `${p.name} · ${e}`)
                },
                onError: t
            })
        };
    return (0, W.jsxs)(W.Fragment, {
        children: [(0, W.jsxs)(`div`, {
            className: `pms-kpis`,
            children: [(0, W.jsx)(J, {
                label: (0, W.jsx)(W.Fragment, {
                    children: `📋 Active plans`
                }),
                value: S.length,
                sub: `in progress`
            }), (0, W.jsx)(J, {
                label: (0, W.jsx)(W.Fragment, {
                    children: `✅ On track`
                }),
                value: S.length - C,
                sub: `improving`
            }), (0, W.jsx)(J, {
                label: (0, W.jsx)(W.Fragment, {
                    children: `⚠ At risk`
                }),
                value: C,
                sub: `need attention`
            }), (0, W.jsx)(J, {
                label: (0, W.jsx)(W.Fragment, {
                    children: `🎓 Closed (90d)`
                }),
                value: x.filter(e => e.status === `closed_met` || e.status === `closed_missed`).length,
                sub: `outcomes recorded`
            })]
        }), (0, W.jsxs)(`div`, {
            className: `pms-ai`,
            style: {
                marginBottom: 14
            },
            children: [(0, W.jsx)(`span`, {
                className: `pms-ai-badge`,
                children: `Confidential`
            }), (0, W.jsx)(`div`, {
                className: `pms-muted`,
                children: `Plans are private to employee, manager & HR. Framed as structured support with measurable success criteria. Every change is audited.`
            })]
        }), (0, W.jsx)(`div`, {
            style: {
                display: `flex`,
                marginBottom: 10
            },
            children: (0, W.jsx)(`span`, {
                style: {
                    marginLeft: `auto`
                },
                children: (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    onClick: () => f({ ...Hc
                    }),
                    children: `＋ Create plan`
                })
            })
        }), x.map(e => (0, W.jsxs)(Y, {
            title: (0, W.jsxs)(W.Fragment, {
                children: [e.subject_name, ` `, (0, W.jsxs)(`span`, {
                    className: `pms-kpi-sub`,
                    style: {
                        fontWeight: 500
                    },
                    children: [`· mgr `, e.manager_name]
                }), ` `, (0, W.jsx)(`span`, {
                    style: {
                        marginLeft: `auto`
                    },
                    children: Rc(e)
                })]
            }),
            style: {
                marginBottom: 12
            },
            children: [(0, W.jsxs)(`div`, {
                className: `pms-kpi-sub`,
                style: {
                    marginBottom: 10
                },
                children: [e.start_date, ` → `, e.end_date]
            }), (0, W.jsx)(`div`, {
                className: `pms-sec-h`,
                children: `Improvement goals`
            }), e.goals.map((t, n) => (0, W.jsxs)(`div`, {
                className: `pms-ev-item`,
                children: [(0, W.jsxs)(`div`, {
                    children: [(0, W.jsx)(`b`, {
                        children: t.text
                    }), (0, W.jsxs)(`div`, {
                        className: `pms-kpi-sub`,
                        children: [`Due `, t.due]
                    })]
                }), (0, W.jsx)(`span`, {
                    style: {
                        marginLeft: `auto`
                    },
                    children: e.status === `active` ? (0, W.jsx)(jc, {
                        pip: e,
                        index: n
                    }) : (0, W.jsx)(q, {
                        cls: Vc[t.status],
                        children: No[t.status]
                    })
                })]
            }, n)), (0, W.jsx)(Pc, {
                pip: e
            }), e.status === `active` ? (0, W.jsxs)(`div`, {
                style: {
                    marginTop: 12,
                    display: `flex`,
                    gap: 8
                },
                children: [(0, W.jsx)(`button`, {
                    className: `btn bs bsm`,
                    onClick: () => b(e),
                    children: `＋ Checkpoint`
                }), (0, W.jsx)(`button`, {
                    className: `btn bs bsm`,
                    onClick: () => g(e),
                    children: `✎ Edit / extend`
                }), (0, W.jsx)(`button`, {
                    className: `btn bs bsm`,
                    onClick: () => v(e),
                    children: `Withdraw`
                }), (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    onClick: () => m({
                        id: e.id,
                        name: e.subject_name
                    }),
                    children: `Record outcome`
                })]
            }) : null]
        }, e.id)), x.length === 0 ? (0, W.jsx)(Y, {
            title: `Growth plans`,
            children: (0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                children: `No growth plans for your team yet — create one for structured, supportive improvement.`
            })
        }) : null, (0, W.jsx)(T, {
            open: d !== null,
            onOpenChange: e => !e && f(null),
            icon: `📋`,
            title: `Open a growth plan`,
            subtitle: `Structured support with measurable success criteria. Confidential; every change audited.`,
            size: `wide`,
            footer: (0, W.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    justifyContent: `flex-end`
                },
                children: [(0, W.jsx)(`button`, {
                    className: `btn bs bsm`,
                    onClick: () => f(null),
                    children: `Cancel`
                }), (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    disabled: l.isPending || !d || Eo(d) !== null,
                    onClick: w,
                    children: l.isPending ? `Opening…` : `Open plan`
                })]
            }),
            children: d ? (0, W.jsxs)(`div`, {
                className: `pms-portal`,
                children: [c.length ? (0, W.jsxs)(`div`, {
                    style: {
                        marginBottom: 12
                    },
                    children: [(0, W.jsx)(`label`, {
                        className: `p2-set-lbl`,
                        children: `Report`
                    }), (0, W.jsxs)(`select`, {
                        className: `form-input`,
                        style: {
                            width: `100%`
                        },
                        value: c.some(e => String(e.id) === d.subject_id) ? d.subject_id : ``,
                        onChange: e => {
                            c.find(t => String(t.id) === e.target.value) && f({ ...d,
                                subject_id: e.target.value
                            })
                        },
                        children: [(0, W.jsx)(`option`, {
                            value: ``,
                            children: `Select a report…`
                        }), c.map(e => (0, W.jsx)(`option`, {
                            value: String(e.id),
                            children: e.name
                        }, e.id))]
                    })]
                }) : null, (0, W.jsx)(`div`, {
                    className: `pms-grid pms-g2`,
                    children: (0, W.jsxs)(`div`, {
                        children: [(0, W.jsx)(`label`, {
                            className: `p2-set-lbl`,
                            children: `Report employee ID`
                        }), (0, W.jsx)(`input`, {
                            className: `form-input`,
                            type: `number`,
                            style: {
                                width: `100%`
                            },
                            value: d.subject_id,
                            onChange: e => f({ ...d,
                                subject_id: e.target.value
                            })
                        })]
                    })
                }), (0, W.jsxs)(`div`, {
                    className: `pms-grid pms-g2`,
                    style: {
                        marginTop: 12
                    },
                    children: [(0, W.jsxs)(`div`, {
                        children: [(0, W.jsx)(`label`, {
                            className: `p2-set-lbl`,
                            children: `Start date`
                        }), (0, W.jsx)(`input`, {
                            className: `form-input`,
                            type: `date`,
                            style: {
                                width: `100%`
                            },
                            value: d.start_date,
                            onChange: e => f({ ...d,
                                start_date: e.target.value
                            })
                        })]
                    }), (0, W.jsxs)(`div`, {
                        children: [(0, W.jsx)(`label`, {
                            className: `p2-set-lbl`,
                            children: `End date`
                        }), (0, W.jsx)(`input`, {
                            className: `form-input`,
                            type: `date`,
                            style: {
                                width: `100%`
                            },
                            min: d.start_date || void 0,
                            value: d.end_date,
                            onChange: e => f({ ...d,
                                end_date: e.target.value
                            })
                        })]
                    })]
                }), (0, W.jsx)(`label`, {
                    className: `p2-set-lbl`,
                    style: {
                        marginTop: 12
                    },
                    children: `Improvement goals (one per line)`
                }), (0, W.jsx)(`textarea`, {
                    className: `form-input`,
                    rows: 4,
                    style: {
                        width: `100%`
                    },
                    value: d.goals,
                    onChange: e => f({ ...d,
                        goals: e.target.value
                    })
                })]
            }) : null
        }), h ? (0, W.jsx)(Mc, {
            pip: h,
            onClose: () => g(null)
        }, h.id) : null, _ ? (0, W.jsx)(Nc, {
            pip: _,
            onClose: () => v(null)
        }, _.id) : null, (0, W.jsx)(Fc, {
            pip: y,
            onClose: () => b(null)
        }, y ? .id ? ? 0), (0, W.jsx)(T, {
            open: p !== null,
            onOpenChange: e => !e && m(null),
            icon: `🎓`,
            title: `Record outcome`,
            subtitle: p ? p.name : ``,
            size: `narrow`,
            footer: (0, W.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    justifyContent: `flex-end`
                },
                children: [(0, W.jsx)(`button`, {
                    className: `btn bs bsm`,
                    onClick: () => m(null),
                    children: `Cancel`
                }), (0, W.jsx)(`button`, {
                    className: `btn bs bsm`,
                    disabled: u.isPending,
                    onClick: () => E(`missed`),
                    children: `Close · missed`
                }), (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    disabled: u.isPending,
                    onClick: () => E(`met`),
                    children: `Close · met`
                })]
            }),
            children: (0, W.jsx)(`div`, {
                className: `pms-portal`,
                children: (0, W.jsx)(`div`, {
                    className: `pms-muted`,
                    children: `Recording the outcome closes the plan and writes an audited entry.`
                })
            })
        })]
    })
}
var Gc = [{
        key: `cockpit`,
        label: `◆ Cockpit`,
        mvp: !0
    }, {
        key: `team`,
        label: `My Team`,
        mvp: !1
    }, {
        key: `goals`,
        label: `Team Goals`,
        mvp: !1
    }, {
        key: `reviews`,
        label: `Reviews`,
        mvp: !0
    }, {
        key: `calib`,
        label: `Calibration`,
        mvp: !1,
        needs: [`calib_session`],
        scope: `cycle`
    }, {
        key: `feedback`,
        label: `Feedback`,
        mvp: !1,
        needs: [`feedback`]
    }, {
        key: `oneonone`,
        label: `1:1s`,
        mvp: !1,
        needs: [`oneonone`]
    }, {
        key: `pip`,
        label: `PIPs`,
        mvp: !1,
        needs: [`pip`]
    }],
    Kc = Gc;

function qc({
    shell: e,
    tab: t,
    onTabChange: n
}) {
    let {
        on: r
    } = he(), i = Kc.find(e => e.key === t) ? ? Kc[0], a = e.active_cycle, o = a ? Ne(a) : ``, [s, c] = (0, U.useState)(0), [l, u] = (0, U.useState)(0), d = () => {
        c(e => e + 1), n(`feedback`)
    }, f = () => {
        u(e => e + 1), n(`oneonone`)
    };
    return (0, W.jsxs)(W.Fragment, {
        children: [(0, W.jsx)(be, {
            title: `Performance`,
            subtitle: `· Your team — what needs you this week`,
            cycle: a ? (0, W.jsxs)(W.Fragment, {
                children: [`📅 `, (0, W.jsx)(`b`, {
                    children: a.name
                }), o ? ` · ${o}` : ``]
            }) : `—`,
            preset: (0, W.jsx)(ye, {}),
            actions: (0, W.jsx)(W.Fragment, {
                children: r(`feedback`) ? (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    onClick: d,
                    children: `＋ Give feedback`
                }) : null
            }),
            children: (0, W.jsx)(xe, {
                panel: `manager`,
                tabs: Kc,
                active: t,
                onChange: e => n(e)
            })
        }), (0, W.jsx)(`div`, {
            className: `screen active`,
            id: `pms-manager-${t}`,
            children: t === `cockpit` ? (0, W.jsx)(ms, {
                onAction: e => {
                    if (e === `Review`) {
                        n(`reviews`);
                        return
                    }
                    if (e === `Give`) {
                        d();
                        return
                    }
                    if (e === `Schedule`) {
                        f();
                        return
                    }
                },
                cycleId: a && Ae(a.status) ? a.id : null
            }) : t === `reviews` ? (0, W.jsx)(xs, {
                shell: e
            }) : t === `team` ? (0, W.jsx)(ks, {
                shell: e,
                onReview: () => n(`reviews`)
            }) : t === `goals` ? (0, W.jsx)(cc, {
                shell: e
            }) : t === `calib` ? (0, W.jsx)(Ec, {
                shell: e
            }) : t === `feedback` ? (0, W.jsx)(kc, {
                shell: e,
                openComposerSeq: s
            }) : t === `oneonone` ? (0, W.jsx)(Ac, {
                shell: e,
                openScheduleSeq: l
            }) : t === `pip` ? (0, W.jsx)(Wc, {
                shell: e
            }) : (0, W.jsx)(Se, {
                screen: `Manager · ${i.label.replace(/^[◆]\\s/,``)}`,
                mvp: i.mvp
            })
        })]
    })
}
var Jc = `/kapi/v1/pms`;

function Yc(e) {
    return s({
        queryKey: [`pms`, `tower`, e],
        queryFn: async () => {
            let t = await l(`${Jc}/cycles/${e}/tower/`);
            return Et.parse(t).data
        },
        enabled: e > 0,
        staleTime: 6e4
    })
}
var Xc = 10,
    Zc = {
        done: {
            label: `Done`,
            cls: `cp`
        },
        in_progress: {
            label: `In progress`,
            cls: `cl`
        },
        not_started: {
            label: `Not started`,
            cls: `ca`
        }
    },
    Qc = e => e.trim().replace(/\s+/g, ` `).toLowerCase();

function $c({
    cycleId: e,
    cycleStatus: t
}) {
    let {
        data: n,
        isError: r,
        error: i,
        refetch: a
    } = Yc(e), {
        toast: o,
        fail: s
    } = $(), c = Yi(), l = Xi(), [u, d] = (0, U.useState)(!1), f = H(), [p, h] = (0, U.useState)(``), [g, v] = (0, U.useState)(null), [y, b] = (0, U.useState)(1), [x, S] = (0, U.useState)(null), C = (0, U.useMemo)(() => {
        if (!n) return [];
        let e = Qc(p);
        return n.participants.filter(t => (!g || (t.dept || `—`) === g) && (!e || Qc(t.name).includes(e) || t.id.toLowerCase().includes(e)))
    }, [n, p, g]), w = () => c.mutate({
        cycleId: e
    }, {
        onSuccess: e => o(ls(e)),
        onError: s
    }), T = () => {
        d(!0), l.mutate({
            cycleId: e
        }, {
            onError: e => {
                d(!1), s(e)
            }
        })
    }, E = l.data ? .cycle_id === e ? l.data : void 0, D = E ? .stage ? ? `the current stage`, O = Ae(t), k = e => {
        v(g === e ? null : e), b(1)
    }, A = new URLSearchParams;
    g && A.set(`dept`, g), Qc(p) && A.set(`q`, Qc(p));
    let j = A.toString(),
        M = `/kapi/v1/pms/cycles/${e}/tower/export/${j?`?${j}`:``}`;
    if (e <= 0) return (0, W.jsxs)(`div`, {
        className: `pms-ai`,
        "data-testid": `pms-tower-no-cycle`,
        children: [(0, W.jsx)(`span`, {
            className: `pms-ai-badge`,
            children: `No active cycle`
        }), (0, W.jsxs)(`div`, {
            className: `pms-muted`,
            children: [`Control Tower tracks a live review cycle. Create one with `, (0, W.jsx)(`b`, {
                children: `＋ New cycle`
            }), ` (or from the Cycles tab) to see its funnel and participants here.`]
        })]
    });
    if (r && !n) return (0, W.jsx)(Ve, {
        what: `Control Tower`,
        error: i,
        onRetry: () => void a()
    });
    if (!n) return (0, W.jsx)(`div`, {
        className: `pms-kpi-sub`,
        children: `Loading Control Tower…`
    });
    let N = C.slice((y - 1) * Xc, y * Xc),
        P = n.participants.length === 0;
    return (0, W.jsxs)(W.Fragment, {
        children: [P ? (0, W.jsxs)(`div`, {
            className: `pms-ai`,
            "data-testid": `pms-tower-empty`,
            children: [(0, W.jsx)(`span`, {
                className: `pms-ai-badge`,
                children: `No participants`
            }), (0, W.jsx)(`div`, {
                className: `pms-muted`,
                children: n.empty_reason === `not_launched` ? (0, W.jsxs)(W.Fragment, {
                    children: [`No one is enrolled in this cycle yet. Launch it from `, (0, W.jsx)(`b`, {
                        children: `Cycles → Manage`
                    }), ` to enrol participants.`]
                }) : `This cycle has no participants.`
            })]
        }) : null, (0, W.jsx)(`div`, {
            className: `pms-kpis`,
            children: n.kpis.map(e => (0, W.jsx)(J, {
                label: e.label,
                value: e.value,
                sub: e.sub
            }, e.label))
        }), (0, W.jsxs)(`div`, {
            className: `pms-grid pms-g2`,
            children: [(0, W.jsx)(Y, {
                title: `Stage funnel`,
                children: n.funnel.map(e => (0, W.jsxs)(`div`, {
                    className: `pms-score-row`,
                    children: [(0, W.jsx)(`div`, {
                        className: `pms-score-lbl`,
                        children: e.stage
                    }), (0, W.jsx)(Ie, {
                        pct: e.pct ? ? 0
                    }), (0, W.jsx)(`div`, {
                        className: `pms-score-val`,
                        title: e.pct === null ? `Not measurable per person for this stage` : void 0,
                        children: e.pct === null ? `—` : `${e.pct}%`
                    })]
                }, e.stage))
            }), (0, W.jsx)(Y, {
                title: `Completion by department`,
                aside: (0, W.jsxs)(W.Fragment, {
                    children: [(0, W.jsx)(`span`, {
                        style: {
                            fontSize: 11,
                            fontWeight: 500,
                            color: `var(--subtle)`
                        },
                        children: `click a dept to drill in`
                    }), (0, W.jsx)(`span`, {
                        style: {
                            marginLeft: 10
                        },
                        children: (0, W.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bsm`,
                            disabled: c.isPending || P || !O,
                            title: O ? P ? `Nobody is enrolled in this cycle` : `Notify everyone who has not finished the current stage of this cycle` : `Reminders can be sent while the cycle is live — this cycle is ${t}`,
                            onClick: T,
                            children: c.isPending ? `🔔 Nudging…` : `🔔 Nudge laggards`
                        })
                    })]
                }),
                children: n.depts.map(e => (0, W.jsxs)(`div`, {
                    className: `pms-score-row`,
                    role: `button`,
                    tabIndex: 0,
                    "aria-pressed": g === e.name,
                    "aria-label": `Filter participants to ${e.name}, ${e.count} participant${e.count===1?``:`s`}, ${e.done}% done`,
                    style: {
                        cursor: `pointer`,
                        borderRadius: 8,
                        background: g === e.name ? `var(--brand-50)` : void 0
                    },
                    onClick: () => k(e.name),
                    onKeyDown: t => {
                        (t.key === `Enter` || t.key === ` `) && (t.preventDefault(), k(e.name))
                    },
                    title: `Filter participants to ${e.name}`,
                    children: [(0, W.jsxs)(`div`, {
                        className: `pms-score-lbl`,
                        children: [e.name, ` `, (0, W.jsxs)(`span`, {
                            className: `pms-score-wt`,
                            children: [`· `, e.count]
                        })]
                    }), (0, W.jsx)(Ie, {
                        pct: e.done,
                        grad: e.done < 55 ? `linear-gradient(90deg,#d97706,#f59e0b)` : void 0
                    }), (0, W.jsxs)(`div`, {
                        className: `pms-score-val`,
                        children: [e.done, `%`]
                    })]
                }, e.name))
            })]
        }), (0, W.jsxs)(Y, {
            title: (0, W.jsxs)(W.Fragment, {
                children: [`All participants `, g ? (0, W.jsxs)(`button`, {
                    type: `button`,
                    className: `chip ci pms-chip-x`,
                    "aria-label": `Clear department filter ${g}`,
                    onClick: () => {
                        v(null), b(1)
                    },
                    children: [g, ` ✕`]
                }) : null]
            }),
            aside: (0, W.jsxs)(`span`, {
                style: {
                    display: `inline-flex`,
                    gap: 8,
                    alignItems: `center`
                },
                children: [(0, W.jsx)(`span`, {
                    className: `srch`,
                    children: (0, W.jsx)(`input`, {
                        "aria-label": `Search participants`,
                        placeholder: `Search name / ID…`,
                        value: p,
                        onChange: e => {
                            h(e.target.value), b(1)
                        }
                    })
                }), (0, W.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    disabled: f.pending || P,
                    title: P ? `No participants to export` : `Export the participants shown — the department filter and search apply`,
                    onClick: () => f.download(M, `control_tower.xlsx`).catch(s),
                    children: f.pending ? `Preparing…` : `⬇ Export`
                }), (0, W.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    disabled: f.pending,
                    title: `Export the cycle's questionnaire answers — self, manager and department head`,
                    onClick: () => f.download(`/kapi/v1/pms/cycles/${e}/questionnaire/export/`, `questionnaire_answers.xlsx`).catch(s),
                    children: `⬇ Answers`
                })]
            }),
            style: {
                marginTop: 16
            },
            children: [(0, W.jsx)(`div`, {
                style: {
                    overflowX: `auto`
                },
                children: (0, W.jsxs)(`table`, {
                    className: `pms-t`,
                    children: [(0, W.jsx)(`thead`, {
                        children: (0, W.jsxs)(`tr`, {
                            children: [(0, W.jsx)(`th`, {
                                children: `Employee`
                            }), (0, W.jsx)(`th`, {
                                children: `Dept`
                            }), (0, W.jsx)(`th`, {
                                children: `Manager`
                            }), (0, W.jsx)(`th`, {
                                children: `Stage`
                            }), (0, W.jsx)(`th`, {
                                children: `Status`
                            })]
                        })
                    }), (0, W.jsxs)(`tbody`, {
                        children: [N.map(e => {
                            let t = Zc[e.status];
                            return (0, W.jsxs)(`tr`, {
                                "data-testid": `pms-tower-row`,
                                ...e.employee_id === void 0 ? {} : {
                                    role: `button`,
                                    tabIndex: 0,
                                    style: {
                                        cursor: `pointer`
                                    },
                                    title: `Open ${e.name}'s evidence pack and submitted reviews`,
                                    onClick: () => S({
                                        employeeId: e.employee_id,
                                        name: e.name
                                    }),
                                    onKeyDown: t => {
                                        (t.key === `Enter` || t.key === ` `) && (t.preventDefault(), S({
                                            employeeId: e.employee_id,
                                            name: e.name
                                        }))
                                    }
                                },
                                children: [(0, W.jsxs)(`td`, {
                                    children: [(0, W.jsx)(`b`, {
                                        children: e.name
                                    }), (0, W.jsx)(`div`, {
                                        className: `pms-kpi-sub`,
                                        children: e.id
                                    }), e.on_notice || e.on_pip ? (0, W.jsxs)(`div`, {
                                        style: {
                                            marginTop: 4,
                                            display: `flex`,
                                            gap: 4,
                                            flexWrap: `wrap`
                                        },
                                        children: [e.on_notice ? (0, W.jsx)(q, {
                                            cls: `cl`,
                                            children: (0, W.jsx)(`span`, {
                                                "data-testid": `pms-tower-notice`,
                                                children: `Notice period`
                                            })
                                        }) : null, e.on_pip ? (0, W.jsx)(q, {
                                            cls: `ca`,
                                            children: (0, W.jsx)(`span`, {
                                                "data-testid": `pms-tower-pip`,
                                                children: `On PIP`
                                            })
                                        }) : null]
                                    }) : null]
                                }), (0, W.jsx)(`td`, {
                                    children: e.dept
                                }), (0, W.jsx)(`td`, {
                                    children: e.manager
                                }), (0, W.jsx)(`td`, {
                                    children: e.stage
                                }), (0, W.jsx)(`td`, {
                                    children: (0, W.jsx)(q, {
                                        cls: t.cls,
                                        children: t.label
                                    })
                                })]
                            }, e.id)
                        }), N.length === 0 ? (0, W.jsx)(`tr`, {
                            children: (0, W.jsx)(`td`, {
                                colSpan: 5,
                                className: `pms-kpi-sub`,
                                style: {
                                    textAlign: `center`,
                                    padding: 18
                                },
                                children: P ? `No participants enrolled` : Qc(p) ? `No matches for “${p.trim()}”` : `No matches`
                            })
                        }) : null]
                    })]
                })
            }), (0, W.jsx)(`div`, {
                style: {
                    marginTop: 12
                },
                children: (0, W.jsx)(m, {
                    count: C.length,
                    page: y,
                    pageSize: Xc,
                    onPageChange: b
                })
            })]
        }), x ? (0, W.jsx)(gs, {
            employeeId: x.employeeId,
            cycleId: e,
            name: x.name,
            open: !0,
            onClose: () => S(null)
        }) : null, (0, W.jsx)(_, {
            open: u,
            title: `Send reminders for ${D}?`,
            message: l.isPending || !E ? `Counting who is behind…` : E.recipients_considered > 0 ? `${E.recipients_considered} ${E.recipients_considered===1?`person is`:`people are`} behind on ${D} and will be notified. Anyone already reminded today is skipped.` : `Nobody is behind on ${D} right now.`,
            confirmLabel: `🔔 Send reminders`,
            onConfirm: w,
            onCancel: () => d(!1)
        })]
    })
}

function el(e, t, n) {
    let r = e.trim();
    if (r === t.trim()) return ``;
    if (!r) return `A cycle needs a name.`;
    if (r.length > 100) return `A cycle name can be at most 100 characters.`;
    let i = r.toLowerCase();
    return n.some(e => e.trim().toLowerCase() === i) ? `A cycle with this name already exists — use a name you can tell apart.` : ``
}

function tl(e) {
    let t = e.trim();
    return !/^\d{1,2}$/.test(t) || Number(t) > 20 ? `Tolerance must be a whole number of points from 0 to 20.` : ``
}
var nl = [`Annual`, `Half-yearly`, `Quarterly`, `Monthly`, `Probation`, `Project`, `Continuous`, `Anniversary`],
    rl = [`Monthly`, `Quarterly`, `Half-yearly`, `Annual`],
    il = {
        Monthly: 1,
        Quarterly: 3,
        "Half-yearly": 6,
        Annual: 12
    },
    al = {
        Monthly: `A one-month review period.`,
        Continuous: `An open-ended cycle — the period may have no end. Its population is enrolled at launch like any cycle; people who join later are not added.`,
        Anniversary: `Reviews the employees whose joining anniversary falls inside the period.`,
        Probation: `Reviews employees still on probation unless you choose otherwise.`
    },
    ol = [
        [`1`, `Full Time`],
        [`2`, `Part Time`],
        [`3`, `Intern`],
        [`4`, `On Contract`]
    ],
    sl = {
        any: `Everyone`,
        only: `On probation only`,
        exclude: `Confirmed only`
    },
    cl = (e = ``) => ({
        departments: [],
        locations: [],
        employee_types: [],
        employee_ids: [],
        individuals_only: !1,
        probation: e.trim().toLowerCase() === `probation` ? `only` : `any`
    });

function ll(e) {
    let t = e => {
        let t = new Set,
            n = [];
        for (let r of e) {
            let e = r.trim();
            e && !t.has(e.toLowerCase()) && (t.add(e.toLowerCase()), n.push(e))
        }
        return n
    };
    return {
        departments: t(e.departments),
        locations: t(e.locations),
        employee_types: [...new Set(e.employee_types)].sort(),
        probation: e.probation,
        employee_ids: [...new Set(e.employee_ids)].sort((e, t) => e - t),
        individuals_only: e.individuals_only
    }
}

function ul(e, t) {
    return JSON.stringify(ll(e)) === JSON.stringify(ll(t))
}

function dl(e) {
    return e.individuals_only && e.employee_ids.length === 0 ? `Pick at least one employee to review only the picked individuals.` : ``
}

function fl(e) {
    if (e.individuals_only) return `Only ${e.employee_ids.length} picked ${e.employee_ids.length===1?`person`:`people`}`;
    let t = [];
    if (e.departments.length && t.push(`Departments: ${e.departments.join(`, `)}`), e.locations.length && t.push(`Locations: ${e.locations.join(`, `)}`), e.employee_types.length) {
        let n = new Map(ol);
        t.push(`Types: ${e.employee_types.map(e=>n.get(e)??e).join(`, `)}`)
    }
    return e.probation !== `any` && t.push(sl[e.probation]), e.employee_ids.length && t.push(`+ ${e.employee_ids.length} picked`), t.length ? t.join(` · `) : `Everyone in the Directory`
}
var pl = (e, t) => e.includes(t) ? e.filter(e => e !== t) : [...e, t];

function ml(e, t) {
    let n = t.trim().toLowerCase();
    return e.start && e.end && e.end < e.start ? `The period ends before it starts.` : n === `anniversary` && !(e.start && e.end) ? `An Anniversary cycle needs a period start and end.` : e.end && !e.start ? `A period with an end needs a start.` : e.start && !e.end && n !== `continuous` ? `A period needs an end date — only a Continuous cycle runs open-ended.` : ``
}
var hl = (e, t) => (e.start ? ? null) === (t.start ? ? null) && (e.end ? ? null) === (t.end ? ? null);

function gl(e, t, n) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(e) || !/^\d{4}-\d{2}-\d{2}$/.test(t) || t < e) return 0;
    let [r, i] = e.split(`-`).map(Number), [a, o] = t.split(`-`).map(Number), s = (a - r) * 12 + o - i + 1;
    return Math.floor(s / il[n])
}

function _l(e, t, n) {
    if (!e || !t) return `Choose the period start and end.`;
    if (t < e) return `The period ends before it starts.`;
    let r = gl(e, t, n);
    return r < 1 ? `A ${n} cadence needs a period of at least ${il[n]} month${il[n]>1?`s`:``}.` : r > 24 ? `That period makes ${r} cycles — generate at most 24 at a time.` : ``
}

function vl(e, t) {
    let n = t ? {
        eligibility: ll(t)
    } : {};
    return s({
        queryKey: [`pms`, `readiness`, `eligibility`, e, JSON.stringify(n)],
        enabled: e !== null && e > 0,
        queryFn: async () => Qn.parse(await l(`${Z}/cycles/${e}/eligibility-preview/`, {
            method: `POST`,
            body: JSON.stringify(n)
        })).data,
        staleTime: 15e3,
        retry: !1,
        placeholderData: e => e
    })
}

function yl() {
    let e = o();
    return c({
        mutationFn: async e => $n.parse(await Q(`/cycles/generate/`, e)),
        onSuccess: (t, n) => {
            if (!n.dry_run)
                for (let t of [`cycles`, `shell`, `tower`]) e.invalidateQueries({
                    queryKey: [`pms`, t]
                })
        }
    })
}
var bl = {
    display: `flex`,
    flexWrap: `wrap`,
    gap: `4px 12px`,
    maxHeight: 120,
    overflowY: `auto`
};

function xl({
    cycleId: e,
    rule: t,
    onChange: n,
    editable: r
}) {
    let i = vl(e, t),
        [a, o] = (0, U.useState)(``),
        s = na(r ? e : null, a),
        c = i.data ? .options,
        l = new Map((i.data ? .picked ? ? []).map(e => [e.employee_id, e.name])),
        [u, d] = (0, U.useState)(() => new Map),
        f = e => u.get(e) || l.get(e) || `Employee ${e}`,
        p = dl(t),
        m = e => n({ ...t,
            ...e
        }),
        h = (e, n, i, a) => (0, W.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, W.jsxs)(`label`, {
                children: [e, ` `, (0, W.jsx)(`span`, {
                    className: `pms-kpi-sub`,
                    children: i.length ? `${i.length} chosen` : `all`
                })]
            }), n.length === 0 ? (0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                children: `None in the Directory.`
            }) : (0, W.jsx)(`div`, {
                style: bl,
                role: `group`,
                "aria-label": e,
                children: n.map(e => (0, W.jsxs)(`label`, {
                    className: `pms-kpi-sub`,
                    style: {
                        display: `inline-flex`,
                        gap: 4,
                        alignItems: `center`
                    },
                    children: [(0, W.jsx)(`input`, {
                        type: `checkbox`,
                        disabled: !r || t.individuals_only,
                        checked: i.some(t => t.toLowerCase() === e.name.toLowerCase()),
                        onChange: () => m({
                            [a]: i.some(t => t.toLowerCase() === e.name.toLowerCase()) ? i.filter(t => t.toLowerCase() !== e.name.toLowerCase()) : [...i, e.name]
                        })
                    }), e.name, ` (`, e.count, `)`]
                }, e.name))
            })]
        });
    return (0, W.jsxs)(`div`, {
        "data-testid": `pms-cfg-eligibility`,
        children: [(0, W.jsx)(`div`, {
            className: `pms-kpi-sub`,
            style: {
                marginBottom: 6
            },
            children: `Who this cycle reviews. Leave a list empty to include everyone; the tenure threshold still applies to everyone not picked by name.`
        }), (0, W.jsxs)(`label`, {
            className: `pms-kpi-sub`,
            style: {
                display: `inline-flex`,
                gap: 6,
                alignItems: `center`,
                marginBottom: 6
            },
            children: [(0, W.jsx)(`input`, {
                type: `checkbox`,
                checked: t.individuals_only,
                disabled: !r,
                "aria-label": `Review only the people picked below`,
                onChange: e => m({
                    individuals_only: e.target.checked
                })
            }), `Review only the people picked below`]
        }), c ? (0, W.jsxs)(`div`, {
            className: `form-row`,
            children: [h(`Departments`, c.departments, t.departments, `departments`), h(`Locations`, c.locations, t.locations, `locations`)]
        }) : null, (0, W.jsxs)(`div`, {
            className: `form-row`,
            children: [(0, W.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, W.jsx)(`label`, {
                    children: `Employee types`
                }), (0, W.jsx)(`div`, {
                    style: bl,
                    role: `group`,
                    "aria-label": `Employee types`,
                    children: ol.map(([e, n]) => (0, W.jsxs)(`label`, {
                        className: `pms-kpi-sub`,
                        style: {
                            display: `inline-flex`,
                            gap: 4,
                            alignItems: `center`
                        },
                        children: [(0, W.jsx)(`input`, {
                            type: `checkbox`,
                            disabled: !r || t.individuals_only,
                            checked: t.employee_types.includes(e),
                            onChange: () => m({
                                employee_types: pl(t.employee_types, e)
                            })
                        }), n]
                    }, e))
                })]
            }), (0, W.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, W.jsx)(`label`, {
                    children: `Probation status`
                }), (0, W.jsx)(`select`, {
                    className: `form-input`,
                    "aria-label": `Probation status`,
                    value: t.probation,
                    disabled: !r || t.individuals_only,
                    onChange: e => m({
                        probation: e.target.value
                    }),
                    children: Object.keys(sl).map(e => (0, W.jsx)(`option`, {
                        value: e,
                        children: sl[e]
                    }, e))
                })]
            })]
        }), (0, W.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, W.jsxs)(`label`, {
                children: [`Individuals `, t.individuals_only ? `(the only people reviewed)` : `(always included)`]
            }), t.employee_ids.length ? (0, W.jsx)(`div`, {
                style: bl,
                "aria-label": `Picked individuals`,
                children: t.employee_ids.map(e => (0, W.jsxs)(`span`, {
                    className: `pms-chip ci`,
                    style: {
                        display: `inline-flex`,
                        gap: 4,
                        alignItems: `center`
                    },
                    children: [f(e), r ? (0, W.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        "aria-label": `Remove ${f(e)}`,
                        onClick: () => m({
                            employee_ids: t.employee_ids.filter(t => t !== e)
                        }),
                        children: `×`
                    }) : null]
                }, e))
            }) : (0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                children: `Nobody picked.`
            }), r ? (0, W.jsxs)(W.Fragment, {
                children: [(0, W.jsx)(`input`, {
                    className: `form-input`,
                    style: {
                        marginTop: 4
                    },
                    placeholder: `Search a name to add…`,
                    "aria-label": `Search employees to add`,
                    value: a,
                    maxLength: 64,
                    onChange: e => o(e.target.value)
                }), a.trim() && s.data ? (0, W.jsx)(`ul`, {
                    className: `pms-kpi-sub`,
                    style: {
                        margin: `4px 0 0 18px`
                    },
                    "aria-label": `Matching employees`,
                    children: s.data.filter(e => !t.employee_ids.includes(e.employee_id)).slice(0, 8).map(e => (0, W.jsx)(`li`, {
                        children: (0, W.jsxs)(`button`, {
                            type: `button`,
                            className: `btn bs bxs`,
                            onClick: () => {
                                d(t => new Map(t).set(e.employee_id, e.name)), m({
                                    employee_ids: [...t.employee_ids, e.employee_id]
                                }), o(``)
                            },
                            children: [`＋ `, e.name, e.dept ? ` · ${e.dept}` : ``]
                        })
                    }, e.employee_id))
                }) : null]
            }) : null]
        }), p ? (0, W.jsx)(`div`, {
            className: `v-red`,
            role: `alert`,
            style: {
                fontSize: 12
            },
            children: p
        }) : null, (0, W.jsxs)(`div`, {
            className: `pms-kpi-sub`,
            "data-testid": `pms-cfg-eligibility-count`,
            style: {
                marginTop: 4
            },
            children: [fl(t), ` — `, i.isError ? `the headcount could not be checked` : i.data ? i.data.launched ? (0, W.jsxs)(`b`, {
                children: [ua(i.data.count, `participant`), ` enrolled at launch`]
            }) : (0, W.jsxs)(W.Fragment, {
                children: [(0, W.jsxs)(`b`, {
                    children: [ua(i.data.count, `person`, `people`), ` will be enrolled`]
                }), i.data.skipped_rule ? ` · ${i.data.skipped_rule.toLocaleString(`en-IN`)} left out by this rule` : ``, i.data.skipped_tenure ? ` · ${i.data.skipped_tenure.toLocaleString(`en-IN`)} below the tenure threshold` : ``, i.data.excluded ? ` · ${i.data.excluded.toLocaleString(`en-IN`)} excluded` : ``]
            }) : `counting…`]
        })]
    })
}
var Sl = [90, 60, 0],
    Cl = e => e === 0 ? `None` : `${e} days`,
    wl = [
        [`off`, `Off — guidance`],
        [`enforce`, `On — enforce`]
    ],
    Tl = `Upward feedback`,
    El = 0,
    Dl = () => ++El;

function Ol(e) {
    let t = 0;
    for (let n of [e.goals, e.competencies, e.values]) {
        if (!/^\d{1,3}$/.test(n.trim())) return null;
        let e = Number(n);
        if (e > 100) return null;
        t += e
    }
    return t
}

function kl(e) {
    return e === null ? `Each weight must be a whole number between 0 and 100.` : e === 100 ? `` : `Weights total ${e}% — they must total exactly 100%.`
}

function Al(e) {
    if (e.length < 2 || e.length > 12) return `A cycle needs between 2 and 12 stages.`;
    let t = e.map(e => e.name.trim());
    if (t.some(e => !e)) return `Every stage needs a name.`;
    let n = t.map(e => e.toLowerCase()),
        r = n.find((e, t) => n.indexOf(e) !== t);
    return r ? `Stage names must be unique — “${t[n.indexOf(r)]}” appears twice.` : sa(e)
}
var jl = e => ({
        goals: String(e ? .section_weights.goals ? ? 60),
        competencies: String(e ? .section_weights.competencies ? ? 30),
        values: String(e ? .section_weights.values ? ? 10)
    }),
    Ml = e => e ? .stages ? e.stages.map(e => ({
        name: e.label,
        due_on: e.due_on,
        opens_on: e.opens_on ? ? null,
        status: e.status,
        id: Dl(),
        key: e.key
    })) : Pe.map(e => ({
        name: e,
        due_on: null,
        opens_on: null,
        id: Dl()
    })),
    Nl = (e, t) => e.length === t.length && e.every((e, n) => e.name.trim() === t[n].name.trim() && (e.due_on ? ? null) === (t[n].due_on ? ? null) && (e.opens_on ? ? null) === (t[n].opens_on ? ? null));

function Pl({
    cycle: e,
    onClose: t,
    onEditReminders: n,
    takenNames: r = []
}) {
    let {
        fail: i,
        done: a
    } = $(), o = $i(), s = ea(), c = e ? .config ? ? null, [l, u] = (0, U.useState)(() => jl(c)), [d, f] = (0, U.useState)(() => c ? .exclude_tenure_days ? ? 90), [p, m] = (0, U.useState)(() => c ? .curve_mode ? ? `off`), [h, g] = (0, U.useState)(() => Ml(c)), _ = c ? .name ? ? e ? .name ? ? ``, [v, y] = (0, U.useState)(_), [b, x] = (0, U.useState)(() => c ? .eligibility ? ? cl(e ? .type ? ? ``)), [S, C] = (0, U.useState)(() => c ? .period ? ? {
        start: null,
        end: null
    }), w = !!c ? .eligibility && !!c.editable.eligibility && !ul(b, c.eligibility), E = !!c ? .period && !!c.editable.period && !hl(S, c.period), D = w ? dl(b) : ``, O = E ? ml(S, e ? .type ? ? ``) : ``, k = Ol(l), A = kl(k), j = Al(h), M = {
        section_weights: c ? .editable.section_weights ? ? !1,
        exclude_tenure_days: c ? .editable.exclude_tenure_days ? ? !1,
        curve_mode: c ? .editable.curve_mode ? ? !1,
        stages: c ? .editable.stages ? ? c ? .editable.exclude_tenure_days ? ? !1,
        stage_dates: c ? .editable.stage_dates ? ? !1,
        name: c ? .editable.name ? ? !1
    }, N = M.name && v.trim() !== _.trim(), P = N ? el(v, _, r) : ``, F = !M.stages && M.stage_dates, I = c !== null && (c.launched ? ? (!M.stages && !M.exclude_tenure_days && (M.section_weights || M.curve_mode))), L = c !== null && M.stages && !Nl(h, Ml(c)), R = c !== null && F ? la(h, Ml(c)) : [], z = sa(h), B = ca(h), V = c !== null && (k !== null && (Number(l.goals) !== c.section_weights.goals || Number(l.competencies) !== c.section_weights.competencies || Number(l.values) !== c.section_weights.values) || d !== c.exclude_tenure_days || p !== c.curve_mode || L || R.length > 0 || N || w || E), ee = c !== null && !M.section_weights && !M.exclude_tenure_days && !M.curve_mode && !M.stages, H = o.isPending || s.isPending, te = c !== null && A === `` && (!L || j === ``) && (R.length === 0 || z === ``) && P === `` && D === `` && O === `` && V && !H, ne = c === null ? `The server has not been updated with configuration persistence yet` : P || A || L && j || R.length > 0 && z || D || O || (V ? void 0 : I ? `Frozen at launch — stages and eligibility cannot change (409 CYCLE_LAUNCHED); stage dates can` : ee ? `This cycle is finished — its configuration cannot change` : `No changes to save`), re = Sl.includes(d) ? Sl : [d, ...Sl], ie = () => {
        if (!e || !te || !c) return;
        let n = k !== null && (Number(l.goals) !== c.section_weights.goals || Number(l.competencies) !== c.section_weights.competencies || Number(l.values) !== c.section_weights.values) || d !== c.exclude_tenure_days || p !== c.curve_mode || L || N || w || E,
            r = {
                section_weights: {
                    goals: Number(l.goals),
                    competencies: Number(l.competencies),
                    values: Number(l.values)
                },
                exclude_tenure_days: d,
                curve_mode: p
            };
        N && (r.name = v.trim()), w && (r.eligibility = b), E && (r.period = S), L && (r.stages = h.map(e => ({
            name: e.name.trim(),
            due_on: e.due_on || null,
            opens_on: e.opens_on || null,
            ...e.key ? {
                key: e.key
            } : {}
        })));
        let u = N ? v.trim() : e.name,
            f = e => {
                a(`Configuration saved`, e), t()
            },
            m = t => R.length ? s.mutate({
                cycleId: e.id,
                stages: R
            }, {
                onSuccess: () => f(t),
                onError: i
            }) : f(t);
        if (!n) {
            m(`${u} · ${R.length} stage window${R.length===1?``:`s`} re-dated`);
            return
        }
        o.mutate({
            cycleId: e.id,
            config: r
        }, {
            onSuccess: () => m(`${N?`renamed “${u}”`:u} · ${h.length} stages · ${l.goals}/${l.competencies}/${l.values}`),
            onError: i
        })
    }, ae = e => t => u(n => ({ ...n,
        [e]: t.target.value
    })), oe = (e, t) => g(n => n.map((n, r) => r === e ? { ...n,
        name: t
    } : n)), se = e => g(t => t.filter((t, n) => n !== e)), ce = () => g(e => [...e, {
        name: Tl,
        due_on: null,
        opens_on: null,
        id: Dl()
    }]), le = (e, t, n) => g(r => r.map((r, i) => i === e ? { ...r,
        [t]: n || null
    } : r)), G = e => M.stages || F && e.status !== `done` && !!e.key;
    return (0, W.jsx)(T, {
        open: e !== null,
        onOpenChange: e => !e && t(),
        icon: `⚙️`,
        title: `Configure — ${e?.name??``}`,
        subtitle: I ? `Launched — the configuration this cycle runs on is frozen; stage dates and reminders can still change.` : `Draft — stages, weights, eligibility, curve and reminders save to this cycle and freeze at launch.`,
        size: `wide`,
        className: `pms-cfg-modal`,
        footer: (0, W.jsxs)(`div`, {
            className: `pms-cfg-foot`,
            children: [(0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: t,
                children: I ? `Close` : `Cancel`
            }), n ? (0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: n,
                children: `Edit reminders`
            }) : null, (0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                disabled: !te,
                title: ne,
                onClick: ie,
                children: H ? `Saving…` : `Save configuration`
            })]
        }),
        children: e ? (0, W.jsxs)(`div`, {
            className: `pms-portal`,
            children: [M.name || c ? .name !== void 0 ? (0, W.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, W.jsx)(`label`, {
                    htmlFor: `pms-cfg-name`,
                    children: `Cycle name`
                }), (0, W.jsx)(`input`, {
                    id: `pms-cfg-name`,
                    className: `form-input`,
                    value: v,
                    maxLength: 255,
                    disabled: !M.name,
                    onChange: e => y(e.target.value),
                    "aria-invalid": P ? !0 : void 0,
                    "aria-describedby": P ? `pms-cfg-name-err` : void 0,
                    title: M.name ? void 0 : `This cycle is finished — its name cannot change`
                }), P ? (0, W.jsx)(`div`, {
                    id: `pms-cfg-name-err`,
                    className: `v-red`,
                    role: `alert`,
                    style: {
                        fontSize: 12,
                        marginTop: 4
                    },
                    children: P
                }) : null]
            }) : null, I ? (0, W.jsxs)(`div`, {
                className: `pms-frozen`,
                role: `note`,
                children: [`🔒 `, (0, W.jsxs)(`div`, {
                    children: [(0, W.jsx)(`b`, {
                        children: `Frozen at launch`
                    }), ` — participants, managers, switches, the stage list and the tenure threshold were snapshotted when the cycle opened (S0). Changing them mid-cycle would move scores under people’s feet; a save of those is refused (`, (0, W.jsx)(`code`, {
                        children: `409 CYCLE_LAUNCHED`
                    }), `). `, M.section_weights || M.curve_mode ? (0, W.jsxs)(W.Fragment, {
                        children: [`Section weights and the curve stay editable until calibration locks; edit `, (0, W.jsx)(`b`, {
                            children: `reminders`
                        }), ` from the stage timeline.`]
                    }) : (0, W.jsxs)(W.Fragment, {
                        children: [`Edit `, (0, W.jsx)(`b`, {
                            children: `reminders`
                        }), ` from the stage timeline instead.`]
                    }), M.stage_dates ? (0, W.jsxs)(W.Fragment, {
                        children: [` The `, (0, W.jsx)(`b`, {
                            children: `dates`
                        }), ` of a stage that has not closed can still move.`]
                    }) : null]
                })]
            }) : null, (0, W.jsx)(`div`, {
                className: `pms-sec-h`,
                children: `Stages`
            }), (0, W.jsx)(`div`, {
                "data-testid": `pms-cfg-stages`,
                children: h.map((e, t) => (0, W.jsxs)(`div`, {
                    className: `pms-ev-item pms-cfg-stage`,
                    "data-testid": `pms-cfg-stage`,
                    children: [(0, W.jsxs)(`span`, {
                        className: `pms-cfg-stage-main`,
                        children: [t + 1, `.`, M.stages ? (0, W.jsx)(`input`, {
                            className: `form-input pms-cfg-stage-name`,
                            "aria-label": `Stage ${t+1} name`,
                            value: e.name,
                            onChange: e => oe(t, e.target.value)
                        }) : (0, W.jsx)(`span`, {
                            children: e.name
                        }), G(e) ? (0, W.jsxs)(W.Fragment, {
                            children: [(0, W.jsxs)(`label`, {
                                className: `pms-kpi-sub pms-cfg-date`,
                                children: [`opens`, (0, W.jsx)(`input`, {
                                    type: `date`,
                                    className: `form-input`,
                                    "aria-label": `Stage ${t+1} opens on`,
                                    value: e.opens_on ? ? ``,
                                    max: e.due_on ? ? void 0,
                                    onChange: e => le(t, `opens_on`, e.target.value)
                                })]
                            }), (0, W.jsxs)(`label`, {
                                className: `pms-kpi-sub pms-cfg-date`,
                                children: [`due`, (0, W.jsx)(`input`, {
                                    type: `date`,
                                    className: `form-input`,
                                    "aria-label": `Stage ${t+1} due date`,
                                    value: e.due_on ? ? ``,
                                    min: e.opens_on ? ? void 0,
                                    onChange: e => le(t, `due_on`, e.target.value)
                                })]
                            })]
                        }) : (0, W.jsxs)(W.Fragment, {
                            children: [e.opens_on ? (0, W.jsxs)(`span`, {
                                className: `pms-kpi-sub`,
                                children: [`opens `, e.opens_on]
                            }) : null, e.due_on ? (0, W.jsxs)(`span`, {
                                className: `pms-kpi-sub`,
                                children: [`due `, e.due_on]
                            }) : null, e.status === `done` && F ? (0, W.jsx)(`span`, {
                                className: `pms-kpi-sub`,
                                children: `· closed`
                            }) : null]
                        })]
                    }), M.stages ? (0, W.jsx)(`span`, {
                        className: `pms-cfg-stage-rm`,
                        children: (0, W.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bxs`,
                            onClick: () => se(t),
                            disabled: h.length <= 2,
                            title: h.length <= 2 ? `A cycle needs at least 2 stages` : void 0,
                            children: `Remove`
                        })
                    }) : null]
                }, e.id))
            }), M.stages ? (0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bs bxs`,
                style: {
                    marginTop: 6
                },
                onClick: ce,
                disabled: h.length >= 12,
                title: h.length >= 12 ? `A cycle has at most 12 stages` : void 0,
                children: `＋ Add stage`
            }) : null, L && j ? (0, W.jsx)(`div`, {
                className: `v-red`,
                role: `alert`,
                style: {
                    fontSize: 12,
                    marginTop: 4
                },
                children: j
            }) : R.length > 0 && z ? (0, W.jsx)(`div`, {
                className: `v-red`,
                role: `alert`,
                style: {
                    fontSize: 12,
                    marginTop: 4
                },
                children: z
            }) : null, (M.stages || F) && B.length > 0 ? (0, W.jsxs)(`div`, {
                className: `pms-kpi-sub`,
                "data-testid": `pms-cfg-undated`,
                style: {
                    color: `#d97706`,
                    marginTop: 4
                },
                children: [B.length === 1 ? `“${B[0].name.trim()}” has` : `${B.length} stages have`, ` no due date — deadlines, T-7/T-3/T-1 reminders, escalation and late-save blocking will not run for `, B.length === 1 ? `it` : `them`, `.`]
            }) : null, (0, W.jsxs)(`div`, {
                className: `pms-sec-h`,
                style: {
                    marginTop: 14
                },
                children: [`Section weights (must total 100%)`, (0, W.jsx)(`span`, {
                    className: `pms-kpi-sub`,
                    style: {
                        fontWeight: 500,
                        marginLeft: 6
                    },
                    "data-testid": `pms-cfg-wsum`,
                    children: k === 100 ? (0, W.jsx)(`span`, {
                        style: {
                            color: `#16a34a`
                        },
                        children: `= 100 ✓`
                    }) : (0, W.jsxs)(`span`, {
                        style: {
                            color: `#d97706`
                        },
                        children: [`= `, k ? ? `?`, ` — must total 100`]
                    })
                })]
            }), (0, W.jsxs)(`div`, {
                className: `form-row`,
                children: [(0, W.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, W.jsx)(`label`, {
                        children: `Goals %`
                    }), (0, W.jsx)(`input`, {
                        className: `form-input`,
                        type: `number`,
                        min: 0,
                        max: 100,
                        value: l.goals,
                        onChange: ae(`goals`),
                        disabled: !M.section_weights,
                        "aria-label": `Goals %`
                    })]
                }), (0, W.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, W.jsx)(`label`, {
                        children: `Competencies %`
                    }), (0, W.jsx)(`input`, {
                        className: `form-input`,
                        type: `number`,
                        min: 0,
                        max: 100,
                        value: l.competencies,
                        onChange: ae(`competencies`),
                        disabled: !M.section_weights,
                        "aria-label": `Competencies %`
                    })]
                }), (0, W.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, W.jsx)(`label`, {
                        children: `Values %`
                    }), (0, W.jsx)(`input`, {
                        className: `form-input`,
                        type: `number`,
                        min: 0,
                        max: 100,
                        value: l.values,
                        onChange: ae(`values`),
                        disabled: !M.section_weights,
                        "aria-label": `Values %`
                    })]
                })]
            }), A ? (0, W.jsx)(`div`, {
                className: `v-red`,
                role: `alert`,
                style: {
                    fontSize: 12,
                    marginTop: -4
                },
                children: A
            }) : null, c && ee && !I ? (0, W.jsx)(`div`, {
                style: {
                    fontSize: 12,
                    opacity: .7
                },
                children: `This cycle is finished — its configuration cannot change.`
            }) : c && !I && !M.section_weights ? (0, W.jsx)(`div`, {
                style: {
                    fontSize: 12,
                    opacity: .7
                },
                children: `Weights and curve are final — calibration is locked.`
            }) : null, (0, W.jsx)(`div`, {
                className: `pms-sec-h`,
                style: {
                    marginTop: 6
                },
                children: `Eligibility & curve`
            }), (0, W.jsxs)(`div`, {
                className: `form-row`,
                children: [(0, W.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, W.jsx)(`label`, {
                        children: `Exclude tenure <`
                    }), (0, W.jsx)(`select`, {
                        className: `form-input`,
                        value: d,
                        "aria-label": `Exclude tenure <`,
                        onChange: e => f(Number(e.target.value)),
                        disabled: !M.exclude_tenure_days,
                        title: c && !M.exclude_tenure_days ? `The population was enrolled at launch — the threshold is frozen` : void 0,
                        children: re.map(e => (0, W.jsx)(`option`, {
                            value: e,
                            children: Cl(e)
                        }, e))
                    })]
                }), (0, W.jsx)(K, {
                    needs: `calib_norm`,
                    children: (0, W.jsxs)(`div`, {
                        className: `form-group`,
                        children: [(0, W.jsx)(`label`, {
                            children: `Forced curve`
                        }), (0, W.jsx)(`select`, {
                            className: `form-input`,
                            value: p,
                            "aria-label": `Forced curve`,
                            onChange: e => m(e.target.value),
                            disabled: !M.curve_mode,
                            children: wl.map(([e, t]) => (0, W.jsx)(`option`, {
                                value: e,
                                children: t
                            }, e))
                        })]
                    })
                })]
            }), c ? .period ? (0, W.jsxs)(W.Fragment, {
                children: [(0, W.jsx)(`div`, {
                    className: `pms-sec-h`,
                    style: {
                        marginTop: 6
                    },
                    children: `Review period`
                }), (0, W.jsxs)(`div`, {
                    className: `form-row`,
                    "data-testid": `pms-cfg-period`,
                    children: [(0, W.jsxs)(`div`, {
                        className: `form-group`,
                        children: [(0, W.jsx)(`label`, {
                            children: `Period start`
                        }), (0, W.jsx)(`input`, {
                            type: `date`,
                            className: `form-input`,
                            "aria-label": `Period start`,
                            value: S.start ? ? ``,
                            max: S.end ? ? void 0,
                            disabled: !c.editable.period,
                            onChange: e => C(t => ({ ...t,
                                start: e.target.value || null
                            }))
                        })]
                    }), (0, W.jsxs)(`div`, {
                        className: `form-group`,
                        children: [(0, W.jsx)(`label`, {
                            children: `Period end`
                        }), (0, W.jsx)(`input`, {
                            type: `date`,
                            className: `form-input`,
                            "aria-label": `Period end`,
                            value: S.end ? ? ``,
                            min: S.start ? ? void 0,
                            disabled: !c.editable.period,
                            onChange: e => C(t => ({ ...t,
                                end: e.target.value || null
                            }))
                        })]
                    })]
                }), O ? (0, W.jsx)(`div`, {
                    className: `v-red`,
                    role: `alert`,
                    style: {
                        fontSize: 12,
                        marginTop: -4
                    },
                    children: O
                }) : null]
            }) : null, c ? .eligibility ? (0, W.jsxs)(W.Fragment, {
                children: [(0, W.jsx)(`div`, {
                    className: `pms-sec-h`,
                    style: {
                        marginTop: 6
                    },
                    children: `Who is reviewed`
                }), (0, W.jsx)(xl, {
                    cycleId: e.id,
                    rule: b,
                    onChange: x,
                    editable: !!c.editable.eligibility
                })]
            }) : null]
        }) : null
    })
}

function Fl({
    cycleId: e,
    onAssign: t
}) {
    let {
        data: n,
        isLoading: r,
        isError: i
    } = ta(e), [a, o] = (0, U.useState)(!1), s = ia(), {
        fail: c,
        done: l
    } = $(), u = (t, n) => s.mutate({
        cycleId: e,
        employeeId: t.employee_id,
        excluded: n
    }, {
        onSuccess: () => l(n ? `Excluded from this cycle` : `Put back into this cycle`, t.name || `Employee ${t.employee_id}`),
        onError: c
    });
    if (r) return (0, W.jsx)(`div`, {
        className: `pms-kpi-sub`,
        style: {
            marginTop: 8
        },
        children: `Checking readiness…`
    });
    if (i || !n || n.terminal) return null;
    let d = n.people.slice(0, a ? n.people.length : 5);
    return (0, W.jsxs)(`div`, {
        "data-testid": `pms-cycle-readiness`,
        style: {
            marginTop: 10
        },
        children: [(0, W.jsx)(`div`, {
            className: `pms-sec-h`,
            children: n.launched ? `Reviewers` : `Launch readiness`
        }), (0, W.jsxs)(`div`, {
            className: `pms-kpi-sub`,
            children: [n.launched ? `${ua(n.participants,`participant`)} enrolled` : `${ua(n.participants,`participant`)} would be enrolled${n.skipped_tenure?` · ${n.skipped_tenure.toLocaleString(`en-IN`)} below the tenure threshold`:``}${n.skipped_rule?` · ${n.skipped_rule.toLocaleString(`en-IN`)} outside who this cycle reviews`:``}`, ` · `, (0, W.jsxs)(`b`, {
                style: {
                    color: n.without_manager ? `#d97706` : void 0
                },
                children: [n.without_manager.toLocaleString(`en-IN`), ` without a `, n.launched ? `reviewer` : `reporting manager`]
            })]
        }), n.without_manager ? (0, W.jsxs)(W.Fragment, {
            children: [(0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                style: {
                    marginTop: 4
                },
                children: n.launched ? `Their manager review has no owner. Assign a reviewer for each — the Directory’s current manager is suggested.` : `Fix their reporting manager in People before launching — the launch freezes each participant’s manager — or exclude them from this cycle. After launch HR can still assign a reviewer (an HR reviewer routes it to HR).`
            }), (0, W.jsx)(`ul`, {
                className: `pms-kpi-sub`,
                style: {
                    margin: `4px 0 0 18px`
                },
                "aria-label": `Participants without a manager`,
                children: d.map(e => (0, W.jsxs)(`li`, {
                    children: [e.name || `Employee ${e.employee_id}`, e.dept ? ` · ${e.dept}` : ``, e.profile_uu ? (0, W.jsxs)(W.Fragment, {
                        children: [` · `, (0, W.jsx)(`a`, {
                            href: _a(e.profile_uu),
                            target: `_blank`,
                            rel: `noreferrer`,
                            children: `Fix in People`
                        })]
                    }) : null, n.launched ? null : (0, W.jsxs)(W.Fragment, {
                        children: [` · `, (0, W.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bxs`,
                            disabled: s.isPending,
                            "aria-label": `Exclude ${e.name||e.employee_id} from this cycle`,
                            onClick: () => u(e, !0),
                            children: `Exclude`
                        })]
                    })]
                }, e.employee_id))
            }), n.people.length > 5 ? (0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bs bxs`,
                style: {
                    marginTop: 4
                },
                onClick: () => o(e => !e),
                children: a ? `Show fewer` : `View all ${n.people.length.toLocaleString(`en-IN`)}${n.people_truncated?`+`:``}`
            }) : null, n.launched && t ? (0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bp bxs`,
                style: {
                    marginTop: 6,
                    marginLeft: 6
                },
                onClick: t,
                children: `Assign reviewers`
            }) : null]
        }) : null, !n.launched && n.excluded ? .length ? (0, W.jsxs)(`div`, {
            className: `pms-kpi-sub`,
            style: {
                marginTop: 6
            },
            "data-testid": `pms-readiness-excluded`,
            children: [`Excluded from this cycle:`, ` `, n.excluded.map((e, t) => (0, W.jsxs)(`span`, {
                children: [t ? `, ` : ``, e.name || `Employee ${e.employee_id}`, ` `, (0, W.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bxs`,
                    disabled: s.isPending,
                    "aria-label": `Put ${e.name||e.employee_id} back into this cycle`,
                    onClick: () => u(e, !1),
                    children: `Put back`
                })]
            }, e.employee_id))]
        }) : null, n.undated_stages.length ? (0, W.jsxs)(`div`, {
            className: `pms-kpi-sub`,
            style: {
                marginTop: 6,
                color: `#d97706`
            },
            children: [`No due date: `, n.undated_stages.join(`, `), ` — deadlines, reminders and escalation will not run for these stages. Set them in Configure.`]
        }) : null]
    })
}

function Il({
    cycleId: e,
    person: t
}) {
    let {
        fail: n,
        done: r
    } = $(), i = ra(), [a, o] = (0, U.useState)(``), [s, c] = (0, U.useState)(null), l = na(a.trim().length >= 2 ? e : null, a), u = (l.data ? ? []).filter(e => e.employee_id !== t.employee_id), d = a => i.mutate({
        cycleId: e,
        employeeId: t.employee_id,
        reviewerId: a
    }, {
        onSuccess: e => r(`Reviewer assigned`, `${e.reviewer} will write ${t.name||`this`}’s manager review` + (e.manager_tasks_opened ? ` — the task is on their queue.` : `.`)),
        onError: n
    });
    return (0, W.jsxs)(`div`, {
        className: `pms-ev-item`,
        "data-testid": `pms-reviewer-row`,
        style: {
            flexWrap: `wrap`,
            gap: 6
        },
        children: [(0, W.jsxs)(`span`, {
            style: {
                minWidth: 180
            },
            children: [(0, W.jsx)(`b`, {
                children: t.name || `Employee ${t.employee_id}`
            }), t.dept ? (0, W.jsxs)(`span`, {
                className: `pms-kpi-sub`,
                children: [` · `, t.dept]
            }) : null]
        }), t.directory_manager_id ? (0, W.jsxs)(`button`, {
            type: `button`,
            className: `btn bs bxs`,
            disabled: i.isPending,
            title: `Their reporting manager in People today`,
            onClick: () => d(t.directory_manager_id),
            children: [`Use `, t.directory_manager || `Directory manager`]
        }) : null, (0, W.jsx)(`input`, {
            className: `form-input`,
            style: {
                width: 180,
                padding: `3px 6px`
            },
            placeholder: `Search a reviewer…`,
            "aria-label": `Reviewer for ${t.name||t.employee_id}`,
            value: a,
            maxLength: 64,
            onChange: e => {
                o(e.target.value), c(null)
            }
        }), u.length ? (0, W.jsxs)(`select`, {
            className: `form-input`,
            style: {
                width: 200,
                padding: `3px 6px`
            },
            "aria-label": `Matching employees`,
            value: s ? ? ``,
            onChange: e => c(Number(e.target.value) || null),
            children: [(0, W.jsx)(`option`, {
                value: ``,
                children: `Pick…`
            }), u.map(e => (0, W.jsxs)(`option`, {
                value: e.employee_id,
                children: [e.name, e.code ? ` (${e.code})` : ``, e.dept ? ` · ${e.dept}` : ``]
            }, e.employee_id))]
        }) : a.trim().length >= 2 && l.isFetched ? (0, W.jsx)(`span`, {
            className: `pms-kpi-sub`,
            children: `No active employee matches`
        }) : null, (0, W.jsx)(`button`, {
            type: `button`,
            className: `btn bp bxs`,
            disabled: s === null || i.isPending,
            onClick: () => s !== null && d(s),
            children: i.isPending ? `Assigning…` : `Assign`
        })]
    })
}

function Ll({
    cycleId: e,
    cycleName: t,
    onClose: n
}) {
    let {
        data: r
    } = ta(e);
    return (0, W.jsx)(T, {
        open: e !== null,
        onOpenChange: e => !e && n(),
        icon: `👤`,
        size: `wide`,
        title: `Assign reviewers — ${t}`,
        subtitle: `Participants launched without a reporting manager. The reviewer you assign writes their manager review for this cycle.`,
        footer: (0, W.jsx)(`div`, {
            style: {
                display: `flex`,
                justifyContent: `flex-end`,
                flex: 1
            },
            children: (0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: n,
                children: `Close`
            })
        }),
        children: (0, W.jsx)(`div`, {
            className: `pms-portal`,
            children: r ? r.people.length ? (0, W.jsxs)(W.Fragment, {
                children: [r.people_truncated ? (0, W.jsxs)(`div`, {
                    className: `pms-kpi-sub`,
                    style: {
                        marginBottom: 6
                    },
                    children: [`Showing the first `, r.people.length.toLocaleString(`en-IN`), ` of `, r.without_manager.toLocaleString(`en-IN`), ` — the list refreshes as you assign.`]
                }) : null, e === null ? null : r.people.map(t => (0, W.jsx)(Il, {
                    cycleId: e,
                    person: t
                }, t.employee_id))]
            }) : (0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                children: `Everyone in this cycle has a reviewer.`
            }) : (0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                children: `Loading…`
            })
        })
    })
}

function Rl() {
    let e = o();
    return () => {
        e.invalidateQueries({
            queryKey: [`pms`, `cycles`]
        }), e.invalidateQueries({
            queryKey: [`pms`, `shell`]
        }), e.invalidateQueries({
            queryKey: [`pms`, `tower`]
        })
    }
}

function zl() {
    return c({
        mutationFn: async ({
            cycleId: e,
            reason: t
        }) => (await l(`${Z}/cycles/${e}/`, {
            method: `DELETE`,
            body: JSON.stringify(t ? {
                reason: t
            } : {})
        })).data,
        onSuccess: Rl()
    })
}

function Bl() {
    return c({
        mutationFn: ({
            cycleId: e,
            archived: t
        }) => Q(`/cycles/${e}/archive/`, {
            archived: t
        }),
        onSuccess: Rl()
    })
}
var Vl = `DELETE`;

function Hl({
    cycle: e,
    onClose: t
}) {
    let {
        fail: n,
        done: r
    } = $(), i = zl(), [a, o] = (0, U.useState)(``), [s, c] = (0, U.useState)(``), l = a.trim() === Vl, u = s.trim().length > 500;
    return (0, W.jsx)(T, {
        open: !0,
        onOpenChange: e => !e && t(),
        icon: `🗑`,
        title: `Delete “${e.name}”?`,
        subtitle: `Only a Draft that was never launched and holds no goals, reviews or other records can be deleted.`,
        size: `narrow`,
        footer: (0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                justifyContent: `flex-end`
            },
            children: [(0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: t,
                children: `Cancel`
            }), (0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                style: {
                    background: `var(--danger)`,
                    borderColor: `var(--danger)`
                },
                disabled: !l || u || i.isPending,
                onClick: () => {
                    !l || u || i.isPending || i.mutate({
                        cycleId: e.id,
                        reason: s.trim() || void 0
                    }, {
                        onSuccess: () => {
                            r(`Draft cycle deleted`, `${e.name} — the deletion is recorded in Trust & Audit.`), t()
                        },
                        onError: n
                    })
                },
                title: l ? void 0 : `Type ${Vl} to confirm`,
                children: i.isPending ? `Deleting…` : `Delete draft`
            })]
        }),
        children: (0, W.jsxs)(`div`, {
            className: `pms-portal`,
            children: [(0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                style: {
                    marginBottom: 10
                },
                children: `Its stage plan and any pre-launch enrolment go with it. This cannot be undone. A launched cycle is never deleted — once it is signed off it can be archived instead.`
            }), (0, W.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, W.jsx)(`label`, {
                    htmlFor: `pms-del-reason`,
                    children: `Reason (optional)`
                }), (0, W.jsx)(`input`, {
                    id: `pms-del-reason`,
                    className: `form-input`,
                    value: s,
                    maxLength: 500,
                    placeholder: `e.g. created by mistake`,
                    onChange: e => c(e.target.value)
                })]
            }), (0, W.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, W.jsxs)(`label`, {
                    htmlFor: `pms-del-confirm`,
                    children: [`Type `, Vl, ` to confirm`]
                }), (0, W.jsx)(`input`, {
                    id: `pms-del-confirm`,
                    className: `form-input`,
                    value: a,
                    autoComplete: `off`,
                    onChange: e => o(e.target.value)
                })]
            })]
        })
    })
}

function Ul({
    cycle: e,
    onClose: t
}) {
    let {
        fail: n,
        done: r
    } = $(), i = Bl(), a = !e.archived;
    return (0, W.jsx)(_, {
        open: !0,
        title: a ? `Archive “${e.name}”?` : `Restore “${e.name}”?`,
        message: a ? `It leaves the cycle list, the cycle picker and the default cycle. Nothing is deleted — its ratings, reviews and audit trail stay on record, and it can be restored.` : `It returns to the cycle list and the cycle picker.`,
        confirmLabel: a ? `Archive` : `Restore`,
        onConfirm: () => {
            i.mutateAsync({
                cycleId: e.id,
                archived: a
            }).then(() => r(a ? `Cycle archived` : `Cycle restored`, a ? `${e.name} is hidden from the cycle list and the cycle picker — still on record for audit.` : `${e.name} is back in the cycle list.`), n)
        },
        onCancel: t
    })
}

function Wl({
    open: e,
    onClose: t
}) {
    let {
        on: n
    } = he(), r = n(`cadence_multi`), {
        fail: i,
        done: a
    } = $(), o = yl(), [s, c] = (0, U.useState)({
        cadence: r ? `Monthly` : `Annual`,
        start: ``,
        end: ``,
        name: ``,
        anniversary: !1
    }), [l, u] = (0, U.useState)(null), d = r ? rl : [`Annual`], f = _l(s.start, s.end, s.cadence), p = f ? 0 : gl(s.start, s.end, s.cadence), m = e => {
        c(t => ({ ...t,
            ...e
        })), u(null)
    }, h = () => ({
        cadence: s.cadence,
        period_start: s.start,
        period_end: s.end,
        ...s.name.trim() ? {
            name: s.name.trim()
        } : {},
        anniversary: r && s.anniversary
    }), g = () => {
        u(null), t()
    };
    return (0, W.jsxs)(T, {
        open: e,
        onOpenChange: e => !e && g(),
        icon: `🗓️`,
        title: `Generate cycles`,
        subtitle: `Split a review period into dated Draft cycles in one step.`,
        size: `narrow`,
        footer: (0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                justifyContent: `flex-end`
            },
            children: [(0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: g,
                children: `Cancel`
            }), l ? (0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                disabled: o.isPending || !!f,
                onClick: () => o.mutate(h(), {
                    onSuccess: e => {
                        a(`Cycles created`, `${e.count} ${s.cadence} cycles in Draft — configure and launch each when it is due.`), g()
                    },
                    onError: i
                }),
                children: o.isPending ? `Creating…` : `Create ${p} Draft${p===1?``:`s`}`
            }) : (0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                disabled: o.isPending || !!f,
                title: f || void 0,
                onClick: () => o.mutate({ ...h(),
                    dry_run: !0
                }, {
                    onSuccess: e => u(e.plan ? ? []),
                    onError: i
                }),
                children: o.isPending ? `Checking…` : `Preview`
            })]
        }),
        children: [(0, W.jsxs)(`div`, {
            className: `form-row`,
            children: [(0, W.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, W.jsx)(`label`, {
                    children: `Cadence`
                }), (0, W.jsx)(`select`, {
                    className: `form-input`,
                    "aria-label": `Cadence`,
                    value: s.cadence,
                    onChange: e => m({
                        cadence: e.target.value
                    }),
                    children: d.map(e => (0, W.jsx)(`option`, {
                        children: e
                    }, e))
                })]
            }), (0, W.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, W.jsx)(`label`, {
                    children: `Name prefix`
                }), (0, W.jsx)(`input`, {
                    className: `form-input`,
                    "aria-label": `Name prefix`,
                    maxLength: 120,
                    placeholder: s.anniversary ? `Anniversary` : s.cadence,
                    value: s.name,
                    onChange: e => m({
                        name: e.target.value
                    })
                })]
            })]
        }), (0, W.jsxs)(`div`, {
            className: `form-row`,
            children: [(0, W.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, W.jsx)(`label`, {
                    children: `Period start`
                }), (0, W.jsx)(`input`, {
                    type: `date`,
                    className: `form-input`,
                    "aria-label": `Period start`,
                    value: s.start,
                    onChange: e => m({
                        start: e.target.value
                    })
                })]
            }), (0, W.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, W.jsx)(`label`, {
                    children: `Period end`
                }), (0, W.jsx)(`input`, {
                    type: `date`,
                    className: `form-input`,
                    "aria-label": `Period end`,
                    value: s.end,
                    min: s.start || void 0,
                    onChange: e => m({
                        end: e.target.value
                    })
                })]
            })]
        }), r ? (0, W.jsxs)(`label`, {
            className: `pms-kpi-sub`,
            style: {
                display: `inline-flex`,
                gap: 6,
                alignItems: `center`
            },
            children: [(0, W.jsx)(`input`, {
                type: `checkbox`,
                "aria-label": `Anniversary cycles`,
                checked: s.anniversary,
                onChange: e => m({
                    anniversary: e.target.checked
                })
            }), `Anniversary cycles — each reviews the employees whose joining anniversary falls inside it`]
        }) : null, (0, W.jsx)(`div`, {
            className: `pms-kpi-sub`,
            role: f && s.start && s.end ? `alert` : void 0,
            style: {
                marginTop: 6
            },
            "data-testid": `pms-generate-summary`,
            children: f || `${p} ${s.cadence} cycle${p===1?``:`s`} will be created in Draft, each with its stages dated across its own period.`
        }), l ? (0, W.jsx)(`ul`, {
            className: `pms-kpi-sub`,
            style: {
                margin: `6px 0 0 18px`,
                maxHeight: 180,
                overflowY: `auto`
            },
            "aria-label": `Cycles to create`,
            children: l.map(e => (0, W.jsxs)(`li`, {
                children: [e.name, ` · `, e.start, ` → `, e.end]
            }, e.name))
        }) : null]
    })
}
var Gl = [`Off — guidance only`, `On — enforce`];

function Kl(e) {
    let t = [...e.config ? .stages ? ? []].sort((e, t) => e.seq - t.seq).map(e => e.label),
        n = t.length ? t : Pe,
        r = n.length - 1,
        i = (e.status || ``).trim().toLowerCase();
    if (i.startsWith(`draft`)) return {
        kind: `draft`,
        idx: -1,
        atEnd: !1,
        labels: n
    };
    if (i.startsWith(`signed off`) || i.startsWith(`closed`)) return {
        kind: `terminal`,
        idx: r,
        atEnd: !0,
        labels: n
    };
    if (i.startsWith(`rolling`)) return {
        kind: `live`,
        idx: 0,
        atEnd: !1,
        labels: n
    };
    if (i.startsWith(`active`)) {
        let t = e.status.includes(`·`) ? e.status.slice(e.status.indexOf(`·`) + 1).trim() : ``,
            i = n.indexOf(t);
        if (i >= 0) return {
            kind: `live`,
            idx: i,
            atEnd: i === r,
            labels: n
        }
    }
    return {
        kind: `terminal`,
        idx: r,
        atEnd: !0,
        labels: n
    }
}

function ql({
    createSignal: e = 0
}) {
    let {
        toast: t,
        fail: n,
        done: r
    } = $(), {
        data: i,
        isError: a,
        error: o,
        refetch: s
    } = Wi(), c = Ki(), l = qi(), u = Ji(), d = Gi(), f = Yi(), {
        on: p
    } = he(), [m, h] = (0, U.useState)(null), [g, v] = (0, U.useState)(null), [y, b] = (0, U.useState)(!1), [x, S] = (0, U.useState)(null), [C, w] = (0, U.useState)(!1), [E, D] = (0, U.useState)(null), [O, k] = (0, U.useState)(null), [A, j] = (0, U.useState)(null), [M, N] = (0, U.useState)(null), P = ta(M ? .kind === `launch` ? M.cycle.id : null), [F, I] = (0, U.useState)(null), [L, R] = (0, U.useState)(() => new Set), z = (0, U.useRef)(new Set);
    if ((0, U.useEffect)(() => {
            e > 0 && S({
                name: ``,
                type: `Annual`,
                forcedCurve: !1
            })
        }, [e]), a && !i) return (0, W.jsx)(Ve, {
        what: `cycles`,
        error: o,
        onRetry: () => void s()
    });
    if (!i) return null;
    let {
        cycles: B,
        kpis: V
    } = i, ee = `timeline` in i ? i.timeline ? ? null : null, H = E == null ? null : B.find(e => e.id === E) ? ? null, te = O == null ? null : B.find(e => e.id === O) ? ? null, ne = B.filter(e => e.archived).length, re = y ? B : B.filter(e => !e.archived), ie = e => e.includes(`Active`) ? (0, W.jsx)(q, {
        cls: `cp`,
        children: e
    }) : e === `Draft` ? (0, W.jsx)(q, {
        cls: `cl`,
        children: e
    }) : e === `Signed off` ? (0, W.jsx)(q, {
        cls: `ci`,
        children: e
    }) : (0, W.jsx)(W.Fragment, {
        children: e
    }), ae = async e => {
        if (!z.current.has(e.id)) {
            z.current.add(e.id), R(new Set(z.current));
            try {
                r(`Cycle cloned`, `${(await l.mutateAsync(e.id)).name??`${e.name} (copy)`} created in Draft — stages reset, no participants carried over.`)
            } catch (e) {
                n(e)
            } finally {
                z.current.delete(e.id), R(new Set(z.current))
            }
        }
    }, oe = () => {
        x && c.mutate({
            name: x.name,
            type: p(`cadence_multi`) ? x.type : `Annual`,
            forced_curve: p(`calib_norm`) && x.forcedCurve,
            ...x.start ? {
                period_start: x.start
            } : {},
            ...x.end ? {
                period_end: x.end
            } : {}
        }, {
            onSuccess: e => {
                S(null), r(`Cycle created`, `${x.name} is in Draft.`);
                let t = e ? .id;
                typeof t == `number` && k(t)
            },
            onError: n
        })
    }, se = e => u.mutate({
        cycleId: e.id,
        expectedStatus: e.status
    }, {
        onSuccess: t => {
            let n = t,
                i = Xn.safeParse(n.enrollment);
            r(Kl(e).kind === `live` ? `Stage advanced` : `Cycle launched`, fa(e.name, n.stage_label ? ? `next stage`, i.success ? i.data : void 0))
        },
        onError: n
    }), ce = e => d.mutate(e.id, {
        onSuccess: () => {
            r(`Cycle signed off`, e.name), D(null)
        },
        onError: n
    }), le = e => f.mutate({
        cycleId: e.id
    }, {
        onSuccess: e => t(ls(e)),
        onError: n
    }), G = H ? Kl(H) : null, ue = x ? .name.trim().toLowerCase() ? ? ``, de = ue !== `` && B.some(e => e.name.trim().toLowerCase() === ue), fe = x && p(`cadence_multi`) ? x.type : `Annual`, pe = x ? ml({
        start: x.start || null,
        end: x.end || null
    }, fe) : ``, me = (e, t) => {
        D(null), N({
            kind: e,
            cycle: t
        })
    }, ge = (() => {
        if (!M) return null;
        let {
            kind: e,
            cycle: t
        } = M;
        if (e === `clone`) return {
            title: `Clone “${t.name}”?`,
            message: `This creates a new Draft with the same stage plan — no participants, goals or reviews are copied. A Draft nobody has used yet can be deleted from Manage.`,
            confirmLabel: `Clone`
        };
        let n = Kl(t);
        if (e === `launch`) return {
            title: `Launch “${t.name}”?`,
            message: `This enrolls all eligible employees now and opens ${n.labels[0]??`the first stage`}. The stage list, who is reviewed and the tenure threshold freeze, and a launch cannot be undone.` + (P.data ? ` ${da(P.data)}` : P.isLoading ? ` Checking who has no reporting manager…` : ``),
            confirmLabel: `🚀 Launch cycle`
        };
        let r = n.labels[n.idx] ? ? `the current stage`,
            i = ee ? .cycle_id === t.id ? ee.stages.find(e => e.state === `now`) : void 0,
            a = i ? .pct_done == null ? `` : `${r} is ${i.pct_done}% done. `;
        return {
            title: `Advance “${t.name}” to ${n.labels[n.idx+1]??`the next stage`}?`,
            message: `${a}${r} closes for everyone, and there is no way back to it.`,
            confirmLabel: `Advance stage →`
        }
    })();
    return (0, W.jsxs)(W.Fragment, {
        children: [(0, W.jsxs)(`div`, {
            className: `pms-kpis`,
            children: [(0, W.jsx)(J, {
                label: (0, W.jsx)(W.Fragment, {
                    children: `🔄 Active cycles`
                }),
                value: V ? .active.value ? ? `—`,
                sub: V ? .active.sub ? ? `—`,
                valColor: `var(--accent)`
            }), (0, W.jsx)(J, {
                label: (0, W.jsx)(W.Fragment, {
                    children: `👥 In-flight participants`
                }),
                value: V ? .in_flight.value ? ? `—`,
                sub: V ? .in_flight.sub ? ? `—`,
                cls: `k-blue`,
                valColor: `var(--info)`
            }), (0, W.jsx)(J, {
                label: (0, W.jsx)(W.Fragment, {
                    children: `✅ Avg completion`
                }),
                value: V ? .completion.value ? ? `—`,
                sub: V ? .completion.sub ? ? `—`,
                cls: `k-green`,
                valColor: `var(--success)`
            }), (0, W.jsx)(J, {
                label: (0, W.jsx)(W.Fragment, {
                    children: `⏰ Next deadline`
                }),
                value: V ? .deadline.value ? ? `—`,
                sub: V ? .deadline.sub ? ? `—`,
                cls: `k-orange`,
                valColor: `var(--warning)`
            })]
        }), (0, W.jsxs)(Y, {
            title: `Review cycles`,
            aside: (0, W.jsxs)(`span`, {
                style: {
                    display: `inline-flex`,
                    gap: 8,
                    alignItems: `center`
                },
                children: [ne > 0 ? (0, W.jsxs)(`label`, {
                    className: `pms-kpi-sub`,
                    style: {
                        display: `inline-flex`,
                        gap: 4,
                        alignItems: `center`
                    },
                    children: [(0, W.jsx)(`input`, {
                        type: `checkbox`,
                        checked: y,
                        onChange: e => b(e.target.checked)
                    }), `Show archived (`, ne, `)`]
                }) : null, (0, W.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    title: `Split a review period into dated Draft cycles (KE-10534)`,
                    onClick: () => w(!0),
                    children: `🗓️ Generate cycles`
                }), (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    onClick: () => S({
                        name: ``,
                        type: `Annual`,
                        forcedCurve: !1
                    }),
                    children: `＋ New cycle`
                })]
            }),
            children: [(0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                style: {
                    marginBottom: 10
                },
                children: `No-code builder: stages · eligibility · forms · weights · curve choice · reminders. Clone last cycle to launch in <1hr.`
            }), (0, W.jsxs)(`table`, {
                className: `pms-t`,
                children: [(0, W.jsx)(`thead`, {
                    children: (0, W.jsxs)(`tr`, {
                        children: [(0, W.jsx)(`th`, {
                            children: `Cycle`
                        }), (0, W.jsx)(`th`, {
                            children: `Type`
                        }), (0, W.jsx)(`th`, {
                            children: `Status`
                        }), (0, W.jsx)(`th`, {
                            children: `Population`
                        }), (0, W.jsx)(`th`, {})]
                    })
                }), (0, W.jsx)(`tbody`, {
                    children: re.map(e => (0, W.jsxs)(`tr`, {
                        children: [(0, W.jsxs)(`td`, {
                            children: [(0, W.jsx)(`b`, {
                                children: e.name
                            }), e.archived ? (0, W.jsxs)(W.Fragment, {
                                children: [` `, (0, W.jsx)(q, {
                                    cls: `cl`,
                                    children: `Archived`
                                })]
                            }) : null]
                        }), (0, W.jsx)(`td`, {
                            children: (0, W.jsx)(q, {
                                cls: `ci`,
                                children: e.type
                            })
                        }), (0, W.jsx)(`td`, {
                            children: ie(e.status)
                        }), (0, W.jsx)(`td`, {
                            children: e.population
                        }), (0, W.jsxs)(`td`, {
                            style: {
                                textAlign: `right`
                            },
                            children: [(0, W.jsx)(`button`, {
                                className: `btn bp bxs`,
                                onClick: () => D(e.id),
                                children: `Manage`
                            }), ` `, (0, W.jsx)(`button`, {
                                className: `btn bs bxs`,
                                onClick: () => k(e.id),
                                children: `Configure`
                            }), ` `, (0, W.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                disabled: L.has(e.id),
                                title: `Duplicate this cycle's stage plan as a new Draft`,
                                onClick: () => N({
                                    kind: `clone`,
                                    cycle: e
                                }),
                                children: L.has(e.id) ? `Cloning…` : `Clone`
                            })]
                        })]
                    }, e.id))
                })]
            }), (0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                style: {
                    marginTop: 8
                },
                children: `Sign-off requires calibration to be locked first — the server rejects an out-of-order sign-off.`
            })]
        }), ee ? (0, W.jsx)(`div`, {
            "data-pms-timeline": !0,
            children: (0, W.jsx)(us, {
                timeline: ee,
                canEdit: !0
            })
        }) : null, (0, W.jsx)(T, {
            open: x !== null,
            onOpenChange: e => !e && S(null),
            icon: `🔄`,
            title: `New review cycle`,
            subtitle: `Create a cycle — configure stages, weights and eligibility after.`,
            size: `narrow`,
            footer: (0, W.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    justifyContent: `flex-end`
                },
                children: [(0, W.jsx)(`button`, {
                    className: `btn bs bsm`,
                    onClick: () => S(null),
                    children: `Cancel`
                }), (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    disabled: c.isPending || !x ? .name.trim() || !!pe,
                    title: pe || void 0,
                    onClick: oe,
                    children: c.isPending ? `Creating…` : `Create & configure`
                })]
            }),
            children: x ? (0, W.jsxs)(W.Fragment, {
                children: [(0, W.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, W.jsx)(`label`, {
                        children: `Cycle name`
                    }), (0, W.jsx)(`input`, {
                        className: `form-input`,
                        placeholder: `e.g. FY26–27 Annual`,
                        maxLength: 255,
                        value: x.name,
                        "aria-describedby": de ? `pms-cycle-name-dup` : void 0,
                        onChange: e => S({ ...x,
                            name: e.target.value
                        })
                    }), de ? (0, W.jsx)(`div`, {
                        id: `pms-cycle-name-dup`,
                        role: `alert`,
                        style: {
                            fontSize: 12,
                            marginTop: 4,
                            color: `#d97706`
                        },
                        children: `A cycle with this name already exists — use a name you can tell apart.`
                    }) : null]
                }), (0, W.jsxs)(`div`, {
                    className: `form-row`,
                    children: [(0, W.jsxs)(`div`, {
                        className: `form-group`,
                        children: [(0, W.jsx)(`label`, {
                            children: `Type`
                        }), (0, W.jsx)(`select`, {
                            className: `form-input`,
                            value: x.type,
                            "aria-label": `Type`,
                            onChange: e => S({ ...x,
                                type: e.target.value
                            }),
                            children: (p(`cadence_multi`) ? nl : [`Annual`]).map(e => (0, W.jsx)(`option`, {
                                children: e
                            }, e))
                        })]
                    }), (0, W.jsx)(K, {
                        needs: `calib_norm`,
                        children: (0, W.jsxs)(`div`, {
                            className: `form-group`,
                            children: [(0, W.jsx)(`label`, {
                                children: `Forced curve`
                            }), (0, W.jsx)(`select`, {
                                className: `form-input`,
                                value: x.forcedCurve ? Gl[1] : Gl[0],
                                "aria-label": `Forced curve`,
                                onChange: e => S({ ...x,
                                    forcedCurve: e.target.value === Gl[1]
                                }),
                                children: Gl.map(e => (0, W.jsx)(`option`, {
                                    children: e
                                }, e))
                            })]
                        })
                    })]
                }), al[fe] ? (0, W.jsx)(`div`, {
                    className: `pms-kpi-sub`,
                    style: {
                        marginTop: -4
                    },
                    children: al[fe]
                }) : null, (0, W.jsxs)(`div`, {
                    className: `form-row`,
                    children: [(0, W.jsxs)(`div`, {
                        className: `form-group`,
                        children: [(0, W.jsx)(`label`, {
                            children: `Period start`
                        }), (0, W.jsx)(`input`, {
                            type: `date`,
                            className: `form-input`,
                            "aria-label": `Period start`,
                            value: x.start ? ? ``,
                            onChange: e => S({ ...x,
                                start: e.target.value
                            })
                        })]
                    }), (0, W.jsxs)(`div`, {
                        className: `form-group`,
                        children: [(0, W.jsxs)(`label`, {
                            children: [`Period end`, fe === `Continuous` ? ` (optional)` : ``]
                        }), (0, W.jsx)(`input`, {
                            type: `date`,
                            className: `form-input`,
                            "aria-label": `Period end`,
                            value: x.end ? ? ``,
                            min: x.start || void 0,
                            onChange: e => S({ ...x,
                                end: e.target.value
                            })
                        })]
                    })]
                }), pe ? (0, W.jsx)(`div`, {
                    className: `v-red`,
                    role: `alert`,
                    style: {
                        fontSize: 12,
                        marginTop: -4
                    },
                    children: pe
                }) : null, (0, W.jsx)(`div`, {
                    className: `pms-kpi-sub`,
                    children: `Configure stages, forms, weights & who is reviewed after creating.`
                })]
            }) : null
        }), (0, W.jsx)(T, {
            open: H !== null,
            onOpenChange: e => !e && D(null),
            icon: `🔄`,
            title: `Manage — ${H?.name??``}`,
            subtitle: H ? [H.status, H.population ? `${H.population} participants` : ``, H.type].filter(Boolean).join(` · `) : ``,
            footer: H && G ? (0, W.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    justifyContent: `flex-end`
                },
                children: [(0, W.jsx)(`button`, {
                    className: `btn bs bsm`,
                    onClick: () => D(null),
                    children: `Close`
                }), G.kind === `draft` ? (0, W.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    style: {
                        color: `var(--danger)`
                    },
                    onClick: () => {
                        D(null), h(H)
                    },
                    children: `Delete draft`
                }) : G.kind === `terminal` ? (0, W.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    onClick: () => {
                        D(null), v(H)
                    },
                    children: H.archived ? `Restore to list` : `Archive`
                }) : null, G.kind === `live` ? (0, W.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    disabled: f.isPending,
                    title: `Notify everyone who has not finished the current stage`,
                    onClick: () => le(H),
                    children: f.isPending ? `Sending…` : `Send reminders`
                }) : null, G.kind === `draft` ? (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    disabled: u.isPending,
                    onClick: () => me(`launch`, H),
                    children: `🚀 Launch cycle`
                }) : G.kind === `live` && G.atEnd ? (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    disabled: d.isPending,
                    onClick: () => ce(H),
                    children: `Close cycle`
                }) : G.kind === `live` ? (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    disabled: u.isPending,
                    onClick: () => me(`advance`, H),
                    children: `Advance stage →`
                }) : null]
            }) : null,
            children: H && G ? (0, W.jsxs)(`div`, {
                className: `pms-portal`,
                children: [G.kind === `draft` ? (0, W.jsxs)(`div`, {
                    className: `pms-ai`,
                    style: {
                        marginTop: 10
                    },
                    children: [(0, W.jsx)(`span`, {
                        className: `pms-ai-badge`,
                        children: `Draft`
                    }), (0, W.jsxs)(`div`, {
                        className: `pms-muted`,
                        children: [`Not launched. Launching opens `, G.labels[0] ? ? `Goal-setting`, ` for all eligible participants.`]
                    })]
                }) : G.kind === `terminal` ? (0, W.jsxs)(`div`, {
                    className: `pms-ai`,
                    style: {
                        marginTop: 10
                    },
                    children: [(0, W.jsx)(`span`, {
                        className: `pms-ai-badge`,
                        children: H.status
                    }), (0, W.jsx)(`div`, {
                        className: `pms-muted`,
                        children: `This cycle has concluded — no lifecycle actions remain.`
                    })]
                }) : (0, W.jsxs)(W.Fragment, {
                    children: [(0, W.jsx)(`div`, {
                        style: {
                            margin: `12px 0`
                        },
                        children: (0, W.jsx)(Fe, {
                            current: G.idx,
                            stages: G.labels
                        })
                    }), (0, W.jsxs)(`div`, {
                        className: `pms-sec-h`,
                        children: [`Current stage: `, G.labels[G.idx] ? ? `Done`]
                    }), (0, W.jsx)(`div`, {
                        className: `pms-kpi-sub`,
                        children: G.atEnd ? `Final stage — sign-off in progress.` : `Advance when the current stage completes; reminders nudge anyone behind.`
                    })]
                }), G.kind === `terminal` ? null : (0, W.jsx)(Fl, {
                    cycleId: H.id,
                    onAssign: G.kind === `live` ? () => {
                        D(null), I(H)
                    } : void 0
                })]
            }) : null
        }), (0, W.jsx)(Pl, {
            cycle: te,
            takenNames: B.filter(e => e.id !== te ? .id).map(e => e.name),
            onEditReminders: te && Kl(te).kind !== `terminal` ? () => {
                k(null), j(te.id)
            } : void 0,
            onClose: () => k(null)
        }, te ? .id ? ? `none`), (0, W.jsx)(_, {
            open: M !== null,
            title: ge ? .title ? ? ``,
            message: ge ? .message,
            confirmLabel: ge ? .confirmLabel,
            onConfirm: () => {
                M && (M.kind === `clone` ? ae(M.cycle) : se(M.cycle))
            },
            onCancel: () => N(null)
        }), m ? (0, W.jsx)(Hl, {
            cycle: m,
            onClose: () => h(null)
        }, m.id) : null, g ? (0, W.jsx)(Ul, {
            cycle: g,
            onClose: () => v(null)
        }, g.id) : null, C ? (0, W.jsx)(Wl, {
            open: !0,
            onClose: () => w(!1)
        }) : null, (0, W.jsx)(Ll, {
            cycleId: F ? .id ? ? null,
            cycleName: F ? .name ? ? ``,
            onClose: () => I(null)
        }), (0, W.jsx)(es, {
            cycleId: A,
            initial: A !== null && ee ? .cycle_id === A ? ee.reminders : void 0,
            onClose: () => j(null)
        })]
    })
}
var Jl = `/kapi/v1/pms`;

function Yl(e) {
    return s({
        queryKey: e ? [`pms`, `comp`, e] : [`pms`, `comp`],
        queryFn: async () => {
            let t = await l(`${Jl}/comp/${e?`?cycle_id=${e}`:``}`);
            return Mt.parse(t).data
        },
        staleTime: 6e4
    })
}

function Xl() {
    let e = o();
    return c({
        mutationFn: e => Q(`/cycles/${e}/comp-handoff/`),
        onSuccess: () => {
            for (let t of [`comp`, `comp-handoff`]) e.invalidateQueries({
                queryKey: [`pms`, t]
            })
        }
    })
}

function Zl(e, t) {
    return s({
        queryKey: [`pms`, `letters`, e, t],
        enabled: e != null && t != null,
        queryFn: async () => {
            let n = await l(`${Jl}/letters/${e}/?cycle=${t}`);
            return jt.parse(n).data
        },
        staleTime: 6e4,
        retry: !1
    })
}

function Ql() {
    let e = o();
    return c({
        mutationFn: e => Q(`/comp/reconcile/${e}/repush/`),
        onSuccess: () => {
            for (let t of [`comp`, `comp-handoff`, `audit`]) e.invalidateQueries({
                queryKey: [`pms`, t]
            })
        }
    })
}

function $l() {
    let e = o();
    return c({
        mutationFn: ({
            rowId: e,
            reason: t
        }) => Q(`/comp/reconcile/${e}/dismiss/`, {
            reason: t
        }),
        onSuccess: () => {
            for (let t of [`comp`, `comp-handoff`, `audit`]) e.invalidateQueries({
                queryKey: [`pms`, t]
            })
        }
    })
}

function eu(e = !0) {
    return s({
        queryKey: [`pms`, `comp-bands`],
        enabled: e,
        queryFn: async () => {
            let e = await l(`${Jl}/comp/bands/`);
            return Nt.parse(e).data
        },
        staleTime: 6e4
    })
}

function tu() {
    let e = o();
    return c({
        mutationFn: e => tr(`/comp/bands/`, {
            bands: e
        }),
        onSuccess: () => {
            for (let t of [`comp`, `comp-bands`, `comp-handoff`, `audit`]) e.invalidateQueries({
                queryKey: [`pms`, t]
            })
        }
    })
}

function nu(e) {
    return s({
        queryKey: [`pms`, `comp-handoff`, e],
        enabled: e != null && e > 0,
        queryFn: async () => {
            let t = await l(`${Jl}/cycles/${e}/comp-handoff/`);
            return Ft.parse(t).data
        },
        staleTime: 6e4,
        retry: !1
    })
}

function ru(e, t) {
    let n = new Map((e ? ? []).map(e => [e.band, e])),
        r = e => e == null ? `` : String(e);
    return t.map(e => {
        let t = n.get(e);
        return {
            band: e,
            inc_min: r(t ? .inc_min),
            inc_max: r(t ? .inc_max),
            bonus_pct: r(t ? .bonus_pct)
        }
    })
}

function iu(e, t) {
    let n = e.trim();
    if (!/^\d+(\.\d+)?$/.test(n)) return `bad`;
    let r = Number(n);
    return Number.isFinite(r) ? r < 0 || r > t ? `range` : Math.round(r * 100) === r * 100 ? r : `dp` : `bad`
}

function au(e, t) {
    let {
        inc_max_pct: n,
        bonus_max_pct: r
    } = t, i = [];
    for (let t of e) {
        if (!t.inc_min.trim() && !t.inc_max.trim() && !t.bonus_pct.trim()) continue;
        if (!t.inc_min.trim() || !t.inc_max.trim()) return {
            error: `${t.band}: enter both the minimum and the maximum increment`
        };
        let e = iu(t.inc_min, n),
            a = iu(t.inc_max, n);
        for (let r of [e, a]) {
            if (r === `bad`) return {
                error: `${t.band}: the increment must be a number`
            };
            if (r === `range`) return {
                error: `${t.band}: the increment must be between 0 and ${n}%`
            };
            if (r === `dp`) return {
                error: `${t.band}: at most two decimals`
            }
        }
        if (e > a) return {
            error: `${t.band}: the minimum increment cannot exceed the maximum`
        };
        let o = null;
        if (t.bonus_pct.trim()) {
            let e = iu(t.bonus_pct, r);
            if (e === `bad`) return {
                error: `${t.band}: the bonus target must be a number`
            };
            if (e === `range`) return {
                error: `${t.band}: the bonus target must be between 0 and ${r}%`
            };
            if (e === `dp`) return {
                error: `${t.band}: at most two decimals`
            };
            o = e
        }
        i.push({
            band: t.band,
            inc_min: e,
            inc_max: a,
            bonus_pct: o
        })
    }
    return {
        bands: i
    }
}

function ou({
    config: e,
    onClose: t
}) {
    let n = eu(),
        r = n.data,
        i = tu(),
        {
            done: a,
            fail: o
        } = $(),
        [s, c] = (0, U.useState)(null),
        l = s ? ? (r ? ru(e ? ? r.bands, r.labels) : []),
        [u, d] = (0, U.useState)(null),
        f = (e, t, n) => {
            d(null), c(l.map((r, i) => i === e ? { ...r,
                [t]: n
            } : r))
        },
        p = () => {
            if (!r) return;
            let e = au(l, r.limits);
            if (`error` in e) {
                d(e.error);
                return
            }
            i.mutate(e.bands, {
                onSuccess: () => {
                    a(`Increment bands saved`, `The mapping and the next Payroll push use these ranges.`), t()
                },
                onError: o
            })
        },
        m = (e, t, n, r) => (0, W.jsx)(`input`, {
            className: `form-input`,
            inputMode: `decimal`,
            style: {
                width: 72
            },
            "aria-label": `${l[e].band} ${n}`,
            value: l[e][t],
            placeholder: `—`,
            maxLength: 6,
            title: `0–${r}%`,
            onChange: n => f(e, t, n.target.value)
        });
    return (0, W.jsx)(T, {
        open: !0,
        onOpenChange: e => !e && t(),
        icon: `📊`,
        title: `Rating → increment bands`,
        subtitle: `Recommended ranges PMS sends to Payroll with each rating. Payroll still sets the actual %.`,
        footer: (0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                justifyContent: `flex-end`
            },
            children: [(0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: t,
                children: `Cancel`
            }), (0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                disabled: !r || i.isPending,
                onClick: p,
                children: i.isPending ? `Saving…` : `Save bands`
            })]
        }),
        children: (0, W.jsx)(`div`, {
            className: `pms-portal`,
            "data-testid": `pms-comp-bands-editor`,
            children: r ? (0, W.jsxs)(W.Fragment, {
                children: [(0, W.jsxs)(`table`, {
                    className: `pms-t`,
                    children: [(0, W.jsx)(`thead`, {
                        children: (0, W.jsxs)(`tr`, {
                            children: [(0, W.jsx)(`th`, {
                                children: `Rating band`
                            }), (0, W.jsx)(`th`, {
                                children: `Increment min %`
                            }), (0, W.jsx)(`th`, {
                                children: `Increment max %`
                            }), (0, W.jsx)(`th`, {
                                children: `Bonus target %`
                            })]
                        })
                    }), (0, W.jsx)(`tbody`, {
                        children: l.map((e, t) => (0, W.jsxs)(`tr`, {
                            children: [(0, W.jsx)(`td`, {
                                children: (0, W.jsx)(`b`, {
                                    children: e.band
                                })
                            }), (0, W.jsx)(`td`, {
                                children: m(t, `inc_min`, `increment minimum`, r.limits.inc_max_pct)
                            }), (0, W.jsx)(`td`, {
                                children: m(t, `inc_max`, `increment maximum`, r.limits.inc_max_pct)
                            }), (0, W.jsx)(`td`, {
                                children: m(t, `bonus_pct`, `bonus target`, r.limits.bonus_max_pct)
                            })]
                        }, e.band))
                    })]
                }), u ? (0, W.jsx)(`div`, {
                    role: `alert`,
                    className: `pms-kpi-sub`,
                    style: {
                        color: `var(--danger)`,
                        marginTop: 8
                    },
                    children: u
                }) : null, (0, W.jsxs)(`div`, {
                    className: `pms-kpi-sub`,
                    style: {
                        marginTop: 8
                    },
                    children: [`Increment 0–`, r.limits.inc_max_pct, `%, bonus target 0–`, r.limits.bonus_max_pct, `% of the target bonus (optional). Leave a band blank to send no range for it.`]
                })]
            }) : n.isError ? (0, W.jsx)(`div`, {
                role: `alert`,
                className: `pms-kpi-sub`,
                "data-testid": `pms-comp-bands-load-error`,
                children: `The band settings could not be loaded. Close and try again.`
            }) : (0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                "data-testid": `pms-comp-bands-loading`,
                children: `Loading the band settings…`
            })
        })
    })
}
var su = `/letters/admin`,
    cu = [`{{ pms rating }}`, `{{ pms rating band }}`, `{{ pms increment range }}`, `{{ pms bonus target }}`, `{{ pms cycle }}`],
    lu = [{
        match: `Avg increment`,
        valColor: `var(--accent)`
    }, {
        match: `Budget`,
        cls: `k-orange`,
        valColor: `var(--warning)`
    }, {
        match: `Letters`,
        cls: `k-green`,
        valColor: `var(--success)`
    }, {
        match: `Payroll sync`,
        cls: `k-blue`,
        valColor: `var(--info)`
    }];

function uu({
    shell: e
}) {
    let {
        fail: t,
        done: n
    } = $(), {
        data: r,
        isError: i,
        error: a,
        refetch: o
    } = Yl(e.active_cycle ? .id), s = Xl(), [c, l] = (0, U.useState)(null), u = e.active_cycle ? .id ? ? 0, d = r ? .scale_points ? ? 5, f = e => e ? new Date(e).toLocaleDateString(`en-IN`, {
        day: `2-digit`,
        month: `short`,
        year: `numeric`
    }) : `—`, p = Ql(), m = $l(), [h, g] = (0, U.useState)(null), [_, v] = (0, U.useState)(!1), y = nu(u || null).data ? .rows ? ? [], b = c ? .subjectId ? ? null, x = Zl(b, b != null && u ? u : null), S = Ko(), C = e => l({
        band: e,
        subjectId: e.subjects ? .[0] ? .id ? ? null
    }), w = e => S.mutate({
        letter_type_id: e
    }, {
        onSuccess: () => {
            n(`Template chosen`, `PMS will preview Payroll’s letter from this template.`), x.refetch()
        },
        onError: t
    });
    if (i && !r) return (0, W.jsx)(Ve, {
        what: `compensation`,
        error: a,
        onRetry: () => void o()
    });
    if (!r) return null;
    let E = r.kpis,
        D = e => {
            let t = lu.find(t => e.includes(t.match));
            return e.includes(`Payroll sync`) && (r.reconcile ? ? []).length ? { ...t,
                cls: `k-orange`,
                valColor: `var(--warning)`
            } : t
        },
        O = e => p.mutate(e.row_id, {
            onSuccess: t => n(`Pushed again to Payroll`, `${e.who} — v${t?.version??`?`} sent; both ratings are in the audit log.`),
            onError: t
        }),
        k = () => {
            !h || h.reason.trim().length < 12 || m.mutate({
                rowId: h.row.row_id,
                reason: h.reason.trim()
            }, {
                onSuccess: () => {
                    n(`Dismissed`, `Payroll keeps v${h.row.version} for ${h.row.who}; logged with your reason.`), g(null)
                },
                onError: t
            })
        },
        A = () => s.mutate(u, {
            onSuccess: e => {
                let t = e ? .rows ? ? 0;
                n(`Pushed to Payroll`, `${t} rating${t===1?``:`s`} + recommended ranges now available to Payroll’s Increment Letter (the {{ pms … }} tags) — no increment is proposed in Payroll; Payroll owns the final %, payout & letters (D4).`)
            },
            onError: t
        }),
        j = A,
        M = r.pending_push,
        N = M === void 0 ? r.pushed : M === 0,
        P = r.push_blocked_reason ? r.push_blocked_reason.charAt(0).toUpperCase() + r.push_blocked_reason.slice(1) : null,
        F = e.active_cycle ? N ? r.pushed ? `Every released rating is already with Payroll` : `No released ratings to push yet` : P || `Push ${M??`the`} released rating${M===1?``:`s`} + recommended ranges to Payroll, which issues the letters` : `No active cycle to push`;
    return (0, W.jsxs)(W.Fragment, {
        children: [(0, W.jsx)(`div`, {
            className: `pms-kpis`,
            children: E.map(e => {
                let t = D(e.label);
                return (0, W.jsx)(J, {
                    label: e.label,
                    value: e.value,
                    sub: e.sub,
                    cls: t ? .cls,
                    valColor: t ? .valColor
                }, e.label)
            })
        }), (r.reconcile ? ? []).length > 0 ? (0, W.jsxs)(`div`, {
            className: `p2-card pms-recon`,
            style: {
                marginBottom: 14
            },
            "data-testid": `pms-recon`,
            children: [(0, W.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [`⚠ Reconciliation required `, (0, W.jsx)(q, {
                    cls: `ca`,
                    children: (r.reconcile ? ? []).length
                }), (0, W.jsx)(`span`, {
                    style: {
                        marginLeft: `auto`,
                        fontSize: 11,
                        fontWeight: 500,
                        color: `var(--subtle)`
                    },
                    children: `rating pushed ≠ latest submitted · Payroll’s copy stands until you act`
                })]
            }), (0, W.jsxs)(`table`, {
                className: `pms-t`,
                children: [(0, W.jsx)(`thead`, {
                    children: (0, W.jsxs)(`tr`, {
                        children: [(0, W.jsx)(`th`, {
                            children: `Employee`
                        }), (0, W.jsx)(`th`, {
                            children: `Pushed to Payroll`
                        }), (0, W.jsx)(`th`, {
                            children: `Latest`
                        }), (0, W.jsx)(`th`, {
                            children: `Reopened`
                        }), (0, W.jsx)(`th`, {})]
                    })
                }), (0, W.jsx)(`tbody`, {
                    children: (r.reconcile ? ? []).map(e => (0, W.jsxs)(`tr`, {
                        children: [(0, W.jsx)(`td`, {
                            children: (0, W.jsx)(`b`, {
                                children: e.who
                            })
                        }), (0, W.jsxs)(`td`, {
                            children: [`v`, e.version, ` · `, (0, W.jsxs)(`b`, {
                                children: [e.pushed_rating ? ? `—`, ` / `, d]
                            }), (0, W.jsxs)(`div`, {
                                className: `pms-kpi-sub`,
                                children: [f(e.pushed_at), ` · `, (0, W.jsx)(q, {
                                    cls: `ca`,
                                    children: `superseded`
                                })]
                            })]
                        }), (0, W.jsx)(`td`, {
                            children: e.latest ? (0, W.jsxs)(W.Fragment, {
                                children: [`v`, e.latest.version, ` · `, (0, W.jsxs)(`b`, {
                                    children: [e.latest.rating ? ? `—`, ` / `, d]
                                }), (0, W.jsxs)(`div`, {
                                    className: `pms-kpi-sub`,
                                    children: [`submitted `, f(e.latest.submitted_at)]
                                })]
                            }) : (0, W.jsxs)(q, {
                                cls: `cl`,
                                children: [`re-review pending · v`, e.version + 1]
                            })
                        }), (0, W.jsxs)(`td`, {
                            className: `pms-kpi-sub`,
                            children: [f(e.superseded_at), (0, W.jsxs)(`div`, {
                                title: e.reason,
                                children: [e.reason.slice(0, 48), e.reason.length > 48 ? `…` : ``]
                            })]
                        }), (0, W.jsxs)(`td`, {
                            style: {
                                textAlign: `right`,
                                whiteSpace: `nowrap`
                            },
                            children: [(0, W.jsx)(`button`, {
                                type: `button`,
                                className: `btn bp bxs`,
                                disabled: !e.latest || p.isPending,
                                title: e.latest ? void 0 : `Enabled once the reopened review is resubmitted`,
                                onClick: () => O(e),
                                children: `Push again`
                            }), ` `, (0, W.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                onClick: () => g({
                                    row: e,
                                    reason: ``
                                }),
                                children: `Dismiss…`
                            })]
                        })]
                    }, e.row_id))
                })]
            }), (0, W.jsxs)(`div`, {
                className: `pms-kpi-sub`,
                style: {
                    marginTop: 8
                },
                children: [`A reopen never re-pushes on its own (D4). `, (0, W.jsx)(`b`, {
                    children: `Push again`
                }), ` sends the latest submitted version and logs both ratings; `, (0, W.jsx)(`b`, {
                    children: `Dismiss`
                }), ` keeps Payroll’s copy and needs a reason.`]
            })]
        }) : null, (r.reconciled ? ? []).length > 0 ? (0, W.jsxs)(`div`, {
            className: `pms-kpi-sub`,
            style: {
                margin: `-6px 0 12px`
            },
            "data-testid": `pms-reconciled`,
            children: [`Reconciled: `, (r.reconciled ? ? []).map(e => `${e.who} — ${e.state===`repushed`?`v${e.repushed_version??e.version+1} re-pushed`:`dismissed, Payroll keeps v${e.version}`}`).join(` · `), `.`]
        }) : null, (0, W.jsxs)(`div`, {
            className: `pms-ai`,
            style: {
                marginBottom: 14
            },
            children: [(0, W.jsx)(`span`, {
                className: `pms-ai-badge`,
                children: `Boundary (D4)`
            }), (0, W.jsxs)(`div`, {
                className: `pms-muted`,
                children: [`PMS `, (0, W.jsx)(`b`, {
                    children: `feeds`
                }), ` ratings + recommended ranges (your bands below); Payroll’s Increment Letter reads them through the `, (0, W.jsx)(`code`, {
                    children: `{{ pms … }}`
                }), ` tags — HR adds those tags to the Increment Letter template in Letters; Payroll gets no salary proposal from PMS. `, (0, W.jsx)(`b`, {
                    children: `Kredily Payroll owns`
                }), ` the actual %, payout & letter delivery. Push opens once calibration is locked and stays open after HR sign-off.`]
            })]
        }), (0, W.jsxs)(Y, {
            title: `Rating → increment mapping`,
            aside: (0, W.jsxs)(`span`, {
                style: {
                    display: `flex`,
                    gap: 6
                },
                children: [(0, W.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    onClick: () => v(!0),
                    children: `Edit bands`
                }), (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    disabled: !e.active_cycle || N || !!P || s.isPending,
                    title: F,
                    onClick: A,
                    children: N && r.pushed ? `✓ Pushed to Payroll` : s.isPending ? `Pushing…` : `Push ratings to Payroll`
                })]
            }),
            children: [(0, W.jsxs)(`table`, {
                className: `pms-t`,
                children: [(0, W.jsx)(`thead`, {
                    children: (0, W.jsxs)(`tr`, {
                        children: [(0, W.jsx)(`th`, {
                            children: `Rating band`
                        }), (0, W.jsx)(`th`, {
                            children: `Employees`
                        }), (0, W.jsx)(`th`, {
                            children: `Increment range`
                        }), (0, W.jsx)(`th`, {
                            children: `Bonus target`
                        }), (0, W.jsx)(`th`, {})]
                    })
                }), (0, W.jsxs)(`tbody`, {
                    children: [r.bands.length === 0 ? (0, W.jsx)(`tr`, {
                        "data-testid": `pms-comp-bands-empty`,
                        children: (0, W.jsxs)(`td`, {
                            colSpan: 5,
                            className: `pms-kpi-sub`,
                            children: [`No rating bands yet. Set a recommended increment range and bonus target per band with `, (0, W.jsx)(`b`, {
                                children: `Edit bands`
                            }), `; employee counts appear once ratings are released.`]
                        })
                    }) : null, r.bands.map(e => (0, W.jsxs)(`tr`, {
                        children: [(0, W.jsx)(`td`, {
                            children: (0, W.jsx)(`b`, {
                                children: e.band
                            })
                        }), (0, W.jsx)(`td`, {
                            children: e.n
                        }), (0, W.jsx)(`td`, {
                            children: e.inc || (0, W.jsx)(`span`, {
                                className: `pms-kpi-sub`,
                                children: `not set`
                            })
                        }), (0, W.jsx)(`td`, {
                            children: e.bonus || (0, W.jsx)(`span`, {
                                className: `pms-kpi-sub`,
                                children: `not set`
                            })
                        }), (0, W.jsx)(`td`, {
                            style: {
                                textAlign: `right`
                            },
                            children: (0, W.jsx)(`button`, {
                                className: `btn bs bxs`,
                                onClick: () => C(e),
                                children: `Letter preview`
                            })
                        })]
                    }, e.band))]
                })]
            }), (0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                style: {
                    marginTop: 8
                },
                children: `Ranges are recommendations; Payroll applies bands within budget.`
            })]
        }), y.length > 0 ? (0, W.jsx)(`div`, {
            style: {
                marginTop: 14
            },
            "data-testid": `pms-payroll-feed`,
            children: (0, W.jsxs)(Y, {
                title: `Sent to Payroll`,
                aside: (0, W.jsx)(q, {
                    cls: `ci`,
                    children: y.length
                }),
                children: [(0, W.jsxs)(`table`, {
                    className: `pms-t`,
                    children: [(0, W.jsx)(`thead`, {
                        children: (0, W.jsxs)(`tr`, {
                            children: [(0, W.jsx)(`th`, {
                                children: `Employee`
                            }), (0, W.jsx)(`th`, {
                                children: `Rating`
                            }), (0, W.jsx)(`th`, {
                                children: `Band`
                            }), (0, W.jsx)(`th`, {
                                children: `Increment range`
                            }), (0, W.jsx)(`th`, {
                                children: `Bonus target`
                            }), (0, W.jsx)(`th`, {
                                children: `State`
                            })]
                        })
                    }), (0, W.jsx)(`tbody`, {
                        children: y.map(e => (0, W.jsxs)(`tr`, {
                            children: [(0, W.jsx)(`td`, {
                                children: (0, W.jsx)(`b`, {
                                    children: e.who
                                })
                            }), (0, W.jsxs)(`td`, {
                                children: [e.rating ? ? `—`, ` / `, d, ` `, (0, W.jsxs)(`span`, {
                                    className: `pms-kpi-sub`,
                                    children: [`v`, e.version]
                                })]
                            }), (0, W.jsx)(`td`, {
                                children: e.band || `—`
                            }), (0, W.jsx)(`td`, {
                                children: e.inc || (0, W.jsx)(`span`, {
                                    className: `pms-kpi-sub`,
                                    children: `none sent`
                                })
                            }), (0, W.jsx)(`td`, {
                                children: e.bonus || (0, W.jsx)(`span`, {
                                    className: `pms-kpi-sub`,
                                    children: `none sent`
                                })
                            }), (0, W.jsx)(`td`, {
                                children: e.state === `pushed` ? (0, W.jsx)(q, {
                                    cls: `cp`,
                                    children: `with Payroll`
                                }) : e.state === `superseded` ? (0, W.jsx)(q, {
                                    cls: `cl`,
                                    children: `superseded · reconcile`
                                }) : (0, W.jsx)(q, {
                                    cls: `ci`,
                                    children: `kept by Payroll`
                                })
                            })]
                        }, e.row_id))
                    })]
                }), (0, W.jsxs)(`div`, {
                    className: `pms-kpi-sub`,
                    style: {
                        marginTop: 8
                    },
                    children: [`Payroll reads these: its Increment Letter fills `, cu.map((e, t) => (0, W.jsxs)(`span`, {
                        children: [t ? `, ` : ``, (0, W.jsx)(`code`, {
                            children: e
                        })]
                    }, e)), ` from the latest push. The final % is still recorded as a salary revision in `, (0, W.jsx)(`a`, {
                        href: su,
                        children: `Payroll`
                    }), `.`]
                })]
            })
        }) : null, (0, W.jsx)(T, {
            open: c !== null,
            onOpenChange: e => !e && l(null),
            icon: `📄`,
            title: `Increment letter — preview`,
            subtitle: `Rendered by Kredily Payroll from its own template. Payroll owns final delivery.`,
            footer: (0, W.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    justifyContent: `flex-end`
                },
                children: [(0, W.jsx)(`button`, {
                    className: `btn bs bsm`,
                    onClick: () => l(null),
                    children: `Close`
                }), (0, W.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp bsm`,
                    disabled: !e.active_cycle || N || !!P || s.isPending,
                    title: F,
                    onClick: j,
                    children: N && r.pushed ? `✓ Sent to Payroll` : s.isPending ? `Sending…` : `Send to Payroll`
                })]
            }),
            children: c ? (0, W.jsxs)(`div`, {
                className: `pms-portal`,
                children: [(0, W.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 8,
                        marginBottom: 10
                    },
                    children: [(0, W.jsxs)(`span`, {
                        className: `pms-kpi-sub`,
                        children: [`Band `, (0, W.jsx)(`b`, {
                            children: c.band.band
                        }), ` · preview for`]
                    }), c.band.subjects && c.band.subjects.length > 0 ? (0, W.jsx)(`select`, {
                        className: `form-input`,
                        style: {
                            width: `auto`
                        },
                        value: c.subjectId ? ? ``,
                        "aria-label": `Preview for`,
                        onChange: e => l({ ...c,
                            subjectId: Number(e.target.value)
                        }),
                        children: c.band.subjects.map(e => (0, W.jsx)(`option`, {
                            value: e.id,
                            children: e.name
                        }, e.id))
                    }) : (0, W.jsx)(`span`, {
                        className: `pms-kpi-sub`,
                        children: `—`
                    })]
                }), c.subjectId == null ? (0, W.jsxs)(`div`, {
                    className: `pms-ai`,
                    children: [(0, W.jsx)(`span`, {
                        className: `pms-ai-badge`,
                        children: `Nobody to preview`
                    }), (0, W.jsx)(`div`, {
                        className: `pms-muted`,
                        children: c.band.subjects ? `No enrolled participant has a released rating in this band yet.` : `This band is a configured range, not a rated population — letters are previewed per participant once ratings are released.`
                    })]
                }) : u ? x.isError ? (0, W.jsx)(Ve, {
                    what: `letter preview`,
                    error: x.error,
                    onRetry: () => void x.refetch()
                }) : x.data ? x.data.state === `rendered` ? (0, W.jsxs)(`div`, {
                    className: `pms-letter`,
                    children: [(0, W.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            justifyContent: `space-between`,
                            marginBottom: 8
                        },
                        children: [(0, W.jsx)(`b`, {
                            children: x.data.template_name
                        }), (0, W.jsx)(`span`, {
                            className: `pms-kpi-sub`,
                            children: r.pushed ? `Payroll issues this letter from Letters › Increment` : `preview — ratings not yet recorded for Payroll`
                        })]
                    }), (0, W.jsx)(`iframe`, {
                        title: `Increment letter — ${x.data.subject_name}`,
                        sandbox: ``,
                        srcDoc: x.data.html,
                        style: {
                            width: `100%`,
                            minHeight: 420,
                            border: 0,
                            background: `transparent`
                        }
                    })]
                }) : x.data.state === `no_template` ? (0, W.jsxs)(`div`, {
                    className: `pms-ai`,
                    children: [(0, W.jsx)(`span`, {
                        className: `pms-ai-badge`,
                        children: `No template`
                    }), (0, W.jsxs)(`div`, {
                        className: `pms-muted`,
                        children: [x.data.candidates.length === 0 ? (0, W.jsxs)(W.Fragment, {
                            children: [`Payroll has no Increment Letter template for this company yet. Create one in `, (0, W.jsx)(`a`, {
                                href: su,
                                children: `Payroll › Letters`
                            }), `, then come back.`]
                        }) : (0, W.jsxs)(W.Fragment, {
                            children: [`Payroll has `, x.data.candidates.length, ` Increment Letter templates — pick the one PMS should preview from, or manage them in `, (0, W.jsx)(`a`, {
                                href: su,
                                children: `Payroll › Letters`
                            }), `.`]
                        }), x.data.candidates.length > 0 ? (0, W.jsxs)(`div`, {
                            style: {
                                marginTop: 8,
                                display: `flex`,
                                gap: 8,
                                alignItems: `center`
                            },
                            children: [(0, W.jsxs)(`select`, {
                                className: `form-input`,
                                style: {
                                    width: `auto`
                                },
                                "aria-label": `Increment letter template`,
                                defaultValue: ``,
                                id: `pms-letter-template`,
                                disabled: S.isPending,
                                children: [(0, W.jsx)(`option`, {
                                    value: ``,
                                    disabled: !0,
                                    children: `Choose a template…`
                                }), x.data.candidates.map(e => (0, W.jsx)(`option`, {
                                    value: e.id,
                                    children: e.name
                                }, e.id))]
                            }), (0, W.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                disabled: S.isPending,
                                onClick: () => {
                                    let e = document.getElementById(`pms-letter-template`);
                                    e && e.value && w(Number(e.value))
                                },
                                children: S.isPending ? `Saving…` : `Use this template`
                            })]
                        }) : null]
                    })]
                }) : x.data.state === `no_increment_data` ? (0, W.jsxs)(`div`, {
                    className: `pms-ai`,
                    children: [(0, W.jsx)(`span`, {
                        className: `pms-ai-badge`,
                        children: `No revision yet`
                    }), (0, W.jsxs)(`div`, {
                        className: `pms-muted`,
                        children: [`Payroll has no increment recorded for `, (0, W.jsx)(`b`, {
                            children: x.data.subject_name
                        }), `, so `, (0, W.jsx)(`b`, {
                            children: x.data.template_name
                        }), ` has nothing to fill in. Record the revision in `, (0, W.jsx)(`a`, {
                            href: su,
                            children: `Payroll › Letters`
                        }), ` and the preview renders here.`]
                    })]
                }) : x.data.state === `unavailable` ? (0, W.jsxs)(`div`, {
                    className: `pms-ai`,
                    children: [(0, W.jsx)(`span`, {
                        className: `pms-ai-badge`,
                        children: `Preview withheld`
                    }), (0, W.jsxs)(`div`, {
                        className: `pms-muted`,
                        children: [`The server could not sanitise `, (0, W.jsx)(`b`, {
                            children: x.data.template_name
                        }), ` for display, so the letter is not shown rather than shown unsafely. Payroll › Letters still has it.`]
                    })]
                }) : (0, W.jsxs)(`div`, {
                    className: `pms-ai`,
                    children: [(0, W.jsx)(`span`, {
                        className: `pms-ai-badge`,
                        children: `Could not render`
                    }), (0, W.jsxs)(`div`, {
                        className: `pms-muted`,
                        children: [`Payroll’s renderer failed for `, (0, W.jsx)(`b`, {
                            children: x.data.subject_name
                        }), `. The letter itself is unaffected — open it in `, (0, W.jsx)(`a`, {
                            href: su,
                            children: `Payroll › Letters`
                        }), `.`]
                    })]
                }) : (0, W.jsx)(`div`, {
                    className: `pms-kpi-sub`,
                    children: `Loading Payroll’s letter…`
                }) : (0, W.jsxs)(`div`, {
                    className: `pms-ai`,
                    children: [(0, W.jsx)(`span`, {
                        className: `pms-ai-badge`,
                        children: `No active cycle`
                    }), (0, W.jsx)(`div`, {
                        className: `pms-muted`,
                        children: `Letters are previewed against a live cycle’s ratings. Launch or advance a cycle first.`
                    })]
                })]
            }) : null
        }), _ ? (0, W.jsx)(ou, {
            config: r.band_config,
            onClose: () => v(!1)
        }) : null, h ? (0, W.jsx)(T, {
            open: !0,
            onOpenChange: e => !e && g(null),
            icon: `🧾`,
            title: `Dismiss reconciliation — ${h.row.who}`,
            subtitle: `Payroll keeps v${h.row.version} · ${h.row.pushed_rating??`—`} / ${d} as pushed on ${f(h.row.pushed_at)}. The newer rating is not sent. Logged with your reason.`,
            footer: (0, W.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    justifyContent: `flex-end`
                },
                children: [(0, W.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs`,
                    onClick: () => g(null),
                    children: `Cancel`
                }), (0, W.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp`,
                    disabled: h.reason.trim().length < 12 || m.isPending,
                    onClick: k,
                    children: m.isPending ? `Dismissing…` : `Dismiss — keep Payroll’s copy`
                })]
            }),
            children: (0, W.jsxs)(`div`, {
                className: `pms-portal`,
                children: [(0, W.jsx)(`label`, {
                    className: `p2-set-lbl`,
                    htmlFor: `pmsrd-reason`,
                    children: `Reason (required, 12+ characters)`
                }), (0, W.jsx)(`textarea`, {
                    id: `pmsrd-reason`,
                    className: `form-input`,
                    rows: 2,
                    style: {
                        width: `100%`
                    },
                    value: h.reason,
                    placeholder: `e.g. Reopen corrected narrative only — rating unchanged, Payroll copy stands.`,
                    onChange: e => g({ ...h,
                        reason: e.target.value
                    })
                })]
            })
        }) : null]
    })
}

function du({
    violations: e,
    tolerancePts: t,
    applies: n
}) {
    return n ? e.length ? (0, W.jsxs)(`div`, {
        className: `pms-tolbar bad`,
        children: [`⚠ `, (0, W.jsx)(`b`, {
            children: e.map(e => `${e.band} ${e.actual}% vs ${e.target}%`).join(` · `)
        }), ` — outside ±`, t, ` pts.`, (0, W.jsxs)(`span`, {
            children: [`The session `, (0, W.jsx)(`b`, {
                children: `cannot lock`
            }), ` until this is resolved or overridden.`]
        })]
    }) : (0, W.jsxs)(`div`, {
        className: `pms-tolbar`,
        children: [`✅ All bands within `, (0, W.jsxs)(`b`, {
            children: [`±`, t, ` pts`]
        }), ` of target — the session can lock.`]
    }) : null
}

function fu({
    open: e,
    onOpenChange: t,
    placements: n,
    locked: r = !1,
    cycleId: i,
    onEvidence: a,
    violations: o = [],
    tolerancePts: s = 2,
    toleranceApplies: c = !1,
    lockOpensAt: l
}) {
    let {
        fail: d,
        done: f,
        toast: p
    } = $(), m = Cc(), [h, g] = (0, U.useState)(null), [_, v] = (0, U.useState)(``), [y, b] = (0, U.useState)(``), x = (0, U.useMemo)(() => {
        let e = y.trim().toLowerCase();
        return e ? n.filter(t => t.name.toLowerCase().includes(e)) : n
    }, [n, y]), S = (0, U.useRef)(0);
    (0, U.useEffect)(() => {
        e ? S.current += 1 : (g(null), v(``)), e || b(``)
    }, [e]);
    let C = n => {
            let r = S.current;
            m.mutate({
                cycle_id: i || void 0,
                ...n ? {
                    force: !0,
                    reason: n
                } : {}
            }, {
                onSuccess: () => {
                    t(!1), g(null), v(``), f(`Calibration locked`, `Ratings are frozen; cycle sign-off is now unblocked.`)
                },
                onError: t => {
                    if (!(r !== S.current || !e)) {
                        if (t instanceof u && t.status === 409) {
                            let e = t.details ? .bands ? ? [];
                            if (e.length) {
                                g(e), p({
                                    variant: `warning`,
                                    title: `Cannot lock`,
                                    description: `${e.map(e=>`${e.band} ${e.actual}% vs ${e.target}%`).join(`, `)} outside ±${s} pts. Override a rating first, or lock with a reason.`
                                });
                                return
                            }
                        }
                        d(t)
                    }
                }
            })
        },
        w = e => t(e);
    return (0, W.jsx)(T, {
        open: e,
        onOpenChange: w,
        icon: `🏛️`,
        title: `Calibration committee session`,
        subtitle: `Review each person on evidence, adjust, then lock. Every change is audited.`,
        footer: (0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                justifyContent: `flex-end`
            },
            children: [(0, W.jsx)(`button`, {
                className: `btn bs bsm`,
                onClick: () => w(!1),
                children: `Pause`
            }), h && !r ? (0, W.jsx)(`button`, {
                className: `btn bp bsm`,
                disabled: m.isPending || _.trim().length < 12,
                onClick: () => C(_.trim()),
                children: `🔒 Lock anyway (reason logged)`
            }) : (0, W.jsx)(`button`, {
                className: `btn bp bsm`,
                disabled: r || !!l || m.isPending,
                onClick: () => C(),
                title: !r && l ? `Calibration can be locked once the cycle reaches ${l}` : void 0,
                children: r ? `🔒 Calibration locked` : `🔒 Lock & sign off`
            })]
        }),
        children: (0, W.jsxs)(`div`, {
            className: `pms-portal`,
            children: [n.length ? (0, W.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    alignItems: `center`,
                    marginBottom: 8
                },
                children: [(0, W.jsx)(`input`, {
                    className: `form-input`,
                    type: `search`,
                    "aria-label": `Search people`,
                    placeholder: `Search by name`,
                    value: y,
                    onChange: e => b(e.target.value),
                    style: {
                        flex: 1
                    }
                }), (0, W.jsx)(`span`, {
                    className: `pms-kpi-sub`,
                    "data-testid": `pms-committee-count`,
                    style: {
                        whiteSpace: `nowrap`
                    },
                    children: x.length === n.length ? `${n.length} ${n.length===1?`person`:`people`}` : `Showing ${x.length} of ${n.length}`
                })]
            }) : null, (0, W.jsxs)(`div`, {
                "data-testid": `pms-committee-list`,
                style: {
                    maxHeight: 360,
                    overflowY: `auto`
                },
                children: [x.map(e => (0, W.jsxs)(`div`, {
                    className: `pms-ev-item`,
                    children: [(0, W.jsxs)(`div`, {
                        children: [(0, W.jsx)(`b`, {
                            children: e.name
                        }), (0, W.jsxs)(`div`, {
                            className: `pms-kpi-sub`,
                            children: [dc(e) ? _c[e.potential] ? .[e.perf] ? ? `—` : uc, e.override ? ` · ✎ moved` : ``, e.rerate_pending ? ` · ↻ re-rate pending` : ``, Ti(e)]
                        })]
                    }), a ? (0, W.jsx)(`span`, {
                        style: {
                            marginLeft: `auto`
                        },
                        children: (0, W.jsx)(`button`, {
                            className: `btn bs bxs`,
                            onClick: () => a(e),
                            children: `Evidence`
                        })
                    }) : null]
                }, e.employee_id)), n.length && !x.length ? (0, W.jsxs)(`div`, {
                    className: `pms-kpi-sub`,
                    children: [`No one matches “`, y.trim(), `”.`]
                }) : null]
            }), !r && l ? (0, W.jsxs)(`div`, {
                className: `pms-tolbar`,
                style: {
                    marginTop: 12
                },
                children: [`⏳ Lock opens at `, (0, W.jsx)(`b`, {
                    children: l
                }), ` — advance the cycle there first; a lock cannot be undone.`]
            }) : null, c ? o.length ? (0, W.jsxs)(`div`, {
                className: `pms-tolbar bad`,
                style: {
                    marginTop: 12
                },
                children: [`⚠ Lock blocked — `, (0, W.jsx)(`b`, {
                    children: o.map(e => `${e.band} ${e.actual}% vs ${e.target}%`).join(`, `)
                }), ` outside ±`, s, ` pts.`]
            }) : (0, W.jsx)(`div`, {
                className: `pms-tolbar`,
                style: {
                    marginTop: 12
                },
                children: `✅ Distribution within tolerance — ready to lock.`
            }) : null, h && !r ? (0, W.jsxs)(`div`, {
                className: `form-group`,
                style: {
                    marginTop: 12
                },
                children: [(0, W.jsxs)(`label`, {
                    children: [`Reason to lock outside tolerance `, (0, W.jsx)(`span`, {
                        style: {
                            color: `var(--warning)`
                        },
                        children: `· required, audited`
                    })]
                }), (0, W.jsx)(`textarea`, {
                    className: `form-input`,
                    rows: 2,
                    style: {
                        width: `100%`
                    },
                    value: _,
                    onChange: e => v(e.target.value),
                    placeholder: `e.g. Committee accepted the skew: Exceeds reflects the Q3 launch team.`
                }), (0, W.jsx)(`div`, {
                    className: `pms-kpi-sub`,
                    style: {
                        marginTop: 4
                    },
                    children: `At least 12 characters. Recorded as "calibration lock forced".`
                })]
            }) : null]
        })
    })
}
var pu = `A written justification is required — the audit trail cannot hold a blank reason.`;

function mu({
    open: e,
    onOpenChange: t,
    name: n,
    fromLabel: r,
    toLabel: i,
    pending: a = !1,
    onApply: o
}) {
    let [s, c] = (0, U.useState)(``), [l, u] = (0, U.useState)(!1), [d, f] = (0, U.useState)(!1), p = () => {
        a || (t(!1), c(``), u(!1), f(!1))
    };
    return (0, W.jsx)(T, {
        open: e,
        onOpenChange: e => {
            e || p()
        },
        icon: `✏️`,
        title: `Move ${n}`,
        subtitle: (0, W.jsxs)(W.Fragment, {
            children: [(0, W.jsx)(`b`, {
                children: r
            }), ` → `, (0, W.jsx)(`b`, {
                children: i
            }), ` · recorded in the audit trail with your reason.`]
        }),
        size: `narrow`,
        footer: (0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                justifyContent: `flex-end`
            },
            children: [(0, W.jsx)(`button`, {
                className: `btn bs bsm`,
                disabled: a,
                onClick: p,
                children: `Cancel`
            }), (0, W.jsx)(`button`, {
                className: `btn bp bsm`,
                disabled: a,
                onClick: () => {
                    if (s.trim().length < 12) {
                        u(!0);
                        return
                    }
                    o(s.trim(), d), c(``), u(!1), f(!1)
                },
                children: a ? `Applying…` : `Apply move`
            })]
        }),
        children: (0, W.jsxs)(`div`, {
            className: `pms-portal`,
            children: [(0, W.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, W.jsxs)(`label`, {
                    children: [`Justification `, (0, W.jsx)(`span`, {
                        style: {
                            color: `var(--warning)`
                        },
                        children: `· required`
                    })]
                }), (0, W.jsx)(`textarea`, {
                    className: `form-input${l?` pms-just-err`:``}`,
                    rows: 3,
                    style: {
                        width: `100%`
                    },
                    value: s,
                    onChange: e => {
                        c(e.target.value), l && e.target.value.trim().length >= 12 && u(!1)
                    },
                    placeholder: `What evidence supports this position? e.g. Team result strong but largely driven by Rohit; own scope narrower than Exceeds this half.`
                }), (0, W.jsx)(`div`, {
                    className: `pms-kpi-sub`,
                    style: {
                        marginTop: 4
                    },
                    children: l ? (0, W.jsx)(`span`, {
                        className: `pms-tol-bad`,
                        children: pu
                    }) : `At least 12 characters.`
                })]
            }), (0, W.jsxs)(`label`, {
                className: `pms-kpi-sub`,
                style: {
                    display: `flex`,
                    gap: 6,
                    alignItems: `center`
                },
                children: [(0, W.jsx)(`input`, {
                    type: `checkbox`,
                    checked: d,
                    onChange: e => f(e.target.checked)
                }), `🔒 Keep this justification confidential — HR only; it stays in the audit log, managers see the move without it`]
            })]
        })
    })
}
var hu = e => `Rating must be between 1 and ${e} in steps of 0.1`;

function gu({
    open: e,
    onOpenChange: t,
    people: n,
    cycleId: r,
    initialEmployeeId: i,
    scaleMax: a = 5
}) {
    let {
        fail: o,
        done: s
    } = $(), c = Tc(), [l, u] = (0, U.useState)(i ? String(i) : ``), [d, f] = (0, U.useState)(``), [p, m] = (0, U.useState)(``), [h, g] = (0, U.useState)(!1), _ = p.trim().length >= 8, v = Number(d), y = d.trim() !== `` && Number.isFinite(v) && v >= 1 && v <= a && Math.round(v * 10) === v * 10, b = /^\d+$/.test(l.trim()), x = (0, U.useId)(), S = h && !b, C = h && !y, w = () => {
        f(``), m(``), g(!1)
    };
    return (0, W.jsx)(T, {
        open: e,
        onOpenChange: e => {
            !e && !c.isPending && (t(!1), w())
        },
        icon: `✏️`,
        title: `Override a rating`,
        subtitle: `Every override records actor, old→new, and reason (immutable).`,
        size: `narrow`,
        footer: (0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                justifyContent: `flex-end`
            },
            children: [(0, W.jsx)(`button`, {
                className: `btn bs bsm`,
                disabled: c.isPending,
                onClick: () => {
                    t(!1), w()
                },
                children: `Cancel`
            }), (0, W.jsx)(`button`, {
                className: `btn bp bsm`,
                disabled: c.isPending,
                onClick: () => {
                    g(!0), !(!_ || !y || !b) && c.mutate({
                        employee_id: Number(l),
                        new_rating: v,
                        reason: p.trim(),
                        cycle_id: r || void 0
                    }, {
                        onSuccess: e => {
                            t(!1), w(), s(`Override applied — traced in audit`, `${e.from??`—`} → ${e.to}. The employee will acknowledge the new rating.`)
                        },
                        onError: o
                    })
                },
                children: c.isPending ? `Applying…` : `Apply override`
            })]
        }),
        children: (0, W.jsxs)(`div`, {
            className: `pms-portal`,
            children: [(0, W.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, W.jsx)(`label`, {
                    children: `Employee`
                }), n.length ? (0, W.jsxs)(`select`, {
                    className: `form-input${S?` pms-just-err`:``}`,
                    value: l,
                    "aria-label": `Employee`,
                    "aria-invalid": S || void 0,
                    "aria-describedby": S ? `${x}-emp` : void 0,
                    onChange: e => u(e.target.value),
                    children: [(0, W.jsx)(`option`, {
                        value: ``,
                        children: `Select…`
                    }), n.map(e => (0, W.jsxs)(`option`, {
                        value: e.employee_id,
                        children: [e.name, e.rating === void 0 ? `` : e.rating === null ? ` — not rated yet` : ` — ${e.rating.toFixed(1)}`, Ti(e)]
                    }, e.employee_id))]
                }) : (0, W.jsx)(`input`, {
                    className: `form-input${S?` pms-just-err`:``}`,
                    placeholder: `Employee id`,
                    value: l,
                    "aria-label": `Employee`,
                    "aria-invalid": S || void 0,
                    "aria-describedby": S ? `${x}-emp` : void 0,
                    onChange: e => u(e.target.value)
                }), S ? (0, W.jsx)(`div`, {
                    id: `${x}-emp`,
                    className: `pms-kpi-sub`,
                    role: `alert`,
                    children: (0, W.jsx)(`span`, {
                        className: `pms-tol-bad`,
                        children: `Pick an employee`
                    })
                }) : null]
            }), (0, W.jsxs)(`div`, {
                className: `form-row`,
                children: [(0, W.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, W.jsx)(`label`, {
                        children: `New rating`
                    }), (0, W.jsx)(`input`, {
                        className: `form-input${C?` pms-just-err`:``}`,
                        type: `number`,
                        min: 1,
                        max: a,
                        step: .1,
                        "aria-label": `New rating`,
                        "aria-invalid": C || void 0,
                        "aria-describedby": C ? `${x}-rating` : void 0,
                        placeholder: `e.g. 4.0`,
                        value: d,
                        onChange: e => f(e.target.value)
                    }), C ? (0, W.jsx)(`div`, {
                        id: `${x}-rating`,
                        className: `pms-kpi-sub`,
                        role: `alert`,
                        children: (0, W.jsx)(`span`, {
                            className: `pms-tol-bad`,
                            children: hu(a)
                        })
                    }) : null]
                }), (0, W.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, W.jsx)(`label`, {
                        children: `Reason`
                    }), (0, W.jsx)(`input`, {
                        className: `form-input${h&&!_?` pms-just-err`:``}`,
                        placeholder: `Justification`,
                        value: p,
                        onChange: e => m(e.target.value)
                    })]
                })]
            }), h && !_ ? (0, W.jsxs)(`div`, {
                className: `pms-kpi-sub`,
                children: [(0, W.jsx)(`span`, {
                    className: `pms-tol-bad`,
                    children: `A justification is required for an override`
                }), ` — at least `, 8, ` characters.`]
            }) : (0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                children: `Sets the employee's rating — steps of 0.1 within the cycle's scale. Clears the employee's previous acknowledgement.`
            })]
        })
    })
}

function _u(e) {
    let t = e.split(/[\s/,]+/).filter(e => e !== ``);
    if (t.length !== 5) return {
        error: `Enter 5 percentages, top band first — e.g. 10 / 20 / 40 / 20 / 10.`
    };
    if (t.some(e => !/^\d{1,3}$/.test(e))) return {
        error: `Each target is a whole percent from 0 to 100.`
    };
    let n = t.map(Number);
    if (n.some(e => e > 100)) return {
        error: `Each target is a whole percent from 0 to 100.`
    };
    let r = n.reduce((e, t) => e + t, 0);
    return r === 100 ? {
        targets: n
    } : {
        error: `The targets total ${r}% — they must total exactly 100%.`
    }
}
var vu = e => e.join(` / `);

function yu() {
    let e = o();
    return c({
        mutationFn: async ({
            cycleId: e,
            curve: t
        }) => {
            let n = await nr(`/cycles/${e}/config/`, t);
            return tt.parse(n)
        },
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [`pms`, `calibration`]
            }), e.invalidateQueries({
                queryKey: [`pms`, `cycles`]
            }), e.invalidateQueries({
                queryKey: [`pms`, `analytics`]
            })
        }
    })
}
var bu = [`Outstanding`, `Exceeds`, `Meets`, `Partially`, `Below`];

function xu({
    open: e,
    onOpenChange: t,
    config: n,
    bands: r
}) {
    let {
        fail: i,
        done: a
    } = $(), o = yu(), [s, c] = (0, U.useState)(n ? .mode ? ? `off`), [l, u] = (0, U.useState)(vu(n ? .targets ? ? [10, 20, 40, 20, 10])), d = vu(n ? .targets ? ? [10, 20, 40, 20, 10]), f = n ? .mode ? ? `off`, p = `${e}|${f}|${d}`, [m, h] = (0, U.useState)(p);
    m !== p && (h(p), e && (c(f), u(d)));
    let g = n ? .cycle_id ? ? null,
        _ = !n || !n.editable || g == null,
        v = n ? g == null ? `There is no cycle to configure.` : n.locked_reason ? `${n.locked_reason.charAt(0).toUpperCase()}${n.locked_reason.slice(1)}.` : null : `The server does not report this cycle’s curve yet.`,
        y = _u(l),
        b = `error` in y ? y.error : null;
    return (0, W.jsx)(T, {
        open: e,
        onOpenChange: t,
        icon: `📈`,
        title: `Calibration curve`,
        subtitle: `Forced distribution is off by default — the choice is explicit, never hidden.`,
        size: `narrow`,
        footer: (0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                justifyContent: `flex-end`
            },
            children: [(0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: () => t(!1),
                children: _ ? `Close` : `Cancel`
            }), _ ? null : (0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                disabled: o.isPending || b !== null,
                onClick: () => {
                    _ || g == null || `error` in y || o.mutate({
                        cycleId: g,
                        curve: {
                            curve_mode: s,
                            curve_targets: y.targets
                        }
                    }, {
                        onSuccess: () => {
                            t(!1), a(`Curve set: ${wl.find(([e])=>e===s)?.[1]??s}`, `Target ${vu(y.targets)} — logged to Trust & Audit.`)
                        },
                        onError: i
                    })
                },
                children: o.isPending ? `Saving…` : `Save`
            })]
        }),
        children: (0, W.jsxs)(`div`, {
            className: `pms-portal`,
            children: [_ && v ? (0, W.jsxs)(`div`, {
                className: `pms-tolbar`,
                role: `note`,
                children: [`🔒 `, v]
            }) : null, (0, W.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, W.jsx)(`label`, {
                    htmlFor: `pms-curve-mode`,
                    children: `Mode`
                }), (0, W.jsx)(`select`, {
                    id: `pms-curve-mode`,
                    className: `form-input`,
                    value: s,
                    disabled: _,
                    onChange: e => c(e.target.value),
                    children: wl.map(([e, t]) => (0, W.jsx)(`option`, {
                        value: e,
                        children: t
                    }, e))
                })]
            }), (0, W.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, W.jsx)(`label`, {
                    htmlFor: `pms-curve-targets`,
                    children: `Target distribution`
                }), (0, W.jsx)(`input`, {
                    id: `pms-curve-targets`,
                    className: `form-input`,
                    value: l,
                    disabled: _,
                    "aria-invalid": b !== null,
                    "aria-describedby": `pms-curve-targets-hint`,
                    onChange: e => u(e.target.value)
                }), (0, W.jsx)(`div`, {
                    id: `pms-curve-targets-hint`,
                    className: `pms-kpi-sub`,
                    style: {
                        marginTop: 4
                    },
                    children: b ? ? `Percent per band, top first: ${(r.length===5?r:bu).join(` / `)}. Ticks and the tolerance gate use these.`
                })]
            })]
        })
    })
}
var Su = e => !!(e.dept ? .length || e.manager ? .length || e.designation ? .length);

function Cu(e, t) {
    let n = xc(t);
    return `/kapi/v1/pms/cycles/${e}/results/export/${n?`?${n}`:``}`
}

function wu({
    options: e,
    value: t,
    onChange: n
}) {
    if (!e || !e.departments.length && !e.managers.length && !e.designations.length && !Su(t)) return null;
    let r = (e, r) => {
        let i = { ...t
        };
        r === `` ? delete i[e] : e === `manager` ? i.manager = [Number(r)] : i[e] = [r], n(i)
    };
    return (0, W.jsxs)(`div`, {
        className: `pms-filters`,
        role: `group`,
        "aria-label": `Calibration filters`,
        style: {
            display: `flex`,
            gap: 8,
            alignItems: `center`,
            flexWrap: `wrap`,
            marginBottom: 12
        },
        children: [(0, W.jsx)(`span`, {
            className: `pms-muted`,
            children: `Filter:`
        }), (0, W.jsxs)(`select`, {
            "aria-label": `Department`,
            className: `form-input`,
            style: {
                width: `auto`
            },
            value: t.dept ? .[0] ? ? ``,
            onChange: e => r(`dept`, e.target.value),
            children: [(0, W.jsx)(`option`, {
                value: ``,
                children: `All departments`
            }), e.departments.map(e => (0, W.jsx)(`option`, {
                value: e,
                children: e
            }, e))]
        }), (0, W.jsxs)(`select`, {
            "aria-label": `Manager`,
            className: `form-input`,
            style: {
                width: `auto`
            },
            value: t.manager ? .[0] == null ? `` : String(t.manager[0]),
            onChange: e => r(`manager`, e.target.value),
            children: [(0, W.jsx)(`option`, {
                value: ``,
                children: `All managers`
            }), e.managers.map(e => (0, W.jsx)(`option`, {
                value: String(e.id),
                children: e.name
            }, e.id))]
        }), (0, W.jsxs)(`select`, {
            "aria-label": `Designation`,
            className: `form-input`,
            style: {
                width: `auto`
            },
            value: t.designation ? .[0] ? ? ``,
            onChange: e => r(`designation`, e.target.value),
            children: [(0, W.jsx)(`option`, {
                value: ``,
                children: `All designations`
            }), e.designations.map(e => (0, W.jsx)(`option`, {
                value: e,
                children: e
            }, e))]
        }), Su(t) ? (0, W.jsx)(`button`, {
            type: `button`,
            className: `btn bs bxs`,
            onClick: () => n({}),
            children: `Reset`
        }) : null]
    })
}

function Tu({
    shell: e
}) {
    let {
        formatNumber: t
    } = f(), {
        fail: n,
        done: r
    } = $(), [i, a] = (0, U.useState)({}), {
        data: o,
        isError: s,
        error: c,
        refetch: l
    } = Sc({
        scope: `org`,
        cycleId: e.active_cycle ? .id,
        filters: i
    }), u = H(), {
        onCycle: d
    } = he(), p = d(`calib_session`), m = wc(), [h, g] = (0, U.useState)(!1), [_, v] = (0, U.useState)(!1), [y, b] = (0, U.useState)({}), [x, S] = (0, U.useState)(null), [C, w] = (0, U.useState)(null), [T, E] = (0, U.useState)(!1), D = e.active_cycle ? .id ? ? 0, O = (0, U.useMemo)(() => (o ? .nine_box ? ? []).map(e => y[e.employee_id] ? { ...e,
        ...y[e.employee_id]
    } : e), [o, y]);
    if (s && !o) return (0, W.jsx)(Ve, {
        what: `calibration`,
        error: c,
        onRetry: () => void l()
    });
    if (!o) return null;
    let k = o.distribution.reduce((e, t) => e + t.count, 0),
        A = o.violations ? ? [],
        j = o.tolerance_pts ? ? 2,
        M = o.tolerance_applies ? ? !1;
    return (0, W.jsxs)(W.Fragment, {
        children: [(0, W.jsxs)(`div`, {
            className: `pms-ai`,
            style: {
                marginBottom: 14
            },
            children: [(0, W.jsx)(`span`, {
                className: `pms-ai-badge`,
                children: `Evidence-first`
            }), (0, W.jsx)(`div`, {
                className: `pms-muted`,
                children: `Committee calibration. Open any employee to review their evidence pack — distributions recompute live and every change is audited.`
            })]
        }), (0, W.jsx)(wu, {
            options: o.filter_options,
            value: i,
            onChange: a
        }), Su(i) ? (0, W.jsxs)(`div`, {
            className: `pms-kpi-sub`,
            style: {
                marginTop: -6,
                marginBottom: 12
            },
            children: [`Viewing `, o.scope_label ? ? `a filtered view`, ` — locking calibration still applies to the whole cycle.`]
        }) : null, (0, W.jsxs)(Y, {
            title: (0, W.jsxs)(W.Fragment, {
                children: [`Rating distribution — `, o.scope_label ? ? `Org-wide`, ` (n=`, t(k, 0), `)`, o.is_locked ? (0, W.jsx)(q, {
                    cls: `cp`,
                    children: `🔒 Locked`
                }) : null, o.reopened_subjects ? .length ? (0, W.jsxs)(q, {
                    cls: `ca`,
                    children: [`↻ calibration reopened · `, o.reopened_subjects.length, ` to re-rate`]
                }) : null]
            }),
            aside: (0, W.jsx)(`span`, {
                style: {
                    display: `inline-flex`,
                    gap: 8,
                    alignItems: `center`
                },
                children: (0, W.jsxs)(K, {
                    needs: `calib_norm`,
                    scope: `cycle`,
                    children: [(0, W.jsxs)(`span`, {
                        className: `pms-cyc`,
                        children: [`Forced curve: `, (0, W.jsx)(`b`, {
                            children: o.curve ? ? `Off (guidance)`
                        })]
                    }), (0, W.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm pms-unbuilt`,
                        disabled: !0,
                        title: `Not available yet — normalization toward target is planned for a later release`,
                        children: `Normalize`
                    }), (0, W.jsx)(`button`, {
                        className: `btn bs bsm`,
                        onClick: () => v(!0),
                        children: `Configure curve`
                    })]
                })
            }),
            children: [(0, W.jsx)(lc, {
                buckets: o.distribution,
                violations: A,
                tolerancePts: j,
                children: (0, W.jsx)(K, {
                    needs: `calib_norm`,
                    scope: `cycle`,
                    children: M ? A.length ? (0, W.jsxs)(`div`, {
                        className: `pms-tolbar bad`,
                        children: [`⚠ `, (0, W.jsx)(`b`, {
                            children: A.map(e => `${e.band} ${e.actual}% vs ${e.target}%`).join(` · `)
                        }), ` — outside ±`, j, ` pts.`, (0, W.jsxs)(`span`, {
                            children: [`The session `, (0, W.jsx)(`b`, {
                                children: `cannot lock`
                            }), ` until this is resolved or overridden.`]
                        }), (0, W.jsxs)(`span`, {
                            style: {
                                marginLeft: `auto`,
                                display: `inline-flex`,
                                gap: 6
                            },
                            children: [(0, W.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs pms-unbuilt`,
                                disabled: !0,
                                title: `Not available yet — normalization toward target is planned for a later release`,
                                children: `Normalize`
                            }), (0, W.jsx)(K, {
                                needs: `calib_session`,
                                scope: `cycle`,
                                children: (0, W.jsx)(`button`, {
                                    type: `button`,
                                    className: `btn bs bxs`,
                                    onClick: () => E(!0),
                                    children: `Override a rating`
                                })
                            })]
                        })]
                    }) : (0, W.jsx)(du, {
                        violations: [],
                        tolerancePts: j,
                        applies: !0
                    }) : null
                })
            }), (0, W.jsx)(ve, {
                needs: `calib_norm`,
                scope: `cycle`,
                children: (0, W.jsx)(`div`, {
                    className: `pms-kpi-sub`,
                    style: {
                        marginTop: 6
                    },
                    children: `Distribution is view-only in this preset — turn on Normalization & forced curve in Config to set a target curve and tolerance gate.`
                })
            })]
        }), (0, W.jsx)(Y, {
            title: `9-box — Performance × Potential`,
            aside: (0, W.jsxs)(`span`, {
                style: {
                    display: `inline-flex`,
                    gap: 8,
                    alignItems: `center`
                },
                children: [o.is_locked ? (0, W.jsx)(q, {
                    cls: `cp`,
                    children: `🔒 Locked`
                }) : null, D ? (0, W.jsxs)(W.Fragment, {
                    children: [(0, W.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        disabled: u.pending,
                        title: `Export final ratings, potential and 9-box placements — the filters above apply`,
                        onClick: () => u.download(Cu(D, i), `appraisal_results.xlsx`).catch(n),
                        children: u.pending ? `Preparing…` : `⬇ Export results`
                    }), (0, W.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        disabled: u.pending,
                        title: `Export every submitted review's answers — self, manager, department head and peers`,
                        onClick: () => u.download(`/kapi/v1/pms/cycles/${D}/reviews/export/`, `review_answers.xlsx`).catch(n),
                        children: `⬇ Review answers`
                    })]
                }) : null, (0, W.jsx)(K, {
                    needs: `calib_session`,
                    scope: `cycle`,
                    children: (0, W.jsx)(`button`, {
                        className: `btn bp bsm`,
                        onClick: () => g(!0),
                        children: `Committee session`
                    })
                })]
            }),
            style: {
                marginTop: 16
            },
            children: (0, W.jsx)(yc, {
                placements: O,
                onSelect: S,
                onEvidence: S,
                locked: o.is_locked,
                onMove: p ? (e, t, n) => w({
                    p: e,
                    perf: t,
                    potential: n
                }) : void 0
            })
        }), (0, W.jsx)(fu, {
            open: h,
            onOpenChange: g,
            placements: O,
            locked: o.is_locked,
            cycleId: D,
            onEvidence: e => {
                S(e), g(!1)
            },
            violations: A,
            tolerancePts: j,
            toleranceApplies: M,
            lockOpensAt: o.lock_opens_at
        }), (0, W.jsx)(mu, {
            open: C !== null,
            onOpenChange: e => {
                e || w(null)
            },
            name: C ? .p.name ? ? ``,
            fromLabel: C ? vc(C.p.perf, C.p.potential) : ``,
            toLabel: C ? vc(C.perf, C.potential) : ``,
            pending: m.isPending,
            onApply: (e, t = !1) => {
                if (!C) return;
                let {
                    p: i,
                    perf: a,
                    potential: o
                } = C, s = y[i.employee_id];
                b(e => ({ ...e,
                    [i.employee_id]: {
                        perf: a,
                        potential: o
                    }
                })), w(null), m.mutate({
                    employee_id: i.employee_id,
                    perf: a,
                    potential: o,
                    reason: e,
                    cycle_id: D || void 0,
                    ...t ? {
                        confidential: !0
                    } : {}
                }, {
                    onSuccess: () => {
                        b(e => {
                            let t = { ...e
                            };
                            return delete t[i.employee_id], t
                        }), r(`${i.name} moved to ${vc(a,o)} — reason logged`)
                    },
                    onError: e => {
                        b(e => {
                            let t = { ...e
                            };
                            return s ? t[i.employee_id] = s : delete t[i.employee_id], t
                        }), n(e)
                    }
                })
            }
        }), (0, W.jsx)(gu, {
            open: T,
            onOpenChange: E,
            people: O,
            cycleId: D,
            scaleMax: o.scale_points
        }), (0, W.jsx)(xu, {
            open: _,
            onOpenChange: v,
            config: o.curve_config,
            bands: o.distribution.map(e => e.label)
        }), (0, W.jsx)(gs, {
            employeeId: x ? .employee_id ? ? 0,
            cycleId: D,
            name: x ? .name,
            open: x != null,
            onClose: () => S(null)
        })]
    })
}
var Eu = `/kapi/v1/pms`;

function Du() {
    return s({
        queryKey: [`pms`, `talent`],
        queryFn: async () => {
            let e = await l(`${Eu}/talent/`);
            return fn.parse(e).data
        },
        staleTime: 6e4
    })
}

function Ou() {
    let e = o();
    return c({
        mutationFn: e => Q(`/talent/successors/`, e),
        onSuccess: () => {
            for (let t of [`talent`, `audit`]) e.invalidateQueries({
                queryKey: [`pms`, t]
            })
        }
    })
}

function ku(e, t) {
    let n = e.trim();
    return s({
        queryKey: [`pms`, `team-search`, n],
        queryFn: async () => {
            let e = await l(`${Eu}/team/?q=${encodeURIComponent(n)}&scope=company`);
            return dn.parse(e).data
        },
        enabled: t && n.length > 0,
        staleTime: 3e4
    })
}

function Au() {
    let e = o();
    return c({
        mutationFn: ({
            id: e,
            ...t
        }) => nr(`/talent/successors/${e}/`, t),
        onSuccess: () => {
            for (let t of [`talent`, `audit`]) e.invalidateQueries({
                queryKey: [`pms`, t]
            })
        }
    })
}

function ju() {
    let e = o();
    return c({
        mutationFn: e => l(`${Z}/talent/successors/${e}/`, {
            method: `DELETE`
        }),
        onSuccess: () => {
            for (let t of [`talent`, `audit`]) e.invalidateQueries({
                queryKey: [`pms`, t]
            })
        }
    })
}
var Mu = {
        ready_now: `now`,
        "1_2y": `1–2y`
    },
    Nu = {
        ready_now: `Ready now`,
        "1_2y": `1–2 yrs`
    },
    Pu = e => `${e.successor} (${Mu[e.readiness]})`;

function Fu(e, t) {
    return {
        seeded: e.slice(0, Math.max(0, e.length - t.length)),
        plans: t
    }
}

function Iu({
    plan: e
}) {
    let t = Au(),
        n = ju(),
        {
            fail: r,
            done: i
        } = $(),
        [a, o] = (0, U.useState)(!1),
        s = e.readiness === `ready_now` ? `1_2y` : `ready_now`,
        c = t.isPending || n.isPending;
    return (0, W.jsxs)(`span`, {
        style: {
            display: `inline-flex`,
            alignItems: `center`,
            gap: 2,
            margin: `1px 6px 1px 0`
        },
        "data-testid": `successor-plan-${e.id}`,
        children: [(0, W.jsx)(`span`, {
            className: `chip ${e.readiness===`ready_now`?`cp`:`ci`}`,
            children: Pu(e)
        }), (0, W.jsx)(`button`, {
            type: `button`,
            className: `btn bs bxs`,
            disabled: c,
            onClick: () => t.mutate({
                id: e.id,
                readiness: s
            }, {
                onSuccess: () => i(`Readiness updated`, `${e.successor} — ${Nu[s]} for ${e.role_key}`),
                onError: r
            }),
            title: `Mark ${Nu[s].toLowerCase()}`,
            "aria-label": `Mark ${e.successor} ${Nu[s].toLowerCase()} for ${e.role_key}`,
            children: `⇄`
        }), (0, W.jsx)(`button`, {
            type: `button`,
            className: `btn bs bxs`,
            disabled: c,
            onClick: () => o(!0),
            title: `Remove from the bench`,
            "aria-label": `Remove ${e.successor} from ${e.role_key}`,
            children: `×`
        }), (0, W.jsx)(T, {
            open: a,
            onOpenChange: e => {
                e || o(!1)
            },
            icon: `🔮`,
            title: `Remove successor`,
            subtitle: `${e.successor} — ${e.role_key}`,
            size: `narrow`,
            footer: (0, W.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    justifyContent: `flex-end`
                },
                children: [(0, W.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    onClick: () => o(!1),
                    children: `Cancel`
                }), (0, W.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp bsm`,
                    disabled: n.isPending,
                    onClick: () => n.mutate(e.id, {
                        onSuccess: () => {
                            o(!1), i(`Successor removed`, `${e.successor} — ${e.role_key}`)
                        },
                        onError: r
                    }),
                    children: n.isPending ? `Removing…` : `Remove`
                })]
            }),
            children: (0, W.jsx)(`div`, {
                className: `pms-portal`,
                children: (0, W.jsxs)(`div`, {
                    className: `pms-muted`,
                    children: [`Takes `, e.successor, ` off the bench for this role. The removal is written to the audit log.`]
                })
            })
        })]
    })
}

function Lu({
    id: e,
    value: t,
    onChange: n,
    exclude: r
}) {
    let [i, a] = (0, U.useState)(``), o = ku(i, t === null);
    if (t) return (0, W.jsxs)(`div`, {
        className: `pms-ev-item`,
        "data-testid": `${e}-picked`,
        children: [(0, W.jsxs)(`div`, {
            children: [(0, W.jsx)(`b`, {
                children: t.name
            }), (0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                children: t.dept
            })]
        }), (0, W.jsx)(`span`, {
            style: {
                marginLeft: `auto`
            },
            children: (0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bs bxs`,
                onClick: () => n(null),
                children: `Change`
            })
        })]
    });
    let s = r === void 0 ? [] : typeof r == `number` ? [r] : r,
        c = (o.data ? .people ? ? []).filter(e => !s.includes(e.employee_id));
    return (0, W.jsxs)(W.Fragment, {
        children: [(0, W.jsx)(`input`, {
            id: e,
            className: `form-input`,
            placeholder: `Search the person in the role… (optional)`,
            value: i,
            onChange: e => a(e.target.value)
        }), i.trim() ? (0, W.jsxs)(`div`, {
            "data-testid": `${e}-matches`,
            children: [o.data && c.length === 0 ? (0, W.jsxs)(`div`, {
                className: `pms-kpi-sub`,
                children: [`No active employee matches “`, i.trim(), `”.`]
            }) : c.map(e => (0, W.jsx)(`button`, {
                type: `button`,
                className: `pms-ev-item`,
                style: {
                    width: `100%`,
                    textAlign: `left`,
                    cursor: `pointer`
                },
                onClick: () => {
                    n(e), a(``)
                },
                children: (0, W.jsxs)(`div`, {
                    children: [(0, W.jsx)(`b`, {
                        children: e.name
                    }), (0, W.jsx)(`div`, {
                        className: `pms-kpi-sub`,
                        children: e.dept
                    })]
                })
            }, e.employee_id)), o.data ? .has_more ? (0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                children: `More people match — keep typing to narrow the list.`
            }) : null]
        }) : null]
    })
}

function Ru({
    plan: e,
    current: t,
    onClose: n,
    successorIds: r = []
}) {
    let i = Au(),
        {
            fail: a,
            done: o
        } = $(),
        [s, c] = (0, U.useState)(null),
        l = t => {
            e && i.mutate({
                id: e.id,
                incumbent_employee_id: t ? t.employee_id : null
            }, {
                onSuccess: () => {
                    n(), o(`Incumbent updated`, `${e.role_key} — ${t?t.name:`vacant`}`)
                },
                onError: a
            })
        };
    return (0, W.jsx)(T, {
        open: e !== null,
        onOpenChange: e => {
            e || n()
        },
        icon: `🔮`,
        title: `Set incumbent`,
        subtitle: e ? `${e.role_key}${t?` — now ${t}`:` — vacant`}` : ``,
        size: `narrow`,
        footer: (0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                justifyContent: `flex-end`
            },
            children: [(0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: n,
                children: `Cancel`
            }), t ? (0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                disabled: i.isPending,
                onClick: () => l(null),
                children: `Mark vacant`
            }) : null, (0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                disabled: i.isPending || s === null,
                onClick: () => l(s),
                children: `Save`
            })]
        }),
        children: (0, W.jsx)(`div`, {
            className: `pms-portal`,
            children: (0, W.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, W.jsx)(`label`, {
                    htmlFor: `pmssuc-inc-edit`,
                    children: `Incumbent`
                }), (0, W.jsx)(Lu, {
                    id: `pmssuc-inc-edit`,
                    value: s,
                    onChange: c,
                    exclude: e ? [...r, e.successor_employee_id] : r
                })]
            })
        })
    })
}
var zu = {
        Strong: {
            label: `Ready now`,
            cls: `cp`
        },
        Developing: {
            label: `1–2 yrs`,
            cls: `cl`
        },
        Gap: {
            label: `Gap`,
            cls: `ca`
        }
    },
    Bu = 128,
    Vu = {
        role_key: `Critical role`,
        successor_employee_id: `Successor`,
        incumbent_employee_id: `Incumbent`
    };

function Hu({
    shell: e
}) {
    let {
        data: t,
        isError: n,
        error: r,
        refetch: i
    } = Du(), {
        data: a
    } = Sc({
        scope: `org`
    }), [o, s] = (0, U.useState)(!1), [c, l] = (0, U.useState)(!1), [d, f] = (0, U.useState)(``), [p, m] = (0, U.useState)(``), [h, g] = (0, U.useState)(``), [_, v] = (0, U.useState)(``), [y, b] = (0, U.useState)(null), [x, S] = (0, U.useState)(`ready_now`), [C, w] = (0, U.useState)(null), [E, D] = (0, U.useState)(null), [O, k] = (0, U.useState)(null), [A, j] = (0, U.useState)(null), M = ku(_, c && y === null), N = Ou(), {
        done: P,
        fail: F
    } = $(), [I, L] = (0, U.useState)(null), R = e.active_cycle ? .id ? ? 0;
    if (n && !t) return (0, W.jsx)(Ve, {
        what: `talent`,
        error: r,
        onRetry: () => void i()
    });
    if (!t) return null;
    let z = p || t.succession[0] ? .role || `__other__`,
        B = z === `__other__` ? h.trim() : z,
        V = d.trim().toLowerCase(),
        ee = V ? t.succession.filter(e => `${e.role} ${e.incumbent??``} ${e.successors.join(` `)}`.toLowerCase().includes(V)) : t.succession,
        H = B.length > Bu,
        te = H ? `Critical role must be at most ${Bu} characters` : A ? .field === `role_key` ? A.message : null,
        ne = A ? .field === `successor_employee_id` ? A.message : null,
        re = A ? .field === `incumbent_employee_id` ? A.message : null,
        ie = () => {
            l(!1), k(null), j(null), b(null), v(``), g(``), m(``), w(null)
        },
        ae = e => t.plans.filter(t => t.role_key === e),
        oe = () => {
            if (!y) {
                k(`Pick a successor`);
                return
            }
            if (!B) {
                k(`Name the critical role`);
                return
            }
            H || (k(null), j(null), N.mutate({
                role_key: B,
                successor_employee_id: y.employee_id,
                readiness: x,
                ...C ? {
                    incumbent_employee_id: C.employee_id
                } : {}
            }, {
                onSuccess: e => {
                    P(`Successor assigned`, `${y.name} — ${x===`ready_now`?`ready now`:`1–2 yrs`} for ${e?.role_key??B}. Written to the bench and the audit log.`), ie()
                },
                onError: e => {
                    if (e.status === 409) {
                        k(e.message);
                        return
                    }
                    let t = e instanceof u ? Object.keys(e.details ? ? {}).find(e => e in Vu) : void 0;
                    if (e instanceof u && t) {
                        j({
                            field: t,
                            message: e.message.startsWith(t) ? Vu[t] + e.message.slice(t.length) : e.message
                        });
                        return
                    }
                    F(e)
                }
            }))
        },
        se = (e, t) => t ? (0, W.jsx)(`div`, {
            id: e,
            className: `pms-kpi-sub`,
            role: `alert`,
            style: {
                color: `var(--danger)`,
                marginTop: 4
            },
            children: t
        }) : null,
        ce = t.promotion_candidates,
        le = t.nine_box_summary.filter(e => dc(e) && e.potential === 3).length,
        G = t.succession.filter(e => e.bench_strength === `Strong`).length,
        ue = t.succession.filter(e => e.bench_strength === `Gap`).length,
        de = e => {
            let n = t.nine_box_summary.find(t => t.employee_id === e);
            return n ? {
                3: `High`,
                2: `Moderate`,
                1: `Low`
            }[n.potential] ? ? null : null
        };
    return (0, W.jsxs)(W.Fragment, {
        children: [(0, W.jsxs)(`div`, {
            className: `pms-kpis`,
            children: [(0, W.jsx)(J, {
                label: (0, W.jsx)(W.Fragment, {
                    children: `🌟 High potentials`
                }),
                value: le,
                sub: `top potential band`,
                valColor: `var(--accent)`
            }), (0, W.jsx)(J, {
                label: (0, W.jsx)(W.Fragment, {
                    children: `✅ Ready-now successors`
                }),
                value: G,
                sub: `critical roles`,
                cls: `k-green`,
                valColor: `var(--success)`
            }), (0, W.jsx)(J, {
                label: (0, W.jsx)(W.Fragment, {
                    children: `⚠️ Succession gaps`
                }),
                value: ue,
                sub: `no ready successor`,
                cls: `k-orange`,
                valColor: `var(--warning)`
            }), (0, W.jsx)(J, {
                label: (0, W.jsx)(W.Fragment, {
                    children: `⬆️ Promotion candidates`
                }),
                value: t.promotion_candidates.length,
                sub: `for committee`,
                cls: `k-blue`,
                valColor: `var(--info)`
            })]
        }), (0, W.jsx)(Y, {
            title: `9-box — Performance × Potential`,
            aside: (0, W.jsx)(K, {
                needs: `calib_session`,
                scope: `cycle`,
                children: (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    disabled: !a,
                    onClick: () => s(!0),
                    children: `Committee session`
                })
            }),
            style: {
                marginTop: 16
            },
            children: (0, W.jsx)(yc, {
                placements: t.nine_box_summary,
                onSelect: L
            })
        }), (0, W.jsxs)(`div`, {
            className: `pms-grid pms-g2`,
            style: {
                marginTop: 16
            },
            children: [(0, W.jsx)(Y, {
                title: `Succession bench`,
                aside: (0, W.jsxs)(W.Fragment, {
                    children: [(0, W.jsx)(`span`, {
                        className: `srch`,
                        style: {
                            width: 240
                        },
                        children: (0, W.jsx)(`input`, {
                            id: `pms-bench-q`,
                            placeholder: `Search bench…`,
                            value: d,
                            onChange: e => f(e.target.value),
                            "aria-label": `Search bench`
                        })
                    }), (0, W.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: () => l(!0),
                        children: `＋ Assign successor`
                    })]
                }),
                children: (0, W.jsx)(`div`, {
                    style: {
                        overflowX: `auto`
                    },
                    children: (0, W.jsxs)(`table`, {
                        className: `pms-t`,
                        children: [(0, W.jsx)(`thead`, {
                            children: (0, W.jsxs)(`tr`, {
                                children: [(0, W.jsx)(`th`, {
                                    children: `Critical role`
                                }), (0, W.jsx)(`th`, {
                                    children: `Incumbent`
                                }), (0, W.jsx)(`th`, {
                                    children: `Readiness`
                                }), (0, W.jsx)(`th`, {
                                    children: `Successors`
                                })]
                            })
                        }), (0, W.jsxs)(`tbody`, {
                            children: [ee.map(e => {
                                let t = zu[e.bench_strength],
                                    {
                                        seeded: n,
                                        plans: r
                                    } = Fu(e.successors, ae(e.role));
                                return (0, W.jsxs)(`tr`, {
                                    children: [(0, W.jsx)(`td`, {
                                        children: (0, W.jsx)(`b`, {
                                            children: e.role
                                        })
                                    }), (0, W.jsxs)(`td`, {
                                        children: [e.incumbent || `—`, r.length ? (0, W.jsx)(`button`, {
                                            type: `button`,
                                            className: `btn bs bxs`,
                                            style: {
                                                marginLeft: 6
                                            },
                                            "aria-label": `Edit incumbent of ${e.role}`,
                                            title: `Set the incumbent`,
                                            onClick: () => D({
                                                plan: r[0],
                                                current: e.incumbent ? ? ``,
                                                successorIds: r.map(e => e.successor_employee_id)
                                            }),
                                            children: `✎`
                                        }) : null]
                                    }), (0, W.jsx)(`td`, {
                                        children: (0, W.jsx)(q, {
                                            cls: t.cls,
                                            children: t.label
                                        })
                                    }), (0, W.jsx)(`td`, {
                                        children: e.successors.length ? (0, W.jsxs)(W.Fragment, {
                                            children: [n.map(e => (0, W.jsx)(`span`, {
                                                className: `chip ${/\(now\)/.test(e)?`cp`:`ci`}`,
                                                style: {
                                                    margin: `1px 4px 1px 0`
                                                },
                                                children: e
                                            }, e)), r.map(e => (0, W.jsx)(Iu, {
                                                plan: e
                                            }, e.id))]
                                        }) : (0, W.jsx)(`span`, {
                                            className: `pms-kpi-sub`,
                                            children: `No ready successor — flag`
                                        })
                                    })]
                                }, e.role)
                            }), ee.length === 0 ? (0, W.jsx)(`tr`, {
                                children: (0, W.jsx)(`td`, {
                                    colSpan: 4,
                                    className: `pms-kpi-sub`,
                                    style: {
                                        textAlign: `center`,
                                        padding: 18
                                    },
                                    children: t.succession.length === 0 ? `No critical roles on the bench yet — use ＋ Assign successor to add one` : `No matches for “${d.trim()}”`
                                })
                            }) : null]
                        })]
                    })
                })
            }), (0, W.jsx)(Y, {
                title: `Promotion candidates`,
                children: (0, W.jsx)(`div`, {
                    style: {
                        overflowX: `auto`
                    },
                    children: (0, W.jsxs)(`table`, {
                        className: `pms-t`,
                        children: [(0, W.jsx)(`thead`, {
                            children: (0, W.jsxs)(`tr`, {
                                children: [(0, W.jsx)(`th`, {
                                    children: `Name`
                                }), (0, W.jsx)(`th`, {
                                    children: `Move`
                                }), (0, W.jsx)(`th`, {
                                    children: `Rating`
                                }), (0, W.jsx)(`th`, {
                                    children: `Potential`
                                }), (0, W.jsx)(`th`, {
                                    children: `Tenure`
                                }), (0, W.jsx)(`th`, {
                                    children: `Mgr conf.`
                                })]
                            })
                        }), (0, W.jsxs)(`tbody`, {
                            children: [ce.map(e => {
                                let t = de(e.id);
                                return (0, W.jsxs)(`tr`, {
                                    children: [(0, W.jsx)(`td`, {
                                        children: (0, W.jsx)(`b`, {
                                            children: e.name
                                        })
                                    }), (0, W.jsx)(`td`, {
                                        className: `pms-kpi-sub`,
                                        children: e.next_role ? `${e.role} → ${e.next_role}` : e.role
                                    }), (0, W.jsx)(`td`, {
                                        children: (0, W.jsx)(`b`, {
                                            children: e.rating.toFixed(1)
                                        })
                                    }), (0, W.jsx)(`td`, {
                                        children: t ? (0, W.jsx)(q, {
                                            cls: `cp`,
                                            children: t
                                        }) : (0, W.jsx)(`span`, {
                                            className: `pms-kpi-sub`,
                                            children: `—`
                                        })
                                    }), (0, W.jsxs)(`td`, {
                                        children: [(e.tenure_months / 12).toFixed(1), `y`]
                                    }), (0, W.jsx)(`td`, {
                                        children: e.manager_confidence ? ? (0, W.jsx)(`span`, {
                                            className: `pms-kpi-sub`,
                                            children: `—`
                                        })
                                    })]
                                }, e.id)
                            }), ce.length === 0 ? (0, W.jsx)(`tr`, {
                                children: (0, W.jsx)(`td`, {
                                    colSpan: 6,
                                    className: `pms-kpi-sub`,
                                    style: {
                                        textAlign: `center`,
                                        padding: 18
                                    },
                                    children: `No promotion candidates yet`
                                })
                            }) : null]
                        })]
                    })
                })
            })]
        }), (0, W.jsx)(fu, {
            open: o,
            onOpenChange: s,
            placements: t.nine_box_summary,
            locked: a ? .is_locked ? ? !1,
            cycleId: R,
            onEvidence: e => {
                L(e), s(!1)
            },
            violations: a ? .violations ? ? [],
            tolerancePts: a ? .tolerance_pts ? ? 2,
            toleranceApplies: a ? .tolerance_applies ? ? !1,
            lockOpensAt: a ? .lock_opens_at
        }), (0, W.jsx)(gs, {
            employeeId: I ? .employee_id ? ? 0,
            cycleId: R,
            name: I ? .name,
            open: I != null,
            onClose: () => L(null)
        }), E ? (0, W.jsx)(Ru, {
            plan: E.plan,
            current: E.current,
            successorIds: E.successorIds,
            onClose: () => D(null)
        }, E.plan.id) : null, (0, W.jsx)(T, {
            open: c,
            onOpenChange: e => e ? l(!0) : ie(),
            icon: `🔮`,
            title: `Assign successor`,
            subtitle: `Tag a successor and their readiness — written to the bench and the audit log.`,
            size: `narrow`,
            footer: (0, W.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    justifyContent: `flex-end`
                },
                children: [(0, W.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    onClick: ie,
                    children: `Cancel`
                }), (0, W.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp bsm`,
                    disabled: N.isPending || y === null || !B || H,
                    onClick: oe,
                    title: y === null ? `Pick a successor` : B ? void 0 : `Name the critical role`,
                    children: N.isPending ? `Assigning…` : `Assign`
                })]
            }),
            children: (0, W.jsxs)(`div`, {
                className: `pms-portal`,
                children: [(0, W.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, W.jsx)(`label`, {
                        htmlFor: `pmssuc-role`,
                        children: `Critical role`
                    }), (0, W.jsxs)(`select`, {
                        id: `pmssuc-role`,
                        className: `form-input`,
                        value: z,
                        onChange: e => {
                            m(e.target.value), A ? .field === `role_key` && j(null)
                        },
                        children: [t.succession.map(e => (0, W.jsx)(`option`, {
                            value: e.role,
                            children: e.role
                        }, e.role)), (0, W.jsx)(`option`, {
                            value: `__other__`,
                            children: `Other role…`
                        })]
                    }), z === `__other__` ? (0, W.jsxs)(W.Fragment, {
                        children: [(0, W.jsx)(`input`, {
                            className: `form-input${te?` pms-just-err`:``}`,
                            style: {
                                marginTop: 6
                            },
                            placeholder: `Name the critical role`,
                            value: h,
                            maxLength: Bu,
                            "aria-invalid": !!te,
                            "aria-describedby": te ? `pmssuc-role-err` : void 0,
                            onChange: e => {
                                g(e.target.value), A ? .field === `role_key` && j(null)
                            },
                            "aria-label": `Other role`
                        }), (0, W.jsxs)(`div`, {
                            className: `pms-kpi-sub`,
                            style: {
                                textAlign: `right`
                            },
                            children: [h.trim().length, `/`, Bu]
                        })]
                    }) : null, se(`pmssuc-role-err`, te)]
                }), (0, W.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, W.jsx)(`label`, {
                        htmlFor: `pmssuc-name`,
                        children: `Successor`
                    }), y === null ? (0, W.jsxs)(W.Fragment, {
                        children: [(0, W.jsx)(`input`, {
                            id: `pmssuc-name`,
                            className: `form-input${O===`Pick a successor`||ne?` pms-just-err`:``}`,
                            placeholder: `Search talent…`,
                            value: _,
                            onChange: e => {
                                v(e.target.value), k(null), j(null)
                            }
                        }), (0, W.jsxs)(`div`, {
                            "data-testid": `successor-matches`,
                            children: [_.trim() && M.data ? .people.length === 0 ? (0, W.jsxs)(`div`, {
                                className: `pms-kpi-sub`,
                                children: [`No active employee matches “`, _.trim(), `”.`]
                            }) : (M.data ? .people ? ? []).map(e => (0, W.jsx)(`button`, {
                                type: `button`,
                                className: `pms-ev-item`,
                                style: {
                                    width: `100%`,
                                    textAlign: `left`,
                                    cursor: `pointer`
                                },
                                onClick: () => b(e),
                                children: (0, W.jsxs)(`div`, {
                                    children: [(0, W.jsx)(`b`, {
                                        children: e.name
                                    }), (0, W.jsx)(`div`, {
                                        className: `pms-kpi-sub`,
                                        children: e.dept
                                    })]
                                })
                            }, e.employee_id)), _.trim() && M.data ? .has_more ? (0, W.jsx)(`div`, {
                                className: `pms-kpi-sub`,
                                "data-testid": `successor-more`,
                                children: `More people match — keep typing to narrow the list.`
                            }) : null]
                        })]
                    }) : (0, W.jsxs)(`div`, {
                        className: `pms-ev-item`,
                        "data-testid": `successor-picked`,
                        children: [(0, W.jsxs)(`div`, {
                            children: [(0, W.jsx)(`b`, {
                                children: y.name
                            }), (0, W.jsx)(`div`, {
                                className: `pms-kpi-sub`,
                                children: y.dept
                            })]
                        }), (0, W.jsx)(`span`, {
                            style: {
                                marginLeft: `auto`
                            },
                            children: (0, W.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                onClick: () => {
                                    b(null), ne && j(null)
                                },
                                children: `Change`
                            })
                        })]
                    }), se(`pmssuc-name-err`, ne)]
                }), (0, W.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, W.jsx)(`label`, {
                        htmlFor: `pmssuc-inc`,
                        children: `Incumbent`
                    }), (0, W.jsx)(Lu, {
                        id: `pmssuc-inc`,
                        value: C,
                        exclude: y ? .employee_id,
                        onChange: e => {
                            w(e), re && j(null)
                        }
                    }), se(`pmssuc-inc-err`, re)]
                }), (0, W.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, W.jsx)(`label`, {
                        htmlFor: `pmssuc-ready`,
                        children: `Readiness`
                    }), (0, W.jsxs)(`select`, {
                        id: `pmssuc-ready`,
                        className: `form-input`,
                        value: x,
                        onChange: e => S(e.target.value),
                        children: [(0, W.jsx)(`option`, {
                            value: `ready_now`,
                            children: `Ready now`
                        }), (0, W.jsx)(`option`, {
                            value: `1_2y`,
                            children: `1–2 yrs`
                        })]
                    })]
                }), O ? (0, W.jsx)(`div`, {
                    className: `pms-kpi-sub`,
                    role: `alert`,
                    style: {
                        color: `var(--warning)`
                    },
                    children: O
                }) : null]
            })
        })]
    })
}
var Uu = `/kapi/v1/pms`;

function Wu(e) {
    return s({
        queryKey: [`pms`, `analytics`, e],
        queryFn: async () => {
            let t = await l(`${Uu}/analytics/${e?`?cycle_id=${e}`:``}`);
            return gn.parse(t).data
        },
        staleTime: 12e4
    })
}

function Gu({
    cycleId: e
}) {
    let t = H();
    return e ? (0, W.jsxs)(`span`, {
        style: {
            display: `inline-flex`,
            gap: 6,
            alignItems: `center`
        },
        children: [t.error ? (0, W.jsx)(`span`, {
            className: `pms-kpi-sub`,
            role: `alert`,
            children: t.error.message
        }) : null, (0, W.jsx)(`button`, {
            type: `button`,
            className: `btn bs bsm`,
            disabled: t.pending,
            title: `Export every participant's final rating, potential and 9-box placement`,
            onClick: () => {
                t.download(`/kapi/v1/pms/cycles/${e}/results/export/`, `appraisal_results.xlsx`).catch(() => void 0)
            },
            children: t.pending ? `Preparing…` : `⬇ Export results`
        })]
    }) : null
}

function Ku({
    bands: e,
    rated: t,
    enrolled: n,
    population: r
}) {
    let i = Math.max(...e.map(e => Math.max(e.actual, e.target)), 1);
    return (0, W.jsxs)(Y, {
        title: `Organisation-wide rating distribution`,
        aside: (0, W.jsxs)(`span`, {
            style: {
                fontSize: 11,
                color: `var(--subtle)`
            },
            children: [n > 0 ? `${t.toLocaleString(`en-IN`)} rated of ${n.toLocaleString(`en-IN`)} · ` : r ? `${r} employees · ` : ``, `post-calibration`]
        }),
        children: [e.length === 0 ? (0, W.jsx)(`div`, {
            className: `pms-kpi-sub`,
            "data-testid": `pms-dist-empty`,
            children: `Distribution appears once reviews are rated.`
        }) : null, e.map(e => {
            let t = e.actual / i * 100,
                n = e.target / i * 100,
                r = e.actual - e.target;
            return (0, W.jsxs)(`div`, {
                className: `pms-score-row`,
                children: [(0, W.jsx)(`div`, {
                    className: `pms-score-lbl`,
                    children: e.band
                }), (0, W.jsxs)(`div`, {
                    className: `pms-score-bar`,
                    style: {
                        position: `relative`,
                        overflow: `visible`
                    },
                    children: [(0, W.jsx)(`div`, {
                        className: `pms-score-fill`,
                        style: {
                            width: `${t}%`,
                            background: e.color
                        }
                    }), (0, W.jsx)(`div`, {
                        style: {
                            position: `absolute`,
                            top: -4,
                            height: 18,
                            width: 2,
                            background: `var(--text)`,
                            left: `${n}%`
                        },
                        title: `target ${e.target}%`
                    })]
                }), (0, W.jsxs)(`div`, {
                    className: `pms-score-val`,
                    style: {
                        width: 120
                    },
                    children: [e.actual, `% `, (0, W.jsxs)(`span`, {
                        className: `pms-score-wt`,
                        children: [`/ `, e.target, `%`, ` `, r === 0 ? `` : r > 0 ? (0, W.jsxs)(`span`, {
                            style: {
                                color: `#d97706`
                            },
                            children: [`▲`, r]
                        }) : (0, W.jsxs)(`span`, {
                            style: {
                                color: `#0891b2`
                            },
                            children: [`▼`, -r]
                        })]
                    })]
                })]
            }, e.band)
        }), (0, W.jsxs)(`div`, {
            className: `pms-kpi-sub`,
            style: {
                marginTop: 8
            },
            children: [(0, W.jsx)(`b`, {
                children: `Bar`
            }), ` = actual · `, (0, W.jsx)(`b`, {
                children: `│`
            }), ` tick = guidance target.`]
        })]
    })
}

function qu({
    f: e
}) {
    let t = Math.max(.05, ...e.leniency.managers.map(e => Math.abs(e.delta))),
        n = e => e.toFixed(2);
    return (0, W.jsxs)(`div`, {
        className: `p2-card pms-fair`,
        "data-testid": `pms-fairness`,
        children: [(0, W.jsxs)(`div`, {
            className: `p2-card-title`,
            children: [`Fairness lens`, (0, W.jsx)(`span`, {
                style: {
                    marginLeft: `auto`,
                    fontSize: 11,
                    fontWeight: 500,
                    color: `var(--subtle)`
                },
                children: e.n > 0 ? (0, W.jsxs)(W.Fragment, {
                    children: [`computed from `, e.n.toLocaleString(`en-IN`), ` rated reviews · insight only`]
                }) : (0, W.jsx)(W.Fragment, {
                    children: `no rated reviews yet · insight only`
                })
            })]
        }), (0, W.jsxs)(`div`, {
            className: `pms-fair-h`,
            children: [`Leniency by manager`, (0, W.jsxs)(`span`, {
                children: [e.leniency.company_mean === null ? null : (0, W.jsxs)(W.Fragment, {
                    children: [`mean vs company `, n(e.leniency.company_mean), ` · `]
                }), `managers with ≥ `, e.leniency.min_rated, ` rated reports`]
            })]
        }), e.leniency.managers.map(e => {
            let r = Math.abs(e.delta) / t * 50,
                i = e.delta >= 0;
            return (0, W.jsxs)(`div`, {
                className: `pms-len ${i?`up`:`dn`}`,
                "data-testid": `pms-len`,
                children: [(0, W.jsxs)(`span`, {
                    className: `l`,
                    children: [(0, W.jsx)(`b`, {
                        children: e.name
                    }), (0, W.jsxs)(`small`, {
                        children: [e.dept, ` · n=`, e.n]
                    })]
                }), (0, W.jsxs)(`span`, {
                    className: `t`,
                    children: [(0, W.jsx)(`i`, {}), (0, W.jsx)(`b`, {
                        style: { ...i ? {
                                left: `50%`
                            } : {
                                right: `50%`
                            },
                            width: `${r.toFixed(1)}%`
                        }
                    })]
                }), (0, W.jsxs)(`span`, {
                    className: `n`,
                    children: [i ? `+` : `−`, n(Math.abs(e.delta))]
                })]
            }, e.manager_employee_id ? ? e.name)
        }), e.leniency.managers.length === 0 ? (0, W.jsx)(`div`, {
            className: `pms-kpi-sub pms-fair-hidden`,
            children: e.n === 0 ? `Leniency appears once reviews are rated.` : `No manager has ${e.leniency.min_rated} rated reports yet — nothing to rank.`
        }) : null, e.leniency.excluded.length > 0 ? (0, W.jsxs)(`div`, {
            className: `pms-kpi-sub`,
            style: {
                marginTop: 6
            },
            children: [`Not shown (fewer than `, e.leniency.min_rated, ` rated reports): `, e.leniency.excluded.map(e => `${e.name} (${e.n})`).join(`, `), `.`]
        }) : null, e.promotion === null ? (0, W.jsxs)(`div`, {
            className: `pms-kpi-sub pms-fair-hidden`,
            "data-testid": `pms-promo-hidden`,
            children: [`Promotion rate — hidden until the first promotion is approved this cycle (none of `, e.participants.toLocaleString(`en-IN`), ` participants).`]
        }) : (0, W.jsxs)(`div`, {
            className: `pms-fair-h`,
            style: {
                marginTop: 10
            },
            children: [`Promotion rate `, (0, W.jsxs)(`span`, {
                children: [(e.promotion.rate * 100).toFixed(1), `% · `, e.promotion.approved, ` approved of `, e.promotion.participants.toLocaleString(`en-IN`)]
            })]
        }), (0, W.jsx)(`div`, {
            className: `pms-kpi-sub pms-fair-hidden`,
            "data-cap-off": ``,
            children: e.demographic_note
        }), (0, W.jsx)(`div`, {
            className: `pms-kpi-sub`,
            style: {
                marginTop: 6
            },
            children: `Surfaces systemic leniency for review — no automated action taken.`
        })]
    })
}

function Ju({
    depts: e,
    points: t
}) {
    let n = [...e].sort((e, t) => t.mean - e.mean || e.dept.localeCompare(t.dept)),
        r = n[0],
        i = n[n.length - 1];
    return (0, W.jsxs)(Y, {
        title: `Average rating by department`,
        aside: (0, W.jsx)(`span`, {
            style: {
                fontSize: 11,
                fontWeight: 500,
                color: `var(--subtle)`
            },
            children: `final rating · after calibration overrides`
        }),
        children: [e.length === 0 ? (0, W.jsx)(`div`, {
            className: `pms-kpi-sub`,
            children: `Department means appear once reviews are rated.`
        }) : null, e.map(e => (0, W.jsxs)(`div`, {
            className: `pms-comp-bar`,
            children: [(0, W.jsx)(`span`, {
                className: `l`,
                title: e.dept,
                children: e.dept
            }), (0, W.jsx)(`span`, {
                className: `t`,
                children: (0, W.jsx)(`span`, {
                    className: `f`,
                    style: {
                        width: `${(e.mean/t*100).toFixed(1)}%`
                    }
                })
            }), (0, W.jsx)(`span`, {
                className: `n`,
                children: e.mean.toFixed(2)
            })]
        }, e.dept)), i && r && i !== r ? (0, W.jsxs)(`div`, {
            className: `pms-kpi-sub`,
            style: {
                marginTop: 6
            },
            children: [i.dept, ` `, i.mean.toFixed(2), ` vs `, r.dept, ` `, r.mean.toFixed(2), ` — check leniency before comparing across departments.`]
        }) : null]
    })
}

function Yu({
    shell: e
}) {
    let t = e.active_cycle ? .id ? ? 0,
        {
            data: n,
            isError: r,
            error: i,
            refetch: a
        } = Wu(t);
    return r && !n ? (0, W.jsx)(Ve, {
        what: `analytics`,
        error: i,
        onRetry: () => void a()
    }) : n ? (0, W.jsxs)(W.Fragment, {
        children: [(0, W.jsx)(`div`, {
            style: {
                display: `flex`,
                justifyContent: `flex-end`,
                marginBottom: 8
            },
            children: (0, W.jsx)(Gu, {
                cycleId: t
            })
        }), (0, W.jsx)(`div`, {
            className: `pms-kpis`,
            children: n.kpis.map(e => (0, W.jsx)(J, {
                label: e.label,
                value: e.value,
                sub: e.sub
            }, e.label))
        }), (0, W.jsxs)(`div`, {
            className: `pms-grid pms-g2`,
            children: [(0, W.jsx)(Ku, {
                bands: n.distribution,
                rated: n.fairness.n,
                enrolled: n.fairness.participants,
                population: e.active_cycle ? .population
            }), (0, W.jsx)(qu, {
                f: n.fairness
            })]
        }), (0, W.jsx)(`div`, {
            className: `pms-grid pms-g2`,
            style: {
                marginTop: 14
            },
            children: (0, W.jsx)(Ju, {
                depts: n.distribution_by_dept,
                points: n.scale_points
            })
        })]
    }) : null
}
var Xu = [`Manager`, `Peer`, `Self`];

function Zu(e) {
    let t = {
        Manager: `0`,
        Peer: `0`,
        Self: `0`
    };
    for (let n of (e || ``).split(`·`)) {
        let e = /^\s*([A-Za-z]+)\s+(\d{1,3})\s*$/.exec(n);
        e && Xu.includes(e[1]) && (t[e[1]] = e[2])
    }
    return t
}

function Qu(e) {
    let t = [];
    for (let n of (e || ``).split(`·`)) {
        let e = /^\s*([A-Za-z]+)\s+(\d{1,3})\s*$/.exec(n);
        e && !Xu.includes(e[1]) && t.push({
            group: e[1],
            weight: Number(e[2])
        })
    }
    return t
}

function $u(e) {
    if (Xu.some(t => !/^\d{1,3}$/.test(e[t].trim()) || Number(e[t]) > 100)) return `Each weight must be a whole number from 0 to 100`;
    let t = Xu.reduce((t, n) => t + Number(e[n]), 0);
    return t === 100 ? null : `Weights must total 100 (now ${t})`
}
var ed = e => Xu.map(t => `${t} ${Number(e[t])}`).join(` · `);

function td({
    value: e,
    disabled: t,
    onSave: n
}) {
    let [r, i] = (0, U.useState)(null);
    if (!r) return (0, W.jsxs)(`div`, {
        style: {
            display: `flex`,
            gap: 8,
            alignItems: `center`
        },
        children: [(0, W.jsx)(`b`, {
            children: e
        }), (0, W.jsx)(`button`, {
            type: `button`,
            className: `btn bs bxs`,
            disabled: t,
            onClick: () => i(Zu(e)),
            children: `Edit`
        })]
    });
    let a = $u(r),
        o = Qu(e);
    return (0, W.jsxs)(`div`, {
        style: {
            maxWidth: 260
        },
        children: [(0, W.jsx)(`div`, {
            style: {
                display: `flex`,
                gap: 6
            },
            children: Xu.map(e => (0, W.jsxs)(`label`, {
                className: `pms-kpi-sub`,
                style: {
                    display: `flex`,
                    flexDirection: `column`,
                    gap: 2
                },
                children: [e, (0, W.jsx)(`input`, {
                    className: `form-input`,
                    inputMode: `numeric`,
                    "aria-label": `${e} weight`,
                    style: {
                        width: 64
                    },
                    value: r[e],
                    onChange: t => i({ ...r,
                        [e]: t.target.value
                    })
                })]
            }, e))
        }), o.length > 0 ? (0, W.jsxs)(`div`, {
            className: `pms-kpi-sub`,
            role: `status`,
            style: {
                marginTop: 4
            },
            "data-testid": `pms-rater-unknown`,
            children: [o.map(e => `${e.group} ${e.weight}`).join(` · `), ` is not a rater group the rating applies — move that share to Manager, Peer or Self (upward raters review as Peer).`]
        }) : null, a ? (0, W.jsx)(`div`, {
            className: `pms-kpi-sub`,
            role: `alert`,
            style: {
                color: `var(--danger)`,
                marginTop: 4
            },
            children: a
        }) : null, (0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 6,
                marginTop: 6
            },
            children: [(0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bp bxs`,
                disabled: t || !!a,
                onClick: () => {
                    n(ed(r)), i(null)
                },
                children: `Save`
            }), (0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bs bxs`,
                onClick: () => i(null),
                children: `Cancel`
            })]
        })]
    })
}
var nd = {
    kras: [`goal-library`],
    skills: [`skill-library`, `question-library`],
    questions: [`question-library`]
};

function rd(e) {
    return te(`${Z}/import/${e}/template/`, `PMS_${e}_Import_Template.xlsx`)
}

function id(e) {
    let t = o();
    return c({
        mutationFn: async t => {
            let n = new FormData;
            return n.append(`file`, t), (await l(`${Z}/import/${e}/`, {
                method: `POST`,
                body: n
            })).data
        },
        onSuccess: () => {
            for (let n of nd[e]) t.invalidateQueries({
                queryKey: [`pms`, n]
            })
        }
    })
}
var ad = O({
    data: O({
        skills: N(O({
            id: D().int(),
            name: A(),
            description: A(),
            question_id: D().int().nullable().optional()
        }))
    })
}).passthrough();

function od() {
    return s({
        queryKey: [`pms`, `skill-library`],
        queryFn: async () => ad.parse(await l(`${Z}/config/skills/`)).data
    })
}

function sd() {
    let e = o();
    return c({
        mutationFn: e => Q(`/config/skills/`, e),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [`pms`, `skill-library`]
            }), e.invalidateQueries({
                queryKey: [`pms`, `question-library`]
            })
        }
    })
}

function cd() {
    let e = o();
    return c({
        mutationFn: e => l(`${Z}/config/skills/${e}/`, {
            method: `DELETE`
        }),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`pms`, `skill-library`]
        })
    })
}
var ld = {
    kras: {
        title: `Import KRAs & goals`,
        what: `KRAs and their goals into the KRA library`,
        columns: `KRA Name · Goal Name · Goal Description · Goal Weightage`,
        rule: `All or nothing: a KRA already in the library, or a KRA whose goal weightages do not sum to 100, stops the whole upload.`
    },
    skills: {
        title: `Import skills`,
        what: `skills into the skills library — each one is also added to the review question bank as a Rating question`,
        columns: `Serial Number · Skill Name · Skill Description`,
        rule: `Rows missing a name or description (or naming a skill that exists) are skipped; the rest are added. Put the skill questions in a question set and attach it to a cycle to have them rated.`
    },
    questions: {
        title: `Import appraisal questions`,
        what: `questions into the question library`,
        columns: `Serial Number · Question · Type · Options`,
        rule: `Type is Text, Multiple choice, Yes / No or Rating. Invalid rows are skipped; the rest are added.`
    }
};

function ud(e) {
    if (!e) return `Choose an Excel file to upload`;
    let t = e.name.toLowerCase();
    return t.endsWith(`.xls`) ? `Legacy .xls files are not supported — save the file as .xlsx` : t.endsWith(`.xlsx`) ? e.size > 2097152 ? `The file is larger than 2 MB` : null : `Please upload an Excel (.xlsx) file`
}

function dd(e) {
    let t = e ? .rows;
    return Array.isArray(t) ? t.filter(e => !!e && typeof e == `object` && typeof e.row == `number` && typeof e.message == `string`) : []
}

function fd(e) {
    let t = String(e),
        n = /^[=+\-@]/.test(t) ? `'${t}` : t;
    return /[",\n]/.test(n) ? `"${n.replace(/"/g,`""`)}"` : n
}

function pd(e) {
    return [`Row,Column,Problem`, ...e.map(e => [e.row || `—`, e.column, e.message].map(fd).join(`,`))].join(`
`)
}

function md({
    kind: e,
    onClose: t
}) {
    let n = ld[e],
        [r, i] = (0, U.useState)(null),
        [a, o] = (0, U.useState)(!1),
        [s, c] = (0, U.useState)(null),
        [l, d] = (0, U.useState)(null),
        f = id(e),
        {
            done: p
        } = $(),
        m = ud(r),
        h = () => {
            o(!0), !(m || !r) && (c(null), f.mutate(r, {
                onSuccess: e => {
                    c({
                        result: e,
                        errors: e.errors ? ? [],
                        message: null
                    }), p(`${e.created} imported`, e.skipped ? `${e.skipped} row(s) skipped — see the list` : void 0)
                },
                onError: e => c({
                    result: null,
                    errors: e instanceof u ? dd(e.details) : [],
                    message: e instanceof u ? e.message : `The upload failed. Please try again.`
                })
            }))
        },
        g = () => {
            d(null), rd(e).catch(e => d(e instanceof u ? e.message : `The template could not be downloaded.`))
        },
        _ = s ? .errors ? ? [];
    return (0, W.jsx)(T, {
        open: !0,
        onOpenChange: e => !e && t(),
        icon: `⬆`,
        title: n.title,
        subtitle: `Bulk-load ${n.what} from Excel.`,
        size: `wide`,
        footer: (0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                justifyContent: `flex-end`
            },
            children: [(0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: t,
                children: `Close`
            }), (0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                disabled: f.isPending,
                onClick: h,
                children: f.isPending ? `Uploading…` : `Upload`
            })]
        }),
        children: (0, W.jsxs)(`div`, {
            className: `pms-portal`,
            "data-testid": `pms-import-${e}`,
            children: [(0, W.jsxs)(`div`, {
                className: `pms-kpi-sub`,
                style: {
                    marginBottom: 6
                },
                children: [`Columns: `, (0, W.jsx)(`b`, {
                    children: n.columns
                })]
            }), (0, W.jsxs)(`div`, {
                className: `pms-kpi-sub`,
                style: {
                    marginBottom: 10
                },
                children: [n.rule, ` At most `, 500, ` rows, 2 MB, .xlsx.`]
            }), (0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: g,
                children: `⬇ Download template`
            }), l ? (0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                role: `alert`,
                style: {
                    color: `var(--red, #dc2626)`
                },
                children: l
            }) : null, (0, W.jsxs)(`div`, {
                style: {
                    marginTop: 12
                },
                children: [(0, W.jsx)(`label`, {
                    className: `p2-set-lbl`,
                    htmlFor: `pms-import-file-${e}`,
                    children: `Excel file (.xlsx)`
                }), (0, W.jsx)(`input`, {
                    id: `pms-import-file-${e}`,
                    type: `file`,
                    className: `form-input`,
                    accept: `.xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`,
                    onChange: e => {
                        i(e.target.files ? .[0] ? ? null), c(null)
                    }
                }), a && m ? (0, W.jsx)(`div`, {
                    className: `pms-kpi-sub`,
                    role: `alert`,
                    style: {
                        color: `var(--red, #dc2626)`
                    },
                    children: m
                }) : null]
            }), s ? .result ? (0, W.jsxs)(`div`, {
                className: `pms-ai`,
                style: {
                    marginTop: 12
                },
                "data-testid": `pms-import-summary`,
                children: [(0, W.jsx)(`span`, {
                    className: `pms-ai-badge`,
                    children: `Imported`
                }), (0, W.jsxs)(`div`, {
                    className: `pms-muted`,
                    children: [s.result.created, ` `, e === `kras` ? `KRA(s)` : e === `skills` ? `skill(s)` : `question(s)`, ` added`, s.result.created_goals === void 0 ? `` : ` with ${s.result.created_goals} goal(s)`, s.result.skipped ? ` · ${s.result.skipped} row(s) skipped` : ``, `.`]
                }), (s.result.warnings ? ? []).map(e => (0, W.jsx)(`div`, {
                    className: `pms-kpi-sub`,
                    role: `status`,
                    children: e
                }, e))]
            }) : null, s ? .message ? (0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                role: `alert`,
                style: {
                    marginTop: 12,
                    color: `var(--red, #dc2626)`
                },
                children: s.message
            }) : null, _.length > 0 ? (0, W.jsxs)(`div`, {
                style: {
                    marginTop: 10
                },
                children: [(0, W.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        marginBottom: 6
                    },
                    children: [(0, W.jsxs)(`div`, {
                        className: `pms-sec-h`,
                        style: {
                            margin: 0
                        },
                        children: [`Rows not imported (`, _.length, `)`]
                    }), (0, W.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        style: {
                            marginLeft: `auto`
                        },
                        onClick: () => ee(new Blob([pd(_)], {
                            type: `text/csv`
                        }), `PMS_${e}_import_errors.csv`),
                        children: `⬇ Download errors (CSV)`
                    })]
                }), (0, W.jsx)(`div`, {
                    style: {
                        maxHeight: 240,
                        overflow: `auto`
                    },
                    children: (0, W.jsxs)(`table`, {
                        className: `pms-t`,
                        "data-testid": `pms-import-errors`,
                        children: [(0, W.jsx)(`thead`, {
                            children: (0, W.jsxs)(`tr`, {
                                children: [(0, W.jsx)(`th`, {
                                    children: `Row`
                                }), (0, W.jsx)(`th`, {
                                    children: `Column`
                                }), (0, W.jsx)(`th`, {
                                    children: `Problem`
                                })]
                            })
                        }), (0, W.jsx)(`tbody`, {
                            children: _.map((e, t) => (0, W.jsxs)(`tr`, {
                                children: [(0, W.jsx)(`td`, {
                                    children: e.row || `—`
                                }), (0, W.jsx)(`td`, {
                                    children: e.column
                                }), (0, W.jsx)(`td`, {
                                    children: e.message
                                })]
                            }, `${e.row}-${e.column}-${t}`))
                        })]
                    })
                })]
            }) : null]
        })
    })
}
var hd = [`text`, `mcq`, `boolean`, `rating`];

function gd({
    open: e,
    onOpenChange: t,
    anchorsOn: n,
    ratingScale: r
}) {
    let i = Ri(r),
        {
            done: a,
            fail: o
        } = $(),
        {
            data: s,
            isError: c
        } = Xs(e),
        {
            data: l
        } = Wi(),
        u = Qs(),
        d = $s(),
        f = ec(),
        p = tc(),
        m = rc(),
        [h, g] = (0, U.useState)({
            text: ``,
            qtype: `text`,
            options: ``,
            anchors: {}
        }),
        [_, v] = (0, U.useState)(``),
        [y, b] = (0, U.useState)({}),
        x = (0, U.useMemo)(() => (l ? .cycles ? ? []).filter(e => !/^(signed off|closed)/i.test(e.status)), [l]),
        [S, C] = (0, U.useState)(null),
        w = nc(e ? S : null),
        [E, D] = (0, U.useState)(null),
        [O, k] = (0, U.useState)(!1),
        A = E ? ? (w.data ? .set_id ? String(w.data.set_id) : ``),
        j = h.options.split(`
`).map(e => e.trim()).filter(Boolean),
        M = h.text.trim().length > 0 && (h.qtype !== `mcq` || j.length >= 2),
        N = () => {
            if (!M) return;
            let e = h.qtype === `rating` && n ? Object.fromEntries(Object.entries(h.anchors).filter(([e, t]) => t.trim() && Number(e) <= i.length)) : void 0;
            u.mutate({
                text: h.text.trim(),
                qtype: h.qtype,
                ...h.qtype === `mcq` ? {
                    options: j
                } : {},
                ...e && Object.keys(e).length ? {
                    anchors: e
                } : {}
            }, {
                onSuccess: () => {
                    a(`Question added`, h.text.trim()), g({
                        text: ``,
                        qtype: h.qtype,
                        options: ``,
                        anchors: {}
                    })
                },
                onError: o
            })
        },
        P = Object.keys(y).map(Number),
        F = _.trim().length > 0 && P.length > 0;
    return (0, W.jsx)(T, {
        open: e,
        onOpenChange: t,
        icon: `❓`,
        title: `Review questions`,
        subtitle: `Questions the self and manager reviews answer — build a library, group it into sets, attach a set to a cycle.`,
        size: `wide`,
        footer: (0, W.jsx)(`div`, {
            style: {
                display: `flex`,
                justifyContent: `flex-end`,
                flex: 1
            },
            children: (0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: () => t(!1),
                children: `Close`
            })
        }),
        children: (0, W.jsxs)(`div`, {
            className: `pms-portal`,
            "data-testid": `pms-questionnaire-admin`,
            children: [c ? (0, W.jsx)(`div`, {
                className: `pms-muted`,
                role: `alert`,
                children: `The question library could not be loaded.`
            }) : null, (0, W.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`
                },
                children: [(0, W.jsx)(`div`, {
                    className: `pms-sec-h`,
                    children: `Questions`
                }), (0, W.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bxs`,
                    style: {
                        marginLeft: `auto`
                    },
                    onClick: () => k(!0),
                    children: `⬆ Import from Excel`
                })]
            }), O ? (0, W.jsx)(md, {
                kind: `questions`,
                onClose: () => k(!1)
            }) : null, (s ? .questions ? ? []).length === 0 ? (0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                style: {
                    marginBottom: 8
                },
                children: `No questions yet.`
            }) : (0, W.jsxs)(`table`, {
                className: `pms-t`,
                style: {
                    marginBottom: 10
                },
                children: [(0, W.jsx)(`thead`, {
                    children: (0, W.jsxs)(`tr`, {
                        children: [(0, W.jsx)(`th`, {
                            children: `Question`
                        }), (0, W.jsx)(`th`, {
                            children: `Type`
                        }), (0, W.jsx)(`th`, {})]
                    })
                }), (0, W.jsx)(`tbody`, {
                    children: (s ? .questions ? ? []).map(e => (0, W.jsxs)(`tr`, {
                        "data-testid": `pms-question-row`,
                        children: [(0, W.jsxs)(`td`, {
                            children: [e.text, e.options.length ? (0, W.jsx)(`div`, {
                                className: `pms-kpi-sub`,
                                children: e.options.join(` · `)
                            }) : null]
                        }), (0, W.jsx)(`td`, {
                            children: (0, W.jsx)(q, {
                                cls: `ci`,
                                children: ji[e.qtype] ? ? e.qtype
                            })
                        }), (0, W.jsx)(`td`, {
                            style: {
                                textAlign: `right`
                            },
                            children: (0, W.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                disabled: d.isPending,
                                onClick: () => d.mutate(e.id, {
                                    onSuccess: () => a(`Question deleted`, e.text),
                                    onError: o
                                }),
                                children: `Delete`
                            })
                        })]
                    }, e.id))
                })]
            }), (0, W.jsxs)(`div`, {
                className: `pms-tl-card`,
                style: {
                    marginBottom: 16
                },
                children: [(0, W.jsx)(`label`, {
                    className: `p2-set-lbl`,
                    htmlFor: `pms-q-text`,
                    children: `New question`
                }), (0, W.jsx)(`input`, {
                    id: `pms-q-text`,
                    className: `form-input`,
                    style: {
                        width: `100%`,
                        marginBottom: 8
                    },
                    maxLength: 500,
                    value: h.text,
                    onChange: e => g({ ...h,
                        text: e.target.value
                    }),
                    placeholder: `e.g. What did you achieve this cycle?`
                }), (0, W.jsx)(`label`, {
                    className: `p2-set-lbl`,
                    htmlFor: `pms-q-type`,
                    children: `Type`
                }), (0, W.jsx)(`select`, {
                    id: `pms-q-type`,
                    className: `form-input`,
                    style: {
                        width: `100%`,
                        marginBottom: 8
                    },
                    value: h.qtype,
                    onChange: e => g({ ...h,
                        qtype: e.target.value
                    }),
                    children: hd.map(e => (0, W.jsx)(`option`, {
                        value: e,
                        children: ji[e]
                    }, e))
                }), h.qtype === `mcq` ? (0, W.jsxs)(W.Fragment, {
                    children: [(0, W.jsx)(`label`, {
                        className: `p2-set-lbl`,
                        htmlFor: `pms-q-options`,
                        children: `Choices (one per line, 2–10)`
                    }), (0, W.jsx)(`textarea`, {
                        id: `pms-q-options`,
                        className: `form-input`,
                        rows: 3,
                        style: {
                            width: `100%`,
                            marginBottom: 8
                        },
                        value: h.options,
                        onChange: e => g({ ...h,
                            options: e.target.value
                        })
                    })]
                }) : null, h.qtype === `rating` && n ? (0, W.jsxs)(W.Fragment, {
                    children: [(0, W.jsxs)(`div`, {
                        className: `p2-set-lbl`,
                        children: [`Behavioural anchors (optional, `, i.length, `-point scale)`]
                    }), i.map(e => (0, W.jsx)(`input`, {
                        className: `form-input`,
                        style: {
                            width: `100%`,
                            marginBottom: 4
                        },
                        "aria-label": `Anchor for ${e}`,
                        placeholder: `${e} — what this level looks like`,
                        maxLength: 200,
                        value: h.anchors[String(e)] ? ? ``,
                        onChange: t => g({ ...h,
                            anchors: { ...h.anchors,
                                [String(e)]: t.target.value
                            }
                        })
                    }, e))]
                }) : null, (0, W.jsx)(`div`, {
                    style: {
                        textAlign: `right`
                    },
                    children: (0, W.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        disabled: !M || u.isPending,
                        onClick: N,
                        children: `＋ Add question`
                    })
                })]
            }), (0, W.jsx)(`div`, {
                className: `pms-sec-h`,
                children: `Question sets`
            }), (s ? .sets ? ? []).map(e => (0, W.jsxs)(`div`, {
                className: `pms-ev-item`,
                "data-testid": `pms-question-set`,
                children: [(0, W.jsxs)(`div`, {
                    children: [(0, W.jsx)(`b`, {
                        children: e.name
                    }), (0, W.jsxs)(`div`, {
                        className: `pms-kpi-sub`,
                        children: [e.items.length, ` question`, e.items.length === 1 ? `` : `s`, e.attached_cycles.length ? ` · on ${e.attached_cycles.map(e=>e.name).join(`, `)}` : ``]
                    })]
                }), (0, W.jsx)(`span`, {
                    style: {
                        marginLeft: `auto`
                    },
                    children: (0, W.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        disabled: p.isPending,
                        onClick: () => p.mutate(e.id, {
                            onSuccess: () => a(`Question set deleted`, e.name),
                            onError: o
                        }),
                        children: `Delete`
                    })
                })]
            }, e.id)), (0, W.jsxs)(`div`, {
                className: `pms-tl-card`,
                style: {
                    margin: `8px 0 16px`
                },
                children: [(0, W.jsx)(`label`, {
                    className: `p2-set-lbl`,
                    htmlFor: `pms-set-name`,
                    children: `New set`
                }), (0, W.jsx)(`input`, {
                    id: `pms-set-name`,
                    className: `form-input`,
                    style: {
                        width: `100%`,
                        marginBottom: 8
                    },
                    maxLength: 100,
                    value: _,
                    onChange: e => v(e.target.value),
                    placeholder: `e.g. Annual appraisal form`
                }), (s ? .questions ? ? []).map(e => (0, W.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 8,
                        alignItems: `center`,
                        marginBottom: 4
                    },
                    children: [(0, W.jsxs)(`label`, {
                        style: {
                            display: `flex`,
                            gap: 6,
                            alignItems: `center`,
                            flex: 1,
                            cursor: `pointer`
                        },
                        children: [(0, W.jsx)(`input`, {
                            type: `checkbox`,
                            checked: e.id in y,
                            onChange: t => b(n => {
                                let r = { ...n
                                };
                                return t.target.checked ? r[e.id] = `` : delete r[e.id], r
                            })
                        }), e.text]
                    }), e.id in y ? (0, W.jsx)(`input`, {
                        className: `form-input`,
                        type: `number`,
                        min: 1,
                        max: 100,
                        step: 1,
                        style: {
                            width: 90
                        },
                        "aria-label": `Weight for ${e.text}`,
                        placeholder: `weight`,
                        value: y[e.id],
                        onChange: t => b(n => ({ ...n,
                            [e.id]: t.target.value
                        }))
                    }) : null]
                }, e.id)), (0, W.jsx)(`div`, {
                    style: {
                        textAlign: `right`
                    },
                    children: (0, W.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        disabled: !F || f.isPending,
                        onClick: () => {
                            F && f.mutate({
                                name: _.trim(),
                                items: (s ? .questions ? ? []).filter(e => e.id in y).map(e => ({
                                    question_id: e.id,
                                    weight: y[e.id] ? Number(y[e.id]) : null
                                }))
                            }, {
                                onSuccess: () => {
                                    a(`Question set created`, _.trim()), v(``), b({})
                                },
                                onError: o
                            })
                        },
                        children: `＋ Create set`
                    })
                })]
            }), (0, W.jsx)(`div`, {
                className: `pms-sec-h`,
                children: `Attach to a cycle`
            }), (0, W.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    flexWrap: `wrap`,
                    alignItems: `center`
                },
                children: [(0, W.jsxs)(`select`, {
                    className: `form-input`,
                    "aria-label": `Cycle`,
                    style: {
                        minWidth: 200
                    },
                    value: S === null ? `` : String(S),
                    onChange: e => {
                        C(e.target.value ? Number(e.target.value) : null), D(null)
                    },
                    children: [(0, W.jsx)(`option`, {
                        value: ``,
                        children: `Pick a cycle…`
                    }), x.map(e => (0, W.jsxs)(`option`, {
                        value: String(e.id),
                        children: [e.name, ` · `, e.status]
                    }, e.id))]
                }), (0, W.jsxs)(`select`, {
                    className: `form-input`,
                    "aria-label": `Question set`,
                    style: {
                        minWidth: 200
                    },
                    value: A,
                    disabled: S === null || w.data ? .editable === !1,
                    onChange: e => D(e.target.value),
                    children: [(0, W.jsx)(`option`, {
                        value: ``,
                        children: `No questionnaire`
                    }), (s ? .sets ? ? []).map(e => (0, W.jsx)(`option`, {
                        value: String(e.id),
                        children: e.name
                    }, e.id))]
                }), (0, W.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp bsm`,
                    disabled: S === null || w.data ? .editable === !1 || m.isPending,
                    onClick: () => {
                        S !== null && m.mutate({
                            cycleId: S,
                            setId: A ? Number(A) : null
                        }, {
                            onSuccess: () => {
                                D(null), a(`Questionnaire saved`, A ? `The cycle’s reviews will answer this set.` : `The cycle has no questionnaire.`)
                            },
                            onError: o
                        })
                    },
                    children: `Save`
                })]
            }), S !== null && w.data ? (0, W.jsxs)(`div`, {
                className: `pms-kpi-sub`,
                style: {
                    marginTop: 6
                },
                "data-testid": `pms-cycle-questionnaire`,
                children: [w.data.set_id ? `Attached: ${w.data.name} · ${w.data.questions.length} questions (frozen copy).` : `No questionnaire attached.`, w.data.locked_reason ? ` ${w.data.locked_reason}.` : ``]
            }) : null, (0, W.jsx)(`div`, {
                className: `pms-sec-h`,
                style: {
                    marginTop: 16
                },
                children: `Assign to people`
            }), (0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                style: {
                    marginBottom: 6
                },
                children: `Give some people a different set from the cycle’s — pick a cycle above. Everyone else answers the attached set.`
            }), S === null ? null : (0, W.jsx)(sc, {
                cycleId: S,
                scope: `admin`
            }, S)]
        })
    })
}

function _d({
    value: e
}) {
    let {
        fail: t,
        done: n
    } = $(), r = o(), i = Ko(), a = e ? ? 2, [s, c] = (0, U.useState)(String(a)), l = tl(s), u = l === `` && Number(s) !== a, d = () => {
        if (!u || i.isPending) return;
        let e = Number(s);
        i.mutateAsync({
            calibration: {
                tolerance_pts: e
            }
        }).then(() => {
            r.invalidateQueries({
                queryKey: [`pms`, `calibration`]
            }), n(`Calibration tolerance saved`, `±${e} pts · applies to new cycles; a launched cycle keeps the one it froze`)
        }, t)
    };
    return (0, W.jsxs)(`div`, {
        style: {
            display: `inline-flex`,
            flexDirection: `column`,
            alignItems: `flex-end`,
            gap: 4
        },
        children: [(0, W.jsxs)(`span`, {
            style: {
                display: `inline-flex`,
                gap: 6,
                alignItems: `center`
            },
            children: [`±`, (0, W.jsx)(`input`, {
                className: `form-input`,
                style: {
                    width: 64
                },
                inputMode: `numeric`,
                value: s,
                "aria-label": `Calibration tolerance (± pts)`,
                "aria-invalid": l ? !0 : void 0,
                onChange: e => c(e.target.value),
                onKeyDown: e => {
                    e.key === `Enter` && d()
                }
            }), `pts`, u ? (0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bp bxs`,
                disabled: i.isPending,
                onClick: d,
                children: i.isPending ? `Saving…` : `Save`
            }) : null]
        }), l ? (0, W.jsx)(`span`, {
            className: `v-red`,
            role: `alert`,
            style: {
                fontSize: 12
            },
            children: l
        }) : null]
    })
}

function vd({
    policy: e
}) {
    let [t, n] = (0, U.useState)(!1);
    return (0, W.jsxs)(`span`, {
        style: {
            display: `inline-flex`,
            gap: 8,
            alignItems: `center`
        },
        children: [(0, W.jsx)(`span`, {
            className: `pms-kpi-sub`,
            "data-testid": `pms-cfg-default-reminders`,
            children: e ? Xo(e).replace(`🔔 Reminders: `, ``).replace(`off for this cycle`, `off`) : `—`
        }), (0, W.jsx)(`button`, {
            type: `button`,
            className: `btn bs bxs`,
            disabled: !e,
            onClick: () => n(!0),
            children: `Edit`
        }), (0, W.jsx)(ns, {
            open: t,
            policy: e,
            onClose: () => n(!1)
        })]
    })
}

function yd({
    label: e,
    hint: t,
    children: n
}) {
    return (0, W.jsxs)(`div`, {
        className: `p2-set-row`,
        children: [(0, W.jsxs)(`div`, {
            children: [(0, W.jsx)(`div`, {
                className: `p2-set-lbl`,
                children: e
            }), t ? (0, W.jsx)(`div`, {
                className: `p2-set-hint`,
                children: t
            }) : null]
        }), n]
    })
}

function bd({
    value: e,
    options: t,
    onChange: n,
    disabled: r,
    label: i
}) {
    let a = t.includes(e) ? t : [e, ...t];
    return (0, W.jsx)(`select`, {
        className: `form-input`,
        style: {
            maxWidth: 160
        },
        value: e,
        disabled: r,
        "aria-label": i,
        "aria-busy": r || void 0,
        onChange: e => n(e.target.value),
        children: a.map(e => (0, W.jsx)(`option`, {
            children: e
        }, e))
    })
}
var xd = 120,
    Sd = 200,
    Cd = {
        name: `Framework name`,
        applies_to: `Applies to`,
        competencies: `Competencies`
    };

function wd(e) {
    let t = {};
    e.name.trim().length > xd && (t.name = `Framework name must be at most ${xd} characters`), e.applies_to.trim().length > xd && (t.applies_to = `Applies to must be at most ${xd} characters`);
    let n = e.competencies.trim();
    return n !== `` && !(/^\d+$/.test(n) && Number(n) <= Sd) && (t.competencies = `Competencies must be a whole number from 0 to ${Sd}`), t
}
var Td = {
    peers: {
        hide: !1,
        note: `nominations are rejected`
    },
    oneonone: {
        hide: !1,
        note: `1:1s cancelled`
    },
    feedback: {
        hide: !1,
        note: `feedback requests closed`
    },
    career: {
        hide: !0,
        note: `career profiles are hidden, not deleted — they reappear when the switch is turned back on`
    },
    calib_session: {
        hide: !0,
        note: `calibration moves are hidden, not deleted — they reappear when the switch is turned back on`
    }
};

function Ed(e) {
    let t = t => e.filter(e => !!Td[e.key] ? .hide === t).reduce((e, t) => e + t.count, 0),
        n = t(!1),
        r = t(!0),
        i = e => `${e} item${e===1?``:`s`}`,
        a = n && r ? `Close ${n}, hide ${r} and switch` : r ? `Hide ${i(r)} and switch` : `Close ${i(n)} and switch`,
        o = e.map(e => Td[e.key] ? .note).filter(Boolean).join(`; `);
    return {
        button: a,
        busy: n ? `Closing…` : `Hiding…`,
        note: o ? `${o.charAt(0).toUpperCase()}${o.slice(1)}.` : ``
    }
}
var Dd = {
    "Informs (default)": `Raters rate Goals; goal progress informs, not auto-scored`,
    "Auto-score": `Goals = goal progress on the scale (0% → 1, 100% → top); raters skip it`,
    Never: `Raters rate Goals; goal progress is not shown as an input`
};

function Od({
    shell: e
}) {
    let {
        fail: t,
        done: n
    } = $(), {
        data: r,
        isError: i,
        error: a,
        refetch: s
    } = Go(), c = Ko(), l = (0, U.useRef)(!1), d = Yo(), [f, p] = (0, U.useState)(!1), [m, g] = (0, U.useState)(null), [_, v] = (0, U.useState)(null), y = o(), b = qo(), x = Jo(), [S, C] = (0, U.useState)(null), [w, E] = (0, U.useState)(``);
    if (i && !r) return (0, W.jsx)(Ve, {
        what: `settings`,
        error: a,
        onRetry: () => void s()
    });
    if (!r) return null;
    let D = r.switches ? Object.fromEntries(ne.map(e => [e, !!r.switches ? .[e]])) : null,
        O = r.preset ? ? (D ? ce(D) : `custom`),
        k = r.unavailable_caps ? ? Tr,
        A = ne.filter(e => !k.includes(e)),
        j = D ? A.filter(e => D[e]).length : 0,
        M = r.unbuilt_guardrails ? ? Er,
        N = e.capabilities ? .source === `company`,
        P = N ? `Applies now — no running cycle holds a frozen configuration; the next launch freezes it.` : e.capabilities ? .source === `cycle` && e.active_cycle ? .name ? `Applies to the next cycle — ${e.active_cycle.name} keeps its launch configuration.` : `Applies to the next cycle.`,
        F = (e, r) => {
            if (e instanceof u && e.status === 409) {
                let t = e.details ? ? {};
                if (Array.isArray(t.in_use)) {
                    E(``), C({
                        rows: t.in_use,
                        action: r
                    });
                    return
                }
                if (t.current) {
                    y.setQueryData([`pms`, `config`], t.current), y.invalidateQueries({
                        queryKey: [`pms`, `config`]
                    }), y.invalidateQueries({
                        queryKey: [`pms`, `shell`]
                    }), n(`Configuration changed elsewhere`, `Reloaded the latest switches — please try again.`);
                    return
                }
            }
            t(e)
        },
        I = (e, t) => {
            if (!D) return;
            let i = !D[e];
            b.mutate({
                switches: {
                    [e]: i
                },
                expected_version: r.config_version,
                ...t ? {
                    force: !0,
                    reason: t.reason
                } : {}
            }, {
                onSuccess: t => {
                    C(null);
                    let r = t.also_changed.filter(t => t !== e).map(e => ie[e] ? .title ? ? e),
                        a = Object.values(t.closed).reduce((e, t) => e + t, 0);
                    n(`${i?`On`:`Off`}: ${ie[e].title}`, [r.length ? `also turned ${i?`on`:`off`} ${r.join(`, `)}` : ``, a ? `${a} open record${a===1?``:`s`} closed` : ``, P].filter(Boolean).join(` · `))
                },
                onError: t => F(t, {
                    kind: `switch`,
                    key: e
                })
            })
        },
        L = (e, t) => x.mutate({
            preset: e,
            expected_version: r.config_version,
            ...t ? {
                force: !0,
                reason: t.reason
            } : {}
        }, {
            onSuccess: t => {
                C(null);
                let r = A.filter(e => t.config.switches ? .[e]).length;
                n(`Preset: ${ae[e].label}`, `${r} of ${A.length} available capabilities on · ${P}`)
            },
            onError: t => F(t, {
                kind: `preset`,
                preset: e
            })
        }),
        R = b.isPending || x.isPending,
        z = e => {
            l.current || (l.current = !0, c.mutate(e, {
                onSuccess: () => n(`Configuration saved`, P),
                onError: t,
                onSettled: () => {
                    l.current = !1
                }
            }))
        },
        B = c.isPending,
        V = () => {
            if (!m) return;
            let e = m.competencies.trim();
            d.mutate({
                name: m.name.trim(),
                applies_to: m.applies_to.trim() || void 0,
                ...e === `` ? {} : {
                    competencies: Number(e)
                }
            }, {
                onSuccess: () => {
                    g(null), n(`Framework created`, `${m.name.trim()} is now available to cycles.`)
                },
                onError: e => {
                    let n = e instanceof u ? Object.keys(e.details ? ? {}).find(e => e in Cd) : void 0;
                    if (e instanceof u && n) {
                        let t = e.details ? .[n] ? .[0] ? ? e.message;
                        v({
                            draft: m,
                            field: n,
                            message: t.startsWith(n) ? Cd[n] + t.slice(n.length) : t
                        });
                        return
                    }
                    t(e)
                }
            })
        },
        ee = _ && _.draft === m ? _ : null,
        H = m ? { ...wd(m),
            ...ee ? {
                [ee.field]: ee.message
            } : {}
        } : {},
        te = !!m && Object.keys(wd(m)).length > 0,
        oe = e => {
            m && g({ ...m,
                ...e
            })
        },
        se = e => H[e] ? (0, W.jsx)(`div`, {
            id: `pms-fw-${e}-err`,
            className: `pms-kpi-sub`,
            role: `alert`,
            style: {
                color: `var(--danger)`,
                marginTop: -8,
                marginBottom: 12
            },
            children: H[e]
        }) : null,
        le = ({
            k: e,
            label: t
        }) => M.includes(e) ? (0, W.jsx)(`span`, {
            title: Dr,
            "aria-label": `${t} guardrail — not available yet`,
            children: (0, W.jsx)(q, {
                cls: `ca`,
                children: `Not available yet`
            })
        }) : (0, W.jsx)(h, {
            checked: !!r[e],
            onChange: t => z({
                [e]: t
            }),
            label: `${t} guardrail`,
            disabled: B
        });
    return (0, W.jsxs)(W.Fragment, {
        children: [D ? (0, W.jsxs)(W.Fragment, {
            children: [(0, W.jsxs)(`div`, {
                className: `pms-ai`,
                style: {
                    marginBottom: 14
                },
                children: [(0, W.jsx)(`span`, {
                    className: `pms-ai-badge`,
                    children: `Checkbox PMS`
                }), (0, W.jsxs)(`div`, {
                    className: `pms-muted`,
                    children: [(0, W.jsx)(`b`, {
                        children: `Turn on only what your company runs.`
                    }), ` Pick a preset, then flip any switch. Anything off disappears from every screen for employees, managers and HR — no locked placeholders.`, ` `, N ? (0, W.jsxs)(W.Fragment, {
                        children: [`No launched cycle has frozen a configuration, so changes apply `, (0, W.jsx)(`b`, {
                            children: `now`
                        }), `, on every screen; the next cycle freezes this configuration at launch.`]
                    }) : (0, W.jsxs)(W.Fragment, {
                        children: [`Changes apply to the `, (0, W.jsx)(`b`, {
                            children: `next cycle`
                        }), `; a running cycle keeps the configuration it launched with.`]
                    })]
                })]
            }), (0, W.jsxs)(`div`, {
                className: `pms-sec-h`,
                children: [`Preset`, O === `custom` ? (0, W.jsx)(`span`, {
                    className: `pms-kpi-sub`,
                    style: {
                        fontWeight: 500,
                        marginLeft: 8
                    },
                    children: `Custom — switches changed by hand`
                }) : null]
            }), (0, W.jsx)(`div`, {
                className: `pms-preset`,
                role: `radiogroup`,
                "aria-label": `Capability preset`,
                children: [`simple`, `standard`, `full`].map(e => (0, W.jsxs)(`div`, {
                    role: `radio`,
                    "aria-checked": O === e,
                    tabIndex: 0,
                    className: `pms-preset-card${O===e?` on`:``}`,
                    onClick: () => !R && O !== e && L(e),
                    onKeyDown: t => {
                        (t.key === `Enter` || t.key === ` `) && (t.preventDefault(), !R && O !== e && L(e))
                    },
                    children: [(0, W.jsxs)(`b`, {
                        children: [ae[e].icon, ` `, ae[e].label]
                    }), (0, W.jsx)(`span`, {
                        children: ae[e].blurb
                    })]
                }, e))
            }), (0, W.jsxs)(`div`, {
                className: `pms-sec-h`,
                style: {
                    marginTop: 10
                },
                children: [`Capabilities `, (0, W.jsxs)(`span`, {
                    className: `pms-kpi-sub`,
                    style: {
                        fontWeight: 500,
                        marginLeft: 8
                    },
                    children: [j, ` of `, A.length, ` available on`]
                })]
            }), re.map(e => (0, W.jsx)(Y, {
                title: e.group,
                style: {
                    marginBottom: 12
                },
                children: e.items.map(e => k.includes(e.key) ? (0, W.jsxs)(`div`, {
                    className: `pms-swrow`,
                    title: Dr,
                    children: [(0, W.jsxs)(`div`, {
                        children: [(0, W.jsxs)(`div`, {
                            className: `pms-sw-t`,
                            children: [e.title, ` `, (0, W.jsx)(q, {
                                cls: `ca`,
                                children: `Not available yet`
                            })]
                        }), (0, W.jsx)(`div`, {
                            className: `pms-sw-s`,
                            children: e.hint
                        })]
                    }), (0, W.jsx)(`span`, {
                        role: `switch`,
                        "aria-checked": !1,
                        "aria-disabled": `true`,
                        "aria-label": e.title,
                        className: `p2-sw`,
                        style: {
                            opacity: .4,
                            cursor: `not-allowed`
                        }
                    })]
                }, e.key) : (0, W.jsxs)(`div`, {
                    className: `pms-swrow`,
                    children: [(0, W.jsxs)(`div`, {
                        children: [(0, W.jsxs)(`div`, {
                            className: `pms-sw-t`,
                            children: [e.title, e.requires ? (0, W.jsxs)(`span`, {
                                className: `pms-kpi-sub`,
                                style: {
                                    fontWeight: 500
                                },
                                children: [` `, `· needs `, e.requires.map(e => ie[e].title.split(` — `)[0].split(` & `)[0]).join(`, `)]
                            }) : null]
                        }), (0, W.jsx)(`div`, {
                            className: `pms-sw-s`,
                            children: e.hint
                        })]
                    }), (0, W.jsx)(`span`, {
                        role: `switch`,
                        "aria-checked": D[e.key],
                        "aria-label": e.title,
                        tabIndex: 0,
                        className: `p2-sw${D[e.key]?` on`:``}`,
                        onClick: () => !R && I(e.key),
                        onKeyDown: t => {
                            !R && (t.key === `Enter` || t.key === ` `) && (t.preventDefault(), I(e.key))
                        }
                    })]
                }, e.key))
            }, e.group)), (0, W.jsx)(`div`, {
                className: `pms-sec-h`,
                style: {
                    marginTop: 18
                },
                children: `Scales, weights & AI guardrails`
            })]
        }) : null, (0, W.jsx)(T, {
            open: S !== null,
            onOpenChange: e => {
                !e && !R && C(null)
            },
            icon: `⚠️`,
            title: `Open records block this change`,
            subtitle: `Turning a capability off hides everything under it. These records are still live.`,
            size: `narrow`,
            footer: (0, W.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    justifyContent: `flex-end`
                },
                children: [(0, W.jsx)(`button`, {
                    className: `btn bs bsm`,
                    disabled: R,
                    onClick: () => C(null),
                    children: `Cancel`
                }), S && S.rows.every(e => e.forceable) ? (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    disabled: R || w.trim().length < 12,
                    onClick: () => S.action.kind === `switch` ? I(S.action.key, {
                        reason: w.trim()
                    }) : L(S.action.preset, {
                        reason: w.trim()
                    }),
                    children: R ? Ed(S.rows).busy : Ed(S.rows).button
                }) : null]
            }),
            children: S ? (0, W.jsxs)(`div`, {
                className: `pms-portal`,
                children: [S.rows.map(e => (0, W.jsx)(`div`, {
                    className: `pms-ev-item`,
                    children: (0, W.jsxs)(`div`, {
                        children: [(0, W.jsx)(`b`, {
                            children: ie[e.key] ? .title ? ? e.key
                        }), (0, W.jsxs)(`div`, {
                            className: `pms-kpi-sub`,
                            children: [e.count, ` open `, e.count === 1 ? `record` : `records`, e.examples.length ? ` · ${e.examples.join(`, `)}` : ``, e.forceable ? `` : ` · must be closed by hand first`]
                        })]
                    })
                }, e.key)), S.rows.every(e => e.forceable) ? (0, W.jsxs)(W.Fragment, {
                    children: [(0, W.jsxs)(`label`, {
                        className: `p2-set-lbl`,
                        style: {
                            marginTop: 10
                        },
                        children: [`Reason `, (0, W.jsx)(`span`, {
                            style: {
                                color: `var(--warning)`
                            },
                            children: `· required`
                        })]
                    }), (0, W.jsx)(`textarea`, {
                        className: `form-input${w&&w.trim().length<12?` pms-just-err`:``}`,
                        rows: 3,
                        style: {
                            width: `100%`
                        },
                        value: w,
                        onChange: e => E(e.target.value),
                        placeholder: `Why these records are being closed or hidden — written to the audit trail on every record.`
                    }), (0, W.jsxs)(`div`, {
                        className: `pms-kpi-sub`,
                        style: {
                            marginTop: 4
                        },
                        children: [`At least 12 characters. `, Ed(S.rows).note]
                    })]
                }) : (0, W.jsx)(`div`, {
                    className: `pms-kpi-sub`,
                    style: {
                        marginTop: 10
                    },
                    children: `Growth plans are HR records and live non-annual cycles cannot be closed by a configuration change. Close them from their own screens, then retry.`
                })]
            }) : null
        }), (0, W.jsxs)(`div`, {
            className: `pms-grid pms-g2`,
            children: [(0, W.jsxs)(Y, {
                title: `Review model`,
                children: [(0, W.jsx)(yd, {
                    label: `Rating scale`,
                    hint: `5 / 10 / 4 / 3-point · a launched cycle keeps the scale it launched with`,
                    children: (0, W.jsx)(bd, {
                        value: r.rating_scale,
                        options: [...Le],
                        label: `Rating scale`,
                        disabled: B,
                        onChange: e => z({
                            rating_scale: e
                        })
                    })
                }), (0, W.jsx)(yd, {
                    label: `Section weights`,
                    hint: `Goals / Competencies / Values`,
                    children: (0, W.jsx)(`div`, {
                        children: (0, W.jsx)(`b`, {
                            children: r.section_weights
                        })
                    })
                }), (0, W.jsx)(yd, {
                    label: `OKR scoring`,
                    hint: Dd[r.okr_scoring] ? ? `Informs rating, not auto-scored`,
                    children: (0, W.jsx)(bd, {
                        value: r.okr_scoring,
                        options: [`Informs (default)`, `Auto-score`, `Never`],
                        label: `OKR scoring`,
                        disabled: B,
                        onChange: e => z({
                            okr_scoring: e
                        })
                    })
                }), (0, W.jsx)(yd, {
                    label: `Rater weights (360)`,
                    hint: `Manager / Peer / Self · skip-level counts with peers · totals 100`,
                    children: (0, W.jsx)(td, {
                        value: r.rater_weights,
                        disabled: B,
                        onSave: e => z({
                            rater_weights: e
                        })
                    })
                }), r.calibration ? (0, W.jsx)(yd, {
                    label: `Calibration tolerance (± pts)`,
                    hint: `How far a band may sit from the curve before the lock is refused`,
                    children: (0, W.jsx)(_d, {
                        value: r.calibration.tolerance_pts
                    }, r.calibration.tolerance_pts)
                }) : null, r.reminders ? (0, W.jsx)(yd, {
                    label: `Default reminders`,
                    hint: `New cycles start with this schedule`,
                    children: (0, W.jsx)(vd, {
                        policy: r.reminders
                    })
                }) : null]
            }), (0, W.jsxs)(Y, {
                title: `AI & guardrails`,
                children: [(0, W.jsx)(yd, {
                    label: `AI review drafting`,
                    hint: `Evidence-grounded · human edit required`,
                    children: (0, W.jsx)(le, {
                        k: `ai_drafting`,
                        label: `AI review drafting`
                    })
                }), (0, W.jsx)(yd, {
                    label: `360 summarization`,
                    children: (0, W.jsx)(le, {
                        k: `ai_summarization`,
                        label: `360 summarization`
                    })
                }), (0, W.jsx)(yd, {
                    label: `Bias & quality checks`,
                    hint: `Advisory · never blocking`,
                    children: (0, W.jsx)(le, {
                        k: `bias_checks`,
                        label: `Bias & quality checks`
                    })
                }), (0, W.jsx)(yd, {
                    label: `Proactive coaching nudges`,
                    hint: `Observational only — no wellbeing inference`,
                    children: (0, W.jsx)(le, {
                        k: `coaching_nudges`,
                        label: `Proactive coaching nudges`
                    })
                }), (0, W.jsx)(yd, {
                    label: `AI sets ratings`,
                    hint: `Hard-disabled by policy`,
                    children: (0, W.jsx)(q, {
                        cls: `ca`,
                        children: `Never`
                    })
                })]
            })]
        }), r.switches ? .qtypes ? (0, W.jsx)(Y, {
            style: {
                marginTop: 16
            },
            title: `Review questions`,
            aside: (0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                onClick: () => p(!0),
                children: `Manage questions`
            }),
            children: (0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                children: `Text, multiple-choice, yes / no and rating questions the self and manager reviews answer. Group them into a set and attach the set to a cycle before it reaches Self-review — the cycle keeps a frozen copy.`
            })
        }) : null, f ? (0, W.jsx)(gd, {
            open: !0,
            onOpenChange: e => !e && p(!1),
            anchorsOn: !!r.switches ? .anchors,
            ratingScale: r.rating_scale
        }) : null, (0, W.jsx)(Y, {
            style: {
                marginTop: 16
            },
            title: `Competency frameworks`,
            aside: (0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                onClick: () => g({
                    name: ``,
                    applies_to: ``,
                    competencies: ``
                }),
                children: `＋ Framework`
            }),
            children: (0, W.jsxs)(`table`, {
                className: `pms-t`,
                children: [(0, W.jsx)(`thead`, {
                    children: (0, W.jsxs)(`tr`, {
                        children: [(0, W.jsx)(`th`, {
                            children: `Framework`
                        }), (0, W.jsx)(`th`, {
                            children: `Applies to`
                        }), (0, W.jsx)(`th`, {
                            children: `Competencies`
                        }), (0, W.jsx)(`th`, {
                            children: `Scale anchors`
                        })]
                    })
                }), (0, W.jsx)(`tbody`, {
                    children: r.frameworks.map(e => (0, W.jsxs)(`tr`, {
                        children: [(0, W.jsx)(`td`, {
                            children: (0, W.jsx)(`b`, {
                                children: e.name
                            })
                        }), (0, W.jsx)(`td`, {
                            children: e.applies_to
                        }), (0, W.jsx)(`td`, {
                            children: e.competencies
                        }), (0, W.jsx)(`td`, {
                            children: (0, W.jsx)(q, {
                                cls: `ci`,
                                children: e.anchor
                            })
                        })]
                    }, e.name))
                })]
            })
        }), (0, W.jsx)(T, {
            open: m !== null,
            onOpenChange: e => {
                !e && !d.isPending && g(null)
            },
            icon: `🧩`,
            title: `New competency framework`,
            subtitle: `Define a framework and add competencies after creating.`,
            size: `narrow`,
            footer: (0, W.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    justifyContent: `flex-end`
                },
                children: [(0, W.jsx)(`button`, {
                    className: `btn bs bsm`,
                    disabled: d.isPending,
                    onClick: () => g(null),
                    children: `Cancel`
                }), (0, W.jsx)(`button`, {
                    className: `btn bp bsm`,
                    disabled: d.isPending || !m ? .name.trim() || te,
                    onClick: V,
                    children: d.isPending ? `Creating…` : `Create`
                })]
            }),
            children: m ? (0, W.jsxs)(`div`, {
                className: `pms-portal`,
                children: [(0, W.jsx)(`label`, {
                    className: `p2-set-lbl`,
                    htmlFor: `pms-fw-name`,
                    children: `Framework name`
                }), (0, W.jsx)(`input`, {
                    id: `pms-fw-name`,
                    className: `form-input${H.name?` pms-just-err`:``}`,
                    style: {
                        width: `100%`,
                        marginBottom: 12
                    },
                    value: m.name,
                    maxLength: xd,
                    "aria-invalid": !!H.name,
                    "aria-describedby": H.name ? `pms-fw-name-err` : void 0,
                    disabled: d.isPending,
                    onChange: e => oe({
                        name: e.target.value
                    })
                }), se(`name`), (0, W.jsx)(`label`, {
                    className: `p2-set-lbl`,
                    htmlFor: `pms-fw-applies_to`,
                    children: `Applies to`
                }), (0, W.jsx)(`input`, {
                    id: `pms-fw-applies_to`,
                    className: `form-input${H.applies_to?` pms-just-err`:``}`,
                    style: {
                        width: `100%`,
                        marginBottom: 12
                    },
                    placeholder: `All`,
                    maxLength: xd,
                    "aria-invalid": !!H.applies_to,
                    "aria-describedby": H.applies_to ? `pms-fw-applies_to-err` : void 0,
                    value: m.applies_to,
                    disabled: d.isPending,
                    onChange: e => oe({
                        applies_to: e.target.value
                    })
                }), se(`applies_to`), (0, W.jsx)(`label`, {
                    className: `p2-set-lbl`,
                    htmlFor: `pms-fw-competencies`,
                    children: `Competencies`
                }), (0, W.jsx)(`input`, {
                    id: `pms-fw-competencies`,
                    className: `form-input${H.competencies?` pms-just-err`:``}`,
                    style: {
                        width: `100%`
                    },
                    type: `number`,
                    min: 0,
                    max: Sd,
                    step: 1,
                    placeholder: `0`,
                    "aria-invalid": !!H.competencies,
                    "aria-describedby": H.competencies ? `pms-fw-competencies-err` : void 0,
                    value: m.competencies,
                    disabled: d.isPending,
                    onChange: e => oe({
                        competencies: e.target.value
                    })
                }), H.competencies ? (0, W.jsx)(`div`, {
                    id: `pms-fw-competencies-err`,
                    className: `pms-kpi-sub`,
                    role: `alert`,
                    style: {
                        color: `var(--danger)`,
                        marginTop: 6
                    },
                    children: H.competencies
                }) : null, (0, W.jsx)(`div`, {
                    className: `pms-kpi-sub`,
                    style: {
                        marginTop: 6
                    },
                    children: `Leave blank to start at 0 — competencies are added after the framework exists.`
                })]
            }) : null
        })]
    })
}
var kd = `/kapi/v1/pms`;

function Ad(e) {
    let t = new URLSearchParams;
    return e.scope === `company` ? t.set(`cycle_id`, `company`) : e.scope !== `all` && e.cycleId && t.set(`cycle_id`, String(e.cycleId)), e.kind && e.kind !== `all` && t.set(`kind`, e.kind), e.q ? .trim() && t.set(`q`, e.q.trim()), e.actor ? .trim() && t.set(`actor`, e.actor.trim()), e.from && t.set(`from`, e.from), e.to && t.set(`to`, e.to), t.set(`page`, String(e.page ? ? 1)), t.set(`page_size`, String(e.pageSize ? ? 25)), t.toString()
}

function jd(e, t) {
    let n = t ? .status ? ? 0;
    return !(n >= 400 && n < 500) && e < 2
}

function Md(e, t = {}) {
    let n = Ad(e);
    return s({
        enabled: t.enabled ? ? !0,
        queryKey: [`pms`, `audit`, n],
        queryFn: async () => {
            let e = await l(`${kd}/audit/?${n}`);
            return Cn.parse(e).data
        },
        staleTime: 12e4,
        placeholderData: e => e,
        retry: jd
    })
}
var Nd = [`ts`, `actor`, `actor_role`, `action`, `subject`, `before`, `after`, `reason`],
    Pd = 5e4,
    Fd = (e = new Date) => `${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`,
    Id = {
        from: `From`,
        to: `To`
    };

function Ld(e) {
    let t = e ? .details,
        n = Object.entries(t ? ? {}).map(([e, t]) => `${Id[e]??e} ${(t[0]??``).replace(/`(\w+)`/g,(e,t)=>Id[t]??t)}`);
    return n.length ? n.join(` · `) : e ? .message || `The row count could not be read.`
}

function Rd({
    open: e,
    onOpenChange: t,
    cycleName: n,
    filters: r,
    kindLabel: i,
    totalRows: a,
    totalActs: s
}) {
    let {
        download: c,
        pending: l,
        error: u,
        clearError: d
    } = H(), f = o(), {
        done: p
    } = $(), [m, h] = (0, U.useState)(``), [g, _] = (0, U.useState)(``);
    (0, U.useEffect)(() => {
        e && d()
    }, [e, d]);
    let v = !!(m && g && m > g),
        y = !v && (!!m || !!g && g !== Fd()),
        b = Md({ ...r,
            from: m || void 0,
            to: g || void 0,
            page: 1,
            pageSize: 25
        }, {
            enabled: e && y
        }),
        x = y && b.isError && !b.isFetching,
        S = b.error ? .status ? ? 0,
        C = x && S >= 400 && S < 500,
        w = x && !C,
        E = v ? `From must not be after To` : C ? Ld(b.error) : null,
        D = y && !x && (b.isFetching || b.isPlaceholderData || !b.data),
        O = y && b.data && !D ? b.data : null,
        k = O ? O.total ? ? O.total_rows ? ? a : a,
        A = O ? O.total_rows ? ? k : s ? ? k,
        j = !D && k > 5e4,
        M = i ? ? (!r.kind || r.kind === `all` ? `All` : r.kind),
        N = Math.max(1, Math.round(k * .14));
    return (0, W.jsx)(T, {
        open: e,
        onOpenChange: e => {
            !e && !l && t(!1)
        },
        icon: `⬇`,
        title: `Export audit trail — XLSX`,
        subtitle: `Fixed columns · the rows currently filtered · this export is itself written to the trail.`,
        size: `narrow`,
        footer: (0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                justifyContent: `flex-end`
            },
            children: [(0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: () => t(!1),
                disabled: l,
                children: `Cancel`
            }), (0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                onClick: async () => {
                    let e = `/kapi/v1/pms/audit/export/?${Ad({...r,from:m||void 0,to:g||void 0,page:1,pageSize:25}).replace(/&?page=\d+&page_size=\d+$/,`
                    `)}`, n = () => f.invalidateQueries({
                        queryKey: [`pms`, `audit`]
                    });
                    try {
                        let r = await c(e, `trust_audit.xlsx`);
                        t(!1), p(`⬇ ${k} row${k===1?``:`s`} exported — logged as audit_exported`, r), n()
                    } catch (e) {
                        e ? .status === 413 && n()
                    }
                },
                disabled: l || j || D || w || !!E,
                title: E ? ? void 0,
                children: l ? `Preparing…` : D ? `Counting…` : `Download XLSX`
            })]
        }),
        children: (0, W.jsxs)(`div`, {
            className: `pms-portal`,
            children: [(0, W.jsxs)(`div`, {
                className: `form-row`,
                children: [(0, W.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, W.jsx)(`label`, {
                        htmlFor: `pmsxa-cycle`,
                        children: `Cycle`
                    }), (0, W.jsx)(`input`, {
                        id: `pmsxa-cycle`,
                        className: `form-input`,
                        value: n,
                        readOnly: !0
                    })]
                }), (0, W.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, W.jsx)(`label`, {
                        htmlFor: `pmsxa-from`,
                        children: `From`
                    }), (0, W.jsx)(`input`, {
                        id: `pmsxa-from`,
                        className: `form-input`,
                        type: `date`,
                        value: m,
                        max: g || Fd(),
                        onChange: e => h(e.target.value)
                    })]
                }), (0, W.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, W.jsx)(`label`, {
                        htmlFor: `pmsxa-to`,
                        children: `To`
                    }), (0, W.jsx)(`input`, {
                        id: `pmsxa-to`,
                        className: `form-input`,
                        type: `date`,
                        value: g,
                        min: m || void 0,
                        onChange: e => _(e.target.value)
                    })]
                })]
            }), (0, W.jsx)(`div`, {
                className: `pms-sec-h`,
                children: `Columns (fixed)`
            }), (0, W.jsx)(`div`, {
                className: `pms-cols`,
                children: Nd.map(e => (0, W.jsx)(`code`, {
                    children: e
                }, e))
            }), (0, W.jsx)(`div`, {
                className: `pms-est${j?` bad`:``}`,
                "data-testid": `pms-export-estimate`,
                children: E ? (0, W.jsx)(W.Fragment, {
                    children: `Fix the date range to count the rows.`
                }) : w ? (0, W.jsxs)(W.Fragment, {
                    children: [`Couldn’t count the rows in this date range.`, ` `, (0, W.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: () => {
                            b.refetch()
                        },
                        children: `Retry`
                    })]
                }) : D ? (0, W.jsx)(W.Fragment, {
                    children: `Counting the rows in this date range…`
                }) : j ? (0, W.jsxs)(W.Fragment, {
                    children: [`⚠ `, (0, W.jsx)(`b`, {
                        children: k.toLocaleString()
                    }), ` rows exceed the `, Pd.toLocaleString(), `-row cap — narrow the date range (413).`]
                }) : (0, W.jsxs)(W.Fragment, {
                    children: [(0, W.jsx)(`b`, {
                        children: k
                    }), ` row`, k === 1 ? `` : `s`, A > k ? (0, W.jsxs)(W.Fragment, {
                        children: [` (`, A, ` acts — a coalesced row keeps its ×n in the file)`]
                    }) : null, ` · filter: `, (0, W.jsx)(`b`, {
                        children: M
                    }), r.q ? (0, W.jsxs)(W.Fragment, {
                        children: [` · “`, r.q, `”`]
                    }) : null, ` · about `, N, ` KB`]
                })
            }), E ? (0, W.jsxs)(`div`, {
                className: `pms-est bad`,
                role: `alert`,
                "data-testid": `pms-export-error`,
                children: [`✕ `, E]
            }) : u ? (0, W.jsxs)(`div`, {
                className: `pms-est bad`,
                role: `alert`,
                "data-testid": `pms-export-error`,
                children: [u.status === 413 ? `⚠ ` : `✕ `, u.message]
            }) : null, (0, W.jsxs)(`div`, {
                className: `pms-kpi-sub`,
                children: [`Admin / HR only · company-scoped · JSON columns stringified · an `, (0, W.jsx)(`b`, {
                    children: `audit_exported`
                }), ` row (who, filters, row count) is written when you download; a refused export is logged as `, (0, W.jsx)(`b`, {
                    children: `audit_export_refused`
                }), `.`]
            })]
        })
    })
}

function zd(e) {
    let t = e.reviewer && e.rater_type !== `self` && !e.label.includes(`by ${e.reviewer}`) ? ` · by ${e.reviewer}` : ``;
    return `${e.label}${t}`
}

function Bd(e) {
    let t = new Date(e.submitted_at),
        n = Number.isNaN(t.getTime()) ? `` : ` · ${t.toLocaleDateString(`en-IN`,{day:`2-digit`,month:`short`})}`;
    return `${zd(e)}${n} · ${e.handed_off?`handed off to Payroll`:`v${e.version}`}`
}

function Vd({
    open: e,
    onOpenChange: t,
    cycleId: n,
    scalePoints: r = 5
}) {
    let [i, a] = (0, U.useState)(``), [o, s] = (0, U.useState)(null), [c, l] = (0, U.useState)(``), [d, f] = (0, U.useState)(!1), [p, m] = (0, U.useState)(null), [h, g] = (0, U.useState)(null), [_, v] = (0, U.useState)(!1), {
        data: y
    } = Sr(n, L(i.trim(), 250), e), b = y ? .scale_points ? ? r, x = Cr(), {
        done: S,
        fail: C
    } = $();
    (0, U.useEffect)(() => {
        e || (a(``), s(null), l(``), f(!1), m(null), g(null))
    }, [e]);
    let w = (0, U.useMemo)(() => y ? .items ? ? [], [y]),
        E = (0, U.useMemo)(() => w.find(e => e.review_id === o) ? ? null, [w, o]),
        D = y ? .total ? ? w.length,
        O = c.trim().length >= 12;
    return (0, W.jsxs)(T, {
        open: e,
        onOpenChange: t,
        icon: `🔓`,
        title: `Reopen a review`,
        subtitle: `Reopening unlocks a signed-off review — it is versioned and logged.`,
        footer: (0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                justifyContent: `flex-end`
            },
            children: [(0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: () => t(!1),
                children: `Cancel`
            }), (0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                onClick: async () => {
                    if (!(!E || !O)) {
                        g(null);
                        try {
                            let e = (await x.mutateAsync({
                                reviewId: E.review_id,
                                reason: c.trim(),
                                force: d
                            })) ? .version;
                            S(`Review reopened`, `${zd(E)} is v${e??`?`} — the rater's task is open again${d?`; the Payroll handoff is superseded (Reconciliation required)`:``}.`), t(!1)
                        } catch (e) {
                            let t = e instanceof u ? e.details : void 0;
                            if (e instanceof u && e.status === 409 && t && `version` in t) {
                                m({
                                    pushed_rating: t.pushed_rating ? ? null,
                                    version: t.version ? ? 1,
                                    pushed_at: t.pushed_at ? ? null
                                });
                                return
                            }
                            if (e instanceof u && e.status === 403 && d) {
                                g(e.message);
                                return
                            }
                            C(e)
                        }
                    }
                },
                disabled: !E || !O || x.isPending || !!p && !d,
                title: E ? O ? void 0 : `A reason of at least 12 characters is required` : `Pick a submitted review`,
                children: x.isPending ? `Reopening…` : d ? `Force reopen` : `Reopen`
            })]
        }),
        children: [(0, W.jsxs)(`div`, {
            className: `pms-portal`,
            children: [(0, W.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, W.jsx)(`label`, {
                    htmlFor: `pmsro-q`,
                    children: `Search`
                }), (0, W.jsx)(`input`, {
                    id: `pmsro-q`,
                    className: `form-input`,
                    placeholder: `Employee, rater or review type…`,
                    value: i,
                    onChange: e => a(e.target.value)
                })]
            }), (0, W.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, W.jsx)(`label`, {
                    htmlFor: `pmsro-emp`,
                    children: `Review`
                }), (0, W.jsx)(`select`, {
                    id: `pmsro-emp`,
                    className: `form-input`,
                    size: Math.min(Math.max(w.length, 2), 6),
                    value: o === null ? `` : String(o),
                    onChange: e => {
                        s(e.target.value ? Number(e.target.value) : null), m(null), f(!1)
                    },
                    children: w.map(e => (0, W.jsx)(`option`, {
                        value: String(e.review_id),
                        children: Bd(e)
                    }, e.review_id))
                }), (0, W.jsx)(`div`, {
                    style: {
                        marginTop: 4,
                        display: `flex`,
                        justifyContent: `flex-end`
                    },
                    children: (0, W.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        disabled: !E,
                        onClick: () => v(!0),
                        title: E ? `Read this submitted review` : `Pick a submitted review`,
                        children: `View`
                    })
                }), D > w.length ? (0, W.jsxs)(`div`, {
                    className: `pms-kpi-sub`,
                    style: {
                        marginTop: 4
                    },
                    children: [`Showing `, w.length, ` of `, D, ` — search to narrow.`]
                }) : null, E ? .handed_off && !p ? (0, W.jsx)(`div`, {
                    className: `pms-kpi-sub`,
                    style: {
                        marginTop: 4
                    },
                    children: `This rating has been handed off to Payroll — a plain reopen will be refused.`
                }) : null]
            }), (0, W.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, W.jsxs)(`label`, {
                    htmlFor: `pmsro-reason`,
                    children: [`Reason (required, `, 12, `+ characters)`]
                }), (0, W.jsx)(`textarea`, {
                    id: `pmsro-reason`,
                    className: `form-input${c&&!O?` pms-just-err`:``}`,
                    rows: 2,
                    value: c,
                    placeholder: `Why reopen? This is written to the audit log and shown on the record.`,
                    onChange: e => l(e.target.value)
                })]
            }), p ? (0, W.jsxs)(`div`, {
                className: `pms-tolbar bad pms-handoff`,
                style: {
                    margin: `0 0 12px`
                },
                "data-testid": `pms-reopen-refused`,
                children: [`⛔ `, (0, W.jsx)(`b`, {
                    children: `Refused — already handed off.`
                }), ` `, E ? .subject, `’s rating `, (0, W.jsxs)(`b`, {
                    children: [p.pushed_rating ? ? `—`, ` / `, b]
                }), ` (v`, p.version, `) was pushed to Kredily Payroll`, p.pushed_at ? ` on ${new Date(p.pushed_at).toLocaleDateString(`en-IN`,{day:`2-digit`,month:`short`,year:`numeric`})}` : ``, `; Payroll’s copy is authoritative (D4).`, (0, W.jsxs)(`label`, {
                    style: {
                        display: `flex`,
                        gap: 8,
                        alignItems: `flex-start`,
                        width: `100%`,
                        marginTop: 6,
                        fontWeight: 500,
                        cursor: `pointer`
                    },
                    children: [(0, W.jsx)(`input`, {
                        type: `checkbox`,
                        checked: d,
                        onChange: e => f(e.target.checked),
                        style: {
                            marginTop: 3
                        }
                    }), (0, W.jsxs)(`span`, {
                        children: [`Force reopen (admin only) — marks the handoff `, (0, W.jsx)(`b`, {
                            children: `superseded`
                        }), `, clears `, E ? .subject, `’s calibration placement, and lists them under`, (0, W.jsx)(`b`, {
                            children: ` Reconciliation required`
                        }), ` on Compensation. Payroll is `, (0, W.jsx)(`b`, {
                            children: `not`
                        }), ` re-pushed until an admin pushes again or dismisses with a reason.`]
                    })]
                })]
            }) : null, h ? (0, W.jsx)(`div`, {
                className: `pms-kpi-sub`,
                role: `alert`,
                style: {
                    color: `var(--danger)`
                },
                children: h
            }) : null]
        }), _ && E ? (0, W.jsx)(gi, {
            reviewId: E.review_id,
            open: !0,
            onOpenChange: e => !e && v(!1)
        }) : null]
    })
}

function Hd({
    onClose: e
}) {
    let {
        data: t,
        isError: n,
        isLoading: r
    } = Ya(!0), i = Ja(), {
        done: a,
        fail: o
    } = $(), [s, c] = (0, U.useState)(null), l = t ? .items ? ? [];
    return (0, W.jsxs)(T, {
        open: !0,
        onOpenChange: t => !t && e(),
        icon: `🛡`,
        title: `Moderate the recognition wall`,
        subtitle: `Every public praise post in the company, newest first. Each act is recorded on the audit trail.`,
        size: `wide`,
        children: [n ? (0, W.jsx)(`div`, {
            className: `pms-kpi-sub`,
            role: `alert`,
            children: `The wall could not be loaded right now.`
        }) : null, r ? (0, W.jsx)(`div`, {
            className: `pms-kpi-sub`,
            children: `Loading…`
        }) : null, t && l.length === 0 ? (0, W.jsx)(`div`, {
            className: `pms-kpi-sub`,
            children: `No public praise yet.`
        }) : null, l.length > 0 ? (0, W.jsx)(`div`, {
            style: {
                overflowX: `auto`
            },
            children: (0, W.jsxs)(`table`, {
                className: `pms-t`,
                "data-testid": `pms-recog-moderation`,
                children: [(0, W.jsx)(`thead`, {
                    children: (0, W.jsxs)(`tr`, {
                        children: [(0, W.jsx)(`th`, {
                            children: `When`
                        }), (0, W.jsx)(`th`, {
                            children: `Post`
                        }), (0, W.jsx)(`th`, {
                            children: `State`
                        }), (0, W.jsx)(`th`, {})]
                    })
                }), (0, W.jsx)(`tbody`, {
                    children: l.map(e => (0, W.jsxs)(`tr`, {
                        style: e.state && e.state !== `visible` ? {
                            opacity: .65
                        } : void 0,
                        children: [(0, W.jsx)(`td`, {
                            className: `pms-kpi-sub`,
                            style: {
                                whiteSpace: `nowrap`
                            },
                            children: e.when
                        }), (0, W.jsxs)(`td`, {
                            children: [(0, W.jsx)(`b`, {
                                children: e.from
                            }), ` `, (0, W.jsxs)(`span`, {
                                className: `pms-kpi-sub`,
                                children: [`→ `, e.to, ` · `, e.competency]
                            }), (0, W.jsx)(`div`, {
                                className: `pms-kpi-sub`,
                                children: e.msg
                            })]
                        }), (0, W.jsx)(`td`, {
                            className: `pms-kpi-sub`,
                            children: Ga(e)
                        }), (0, W.jsxs)(`td`, {
                            style: {
                                whiteSpace: `nowrap`
                            },
                            children: [e.can_hide ? (0, W.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                onClick: () => c({
                                    item: e,
                                    act: `hide`
                                }),
                                children: `Hide`
                            }) : null, e.can_unhide ? (0, W.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                disabled: i.isPending,
                                onClick: () => i.mutate({
                                    id: e.id,
                                    hidden: !1
                                }, {
                                    onSuccess: () => a(`Post shown again`),
                                    onError: o
                                }),
                                children: `Show again`
                            }) : null, e.can_remove ? (0, W.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                style: {
                                    marginLeft: 6
                                },
                                onClick: () => c({
                                    item: e,
                                    act: `remove`
                                }),
                                children: `Remove`
                            }) : null]
                        })]
                    }, e.id))
                })]
            })
        }) : null, s ? (0, W.jsx)(Za, {
            item: s.item,
            act: s.act,
            onClose: () => c(null)
        }) : null]
    })
}
var Ud = [{
        cls: `k-orange`,
        valColor: `var(--warning)`
    }, {
        cls: `k-blue`,
        valColor: `var(--info)`
    }, {
        valColor: `var(--accent)`
    }, {
        cls: `k-blue`,
        valColor: `var(--info)`
    }],
    Wd = [
        [`all`, `All`],
        [`override`, `Overrides`],
        [`reopen`, `Reopens`],
        [`calib`, `Calibration`],
        [`ai`, `AI-assist`],
        [`self`, `Self-service`],
        [`dispute`, `Disputes`]
    ],
    Gd = [`Jan`, `Feb`, `Mar`, `Apr`, `May`, `Jun`, `Jul`, `Aug`, `Sep`, `Oct`, `Nov`, `Dec`];

function Kd(e, t = new Date) {
    let n = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(e ? ? ``);
    if (!n) return null;
    let [, r, i, a, o, s] = n;
    return `${a} ${Gd[Number(i)-1]}${Number(r)===t.getFullYear()?``:` ${r}`} ${o}:${s}`
}

function qd({
    shell: e
}) {
    let t = e.active_cycle ? .id ? ? 0,
        [n, r] = (0, U.useState)(t ? `cycle` : `all`),
        [i, a] = (0, U.useState)(`all`),
        [o, s] = (0, U.useState)(``),
        [c, l] = (0, U.useState)(1),
        [u, d] = (0, U.useState)(Sn[0]),
        f = L(o, 300),
        {
            data: p,
            isError: h,
            error: g,
            refetch: _
        } = Md({
            cycleId: t,
            scope: n,
            kind: i,
            q: f,
            page: c,
            pageSize: u
        }),
        {
            data: v
        } = Sc({
            scope: `org`,
            cycleId: e.active_cycle ? .id
        }),
        [y, b] = (0, U.useState)(!1),
        [x, S] = (0, U.useState)(!1),
        [C, w] = (0, U.useState)(!1),
        [T, E] = (0, U.useState)(!1);
    if (h && !p) return (0, W.jsx)(Ve, {
        what: `the audit trail`,
        error: g,
        onRetry: () => void _()
    });
    if (!p) return null;
    let D = e => /AI|draft/i.test(e) ? (0, W.jsx)(q, {
            cls: `ci`,
            children: e
        }) : /override|refused|reopen/i.test(e) ? (0, W.jsx)(q, {
            cls: `ca`,
            children: e
        }) : (0, W.jsx)(q, {
            cls: `cl`,
            children: e
        }),
        O = p.total ? ? p.entries.length,
        k = p.total_rows ? ? O,
        A = (e, t) => `${e} ${t}${e===1?``:`s`}`,
        j = k === O ? A(O, `row`) : `${A(O,`row`)} · ${A(k,`act`)}`,
        M = e => {
            a(e), l(1)
        },
        N = e => {
            s(e), l(1)
        },
        P = n === `company` ? `Company settings (no cycle)` : n === `all` ? `All cycles + company settings` : e.active_cycle ? .name ? ? `This cycle`;
    return (0, W.jsxs)(W.Fragment, {
        children: [(0, W.jsx)(`div`, {
            className: `pms-kpis`,
            children: p.kpis.map((e, t) => (0, W.jsx)(J, {
                cls: Ud[t] ? .cls,
                valColor: Ud[t] ? .valColor,
                label: e.label,
                value: e.value,
                sub: e.sub
            }, e.label))
        }), (0, W.jsxs)(`div`, {
            className: `pms-ai`,
            style: {
                marginBottom: 14
            },
            children: [(0, W.jsx)(`span`, {
                className: `pms-ai-badge`,
                children: `Trust`
            }), (0, W.jsx)(`div`, {
                className: `pms-muted`,
                children: `Every override, normalization, reopen, and AI-assist is immutable and traceable. Calibration comments can be kept confidential while remaining in the log.`
            })]
        }), (0, W.jsx)(`div`, {
            style: {
                display: `flex`,
                marginBottom: 12
            },
            children: (0, W.jsxs)(`span`, {
                className: `ph-wrap`,
                style: {
                    marginLeft: `auto`,
                    display: `inline-flex`,
                    gap: 8
                },
                children: [(0, W.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    onClick: () => S(!0),
                    children: `↩ Reopen a review`
                }), (0, W.jsx)(K, {
                    needs: `feedback`,
                    children: (0, W.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: () => w(!0),
                        children: `🛡 Moderate recognition`
                    })
                }), (0, W.jsx)(K, {
                    needs: `calib_session`,
                    scope: `cycle`,
                    children: (0, W.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: () => b(!0),
                        children: `✏ Override a rating`
                    })
                })]
            })
        }), (0, W.jsx)(gu, {
            open: y,
            onOpenChange: b,
            people: v ? .nine_box ? ? [],
            cycleId: t,
            scaleMax: v ? .scale_points
        }), C ? (0, W.jsx)(Hd, {
            onClose: () => w(!1)
        }) : null, x ? (0, W.jsx)(Vd, {
            open: !0,
            onOpenChange: S,
            cycleId: t || void 0
        }) : null, (0, W.jsxs)(Y, {
            title: (0, W.jsxs)(W.Fragment, {
                children: [`Audit trail `, (0, W.jsx)(`span`, {
                    className: `pms-kpi-sub`,
                    style: {
                        fontWeight: 500,
                        marginLeft: 6
                    },
                    "data-testid": `pms-audit-count`,
                    children: j
                })]
            }),
            aside: (0, W.jsxs)(`span`, {
                style: {
                    display: `inline-flex`,
                    gap: 8,
                    alignItems: `center`
                },
                children: [(0, W.jsxs)(`select`, {
                    className: `form-input`,
                    style: {
                        width: `auto`
                    },
                    "aria-label": `Audit scope`,
                    value: n,
                    onChange: e => {
                        r(e.target.value), l(1)
                    },
                    children: [t ? (0, W.jsx)(`option`, {
                        value: `cycle`,
                        children: `This cycle`
                    }) : null, (0, W.jsx)(`option`, {
                        value: `company`,
                        children: `Company settings`
                    }), (0, W.jsx)(`option`, {
                        value: `all`,
                        children: `All`
                    })]
                }), (0, W.jsx)(`span`, {
                    className: `srch`,
                    children: (0, W.jsx)(`input`, {
                        "aria-label": `Search the audit trail`,
                        placeholder: `Actor / detail…`,
                        value: o,
                        onChange: e => N(e.target.value)
                    })
                }), (0, W.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    onClick: () => E(!0),
                    children: `⬇ Export log`
                })]
            }),
            children: [T ? (0, W.jsx)(Rd, {
                open: T,
                onOpenChange: E,
                cycleName: P,
                kindLabel: Wd.find(([e]) => e === i) ? .[1] ? ? `All`,
                filters: {
                    cycleId: t,
                    scope: n,
                    kind: i,
                    q: f
                },
                totalRows: O,
                totalActs: k
            }) : null, (0, W.jsx)(`div`, {
                className: `pms-filt`,
                role: `tablist`,
                "aria-label": `Audit kind`,
                children: Wd.map(([e, t]) => (0, W.jsx)(`button`, {
                    type: `button`,
                    role: `tab`,
                    "aria-selected": i === e,
                    className: `chip ${i===e?`on`:`ci`}`,
                    onClick: () => M(e),
                    children: t
                }, e))
            }), (0, W.jsx)(`div`, {
                style: {
                    overflowX: `auto`
                },
                children: (0, W.jsxs)(`table`, {
                    className: `pms-t`,
                    children: [(0, W.jsx)(`thead`, {
                        children: (0, W.jsxs)(`tr`, {
                            children: [(0, W.jsx)(`th`, {
                                children: `When`
                            }), (0, W.jsx)(`th`, {
                                children: `Actor`
                            }), (0, W.jsx)(`th`, {
                                children: `Action`
                            }), (0, W.jsx)(`th`, {
                                children: `Detail`
                            }), (0, W.jsx)(`th`, {
                                children: `Reason`
                            })]
                        })
                    }), (0, W.jsx)(`tbody`, {
                        children: p.entries.length === 0 ? (0, W.jsx)(`tr`, {
                            children: (0, W.jsx)(`td`, {
                                colSpan: 5,
                                className: `pms-kpi-sub`,
                                style: {
                                    textAlign: `center`,
                                    padding: 18
                                },
                                children: `No rows match`
                            })
                        }) : p.entries.map(e => (0, W.jsxs)(`tr`, {
                            children: [(0, W.jsx)(`td`, {
                                className: `pms-kpi-sub`,
                                style: {
                                    whiteSpace: `nowrap`
                                },
                                title: e.at ? `${e.ts} · ${e.at}` : void 0,
                                children: Kd(e.at) ? ? e.ts
                            }), (0, W.jsx)(`td`, {
                                children: (0, W.jsx)(`b`, {
                                    children: e.actor
                                })
                            }), (0, W.jsxs)(`td`, {
                                children: [D(e.action), e.n > 1 ? (0, W.jsxs)(`span`, {
                                    className: `pms-audit-n`,
                                    title: `${e.n} writes coalesced into one row`,
                                    children: [`×`, e.n]
                                }) : null]
                            }), (0, W.jsx)(`td`, {
                                children: e.detail
                            }), (0, W.jsx)(`td`, {
                                className: `pms-kpi-sub`,
                                children: e.reason
                            })]
                        }, e.id ? ? `${e.ts}·${e.actor}·${e.action}·${e.detail}`))
                    })]
                })
            }), (0, W.jsx)(m, {
                className: `pgr-wrap`,
                count: O,
                page: c,
                pageSize: u,
                onPageChange: l,
                onPageSizeChange: e => {
                    d(e), l(1)
                },
                pageSizeOptions: [...Sn]
            }), (0, W.jsxs)(`div`, {
                className: `pms-kpi-sub`,
                style: {
                    marginTop: 8
                },
                children: [`Filter-then-paginate over the whole trail — the list always has a ceiling. Self-service writes (check-ins, goal edits) `, (0, W.jsx)(`b`, {
                    children: `coalesce`
                }), ` into one row per actor · action · subject per minute (`, (0, W.jsx)(`span`, {
                    className: `pms-audit-n`,
                    children: `×n`
                }), `), so one busy user cannot bury an override.`]
            })]
        })]
    })
}

function Jd() {
    let [e, t] = (0, U.useState)(null);
    return (0, W.jsxs)(Y, {
        title: `Bulk import`,
        aside: (0, W.jsx)(`span`, {
            className: `pms-kpi-sub`,
            children: `Excel template · per-row errors`
        }),
        children: [(0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                flexWrap: `wrap`
            },
            children: [(0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: () => t(`kras`),
                children: `⬆ Import KRAs & goals`
            }), (0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: () => t(`skills`),
                children: `⬆ Import skills`
            })]
        }), (0, W.jsx)(`div`, {
            className: `pms-kpi-sub`,
            style: {
                marginTop: 6
            },
            children: `Appraisal questions import from Config ➔ Review questions.`
        }), e ? (0, W.jsx)(md, {
            kind: e,
            onClose: () => t(null)
        }) : null]
    })
}

function Yd() {
    let {
        data: e,
        isError: t
    } = od(), n = sd(), r = cd(), {
        done: i,
        fail: a
    } = $(), [o, s] = (0, U.useState)({
        name: ``,
        description: ``
    }), c = e ? .skills ? ? [], l = o.name.trim() !== `` && o.description.trim() !== ``;
    return (0, W.jsxs)(Y, {
        title: `Skills library`,
        aside: (0, W.jsxs)(`span`, {
            className: `pms-kpi-sub`,
            children: [c.length, ` skill`, c.length === 1 ? `` : `s`]
        }),
        children: [(0, W.jsx)(`div`, {
            className: `pms-kpi-sub`,
            style: {
                marginBottom: 8
            },
            children: `Each skill is also a Rating question in the review question bank. Add it to a question set and attach the set to a cycle (Config ➔ Review questions) to have it rated in self and manager reviews.`
        }), t ? (0, W.jsx)(`div`, {
            className: `pms-kpi-sub`,
            role: `alert`,
            children: `The skills library could not be loaded.`
        }) : null, e && c.length === 0 ? (0, W.jsx)(`div`, {
            className: `pms-kpi-sub`,
            children: `No skills yet — add one or import them from Excel.`
        }) : null, c.length > 0 ? (0, W.jsxs)(`table`, {
            className: `pms-t`,
            "data-testid": `pms-skill-library`,
            children: [(0, W.jsx)(`thead`, {
                children: (0, W.jsxs)(`tr`, {
                    children: [(0, W.jsx)(`th`, {
                        children: `Skill`
                    }), (0, W.jsx)(`th`, {
                        children: `Description`
                    }), (0, W.jsx)(`th`, {
                        children: `In reviews`
                    }), (0, W.jsx)(`th`, {})]
                })
            }), (0, W.jsx)(`tbody`, {
                children: c.map(e => (0, W.jsxs)(`tr`, {
                    children: [(0, W.jsx)(`td`, {
                        children: (0, W.jsx)(`b`, {
                            children: e.name
                        })
                    }), (0, W.jsx)(`td`, {
                        className: `pms-kpi-sub`,
                        children: e.description
                    }), (0, W.jsx)(`td`, {
                        className: `pms-kpi-sub`,
                        children: e.question_id ? `Rating question` : `Not in the question bank`
                    }), (0, W.jsx)(`td`, {
                        style: {
                            textAlign: `right`
                        },
                        children: (0, W.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bxs`,
                            disabled: r.isPending,
                            onClick: () => r.mutate(e.id, {
                                onSuccess: () => i(`Skill deleted`, e.name),
                                onError: a
                            }),
                            children: `Delete`
                        })
                    })]
                }, e.id))
            })]
        }) : null, (0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                marginTop: 10,
                flexWrap: `wrap`
            },
            children: [(0, W.jsx)(`input`, {
                className: `form-input`,
                "aria-label": `Skill name`,
                placeholder: `Skill name`,
                maxLength: 100,
                style: {
                    maxWidth: 200
                },
                value: o.name,
                onChange: e => s({ ...o,
                    name: e.target.value
                })
            }), (0, W.jsx)(`input`, {
                className: `form-input`,
                "aria-label": `Skill description`,
                placeholder: `Description`,
                maxLength: 1e3,
                style: {
                    flex: 1,
                    minWidth: 160
                },
                value: o.description,
                onChange: e => s({ ...o,
                    description: e.target.value
                })
            }), (0, W.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                disabled: !l || n.isPending,
                onClick: () => n.mutate({
                    name: o.name.trim(),
                    description: o.description.trim()
                }, {
                    onSuccess: () => {
                        i(`Skill added`, o.name.trim()), s({
                            name: ``,
                            description: ``
                        })
                    },
                    onError: a
                }),
                children: `＋ Add skill`
            })]
        })]
    })
}

function Xd({
    shell: e
}) {
    return (0, W.jsxs)(W.Fragment, {
        children: [(0, W.jsx)(Hs, {
            cycleId: e.active_cycle ? .id ? ? 0,
            scope: `admin`
        }), (0, W.jsx)(Ks, {}), (0, W.jsx)(Jd, {}), (0, W.jsx)(Yd, {})]
    })
}

function Zd({
    shell: e
}) {
    let t = (0, U.useRef)(null),
        n = e.role.reports_count;
    return (0, W.jsxs)(W.Fragment, {
        children: [(0, W.jsxs)(`div`, {
            className: `pms-muted`,
            style: {
                marginBottom: 12
            },
            children: [`Your direct reports`, typeof n == `number` ? ` (${n})` : ``, ` — the reviews and 360 raters you decide as their manager. Your own appraisal is never listed here.`]
        }), (0, W.jsx)(`div`, {
            ref: t,
            children: (0, W.jsx)(xs, {
                shell: e,
                viewRole: `manager`
            })
        }), (0, W.jsx)(`div`, {
            style: {
                marginTop: 16
            },
            children: (0, W.jsx)(ks, {
                shell: e,
                viewRole: `manager`,
                onReview: () => t.current ? .scrollIntoView ? .({
                    behavior: `smooth`,
                    block: `start`
                })
            })
        })]
    })
}

function Qd({
    shell: e,
    value: t,
    onChange: n
}) {
    let {
        data: r
    } = Wi(), i = r ? .cycles ? ? [], a = e.active_cycle, o = [...i].filter(e => !e.archived || e.id === t || e.id === a ? .id).sort((e, t) => t.id - e.id);
    if (!a && !o.length) return (0, W.jsx)(W.Fragment, {
        children: `—`
    });
    let s = t ? ? a ? .id ? ? ``;
    return (0, W.jsxs)(`label`, {
        style: {
            display: `inline-flex`,
            alignItems: `center`,
            gap: 4
        },
        children: [`📅`, (0, W.jsxs)(`select`, {
            "aria-label": `Cycle`,
            className: `pms-cyc-select`,
            value: String(s),
            style: {
                font: `inherit`,
                fontWeight: 700,
                background: `transparent`,
                border: 0,
                maxWidth: 260,
                cursor: `pointer`
            },
            onChange: e => {
                let t = Number(e.target.value);
                n(!t || t === a ? .id ? null : t)
            },
            children: [a && !o.some(e => e.id === a.id) ? (0, W.jsx)(`option`, {
                value: a.id,
                children: a.name
            }) : null, o.map(e => (0, W.jsx)(`option`, {
                value: e.id,
                children: ha(e, e.id === a ? .id)
            }, e.id))]
        })]
    })
}
var $d = [{
        key: `tower`,
        label: `▦ Control Tower`,
        mvp: !0
    }, {
        key: `cycles`,
        label: `Cycles`,
        mvp: !0
    }, {
        key: `goals`,
        label: `Goals & KRAs`,
        mvp: !1
    }, {
        key: `calib`,
        label: `Calibration`,
        mvp: !1
    }, {
        key: `talent`,
        label: `Talent`,
        mvp: !1,
        needs: [`promo`]
    }, {
        key: `comp`,
        label: `Compensation`,
        mvp: !0,
        needs: [`payroll`],
        scope: `cycle`
    }, {
        key: `pip`,
        label: `PIPs`,
        mvp: !1,
        needs: [`pip`]
    }, {
        key: `analytics`,
        label: `Analytics`,
        mvp: !1
    }, {
        key: `config`,
        label: `Config`,
        mvp: !1
    }, {
        key: `audit`,
        label: `Trust & Audit`,
        mvp: !1
    }],
    ef = $d;

function tf(e) {
    return e.onCycleChange ? (0, W.jsx)(nf, { ...e,
        onCycleChange: e.onCycleChange
    }) : (0, W.jsx)(af, { ...e
    })
}

function nf(e) {
    let t = oa(e.cycleParam ? ? null),
        {
            info: n
        } = he(),
        r = n ? _e(n, t, e.shell.active_cycle ? .id) : void 0,
        i = pa.includes(e.tab) ? (0, W.jsx)(Qd, {
            shell: e.shell,
            value: t ? t.id : null,
            onChange: e.onCycleChange
        }) : void 0;
    return (0, W.jsx)(af, { ...e,
        scopedShell: ma(e.shell, t),
        picker: i,
        scopedCaps: r === n ? void 0 : r
    })
}
var rf = ({
    caps: e,
    children: t
}) => e ? (0, W.jsx)(me, {
    value: e,
    children: t
}) : (0, W.jsx)(W.Fragment, {
    children: t
});

function af({
    shell: e,
    tab: t,
    onTabChange: n,
    scopedShell: r,
    picker: i,
    scopedCaps: a
}) {
    let o = Os(ef, e),
        s = o.find(e => e.key === t) ? ? o[0],
        c = e.active_cycle,
        l = r ? ? e,
        u = l === e ? void 0 : l.active_cycle ? .id,
        [d, f] = (0, U.useState)(0);
    return (0, W.jsxs)(W.Fragment, {
        children: [(0, W.jsx)(be, {
            title: `Performance`,
            subtitle: `· Cycles · Calibration · Talent · Analytics`,
            cycle: i ? ? (c ? (0, W.jsxs)(W.Fragment, {
                children: [`📅 `, (0, W.jsx)(`b`, {
                    children: c.name
                }), c.population ? ` · ${c.population} employees` : ``]
            }) : `—`),
            preset: (0, W.jsx)(ye, {
                onClick: () => n(`config`)
            }),
            actions: (0, W.jsx)(`button`, {
                className: `btn bp bsm`,
                ...I(`pms.newCycle`),
                onClick: () => {
                    n(`cycles`), f(e => e + 1)
                },
                children: `＋ New cycle`
            }),
            children: (0, W.jsx)(rf, {
                caps: a,
                children: (0, W.jsx)(xe, {
                    panel: `admin`,
                    tabs: o,
                    active: t,
                    onChange: e => {
                        f(0), n(e)
                    }
                })
            })
        }), (0, U.createElement)(`div`, {
            className: `screen active`,
            ...I(`pms.screen`),
            id: `pms-admin-${t}`,
            key: `cyc-${l.active_cycle?.id??0}`
        }, (0, W.jsx)(rf, {
            caps: pa.includes(t) ? a : void 0,
            children: t === `tower` ? (0, W.jsx)($c, {
                cycleId: l.active_cycle ? .id ? ? 0,
                cycleStatus: l.active_cycle ? .status
            }) : t === `cycles` ? (0, W.jsx)(ql, {
                createSignal: d
            }) : t === `goals` ? (0, W.jsx)(Xd, {
                shell: l
            }) : t === `comp` ? (0, W.jsx)(uu, {
                shell: l
            }) : t === `calib` ? (0, W.jsx)(Tu, {
                shell: l
            }) : t === `talent` ? (0, W.jsx)(Hu, {
                shell: e
            }) : t === `pip` ? (0, W.jsx)(Bc, {
                viewerId: zc(e),
                cycleId: l.active_cycle ? .id,
                readCycleId: u
            }) : t === `analytics` ? (0, W.jsx)(Yu, {
                shell: l
            }) : t === `config` ? (0, W.jsx)(Od, {
                shell: e
            }) : t === `audit` ? (0, W.jsx)(qd, {
                shell: l
            }) : t === `reports` && e.role.has_reports ? (0, W.jsx)(Zd, {
                shell: e
            }) : (0, W.jsx)(Se, {
                screen: `Admin · ${s.label.replace(/^[▦]\\s/,``)}`,
                mvp: s.mvp
            })
        }))]
    })
}

function of () {
    return (0, W.jsxs)(`div`, {
        className: `p-6 animate-pulse`,
        children: [(0, W.jsx)(`div`, {
            className: `flex gap-1 mb-4`,
            children: Array.from({
                length: 5
            }).map((e, t) => (0, W.jsx)(`div`, {
                className: `h-7 w-24 rounded-[var(--r-sm)] bg-[var(--glass-soft)]`
            }, t))
        }), (0, W.jsx)(`div`, {
            className: `h-64 rounded-[var(--r-lg)] bg-[var(--glass-soft)]`
        })]
    })
}
var sf = `/kapi/v1/pms`;

function cf(e) {
    return s({
        queryKey: [`pms`, `shell`, e],
        queryFn: async () => {
            let t = await l(`${sf}/shell/?role=${encodeURIComponent(e)}`);
            return Ue.parse(t).data
        },
        staleTime: 6e4
    })
}
var lf = [`Goal-setting`, `Self-review`, `Manager review`, `Peer / 360`, `Calibration`, `Sign-off`],
    uf = oe(`full`);

function df(e) {
    return {
        employee: {
            id: 42,
            name: `Riya Sharma`,
            designation: `SDE-3`,
            department: `Engineering`
        },
        role: {
            is_admin: e === `admin` || e === `ceo`,
            is_manager: e === `manager`,
            is_hr: e === `admin`,
            is_leadership: e === `ceo`,
            role_value: e
        },
        active_cycle: {
            id: 1,
            name: `FY25–26 Annual`,
            type: `Annual`,
            stage_label: `Self-review open`,
            status: `Active · Self-review`,
            stages: lf,
            current_stage_index: 1,
            population: `1,000`
        },
        metrics: {
            feedback_received: 12,
            evidence_count: 38
        },
        capabilities: {
            switches: uf,
            preset: `full`,
            source: `company`,
            company_preset: `full`,
            config_version: 1
        }
    }
}
var ff = [{
        name: `Engineering`,
        count: 212,
        done: 74
    }, {
        name: `Sales`,
        count: 168,
        done: 61
    }, {
        name: `Operations`,
        count: 154,
        done: 88
    }, {
        name: `Product`,
        count: 96,
        done: 55
    }, {
        name: `Finance`,
        count: 48,
        done: 92
    }, {
        name: `HR`,
        count: 34,
        done: 97
    }, {
        name: `Marketing`,
        count: 41,
        done: 48
    }, {
        name: `Design`,
        count: 37,
        done: 69
    }],
    pf = [`Goal-setting`, `Self-review`, `Manager review`, `Calibration`, `Sign-off`],
    mf = [`Aarav`, `Diya`, `Vivaan`, `Ananya`, `Aditya`, `Ishaan`, `Saanvi`, `Kabir`, `Myra`, `Reyansh`, `Anika`, `Vihaan`],
    hf = [`Sharma`, `Patel`, `Reddy`, `Nair`, `Iyer`, `Gupta`, `Rao`, `Joshi`, `Desai`, `Pillai`],
    gf = [`Priya Sharma`, `Karthik Rajan`, `Megha Rao`, `Suresh Pillai`];

function _f() {
    let e = Array.from({
        length: 48
    }, (e, t) => {
        let n = ff[t % ff.length].name,
            r = t % pf.length,
            i = r >= 4 ? `done` : r === 0 ? `not_started` : `in_progress`;
        return {
            id: `EMP${1e3+t}`,
            name: `${mf[t%mf.length]} ${hf[t*3%hf.length]}`,
            dept: n,
            manager: gf[t % gf.length],
            stage: pf[r],
            status: i
        }
    });
    return {
        kpis: [{
            label: `✅ Completion`,
            value: `71%`,
            sub: `710 / 1,000`
        }, {
            label: `⏱ On-time`,
            value: `64%`,
            sub: `vs 41% last cycle`
        }, {
            label: `⚠ Stuck stages`,
            value: `38`,
            sub: `managers behind`
        }, {
            label: `⚖ Calibration ready`,
            value: `5/8`,
            sub: `departments`
        }],
        funnel: [`Goal-setting`, `Self-review`, `Manager review`, `Peer / 360`, `Calibration`, `Sign-off`].map((e, t) => ({
            stage: e,
            pct: [100, 86, 71, 52, 30, 12][t]
        })),
        depts: ff,
        participants: e
    }
}

function vf() {
    let e = df(`admin`),
        t = o(),
        [n] = U.useState(() => {
            let n = new V({
                defaultOptions: {
                    queries: {
                        enabled: !1,
                        staleTime: 1 / 0,
                        gcTime: 1 / 0,
                        retry: !1
                    }
                }
            });
            for (let e of t.getQueryCache().getAll()) e.state.data !== void 0 && n.setQueryData(e.queryKey, e.state.data);
            return n.setQueryData([`pms`, `shell`, `admin`], e), n.setQueryData([`pms`, `tower`, e.active_cycle ? .id ? ? 0], _f()), n
        });
    return (0, W.jsx)(`div`, {
        id: `view-pms`,
        className: `view active`,
        children: (0, W.jsx)(a, {
            client: n,
            children: (0, W.jsx)(me, {
                value: {
                    preset: `full`,
                    source: `company`,
                    ...e.capabilities,
                    switches: { ...se,
                        ...e.capabilities ? .switches
                    }
                },
                children: (0, W.jsx)(tf, {
                    shell: e,
                    tab: `tower`,
                    onTabChange: () => {}
                })
            })
        })
    })
}

function yf() {
    let {
        role: e
    } = d(), t = r(), {
        tab: n,
        cycle: i
    } = z.useSearch(), {
        data: a,
        isLoading: o,
        error: s
    } = cf(e), c = e === `ceo` ? `admin` : e, l = a ? .capabilities ? ? {
        switches: se,
        preset: `full`,
        source: `company`
    }, u = { ...se,
        ...l.switches
    }, f = c === `admin` && !!i && !!a, p = Wi({
        enabled: f
    }), m = f ? p.data ? .cycles.find(e => e.id === i) ? ? null : null, h = f && p.isPending, g = _e({ ...l,
        switches: u
    }, m, a ? .active_cycle ? .id), _ = { ...u,
        ...g.cycle_switches
    }, v = fe(c === `admin` ? Os($d, a) : c === `manager` ? Gc : zo, n, u, _);
    if ((0, U.useEffect)(() => {
            a && !h && v.redirected && n !== v.key && t({
                to: `/pms`,
                search: e => ({ ...e,
                    tab: v.key
                }),
                replace: !0
            })
        }, [a, h, v.redirected, v.key, n, t]), o || h) return (0, W.jsx)( of , {});
    if (s || !a) return (0, W.jsxs)(`div`, {
        className: `flex flex-col items-center justify-center h-64 gap-2 text-center`,
        children: [(0, W.jsx)(`p`, {
            className: `text-sm font-semibold text-[var(--danger)]`,
            children: `Failed to load performance data.`
        }), (0, W.jsx)(`p`, {
            className: `text-xs text-[var(--ink-muted)]`,
            children: s instanceof Error ? s.message : `Unknown error`
        })]
    });
    let y = e => void t({
            to: `/pms`,
            search: t => ({ ...t,
                tab: e
            })
        }),
        b;
    return b = c === `admin` ? (0, W.jsx)(tf, {
        shell: a,
        tab: v.key,
        onTabChange: y,
        cycleParam: i ? ? null,
        onCycleChange: e => void t({
            to: `/pms`,
            search: {
                tab: v.key,
                ...e ? {
                    cycle: e
                } : {}
            }
        })
    }) : c === `manager` ? (0, W.jsx)(qc, {
        shell: a,
        tab: v.key,
        onTabChange: y
    }) : (0, W.jsx)(Vo, {
        shell: a,
        tab: v.key,
        onTabChange: y
    }), (0, W.jsx)(`div`, {
        id: `view-pms`,
        className: `view active`,
        children: (0, W.jsx)(me, {
            value: { ...l,
                switches: u
            },
            children: b
        })
    })
}

function bf() {
    let e = g(`pms.v2`);
    return g(`pms.legacy`) || !e ? (window.location.href = `/legacy/performance`, null) : (0, W.jsx)(B, {
        feature: `pms`,
        preview: (0, W.jsx)(vf, {}),
        children: (0, W.jsx)(yf, {})
    })
}
export {
    bf as component
};