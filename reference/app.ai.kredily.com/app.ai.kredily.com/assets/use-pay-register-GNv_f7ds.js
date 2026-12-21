import {
    t as e
} from "./useQuery-DNYBQ5CA.js";
import {
    a as t,
    d as n,
    f as r,
    g as i,
    h as a,
    i as o,
    m as s,
    o as c,
    s as l
} from "./schemas-0EXweDvc.js";
async function u(e) {
    let t = await fetch(e, {
        credentials: `include`
    });
    if (!t.ok) throw Error(`Failed: ${e}`);
    return (await t.json()).data
}
var d = r({
    key: a(),
    label: a(),
    group: a().nullable().optional(),
    type: a(),
    pinned: a().nullable().optional(),
    w: n().optional(),
    bg: a().nullable().optional(),
    edge: a().nullable().optional()
});
i([a(), n(), o(), r({
    name: a(),
    value: i([a(), n(), o()]).optional()
}), r({
    status: a().optional(),
    generated_payslip: l().optional(),
    first_name: a().optional(),
    last_name: a().optional(),
    logo: a().nullable().optional(),
    employee_uu: i([a(), t()]).optional()
}), s(a(), t())]), r({
    employee_uu: a(),
    employee_number: a(),
    first_name: a(),
    last_name: a().optional(),
    logo: a().nullable().optional(),
    payroll_status: a().optional(),
    generated_payslip: l().optional(),
    net_pay: i([a(), n()]).nullable().optional(),
    lop: i([a(), n()]).nullable().optional(),
    working_days: i([a(), n()]).nullable().optional(),
    payout_status: a().optional(),
    gross: i([a(), n()]).nullable().optional(),
    earnings: c(r({
        name: a(),
        value: i([a(), n(), o()])
    })).optional(),
    deductions: c(r({
        name: a(),
        value: i([a(), n(), o()])
    })).optional(),
    filters: s(a(), l()).optional(),
    static_cols: s(a(), i([a(), n(), o()])).optional()
});
var f = r({
    columns: c(d),
    data: c(t()),
    row_total: n(),
    row_shown: n(),
    run_payroll_complete: l().optional(),
    is_payroll_lock: l().optional(),
    celery_run_status: l().optional(),
    quick_payroll: l().optional()
});

function p(e) {
    if (e == null) return null;
    if (typeof e == `string` || typeof e == `number`) return e;
    if (typeof e == `object` && !Array.isArray(e)) {
        let t = e;
        return `first_name` in t || `status` in t || `employee_uu` in t ? null : `value` in t ? p(t.value) : null
    }
    return null
}

function m(e) {
    if (!e || typeof e != `object`) return null;
    let t = e;
    if (`name` in t && `value` in t) {
        let e = t.value,
            n = e && typeof e == `object` && `value` in e ? e.value : e;
        return {
            name: String(t.name),
            value: String(n ? ? `0`)
        }
    }
    for (let [e, n] of Object.entries(t))
        if (!(e === `name` || e === `value`)) return {
            name: e,
            value: typeof n == `object` && n && `value` in n ? String(n.value ? ? `0`) : String(n ? ? `0`)
        };
    return null
}

function h(e, t) {
    let n = e,
        r = n[``] && typeof n[``] == `object` ? n[``] : {},
        i = String(n.employee_uu ? ? ``),
        a = String(n.first_name ? ? ``),
        o = String(n.last_name ? ? ``),
        s = String(n.logo ? ? ``),
        c = String(n.ID ? ? ``),
        l = String(r.status ? ? n[`Payroll Status`] ? ? ``),
        u = !!(r.generated_payslip ? ? !1),
        d = String(n[`Net Pay`] ? ? `—`),
        f = String(p(n.LOP) ? ? `0`),
        h = String(p(n[`Total Working Days / Days Worked`]) ? ? `—`),
        g = String(n[`Payout Status`] ? ? ``),
        _ = String(p(n.Gross) ? ? `—`),
        v = (n.earnings ? ? []).map(m).filter(Boolean),
        y = (n.deductions ? ? []).map(m).filter(Boolean),
        b = n.filters ? ? {},
        x = new Set([``, `ID`, `first_name`, `last_name`, `logo`, `employee_uu`, `Net Pay`, `LOP`, `Total Working Days / Days Worked`, `Payout Status`, `Gross`, `earnings`, `deductions`, `filters`, `Payroll Status`, `Pay Status`]),
        S = {};
    for (let [e, t] of Object.entries(n)) {
        if (x.has(e)) continue;
        let n = p(t);
        S[e] = n != null && typeof n != `object` ? n : null
    }
    return {
        employee_uu: i,
        employee_number: c,
        first_name: a,
        last_name: o,
        logo: s,
        payroll_status: l,
        generated_payslip: u,
        net_pay: d,
        lop: f,
        working_days: h,
        payout_status: g,
        gross: _,
        earnings: v,
        deductions: y,
        filters: b,
        static_cols: S
    }
}

function g(t, n) {
    return e({
        queryKey: [`payroll`, `pay-register`, t, n],
        queryFn: async () => {
            let e = await u(`/kapi/v1/payroll/run/pay-register/${t}/${n}/`),
                r = f.parse(e),
                i = r.data.map(e => h(e, r.columns));
            return { ...r,
                rows: i
            }
        },
        enabled: !!(t && n),
        staleTime: 3e4,
        retry: !1
    })
}

function _(e, t) {
    return e > t
}

function v(t, n, r = !1) {
    return e({
        queryKey: [`payroll`, `pay-register`, `status`, t, n],
        queryFn: () => u(`/kapi/v1/payroll/run/pay-register/${t}/${n}/status/`).then(e => e),
        enabled: !!(t && n) && r,
        refetchInterval: 3e3,
        staleTime: 0
    })
}

function y(e, t, n) {
    return e && e.cycle === t ? e.rows : n
}

function b(e) {
    return e.filter(e => e.payroll_status === `Pending`)
}

function x(e, t) {
    return b(e).filter(e => t.has(e.employee_uu)).map(e => e.employee_uu)
}

function S(e) {
    return e.filter(e => e.payroll_status === `Pending Calculation` || e.payroll_status === `Pending` || (e.payroll_status ? ? ``).startsWith(`Error:`))
}
export {
    y as a, g as c, b as i, v as l, S as n, x as o, h as r, _ as s, d as t
};