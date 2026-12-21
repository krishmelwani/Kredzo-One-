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
    p as i,
    t as a
} from "./useQuery-DNYBQ5CA.js";
import {
    t as o
} from "./useMutation-BkznPyBG.js";
import {
    n as s
} from "./client-CDgxSnfv.js";
import {
    f as c,
    h as l,
    j as u,
    x as d
} from "./useAuth-DkEkuI-s.js";
import {
    n as f
} from "./OrgLocaleProvider-DNA7X0rP.js";
import {
    n as p
} from "./Toast-3fL0CG5X.js";
import {
    t as m
} from "./ui-DNbO7hJK.js";
import {
    a as h
} from "./flags-cTElMGO7.js";
import "./flags-NQsAO1qb.js";
import {
    t as g
} from "./ConfirmDialog-DgihC2Up.js";
import {
    t as _
} from "./Modal-C3p2NS52.js";
import {
    d as v,
    f as y,
    g as b,
    h as x,
    m as S,
    o as C,
    r as w,
    s as T,
    u as E
} from "./schemas-0EXweDvc.js";
import {
    n as D
} from "./anchors-4hyAoLnb.js";
import {
    n as ee,
    t as O
} from "./use-scheduled-pay-items-B2ZbYG5l.js";
import {
    An as k,
    C as A,
    D as j,
    E as M,
    Jt as N,
    Nn as te,
    O as ne,
    On as re,
    Pn as ie,
    S as ae,
    T as oe,
    b as se,
    co as ce,
    ii as le,
    kn as P,
    li as F,
    w as I,
    x as ue,
    zn as de
} from "./index-BxvwRR6o.js";
import {
    t as L
} from "./purify.es-D-kBbLew.js";
var R = n(),
    z = [{
        label: `Open exits`,
        value: `4`
    }, {
        label: `Pending approvals`,
        value: `2`
    }, {
        label: `Clearance in progress`,
        value: `3`
    }, {
        label: `Settled this month`,
        value: `1`
    }],
    fe = [{
        name: `Aarav Mehta`,
        dept: `Engineering`,
        lwd: `30 Nov 2026`,
        status: `Pending approval`
    }, {
        name: `Diya Nair`,
        dept: `Sales`,
        lwd: `15 Dec 2026`,
        status: `Clearance`
    }, {
        name: `Kabir Shah`,
        dept: `Finance`,
        lwd: `05 Jan 2027`,
        status: `Notice period`
    }, {
        name: `Isha Rao`,
        dept: `Operations`,
        lwd: `20 Dec 2026`,
        status: `Settlement`
    }];

function pe() {
    return (0, R.jsxs)(`div`, {
        id: `view-exit`,
        className: `view active`,
        style: {
            padding: 24
        },
        children: [(0, R.jsx)(`h2`, {
            style: {
                margin: `0 0 16px`
            },
            children: `E-Exit · Offboarding`
        }), (0, R.jsx)(`div`, {
            style: {
                display: `flex`,
                gap: 12,
                marginBottom: 20
            },
            children: z.map(e => (0, R.jsxs)(`div`, {
                style: {
                    flex: 1,
                    padding: 16,
                    border: `1px solid #e5e7eb`,
                    borderRadius: 8
                },
                children: [(0, R.jsx)(`div`, {
                    style: {
                        fontSize: 24,
                        fontWeight: 600
                    },
                    children: e.value
                }), (0, R.jsx)(`div`, {
                    style: {
                        fontSize: 12,
                        opacity: .7
                    },
                    children: e.label
                })]
            }, e.label))
        }), (0, R.jsxs)(`table`, {
            style: {
                width: `100%`,
                borderCollapse: `collapse`
            },
            children: [(0, R.jsx)(`thead`, {
                children: (0, R.jsxs)(`tr`, {
                    style: {
                        textAlign: `left`,
                        fontSize: 12,
                        opacity: .7
                    },
                    children: [(0, R.jsx)(`th`, {
                        children: `Employee`
                    }), (0, R.jsx)(`th`, {
                        children: `Department`
                    }), (0, R.jsx)(`th`, {
                        children: `Last working day`
                    }), (0, R.jsx)(`th`, {
                        children: `Status`
                    })]
                })
            }), (0, R.jsx)(`tbody`, {
                children: fe.map(e => (0, R.jsxs)(`tr`, {
                    style: {
                        borderTop: `1px solid #e5e7eb`
                    },
                    children: [(0, R.jsx)(`td`, {
                        style: {
                            padding: `10px 0`
                        },
                        children: e.name
                    }), (0, R.jsx)(`td`, {
                        children: e.dept
                    }), (0, R.jsx)(`td`, {
                        children: e.lwd
                    }), (0, R.jsx)(`td`, {
                        children: e.status
                    })]
                }, e.name))
            })]
        })]
    })
}
var B = e(t(), 1),
    me = `/kapi/v1/exit`;

function he() {
    let e = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/);
    return e ? decodeURIComponent(e[1]) : ``
}
var V = class extends Error {
    status;
    body;
    constructor(e, t, n) {
        super(e), this.name = `ExitApiError`, this.status = t, this.body = n
    }
};
async function H(e, t) {
    let n = await fetch(`${me}${e}`, {
            credentials: `include`,
            headers: {
                Accept: `application/json`
            }
        }),
        r = await n.json().catch(() => ({}));
    if (!n.ok) throw new V(r ? .error ? .message || `GET ${e} → ${n.status}`, n.status, r);
    return t.parse(r.data)
}
async function U(e, t, n, r) {
    let i = await fetch(`${me}${t}`, {
            method: e,
            credentials: `include`,
            headers: {
                "Content-Type": `application/json`,
                "X-CSRFToken": he(),
                Accept: `application/json`
            },
            body: n == null ? void 0 : JSON.stringify(n)
        }),
        a = await i.json().catch(() => ({}));
    if (!i.ok) throw new V(a ? .error ? .message || a ? .message || `${e} ${t} → ${i.status}`, i.status, a);
    return r ? r.parse(a.data) : a.data
}
var ge = w([`pending`, `submitted_to_hr`, `approved`, `rejected`, `withdrawn`]),
    _e = [`rejected`, `withdrawn`],
    W = w([`pending`, `submitted_to_hr`, `approved`, `rejected`, `fnf_pending`, `terminated`, `resigned`, `withdrawn`]),
    ve = w([`resignation`, `termination`]),
    ye = y({
        uu: x().nullable(),
        name: x().default(``),
        number: x().default(``),
        avatar: x().default(``),
        department: x().default(``),
        designation: x().default(``),
        manager: x().default(``)
    }),
    be = y({
        uu: x(),
        employee: ye,
        kind: ve,
        status: ge,
        display_status: W,
        date_of_resignation: x().nullable(),
        requested_last_working_date: x().nullable(),
        approved_last_working_date: x().nullable(),
        reason_code: x().nullable(),
        reason_label: x().default(``),
        requested_notice_period: v().nullable(),
        notice_period: v().nullable(),
        applied_on: x().nullable(),
        action_date: x().nullable(),
        is_fnf_done: T().default(!1),
        is_actionable: T().default(!1),
        can_force_reject: T().default(!1)
    }),
    xe = y({
        results: C(be),
        page: v(),
        page_size: v(),
        total: v(),
        num_pages: v(),
        server_query: T().optional(),
        unresolved_filters: S(x(), C(x())).optional()
    }),
    Se = y({
        value: x(),
        label: x()
    }),
    Ce = y({
        desig: C(Se).default([]),
        dept: C(Se).default([]),
        reason: C(Se).default([]),
        status: C(Se).default([])
    }),
    we = y({
        uu: x(),
        name: x().default(``),
        number: x().default(``),
        avatar: x().default(``),
        department: x().default(``),
        designation: x().default(``),
        joining_date: x().nullable(),
        probation_end_date: x().nullable(),
        employee_type: x().default(``),
        notice_period: v().nullable(),
        personal_email: x().nullable()
    }),
    Te = we.partial().extend({
        manager: x().nullable().optional()
    }),
    Ee = E({
        routed_to: y({
            kind: w([`manager`, `hr`]),
            name: x().default(``)
        }).optional().catch(void 0)
    }).nullish(),
    De = y({
        uu: x().default(``),
        order: v().default(0),
        approver_role: x().nullable().default(null),
        approver: x().nullable().default(null),
        status: x().default(`pending`),
        acted_by: x().nullable().default(null),
        acted_at: x().nullable().default(null),
        sla_hours: v().nullable().default(null)
    }),
    Oe = y({
        kind: x().default(``),
        label: x().default(``),
        status: x().default(`draft`),
        released_on: x().nullable().default(null),
        released_by: x().nullable().default(null),
        lock_reason: x().nullable().default(null),
        can_release: T().default(!1),
        can_preview: T().default(!1)
    }),
    ke = y({
        documents: C(Oe).default([]),
        schema_ready: T().default(!1),
        employee_view: T().default(!1)
    }),
    Ae = y({
        routed: T().default(!1),
        schema_ready: T().default(!1),
        steps: C(De).default([])
    }),
    je = be.extend({
        employee_card: we.partial().default({}),
        resignation_letter: x().default(``),
        rehire_eligible: T().nullable().default(null),
        rehire_note: x().default(``),
        approval_route: Ae.default({
            routed: !1,
            schema_ready: !1,
            steps: []
        })
    }),
    Me = y({
        leave_encash: T().default(!1),
        salary_on_hold: T().default(!1),
        asset_check_list: T().default(!1),
        dept_clearance: T().default(!1),
        exit_interview: T().default(!1)
    }),
    Ne = y({
        rows: C(y({
            leave_uu: x(),
            leave_type: x(),
            leave_name: x().nullable().default(``),
            leave_encash_enabled: T().nullable().default(!1),
            max_leave_encash_enabled: v().default(0),
            all_leave_encash_enabled: T().nullable().default(!1),
            is_notice_period_applicable: T().nullable().default(!1),
            balance_no_of_days: v().default(0),
            encashable_leaves: v().default(0),
            leave_encash_amount: v().default(0),
            leave_encash_formula: x().default(``)
        }))
    }),
    Pe = y({
        pending_approvals: v().default(0),
        on_notice_period: v().default(0),
        fnf_pending: v().default(0),
        exits_90d: v().default(0),
        fnf_ready: v().default(0),
        clearance_pending: v().default(0),
        clearance_blocked: v().default(0),
        overdue_tasks: v().default(0)
    }),
    Fe = y({
        value: x(),
        label: x().default(``)
    }),
    Ie = y({
        exists: T().default(!1),
        exit_type: x().nullable().default(null),
        exit_type_label: x().default(``),
        regrettable: x().default(`unset`),
        regrettable_label: x().default(``),
        reason_category: x().nullable().default(null),
        reason_category_label: x().default(``),
        rehire_eligible: T().nullable().default(null),
        is_complete: T().default(!1),
        classified_at: x().nullable().default(null),
        classified_by: x().default(``),
        options: y({
            exit_type: C(Fe).default([]),
            regrettable: C(Fe).default([]),
            reason_category: C(Fe).default([])
        }).default({
            exit_type: [],
            regrettable: [],
            reason_category: []
        })
    }),
    Le = y({
        uu: x(),
        title: x().default(``),
        department: x().default(``),
        due_offset_days: v().default(0),
        due_label: x().default(``),
        is_blocking: T().default(!1)
    }),
    Re = y({
        uu: x(),
        name: x().default(``),
        applies_to: x().nullable().default(null),
        department: x().default(``),
        grade: x().default(``),
        scope_label: x().default(`All departments`),
        is_active: T().default(!0),
        tasks: C(Le).default([]),
        task_count: v().default(0),
        blocking_count: v().default(0)
    }),
    ze = y({
        value: x(),
        label: x().default(``)
    }),
    Be = y({
        templates: C(Re).default([]),
        options: y({
            departments: C(ze).default([]),
            grades: C(ze).default([]),
            exit_types: C(ze).default([])
        }).default({
            departments: [],
            grades: [],
            exit_types: []
        })
    }),
    Ve = y({
        items: C(y({
            uu: x(),
            title: x().default(``),
            department: x().default(``),
            due_date: x().nullable().default(null),
            is_blocking: T().default(!1),
            is_done: T().default(!1),
            is_overdue: T().default(!1)
        })).default([]),
        total: v().default(0),
        done: v().default(0),
        blocking_open: v().default(0),
        overdue: v().default(0)
    }),
    He = y({
        comments: C(y({
            uu: x(),
            author: x().nullable().default(`—`),
            body: x().default(``),
            created_on: x().nullable().default(null)
        }))
    }),
    Ue = y({
        uu: x(),
        department: x().nullable().default(null),
        department_name: x().default(`—`),
        authority: x().nullable().default(null),
        authority_name: x().default(`—`)
    }),
    We = y({
        uu: x(),
        name: x().default(`—`)
    }),
    Ge = y({
        authorities: C(Ue),
        departments: C(We).default([])
    }),
    Ke = y({
        uu: x(),
        department: x().default(`—`),
        authority: x().default(`—`),
        authorities: C(x()).default([]),
        cleared: T().default(!1)
    }),
    qe = y({
        uu: x(),
        name: x().default(`—`),
        tag: x().default(``),
        returned: T().default(!1)
    }),
    Je = y({
        name: x().default(``),
        amount: b([x(), v()]).transform(String).default(``)
    }),
    Ye = y({
        uu: x().default(``),
        is_system_generated: T().default(!0),
        earnings: C(Je).default([]),
        deductions: C(Je).default([]),
        total_earning: b([x(), v()]).transform(String).nullable().default(null),
        total_deduction: b([x(), v()]).transform(String).nullable().default(null)
    }),
    Xe = y({
        exists: T().default(!1),
        settlement: Ye.nullable().default(null)
    }),
    Ze = y({
        departments: C(Ke),
        assets: C(qe),
        total: v().default(0),
        done: v().default(0),
        pct: v().default(0),
        complete: T().default(!1),
        arms: S(x(), y({
            done: v().default(0),
            total: v().default(0)
        })).default({}),
        open_gates: C(x()).default([]),
        departments_complete: T().default(!1),
        handover_signed_off: T().default(!1),
        schema_ready: T().default(!1)
    }),
    Qe = y({
        uu: x(),
        topic: x().default(``),
        successor: x().nullable().default(null),
        successor_name: x().default(``),
        notes: x().default(``),
        doc_url: x().default(``),
        is_complete: T().default(!1)
    }),
    $e = y({
        items: C(Qe).default([]),
        total: v().default(0),
        done: v().default(0),
        complete: T().default(!1)
    }),
    et = y({
        items: C(Qe.extend({
            exit_uu: x().nullable().default(null),
            from_name: x().default(``),
            last_working_date: x().nullable().default(null)
        })).default([]),
        total: v().default(0),
        done: v().default(0)
    }),
    tt = y({
        items: C(y({
            uu: x(),
            exit_uu: x().nullable().default(null),
            department: x().default(``),
            employee_name: x().default(``),
            employee_number: x().default(``),
            last_working_date: x().nullable().default(null),
            cleared: T().default(!1),
            cleared_by: x().default(``)
        })).default([]),
        total: v().default(0),
        done: v().default(0)
    }),
    nt = y({
        name: x().default(``),
        number: x().default(``),
        designation: x().default(``),
        department: x().default(``),
        location: x().default(``),
        email: x().default(``),
        date_of_joining: x().nullable().default(null),
        pf_number: x().default(``),
        uan_number: x().default(``),
        esi_number: x().default(``)
    }),
    rt = y({
        date_of_resignation: x().nullable().default(null),
        last_working_date: x().nullable().default(null),
        last_working_date_is_approved: T().default(!1),
        reason: x().default(``),
        notice_period_contractual: v().nullable().default(null),
        notice_period_served: v().nullable().default(null),
        notice_shortfall_days: v().nullable().default(null)
    }),
    it = y({
        exists: T().default(!1),
        company: y({
            name: x().default(``),
            logo: x().default(``),
            address: x().default(``)
        }).default({
            name: ``,
            logo: ``,
            address: ``
        }),
        employee: nt.partial().default({}),
        exit: rt.partial().default({}),
        service: y({
            months: v().nullable().default(null),
            display: x().default(``),
            gratuity_eligible: T().nullable().default(null)
        }).default({
            months: null,
            display: ``,
            gratuity_eligible: null
        }),
        settlement: Ye.nullable().default(null),
        net_payable: v().nullable().default(null),
        net_payable_display: x().nullable().default(null),
        net_payable_in_words: x().nullable().default(null),
        generated_on: x().nullable().default(null),
        is_system_generated: T().nullable().default(null)
    }),
    at = y({
        leave_encashment: x().nullable().default(null),
        asset_dues: x().nullable().default(null),
        notice_shortfall_days: v().nullable().default(null),
        notice_recovery: x().nullable().default(null),
        notice_period_contractual: v().nullable().default(null),
        notice_period_served: v().nullable().default(null),
        last_working_date: x().nullable().default(null),
        last_working_date_is_approved: T().default(!1),
        service: y({
            months: v().nullable().default(null),
            display: x().default(``),
            gratuity_eligible: T().nullable().default(null)
        }).default({
            months: null,
            display: ``,
            gratuity_eligible: null
        }),
        can_generate: T().default(!1),
        blocked_reason: x().nullable().default(null)
    }),
    ot = y({
        kind: w([`relieving`, `experience`, `service`, `no_dues`]),
        label: x().default(``),
        body_html: x().default(``),
        is_active: T().default(!1),
        configured: T().default(!1),
        default_body_html: x().optional(),
        using_default: T().optional()
    }),
    st = y({
        merge_fields: C(x()).default([]),
        templates: C(ot).default([])
    }),
    ct = y({
        html: x().default(``)
    }),
    lt = y({
        window_months: v().default(12),
        from: x().default(``),
        to: x().default(``),
        total_exits: v().default(0),
        regrettable: v().default(0),
        non_regrettable: v().default(0),
        regrettable_pct: v().default(0),
        classified_regrettable: v().default(0),
        classified_voluntary: v().default(0),
        regrettable_share_pct: v().default(0),
        classification_coverage_pct: v().default(0),
        by_reason: C(y({
            code: x().default(``),
            label: x().default(``),
            count: v().default(0),
            regrettable: T().default(!1)
        })).default([]),
        by_department: C(y({
            department: x().default(``),
            count: v().default(0)
        })).default([]),
        by_month: C(y({
            month: x().default(``),
            count: v().default(0)
        })).default([]),
        window: y({
            from: x(),
            to: x()
        }).optional(),
        upcoming_count: v().optional()
    }),
    ut = y({
        uu: x(),
        text: x().default(``),
        kind: w([`rating`, `text`, `choice`]).default(`text`),
        options: C(x()).default([]),
        order: v().default(0),
        is_required: T().default(!1)
    }),
    dt = y({
        question: x().nullable().default(null),
        value_text: x().nullable().default(null),
        value_rating: v().nullable().default(null),
        value_choice: x().nullable().default(null)
    }),
    ft = y({
        uu: x().nullable().default(null),
        configured: T().default(!1),
        status: w([`pending`, `scheduled`, `submitted`]).nullable().default(null),
        is_anonymous: T().default(!1),
        scheduled_at: x().nullable().default(null),
        submitted_at: x().nullable().default(null),
        conducted_by: x().nullable().default(null),
        questions: C(ut).default([]),
        answers: C(dt).default([])
    });
y({
    uu: x().nullable().default(null),
    name: x().default(``),
    is_anonymous: T().default(!1),
    questions: C(ut).default([])
});
var pt = y({
        base: x().default(`basic`),
        no_of_days: v().default(30)
    }),
    mt = y({
        configured: T().default(!1),
        is_active: T().default(!1),
        base: x().nullable().default(null),
        no_of_days: v().nullable().default(null),
        schema_ready: T().default(!1)
    }),
    ht = y({
        uu: x(),
        name: x().default(``),
        applies_to: x().nullable().default(null),
        applies_to_label: x().default(`Every exit`),
        question_count: v().default(0),
        is_anonymous: T().default(!1),
        is_active: T().default(!1),
        status_label: x().default(`Draft`)
    }),
    gt = y({
        interview_forms: C(ht).default([]),
        survey_forms: C(ht).default([]),
        options: y({
            exit_types: C(y({
                value: x(),
                label: x().default(``)
            })).default([])
        }).default({
            exit_types: []
        })
    }),
    _t = y({
        uu: x(),
        name: x().default(``),
        is_anonymous: T().default(!1),
        is_active: T().default(!1),
        questions: C(ut).default([])
    }),
    vt = y({
        interviews: C(y({
            uu: x(),
            exit_uu: x().nullable().default(null),
            employee_number: x().default(``),
            employee_name: x().default(``),
            department: x().default(``),
            interviewer: x().default(``),
            scheduled_at: x().nullable().default(null),
            mode: x().default(``),
            status: x().default(``),
            status_label: x().default(``),
            sentiment: v().nullable().default(null),
            waived_reason: x().default(``)
        })).default([]),
        stats: y({
            scheduled: v().default(0),
            completed_90d: v().default(0),
            coverage_pct: v().nullable().default(null),
            avg_sentiment: v().nullable().default(null),
            anonymity_floor: v().default(5)
        }).default({
            scheduled: 0,
            completed_90d: 0,
            coverage_pct: null,
            avg_sentiment: null,
            anonymity_floor: 5
        })
    }),
    yt = y({
        uu: x(),
        approver_role: x().default(``),
        label: x().default(``),
        order: v().default(0)
    }),
    bt = y({
        chains: C(y({
            uu: x(),
            name: x().default(``),
            applies_to: x().nullable().default(null),
            applies_to_label: x().default(`Every exit`),
            sla_hours_per_step: v().nullable().default(null),
            sla_label: x().default(`No SLA set`),
            is_active: T().default(!1),
            status_label: x().default(`Off`),
            steps: C(yt).default([]),
            route_label: x().default(``),
            can_route: T().default(!0),
            no_route_reason: x().nullable().default(null)
        })).default([]),
        options: y({
            roles: C(y({
                value: x(),
                label: x().default(``)
            })).default([]),
            exit_types: C(y({
                value: x(),
                label: x().default(``)
            })).default([])
        }).default({
            roles: [],
            exit_types: []
        }),
        routing_enabled: T().default(!1)
    }),
    xt = y({
        exit_uu: x(),
        employee_name: x().default(``),
        subtitle: x().default(``),
        last_working_date: x(),
        status: x().default(``),
        clearance_open: T().default(!1),
        clearance_pct: v().nullable().default(null),
        gate_state: w([`not_opened`, `ready`, `blocked`]).default(`not_opened`),
        gate_label: x().default(``)
    }),
    St = y({
        chip: x().default(`cl`),
        title: x().default(``),
        exit_uu: x(),
        employee_name: x().default(``),
        body: x().default(``)
    }),
    Ct = y({
        upcoming: C(xt).default([]),
        attention: C(St).default([]),
        attention_total: v().default(0),
        attention_limit: v().default(8),
        active_exits: v().default(0),
        documents_pending: v().nullable().default(null),
        force_released: v().nullable().default(null)
    });

function wt(e, t) {
    let n = t ? .q ? ? ``,
        r = t ? .page ? ? 1,
        i = t ? .pageSize ? ? 100,
        o = t ? .status ? ? ``,
        s = t ? .sort ? ? ``,
        c = t ? .dir ? ? `asc`,
        l = t ? .filters ? ? {},
        u = JSON.stringify([e, n, i, o, s, c, l]);
    return a({
        queryKey: [`exit`, `requests`, e, n, r, i, o, s, c, l],
        queryFn: () => {
            let t = new URLSearchParams({
                scope: e,
                page: String(r),
                page_size: String(i)
            });
            n && t.set(`q`, n), o && t.set(`status`, o), s && (t.set(`sort`, s), t.set(`dir`, c));
            for (let [e, n] of Object.entries(l))
                for (let r of n ? ? []) t.append(e, r);
            return H(`/requests/?${t.toString()}`, xe)
        },
        staleTime: 3e4,
        placeholderData: (e, t) => {
            if (!e || !t) return;
            let [, , n, r, , i, a, o, s, c] = t.queryKey;
            return JSON.stringify([n, r, i, a, o, s, c]) === u ? e : void 0
        }
    })
}

function Tt(e) {
    return a({
        queryKey: [`exit`, `request`, e],
        queryFn: () => H(`/requests/${e}/`, je),
        enabled: !!e
    })
}
var Et = `/kapi/v1/exit`;

function Dt(e, t) {
    let n = e ? .match(/filename="([^"]+)"/);
    return n ? n[1] : t
}

function Ot(e, t) {
    let n = URL.createObjectURL(e),
        r = document.createElement(`a`);
    r.href = n, r.download = t, document.body.appendChild(r), r.click(), document.body.removeChild(r), setTimeout(() => URL.revokeObjectURL(n), 0)
}

function kt(e) {
    let t = URL.createObjectURL(e);
    if (!window.open(t, `_blank`, `noopener,noreferrer`)) {
        let e = document.createElement(`a`);
        e.href = t, e.download = ``, document.body.appendChild(e), e.click(), document.body.removeChild(e)
    }
    setTimeout(() => URL.revokeObjectURL(t), 6e4)
}

function At() {
    return o({
        mutationFn: async ({
            uu: e,
            fallbackName: t,
            kind: n,
            inline: r
        }) => {
            let i = new URLSearchParams;
            n && i.set(`kind`, n), r && i.set(`inline`, `1`);
            let a = i.toString() ? `?${i}` : ``,
                o = await fetch(`${Et}/requests/${e}/letter-pdf/${a}`, {
                    credentials: `include`,
                    headers: {
                        Accept: `application/pdf`
                    }
                });
            if (!o.ok) {
                let e = await o.json().catch(() => ({}));
                throw new V(e ? .error ? .message || `Could not download the letter (${o.status}).`, o.status, e)
            }
            let s = await o.blob();
            if (r) {
                kt(s);
                return
            }
            Ot(s, Dt(o.headers.get(`Content-Disposition`), t))
        }
    })
}

function jt(e) {
    return a({
        queryKey: [`exit`, `interview`, e],
        queryFn: () => H(`/requests/${e}/interview/`, ft),
        staleTime: 15e3
    })
}

function Mt(e) {
    let t = i();
    return o({
        mutationFn: t => U(`POST`, `/requests/${e}/interview/`, t, ft),
        onSuccess: n => t.setQueryData([`exit`, `interview`, e], n)
    })
}

function Nt(e) {
    let t = i();
    return o({
        mutationFn: t => U(`POST`, `/requests/${e}/interview/schedule/`, t, ft),
        onSuccess: n => t.setQueryData([`exit`, `interview`, e], n)
    })
}

function Pt() {
    return a({
        queryKey: [`exit`, `interview`, `me`],
        queryFn: () => H(`/me/interview/`, ft),
        staleTime: 15e3
    })
}

function Ft() {
    let e = i();
    return o({
        mutationFn: e => U(`POST`, `/me/interview/`, e, ft),
        onSuccess: t => e.setQueryData([`exit`, `interview`, `me`], t)
    })
}

function It() {
    return a({
        queryKey: [`exit`, `settings`],
        queryFn: () => H(`/settings/`, Me),
        staleTime: 6e4
    })
}

function Lt() {
    let e = It();
    return {
        ready: e.isSuccess || e.isError,
        on: t => e.isSuccess ? !!e.data ? .[t] : !0
    }
}

function Rt() {
    let e = i();
    return o({
        mutationFn: e => U(`PUT`, `/settings/`, e, Me),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`exit`, `settings`]
        })
    })
}

function zt({
    data: e,
    draft: t,
    onChange: n,
    showErrors: r = !1
}) {
    let i = e.status === `submitted`,
        a = t => e.answers.find(e => e.question === t),
        o = (0, B.useId)(),
        s = r && !i ? new Set(Bt(e, t)) : null;
    return (0, R.jsx)(`div`, {
        style: {
            display: `grid`,
            gap: 14
        },
        children: e.questions.map(e => {
            let r = a(e.uu),
                c = r ? r.value_text ? ? r.value_choice ? ? (r.value_rating == null ? `—` : String(r.value_rating)) : `—`,
                l = s ? .has(e.uu) ? ? !1,
                u = l ? {
                    "aria-invalid": !0,
                    "aria-describedby": `${o}-${e.uu}`
                } : {},
                d = l ? {
                    borderColor: `var(--danger)`
                } : void 0;
            return (0, R.jsxs)(`div`, {
                children: [(0, R.jsxs)(`div`, {
                    style: {
                        fontSize: 12.5,
                        fontWeight: 700,
                        marginBottom: 6
                    },
                    children: [e.text, e.is_required && (0, R.jsx)(`span`, {
                        style: {
                            color: `var(--danger, #b3382c)`,
                            marginLeft: 4
                        },
                        children: `*`
                    })]
                }), i ? (0, R.jsx)(`div`, {
                    style: {
                        fontSize: 13,
                        color: `var(--ink-subtle)`
                    },
                    children: c
                }) : e.kind === `choice` ? (0, R.jsxs)(`select`, {
                    className: `p2-input`,
                    "aria-label": `Answer for ${e.text}`,
                    style: d,
                    ...u,
                    value: t[e.uu] ? ? ``,
                    onChange: t => n(e.uu, t.target.value),
                    children: [(0, R.jsx)(`option`, {
                        value: ``,
                        children: `Select…`
                    }), e.options.map(e => (0, R.jsx)(`option`, {
                        value: e,
                        children: e
                    }, e))]
                }) : e.kind === `rating` ? (0, R.jsxs)(`select`, {
                    className: `p2-input`,
                    "aria-label": `Answer for ${e.text}`,
                    style: d,
                    ...u,
                    value: t[e.uu] ? ? ``,
                    onChange: t => n(e.uu, t.target.value),
                    children: [(0, R.jsx)(`option`, {
                        value: ``,
                        children: `Select…`
                    }), [1, 2, 3, 4, 5].map(e => (0, R.jsx)(`option`, {
                        value: String(e),
                        children: e
                    }, e))]
                }) : (0, R.jsx)(`textarea`, {
                    className: `p2-input`,
                    "aria-label": `Answer for ${e.text}`,
                    rows: 3,
                    style: d,
                    ...u,
                    value: t[e.uu] ? ? ``,
                    onChange: t => n(e.uu, t.target.value)
                }), l && (0, R.jsx)(`div`, {
                    id: `${o}-${e.uu}`,
                    className: `exi-hint`,
                    style: {
                        color: `var(--danger)`
                    },
                    role: `alert`,
                    children: `This question is required.`
                })]
            }, e.uu)
        })
    })
}

function Bt(e, t) {
    return e.questions.filter(e => e.is_required && !(t[e.uu] ? ? ``).trim()).map(e => e.uu)
}

function Vt(e, t) {
    return {
        answers: e.questions.map(e => ({
            question: e.uu,
            value: t[e.uu] ? ? ``
        }))
    }
}

function Ht() {
    let {
        toast: e
    } = p(), {
        data: t,
        isLoading: n,
        isError: r
    } = Pt(), i = Lt(), a = i.ready && i.on(`exit_interview`), o = Ft(), [s, c] = (0, B.useState)({}), [l, u] = (0, B.useState)(!1);
    if (!a || n || r || !t || !t.configured) return null;
    let d = t.status === `submitted`;

    function f() {
        let n = Bt(t, s);
        if (n.length) {
            u(!0), e({
                title: n.length === 1 ? `One question still needs an answer` : `${n.length} questions still need answers`,
                message: `The questions marked with * are required.`,
                variant: `error`
            });
            return
        }
        u(!1), o.mutate(Vt(t, s), {
            onSuccess: () => e({
                title: `Thanks — your responses have been recorded`,
                variant: `success`
            }),
            onError: t => e({
                title: `Could not submit your responses`,
                message: t instanceof Error ? t.message : `Please check your answers and try again.`,
                variant: `error`
            })
        })
    }
    return (0, R.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, R.jsxs)(`div`, {
            className: `p2-card-title`,
            children: [`Exit Interview`, t.is_anonymous && (0, R.jsx)(`span`, {
                className: `chip cl`,
                style: {
                    marginLeft: `auto`,
                    fontSize: 11
                },
                children: `Anonymous`
            })]
        }), (0, R.jsx)(`div`, {
            style: {
                fontSize: 12.5,
                color: `var(--ink-subtle)`,
                marginBottom: 14
            },
            children: d ? `Your responses have been recorded. Thank you.` : t.is_anonymous ? `Your feedback helps us improve. Responses are not linked to your name.` : `Your feedback helps us improve. Please take a moment before your last working day.`
        }), (0, R.jsx)(zt, {
            data: t,
            draft: s,
            showErrors: l,
            onChange: (e, t) => c(n => ({ ...n,
                [e]: t
            }))
        }), !d && (0, R.jsx)(`div`, {
            style: {
                display: `flex`,
                justifyContent: `flex-end`,
                marginTop: 16
            },
            children: (0, R.jsx)(`button`, {
                className: `btn bp bsm`,
                onClick: f,
                disabled: o.isPending,
                children: o.isPending ? `Submitting…` : `Submit responses`
            })
        })]
    })
}
var Ut = [`exit`, `my-handovers`];

function Wt() {
    return a({
        queryKey: Ut,
        queryFn: () => H(`/me/handovers/`, et),
        staleTime: 3e4
    })
}

function Gt() {
    let e = i();
    return o({
        mutationFn: ({
            exitUu: e,
            itemUu: t,
            done: n
        }) => U(`POST`, `/requests/${e}/knowledge-transfer/`, {
            action: `mark`,
            item_uu: t,
            done: n
        }, $e),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: Ut
            })
        }
    })
}

function Kt({
    focus: e
} = {}) {
    let {
        toast: t
    } = p(), {
        data: n,
        isLoading: r,
        isError: i
    } = Wt(), a = Gt(), o = (0, B.useRef)(null), s = e === `handovers`;
    if ((0, B.useEffect)(() => {
            s && o.current && o.current.scrollIntoView({
                behavior: `smooth`,
                block: `start`
            })
        }, [s, n]), r || i || !n || !n.items.length) return null;
    let c = n.total - n.done;

    function l(e) {
        if (!e.exit_uu) {
            t({
                title: `Could not update this handover`,
                message: `This item is missing its exit record.`,
                variant: `error`
            });
            return
        }
        a.mutate({
            exitUu: e.exit_uu,
            itemUu: e.uu,
            done: !e.is_complete
        }, {
            onError: e => t({
                title: `Could not update this handover`,
                message: e instanceof Error ? e.message : `Please try again.`,
                variant: `error`
            })
        })
    }
    return (0, R.jsxs)(`div`, {
        className: `p2-card`,
        ref: o,
        ...s ? {
            tabIndex: -1,
            "aria-label": `Handovers coming to you`
        } : {},
        children: [(0, R.jsxs)(`div`, {
            className: `p2-card-title`,
            children: [`Handovers coming to you`, (0, R.jsx)(`span`, {
                style: {
                    marginLeft: `auto`,
                    fontSize: 12,
                    fontWeight: 700,
                    color: `var(--ink-subtle)`
                },
                children: c > 0 ? `${c} to acknowledge` : `All acknowledged`
            })]
        }), (0, R.jsx)(`div`, {
            style: {
                fontSize: 12.5,
                color: `var(--ink-subtle)`,
                marginBottom: 14
            },
            children: `Work being handed to you by colleagues who are leaving. Acknowledge each one once you have what you need.`
        }), (0, R.jsx)(`div`, {
            className: `p2-tbl`,
            children: (0, R.jsx)(`div`, {
                className: `exi-tbl-scroll`,
                children: (0, R.jsxs)(`table`, {
                    children: [(0, R.jsx)(`thead`, {
                        children: (0, R.jsxs)(`tr`, {
                            children: [(0, R.jsx)(`th`, {
                                children: `What`
                            }), (0, R.jsx)(`th`, {
                                children: `From`
                            }), (0, R.jsx)(`th`, {
                                children: `Their last day`
                            }), (0, R.jsx)(`th`, {
                                children: `Notes`
                            }), (0, R.jsx)(`th`, {
                                children: `Doc`
                            }), (0, R.jsx)(`th`, {
                                children: `Status`
                            }), (0, R.jsx)(`th`, {
                                style: {
                                    textAlign: `right`
                                },
                                children: `Action`
                            })]
                        })
                    }), (0, R.jsx)(`tbody`, {
                        children: n.items.map(e => (0, R.jsxs)(`tr`, {
                            children: [(0, R.jsx)(`td`, {
                                style: {
                                    fontWeight: 700
                                },
                                children: e.topic
                            }), (0, R.jsx)(`td`, {
                                children: e.from_name || `—`
                            }), (0, R.jsx)(`td`, {
                                children: I(e.last_working_date)
                            }), (0, R.jsx)(`td`, {
                                style: {
                                    maxWidth: 260,
                                    whiteSpace: `pre-wrap`
                                },
                                children: e.notes || `—`
                            }), (0, R.jsx)(`td`, {
                                children: e.doc_url ? (0, R.jsx)(`a`, {
                                    href: e.doc_url,
                                    target: `_blank`,
                                    rel: `noopener noreferrer`,
                                    children: `Open`
                                }) : `—`
                            }), (0, R.jsx)(`td`, {
                                children: (0, R.jsx)(`span`, {
                                    className: `chip ${e.is_complete?`cp`:`cl`}`,
                                    children: e.is_complete ? `Acknowledged` : `Pending`
                                })
                            }), (0, R.jsx)(`td`, {
                                style: {
                                    whiteSpace: `nowrap`,
                                    textAlign: `right`
                                },
                                children: (0, R.jsx)(`button`, {
                                    type: `button`,
                                    className: `exi-link`,
                                    disabled: a.isPending,
                                    "aria-label": `${e.is_complete?`Undo acknowledgement of`:`Acknowledge`} ${e.topic}`,
                                    onClick: () => l(e),
                                    children: e.is_complete ? `Undo` : `Acknowledge`
                                })
                            })]
                        }, e.uu))
                    })]
                })
            })
        })]
    })
}
var qt = [`exit`, `my-clearances`];

function Jt() {
    return a({
        queryKey: qt,
        queryFn: () => H(`/me/clearances/`, tt),
        staleTime: 3e4
    })
}

function Yt() {
    let e = i();
    return o({
        mutationFn: ({
            exitUu: e,
            itemUu: t,
            done: n
        }) => U(`POST`, `/requests/${e}/clearance/`, {
            action: `mark_dept`,
            item_uu: t,
            done: n
        }, Ze),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: qt
            })
        }
    })
}

function Xt({
    focus: e
} = {}) {
    let {
        toast: t
    } = p(), {
        data: n,
        isLoading: r,
        isError: i
    } = Jt(), a = Yt(), o = (0, B.useRef)(null), s = e === `clearance`;
    if ((0, B.useEffect)(() => {
            if (!s || !o.current) return;
            let e = 0,
                t = requestAnimationFrame(() => {
                    e = requestAnimationFrame(() => {
                        o.current ? .scrollIntoView({
                            behavior: `smooth`,
                            block: `start`
                        }), o.current ? .focus({
                            preventScroll: !0
                        })
                    })
                });
            return () => {
                cancelAnimationFrame(t), cancelAnimationFrame(e)
            }
        }, [s, n]), r || i || !n || !n.items.length) return null;
    let c = n.total - n.done;

    function l(e) {
        if (!e.exit_uu) {
            t({
                title: `Could not update this clearance`,
                message: `This row is missing its exit record.`,
                variant: `error`
            });
            return
        }
        a.mutate({
            exitUu: e.exit_uu,
            itemUu: e.uu,
            done: !e.cleared
        }, {
            onError: e => t({
                title: `Could not update this clearance`,
                message: e instanceof Error ? e.message : `Please try again.`,
                variant: `error`
            })
        })
    }
    return (0, R.jsxs)(`div`, {
        className: `p2-card`,
        ref: o,
        ...s ? {
            tabIndex: -1,
            "aria-label": `Clearances waiting on you`
        } : {},
        children: [(0, R.jsxs)(`div`, {
            className: `p2-card-title`,
            children: [`Clearances waiting on you`, (0, R.jsx)(`span`, {
                style: {
                    marginLeft: `auto`,
                    fontSize: 12,
                    fontWeight: 700,
                    color: `var(--ink-subtle)`
                },
                children: c > 0 ? `${c} to sign off` : `All signed off`
            })]
        }), (0, R.jsx)(`div`, {
            style: {
                fontSize: 12.5,
                color: `var(--ink-subtle)`,
                marginBottom: 14
            },
            children: `You are the clearance authority for these departments. Sign each one off once the employee has nothing outstanding with you.`
        }), (0, R.jsx)(`div`, {
            className: `p2-tbl`,
            children: (0, R.jsx)(`div`, {
                className: `exi-tbl-scroll`,
                children: (0, R.jsxs)(`table`, {
                    children: [(0, R.jsx)(`thead`, {
                        children: (0, R.jsxs)(`tr`, {
                            children: [(0, R.jsx)(`th`, {
                                children: `Employee`
                            }), (0, R.jsx)(`th`, {
                                children: `ID`
                            }), (0, R.jsx)(`th`, {
                                children: `Department`
                            }), (0, R.jsx)(`th`, {
                                children: `Last working day`
                            }), (0, R.jsx)(`th`, {
                                children: `Status`
                            }), (0, R.jsx)(`th`, {
                                style: {
                                    textAlign: `right`
                                },
                                children: `Action`
                            })]
                        })
                    }), (0, R.jsx)(`tbody`, {
                        children: n.items.map(e => (0, R.jsxs)(`tr`, {
                            children: [(0, R.jsx)(`td`, {
                                style: {
                                    fontWeight: 700
                                },
                                children: e.employee_name || `—`
                            }), (0, R.jsx)(`td`, {
                                children: e.employee_number || `—`
                            }), (0, R.jsx)(`td`, {
                                children: e.department
                            }), (0, R.jsx)(`td`, {
                                children: I(e.last_working_date)
                            }), (0, R.jsx)(`td`, {
                                children: (0, R.jsx)(`span`, {
                                    className: `chip ${e.cleared?`cp`:`cl`}`,
                                    children: e.cleared ? `Cleared` : `Pending`
                                })
                            }), (0, R.jsx)(`td`, {
                                style: {
                                    whiteSpace: `nowrap`,
                                    textAlign: `right`
                                },
                                children: (0, R.jsx)(`button`, {
                                    type: `button`,
                                    className: `exi-link`,
                                    disabled: a.isPending,
                                    "aria-label": `${e.cleared?`Reopen`:`Clear`} ${e.department} for ${e.employee_name||`this employee`}`,
                                    onClick: () => l(e),
                                    children: e.cleared ? `Reopen` : `Clear`
                                })
                            })]
                        }, e.uu))
                    })]
                })
            })
        })]
    })
}

function Zt(e) {
    return a({
        queryKey: [`exit`, `clearance`, e],
        queryFn: () => H(`/requests/${e}/clearance/`, Ze),
        staleTime: 15e3
    })
}

function Qt(e) {
    let t = i();
    return o({
        mutationFn: t => U(`POST`, `/requests/${e}/clearance/`, t, Ze),
        onSuccess: n => t.setQueryData([`exit`, `clearance`, e], n)
    })
}

function $t(e) {
    return a({
        queryKey: [`exit`, `knowledge-transfer`, e],
        queryFn: () => H(`/requests/${e}/knowledge-transfer/`, $e),
        staleTime: 15e3
    })
}

function en(e) {
    let t = i();
    return o({
        mutationFn: t => U(`POST`, `/requests/${e}/knowledge-transfer/`, t, $e),
        onSuccess: n => t.setQueryData([`exit`, `knowledge-transfer`, e], n)
    })
}

function tn(e, t = !0) {
    return a({
        queryKey: [`exit`, `settlement-statement`, e],
        queryFn: () => H(`/requests/${e}/settlement/statement/`, it),
        staleTime: 15e3,
        enabled: t
    })
}
async function nn(e, t) {
    let n = await fetch(`/kapi/v1/exit/requests/${e}/settlement/pdf/`, {
        credentials: `include`,
        headers: {
            Accept: `application/pdf`
        }
    });
    if (!n.ok) {
        let e = `Could not download the statement (${n.status}).`;
        try {
            let t = await n.json();
            t ? .error ? .message && (e = t.error.message)
        } catch {}
        throw Error(e)
    }
    let r = await n.blob(),
        i = URL.createObjectURL(r),
        a = document.createElement(`a`);
    a.href = i, a.download = `fnf-statement-${(t||`employee`).toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``)||`employee`}.pdf`, document.body.appendChild(a), a.click(), a.remove(), setTimeout(() => URL.revokeObjectURL(i), 0)
}

function G({
    label: e,
    value: t
}) {
    return (0, R.jsxs)(`div`, {
        style: {
            minWidth: 0
        },
        children: [(0, R.jsx)(`div`, {
            style: {
                fontSize: 10,
                textTransform: `uppercase`,
                letterSpacing: `.05em`,
                color: `var(--ink-muted)`
            },
            children: e
        }), (0, R.jsx)(`div`, {
            style: {
                fontSize: 12.5,
                fontWeight: 700,
                overflowWrap: `anywhere`
            },
            children: t == null || t === `` ? `—` : String(t)
        })]
    })
}

function rn({
    uu: e,
    canDownload: t = !0,
    hideWhenEmpty: n = !1,
    focus: r
}) {
    let {
        toast: i
    } = p(), {
        data: a,
        isLoading: o,
        isError: s
    } = tn(e), [c, l] = (0, B.useState)(!1), u = (0, B.useRef)(null), d = r === `settlement`;
    if ((0, B.useEffect)(() => {
            if (!d || !u.current) return;
            let e = 0,
                t = requestAnimationFrame(() => {
                    e = requestAnimationFrame(() => {
                        u.current ? .scrollIntoView({
                            behavior: `smooth`,
                            block: `start`
                        }), u.current ? .focus({
                            preventScroll: !0
                        })
                    })
                });
            return () => {
                cancelAnimationFrame(t), cancelAnimationFrame(e)
            }
        }, [d, a]), o) return (0, R.jsx)(`div`, {
        className: `p2-card`,
        style: {
            textAlign: `center`,
            color: `var(--ink-muted)`
        },
        children: `Loading settlement…`
    });
    if (s || !a) return (0, R.jsx)(`div`, {
        className: `p2-card`,
        style: {
            textAlign: `center`,
            color: `var(--danger)`
        },
        children: `Could not load the settlement statement. Reload the page to try again.`
    });
    if (!a.exists) return n ? null : (0, R.jsx)(`div`, {
        className: `p2-card`,
        style: {
            textAlign: `center`,
            color: `var(--ink-muted)`,
            padding: `28px 20px`
        },
        children: `No full & final settlement has been generated for this exit yet.`
    });
    let f = a.employee ? ? {},
        m = a.exit ? ? {},
        h = a.settlement,
        g = h ? .earnings ? ? [],
        _ = h ? .deductions ? ? [],
        v = Math.max(g.length, _.length, 1),
        y = a.net_payable === null,
        b = a.net_payable !== null && a.net_payable < 0,
        x = !!m.last_working_date && m.last_working_date_is_approved === !1;
    async function S() {
        l(!0);
        try {
            await nn(e, f.name ? ? ``)
        } catch (e) {
            i({
                title: `Could not download the statement`,
                message: e instanceof Error ? e.message : `Please try again.`,
                variant: `error`
            })
        } finally {
            l(!1)
        }
    }
    return (0, R.jsxs)(`div`, {
        className: `p2-card`,
        ref: u,
        ...d ? {
            tabIndex: -1,
            "aria-label": `Full and final statement`
        } : {},
        children: [(0, R.jsxs)(`div`, {
            className: `p2-card-title`,
            children: [`Full & final statement`, t && (0, R.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                style: {
                    marginLeft: `auto`
                },
                disabled: c,
                onClick: S,
                children: c ? `Preparing…` : `⭳ Download PDF`
            })]
        }), x && (0, R.jsxs)(`div`, {
            role: `status`,
            style: {
                fontSize: 12,
                padding: `8px 11px`,
                marginBottom: 12,
                borderLeft: `3px solid var(--warn, #b45309)`,
                background: `rgba(180,83,9,.07)`
            },
            children: [(0, R.jsx)(`b`, {
                children: `Provisional.`
            }), ` The last working date below is the date requested by the employee and has not been approved yet, so these figures may change.`]
        }), (0, R.jsxs)(`div`, {
            style: {
                display: `grid`,
                gridTemplateColumns: `repeat(auto-fit,minmax(150px,1fr))`,
                gap: 12,
                marginBottom: 16
            },
            children: [(0, R.jsx)(G, {
                label: `Employee`,
                value: f.name
            }), (0, R.jsx)(G, {
                label: `Employee ID`,
                value: f.number
            }), (0, R.jsx)(G, {
                label: `Designation`,
                value: f.designation
            }), (0, R.jsx)(G, {
                label: `Department`,
                value: f.department
            }), (0, R.jsx)(G, {
                label: `Date of joining`,
                value: f.date_of_joining ? I(f.date_of_joining) : null
            }), (0, R.jsx)(G, {
                label: `Last working date`,
                value: m.last_working_date ? I(m.last_working_date) : null
            }), (0, R.jsx)(G, {
                label: `Reason`,
                value: m.reason
            }), (0, R.jsx)(G, {
                label: `Length of service`,
                value: a.service ? .display
            }), (0, R.jsx)(G, {
                label: `Generated on`,
                value: a.generated_on ? I(a.generated_on) : null
            })]
        }), (0, R.jsxs)(`div`, {
            style: {
                fontSize: 11.5,
                color: `var(--ink-subtle)`,
                marginBottom: 14,
                lineHeight: 1.6
            },
            children: [a.service ? .gratuity_eligible === !0 && (0, R.jsxs)(`div`, {
                children: [(0, R.jsx)(`b`, {
                    children: `Gratuity.`
                }), ` Your service of `, a.service.display, ` meets the 5-year qualifying period under the Payment of Gratuity Act, 1972. It is processed separately and is `, (0, R.jsx)(`b`, {
                    children: `not`
                }), ` included in the figures below.`]
            }), a.service ? .gratuity_eligible === !1 && (0, R.jsxs)(`div`, {
                children: [(0, R.jsx)(`b`, {
                    children: `Gratuity.`
                }), ` Your service of `, a.service.display, ` does not meet the 5-year qualifying period under the Payment of Gratuity Act, 1972, so no gratuity is payable.`]
            }), (0, R.jsxs)(`div`, {
                children: [(0, R.jsx)(`b`, {
                    children: `Provident Fund.`
                }), ` Your PF balance is not part of this settlement. Transfer or withdraw it through EPFO using your UAN.`]
            })]
        }), m.notice_shortfall_days !== null && m.notice_shortfall_days !== void 0 && (0, R.jsxs)(`div`, {
            style: {
                fontSize: 12,
                padding: `7px 10px`,
                marginBottom: 14,
                borderLeft: `3px solid ${m.notice_shortfall_days?`var(--warn,#b45309)`:`var(--success,#15803d)`}`,
                background: m.notice_shortfall_days ? `rgba(180,83,9,.07)` : `rgba(21,128,61,.07)`
            },
            children: [`Notice period: `, m.notice_period_contractual ? ? `—`, ` day(s) required,`, ` `, m.notice_period_served ? ? `—`, ` served`, m.notice_shortfall_days ? (0, R.jsxs)(R.Fragment, {
                children: [` — `, (0, R.jsxs)(`b`, {
                    children: [m.notice_shortfall_days, ` day(s) short`]
                })]
            }) : (0, R.jsx)(R.Fragment, {
                children: ` — served in full`
            })]
        }), (0, R.jsx)(`div`, {
            className: `p2-tbl`,
            children: (0, R.jsx)(`div`, {
                className: `exi-tbl-scroll`,
                children: (0, R.jsxs)(`table`, {
                    children: [(0, R.jsx)(`thead`, {
                        children: (0, R.jsxs)(`tr`, {
                            children: [(0, R.jsx)(`th`, {
                                children: `Earnings`
                            }), (0, R.jsx)(`th`, {
                                style: {
                                    textAlign: `right`
                                },
                                children: `Amount`
                            }), (0, R.jsx)(`th`, {
                                children: `Deductions`
                            }), (0, R.jsx)(`th`, {
                                style: {
                                    textAlign: `right`
                                },
                                children: `Amount`
                            })]
                        })
                    }), (0, R.jsxs)(`tbody`, {
                        children: [Array.from({
                            length: v
                        }, (e, t) => (0, R.jsxs)(`tr`, {
                            children: [(0, R.jsx)(`td`, {
                                children: g[t] ? .name ? ? ``
                            }), (0, R.jsx)(`td`, {
                                style: {
                                    textAlign: `right`
                                },
                                children: g[t] ? .amount ? ? ``
                            }), (0, R.jsx)(`td`, {
                                children: _[t] ? .name ? ? ``
                            }), (0, R.jsx)(`td`, {
                                style: {
                                    textAlign: `right`
                                },
                                children: _[t] ? .amount ? ? ``
                            })]
                        }, t)), (0, R.jsxs)(`tr`, {
                            style: {
                                fontWeight: 800
                            },
                            children: [(0, R.jsx)(`td`, {
                                children: `Gross earnings`
                            }), (0, R.jsx)(`td`, {
                                style: {
                                    textAlign: `right`
                                },
                                children: h ? .total_earning ? ? `—`
                            }), (0, R.jsx)(`td`, {
                                children: `Gross deductions`
                            }), (0, R.jsx)(`td`, {
                                style: {
                                    textAlign: `right`
                                },
                                children: h ? .total_deduction ? ? `—`
                            })]
                        })]
                    })]
                })
            })
        }), (0, R.jsx)(`div`, {
            style: {
                marginTop: 16,
                border: `1.5px solid var(--ink, #111)`,
                padding: `11px 13px`
            },
            children: y ? (0, R.jsxs)(R.Fragment, {
                children: [(0, R.jsx)(`div`, {
                    style: {
                        fontSize: 11,
                        textTransform: `uppercase`,
                        letterSpacing: `.05em`
                    },
                    children: `Net settlement`
                }), (0, R.jsx)(`div`, {
                    style: {
                        fontSize: 13,
                        marginTop: 4
                    },
                    children: `This settlement could not be totalled automatically. Please contact HR before treating it as final.`
                })]
            }) : (0, R.jsxs)(R.Fragment, {
                children: [(0, R.jsx)(`div`, {
                    style: {
                        fontSize: 11,
                        textTransform: `uppercase`,
                        letterSpacing: `.05em`
                    },
                    children: b ? `Net recoverable from employee` : `Net payable`
                }), (0, R.jsx)(`div`, {
                    style: {
                        fontSize: 20,
                        fontWeight: 800,
                        marginTop: 2
                    },
                    children: a.net_payable_display
                }), (0, R.jsx)(`div`, {
                    style: {
                        fontSize: 12,
                        fontStyle: `italic`,
                        color: `var(--ink-subtle)`,
                        marginTop: 3
                    },
                    children: a.net_payable_in_words
                })]
            })
        }), a.is_system_generated === !1 && (0, R.jsx)(`div`, {
            style: {
                fontSize: 11.5,
                color: `var(--ink-muted)`,
                marginTop: 10
            },
            children: `This settlement was adjusted manually after generation.`
        })]
    })
}

function an({
    done: e,
    total: t
}) {
    let n = t > 0 ? Math.round(e / t * 100) : 0;
    return (0, R.jsx)(`div`, {
        role: `progressbar`,
        "aria-valuenow": e,
        "aria-valuemin": 0,
        "aria-valuemax": t,
        "aria-label": `${e} of ${t} complete`,
        style: {
            height: 6,
            borderRadius: 3,
            background: `var(--surface-sunken,#e5e7eb)`,
            overflow: `hidden`,
            marginTop: 6
        },
        children: (0, R.jsx)(`div`, {
            style: {
                width: `${n}%`,
                height: `100%`,
                background: n === 100 ? `var(--success,#15803d)` : `var(--accent,#5b5bff)`
            }
        })
    })
}

function on({
    uu: e,
    focus: t
}) {
    let n = Zt(e),
        r = $t(e),
        i = n.data ? .departments ? ? [],
        a = i.filter(e => e.cleared).length,
        o = r.data,
        s = !n.isError && i.length > 0,
        c = !r.isError && (o ? .total ? ? 0) > 0;
    return (0, R.jsxs)(R.Fragment, {
        children: [(s || c) && (0, R.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, R.jsx)(`div`, {
                className: `p2-card-title`,
                children: `Your exit checklist`
            }), (0, R.jsx)(`div`, {
                style: {
                    fontSize: 12.5,
                    color: `var(--ink-subtle)`,
                    marginBottom: 14
                },
                children: `Tracked by HR and your department leads. You can see the progress here; the sign-offs are made by the people responsible for each one.`
            }), s && (0, R.jsxs)(`div`, {
                style: {
                    marginBottom: c ? 16 : 0
                },
                children: [(0, R.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `baseline`,
                        gap: 8
                    },
                    children: [(0, R.jsx)(`div`, {
                        style: {
                            fontSize: 13,
                            fontWeight: 700
                        },
                        children: `Department clearance`
                    }), (0, R.jsxs)(`div`, {
                        style: {
                            marginLeft: `auto`,
                            fontSize: 12,
                            fontWeight: 700,
                            color: `var(--ink-subtle)`
                        },
                        children: [a, `/`, i.length, ` cleared`]
                    })]
                }), (0, R.jsx)(an, {
                    done: a,
                    total: i.length
                }), (0, R.jsx)(`div`, {
                    style: {
                        display: `flex`,
                        flexWrap: `wrap`,
                        gap: 6,
                        marginTop: 9
                    },
                    children: i.map(e => (0, R.jsxs)(`span`, {
                        className: `chip ${e.cleared?`cp`:`cl`}`,
                        style: {
                            fontSize: 11
                        },
                        children: [e.department, e.cleared ? ` ✓` : ``]
                    }, e.uu))
                })]
            }), c && (0, R.jsxs)(`div`, {
                children: [(0, R.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `baseline`,
                        gap: 8
                    },
                    children: [(0, R.jsx)(`div`, {
                        style: {
                            fontSize: 13,
                            fontWeight: 700
                        },
                        children: `Knowledge transfer`
                    }), (0, R.jsxs)(`div`, {
                        style: {
                            marginLeft: `auto`,
                            fontSize: 12,
                            fontWeight: 700,
                            color: `var(--ink-subtle)`
                        },
                        children: [o.done, `/`, o.total, ` handed over`]
                    })]
                }), (0, R.jsx)(an, {
                    done: o.done,
                    total: o.total
                }), (0, R.jsx)(`div`, {
                    className: `p2-tbl`,
                    style: {
                        marginTop: 9
                    },
                    children: (0, R.jsx)(`div`, {
                        className: `exi-tbl-scroll`,
                        children: (0, R.jsxs)(`table`, {
                            children: [(0, R.jsx)(`thead`, {
                                children: (0, R.jsxs)(`tr`, {
                                    children: [(0, R.jsx)(`th`, {
                                        children: `What`
                                    }), (0, R.jsx)(`th`, {
                                        children: `Handed to`
                                    }), (0, R.jsx)(`th`, {
                                        children: `Status`
                                    })]
                                })
                            }), (0, R.jsx)(`tbody`, {
                                children: o.items.map(e => (0, R.jsxs)(`tr`, {
                                    children: [(0, R.jsx)(`td`, {
                                        children: e.topic
                                    }), (0, R.jsx)(`td`, {
                                        children: e.successor_name || `Not assigned yet`
                                    }), (0, R.jsx)(`td`, {
                                        children: (0, R.jsx)(`span`, {
                                            className: `chip ${e.is_complete?`cp`:`cl`}`,
                                            children: e.is_complete ? `Received` : `Pending`
                                        })
                                    })]
                                }, e.uu))
                            })]
                        })
                    })
                })]
            })]
        }), (0, R.jsx)(rn, {
            uu: e,
            focus: t
        })]
    })
}

function sn(e) {
    let t = i();
    return o({
        mutationFn: () => U(`POST`, `/requests/${e}/withdraw/`, {}, je),
        onSuccess: () => t.invalidateQueries({
            queryKey: [`exit`]
        })
    })
}

function cn({
    uu: e,
    status: t
}) {
    let {
        toast: n
    } = p(), r = sn(e), [i, a] = (0, B.useState)(!1);
    if (t === `approved`) return (0, R.jsx)(`div`, {
        className: `exi-hint`,
        style: {
            marginTop: 12,
            textAlign: `right`
        },
        children: `Your resignation has been accepted. To withdraw, contact HR.`
    });
    if (t !== `pending` && t !== `submitted_to_hr`) return null;

    function o() {
        a(!1), r.mutate(void 0, {
            onSuccess: () => n({
                title: `Resignation withdrawn`,
                variant: `success`
            }),
            onError: e => n({
                title: `Could not withdraw`,
                message: e instanceof Error ? e.message : `Please try again.`,
                variant: `error`
            })
        })
    }
    return (0, R.jsxs)(R.Fragment, {
        children: [(0, R.jsx)(`div`, {
            style: {
                display: `flex`,
                justifyContent: `flex-end`,
                marginTop: 12
            },
            children: (0, R.jsx)(`button`, {
                className: `btn bs bsm`,
                disabled: r.isPending,
                onClick: () => a(!0),
                children: r.isPending ? `Withdrawing…` : `Withdraw resignation`
            })
        }), (0, R.jsx)(_, {
            open: i,
            onOpenChange: a,
            icon: `↩️`,
            title: `Withdraw this resignation?`,
            children: (0, R.jsxs)(`div`, {
                style: {
                    textAlign: `center`,
                    padding: `8px 6px`
                },
                children: [(0, R.jsxs)(`div`, {
                    style: {
                        fontSize: 13.5,
                        lineHeight: 1.5
                    },
                    children: [`Your manager and HR will be told you have withdrawn it.`, (0, R.jsx)(`br`, {}), `You can apply again later if you change your mind.`]
                }), (0, R.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 8,
                        justifyContent: `center`,
                        marginTop: 16
                    },
                    children: [(0, R.jsx)(`button`, {
                        className: `btn bs`,
                        onClick: () => a(!1),
                        children: `Cancel`
                    }), (0, R.jsx)(`button`, {
                        className: `btn bp`,
                        onClick: o,
                        children: `Withdraw`
                    })]
                })]
            })
        })]
    })
}

function ln() {
    return a({
        queryKey: [`exit`, `me`, `card`],
        queryFn: () => H(`/me/card/`, Te),
        staleTime: 5 * 6e4
    })
}

function K() {
    let e = i();
    return () => e.invalidateQueries({
        queryKey: [`exit`]
    })
}

function un(e) {
    return o({
        mutationFn: (t = {}) => U(`POST`, `/requests/${e}/approve/`, t),
        onSuccess: K()
    })
}

function dn(e) {
    return o({
        mutationFn: () => U(`POST`, `/requests/${e}/reject/`),
        onSuccess: K()
    })
}

function fn(e) {
    return o({
        mutationFn: () => U(`POST`, `/requests/${e}/force-reject/`),
        onSuccess: K()
    })
}

function pn() {
    return o({
        mutationFn: e => U(`POST`, `/requests/${e}/force-reject/`),
        onSuccess: K()
    })
}

function mn() {
    return o({
        mutationFn: e => U(`POST`, `/resignations/`, e, Ee),
        onSuccess: K()
    })
}

function hn() {
    return o({
        mutationFn: e => U(`POST`, `/terminations/`, e),
        onSuccess: K()
    })
}

function gn({
    stage: e,
    rejected: t = !1,
    labels: n = ae
}) {
    return (0, R.jsx)(`div`, {
        className: `exi-stepper ${t?`rej`:``}`,
        children: n.map((r, i) => (0, R.jsxs)(`div`, {
            style: {
                display: `contents`
            },
            children: [(0, R.jsxs)(`div`, {
                className: `exi-step ${i<e?`done`:i===e?`active`:``}`,
                children: [(0, R.jsx)(`div`, {
                    className: `dot`
                }), (0, R.jsx)(`div`, {
                    className: `lbl`,
                    children: t && i === e ? `Rejected` : r
                })]
            }), i < n.length - 1 && (0, R.jsx)(`div`, {
                className: `exi-stepline ${i<e?`done`:``}`
            })]
        }, r))
    })
}
var _n = [{
        code: `1`,
        label: `Resignation`
    }, {
        code: `2`,
        label: `Retirement`
    }, {
        code: `3`,
        label: `End of Contract`
    }, {
        code: `4`,
        label: `Voluntary Separation`
    }, {
        code: `5`,
        label: `Termination`
    }, {
        code: `6`,
        label: `Layoff`
    }, {
        code: `7`,
        label: `Relocation`
    }, {
        code: `8`,
        label: `Career Change`
    }, {
        code: `9`,
        label: `Personal Reasons`
    }, {
        code: `10`,
        label: `Promotion/Internal Transfer`
    }, {
        code: `11`,
        label: `Higher Education Pursuit`
    }, {
        code: `12`,
        label: `Health Issues`
    }, {
        code: `13`,
        label: `Family Responsibilities`
    }, {
        code: `14`,
        label: `Company Restructuring`
    }, {
        code: `15`,
        label: `Dissatisfaction with the Work Environment`
    }, {
        code: `16`,
        label: `Unfulfilled Growth Opportunities`
    }, {
        code: `17`,
        label: `Change in the Job Market`
    }, {
        code: `18`,
        label: `Entrepreneurship/Starting Own Business`
    }, {
        code: `19`,
        label: `Job Redundancy`
    }, {
        code: `20`,
        label: `End of Project/Contract Completion`
    }, {
        code: `21`,
        label: `Others`
    }],
    vn = [`5`, `6`, `14`, `19`];

function yn(e) {
    return e != null && vn.includes(e)
}
var bn = _n.filter(e => !yn(e.code)),
    xn = {
        ResignationDate: `Date of Resignation`,
        RequestedLeavingDate: `Last Working Date Requested`,
        RequestedNoticePeriod: `Notice Period Requested (days)`,
        ResignationLetter: `Resignation Letter`
    },
    Sn = {
        date_of_resignation: `Please enter your resignation date.`,
        requested_last_working_date: `Pick your last working day.`,
        requested_notice_period: `Pick a last working day that is after your resignation date.`,
        reason_code: `Choose a reason for leaving.`,
        resignation_letter: `Please write your resignation letter.`,
        personal_email: `Please enter a valid personal email.`
    };

function Cn(e, t) {
    let n = Object.keys(t ? ? {}).filter(e => e in Sn).map(e => Sn[e]);
    if (n.length) return n.join(` `);
    if (e) {
        let t = Object.keys(Sn).filter(t => e.includes(t)).map(e => Sn[e]);
        if (t.length) return t.join(` `);
        if (/\b[a-z]+(?:_[a-z]+)+\b/.test(e)) return `Please check the form and try again.`
    }
    return null
}
var wn = {
        date_of_resignation: `Pick your resignation date.`,
        requested_last_working_date: `Pick your last working day.`,
        reason_code: `Choose a reason for leaving.`,
        resignation_letter: `Write or paste your resignation letter.`
    },
    Tn = [`Submitted to HR`, `HR review`, `Approved`];

function En(e, t) {
    return e ? e.kind === `hr` ? `Sent to HR for approval` : e.name ? `Sent to ${e.name} for approval` : `Sent to your reporting manager for approval` : t ? `Sent to ${t} for approval` : t === `` || t === null ? `Sent to HR for approval` : `Sent for approval`
}

function Dn() {
    return (0, R.jsx)(`span`, {
        "aria-hidden": `true`,
        style: {
            color: `var(--danger)`,
            marginLeft: 3
        },
        children: `*`
    })
}

function On({
    id: e,
    msg: t
}) {
    return t ? (0, R.jsx)(`div`, {
        id: e,
        className: `exi-hint`,
        style: {
            color: `var(--danger)`
        },
        children: t
    }) : null
}

function q({
    label: e,
    value: t
}) {
    return (0, R.jsxs)(`div`, {
        className: `exi-fg`,
        children: [(0, R.jsx)(`label`, {
            className: `exi-lbl`,
            children: e
        }), (0, R.jsx)(`div`, {
            className: `exi-rd`,
            children: t
        })]
    })
}

function kn({
    uu: e,
    letter: t,
    employeeName: n,
    kind: r,
    isLoading: i,
    isError: a,
    isRetrying: o,
    onRetry: s
}) {
    let [c, l] = (0, B.useState)(!1), u = At();
    (0, B.useEffect)(() => {
        a && l(!0)
    }, [a]), (0, B.useEffect)(() => {
        u.isError && l(!0)
    }, [u.isError]);
    let d = t.trim().length > 0,
        f = a && !d,
        p = a && d,
        m = r === `termination`,
        h = m ? `Termination Letter` : `Resignation Letter`,
        g = m ? `termination` : `resignation`,
        _ = (n || g).trim().toLowerCase().replace(/[^a-z0-9]+/g, `-`).replace(/^-+|-+$/g, ``) || g;

    function v(t) {
        t.stopPropagation(), u.mutate({
            uu: e,
            fallbackName: `${g}-letter-${_}.pdf`
        })
    }
    return (0, R.jsxs)(`div`, {
        className: `exi-acc ${c?`open`:``}`,
        children: [(0, R.jsxs)(`div`, {
            className: `exi-acc-hd`,
            onClick: () => l(e => !e),
            children: [h, (0, R.jsxs)(`span`, {
                style: {
                    marginLeft: `auto`,
                    display: `flex`,
                    gap: 12,
                    alignItems: `center`
                },
                children: [a && (0, R.jsx)(`button`, {
                    className: `btn bs bsm`,
                    disabled: o,
                    onClick: e => {
                        e.stopPropagation(), s()
                    },
                    children: o ? `Retrying…` : `Retry`
                }), f ? null : (0, R.jsx)(`button`, {
                    className: `btn bs bsm`,
                    onClick: v,
                    disabled: !d || u.isPending,
                    title: i ? `Loading your letter…` : d ? `Download this letter as a PDF` : `No letter is attached to this ${g}`,
                    children: u.isPending ? `Preparing…` : `Download`
                }), (0, R.jsx)(`span`, {
                    className: `exi-acc-caret`,
                    children: `▾`
                })]
            })]
        }), (0, R.jsxs)(`div`, {
            className: `exi-acc-body`,
            children: [p && (0, R.jsx)(`div`, {
                style: {
                    fontSize: 11.5,
                    color: `var(--danger)`,
                    marginBottom: 6
                },
                role: `status`,
                children: `Couldn't refresh — showing your last loaded copy.`
            }), u.isError && (0, R.jsxs)(`div`, {
                style: {
                    fontSize: 11.5,
                    color: `var(--danger)`,
                    marginBottom: 6
                },
                role: `alert`,
                children: [u.error ? .message || `Could not download the letter.`, ` `, (0, R.jsx)(`button`, {
                    className: `btn bs bsm`,
                    style: {
                        marginLeft: 4
                    },
                    onClick: e => {
                        e.stopPropagation(), u.reset(), v(e)
                    },
                    children: `Try again`
                })]
            }), f ? (0, R.jsxs)(`div`, {
                className: `exi-letter`,
                style: {
                    color: `var(--danger)`
                },
                role: `alert`,
                children: [`Could not load your `, g, ` letter. Use Retry above.`]
            }) : i ? (0, R.jsx)(`div`, {
                className: `exi-letter`,
                style: {
                    color: `var(--ink-muted)`
                },
                children: `Loading…`
            }) : d ? (0, R.jsx)(`div`, {
                className: `exi-letter`,
                children: t
            }) : (0, R.jsx)(`div`, {
                className: `exi-letter`,
                style: {
                    color: `var(--ink-muted)`
                },
                children: m ? `No letter is attached to this termination.` : `No letter was submitted with this resignation.`
            })]
        })]
    })
}

function An({
    row: e
}) {
    let [t, n] = (0, B.useState)(!1);
    return (0, R.jsxs)(`div`, {
        className: `exi-acc ${t?`open`:``}`,
        children: [(0, R.jsxs)(`div`, {
            className: `exi-acc-hd`,
            onClick: () => n(e => !e),
            children: [`Previous Resignation`, e.applied_on && (0, R.jsxs)(`span`, {
                style: {
                    marginLeft: 6,
                    fontWeight: 500,
                    color: `var(--ink-muted)`
                },
                children: [`· `, I(e.applied_on)]
            }), (0, R.jsx)(`span`, {
                style: {
                    marginLeft: 8
                },
                children: (0, R.jsx)(se, {
                    status: e.display_status
                })
            }), (0, R.jsx)(`span`, {
                className: `exi-acc-caret`,
                style: {
                    marginLeft: `auto`
                },
                children: `▾`
            })]
        }), (0, R.jsxs)(`div`, {
            className: `exi-acc-body`,
            children: [(0, R.jsx)(gn, {
                stage: e.status === `approved` ? 2 : 1,
                rejected: e.status === `rejected`,
                labels: e.employee.manager ? void 0 : Tn
            }), (0, R.jsxs)(`div`, {
                className: `exi-form-grid`,
                style: {
                    marginTop: 8
                },
                children: [(0, R.jsx)(q, {
                    label: `Applied On`,
                    value: I(e.applied_on)
                }), (0, R.jsx)(q, {
                    label: `Reason for Leaving`,
                    value: e.reason_label || `—`
                }), (0, R.jsx)(q, {
                    label: `Last Working Date Requested`,
                    value: I(e.requested_last_working_date)
                }), (0, R.jsx)(q, {
                    label: `Action Date`,
                    value: I(e.action_date)
                })]
            })]
        })]
    })
}

function jn({
    focus: e
} = {}) {
    let {
        toast: t
    } = p(), {
        data: n,
        isLoading: i,
        isError: a
    } = wt(`self`, {
        pageSize: 50
    }), {
        data: o
    } = ln(), s = mn(), c = r(), [l, u] = (0, B.useState)(!1), [d, f] = (0, B.useState)(!1), [m, h] = (0, B.useState)([]), [g, v] = (0, B.useState)(!1), [y, b] = (0, B.useState)({
        date_of_resignation: ``,
        requested_last_working_date: ``,
        reason_code: ``,
        resignation_letter: ``,
        personal_email: ``
    }), x = n ? .results ? ? [], S = x.find(e => !_e.includes(e.status)), C = x.filter(e => e !== S), w = Tt(S ? .uu), T = w.data, E = oe(y.date_of_resignation, y.requested_last_working_date), D = M(o ? .notice_period, E), ee = y.date_of_resignation && y.requested_last_working_date ? E == null || E < 1 ? `Last working date must be after the date of resignation.` : E > 3650 ? `Last working date cannot be more than ${Math.floor(ue/365)} years away.` : null : null, O = {};
    y.date_of_resignation || (O.date_of_resignation = wn.date_of_resignation), y.requested_last_working_date || (O.requested_last_working_date = wn.requested_last_working_date), y.reason_code || (O.reason_code = wn.reason_code), y.resignation_letter.trim() || (O.resignation_letter = wn.resignation_letter);
    let k = e => g ? O[e] : void 0,
        j = o ? .manager,
        N = j === void 0 ? `your reporting manager, or HR if you do not have one` : j ? `your reporting manager` : `HR`;

    function te() {
        if (Object.keys(O).length > 0) {
            v(!0);
            return
        }
        s.mutate({
            date_of_resignation: y.date_of_resignation,
            requested_last_working_date: y.requested_last_working_date,
            reason_code: y.reason_code || void 0,
            requested_notice_period: E ? ? void 0,
            resignation_letter: y.resignation_letter,
            personal_email: y.personal_email || void 0
        }, {
            onSuccess: e => {
                u(!1), v(!1), t({
                    title: `Resignation submitted`,
                    message: En(e ? .routed_to, o ? .manager),
                    variant: `success`
                })
            },
            onError: e => {
                let n = e ? .body,
                    r = n ? .error ? .details,
                    i = r ? .errors ? ? [];
                if (i.length > 0) {
                    h(i), f(!0);
                    return
                }
                let a = (r ? .missing_fields ? ? []).map(e => xn[e] ? ? e);
                t({
                    title: `Could not submit`,
                    message: a.length ? `Please complete: ${[...new Set(a)].join(`, `)}` : Cn(n ? .error ? .message, r) ? ? n ? .error ? .message ? ? `Please try again.`,
                    variant: `error`
                })
            }
        })
    }
    return (0, R.jsxs)(`div`, {
        className: `role-panel active`,
        id: `exi-employee`,
        children: [(0, R.jsx)(`div`, {
            className: `p2-hdr`,
            children: (0, R.jsx)(`div`, {
                className: `p2-hdr-top`,
                children: (0, R.jsxs)(`div`, {
                    className: `p2-title`,
                    children: [(0, R.jsx)(`h2`, {
                        children: `E-Exit`
                    }), (0, R.jsx)(`div`, {
                        style: {
                            marginLeft: 14
                        },
                        children: (0, R.jsx)(`p`, {
                            children: `Apply for resignation & track your exit`
                        })
                    })]
                })
            })
        }), (0, R.jsxs)(`div`, {
            className: `screen active`,
            children: [(0, R.jsxs)(`div`, {
                className: `exi-emphead`,
                children: [(0, R.jsx)(`div`, {
                    className: `exi-eh-av`
                }), (0, R.jsxs)(`div`, {
                    children: [(0, R.jsx)(`div`, {
                        className: `exi-eh-l`,
                        children: `ID`
                    }), (0, R.jsx)(`div`, {
                        className: `exi-eh-v`,
                        children: o ? .number || `—`
                    })]
                }), (0, R.jsxs)(`div`, {
                    children: [(0, R.jsx)(`div`, {
                        className: `exi-eh-l`,
                        children: `Employee Name`
                    }), (0, R.jsx)(`div`, {
                        className: `exi-eh-v`,
                        children: o ? .name || `—`
                    })]
                }), (0, R.jsxs)(`div`, {
                    children: [(0, R.jsx)(`div`, {
                        className: `exi-eh-l`,
                        children: `Department`
                    }), (0, R.jsx)(`div`, {
                        className: `exi-eh-v`,
                        children: o ? .department || `—`
                    })]
                }), (0, R.jsxs)(`div`, {
                    children: [(0, R.jsx)(`div`, {
                        className: `exi-eh-l`,
                        children: `Joining Date`
                    }), (0, R.jsx)(`div`, {
                        className: `exi-eh-v`,
                        children: I(o ? .joining_date)
                    })]
                }), (0, R.jsxs)(`div`, {
                    children: [(0, R.jsx)(`div`, {
                        className: `exi-eh-l`,
                        children: `Employee Type`
                    }), (0, R.jsx)(`div`, {
                        className: `exi-eh-v`,
                        children: o ? .employee_type || `—`
                    })]
                }), (0, R.jsxs)(`div`, {
                    children: [(0, R.jsx)(`div`, {
                        className: `exi-eh-l`,
                        children: `Notice Period`
                    }), (0, R.jsx)(`div`, {
                        className: `exi-eh-v`,
                        children: o ? .notice_period == null ? `—` : `${o.notice_period} Days`
                    })]
                })]
            }), a && (0, R.jsx)(`div`, {
                className: `p2-card`,
                style: {
                    textAlign: `center`,
                    color: `var(--danger)`
                },
                children: `Could not load your exit details. Reload the page to try again.`
            }), (0, R.jsx)(Kt, {
                focus: e
            }), (0, R.jsx)(Xt, {
                focus: e
            }), !a && !i && !l && !S && (0, R.jsxs)(`div`, {
                className: `p2-card`,
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    justifyContent: `space-between`,
                    gap: 14
                },
                children: [(0, R.jsx)(`div`, {
                    style: {
                        fontSize: 14,
                        fontWeight: 700
                    },
                    children: `Apply for Resignation`
                }), (0, R.jsx)(`button`, {
                    className: `btn bp`,
                    onClick: () => u(!0),
                    children: `Apply`
                })]
            }), l && (0, R.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, R.jsx)(`div`, {
                    className: `p2-card-title`,
                    children: `Resignation Form`
                }), (0, R.jsxs)(`div`, {
                    className: `exi-form-grid`,
                    children: [(0, R.jsxs)(`div`, {
                        className: `exi-fg`,
                        children: [(0, R.jsxs)(`label`, {
                            className: `exi-lbl`,
                            htmlFor: `exi-emp-dor`,
                            children: [`Date of Resignation`, (0, R.jsx)(Dn, {})]
                        }), (0, R.jsx)(`input`, {
                            id: `exi-emp-dor`,
                            className: `exi-in`,
                            type: `date`,
                            required: !0,
                            "aria-required": `true`,
                            "aria-invalid": !!k(`date_of_resignation`),
                            "aria-describedby": k(`date_of_resignation`) ? `exi-emp-dor-err` : void 0,
                            value: y.date_of_resignation,
                            onChange: e => b(t => ({ ...t,
                                date_of_resignation: e.target.value
                            }))
                        }), (0, R.jsx)(On, {
                            id: `exi-emp-dor-err`,
                            msg: k(`date_of_resignation`)
                        })]
                    }), (0, R.jsxs)(`div`, {
                        className: `exi-fg`,
                        children: [(0, R.jsxs)(`label`, {
                            className: `exi-lbl`,
                            htmlFor: `exi-emp-reason`,
                            children: [`Reason for Leaving`, (0, R.jsx)(Dn, {})]
                        }), (0, R.jsxs)(`select`, {
                            id: `exi-emp-reason`,
                            className: `exi-sel`,
                            "aria-label": `Reason for Leaving`,
                            "aria-required": `true`,
                            "aria-invalid": !!k(`reason_code`),
                            "aria-describedby": k(`reason_code`) ? `exi-emp-reason-err` : void 0,
                            value: y.reason_code,
                            onChange: e => b(t => ({ ...t,
                                reason_code: e.target.value
                            })),
                            children: [(0, R.jsx)(`option`, {
                                value: ``,
                                children: `Select`
                            }), bn.map(e => (0, R.jsx)(`option`, {
                                value: e.code,
                                children: e.label
                            }, e.code))]
                        }), (0, R.jsx)(On, {
                            id: `exi-emp-reason-err`,
                            msg: k(`reason_code`)
                        })]
                    }), (0, R.jsxs)(`div`, {
                        className: `exi-fg`,
                        children: [(0, R.jsxs)(`label`, {
                            className: `exi-lbl`,
                            htmlFor: `exi-emp-lwd`,
                            children: [`Last Working Date Requested`, (0, R.jsx)(Dn, {})]
                        }), (0, R.jsx)(`input`, {
                            id: `exi-emp-lwd`,
                            className: `exi-in`,
                            type: `date`,
                            required: !0,
                            "aria-required": `true`,
                            "aria-invalid": !!k(`requested_last_working_date`),
                            "aria-describedby": k(`requested_last_working_date`) ? `exi-emp-lwd-err` : void 0,
                            value: y.requested_last_working_date,
                            onChange: e => b(t => ({ ...t,
                                requested_last_working_date: e.target.value
                            }))
                        }), (0, R.jsx)(On, {
                            id: `exi-emp-lwd-err`,
                            msg: k(`requested_last_working_date`)
                        })]
                    }), (0, R.jsxs)(`div`, {
                        className: `exi-fg`,
                        children: [(0, R.jsx)(`label`, {
                            className: `exi-lbl`,
                            htmlFor: `exi-emp-np`,
                            children: `Notice Period`
                        }), (0, R.jsx)(`input`, {
                            id: `exi-emp-np`,
                            className: `exi-in`,
                            value: o ? .notice_period == null ? `` : String(o.notice_period),
                            placeholder: `—`,
                            disabled: !0,
                            "aria-describedby": `exi-emp-np-help`,
                            title: `Your contractual notice period, read from your profile. Not editable here.`
                        }), (0, R.jsx)(`div`, {
                            id: `exi-emp-np-help`,
                            className: `exi-hint`,
                            children: `Your notice period is set by HR on your profile. If it shows —, HR hasn't set one; your manager/HR will confirm your last working day.`
                        })]
                    }), (0, R.jsxs)(`div`, {
                        className: `exi-fg`,
                        children: [(0, R.jsx)(`label`, {
                            className: `exi-lbl`,
                            htmlFor: `exi-emp-shortfall`,
                            children: `Shortfall/Excess in Notice Period`
                        }), (0, R.jsx)(`input`, {
                            id: `exi-emp-shortfall`,
                            className: `exi-in`,
                            value: D ? D.text : ``,
                            placeholder: `—`,
                            disabled: !0,
                            style: D && D.tone !== `exact` ? {
                                color: D.tone === `excess` ? `var(--success)` : `var(--danger)`
                            } : void 0,
                            title: `Your contractual notice period minus the notice you are requesting to serve. A positive number is a shortfall.`
                        })]
                    }), (0, R.jsxs)(`div`, {
                        className: `exi-fg`,
                        children: [(0, R.jsx)(`label`, {
                            className: `exi-lbl`,
                            htmlFor: `exi-emp-email`,
                            children: `Personal Email`
                        }), (0, R.jsx)(`input`, {
                            id: `exi-emp-email`,
                            className: `exi-in`,
                            type: `email`,
                            placeholder: `example@gmail.com`,
                            value: y.personal_email,
                            onChange: e => b(t => ({ ...t,
                                personal_email: e.target.value
                            }))
                        })]
                    }), (0, R.jsxs)(`div`, {
                        className: `exi-fg wide`,
                        children: [(0, R.jsxs)(`label`, {
                            className: `exi-lbl`,
                            htmlFor: `exi-emp-letter`,
                            children: [`Resignation Letter`, (0, R.jsx)(Dn, {})]
                        }), (0, R.jsx)(`textarea`, {
                            id: `exi-emp-letter`,
                            className: `exi-ta`,
                            placeholder: `Letter`,
                            required: !0,
                            "aria-required": `true`,
                            "aria-invalid": !!k(`resignation_letter`),
                            "aria-describedby": k(`resignation_letter`) ? `exi-emp-letter-err exi-emp-letter-hint` : `exi-emp-letter-hint`,
                            value: y.resignation_letter,
                            onChange: e => b(t => ({ ...t,
                                resignation_letter: e.target.value
                            }))
                        }), (0, R.jsx)(On, {
                            id: `exi-emp-letter-err`,
                            msg: k(`resignation_letter`)
                        }), (0, R.jsxs)(`div`, {
                            id: `exi-emp-letter-hint`,
                            className: `exi-hint`,
                            children: [`Required. Your resignation letter will be submitted to `, N, `.`]
                        })]
                    })]
                }), ee && (0, R.jsx)(`div`, {
                    className: `exi-hint`,
                    style: {
                        color: `var(--danger)`,
                        marginTop: 8
                    },
                    role: `alert`,
                    children: ee
                }), (0, R.jsxs)(`div`, {
                    className: `exi-actions`,
                    children: [(0, R.jsx)(`button`, {
                        className: `btn bs`,
                        onClick: () => u(!1),
                        children: `Cancel`
                    }), (0, R.jsx)(`button`, {
                        className: `btn bp`,
                        onClick: te,
                        disabled: s.isPending || !!ee,
                        children: s.isPending ? `Submitting…` : `Apply`
                    })]
                })]
            }), !l && S && (0, R.jsxs)(R.Fragment, {
                children: [(0, R.jsxs)(`div`, {
                    className: `p2-card`,
                    children: [(0, R.jsx)(`div`, {
                        className: `p2-card-title`,
                        children: `Resignation status`
                    }), (0, R.jsx)(gn, {
                        stage: A[S.status],
                        labels: S.employee.manager ? void 0 : Tn
                    }), (0, R.jsxs)(`div`, {
                        className: `exi-form-grid`,
                        style: {
                            marginTop: 8
                        },
                        children: [(0, R.jsx)(q, {
                            label: `Applied On`,
                            value: I(S.applied_on)
                        }), (0, R.jsx)(q, {
                            label: `Reason for Leaving`,
                            value: S.reason_label || `—`
                        }), (0, R.jsx)(q, {
                            label: `Last Working Date Requested`,
                            value: I(S.requested_last_working_date)
                        }), (0, R.jsx)(q, {
                            label: `Notice Period Requested`,
                            value: S.requested_notice_period == null ? `—` : `${S.requested_notice_period} Days`
                        })]
                    }), (0, R.jsx)(cn, {
                        uu: S.uu,
                        status: S.status
                    })]
                }), (0, R.jsx)(on, {
                    uu: S.uu,
                    focus: e
                }), (0, R.jsx)(kn, {
                    uu: S.uu,
                    letter: T ? .resignation_letter ? ? ``,
                    employeeName: o ? .name ? ? ``,
                    kind: S.kind,
                    isLoading: w.isLoading,
                    isError: w.isError,
                    isRetrying: w.isFetching,
                    onRetry: () => void w.refetch()
                }), S.status === `approved` && (0, R.jsx)(Ht, {})]
            }), C.map(e => (0, R.jsx)(An, {
                row: e
            }, e.uu)), i && (0, R.jsx)(`div`, {
                className: `p2-card`,
                style: {
                    textAlign: `center`,
                    color: `var(--ink-muted)`
                },
                children: `Loading…`
            })]
        }), (0, R.jsx)(_, {
            open: d,
            onOpenChange: f,
            title: `Profile incomplete`,
            children: (0, R.jsxs)(`div`, {
                style: {
                    textAlign: `center`,
                    padding: `8px 6px`
                },
                children: [(0, R.jsxs)(`div`, {
                    style: {
                        fontSize: 13.5,
                        lineHeight: 1.5
                    },
                    children: [`Your Profile info is incomplete.`, (0, R.jsx)(`br`, {}), `Please complete your profile before applying for resignation.`]
                }), m.length > 0 && (0, R.jsx)(`ul`, {
                    style: {
                        textAlign: `left`,
                        margin: `12px auto 0`,
                        maxWidth: 320,
                        fontSize: 12.5,
                        color: `var(--ink-muted)`
                    },
                    children: m.map(e => (0, R.jsx)(`li`, {
                        children: e
                    }, e))
                }), (0, R.jsxs)(`div`, {
                    style: {
                        marginTop: 16,
                        display: `flex`,
                        gap: 8,
                        justifyContent: `center`
                    },
                    children: [(0, R.jsx)(`button`, {
                        className: `btn bs`,
                        onClick: () => f(!1),
                        children: `OK`
                    }), (0, R.jsx)(`button`, {
                        className: `btn bp`,
                        onClick: () => {
                            f(!1), c({
                                to: `/my-profile`
                            })
                        },
                        children: `Complete my profile →`
                    })]
                })]
            })
        })]
    })
}

function Mn(e, t) {
    let n = t ? .status ? ? ``;
    return a({
        queryKey: [`exit`, `facets`, e, n],
        queryFn: () => {
            let t = new URLSearchParams({
                scope: e
            });
            return n && t.set(`status`, n), H(`/facets/?${t.toString()}`, Ce)
        },
        enabled: t ? .enabled !== !1,
        staleTime: 5 * 6e4
    })
}

function Nn(e, t) {
    return e === `date` ? t === `logs` ? `date_of_resignation` : `applied_on` : e === `lwd` ? t === `logs` ? `approved_last_working_date` : `requested_last_working_date` : {
        id: `employee_number`,
        name: `employee_name`,
        desig: `designation`,
        dept: `department`,
        status: `status`,
        reason: `reason`,
        notice: `requested_notice_period`,
        action_date: `action_date`
    }[e]
}
var Pn = {
    desig: `desig`,
    dept: `dept`,
    reason: `reason`,
    status: `display_status`
};

function Fn(e, t) {
    return t ? e === `status` ? t.status : e === `desig` ? t.desig : e === `dept` ? t.dept : e === `reason` ? t.reason : [] : []
}

function In(e, t) {
    let n = {};
    for (let t of e.conditions) {
        let e = Pn[t.field];
        if (!e) continue;
        let r = Array.isArray(t.value) ? t.value : [t.value];
        n[e] = [...n[e] ? ? [], ...r.filter(Boolean)]
    }
    let r = e.sort[0],
        i = r ? Nn(r.key, t) : void 0;
    return {
        page: e.page + 1,
        pageSize: e.pageSize,
        sort: i,
        dir: r ? .dir ? ? `asc`,
        filters: n
    }
}

function Ln(e) {
    let t = [];
    for (let n of e.conditions) {
        let e = Array.isArray(n.value) ? n.value : [n.value];
        for (let r of e) r && t.push({
            field: n.field,
            value: r
        })
    }
    return t
}

function Rn(e, t, n) {
    let r = new Map;
    for (let t of e) t.value && r.set(t.field, [...r.get(t.field) ? ? [], t.value]);
    return [...r].map(([e, r]) => {
        let i = {};
        for (let n of Fn(e, t)) r.includes(n.value) && (i[n.value] = n.label);
        return {
            field: e,
            op: `anyof`,
            value: r,
            label: n(e),
            valueLabels: i
        }
    })
}
var zn = 300,
    Bn = 10,
    Vn = 100;

function Hn(e, t, n) {
    let r = n ? .status,
        [i, a] = (0, B.useState)(() => k(Vn)),
        [o, s] = (0, B.useState)(!1),
        [c, l] = (0, B.useState)(``);
    (0, B.useEffect)(() => {
        let e = setTimeout(() => l(i.search.trim()), zn);
        return () => clearTimeout(e)
    }, [i.search]);
    let u = (0, B.useCallback)(e => {
            a(o && e.sort.length > 1 ? { ...e,
                sort: e.sort.slice(-1)
            } : e)
        }, [o]),
        d = (0, B.useMemo)(() => In(i, t), [i, t]),
        f = wt(e, o ? { ...d,
            q: c,
            status: r
        } : {
            page: 1,
            pageSize: Vn,
            status: r
        }),
        p = f.data ? .server_query === !0;
    (0, B.useEffect)(() => {
        !p || o || (s(!0), a(e => ({ ...e,
            pageSize: Bn,
            page: 0
        })))
    }, [p, o]);
    let m = Mn(e, {
        status: r,
        enabled: o
    });
    return {
        list: f,
        rows: f.data ? .results ? ? [],
        total: f.data ? .total,
        tableProps: o ? {
            state: i,
            onStateChange: u,
            rowCount: f.data ? .total ? ? 0,
            facets: m.data,
            unresolvedFilters: f.data ? .unresolved_filters,
            exportQuery: {
                q: c || void 0,
                filters: d.filters
            }
        } : void 0
    }
}

function Un(e = !0) {
    return a({
        queryKey: [`exit`, `stats`],
        queryFn: () => H(`/stats/`, Pe),
        enabled: e
    })
}

function Wn() {
    return o({
        mutationFn: ({
            scope: e,
            uus: t,
            q: n,
            filters: r
        }) => {
            let i = {
                scope: e
            };
            t !== void 0 && (i.uus = t), n && (i.q = n);
            for (let [e, t] of Object.entries(r ? ? {})) t ? .length && (i[e] = t);
            return U(`POST`, `/export/`, i)
        }
    })
}
var J = e => (0, R.jsx)(`span`, {
    style: {
        color: `var(--ink-muted)`
    },
    children: e || `—`
});

function Gn(e, t) {
    let n = I(e, t);
    return e ? `${e} ${n}` : ``
}

function Kn(e, t) {
    if (!t) return [];
    let n = new Set;
    for (let r of e) {
        let e = t(r);
        e && n.add(e)
    }
    return [...n].sort()
}

function qn(e, t) {
    return {
        id: e => e.employee.number,
        name: e => e.employee.name,
        desig: e => e.employee.designation,
        dept: e => e.employee.department,
        status: e => j(e.display_status),
        date: n => Gn(e === `logs` ? n.date_of_resignation : n.applied_on, t),
        lwd: n => Gn(e === `logs` ? n.approved_last_working_date : n.requested_last_working_date, t),
        reason: e => e.reason_label ? ? ``,
        notice: e => e.requested_notice_period == null ? `` : `${e.requested_notice_period} Days`,
        action_date: e => Gn(e.action_date, t)
    }
}

function Jn({
    rows: e,
    loading: t,
    variant: n,
    showActionDate: r,
    onOpen: i,
    onForceReject: a,
    onSettle: o,
    title: s,
    emptyState: c,
    exportScope: l,
    totalRows: u,
    state: d,
    onStateChange: f,
    rowCount: m,
    facets: h,
    unresolvedFilters: g,
    exportQuery: _
}) {
    let {
        fmtDate: v,
        locale: y
    } = ne(), b = d != null && f != null, [x, S] = (0, B.useState)(() => k(10)), C = d ? ? x, w = f ? ? S, {
        toast: T
    } = p(), E = Wn(), [D, ee] = (0, B.useState)([]), O = b ? Ln(C) : D, [A, j] = (0, B.useState)(null), M = (0, B.useMemo)(() => qn(n, y), [n, y]), N = (0, B.useMemo)(() => {
        let e = [{
            key: `desig`,
            label: `Designation`
        }];
        return n === `logs` && e.push({
            key: `dept`,
            label: `Department`
        }), e.push({
            key: `status`,
            label: `Status`
        }, {
            key: `reason`,
            label: `Reason`
        }), e
    }, [n]), ae = e => N.find(t => t.key === e) ? .label ? ? e, oe = t => b ? Fn(t, h).map(e => ({
        v: e.value,
        l: e.label
    })) : Kn(e, M[t]).map(e => ({
        v: e,
        l: e
    })), ce = (0, B.useMemo)(() => {
        if (b) return;
        let t = {};
        for (let n of [`desig`, `dept`, `status`, `reason`]) t[n] = Kn(e, M[n]);
        return t
    }, [b, e, M]), le = (0, B.useMemo)(() => b ? e : ie(e, O, (e, t) => M[t] ? .(e) ? ? ``), [b, e, O, M]), F = O.length > 0 || C.conditions.length > 0 || C.search.trim().length > 0, I = Object.values(g ? ? {}).reduce((e, t) => e + t.length, 0), ue = u != null && e.length >= u, de = b ? F : F && ue;

    function L() {
        if (!l) return;
        let e = !b && de ? P(le, z, C.search, C.conditions).map(e => e.uu) : void 0,
            t = b ? {
                scope: l,
                q: _ ? .q,
                filters: _ ? .filters
            } : {
                scope: l,
                uus: e
            };
        E.mutate(t, {
            onSuccess: () => T({
                title: `Export queued`,
                message: b ? F ? `Your sheet is being prepared with the filters on this table applied.` : `Your sheet is being prepared. It will appear in your downloads once ready.` : e ? `Your sheet is being prepared with the ${e.length} filtered ${e.length===1?`row`:`rows`}.` : F ? `Your sheet is being prepared. It contains the FULL list — this view shows only the first page, so the filters could not be applied to the export.` : `Your sheet is being prepared. It will appear in your downloads once ready.`,
                variant: `success`
            }),
            onError: () => T({
                title: `Export failed`,
                message: `Could not start the export. Please try again.`,
                variant: `error`
            })
        })
    }
    let z = (0, B.useMemo)(() => {
        let e = M,
            t = e => b ? {
                type: `select`,
                multi: !0,
                options: Fn(e, h).map(e => ({
                    label: e.label,
                    value: e.value
                }))
            } : {
                type: `select`,
                multi: !0,
                options: `auto`
            },
            s = [{
                key: `id`,
                label: `ID`,
                width: 75,
                sortable: !0,
                filterValue: e.id,
                render: e => J(e.employee.number)
            }, {
                key: `name`,
                label: `Employee`,
                width: 145,
                sortable: !0,
                filterValue: e.name,
                render: e => e.employee.name
            }, {
                key: `desig`,
                label: `Designation`,
                width: 175,
                sortable: !0,
                filterValue: e.desig,
                filter: t(`desig`),
                render: e => J(e.employee.designation)
            }];
        return n === `logs` && s.push({
            key: `dept`,
            label: `Department`,
            width: 165,
            sortable: !0,
            filterValue: e.dept,
            filter: t(`dept`),
            render: e => J(e.employee.department)
        }), s.push({
            key: `status`,
            label: `Status`,
            width: 145,
            sortable: !0,
            filterValue: e.status,
            filter: t(`status`),
            render: e => (0, R.jsx)(se, {
                status: e.display_status
            })
        }, {
            key: `date`,
            label: n === `logs` ? `Date of Res./Term.` : `Applied On`,
            width: n === `logs` ? 180 : 130,
            sortable: !0,
            filterValue: e.date,
            render: e => J(v(n === `logs` ? e.date_of_resignation : e.applied_on))
        }, {
            key: `lwd`,
            label: `Last Working Date`,
            width: 185,
            sortable: !0,
            filterValue: e.lwd,
            render: e => J(v(n === `logs` ? e.approved_last_working_date : e.requested_last_working_date))
        }, {
            key: `reason`,
            label: `Reason`,
            width: 160,
            sortable: !0,
            filterValue: e.reason,
            filter: t(`reason`),
            render: e => (0, R.jsx)(`span`, {
                title: e.reason_label || void 0,
                style: {
                    color: `var(--ink-muted)`,
                    whiteSpace: `normal`,
                    display: `block`,
                    lineHeight: 1.35
                },
                children: e.reason_label || `—`
            })
        }, {
            key: `notice`,
            label: n === `logs` ? `Notice` : `Notice Req.`,
            width: n === `logs` ? 105 : 135,
            sortable: !0,
            filterValue: e.notice,
            render: e => J(e.requested_notice_period == null ? `—` : `${e.requested_notice_period} Days`)
        }), r && s.push({
            key: `action_date`,
            label: `Action Date`,
            width: 120,
            sortable: !0,
            filterValue: e.action_date,
            render: e => J(v(e.action_date))
        }), n === `approvals` && i && s.push({
            key: `act`,
            label: ``,
            width: 95,
            pin: `right`,
            render: e => (0, R.jsx)(`button`, {
                className: `btn bp bsm`,
                onClick: t => {
                    t.stopPropagation(), i(e.uu)
                },
                children: `Review`
            })
        }), n === `logs` && (a || o) && s.push({
            key: `act`,
            label: ``,
            width: o ? 210 : 120,
            pin: `right`,
            render: e => (0, R.jsxs)(`span`, {
                style: {
                    display: `inline-flex`,
                    gap: 8,
                    whiteSpace: `nowrap`
                },
                children: [o && e.status === `approved` && !e.is_fnf_done && (0, R.jsx)(`button`, {
                    className: `btn bp bsm`,
                    onClick: t => {
                        t.stopPropagation(), o(e.uu)
                    },
                    children: `Complete F&F`
                }), a && e.can_force_reject && (0, R.jsx)(`button`, {
                    className: `btn bsm`,
                    style: {
                        background: `var(--danger)`,
                        color: `#fff`,
                        border: `none`
                    },
                    onClick: t => {
                        t.stopPropagation(), a(e.uu)
                    },
                    children: `Force Reject`
                })]
            })
        }), s
    }, [n, r, i, a, o, M, b, h]);
    return (0, R.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, R.jsx)(`div`, {
            className: `p2-card-title`,
            children: s
        }), I > 0 && (0, R.jsxs)(`div`, {
            className: `exi-stale-filter`,
            role: `status`,
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 10,
                margin: `0 0 10px`,
                padding: `8px 12px`,
                borderRadius: 8,
                fontSize: 12.5,
                background: `var(--warn-bg, rgba(240,180,41,.12))`,
                color: `var(--ink)`
            },
            children: [(0, R.jsxs)(`span`, {
                children: [I, ` filter `, I === 1 ? `value is` : `values are`, ` no longer available, so no rows can match `, I === 1 ? `it` : `them`, `.`]
            }), (0, R.jsx)(`button`, {
                className: `btn bs bxs`,
                onClick: () => w({ ...C,
                    conditions: [],
                    page: 0
                }),
                children: `Clear filters`
            })]
        }), (0, R.jsx)(re, {
            columns: z,
            data: le,
            rowKey: e => e.uu,
            ...b ? {
                dataMode: `server`,
                rowCount: m ? ? 0
            } : {
                dataMode: `client`
            },
            autoFilterOptions: ce,
            state: C,
            onStateChange: w,
            loading: t,
            searchable: !0,
            actions: (0, R.jsxs)(R.Fragment, {
                children: [(0, R.jsxs)(`button`, {
                    className: `btn bs bsm${O.length?` k2-bar-active`:``}`,
                    style: {
                        flexShrink: 0
                    },
                    onMouseDown: e => e.stopPropagation(),
                    onClick: e => {
                        let t = e.currentTarget.getBoundingClientRect();
                        j(e => e ? null : {
                            top: t.bottom + 6,
                            left: t.left
                        })
                    },
                    children: [`⨁ Filter`, O.length ? ` (${O.length})` : ``]
                }), A && (0, R.jsx)(te, {
                    anchor: A,
                    fields: N,
                    optionsFor: oe,
                    value: O,
                    onApply: e => {
                        b ? w({ ...C,
                            conditions: Rn(e, h, ae),
                            page: 0
                        }) : (ee(e), w({ ...C,
                            page: 0
                        })), j(null)
                    },
                    onClose: () => j(null)
                }), l && (0, R.jsx)(`button`, {
                    className: `btn bs bsm`,
                    onClick: L,
                    disabled: E.isPending,
                    title: de ? `Exports the rows currently shown by the filters and search on this table.` : F ? `Exports the FULL list — this view shows only the first page, so the filters cannot be applied to the export.` : `Exports the full ${l} sheet.`,
                    children: E.isPending ? `Preparing…` : `⭳ Download Export`
                })]
            }),
            searchPlaceholder: `Search employee, ID…`,
            onRowClick: i ? e => i(e.uu) : void 0,
            emptyState: c ? ? (n === `logs` ? `No records` : `No requests`)
        })]
    })
}

function Yn({
    variant: e = `admin`
} = {}) {
    return e === `manager` ? (0, R.jsx)(Xn, {}) : (0, R.jsx)(Zn, {})
}

function Xn() {
    let e = Un(),
        t = wt(`team`, {
            status: `pending`,
            pageSize: 1,
            filters: {
                display_status: [`pending`]
            }
        }),
        n = wt(`team`, {
            status: `pending`,
            pageSize: 1,
            filters: {
                display_status: [`submitted_to_hr`]
            }
        }),
        r = e => e.isError || e.isLoading || e.data ? .server_query !== !0 || e.data.total == null ? `—` : String(e.data.total),
        i = t => e.isError || e.isLoading || t == null ? `—` : String(t);
    return (0, R.jsxs)(`div`, {
        className: `p2-kpi`,
        children: [(0, R.jsxs)(`div`, {
            className: `p2-kpi-tile`,
            children: [(0, R.jsx)(`div`, {
                className: `p2-kpi-lbl`,
                children: `Awaiting your approval`
            }), (0, R.jsx)(`div`, {
                className: `p2-kpi-val v-amber`,
                children: r(t)
            }), (0, R.jsx)(`div`, {
                className: `p2-kpi-sub`,
                children: `awaiting your decision`
            })]
        }), (0, R.jsxs)(`div`, {
            className: `p2-kpi-tile`,
            children: [(0, R.jsx)(`div`, {
                className: `p2-kpi-lbl`,
                children: `Approved by you`
            }), (0, R.jsx)(`div`, {
                className: `p2-kpi-val`,
                children: r(n)
            }), (0, R.jsx)(`div`, {
                className: `p2-kpi-sub`,
                children: `with HR for acceptance`
            })]
        }), (0, R.jsxs)(`div`, {
            className: `p2-kpi-tile`,
            children: [(0, R.jsx)(`div`, {
                className: `p2-kpi-lbl`,
                children: `Team on notice period`
            }), (0, R.jsx)(`div`, {
                className: `p2-kpi-val`,
                children: i(e.data ? .on_notice_period)
            }), (0, R.jsx)(`div`, {
                className: `p2-kpi-sub`,
                children: `serving out`
            })]
        }), (0, R.jsxs)(`div`, {
            className: `p2-kpi-tile`,
            children: [(0, R.jsx)(`div`, {
                className: `p2-kpi-lbl`,
                children: `Team exits · 90d`
            }), (0, R.jsx)(`div`, {
                className: `p2-kpi-val`,
                children: i(e.data ? .exits_90d)
            }), (0, R.jsx)(`div`, {
                className: `p2-kpi-sub`,
                children: `accepted resignations`
            })]
        })]
    })
}

function Zn() {
    let {
        data: e,
        isError: t,
        isLoading: n
    } = Un(), r = e => t || n || e == null ? `—` : String(e);
    return (0, R.jsxs)(`div`, {
        className: `p2-kpi`,
        children: [(0, R.jsxs)(`div`, {
            className: `p2-kpi-tile`,
            children: [(0, R.jsx)(`div`, {
                className: `p2-kpi-lbl`,
                children: `Pending approvals`
            }), (0, R.jsx)(`div`, {
                className: `p2-kpi-val v-amber`,
                children: r(e ? .pending_approvals)
            }), (0, R.jsx)(`div`, {
                className: `p2-kpi-sub`,
                children: `awaiting HR`
            })]
        }), (0, R.jsxs)(`div`, {
            className: `p2-kpi-tile`,
            children: [(0, R.jsx)(`div`, {
                className: `p2-kpi-lbl`,
                children: `On notice period`
            }), (0, R.jsx)(`div`, {
                className: `p2-kpi-val`,
                children: r(e ? .on_notice_period)
            }), (0, R.jsx)(`div`, {
                className: `p2-kpi-sub`,
                children: `serving out`
            })]
        }), (0, R.jsxs)(`div`, {
            className: `p2-kpi-tile`,
            children: [(0, R.jsx)(`div`, {
                className: `p2-kpi-lbl`,
                children: `F&F pending`
            }), (0, R.jsx)(`div`, {
                className: `p2-kpi-val v-amber`,
                children: r(e ? .fnf_pending)
            }), (0, R.jsx)(`div`, {
                className: `p2-kpi-sub`,
                children: `settlement due`
            })]
        }), (0, R.jsxs)(`div`, {
            className: `p2-kpi-tile`,
            children: [(0, R.jsx)(`div`, {
                className: `p2-kpi-lbl`,
                children: `F&F ready`
            }), (0, R.jsx)(`div`, {
                className: `p2-kpi-val${e?.fnf_ready?` v-green`:``}`,
                children: r(e ? .fnf_ready)
            }), (0, R.jsx)(`div`, {
                className: `p2-kpi-sub`,
                children: `cleared, awaiting settlement`
            })]
        }), (0, R.jsxs)(`div`, {
            className: `p2-kpi-tile`,
            children: [(0, R.jsx)(`div`, {
                className: `p2-kpi-lbl`,
                children: `Clearance pending`
            }), (0, R.jsx)(`div`, {
                className: `p2-kpi-val${e?.clearance_pending?` v-amber`:``}`,
                children: r(e ? .clearance_pending)
            }), (0, R.jsx)(`div`, {
                className: `p2-kpi-sub`,
                children: `still blocked or not started`
            })]
        }), (0, R.jsxs)(`div`, {
            className: `p2-kpi-tile`,
            children: [(0, R.jsx)(`div`, {
                className: `p2-kpi-lbl`,
                children: `Clearance blocked`
            }), (0, R.jsx)(`div`, {
                className: `p2-kpi-val${e?.clearance_blocked?` v-red`:``}`,
                children: r(e ? .clearance_blocked)
            }), (0, R.jsx)(`div`, {
                className: `p2-kpi-sub`,
                children: `blocked with an overdue task`
            })]
        }), (0, R.jsxs)(`div`, {
            className: `p2-kpi-tile`,
            children: [(0, R.jsx)(`div`, {
                className: `p2-kpi-lbl`,
                children: `Overdue tasks`
            }), (0, R.jsx)(`div`, {
                className: `p2-kpi-val${e?.overdue_tasks?` v-amber`:``}`,
                children: r(e ? .overdue_tasks)
            }), (0, R.jsx)(`div`, {
                className: `p2-kpi-sub`,
                children: `tasks, not exits`
            })]
        }), (0, R.jsxs)(`div`, {
            className: `p2-kpi-tile`,
            children: [(0, R.jsx)(`div`, {
                className: `p2-kpi-lbl`,
                children: `Exits · 90d`
            }), (0, R.jsx)(`div`, {
                className: `p2-kpi-val`,
                children: r(e ? .exits_90d)
            }), (0, R.jsx)(`div`, {
                className: `p2-kpi-sub`,
                children: `resigned + terminated`
            })]
        })]
    })
}

function Qn(e) {
    return a({
        queryKey: [`exit`, `encashment`, e],
        queryFn: () => H(`/requests/${e}/encashment/`, Ne),
        enabled: !!e
    })
}

function $n(e) {
    let t = i();
    return o({
        mutationFn: t => U(`PUT`, `/requests/${e}/encashment/`, {
            rows: t
        }),
        onSuccess: () => t.invalidateQueries({
            queryKey: [`exit`, `encashment`, e]
        })
    })
}

function er(e) {
    return a({
        queryKey: [`exit`, `comments`, e],
        queryFn: () => H(`/requests/${e}/comments/`, He),
        staleTime: 3e4
    })
}

function tr(e) {
    let t = i();
    return o({
        mutationFn: t => U(`POST`, `/requests/${e}/comments/`, {
            body: t
        }),
        onSuccess: () => t.invalidateQueries({
            queryKey: [`exit`, `comments`, e]
        })
    })
}

function nr({
    uu: e,
    leaverUu: t,
    managerName: n,
    readOnly: r = !1
}) {
    let {
        toast: i
    } = p(), {
        data: a,
        isLoading: o
    } = $t(e), s = en(e), c = N(), [l, u] = (0, B.useState)(``), [d, f] = (0, B.useState)(null), [m, h] = (0, B.useState)(null), [g, v] = (0, B.useState)(``), [y, b] = (0, B.useState)(``), x = (c.data ? ? []).filter(e => e.uu && e.uu !== t), S = (n ? ? ``).trim().toLowerCase(), C = S ? x.filter(e => e.label.trim().toLowerCase() === S) : [], w = C.length === 1 ? C[0].uu : ``, T = d ? ? w;
    if (o || !a) return (0, R.jsx)(`div`, {
        className: `p2-card`,
        style: {
            marginTop: 14,
            textAlign: `center`,
            color: `var(--ink-muted)`
        },
        children: `Loading…`
    });

    function E() {
        if (!l.trim()) {
            i({
                title: `Say what is being handed over`,
                message: `A handover needs a topic.`,
                variant: `error`
            });
            return
        }
        s.mutate({
            action: `add`,
            topic: l.trim(),
            successor: T || void 0,
            notes: g.trim() || void 0,
            doc_url: y.trim() || void 0
        }, {
            onSuccess: () => {
                u(``), f(null), v(``), b(``)
            },
            onError: e => i({
                title: `Could not add the handover`,
                message: e instanceof Error ? e.message : `Please try again.`,
                variant: `error`
            })
        })
    }
    return (0, R.jsxs)(`div`, {
        className: `p2-card`,
        style: {
            marginTop: 14
        },
        children: [(0, R.jsxs)(`div`, {
            className: `p2-card-title`,
            children: [`Knowledge transfer`, (0, R.jsxs)(`span`, {
                style: {
                    marginLeft: `auto`,
                    fontSize: 12,
                    fontWeight: 700,
                    color: `var(--ink-subtle)`
                },
                children: [a.done, `/`, a.total]
            })]
        }), (0, R.jsx)(`div`, {
            className: `p2-tbl`,
            children: (0, R.jsx)(`div`, {
                className: `exi-tbl-scroll`,
                children: (0, R.jsxs)(`table`, {
                    children: [(0, R.jsx)(`thead`, {
                        children: (0, R.jsxs)(`tr`, {
                            children: [(0, R.jsx)(`th`, {
                                children: `What`
                            }), (0, R.jsx)(`th`, {
                                children: `Handed to`
                            }), (0, R.jsx)(`th`, {
                                children: `Notes`
                            }), (0, R.jsx)(`th`, {
                                children: `Doc`
                            }), (0, R.jsx)(`th`, {
                                children: `Status`
                            }), (0, R.jsx)(`th`, {
                                style: {
                                    textAlign: `right`
                                },
                                children: `Action`
                            })]
                        })
                    }), (0, R.jsxs)(`tbody`, {
                        children: [a.items.map(e => (0, R.jsxs)(`tr`, {
                            children: [(0, R.jsx)(`td`, {
                                children: e.topic
                            }), (0, R.jsx)(`td`, {
                                children: e.successor_name || `—`
                            }), (0, R.jsx)(`td`, {
                                style: {
                                    maxWidth: 240,
                                    whiteSpace: `pre-wrap`
                                },
                                children: e.notes || `—`
                            }), (0, R.jsx)(`td`, {
                                children: e.doc_url ? (0, R.jsx)(`a`, {
                                    href: e.doc_url,
                                    target: `_blank`,
                                    rel: `noopener noreferrer`,
                                    children: `Open`
                                }) : `—`
                            }), (0, R.jsx)(`td`, {
                                children: (0, R.jsx)(`span`, {
                                    className: `chip ${e.is_complete?`cp`:`cl`}`,
                                    children: e.is_complete ? `Done` : `Pending`
                                })
                            }), (0, R.jsx)(`td`, {
                                style: {
                                    whiteSpace: `nowrap`
                                },
                                children: (0, R.jsx)(`div`, {
                                    style: {
                                        display: `flex`,
                                        gap: 10,
                                        justifyContent: `flex-end`
                                    },
                                    children: !r && (0, R.jsxs)(R.Fragment, {
                                        children: [(0, R.jsx)(`button`, {
                                            className: `exi-link`,
                                            disabled: s.isPending,
                                            onClick: () => s.mutate({
                                                action: `mark`,
                                                item_uu: e.uu,
                                                done: !e.is_complete
                                            }, {
                                                onError: e => i({
                                                    title: `Could not update the handover`,
                                                    message: e instanceof Error ? e.message : `Please try again.`,
                                                    variant: `error`
                                                })
                                            }),
                                            children: e.is_complete ? `Undo` : `Mark done`
                                        }), (0, R.jsx)(`button`, {
                                            className: `exi-link`,
                                            disabled: s.isPending,
                                            "aria-label": `Remove ${e.topic}`,
                                            onClick: () => h({
                                                uu: e.uu,
                                                topic: e.topic
                                            }),
                                            children: `Remove`
                                        })]
                                    })
                                })
                            })]
                        }, e.uu)), a.items.length === 0 && (0, R.jsx)(`tr`, {
                            children: (0, R.jsx)(`td`, {
                                colSpan: 6,
                                style: {
                                    textAlign: `center`,
                                    color: `var(--ink-muted)`
                                },
                                children: r ? `No handovers were recorded.` : `Nothing recorded yet — add what this person owns so it does not leave with them.`
                            })
                        })]
                    })]
                })
            })
        }), !r && (0, R.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                marginTop: 12,
                flexWrap: `wrap`,
                alignItems: `center`
            },
            children: [(0, R.jsx)(`input`, {
                className: `exi-cell-sel`,
                "aria-label": `What is being handed over`,
                placeholder: `What (e.g. Billing cron)`,
                value: l,
                onChange: e => u(e.target.value),
                style: {
                    minWidth: 180
                }
            }), (0, R.jsxs)(`select`, {
                className: `exi-cell-sel`,
                "aria-label": `Handed to`,
                value: T,
                onChange: e => f(e.target.value),
                style: {
                    minWidth: 180
                },
                children: [(0, R.jsx)(`option`, {
                    value: ``,
                    children: c.isLoading ? `Loading people…` : `Handed to…`
                }), x.map(e => (0, R.jsxs)(`option`, {
                    value: e.uu,
                    children: [e.label, e.employee_number ? ` · ${e.employee_number}` : ``]
                }, e.uu))]
            }), (0, R.jsx)(`input`, {
                className: `exi-cell-sel`,
                "aria-label": `Handover notes`,
                placeholder: `Notes (optional)`,
                value: g,
                onChange: e => v(e.target.value),
                style: {
                    flex: 1,
                    minWidth: 160
                }
            }), (0, R.jsx)(`input`, {
                className: `exi-cell-sel`,
                "aria-label": `Handover document link`,
                placeholder: `https://… (optional)`,
                value: y,
                onChange: e => b(e.target.value),
                style: {
                    minWidth: 180
                }
            }), (0, R.jsx)(`button`, {
                className: `btn bp bsm`,
                onClick: E,
                disabled: s.isPending,
                children: `+ Add`
            })]
        }), (0, R.jsx)(_, {
            open: m !== null,
            onOpenChange: e => {
                e || h(null)
            },
            icon: `🗑️`,
            title: `Remove this handover?`,
            description: m ? `“${m.topic}” will be removed from the handover list.` : void 0,
            footer: (0, R.jsxs)(R.Fragment, {
                children: [(0, R.jsx)(`button`, {
                    className: `btn bs`,
                    onClick: () => h(null),
                    children: `Cancel`
                }), (0, R.jsx)(`button`, {
                    className: `btn bp`,
                    disabled: s.isPending,
                    onClick: () => {
                        let e = m;
                        h(null), e && s.mutate({
                            action: `remove`,
                            item_uu: e.uu
                        }, {
                            onError: e => i({
                                title: `Could not remove the handover`,
                                message: e instanceof Error ? e.message : `Please try again.`,
                                variant: `error`
                            })
                        })
                    },
                    children: `Remove`
                })]
            }),
            children: (0, R.jsx)(`div`, {})
        })]
    })
}
var rr = (e, t) => e.invalidateQueries({
    queryKey: [`exit`, `settlement-statement`, t]
});

function ir(e) {
    return a({
        queryKey: [`exit`, `settlement`, e],
        queryFn: () => H(`/requests/${e}/settlement/`, Xe),
        staleTime: 15e3
    })
}

function ar(e) {
    let t = i();
    return o({
        mutationFn: t => U(`POST`, `/requests/${e}/settlement/`, t ? .force_release_reason ? {
            force_release_reason: t.force_release_reason
        } : {}, Xe),
        onSuccess: n => {
            t.setQueryData([`exit`, `settlement`, e], n), rr(t, e), t.invalidateQueries({
                queryKey: [`exit`, `stats`]
            }), t.invalidateQueries({
                queryKey: [`exit`, `requests`]
            })
        }
    })
}

function or(e) {
    let t = i();
    return o({
        mutationFn: t => U(`PUT`, `/requests/${e}/settlement/`, t, Xe),
        onSuccess: n => {
            t.setQueryData([`exit`, `settlement`, e], n), rr(t, e)
        }
    })
}

function sr(e) {
    let t = i();
    return o({
        mutationFn: () => U(`DELETE`, `/requests/${e}/settlement/`, {}, Xe),
        onSuccess: n => {
            t.setQueryData([`exit`, `settlement`, e], n), rr(t, e)
        }
    })
}

function cr(e, t = !0) {
    return a({
        queryKey: [`exit`, `settlement-preview`, e],
        queryFn: () => H(`/requests/${e}/settlement/preview/`, at),
        staleTime: 15e3,
        enabled: t
    })
}

function Y({
    label: e,
    value: t,
    hint: n
}) {
    return (0, R.jsxs)(`div`, {
        style: {
            display: `flex`,
            alignItems: `baseline`,
            gap: 10,
            padding: `7px 0`,
            borderBottom: `1px solid var(--line,#eee)`
        },
        children: [(0, R.jsxs)(`div`, {
            style: {
                fontSize: 12.5
            },
            children: [e, n && (0, R.jsxs)(`span`, {
                style: {
                    color: `var(--ink-muted)`,
                    fontWeight: 400
                },
                children: [` · `, n]
            })]
        }), (0, R.jsx)(`div`, {
            style: {
                marginLeft: `auto`,
                fontSize: 13,
                fontWeight: 700,
                whiteSpace: `nowrap`
            },
            children: t
        })]
    })
}

function lr({
    uu: e
}) {
    let {
        data: t,
        isLoading: n,
        isError: r
    } = cr(e);
    if (n || r || !t) return null;
    let i = e => e === null ? `None` : e;
    return (0, R.jsxs)(`div`, {
        className: `p2-card`,
        style: {
            marginBottom: 14
        },
        children: [(0, R.jsx)(`div`, {
            className: `p2-card-title`,
            children: `What this settlement will include`
        }), !t.can_generate && t.blocked_reason && (0, R.jsxs)(`div`, {
            role: `status`,
            style: {
                fontSize: 12.5,
                padding: `8px 11px`,
                marginBottom: 12,
                borderLeft: `3px solid var(--warn,#b45309)`,
                background: `rgba(180,83,9,.07)`
            },
            children: [(0, R.jsx)(`b`, {
                children: `Cannot generate yet.`
            }), ` `, t.blocked_reason]
        }), (0, R.jsx)(Y, {
            label: `Leave encashment`,
            value: i(t.leave_encashment),
            hint: `added to earnings`
        }), (0, R.jsx)(Y, {
            label: `Asset dues outstanding`,
            value: i(t.asset_dues),
            hint: `recovered from earnings`
        }), t.notice_shortfall_days !== null && (0, R.jsx)(Y, {
            label: `Notice shortfall`,
            value: t.notice_shortfall_days ? `${t.notice_shortfall_days} day(s)` : `None`,
            hint: `${t.notice_period_contractual??`—`} required, ${t.notice_period_served??`—`} served`
        }), !!t.notice_shortfall_days && (0, R.jsx)(Y, {
            label: `Notice recovery`,
            value: t.notice_recovery ? ? `Not configured`,
            hint: t.notice_recovery ? `recovered from earnings` : `no active formula — nothing will be recovered`
        }), (0, R.jsx)(Y, {
            label: `Last working date`,
            value: t.last_working_date ? I(t.last_working_date) : `—`,
            hint: t.last_working_date && !t.last_working_date_is_approved ? `requested, not yet approved` : void 0
        }), t.service.display && (0, R.jsx)(Y, {
            label: `Length of service`,
            value: t.service.display,
            hint: t.service.gratuity_eligible === !0 ? `gratuity qualifying period met` : t.service.gratuity_eligible === !1 ? `below the gratuity qualifying period` : void 0
        }), (0, R.jsx)(`div`, {
            style: {
                fontSize: 11.5,
                color: `var(--ink-muted)`,
                marginTop: 12,
                lineHeight: 1.6
            },
            children: `Salary components are computed when you generate, not before: generating closes this employee's payroll, and that is what produces the final month's figures to read. Gratuity isn't part of this statement. Pay it through Payroll → Ad-hoc payments for the last month.`
        })]
    })
}

function ur(e) {
    return !(e instanceof V) || e.status !== 409 ? !1 : e.body ? .error ? .code === `GATE_OPEN`
}

function dr({
    uu: e,
    status: t,
    readOnly: n = !1
}) {
    let {
        toast: r
    } = p(), {
        data: i,
        isLoading: a,
        isError: o,
        error: s,
        refetch: c
    } = ir(e), l = ar(e), u = or(e), d = sr(e), [f, m] = (0, B.useState)(!1), [h, g] = (0, B.useState)(null), [_, v] = (0, B.useState)(!1), [y, b] = (0, B.useState)({
        earnings: {},
        deductions: {}
    });
    if (a) return (0, R.jsx)(`div`, {
        className: `p2-card`,
        style: {
            textAlign: `center`,
            color: `var(--ink-muted)`
        },
        children: `Loading…`
    });
    if (o) {
        let e = s ? .status === 403;
        return (0, R.jsxs)(`div`, {
            className: `p2-card`,
            style: {
                textAlign: `center`,
                color: `var(--ink-muted)`,
                padding: `28px 20px`
            },
            children: [(0, R.jsx)(`div`, {
                style: {
                    fontSize: 13.5,
                    fontWeight: 700,
                    marginBottom: 6
                },
                children: `Settlement not available`
            }), e ? (0, R.jsx)(`div`, {
                style: {
                    fontSize: 12.5
                },
                children: `Full & final figures are visible to exit admins only.`
            }) : (0, R.jsxs)(R.Fragment, {
                children: [(0, R.jsx)(`div`, {
                    style: {
                        fontSize: 12.5
                    },
                    children: `Couldn't load the settlement. Try again.`
                }), (0, R.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    style: {
                        marginTop: 10
                    },
                    onClick: () => void c ? .(),
                    children: `Retry`
                })]
            })]
        })
    }
    let x = t === `approved`,
        S = i ? .settlement ? ? null;

    function C(e) {
        m(!1), l.mutate(e ? {
            force_release_reason: e
        } : void 0, {
            onSuccess: () => r({
                title: `Settlement generated`,
                variant: `success`
            }),
            onError: t => {
                if (!e && ur(t)) {
                    g(t.message);
                    return
                }
                r({
                    title: `Could not generate the settlement`,
                    message: t instanceof Error ? t.message : `Please try again.`,
                    variant: `error`
                })
            }
        })
    }
    let w = (0, R.jsx)(mr, {
        message: h,
        onCancel: () => g(null),
        onConfirm: e => {
            g(null), C(e)
        }
    });

    function T() {
        S && (b({
            earnings: Object.fromEntries(S.earnings.map(e => [e.name, e.amount])),
            deductions: Object.fromEntries(S.deductions.map(e => [e.name, e.amount]))
        }), v(!0))
    }

    function E() {
        u.mutate(y, {
            onSuccess: () => {
                v(!1), r({
                    title: `Settlement adjusted`,
                    variant: `success`
                })
            },
            onError: e => r({
                title: `Could not save the adjustment`,
                message: e instanceof Error ? e.message : `Please try again.`,
                variant: `error`
            })
        })
    }

    function D() {
        d.mutate(void 0, {
            onSuccess: () => r({
                title: `Reverted to the computed figures`,
                variant: `success`
            }),
            onError: e => r({
                title: `Could not reset`,
                message: e instanceof Error ? e.message : `Please try again.`,
                variant: `error`
            })
        })
    }
    return !i ? .exists || !S ? (0, R.jsxs)(R.Fragment, {
        children: [(0, R.jsx)(lr, {
            uu: e
        }), (0, R.jsxs)(`div`, {
            className: `p2-card`,
            style: {
                textAlign: `center`,
                padding: `28px 20px`
            },
            children: [(0, R.jsx)(`div`, {
                style: {
                    fontSize: 13.5,
                    fontWeight: 700,
                    marginBottom: 6
                },
                children: n ? `No settlement was generated` : `No settlement yet`
            }), !n && (0, R.jsx)(`div`, {
                style: {
                    fontSize: 12.5,
                    color: `var(--ink-subtle)`,
                    marginBottom: 16
                },
                children: x ? `Generate the full & final statement from payroll, leave encashment and asset dues.` : `The exit has to be accepted before a full & final settlement can be generated.`
            }), !n && (0, R.jsx)(`button`, {
                className: `btn bp bsm`,
                disabled: !x || l.isPending,
                onClick: () => m(!0),
                children: l.isPending ? `Generating…` : `Generate settlement`
            })]
        }), (0, R.jsx)(pr, {
            open: f,
            onOpenChange: m,
            onConfirm: () => C()
        }), w]
    }) : (0, R.jsxs)(R.Fragment, {
        children: [(0, R.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, R.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [`Full & final settlement`, !S.is_system_generated && (0, R.jsx)(`span`, {
                    className: `chip cl`,
                    style: {
                        marginLeft: 10,
                        fontSize: 11
                    },
                    children: `Manually adjusted`
                }), (0, R.jsxs)(`span`, {
                    style: {
                        marginLeft: `auto`,
                        display: `flex`,
                        gap: 8
                    },
                    children: [!n && !_ && (0, R.jsx)(`button`, {
                        className: `btn bs bsm`,
                        onClick: T,
                        children: `Adjust`
                    }), !n && !_ && !S.is_system_generated && (0, R.jsx)(`button`, {
                        className: `btn bs bsm`,
                        disabled: d.isPending,
                        onClick: D,
                        children: d.isPending ? `Resetting…` : `Reset to computed`
                    }), !n && !_ && (0, R.jsx)(`button`, {
                        className: `btn bs bsm`,
                        disabled: l.isPending,
                        onClick: () => m(!0),
                        children: `Regenerate`
                    })]
                })]
            }), (0, R.jsxs)(`div`, {
                style: {
                    display: `grid`,
                    gridTemplateColumns: `repeat(auto-fit,minmax(260px,1fr))`,
                    gap: 14
                },
                children: [(0, R.jsx)(fr, {
                    title: `Earnings`,
                    lines: S.earnings,
                    total: S.total_earning,
                    editing: _,
                    draft: y.earnings,
                    onChange: (e, t) => b(n => ({ ...n,
                        earnings: { ...n.earnings,
                            [e]: t
                        }
                    }))
                }), (0, R.jsx)(fr, {
                    title: `Deductions`,
                    lines: S.deductions,
                    total: S.total_deduction,
                    editing: _,
                    draft: y.deductions,
                    onChange: (e, t) => b(n => ({ ...n,
                        deductions: { ...n.deductions,
                            [e]: t
                        }
                    }))
                })]
            }), _ && (0, R.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    justifyContent: `flex-end`,
                    marginTop: 14
                },
                children: [(0, R.jsx)(`button`, {
                    className: `btn bs bsm`,
                    onClick: () => v(!1),
                    children: `Cancel`
                }), (0, R.jsx)(`button`, {
                    className: `btn bp bsm`,
                    disabled: u.isPending,
                    onClick: E,
                    children: u.isPending ? `Saving…` : `Save adjustment`
                })]
            }), !n && (0, R.jsx)(`div`, {
                className: `exi-hint`,
                style: {
                    marginTop: 12
                },
                children: `An adjustment is stored separately from the computed figures, so Reset always brings the original calculation back.`
            })]
        }), (0, R.jsx)(pr, {
            open: f,
            onOpenChange: m,
            onConfirm: () => C()
        }), w]
    })
}

function fr({
    title: e,
    lines: t,
    total: n,
    editing: r,
    draft: i,
    onChange: a
}) {
    return (0, R.jsxs)(`div`, {
        className: `p2-card`,
        style: {
            marginBottom: 0
        },
        children: [(0, R.jsx)(`div`, {
            className: `p2-card-title`,
            style: {
                fontSize: 12.5
            },
            children: e
        }), (0, R.jsx)(`div`, {
            className: `p2-tbl`,
            children: (0, R.jsx)(`div`, {
                className: `exi-tbl-scroll`,
                children: (0, R.jsxs)(`table`, {
                    children: [(0, R.jsx)(`thead`, {
                        children: (0, R.jsxs)(`tr`, {
                            children: [(0, R.jsx)(`th`, {
                                children: `Component`
                            }), (0, R.jsx)(`th`, {
                                style: {
                                    textAlign: `right`
                                },
                                children: `Amount`
                            })]
                        })
                    }), (0, R.jsxs)(`tbody`, {
                        children: [t.map(t => (0, R.jsxs)(`tr`, {
                            children: [(0, R.jsx)(`td`, {
                                children: t.name
                            }), (0, R.jsx)(`td`, {
                                style: {
                                    textAlign: `right`
                                },
                                children: r ? (0, R.jsx)(`input`, {
                                    className: `exi-cell-in`,
                                    "aria-label": `${e} — ${t.name}`,
                                    value: i[t.name] ? ? t.amount,
                                    onChange: e => a(t.name, e.target.value),
                                    style: {
                                        width: 110,
                                        textAlign: `right`
                                    }
                                }) : t.amount
                            })]
                        }, t.name)), t.length === 0 && (0, R.jsx)(`tr`, {
                            children: (0, R.jsx)(`td`, {
                                colSpan: 2,
                                style: {
                                    textAlign: `center`,
                                    color: `var(--ink-muted)`
                                },
                                children: `Nothing recorded.`
                            })
                        })]
                    }), (0, R.jsx)(`tfoot`, {
                        children: (0, R.jsxs)(`tr`, {
                            children: [(0, R.jsx)(`th`, {
                                children: `Total`
                            }), (0, R.jsx)(`th`, {
                                style: {
                                    textAlign: `right`
                                },
                                children: n ? ? `—`
                            })]
                        })
                    })]
                })
            })
        })]
    })
}

function pr({
    open: e,
    onOpenChange: t,
    onConfirm: n
}) {
    return (0, R.jsx)(_, {
        open: e,
        onOpenChange: t,
        icon: `⚠️`,
        title: `Generate the full & final settlement?`,
        children: (0, R.jsxs)(`div`, {
            style: {
                textAlign: `center`,
                padding: `8px 6px`
            },
            children: [(0, R.jsxs)(`div`, {
                style: {
                    fontSize: 13.5,
                    lineHeight: 1.55
                },
                children: [`This computes the settlement from payroll, leave encashment and asset dues — and `, (0, R.jsx)(`b`, {
                    children: `terminates the employee and closes their payroll`
                }), `.`, (0, R.jsx)(`br`, {}), `It cannot be undone from this screen.`]
            }), (0, R.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    justifyContent: `center`,
                    marginTop: 16
                },
                children: [(0, R.jsx)(`button`, {
                    className: `btn bs`,
                    onClick: () => t(!1),
                    children: `Cancel`
                }), (0, R.jsx)(`button`, {
                    className: `btn bp`,
                    onClick: n,
                    children: `Generate & terminate`
                })]
            })]
        })
    })
}

function mr({
    message: e,
    onCancel: t,
    onConfirm: n
}) {
    let [r, i] = (0, B.useState)(``), a = r.trim().length, o = a >= 20, s = () => {
        i(``), t()
    };
    return (0, R.jsx)(_, {
        open: e !== null,
        onOpenChange: e => {
            e || s()
        },
        icon: `⚠️`,
        title: `Clearance is not complete`,
        children: (0, R.jsxs)(`div`, {
            style: {
                padding: `8px 6px`
            },
            children: [(0, R.jsx)(`div`, {
                style: {
                    fontSize: 13.5,
                    lineHeight: 1.55
                },
                children: e
            }), (0, R.jsx)(`label`, {
                htmlFor: `exi-force-reason`,
                style: {
                    display: `block`,
                    fontSize: 12.5,
                    fontWeight: 700,
                    margin: `14px 0 6px`
                },
                children: `Reason for releasing without full clearance`
            }), (0, R.jsx)(`textarea`, {
                id: `exi-force-reason`,
                rows: 3,
                value: r,
                onChange: e => i(e.target.value),
                style: {
                    width: `100%`,
                    resize: `vertical`
                }
            }), (0, R.jsxs)(`div`, {
                className: `exi-hint`,
                style: {
                    marginTop: 4
                },
                children: [a, `/`, 20, ` characters minimum`]
            }), (0, R.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    justifyContent: `flex-end`,
                    marginTop: 16
                },
                children: [(0, R.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs`,
                    onClick: s,
                    children: `Cancel`
                }), (0, R.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp`,
                    disabled: !o,
                    onClick: () => {
                        let e = r.trim();
                        i(``), n(e)
                    },
                    children: `Release anyway & generate`
                })]
            })]
        })
    })
}
var hr = {
    reporting_manager: `Reporting Manager`,
    department_head: `Department Head`,
    hr_admin: `HR Admin`,
    ceo: `CEO`,
    cfo: `CFO`,
    named_person: `Named person`
};

function gr(e) {
    if (!e) return ``;
    let t = new Date(e);
    return Number.isNaN(t.getTime()) ? `` : t.toLocaleDateString(void 0, {
        day: `numeric`,
        month: `short`
    })
}

function _r({
    route: e
}) {
    if (!e ? .routed || e.steps.length === 0) return null;
    let t = e.steps.findIndex(e => e.status === `pending`);
    return (0, R.jsxs)(`section`, {
        "aria-label": `Approval route`,
        style: {
            border: `1px solid var(--line,#e4e4e7)`,
            borderRadius: 10,
            padding: `14px 16px`,
            marginBottom: 14
        },
        children: [(0, R.jsx)(`div`, {
            style: {
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: `.05em`,
                textTransform: `uppercase`,
                color: `var(--ink-muted,#71717a)`,
                marginBottom: 10
            },
            children: `Approval route`
        }), (0, R.jsx)(`ol`, {
            style: {
                listStyle: `none`,
                margin: 0,
                padding: 0,
                display: `grid`,
                gap: 8
            },
            children: e.steps.map((e, n) => {
                let r = e.status === `pending`,
                    i = n === t,
                    a = e.status === `approved`,
                    o = e.status === `rejected`;
                return (0, R.jsxs)(`li`, {
                    style: {
                        display: `flex`,
                        alignItems: `flex-start`,
                        gap: 10,
                        opacity: r && !i ? .5 : 1
                    },
                    children: [(0, R.jsx)(`span`, {
                        "aria-hidden": `true`,
                        style: {
                            flexShrink: 0,
                            width: 20,
                            height: 20,
                            borderRadius: `50%`,
                            display: `grid`,
                            placeItems: `center`,
                            fontSize: 11,
                            fontWeight: 700,
                            background: a ? `rgba(21,128,61,.12)` : o ? `rgba(185,28,28,.12)` : i ? `rgba(180,83,9,.14)` : `var(--surface-2,#f4f4f5)`,
                            color: a ? `var(--good,#15803d)` : o ? `var(--bad,#b91c1c)` : i ? `var(--warn,#b45309)` : `var(--ink-muted,#71717a)`
                        },
                        children: a ? `✓` : o ? `✕` : n + 1
                    }), (0, R.jsxs)(`div`, {
                        style: {
                            minWidth: 0
                        },
                        children: [(0, R.jsxs)(`div`, {
                            style: {
                                fontSize: 13,
                                fontWeight: i ? 700 : 500
                            },
                            children: [hr[e.approver_role ? ? ``] ? ? e.approver_role ? ? `Approver`, e.approver ? ` · ${e.approver}` : ``, !e.approver && ` · any admin`]
                        }), (0, R.jsxs)(`div`, {
                            style: {
                                fontSize: 11.5,
                                color: `var(--ink-muted,#71717a)`
                            },
                            children: [a && `Approved${e.acted_by?` by ${e.acted_by}`:``}${e.acted_at?` · ${gr(e.acted_at)}`:``}`, o && `Rejected${e.acted_by?` by ${e.acted_by}`:``}`, i && `Waiting on this step`, r && !i && `Not started`, e.sla_hours ? ` · SLA ${e.sla_hours}h` : ``]
                        })]
                    })]
                }, e.uu || n)
            })
        }), (0, R.jsx)(`p`, {
            style: {
                fontSize: 11.5,
                color: `var(--ink-muted,#71717a)`,
                margin: `10px 0 0`,
                lineHeight: 1.55
            },
            children: `Fixed for this exit when it entered approval, so editing the chain later will not re-route it. An SLA is recorded per step; nothing escalates on it automatically.`
        })]
    })
}

function vr(e) {
    return a({
        queryKey: [`exit`, `documents`, e],
        queryFn: () => H(`/requests/${e}/documents/`, ke),
        enabled: !!e
    })
}

function yr(e) {
    let t = i();
    return o({
        mutationFn: t => U(`POST`, `/requests/${e}/documents/${t}/release/`, {}, Oe),
        onSuccess: () => {
            t.invalidateQueries({
                queryKey: [`exit`, `documents`, e]
            })
        }
    })
}

function br({
    status: e
}) {
    let t = {
            released: {
                bg: `rgba(21,128,61,.12)`,
                fg: `var(--good,#15803d)`,
                label: `Released`
            },
            draft: {
                bg: `rgba(180,83,9,.14)`,
                fg: `var(--warn,#b45309)`,
                label: `Draft`
            },
            locked: {
                bg: `var(--surface-2,#f4f4f5)`,
                fg: `var(--ink-muted,#71717a)`,
                label: `Locked`
            }
        },
        n = t[e] ? ? t.draft;
    return (0, R.jsxs)(`span`, {
        style: {
            display: `inline-flex`,
            alignItems: `center`,
            gap: 6,
            fontSize: 12,
            fontWeight: 700,
            padding: `3px 10px`,
            borderRadius: 999,
            background: n.bg,
            color: n.fg
        },
        children: [(0, R.jsx)(`span`, {
            "aria-hidden": `true`,
            style: {
                width: 6,
                height: 6,
                borderRadius: `50%`,
                background: `currentColor`
            }
        }), n.label]
    })
}

function xr({
    uu: e,
    role: t,
    readOnly: n = !1
}) {
    let {
        toast: r
    } = p(), {
        fmtDate: i
    } = ne(), {
        data: a,
        isLoading: o,
        isError: s
    } = vr(e), c = yr(e), l = At();
    if (o) return (0, R.jsx)(`div`, {
        className: `p2-card`,
        style: {
            textAlign: `center`,
            color: `var(--ink-muted)`
        },
        children: `Loading documents…`
    });
    if (s || !a) return (0, R.jsx)(`div`, {
        className: `p2-card`,
        style: {
            textAlign: `center`,
            color: `var(--ink-muted)`,
            padding: `24px 20px`
        },
        children: `Could not load documents. Please try again.`
    });
    let u = t === `admin`;
    return a.documents.length ? (0, R.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, R.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `baseline`,
                gap: 12,
                marginBottom: 12,
                flexWrap: `wrap`
            },
            children: [(0, R.jsx)(`div`, {
                className: `p2-card-title`,
                style: {
                    margin: 0,
                    flex: 1
                },
                children: `Letters & documents`
            }), !a.employee_view && (0, R.jsx)(`div`, {
                style: {
                    fontSize: 11.5,
                    color: `var(--ink-muted)`
                },
                children: `built-in defaults, editable in Settings → Exit Documents`
            })]
        }), (0, R.jsx)(`div`, {
            style: {
                overflowX: `auto`
            },
            children: (0, R.jsxs)(`table`, {
                style: {
                    width: `100%`,
                    borderCollapse: `collapse`,
                    fontSize: 13.5,
                    minWidth: 620
                },
                children: [(0, R.jsx)(`thead`, {
                    children: (0, R.jsx)(`tr`, {
                        children: [`Document`, `Status`, `Released on`, ``].map((e, t) => (0, R.jsx)(`th`, {
                            scope: `col`,
                            style: {
                                textAlign: t === 3 ? `right` : `left`,
                                padding: `8px 10px`,
                                fontSize: 11,
                                letterSpacing: `.05em`,
                                textTransform: `uppercase`,
                                color: `var(--ink-muted,#71717a)`,
                                fontWeight: 700,
                                borderBottom: `1px solid var(--line,#e4e4e7)`,
                                whiteSpace: `nowrap`
                            },
                            children: e
                        }, e || t))
                    })
                }), (0, R.jsx)(`tbody`, {
                    children: a.documents.map(t => (0, R.jsxs)(`tr`, {
                        children: [(0, R.jsxs)(`td`, {
                            style: {
                                padding: `11px 10px`,
                                borderBottom: `1px solid var(--line-2,#f1f1f3)`
                            },
                            children: [(0, R.jsx)(`span`, {
                                style: {
                                    fontWeight: 600
                                },
                                children: t.label
                            }), t.released_by && (0, R.jsxs)(`span`, {
                                style: {
                                    display: `block`,
                                    fontSize: 11.5,
                                    color: `var(--ink-muted)`
                                },
                                children: [`by `, t.released_by]
                            }), t.lock_reason && (0, R.jsx)(`span`, {
                                style: {
                                    display: `block`,
                                    fontSize: 11.5,
                                    color: `var(--ink-muted)`
                                },
                                children: t.lock_reason
                            })]
                        }), (0, R.jsx)(`td`, {
                            style: {
                                padding: `11px 10px`,
                                borderBottom: `1px solid var(--line-2,#f1f1f3)`
                            },
                            children: (0, R.jsx)(br, {
                                status: t.status
                            })
                        }), (0, R.jsx)(`td`, {
                            style: {
                                padding: `11px 10px`,
                                borderBottom: `1px solid var(--line-2,#f1f1f3)`,
                                fontVariantNumeric: `tabular-nums`,
                                color: t.released_on ? void 0 : `var(--ink-muted)`
                            },
                            children: t.released_on ? i(t.released_on) : `—`
                        }), (0, R.jsx)(`td`, {
                            style: {
                                padding: `11px 10px`,
                                borderBottom: `1px solid var(--line-2,#f1f1f3)`,
                                textAlign: `right`,
                                whiteSpace: `nowrap`
                            },
                            children: (0, R.jsxs)(`div`, {
                                style: {
                                    display: `inline-flex`,
                                    gap: 8,
                                    alignItems: `center`
                                },
                                children: [t.can_preview && (0, R.jsx)(`button`, {
                                    type: `button`,
                                    className: `exi-link`,
                                    "aria-label": `Preview the ${t.label}`,
                                    onClick: () => l.mutate({
                                        uu: e,
                                        fallbackName: `${t.kind}.pdf`,
                                        kind: t.kind,
                                        inline: !0
                                    }, {
                                        onError: e => r({
                                            title: `Could not open the ${t.label}`,
                                            message: e instanceof Error ? e.message : `Please try again.`,
                                            variant: `error`
                                        })
                                    }),
                                    children: `Preview`
                                }), t.status === `released` && (0, R.jsx)(`button`, {
                                    type: `button`,
                                    className: `exi-link`,
                                    "aria-label": `Download the ${t.label}`,
                                    onClick: () => l.mutate({
                                        uu: e,
                                        fallbackName: `${t.kind}.pdf`,
                                        kind: t.kind
                                    }, {
                                        onError: e => r({
                                            title: `Could not download the ${t.label}`,
                                            message: e instanceof Error ? e.message : `Please try again.`,
                                            variant: `error`
                                        })
                                    }),
                                    children: `↓ Download`
                                }), u && !n && t.can_release && (0, R.jsx)(`button`, {
                                    type: `button`,
                                    className: `btn bp bsm`,
                                    disabled: c.isPending,
                                    "aria-label": `Release the ${t.label}`,
                                    onClick: () => c.mutate(t.kind, {
                                        onSuccess: () => r({
                                            title: `${t.label} released`,
                                            message: `It is now visible on the employee’s exit page.`,
                                            variant: `success`
                                        }),
                                        onError: e => r({
                                            title: `Could not release the ${t.label}`,
                                            message: e instanceof Error ? e.message : `Please try again.`,
                                            variant: `error`
                                        })
                                    }),
                                    children: `Release`
                                }), !t.can_preview && !t.can_release && t.status === `locked` && (0, R.jsx)(`span`, {
                                    style: {
                                        fontSize: 12,
                                        color: `var(--ink-muted)`
                                    },
                                    children: `Unlocks when departments clear`
                                })]
                            })
                        })]
                    }, t.kind))
                })]
            })
        }), !a.employee_view && (0, R.jsx)(`p`, {
            style: {
                fontSize: 11.5,
                color: `var(--ink-muted)`,
                margin: `12px 0 0`,
                lineHeight: 1.6
            },
            children: `Releasing records who released it and when, and makes the document visible on the employee’s own exit page. It does not email anything — send it yourself if the employee needs it by mail.`
        })]
    }) : (0, R.jsxs)(`div`, {
        className: `p2-card`,
        style: {
            textAlign: `center`,
            color: `var(--ink-muted)`,
            padding: `26px 20px`
        },
        children: [(0, R.jsx)(`div`, {
            style: {
                fontSize: 13.5,
                fontWeight: 700,
                marginBottom: 6
            },
            children: a.employee_view ? `No documents released yet` : `No exit letters are switched on`
        }), (0, R.jsx)(`div`, {
            style: {
                fontSize: 12.5
            },
            children: a.employee_view ? `Your exit documents will appear here once HR releases them.` : `Relieving, experience, service and no-dues letters use built-in defaults unless turned off. Switch them on or edit the wording in Settings → Exit Documents.`
        })]
    })
}

function Sr(e) {
    return a({
        queryKey: [`exit`, `classification`, e],
        queryFn: () => H(`/requests/${e}/classification/`, Ie),
        staleTime: 15e3
    })
}

function Cr(e) {
    let t = i();
    return o({
        mutationFn: t => U(`POST`, `/requests/${e}/classification/`, t, Ie),
        onSuccess: n => {
            t.setQueryData([`exit`, `classification`, e], n), t.invalidateQueries({
                queryKey: [`exit`, `analytics`]
            })
        }
    })
}

function wr({
    uu: e,
    settled: t = !1,
    readOnly: n = !1,
    rehireEditable: r = !0
}) {
    let {
        toast: i
    } = p(), {
        data: a,
        isLoading: o,
        isError: s
    } = Sr(e), c = Cr(e), [l, u] = (0, B.useState)(``);
    if (o) return (0, R.jsx)(`div`, {
        className: `p2-card`,
        style: {
            marginTop: 14,
            textAlign: `center`,
            color: `var(--ink-muted)`
        },
        children: `Loading classification…`
    });
    if (s || !a) return (0, R.jsx)(`div`, {
        className: `p2-card`,
        style: {
            marginTop: 14,
            textAlign: `center`,
            color: `var(--danger)`
        },
        children: `Could not load the exit classification.`
    });
    let d = a.exit_type === `involuntary`;

    function f(e, t) {
        c.mutate({
            [e]: t || null
        }, {
            onError: e => i({
                title: `Could not save the classification`,
                message: e instanceof Error ? e.message : `Please try again.`,
                variant: `error`
            })
        })
    }
    let m = a.rehire_eligible === !0 ? `yes` : a.rehire_eligible === !1 ? `no` : ``,
        h = t || n;

    function g(e) {
        u(``), c.mutate({
            rehire_eligible: e === `yes` ? !0 : e === `no` ? !1 : null
        }, {
            onError: e => {
                let t = e instanceof Error && e.message ? e.message : `Please try again.`;
                u(t), i({
                    title: `Could not save rehire eligibility`,
                    message: t,
                    variant: `error`
                })
            }
        })
    }
    let _ = ({
        label: e,
        hint: t,
        field: r,
        value: i,
        opts: a
    }) => (0, R.jsxs)(`div`, {
        className: `p2-set-row`,
        children: [(0, R.jsxs)(`div`, {
            className: `p2-set-lbl`,
            children: [e, (0, R.jsx)(`span`, {
                className: `p2-set-hint`,
                children: t
            })]
        }), (0, R.jsxs)(`select`, {
            className: `p2-cfg-input`,
            value: i,
            "aria-label": e,
            disabled: c.isPending || n,
            onChange: e => f(r, e.target.value),
            children: [(0, R.jsx)(`option`, {
                value: ``,
                children: `Not classified`
            }), a.filter(e => e.value !== `unset`).map(e => (0, R.jsx)(`option`, {
                value: e.value,
                children: e.label
            }, e.value))]
        })]
    });
    return (0, R.jsxs)(`div`, {
        className: `p2-card`,
        style: {
            marginTop: 14
        },
        children: [(0, R.jsxs)(`div`, {
            className: `p2-card-title`,
            children: [`Exit classification`, (0, R.jsx)(`span`, {
                className: `chip ${a.is_complete?`cp`:`cl`}`,
                style: {
                    marginLeft: `auto`,
                    fontSize: 11
                },
                children: a.is_complete ? `Classified` : `Incomplete`
            })]
        }), (0, R.jsx)(`div`, {
            style: {
                fontSize: 12.5,
                color: `var(--ink-subtle)`,
                marginBottom: 12
            },
            children: `Your conclusion, not the reason the employee gave. Attrition reporting reads this, and it is never shown to the employee.`
        }), (0, R.jsx)(_, {
            label: `Exit type`,
            hint: `how this exit came about`,
            field: `exit_type`,
            value: a.exit_type ? ? ``,
            opts: a.options.exit_type
        }), (0, R.jsx)(_, {
            label: `Regrettable`,
            hint: `would we have kept them`,
            field: `regrettable`,
            value: a.regrettable === `unset` ? `` : a.regrettable,
            opts: d ? a.options.regrettable.filter(e => e.value !== `regrettable`) : a.options.regrettable
        }), (0, R.jsx)(_, {
            label: `Reason category`,
            hint: `the analytics dimension`,
            field: `reason_category`,
            value: a.reason_category ? ? ``,
            opts: a.options.reason_category
        }), r ? (0, R.jsxs)(`div`, {
            className: `p2-set-row`,
            children: [(0, R.jsxs)(`div`, {
                className: `p2-set-lbl`,
                children: [`Eligible for rehire`, (0, R.jsx)(`span`, {
                    className: `p2-set-hint`,
                    children: t ? `Locked: F&F is settled.` : `can this person be rehired? You can change this until F&F is settled`
                })]
            }), (0, R.jsxs)(`select`, {
                className: `p2-cfg-input`,
                "aria-label": `Eligible for rehire`,
                value: m,
                disabled: c.isPending || h,
                onChange: e => g(e.target.value),
                children: [(0, R.jsx)(`option`, {
                    value: ``,
                    children: `Not assessed`
                }), (0, R.jsx)(`option`, {
                    value: `yes`,
                    children: `Yes`
                }), (0, R.jsx)(`option`, {
                    value: `no`,
                    children: `No`
                })]
            })]
        }) : !a.is_complete && a.rehire_eligible === null && (0, R.jsx)(`div`, {
            className: `exi-hint`,
            style: {
                marginTop: 10
            },
            children: `Rehire eligibility is the third dimension and is recorded on the approval above — this stays Incomplete until it is answered.`
        }), r && l && (0, R.jsx)(`div`, {
            role: `alert`,
            style: {
                fontSize: 12.5,
                color: `var(--danger)`,
                marginTop: 6
            },
            children: l
        }), a.classified_at && (0, R.jsxs)(`div`, {
            style: {
                fontSize: 11.5,
                color: `var(--ink-muted)`,
                marginTop: 10
            },
            children: [`Last updated `, a.classified_at, a.classified_by ? ` · ${a.classified_by}` : ``]
        })]
    })
}

function Tr() {
    return a({
        queryKey: [`exit`, `checklist-templates`],
        queryFn: () => H(`/settings/checklist-templates/`, Be),
        staleTime: 3e4
    })
}

function Er() {
    let e = i();
    return o({
        mutationFn: e => U(`POST`, `/settings/checklist-templates/`, e, Be),
        onSuccess: t => e.setQueryData([`exit`, `checklist-templates`], t)
    })
}

function Dr(e) {
    return a({
        queryKey: [`exit`, `checklist`, e],
        queryFn: () => H(`/requests/${e}/checklist/`, Ve),
        staleTime: 15e3
    })
}

function Or(e) {
    let t = i();
    return o({
        mutationFn: ({
            taskUu: t,
            done: n
        }) => U(`POST`, `/requests/${e}/checklist/`, {
            action: `mark`,
            task_uu: t,
            done: n
        }, Ve),
        onSuccess: n => {
            t.setQueryData([`exit`, `checklist`, e], n), t.invalidateQueries({
                queryKey: [`exit`, `stats`]
            })
        }
    })
}

function kr({
    uu: e,
    readOnly: t = !1
}) {
    let {
        toast: n
    } = p(), {
        data: r,
        isLoading: i,
        isError: a,
        refetch: o
    } = Dr(e), s = Or(e);
    return i ? (0, R.jsx)(`div`, {
        className: `p2-card`,
        style: {
            marginTop: 14,
            textAlign: `center`,
            color: `var(--ink-muted)`
        },
        children: `Loading checklist…`
    }) : a || !r ? (0, R.jsxs)(`div`, {
        className: `p2-card`,
        style: {
            marginTop: 14,
            textAlign: `center`,
            color: `var(--danger)`
        },
        children: [(0, R.jsx)(`div`, {
            children: `Couldn't load the exit checklist.`
        }), (0, R.jsx)(`button`, {
            type: `button`,
            className: `btn bs bsm`,
            style: {
                marginTop: 8
            },
            onClick: () => void o ? .(),
            children: `Retry`
        })]
    }) : r.items.length ? (0, R.jsxs)(`div`, {
        className: `p2-card`,
        style: {
            marginTop: 14
        },
        children: [(0, R.jsxs)(`div`, {
            className: `p2-card-title`,
            children: [`Exit checklist`, (0, R.jsxs)(`span`, {
                style: {
                    marginLeft: `auto`,
                    display: `flex`,
                    gap: 8,
                    alignItems: `center`
                },
                children: [r.overdue > 0 && (0, R.jsxs)(`span`, {
                    className: `chip ca`,
                    style: {
                        fontSize: 11
                    },
                    children: [r.overdue, ` overdue`]
                }), (0, R.jsxs)(`span`, {
                    style: {
                        fontSize: 12,
                        fontWeight: 700,
                        color: `var(--ink-subtle)`
                    },
                    children: [r.done, `/`, r.total]
                })]
            })]
        }), r.blocking_open > 0 && (0, R.jsxs)(`div`, {
            style: {
                fontSize: 12.5,
                padding: `8px 11px`,
                marginBottom: 12,
                borderLeft: `3px solid var(--warn,#b45309)`,
                background: `rgba(180,83,9,.07)`
            },
            children: [(0, R.jsxs)(`b`, {
                children: [r.blocking_open, ` blocking task(s) open.`]
            }), ` The full & final settlement cannot be generated until these are done.`]
        }), (0, R.jsx)(`div`, {
            className: `p2-tbl`,
            children: (0, R.jsx)(`div`, {
                className: `exi-tbl-scroll`,
                children: (0, R.jsxs)(`table`, {
                    children: [(0, R.jsx)(`thead`, {
                        children: (0, R.jsxs)(`tr`, {
                            children: [(0, R.jsx)(`th`, {
                                children: `Task`
                            }), (0, R.jsx)(`th`, {
                                children: `Owner`
                            }), (0, R.jsx)(`th`, {
                                children: `Due`
                            }), (0, R.jsx)(`th`, {
                                children: `Type`
                            }), (0, R.jsx)(`th`, {
                                children: `Status`
                            }), (0, R.jsx)(`th`, {
                                style: {
                                    textAlign: `right`
                                },
                                children: `Action`
                            })]
                        })
                    }), (0, R.jsx)(`tbody`, {
                        children: r.items.map(e => (0, R.jsxs)(`tr`, {
                            children: [(0, R.jsx)(`td`, {
                                style: {
                                    fontWeight: e.is_blocking ? 700 : 400
                                },
                                children: e.title
                            }), (0, R.jsx)(`td`, {
                                children: e.department || `—`
                            }), (0, R.jsxs)(`td`, {
                                style: e.is_overdue ? {
                                    color: `var(--danger)`,
                                    fontWeight: 700
                                } : void 0,
                                children: [I(e.due_date), e.is_overdue ? ` · overdue` : ``]
                            }), (0, R.jsx)(`td`, {
                                children: (0, R.jsx)(`span`, {
                                    className: `chip ${e.is_blocking?`ca`:`ci`}`,
                                    style: {
                                        fontSize: 11
                                    },
                                    children: e.is_blocking ? `Blocking` : `Reminder`
                                })
                            }), (0, R.jsx)(`td`, {
                                children: (0, R.jsx)(`span`, {
                                    className: `chip ${e.is_done?`cp`:`cl`}`,
                                    children: e.is_done ? `Done` : `Open`
                                })
                            }), (0, R.jsx)(`td`, {
                                style: {
                                    whiteSpace: `nowrap`,
                                    textAlign: `right`
                                },
                                children: !t && (0, R.jsx)(`button`, {
                                    type: `button`,
                                    className: `exi-link`,
                                    disabled: s.isPending,
                                    "aria-label": `${e.is_done?`Reopen`:`Mark done`}: ${e.title}`,
                                    onClick: () => s.mutate({
                                        taskUu: e.uu,
                                        done: !e.is_done
                                    }, {
                                        onError: e => n({
                                            title: `Could not update the task`,
                                            message: e instanceof Error ? e.message : `Please try again.`,
                                            variant: `error`
                                        })
                                    }),
                                    children: e.is_done ? `Reopen` : `Mark done`
                                })
                            })]
                        }, e.uu))
                    })]
                })
            })
        })]
    }) : (0, R.jsxs)(`div`, {
        className: `p2-card`,
        style: {
            marginTop: 14
        },
        children: [(0, R.jsx)(`div`, {
            className: `p2-card-title`,
            children: `Exit checklist`
        }), (0, R.jsx)(`div`, {
            style: {
                textAlign: `center`,
                color: `var(--ink-muted)`,
                fontSize: 12.5
            },
            children: `No checklist for this exit. Create one in Settings → Checklist Templates; it applies to exits opened after that.`
        })]
    })
}

function Ar() {
    return a({
        queryKey: [`exit`, `encashment-formula`],
        queryFn: () => H(`/settings/encashment-formula/`, pt),
        staleTime: 6e4
    })
}

function jr() {
    let e = i();
    return o({
        mutationFn: e => U(`PUT`, `/settings/encashment-formula/`, e, pt),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [`exit`, `encashment-formula`]
            }), e.invalidateQueries({
                queryKey: [`exit`, `encashment`]
            })
        }
    })
}
var Mr = /^\((Basic|CTC)\s*\/\s*(\d+)\)/i;

function Nr(e, t, n) {
    let r = e.leave_encash_formula || ``,
        i = r.match(Mr),
        a = r && !i ? `custom` : `default`;
    return {
        days: String(e.encashable_leaves ? ? 0),
        mode: a,
        amount: a === `custom` ? String(e.leave_encash_amount ? ? ``) : ``,
        base: i ? i[1].toLowerCase() === `ctc` ? `ctc` : `basic` : t,
        noOfDays: i ? i[2] : String(n)
    }
}

function X({
    label: e,
    value: t
}) {
    return (0, R.jsxs)(`div`, {
        className: `exi-fg`,
        children: [(0, R.jsx)(`label`, {
            className: `exi-lbl`,
            children: e
        }), (0, R.jsx)(`div`, {
            className: `exi-rd`,
            children: t || `—`
        })]
    })
}

function Pr(e, t = c) {
    let n = l(e, t, `dayMonth`),
        r = d(e, t);
    return n && r ? `${n}, ${r}` : ``
}
var Fr = e => e ? .trim() ? e : `System`;

function Ir({
    uu: e,
    readOnly: t = !1
}) {
    let {
        locale: n
    } = f(), {
        toast: r
    } = p(), {
        data: i
    } = er(e), a = tr(e), [o, s] = (0, B.useState)(``), [c, l] = (0, B.useState)(!1), u = i ? .comments ? ? [], d = u[u.length - 1];

    function m() {
        let e = o.trim();
        e && a.mutate(e, {
            onSuccess: () => s(``),
            onError: e => r({
                title: `Could not send the comment`,
                message: e instanceof Error ? e.message : `Please try again.`,
                variant: `error`
            })
        })
    }
    return (0, R.jsxs)(`div`, {
        className: `exi-acc ${c?`open`:``}`,
        style: {
            marginTop: 14
        },
        children: [(0, R.jsxs)(`button`, {
            type: `button`,
            className: `exi-acc-hd`,
            "aria-expanded": c,
            onClick: () => l(e => !e),
            children: [`💬 Internal comments`, u.length > 0 && (0, R.jsx)(`span`, {
                className: `chip cl`,
                style: {
                    fontSize: 11
                },
                children: u.length
            }), !c && d && (0, R.jsxs)(`span`, {
                style: {
                    marginLeft: 10,
                    fontSize: 12,
                    fontWeight: 400,
                    color: `var(--ink-muted)`,
                    overflow: `hidden`,
                    textOverflow: `ellipsis`,
                    whiteSpace: `nowrap`,
                    maxWidth: `46%`
                },
                children: [Fr(d.author), `: `, d.body]
            }), u.length === 0 && (0, R.jsx)(`span`, {
                style: {
                    marginLeft: 10,
                    fontSize: 12,
                    fontWeight: 400,
                    color: `var(--ink-muted)`
                },
                children: `No comments yet`
            }), (0, R.jsx)(`span`, {
                className: `exi-acc-caret`,
                style: {
                    marginLeft: `auto`
                },
                children: `⌄`
            })]
        }), (0, R.jsxs)(`div`, {
            className: `exi-acc-body`,
            children: [(0, R.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    flexDirection: `column`,
                    gap: 10,
                    maxHeight: 300,
                    overflowY: `auto`,
                    paddingRight: 4,
                    marginBottom: 12
                },
                children: [u.length === 0 && (0, R.jsx)(`div`, {
                    style: {
                        fontSize: 12.5,
                        color: `var(--ink-muted)`
                    },
                    children: `No comments yet.`
                }), u.map(e => (0, R.jsxs)(`div`, {
                    style: {
                        fontSize: 12.5
                    },
                    children: [(0, R.jsxs)(`div`, {
                        style: {
                            color: `var(--ink-muted)`,
                            fontSize: 11,
                            marginBottom: 2
                        },
                        children: [Fr(e.author), e.created_on ? ` · ${Pr(e.created_on,n)}` : ``]
                    }), (0, R.jsx)(`div`, {
                        style: {
                            background: `rgba(91,91,255,.08)`,
                            borderRadius: 10,
                            padding: `7px 10px`,
                            maxWidth: 640
                        },
                        children: e.body
                    })]
                }, e.uu))]
            }), !t && (0, R.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    alignItems: `flex-end`
                },
                children: [(0, R.jsx)(`textarea`, {
                    value: o,
                    onChange: e => s(e.target.value),
                    placeholder: `Add an internal comment…`,
                    rows: 2,
                    "aria-label": `Add an internal comment`,
                    style: {
                        flex: 1,
                        maxWidth: 640,
                        font: `inherit`,
                        fontSize: 12.5,
                        padding: `9px 12px`,
                        border: `1px solid rgba(15,18,30,.16)`,
                        borderRadius: 12,
                        resize: `none`
                    }
                }), (0, R.jsx)(`button`, {
                    className: `btn bp bsm`,
                    type: `button`,
                    onClick: m,
                    disabled: a.isPending || !o.trim(),
                    "aria-label": `Send comment`,
                    children: `➤`
                })]
            }), (0, R.jsx)(`div`, {
                style: {
                    fontSize: 11,
                    color: `var(--ink-muted)`,
                    fontStyle: `italic`,
                    marginTop: 8
                },
                children: `Comments are for internal purpose only. These will not be visible to the employee.`
            })]
        })]
    })
}

function Lr({
    uu: e,
    scheduledAt: t,
    conductedBy: n,
    leaverUu: r
}) {
    let {
        locale: i
    } = f(), {
        toast: a
    } = p(), o = Nt(e), s = N(), [c, l] = (0, B.useState)(``), [u, d] = (0, B.useState)(``);

    function m() {
        if (!c) {
            a({
                title: `Pick a date and time`,
                message: `An interview needs a slot before it can be scheduled.`,
                variant: `error`
            });
            return
        }
        let e = new Date(c).toISOString();
        o.mutate({
            scheduled_at: e,
            conducted_by: u || void 0
        }, {
            onSuccess: () => {
                l(``), a({
                    title: `Exit interview scheduled`,
                    variant: `success`
                })
            },
            onError: e => a({
                title: `Could not schedule the interview`,
                message: e instanceof Error ? e.message : `Please try again.`,
                variant: `error`
            })
        })
    }
    return (0, R.jsxs)(`div`, {
        className: `p2-card`,
        style: {
            marginBottom: 14
        },
        children: [(0, R.jsx)(`div`, {
            className: `p2-card-title`,
            children: `Schedule`
        }), t && (0, R.jsxs)(`div`, {
            style: {
                fontSize: 12.5,
                color: `var(--ink-subtle)`,
                marginBottom: 10
            },
            children: [`Scheduled for `, Pr(t, i), n ? ` · ${n}` : ``]
        }), (0, R.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                flexWrap: `wrap`,
                alignItems: `center`
            },
            children: [(0, R.jsx)(`input`, {
                type: `datetime-local`,
                className: `exi-cell-sel`,
                "aria-label": `Interview date and time`,
                value: c,
                onChange: e => l(e.target.value),
                style: {
                    minWidth: 210
                }
            }), (0, R.jsxs)(`select`, {
                className: `exi-cell-sel`,
                "aria-label": `Interviewer`,
                value: u,
                onChange: e => d(e.target.value),
                style: {
                    minWidth: 200
                },
                children: [(0, R.jsx)(`option`, {
                    value: ``,
                    children: s.isLoading ? `Loading people…` : `Me (default)`
                }), (s.data ? ? []).filter(e => e.uu && e.uu !== r).map(e => (0, R.jsxs)(`option`, {
                    value: e.uu,
                    children: [e.label, e.employee_number ? ` · ${e.employee_number}` : ``]
                }, e.uu))]
            }), (0, R.jsx)(`button`, {
                className: `btn bp bsm`,
                onClick: m,
                disabled: o.isPending,
                children: o.isPending ? `Scheduling…` : t ? `Reschedule` : `Schedule`
            })]
        })]
    })
}

function Rr({
    uu: e,
    leaverUu: t,
    readOnly: n = !1
}) {
    let {
        data: r,
        isLoading: i
    } = jt(e), a = Mt(e), {
        toast: o
    } = p(), [s, c] = (0, B.useState)({}), [l, u] = (0, B.useState)(!1);
    if (i || !r) return (0, R.jsx)(`div`, {
        className: `p2-card`,
        style: {
            textAlign: `center`,
            color: `var(--ink-muted)`
        },
        children: `Loading…`
    });
    if (!r.configured) return (0, R.jsxs)(`div`, {
        className: `p2-card`,
        style: {
            textAlign: `center`,
            color: `var(--ink-muted)`,
            padding: `28px 20px`
        },
        children: [(0, R.jsx)(`div`, {
            style: {
                fontSize: 13.5,
                fontWeight: 700,
                marginBottom: 6
            },
            children: `No exit interview questions set up`
        }), (0, R.jsx)(`div`, {
            style: {
                fontSize: 12.5
            },
            children: `Create and publish your questions in Settings → Interview & Survey Forms.`
        })]
    });
    let d = r.status === `submitted`;

    function f() {
        let e = Bt(r, s);
        if (e.length) {
            u(!0), o({
                title: e.length === 1 ? `One question still needs an answer` : `${e.length} questions still need answers`,
                message: `The questions marked with * are required.`,
                variant: `error`
            });
            return
        }
        u(!1), a.mutate(Vt(r, s), {
            onSuccess: () => o({
                title: `Exit interview recorded`,
                variant: `success`
            }),
            onError: e => o({
                title: `Could not save the interview`,
                message: e instanceof Error ? e.message : `Please check the answers and try again.`,
                variant: `error`
            })
        })
    }
    return (0, R.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, R.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 14,
                flexWrap: `wrap`,
                marginBottom: 14
            },
            children: [(0, R.jsx)(`div`, {
                style: {
                    flex: 1,
                    minWidth: 220,
                    fontSize: 13.5,
                    fontWeight: 800
                },
                children: d ? `✓ Interview recorded` : `⏳ Interview not yet completed`
            }), r.is_anonymous && (0, R.jsx)(`span`, {
                className: `chip cl`,
                style: {
                    fontSize: 11
                },
                children: `Anonymous`
            })]
        }), d && !r.is_anonymous && r.conducted_by && (0, R.jsxs)(`div`, {
            style: {
                fontSize: 12,
                color: `var(--ink-subtle)`,
                marginBottom: 12
            },
            children: [`Conducted by `, r.conducted_by]
        }), !d && !n && (0, R.jsx)(Lr, {
            uu: e,
            scheduledAt: r.scheduled_at,
            conductedBy: r.conducted_by,
            leaverUu: t
        }), !d && n ? (0, R.jsx)(`div`, {
            style: {
                fontSize: 12.5,
                color: `var(--ink-muted)`
            },
            children: `No exit interview was recorded.`
        }) : (0, R.jsx)(zt, {
            data: r,
            draft: s,
            showErrors: l,
            onChange: (e, t) => c(n => ({ ...n,
                [e]: t
            }))
        }), !d && !n && (0, R.jsx)(`div`, {
            style: {
                display: `flex`,
                justifyContent: `flex-end`,
                marginTop: 16
            },
            children: (0, R.jsx)(`button`, {
                className: `p2-btn primary`,
                onClick: f,
                disabled: a.isPending,
                children: a.isPending ? `Saving…` : `Record interview`
            })
        })]
    })
}

function zr({
    uu: e,
    readOnly: t = !1
}) {
    let {
        toast: n
    } = p(), {
        data: r,
        isLoading: i
    } = Zt(e), a = Qt(e), o = Lt(), s = o.on(`dept_clearance`), c = o.on(`asset_check_list`), l = o.on(`salary_on_hold`), [u, d] = (0, B.useState)(``), [f, m] = (0, B.useState)(``);
    if (i || !r || !o.ready) return (0, R.jsx)(`div`, {
        className: `p2-card`,
        style: {
            textAlign: `center`,
            color: `var(--ink-muted)`
        },
        children: `Loading…`
    });
    let h = s ? r.departments : [],
        g = c ? r.assets : [],
        _ = h.length + g.length,
        v = h.filter(e => e.cleared).length + g.filter(e => e.returned).length,
        y = _ ? Math.round(v / _ * 100) : 0,
        b = r.complete ? `✓ All clearances complete — F&F can be released` : `⏳ F&F on hold until clearances & assets are settled`,
        x = r.handover_signed_off;

    function S() {
        let e = u.trim();
        e && a.mutate({
            action: `add_asset`,
            name: e,
            tag: f.trim()
        }, {
            onSuccess: () => {
                d(``), m(``)
            },
            onError: C(`Could not add the asset`)
        })
    }
    let C = e => t => n({
        title: e,
        message: t instanceof Error ? t.message : `Please try again.`,
        variant: `error`
    });
    return (0, R.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, R.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 14,
                flexWrap: `wrap`,
                marginBottom: 14
            },
            children: [(0, R.jsx)(`div`, {
                style: {
                    flex: 1,
                    minWidth: 220,
                    fontSize: 13.5,
                    fontWeight: 800
                },
                children: l ? b : `Clearance & handover progress`
            }), _ > 0 && (0, R.jsxs)(`div`, {
                style: {
                    fontSize: 12,
                    fontWeight: 700,
                    color: `var(--ink-subtle)`
                },
                children: [v, `/`, _, ` · `, y, `%`]
            })]
        }), (0, R.jsxs)(`div`, {
            className: `p2-card`,
            style: {
                marginBottom: 14
            },
            children: [(0, R.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [`Manager handover sign-off`, (0, R.jsx)(`span`, {
                    className: `chip ${x?`cp`:`ca`}`,
                    style: {
                        marginLeft: `auto`,
                        fontSize: 11
                    },
                    children: x ? `Signed off` : `Outstanding`
                })]
            }), (0, R.jsx)(`div`, {
                className: `exi-hint`,
                style: {
                    marginBottom: 10
                },
                children: `The reporting manager confirms every handover has actually been received. Holds the F&F gate on its own, even when every other checklist is clear.`
            }), !t && r.schema_ready && (0, R.jsx)(`button`, {
                type: `button`,
                className: `btn ${x?`bs`:`bp`} bsm`,
                disabled: a.isPending,
                onClick: () => a.mutate({
                    action: `sign_handover`,
                    done: !x
                }, {
                    onError: C(`Could not update the handover sign-off`)
                }),
                children: x ? `Withdraw sign-off` : `Sign off handover`
            })]
        }), s && (0, R.jsxs)(`div`, {
            className: `p2-card`,
            style: {
                marginBottom: 14
            },
            children: [(0, R.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [`Department clearance`, (0, R.jsx)(`span`, {
                    style: {
                        marginLeft: `auto`,
                        fontSize: 11,
                        fontWeight: 600,
                        color: `var(--ink-subtle)`
                    },
                    children: `authorities from Settings`
                })]
            }), (0, R.jsx)(`div`, {
                className: `p2-tbl`,
                children: (0, R.jsx)(`div`, {
                    className: `exi-tbl-scroll`,
                    children: (0, R.jsxs)(`table`, {
                        children: [(0, R.jsx)(`thead`, {
                            children: (0, R.jsxs)(`tr`, {
                                children: [(0, R.jsx)(`th`, {
                                    children: `Department`
                                }), (0, R.jsx)(`th`, {
                                    children: `Authority`
                                }), (0, R.jsx)(`th`, {
                                    children: `Status`
                                }), (0, R.jsx)(`th`, {
                                    style: {
                                        textAlign: `right`
                                    },
                                    children: `Action`
                                })]
                            })
                        }), (0, R.jsxs)(`tbody`, {
                            children: [r.departments.map(e => (0, R.jsxs)(`tr`, {
                                children: [(0, R.jsx)(`td`, {
                                    children: e.department
                                }), (0, R.jsx)(`td`, {
                                    children: (e.authorities ? .length ? e.authorities : [e.authority]).join(`, `)
                                }), (0, R.jsx)(`td`, {
                                    children: (0, R.jsx)(`span`, {
                                        className: `chip ${e.cleared?`cp`:`cl`}`,
                                        children: e.cleared ? `Cleared` : `Pending`
                                    })
                                }), (0, R.jsx)(`td`, {
                                    style: {
                                        textAlign: `right`
                                    },
                                    children: !t && (0, R.jsx)(`button`, {
                                        className: e.cleared ? `exi-link` : `btn bs bsm`,
                                        disabled: a.isPending,
                                        onClick: () => a.mutate({
                                            action: `mark_dept`,
                                            item_uu: e.uu,
                                            done: !e.cleared
                                        }, {
                                            onError: C(`Could not update the department clearance`)
                                        }),
                                        children: e.cleared ? `Undo` : `Mark cleared`
                                    })
                                })]
                            }, e.uu)), r.departments.length === 0 && (0, R.jsx)(`tr`, {
                                children: (0, R.jsx)(`td`, {
                                    colSpan: 4,
                                    style: {
                                        textAlign: `center`,
                                        color: `var(--ink-muted)`
                                    },
                                    children: `No department authorities configured (Settings ➔ Authorities).`
                                })
                            })]
                        })]
                    })
                })
            })]
        }), c && (0, R.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, R.jsx)(`div`, {
                className: `p2-card-title`,
                children: `Asset recovery / handover`
            }), (0, R.jsx)(`div`, {
                className: `p2-tbl`,
                children: (0, R.jsx)(`div`, {
                    className: `exi-tbl-scroll`,
                    children: (0, R.jsxs)(`table`, {
                        children: [(0, R.jsx)(`thead`, {
                            children: (0, R.jsxs)(`tr`, {
                                children: [(0, R.jsx)(`th`, {
                                    children: `Asset`
                                }), (0, R.jsx)(`th`, {
                                    children: `Tag`
                                }), (0, R.jsx)(`th`, {
                                    children: `Status`
                                }), (0, R.jsx)(`th`, {
                                    style: {
                                        textAlign: `right`
                                    },
                                    children: `Action`
                                })]
                            })
                        }), (0, R.jsxs)(`tbody`, {
                            children: [r.assets.map(e => (0, R.jsxs)(`tr`, {
                                children: [(0, R.jsx)(`td`, {
                                    children: e.name
                                }), (0, R.jsx)(`td`, {
                                    children: e.tag
                                }), (0, R.jsx)(`td`, {
                                    children: (0, R.jsx)(`span`, {
                                        className: `chip ${e.returned?`cp`:`cl`}`,
                                        children: e.returned ? `Returned` : `Pending`
                                    })
                                }), (0, R.jsx)(`td`, {
                                    style: {
                                        textAlign: `right`
                                    },
                                    children: !t && (0, R.jsx)(`button`, {
                                        className: e.returned ? `exi-link` : `btn bs bsm`,
                                        disabled: a.isPending,
                                        onClick: () => a.mutate({
                                            action: `mark_asset`,
                                            item_uu: e.uu,
                                            done: !e.returned
                                        }, {
                                            onError: C(`Could not update the asset`)
                                        }),
                                        children: e.returned ? `Undo` : `Mark returned`
                                    })
                                })]
                            }, e.uu)), r.assets.length === 0 && (0, R.jsx)(`tr`, {
                                children: (0, R.jsx)(`td`, {
                                    colSpan: 4,
                                    style: {
                                        textAlign: `center`,
                                        color: `var(--ink-muted)`
                                    },
                                    children: `No assets added yet.`
                                })
                            })]
                        })]
                    })
                })
            }), !t && (0, R.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    marginTop: 12,
                    flexWrap: `wrap`
                },
                children: [(0, R.jsx)(`input`, {
                    className: `exi-cell-in`,
                    placeholder: `Asset name`,
                    value: u,
                    onChange: e => d(e.target.value),
                    style: {
                        width: 180
                    }
                }), (0, R.jsx)(`input`, {
                    className: `exi-cell-in`,
                    placeholder: `Tag`,
                    value: f,
                    onChange: e => m(e.target.value),
                    style: {
                        width: 120
                    }
                }), (0, R.jsx)(`button`, {
                    className: `btn bs bsm`,
                    onClick: S,
                    disabled: a.isPending || !u.trim(),
                    children: `+ Add asset`
                })]
            })]
        })]
    })
}

function Z({
    uu: e,
    role: t,
    onBack: n,
    initialTab: r = `form`,
    readOnly: i = !1
}) {
    let {
        fmtDate: o
    } = ne(), {
        toast: s
    } = p(), {
        data: c,
        isLoading: l,
        isError: u
    } = Tt(e), {
        data: d
    } = Qn(e), {
        data: f
    } = Ar(), m = un(e), h = dn(e), g = fn(e), v = $n(e), y = At(), [b, x] = (0, B.useState)(r), S = Lt(), C = S.ready && S.on(`exit_interview`), [w, T] = (0, B.useState)(``), [E, D] = (0, B.useState)(``), [k, A] = (0, B.useState)(!1), [j, M] = (0, B.useState)(null), [N, te] = (0, B.useState)({}), [re, ie] = (0, B.useState)(null), [ae, oe] = (0, B.useState)({}), se = ee(), ce = re ? ? c ? .requested_last_working_date ? ? ``, P = t === `admin` && !!e && /^\d{4}-\d{2}-\d{2}$/.test(ce), {
        data: F,
        isFetching: I,
        isError: ue
    } = a({
        queryKey: [`payroll`, `scheduled`, `after-exit`, e, ce],
        queryFn: () => O(e, ce),
        enabled: k && P,
        retry: !1
    }), de = k && P && (I || ue || !F);
    if (u) return (0, R.jsxs)(`div`, {
        className: `p2-card`,
        style: {
            textAlign: `center`,
            color: `var(--danger)`
        },
        children: [`Failed to load request. `, (0, R.jsx)(`button`, {
            className: `btn bs bsm`,
            onClick: n,
            children: `Back`
        })]
    });
    if (l || !c) return (0, R.jsx)(`div`, {
        className: `p2-card`,
        style: {
            textAlign: `center`,
            color: `var(--ink-muted)`
        },
        children: `Loading…`
    });
    let L = c.status === `approved` || c.status === `rejected`,
        z = c.employee_card ? ? {},
        fe = c.kind === `termination`,
        pe = fe ? c.requested_notice_period ? ? z.notice_period : z.notice_period,
        me = f ? .base === `ctc` ? `ctc` : `basic`,
        he = f ? .no_of_days ? ? 30;

    function V(e) {
        return { ...Nr(e, me, he),
            ...N[e.leave_uu] ? ? {}
        }
    }

    function H(e, t) {
        te(n => ({ ...n,
            [e.leave_uu]: { ...n[e.leave_uu] ? ? {},
                ...t
            }
        }))
    }
    async function U() {
        let e = d ? .rows ? ? [],
            t = [];
        for (let n of e) {
            let e = V(n),
                r = Number(e.days);
            if (e.days.trim() === `` || !Number.isFinite(r) || r < 0) return s({
                title: `Check the days`,
                message: `“${n.leave_name||n.leave_type}” needs a number of days to encash.`,
                variant: `error`
            }), !1;
            let i = {
                leave_type: n.leave_type,
                formula_type: e.mode,
                encashable_leaves: r
            };
            if (e.mode === "default" && (i.base = e.base, i.no_of_days = Number(e.noOfDays) || he), e.mode === `custom`) {
                let t = Number(e.amount);
                if (e.amount.trim() === `` || !Number.isFinite(t) || t < 0) return s({
                    title: `Enter an amount`,
                    message: `“${n.leave_name||n.leave_type}” is set to a custom amount, so it needs one.`,
                    variant: `error`
                }), !1;
                i.leave_encash_amount = t, i.leave_encash_formula = n.leave_encash_formula || ``
            }
            t.push(i)
        }
        try {
            return await v.mutateAsync(t), te({}), !0
        } catch {
            return s({
                title: `Could not save encashment`,
                message: `The exit was not approved. Please check the values and try again.`,
                variant: `error`
            }), !1
        }
    }
    async function ge() {
        await U() && A(!0)
    }

    function _e() {
        if (Object.keys(N).length === 0) {
            A(!0);
            return
        }
        ge()
    }
    let W = re ? ? c.requested_last_working_date ? ? ``;
    async function ve() {
        let t = Object.fromEntries((F ? .results ? ? []).map(e => [e.uu, ae[e.uu] ? ? e.default_choice]));
        try {
            await se.mutateAsync({
                exit_uu: e,
                choices: t
            })
        } catch (e) {
            s({
                title: `Scheduled pay items not changed`,
                message: `The exit was approved, but ${e?.message||`the pay items could not be updated.`} Change them in Scheduled pay items.`,
                variant: `error`
            })
        }
    }

    function ye() {
        de || be(F ? .results.length ? ve : void 0)
    }

    function be(e) {
        let t = {};
        w !== `` && (t.rehire_eligible = w === `yes`), E.trim() && (t.rehire_note = E.trim()), W && (t.approved_last_working_date = W), m.mutate(t, {
            onSuccess: async () => {
                s({
                    title: `Approved`,
                    message: `The resignation was approved.`,
                    variant: `success`
                }), e && await e(), n()
            },
            onError: e => s({
                title: `Could not approve`,
                message: e ? .message || `Please check the Last Working Date and try again.`,
                variant: `error`
            })
        })
    }

    function xe() {
        h.mutate(void 0, {
            onSuccess: () => {
                s({
                    title: `Rejected`,
                    message: `The request was rejected.`,
                    variant: `info`
                }), n()
            },
            onError: e => s({
                title: `Could not reject`,
                message: e ? .message || `Please try again.`,
                variant: `error`
            })
        })
    }

    function Se() {
        g.mutate(void 0, {
            onSuccess: () => {
                s({
                    title: `Force-rejected`,
                    message: `Exit force-rejected.`,
                    variant: `info`
                }), n()
            },
            onError: e => s({
                title: `Could not force-reject`,
                message: e ? .message || `Please try again.`,
                variant: `error`
            })
        })
    }
    return (0, R.jsxs)(`div`, {
        children: [(0, R.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 14,
                marginBottom: 14
            },
            children: [(0, R.jsx)(`button`, {
                className: `exi-back`,
                onClick: n,
                children: `←`
            }), (0, R.jsxs)(`div`, {
                className: `exi-emphead`,
                children: [(0, R.jsx)(`div`, {
                    className: `exi-eh-av`
                }), (0, R.jsxs)(`div`, {
                    children: [(0, R.jsx)(`div`, {
                        className: `exi-eh-l`,
                        children: `Employee Name`
                    }), (0, R.jsx)(`div`, {
                        className: `exi-eh-v`,
                        children: c.employee.name
                    })]
                }), (0, R.jsxs)(`div`, {
                    children: [(0, R.jsx)(`div`, {
                        className: `exi-eh-l`,
                        children: `ID`
                    }), (0, R.jsx)(`div`, {
                        className: `exi-eh-v`,
                        children: c.employee.number || `—`
                    })]
                }), (0, R.jsxs)(`div`, {
                    children: [(0, R.jsx)(`div`, {
                        className: `exi-eh-l`,
                        children: `Department`
                    }), (0, R.jsx)(`div`, {
                        className: `exi-eh-v`,
                        children: c.employee.department || `—`
                    })]
                }), (0, R.jsxs)(`div`, {
                    children: [(0, R.jsx)(`div`, {
                        className: `exi-eh-l`,
                        children: `Joining Date`
                    }), (0, R.jsx)(`div`, {
                        className: `exi-eh-v`,
                        children: o(z.joining_date)
                    })]
                }), (0, R.jsxs)(`div`, {
                    children: [(0, R.jsx)(`div`, {
                        className: `exi-eh-l`,
                        children: `Employee Type`
                    }), (0, R.jsx)(`div`, {
                        className: `exi-eh-v`,
                        children: z.employee_type || `—`
                    })]
                }), (0, R.jsxs)(`div`, {
                    children: [(0, R.jsx)(`div`, {
                        className: `exi-eh-l`,
                        children: `Notice Period`
                    }), (0, R.jsx)(`div`, {
                        className: `exi-eh-v`,
                        children: pe == null ? `—` : `${pe} Days`
                    })]
                })]
            })]
        }), (0, R.jsx)(`div`, {
            style: {
                display: `flex`,
                gap: 16,
                alignItems: `flex-start`
            },
            children: (0, R.jsxs)(`div`, {
                style: {
                    flex: 1,
                    minWidth: 0
                },
                children: [(0, R.jsxs)(`div`, {
                    className: `exi-itabs`,
                    children: [(0, R.jsx)(`button`, {
                        className: `exi-itab ${b===`form`?`active`:``}`,
                        onClick: () => x(`form`),
                        children: fe ? `Termination Details` : `Resignation Form`
                    }), (0, R.jsx)(`button`, {
                        className: `exi-itab ${b===`encash`?`active`:``}`,
                        onClick: () => x(`encash`),
                        children: `Leave Encashment`
                    }), (0, R.jsx)(`button`, {
                        className: `exi-itab ${b===`clearance`?`active`:``}`,
                        onClick: () => x(`clearance`),
                        children: `Clearance & Handover`
                    }), L && (0, R.jsx)(`button`, {
                        className: `exi-itab ${b===`documents`?`active`:``}`,
                        onClick: () => x(`documents`),
                        children: `Letters & Documents`
                    }), c.status === `approved` && (0, R.jsx)(`button`, {
                        className: `exi-itab ${b===`settlement`?`active`:``}`,
                        onClick: () => x(`settlement`),
                        children: `Settlement`
                    }), C && (0, R.jsx)(`button`, {
                        className: `exi-itab ${b===`interview`?`active`:``}`,
                        onClick: () => x(`interview`),
                        children: `Exit Interview`
                    })]
                }), b === `form` && (0, R.jsx)(_r, {
                    route: c.approval_route
                }), b === `form` && (0, R.jsxs)(`div`, {
                    className: `p2-card`,
                    children: [(0, R.jsxs)(`div`, {
                        className: `exi-form-grid`,
                        children: [(0, R.jsx)(X, {
                            label: fe ? `Date of Termination` : `Date of Resignation`,
                            value: o(c.date_of_resignation)
                        }), (0, R.jsx)(X, {
                            label: `Reason for Leaving`,
                            value: c.reason_label
                        }), !fe && (0, R.jsx)(X, {
                            label: `Notice Period Requested`,
                            value: c.requested_notice_period == null ? `—` : `${c.requested_notice_period} Days`
                        }), (0, R.jsx)(X, {
                            label: `Last Working Date Requested`,
                            value: o(c.requested_last_working_date)
                        }), (0, R.jsx)(X, {
                            label: `Personal Email`,
                            value: z.personal_email ? ? `—`
                        }), L || i ? (0, R.jsx)(X, {
                            label: `Last Working Date Approved`,
                            value: o(c.approved_last_working_date)
                        }) : (0, R.jsxs)(`div`, {
                            className: `exi-fg`,
                            children: [(0, R.jsx)(`label`, {
                                className: `exi-lbl`,
                                htmlFor: `exi-appr-lwd`,
                                children: `Last Working Date Approved`
                            }), (0, R.jsx)(`input`, {
                                id: `exi-appr-lwd`,
                                className: `exi-in`,
                                type: `date`,
                                value: W,
                                min: z.joining_date ? ? void 0,
                                onChange: e => ie(e.target.value)
                            })]
                        }), L && (0, R.jsx)(X, {
                            label: `Action Date`,
                            value: o(c.action_date)
                        }), L && (0, R.jsx)(X, {
                            label: `Rehire Eligible`,
                            value: c.rehire_eligible === !0 ? `Yes` : c.rehire_eligible === !1 ? `No` : `Not assessed`
                        }), L && c.rehire_note && (0, R.jsx)(X, {
                            label: `Rehire Note`,
                            value: c.rehire_note
                        })]
                    }), !L && !i && t === `admin` && (0, R.jsxs)(`div`, {
                        style: {
                            marginTop: 14,
                            paddingTop: 14,
                            borderTop: `1px solid rgba(15,18,30,.08)`
                        },
                        children: [(0, R.jsx)(`div`, {
                            style: {
                                fontSize: 12.5,
                                fontWeight: 700,
                                marginBottom: 8
                            },
                            children: `Rehire eligibility`
                        }), (0, R.jsxs)(`div`, {
                            style: {
                                display: `flex`,
                                gap: 8,
                                flexWrap: `wrap`,
                                alignItems: `center`
                            },
                            children: [(0, R.jsxs)(`select`, {
                                className: `exi-cell-sel`,
                                "aria-label": `Rehire eligible`,
                                value: w,
                                onChange: e => T(e.target.value),
                                style: {
                                    minWidth: 170
                                },
                                children: [(0, R.jsx)(`option`, {
                                    value: ``,
                                    children: `Not assessed`
                                }), (0, R.jsx)(`option`, {
                                    value: `yes`,
                                    children: `Yes — may be rehired`
                                }), (0, R.jsx)(`option`, {
                                    value: `no`,
                                    children: `No — do not rehire`
                                })]
                            }), (0, R.jsx)(`input`, {
                                className: `exi-cell-sel`,
                                "aria-label": `Rehire note`,
                                placeholder: `Note (optional)`,
                                value: E,
                                onChange: e => D(e.target.value),
                                style: {
                                    flex: 1,
                                    minWidth: 200
                                }
                            })]
                        }), (0, R.jsx)(`div`, {
                            className: `exi-hint`,
                            style: {
                                marginTop: 6
                            },
                            children: `Recorded when you accept the resignation.`
                        })]
                    }), (0, R.jsxs)(`div`, {
                        className: `exi-fg wide`,
                        style: {
                            marginTop: 16
                        },
                        children: [(0, R.jsxs)(`label`, {
                            className: `exi-lbl`,
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                gap: 10
                            },
                            children: [c.kind === `termination` ? `Termination Letter` : `Resignation Letter`, c.resignation_letter ? .trim() && (0, R.jsx)(`button`, {
                                className: `btn bs bsm`,
                                style: {
                                    marginLeft: `auto`
                                },
                                disabled: y.isPending,
                                title: `Download this letter as a PDF`,
                                onClick: () => y.mutate({
                                    uu: c.uu,
                                    fallbackName: `${c.kind}-letter-${c.employee.number||`employee`}.pdf`
                                }),
                                children: y.isPending ? `Preparing…` : `⭳ Download`
                            })]
                        }), y.isError && (0, R.jsx)(`div`, {
                            style: {
                                fontSize: 11.5,
                                color: `var(--danger)`,
                                marginBottom: 6
                            },
                            role: `alert`,
                            children: y.error ? .message || `Could not download the letter.`
                        }), c.resignation_letter ? .trim() ? (0, R.jsx)(`div`, {
                            className: `exi-letter`,
                            children: c.resignation_letter
                        }) : (0, R.jsx)(`div`, {
                            className: `exi-letter`,
                            style: {
                                color: `var(--ink-muted)`
                            },
                            children: c.kind === `termination` ? `No letter is attached to this termination.` : `No letter was submitted with this resignation.`
                        })]
                    }), !i && (0, R.jsx)(`div`, {
                        className: `exi-actions`,
                        children: L ? t === `admin` && c.can_force_reject && (0, R.jsx)(`button`, {
                            className: `btn bsm`,
                            style: {
                                background: `var(--danger)`,
                                color: `#fff`,
                                border: `none`
                            },
                            onClick: () => M(`force`),
                            disabled: g.isPending,
                            children: `Force Reject`
                        }) : (0, R.jsxs)(R.Fragment, {
                            children: [(0, R.jsx)(`button`, {
                                className: `btn bs`,
                                onClick: n,
                                disabled: m.isPending,
                                children: `Cancel`
                            }), (0, R.jsx)(`button`, {
                                className: `btn`,
                                style: {
                                    background: `transparent`,
                                    border: `1px solid var(--danger)`,
                                    color: `var(--danger)`
                                },
                                onClick: () => M(`reject`),
                                disabled: h.isPending || m.isPending || v.isPending,
                                children: `Reject`
                            }), (0, R.jsx)(`button`, {
                                className: `btn bp`,
                                onClick: _e,
                                disabled: m.isPending || v.isPending,
                                children: v.isPending ? `Saving…` : `Approve`
                            })]
                        })
                    })]
                }), b === `encash` && (0, R.jsxs)(`div`, {
                    className: `p2-card`,
                    children: [(0, R.jsx)(`div`, {
                        className: `p2-tbl`,
                        children: (0, R.jsx)(`div`, {
                            className: `exi-tbl-scroll`,
                            children: (0, R.jsxs)(`table`, {
                                children: [(0, R.jsx)(`thead`, {
                                    children: (0, R.jsxs)(`tr`, {
                                        children: [(0, R.jsx)(`th`, {
                                            children: `Leave Type`
                                        }), (0, R.jsx)(`th`, {
                                            children: `Balance`
                                        }), (0, R.jsx)(`th`, {
                                            style: {
                                                whiteSpace: `normal`,
                                                width: 88,
                                                textAlign: `center`
                                            },
                                            children: `Encashment Available`
                                        }), (0, R.jsx)(`th`, {
                                            children: `Encash`
                                        }), (0, R.jsx)(`th`, {
                                            style: {
                                                whiteSpace: `normal`,
                                                width: 96,
                                                textAlign: `center`
                                            },
                                            children: `Available During Notice Period`
                                        }), (0, R.jsx)(`th`, {
                                            style: {
                                                minWidth: 380
                                            },
                                            children: `Formula`
                                        })]
                                    })
                                }), (0, R.jsxs)(`tbody`, {
                                    children: [(d ? .rows ? ? []).map(e => {
                                        let t = V(e);
                                        return (0, R.jsxs)(`tr`, {
                                            children: [(0, R.jsx)(`td`, {
                                                children: e.leave_name || e.leave_type
                                            }), (0, R.jsx)(`td`, {
                                                children: e.balance_no_of_days
                                            }), (0, R.jsx)(`td`, {
                                                style: {
                                                    textAlign: `center`
                                                },
                                                children: (0, R.jsx)(`span`, {
                                                    className: `p2-sw ${e.leave_encash_enabled?`on`:``}`,
                                                    "aria-disabled": `true`,
                                                    role: `img`,
                                                    "aria-label": e.leave_encash_enabled ? `Encashment available` : `Encashment not available`,
                                                    title: `Set by the leave policy (Leave Rules) — not editable per employee`,
                                                    style: {
                                                        cursor: `not-allowed`,
                                                        opacity: .75
                                                    },
                                                    children: (0, R.jsx)(`span`, {
                                                        className: `p2-sw-track`
                                                    })
                                                })
                                            }), (0, R.jsx)(`td`, {
                                                children: (0, R.jsx)(`input`, {
                                                    className: `exi-cell-in`,
                                                    inputMode: `decimal`,
                                                    value: t.days,
                                                    onChange: t => H(e, {
                                                        days: t.target.value
                                                    }),
                                                    "aria-label": `Days to encash for ${e.leave_name||e.leave_type}`
                                                })
                                            }), (0, R.jsx)(`td`, {
                                                style: {
                                                    textAlign: `center`
                                                },
                                                children: (0, R.jsx)(`span`, {
                                                    className: `p2-sw ${e.is_notice_period_applicable?`on`:``}`,
                                                    "aria-disabled": `true`,
                                                    role: `img`,
                                                    "aria-label": e.is_notice_period_applicable ? `Available during notice period` : `Not available during notice period`,
                                                    title: `Set by the leave policy (Leave Rules) — not editable per employee`,
                                                    style: {
                                                        cursor: `not-allowed`,
                                                        opacity: .75
                                                    },
                                                    children: (0, R.jsx)(`span`, {
                                                        className: `p2-sw-track`
                                                    })
                                                })
                                            }), (0, R.jsxs)(`td`, {
                                                children: [(0, R.jsxs)(`div`, {
                                                    style: {
                                                        display: `flex`,
                                                        alignItems: `center`,
                                                        gap: 6,
                                                        flexWrap: `nowrap`,
                                                        whiteSpace: `nowrap`
                                                    },
                                                    children: [(0, R.jsxs)(`select`, {
                                                        className: `exi-cell-sel`,
                                                        style: {
                                                            width: 112
                                                        },
                                                        value: t.mode,
                                                        onChange: t => H(e, {
                                                            mode: t.target.value
                                                        }),
                                                        "aria-label": `Formula mode for ${e.leave_name||e.leave_type}`,
                                                        children: [(0, R.jsx)(`option`, {
                                                            value: `default`,
                                                            children: `Formula`
                                                        }), (0, R.jsx)(`option`, {
                                                            value: `custom`,
                                                            children: `Custom`
                                                        })]
                                                    }), t.mode === "default" && (0, R.jsxs)(R.Fragment, {
                                                        children: [(0, R.jsx)(`span`, {
                                                            style: {
                                                                color: `var(--ink-muted)`
                                                            },
                                                            children: `(`
                                                        }), (0, R.jsxs)(`select`, {
                                                            className: `exi-cell-sel`,
                                                            style: {
                                                                width: 68
                                                            },
                                                            value: t.base,
                                                            onChange: t => H(e, {
                                                                base: t.target.value
                                                            }),
                                                            "aria-label": `Base for ${e.leave_name||e.leave_type}`,
                                                            children: [(0, R.jsx)(`option`, {
                                                                value: `basic`,
                                                                children: `Basic`
                                                            }), (0, R.jsx)(`option`, {
                                                                value: `ctc`,
                                                                children: `CTC`
                                                            })]
                                                        }), (0, R.jsx)(`span`, {
                                                            style: {
                                                                color: `var(--ink-muted)`
                                                            },
                                                            children: `/`
                                                        }), (0, R.jsx)(`select`, {
                                                            className: `exi-cell-sel`,
                                                            style: {
                                                                width: 58
                                                            },
                                                            value: t.noOfDays,
                                                            onChange: t => H(e, {
                                                                noOfDays: t.target.value
                                                            }),
                                                            "aria-label": `Days for ${e.leave_name||e.leave_type}`,
                                                            children: Array.from({
                                                                length: 31
                                                            }, (e, t) => t + 1).map(e => (0, R.jsx)(`option`, {
                                                                value: String(e),
                                                                children: e
                                                            }, e))
                                                        }), (0, R.jsx)(`span`, {
                                                            style: {
                                                                color: `var(--ink-muted)`
                                                            },
                                                            children: `)\xA0× Leave Balance`
                                                        })]
                                                    }), t.mode === `custom` && (0, R.jsx)(`input`, {
                                                        className: `exi-cell-in`,
                                                        style: {
                                                            width: 120
                                                        },
                                                        inputMode: `decimal`,
                                                        placeholder: `Enter Amount`,
                                                        value: t.amount,
                                                        onChange: t => H(e, {
                                                            amount: t.target.value
                                                        }),
                                                        "aria-label": `Custom amount for ${e.leave_name||e.leave_type}`
                                                    })]
                                                }), t.mode === "default" && e.leave_encash_amount > 0 && (0, R.jsxs)(`div`, {
                                                    className: `exi-hint`,
                                                    style: {
                                                        marginTop: 5
                                                    },
                                                    children: [`Current: `, e.leave_encash_amount]
                                                })]
                                            })]
                                        }, e.leave_uu)
                                    }), (!d || d.rows.length === 0) && (0, R.jsx)(`tr`, {
                                        children: (0, R.jsx)(`td`, {
                                            colSpan: 6,
                                            style: {
                                                textAlign: `center`,
                                                color: `var(--ink-muted)`
                                            },
                                            children: `No Earned Leave balance to pay out. Encashment only covers Earned Leave; check Settings → Leave Encashment.`
                                        })
                                    })]
                                })]
                            })
                        })
                    }), !L && !i && (d ? .rows.length ? ? 0) > 0 && (0, R.jsxs)(`div`, {
                        className: `exi-actions`,
                        children: [(0, R.jsx)(`button`, {
                            className: `btn bs`,
                            onClick: n,
                            children: `Cancel`
                        }), (0, R.jsx)(`button`, {
                            className: `btn bp`,
                            onClick: ge,
                            disabled: v.isPending || m.isPending,
                            children: v.isPending ? `Saving…` : `Approve`
                        })]
                    })]
                }), b === `form` && t === `admin` && (0, R.jsx)(wr, {
                    uu: e,
                    settled: c.is_fnf_done,
                    readOnly: i,
                    rehireEditable: L || i
                }), b === `clearance` && (0, R.jsxs)(R.Fragment, {
                    children: [(0, R.jsx)(zr, {
                        uu: e,
                        readOnly: i
                    }), (0, R.jsx)(kr, {
                        uu: e,
                        readOnly: i
                    }), (0, R.jsx)(nr, {
                        uu: e,
                        leaverUu: c.employee.uu ? ? void 0,
                        managerName: c.employee.manager,
                        readOnly: i
                    })]
                }), b === `documents` && L && (0, R.jsx)(xr, {
                    uu: e,
                    role: t,
                    readOnly: i
                }), b === `settlement` && c.status === `approved` && (0, R.jsxs)(R.Fragment, {
                    children: [(0, R.jsx)(dr, {
                        uu: e,
                        status: c.status,
                        readOnly: i
                    }), (0, R.jsx)(rn, {
                        uu: e,
                        hideWhenEmpty: !0
                    })]
                }), b === `interview` && C && (0, R.jsx)(Rr, {
                    uu: e,
                    leaverUu: c.employee.uu ? ? void 0,
                    readOnly: i
                })]
            })
        }), (0, R.jsx)(Ir, {
            uu: e,
            readOnly: i
        }), (0, R.jsx)(_, {
            open: k,
            onOpenChange: A,
            icon: `✅`,
            title: `Approve this exit?`,
            description: t === `admin` ? `Accepting confirms ${c.employee.name}'s last working day as ${W?o(W):`requested`} and starts clearance and handover. You can't undo this; to stop the exit later, use Force Reject.` : `Approving passes ${c.employee.name}'s request on to HR for the final decision.`,
            footer: (0, R.jsxs)(R.Fragment, {
                children: [(0, R.jsx)(`button`, {
                    className: `btn bs`,
                    onClick: () => A(!1),
                    disabled: m.isPending,
                    children: `Cancel`
                }), (0, R.jsx)(`button`, {
                    className: `btn bp`,
                    disabled: m.isPending || se.isPending || de,
                    onClick: () => {
                        A(!1), ye()
                    },
                    children: `Approve`
                })]
            }),
            children: (0, R.jsxs)(R.Fragment, {
                children: [t === `admin` && w === `` && c.rehire_eligible == null ? (0, R.jsx)(`div`, {
                    className: `exi-hint`,
                    children: `Rehire eligibility is not assessed yet. You can set it from the Classification panel until F&F is settled.`
                }) : null, P && I ? (0, R.jsx)(`div`, {
                    className: `exi-hint`,
                    children: `Checking scheduled pay items…`
                }) : null, P && ue && !I ? (0, R.jsx)(`div`, {
                    className: `exi-hint`,
                    role: `alert`,
                    style: {
                        color: `var(--danger)`
                    },
                    children: `Could not load this employee's scheduled pay items, so the exit can't be approved yet. Close and try again.`
                }) : null, F && F.results.length > 0 ? (0, R.jsx)(le, {
                    items: F.results,
                    fnfMonth: F.fnf_month,
                    fnfYear: F.fnf_year,
                    choices: ae,
                    onChoice: (e, t) => oe(n => ({ ...n,
                        [e]: t
                    }))
                }) : null]
            })
        }), (0, R.jsx)(_, {
            open: j !== null,
            onOpenChange: e => {
                e || M(null)
            },
            icon: `⚠️`,
            title: j === `force` ? `Force reject this exit?` : `Reject this request?`,
            description: j === `force` ? `${c.employee.name}'s accepted exit will be cancelled and clearance stops. This is allowed only until the full & final settlement is generated.` : `${c.employee.name}'s request will be rejected and they will be notified.`,
            footer: (0, R.jsxs)(R.Fragment, {
                children: [(0, R.jsx)(`button`, {
                    className: `btn bs`,
                    onClick: () => M(null),
                    children: `Cancel`
                }), (0, R.jsx)(`button`, {
                    className: `btn`,
                    style: {
                        background: `var(--danger)`,
                        color: `#fff`,
                        border: `none`
                    },
                    disabled: h.isPending || g.isPending,
                    onClick: () => {
                        let e = j;
                        M(null), e === `force` ? Se() : e === `reject` && xe()
                    },
                    children: j === `force` ? `Force Reject` : `Reject`
                })]
            }),
            children: (0, R.jsx)(`div`, {})
        })]
    })
}

function Br({
    focus: e
} = {}) {
    let [t, n] = (0, B.useState)(`approvals`), [r, i] = (0, B.useState)(null), a = Hn(`team`, `approvals`, {
        status: `pending`
    }), o = Hn(`team`, `logs`, {
        status: `actioned`
    }), s = Un(), c = s.isLoading || s.isError ? null : s.data ? .pending_approvals ? ? null;
    return (0, R.jsxs)(`div`, {
        className: `role-panel active`,
        id: `exi-manager`,
        children: [(0, R.jsxs)(`div`, {
            className: `p2-hdr`,
            children: [(0, R.jsx)(`div`, {
                className: `p2-hdr-top`,
                children: (0, R.jsxs)(`div`, {
                    className: `p2-title`,
                    children: [(0, R.jsx)(`h2`, {
                        children: `E-Exit`
                    }), (0, R.jsx)(`div`, {
                        style: {
                            marginLeft: 14
                        },
                        children: (0, R.jsx)(`p`, {
                            children: `Review & act on your team's resignations`
                        })
                    })]
                })
            }), (0, R.jsxs)(`div`, {
                className: `p2-subtabs`,
                children: [(0, R.jsxs)(`button`, {
                    className: `p2-stab ${t===`approvals`?`active`:``}`,
                    onClick: () => {
                        n(`approvals`), i(null)
                    },
                    children: [`Approvals`, c != null && (0, R.jsx)(`span`, {
                        className: `p2-stab-n`,
                        children: c
                    })]
                }), (0, R.jsx)(`button`, {
                    className: `p2-stab ${t===`logs`?`active`:``}`,
                    onClick: () => {
                        n(`logs`), i(null)
                    },
                    children: `Logs`
                })]
            })]
        }), (0, R.jsxs)(`div`, {
            className: `screen active`,
            children: [(0, R.jsx)(Kt, {
                focus: e
            }), (0, R.jsx)(Xt, {
                focus: e
            }), t === `approvals` && (r ? (0, R.jsx)(Z, {
                uu: r,
                role: `manager`,
                onBack: () => i(null)
            }) : (0, R.jsxs)(R.Fragment, {
                children: [(0, R.jsx)(Yn, {
                    variant: `manager`
                }), (0, R.jsx)(Jn, {
                    title: `Team exit requests`,
                    variant: `approvals`,
                    showActionDate: !0,
                    rows: a.rows,
                    totalRows: a.total,
                    loading: a.list.isLoading,
                    onOpen: i,
                    emptyState: c === 0 ? `No resignations from your team need your approval. You'll get an email when someone in your team resigns.` : void 0,
                    ...a.tableProps
                })]
            })), t === `logs` && (r ? (0, R.jsx)(Z, {
                uu: r,
                role: `manager`,
                readOnly: !0,
                onBack: () => i(null)
            }) : (0, R.jsx)(Jn, {
                title: `Exit logs`,
                variant: `logs`,
                rows: o.rows,
                totalRows: o.total,
                loading: o.list.isLoading,
                onOpen: i,
                ...o.tableProps
            }))]
        })]
    })
}

function Vr() {
    return a({
        queryKey: [`exit`, `notice-recovery`],
        queryFn: () => H(`/settings/notice-recovery/`, mt),
        staleTime: 6e4
    })
}

function Hr() {
    let e = i();
    return o({
        mutationFn: e => U(`PUT`, `/settings/notice-recovery/`, e, mt),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [`exit`, `notice-recovery`]
            }), e.invalidateQueries({
                queryKey: [`exit`, `settlement`]
            })
        }
    })
}
var Ur = Array.from({
        length: 31
    }, (e, t) => t + 1),
    Q = {
        width: 30,
        height: 30,
        borderRadius: 8,
        border: `1px solid rgba(15,18,30,.14)`,
        background: `rgba(255,255,255,.85)`,
        cursor: `pointer`,
        display: `inline-flex`,
        alignItems: `center`,
        justifyContent: `center`,
        fontSize: 14,
        color: `var(--ink)`,
        flexShrink: 0
    };

function Wr() {
    let {
        toast: e
    } = p(), {
        data: t,
        isLoading: n
    } = Ar(), r = jr(), [i, a] = (0, B.useState)(!1), [o, s] = (0, B.useState)(`basic`), [c, l] = (0, B.useState)(30);
    if ((0, B.useEffect)(() => {
            t && !i && (s(t.base || `basic`), l(t.no_of_days || 30))
        }, [t, i]), n || !t) return (0, R.jsx)(`div`, {
        style: {
            padding: `10px 4px`,
            color: `var(--ink-muted)`,
            fontSize: 12.5
        },
        children: `Loading formula…`
    });
    let u = `(${t.base===`ctc`?`CTC`:`Basic`} / ${t.no_of_days}) × Leave Balance`;

    function d() {
        r.mutate({
            base: o,
            no_of_days: c
        }, {
            onSuccess: () => {
                a(!1), e({
                    title: `Formula saved`,
                    message: u,
                    variant: `success`
                })
            },
            onError: () => e({
                title: `Could not save formula`,
                message: `Please try again.`,
                variant: `error`
            })
        })
    }
    let f = () => {
        s(t.base || `basic`), l(t.no_of_days || 30), a(!1)
    };
    return (0, R.jsx)(`div`, {
        style: {
            padding: `12px 4px 4px`
        },
        children: (0, R.jsxs)(`div`, {
            className: `p2-set-row`,
            style: {
                borderBottom: `none`,
                alignItems: `center`,
                gap: 12
            },
            children: [(0, R.jsxs)(`div`, {
                children: [(0, R.jsx)(`div`, {
                    className: `p2-set-lbl`,
                    children: `Earned Leave`
                }), (0, R.jsx)(`span`, {
                    className: `p2-set-hint`,
                    children: `Formula used to compute encashment`
                })]
            }), (0, R.jsx)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 8,
                    marginLeft: `auto`,
                    whiteSpace: `nowrap`
                },
                children: i ? (0, R.jsxs)(R.Fragment, {
                    children: [(0, R.jsx)(`span`, {
                        style: {
                            color: `var(--ink-muted)`
                        },
                        children: `(`
                    }), (0, R.jsxs)(`select`, {
                        className: `exi-cell-sel`,
                        style: {
                            width: 80
                        },
                        value: o,
                        onChange: e => s(e.target.value),
                        "aria-label": `Base`,
                        children: [(0, R.jsx)(`option`, {
                            value: `basic`,
                            children: `Basic`
                        }), (0, R.jsx)(`option`, {
                            value: `ctc`,
                            children: `CTC`
                        })]
                    }), (0, R.jsx)(`span`, {
                        style: {
                            color: `var(--ink-muted)`
                        },
                        children: `/`
                    }), (0, R.jsx)(`select`, {
                        className: `exi-cell-sel`,
                        style: {
                            width: 64
                        },
                        value: c,
                        onChange: e => l(Number(e.target.value)),
                        "aria-label": `Number of days`,
                        children: Ur.map(e => (0, R.jsx)(`option`, {
                            value: e,
                            children: e
                        }, e))
                    }), (0, R.jsx)(`span`, {
                        style: {
                            color: `var(--ink-muted)`
                        },
                        children: `)\xA0× Leave Balance`
                    }), (0, R.jsx)(`button`, {
                        style: { ...Q,
                            borderColor: `var(--success)`,
                            color: `#fff`,
                            background: `var(--success)`
                        },
                        onClick: d,
                        disabled: r.isPending,
                        "aria-label": `Save formula`,
                        title: `Save`,
                        children: r.isPending ? (0, R.jsx)(`span`, {
                            className: `exi-spin`,
                            style: {
                                width: 14,
                                height: 14,
                                border: `2px solid rgba(255,255,255,.45)`,
                                borderTopColor: `#fff`,
                                borderRadius: `50%`,
                                display: `inline-block`
                            }
                        }) : `✓`
                    }), (0, R.jsx)(`button`, {
                        style: Q,
                        onClick: f,
                        disabled: r.isPending,
                        "aria-label": `Cancel`,
                        title: `Cancel`,
                        children: `✕`
                    })]
                }) : (0, R.jsxs)(R.Fragment, {
                    children: [(0, R.jsx)(`span`, {
                        style: {
                            fontSize: 13,
                            fontWeight: 600
                        },
                        children: u
                    }), (0, R.jsx)(`button`, {
                        style: Q,
                        onClick: () => a(!0),
                        "aria-label": `Edit formula`,
                        title: `Edit`,
                        children: `✎`
                    })]
                })
            })]
        })
    })
}

function Gr() {
    let {
        toast: e
    } = p(), {
        data: t,
        isLoading: n
    } = Vr(), r = Hr(), [i, a] = (0, B.useState)(!1), [o, s] = (0, B.useState)(`basic`), [c, l] = (0, B.useState)(30), [u, d] = (0, B.useState)(!0);
    if ((0, B.useEffect)(() => {
            t && !i && (s(t.base || `basic`), l(t.no_of_days || 30), d(t.configured ? t.is_active : !0))
        }, [t, i]), n || !t) return (0, R.jsx)(`div`, {
        style: {
            padding: `10px 4px`,
            color: `var(--ink-muted)`,
            fontSize: 12.5
        },
        children: `Loading formula…`
    });
    if (!t.schema_ready) return null;
    let f = `(${(t.base||o)===`ctc`?`CTC`:`Basic`} / ${t.no_of_days||c}) × Shortfall Days`,
        h = t.configured ? f : `Not configured`;

    function g(t) {
        r.mutate({
            base: o,
            no_of_days: c,
            is_active: t
        }, {
            onSuccess: () => {
                a(!1), e({
                    title: t ? `Notice recovery on` : `Notice recovery off`,
                    message: t ? f : `Nothing will be recovered.`,
                    variant: `success`
                })
            },
            onError: () => e({
                title: `Could not save formula`,
                message: `Please try again.`,
                variant: `error`
            })
        })
    }
    let _ = () => {
        s(t.base || `basic`), l(t.no_of_days || 30), d(t.configured ? t.is_active : !0), a(!1)
    };
    return (0, R.jsx)(`div`, {
        style: {
            padding: `12px 4px 4px`
        },
        children: (0, R.jsxs)(`div`, {
            className: `p2-set-row`,
            style: {
                borderBottom: `none`,
                alignItems: `center`,
                gap: 12
            },
            children: [(0, R.jsxs)(`div`, {
                children: [(0, R.jsx)(`div`, {
                    className: `p2-set-lbl`,
                    children: `Notice Recovery`
                }), (0, R.jsx)(`span`, {
                    className: `p2-set-hint`,
                    children: `When on, unserved notice days are deducted from F&F at the rate below.`
                })]
            }), (0, R.jsx)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 8,
                    marginLeft: `auto`,
                    whiteSpace: `nowrap`
                },
                children: i ? (0, R.jsxs)(R.Fragment, {
                    children: [(0, R.jsx)(`span`, {
                        style: {
                            color: `var(--ink-muted)`
                        },
                        children: `(`
                    }), (0, R.jsxs)(`select`, {
                        className: `exi-cell-sel`,
                        style: {
                            width: 80
                        },
                        value: o,
                        onChange: e => s(e.target.value),
                        "aria-label": `Notice recovery base`,
                        children: [(0, R.jsx)(`option`, {
                            value: `basic`,
                            children: `Basic`
                        }), (0, R.jsx)(`option`, {
                            value: `ctc`,
                            children: `CTC`
                        })]
                    }), (0, R.jsx)(`span`, {
                        style: {
                            color: `var(--ink-muted)`
                        },
                        children: `/`
                    }), (0, R.jsx)(`select`, {
                        className: `exi-cell-sel`,
                        style: {
                            width: 64
                        },
                        value: c,
                        onChange: e => l(Number(e.target.value)),
                        "aria-label": `Notice recovery number of days`,
                        children: Ur.map(e => (0, R.jsx)(`option`, {
                            value: e,
                            children: e
                        }, e))
                    }), (0, R.jsx)(`span`, {
                        style: {
                            color: `var(--ink-muted)`
                        },
                        children: `)\xA0× Shortfall Days`
                    }), (0, R.jsx)(`span`, {
                        style: {
                            fontSize: 12,
                            fontWeight: 700,
                            minWidth: 22
                        },
                        children: u ? `On` : `Off`
                    }), (0, R.jsx)(m, {
                        checked: u,
                        onChange: d,
                        disabled: r.isPending,
                        label: `Notice recovery`,
                        children: (0, R.jsx)(`span`, {
                            className: `p2-sw-track`
                        })
                    }), (0, R.jsx)(`button`, {
                        style: { ...Q,
                            borderColor: `var(--success)`,
                            color: `#fff`,
                            background: `var(--success)`
                        },
                        onClick: () => g(u),
                        disabled: r.isPending,
                        "aria-label": `Save notice recovery formula`,
                        title: `Save`,
                        children: r.isPending ? (0, R.jsx)(`span`, {
                            className: `exi-spin`,
                            style: {
                                width: 14,
                                height: 14,
                                border: `2px solid rgba(255,255,255,.45)`,
                                borderTopColor: `#fff`,
                                borderRadius: `50%`,
                                display: `inline-block`
                            }
                        }) : `✓`
                    }), (0, R.jsx)(`button`, {
                        style: Q,
                        onClick: _,
                        disabled: r.isPending,
                        "aria-label": `Cancel`,
                        title: `Cancel`,
                        children: `✕`
                    })]
                }) : (0, R.jsxs)(R.Fragment, {
                    children: [(0, R.jsx)(`span`, {
                        style: {
                            fontSize: 13,
                            fontWeight: 600,
                            opacity: t.is_active ? 1 : .6
                        },
                        children: h
                    }), (0, R.jsx)(`button`, {
                        style: Q,
                        onClick: () => a(!0),
                        "aria-label": `Edit notice recovery formula`,
                        title: `Edit`,
                        children: `✎`
                    }), t.configured && (0, R.jsxs)(R.Fragment, {
                        children: [(0, R.jsx)(`span`, {
                            style: {
                                fontSize: 12,
                                fontWeight: 700,
                                minWidth: 22
                            },
                            children: t.is_active ? `On` : `Off`
                        }), (0, R.jsx)(m, {
                            checked: t.is_active,
                            onChange: e => g(e),
                            disabled: r.isPending,
                            label: `Notice recovery`,
                            children: (0, R.jsx)(`span`, {
                                className: `p2-sw-track`
                            })
                        })]
                    })]
                })
            })]
        })
    })
}
var Kr = [{
        key: `leave_encash`,
        label: `Leave Encashment`,
        hint: `Pays out the unused Earned Leave balance in F&F at the rate below. Other leave types aren't encashed.`
    }, {
        key: `salary_on_hold`,
        label: `Salary On Hold`,
        hint: `Holds the leaver's salary for the last-working-day month in payroll once the exit is accepted; it is paid through Full & Final.`
    }, {
        key: `asset_check_list`,
        label: `Asset Checklist`,
        hint: `Require asset recovery before exit.`
    }, {
        key: `dept_clearance`,
        label: `Department Clearance`,
        hint: `Route clearance to department authorities.`
    }, {
        key: `exit_interview`,
        label: `Exit Interview`,
        hint: `Collect feedback from exiting employees`
    }],
    qr = new Set([`asset_check_list`, `dept_clearance`]);

function Jr() {
    let {
        toast: e
    } = p(), {
        data: t,
        isLoading: n
    } = It(), r = Rt();

    function i(n) {
        !t || qr.has(n) || r.mutate({
            [n]: !t[n]
        }, {
            onSuccess: () => e({
                title: `Settings updated`,
                message: ``,
                variant: `success`
            }),
            onError: () => e({
                title: `Could not update`,
                message: `Please try again.`,
                variant: `error`
            })
        })
    }
    return n || !t ? (0, R.jsx)(`div`, {
        className: `p2-card`,
        style: {
            textAlign: `center`,
            color: `var(--ink-muted)`
        },
        children: `Loading…`
    }) : (0, R.jsx)(`div`, {
        className: `p2-card`,
        children: Kr.map(e => (0, R.jsxs)(`div`, {
            children: [(0, R.jsxs)(`div`, {
                className: `p2-set-row`,
                children: [(0, R.jsxs)(`div`, {
                    children: [(0, R.jsx)(`div`, {
                        className: `p2-set-lbl`,
                        id: `exit-sw-${e.key}`,
                        children: e.label
                    }), (0, R.jsx)(`span`, {
                        className: `p2-set-hint`,
                        children: e.hint
                    }), qr.has(e.key) && (0, R.jsx)(`span`, {
                        className: `p2-set-hint`,
                        style: {
                            display: `block`
                        },
                        children: `Always applied: the F&F settlement waits for department clearances and asset returns.`
                    })]
                }), (0, R.jsx)(m, {
                    checked: qr.has(e.key) ? !0 : t[e.key],
                    disabled: qr.has(e.key),
                    onChange: () => i(e.key),
                    labelledBy: `exit-sw-${e.key}`,
                    children: (0, R.jsx)(`span`, {
                        className: `p2-sw-track`
                    })
                })]
            }), e.key === `leave_encash` && t.leave_encash && (0, R.jsx)(Wr, {}), e.key === `salary_on_hold` && (0, R.jsx)(Gr, {})]
        }, e.key))
    })
}

function Yr() {
    return a({
        queryKey: [`exit`, `authorities`],
        queryFn: () => H(`/settings/authorities/`, Ge),
        staleTime: 6e4
    })
}

function Xr() {
    let e = i();
    return o({
        mutationFn: e => U(`POST`, `/settings/authorities/`, e),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`exit`, `authorities`]
        })
    })
}

function Zr() {
    let e = i();
    return o({
        mutationFn: e => U(`DELETE`, `/settings/authorities/`, {
            uu: e
        }),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`exit`, `authorities`]
        })
    })
}

function Qr() {
    let {
        toast: e
    } = p(), {
        data: t,
        isLoading: n
    } = Yr(), r = N(), i = Xr(), a = Zr(), [o, s] = (0, B.useState)(``), [c, l] = (0, B.useState)(``), [u, d] = (0, B.useState)(null);
    if (n || !t) return (0, R.jsx)(`div`, {
        className: `p2-card`,
        style: {
            textAlign: `center`,
            color: `var(--ink-muted)`
        },
        children: `Loading…`
    });
    let f = r.data ? ? [],
        m = Array.from(t.authorities.reduce((e, t) => {
            let n = e.get(t.department_name) ? ? [];
            return n.push(t), e.set(t.department_name, n), e
        }, new Map));

    function h() {
        if (!o || !c) {
            e({
                title: `Pick both`,
                message: `Choose a department and an authority.`,
                variant: `error`
            });
            return
        }
        i.mutate({
            department: o,
            authority: c
        }, {
            onSuccess: () => {
                s(``), l(``), e({
                    title: `Signatory added`,
                    variant: `success`
                })
            },
            onError: () => e({
                title: `Could not save`,
                message: `Please try again.`,
                variant: `error`
            })
        })
    }
    return (0, R.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, R.jsx)(g, {
            open: !!u,
            title: `Remove '${u?.authority_name??``}' from ${u?.department_name??``}?`,
            message: `Exits already using it keep their copy.`,
            confirmLabel: `Remove`,
            variant: `danger`,
            onConfirm: () => {
                u && a.mutate(u.uu, {
                    onSuccess: () => e({
                        title: `Signatory removed`,
                        variant: `success`
                    }),
                    onError: t => e({
                        title: `Could not remove`,
                        message: t instanceof Error ? t.message : `Please try again.`,
                        variant: `error`
                    })
                })
            },
            onCancel: () => d(null)
        }), (0, R.jsx)(`div`, {
            className: `p2-card-title`,
            children: `Department clearance authorities`
        }), (0, R.jsx)(`div`, {
            style: {
                fontSize: 12.5,
                color: `var(--ink-subtle)`,
                marginBottom: 14
            },
            children: `Each person here must sign off their department (e.g. IT for the laptop, Finance for advances) before an exit's F&F can be released. Adding anyone makes this step mandatory for every exit.`
        }), (0, R.jsx)(`div`, {
            className: `p2-tbl`,
            children: (0, R.jsx)(`div`, {
                className: `exi-tbl-scroll`,
                children: (0, R.jsxs)(`table`, {
                    children: [(0, R.jsx)(`thead`, {
                        children: (0, R.jsxs)(`tr`, {
                            children: [(0, R.jsx)(`th`, {
                                children: `Department`
                            }), (0, R.jsx)(`th`, {
                                children: `Who can sign off`
                            }), (0, R.jsx)(`th`, {
                                style: {
                                    textAlign: `right`
                                },
                                children: `Action`
                            })]
                        })
                    }), (0, R.jsxs)(`tbody`, {
                        children: [m.map(([e, t]) => t.map((t, n) => (0, R.jsxs)(`tr`, {
                            children: [(0, R.jsx)(`td`, {
                                style: {
                                    fontWeight: n === 0 ? 600 : 400
                                },
                                children: n === 0 ? e : ``
                            }), (0, R.jsx)(`td`, {
                                children: t.authority_name
                            }), (0, R.jsx)(`td`, {
                                style: {
                                    textAlign: `right`
                                },
                                children: (0, R.jsx)(`button`, {
                                    className: `exi-link`,
                                    disabled: a.isPending,
                                    "aria-label": `Remove ${t.authority_name} from ${e}`,
                                    onClick: () => d(t),
                                    children: `Remove`
                                })
                            })]
                        }, t.uu))), t.authorities.length === 0 && (0, R.jsx)(`tr`, {
                            children: (0, R.jsx)(`td`, {
                                colSpan: 3,
                                style: {
                                    textAlign: `center`,
                                    color: `var(--ink-muted)`
                                },
                                children: `No authorities configured yet.`
                            })
                        })]
                    })]
                })
            })
        }), (0, R.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                marginTop: 14,
                flexWrap: `wrap`,
                alignItems: `center`
            },
            children: [(0, R.jsxs)(`select`, {
                className: `exi-cell-sel`,
                value: o,
                onChange: e => s(e.target.value),
                "aria-label": `Department`,
                style: {
                    minWidth: 180
                },
                children: [(0, R.jsx)(`option`, {
                    value: ``,
                    children: `Select department…`
                }), t.departments.map(e => (0, R.jsx)(`option`, {
                    value: e.uu,
                    children: e.name
                }, e.uu))]
            }), (0, R.jsxs)(`select`, {
                className: `exi-cell-sel`,
                value: c,
                onChange: e => l(e.target.value),
                "aria-label": `Authority`,
                style: {
                    minWidth: 200
                },
                children: [(0, R.jsx)(`option`, {
                    value: ``,
                    children: r.isLoading ? `Loading people…` : `Select person…`
                }), f.map(e => (0, R.jsxs)(`option`, {
                    value: e.uu,
                    children: [e.label, e.employee_number ? ` · ${e.employee_number}` : ``]
                }, e.uu))]
            }), (0, R.jsx)(`button`, {
                className: `btn bp bsm`,
                onClick: h,
                disabled: i.isPending || !o || !c,
                children: `+ Add signatory`
            })]
        })]
    })
}

function $r(e) {
    return a({
        queryKey: [`exit`, `analytics`, e],
        queryFn: () => H(`/analytics/?months=${e}`, lt),
        staleTime: 6e4
    })
}
var ei = [3, 6, 12, 24];

function ti() {
    let [e, t] = (0, B.useState)(12), {
        data: n,
        isLoading: r,
        isError: i
    } = $r(e), {
        fmtDate: a
    } = ne();
    if (r) return (0, R.jsx)(`div`, {
        className: `p2-card`,
        style: {
            textAlign: `center`,
            color: `var(--ink-muted)`
        },
        children: `Loading…`
    });
    if (i || !n) return (0, R.jsx)(`div`, {
        className: `p2-card`,
        style: {
            textAlign: `center`,
            color: `var(--ink-muted)`,
            padding: `28px 20px`
        },
        children: `Could not load exit analytics. Please try again.`
    });
    let o = a(n.window ? .from ? ? n.from),
        s = a(n.window ? .to ? ? n.to),
        c = n.upcoming_count ? ? 0,
        l = Math.max(1, ...n.by_month.map(e => e.count));
    return (0, R.jsxs)(`div`, {
        children: [(0, R.jsxs)(`div`, {
            className: `p2-card`,
            style: {
                marginBottom: 14
            },
            children: [(0, R.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 12,
                    flexWrap: `wrap`
                },
                children: [(0, R.jsx)(`div`, {
                    className: `p2-card-title`,
                    style: {
                        margin: 0,
                        flex: 1
                    },
                    children: `Exit analytics`
                }), (0, R.jsx)(`select`, {
                    className: `exi-cell-sel`,
                    "aria-label": `Time window`,
                    value: e,
                    onChange: e => t(Number(e.target.value)),
                    children: ei.map(e => (0, R.jsxs)(`option`, {
                        value: e,
                        children: [`Last `, e, ` months`]
                    }, e))
                })]
            }), (0, R.jsxs)(`div`, {
                style: {
                    fontSize: 12,
                    color: `var(--ink-subtle)`,
                    marginTop: 6
                },
                children: [`Exits whose last working day falls between `, o, ` and `, s, `.`, c > 0 && n.total_exits > 0 && (0, R.jsxs)(R.Fragment, {
                    children: [` `, c, ` more accepted `, c === 1 ? `exit has` : `exits have`, ` a last working day still ahead.`]
                })]
            })]
        }), n.total_exits === 0 ? (0, R.jsx)(`div`, {
            className: `p2-card`,
            style: {
                textAlign: `center`,
                color: `var(--ink-muted)`,
                padding: `28px 20px`
            },
            children: c > 0 ? (0, R.jsxs)(R.Fragment, {
                children: [(0, R.jsxs)(`div`, {
                    style: {
                        fontSize: 13.5,
                        fontWeight: 700,
                        marginBottom: 6
                    },
                    children: [`No exits with a last working day between `, o, ` and `, s, `.`]
                }), (0, R.jsxs)(`div`, {
                    style: {
                        fontSize: 12.5
                    },
                    children: [c, ` accepted `, c === 1 ? `exit has` : `exits have`, ` a last working day still ahead.`]
                })]
            }) : (0, R.jsxs)(R.Fragment, {
                children: [(0, R.jsx)(`div`, {
                    style: {
                        fontSize: 13.5,
                        fontWeight: 700,
                        marginBottom: 6
                    },
                    children: `No exits in this period`
                }), (0, R.jsx)(`div`, {
                    style: {
                        fontSize: 12.5
                    },
                    children: `Nothing to analyse yet — try a longer window.`
                })]
            })
        }) : (0, R.jsxs)(R.Fragment, {
            children: [(0, R.jsxs)(`div`, {
                className: `exi-tiles`,
                style: {
                    display: `grid`,
                    gridTemplateColumns: `repeat(auto-fit,minmax(150px,1fr))`,
                    gap: 12,
                    marginBottom: 14
                },
                children: [(0, R.jsx)(ni, {
                    label: `Total exits`,
                    value: String(n.total_exits)
                }), (0, R.jsx)(ni, {
                    label: `Regrettable · by reason`,
                    value: String(n.regrettable),
                    hint: `${n.regrettable_pct}% of exits · inferred from Reason for Leaving`,
                    accent: !0
                }), (0, R.jsx)(ni, {
                    label: `Non-regrettable · by reason`,
                    value: String(n.non_regrettable)
                })]
            }), (0, R.jsxs)(`div`, {
                style: {
                    fontSize: 12.5,
                    color: `var(--ink-subtle)`,
                    margin: `0 0 10px`,
                    lineHeight: 1.55
                },
                children: [(0, R.jsx)(`b`, {
                    style: {
                        color: `var(--ink)`
                    },
                    children: `HR classification — a separate judgement.`
                }), ` `, `The tiles above infer regrettable from the reason code. These count only what HR explicitly classified, so the two rows will not match, and a difference between them is expected rather than a fault.`]
            }), (0, R.jsxs)(`div`, {
                className: `exi-tiles`,
                style: {
                    display: `grid`,
                    gridTemplateColumns: `repeat(auto-fit,minmax(150px,1fr))`,
                    gap: 12,
                    marginBottom: 14
                },
                children: [(0, R.jsx)(ni, {
                    label: `Regrettable share · HR-classified`,
                    value: `${n.regrettable_share_pct}%`,
                    hint: n.classified_voluntary === 0 ? `no voluntary exits classified yet — nothing to measure` : `${n.classified_regrettable} of ${n.classified_voluntary} classified voluntary`,
                    accent: !0
                }), (0, R.jsx)(ni, {
                    label: `Classification coverage`,
                    value: `${n.classification_coverage_pct}%`,
                    hint: n.classification_coverage_pct === 0 ? `no classification answers filled in yet` : n.classification_coverage_pct < 100 ? `of reason / regrettable / rehire answers filled in` : `every exit fully classified`
                })]
            }), (0, R.jsxs)(`div`, {
                className: `p2-card`,
                style: {
                    marginBottom: 14
                },
                children: [(0, R.jsx)(`div`, {
                    className: `p2-card-title`,
                    children: `Exits by month`
                }), (0, R.jsx)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `flex-end`,
                        gap: 6,
                        height: 120,
                        marginTop: 8
                    },
                    children: n.by_month.map(e => (0, R.jsxs)(`div`, {
                        style: {
                            flex: 1,
                            display: `flex`,
                            flexDirection: `column`,
                            alignItems: `center`,
                            gap: 4
                        },
                        children: [(0, R.jsx)(`div`, {
                            style: {
                                fontSize: 10.5,
                                color: `var(--ink-subtle)`,
                                fontVariantNumeric: `tabular-nums`
                            },
                            children: e.count || ``
                        }), (0, R.jsx)(`div`, {
                            role: `img`,
                            "aria-label": `${e.month}: ${e.count} exits`,
                            style: {
                                width: `100%`,
                                height: e.count ? `${Math.round(e.count/l*88)}px` : `2px`,
                                minHeight: 2,
                                background: e.count ? `var(--brand, #5b5bff)` : `rgba(15,18,30,.15)`,
                                borderRadius: `3px 3px 0 0`
                            }
                        }), (0, R.jsx)(`div`, {
                            style: {
                                fontSize: 10,
                                color: `var(--ink-muted)`
                            },
                            children: e.month.slice(5)
                        })]
                    }, e.month))
                })]
            }), (0, R.jsxs)(`div`, {
                style: {
                    display: `grid`,
                    gridTemplateColumns: `repeat(auto-fit,minmax(280px,1fr))`,
                    gap: 14
                },
                children: [(0, R.jsxs)(`div`, {
                    className: `p2-card`,
                    children: [(0, R.jsx)(`div`, {
                        className: `p2-card-title`,
                        children: `Reason for leaving`
                    }), (0, R.jsx)(`div`, {
                        className: `p2-tbl`,
                        children: (0, R.jsx)(`div`, {
                            className: `exi-tbl-scroll`,
                            children: (0, R.jsxs)(`table`, {
                                children: [(0, R.jsx)(`thead`, {
                                    children: (0, R.jsxs)(`tr`, {
                                        children: [(0, R.jsx)(`th`, {
                                            children: `Reason`
                                        }), (0, R.jsx)(`th`, {
                                            style: {
                                                textAlign: `right`
                                            },
                                            children: `Exits`
                                        }), (0, R.jsx)(`th`, {
                                            style: {
                                                textAlign: `right`
                                            },
                                            children: `Type`
                                        })]
                                    })
                                }), (0, R.jsx)(`tbody`, {
                                    children: n.by_reason.map(e => (0, R.jsxs)(`tr`, {
                                        children: [(0, R.jsx)(`td`, {
                                            children: e.label
                                        }), (0, R.jsx)(`td`, {
                                            style: {
                                                textAlign: `right`,
                                                fontVariantNumeric: `tabular-nums`
                                            },
                                            children: e.count
                                        }), (0, R.jsx)(`td`, {
                                            style: {
                                                textAlign: `right`
                                            },
                                            children: (0, R.jsx)(`span`, {
                                                className: `chip ${e.regrettable?`cl`:`cp`}`,
                                                style: {
                                                    fontSize: 11
                                                },
                                                children: e.regrettable ? `Regrettable` : `Expected`
                                            })
                                        })]
                                    }, e.code || `none`))
                                })]
                            })
                        })
                    })]
                }), (0, R.jsxs)(`div`, {
                    className: `p2-card`,
                    children: [(0, R.jsx)(`div`, {
                        className: `p2-card-title`,
                        children: `Department`
                    }), (0, R.jsx)(`div`, {
                        className: `p2-tbl`,
                        children: (0, R.jsx)(`div`, {
                            className: `exi-tbl-scroll`,
                            children: (0, R.jsxs)(`table`, {
                                children: [(0, R.jsx)(`thead`, {
                                    children: (0, R.jsxs)(`tr`, {
                                        children: [(0, R.jsx)(`th`, {
                                            children: `Department`
                                        }), (0, R.jsx)(`th`, {
                                            style: {
                                                textAlign: `right`
                                            },
                                            children: `Exits`
                                        })]
                                    })
                                }), (0, R.jsx)(`tbody`, {
                                    children: n.by_department.map(e => (0, R.jsxs)(`tr`, {
                                        children: [(0, R.jsx)(`td`, {
                                            children: e.department
                                        }), (0, R.jsx)(`td`, {
                                            style: {
                                                textAlign: `right`,
                                                fontVariantNumeric: `tabular-nums`
                                            },
                                            children: e.count
                                        })]
                                    }, e.department))
                                })]
                            })
                        })
                    })]
                })]
            })]
        })]
    })
}

function ni({
    label: e,
    value: t,
    hint: n,
    accent: r
}) {
    return (0, R.jsxs)(`div`, {
        className: `p2-card`,
        style: {
            padding: `14px 16px`
        },
        children: [(0, R.jsx)(`div`, {
            style: {
                fontSize: 11.5,
                color: `var(--ink-subtle)`,
                fontWeight: 700,
                textTransform: `uppercase`,
                letterSpacing: `.04em`
            },
            children: e
        }), (0, R.jsx)(`div`, {
            style: {
                fontSize: 26,
                fontWeight: 800,
                marginTop: 4,
                fontVariantNumeric: `tabular-nums`,
                color: r ? `var(--danger, #b3382c)` : `inherit`
            },
            children: t
        }), n && (0, R.jsx)(`div`, {
            style: {
                fontSize: 11.5,
                color: `var(--ink-subtle)`,
                marginTop: 2
            },
            children: n
        })]
    })
}

function ri() {
    return a({
        queryKey: [`exit`, `letter-templates`],
        queryFn: () => H(`/settings/letter-templates/`, st),
        staleTime: 3e4
    })
}

function ii() {
    let e = i();
    return o({
        mutationFn: e => U(`PUT`, `/settings/letter-templates/`, e, ot),
        onSuccess: t => {
            e.setQueryData([`exit`, `letter-templates`], e => e && { ...e,
                templates: e.templates.map(e => e.kind === t.kind ? t : e)
            })
        }
    })
}

function ai() {
    return o({
        mutationFn: e => U(`POST`, `/settings/letter-templates/preview/`, e, ct)
    })
}
var oi = e => L.sanitize(e),
    si = {
        minWidth: 28,
        height: 28,
        padding: `0 8px`,
        borderRadius: 7,
        border: `1px solid rgba(15,18,30,.14)`,
        background: `rgba(255,255,255,.85)`,
        cursor: `pointer`,
        fontSize: 12.5,
        color: `var(--ink)`
    },
    ci = e => e.preventDefault(),
    li = [
        [{
            label: `B`,
            title: `Bold`,
            run: [`bold`],
            style: {
                fontWeight: 800
            }
        }, {
            label: `I`,
            title: `Italic`,
            run: [`italic`],
            style: {
                fontStyle: `italic`
            }
        }, {
            label: `U`,
            title: `Underline`,
            run: [`underline`],
            style: {
                textDecoration: `underline`
            }
        }],
        [{
            label: `H1`,
            title: `Heading 1`,
            run: [`formatBlock`, `<h1>`]
        }, {
            label: `H2`,
            title: `Heading 2`,
            run: [`formatBlock`, `<h2>`]
        }, {
            label: `¶`,
            title: `Paragraph`,
            run: [`formatBlock`, `<p>`]
        }],
        [{
            label: `• List`,
            title: `Bullet list`,
            run: [`insertUnorderedList`]
        }, {
            label: `1. List`,
            title: `Numbered list`,
            run: [`insertOrderedList`]
        }],
        [{
            label: `Left`,
            title: `Align left`,
            run: [`justifyLeft`]
        }, {
            label: `Center`,
            title: `Align center`,
            run: [`justifyCenter`]
        }, {
            label: `Right`,
            title: `Align right`,
            run: [`justifyRight`]
        }],
        [{
            label: `Undo`,
            title: `Undo`,
            run: [`undo`]
        }, {
            label: `Redo`,
            title: `Redo`,
            run: [`redo`]
        }]
    ];

function ui({
    label: e,
    value: t,
    onChange: n,
    mergeFields: r = []
}) {
    let [i, a] = (0, B.useState)(!1), [o, s] = (0, B.useState)(!1), [c, l] = (0, B.useState)(`https://`), u = (0, B.useRef)(null), d = (0, B.useRef)(null), f = (0, B.useRef)(null), p = (0, B.useRef)(null);
    (0, B.useEffect)(() => {
        let e = u.current;
        i || !e || t === f.current || (e.innerHTML = oi(t), f.current = t)
    }, [t, i]);

    function m() {
        let e = u.current;
        if (!e) return;
        let t = e.innerHTML,
            r = oi(t);
        if (r !== t) {
            e.innerHTML = r;
            let t = window.getSelection(),
                n = document.createRange();
            n.selectNodeContents(e), n.collapse(!1), t ? .removeAllRanges(), t ? .addRange(n)
        }
        f.current = r, n(r)
    }

    function h(e, t) {
        let n = u.current;
        n && (n.focus(), typeof document.execCommand == `function` && document.execCommand(e, !1, t), m())
    }

    function g() {
        let e = u.current;
        if (!e) return null;
        let t = document.activeElement === e;
        e.focus();
        let n = window.getSelection();
        if (!n) return null;
        if (t && n.rangeCount && e.contains(n.getRangeAt(0).commonAncestorContainer)) return n.getRangeAt(0);
        let r = document.createRange();
        return r.selectNodeContents(e), r.collapse(!1), n.removeAllRanges(), n.addRange(r), n.rangeCount ? n.getRangeAt(0) : r
    }

    function _(e) {
        let r = `{{${e}}}`;
        if (i) {
            let e = d.current,
                i = e ? .selectionStart ? ? t.length,
                a = e ? .selectionEnd ? ? i;
            n(t.slice(0, i) + r + t.slice(a));
            return
        }
        let a = g();
        if (a) {
            if (!(typeof document.execCommand == `function` && document.execCommand(`insertText`, !1, r))) {
                a.deleteContents();
                let e = document.createTextNode(r);
                a.insertNode(e), a.setStartAfter(e), a.collapse(!0);
                let t = window.getSelection();
                t ? .removeAllRanges(), t ? .addRange(a)
            }
            m()
        }
    }

    function v() {
        let e = window.getSelection();
        p.current = e && e.rangeCount ? e.getRangeAt(0).cloneRange() : null, s(e => !e)
    }

    function y() {
        let e = c.trim();
        if (e && e !== `https://`) {
            u.current ? .focus();
            let t = window.getSelection();
            t && p.current && (t.removeAllRanges(), t.addRange(p.current)), h(`createLink`, e)
        }
        s(!1), l(`https://`)
    }

    function b() {
        if (i) {
            let e = oi(t);
            f.current = null, e !== t && n(e)
        } else f.current = null;
        a(e => !e)
    }
    return (0, R.jsxs)(`div`, {
        style: {
            border: `1px solid rgba(15,18,30,.14)`,
            borderRadius: 10,
            overflow: `hidden`
        },
        children: [(0, R.jsxs)(`div`, {
            role: `toolbar`,
            "aria-label": `${e} formatting`,
            style: {
                display: `flex`,
                flexWrap: `wrap`,
                gap: 6,
                padding: 8,
                borderBottom: `1px solid rgba(15,18,30,.1)`
            },
            children: [!i && li.map((e, t) => (0, R.jsx)(`span`, {
                style: {
                    display: `inline-flex`,
                    gap: 3,
                    marginRight: 6
                },
                children: e.map(e => (0, R.jsx)(`button`, {
                    type: `button`,
                    style: { ...si,
                        ...e.style
                    },
                    title: e.title,
                    "aria-label": e.title,
                    onMouseDown: ci,
                    onClick: () => h(...e.run),
                    children: e.label
                }, e.title))
            }, t)), !i && (0, R.jsx)(`button`, {
                type: `button`,
                style: si,
                title: `Link`,
                "aria-label": `Link`,
                "aria-expanded": o,
                onMouseDown: ci,
                onClick: v,
                children: `Link`
            }), (0, R.jsx)(`button`, {
                type: `button`,
                style: { ...si,
                    marginLeft: `auto`,
                    fontWeight: i ? 800 : 500
                },
                "aria-pressed": i,
                onClick: b,
                children: `HTML source`
            })]
        }), o && !i && (0, R.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                padding: `8px 8px 0`,
                alignItems: `center`
            },
            children: [(0, R.jsx)(`input`, {
                className: `exi-cell-sel`,
                "aria-label": `Link address`,
                value: c,
                onChange: e => l(e.target.value),
                style: {
                    flex: 1
                }
            }), (0, R.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                onClick: y,
                children: `Apply link`
            })]
        }), i ? (0, R.jsx)(`textarea`, {
            ref: d,
            className: `exi-ta`,
            "aria-label": `${e} HTML source`,
            rows: 10,
            value: t,
            onChange: e => n(e.target.value),
            style: {
                width: `100%`,
                border: 0,
                borderRadius: 0,
                fontFamily: `ui-monospace, monospace`,
                fontSize: 12.5
            }
        }) : (0, R.jsx)(`div`, {
            ref: u,
            role: `textbox`,
            "aria-multiline": `true`,
            "aria-label": e,
            contentEditable: !0,
            suppressContentEditableWarning: !0,
            onInput: m,
            style: {
                minHeight: 180,
                maxHeight: 420,
                overflow: `auto`,
                padding: `10px 12px`,
                fontSize: 13.5,
                lineHeight: 1.55,
                outline: `none`
            }
        }), r.length > 0 && (0, R.jsxs)(`div`, {
            style: {
                display: `flex`,
                flexWrap: `wrap`,
                gap: 6,
                alignItems: `center`,
                padding: 8,
                borderTop: `1px solid rgba(15,18,30,.1)`
            },
            children: [(0, R.jsx)(`span`, {
                style: {
                    fontSize: 11.5,
                    fontWeight: 700,
                    color: `var(--ink-subtle)`
                },
                children: `Insert field:`
            }), r.map(e => (0, R.jsx)(`button`, {
                type: `button`,
                className: `chip ci`,
                style: {
                    fontSize: 11.5,
                    cursor: `pointer`,
                    border: 0
                },
                title: `Insert {{${e}}}`,
                onMouseDown: ci,
                onClick: () => _(e),
                children: `{{${e}}}`
            }, e))]
        })]
    })
}
var di = e => !/<img\b/i.test(e) && !e.replace(/<[^>]*>/g, ``).replace(/&nbsp;/g, ` `).trim();

function fi() {
    let {
        toast: e
    } = p(), {
        data: t,
        isLoading: n
    } = ri(), r = ii(), i = ai(), [a, o] = (0, B.useState)({}), [s, c] = (0, B.useState)(!1), [l, u] = (0, B.useState)(``), [d, f] = (0, B.useState)({});
    if ((0, B.useEffect)(() => {
            !t || s || (o(Object.fromEntries(t.templates.map(e => [e.kind, {
                body: e.body_html || (e.using_default ? e.default_body_html ? ? `` : ``),
                active: e.is_active || e.using_default === !0 && !e.configured
            }]))), u(t.templates[0] ? .kind ? ? ``), c(!0))
        }, [t, s]), n || !t) return (0, R.jsx)(`div`, {
        className: `p2-card`,
        style: {
            textAlign: `center`,
            color: `var(--ink-muted)`
        },
        children: `Loading…`
    });

    function h(e, t) {
        o(n => ({ ...n,
            [e]: { ...n[e],
                ...t
            }
        }))
    }

    function g(t, n) {
        let i = a[t];
        if (!i) return;
        let o = oi(i.body);
        if (i.active && di(o)) {
            e({
                title: `Nothing to issue`,
                message: `${n} is switched on but has no content.`,
                variant: `error`
            });
            return
        }
        r.mutate({
            kind: t,
            body_html: o,
            is_active: i.active
        }, {
            onSuccess: () => e({
                title: `${n} saved`,
                variant: `success`
            }),
            onError: t => e({
                title: `Could not save the ${n}`,
                message: t instanceof Error ? t.message : `Please try again.`,
                variant: `error`
            })
        })
    }

    function _(t, n) {
        let r = a[t];
        r && i.mutate({
            kind: t,
            body_html: oi(r.body)
        }, {
            onSuccess: e => f(n => ({ ...n,
                [t]: e.html
            })),
            onError: t => e({
                title: `Could not preview the ${n}`,
                message: t instanceof Error ? t.message : `Please try again.`,
                variant: `error`
            })
        })
    }
    return (0, R.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, R.jsxs)(`div`, {
            className: `p2-card-title`,
            children: [`Exit documents`, (0, R.jsx)(`span`, {
                style: {
                    marginLeft: `auto`,
                    fontSize: 11,
                    fontWeight: 600,
                    color: `var(--ink-subtle)`
                },
                children: `issued from the exit record`
            })]
        }), (0, R.jsx)(`div`, {
            style: {
                display: `grid`,
                gap: 10
            },
            children: t.templates.map(e => {
                let n = a[e.kind] ? ? {
                        body: ``,
                        active: !1
                    },
                    o = l === e.kind,
                    s = d[e.kind],
                    c = i.isPending && i.variables ? .kind === e.kind,
                    p = r.isPending && r.variables ? .kind === e.kind;
                return (0, R.jsxs)(`div`, {
                    style: {
                        border: `1px solid rgba(15,18,30,.12)`,
                        borderRadius: 12,
                        overflow: `hidden`
                    },
                    children: [(0, R.jsxs)(`button`, {
                        className: `exi-acc-head`,
                        "aria-expanded": o,
                        onClick: () => u(o ? `` : e.kind),
                        style: {
                            width: `100%`,
                            display: `flex`,
                            alignItems: `center`,
                            gap: 10,
                            padding: `11px 14px`,
                            background: `transparent`,
                            border: 0,
                            cursor: `pointer`,
                            font: `inherit`
                        },
                        children: [(0, R.jsx)(`span`, {
                            style: {
                                fontWeight: 700,
                                fontSize: 13
                            },
                            children: e.label
                        }), (0, R.jsx)(`span`, {
                            className: `chip ${n.active?`cp`:`cl`}`,
                            style: {
                                fontSize: 11
                            },
                            children: n.active ? `On` : `Off`
                        }), e.using_default && (0, R.jsx)(`span`, {
                            className: `chip ci`,
                            style: {
                                fontSize: 11
                            },
                            children: `Using default`
                        }), !e.configured && !e.using_default && (0, R.jsx)(`span`, {
                            style: {
                                fontSize: 11,
                                color: `var(--ink-muted)`
                            },
                            children: `not set up`
                        }), (0, R.jsx)(`span`, {
                            style: {
                                marginLeft: `auto`,
                                color: `var(--ink-muted)`
                            },
                            children: o ? `▾` : `▸`
                        })]
                    }), o && (0, R.jsxs)(`div`, {
                        style: {
                            padding: `0 14px 14px`
                        },
                        children: [(0, R.jsxs)(`div`, {
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                gap: 10,
                                fontSize: 12.5,
                                marginBottom: 10
                            },
                            children: [(0, R.jsx)(`span`, {
                                style: {
                                    fontWeight: 600
                                },
                                children: `Available for issue`
                            }), (0, R.jsx)(m, {
                                checked: n.active,
                                onChange: t => h(e.kind, {
                                    active: t
                                }),
                                label: `Enable ${e.label}`,
                                children: (0, R.jsx)(`span`, {
                                    className: `p2-sw-track`
                                })
                            }), (0, R.jsx)(`span`, {
                                style: {
                                    fontWeight: 700,
                                    color: n.active ? `var(--success)` : `var(--ink-muted)`
                                },
                                children: n.active ? `On` : `Off`
                            })]
                        }), (0, R.jsx)(ui, {
                            label: `${e.label} body`,
                            value: n.body,
                            onChange: t => h(e.kind, {
                                body: t
                            }),
                            mergeFields: t.merge_fields
                        }), (0, R.jsxs)(`div`, {
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                gap: 10,
                                marginTop: 8,
                                flexWrap: `wrap`
                            },
                            children: [(0, R.jsxs)(`div`, {
                                className: `exi-hint`,
                                style: {
                                    flex: 1,
                                    minWidth: 220
                                },
                                children: [`Click a field such as `, `{{employee_name}}`, ` to insert it. It's filled in for each employee.`]
                            }), e.default_body_html && (0, R.jsx)(`button`, {
                                className: `btn bs bsm`,
                                type: `button`,
                                onClick: () => h(e.kind, {
                                    body: e.default_body_html ? ? ``
                                }),
                                children: `Reset to default`
                            }), (0, R.jsx)(`button`, {
                                className: `btn bs bsm`,
                                type: `button`,
                                onClick: () => _(e.kind, e.label),
                                disabled: c,
                                children: c ? `Loading…` : `Preview`
                            }), (0, R.jsx)(`button`, {
                                className: `btn bp bsm`,
                                onClick: () => g(e.kind, e.label),
                                disabled: p,
                                children: p ? `Saving…` : `Save`
                            })]
                        }), s !== void 0 && (0, R.jsxs)(`div`, {
                            style: {
                                marginTop: 12
                            },
                            children: [(0, R.jsxs)(`div`, {
                                style: {
                                    display: `flex`,
                                    alignItems: `center`,
                                    marginBottom: 6
                                },
                                children: [(0, R.jsx)(`span`, {
                                    style: {
                                        fontSize: 12,
                                        fontWeight: 700
                                    },
                                    children: `Preview`
                                }), (0, R.jsx)(`button`, {
                                    type: `button`,
                                    className: `exi-link`,
                                    style: {
                                        marginLeft: `auto`
                                    },
                                    onClick: () => f(t => {
                                        let n = { ...t
                                        };
                                        return delete n[e.kind], n
                                    }),
                                    children: `Close preview`
                                })]
                            }), (0, R.jsx)(`iframe`, {
                                title: `${e.label} preview`,
                                sandbox: ``,
                                srcDoc: s,
                                style: {
                                    width: `100%`,
                                    height: 420,
                                    border: `1px solid rgba(15,18,30,.14)`,
                                    borderRadius: 10,
                                    background: `#fff`
                                }
                            })]
                        })]
                    })]
                }, e.kind)
            })
        })]
    })
}

function pi() {
    let {
        toast: e
    } = p(), {
        data: t,
        isLoading: n,
        isError: r
    } = Tr(), i = Er(), [a, o] = (0, B.useState)(``), [s, c] = (0, B.useState)(``), [l, u] = (0, B.useState)(``), [d, f] = (0, B.useState)(``), [m, h] = (0, B.useState)(null), [_, v] = (0, B.useState)(null), [y, b] = (0, B.useState)({
        title: ``,
        offset: `-2`,
        blocking: !0
    });
    if (n) return (0, R.jsx)(`div`, {
        className: `p2-card`,
        style: {
            color: `var(--ink-muted)`
        },
        children: `Loading templates…`
    });
    if (r || !t) return (0, R.jsx)(`div`, {
        className: `p2-card`,
        style: {
            color: `var(--danger)`
        },
        children: `Could not load checklist templates.`
    });
    let x = t.options,
        S = t => e({
            title: `Could not save`,
            message: t instanceof Error ? t.message : `Please try again.`,
            variant: `error`
        });
    return (0, R.jsxs)(R.Fragment, {
        children: [(0, R.jsx)(g, {
            open: !!_,
            title: `Delete '${_?.name??``}'?`,
            message: `Exits already using it keep their copy.`,
            confirmLabel: `Delete`,
            variant: `danger`,
            onConfirm: () => {
                _ && i.mutate({
                    action: `delete_template`,
                    template_uu: _.uu
                }, {
                    onError: S
                })
            },
            onCancel: () => v(null)
        }), (0, R.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, R.jsx)(`div`, {
                className: `p2-card-title`,
                children: `Exit checklist templates`
            }), (0, R.jsx)(`div`, {
                style: {
                    fontSize: 12.5,
                    color: `var(--ink-subtle)`,
                    marginBottom: 14
                },
                children: `Added to an exit the first time someone opens its checklist. Blocking tasks stop the full & final settlement until they are done.`
            }), (0, R.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    flexWrap: `wrap`,
                    marginBottom: 6
                },
                children: [(0, R.jsx)(`input`, {
                    className: `p2-cfg-input`,
                    style: {
                        flex: 1,
                        minWidth: 180
                    },
                    value: a,
                    placeholder: `Template name, e.g. Standard resignation`,
                    "aria-label": `Template name`,
                    onChange: e => o(e.target.value)
                }), (0, R.jsxs)(`select`, {
                    className: `p2-cfg-input`,
                    value: l,
                    "aria-label": `Department`,
                    onChange: e => u(e.target.value),
                    children: [(0, R.jsx)(`option`, {
                        value: ``,
                        children: `All departments`
                    }), x.departments.map(e => (0, R.jsx)(`option`, {
                        value: e.value,
                        children: e.label
                    }, e.value))]
                }), (0, R.jsxs)(`select`, {
                    className: `p2-cfg-input`,
                    value: d,
                    "aria-label": `Grade`,
                    onChange: e => f(e.target.value),
                    children: [(0, R.jsx)(`option`, {
                        value: ``,
                        children: `All grades`
                    }), x.grades.map(e => (0, R.jsx)(`option`, {
                        value: e.value,
                        children: e.label
                    }, e.value))]
                }), (0, R.jsxs)(`select`, {
                    className: `p2-cfg-input`,
                    value: s,
                    "aria-label": `Applies to`,
                    onChange: e => c(e.target.value),
                    children: [(0, R.jsx)(`option`, {
                        value: ``,
                        children: `Every exit`
                    }), x.exit_types.map(e => (0, R.jsx)(`option`, {
                        value: e.value,
                        children: e.label
                    }, e.value))]
                }), (0, R.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp bsm`,
                    disabled: i.isPending || !a.trim(),
                    onClick: () => i.mutate({
                        action: `create_template`,
                        name: a.trim(),
                        applies_to: s || null,
                        department: l || null,
                        grade: d || null
                    }, {
                        onSuccess: () => {
                            o(``), c(``), u(``), f(``)
                        },
                        onError: S
                    }),
                    children: `＋ New template`
                })]
            }), (0, R.jsx)(`div`, {
                className: `exi-hint`,
                style: {
                    marginBottom: 14
                },
                children: `Leave a dimension unset to match every value of it. The most specific matching template wins; the newest of equally specific ones.`
            }), (0, R.jsx)(`div`, {
                className: `p2-tbl`,
                children: (0, R.jsx)(`div`, {
                    className: `exi-tbl-scroll`,
                    children: (0, R.jsxs)(`table`, {
                        children: [(0, R.jsx)(`thead`, {
                            children: (0, R.jsxs)(`tr`, {
                                children: [(0, R.jsx)(`th`, {
                                    children: `Template`
                                }), (0, R.jsx)(`th`, {
                                    children: `Scope`
                                }), (0, R.jsx)(`th`, {
                                    children: `Tasks`
                                }), (0, R.jsx)(`th`, {
                                    children: `Blocking`
                                }), (0, R.jsx)(`th`, {
                                    style: {
                                        textAlign: `right`
                                    },
                                    children: `Action`
                                })]
                            })
                        }), (0, R.jsxs)(`tbody`, {
                            children: [t.templates.map(e => (0, R.jsxs)(`tr`, {
                                children: [(0, R.jsx)(`td`, {
                                    style: {
                                        fontWeight: 700
                                    },
                                    children: e.name
                                }), (0, R.jsx)(`td`, {
                                    children: e.scope_label
                                }), (0, R.jsx)(`td`, {
                                    children: e.task_count
                                }), (0, R.jsx)(`td`, {
                                    children: e.blocking_count > 0 ? (0, R.jsx)(`span`, {
                                        className: `chip ca`,
                                        style: {
                                            fontSize: 11
                                        },
                                        children: e.blocking_count
                                    }) : (0, R.jsx)(`span`, {
                                        style: {
                                            color: `var(--ink-muted)`
                                        },
                                        children: `none`
                                    })
                                }), (0, R.jsx)(`td`, {
                                    style: {
                                        whiteSpace: `nowrap`,
                                        textAlign: `right`
                                    },
                                    children: (0, R.jsxs)(`div`, {
                                        style: {
                                            display: `flex`,
                                            gap: 10,
                                            justifyContent: `flex-end`
                                        },
                                        children: [(0, R.jsx)(`button`, {
                                            type: `button`,
                                            className: `exi-link`,
                                            "aria-label": `${m===e.uu?`Hide`:`Edit`} tasks for ${e.name}`,
                                            onClick: () => h(m === e.uu ? null : e.uu),
                                            children: m === e.uu ? `Hide` : `Edit`
                                        }), (0, R.jsx)(`button`, {
                                            type: `button`,
                                            className: `exi-link`,
                                            disabled: i.isPending,
                                            "aria-label": `Delete template ${e.name}`,
                                            onClick: () => v({
                                                uu: e.uu,
                                                name: e.name
                                            }),
                                            children: `Delete`
                                        })]
                                    })
                                })]
                            }, e.uu)), !t.templates.length && (0, R.jsx)(`tr`, {
                                children: (0, R.jsx)(`td`, {
                                    colSpan: 5,
                                    style: {
                                        textAlign: `center`,
                                        color: `var(--ink-muted)`
                                    },
                                    children: `No templates yet — exits get no checklist until one is created.`
                                })
                            })]
                        })]
                    })
                })
            })]
        }), m && (() => {
            let e = t.templates.find(e => e.uu === m);
            return e ? (0, R.jsxs)(`div`, {
                className: `p2-card`,
                style: {
                    marginTop: 14
                },
                children: [(0, R.jsxs)(`div`, {
                    className: `p2-card-title`,
                    children: [`Tasks · `, e.name]
                }), (0, R.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 8,
                        flexWrap: `wrap`,
                        marginBottom: 14
                    },
                    children: [(0, R.jsx)(`input`, {
                        className: `p2-cfg-input`,
                        style: {
                            flex: 1,
                            minWidth: 200
                        },
                        value: y.title,
                        placeholder: `Task, e.g. Revoke Git, AWS & VPN access`,
                        "aria-label": `Task title`,
                        onChange: e => b(t => ({ ...t,
                            title: e.target.value
                        }))
                    }), (0, R.jsxs)(`label`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            gap: 6,
                            fontSize: 12.5
                        },
                        children: [`Due (days before/after last working day, e.g. -2)`, (0, R.jsx)(`input`, {
                            className: `p2-cfg-input`,
                            style: {
                                width: 90
                            },
                            value: y.offset,
                            "aria-label": `Days relative to last working day`,
                            type: `number`,
                            onChange: e => b(t => ({ ...t,
                                offset: e.target.value
                            }))
                        })]
                    }), (0, R.jsxs)(`label`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            gap: 6,
                            fontSize: 12.5
                        },
                        children: [(0, R.jsx)(`input`, {
                            type: `checkbox`,
                            checked: y.blocking,
                            onChange: e => b(t => ({ ...t,
                                blocking: e.target.checked
                            }))
                        }), `Blocking`]
                    }), (0, R.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        disabled: i.isPending || !y.title.trim(),
                        onClick: () => i.mutate({
                            action: `add_task`,
                            template_uu: e.uu,
                            title: y.title.trim(),
                            due_offset_days: Number(y.offset) || 0,
                            is_blocking: y.blocking
                        }, {
                            onSuccess: () => b({
                                title: ``,
                                offset: `-2`,
                                blocking: !0
                            }),
                            onError: S
                        }),
                        children: `Add task`
                    })]
                }), (0, R.jsx)(`div`, {
                    style: {
                        fontSize: 11.5,
                        color: `var(--ink-muted)`,
                        marginBottom: 10
                    },
                    children: `Days are relative to the last working day — negative is before it.`
                }), (0, R.jsx)(`div`, {
                    className: `p2-tbl`,
                    children: (0, R.jsx)(`div`, {
                        className: `exi-tbl-scroll`,
                        children: (0, R.jsxs)(`table`, {
                            children: [(0, R.jsx)(`thead`, {
                                children: (0, R.jsxs)(`tr`, {
                                    children: [(0, R.jsx)(`th`, {
                                        children: `Task`
                                    }), (0, R.jsx)(`th`, {
                                        children: `Due`
                                    }), (0, R.jsx)(`th`, {
                                        children: `Type`
                                    }), (0, R.jsx)(`th`, {
                                        style: {
                                            textAlign: `right`
                                        },
                                        children: `Action`
                                    })]
                                })
                            }), (0, R.jsxs)(`tbody`, {
                                children: [e.tasks.map(t => (0, R.jsxs)(`tr`, {
                                    children: [(0, R.jsx)(`td`, {
                                        children: t.title
                                    }), (0, R.jsx)(`td`, {
                                        children: t.due_label
                                    }), (0, R.jsx)(`td`, {
                                        children: (0, R.jsx)(`span`, {
                                            className: `chip ${t.is_blocking?`ca`:`ci`}`,
                                            style: {
                                                fontSize: 11
                                            },
                                            children: t.is_blocking ? `Blocking` : `Reminder`
                                        })
                                    }), (0, R.jsx)(`td`, {
                                        style: {
                                            textAlign: `right`
                                        },
                                        children: (0, R.jsx)(`button`, {
                                            type: `button`,
                                            className: `exi-link`,
                                            disabled: i.isPending,
                                            "aria-label": `Remove ${t.title}`,
                                            onClick: () => i.mutate({
                                                action: `remove_task`,
                                                template_uu: e.uu,
                                                task_uu: t.uu
                                            }, {
                                                onError: S
                                            }),
                                            children: `Remove`
                                        })
                                    })]
                                }, t.uu)), !e.tasks.length && (0, R.jsx)(`tr`, {
                                    children: (0, R.jsx)(`td`, {
                                        colSpan: 4,
                                        style: {
                                            textAlign: `center`,
                                            color: `var(--ink-muted)`
                                        },
                                        children: `No tasks yet.`
                                    })
                                })]
                            })]
                        })
                    })
                })]
            }) : null
        })()]
    })
}

function mi() {
    return a({
        queryKey: [`exit`, `interview-forms`],
        queryFn: () => H(`/settings/interview-forms/`, gt),
        staleTime: 3e4
    })
}

function hi() {
    let e = i();
    return o({
        mutationFn: e => U(`POST`, `/settings/interview-forms/`, e, gt),
        onSuccess: t => {
            e.setQueryData([`exit`, `interview-forms`], t), e.invalidateQueries({
                queryKey: [`exit`, `interview`]
            })
        }
    })
}

function gi(e) {
    return a({
        queryKey: [`exit`, `interview-form`, e],
        queryFn: () => H(`/settings/interview-forms/${e}/`, _t),
        staleTime: 0
    })
}

function _i(e) {
    let t = i();
    return o({
        mutationFn: t => U(`PUT`, `/settings/interview-forms/${e}/`, t, _t),
        onSuccess: n => {
            t.setQueryData([`exit`, `interview-form`, e], n), t.invalidateQueries({
                queryKey: [`exit`, `interview-forms`]
            }), t.invalidateQueries({
                queryKey: [`exit`, `interview`]
            })
        }
    })
}

function vi() {
    return a({
        queryKey: [`exit`, `interviews`],
        queryFn: () => H(`/interviews/`, vt),
        staleTime: 15e3
    })
}
var yi = {
    text: ``,
    kind: `text`,
    options: ``,
    is_required: !1
};

function bi(e) {
    return {
        text: e.text,
        kind: e.kind,
        options: (e.options ? ? []).join(`, `),
        is_required: e.is_required
    }
}

function xi(e) {
    for (let t = 0; t < e.length; t++) {
        let n = e[t];
        if (!n.text.trim()) return {
            error: {
                title: `Question text is required`,
                message: `Row ${t+1} is empty.`
            }
        };
        if (n.kind === `choice` && n.options.split(`,`).filter(e => e.trim()).length < 2) return {
            error: {
                title: `Not enough options`,
                message: `Row ${t+1} is a choice question, so it needs at least two options.`
            }
        }
    }
    return {
        questions: e.map((e, t) => ({
            text: e.text.trim(),
            kind: e.kind,
            options: e.kind === `choice` ? e.options.split(`,`).map(e => e.trim()).filter(Boolean) : [],
            order: t,
            is_required: e.is_required
        }))
    }
}

function Si({
    rows: e,
    onChange: t
}) {
    function n(n, r) {
        t(e.map((e, t) => t === n ? { ...e,
            ...r
        } : e))
    }

    function r(n, r) {
        let i = n + r;
        if (i < 0 || i >= e.length) return;
        let a = [...e];
        [a[n], a[i]] = [a[i], a[n]], t(a)
    }
    return (0, R.jsxs)(R.Fragment, {
        children: [(0, R.jsx)(`div`, {
            className: `p2-tbl`,
            children: (0, R.jsx)(`div`, {
                className: `exi-tbl-scroll`,
                children: (0, R.jsxs)(`table`, {
                    children: [(0, R.jsx)(`thead`, {
                        children: (0, R.jsxs)(`tr`, {
                            children: [(0, R.jsx)(`th`, {
                                style: {
                                    minWidth: 240
                                },
                                children: `Question`
                            }), (0, R.jsx)(`th`, {
                                children: `Type`
                            }), (0, R.jsx)(`th`, {
                                style: {
                                    minWidth: 180
                                },
                                children: `Options`
                            }), (0, R.jsx)(`th`, {
                                children: `Required`
                            }), (0, R.jsx)(`th`, {
                                style: {
                                    textAlign: `right`
                                },
                                children: `Order`
                            }), (0, R.jsx)(`th`, {
                                style: {
                                    textAlign: `right`
                                },
                                children: `Action`
                            })]
                        })
                    }), (0, R.jsxs)(`tbody`, {
                        children: [e.map((i, a) => (0, R.jsxs)(`tr`, {
                            children: [(0, R.jsx)(`td`, {
                                children: (0, R.jsx)(`input`, {
                                    className: `exi-cell-sel`,
                                    "aria-label": `Question text for row ${a+1}`,
                                    value: i.text,
                                    onChange: e => n(a, {
                                        text: e.target.value
                                    }),
                                    style: {
                                        width: `100%`
                                    }
                                })
                            }), (0, R.jsx)(`td`, {
                                children: (0, R.jsxs)(`select`, {
                                    className: `exi-cell-sel`,
                                    "aria-label": `Question type for row ${a+1}`,
                                    value: i.kind,
                                    onChange: e => n(a, {
                                        kind: e.target.value
                                    }),
                                    children: [(0, R.jsx)(`option`, {
                                        value: `text`,
                                        children: `Text`
                                    }), (0, R.jsx)(`option`, {
                                        value: `rating`,
                                        children: `Rating (1–5)`
                                    }), (0, R.jsx)(`option`, {
                                        value: `choice`,
                                        children: `Choice`
                                    })]
                                })
                            }), (0, R.jsx)(`td`, {
                                children: i.kind === `choice` ? (0, R.jsx)(`input`, {
                                    className: `exi-cell-sel`,
                                    "aria-label": `Options for row ${a+1}`,
                                    placeholder: `Compensation, Growth, Relocation`,
                                    value: i.options,
                                    onChange: e => n(a, {
                                        options: e.target.value
                                    }),
                                    style: {
                                        width: `100%`
                                    }
                                }) : (0, R.jsx)(`span`, {
                                    style: {
                                        color: `var(--ink-muted)`,
                                        fontSize: 12
                                    },
                                    children: `—`
                                })
                            }), (0, R.jsx)(`td`, {
                                children: (0, R.jsx)(`input`, {
                                    type: `checkbox`,
                                    "aria-label": `Required for row ${a+1}`,
                                    checked: i.is_required,
                                    onChange: e => n(a, {
                                        is_required: e.target.checked
                                    })
                                })
                            }), (0, R.jsxs)(`td`, {
                                style: {
                                    textAlign: `right`,
                                    whiteSpace: `nowrap`
                                },
                                children: [(0, R.jsx)(`button`, {
                                    className: `exi-link`,
                                    "aria-label": `Move row ${a+1} up`,
                                    disabled: a === 0,
                                    onClick: () => r(a, -1),
                                    children: `↑`
                                }), (0, R.jsx)(`button`, {
                                    className: `exi-link`,
                                    "aria-label": `Move row ${a+1} down`,
                                    disabled: a === e.length - 1,
                                    onClick: () => r(a, 1),
                                    children: `↓`
                                })]
                            }), (0, R.jsx)(`td`, {
                                style: {
                                    textAlign: `right`
                                },
                                children: (0, R.jsx)(`button`, {
                                    className: `exi-link`,
                                    "aria-label": `Remove row ${a+1}`,
                                    onClick: () => t(e.filter((e, t) => t !== a)),
                                    children: `Remove`
                                })
                            })]
                        }, a)), e.length === 0 && (0, R.jsx)(`tr`, {
                            children: (0, R.jsx)(`td`, {
                                colSpan: 6,
                                style: {
                                    textAlign: `center`,
                                    color: `var(--ink-muted)`
                                },
                                children: `No questions yet — add one to start collecting exit feedback.`
                            })
                        })]
                    })]
                })
            })
        }), (0, R.jsx)(`div`, {
            style: {
                marginTop: 14
            },
            children: (0, R.jsx)(`button`, {
                className: `btn bp bsm`,
                onClick: () => t([...e, { ...yi
                }]),
                children: `+ Add question`
            })
        })]
    })
}

function Ci({
    uu: e,
    onClose: t
}) {
    let {
        toast: n
    } = p(), {
        data: r,
        isLoading: i,
        isError: a
    } = gi(e), o = _i(e), [s, c] = (0, B.useState)(``), [l, u] = (0, B.useState)(!1), [d, f] = (0, B.useState)([]), [m, h] = (0, B.useState)(!1);
    if ((0, B.useEffect)(() => {
            !r || m || (c(r.name), u(r.is_anonymous), f(r.questions.map(bi)), h(!0))
        }, [r, m]), a) return (0, R.jsx)(`div`, {
        className: `p2-card`,
        style: {
            marginTop: 14,
            color: `var(--danger)`
        },
        children: `Could not load this form.`
    });
    if (i || !r) return (0, R.jsx)(`div`, {
        className: `p2-card`,
        style: {
            marginTop: 14,
            textAlign: `center`,
            color: `var(--ink-muted)`
        },
        children: `Loading…`
    });

    function g() {
        if (!s.trim()) {
            n({
                title: `Form name is required`,
                variant: `error`
            });
            return
        }
        let e = xi(d);
        if (`error` in e) {
            n({ ...e.error,
                variant: `error`
            });
            return
        }
        o.mutate({
            name: s.trim(),
            is_anonymous: l,
            questions: e.questions
        }, {
            onSuccess: () => n({
                title: `Form saved`,
                variant: `success`
            }),
            onError: e => n({
                title: `Could not save the form`,
                message: e instanceof Error ? e.message : `Please check the rows and try again.`,
                variant: `error`
            })
        })
    }
    return (0, R.jsxs)(`div`, {
        className: `p2-card`,
        style: {
            marginTop: 14
        },
        children: [(0, R.jsxs)(`div`, {
            className: `p2-card-title`,
            children: [`Edit form · `, r.name, (0, R.jsx)(`span`, {
                className: `chip ${r.is_active?`cp`:`cl`}`,
                style: {
                    marginLeft: 10,
                    fontSize: 11
                },
                children: r.is_active ? `Active` : `Draft`
            }), (0, R.jsx)(`button`, {
                type: `button`,
                className: `exi-link`,
                style: {
                    marginLeft: `auto`
                },
                onClick: t,
                children: `Close`
            })]
        }), (0, R.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 12,
                flexWrap: `wrap`,
                alignItems: `center`,
                marginBottom: 14
            },
            children: [(0, R.jsx)(`input`, {
                className: `exi-cell-sel`,
                "aria-label": `Form name`,
                placeholder: `Form name`,
                value: s,
                onChange: e => c(e.target.value),
                style: {
                    minWidth: 220
                }
            }), (0, R.jsxs)(`label`, {
                style: {
                    display: `inline-flex`,
                    alignItems: `center`,
                    gap: 7,
                    fontSize: 12.5
                },
                children: [(0, R.jsx)(`input`, {
                    type: `checkbox`,
                    "aria-label": `Anonymous responses`,
                    checked: l,
                    onChange: e => u(e.target.checked)
                }), `Anonymous responses (survey mode)`]
            })]
        }), l && (0, R.jsx)(`div`, {
            style: {
                fontSize: 12,
                color: `var(--ink-subtle)`,
                marginBottom: 12
            },
            children: `Responses will not record who conducted the interview.`
        }), r.is_active && (0, R.jsx)(`div`, {
            className: `exi-hint`,
            style: {
                marginBottom: 12
            },
            children: `This form is published, so it must keep at least one question. Unpublish it first if you want to clear them all.`
        }), (0, R.jsx)(Si, {
            rows: d,
            onChange: f
        }), (0, R.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                marginTop: 14,
                alignItems: `center`
            },
            children: [(0, R.jsx)(`div`, {
                style: {
                    flex: 1
                }
            }), (0, R.jsx)(`button`, {
                className: `btn bp bsm`,
                onClick: g,
                disabled: o.isPending,
                children: o.isPending ? `Saving…` : `Save form`
            })]
        })]
    })
}

function wi() {
    let {
        toast: e
    } = p(), {
        data: t,
        isLoading: n,
        isError: r
    } = mi(), i = hi(), [a, o] = (0, B.useState)(``), [s, c] = (0, B.useState)(``), [l, u] = (0, B.useState)(``), [d, f] = (0, B.useState)(null), [m, h] = (0, B.useState)(null);
    if (n) return (0, R.jsx)(`div`, {
        className: `p2-card`,
        style: {
            color: `var(--ink-muted)`
        },
        children: `Loading forms…`
    });
    if (r || !t) return (0, R.jsx)(`div`, {
        className: `p2-card`,
        style: {
            color: `var(--danger)`
        },
        children: `Could not load interview forms.`
    });
    let _ = t => e({
            title: `Could not save`,
            message: t instanceof Error ? t.message : `Please try again.`,
            variant: `error`
        }),
        v = e => (0, R.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 10,
                justifyContent: `flex-end`
            },
            children: [(0, R.jsx)(`button`, {
                type: `button`,
                className: `exi-link`,
                "aria-label": `${d===e.uu?`Close`:`Edit questions for`} ${e.name}`,
                onClick: () => f(d === e.uu ? null : e.uu),
                children: d === e.uu ? `Close` : `Edit`
            }), (0, R.jsx)(`button`, {
                type: `button`,
                className: `exi-link`,
                disabled: i.isPending,
                "aria-label": `${e.is_active?`Unpublish`:`Publish`} ${e.name}`,
                onClick: () => i.mutate({
                    action: `set_active`,
                    form_uu: e.uu,
                    is_active: !e.is_active
                }, {
                    onError: _
                }),
                children: e.is_active ? `Unpublish` : `Publish`
            }), (0, R.jsx)(`button`, {
                type: `button`,
                className: `exi-link`,
                disabled: i.isPending,
                "aria-label": `Delete ${e.name}`,
                onClick: () => h(e),
                children: `Delete`
            })]
        }),
        y = e => (0, R.jsx)(`span`, {
            className: `chip ${e.is_active?`cp`:`cl`}`,
            style: {
                fontSize: 11
            },
            children: e.status_label
        });
    return (0, R.jsxs)(R.Fragment, {
        children: [(0, R.jsx)(g, {
            open: !!m,
            title: `Delete '${m?.name??``}'?`,
            message: `Exits already using it keep their copy.`,
            confirmLabel: `Delete`,
            variant: `danger`,
            onConfirm: () => {
                m && i.mutate({
                    action: `delete_form`,
                    form_uu: m.uu
                }, {
                    onSuccess: () => {
                        d === m.uu && f(null)
                    },
                    onError: _
                })
            },
            onCancel: () => h(null)
        }), (0, R.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, R.jsx)(`div`, {
                className: `p2-card-title`,
                children: `Exit interview forms`
            }), (0, R.jsx)(`div`, {
                style: {
                    fontSize: 12.5,
                    color: `var(--ink-subtle)`,
                    marginBottom: 14
                },
                children: `The questionnaire an interviewer works through. A form pinned to an exit type is used ahead of the catch-all; the newest wins a tie.`
            }), (0, R.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    flexWrap: `wrap`,
                    marginBottom: 6
                },
                children: [(0, R.jsx)(`input`, {
                    className: `p2-cfg-input`,
                    style: {
                        flex: 1,
                        minWidth: 200
                    },
                    value: a,
                    placeholder: `Form name, e.g. Standard exit interview`,
                    "aria-label": `Form name`,
                    onChange: e => o(e.target.value)
                }), (0, R.jsxs)(`select`, {
                    className: `p2-cfg-input`,
                    value: s,
                    "aria-label": `Exit type`,
                    onChange: e => c(e.target.value),
                    children: [(0, R.jsx)(`option`, {
                        value: ``,
                        children: `Every exit`
                    }), t.options.exit_types.map(e => (0, R.jsx)(`option`, {
                        value: e.value,
                        children: e.label
                    }, e.value))]
                }), (0, R.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp bsm`,
                    disabled: i.isPending || !a.trim(),
                    onClick: () => i.mutate({
                        action: `create_form`,
                        name: a.trim(),
                        applies_to: s || null
                    }, {
                        onSuccess: () => {
                            o(``), c(``)
                        },
                        onError: _
                    }),
                    children: `＋ New form`
                })]
            }), (0, R.jsx)(`div`, {
                className: `exi-hint`,
                style: {
                    marginBottom: 14
                },
                children: `New forms start as a Draft. Create and publish your questions here: use Edit on a form to add its questions, then Publish.`
            }), (0, R.jsx)(`div`, {
                className: `p2-tbl`,
                children: (0, R.jsx)(`div`, {
                    className: `exi-tbl-scroll`,
                    children: (0, R.jsxs)(`table`, {
                        children: [(0, R.jsx)(`thead`, {
                            children: (0, R.jsxs)(`tr`, {
                                children: [(0, R.jsx)(`th`, {
                                    children: `Form`
                                }), (0, R.jsx)(`th`, {
                                    children: `Exit type`
                                }), (0, R.jsx)(`th`, {
                                    children: `Questions`
                                }), (0, R.jsx)(`th`, {
                                    children: `Status`
                                }), (0, R.jsx)(`th`, {
                                    style: {
                                        textAlign: `right`
                                    },
                                    children: `Action`
                                })]
                            })
                        }), (0, R.jsxs)(`tbody`, {
                            children: [t.interview_forms.map(e => (0, R.jsxs)(`tr`, {
                                children: [(0, R.jsx)(`td`, {
                                    style: {
                                        fontWeight: 700
                                    },
                                    children: e.name
                                }), (0, R.jsx)(`td`, {
                                    children: e.applies_to_label
                                }), (0, R.jsx)(`td`, {
                                    children: e.question_count
                                }), (0, R.jsx)(`td`, {
                                    children: y(e)
                                }), (0, R.jsx)(`td`, {
                                    style: {
                                        textAlign: `right`,
                                        whiteSpace: `nowrap`
                                    },
                                    children: v(e)
                                })]
                            }, e.uu)), !t.interview_forms.length && (0, R.jsx)(`tr`, {
                                children: (0, R.jsx)(`td`, {
                                    colSpan: 5,
                                    style: {
                                        textAlign: `center`,
                                        color: `var(--ink-muted)`,
                                        padding: 16
                                    },
                                    children: `No interview forms yet.`
                                })
                            })]
                        })]
                    })
                })
            })]
        }), (0, R.jsxs)(`div`, {
            className: `p2-card`,
            style: {
                marginTop: 14
            },
            children: [(0, R.jsx)(`div`, {
                className: `p2-card-title`,
                children: `Exit survey (anonymous)`
            }), (0, R.jsx)(`div`, {
                style: {
                    fontSize: 12.5,
                    color: `var(--ink-subtle)`,
                    marginBottom: 14
                },
                children: `Answers are recorded without attributing them back to the person who left. Aggregates are shown only above the anonymity floor, and individual responses are never shown.`
            }), (0, R.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    flexWrap: `wrap`,
                    marginBottom: 14
                },
                children: [(0, R.jsx)(`input`, {
                    className: `p2-cfg-input`,
                    style: {
                        flex: 1,
                        minWidth: 200
                    },
                    value: l,
                    placeholder: `Survey name, e.g. Anonymous exit survey`,
                    "aria-label": `Survey name`,
                    onChange: e => u(e.target.value)
                }), (0, R.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    disabled: i.isPending || !l.trim(),
                    onClick: () => i.mutate({
                        action: `create_form`,
                        name: l.trim(),
                        is_anonymous: !0
                    }, {
                        onSuccess: () => u(``),
                        onError: _
                    }),
                    children: `＋ New survey form`
                })]
            }), (0, R.jsx)(`div`, {
                className: `p2-tbl`,
                children: (0, R.jsx)(`div`, {
                    className: `exi-tbl-scroll`,
                    children: (0, R.jsxs)(`table`, {
                        children: [(0, R.jsx)(`thead`, {
                            children: (0, R.jsxs)(`tr`, {
                                children: [(0, R.jsx)(`th`, {
                                    children: `Form`
                                }), (0, R.jsx)(`th`, {
                                    children: `Questions`
                                }), (0, R.jsx)(`th`, {
                                    children: `Status`
                                }), (0, R.jsx)(`th`, {
                                    style: {
                                        textAlign: `right`
                                    },
                                    children: `Action`
                                })]
                            })
                        }), (0, R.jsxs)(`tbody`, {
                            children: [t.survey_forms.map(e => (0, R.jsxs)(`tr`, {
                                children: [(0, R.jsx)(`td`, {
                                    style: {
                                        fontWeight: 700
                                    },
                                    children: e.name
                                }), (0, R.jsx)(`td`, {
                                    children: e.question_count
                                }), (0, R.jsx)(`td`, {
                                    children: y(e)
                                }), (0, R.jsx)(`td`, {
                                    style: {
                                        textAlign: `right`,
                                        whiteSpace: `nowrap`
                                    },
                                    children: v(e)
                                })]
                            }, e.uu)), !t.survey_forms.length && (0, R.jsx)(`tr`, {
                                children: (0, R.jsx)(`td`, {
                                    colSpan: 4,
                                    style: {
                                        textAlign: `center`,
                                        color: `var(--ink-muted)`,
                                        padding: 16
                                    },
                                    children: `No survey form yet.`
                                })
                            })]
                        })]
                    })
                })
            })]
        }), d && (0, R.jsx)(Ci, {
            uu: d,
            onClose: () => f(null)
        }, d)]
    })
}

function Ti() {
    return a({
        queryKey: [`exit`, `approval-chains`],
        queryFn: () => H(`/settings/approval-chains/`, bt),
        staleTime: 3e4
    })
}

function Ei() {
    let e = i();
    return o({
        mutationFn: e => U(`POST`, `/settings/approval-chains/`, e, bt),
        onSuccess: t => e.setQueryData([`exit`, `approval-chains`], t)
    })
}

function Di() {
    let {
        toast: e
    } = p(), {
        data: t,
        isLoading: n,
        isError: r
    } = Ti(), i = Ei(), [a, o] = (0, B.useState)(``), [s, c] = (0, B.useState)(``), [l, u] = (0, B.useState)(``), [d, f] = (0, B.useState)(null), [m, h] = (0, B.useState)(``), [_, v] = (0, B.useState)(null);
    if (n) return (0, R.jsx)(`div`, {
        className: `p2-card`,
        style: {
            color: `var(--ink-muted)`
        },
        children: `Loading approval chains…`
    });
    if (r || !t) return (0, R.jsx)(`div`, {
        className: `p2-card`,
        style: {
            color: `var(--danger)`
        },
        children: `Could not load approval chains.`
    });
    let y = t => e({
        title: `Could not save`,
        message: t instanceof Error ? t.message : `Please try again.`,
        variant: `error`
    });
    return (0, R.jsxs)(R.Fragment, {
        children: [(0, R.jsx)(g, {
            open: !!_,
            title: `Delete '${_?.name??``}'?`,
            message: `Exits already using it keep their copy.`,
            confirmLabel: `Delete`,
            variant: `danger`,
            onConfirm: () => {
                _ && i.mutate({
                    action: `delete_chain`,
                    chain_uu: _.uu
                }, {
                    onError: y
                })
            },
            onCancel: () => v(null)
        }), t.routing_enabled ? (0, R.jsxs)(`div`, {
            className: `p2-card`,
            style: {
                marginBottom: 14,
                borderLeft: `3px solid var(--good, #15803d)`
            },
            children: [(0, R.jsx)(`div`, {
                style: {
                    fontSize: 12.5,
                    fontWeight: 700,
                    marginBottom: 4
                },
                children: `Routing is on — new resignations follow an enabled chain`
            }), (0, R.jsx)(`div`, {
                style: {
                    fontSize: 12.5,
                    color: `var(--ink-subtle)`
                },
                children: `A resignation captures its route when it is submitted, so editing or disabling a chain never re-routes an exit already in progress. An HR admin can always act on any level, so a misconfigured chain cannot lock you out. The SLA is recorded per step; nothing escalates on it automatically.`
            })]
        }) : (0, R.jsxs)(`div`, {
            className: `p2-card`,
            style: {
                marginBottom: 14,
                borderLeft: `3px solid var(--warn, #eab308)`
            },
            children: [(0, R.jsx)(`div`, {
                style: {
                    fontSize: 12.5,
                    fontWeight: 700,
                    marginBottom: 4
                },
                children: `No chain is enabled — approvals follow the built-in path`
            }), (0, R.jsx)(`div`, {
                style: {
                    fontSize: 12.5,
                    color: `var(--ink-subtle)`
                },
                children: `Right now, the reporting manager approves each exit, then HR accepts it. Enabling a chain changes that for resignations submitted afterwards: they will follow its levels in order. Exits already in progress keep the path they started on.`
            })]
        }), t.chains.map(e => (0, R.jsxs)(`div`, {
            className: `p2-card`,
            style: {
                marginBottom: 14
            },
            children: [(0, R.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [e.name, (0, R.jsxs)(`span`, {
                    style: {
                        marginLeft: `auto`,
                        display: `flex`,
                        alignItems: `center`,
                        gap: 10
                    },
                    children: [(0, R.jsx)(`span`, {
                        className: `chip ${e.is_active?`cp`:`cl`}`,
                        style: {
                            fontSize: 11
                        },
                        children: e.status_label
                    }), (0, R.jsxs)(`span`, {
                        style: {
                            fontSize: 11,
                            fontWeight: 600,
                            color: `var(--ink-subtle)`
                        },
                        children: [e.applies_to_label, ` · `, e.sla_label]
                    })]
                })]
            }), (0, R.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 8,
                    flexWrap: `wrap`
                },
                children: [e.steps.map((t, n) => (0, R.jsxs)(`span`, {
                    style: {
                        display: `inline-flex`,
                        alignItems: `center`,
                        gap: 8
                    },
                    children: [(0, R.jsxs)(`span`, {
                        className: `chip ci`,
                        style: {
                            fontSize: 12,
                            padding: `7px 13px`
                        },
                        children: [n + 1, ` · `, t.label, (0, R.jsx)(`button`, {
                            type: `button`,
                            className: `exi-link`,
                            style: {
                                marginLeft: 8,
                                fontSize: 11
                            },
                            "aria-label": `Remove level ${n+1} from ${e.name}`,
                            disabled: i.isPending,
                            onClick: () => i.mutate({
                                action: `remove_step`,
                                chain_uu: e.uu,
                                step_uu: t.uu
                            }, {
                                onError: y
                            }),
                            children: `×`
                        })]
                    }), n < e.steps.length - 1 && (0, R.jsx)(`span`, {
                        style: {
                            color: `var(--ink-subtle)`
                        },
                        children: `→`
                    })]
                }, t.uu)), !e.steps.length && (0, R.jsx)(`span`, {
                    style: {
                        fontSize: 12,
                        color: `var(--ink-muted)`
                    },
                    children: `No levels yet.`
                }), (0, R.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    style: {
                        marginLeft: 8
                    },
                    "aria-label": `Add level to ${e.name}`,
                    onClick: () => {
                        f(d === e.uu ? null : e.uu), h(``)
                    },
                    children: `＋ Add level`
                })]
            }), d === e.uu && (0, R.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    flexWrap: `wrap`,
                    marginTop: 12
                },
                children: [(0, R.jsxs)(`select`, {
                    className: `p2-cfg-input`,
                    value: m,
                    "aria-label": `Approver for ${e.name}`,
                    onChange: e => h(e.target.value),
                    children: [(0, R.jsx)(`option`, {
                        value: ``,
                        children: `Choose an approver…`
                    }), t.options.roles.map(e => (0, R.jsx)(`option`, {
                        value: e.value,
                        children: e.label
                    }, e.value))]
                }), (0, R.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp bsm`,
                    disabled: i.isPending || !m,
                    onClick: () => i.mutate({
                        action: `add_step`,
                        chain_uu: e.uu,
                        approver_role: m
                    }, {
                        onSuccess: () => {
                            f(null), h(``)
                        },
                        onError: y
                    }),
                    children: `Add`
                })]
            }), e.can_route === !1 && (0, R.jsxs)(`div`, {
                style: {
                    marginTop: 12,
                    padding: `9px 12px`,
                    borderRadius: 8,
                    background: `rgba(234,179,8,.09)`,
                    borderLeft: `3px solid var(--warn, #eab308)`,
                    fontSize: 12,
                    color: `var(--ink-subtle)`,
                    lineHeight: 1.55
                },
                children: [(0, R.jsx)(`b`, {
                    style: {
                        color: `var(--ink)`
                    },
                    children: `For reference only — terminations are not routed through this chain.`
                }), ` `, (e.no_route_reason ? ? ``).replace(/\s*This chain records the intended route; it does not gate one\.?/i, ``)]
            }), (0, R.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 12,
                    marginTop: 12
                },
                children: [(0, R.jsx)(`button`, {
                    type: `button`,
                    className: `exi-link`,
                    disabled: i.isPending,
                    "aria-label": `${e.is_active?`Disable`:`Enable`} ${e.name}`,
                    onClick: () => i.mutate({
                        action: `set_active`,
                        chain_uu: e.uu,
                        is_active: !e.is_active
                    }, {
                        onError: y
                    }),
                    children: e.is_active ? `Disable` : `Enable`
                }), (0, R.jsx)(`button`, {
                    type: `button`,
                    className: `exi-link`,
                    disabled: i.isPending,
                    "aria-label": `Delete ${e.name}`,
                    onClick: () => v(e),
                    children: `Delete`
                })]
            })]
        }, e.uu)), (0, R.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, R.jsx)(`div`, {
                className: `p2-card-title`,
                children: `New chain`
            }), (0, R.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    flexWrap: `wrap`
                },
                children: [(0, R.jsx)(`input`, {
                    className: `p2-cfg-input`,
                    style: {
                        flex: 1,
                        minWidth: 180
                    },
                    value: a,
                    placeholder: `Chain name, e.g. Retirement`,
                    "aria-label": `Chain name`,
                    onChange: e => o(e.target.value)
                }), (0, R.jsxs)(`select`, {
                    className: `p2-cfg-input`,
                    value: s,
                    "aria-label": `Exit type`,
                    onChange: e => c(e.target.value),
                    children: [(0, R.jsx)(`option`, {
                        value: ``,
                        children: `Every exit`
                    }), t.options.exit_types.map(e => (0, R.jsx)(`option`, {
                        value: e.value,
                        children: e.label
                    }, e.value))]
                }), (0, R.jsx)(`input`, {
                    className: `p2-cfg-input`,
                    style: {
                        maxWidth: 150
                    },
                    value: l,
                    type: `number`,
                    min: 1,
                    placeholder: `SLA hours / step`,
                    "aria-label": `SLA hours per step`,
                    onChange: e => u(e.target.value)
                }), (0, R.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp bsm`,
                    disabled: i.isPending || !a.trim(),
                    onClick: () => i.mutate({
                        action: `create_chain`,
                        name: a.trim(),
                        applies_to: s || null,
                        sla_hours_per_step: l || null
                    }, {
                        onSuccess: () => {
                            o(``), c(``), u(``)
                        },
                        onError: y
                    }),
                    children: `＋ New chain`
                })]
            }), (0, R.jsx)(`div`, {
                className: `exi-hint`,
                style: {
                    marginTop: 8
                },
                children: `New chains start disabled and with no levels. Add at least one level before enabling.`
            })]
        })]
    })
}

function Oi() {
    return a({
        queryKey: [`exit`, `command-center`],
        queryFn: () => H(`/command-center/`, Ct),
        staleTime: 15e3
    })
}

function ki({
    pct: e,
    ready: t
}) {
    return (0, R.jsxs)(`div`, {
        style: {
            display: `flex`,
            alignItems: `center`,
            gap: 8,
            minWidth: 84
        },
        children: [(0, R.jsx)(`div`, {
            style: {
                flex: 1,
                height: 6,
                borderRadius: 20,
                background: `rgba(15,18,30,.12)`,
                overflow: `hidden`
            },
            children: (0, R.jsx)(`div`, {
                style: {
                    height: `100%`,
                    width: `${e}%`,
                    background: t ? `var(--success)` : `var(--accent)`
                }
            })
        }), (0, R.jsxs)(`b`, {
            style: {
                fontSize: 11.5
            },
            children: [e, `%`]
        })]
    })
}

function Ai({
    onOpen: e
}) {
    let {
        data: t,
        isLoading: n,
        isError: r
    } = Oi();
    if (n) return (0, R.jsx)(`div`, {
        className: `p2-card`,
        style: {
            textAlign: `center`,
            color: `var(--ink-muted)`
        },
        children: `Loading…`
    });
    if (r || !t) return (0, R.jsx)(`div`, {
        className: `p2-card`,
        style: {
            textAlign: `center`,
            color: `var(--danger)`
        },
        children: `Could not load the command centre panels.`
    });
    let i = e => e === `ready` ? `cp` : e === `blocked` ? `cl` : `ci`;
    return (0, R.jsxs)(`div`, {
        style: {
            display: `grid`,
            gridTemplateColumns: `repeat(auto-fit, minmax(420px, 1fr))`,
            gap: 14,
            marginTop: 14,
            alignItems: `start`
        },
        children: [(0, R.jsxs)(`div`, {
            className: `p2-card`,
            style: {
                marginBottom: 0
            },
            children: [(0, R.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [`Upcoming last working days`, (0, R.jsx)(`span`, {
                    style: {
                        marginLeft: `auto`,
                        fontSize: 11,
                        fontWeight: 600,
                        color: `var(--ink-subtle)`
                    },
                    children: `in flight · clearance %`
                })]
            }), (0, R.jsx)(`div`, {
                className: `p2-tbl`,
                children: (0, R.jsx)(`div`, {
                    className: `exi-tbl-scroll`,
                    children: (0, R.jsxs)(`table`, {
                        className: `no-std`,
                        children: [(0, R.jsx)(`thead`, {
                            children: (0, R.jsxs)(`tr`, {
                                children: [(0, R.jsx)(`th`, {
                                    children: `Employee`
                                }), (0, R.jsx)(`th`, {
                                    children: `LWD`
                                }), (0, R.jsx)(`th`, {
                                    children: `Clearance`
                                }), (0, R.jsx)(`th`, {
                                    children: `Gate`
                                }), (0, R.jsx)(`th`, {})]
                            })
                        }), (0, R.jsxs)(`tbody`, {
                            children: [t.upcoming.map(t => (0, R.jsxs)(`tr`, {
                                children: [(0, R.jsxs)(`td`, {
                                    style: {
                                        minWidth: 118
                                    },
                                    children: [(0, R.jsx)(`span`, {
                                        style: {
                                            whiteSpace: `nowrap`,
                                            fontWeight: 650
                                        },
                                        children: t.employee_name
                                    }), (0, R.jsx)(`div`, {
                                        className: `exi-hint`,
                                        style: {
                                            whiteSpace: `nowrap`,
                                            overflow: `hidden`,
                                            textOverflow: `ellipsis`,
                                            maxWidth: 150
                                        },
                                        children: t.subtitle || `—`
                                    })]
                                }), (0, R.jsx)(`td`, {
                                    style: {
                                        whiteSpace: `nowrap`
                                    },
                                    children: t.last_working_date
                                }), (0, R.jsx)(`td`, {
                                    children: t.clearance_open && t.clearance_pct != null ? (0, R.jsx)(ki, {
                                        pct: t.clearance_pct,
                                        ready: t.gate_state === `ready`
                                    }) : (0, R.jsx)(`span`, {
                                        className: `exi-hint`,
                                        children: `opens on approval`
                                    })
                                }), (0, R.jsx)(`td`, {
                                    children: (0, R.jsx)(`span`, {
                                        className: `chip ${i(t.gate_state)}`,
                                        style: {
                                            fontSize: 11
                                        },
                                        children: t.gate_label
                                    })
                                }), (0, R.jsx)(`td`, {
                                    style: {
                                        textAlign: `right`,
                                        whiteSpace: `nowrap`
                                    },
                                    children: e && (0, R.jsx)(`button`, {
                                        type: `button`,
                                        className: `btn bs bsm`,
                                        "aria-label": `Open the exit for ${t.employee_name}`,
                                        onClick: () => e(t.exit_uu),
                                        children: `Open`
                                    })
                                })]
                            }, t.exit_uu)), !t.upcoming.length && (0, R.jsx)(`tr`, {
                                children: (0, R.jsx)(`td`, {
                                    colSpan: 5,
                                    style: {
                                        textAlign: `center`,
                                        color: `var(--ink-muted)`,
                                        padding: 18
                                    },
                                    children: `No exits in flight.`
                                })
                            })]
                        })]
                    })
                })
            })]
        }), (0, R.jsxs)(`div`, {
            className: `p2-card`,
            style: {
                marginBottom: 0
            },
            children: [(0, R.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [`Attention required`, (0, R.jsx)(`span`, {
                    style: {
                        marginLeft: `auto`,
                        fontSize: 11,
                        fontWeight: 700,
                        color: `var(--ink-subtle)`
                    },
                    children: t.attention_total
                })]
            }), t.attention.map((t, n) => (0, R.jsxs)(`div`, {
                style: {
                    padding: `9px 0`,
                    borderBottom: `1px dashed rgba(15,18,30,.12)`
                },
                children: [(0, R.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 8
                    },
                    children: [(0, R.jsx)(`span`, {
                        className: `chip ${t.chip}`,
                        style: {
                            fontSize: 11
                        },
                        children: t.title
                    }), e && (0, R.jsx)(`button`, {
                        type: `button`,
                        className: `exi-link`,
                        style: {
                            marginLeft: `auto`
                        },
                        "aria-label": `Open ${t.title} for ${t.employee_name}`,
                        onClick: () => e(t.exit_uu),
                        children: `Open →`
                    })]
                }), (0, R.jsx)(`div`, {
                    style: {
                        fontSize: 12,
                        color: `var(--ink-muted)`,
                        lineHeight: 1.5,
                        marginTop: 4
                    },
                    children: t.body
                })]
            }, `${t.exit_uu}-${t.title}-${n}`)), !t.attention.length && (0, R.jsx)(`div`, {
                className: `exi-hint`,
                children: `Nothing needs attention — every exit in flight is on track.`
            }), t.attention_total > t.attention.length && (0, R.jsxs)(`div`, {
                className: `exi-hint`,
                style: {
                    marginTop: 8
                },
                children: [`Showing `, t.attention.length, ` of `, t.attention_total, `.`]
            }), (0, R.jsx)(`div`, {
                className: `exi-hint`,
                style: {
                    marginTop: 10
                },
                children: `Counters are contract predicates, not UI guesses — each one deep-links to the list filtered to exactly its definition.`
            })]
        })]
    })
}

function $({
    label: e,
    value: t,
    sub: n,
    tone: r,
    onClick: i
}) {
    let a = t == null;
    return (0, R.jsxs)(`button`, {
        type: `button`,
        className: `p2-kpi-tile`,
        onClick: i,
        disabled: !i || a,
        "aria-label": a ? `${e} — not tracked` : `${e}: ${t}. ${n}`,
        style: {
            textAlign: `left`,
            border: 0,
            font: `inherit`,
            width: `100%`,
            cursor: i && !a ? `pointer` : `default`,
            opacity: a ? .55 : 1
        },
        children: [(0, R.jsx)(`div`, {
            className: `p2-kpi-lbl`,
            children: e
        }), (0, R.jsx)(`div`, {
            className: `p2-kpi-val${r&&!a?` v-${r}`:``}`,
            children: a ? `—` : t
        }), (0, R.jsx)(`div`, {
            className: `p2-kpi-sub`,
            children: n
        })]
    })
}

function ji({
    onGo: e
}) {
    let t = Un().data,
        n = Oi().data,
        r = e ? () => e(`approvals`) : void 0,
        i = e ? () => e(`logs`) : void 0,
        a = t ? .clearance_blocked ? ? 0,
        o = t ? .fnf_ready ? ? 0,
        s = t ? .overdue_tasks ? ? 0;
    return (0, R.jsxs)(R.Fragment, {
        children: [(0, R.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `flex-start`,
                gap: 12,
                padding: `13px 16px`,
                marginBottom: 14,
                borderRadius: 14,
                background: `color-mix(in srgb, var(--accent) 9%, transparent)`,
                border: `1px solid color-mix(in srgb, var(--accent) 22%, transparent)`
            },
            children: [(0, R.jsx)(`div`, {
                style: {
                    flexShrink: 0,
                    width: 30,
                    height: 30,
                    borderRadius: `50%`,
                    display: `grid`,
                    placeItems: `center`,
                    fontSize: 15,
                    background: `color-mix(in srgb, var(--accent) 20%, transparent)`
                },
                children: `✨`
            }), (0, R.jsxs)(`div`, {
                style: {
                    minWidth: 0
                },
                children: [(0, R.jsxs)(`div`, {
                    style: {
                        fontSize: 11,
                        fontWeight: 800,
                        letterSpacing: `.04em`,
                        textTransform: `uppercase`,
                        color: `var(--ink-subtle)`,
                        display: `flex`,
                        alignItems: `center`,
                        gap: 8,
                        marginBottom: 3
                    },
                    children: [`Kai · Exit Assistant `, (0, R.jsx)(`span`, {
                        className: `chip ci`,
                        style: {
                            fontSize: 10
                        },
                        children: `READ-ONLY`
                    })]
                }), (0, R.jsxs)(`div`, {
                    style: {
                        fontSize: 12.5,
                        lineHeight: 1.55
                    },
                    children: [a > 0 && (0, R.jsxs)(R.Fragment, {
                        children: [a, ` exit(s) blocked · `]
                    }), o > 0 && (0, R.jsxs)(R.Fragment, {
                        children: [o, ` ready to release · `]
                    }), s, ` overdue blocking task(s). Ask “why is F&F blocked for …?”`, ` `, `— Kai reads and drafts reminders; it never releases F&F, overrides clearance or sets a rehire flag.`]
                })]
            })]
        }), (0, R.jsxs)(`div`, {
            className: `p2-kpi`,
            ...D(`exit.tiles`),
            style: {
                gridTemplateColumns: `repeat(auto-fit, minmax(300px, 1fr))`,
                maxWidth: `100%`
            },
            children: [(0, R.jsx)($, {
                label: `Active exits`,
                value: n ? .active_exits ? ? 0,
                sub: `submitted → clearance complete`,
                onClick: r
            }), (0, R.jsx)($, {
                label: `Pending approval`,
                value: t ? .pending_approvals ? ? 0,
                sub: `awaiting an approval step`,
                tone: t ? .pending_approvals ? ? 0 ? `amber` : void 0,
                onClick: r
            }), (0, R.jsx)($, {
                label: `Clearance blocked`,
                value: t ? .clearance_blocked ? ? 0,
                sub: `blocked with an overdue item`,
                tone: t ? .clearance_blocked ? ? 0 ? `red` : void 0,
                onClick: r
            }), (0, R.jsx)($, {
                label: `Overdue tasks`,
                value: t ? .overdue_tasks ? ? 0,
                sub: `tasks, not exits`,
                tone: t ? .overdue_tasks ? ? 0 ? `amber` : void 0,
                onClick: r
            }), (0, R.jsx)($, {
                label: `F&F ready`,
                value: t ? .fnf_ready ? ? 0,
                sub: `Ready to release — open to pay out`,
                tone: t ? .fnf_ready ? ? 0 ? `green` : void 0,
                onClick: r
            }), (0, R.jsx)($, {
                label: `F&F pending`,
                value: t ? .fnf_pending ? ? 0,
                sub: `clearance done, still blocked`,
                onClick: r
            }), n ? .documents_pending != null && (0, R.jsx)($, {
                label: `Documents pending`,
                value: n.documents_pending,
                sub: `relieving / experience unreleased`,
                onClick: i
            }), n ? .force_released != null && (0, R.jsx)($, {
                label: `Force-released`,
                value: n.force_released,
                sub: `Exits that skipped clearance — review these`,
                onClick: i
            })]
        })]
    })
}

function Mi({
    label: e,
    value: t,
    sub: n,
    tone: r
}) {
    return (0, R.jsxs)(`div`, {
        className: `p2-kpi-tile`,
        children: [(0, R.jsx)(`div`, {
            className: `p2-kpi-lbl`,
            children: e
        }), (0, R.jsx)(`div`, {
            className: `p2-kpi-val${r?` v-${r}`:``}`,
            children: t
        }), (0, R.jsx)(`div`, {
            className: `p2-kpi-sub`,
            children: n
        })]
    })
}

function Ni({
    onOpen: e
}) {
    let {
        data: t,
        isLoading: n,
        isError: r
    } = vi(), [i, a] = (0, B.useState)(``);
    if (n) return (0, R.jsx)(`div`, {
        className: `p2-card`,
        style: {
            textAlign: `center`,
            color: `var(--ink-muted)`
        },
        children: `Loading interviews…`
    });
    if (r || !t) return (0, R.jsx)(`div`, {
        className: `p2-card`,
        style: {
            textAlign: `center`,
            color: `var(--danger)`
        },
        children: `Could not load exit interviews.`
    });
    let o = t.stats,
        s = i.trim().toLowerCase(),
        c = s ? t.interviews.filter(e => `${e.employee_name} ${e.employee_number} ${e.department} ${e.interviewer}`.toLowerCase().includes(s)) : t.interviews,
        l = e => e === `submitted` ? `cp` : e === `scheduled` ? `cl` : e === `waived` ? `ci` : `ca`;
    return (0, R.jsxs)(R.Fragment, {
        children: [(0, R.jsxs)(`div`, {
            className: `p2-kpi`,
            children: [(0, R.jsx)(Mi, {
                label: `Scheduled`,
                value: String(o.scheduled),
                sub: `upcoming`
            }), (0, R.jsx)(Mi, {
                label: `Completed · 90d`,
                value: String(o.completed_90d),
                sub: `responses captured`,
                tone: `green`
            }), (0, R.jsx)(Mi, {
                label: `Coverage`,
                value: o.coverage_pct == null ? `—` : `${o.coverage_pct}%`,
                sub: `of eligible exits`
            }), (0, R.jsx)(Mi, {
                label: `Avg sentiment`,
                value: o.avg_sentiment == null ? `—` : o.avg_sentiment.toFixed(1),
                sub: `out of 5`,
                tone: `amber`
            })]
        }), (0, R.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, R.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [`Exit interviews`, (0, R.jsx)(`span`, {
                    style: {
                        marginLeft: `auto`,
                        fontSize: 11,
                        fontWeight: 600,
                        color: `var(--ink-subtle)`
                    },
                    children: `Create and publish your questions in Settings → Interview & Survey Forms`
                })]
            }), (0, R.jsx)(`div`, {
                className: `tbl-toolbar`,
                style: {
                    marginBottom: 10
                },
                children: (0, R.jsx)(`input`, {
                    className: `p2-cfg-input`,
                    style: {
                        maxWidth: 260
                    },
                    value: i,
                    placeholder: `Search employee…`,
                    "aria-label": `Search employee`,
                    onChange: e => a(e.target.value)
                })
            }), (0, R.jsx)(`div`, {
                className: `p2-tbl`,
                children: (0, R.jsx)(`div`, {
                    className: `exi-tbl-scroll`,
                    children: (0, R.jsxs)(`table`, {
                        children: [(0, R.jsx)(`thead`, {
                            children: (0, R.jsxs)(`tr`, {
                                children: [(0, R.jsx)(`th`, {
                                    children: `ID`
                                }), (0, R.jsx)(`th`, {
                                    children: `Employee`
                                }), (0, R.jsx)(`th`, {
                                    children: `Department`
                                }), (0, R.jsx)(`th`, {
                                    children: `Interviewer`
                                }), (0, R.jsx)(`th`, {
                                    children: `When`
                                }), (0, R.jsx)(`th`, {
                                    children: `Status`
                                }), (0, R.jsx)(`th`, {
                                    children: `Sentiment`
                                }), (0, R.jsx)(`th`, {
                                    style: {
                                        textAlign: `right`
                                    },
                                    children: `Action`
                                })]
                            })
                        }), (0, R.jsxs)(`tbody`, {
                            children: [c.map(t => (0, R.jsxs)(`tr`, {
                                children: [(0, R.jsx)(`td`, {
                                    children: t.employee_number || `—`
                                }), (0, R.jsx)(`td`, {
                                    style: {
                                        fontWeight: 700
                                    },
                                    children: t.employee_name
                                }), (0, R.jsx)(`td`, {
                                    children: t.department || `—`
                                }), (0, R.jsx)(`td`, {
                                    children: t.interviewer || `—`
                                }), (0, R.jsx)(`td`, {
                                    children: t.scheduled_at ? ? `—`
                                }), (0, R.jsx)(`td`, {
                                    children: (0, R.jsx)(`span`, {
                                        className: `chip ${l(t.status)}`,
                                        style: {
                                            fontSize: 11
                                        },
                                        title: t.status === `waived` && t.waived_reason ? t.waived_reason : void 0,
                                        children: t.status_label
                                    })
                                }), (0, R.jsx)(`td`, {
                                    children: t.sentiment == null ? `—` : `${t.sentiment} / 5`
                                }), (0, R.jsx)(`td`, {
                                    style: {
                                        textAlign: `right`
                                    },
                                    children: t.exit_uu && e && (0, R.jsx)(`button`, {
                                        type: `button`,
                                        className: `exi-link`,
                                        "aria-label": `Open the exit for ${t.employee_name}`,
                                        onClick: () => e(t.exit_uu),
                                        children: t.status === `submitted` ? `View` : t.status === `scheduled` ? `Capture` : `Open`
                                    })
                                })]
                            }, t.uu)), !c.length && (0, R.jsx)(`tr`, {
                                children: (0, R.jsx)(`td`, {
                                    colSpan: 8,
                                    style: {
                                        textAlign: `center`,
                                        color: `var(--ink-muted)`,
                                        padding: 18
                                    },
                                    children: t.interviews.length ? `No interviews match that search.` : `No interviews yet.`
                                })
                            })]
                        })]
                    })
                })
            }), (0, R.jsxs)(`div`, {
                className: `exi-hint`,
                style: {
                    marginTop: 10
                },
                children: [`Coverage counts completed interviews against every exit that has not been waived, so waiving one raises the percentage. Aggregates over anonymous responses are suppressed below n\xA0≥\xA0`, o.anonymity_floor, `.`]
            })]
        })]
    })
}

function Pi(e) {
    let t = e.trim();
    return a({
        queryKey: [`employee-profile`, t, `resignation`],
        enabled: t.length > 0,
        retry: !1,
        staleTime: 5 * 6e4,
        queryFn: async () => {
            let e = await s(`/kapi/v1/employees/${t}/resignation/`);
            return de.parse(e ? .data).resignation
        }
    })
}
var Fi = 50;

function Ii({
    options: e,
    value: t,
    onPick: n,
    loading: r,
    error: i,
    onRetry: a,
    onFirstFocus: o,
    excludeUus: s,
    required: c
}) {
    let [l, u] = (0, B.useState)(!1), [d, f] = (0, B.useState)(``), [p, m] = (0, B.useState)(0), h = (0, B.useRef)(void 0), g = `exi-trm-name-list`;
    (0, B.useEffect)(() => () => clearTimeout(h.current), []);
    let _ = (0, B.useMemo)(() => {
            let t = d.trim().toLowerCase(),
                n = s ? .length ? e.filter(e => !s.includes(e.uu)) : e;
            return t ? n.filter(e => `${e.name} ${e.sub}`.toLowerCase().includes(t)) : n
        }, [e, d, s]),
        v = _.slice(0, Fi),
        y = _.length - v.length;
    (0, B.useEffect)(() => {
        m(0)
    }, [d]);
    let b = e => {
            n(e), u(!1), f(e.name)
        },
        x = e => {
            f(e), u(!0)
        },
        S = i ? `Could not load employees` : r ? `Loading employees…` : `Search employee…`;
    return (0, R.jsxs)(`div`, {
        className: `exi-fg`,
        style: {
            position: `relative`
        },
        onFocus: () => o ? .(),
        children: [(0, R.jsxs)(`label`, {
            className: `exi-lbl`,
            htmlFor: `exi-trm-name`,
            children: [`Employee Name`, c && (0, R.jsx)(`span`, {
                "aria-hidden": `true`,
                children: ` *`
            })]
        }), (0, R.jsx)(`input`, {
            id: `exi-trm-name`,
            className: `exi-in`,
            type: `text`,
            role: `combobox`,
            "aria-expanded": l,
            "aria-controls": g,
            "aria-autocomplete": `list`,
            "aria-activedescendant": l && v[p] ? `exi-trm-opt-${v[p].uu}` : void 0,
            autoComplete: `off`,
            placeholder: S,
            value: l ? d : t ? t.name : ``,
            onFocus: () => {
                clearTimeout(h.current), x(``)
            },
            onClick: () => {
                l || x(``)
            },
            onChange: e => x(e.target.value),
            onBlur: () => {
                h.current = setTimeout(() => u(!1), 150)
            },
            onKeyDown: e => {
                if (e.key === `Escape`) {
                    u(!1);
                    return
                }
                if (!l && (e.key === `ArrowDown` || e.key === `ArrowUp`)) {
                    x(``);
                    return
                }
                if (l) {
                    if (e.key === `ArrowDown`) {
                        e.preventDefault(), m(e => Math.min(e + 1, v.length - 1));
                        return
                    }
                    if (e.key === `ArrowUp`) {
                        e.preventDefault(), m(e => Math.max(e - 1, 0));
                        return
                    }
                    if (e.key === `Home`) {
                        e.preventDefault(), m(0);
                        return
                    }
                    if (e.key === `End`) {
                        e.preventDefault(), m(v.length - 1);
                        return
                    }
                    e.key === `Enter` && (e.preventDefault(), v.length === 1 ? b(v[0]) : p > 0 && v[p] && b(v[p]))
                }
            }
        }), t && !l ? (0, R.jsxs)(`div`, {
            className: `exi-hint`,
            children: [`Selected: `, (0, R.jsx)(`b`, {
                children: t.name
            }), t.number ? ` · ${t.number}` : ``, ` `, (0, R.jsx)(`button`, {
                type: `button`,
                style: {
                    background: `none`,
                    border: 0,
                    padding: 0,
                    cursor: `pointer`,
                    color: `var(--accent)`,
                    font: `inherit`
                },
                onClick: () => {
                    n(null), f(``)
                },
                children: `Change`
            })]
        }) : null, l ? (0, R.jsx)(`div`, {
            id: g,
            role: `listbox`,
            "aria-label": `Employees`,
            className: `std-funpop`,
            onMouseDown: e => {
                e.preventDefault(), clearTimeout(h.current)
            },
            style: {
                position: `absolute`,
                top: `100%`,
                left: 0,
                right: 0,
                minWidth: 0,
                maxHeight: 240,
                marginTop: 2
            },
            children: r ? (0, R.jsx)(`div`, {
                style: {
                    padding: `10px 12px`,
                    fontSize: 12.5,
                    color: `var(--ink-muted)`
                },
                children: `Loading employees…`
            }) : i ? (0, R.jsxs)(`div`, {
                style: {
                    padding: `10px 12px`,
                    fontSize: 12.5,
                    color: `var(--ink-muted)`
                },
                children: [`Could not load employees.`, ` `, a ? (0, R.jsx)(`button`, {
                    type: `button`,
                    onClick: a,
                    style: {
                        background: `none`,
                        border: 0,
                        padding: 0,
                        cursor: `pointer`,
                        color: `var(--accent)`,
                        font: `inherit`
                    },
                    children: `Retry`
                }) : null]
            }) : v.length === 0 ? (0, R.jsx)(`div`, {
                style: {
                    padding: `10px 12px`,
                    fontSize: 12.5,
                    color: `var(--ink-muted)`
                },
                children: `No employees match`
            }) : (0, R.jsxs)(R.Fragment, {
                children: [v.map((e, n) => (0, R.jsxs)(`div`, {
                    id: `exi-trm-opt-${e.uu}`,
                    role: `option`,
                    "aria-selected": t ? .uu === e.uu,
                    className: `std-funpop-item`,
                    onClick: () => b(e),
                    onMouseEnter: () => m(n),
                    style: {
                        display: `block`,
                        background: n === p || t ? .uu === e.uu ? `rgba(91,91,255,.1)` : void 0
                    },
                    children: [(0, R.jsx)(`div`, {
                        style: {
                            fontWeight: 600
                        },
                        children: e.name
                    }), e.sub ? (0, R.jsx)(`div`, {
                        style: {
                            fontSize: 11,
                            color: `var(--ink-muted)`
                        },
                        children: e.sub
                    }) : null]
                }, e.uu)), y > 0 ? (0, R.jsxs)(`div`, {
                    style: {
                        padding: `8px 12px`,
                        fontSize: 11.5,
                        color: `var(--ink-muted)`
                    },
                    children: [`Showing `, v.length, ` of `, _.length, ` — keep typing to narrow.`]
                }) : null]
            })
        }) : null]
    })
}
var Li = new Set([`3`, `5`, `6`, `14`, `19`, `20`, `21`]),
    Ri = _n.filter(e => Li.has(e.code)),
    zi = () => (0, R.jsx)(`span`, {
        "aria-hidden": `true`,
        children: ` *`
    });

function Bi({
    onDone: e
}) {
    let {
        toast: t
    } = p(), {
        fmtDate: n
    } = ne(), r = hn(), [i, a] = (0, B.useState)({
        reason_code: ``,
        date_of_resignation: ``,
        requested_notice_period: ``,
        requested_last_working_date: ``,
        personal_email: ``,
        termination_letter: ``
    }), [o, s] = (0, B.useState)(null), [c, l] = (0, B.useState)(!1), [u, d] = (0, B.useState)(!1), f = N(c), m = (0, B.useMemo)(() => (f.data ? ? []).filter(e => e.uu).map(e => ({
        uu: e.uu,
        name: e.label,
        number: e.employee_number,
        sub: [e.employee_number, e.email].filter(Boolean).join(` · `)
    })), [f.data]), h = e => t => a(n => ({ ...n,
        [e]: t.target.value
    })), g = Pi(o ? .uu ? ? ``), v = g.isError ? `Unavailable` : g.isLoading ? `Loading…` : g.data ? g.data.notice_period > 0 ? `${g.data.notice_period} Days` : `Not set` : ``, y = i.requested_notice_period.trim(), b = Number(y), x = y && (!Number.isInteger(b) || b < 0 || b > 3650) ? `Required Notice Period must be a whole number of days (0–${ue}).` : null;

    function S() {
        !o || r.isPending || x || r.mutate({
            employee_uu: o.uu,
            date_of_resignation: i.date_of_resignation,
            requested_last_working_date: i.requested_last_working_date,
            reason_code: i.reason_code || void 0,
            requested_notice_period: y ? b : void 0,
            personal_email: i.personal_email || void 0,
            termination_letter: i.termination_letter || void 0
        }, {
            onSuccess: () => {
                d(!1), t({
                    title: `Employee terminated`,
                    message: `F&F initiated.`,
                    variant: `success`
                }), e()
            },
            onError: e => {
                d(!1), t({
                    title: `Could not terminate`,
                    message: e ? .body ? .error ? .message ? ? `Please try again.`,
                    variant: `error`
                })
            }
        })
    }
    return (0, R.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, R.jsx)(`div`, {
            className: `p2-card-title`,
            children: `Initiate termination`
        }), (0, R.jsxs)(`div`, {
            className: `exi-form-grid`,
            children: [(0, R.jsx)(Ii, {
                options: m,
                value: o,
                onPick: s,
                loading: f.isLoading,
                error: f.isError,
                onRetry: () => f.refetch(),
                onFirstFocus: () => l(!0),
                required: !0
            }), (0, R.jsxs)(`div`, {
                className: `exi-fg`,
                children: [(0, R.jsx)(`label`, {
                    className: `exi-lbl`,
                    children: `Official Notice Period`
                }), (0, R.jsx)(`input`, {
                    className: `exi-in`,
                    disabled: !0,
                    "aria-readonly": `true`,
                    value: v,
                    placeholder: `From employee profile`,
                    title: `The employee's contractual notice period, read from their profile. Not editable here — this form writes only the Required Notice Period.`
                })]
            }), (0, R.jsxs)(`div`, {
                className: `exi-fg`,
                children: [(0, R.jsx)(`label`, {
                    className: `exi-lbl`,
                    children: `Reason for Termination`
                }), (0, R.jsxs)(`select`, {
                    className: `exi-sel`,
                    value: i.reason_code,
                    onChange: h(`reason_code`),
                    children: [(0, R.jsx)(`option`, {
                        value: ``,
                        children: `Select`
                    }), Ri.map(e => (0, R.jsx)(`option`, {
                        value: e.code,
                        children: e.label
                    }, e.code))]
                })]
            }), (0, R.jsxs)(`div`, {
                className: `exi-fg`,
                children: [(0, R.jsxs)(`label`, {
                    className: `exi-lbl`,
                    children: [`Date of Termination`, (0, R.jsx)(zi, {})]
                }), (0, R.jsx)(`input`, {
                    className: `exi-in`,
                    type: `date`,
                    value: i.date_of_resignation,
                    onChange: h(`date_of_resignation`)
                })]
            }), (0, R.jsxs)(`div`, {
                className: `exi-fg`,
                children: [(0, R.jsx)(`label`, {
                    className: `exi-lbl`,
                    htmlFor: `exi-trm-np`,
                    children: `Required Notice Period`
                }), (0, R.jsx)(`input`, {
                    id: `exi-trm-np`,
                    className: `exi-in`,
                    placeholder: `e.g. 30`,
                    value: i.requested_notice_period,
                    onChange: h(`requested_notice_period`)
                }), x && (0, R.jsx)(`div`, {
                    className: `exi-hint`,
                    style: {
                        color: `var(--danger)`
                    },
                    role: `alert`,
                    children: x
                })]
            }), (0, R.jsxs)(`div`, {
                className: `exi-fg`,
                children: [(0, R.jsxs)(`label`, {
                    className: `exi-lbl`,
                    children: [`Last Working Date`, (0, R.jsx)(zi, {})]
                }), (0, R.jsx)(`input`, {
                    className: `exi-in`,
                    type: `date`,
                    value: i.requested_last_working_date,
                    onChange: h(`requested_last_working_date`)
                })]
            }), (0, R.jsxs)(`div`, {
                className: `exi-fg`,
                children: [(0, R.jsx)(`label`, {
                    className: `exi-lbl`,
                    children: `Personal Email`
                }), (0, R.jsx)(`input`, {
                    className: `exi-in`,
                    type: `email`,
                    placeholder: `example@gmail.com`,
                    value: i.personal_email,
                    onChange: h(`personal_email`)
                }), (0, R.jsx)(`div`, {
                    className: `exi-hint`,
                    children: `Used to send relieving letters and the F&F statement after their work email is closed.`
                })]
            }), (0, R.jsxs)(`div`, {
                className: `exi-fg wide`,
                children: [(0, R.jsx)(`label`, {
                    className: `exi-lbl`,
                    children: `Termination Letter`
                }), (0, R.jsx)(`textarea`, {
                    className: `exi-ta`,
                    placeholder: `Compose the termination letter…`,
                    value: i.termination_letter,
                    onChange: h(`termination_letter`)
                })]
            })]
        }), (0, R.jsxs)(`div`, {
            className: `exi-actions`,
            children: [(0, R.jsx)(`button`, {
                className: `btn bs`,
                onClick: e,
                children: `Cancel`
            }), (0, R.jsx)(`button`, {
                className: `btn bp`,
                onClick: () => d(!0),
                disabled: !o || r.isPending || !!x,
                children: r.isPending ? `Submitting…` : `Submit`
            })]
        }), (0, R.jsx)(_, {
            open: u,
            onOpenChange: e => {
                e || d(!1)
            },
            icon: `⚠️`,
            title: `Terminate this employee?`,
            description: o ? `${o.name}'s exit${o.number?` (${o.number})`:``} will start as accepted with last working day ${i.requested_last_working_date?n(i.requested_last_working_date):`as entered`}. Clearance and handover start now; payroll stops after that date.` : ``,
            footer: (0, R.jsxs)(R.Fragment, {
                children: [(0, R.jsx)(`button`, {
                    className: `btn bs`,
                    onClick: () => d(!1),
                    children: `Cancel`
                }), (0, R.jsx)(`button`, {
                    className: `btn bp`,
                    onClick: S,
                    disabled: r.isPending || !!x,
                    children: r.isPending ? `Submitting…` : `Terminate`
                })]
            }),
            children: (0, R.jsx)(`div`, {})
        })]
    })
}

function Vi({
    focus: e
} = {}) {
    let {
        toast: t
    } = p(), [n, r] = (0, B.useState)(`cc`), [i, a] = (0, B.useState)(`controls`), [o, s] = (0, B.useState)(null);
    (0, B.useEffect)(() => {
        (e === `handovers` || e === `clearance`) && (r(`cc`), s(null))
    }, [e]);
    let [c, l] = (0, B.useState)(`form`), [u, d] = (0, B.useState)(null), [f, m] = (0, B.useState)(!1), h = Hn(`pending`, `approvals`), g = Hn(`actioned`, `logs`), v = Un(), y = pn(), b = v.isLoading || v.isError ? null : v.data ? .pending_approvals ? ? null;

    function x() {
        u && y.mutate(u, {
            onSuccess: () => {
                t({
                    title: `Force-rejected`,
                    message: ``,
                    variant: `info`
                }), d(null)
            },
            onError: () => {
                t({
                    title: `Could not force-reject`,
                    message: `Please try again.`,
                    variant: `error`
                }), d(null)
            }
        })
    }
    return (0, R.jsxs)(`div`, {
        className: `role-panel active`,
        id: `exi-admin`,
        children: [(0, R.jsxs)(`div`, {
            className: `p2-hdr`,
            children: [(0, R.jsx)(`div`, {
                className: `p2-hdr-top`,
                ...D(`exit.header`),
                children: (0, R.jsxs)(`div`, {
                    className: `p2-title`,
                    children: [(0, R.jsx)(`h2`, {
                        children: `E-Exit`
                    }), (0, R.jsx)(`div`, {
                        style: {
                            marginLeft: 14
                        },
                        children: (0, R.jsx)(`p`, {
                            children: `Resignations, terminations & full-and-final offboarding`
                        })
                    })]
                })
            }), (0, R.jsx)(`div`, {
                className: `p2-subtabs`,
                ...D(`exit.tabs`),
                children: [`cc`, `approvals`, `termination`, `logs`, `interviews`, `analytics`, `settings`].map(e => (0, R.jsxs)(`button`, {
                    className: `p2-stab ${n===e?`active`:``}`,
                    onClick: () => {
                        r(e), s(null), l(`form`)
                    },
                    children: [e === `cc` ? `Command Center` : e === `approvals` ? `Approvals` : e === `termination` ? `Termination` : e === `logs` ? `Logs` : e === `interviews` ? `Interviews` : e === `analytics` ? `Analytics` : `Settings`, e === `approvals` && b != null && (0, R.jsx)(`span`, {
                        className: `p2-stab-n`,
                        children: b
                    })]
                }, e))
            })]
        }), (0, R.jsxs)(`div`, {
            className: `screen active`,
            children: [n === `cc` && (o ? (0, R.jsx)(Z, {
                uu: o,
                role: `admin`,
                initialTab: c,
                onBack: () => s(null)
            }) : (0, R.jsxs)(R.Fragment, {
                children: [(0, R.jsx)(Kt, {
                    focus: e
                }), (0, R.jsx)(Xt, {
                    focus: e
                }), (0, R.jsx)(ji, {
                    onGo: e => {
                        r(e === `logs` ? `logs` : `approvals`)
                    }
                }), (0, R.jsx)(Ai, {
                    onOpen: s
                })]
            })), n === `approvals` && (o ? (0, R.jsx)(Z, {
                uu: o,
                role: `admin`,
                initialTab: c,
                onBack: () => s(null)
            }) : (0, R.jsxs)(R.Fragment, {
                children: [(0, R.jsx)(Yn, {}), (0, R.jsx)(Jn, {
                    title: `Pending exit approvals`,
                    variant: `approvals`,
                    exportScope: `approvals`,
                    rows: h.rows,
                    totalRows: h.total,
                    loading: h.list.isLoading,
                    onOpen: s,
                    ...h.tableProps
                })]
            })), n === `termination` && (0, R.jsx)(Bi, {
                onDone: () => {
                    r(`approvals`), h.list.refetch()
                }
            }), n === `logs` && (o ? (0, R.jsx)(Z, {
                uu: o,
                role: `admin`,
                initialTab: c,
                readOnly: f,
                onBack: () => {
                    s(null), l(`form`), m(!1)
                }
            }) : (0, R.jsx)(Jn, {
                title: `Exit logs`,
                variant: `logs`,
                exportScope: `logs`,
                rows: g.rows,
                totalRows: g.total,
                loading: g.list.isLoading,
                onOpen: e => {
                    let t = g.rows.find(t => t.uu === e);
                    m(!!t && !t.is_actionable), l(`form`), s(e)
                },
                onForceReject: e => d(e),
                onSettle: e => {
                    m(!1), s(e), l(`settlement`)
                },
                ...g.tableProps
            })), n === `interviews` && (o ? (0, R.jsx)(Z, {
                uu: o,
                role: `admin`,
                initialTab: `interview`,
                onBack: () => s(null)
            }) : (0, R.jsx)(Ni, {
                onOpen: e => {
                    s(e), l(`interview`)
                }
            })), n === `analytics` && (0, R.jsx)(ti, {}), n === `settings` && (0, R.jsxs)(R.Fragment, {
                children: [(0, R.jsxs)(`div`, {
                    className: `exi-itabs`,
                    children: [(0, R.jsx)(`button`, {
                        className: `exi-itab ${i===`controls`?`active`:``}`,
                        onClick: () => a(`controls`),
                        children: `E-Exit Controls`
                    }), (0, R.jsx)(`button`, {
                        className: `exi-itab ${i===`authorities`?`active`:``}`,
                        onClick: () => a(`authorities`),
                        children: `Authorities`
                    }), (0, R.jsx)(`button`, {
                        className: `exi-itab ${i===`documents`?`active`:``}`,
                        onClick: () => a(`documents`),
                        children: `Exit Documents`
                    }), (0, R.jsx)(`button`, {
                        className: `exi-itab ${i===`checklist`?`active`:``}`,
                        onClick: () => a(`checklist`),
                        children: `Checklist Templates`
                    }), (0, R.jsx)(`button`, {
                        className: `exi-itab ${i===`forms`?`active`:``}`,
                        onClick: () => a(`forms`),
                        children: `Interview & Survey Forms`
                    }), (0, R.jsx)(`button`, {
                        className: `exi-itab ${i===`chains`?`active`:``}`,
                        onClick: () => a(`chains`),
                        children: `Approval Chains`
                    })]
                }), i === `controls` && (0, R.jsx)(Jr, {}), i === `authorities` && (0, R.jsx)(Qr, {}), i === `documents` && (0, R.jsx)(fi, {}), i === `checklist` && (0, R.jsx)(pi, {}), i === `forms` && (0, R.jsx)(wi, {}), i === `chains` && (0, R.jsx)(Di, {})]
            })]
        }), (0, R.jsx)(_, {
            open: !!u,
            onOpenChange: e => {
                e || d(null)
            },
            icon: `⚠️`,
            title: `Force reject this exit?`,
            description: `This reverses an actioned exit. The employee's termination dates will be cleared.`,
            footer: (0, R.jsxs)(R.Fragment, {
                children: [(0, R.jsx)(`button`, {
                    className: `btn bs`,
                    onClick: () => d(null),
                    children: `Cancel`
                }), (0, R.jsx)(`button`, {
                    className: `btn bp`,
                    onClick: x,
                    disabled: y.isPending,
                    children: `Force Reject`
                })]
            }),
            children: (0, R.jsx)(`div`, {})
        })]
    })
}

function Hi() {
    let e = h(`exit.v2`),
        {
            role: t
        } = u(),
        {
            focus: n
        } = ce.useSearch();
    if (!e) return window.location.href = `/legacy/employee-exit`, null;
    let r;
    switch (t) {
        case `admin`:
        case `ceo`:
            r = (0, R.jsx)(Vi, {
                focus: n
            });
            break;
        case `manager`:
            r = (0, R.jsx)(Br, {
                focus: n
            });
            break;
        case `employee`:
            r = (0, R.jsx)(jn, {
                focus: n
            });
            break;
        default:
            r = (0, R.jsx)(jn, {
                focus: n
            });
            break
    }
    return (0, R.jsx)(F, {
        feature: `exit`,
        preview: (0, R.jsx)(pe, {}),
        children: (0, R.jsx)(`div`, {
            id: `view-exit`,
            className: `view active`,
            children: r
        })
    })
}
export {
    Hi as component
};