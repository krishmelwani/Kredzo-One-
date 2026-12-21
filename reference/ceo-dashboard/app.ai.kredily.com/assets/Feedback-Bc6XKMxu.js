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
    p as r,
    t as i
} from "./useQuery-DNYBQ5CA.js";
import {
    t as a
} from "./useMutation-BkznPyBG.js";
import {
    v as o
} from "./useAuth-DkEkuI-s.js";
import {
    n as s
} from "./OrgLocaleProvider-DNA7X0rP.js";
import {
    _ as c,
    c as l,
    d as u,
    f as d,
    g as ee,
    h as f,
    l as p,
    m as te,
    o as m,
    r as h,
    s as g
} from "./schemas-0EXweDvc.js";
var _ = h([`red`, `flat`, `zero`]),
    v = h([`draft`, `submitted`, `in_review`, `changes_requested`, `sanctioned`, `offer_pending`, `accepted`, `rejected`, `withdrawn`, `offer_expired`, `disbursement_queued`, `disbursed`]),
    y = [`disbursement_queued`, `active`, `closed_completed`, `closed_foreclosed`, `closed_waived`, `closed_written_off`],
    b = h(y),
    x = h([`scheduled`, `due`, `paid`, `partially_recovered`, `missed`, `skipped`, `paused`, `prepayment`, `superseded`]),
    S = h([`disburse`, `recover`, `receipt`, `waive`, `write_off`]),
    C = h([`MGR`, `ADM`, `FIN`]),
    ne = h([`pending`, `approved`, `rejected`, `changes`, `skipped`]),
    w = h([`payroll`, `off_cycle`]),
    re = h([`term`, `advance`]),
    ie = h([`active`, `paused`, `retired`]),
    ae = h([`deduct`, `first_emi`]),
    T = [`oldest_first`, `newest_first`, `pro_rata`],
    oe = h(T),
    se = h([`D_emi`, `A_disb`]),
    ce = h([`matches`, `short`, `over`, `not_deducted`, `unconfirmable`]),
    le = h([`product_cap`, `emi_headroom`, `slab`, `exposure_cap`, `gate`]),
    ue = h([`comfortable`, `moderate`, `near_limit`, `over_limit`]),
    E = f().regex(/^\d{4}-\d{2}$/, `expected YYYY-MM`),
    de = d({
        module: p(`loans`),
        version: f(),
        enabled: g(),
        is_admin: g(),
        is_manager: g(),
        is_member: g()
    }),
    fe = d({
        product_key: f(),
        product_name: f(),
        product_uu: f(),
        version: u(),
        eligible: g(),
        max_amount: u(),
        rate_pa: u().nullable(),
        convention: _,
        tenure_min: u(),
        tenure_max: u(),
        emi_headroom: u(),
        binding: le.nullable(),
        reasons: m(f())
    }),
    D = d({
        net_pay: u().nullable(),
        net_pay_month: E.nullable(),
        cap_pct: u().nullable(),
        emi_headroom: u(),
        unavailable_reason: f().nullable()
    }),
    O = d({
        entitlements: m(fe),
        affordability: D
    }),
    pe = d({
        n: u(),
        emi: u(),
        interest: u(),
        principal: u(),
        balance: u()
    }),
    me = d({
        product_uu: f(),
        product_name: f(),
        version: u(),
        amount: u(),
        tenure_months: u(),
        convention: _,
        rate_pa: u(),
        emi: u(),
        total_interest: u(),
        total_payable: u(),
        fee: u(),
        fee_mode: ae,
        effective_rate: u().nullable(),
        perquisite_est: u().nullable(),
        affordability: d({
            pct_of_net: u().nullable(),
            cap_pct: u().nullable(),
            within: g().nullable()
        }),
        schedule_preview: m(pe)
    }),
    k = d({
        payroll_deduction: g(),
        fnf_recovery: g()
    }),
    A = d({
        uu: f(),
        state: v,
        product_uu: f(),
        product_name: f(),
        version: u(),
        requested: d({
            amount: u(),
            tenure_months: u(),
            rate_pa: u().nullable()
        }),
        purpose: f(),
        consents: k,
        created_on: f().nullable()
    }),
    j = d({
        level: u(),
        role: C,
        state: ne,
        note: f(),
        escalation_note: f()
    });
A.extend({
    chain: m(j)
});
var M = d({
        applications: m(A),
        total: u()
    }),
    N = d({
        state: v,
        step_level: u(),
        role: C
    }),
    P = d({
        steps: m(d({
            application_uu: f(),
            level: u(),
            role: C,
            employee_id: u(),
            product_name: f(),
            amount: u(),
            escalation_note: f()
        })),
        total: u()
    }),
    F = d({
        uu: f(),
        state: v,
        employee_id: u(),
        product_name: f(),
        requested: d({
            amount: u(),
            tenure_months: u(),
            rate_pa: u()
        }),
        computed: d({
            emi: u(),
            convention: _
        }),
        capacity: d({
            headroom_band: ue.nullable()
        }),
        eligibility_snapshot: d({
            binding: f().nullable(),
            captured_at: f().nullable()
        }),
        loan_history: d({
            count: u(),
            outstanding: u(),
            available: g()
        }),
        consents: k,
        chain: m(j.extend({
            approver_employee_id: u().nullable()
        }))
    });
d({
    step_level: u(),
    approver_employee_id: u()
});
var I = d({
        principal_outstanding: u(),
        interest_due: u(),
        interest_paid: u(),
        interest_waived: u(),
        principal_repaid: u(),
        settled: g()
    }),
    L = d({
        rail: w.optional(),
        date: f().optional(),
        month: E.optional(),
        utr: f().optional(),
        payroll_run_ref: u().optional()
    }).loose(),
    R = d({
        uu: f(),
        state: b,
        principal: u(),
        rate_pa: u().nullable(),
        convention: _,
        tenure_months: u(),
        current_version: u(),
        disbursement: L,
        position: I.nullable()
    }),
    z = d({
        loans: m(R),
        total: u()
    }),
    he = d({
        n: u(),
        payroll_month: E,
        emi: u(),
        interest: u(),
        principal: u(),
        balance: u(),
        state: x,
        recovered_amount: u(),
        note: f()
    }),
    ge = d({
        type: S,
        amount: u(),
        principal_part: u(),
        interest_part: u(),
        payroll_month: f(),
        utr: f(),
        note: f(),
        at: f().nullable()
    }),
    _e = d({
        schema: u().optional(),
        agreed_at: f().optional(),
        application_uu: f().optional(),
        product: d({
            uu: f(),
            key: f(),
            name: f(),
            version: u()
        }).loose().optional(),
        terms: d({
            amount: f(),
            tenure_months: u(),
            rate_pa: f().nullable(),
            convention: f(),
            fee: f(),
            fee_mode: f()
        }).loose().optional(),
        consents: te(f(), c()).optional(),
        signatories: m(d({
            level: u(),
            role: f(),
            approver_employee_id: u().nullable(),
            acted_at: f().nullable(),
            state: f()
        }).loose()).optional(),
        engine_inputs: d({
            principal: f(),
            rate_pa: f(),
            tenure_months: u(),
            convention: f()
        }).loose().optional(),
        eligibility_snapshot: c().optional()
    }).loose().transform(({
        eligibility_snapshot: e,
        ...t
    }) => t),
    ve = R.extend({
        agreement: _e,
        versions: m(d({
            v: u(),
            reason: f(),
            created_on: f().nullable()
        })),
        version_shown: u(),
        instalments: m(he),
        ledger: m(ge)
    }),
    ye = d({
        uu: f(),
        state: b,
        replayed: g()
    }),
    be = l(`replayed`, [d({
        replayed: p(!1),
        uu: f(),
        state: b,
        interest_part: u(),
        principal_part: u(),
        position: I
    }), d({
        replayed: p(!0),
        uu: f(),
        state: b
    })]),
    xe = d({
        uu: f(),
        state: b,
        position: I
    }),
    Se = d({
        employee_id: u(),
        expected: u(),
        actual: u().nullable(),
        published: u().nullable(),
        variance: ce,
        shortfall: u(),
        manual_override: g(),
        unconfirmable_reason: f().nullable(),
        already_banked: g()
    }),
    Ce = d({
        month: E,
        kind: se,
        component_name: f().nullable(),
        component_error: f().nullable(),
        rows: m(Se),
        summary: d({
            borrowers: u(),
            awaiting_confirmation: u(),
            already_banked: u(),
            unconfirmable: u(),
            not_deducted: u()
        })
    }),
    B = ee([d({
        employee_id: u(),
        banked: p(!0),
        kind: p(`A_disb`),
        loan_uu: f(),
        actual: u()
    }), d({
        employee_id: u(),
        banked: p(!0),
        expected: u(),
        actual: u(),
        allocated: m(d({
            loan_uu: f(),
            amount: u(),
            state: x
        })),
        unallocated: u()
    }), d({
        employee_id: u(),
        banked: p(!1),
        reason: h([`already_banked`, `no_queued_disbursement`, `disbursement_not_paid`])
    })]),
    we = d({
        month: E,
        banked: m(B),
        skipped: m(B)
    }),
    Te = m(d({
        employee_id: u(),
        shown: u().nullable(),
        current: u().nullable()
    })),
    Ee = d({
        uu: f(),
        employee_id: u(),
        state: b,
        principal: u(),
        outstanding: u(),
        interest_due: u(),
        current_version: u(),
        rail: w.nullable().optional()
    }),
    De = d({
        loan_uu: f(),
        employee_id: u(),
        n: u(),
        payroll_month: E,
        emi: u(),
        recovered: u(),
        state: x
    }),
    Oe = l(`lens`, [d({
        lens: p(`loan`),
        rows: m(Ee),
        total: u()
    }), d({
        lens: p(`instalment`),
        rows: m(De),
        total: u()
    })]),
    ke = d({
        book: d({
            active_loans: u(),
            outstanding: u(),
            interest_due: u(),
            closed_loans: u(),
            queued_disbursements: u()
        }),
        attention: d({
            awaiting_confirmation: u(),
            stale_months: m(E),
            missed_instalments: u(),
            alert: f().nullable()
        })
    }),
    Ae = d({
        products: m(d({
            uu: f(),
            key: f(),
            name: f(),
            cls: re,
            status: ie,
            version: u().nullable(),
            convention: _.nullable(),
            rate_pa: u().nullable(),
            amount_min: u().nullable(),
            amount_max: u().nullable(),
            tenure_min: u().nullable(),
            tenure_max: u().nullable(),
            chain: m(C)
        }))
    });
d({
    uu: f(),
    key: f(),
    name: f(),
    version: u()
});
var V = d({
        configured: g(),
        afford_cap_pct: u(),
        gates: d({
            notice_excl: g().optional(),
            tenure_months: u().optional(),
            employment_types: m(f()).optional(),
            grades: m(f()).optional()
        }).loose(),
        deduction_priority: oe,
        arrears_strategy: f(),
        fin_threshold: u(),
        offer_expiry_days: u(),
        exposure_cap_x: u().optional(),
        perq: d({
            sbi_rate_pa: u().optional()
        }).loose()
    }),
    H = `/kapi/v1/loans`;

function je() {
    let e = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/);
    return e ? decodeURIComponent(e[1]) : ``
}
var U = class extends Error {
    status;
    body;
    badResponse;
    details;
    code;
    constructor(e, t, n, r = !1, i, a) {
        super(e), this.name = `LoansApiError`, this.status = t, this.body = n, this.badResponse = r, this.details = i, this.code = a
    }
};

function Me(e) {
    if (typeof e != `object` || !e || Array.isArray(e)) return;
    let t = {};
    for (let [n, r] of Object.entries(e)) {
        let e = (Array.isArray(r) ? r : [r]).map(e => typeof e == `string` ? e : JSON.stringify(e)).filter(Boolean);
        e.length && (t[n] = e)
    }
    return Object.keys(t).length ? t : void 0
}

function Ne(e) {
    return Object.entries(e).map(([e, t]) => `${e.replace(/_/g,` `).replace(/^./,e=>e.toUpperCase())}: ${t.join(`, `)}`).join(` · `)
}
async function W(e, t) {
    let n = await e.text(),
        r, i = !0;
    try {
        r = JSON.parse(n)
    } catch {
        i = !1
    }
    if (!e.ok) {
        let a = i ? r : void 0,
            o = a ? .error,
            s = Me(o ? .details),
            c = typeof a ? .detail == `string` ? a.detail : void 0,
            l = o ? .message || c || `${t} → ${e.status}${i?``:` (non-JSON body)`}`;
        throw new U(s ? `${l} — ${Ne(s)}` : l, e.status, i ? r : n.slice(0, 200), !1, s, o ? .code)
    }
    if (!i) throw new U(`${t} → ${e.status} returned ${e.headers.get(`content-type`)||`no content-type`}, not JSON. The endpoint is probably not mounted (apps.loans missing from INSTALLED_APPS, or a stale build/proxy) — the SPA shell was served instead.`, e.status, n.slice(0, 200), !0);
    if (typeof r != `object` || !r || !(`data` in r)) throw new U(`${t} → ${e.status} JSON has no \`data\` key (envelope contract broken).`, e.status, r, !0);
    return {
        data: r.data,
        raw: r
    }
}
async function G(e, t) {
    let {
        data: n
    } = await W(await fetch(`${H}${e}`, {
        credentials: `include`,
        headers: {
            Accept: `application/json`
        }
    }), `GET ${e}`);
    return t.parse(n)
}
async function Pe(e, t) {
    let n = await fetch(`${H}${e}`, {
        credentials: `include`
    });
    if (!n.ok) {
        let e = await n.text(),
            t = `Download failed (${n.status})`;
        try {
            let n = JSON.parse(e);
            n ? .error ? .message && (t = n.error.message)
        } catch {}
        throw new U(t, n.status, e.slice(0, 200))
    }
    let r = n.headers.get(`content-disposition`) || ``,
        i = /filename="?([^";]+)"?/.exec(r),
        a = await n.blob(),
        o = URL.createObjectURL(a),
        s = document.createElement(`a`);
    s.href = o, s.download = i ? i[1] : t, document.body.appendChild(s), s.click(), s.remove(), URL.revokeObjectURL(o)
}
async function K(e, t, n, r) {
    let {
        data: i
    } = await W(await fetch(`${H}${t}`, {
        method: e,
        credentials: `include`,
        headers: {
            Accept: `application/json`,
            "Content-Type": `application/json`,
            "X-CSRFToken": je()
        },
        body: n === void 0 ? void 0 : JSON.stringify(n)
    }), `${e} ${t}`);
    return r.parse(i)
}
var q = {
    all: [`loans`],
    bootstrap: () => [...q.all, `bootstrap`],
    entitlements: () => [...q.all, `entitlements`],
    applications: () => [...q.all, `applications`],
    applicationList: (e, t) => [...q.applications(), `list`, e, t],
    application: e => [...q.applications(), e],
    approverContext: e => [...q.applications(), e, `context`],
    inbox: () => [...q.all, `inbox`],
    loans: () => [...q.all, `loans`],
    loanList: (e, t) => [...q.loans(), `list`, e, t],
    loan: (e, t) => [...q.loans(), e, t ? ? `current`],
    reconciliation: (e, t) => [...q.all, `reconciliation`, e, t],
    registry: (e, t) => [...q.all, `registry`, e, t],
    portfolio: () => [...q.all, `portfolio`],
    products: () => [...q.all, `products`],
    policy: () => [...q.all, `policy`]
};

function J(e) {
    e.invalidateQueries({
        queryKey: q.loans()
    }), e.invalidateQueries({
        queryKey: [...q.all, `registry`]
    }), e.invalidateQueries({
        queryKey: [...q.all, `reconciliation`]
    }), e.invalidateQueries({
        queryKey: q.portfolio()
    }), e.invalidateQueries({
        queryKey: q.entitlements()
    })
}
var Y = e => {
    let t = new URLSearchParams;
    for (let [n, r] of Object.entries(e)) r !== void 0 && r !== `` && t.set(n, String(r));
    let n = t.toString();
    return n ? `?${n}` : ``
};

function X() {
    return i({
        queryKey: q.bootstrap(),
        queryFn: () => G(`/bootstrap/`, de),
        staleTime: 5 * 6e4
    })
}

function Fe() {
    return i({
        queryKey: q.entitlements(),
        queryFn: () => G(`/entitlements/`, O)
    })
}

function Ie(e = 50, t = 0) {
    return i({
        queryKey: q.applicationList(e, t),
        queryFn: () => G(`/applications/${Y({limit:e,offset:t})}`, M)
    })
}

function Le(e) {
    return i({
        queryKey: q.approverContext(e ? ? ``),
        queryFn: () => G(`/applications/${e}/context/`, F),
        enabled: !!e
    })
}

function Re(e = 50, t = 0) {
    return i({
        queryKey: [...q.inbox(), e, t],
        queryFn: () => G(`/approvals/inbox/${Y({limit:e,offset:t})}`, P)
    })
}

function ze(e = 50, t = 0) {
    return i({
        queryKey: q.loanList(e, t),
        queryFn: () => G(`/loans/${Y({limit:e,offset:t})}`, z)
    })
}

function Be(e, t) {
    return i({
        queryKey: q.loan(e ? ? ``, t),
        queryFn: () => G(`/loans/${e}/${Y({version:t})}`, ve),
        enabled: !!e
    })
}

function Ve(e, t = `D_emi`) {
    return i({
        queryKey: q.reconciliation(e ? ? ``, t),
        queryFn: () => G(`/reconciliation/${Y({month:e,kind:t})}`, Ce),
        enabled: !!e
    })
}

function He(e, t = {}) {
    let n = Y({
        lens: e,
        ...t
    });
    return i({
        queryKey: q.registry(e, n),
        queryFn: () => G(`/registry/${n}`, Oe)
    })
}

function Ue() {
    return i({
        queryKey: q.portfolio(),
        queryFn: () => G(`/portfolio/`, ke)
    })
}

function We() {
    return i({
        queryKey: q.products(),
        queryFn: () => G(`/products/`, Ae)
    })
}

function Ge() {
    return i({
        queryKey: q.policy(),
        queryFn: () => G(`/policy/`, V)
    })
}

function Ke() {
    return a({
        mutationFn: e => K(`POST`, `/simulate/`, e, me)
    })
}

function qe() {
    let e = r();
    return a({
        mutationFn: e => K(`POST`, `/applications/`, e, A),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: q.applications()
            })
        }
    })
}

function Je() {
    let e = r();
    return a({
        mutationFn: e => K(`POST`, `/applications/${e}/submit/`, void 0, A),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: q.applications()
            }), e.invalidateQueries({
                queryKey: q.inbox()
            }), e.invalidateQueries({
                queryKey: q.entitlements()
            })
        }
    })
}

function Ye() {
    let e = r();
    return a({
        mutationFn: e => K(`POST`, `/applications/${e}/withdraw/`, void 0, A),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: q.applications()
            }), e.invalidateQueries({
                queryKey: q.inbox()
            }), e.invalidateQueries({
                queryKey: q.entitlements()
            })
        }
    })
}

function Xe() {
    let e = r();
    return a({
        mutationFn: ({
            uu: e,
            action: t,
            reason: n
        }) => K(`POST`, `/applications/${e}/decide/`, {
            action: t,
            reason: n
        }, N),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: q.inbox()
            }), e.invalidateQueries({
                queryKey: q.applications()
            })
        }
    })
}

function Ze() {
    let e = r();
    return a({
        mutationFn: ({
            uu: e,
            rail: t
        }) => K(`POST`, `/applications/${e}/accept/`, t ? {
            rail: t
        } : {}, R),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: q.applications()
            }), J(e)
        }
    })
}

function Qe() {
    let e = r();
    return a({
        mutationFn: ({
            uu: e,
            utr: t,
            date: n
        }) => K(`POST`, `/loans/${e}/record-utr/`, {
            utr: t,
            date: n
        }, ye),
        onSuccess: () => J(e)
    })
}

function $e() {
    let e = r();
    return a({
        mutationFn: ({
            uu: e,
            amount: t,
            utr: n,
            date: r
        }) => K(`POST`, `/loans/${e}/receipts/`, {
            amount: t,
            utr: n,
            date: r
        }, be),
        onSuccess: () => J(e)
    })
}

function et() {
    let e = r();
    return a({
        mutationFn: ({
            uu: e,
            ...t
        }) => K(`POST`, `/loans/${e}/force-close/`, t, xe),
        onSuccess: () => J(e)
    })
}

function tt() {
    let e = r();
    return a({
        mutationFn: ({
            month: e,
            kind: t = `D_emi`,
            confirmations: n
        }) => K(`POST`, `/reconciliation/confirm/`, {
            month: e,
            kind: t,
            confirmations: n
        }, we),
        onSuccess: () => J(e)
    })
}

function nt() {
    let e = r();
    return a({
        mutationFn: e => K(`PUT`, `/policy/`, e, V),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: q.policy()
            }), e.invalidateQueries({
                queryKey: q.entitlements()
            })
        }
    })
}

function rt(e, t) {
    return Pe(`/loans/${e}/statement.csv${Y({version:t})}`, `loan-${e}.csv`)
}
var it = e(t(), 1),
    Z = n();

function at() {
    let {
        locale: e
    } = s();
    return (0, it.useMemo)(() => ({
        money: t => {
            let n = typeof t == `string` ? Number.parseFloat(t) : t;
            return o(n == null || Number.isNaN(n) ? 0 : Math.round(n), e, 0)
        },
        moneyPrecise: t => {
            let n = typeof t == `string` ? Number.parseFloat(t) : t;
            return o(n == null || Number.isNaN(n) ? 0 : n, e, 2)
        }
    }), [e])
}
var ot = {
    disbursement_queued: [`Disbursement queued`, `ci`],
    active: [`Active`, `cp`],
    closed_completed: [`Closed · Completed`, `ci`],
    closed_foreclosed: [`Closed · Foreclosed`, `ci`],
    closed_waived: [`Closed · Waived`, `ca`],
    closed_written_off: [`Closed · Written off`, `ca`]
};

function st({
    state: e
}) {
    let [t, n] = ot[e] ? ? [e, `ci`];
    return (0, Z.jsx)(`span`, {
        className: `chip ${n}`,
        children: t
    })
}
var ct = {
    scheduled: [`Scheduled`, `ci`],
    due: [`Due`, `cl`],
    paid: [`Paid`, `cp`],
    partially_recovered: [`Partially recovered`, `ca`],
    missed: [`Missed`, `ca`],
    skipped: [`Skipped`, `cl`],
    paused: [`Paused`, `ci`],
    prepayment: [`Prepayment`, `cp`],
    superseded: [`Superseded`, `ci`]
};

function lt({
    state: e
}) {
    let [t, n] = ct[e] ? ? [e, `ci`];
    return (0, Z.jsx)(`span`, {
        className: `chip ${n}`,
        children: t
    })
}
var ut = {
    matches: [`Matches`, `cp`],
    short: [`Short`, `ca`],
    over: [`Over-deducted`, `ca`],
    not_deducted: [`Not deducted`, `cl`],
    unconfirmable: [`Unconfirmable`, `ci`]
};

function dt({
    variance: e
}) {
    let [t, n] = ut[e] ? ? [e, `ci`];
    return (0, Z.jsx)(`span`, {
        className: `chip ${n}`,
        children: t
    })
}

function ft({
    type: e
}) {
    return (0, Z.jsx)(`span`, {
        className: `ln-led-t ${e}`,
        children: {
            disburse: `Disburse`,
            recover: `Recover`,
            receipt: `Receipt`,
            waive: `Waive`,
            write_off: `Write off`
        }[e] ? ? e
    })
}

function pt(e, t, n) {
    return t === null ? `Rate not set` : e === `zero` ? `0% · perquisite applies` : e === `flat` ? n == null ? `${t}% p.a. flat` : `${t}% p.a. flat · effective ${n}% reducing-equivalent` : `${t}% p.a. reducing`
}

function mt({
    label: e,
    value: t,
    tone: n,
    sub: r
}) {
    return (0, Z.jsxs)(`div`, {
        className: `p2-kpi-tile`,
        children: [(0, Z.jsx)(`div`, {
            className: `p2-kpi-lbl`,
            children: e
        }), (0, Z.jsx)(`div`, {
            className: `p2-kpi-val ${n??``}`,
            children: t
        }), r ? (0, Z.jsx)(`div`, {
            className: `ln-kpi-sub`,
            children: r
        }) : null]
    })
}

function ht({
    icon: e,
    title: t,
    children: n
}) {
    return (0, Z.jsxs)(`div`, {
        className: `ln-empty`,
        children: [(0, Z.jsx)(`div`, {
            className: `ln-empty-ic`,
            children: e
        }), (0, Z.jsx)(`h3`, {
            children: t
        }), n ? (0, Z.jsx)(`p`, {
            children: n
        }) : null]
    })
}

function Q({
    tone: e,
    children: t
}) {
    return (0, Z.jsx)(`div`, {
        className: `ln-note${e?` ${e}`:``}`,
        children: t
    })
}

function gt({
    steps: e
}) {
    return (0, Z.jsx)(`div`, {
        className: `ln-tl`,
        children: e.map(e => (0, Z.jsxs)(`div`, {
            className: `ln-tl-step${e.done?` done`:``}`,
            children: [(0, Z.jsx)(`div`, {
                className: `ln-tl-dot`
            }), (0, Z.jsxs)(`div`, {
                children: [(0, Z.jsx)(`b`, {
                    children: e.title
                }), e.meta ? (0, Z.jsx)(`span`, {
                    children: e.meta
                }) : null]
            })]
        }, `${e.title}-${e.meta??``}`))
    })
}

function _t({
    tabs: e,
    active: t,
    onChange: n
}) {
    return (0, Z.jsx)(`div`, {
        className: `p2-subtabs`,
        children: e.map(e => (0, Z.jsxs)(`button`, {
            type: `button`,
            className: `p2-stab${e.key===t?` active`:``}`,
            onClick: () => n(e.key),
            children: [e.label, e.count === void 0 ? null : (0, Z.jsx)(`span`, {
                className: `p2-stab-n`,
                children: e.count
            })]
        }, e.key))
    })
}

function vt({
    title: e,
    pill: t,
    blurb: n,
    actions: r,
    children: i
}) {
    return (0, Z.jsxs)(`div`, {
        className: `p2-hdr`,
        children: [(0, Z.jsxs)(`div`, {
            className: `p2-hdr-top`,
            children: [(0, Z.jsxs)(`div`, {
                className: `p2-title`,
                children: [(0, Z.jsx)(`h2`, {
                    children: e
                }), (0, Z.jsx)(`span`, {
                    className: `p2-pill`,
                    children: t
                }), (0, Z.jsx)(`div`, {
                    style: {
                        marginLeft: 12
                    },
                    children: (0, Z.jsx)(`p`, {
                        children: n
                    })
                })]
            }), r ? (0, Z.jsx)(`span`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    flexWrap: `wrap`
                },
                children: r
            }) : null]
        }), i]
    })
}

function yt({
    children: e
}) {
    return (0, Z.jsx)(`div`, {
        className: `screen active`,
        children: e
    })
}

function bt() {
    return (0, Z.jsx)(`div`, {
        className: `ln-note dim`,
        children: `Loading…`
    })
}

function $(e) {
    return !!e && typeof e == `object` && e.name === `ZodError`
}

function xt(e, t) {
    return $(e) ? `We could not read the ${t} the server sent. This is a bug on our side — please report it and try again shortly.` : `Something went wrong loading ${t}. Please try again shortly.`
}

function St({
    error: e,
    what: t
}) {
    return e instanceof U ? e.badResponse ? (console.error(`[loans] endpoint not answering:`, e.message, e.body), (0, Z.jsxs)(Q, {
        tone: `red`,
        children: [(0, Z.jsx)(`b`, {
            children: `Loans is unavailable.`
        }), ` The module is not responding right now. If this persists, your administrator should check that the Loans app is deployed.`]
    })) : e.status === 403 ? (0, Z.jsxs)(Q, {
        tone: `amber`,
        children: [(0, Z.jsx)(`b`, {
            children: `Not available to you.`
        }), ` `, e.message]
    }) : (0, Z.jsxs)(Q, {
        tone: `red`,
        children: [(0, Z.jsxs)(`b`, {
            children: [`Could not load `, t, `.`]
        }), ` `, e.message]
    }) : ($(e) && console.error(`[loans] response failed schema validation:`, e), (0, Z.jsxs)(Q, {
        tone: `red`,
        children: [(0, Z.jsxs)(`b`, {
            children: [`Could not load `, t, `.`]
        }), ` `, xt(e, t)]
    }))
}

function Ct({
    error: e
}) {
    return e ? e instanceof U ? e.badResponse ? (console.error(`[loans] endpoint not answering:`, e.message, e.body), (0, Z.jsx)(Q, {
        tone: `red`,
        children: `Loans is unavailable right now — nothing was saved.`
    })) : (0, Z.jsx)(Q, {
        tone: `red`,
        children: e.message
    }) : $(e) ? (console.error(`[loans] response failed schema validation:`, e), (0, Z.jsx)(Q, {
        tone: `red`,
        children: `The server’s reply could not be read, so we cannot confirm whether this saved. Reload before trying again.`
    })) : (0, Z.jsx)(Q, {
        tone: `red`,
        children: `Something went wrong. Please try again shortly.`
    }) : null
}
export {
    Ge as A, Ye as B, Xe as C, X as D, Be as E, Qe as F, T as H, He as I, nt as L, We as M, Ve as N, Ie as O, $e as P, Ke as R, qe as S, et as T, Te as U, U as V, y as W, rt as _, lt as a, Le as b, st as c, yt as d, _t as f, at as g, pt as h, ht as i, Ue as j, ze as k, vt as l, dt as m, bt as n, mt as o, gt as p, Ct as r, ft as s, St as t, Q as u, Ze as v, Fe as w, tt as x, Re as y, Je as z
};