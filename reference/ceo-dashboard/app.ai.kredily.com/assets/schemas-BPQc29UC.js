import {
    _ as e,
    d as t,
    f as n,
    g as r,
    h as i,
    m as a,
    o,
    r as s,
    s as c
} from "./schemas-0EXweDvc.js";
var l = s([`pending`, `active`, `completed`, `locked`]),
    u = n({
        key: s([`employees`, `attendance`, `payroll`]),
        label: i(),
        status: l
    });
n({
    current_step: s([`employees`, `attendance`, `payroll`]),
    steps: o(u),
    progress: t(),
    resume_to: i().nullable(),
    is_new_company: c().optional(),
    sheet_has_payroll: c().optional(),
    payroll_intent_id: i().nullable().optional(),
    company_id: t().nullable().optional().catch(void 0),
    onboarding_import: n({
        task_id: i(),
        total: t(),
        processed: t()
    }).nullable().optional(),
    company: n({
        name: i(),
        industry: i(),
        country: i(),
        state: i(),
        timezone: i(),
        headcount: t()
    }),
    modules: n({
        attendance: c(),
        leave: c(),
        payroll: c()
    }),
    plan: n({
        type: i()
    })
});
var d = s([`todo`, `play`, `won`, `held`, `locked`, `expired`, `open`, `missed`, `stop`, `active`]),
    f = n({
        key: i(),
        title: i(),
        months: t(),
        worth: t(),
        condition: i(),
        progress: n({
            n: t().nullable(),
            target: t().nullable()
        }),
        link: i(),
        state: d,
        earned_at: i().nullable().optional(),
        setups: a(i(), c()).optional(),
        first_by: i().optional(),
        unlock_at: t().optional()
    });
n({
    enabled: c(),
    paid: c().optional(),
    months_won: t().optional(),
    months_total: t().optional(),
    value_won: t().optional(),
    value_total: t().optional(),
    monthly_price: t().optional(),
    held: c().optional(),
    held_months: t().optional(),
    elite_ends_on: i().nullable().optional(),
    window: n({
        ends_on: i(),
        closed: c(),
        seconds_left: t()
    }).optional(),
    prizes: o(f).optional(),
    payroll_streak: n({
        months: o(i()),
        broken: c(),
        count: t()
    }).optional(),
    history: o(n({
        key: i(),
        months: t(),
        at: i().optional(),
        held: c().optional(),
        status: i().nullable().optional(),
        ends_on: i().nullable().optional()
    })).optional(),
    quickest_next: n({
        key: i(),
        title: i(),
        months: t(),
        worth: t(),
        condition: i(),
        link: i()
    }).nullable().optional()
});
var p = n({
    tasks: o(n({
        id: t(),
        ic: i(),
        cat: i(),
        name: i(),
        status: i(),
        tag: i(),
        key: i().optional()
    })),
    done: t(),
    total: t(),
    company_age_days: t().optional()
});
n({
    departments: o(n({
        uu: i(),
        id: t(),
        name: i(),
        sub_departments: o(n({
            uu: i(),
            name: i()
        }))
    })),
    designations: o(n({
        uu: i(),
        name: i()
    })),
    locations: o(n({
        id: t(),
        name: i(),
        is_reg_office: c()
    }))
});
var m = s([`employees`, `payroll`]);
n({
    import_id: i(),
    job_id: i()
}), n({
    import_id: i(),
    type: m,
    status: i(),
    detected_columns: o(i()),
    suggested_mapping: o(e()).optional(),
    counts: n({
        rows: t()
    })
}), n({
    job_id: i(),
    status: s([`processing`, `completed`, `failed`]),
    progress: t().optional(),
    result: e().nullable().optional(),
    error: i().nullable().optional()
});
var h = s([`required`, `conditional`, `optional`]);
n({
    fields: o(n({
        source: i(),
        target: i(),
        label: i(),
        rule: h,
        hint: i(),
        options: o(n({
            value: i(),
            label: i()
        })).optional()
    })),
    target_options: o(n({
        value: i(),
        label: i()
    }))
});
var g = n({
        key: i(),
        label: i(),
        required: c().optional()
    }),
    _ = s([`pending`, `done`, `failed`, `skipped`]),
    v = n({
        id: i(),
        cells: a(i(), i()),
        status: _.optional(),
        errors: o(i())
    }),
    y = n({
        row: t(),
        row_id: i().optional(),
        emp_id: i(),
        status: s([`done`, `failed`]),
        error: i()
    });
n({
    created: t(),
    updated: t(),
    job_id: i().optional(),
    call_async: c().optional(),
    already_committed: c().optional(),
    save_failures: t().optional(),
    results: o(y).optional()
}), n({
    columns: o(g),
    rows: o(v),
    total: t(),
    page: t(),
    page_size: t()
}), n({
    success: c(),
    file_name: i(),
    mapping_model: c(),
    mappings: a(i(), i()).optional(),
    custom_columns: o(i()).optional(),
    header_index: t().optional(),
    payroll_link_session_key: i().nullable().optional()
}), n({
    value: i(),
    ai_recommendation: i().optional(),
    error: i().optional(),
    is_ai_recommend_auto_applied: c().optional()
}), n({
    success: c().optional(),
    data: o(a(i(), e())),
    default_columns: o(i())
}), n({
    onboarding_task_id: i(),
    call_async: c()
});
var b = n({
    row_number: t(),
    status: i(),
    error_logs: i().nullable().optional(),
    identifier: i(),
    row_data: a(i(), e()).optional()
});
n({
    processed: c(),
    total_count: t(),
    created_count: t(),
    updated_count: t(),
    skipped_count: t().optional(),
    warning_count: t().optional(),
    success_count: t().optional(),
    failure_count: t(),
    progress_percent: t().optional(),
    row_statuses: o(b).optional()
});
var x = [{
    keys: `Employee ID`,
    label: `Employee ID`,
    isMandatory: !1
}, {
    keys: `First Name`,
    label: `First Name`,
    isMandatory: !0
}, {
    keys: `Official Email ID`,
    label: `Email ID`,
    isMandatory: !1
}, {
    keys: `Contact Number`,
    label: `Phone Number`,
    isMandatory: !1
}, {
    keys: `Middle Name`,
    label: `Middle Name`
}, {
    keys: `Last Name`,
    label: `Last Name`
}, {
    keys: `Department`,
    label: `Department`
}, {
    keys: `Designation`,
    label: `Designation`
}, {
    keys: `Date of Joining(DD/MM/YYYY)`,
    label: `Date of Joining`
}, {
    keys: `DOB(DD/MM/YYYY)`,
    label: `Date of Birth`
}, {
    keys: `Employee Status`,
    label: `Status`
}, {
    keys: `Grade`,
    label: `Grade`
}, {
    keys: `Gender`,
    label: `Gender`
}, {
    keys: `Pan Card`,
    label: `PAN Card`
}, {
    keys: `Annual CTC`,
    label: `Annual CTC`
}, {
    keys: `Work Location`,
    label: `Work Location`
}, {
    keys: `Employee Type`,
    label: `Employee Type`
}, {
    keys: `Probation Period`,
    label: `Probation Period`
}, {
    keys: `Reporting Manager(Emp ID/Email ID)`,
    label: `Reporting Manager`
}, {
    keys: `Aadhaar Card`,
    label: `Aadhaar`
}, {
    keys: `Emergency Contact Name`,
    label: `Emergency Contact`
}, {
    keys: `Emergency Contact Number`,
    label: `Emergency No`
}, {
    keys: `Relation`,
    label: `Relation`
}, {
    keys: `Bank`,
    label: `Bank`
}, {
    keys: `Branch`,
    label: `Branch`
}, {
    keys: `City`,
    label: `City`
}, {
    keys: `IFSC`,
    label: `IFSC Code`
}, {
    keys: `Account Number`,
    label: `Account No`
}, {
    keys: `New Employee ID`,
    label: `New Emp ID`
}];
n({
    in_time: i(),
    out_time: i(),
    grace_min: t(),
    full_day_min: t(),
    half_day_min: t(),
    weekly_off: o(i())
});
var S = n({
    id: i().optional(),
    name: i(),
    credit_cycle: i(),
    credit_period: i(),
    annual_quota: t(),
    credited: t()
});
n({
    leave_year: s([`financial`, `calendar`]),
    leave_types: o(S),
    updated: t().optional(),
    skipped: o(i().nullable()).optional()
});
var C = n({
    name: i(),
    formula: i(),
    amount: t().nullable()
});
n({
    id: i(),
    name: i(),
    employee_count: t(),
    components: o(C)
});
var w = n({
        key: i(),
        label: i()
    }),
    T = n({
        emp_id: i(),
        full_name: i(),
        ctc: t(),
        structure_id: i(),
        structure_name: i(),
        components: a(i(), t())
    });
n({
    columns: o(w),
    tints: a(i(), i()),
    rows: o(T),
    total: t(),
    page: t(),
    page_size: t()
}), n({
    success_count: t(),
    errors: o(n({
        identifier: i(),
        reason: i()
    }))
});
var E = n({
        structure_id: t(),
        earnings_components: a(i(), r([i(), t()])),
        deduction_components: a(i(), r([i(), t()])),
        is_combined: c().optional()
    }),
    D = n({
        header_row_detected: c().optional(),
        structures: o(E),
        payroll_settings: a(i(), e()).optional(),
        data: o(a(i(), e())),
        columns: o(i()).optional(),
        tracking_id: i().optional(),
        failed_tasks: o(e()).optional(),
        errors: a(i(), o(e())).optional(),
        invalid_ids: o(e()).optional(),
        is_monthly: c().optional()
    });
n({
    success: c().optional(),
    message: i().optional(),
    passed_assign_structure: o(i()),
    failed_assign_structure: o(i()),
    passed_ctc_update: o(i()).optional(),
    failed_ctc_update: o(i()).optional(),
    structure_names: o(i()).optional()
}), n({
    emp_id: i(),
    full_name: i(),
    city: i(),
    ifsc: i(),
    account_no: i(),
    status: i()
});
var O = n({
    label: i(),
    amount: t()
});
n({
    company_name: i(),
    month: i(),
    employee: a(i(), i()),
    earnings: o(O),
    deductions: o(O),
    total_earnings: t(),
    total_deductions: t(),
    net_pay: t(),
    net_pay_words: i(),
    kpis: o(n({
        label: i(),
        value: i()
    }))
}), n({
    checklist: o(n({
        key: i(),
        label: i(),
        done: c()
    })),
    next_recommended_action: n({
        key: i(),
        label: i()
    })
});
export {
    x as n, p as r, D as t
};