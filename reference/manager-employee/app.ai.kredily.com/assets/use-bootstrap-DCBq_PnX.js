import {
    t as e
} from "./useQuery-DNYBQ5CA.js";
import {
    d as t,
    f as n,
    h as r,
    l as i,
    o as a,
    r as o,
    s,
    u as c
} from "./schemas-0EXweDvc.js";
var l = n({
        enabled: s(),
        is_admin: s(),
        is_member: s().default(!0),
        has_seat: s().default(!0),
        manages_projects: s().default(!1),
        geofence_required: s().default(!1),
        module: i(`timesheet`),
        version: r()
    }),
    u = n({
        uu: r(),
        client_name: r(),
        organisation_name: r().default(``),
        email: r().default(``),
        phone: r().default(``),
        country: r().default(``),
        currency: r().default(`INR`),
        address: r().default(``),
        gst_number: r().default(``),
        finance_poc: r().default(``),
        poc_phone: r().default(``),
        default_billing_rate: t().nullable().default(null)
    }),
    d = [
        [`primary_manager`, `Primary Manager`],
        [`secondary_manager`, `Secondary Manager`],
        [`member`, `Member`]
    ],
    f = n({
        member_uu: r(),
        employee_id: t(),
        name: r().default(``),
        role: r().default(`member`),
        billing_rate: t().nullable().default(null)
    }),
    p = n({
        uu: r(),
        project_name: r(),
        description: r().default(``),
        client_uu: r().nullable().default(null),
        client_name: r().nullable().default(null),
        currency: r().default(`INR`),
        manager_uu: r().nullable().default(null),
        manager_employee_id: t().nullable().default(null),
        manager_name: r().default(``),
        project_type: o([`internal`, `external`]),
        status: r(),
        start_date: r().nullable().default(null),
        end_date: r().nullable().default(null),
        budget_type: o([`none`, `hours`, `fees`]),
        budget_amount: t().nullable().default(null),
        budget_alert_pct: t().nullable().default(null),
        default_billing_rate: t().nullable().default(null),
        members: a(f).default([])
    }),
    m = n({
        uu: r(),
        project_name: r(),
        client_uu: r().nullable().default(null),
        client_name: r().nullable().default(null),
        project_type: r().default(`internal`),
        status: r().default(`ongoing`)
    }),
    h = n({
        uu: r(),
        name: r(),
        is_billable: s(),
        task_rate: t().nullable().default(null),
        status: r(),
        project_uu: r(),
        project_name: r()
    }),
    g = n({
        uu: r(),
        employee_id: t(),
        name: r().default(``),
        email: r().default(``),
        designation: r().default(``),
        department: r().default(``),
        billing_rate: t().nullable().default(null),
        seat: s().default(!1)
    }),
    _ = n({
        employee_id: t(),
        employee_code: r().default(``),
        name: r().default(``),
        email: r().default(``),
        designation: r().default(``),
        department: r().default(``)
    }),
    v = n({
        uu: r(),
        member_uu: r(),
        employee_id: t(),
        employee_name: r().default(``),
        project_uu: r(),
        project_name: r(),
        task_uu: r(),
        task_name: r(),
        description: r().default(``),
        work_date: r(),
        start_time: r().nullable().default(null),
        end_time: r().nullable().default(null),
        total_minutes: t(),
        billing_status: o([`billable`, `non_billable`]),
        status: o([`draft`, `pending`, `mgr_approved`, `approved`, `rejected`]),
        source: r().default(`start_end`),
        locked: s().default(!1),
        invoiced: s().default(!1)
    }),
    y = [`draft`, `sent`, `paid`, `void`],
    b = n({
        uu: r(),
        task_uu: r().nullable().default(null),
        member_uu: r().nullable().default(null),
        description: r().default(``),
        billable_minutes: t().default(0),
        rate: t(),
        amount: t(),
        log_count: t().default(0)
    }),
    x = n({
        uu: r(),
        number: r().nullable().default(null),
        status: o(y),
        client_uu: r().nullable().default(null),
        client_name: r().default(``),
        client_email: r().default(``),
        project_uu: r().nullable().default(null),
        project_name: r().default(``),
        currency: r().default(`INR`),
        period_start: r().nullable().default(null),
        period_end: r().nullable().default(null),
        subtotal: t(),
        tax_pct: t().default(0),
        tax: t().default(0),
        total: t(),
        payment_terms_days: t().default(30),
        issue_date: r().nullable().default(null),
        due_date: r().nullable().default(null),
        notes: r().default(``),
        sent_at: r().nullable().default(null),
        sent_to: n({
            to: a(r()).default([]),
            cc: a(r()).default([])
        }).default({
            to: [],
            cc: []
        }),
        sent_by_name: r().default(``),
        paid_at: r().nullable().default(null),
        excluded_no_rate_minutes: t().default(0),
        last_error: r().default(``),
        line_count: t().nullable().default(null),
        lines: a(b).default([])
    }),
    S = c({}),
    C = n({
        project_uu: r(),
        project_name: r(),
        budget_type: r(),
        pct: t(),
        alert: s().default(!1)
    }),
    w = n({
        week_minutes: t().default(0),
        pending_approvals: t().default(0),
        utilization_pct: t().default(0),
        seats_used: t().default(0),
        seats_purchased: t().nullable().default(null),
        team_size: t().nullable().default(null),
        burn: a(C).default([])
    }),
    T = n({
        member_uu: r(),
        employee_id: t(),
        name: r().default(``),
        total_minutes: t().default(0),
        billable_minutes: t().default(0),
        utilization_pct: t().default(0)
    }),
    E = n({
        items: a(n({
            id: t(),
            ip: r()
        })).default([]),
        inherited: a(n({
            id: t(),
            ip: r()
        })).default([]),
        master_enabled: s().default(!1),
        enforced_count: t().default(0)
    }),
    D = n({
        id: r().default(``),
        enabled: s().default(!1),
        kind: r().default(`summary`),
        cadence: r().default(`weekly`),
        day: t().default(1),
        hour: t().default(9),
        days: t().default(30),
        recipients: a(r()).default([]),
        last_sent_period: r().nullable().default(null),
        last_status: r().nullable().default(null),
        last_error: r().nullable().default(null),
        last_sent_at: r().nullable().default(null)
    }),
    O = n({
        token: r(),
        url: r(),
        path: r().default(``),
        expires_in: t().default(0),
        scope: r().default(`team`)
    }),
    k = n({
        avg_hours: t().nullable().default(null),
        approved_count: t().default(0)
    }),
    A = e => n({
        items: a(e),
        count: t().default(0)
    }).loose(),
    j = `/kapi/v1/timesheet`;

function M() {
    let e = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/);
    return e ? decodeURIComponent(e[1]) : ``
}
var N = class extends Error {
    status;
    body;
    badResponse;
    details;
    constructor(e, t, n, r = !1, i) {
        super(e), this.name = `TimesheetApiError`, this.status = t, this.body = n, this.badResponse = r, this.details = i
    }
};

function P(e) {
    if (typeof e != `object` || !e || Array.isArray(e)) return;
    let t = {};
    for (let [n, r] of Object.entries(e)) {
        let e = (Array.isArray(r) ? r : [r]).map(e => typeof e == `string` ? e : JSON.stringify(e)).filter(Boolean);
        e.length && (t[n] = e)
    }
    return Object.keys(t).length ? t : void 0
}

function F(e) {
    return Object.entries(e).map(([e, t]) => `${e.replace(/_/g,` `).replace(/^./,e=>e.toUpperCase())}: ${t.join(`, `)}`).join(` · `)
}
async function I(e, t) {
    let n = await e.text(),
        r, i = !0;
    try {
        r = JSON.parse(n)
    } catch {
        i = !1
    }
    if (!e.ok) {
        let a = i ? r ? .error : void 0,
            o = a ? .message,
            s = P(a ? .details),
            c = o || `${t} → ${e.status}${i?``:` (non-JSON body)`}`;
        throw new N(s ? `${c} — ${F(s)}` : c, e.status, i ? r : n.slice(0, 200), !1, s)
    }
    if (!i) throw new N(`${t} → ${e.status} returned ${e.headers.get(`content-type`)||`no content-type`}, not JSON. The endpoint is probably not mounted (apps.timesheet missing from INSTALLED_APPS, or a stale build/proxy) — the SPA shell was served instead.`, e.status, n.slice(0, 200), !0);
    if (typeof r != `object` || !r || !(`data` in r)) throw new N(`${t} → ${e.status} JSON has no \`data\` key (envelope contract broken).`, e.status, r, !0);
    return {
        data: r.data,
        raw: r
    }
}

function L(e) {
    if (!(e instanceof N)) return;
    let t = e.body ? .error ? .code;
    return typeof t == `string` ? t : void 0
}
async function R(e, t) {
    let {
        data: n
    } = await I(await fetch(`${j}${e}`, {
        credentials: `include`,
        headers: {
            Accept: `application/json`
        }
    }), `GET ${e}`);
    return t.parse(n)
}
async function z(e, t) {
    let n = await fetch(`${j}${e}`, {
        credentials: `include`
    });
    if (!n.ok) {
        let e = await n.text(),
            t = `Export failed (${n.status})`;
        try {
            let n = JSON.parse(e);
            n ? .error ? .message && (t = n.error.message)
        } catch {}
        throw new N(t, n.status, e.slice(0, 200))
    }
    let r = n.headers.get(`content-disposition`) || ``,
        i = /filename="?([^";]+)"?/.exec(r),
        a = await n.blob(),
        o = URL.createObjectURL(a),
        s = document.createElement(`a`);
    s.href = o, s.download = i ? i[1] : t, document.body.appendChild(s), s.click(), s.remove(), URL.revokeObjectURL(o)
}
async function B(e, t, n, r) {
    let {
        data: i
    } = await I(await fetch(`${j}${t}`, {
        method: e,
        credentials: `include`,
        headers: {
            Accept: `application/json`,
            "Content-Type": `application/json`,
            "X-CSRFToken": M()
        },
        body: n === void 0 ? void 0 : JSON.stringify(n)
    }), `${e} ${t}`);
    return r.parse(i)
}

function V() {
    return e({
        queryKey: [`timesheet`, `bootstrap`],
        queryFn: () => R(`/bootstrap/`, l),
        staleTime: 5 * 6e4
    })
}
var H = e => !!(e && !e.is_admin && e.manages_projects);
export {
    h as C, k as S, d as _, z as a, S as b, u as c, x as d, E as f, g, m as h, L as i, w as l, v as m, V as n, R as o, A as p, N as r, B as s, H as t, _ as u, p as v, T as w, O as x, D as y
};