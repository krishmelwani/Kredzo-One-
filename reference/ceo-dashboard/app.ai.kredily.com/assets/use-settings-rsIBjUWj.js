import {
    p as e,
    t
} from "./useQuery-DNYBQ5CA.js";
import {
    t as n
} from "./useMutation-BkznPyBG.js";
import {
    n as r
} from "./client-CDgxSnfv.js";
import {
    d as i,
    f as a,
    h as o,
    o as s,
    s as c
} from "./schemas-0EXweDvc.js";
var l = a({
        uu_id: o().optional(),
        effective_date: o().nullable().optional(),
        pay_cycle_start_date: i().nullable().optional(),
        pay_cycle_end_date: i().nullable().optional(),
        pay_date: i().nullable().optional(),
        cutoff_date: i().nullable().optional(),
        include_weekly_off: c().optional(),
        include_holidays: c().optional(),
        absent_as_lop: c().optional(),
        enable_da_component: c().optional(),
        auto_sync_leaves: c().optional(),
        auto_sync_attendance: c().optional(),
        pending_leave_as_lop: c().optional(),
        show_employee_tax_projection: c().optional(),
        show_decimal_places: c().optional(),
        wages_esi_on_overtime: c().optional(),
        show_employee_tax_computation: c().optional(),
        structure_gross_dependent: c().optional(),
        payroll_type: o().optional(),
        fixed_pay_day: c().optional(),
        fixed_pay_day_date: i().nullable().optional(),
        leave_attendance_start_date: i().nullable().optional(),
        leave_attendance_end_date: i().nullable().optional(),
        is_active: c().optional(),
        pay_off_day_work: c().optional(),
        off_day_pay_taxable: c().optional(),
        off_day_pay_esi: c().optional(),
        off_day_pay_components: s(o()).optional()
    }),
    u = a({
        value: o(),
        label: o()
    }),
    d = a({
        payroll_manager: l.optional().default({}),
        quick_payroll: c().optional(),
        active_pay_slip: c().optional(),
        payroll_ran: c().optional(),
        icici_client: c().optional(),
        is_attendance_module: c().optional(),
        tax_projection_enabled: c().optional(),
        tax_computation_enabled: c().optional(),
        payroll_demo_data_deleted: c().optional(),
        month_list: s(u).optional(),
        year_list: s(i()).optional(),
        month_days: s(i()).optional(),
        month_selected: o().optional(),
        year_selected: i().optional(),
        off_day_pay_component_choices: s(a({
            uu_id: o(),
            name: o()
        })).optional()
    });

function f() {
    return t({
        queryKey: [`payroll`, `settings`, `pay`],
        queryFn: () => r(`/kapi/v1/payroll/core/settings/`).then(e => d.parse(e.data)),
        staleTime: 5 * 6e4
    })
}

function p(e) {
    if (!e) return ``;
    let [t, n, r] = e.split(`-`);
    return !t || !n || !r ? `` : `${r}/${n}/${t}`
}

function m(e) {
    if (!e) return ``;
    let [t, n, r] = e.split(`/`);
    return !r || !n || !t ? `` : `${r}-${n.padStart(2,`0`)}-${t.padStart(2,`0`)}`
}
var h = [`pay_off_day_work`, `off_day_pay_taxable`, `off_day_pay_esi`, `off_day_pay_components`],
    g = e => Object.fromEntries(h.filter(t => e[t] !== void 0).map(t => [t, e[t]]));

function _(e) {
    return e.is_active ? e.quick_payroll ? {
        is_active: !0,
        quick_payroll: !0,
        month: e.month,
        year: e.year,
        ...g(e)
    } : {
        is_active: !0,
        quick_payroll: !1,
        effective_date: e.effective_date,
        gross: e.gross ? `true` : `false`,
        pay_cycle_from: e.pay_cycle_from,
        pay_cycle_to: e.pay_cycle_to,
        payroll_input_cycle_from: e.payroll_input_cycle_from,
        payroll_input_cycle_to: e.payroll_input_cycle_to,
        payout_date: e.payout_date,
        cutoff_date: e.cutoff_date,
        show_decimal_places: e.show_decimal_places,
        wages_esi_on_overtime: e.wages_esi_on_overtime,
        enable_da: e.enable_da,
        include_weekly_off: e.include_weekly_off,
        include_holidays: e.include_holidays,
        fixed_paydays: e.fixed_paydays,
        ...e.fixed_paydays ? {
            fixed_paydate: e.fixed_paydate
        } : {},
        show_tax_projection: e.show_tax_projection,
        show_employee_tax_computation: e.show_employee_tax_computation,
        ...g(e),
        auto_sync_attendance: !0,
        auto_sync_leaves: !0
    } : {
        is_active: !1
    }
}

function v() {
    let t = e();
    return n({
        mutationFn: e => r(`/kapi/v1/payroll/core/settings/`, {
            method: `POST`,
            body: JSON.stringify(e)
        }),
        onSuccess: () => {
            t.invalidateQueries({
                queryKey: [`payroll`, `settings`, `pay`]
            })
        }
    })
}
export {
    v as a, f as i, m as n, p as r, _ as t
};