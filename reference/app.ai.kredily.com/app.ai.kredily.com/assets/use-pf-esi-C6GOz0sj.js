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
    _ as i,
    d as a,
    f as o,
    g as s,
    h as c,
    o as l,
    s as u
} from "./schemas-0EXweDvc.js";
var d = o({
        uu_id: c().optional(),
        is_active: u().optional(),
        effective_date: c().nullable().optional(),
        employee_contribution_based_on: c().nullable().optional(),
        employer_contribution_based_on: c().nullable().optional(),
        admin_charges: c().nullable().optional(),
        statutory_minimum: u().optional(),
        contribution_included_in_ctc: u().optional(),
        edli_included_in_ctc: u().optional(),
        override_allowed: u().optional(),
        lop_dependent: u().optional(),
        individual_opt_out: u().optional(),
        formula_type: c().nullable().optional(),
        formula_components: l(c()).optional(),
        percent: s([c(), a()]).nullable().optional(),
        amount: s([c(), a()]).nullable().optional(),
        employee_formula_display: c().nullable().optional()
    }),
    f = o({
        uu_id: c().optional(),
        is_active: u().optional(),
        effective_date: c().nullable().optional(),
        employer_esi_contribution: c().nullable().optional(),
        employee_esi_contribution: c().nullable().optional(),
        include_in_ctc: u().optional(),
        override_allowed: u().optional(),
        new_wage_definition_enabled: u().optional(),
        include_sp_in_esi_wage: u().optional()
    }),
    p = o({
        employee_id: c().nullable().optional(),
        employee_uuid: c(),
        employee_first_name: c().nullable().optional(),
        employee_last_name: c().nullable().optional(),
        employee_logo: c().nullable().optional(),
        pf_employee: s([c(), a()]).nullable().optional(),
        pf_employer: s([c(), a()]).nullable().optional(),
        edli: s([c(), a()]).nullable().optional(),
        vpf_employee: s([c(), a()]).nullable().optional(),
        vpf: s([c(), a()]).nullable().optional(),
        pf_applicable: u().nullable().optional(),
        pf_number: c().nullable().optional(),
        pf_date_joined: c().nullable().optional(),
        uan: c().nullable().optional(),
        pf_overridden: s([u(), c()]).nullable().optional(),
        pmrpy_status: u().nullable().optional(),
        abry_status: u().nullable().optional(),
        statutory_minimum: u().nullable().optional(),
        edli_included_in_ctc: u().nullable().optional(),
        eps_number: c().nullable().optional(),
        eps_eligible: u().nullable().optional(),
        pf_employer_formula: c().nullable().optional(),
        pf_employee_formula: c().nullable().optional(),
        pf_effective_date: c().nullable().optional(),
        esi_employee: s([c(), a()]).nullable().optional(),
        esi_employer: s([c(), a()]).nullable().optional(),
        esi_applicable: u().nullable().optional(),
        esi_number: c().nullable().optional(),
        esi_overridden: s([u(), c()]).nullable().optional(),
        esi_effective_date: s([c(), u()]).nullable().optional(),
        esi_employer_formula: c().nullable().optional(),
        esi_employee_formula: c().nullable().optional()
    }),
    m = o({
        minimum_amount: a()
    }).loose(),
    h = o({
        pf_settings: d.loose().optional().default({}),
        esi_settings: f.loose().optional().default({}),
        pf_esi_list_data: l(i()).optional().default([]),
        component_list_for_formula: l(i()).optional().default([]),
        pf_contribution_options: l(c()).optional().default([]),
        gross_dependent: u().optional().default(!1),
        pf_constants: m.optional(),
        esi_constants: m.optional()
    }).loose(),
    g = [`payroll`, `settings`, `pf-esi`];

function _(e) {
    return e.map(e => typeof e == `string` ? e : e && typeof e == `object` && `name` in e ? String(e.name) : null).filter(e => !!e)
}

function v(e) {
    return e.map(e => {
        if (typeof e == `string`) return {
            name: e,
            type: `basic`
        };
        if (e && typeof e == `object` && `name` in e) {
            let t = e;
            return {
                name: String(t.name),
                type: t.type == null ? `basic` : String(t.type)
            }
        }
        return null
    }).filter(e => !!e && !!e.name)
}

function y() {
    return t({
        queryKey: g,
        queryFn: async () => {
            let e = await r(`/kapi/v1/payroll/core/advanced/pf-esi/`),
                t = h.parse(e.data),
                n = [];
            for (let e of t.pf_esi_list_data ? ? []) {
                let t = p.loose().safeParse(e);
                t.success ? n.push(t.data) : console.warn(`[pf-esi] skipped malformed employee row`, t.error.issues)
            }
            return { ...t,
                pf_esi_list_data: n,
                component_list_for_formula: _(t.component_list_for_formula ? ? []),
                component_options: v(t.component_list_for_formula ? ? [])
            }
        },
        staleTime: 5 * 6e4,
        retry: !1
    })
}

function b() {
    let t = e();
    return n({
        mutationFn: e => r(`/kapi/v1/payroll/core/advanced/pf-esi/?type=pf`, {
            method: `POST`,
            body: JSON.stringify(e)
        }),
        onSuccess: () => t.invalidateQueries({
            queryKey: g
        })
    })
}

function x() {
    let t = e();
    return n({
        mutationFn: () => r(`/kapi/v1/payroll/core/advanced/pf-esi/?type=wage_ceiling`, {
            method: `POST`,
            body: JSON.stringify({})
        }),
        onSuccess: () => t.invalidateQueries({
            queryKey: g
        })
    })
}

function S() {
    let t = e();
    return n({
        mutationFn: e => r(`/kapi/v1/payroll/core/advanced/pf-esi/?type=esi`, {
            method: `POST`,
            body: JSON.stringify(e)
        }),
        onSuccess: () => t.invalidateQueries({
            queryKey: g
        })
    })
}

function C() {
    let t = e();
    return n({
        mutationFn: e => r(`/kapi/v1/payroll/core/advanced/pf-esi/employee/`, {
            method: `POST`,
            body: JSON.stringify(e)
        }),
        onSuccess: () => t.invalidateQueries({
            queryKey: g
        })
    })
}
export {
    b as a, S as i, y as n, C as r, x as t
};