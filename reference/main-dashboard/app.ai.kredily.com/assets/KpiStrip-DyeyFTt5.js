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
    t as r
} from "./react-dom-rMUovVdx.js";
import {
    p as i,
    t as a
} from "./useQuery-DNYBQ5CA.js";
import {
    t as o
} from "./useMutation-BkznPyBG.js";
import {
    v as s
} from "./useAuth-DkEkuI-s.js";
import {
    n as c
} from "./OrgLocaleProvider-DNA7X0rP.js";
import {
    n as ee
} from "./Toast-3fL0CG5X.js";
import {
    r as l
} from "./ui-DNbO7hJK.js";
import {
    n as u
} from "./ConfirmDialog-DgihC2Up.js";
import {
    t as te
} from "./Modal-C3p2NS52.js";
import {
    _ as d,
    d as f,
    f as p,
    g as m,
    h,
    m as g,
    o as _,
    r as v,
    s as y
} from "./schemas-0EXweDvc.js";
import {
    t as b
} from "./coerce-DnwQ4mW3.js";
var x = e(t(), 1),
    S = n(),
    C = e(r(), 1),
    w = v([`P`, `A`, `R`, `D`]);
v([`ok`, `soft`, `hard`]), v([`success`, `warning`, `danger`, `info`, `neutral`, `brand`]);
var T = p({
        uu: h(),
        employee_uu: h().nullable().optional(),
        employee_name: h().nullish().transform(e => e ? ? ``),
        employee_number: h().nullable().optional(),
        department: h().nullish().transform(e => e ? ? ``),
        component: h().nullable().optional(),
        component_uu: h().nullable().optional(),
        sub_component: h().nullish().transform(e => e ? ? ``),
        amount: h(),
        approved_amount: h().nullable().optional(),
        currency: h().nullish().transform(e => e ? ? `INR`),
        status: w,
        description: h().nullish().transform(e => e ? ? ``),
        reject_reason: h().nullable().optional(),
        doc_detail: g(h(), d()).nullable().optional(),
        applied_date: h().nullable().optional(),
        expense_date: h().nullable().optional(),
        actioned_date: h().nullable().optional(),
        actioned_by_name: h().nullish().transform(e => e ? ? ``),
        current_approval: p({
            position: f().int(),
            total_levels: f().int(),
            level_role: h().nullable().optional(),
            role_label: h().nullish().transform(e => e ? ? ``),
            approver_name: h().nullish().transform(e => e ? ? ``),
            joint: y().nullish().transform(e => e ? ? !1),
            status: h().nullable().optional(),
            hold_reason: h().nullable().optional()
        }).nullable().optional(),
        my_action: p({
            status: h(),
            level: f().int().nullable().optional(),
            role_label: h().nullish().transform(e => e ? ? ``),
            actioned_on: h().nullable().optional(),
            comment: h().nullable().optional()
        }).nullable().optional(),
        payout_status: h().nullable().optional(),
        policy_status: v([`flagged`, `within`, `not_checked`]).nullish().transform(e => e ? ? `not_checked`),
        policy_flag: v([`over_limit`, `no_receipt`]).nullable().optional(),
        policy_flag_reason: h().nullable().optional(),
        policy_checked_on: h().nullable().optional(),
        can_edit: y().optional(),
        has_payout: y().optional()
    }),
    E = p({
        results: _(T),
        count: f().int(),
        page: f().int(),
        num_pages: f().int()
    }),
    D = p({
        timeline: _(p({
            level: f().int(),
            level_role: h().nullable().optional(),
            status: h(),
            is_active: y(),
            is_final_level: y(),
            approver: m([f(), h()]).nullable().optional(),
            approver_name: h().nullish().transform(e => e ? ? ``),
            approved_amount: h().nullable().optional(),
            rejection_comment: h().nullable().optional(),
            role_label: h().nullish().transform(e => e ? ? ``),
            is_joint: y().nullish().transform(e => e ? ? !1),
            actor_source: h().nullable().optional(),
            held_by_name: h().nullish().transform(e => e ? ? ``)
        })),
        can_action: y().optional()
    }),
    O = p({
        counts: p({
            P: f().int(),
            A: f().int(),
            R: f().int(),
            D: f().int().nullish().transform(e => e ? ? 0),
            total: f().int()
        }),
        amounts: p({
            P: h().nullish().transform(e => e ? ? `0`),
            A: h().nullish().transform(e => e ? ? `0`),
            R: h().nullish().transform(e => e ? ? `0`),
            D: h().nullish().transform(e => e ? ? `0`),
            total: h().nullish().transform(e => e ? ? `0`)
        }).nullish().transform(e => e ? ? {
            P: `0`,
            A: `0`,
            R: `0`,
            D: `0`,
            total: `0`
        })
    });
p({
    sub_comp_uu: h(),
    sub_comp_name: h()
});
var k = p({
        components: _(p({
            component_uu: h(),
            component_name: h(),
            enable_grade_based: y().nullable().optional(),
            grade_wise_data: g(h(), d()).nullable().optional(),
            gl_code: h().nullable().optional(),
            default_cap: h().nullable().optional(),
            receipt_required_over: h().nullable().optional(),
            itc_eligibility: h().nullable().optional(),
            is_active: y().nullable().optional(),
            sub_component: _(p({
                sub_comp_uu: h(),
                sub_comp_name: h(),
                is_used: y().optional(),
                gl_code: h().nullable().optional(),
                default_cap: h().nullable().optional(),
                receipt_required_over: h().nullable().optional(),
                is_active: y().nullable().optional()
            })).nullish().transform(e => e ? ? [])
        }))
    }),
    ne = p({
        sub_comp_uu: h(),
        name: h(),
        gl_code: h().nullable().optional(),
        effective_gl_code: h().nullable().optional(),
        posts_to_parent: y().nullish().transform(e => e ? ? !1),
        reimbursed: h().nullish().transform(e => e ? ? `0`),
        claims: f().nullish().transform(e => e ? ? 0)
    }),
    re = p({
        rows: _(p({
            component_uu: h(),
            name: h(),
            gl_code: h().nullable().optional(),
            reimbursed: h().nullish().transform(e => e ? ? `0`),
            claims: f().nullish().transform(e => e ? ? 0),
            category_reimbursed: h().nullable().optional(),
            category_claims: f().nullable().optional(),
            sub_components: _(ne).nullish().transform(e => e ? ? [])
        })).nullish().transform(e => e ? ? []),
        cycle: p({
            month: f(),
            year: f()
        }).optional()
    }),
    A = p({
        code: h(),
        symbol: h().nullish().transform(e => e ? ? ``),
        name: h().nullish().transform(e => e ? ? ``),
        decimals: f().nullish().transform(e => e ? ? 2),
        is_base: y().nullish().transform(e => e ? ? !1),
        in_catalog: y().nullish().transform(e => e ? ? !0)
    }),
    ie = p({
        currency_catalog: _(A).nullish().transform(e => e ? ? []),
        base_currency: h().nullish().transform(e => e ? ? `INR`),
        base_currency_editable: y().optional(),
        base_currency_locked_reason: v([`indian_tenant`, `payroll_amounts_exist`]).nullable().optional(),
        reimburse_via_payroll: y().nullish().transform(e => e ? ? !1),
        allow_multi_currency: y().nullish().transform(e => e ? ? !1),
        receipt_ocr_autofill: y().optional(),
        ocr_enabled: y().optional(),
        restrict_manager: y().optional(),
        skip_approval: y().optional()
    }),
    ae = p({
        autopilot_enabled: y().nullish().transform(e => e ? ? !1),
        autopilot_max_amount: h().nullable().default(null),
        autopilot_log_to_timeline: y().nullish().transform(e => e ? ? !0)
    }),
    oe = p({
        code: h(),
        rate: h().nullable().default(null),
        as_of: h().nullable().default(null),
        is_enabled: y().nullish().transform(e => e ? ? !1)
    }),
    se = p({
        base_currency: h().nullish().transform(e => e ? ? `INR`),
        base_currency_editable: y().optional(),
        base_currency_locked_reason: v([`indian_tenant`, `payroll_amounts_exist`]).nullable().optional(),
        catalog: _(A).nullish().transform(e => e ? ? []),
        rates: _(oe).nullish().transform(e => e ? ? [])
    }),
    ce = p({
        employee_uu: h().nullish().transform(e => e ? ? ``),
        name: h().nullish().transform(e => e ? ? ``),
        employee_name: h().nullish().transform(e => e ? ? ``),
        missing: _(h()).nullish().transform(e => e ? ? [])
    });
p({
    email_address: h().nullable().default(null),
    inbox_token_generated_on: h().nullable().default(null),
    ingestion_live: y().nullish().transform(e => e ? ? !1),
    unreachable: _(ce).nullish().transform(e => e ? ? []),
    unreachable_count: f().nullish().transform(e => e ? ? 0),
    unreachable_sample_limit: f().nullish().transform(e => e ? ? 0),
    whatsapp_has_storage: y().nullish().transform(e => e ? ? !1),
    whatsapp_number: h().nullable().default(null)
}), p({
    advances: _(p({
        uu: h(),
        reason: h().nullish().transform(e => e ? ? ``),
        amount: h(),
        settled: h().nullish().transform(e => e ? ? `0`),
        balance: h().nullish().transform(e => e ? ? `0`),
        status: w
    })).nullish().transform(e => e ? ? [])
}), p({
    drafts: _(p({
        uu: h(),
        source: h().nullish().transform(e => e ? ? ``),
        submitted_by: h().nullish().transform(e => e ? ? ``),
        component: h().nullish().transform(e => e ? ? ``),
        merchant: h().nullish().transform(e => e ? ? ``),
        amount: h(),
        status: h().nullish().transform(e => e ? ? ``)
    })).nullish().transform(e => e ? ? [])
});
var le = p({
        label: h(),
        value: h(),
        sub: h().optional(),
        tone: h().optional()
    }),
    j = p({
        label: h().optional(),
        name: h().optional(),
        val: f()
    });
p({
    kpis: _(le).nullish().transform(e => e ? ? []),
    categories: _(j).nullish().transform(e => e ? ? []),
    months: _(j).nullish().transform(e => e ? ? []),
    departments: _(j).nullish().transform(e => e ? ? [])
});
var M = v([`low`, `med`, `high`]).catch(`low`),
    ue = {
        checks: _(p({
            key: h(),
            label: h(),
            passed: y()
        })).optional(),
        reasons: _(h()).optional(),
        why_headline: h().optional(),
        dup_link_display: h().optional()
    },
    de = p({
        kpi: p({
            total_pending: f(),
            high_risk: f(),
            med_risk: f(),
            low_risk: f(),
            auto_approve: f(),
            needs_review: f()
        }),
        items: _(p({
            claim_uu: h(),
            employee_name: h().nullish().transform(e => e ? ? ``),
            employee_id: f().nullable().optional(),
            amount: b().nullish().transform(e => e ? ? 0),
            category: h().nullish().transform(e => e ? ? ``),
            expense_date: h().nullable().optional(),
            description: h().nullish().transform(e => e ? ? ``),
            risk_score: f().nullish().transform(e => e ? ? 0),
            risk_band: M,
            verdict: h().nullish().transform(e => e ? ? `auto`),
            signals: _(h()).nullish().transform(e => e ? ? []),
            ...ue
        })).nullish().transform(e => e ? ? [])
    }),
    fe = p({
        kpi: p({
            total_live_claims: f(),
            low: f(),
            med: f(),
            high: f()
        }),
        flags_by_type: g(h(), f()).nullish().transform(e => e ? ? {}),
        top_risks: _(p({
            source_claim_uu: h(),
            source_employee_id: f().nullable().optional(),
            amount: b().nullish().transform(e => e ? ? 0),
            category: h().nullish().transform(e => e ? ? ``),
            merchant: h().nullish().transform(e => e ? ? ``),
            risk_score: f().nullish().transform(e => e ? ? 0),
            risk_band: M,
            signals: _(h()).nullish().transform(e => e ? ? []),
            claim_date: h().nullable().optional()
        })).nullish().transform(e => e ? ? [])
    }),
    pe = p({
        kpi: p({
            total_approved_unpaid: f()
        }),
        items: _(p({
            claim_uu: h(),
            employee_name: h().nullish().transform(e => e ? ? ``),
            employee_id: f().nullable().optional(),
            approved_amount: b().nullish().transform(e => e ? ? 0),
            category: h().nullish().transform(e => e ? ? ``),
            payout_status: h().nullish().transform(e => e ? ? ``),
            payout_entry_id: f().nullable().optional(),
            risk_score: f().nullish().transform(e => e ? ? 0),
            risk_band: M,
            signals: _(h()).nullish().transform(e => e ? ? []),
            actioned_date: h().nullable().optional(),
            reason: h().optional()
        })).nullish().transform(e => e ? ? [])
    }),
    me = p({
        kpi: p({
            total_high_risk: f(),
            fraud_signals: f(),
            velocity_alerts: f().optional(),
            est_leakage_saved: b().optional()
        }),
        items: _(p({
            source_claim_uu: h(),
            source_employee_id: f().nullable().optional(),
            employee_name: h().optional(),
            amount: b().nullish().transform(e => e ? ? 0),
            category: h().nullish().transform(e => e ? ? ``),
            merchant: h().nullish().transform(e => e ? ? ``),
            risk_score: f().nullish().transform(e => e ? ? 0),
            risk_band: M,
            signals: _(h()).nullish().transform(e => e ? ? []),
            claim_date: h().nullable().optional(),
            verdict: h().nullish().transform(e => e ? ? ``),
            dup_link_claim: h().nullish().transform(e => e ? ? ``),
            expense_status: h().nullish().transform(e => e ? ? ``),
            ...ue
        })).nullish().transform(e => e ? ? [])
    }),
    he = p({
        kpi: p({
            total_merchants: f(),
            total_spend: b().nullish().transform(e => e ? ? 0)
        }),
        items: _(p({
            merchant: h().nullish().transform(e => e ? ? ``),
            total_spend: b().nullish().transform(e => e ? ? 0),
            claim_count: f().nullish().transform(e => e ? ? 0),
            flagged_count: f().nullish().transform(e => e ? ? 0),
            flagged_pct: b().nullish().transform(e => e ? ? 0)
        })).nullish().transform(e => e ? ? [])
    }),
    N = p({
        uu: h(),
        name: h()
    }),
    ge = p({
        component_uu: h(),
        component_name: h().nullish().transform(e => e ? ? ``),
        sub_component_uu: h().nullable(),
        sub_component_name: h().nullable().optional(),
        per_claim_cap: h().nullable().optional(),
        receipt_required_over: h().nullable().optional(),
        no_cap: y().nullable().optional(),
        no_receipt_required: y().nullable().optional()
    }),
    _e = p({
        uu: h(),
        name: h(),
        icon: h().nullable().optional(),
        is_default: y().nullish().transform(e => e ? ? !1),
        is_active: y().nullish().transform(e => e ? ? !0),
        grades: _(N).nullish().transform(e => e ? ? []),
        departments: _(N).nullish().transform(e => e ? ? []),
        employee_count: f().int().nullish().transform(e => e ? ? 0),
        caps: _(ge).nullish().transform(e => e ? ? []),
        effective_from: h().nullable()
    }),
    ve = p({
        grades: _(N).nullish().transform(e => e ? ? []),
        departments: _(N).nullish().transform(e => e ? ? [])
    }),
    ye = p({
        policies: _(_e),
        scope_options: ve
    }),
    be = p({
        employee_count: f().int(),
        sample: _(p({
            uu: h(),
            name: h().nullish().transform(e => e ? ? ``),
            grade: h().nullable().optional(),
            department: h().nullable().optional()
        })).nullish().transform(e => e ? ? [])
    }),
    xe = p({
        categories: _(N.extend({
            default_cap: h().nullable().optional()
        })),
        policies: _(N.extend({
            icon: h().nullable().optional()
        })),
        cells: g(h(), g(h(), h().nullable()))
    }),
    P = p({
        mileage_4w: h().nullable(),
        mileage_2w: h().nullable(),
        per_diem_domestic: h().nullable(),
        per_diem_intl: h().nullable(),
        per_diem_intl_currency: h().nullish().transform(e => e ? ? `USD`)
    }),
    Se = p({
        type: h(),
        gt: m([h(), f()]).transform(String).nullable().optional(),
        categories: _(h()).nullish().transform(e => e ? ? []),
        policy: y().nullish().transform(e => e ? ? !1)
    }),
    Ce = p({
        key: h(),
        label: h().nullish().transform(e => e ? ? ``),
        approver_sources: _(h()).optional(),
        approver_source: h().optional(),
        joint: y().nullish().transform(e => e ? ? !1),
        enabled: y().nullish().transform(e => e ? ? !0),
        order: f().int(),
        condition: Se,
        is_final: y().nullish().transform(e => e ? ? !1)
    }),
    we = p({
        has_custom_chain: y().nullish().transform(e => e ? ? !1),
        chain: _(Ce).nullish().transform(e => e ? ? []),
        editable: y().nullish().transform(e => e ? ? !0),
        legacy_notes: _(h()).nullish().transform(e => e ? ? [])
    }),
    Te = p({
        steps: _(p({
            order: f().int(),
            label: h().nullish().transform(e => e ? ? ``),
            approver_names: _(h()).nullish().transform(e => e ? ? []),
            joint: y().nullish().transform(e => e ? ? !1),
            is_final: y().nullish().transform(e => e ? ? !1)
        })).nullish().transform(e => e ? ? []),
        level_count: f().int().nullable().optional(),
        notes: _(h()).nullish().transform(e => e ? ? []),
        skipped_levels: _(p({
            order: f().int(),
            label: h().nullish().transform(e => e ? ? ``),
            reason: h().nullish().transform(e => e ? ? ``)
        })).nullish().transform(e => e ? ? []),
        simulated_chain: v([`draft`, `saved`]).default(`saved`)
    }),
    F = m([h(), f()]).transform(e => e === `` ? null : Number(e)).nullable().default(null),
    Ee = p({
        auto_approve_under: h().nullable().default(null),
        policy_violation_adds_review: y().nullish().transform(e => e ? ? !1),
        admins_can_override: y().nullish().transform(e => e ? ? !1),
        block_claims_older_than_days: F,
        restrict_manager_approval: y().nullish().transform(e => e ? ? !1),
        allow_skip_approver: y().nullish().transform(e => e ? ? !1),
        approval_threshold: h().nullable().default(null),
        auto_finalize_after_manager: y().nullish().transform(e => e ? ? !1),
        auto_escalation_days: F,
        mandatory_rejection_comment: y().nullish().transform(e => e ? ? !1)
    }),
    I = p({
        count: f(),
        sum: h()
    }),
    De = p({
        currency: h().nullish(),
        pending: I,
        on_hold: I,
        approved_unpaid: I,
        reimbursed_ytd: I.extend({
            year: f()
        }),
        advance_balance: h().nullable(),
        advance_source: h().nullish()
    }),
    Oe = p({
        policy: p({
            policy_uu: h().nullable(),
            policy_name: h().nullable(),
            source: h().nullish(),
            reason: h().nullish()
        }),
        caps: _(p({
            component_uu: h(),
            component_name: h(),
            per_claim_cap: h().nullable(),
            receipt_required_over: h().nullable(),
            cap_source: h(),
            receipt_source: h()
        })),
        approval: p({
            multilevel_enabled: y(),
            has_custom_chain: y(),
            levels: _(p({
                order: f(),
                label: h().nullable(),
                joint: y(),
                condition_text: h(),
                approver_names: _(h())
            })),
            notes: _(h())
        }),
        rates: P
    }),
    ke = p({
        policy_status: v([`within`, `flagged`]),
        policy_flag: v([`over_limit`, `no_receipt`]).nullable(),
        policy_flag_reason: h().nullable(),
        per_claim_cap: h().nullable(),
        receipt_required_over: h().nullable(),
        steps: _(p({
            order: f(),
            label: h().nullable(),
            joint: y(),
            is_final: y(),
            approver_names: _(h())
        })),
        notes: _(h()),
        computed: p({
            amount: h(),
            currency: h(),
            description: h()
        }).nullish()
    }),
    L = p({
        uu: h(),
        payload: p({
            expense_component: h().nullish(),
            expense_sub_component: h().nullish(),
            amount: h().nullish(),
            currency: h().nullish(),
            expense_date: h().nullish(),
            description: h().nullish(),
            merchant: h().nullish(),
            kind: h().nullish(),
            km: h().nullish(),
            vehicle: h().nullish(),
            days: h().nullish(),
            region: h().nullish()
        }).passthrough(),
        component_name: h().nullable(),
        receipts: g(h(), p({
            doc_name: h().nullish(),
            url: h().nullish()
        }).passthrough()),
        receipt_count: f(),
        created_on: h().nullable(),
        updated_on: h().nullable()
    }),
    Ae = p({
        results: _(L)
    }),
    R = `/kapi/v1/expense`,
    je = `/kapi/v1/wi/modules/expense`;

function z() {
    let e = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/);
    return e ? decodeURIComponent(e[1]) : ``
}
var B = class extends Error {
        status;
        body;
        constructor(e, t, n) {
            super(e), this.name = `ExpenseApiError`, this.status = t, this.body = n
        }
    },
    V = `Try again in a moment, or refresh the page.`;

function H(e, t, n) {
    console.error(`[expense api] ${e} → ${t.status} ${t.statusText||``} · ${n}`)
}
var Me = [`FEATURE_NOT_IN_PLAN`, `SUBSCRIPTION_EXPIRED`, `ENTITLEMENT_CHECK_FAILED`];

function U(e, t) {
    if (e !== 403 || typeof window > `u`) return;
    let n = t ? .error;
    if (!n ? .code || !Me.includes(n.code)) return;
    let r = n.details ? ? {};
    window.dispatchEvent(new CustomEvent(`kredily:entitlement-denied`, {
        detail: {
            code: n.code,
            feature: r.feature,
            reason: r.reason,
            gating_key: r.gating_key
        }
    }))
}
async function W(e, t) {
    let n = e.headers.get(`content-type`) ? ? ``;
    if (!n.includes(`application/json`)) throw e.redirected || e.url.includes(`/login`) ? new B(`Session expired — please log in again.`, e.status, null) : (H(t, e, `content-type "${n||`none`}" (expected JSON — a stale route or a proxy answering with HTML will do this)`), new B(V, e.status, null));
    let r = await e.json().catch(() => ({}));
    return e.ok || U(e.status, r), {
        ok: e.ok,
        json: r
    }
}

function G(e, t, n) {
    return n ? .error ? .message || (H(e, t, `no error.message in the envelope`), V)
}
async function K(e, t) {
    let n = await fetch(`${R}${e}`, {
            credentials: `include`,
            headers: {
                Accept: `application/json`
            }
        }),
        {
            ok: r,
            json: i
        } = await W(n, `GET ${e}`);
    if (!r) throw new B(G(`GET ${e}`, n, i), n.status, i);
    return t.parse(i.data)
}
async function Ne(e, t) {
    let n = await fetch(`${R}${e}`, {
            credentials: `include`,
            headers: {
                Accept: `application/json`
            }
        }),
        {
            ok: r,
            json: i
        } = await W(n, `GET ${e}`);
    if (!r) throw new B(G(`GET ${e}`, n, i), n.status, i);
    return {
        value: t.parse(i.data),
        raw: i.data
    }
}
async function Pe(e, t) {
    let n = await fetch(`${je}${e}`, {
            credentials: `include`,
            headers: {
                Accept: `application/json`
            }
        }),
        {
            ok: r,
            json: i
        } = await W(n, `GET ${e}`);
    if (!r) throw new B(G(`GET ${e}`, n, i), n.status, i);
    return t.parse(i.data)
}
async function q(e, t, n, r = `POST`) {
    let i = await fetch(`${R}${e}`, {
            method: r,
            credentials: `include`,
            headers: {
                "X-CSRFToken": z(),
                Accept: `application/json`
            },
            body: t
        }),
        {
            ok: a,
            json: o
        } = await W(i, `${r} ${e}`);
    if (!a) throw new B(o ? .message || G(`${r} ${e}`, i, o), i.status, o);
    return n ? n.parse(o.data) : o.data ? ? o
}
async function J(e, t, n, r) {
    let i = await fetch(`${R}${t}`, {
            method: e,
            credentials: `include`,
            headers: {
                "Content-Type": `application/json`,
                "X-CSRFToken": z(),
                Accept: `application/json`
            },
            body: n == null ? void 0 : JSON.stringify(n)
        }),
        {
            ok: a,
            json: o
        } = await W(i, `${e} ${t}`);
    if (!a) throw new B(G(`${e} ${t}`, i, o), i.status, o);
    return r ? r.parse(o.data) : o.data
}
async function Fe(e, t, n) {
    let r = await fetch(`${R}${e}`, {
        method: `POST`,
        credentials: `include`,
        headers: {
            "Content-Type": `application/json`,
            "X-CSRFToken": z()
        },
        body: JSON.stringify(t)
    });
    if (!r.ok) {
        let t = await r.json().catch(() => ({}));
        throw U(r.status, t), new B(t ? .error ? .message || t ? .message || G(`POST ${e}`, r, t), r.status, t)
    }
    let i = r.headers.get(`Content-Disposition`) ? ? ``,
        a = /filename="?([^";]+)"?/.exec(i) ? .[1],
        o = await r.blob(),
        s = URL.createObjectURL(o),
        c = document.createElement(`a`);
    c.href = s, c.download = a || n, document.body.appendChild(c), c.click(), c.remove(), URL.revokeObjectURL(s)
}

function Y(e) {
    let t = new URLSearchParams;
    e.scope && t.set(`scope`, e.scope), e.employee && t.set(`employee`, e.employee), e.status && t.set(`status`, e.status), e.category && t.set(`category`, e.category), e.sub && t.set(`sub`, e.sub), e.q && t.set(`q`, e.q), e.month && t.set(`month`, String(e.month)), e.year && t.set(`year`, String(e.year)), e.dept && t.set(`dept`, e.dept), e.designation && t.set(`designation`, e.designation), e.sort && t.set(`sort`, e.sort), e.policy && t.set(`policy`, e.policy), e.page && t.set(`page`, String(e.page)), e.pageSize && t.set(`page_size`, String(e.pageSize));
    let n = t.toString();
    return n ? `?${n}` : ``
}

function Ie(e = {}, t = {}) {
    return a({
        queryKey: [`expense`, `claims`, e],
        queryFn: () => K(`/claims/${Y(e)}`, E),
        staleTime: 6e4,
        enabled: t.enabled ? ? !0
    })
}
async function Le(e) {
    let t = [];
    for (let n = 1;; n++) {
        let r = await K(`/claims/${Y({...e,page:n,pageSize:200})}`, E);
        if (t.push(...r.results), n >= r.num_pages || !r.results.length) return t
    }
}

function Re(e) {
    return a({
        queryKey: [`expense`, `claim`, e],
        queryFn: () => K(`/claims/${e}/`, T),
        enabled: !!e,
        staleTime: 6e4
    })
}

function ze(e) {
    return a({
        queryKey: [`expense`, `claim`, e, `timeline`],
        queryFn: () => K(`/claims/${e}/timeline/`, D),
        enabled: !!e,
        staleTime: 3e4
    })
}
var Be = p({
    cancellable: y(),
    code: h().nullable(),
    message: h().nullable()
});

function Ve(e, t) {
    return a({
        queryKey: [`expense`, `claim`, e, `cancel-approval`],
        queryFn: () => K(`/claims/${e}/cancel-approval/`, Be),
        enabled: t && !!e,
        retry: !1
    })
}

function He(e) {
    return e.policy_status === `flagged` ? e.policy_flag === `no_receipt` ? `No receipt` : `Over limit` : e.policy_status === `within` ? `None` : `Not checked`
}
var Ue = {
        travel: `✈️`,
        meals: `🍽️`,
        accommodation: `🏨`,
        stay: `🏨`,
        "fuel / mileage": `⛽`,
        fuel: `⛽`,
        mileage: `⛽`,
        "office supplies": `📎`,
        office: `📎`,
        software: `💻`,
        "client entertainment": `🥂`,
        client: `🥂`,
        telecom: `📱`,
        training: `🎓`,
        misc: `🧾`
    },
    We = [
        [`travel`, `✈️`],
        [`flight`, `✈️`],
        [`air`, `✈️`],
        [`meal`, `🍽️`],
        [`food`, `🍽️`],
        [`restaurant`, `🍽️`],
        [`accommodation`, `🏨`],
        [`stay`, `🏨`],
        [`hotel`, `🏨`],
        [`lodging`, `🏨`],
        [`fuel`, `⛽`],
        [`mileage`, `⛽`],
        [`petrol`, `⛽`],
        [`cab`, `🚕`],
        [`taxi`, `🚕`],
        [`office`, `📎`],
        [`supplies`, `📎`],
        [`stationery`, `📎`],
        [`software`, `💻`],
        [`subscription`, `💻`],
        [`saas`, `💻`],
        [`client`, `🥂`],
        [`entertain`, `🥂`],
        [`telecom`, `📱`],
        [`phone`, `📱`],
        [`internet`, `📱`],
        [`mobile`, `📱`],
        [`training`, `🎓`],
        [`course`, `🎓`],
        [`conference`, `🎓`],
        [`bonus`, `🎁`],
        [`gift`, `🎁`],
        [`medical`, `🏥`],
        [`health`, `🏥`]
    ];

function Ge(e) {
    if (!e) return `🧾`;
    let t = e.trim().toLowerCase();
    if (Ue[t]) return Ue[t];
    for (let [e, n] of We)
        if (t.includes(e)) return n;
    return `🧾`
}

function Ke({
    label: e
}) {
    return (0, S.jsxs)(`span`, {
        className: `ex2-cat`,
        children: [Ge(e), ` `, e || `Misc`]
    })
}

function qe({
    claim: e
}) {
    return e.policy_status === `flagged` ? (0, S.jsx)(`span`, {
        className: `ex2-flag${e.policy_flag===`no_receipt`?` warn`:``}`,
        title: e.policy_flag_reason ? ? void 0,
        children: He(e)
    }) : e.policy_status === `not_checked` ? (0, S.jsx)(`span`, {
        style: {
            color: `var(--ink-subtle)`,
            fontSize: 11
        },
        title: `Filed from the old app, which does not run the policy check.`,
        children: `Not checked`
    }) : (0, S.jsx)(`span`, {
        style: {
            color: `var(--ink-subtle)`
        },
        children: `—`
    })
}
var Je = {
    P: [`cl`, `Submitted`],
    A: [`cp`, `Approved`],
    R: [`ca`, `Rejected`],
    D: [`cl`, `On Hold`]
};

function Ye(e) {
    return {
        P: `Pending`,
        A: `Approved`,
        R: `Rejected`,
        H: `On hold`
    }[e] ? ? e
}

function Xe({
    status: e,
    label: t,
    payoutStatus: n
}) {
    if (!t && e === `A` && n === `P`) return (0, S.jsx)(`span`, {
        className: `chip cp`,
        children: `Reimbursed`
    });
    let [r, i] = Je[e] ? ? [`ci`, String(e)];
    return (0, S.jsx)(`span`, {
        className: `chip ${r}`,
        children: t ? ? i
    })
}

function Ze(e, t) {
    let n = typeof e == `string` ? parseFloat(e) : e,
        r = n == null || Number.isNaN(n) ? 0 : n;
    return s(r, t, Math.round(r * 100) % 100 == 0 ? 0 : 2)
}

function Qe() {
    let {
        locale: e
    } = c();
    return (0, x.useMemo)(() => ({
        rupees: t => Ze(t, e)
    }), [e])
}

function $e(e, t) {
    return !(t > 0) || !(e > 0) ? 2 : Math.max(2, Math.round(e / t * 82))
}

function et({
    steps: e
}) {
    return (0, S.jsx)(`div`, {
        className: `p2-runstrip`,
        children: e.map((t, n) => (0, S.jsxs)(`span`, {
            style: {
                display: `contents`
            },
            children: [(0, S.jsxs)(`div`, {
                className: `p2-rstep${t.state?` ${t.state}`:``}`,
                children: [(0, S.jsx)(`div`, {
                    className: `c`,
                    children: t.n
                }), (0, S.jsxs)(`div`, {
                    children: [(0, S.jsx)(`div`, {
                        className: `t`,
                        children: t.title
                    }), t.meta != null && (0, S.jsx)(`div`, {
                        className: `m`,
                        children: t.meta
                    })]
                })]
            }), n < e.length - 1 && (0, S.jsx)(`div`, {
                className: `p2-rconn${t.state===`done`?` done`:``}`
            })]
        }, t.title))
    })
}

function tt({
    tiles: e
}) {
    return (0, S.jsx)(S.Fragment, {
        children: e.map(e => (0, S.jsxs)(`div`, {
            className: `p2-kpi-tile`,
            children: [(0, S.jsx)(`div`, {
                className: `p2-kpi-lbl`,
                children: e.label
            }), (0, S.jsx)(`div`, {
                className: `p2-kpi-val ${e.tone??``}`,
                children: e.value
            }), e.sub != null && (0, S.jsx)(`div`, {
                className: `p2-kpi-sub`,
                children: e.sub
            })]
        }, e.label))
    })
}

function nt({
    colSpan: e,
    icon: t = `📭`,
    title: n,
    hint: r
}) {
    return (0, S.jsx)(`tr`, {
        children: (0, S.jsx)(`td`, {
            colSpan: e,
            style: {
                padding: `36px 14px`
            },
            children: (0, S.jsxs)(`div`, {
                style: {
                    textAlign: `center`,
                    color: `var(--ink-subtle)`
                },
                children: [(0, S.jsx)(`div`, {
                    style: {
                        fontSize: 26,
                        marginBottom: 6,
                        opacity: .6
                    },
                    children: t
                }), (0, S.jsx)(`div`, {
                    style: {
                        fontSize: 13,
                        fontWeight: 600,
                        color: `var(--ink-muted)`
                    },
                    children: n
                }), r && (0, S.jsx)(`div`, {
                    style: {
                        fontSize: 12,
                        marginTop: 2
                    },
                    children: r
                })]
            })
        })
    })
}

function rt({
    rows: e = 5,
    cols: t
}) {
    return (0, S.jsx)(`div`, {
        className: `p2-tbl`,
        "aria-busy": `true`,
        children: (0, S.jsx)(`table`, {
            children: (0, S.jsx)(`tbody`, {
                children: Array.from({
                    length: e
                }).map((e, n) => (0, S.jsx)(`tr`, {
                    children: Array.from({
                        length: t
                    }).map((e, t) => (0, S.jsx)(`td`, {
                        style: {
                            padding: `12px 14px`
                        },
                        children: (0, S.jsx)(`span`, {
                            className: `ex-skel`,
                            style: {
                                width: t === 0 ? `60%` : `${40+(n+t)%3*15}%`
                            }
                        })
                    }, t))
                }, n))
            })
        })
    })
}

function it({
    rows: e = 4,
    cols: t
}) {
    return (0, S.jsx)(`div`, {
        className: `p2-tbl`,
        "aria-busy": `true`,
        children: (0, S.jsx)(`table`, {
            children: (0, S.jsx)(`tbody`, {
                children: Array.from({
                    length: e
                }).map((e, n) => (0, S.jsx)(`tr`, {
                    children: Array.from({
                        length: t
                    }).map((e, t) => (0, S.jsx)(`td`, {
                        className: `shim-cell`,
                        children: (0, S.jsx)(l, {
                            h: 13,
                            w: t === 0 ? `62%` : `${42+(n+t)%3*14}%`
                        })
                    }, t))
                }, n))
            })
        })
    })
}

function at({
    count: e = 3
}) {
    return (0, S.jsx)(`div`, {
        className: `pol-grid`,
        "aria-busy": `true`,
        children: Array.from({
            length: e
        }).map((e, t) => (0, S.jsxs)(`div`, {
            className: `p2-card pol-card`,
            children: [(0, S.jsxs)(`div`, {
                className: `pol-card-top`,
                children: [(0, S.jsx)(l, {
                    h: 38,
                    w: 38,
                    r: 11
                }), (0, S.jsxs)(`div`, {
                    className: `pol-card-id`,
                    children: [(0, S.jsx)(l, {
                        h: 14,
                        w: `64%`
                    }), (0, S.jsx)(l, {
                        h: 10,
                        w: `40%`,
                        style: {
                            marginTop: 6
                        }
                    })]
                })]
            }), (0, S.jsxs)(`div`, {
                className: `pol-chips`,
                children: [(0, S.jsx)(l, {
                    h: 18,
                    w: 52,
                    r: 20
                }), (0, S.jsx)(l, {
                    h: 18,
                    w: 68,
                    r: 20
                })]
            }), (0, S.jsx)(l, {
                h: 13,
                w: `100%`,
                style: {
                    marginTop: 8
                }
            }), (0, S.jsx)(l, {
                h: 13,
                w: `86%`,
                style: {
                    marginTop: 8
                }
            }), (0, S.jsx)(l, {
                h: 13,
                w: `72%`,
                style: {
                    marginTop: 8
                }
            })]
        }, t))
    })
}

function ot({
    rows: e = 4
}) {
    return (0, S.jsx)(`div`, {
        "aria-busy": `true`,
        children: Array.from({
            length: e
        }).map((e, t) => (0, S.jsxs)(`div`, {
            className: `p2-set-row`,
            children: [(0, S.jsx)(l, {
                h: 13,
                w: 150
            }), (0, S.jsx)(l, {
                h: 26,
                w: 132,
                r: 8
            })]
        }, t))
    })
}

function X(e) {
    if (!e) return [];
    let t = [];
    for (let [n, r] of Object.entries(e)) {
        let e = r;
        e && typeof e == `object` && e.url && t.push({
            id: n,
            name: e.doc_name || `Receipt`,
            url: e.url,
            format: e.doc_format || ``
        })
    }
    return t
}

function st({
    doc_detail: e
}) {
    let [t, n] = (0, x.useState)(!1), r = (0, x.useRef)(null);
    (0, x.useEffect)(() => {
        if (!t) return;
        let e = e => {
                r.current && !r.current.contains(e.target) && n(!1)
            },
            i = e => {
                e.key === `Escape` && n(!1)
            };
        return document.addEventListener(`mousedown`, e), document.addEventListener(`keydown`, i), () => {
            document.removeEventListener(`mousedown`, e), document.removeEventListener(`keydown`, i)
        }
    }, [t]);
    let i = X(e);
    if (!i.length) return (0, S.jsx)(S.Fragment, {
        children: `—`
    });
    let a = {
        border: 0,
        background: `none`,
        cursor: `pointer`,
        fontSize: `inherit`,
        padding: 0
    };
    return i.length === 1 ? (0, S.jsx)(`button`, {
        type: `button`,
        title: i[0].name,
        "aria-label": `Open receipt`,
        style: a,
        onClick: e => {
            e.stopPropagation(), window.open(i[0].url, `_blank`, `noopener`)
        },
        children: `📎`
    }) : (0, S.jsxs)(`span`, {
        ref: r,
        style: {
            position: `relative`,
            display: `inline-block`
        },
        onClick: e => e.stopPropagation(),
        children: [(0, S.jsxs)(`button`, {
            type: `button`,
            title: i.map(e => e.name).join(`, `),
            "aria-label": `Open receipts (${i.length})`,
            "aria-expanded": t,
            style: a,
            onClick: () => n(e => !e),
            children: [`📎 `, i.length]
        }), t && (0, S.jsx)(`div`, {
            role: `menu`,
            style: {
                position: `absolute`,
                zIndex: 20,
                top: `100%`,
                left: 0,
                marginTop: 4,
                padding: `8px 10px`,
                minWidth: 160,
                background: `var(--surface, #fff)`,
                border: `1px solid var(--border, #e5e7eb)`,
                borderRadius: 8,
                boxShadow: `0 4px 14px rgba(0,0,0,.12)`
            },
            children: (0, S.jsx)(ct, {
                doc_detail: e
            })
        })]
    })
}

function ct({
    doc_detail: e
}) {
    let t = X(e);
    return t.length ? (0, S.jsx)(`div`, {
        style: {
            display: `flex`,
            flexDirection: `column`,
            gap: 4
        },
        children: t.map(e => (0, S.jsxs)(`a`, {
            href: e.url,
            target: `_blank`,
            rel: `noopener noreferrer`,
            className: `p2-link`,
            style: {
                fontSize: 13,
                fontWeight: 600,
                display: `inline-flex`,
                alignItems: `center`,
                gap: 6
            },
            children: [`📎 `, e.name, ` `, (0, S.jsx)(`span`, {
                style: {
                    fontSize: 11,
                    opacity: .7
                },
                children: `↗`
            })]
        }, e.id))
    }) : null
}
var lt = [{
    value: void 0,
    label: `All statuses`
}, {
    value: `P`,
    label: `Submitted`
}, {
    value: `A`,
    label: `Approved`
}, {
    value: `R`,
    label: `Rejected`
}, {
    value: `D`,
    label: `On Hold`
}];

function ut({
    value: e,
    onChange: t,
    only: n
}) {
    let [r, i] = (0, x.useState)(null);

    function a(e) {
        let t = e.currentTarget.getBoundingClientRect();
        i({
            x: Math.max(12, Math.min(t.left, window.innerWidth - 240)),
            y: t.bottom + 6
        })
    }
    return (0, S.jsxs)(S.Fragment, {
        children: [(0, S.jsxs)(`button`, {
            type: `button`,
            className: `btn bs bsm${e?` on`:``}`,
            onClick: a,
            title: `Filter by status`,
            children: [`⨁ Filter`, e ? ` · ${lt.find(t=>t.value===e)?.label}` : ``]
        }), r && (0, C.createPortal)((0, S.jsxs)(S.Fragment, {
            children: [(0, S.jsx)(`div`, {
                style: {
                    position: `fixed`,
                    inset: 0,
                    zIndex: 9999
                },
                onClick: () => i(null)
            }), (0, S.jsx)(`div`, {
                className: `std-funpop`,
                style: {
                    left: r.x,
                    top: r.y
                },
                children: lt.filter(e => !n || !e.value || n.includes(e.value)).map(n => (0, S.jsxs)(`div`, {
                    className: `std-funpop-item`,
                    style: n.value === e ? {
                        fontWeight: 700,
                        color: `var(--accent)`
                    } : void 0,
                    onClick: () => {
                        t(n.value), i(null)
                    },
                    children: [n.value === e ? `✓ ` : ``, n.label]
                }, n.label))
            })]
        }), document.body)]
    })
}

function dt({
    includeInactive: e = !1,
    enabled: t = !0
} = {}) {
    return a({
        queryKey: e ? [`expense`, `categories`, `inactive-too`] : [`expense`, `categories`],
        queryFn: () => K(e ? `/components/?include_inactive=1` : `/components/`, k),
        staleTime: 5 * 6e4,
        enabled: t
    })
}

function Z() {
    let e = i();
    return () => {
        e.invalidateQueries({
            queryKey: [`expense`, `claims`]
        }), e.invalidateQueries({
            queryKey: [`expense`, `summary`]
        }), e.invalidateQueries({
            queryKey: [`expense`, `pending-count`]
        })
    }
}

function ft(e, t, n = []) {
    let r = new FormData;
    return Object.entries(e).forEach(([e, t]) => {
        t != null && r.append(e, String(t))
    }), t.forEach(e => r.append(`receipt`, e)), n.length && r.append(`deleted_doc_ids`, JSON.stringify(n)), r
}

function pt() {
    return o({
        mutationFn: ({
            receipts: e = [],
            ...t
        }) => e.length ? q(`/claims/`, ft(t, e), T) : J(`POST`, `/claims/`, t, T),
        onSuccess: Z()
    })
}

function mt() {
    return o({
        mutationFn: ({
            uu: e,
            approved_amount: t
        }) => J(`POST`, `/claims/${e}/approve/`, {
            approved_amount: t
        }, T),
        onSuccess: Z()
    })
}

function ht() {
    return o({
        mutationFn: ({
            uu: e,
            reject_reason: t
        }) => J(`POST`, `/claims/${e}/reject/`, {
            reject_reason: t
        }, T),
        onSuccess: Z()
    })
}

function gt() {
    let e = i(),
        t = Z(),
        n = () => {
            t(), e.invalidateQueries({
                queryKey: [`expense`, `claim`]
            })
        };
    return o({
        mutationFn: ({
            uu: e,
            reason: t
        }) => J(`POST`, `/claims/${e}/cancel-approval/`, {
            reason: t
        }, T),
        onSuccess: () => {
            n(), e.invalidateQueries({
                queryKey: [`expense`, `payouts`]
            }), e.invalidateQueries({
                queryKey: [`expense`, `reimbursement`]
            }), e.invalidateQueries({
                queryKey: [`expense`, `gl`]
            })
        },
        onError: e => {
            e ? .status === 409 && n()
        }
    })
}

function _t() {
    return o({
        mutationFn: ({
            uu: e,
            hold_reason: t
        }) => J(`POST`, `/claims/${e}/hold/`, {
            hold_reason: t
        }, T),
        onSuccess: Z()
    })
}

function vt() {
    return o({
        mutationFn: ({
            action: e,
            uus: t,
            reject_reason: n,
            hold_reason: r
        }) => J(`POST`, `/claims/bulk-action/`, {
            action: e,
            expense_uu_list: t,
            reject_reason: n,
            hold_reason: r
        }),
        onSuccess: Z()
    })
}
var yt = 10 * 1024 * 1024,
    bt = 4 * 1024 * 1024,
    xt = [`application/pdf`, `image/jpeg`, `image/png`];

function St(e) {
    return e.type === `application/pdf` && e.size > 4194304 ? {
        title: `PDF too large`,
        description: `Max ${bt/(1024*1024)} MB for PDF receipts.`
    } : e.type.startsWith(`image/`) && e.size > 10485760 ? {
        title: `Image too large`,
        description: `Max ${yt/(1024*1024)} MB for images.`
    } : xt.includes(e.type) ? null : {
        title: `Unsupported file`,
        description: `Please use a PDF, JPG, or PNG receipt.`
    }
}

function Q(e, t) {
    return e.name === t.name && e.size === t.size && e.lastModified === t.lastModified
}

function Ct({
    claim: e,
    open: t,
    onOpenChange: n,
    onSaved: r
}) {
    let {
        toast: i
    } = ee(), {
        currencySymbol: a
    } = c(), {
        data: o
    } = dt(), s = o ? .components ? ? [], [l, d] = (0, x.useState)(``), [f, p] = (0, x.useState)(``), [m, h] = (0, x.useState)(``), [g, _] = (0, x.useState)(``), [v, y] = (0, x.useState)(!1), [b, C] = (0, x.useState)([]), [w, E] = (0, x.useState)([]);
    if ((0, x.useEffect)(() => {
            e && (d(e.component_uu ? ? ``), p(e.amount), h(e.expense_date ? ? ``), _(e.description ? ? ``), C([]), E([]))
        }, [e ? .uu]), !e) return null;
    let D = X(e.doc_detail);

    function O(e) {
        let t = [];
        for (let n of e) {
            if (b.some(e => Q(e, n)) || t.some(e => Q(e, n))) continue;
            let e = St(n);
            if (e) {
                i({
                    variant: `warning`,
                    title: e.title,
                    description: `${n.name}: ${e.description}`
                });
                continue
            }
            t.push(n)
        }
        t.length && C(e => [...e, ...t])
    }
    async function k() {
        if (e) {
            y(!0);
            try {
                let t = {};
                l && l !== e.component_uu && (t.expense_component = l), f !== e.amount && (t.amount = f), m !== (e.expense_date ? ? ``) && (t.expense_date = m || void 0), g !== (e.description ? ? ``) && (t.description = g || void 0), b.length || w.length ? await q(`/claims/${e.uu}/`, ft(t, b, w), T, `PATCH`) : await J(`PATCH`, `/claims/${e.uu}/`, t, T), i({
                    variant: `success`,
                    title: `Claim updated`
                }), r ? .(), n(!1)
            } catch (e) {
                let t = e instanceof B ? e.message : void 0;
                i({
                    variant: `error`,
                    title: `Could not update claim`,
                    ...t ? {
                        description: t
                    } : {}
                })
            } finally {
                y(!1)
            }
        }
    }
    return (0, S.jsxs)(te, {
        open: t,
        onOpenChange: n,
        size: `md`,
        children: [(0, S.jsxs)(`div`, {
            className: `ex2cl-head`,
            children: [(0, S.jsx)(`div`, {
                className: `ex2cl-head-ic`,
                children: `✏️`
            }), (0, S.jsxs)(`div`, {
                className: `ex2cl-head-tx`,
                children: [(0, S.jsx)(`div`, {
                    className: `ex2cl-head-t`,
                    children: `Edit claim`
                }), (0, S.jsxs)(`div`, {
                    className: `ex2cl-head-s`,
                    children: [e.employee_name || `Employee`, ` · `, e.component || `—`]
                })]
            }), (0, S.jsx)(`button`, {
                type: `button`,
                className: `ex2cl-x`,
                onClick: () => n(!1),
                "aria-label": `Close`,
                children: `✕`
            })]
        }), e.policy_status === `flagged` && (0, S.jsxs)(`div`, {
            className: `ex2cl-field`,
            style: {
                marginBottom: 14
            },
            children: [(0, S.jsx)(`label`, {
                children: `Policy`
            }), (0, S.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 10,
                    flexWrap: `wrap`
                },
                children: [(0, S.jsx)(qe, {
                    claim: e
                }), e.policy_flag_reason && (0, S.jsx)(`span`, {
                    style: {
                        fontSize: 13,
                        color: `var(--ink-muted)`
                    },
                    children: e.policy_flag_reason
                })]
            })]
        }), (0, S.jsxs)(`div`, {
            className: `ex2cl-grid`,
            children: [(0, S.jsxs)(`div`, {
                className: `ex2cl-field ex2cl-span`,
                children: [(0, S.jsx)(`label`, {
                    children: `Category`
                }), (0, S.jsx)(`select`, {
                    className: `form-input`,
                    value: l,
                    onChange: e => d(e.target.value),
                    children: s.map(e => (0, S.jsx)(`option`, {
                        value: e.component_uu,
                        children: e.component_name
                    }, e.component_uu))
                })]
            }), (0, S.jsxs)(`div`, {
                className: `ex2cl-field`,
                children: [(0, S.jsxs)(`label`, {
                    children: [`Amount (`, a, `)`]
                }), (0, S.jsx)(`input`, {
                    className: `form-input`,
                    type: `number`,
                    value: f,
                    onChange: e => p(e.target.value)
                })]
            }), (0, S.jsxs)(`div`, {
                className: `ex2cl-field`,
                children: [(0, S.jsx)(`label`, {
                    children: `Expense date`
                }), (0, S.jsx)(`input`, {
                    type: `date`,
                    className: `form-input`,
                    value: m,
                    onChange: e => h(e.target.value)
                })]
            }), (0, S.jsxs)(`div`, {
                className: `ex2cl-field ex2cl-span`,
                children: [(0, S.jsx)(`label`, {
                    children: `Description`
                }), (0, S.jsx)(`input`, {
                    className: `form-input`,
                    value: g,
                    onChange: e => _(e.target.value)
                })]
            }), (0, S.jsxs)(`div`, {
                className: `ex2cl-field ex2cl-span`,
                children: [(0, S.jsx)(`label`, {
                    children: `Bills`
                }), D.map(e => {
                    let t = w.includes(e.id);
                    return (0, S.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            gap: 8,
                            fontSize: 13
                        },
                        children: [(0, S.jsxs)(`a`, {
                            href: e.url,
                            target: `_blank`,
                            rel: `noopener noreferrer`,
                            className: `p2-link`,
                            style: {
                                textDecoration: t ? `line-through` : void 0,
                                opacity: t ? .6 : 1
                            },
                            children: [`📎 `, e.name]
                        }), (0, S.jsx)(`button`, {
                            type: `button`,
                            className: `ex2cl-link`,
                            "aria-label": `${t?`Keep`:`Remove`} ${e.name}`,
                            style: {
                                background: `none`,
                                border: `none`,
                                padding: 0,
                                cursor: `pointer`,
                                font: `inherit`
                            },
                            onClick: () => E(n => t ? n.filter(t => t !== e.id) : [...n, e.id]),
                            children: t ? `Undo` : `✕`
                        })]
                    }, e.id)
                }), b.map(e => (0, S.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 8,
                        fontSize: 13
                    },
                    children: [(0, S.jsxs)(`span`, {
                        children: [`＋ `, e.name]
                    }), (0, S.jsx)(`button`, {
                        type: `button`,
                        className: `ex2cl-link`,
                        "aria-label": `Remove ${e.name}`,
                        style: {
                            background: `none`,
                            border: `none`,
                            padding: 0,
                            cursor: `pointer`,
                            font: `inherit`
                        },
                        onClick: () => C(t => t.filter(t => t !== e)),
                        children: `✕`
                    })]
                }, `${e.name}-${e.size}-${e.lastModified}`)), (0, S.jsx)(`input`, {
                    type: `file`,
                    multiple: !0,
                    accept: `.pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png`,
                    "aria-label": `Add bills`,
                    onChange: e => {
                        O(Array.from(e.target.files ? ? [])), e.target.value = ``
                    }
                })]
            })]
        }), (0, S.jsxs)(`div`, {
            className: `ex2cl-foot`,
            children: [(0, S.jsx)(u, {
                variant: `secondary`,
                onClick: () => n(!1),
                children: `Cancel`
            }), (0, S.jsx)(u, {
                variant: `primary`,
                loading: v,
                onClick: k,
                children: `Save changes`
            })]
        })]
    })
}

function wt({
    claim: e,
    onDone: t
}) {
    let n = i(),
        [r, a] = (0, x.useState)(!1),
        o = e.status === `P` || e.status === `R`,
        {
            data: s
        } = Re(o ? e.uu : void 0);
    return !o || !s ? .can_edit ? null : (0, S.jsxs)(S.Fragment, {
        children: [(0, S.jsx)(`button`, {
            type: `button`,
            className: `ex2cl-btn ex2cl-btn-primary`,
            onClick: () => a(!0),
            children: `Edit`
        }), r && (0, S.jsx)(Ct, {
            claim: s,
            open: !0,
            onOpenChange: a,
            onSaved: () => {
                n.invalidateQueries({
                    queryKey: [`expense`]
                }), t ? .()
            }
        })]
    })
}

function Tt({
    page: e,
    pageSize: t,
    count: n,
    onPage: r
}) {
    let i = Math.max(1, Math.ceil(n / t));
    return n === 0 || i <= 1 ? null : (0, S.jsxs)(`div`, {
        className: `pgr-wrap`,
        style: {
            display: `flex`,
            alignItems: `center`,
            gap: 12,
            marginTop: 12
        },
        children: [(0, S.jsxs)(`span`, {
            className: `pgr-info`,
            children: [`Showing `, (0, S.jsxs)(`b`, {
                children: [(e - 1) * t + 1, `–`, Math.min(e * t, n)]
            }), ` of `, (0, S.jsx)(`b`, {
                children: n
            })]
        }), (0, S.jsxs)(`span`, {
            className: `pgr-ctrls`,
            style: {
                marginLeft: `auto`
            },
            children: [(0, S.jsx)(`button`, {
                type: `button`,
                className: `pgr-btn`,
                disabled: e <= 1,
                onClick: () => r(Math.max(1, e - 1)),
                children: `‹ Prev`
            }), (0, S.jsxs)(`span`, {
                className: `pgr-info`,
                style: {
                    alignSelf: `center`
                },
                children: [`Page `, (0, S.jsx)(`b`, {
                    children: e
                }), ` / `, i]
            }), (0, S.jsx)(`button`, {
                type: `button`,
                className: `pgr-btn`,
                disabled: e >= i,
                onClick: () => r(Math.min(i, e + 1)),
                children: `Next ›`
            })]
        })]
    })
}

function Et(e, t, n) {
    let r = e => {
            let t = e == null ? `` : String(e);
            return /[",\n]/.test(t) ? `"${t.replace(/"/g,`""`)}"` : t
        },
        i = [t, ...n].map(e => e.map(r).join(`,`)).join(`
`),
        a = new Blob([`﻿` + i], {
            type: `text/csv;charset=utf-8`
        }),
        o = URL.createObjectURL(a),
        s = document.createElement(`a`);
    s.href = o, s.download = e, s.click(), URL.revokeObjectURL(o)
}
var $ = `expense.view.`;

function Dt(e) {
    try {
        let t = localStorage.getItem($ + e);
        return t ? JSON.parse(t) : null
    } catch {
        return null
    }
}

function Ot(e, t) {
    try {
        return localStorage.setItem($ + e, JSON.stringify(t)), !0
    } catch {
        return !1
    }
}
var kt = {
    success: `v-green`,
    warning: `v-amber`,
    danger: `v-red`,
    info: `v-brand`,
    brand: `v-brand`,
    neutral: `v-brand`
};

function At({
    kpis: e
}) {
    return (0, S.jsx)(`div`, {
        className: `p2-kpi`,
        style: {
            gridTemplateColumns: `repeat(${Math.min(e.length,5)}, minmax(0, 1fr))`
        },
        children: (0, S.jsx)(tt, {
            tiles: e.map(e => ({
                label: e.label,
                value: e.value,
                sub: e.sub,
                tone: kt[e.tone ? ? `neutral`]
            }))
        })
    })
}
export {
    T as $, et as A, Ie as B, nt as C, qe as D, Ke as E, He as F, Pe as G, Fe as H, Le as I, ae as J, q as K, Ve as L, Ge as M, Ye as N, tt as O, Qe as P, L as Q, Re as R, ot as S, rt as T, K as U, B as V, Ne as W, ke as X, k as Y, Ae as Z, ut as _, Te as _t, Tt as a, De as at, X as b, St as c, xe as ct, vt as d, pe as dt, se as et, gt as f, me as ft, dt as g, we as gt, ht as h, fe as ht, Ot as i, re as it, $e as j, Xe as k, Q as l, be as lt, _t as m, de as mt, Et as n, P as nt, wt as o, Oe as ot, pt as p, he as pt, J as q, Dt as r, ie as rt, Ct as s, ye as st, At as t, Ee as tt, mt as u, O as ut, st as v, it as w, at as x, ct as y, ze as z
};