import {
    _ as e,
    a as t,
    c as n,
    d as r,
    f as i,
    g as a,
    h as o,
    i as s,
    l as c,
    m as l,
    o as u,
    r as d,
    s as f
} from "./schemas-0EXweDvc.js";
var p = d([`success`, `warning`, `danger`, `info`, `neutral`, `brand`]),
    m = i({
        month: o(),
        startDate: o(),
        endDate: o(),
        payDay: o(),
        daysToPayDay: r().int(),
        pendingCount: r().int(),
        status: d([`not_started`, `inputs`, `processing`, `completed`]),
        currentStep: r().int().min(1).max(5),
        currentStepLabel: o(),
        employeeCount: r().int(),
        needsAttentionCount: r().int(),
        grossPay: o(),
        netPayout: o(),
        deductions: o(),
        vsLastMonth: o()
    }),
    h = i({
        label: o(),
        value: o(),
        sub: o(),
        tone: p
    }),
    g = i({
        id: o(),
        icon: o(),
        iconBg: o(),
        title: o(),
        meta: o(),
        chip: o().nullable(),
        chipTone: d([`amber`, `red`, `green`, `blue`]).nullable(),
        href: o().nullable()
    }),
    _ = i({
        id: o(),
        month: o(),
        day: o(),
        tone: d([`default`, `amber`, `red`]),
        title: o(),
        meta: o()
    }),
    v = i({
        id: o(),
        icon: o(),
        title: o(),
        meta: o(),
        time: o()
    }),
    y = i({
        payslips: u(i({
            month: r(),
            year: r(),
            url: o().nullable(),
            gross: r(),
            netPay: r(),
            deductions: r(),
            workingDays: r(),
            lop: r()
        }))
    }),
    b = i({
        month: r(),
        year: r(),
        netPay: r(),
        gross: r(),
        deductions: r(),
        workingDays: r(),
        totalDays: r(),
        status: o(),
        bankLast4: o(),
        payslipUrl: o().nullable()
    }).nullable(),
    x = i({
        totalEarned: r(),
        taxPaid: r(),
        takeHome: r(),
        pfPaid: r()
    }),
    S = i({
        name: o(),
        amount: r(),
        percent: r()
    }),
    C = i({
        label: o(),
        date: o().nullable(),
        description: o()
    }),
    w = i({
        latestPayslip: b,
        ytd: x,
        salaryBreakdown: u(S),
        upcomingDeadlines: u(C),
        form16Url: o().nullable(),
        aiTip: s()
    }),
    T = i({
        key: o(),
        label: o(),
        saving: r(),
        detail: o()
    }),
    E = i({
        total: r(),
        items: u(T),
        regime: o(),
        regimeHint: o().nullable()
    }),
    D = i({
        month: r().int(),
        year: r().int(),
        label: o(),
        status: d([`C`, `P`, `X`, `U`])
    }),
    O = i({
        cycleMonth: o(),
        currentStep: r().int(),
        totalEmployees: r().int(),
        calculated: r().int(),
        pending: r().int().optional(),
        needsAttention: r().int(),
        grossPay: o(),
        netPay: o(),
        incomeTax: o(),
        pf: o(),
        esi: o(),
        pt: o(),
        ptEnabled: f().optional(),
        ptExpectedButZero: f().optional(),
        ptRows: r().int().optional(),
        ptMissingLocation: r().int().optional()
    }),
    k = i({
        trend: u(i({
            m: o(),
            v: r()
        })),
        regime: i({
            total: r().int(),
            new: i({
                count: r().int(),
                pct: r()
            }),
            old: i({
                count: r().int(),
                pct: r()
            })
        }),
        dept: u(i({
            d: o(),
            cr: r(),
            pct: r()
        })),
        yoy: u(i({
            yr: o(),
            hc: r().int(),
            cost: r()
        }))
    }),
    A = i({
        applied: o().nullish(),
        show_prompt: f(),
        old_ceiling: r(),
        new_ceiling: r(),
        effective_date: o()
    }),
    j = i({
        resolvedMonth: r().int(),
        resolvedYear: r().int(),
        cycle: m,
        aiInsight: i({
            label: o(),
            text: o(),
            chips: u(i({
                label: o(),
                action: o()
            }))
        }),
        kpis: u(h),
        tasks: u(g),
        deadlines: u(_),
        recentActivity: u(v),
        monthList: u(D),
        pfWageCeiling: A.nullish()
    }),
    M = i({
        fy: i({
            start: r().int(),
            end: r().int(),
            label: o()
        }),
        availableFys: u(i({
            start: r().int(),
            label: o()
        })),
        monthsCounted: r().int(),
        employeesPaid: r().int(),
        sections: u(i({
            key: o(),
            label: o(),
            rows: u(i({
                name: o(),
                group: o(),
                total: r()
            })),
            total: r()
        })),
        gross: r(),
        netpay: r()
    }),
    N = i({
        employee_uu: o(),
        employee_number: o(),
        first_name: o(),
        last_name: o(),
        lop: r(),
        lop_overide: r().nullable().optional(),
        absent_days: r().optional(),
        absent_dates: o().optional(),
        outstanding_anomalies: a([r(), o()]).optional(),
        penalty_deduction: r().optional(),
        working_days: r().nullable().optional(),
        possible_working_days: r().nullable().optional()
    }),
    P = e => i({
        total: r().int(),
        page: r().int(),
        page_size: r().int(),
        total_pages: r().int(),
        run_payroll_complete: f().optional(),
        results: u(e)
    }),
    F = P(N),
    I = i({
        results: u(i({
            employee_uu: o(),
            employee_number: o(),
            first_name: o(),
            last_name: o(),
            absent_days: r()
        }))
    }),
    L = P(i({
        employee_uu: o(),
        employee_number: o(),
        employee_name: o(),
        type: o(),
        date: o(),
        total_days: r(),
        status: o(),
        manager: o().optional(),
        leave_uu: o()
    })),
    R = P(i({
        employee_uu: o(),
        employee_number: o(),
        employee_name: o(),
        overtime_amount: r().nullable(),
        overtime_hours: r().nullable()
    })),
    z = i({
        employee_id: o(),
        employee_uu: a([o(), t()]),
        employee_name: o(),
        bonus_type: o(),
        bonus_id: r(),
        pay_status: o(),
        amount: a([o(), r()]),
        actual_amount: a([o(), r()])
    }),
    B = i({
        total: r().int(),
        page: r().int(),
        page_size: r().int(),
        total_pages: r().int(),
        results: u(z),
        gross_dependent: f().optional(),
        run_payroll_complete: f().optional()
    }),
    V = i({
        uu_id: a([o(), t()]),
        name: o(),
        type: o(),
        is_taxable: f()
    }),
    H = i({
        uu: o(),
        employee_uu: o(),
        employee_number: o(),
        employee_name: o(),
        component_name: o(),
        component_type: o(),
        amount: a([o(), r()]),
        payment_type: o().optional(),
        formula: o().nullable().optional(),
        locked_by: o().nullable().optional(),
        owned_by_expense: f().nullish().transform(e => e ? ? !1),
        source_label: o().nullish()
    }),
    U = i({
        total: r().int(),
        page: r().int(),
        page_size: r().int(),
        total_pages: r().int(),
        results: u(H),
        adhoc_components: u(V),
        run_payroll_complete: f().optional(),
        gross_dependent: f().optional()
    });
i({
    name: o(),
    annual: r()
});
var W = i({
        amount: r(),
        annual_amount: r(),
        frequency: o(),
        deduction_months: u(r()),
        is_monthly: f(),
        employer_included_in_ctc: f(),
        ca_reduced: f(),
        balancing_name: o().optional()
    }),
    G = i({
        components: l(o(), a([o(), r()])),
        columns: u(o()),
        effective_date: o().nullable(),
        structure_type: o(),
        lwf_employer: W.nullable().optional()
    }),
    K = i({
        current: G,
        future: G,
        revision_history: u(e()),
        show_revision_history: f(),
        ctc_name: d([`GROSS`, `CTC`]),
        is_admin: f(),
        can_revise_salary: f()
    }),
    q = i({
        revisions: u(n(`is_joined`, [i({
            is_joined: c(!1),
            effective_date: o(),
            ctc: r(),
            prev_ctc: r().nullable(),
            pct_change: r().nullable()
        }), i({
            is_joined: c(!0),
            effective_date: o(),
            ctc: s(),
            prev_ctc: s(),
            pct_change: s(),
            designation: o()
        })]))
    });
export {
    F as a, L as c, O as d, q as f, B as h, j as i, R as l, E as m, U as n, M as o, K as p, k as r, w as s, I as t, y as u
};