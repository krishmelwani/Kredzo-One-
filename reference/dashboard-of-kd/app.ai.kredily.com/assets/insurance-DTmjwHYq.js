import {
    i as e
} from "./chunk-aKtaBQYM.js";
import {
    t
} from "./react-DxZHKUKd.js";
import {
    r as n
} from "./route-ohC5rtM0.js";
import {
    t as r
} from "./jsx-runtime-BqYSgJeI.js";
import {
    n as i
} from "./useNavigate-BdPvFcYt.js";
import {
    p as a,
    t as o
} from "./useQuery-DNYBQ5CA.js";
import {
    t as s
} from "./useMutation-BkznPyBG.js";
import {
    f as c,
    h as l,
    t as u,
    v as d
} from "./useAuth-DkEkuI-s.js";
import {
    n as f
} from "./OrgLocaleProvider-DNA7X0rP.js";
import {
    n as p
} from "./Toast-3fL0CG5X.js";
import {
    i as m
} from "./ui-DNbO7hJK.js";
import {
    n as h
} from "./flags-cTElMGO7.js";
import {
    t as g
} from "./Modal-C3p2NS52.js";
import {
    _,
    a as v,
    d as y,
    f as b,
    g as x,
    h as S,
    m as C,
    o as w,
    r as T,
    s as E
} from "./schemas-0EXweDvc.js";
var D = e(t(), 1),
    O = w(x([S(), y()])).optional(),
    k = x([S(), y()]).nullable().optional(),
    A = b({
        value: x([S(), y(), E(), C(S(), _())]).nullable().optional(),
        public_view: E().default(!1),
        choices: w(S()).optional(),
        image_url: S().nullable().optional(),
        normal: O,
        normal_value: k,
        c_section: O,
        c_section_value: k,
        icu: O,
        icu_value: k,
        amount: y().nullable().optional(),
        grade_based: C(S(), _()).nullable().optional(),
        url: S().nullable().optional()
    }),
    j = x([S(), y()]).nullish().transform(e => e == null ? `` : String(e)),
    M = x([E(), S(), y()]).nullish().transform(e => e == null ? null : typeof e == `boolean` ? e : typeof e == `number` ? e !== 0 : e.trim() === `` ? null : [`yes`, `true`, `y`, `1`].includes(e.trim().toLowerCase())),
    N = x([y(), S()]).nullish().transform(e => {
        if (e == null || e === ``) return null;
        let t = typeof e == `number` ? e : Number(e);
        return Number.isFinite(t) ? t : null
    }),
    P = b({
        name: j,
        relation: j,
        relationship: j,
        dob: x([S(), y()]).nullish().transform(e => e == null ? null : String(e)),
        is_dependent: M,
        is_dependant: M,
        synced: E().nullish()
    }).transform(e => ({ ...e,
        is_dependent: e.is_dependent ? ? e.is_dependant ? ? !0,
        synced: e.synced ? ? !0
    }));
b({
    module: S().default(`insurance`),
    version: S().default(`v1`),
    ready: E().default(!1),
    insurance_v2_enabled: E().default(!1),
    insurance_ai_enabled: E().default(!1)
});
var F = b({
        policy_details: C(S(), A).default({}),
        start_date: S().nullable().default(null),
        end_date: S().nullable().default(null),
        policy_key_benefits: C(S(), A).default({}),
        additional_benefits: C(S(), v()).default({}),
        grades: w(S()).default([]),
        insurers: w(S()).default([])
    }),
    I = b({
        url: S(),
        parsed_data: C(S(), v()).nullable().default(null)
    }),
    L = b({
        covered: E().default(!1),
        employee_name: S().optional(),
        policy_number: j,
        sum_insured: N,
        dependents: w(P).default([]),
        policy: C(S(), v()).default({}),
        benefits: C(S(), v()).default({}),
        claim_process_url: S().nullable().default(null)
    }),
    R = b({
        employee_uu: S(),
        employee_number: S().default(``),
        name: S().default(``),
        type: S().default(``),
        gender: S().default(``),
        doj: S().nullable().default(null),
        dot: S().nullable().default(null),
        sum_insured: N,
        policy_covered: E().default(!1),
        policy_number: j,
        dependents: w(P).default([]),
        avatar_color: y().optional()
    }),
    z = b({
        file_url: S(),
        file_name: S().default(`insurance_members.xlsx`),
        count: y().default(0)
    }),
    B = b({
        row: y(),
        error: S()
    }),
    V = b({
        mode: T([`applied`, `queued`]),
        rows: y().default(0),
        applied: y().default(0),
        stale: y().default(0),
        failed: w(B).default([]),
        message: S().default(``)
    }),
    H = b({
        results: w(R).default([]),
        count: y().default(0),
        page: y().default(1),
        num_pages: y().default(1)
    }),
    U = b({
        id: S(),
        kind: T([`self`, `dep`]),
        employee: b({
            uu: S(),
            name: S().default(``),
            number: S().default(``)
        }),
        member: b({
            name: S().default(``),
            relation: S().default(``),
            dob: S().nullable().default(null)
        }).nullable().default(null),
        reason: S().default(``),
        source: S().default(``),
        dob: S().nullable().default(null),
        gender: S().nullable().default(null),
        sum_insured: y().nullable().default(null),
        effective_date: S().default(``),
        avatar_color: y().optional()
    }),
    ee = b({
        E: y().default(0),
        S: y().default(0),
        C: y().default(0),
        P: y().default(0)
    }),
    te = b({
        mode: T([`baseline`, `delta`]),
        watermark: S().nullable().default(null),
        additions: w(U).default([]),
        deletions: w(U).default([]),
        counts: b({
            add: ee.default({
                E: 0,
                S: 0,
                C: 0,
                P: 0
            }),
            delete: ee.default({
                E: 0,
                S: 0,
                C: 0,
                P: 0
            }),
            lives_after: y().default(0)
        })
    }),
    ne = b({
        file_url: S(),
        file_name: S().default(``),
        count: y().default(0)
    }),
    re = b({
        synced: w(S()).default([]),
        skipped: w(S()).default([]),
        remaining: y().default(0),
        watermark: S().default(``)
    }),
    ie = b({
        name: S().default(``),
        employee_number: S().default(``),
        employee_name: S().default(``),
        relation: S().default(``),
        sum_insured: y().nullable().default(null),
        since: S().nullable().optional(),
        flag: S().nullable().optional(),
        dob: S().nullable().optional(),
        gender: S().nullable().optional(),
        avatar_color: y().optional()
    }),
    ae = b({
        employee_number: S().default(``),
        employee_name: S().default(``),
        member: S().default(``),
        field: S().default(``),
        system: S().default(``),
        insurer: S().default(``),
        avatar_color: y().optional()
    }),
    oe = b({
        statement_name: S().default(``),
        matched: y().default(0),
        missing_in_insurer: w(ie).default([]),
        missing_in_system: w(ie).default([]),
        mismatched: w(ae).default([])
    }),
    W = `/kapi/v1/insurance`;

function se() {
    let e = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/);
    return e ? decodeURIComponent(e[1]) : ``
}
var ce = class extends Error {
    status;
    body;
    constructor(e, t, n) {
        super(e), this.name = `InsuranceApiError`, this.status = t, this.body = n
    }
};
async function G(e, t) {
    let n = await fetch(`${W}${e}`, {
            credentials: `include`,
            headers: {
                Accept: `application/json`
            }
        }),
        r = await n.json().catch(() => ({}));
    if (!n.ok) throw new ce(r ? .error ? .message || `GET ${e} → ${n.status}`, n.status, r);
    return t.parse(r.data)
}
async function K(e, t, n) {
    let r = await fetch(`${W}${e}`, {
            method: `POST`,
            credentials: `include`,
            headers: {
                "X-CSRFToken": se(),
                Accept: `application/json`
            },
            body: t
        }),
        i = await r.json().catch(() => ({}));
    if (!r.ok) throw new ce(i ? .error ? .message || i ? .message || `POST ${e} → ${r.status}`, r.status, i);
    return n ? n.parse(i.data) : i.data ? ? i
}
async function le(e, t, n, r) {
    let i = await fetch(`${W}${t}`, {
            method: e,
            credentials: `include`,
            headers: {
                "Content-Type": `application/json`,
                "X-CSRFToken": se(),
                Accept: `application/json`
            },
            body: n == null ? void 0 : JSON.stringify(n)
        }),
        a = await i.json().catch(() => ({}));
    if (!i.ok) throw new ce(a ? .error ? .message || `${e} ${t} → ${i.status}`, i.status, a);
    return r ? r.parse(a.data) : a.data
}

function ue() {
    return o({
        queryKey: [`insurance`, `policy`],
        queryFn: () => G(`/policy/`, F),
        staleTime: 6e4
    })
}

function de() {
    let e = a();
    return s({
        mutationFn: e => le(`POST`, `/policy/`, e),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [`insurance`]
            })
        }
    })
}

function fe() {
    let e = a();
    return s({
        mutationFn: ({
            file: e,
            type: t
        }) => {
            let n = new FormData;
            return n.append(`file`, e), n.append(`type`, t), K(`/policy/upload-doc/`, n, I)
        },
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [`insurance`, `policy`]
            })
        }
    })
}

function q(e, t = c) {
    return e ? l(e, t) || e : `—`
}

function J(e, t = c) {
    return e == null || Number.isNaN(e) ? `—` : d(e, t, 0)
}
var pe = {
    ESC: `Employee + Spouse + Children`,
    ESCP: `Employee + Spouse + Children + Parents`
};

function me(e) {
    return e ? pe[e] ? ? e : `—`
}

function he(e) {
    if (typeof e != `object` || !e || Array.isArray(e)) return null;
    let t = e;
    if (!(`normal_value` in t)) return null;
    let n = `icu_value` in t,
        r = e => e == null || e === `` ? null : n ? `${e}%` : J(Number(e)),
        i = [],
        a = r(t.normal_value);
    a && i.push(`Normal ${a}`);
    let o = r(n ? t.icu_value : t.c_section_value);
    return o && i.push(`${n?`ICU`:`C-section`} ${o}`), i.length ? i.join(` · `) : `—`
}
var ge = [1e3, 2e3, 3e3, 4e3, 5e3, 6e3, 7e3, 8e3, 9e3, 1e4];

function _e(e) {
    let t = {};
    for (let [n, r] of Object.entries(e)) {
        if (!n.endsWith(` Value`)) continue;
        let i = n.slice(0, -6);
        if (!i || !(i in e) || r != null && typeof r != `number`) continue;
        let a = e[i],
            o = Array.isArray(a) ? a.filter(e => e != null && e !== ``).map(Number).filter(e => Number.isFinite(e)) : [];
        t[n] = {
            catalogKey: i,
            options: o.length ? o : [...ge]
        }
    }
    return t
}

function ve(e, t) {
    return Object.keys(e).find(e => t.test(e))
}
var ye = [
        [`cover_type`, /^cover.?type$/i, `value`],
        [`sum_insured_type`, /sum.?insured.?type/i, `value`],
        [`sum_insured`, /^sum.?insured$/i, `amount`],
        [`maternity_normal`, /^maternity$/i, `normal_value`],
        [`maternity_c_section`, /^maternity$/i, `c_section_value`],
        [`room_rent_normal`, /^room.?rent$/i, `normal_value`],
        [`room_rent_icu`, /^room.?rent$/i, `icu_value`]
    ],
    be = [
        [`pre_existing_diseases`, /pre.?existing/i],
        [`days_waiting_waived`, /waiting.?period/i],
        [`year_exclusion_waived`, /exclusion/i],
        [`hospitalization_cover`, /hospitali[sz]ation/i],
        [`e_consultant`, /e.?consultant/i],
        [`wellness`, /wellness/i],
        [`health_checkup`, /health.?checkup/i]
    ],
    xe = {
        insurer: [`policy_details`, `insurer_name`],
        insurer_name: [`policy_details`, `insurer_name`],
        policy_number: [`policy_details`, `policy_number`],
        start_date: [`policy_details`, `start_date`],
        end_date: [`policy_details`, `end_date`],
        ...Object.fromEntries(ye.map(([e]) => [e, [`key_benefits`, e]])),
        ...Object.fromEntries(be.map(([e]) => [e, [`additional_benefits`, e]])),
        ambulance_charge: [`additional_benefits`, `ambulance_charge`]
    };

function Se(e) {
    let t = {
        policy_details: { ...e.policy_details ? ? {}
        },
        key_benefits: { ...e.key_benefits ? ? {}
        },
        additional_benefits: { ...e.additional_benefits ? ? {}
        }
    };
    t.policy_details.insurer != null && t.policy_details.insurer_name == null && (t.policy_details.insurer_name = t.policy_details.insurer);
    for (let [n, r] of Object.entries(e)) {
        if (n === `policy_details` || n === `key_benefits` || n === `additional_benefits`) continue;
        let e = xe[n];
        e && t[e[0]][e[1]] == null && (t[e[0]][e[1]] = r)
    }
    return t
}

function Ce(e, t) {
    if (!t) return {
        draft: e,
        applied: 0
    };
    let n = 0,
        {
            policy_details: r,
            key_benefits: i,
            additional_benefits: a
        } = Se(t),
        o = { ...e.policy_details
        },
        s = { ...e.policy_key_benefits
        },
        c = { ...e.additional_benefits
        },
        l = e.start_date,
        u = e.end_date;
    for (let [e, t] of [
            [`insurer_name`, /insurer/i],
            [`policy_number`, /policy.?number/i]
        ]) {
        if (r[e] == null) continue;
        let i = ve(o, t);
        i && (o[i] = { ...o[i],
            value: r[e]
        }, n += 1)
    }
    typeof r.start_date == `string` && r.start_date && (l = r.start_date, n += 1), typeof r.end_date == `string` && r.end_date && (u = r.end_date, n += 1);
    for (let [e, t, r] of ye) {
        if (i[e] == null) continue;
        let a = ve(s, t);
        a && (s[a] = { ...s[a],
            [r]: i[e]
        }, n += 1)
    }
    for (let [e, t] of be) {
        if (a[e] == null) continue;
        let r = ve(c, t);
        r && (c[r] = a[e], n += 1)
    }
    if (a.ambulance_charge != null) {
        let e = _e(c),
            t = Object.keys(e).find(e => /ambulance/i.test(e));
        t && (c[t] = a.ambulance_charge, n += 1)
    }
    return {
        draft: { ...e,
            start_date: l,
            end_date: u,
            policy_details: o,
            policy_key_benefits: s,
            additional_benefits: c
        },
        applied: n
    }
}

function we() {
    return o({
        queryKey: [`insurance`, `my-insurance`],
        queryFn: () => G(`/my-insurance/`, L),
        staleTime: 6e4
    })
}

function Te() {
    return s({
        mutationFn: ({
            file: e
        }) => {
            let t = new FormData;
            return t.append(`file`, e), K(`/reconcile/`, t, oe)
        }
    })
}
var Y = r(),
    Ee = {
        insurer: `Insurer`,
        policy_number: `Policy Number`,
        policyNo: `Policy Number`,
        validity: `Policy Validity`,
        valid_till: `Policy Validity`,
        cover_type: `Cover Type`,
        coverType: `Cover Type`,
        sum_insured: `Sum Insured`,
        room_rent: `Room Rent`,
        maternity: `Maternity`
    },
    De = {
        preExisting: `Pre-Existing Diseases`,
        pre_existing: `Pre-Existing Diseases`,
        waiting30: `30-Day Waiting Waived`,
        excl: `1 & 2 Yr Exclusions Waived`,
        prePost: `Pre & Post Hospitalization`,
        econsult: `E-Consultant`,
        wellness: `Wellness`,
        healthCheck: `Health Checkup`,
        health_check: `Health Checkup`
    };

function Oe(e) {
    return e.replace(/[_-]/g, ` `).replace(/([a-z])([A-Z])/g, `$1 $2`).replace(/\b\w/g, e => e.toUpperCase())
}

function ke(e, t, n) {
    if (t == null || t === ``) return `—`;
    let r = he(t);
    if (r != null) return r;
    if (typeof t == `object` && !Array.isArray(t)) {
        let r = t,
            i = r.amount ? ? r.value;
        return i == null || i === `` || typeof i == `number` && i < 0 ? `—` : ke(e, i, n)
    }
    return /sum|amount/i.test(e) && typeof t == `number` ? J(t, n) : /cover.?type/i.test(e) && typeof t == `string` ? me(t) : String(t)
}
var Ae = {
    spouse: `💑`,
    child: `🧒`,
    son: `🧒`,
    daughter: `🧒`,
    parent: `👴`,
    father: `👴`,
    mother: `👵`
};

function je(e) {
    return Ae[(e || ``).toLowerCase()] ? ? `👤`
}

function Me({
    data: e,
    name: t,
    preview: n = !1
}) {
    let {
        locale: r
    } = f(), a = i(), o = t || e.employee_name || `My`, s = typeof e.policy.insurer == `string` ? e.policy.insurer : ``, c = e.policy.valid_till ? ? e.policy.validity, l = Object.entries(e.policy).filter(([e, t]) => t != null && t !== `` && !/_document$/.test(e));
    if (!e.covered && l.length === 0 && e.dependents.length === 0) return (0, Y.jsxs)(`div`, {
        className: `ins-empty`,
        children: [(0, Y.jsx)(`div`, {
            className: `ic`,
            children: `🛡️`
        }), (0, Y.jsx)(`h3`, {
            children: `No active insurance`
        }), (0, Y.jsx)(`p`, {
            style: {
                fontSize: 12.5,
                color: `var(--ink-muted)`
            },
            children: `You are not currently enrolled in a company group health policy. Reach out to HR for details.`
        })]
    });
    let u = _e(e.benefits),
        d = new Set(Object.values(u).map(e => e.catalogKey)),
        p = Object.entries(e.benefits).filter(([e]) => !d.has(e));
    return (0, Y.jsxs)(Y.Fragment, {
        children: [(0, Y.jsxs)(`div`, {
            className: `ins-emp-hero`,
            children: [(0, Y.jsx)(`div`, {
                className: `ins-emp-badge`,
                children: `🛡️`
            }), (0, Y.jsxs)(`div`, {
                children: [(0, Y.jsxs)(`h3`, {
                    children: [o, ` · Group Health Cover`]
                }), (0, Y.jsxs)(`p`, {
                    children: [s || `Your employer group policy`, c ? ` · Valid till ${c}` : ``]
                })]
            }), e.sum_insured != null && (0, Y.jsxs)(`div`, {
                className: `r`,
                children: [(0, Y.jsx)(`div`, {
                    className: `big`,
                    children: J(e.sum_insured, r)
                }), (0, Y.jsx)(`div`, {
                    className: `lbl`,
                    children: `Your sum insured`
                })]
            })]
        }), (0, Y.jsxs)(`div`, {
            className: `ins-card`,
            children: [(0, Y.jsx)(`div`, {
                className: `ins-card-hd`,
                children: (0, Y.jsx)(`h3`, {
                    children: `Policy Key Details`
                })
            }), (0, Y.jsx)(`div`, {
                className: `ins-kv`,
                children: l.map(([e, t]) => (0, Y.jsxs)(`div`, {
                    children: [(0, Y.jsx)(`div`, {
                        className: `k`,
                        children: Ee[e] ? ? Oe(e)
                    }), (0, Y.jsx)(`div`, {
                        className: `v`,
                        children: ke(e, t, r)
                    })]
                }, e))
            })]
        }), (0, Y.jsxs)(`div`, {
            className: `ins-card`,
            children: [(0, Y.jsxs)(`div`, {
                className: `ins-card-hd`,
                children: [(0, Y.jsx)(`h3`, {
                    children: `Insured Dependents`
                }), (0, Y.jsxs)(`span`, {
                    className: `sub`,
                    children: [e.dependents.length, ` covered`]
                })]
            }), e.dependents.length ? e.dependents.map((t, n) => (0, Y.jsxs)(`div`, {
                className: `ins-dep`,
                children: [(0, Y.jsx)(`div`, {
                    className: `ins-dep-av`,
                    children: je(t.relation)
                }), (0, Y.jsxs)(`div`, {
                    style: {
                        flex: 1
                    },
                    children: [(0, Y.jsx)(`div`, {
                        style: {
                            fontWeight: 700,
                            fontSize: 13
                        },
                        children: t.name
                    }), (0, Y.jsx)(`div`, {
                        style: {
                            fontSize: 11.5,
                            color: `var(--ink-muted)`
                        },
                        children: t.relation
                    })]
                }), e.sum_insured != null && (0, Y.jsx)(`div`, {
                    style: {
                        fontWeight: 700,
                        fontSize: 13
                    },
                    children: J(e.sum_insured, r)
                })]
            }, `${t.name}-${n}`)) : (0, Y.jsx)(`div`, {
                style: {
                    color: `var(--ink-muted)`,
                    fontSize: 12.5
                },
                children: `No dependents added.`
            }), !n && (0, Y.jsxs)(`div`, {
                style: {
                    marginTop: 12
                },
                children: [(0, Y.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    onClick: () => a({
                        to: `/my-profile/$tab`,
                        params: {
                            tab: `family`
                        }
                    }),
                    children: `+ Add Dependent`
                }), (0, Y.jsx)(`div`, {
                    className: `ins-fhint`,
                    style: {
                        marginTop: 6
                    },
                    children: `Dependents come from your family details — add one there and it is picked up for the next insurer endorsement.`
                })]
            })]
        }), (0, Y.jsxs)(`div`, {
            className: `ins-card`,
            children: [(0, Y.jsx)(`div`, {
                className: `ins-card-hd`,
                children: (0, Y.jsx)(`h3`, {
                    children: `Benefits & Waivers`
                })
            }), (0, Y.jsx)(`div`, {
                style: {
                    display: `flex`,
                    flexWrap: `wrap`,
                    gap: 8
                },
                children: p.map(([e, t]) => typeof t == `boolean` ? (0, Y.jsxs)(`span`, {
                    className: `chip ${t?`cp`:`ci`}`,
                    children: [t ? `✓` : `✕`, ` `, De[e] ? ? Oe(e)]
                }, e) : /ambulance/i.test(e) && t ? (0, Y.jsxs)(`span`, {
                    className: `chip ci`,
                    children: [`🚑 Ambulance `, J(t, r)]
                }, e) : null)
            })]
        }), (0, Y.jsxs)(`div`, {
            className: `ins-card`,
            style: {
                background: `linear-gradient(135deg,rgba(91,91,255,.06),rgba(138,77,255,.04))`
            },
            children: [(0, Y.jsx)(`div`, {
                className: `ins-card-hd`,
                children: (0, Y.jsx)(`h3`, {
                    children: `Need to claim?`
                })
            }), (0, Y.jsx)(`p`, {
                style: {
                    fontSize: 12.5,
                    color: `var(--ink-muted)`
                },
                children: e.claim_process_url ? `Download the claim process guide or reach out to HR for cashless hospitalization support.` : `Reach out to HR for cashless hospitalization support.`
            }), e.claim_process_url && (0, Y.jsx)(`div`, {
                style: {
                    marginTop: 12,
                    display: `flex`,
                    gap: 10,
                    flexWrap: `wrap`
                },
                children: (0, Y.jsx)(`a`, {
                    className: `btn bs bsm`,
                    href: e.claim_process_url,
                    target: `_blank`,
                    rel: `noreferrer`,
                    children: `⬇ Claim process`
                })
            })]
        })]
    })
}

function Ne() {
    let {
        user: e
    } = u(), {
        data: t,
        isLoading: n,
        isError: r
    } = we();
    return (0, Y.jsxs)(`div`, {
        className: `role-panel active`,
        id: `ins-employee`,
        children: [(0, Y.jsx)(`div`, {
            className: `ins-hdr`,
            children: (0, Y.jsxs)(`div`, {
                className: `ins-title`,
                children: [(0, Y.jsx)(`h2`, {
                    children: `My Insurance`
                }), (0, Y.jsx)(`span`, {
                    className: `ins-pill`,
                    children: `Group Health`
                }), (0, Y.jsx)(`p`, {
                    children: `Your company-provided group health cover and insured dependents.`
                })]
            })
        }), (0, Y.jsxs)(`div`, {
            className: `ins-body`,
            children: [n && (0, Y.jsx)(`div`, {
                style: {
                    color: `var(--ink-muted)`,
                    fontSize: 13,
                    padding: 24
                },
                children: `Loading your insurance…`
            }), r && (0, Y.jsxs)(`div`, {
                className: `ins-empty`,
                children: [(0, Y.jsx)(`div`, {
                    className: `ic`,
                    children: `🛡️`
                }), (0, Y.jsx)(`h3`, {
                    children: `No active insurance`
                }), (0, Y.jsx)(`p`, {
                    style: {
                        fontSize: 12.5,
                        color: `var(--ink-muted)`
                    },
                    children: `We could not load your policy. Reach out to HR for details.`
                })]
            }), t && (0, Y.jsx)(Me, {
                data: t,
                name: e ? .name
            })]
        })]
    })
}

function X({
    icon: e = `📄`,
    label: t,
    hint: n,
    accept: r,
    style: i,
    onFile: a
}) {
    return (0, Y.jsxs)(`label`, {
        className: `ins-dz`,
        style: i,
        onDragOver: e => {
            e.preventDefault(), e.currentTarget.classList.add(`drag`)
        },
        onDragLeave: e => e.currentTarget.classList.remove(`drag`),
        onDrop: e => {
            e.preventDefault(), e.currentTarget.classList.remove(`drag`);
            let t = e.dataTransfer.files ? .[0];
            t && a(t)
        },
        children: [(0, Y.jsx)(`div`, {
            className: `ins-dz-ic`,
            children: e
        }), (0, Y.jsx)(`b`, {
            children: t
        }), (0, Y.jsxs)(`span`, {
            className: `hint`,
            children: [`or `, (0, Y.jsx)(`span`, {
                className: `br`,
                children: `click to browse`
            })]
        }), (0, Y.jsx)(`span`, {
            className: `hint`,
            children: n
        }), (0, Y.jsx)(`input`, {
            type: `file`,
            hidden: !0,
            accept: r,
            onChange: e => {
                let t = e.target.files ? .[0];
                t && a(t), e.currentTarget.value = ``
            }
        })]
    })
}
var Pe = [`Policy Details`, `Key Benefits`, `Additional Benefits`];

function Fe(e) {
    let t = e;
    if (!t ? .status || t.status < 400 || t.status >= 500) return;
    let n = t.message ? .trim();
    return n && !/^(POST|GET|PATCH|PUT|DELETE)\s/.test(n) ? n : void 0
}
var Ie = {
        insurer: `Insurer Name`,
        policy_number: `Policy Number`,
        cover_type: `Cover Type`,
        sum_insured_type: `Sum Insured Type`,
        sum_insured: `Sum Insured`,
        maternity: `Maternity`,
        room_rent: `Room Rent`
    },
    Le = {
        cover_type: `Who is covered under the plan (Employee, Spouse, Children, Parents).`,
        sum_insured_type: `Flat (same for all) or graded (varies by factors).`,
        sum_insured: `Maximum amount the insurer will pay for covered expenses.`,
        maternity: `Cover limit for normal delivery and C-section.`,
        room_rent: `Hospital room category — Normal (standard room) and ICU.`
    },
    Re = {
        preExisting: `Pre-Existing Diseases Covered`,
        waiting30: `30 Days Waiting Period Waived Off`,
        excl: `1 Year & 2 Year Exclusions Waived Off`,
        prePost: `Pre & Post Hospitalization (30 & 60 Days) Covered`,
        econsult: `E-Consultant`,
        wellness: `Wellness`,
        healthCheck: `Health Checkup`
    };

function Z(e) {
    return e.replace(/[_-]/g, ` `).replace(/([a-z])([A-Z])/g, `$1 $2`).replace(/\b\w/g, e => e.toUpperCase())
}
var ze = {
        maternity: {
            fmt: (e, t) => J(Number(e), t),
            parts: [{
                options: `normal`,
                value: `normal_value`,
                label: `Normal delivery`
            }, {
                options: `c_section`,
                value: `c_section_value`,
                label: `C-section`
            }]
        },
        room_rent: {
            fmt: e => `${e}%`,
            parts: [{
                options: `normal`,
                value: `normal_value`,
                label: `Normal room`
            }, {
                options: `icu`,
                value: `icu_value`,
                label: `ICU`
            }]
        }
    },
    Be = new Set([`grade_amounts`, `policy_document`]);

function Ve({
    on: e,
    onToggle: t,
    label: n = `Show to Employee`
}) {
    return (0, Y.jsxs)(`span`, {
        className: `ins-showemp`,
        children: [(0, Y.jsx)(`span`, {
            children: n
        }), (0, Y.jsx)(`span`, {
            className: `ins-sw ${e?`on`:``}`,
            onClick: t,
            role: `switch`,
            "aria-checked": e
        })]
    })
}

function He(e) {
    return /date|validity/i.test(e)
}

function Ue(e) {
    try {
        let t = new URL(e, window.location.origin).pathname;
        return decodeURIComponent(t.split(`/`).pop() || `Document`)
    } catch {
        return `Document`
    }
}

function We(e) {
    let t = {};
    for (let [n, r] of Object.entries(e.policy_details)) r.public_view && r.value != null && r.value !== `` && (t[n] = r.value);
    t.valid_till = `${e.start_date??`—`} – ${e.end_date??`—`}`;
    let n = null;
    for (let [r, i] of Object.entries(e.policy_key_benefits)) {
        if (!i.public_view) continue;
        if (`normal_value` in i || `icu_value` in i || `c_section_value` in i) {
            t[r] = i;
            continue
        }
        let e = i.amount != null && i.amount >= 0 ? i.amount : null,
            a = i.value != null && i.value !== `` ? i.value : e;
        a == null || a === `` || (t[r] = /cover.?type/i.test(r) && typeof a == `string` ? me(a) : a, /sum.?insured$/i.test(r) && typeof a == `number` && (n = a))
    }
    return {
        covered: !0,
        policy_number: String(e.policy_details.policy_number ? .value ? ? ``),
        sum_insured: n,
        dependents: [],
        policy: t,
        benefits: e.additional_benefits,
        claim_process_url: null
    }
}

function Ge() {
    let {
        locale: e
    } = f(), {
        data: t,
        isLoading: n,
        isError: r,
        error: i
    } = ue(), a = de(), o = fe(), {
        toast: s
    } = p(), c = h(`insurance.ai`), [l, u] = (0, D.useState)(null), [d, m] = (0, D.useState)(1), [_, v] = (0, D.useState)(!1), [y, b] = (0, D.useState)(!1), [x, S] = (0, D.useState)({}), C = (0, D.useRef)(null), w = (0, D.useRef)(null);
    if ((0, D.useEffect)(() => {
            if (t && l === null) {
                u(t);
                let e = t.policy_key_benefits.grade_amounts ? .value ? ? {};
                e && typeof e == `object` && S(e)
            }
        }, [t, l]), r) {
        let e = i ? .status === 403;
        return (0, Y.jsxs)(`div`, {
            className: `ins-empty`,
            children: [(0, Y.jsx)(`div`, {
                className: `ic`,
                children: `🔒`
            }), (0, Y.jsx)(`h3`, {
                children: e ? `Admin access required` : `Could not load the policy`
            }), (0, Y.jsx)(`p`, {
                style: {
                    color: `var(--ink-muted)`,
                    fontSize: 13
                },
                children: e ? `Your role does not have access to insurance administration. Please contact your HR admin.` : `Something went wrong loading the group policy. Please try again.`
            })]
        })
    }
    if (n || !l) return (0, Y.jsx)(`div`, {
        style: {
            color: `var(--ink-muted)`,
            fontSize: 13,
            padding: 24
        },
        children: `Loading policy…`
    });
    let T = (e, t, n) => u(r => r && { ...r,
            [e]: { ...r[e],
                [t]: { ...r[e][t],
                    value: n
                }
            }
        }),
        E = (e, t, n, r) => u(i => i && { ...i,
            [e]: { ...i[e],
                [t]: { ...i[e][t],
                    [n]: r
                }
            }
        }),
        O = (e, t, n) => u(r => r && { ...r,
            [e]: { ...r[e],
                [t]: { ...r[e][t],
                    amount: n,
                    value: null
                }
            }
        }),
        k = (e, t) => u(n => n && { ...n,
            [e]: { ...n[e],
                [t]: { ...n[e][t],
                    public_view: !n[e][t].public_view
                }
            }
        }),
        A = (e, t) => u(n => n && { ...n,
            additional_benefits: { ...n.additional_benefits,
                [e]: t
            }
        });

    function j(t, n, r) {
        let i = ze[n];
        if (i) return i.parts.map(({
            options: a,
            value: o,
            label: s
        }) => {
            let c = r[a] ? ? [],
                l = r[o];
            return (0, Y.jsxs)(`select`, {
                className: `ins-sel`,
                "aria-label": `${Ie[n]??Z(n)} — ${s}`,
                value: l == null ? `` : String(l),
                onChange: e => E(t, n, o, e.target.value === `` ? null : Number(e.target.value)),
                children: [(0, Y.jsx)(`option`, {
                    value: ``,
                    children: `Not set`
                }), c.map(t => (0, Y.jsx)(`option`, {
                    value: String(t),
                    children: i.fmt(t, e)
                }, String(t)))]
            }, o)
        });
        if (`amount` in r) {
            let e = (r.amount != null && r.amount >= 0 ? r.amount : null) ? ? (typeof r.value == `number` && r.value >= 0 ? r.value : null);
            return (0, Y.jsx)(`input`, {
                className: `ins-in`,
                type: `number`,
                min: 0,
                value: e == null ? `` : String(e),
                onChange: e => O(t, n, e.target.value === `` ? null : Number(e.target.value))
            })
        }
        return r.choices && r.choices.length ? (0, Y.jsx)(`select`, {
            className: `ins-sel`,
            value: String(r.value ? ? ``),
            onChange: e => T(t, n, e.target.value),
            children: r.choices.map(e => (0, Y.jsx)(`option`, {
                value: e,
                children: e
            }, e))
        }) : typeof r.value == `number` ? (0, Y.jsx)(`input`, {
            className: `ins-in`,
            type: `number`,
            value: r.value ? ? 0,
            onChange: e => T(t, n, Number(e.target.value))
        }) : (0, Y.jsx)(`input`, {
            className: `ins-in`,
            type: He(n) ? `date` : `text`,
            value: String(r.value ? ? ``),
            onChange: e => T(t, n, e.target.value)
        })
    }

    function M(e) {
        return Object.entries(l[e]).filter(([e]) => !Be.has(e)).map(([t, n]) => (0, Y.jsxs)(`div`, {
            className: `ins-frow`,
            children: [(0, Y.jsxs)(`div`, {
                children: [(0, Y.jsx)(`div`, {
                    className: `ins-flabel`,
                    children: Ie[t] ? ? Z(t)
                }), Le[t] && (0, Y.jsx)(`div`, {
                    className: `ins-fhint`,
                    children: Le[t]
                }), (0, Y.jsx)(`div`, {
                    className: `ins-fctl`,
                    children: j(e, t, n)
                })]
            }), (0, Y.jsx)(`div`, {
                children: (0, Y.jsx)(Ve, {
                    on: !!n.public_view,
                    onToggle: () => k(e, t)
                })
            })]
        }, t))
    }
    let N = _e(l.additional_benefits),
        P = new Set(Object.values(N).map(e => e.catalogKey)),
        F = Object.keys(l.policy_key_benefits).find(e => /sum.?insured.?type/i.test(e)),
        I = (F ? l.policy_key_benefits[F] ? .value : void 0) === `Grade Based`,
        L = !!l.start_date && !!l.end_date && l.end_date < l.start_date;

    function R(e, t) {
        o.mutate({
            file: e,
            type: t
        }, {
            onSuccess: e => {
                let n = 0;
                u(r => {
                    if (!r) return r;
                    if (t === `claim`) {
                        let t = Object.keys(r.additional_benefits).find(e => /claim/i.test(e)) ? ? `Claim Process`;
                        return { ...r,
                            additional_benefits: { ...r.additional_benefits,
                                [t]: e.url
                            }
                        }
                    }
                    let i = Ce({ ...r,
                        policy_details: { ...r.policy_details,
                            policy_document: { ...r.policy_details.policy_document ? ? {
                                    public_view: !1
                                },
                                url : e.url
                            }
                        }
                    }, e.parsed_data);
                    return n = i.applied, i.draft
                }), s({
                    variant: `success`,
                    title: `Document uploaded`,
                    description: n > 0 ? `${n} field${n===1?``:`s`} auto-filled — review & Save` : `Uploaded to policy store — no details could be extracted, please fill them in`
                }), b(!1)
            },
            onError: () => s({
                variant: `error`,
                title: `Upload failed`,
                description: `Could not upload the document.`
            })
        })
    }

    function z() {
        if (L) {
            m(1), s({
                variant: `error`,
                title: `Check the policy validity`,
                description: `The end date must be on or after the start date.`
            });
            return
        }
        a.mutate({
            start_date: l.start_date,
            end_date: l.end_date,
            policy_details: l.policy_details,
            policy_key_benefits: I ? { ...l.policy_key_benefits,
                grade_amounts: {
                    value: x,
                    public_view: !1
                }
            } : l.policy_key_benefits,
            additional_benefits: l.additional_benefits
        }, {
            onSuccess: () => s({
                variant: `success`,
                title: `Group policy saved`
            }),
            onError: e => s({
                variant: `error`,
                title: `Save failed`,
                description: Fe(e) ? ? `Could not update the policy.`
            })
        })
    }
    return (0, Y.jsxs)(`div`, {
        className: `screen active`,
        id: `ins-admin-details`,
        children: [c ? (0, Y.jsx)(`div`, {
            id: `ins-dz-wrap`,
            children: (0, Y.jsxs)(`div`, {
                className: `ins-dz`,
                style: {
                    marginBottom: 16
                },
                onClick: () => b(!0),
                children: [(0, Y.jsx)(`div`, {
                    className: `ins-dz-ic`,
                    children: `📄`
                }), (0, Y.jsx)(`b`, {
                    children: `Click to upload policy document`
                }), (0, Y.jsxs)(`span`, {
                    className: `hint`,
                    children: [(0, Y.jsx)(`span`, {
                        style: {
                            color: `var(--accent)`,
                            fontWeight: 700
                        },
                        children: `✨ AI will auto-fill`
                    }), ` all details across all 3 tabs`]
                }), (0, Y.jsx)(`span`, {
                    className: `hint`,
                    children: `PDF or JPEG · Max 5MB`
                })]
            })
        }) : (0, Y.jsxs)(`div`, {
            style: {
                marginBottom: 16
            },
            children: [(0, Y.jsx)(`input`, {
                ref: C,
                type: `file`,
                hidden: !0,
                accept: `.pdf,.jpg,.jpeg,.png`,
                onChange: e => {
                    let t = e.target.files ? .[0];
                    t && R(t, `policy`), e.target.value = ``
                }
            }), (0, Y.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: () => C.current ? .click(),
                disabled: o.isPending,
                children: `⬆ Upload policy document`
            })]
        }), (0, Y.jsx)(`div`, {
            className: `ins-steps`,
            id: `ins-steps`,
            children: Pe.map((e, t) => (0, Y.jsxs)(`button`, {
                type: `button`,
                className: `ins-step${d===t+1?` active`:``}`,
                onClick: () => {
                    m(t + 1), v(!1)
                },
                children: [(0, Y.jsx)(`span`, {
                    className: `ins-step-num`,
                    children: t + 1
                }), (0, Y.jsxs)(`span`, {
                    children: [e, (0, Y.jsx)(`small`, {
                        children: [`Insurer, number, validity`, `Cover, sum insured, room rent`, `Waivers, wellness, claim`][t]
                    })]
                })]
            }, e))
        }), (0, Y.jsxs)(`div`, {
            className: `ins-card`,
            children: [(0, Y.jsxs)(`div`, {
                className: `ins-card-hd`,
                children: [(0, Y.jsx)(`h3`, {
                    id: `ins-step-title`,
                    children: _ ? `What the employee sees` : Pe[d - 1]
                }), (0, Y.jsx)(`div`, {
                    className: `r`,
                    children: (0, Y.jsxs)(`label`, {
                        className: `ins-prev`,
                        children: [(0, Y.jsx)(`span`, {
                            children: `Employee preview`
                        }), (0, Y.jsx)(`span`, {
                            className: `ins-sw ${_?`on`:``}`,
                            onClick: () => v(e => !e),
                            role: `switch`,
                            "aria-checked": _
                        })]
                    })
                })]
            }), _ ? (0, Y.jsx)(`div`, {
                id: `ins-preview`,
                children: (0, Y.jsx)(Me, {
                    data: We(l),
                    name: `Employee`,
                    preview: !0
                })
            }) : (0, Y.jsxs)(`div`, {
                id: `ins-editor`,
                children: [d === 1 && (0, Y.jsxs)(Y.Fragment, {
                    children: [M(`policy_details`), (0, Y.jsxs)(`div`, {
                        className: `ins-frow`,
                        children: [(0, Y.jsxs)(`div`, {
                            children: [(0, Y.jsx)(`div`, {
                                className: `ins-flabel`,
                                children: `Policy Validity`
                            }), (0, Y.jsx)(`div`, {
                                className: `ins-fhint`,
                                children: `Start and end date of the group policy period.`
                            }), (0, Y.jsxs)(`div`, {
                                className: `ins-fctl`,
                                children: [(0, Y.jsx)(`input`, {
                                    className: `ins-in`,
                                    type: `date`,
                                    max: l.end_date || void 0,
                                    value: l.start_date ? ? ``,
                                    onChange: e => u(t => t && { ...t,
                                        start_date: e.target.value
                                    })
                                }), (0, Y.jsx)(`span`, {
                                    style: {
                                        color: `var(--ink-muted)`
                                    },
                                    children: `→`
                                }), (0, Y.jsx)(`input`, {
                                    className: `ins-in`,
                                    type: `date`,
                                    min: l.start_date || void 0,
                                    value: l.end_date ? ? ``,
                                    onChange: e => u(t => t && { ...t,
                                        end_date: e.target.value
                                    })
                                })]
                            }), L && (0, Y.jsx)(`div`, {
                                className: `ins-fhint`,
                                role: `alert`,
                                style: {
                                    color: `var(--danger, #c0392b)`,
                                    fontWeight: 600
                                },
                                children: `End date is before the start date.`
                            })]
                        }), (0, Y.jsx)(`div`, {})]
                    })]
                }), d === 2 && (0, Y.jsxs)(Y.Fragment, {
                    children: [M(`policy_key_benefits`), I && (0, Y.jsxs)(`div`, {
                        style: {
                            marginTop: 8
                        },
                        children: [(0, Y.jsx)(`div`, {
                            className: `ins-flabel`,
                            style: {
                                marginBottom: 8
                            },
                            children: `Sum Insured by Grade`
                        }), l.grades.length === 0 && (0, Y.jsx)(`div`, {
                            className: `ins-fhint`,
                            children: `No grades configured for this company.`
                        }), l.grades.map(e => (0, Y.jsxs)(`div`, {
                            className: `ins-frow`,
                            children: [(0, Y.jsx)(`div`, {
                                children: (0, Y.jsx)(`div`, {
                                    className: `ins-flabel`,
                                    children: e
                                })
                            }), (0, Y.jsx)(`div`, {
                                className: `ins-fctl`,
                                style: {
                                    marginTop: 0,
                                    justifyContent: `flex-end`
                                },
                                children: (0, Y.jsx)(`input`, {
                                    className: `ins-in`,
                                    type: `number`,
                                    value: x[e] ? ? 0,
                                    onChange: t => S(n => ({ ...n,
                                        [e]: Number(t.target.value)
                                    }))
                                })
                            })]
                        }, e))]
                    })]
                }), d === 3 && (0, Y.jsxs)(Y.Fragment, {
                    children: [(0, Y.jsx)(`p`, {
                        style: {
                            fontSize: 12,
                            color: `var(--ink-muted)`,
                            margin: `-4px 0 6px`
                        },
                        children: `These benefits are visible to employees by default.`
                    }), Object.entries(l.additional_benefits).map(([t, n]) => {
                        if (P.has(t)) return null;
                        let r = N[t];
                        if (r) {
                            let i = typeof n == `number` ? n : null,
                                a = i != null && !r.options.includes(i) ? [...r.options, i].sort((e, t) => e - t) : r.options;
                            return (0, Y.jsxs)(`div`, {
                                className: `ins-frow`,
                                children: [(0, Y.jsx)(`div`, {
                                    children: (0, Y.jsx)(`div`, {
                                        className: `ins-flabel`,
                                        children: r.catalogKey
                                    })
                                }), (0, Y.jsx)(`div`, {
                                    className: `ins-fctl`,
                                    style: {
                                        marginTop: 0,
                                        justifyContent: `flex-end`
                                    },
                                    children: (0, Y.jsxs)(`select`, {
                                        className: `ins-sel`,
                                        "aria-label": r.catalogKey,
                                        value: i == null ? `` : String(i),
                                        onChange: e => A(t, e.target.value === `` ? null : Number(e.target.value)),
                                        children: [(0, Y.jsx)(`option`, {
                                            value: ``,
                                            children: `Not set`
                                        }), a.map(t => (0, Y.jsx)(`option`, {
                                            value: String(t),
                                            children: J(Number(t), e)
                                        }, t))]
                                    })
                                })]
                            }, t)
                        }
                        if (typeof n == `boolean`) return (0, Y.jsxs)(`div`, {
                            className: `ins-frow`,
                            children: [(0, Y.jsx)(`div`, {
                                children: (0, Y.jsx)(`div`, {
                                    className: `ins-flabel`,
                                    children: Re[t] ? ? Z(t)
                                })
                            }), (0, Y.jsxs)(`div`, {
                                className: `ins-fctl`,
                                style: {
                                    marginTop: 0,
                                    justifyContent: `flex-end`
                                },
                                children: [(0, Y.jsx)(`span`, {
                                    className: `ins-sw ${n?`on`:``}`,
                                    onClick: () => A(t, !n),
                                    role: `switch`,
                                    "aria-checked": n
                                }), (0, Y.jsx)(`span`, {
                                    className: `ins-sw-lbl`,
                                    children: n ? `Yes` : `No`
                                })]
                            })]
                        }, t);
                        if (/claim/i.test(t)) {
                            let e = typeof n == `string` ? n : ``,
                                r = l.policy_details.policy_document;
                            return (0, Y.jsxs)(`div`, {
                                className: `ins-frow`,
                                children: [(0, Y.jsxs)(`div`, {
                                    children: [(0, Y.jsx)(`div`, {
                                        className: `ins-flabel`,
                                        children: `Claim Process`
                                    }), (0, Y.jsx)(`div`, {
                                        className: `ins-fhint`,
                                        children: `Upload the insurer's claim process guide (PDF).`
                                    })]
                                }), (0, Y.jsxs)(`div`, {
                                    className: `ins-fctl`,
                                    style: {
                                        marginTop: 0,
                                        justifyContent: `flex-end`
                                    },
                                    children: [(0, Y.jsx)(`input`, {
                                        ref: w,
                                        type: `file`,
                                        hidden: !0,
                                        accept: `.pdf`,
                                        onChange: e => {
                                            let t = e.target.files ? .[0];
                                            t && R(t, `claim`), e.target.value = ``
                                        }
                                    }), e ? (0, Y.jsxs)(Y.Fragment, {
                                        children: [(0, Y.jsxs)(`a`, {
                                            href: e,
                                            target: `_blank`,
                                            rel: `noopener noreferrer`,
                                            style: {
                                                color: `var(--accent)`,
                                                fontWeight: 700,
                                                fontSize: 12.5,
                                                textDecoration: `none`
                                            },
                                            children: [`✓ `, Ue(e)]
                                        }), r && (0, Y.jsx)(Ve, {
                                            on: !!r.public_view,
                                            onToggle: () => k(`policy_details`, `policy_document`)
                                        }), (0, Y.jsx)(`button`, {
                                            type: `button`,
                                            className: `btn bs bsm`,
                                            onClick: () => w.current ? .click(),
                                            disabled: o.isPending,
                                            children: `⬆ Replace`
                                        }), (0, Y.jsx)(`button`, {
                                            type: `button`,
                                            className: `btn bs bsm`,
                                            onClick: () => A(t, ``),
                                            children: `Remove`
                                        })]
                                    }) : (0, Y.jsx)(`button`, {
                                        type: `button`,
                                        className: `btn bs bsm`,
                                        onClick: () => w.current ? .click(),
                                        disabled: o.isPending,
                                        children: `⬆ Upload`
                                    })]
                                })]
                            }, t)
                        }
                        return typeof n == `number` || n === null ? (0, Y.jsxs)(`div`, {
                            className: `ins-frow`,
                            children: [(0, Y.jsx)(`div`, {
                                children: (0, Y.jsx)(`div`, {
                                    className: `ins-flabel`,
                                    children: Re[t] ? ? Z(t)
                                })
                            }), (0, Y.jsx)(`div`, {
                                className: `ins-fctl`,
                                style: {
                                    marginTop: 0,
                                    justifyContent: `flex-end`
                                },
                                children: (0, Y.jsx)(`input`, {
                                    className: `ins-in`,
                                    type: `number`,
                                    min: 0,
                                    "aria-label": Re[t] ? ? Z(t),
                                    value: n == null ? `` : String(n),
                                    onChange: e => A(t, e.target.value === `` ? null : Number(e.target.value))
                                })
                            })]
                        }, t) : null
                    })]
                })]
            })]
        }), (0, Y.jsxs)(`div`, {
            style: {
                display: `flex`,
                justifyContent: `flex-end`,
                gap: 10
            },
            children: [(0, Y.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: () => {
                    t && u(t), s({
                        variant: `info`,
                        title: `Changes discarded`
                    })
                },
                children: `Cancel`
            }), (0, Y.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                onClick: z,
                disabled: a.isPending,
                children: `Save policy`
            })]
        }), c && (0, Y.jsxs)(g, {
            open: y,
            onOpenChange: b,
            size: `md`,
            icon: `✨`,
            title: `Import policy from document`,
            subtitle: `Kai extracts fields across all three tabs — review before applying.`,
            children: [(0, Y.jsxs)(`div`, {
                className: `ex2cl-body`,
                children: [(0, Y.jsx)(`p`, {
                    style: {
                        fontSize: 12.5,
                        color: `var(--ink-muted)`,
                        marginBottom: 14
                    },
                    children: `Upload the insurer's policy PDF or JPEG. Nothing is saved until you confirm.`
                }), (0, Y.jsx)(X, {
                    icon: `📄`,
                    label: `Drag & drop your policy document`,
                    hint: `PDF or JPEG · Max 5MB`,
                    accept: `.pdf,.jpg,.jpeg,.png`,
                    style: {
                        marginBottom: 14
                    },
                    onFile: e => R(e, `policy`)
                }), o.isPending && (0, Y.jsx)(`div`, {
                    style: {
                        fontSize: 12.5,
                        color: `var(--accent)`,
                        fontWeight: 700
                    },
                    children: `✨ Extracting fields…`
                })]
            }), (0, Y.jsx)(`div`, {
                style: {
                    display: `flex`,
                    justifyContent: `flex-end`,
                    gap: 10
                },
                children: (0, Y.jsx)(`button`, {
                    type: `button`,
                    className: `ex2cl-btn ex2cl-btn-ghost`,
                    onClick: () => b(!1),
                    children: `Cancel`
                })
            })]
        })]
    })
}

function Ke() {
    return o({
        queryKey: [`insurance`, `endorsement`],
        queryFn: () => G(`/endorsement/`, te),
        staleTime: 3e4
    })
}

function qe() {
    return s({
        mutationFn: ({
            ids: e,
            format: t
        }) => le(`POST`, `/endorsement/export/`, {
            ids: e,
            format: t
        }, ne)
    })
}

function Je() {
    let e = a();
    return s({
        mutationFn: ({
            ids: e
        }) => le(`POST`, `/endorsement/sync/`, {
            ids: e
        }, re),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [`insurance`, `endorsement`]
            }), e.invalidateQueries({
                queryKey: [`insurance`, `members`]
            })
        }
    })
}

function Ye({
    tiles: e
}) {
    return (0, Y.jsx)(`div`, {
        className: `ins-kpis`,
        id: `ins-kpis`,
        children: e.map((e, t) => (0, Y.jsxs)(`div`, {
            className: `ins-kpi`,
            children: [(0, Y.jsxs)(`div`, {
                className: `ins-kpi-top`,
                children: [(0, Y.jsx)(`div`, {
                    className: `ins-kpi-ic`,
                    style: e.color ? {
                        color: e.color,
                        background: `${e.color}1f`
                    } : void 0,
                    children: e.icon
                }), (0, Y.jsx)(`div`, {
                    className: `ins-kpi-lbl`,
                    children: e.label
                })]
            }), (0, Y.jsx)(`div`, {
                className: `ins-kpi-val`,
                style: e.color ? {
                    color: e.color
                } : void 0,
                children: e.value
            }), e.sub != null && (0, Y.jsx)(`div`, {
                className: `ins-kpi-sub`,
                children: e.sub
            })]
        }, t))
    })
}

function Xe({
    colSpan: e,
    title: t
}) {
    return (0, Y.jsx)(`tr`, {
        children: (0, Y.jsx)(`td`, {
            colSpan: e,
            children: (0, Y.jsx)(`div`, {
                className: `ins-endempty`,
                children: t
            })
        })
    })
}

function Ze({
    colSpan: e,
    title: t,
    onRetry: n
}) {
    return (0, Y.jsx)(`tr`, {
        children: (0, Y.jsx)(`td`, {
            colSpan: e,
            children: (0, Y.jsxs)(`div`, {
                className: `ins-endempty`,
                children: [t, n ? (0, Y.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bxs`,
                    style: {
                        marginLeft: 10
                    },
                    onClick: n,
                    children: `Retry`
                }) : null]
            })
        })
    })
}

function Qe({
    rows: e = 5,
    cols: t
}) {
    return (0, Y.jsx)(Y.Fragment, {
        children: Array.from({
            length: e
        }).map((e, n) => (0, Y.jsx)(`tr`, {
            children: Array.from({
                length: t
            }).map((e, t) => (0, Y.jsx)(`td`, {
                children: (0, Y.jsx)(`span`, {
                    className: `ex-skel`,
                    style: {
                        display: `block`,
                        height: 12,
                        borderRadius: 6,
                        width: t === 0 ? `60%` : `${40+(n+t)%3*15}%`
                    }
                })
            }, t))
        }, n))
    })
}

function $e({
    count: e = 4
}) {
    return (0, Y.jsx)(Y.Fragment, {
        children: Array.from({
            length: e
        }).map((e, t) => (0, Y.jsxs)(`div`, {
            className: `ins-kpi`,
            children: [(0, Y.jsx)(`span`, {
                className: `ex-skel`,
                style: {
                    display: `block`,
                    width: `50%`,
                    height: 10,
                    marginBottom: 10,
                    borderRadius: 6
                }
            }), (0, Y.jsx)(`span`, {
                className: `ex-skel`,
                style: {
                    display: `block`,
                    width: `40%`,
                    height: 22,
                    borderRadius: 6
                }
            })]
        }, t))
    })
}

function et(e) {
    let t = (e || ``).toLowerCase();
    return t.includes(`join`) ? `joinee` : t.includes(`exit`) ? `exit` : t.includes(`newborn`) || t.includes(`birth`) ? `newborn` : t.includes(`marriage`) ? `marriage` : `other`
}

function tt({
    reason: e
}) {
    return (0, Y.jsx)(`span`, {
        className: `ins-reason ${et(e)}`,
        children: e || `—`
    })
}

function nt({
    covered: e
}) {
    return (0, Y.jsx)(`span`, {
        className: `ins-covered ${e?`y`:`n`}`,
        children: e ? `● Yes` : `○ No`
    })
}
var rt = [`linear-gradient(135deg,#5b5bff,#8a4dff)`, `linear-gradient(135deg,#0ea5e9,#2563eb)`, `linear-gradient(135deg,#16a34a,#059669)`, `linear-gradient(135deg,#f59e0b,#d97706)`, `linear-gradient(135deg,#ec4899,#db2777)`, `linear-gradient(135deg,#8b5cf6,#7c3aed)`, `linear-gradient(135deg,#14b8a6,#0d9488)`];

function it(e) {
    let t = (e || ``).trim().split(/\s+/).filter(Boolean);
    return t.length ? t.length === 1 ? t[0].slice(0, 2).toUpperCase() : (t[0][0] + t[t.length - 1][0]).toUpperCase() : `—`
}

function at({
    name: e,
    colorIndex: t = 0,
    size: n = 28
}) {
    return (0, Y.jsx)(`span`, {
        style: {
            width: n,
            height: n,
            borderRadius: 8,
            background: rt[Math.abs(t) % rt.length],
            color: `#fff`,
            display: `grid`,
            placeItems: `center`,
            fontSize: n < 30 ? 11 : 13,
            fontWeight: 700,
            flexShrink: 0
        },
        children: it(e)
    })
}

function Q({
    name: e,
    number: t,
    colorIndex: n = 0
}) {
    return (0, Y.jsxs)(`span`, {
        style: {
            display: `inline-flex`,
            alignItems: `center`,
            gap: 8
        },
        children: [(0, Y.jsx)(at, {
            name: e,
            colorIndex: n
        }), (0, Y.jsxs)(`span`, {
            style: {
                fontWeight: 600
            },
            children: [e, t ? (0, Y.jsx)(`div`, {
                className: `ins-mem-sub`,
                children: t
            }) : null]
        })]
    })
}

function ot({
    kind: e,
    rows: t,
    selected: n,
    onToggle: r,
    onToggleAll: i
}) {
    let {
        locale: a
    } = f(), [o, s] = (0, D.useState)(null), c = e === `add`, l = t.filter(e => n.has(e.id)).length, u = t.length > 0 && l === t.length, d = l > 0 && l < t.length, p = c ? 10 : 7, m = e => e.kind === `self` ? e.employee.name : e.member ? .name || e.employee.name, h = e => e.kind === `self` ? `Self` : e.member ? .relation || `—`;
    return (0, Y.jsxs)(`div`, {
        className: `ins-endblock`,
        children: [(0, Y.jsxs)(`div`, {
            className: `ins-endhd ${e}`,
            children: [(0, Y.jsx)(`span`, {
                children: c ? `＋ Additions` : `－ Deletions`
            }), (0, Y.jsx)(`span`, {
                className: `ins-endcount`,
                children: t.length
            }), (0, Y.jsx)(`span`, {
                className: `ins-endsub`,
                children: c ? `New joinees · newborns · marriages · dependent adds — auto-pulled from HRMS` : `Exits & dependent removals — auto-pulled from HRMS`
            })]
        }), (0, Y.jsx)(`div`, {
            className: `ins-tblwrap`,
            children: (0, Y.jsxs)(`table`, {
                className: `ins-tbl no-std`,
                children: [(0, Y.jsx)(`thead`, {
                    children: (0, Y.jsxs)(`tr`, {
                        children: [(0, Y.jsx)(`th`, {
                            className: `ins-ckcol`,
                            children: (0, Y.jsx)(`input`, {
                                type: `checkbox`,
                                className: `ins-ck`,
                                checked: u,
                                ref: e => {
                                    e && (e.indeterminate = d)
                                },
                                onChange: e => i(e.target.checked)
                            })
                        }), (0, Y.jsx)(`th`, {
                            children: `Member`
                        }), (0, Y.jsx)(`th`, {
                            children: `Employee`
                        }), (0, Y.jsx)(`th`, {
                            children: `Relationship`
                        }), (0, Y.jsx)(`th`, {
                            children: `Reason`
                        }), c && (0, Y.jsx)(`th`, {
                            children: `DOB`
                        }), c && (0, Y.jsx)(`th`, {
                            children: `Gender`
                        }), c && (0, Y.jsx)(`th`, {
                            children: `Sum Insured`
                        }), (0, Y.jsx)(`th`, {
                            children: `Effective`
                        }), (0, Y.jsx)(`th`, {})]
                    })
                }), (0, Y.jsx)(`tbody`, {
                    children: t.length === 0 ? (0, Y.jsx)(`tr`, {
                        children: (0, Y.jsx)(`td`, {
                            colSpan: p,
                            children: (0, Y.jsx)(`div`, {
                                className: `ins-endempty`,
                                children: c ? `No additions pending — all synced` : `No deletions pending — all synced`
                            })
                        })
                    }) : t.map(e => (0, Y.jsxs)(`tr`, {
                        children: [(0, Y.jsx)(`td`, {
                            className: `ins-ckcell`,
                            children: (0, Y.jsx)(`input`, {
                                type: `checkbox`,
                                className: `ins-ck`,
                                checked: n.has(e.id),
                                onChange: t => r(e.id, t.target.checked)
                            })
                        }), (0, Y.jsxs)(`td`, {
                            children: [(0, Y.jsx)(`div`, {
                                style: {
                                    fontWeight: 700
                                },
                                children: m(e)
                            }), (0, Y.jsxs)(`div`, {
                                className: `ins-src`,
                                children: [`↳ `, e.source]
                            })]
                        }), (0, Y.jsx)(`td`, {
                            children: (0, Y.jsx)(Q, {
                                name: e.employee.name,
                                number: e.employee.number,
                                colorIndex: e.avatar_color ? ? 0
                            })
                        }), (0, Y.jsx)(`td`, {
                            children: h(e)
                        }), (0, Y.jsx)(`td`, {
                            children: (0, Y.jsx)(tt, {
                                reason: e.reason
                            })
                        }), c && (0, Y.jsx)(`td`, {
                            children: e.dob || `—`
                        }), c && (0, Y.jsx)(`td`, {
                            children: e.gender || `—`
                        }), c && (0, Y.jsx)(`td`, {
                            children: e.sum_insured == null ? `—` : J(e.sum_insured, a)
                        }), (0, Y.jsx)(`td`, {
                            children: e.effective_date
                        }), (0, Y.jsx)(`td`, {
                            style: {
                                textAlign: `right`
                            },
                            children: (0, Y.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                onClick: () => s(e),
                                children: `View`
                            })
                        })]
                    }, e.id))
                })]
            })
        }), (0, Y.jsx)(g, {
            open: !!o,
            onOpenChange: e => {
                e || s(null)
            },
            size: `md`,
            icon: c ? `＋` : `－`,
            title: o ? `${c?`Addition`:`Deletion`} · ${m(o)}` : ``,
            subtitle: o ? `Pulled from ${o.source||`HRMS`} — effective ${o.effective_date||`—`}` : void 0,
            children: o && (0, Y.jsxs)(`div`, {
                className: `ex2cl-body`,
                children: [(0, Y.jsx)($, {
                    label: `Member`,
                    children: m(o)
                }), (0, Y.jsx)($, {
                    label: `Relationship`,
                    children: h(o)
                }), (0, Y.jsxs)($, {
                    label: `Employee`,
                    children: [o.employee.name, o.employee.number ? ` · ${o.employee.number}` : ``]
                }), (0, Y.jsx)($, {
                    label: `Reason`,
                    children: (0, Y.jsx)(tt, {
                        reason: o.reason
                    })
                }), c && (0, Y.jsx)($, {
                    label: `Date of birth`,
                    children: o.dob || `—`
                }), c && (0, Y.jsx)($, {
                    label: `Gender`,
                    children: o.gender || `—`
                }), c && (0, Y.jsx)($, {
                    label: `Sum insured`,
                    children: o.sum_insured == null ? `—` : J(o.sum_insured, a)
                }), (0, Y.jsx)($, {
                    label: `Effective`,
                    children: o.effective_date || `—`
                }), (0, Y.jsx)($, {
                    label: `Source`,
                    children: o.source || `—`
                })]
            })
        })]
    })
}

function $({
    label: e,
    children: t
}) {
    return (0, Y.jsxs)(`div`, {
        className: `p2-set-row`,
        children: [(0, Y.jsx)(`span`, {
            className: `p2-set-lbl`,
            children: e
        }), (0, Y.jsx)(`b`, {
            children: t
        })]
    })
}

function st() {
    let {
        toast: e
    } = p();
    return function(t, n, {
        pending: r,
        failure: i
    }) {
        e({
            variant: `info`,
            title: r
        });
        let a = window.open(``, `_blank`),
            o = t => {
                a && !a.closed && a.close(), e({
                    variant: `error`,
                    title: i,
                    description: t
                })
            };
        t.mutate(n, {
            onSuccess: e => {
                if (!e.file_url) {
                    o(`The server did not return a file.`);
                    return
                }
                a && !a.closed ? a.location.href = e.file_url : window.open(e.file_url, `_blank`, `noopener`)
            },
            onError: () => o(`Please try again in a moment.`)
        })
    }
}

function ct() {
    let {
        locale: e
    } = f(), {
        data: t,
        isLoading: n,
        isError: r,
        error: i
    } = Ke(), {
        data: a
    } = ue(), o = qe(), s = Je(), {
        toast: c
    } = p(), l = st(), [u, d] = (0, D.useState)(new Set), [m, h] = (0, D.useState)(``), g = (0, D.useMemo)(() => t ? [...t.additions, ...t.deletions].map(e => e.id) : [], [t]);
    if ((0, D.useEffect)(() => {
            d(new Set(g))
        }, [g]), (0, D.useEffect)(() => {
            a ? .insurers ? .length && !m && h(a.insurers[0])
        }, [a, m]), r) {
        let e = i ? .status === 403;
        return (0, Y.jsxs)(`div`, {
            className: `ins-empty`,
            children: [(0, Y.jsx)(`div`, {
                className: `ic`,
                children: `🔒`
            }), (0, Y.jsx)(`h3`, {
                children: e ? `Admin access required` : `Could not load the endorsement`
            }), (0, Y.jsx)(`p`, {
                style: {
                    color: `var(--ink-muted)`,
                    fontSize: 13
                },
                children: e ? `Your role does not have access to insurance administration. Please contact your HR admin.` : `Something went wrong. Please try again.`
            })]
        })
    }
    if (n || !t) return (0, Y.jsx)(`div`, {
        className: `ins-kpis`,
        children: (0, Y.jsx)($e, {
            count: 4
        })
    });
    let _ = t.additions,
        v = t.deletions,
        y = _.length + v.length,
        b = _.filter(e => u.has(e.id)).length,
        x = v.filter(e => u.has(e.id)).length,
        S = t.mode === `baseline`,
        C = (e, t) => d(n => {
            let r = new Set(n);
            return t ? r.add(e) : r.delete(e), r
        }),
        w = e => t => d(n => {
            let r = new Set(n);
            return e.forEach(e => t ? r.add(e.id) : r.delete(e.id)), r
        }),
        T = () => [...u];

    function E() {
        let e = T();
        if (!e.length) {
            c({
                variant: `warning`,
                title: `Nothing selected`,
                description: `Select at least one addition or deletion to export.`
            });
            return
        }
        l(o, {
            ids: e,
            format: m
        }, {
            pending: `Exporting ${e.length} row(s)…`,
            failure: `Export failed`
        })
    }

    function O() {
        let e = T();
        if (!e.length) {
            c({
                variant: `warning`,
                title: `Nothing selected`,
                description: `Select at least one row to lock & sync.`
            });
            return
        }
        s.mutate({
            ids: e
        }, {
            onSuccess: e => c({
                variant: `success`,
                title: `${e.synced.length} change${e.synced.length===1?``:`s`} locked & marked synced`,
                description: `${e.remaining} pending remaining`
            }),
            onError: () => c({
                variant: `error`,
                title: `Sync failed`
            })
        })
    }
    return (0, Y.jsx)(`div`, {
        id: `ins-msub-endorse`,
        children: (0, Y.jsxs)(`div`, {
            className: `ins-card`,
            children: [(0, Y.jsxs)(`div`, {
                className: `ins-card-hd`,
                children: [(0, Y.jsx)(`h3`, {
                    children: `CD Endorsement`
                }), (0, Y.jsxs)(`span`, {
                    className: `sub`,
                    id: `ins-endorse-meta`,
                    children: [y, ` pending changes`]
                }), (0, Y.jsxs)(`div`, {
                    className: `r`,
                    children: [(0, Y.jsxs)(`span`, {
                        className: `ins-showemp`,
                        children: [(0, Y.jsx)(`span`, {
                            children: `Format`
                        }), (0, Y.jsx)(`select`, {
                            className: `ins-sel`,
                            style: {
                                minWidth: 210
                            },
                            value: m,
                            onChange: e => h(e.target.value),
                            children: (a ? .insurers ? ? []).map(e => (0, Y.jsx)(`option`, {
                                value: e,
                                children: e
                            }, e))
                        })]
                    }), (0, Y.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        onClick: E,
                        disabled: o.isPending,
                        children: `⬇ Export endorsement`
                    }), (0, Y.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bxs`,
                        onClick: O,
                        disabled: s.isPending,
                        children: `Lock & mark synced`
                    })]
                })]
            }), (0, Y.jsx)(`div`, {
                className: `ins-sync-note`,
                id: `ins-sync-note`,
                children: S ? (0, Y.jsxs)(Y.Fragment, {
                    children: [`📋 `, (0, Y.jsxs)(`span`, {
                        children: [(0, Y.jsx)(`b`, {
                            children: `Initial roster.`
                        }), ` This company has not been baselined yet — every currently-covered member is listed as an addition. Locking & syncing the first time snapshots this roster as the baseline; future endorsements show only genuine changes.`]
                    })]
                }) : y ? (0, Y.jsxs)(Y.Fragment, {
                    children: [`🔄 `, (0, Y.jsxs)(`span`, {
                        children: [(0, Y.jsx)(`b`, {
                            children: `HRMS is the source of truth.`
                        }), ` These additions & deletions were auto-derived from joiners, exits and dependent life-events since `, (0, Y.jsx)(`b`, {
                            children: q(t.watermark, e)
                        }), ` — no manual entry. Tick the changes to include, then Lock & export in the insurer's format.`]
                    })]
                }) : (0, Y.jsxs)(Y.Fragment, {
                    children: [`✓ `, (0, Y.jsxs)(`span`, {
                        children: [(0, Y.jsx)(`b`, {
                            children: `All caught up.`
                        }), ` No membership changes since the last sync on `, (0, Y.jsx)(`b`, {
                            children: q(t.watermark, e)
                        }), `.`]
                    })]
                })
            }), y > 0 && (0, Y.jsxs)(`div`, {
                className: `ins-selbar`,
                id: `ins-selbar`,
                children: [(0, Y.jsxs)(`span`, {
                    children: [`Selected for this endorsement: `, (0, Y.jsx)(`b`, {
                        children: b
                    }), ` of `, _.length, ` additions · `, (0, Y.jsx)(`b`, {
                        children: x
                    }), ` of `, v.length, ` deletions`]
                }), (0, Y.jsxs)(`span`, {
                    className: `sp`,
                    children: [(0, Y.jsx)(`button`, {
                        type: `button`,
                        className: `lnk`,
                        onClick: () => d(new Set(g)),
                        children: `Select all`
                    }), (0, Y.jsx)(`button`, {
                        type: `button`,
                        className: `lnk`,
                        onClick: () => d(new Set),
                        children: `Clear`
                    })]
                })]
            }), (0, Y.jsx)(ot, {
                kind: `add`,
                rows: _,
                selected: u,
                onToggle: C,
                onToggleAll: w(_)
            }), (0, Y.jsx)(ot, {
                kind: `del`,
                rows: v,
                selected: u,
                onToggle: C,
                onToggleAll: w(v)
            })]
        })
    })
}

function lt({
    onBuildFromGaps: e
}) {
    let {
        locale: t
    } = f(), n = Te(), {
        toast: r
    } = p(), [i, a] = (0, D.useState)(null), [o, s] = (0, D.useState)(!1);

    function c(e) {
        s(!1), n.mutate({
            file: e
        }, {
            onSuccess: e => {
                a(e), r({
                    variant: `success`,
                    title: `Reconciled against uploaded statement`
                })
            },
            onError: () => r({
                variant: `error`,
                title: `Reconcile failed`,
                description: `Could not read the insurer statement.`
            })
        })
    }

    function l() {
        if (!i || i.missing_in_insurer.length === 0 && i.missing_in_system.length === 0) {
            r({
                variant: `info`,
                title: `Nothing to resolve — insurer is in sync`
            });
            return
        }
        let t = i.missing_in_insurer.length + i.missing_in_system.length;
        r({
            variant: `success`,
            title: `${t} gap${t===1?``:`s`} ready in the endorsement draft`
        }), e()
    }
    return (0, Y.jsxs)(`div`, {
        id: `ins-msub-recon`,
        children: [(0, Y.jsxs)(`div`, {
            className: `ins-card`,
            children: [(0, Y.jsxs)(`div`, {
                className: `ins-card-hd`,
                children: [(0, Y.jsx)(`h3`, {
                    children: `Reconcile with insurer`
                }), (0, Y.jsx)(`span`, {
                    className: `sub`,
                    children: i ? `vs ${i.statement_name}` : `No statement uploaded yet`
                }), (0, Y.jsxs)(`div`, {
                    className: `r`,
                    children: [(0, Y.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        onClick: () => s(!0),
                        disabled: n.isPending,
                        children: `⬆ Upload insurer statement`
                    }), (0, Y.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bxs`,
                        onClick: l,
                        children: `Build endorsement from gaps`
                    })]
                })]
            }), (0, Y.jsxs)(`div`, {
                className: `ins-sync-note`,
                id: `ins-recon-note`,
                children: [`🔍 `, (0, Y.jsxs)(`span`, {
                    children: [`Comparing current HRMS membership against the insurer's last CD statement`, i ? (0, Y.jsxs)(Y.Fragment, {
                        children: [` (`, (0, Y.jsx)(`b`, {
                            children: i.statement_name
                        }), `)`]
                    }) : ``, `. Upload the insurer's latest statement to refresh, then build an endorsement from the gaps.`]
                })]
            }), i ? (0, Y.jsxs)(Y.Fragment, {
                children: [(0, Y.jsx)(`div`, {
                    className: `ins-recon-kpis`,
                    id: `ins-recon-kpis`,
                    children: [{
                        v: i.matched,
                        l: `Matched`,
                        c: ``
                    }, {
                        v: i.missing_in_insurer.length,
                        l: `In HRMS, not insurer`,
                        c: `#16a34a`
                    }, {
                        v: i.missing_in_system.length,
                        l: `At insurer, not HRMS`,
                        c: `#dc2626`
                    }, {
                        v: i.mismatched.length,
                        l: `Mismatched`,
                        c: `#b45309`
                    }].map(e => (0, Y.jsxs)(`div`, {
                        className: `ins-recon-kpi`,
                        children: [(0, Y.jsx)(`div`, {
                            className: `v`,
                            style: e.c ? {
                                color: e.c
                            } : void 0,
                            children: e.v
                        }), (0, Y.jsx)(`div`, {
                            className: `l`,
                            children: e.l
                        })]
                    }, e.l))
                }), (0, Y.jsxs)(`div`, {
                    className: `ins-endblock`,
                    children: [(0, Y.jsxs)(`div`, {
                        className: `ins-endhd add`,
                        children: [(0, Y.jsx)(`span`, {
                            children: `▲ In HRMS, not with insurer`
                        }), (0, Y.jsx)(`span`, {
                            className: `ins-endcount`,
                            children: i.missing_in_insurer.length
                        }), (0, Y.jsx)(`span`, {
                            className: `ins-endsub`,
                            children: `Should be added at the insurer`
                        })]
                    }), (0, Y.jsx)(`div`, {
                        className: `ins-tblwrap`,
                        children: (0, Y.jsxs)(`table`, {
                            className: `ins-tbl no-std`,
                            children: [(0, Y.jsx)(`thead`, {
                                children: (0, Y.jsxs)(`tr`, {
                                    children: [(0, Y.jsx)(`th`, {
                                        children: `Member`
                                    }), (0, Y.jsx)(`th`, {
                                        children: `Employee`
                                    }), (0, Y.jsx)(`th`, {
                                        children: `Relationship`
                                    }), (0, Y.jsx)(`th`, {
                                        children: `Sum Insured`
                                    }), (0, Y.jsx)(`th`, {
                                        children: `Since`
                                    })]
                                })
                            }), (0, Y.jsx)(`tbody`, {
                                children: i.missing_in_insurer.length ? i.missing_in_insurer.map((e, n) => (0, Y.jsxs)(`tr`, {
                                    children: [(0, Y.jsx)(`td`, {
                                        style: {
                                            fontWeight: 700
                                        },
                                        children: e.name
                                    }), (0, Y.jsx)(`td`, {
                                        children: (0, Y.jsx)(Q, {
                                            name: e.employee_name,
                                            number: e.employee_number,
                                            colorIndex: e.avatar_color ? ? 0
                                        })
                                    }), (0, Y.jsx)(`td`, {
                                        children: e.relation
                                    }), (0, Y.jsx)(`td`, {
                                        children: J(e.sum_insured, t)
                                    }), (0, Y.jsx)(`td`, {
                                        children: e.since || `—`
                                    })]
                                }, n)) : (0, Y.jsx)(`tr`, {
                                    children: (0, Y.jsx)(`td`, {
                                        colSpan: 5,
                                        children: (0, Y.jsx)(`div`, {
                                            className: `ins-endempty`,
                                            children: `Insurer has every HRMS member`
                                        })
                                    })
                                })
                            })]
                        })
                    })]
                }), (0, Y.jsxs)(`div`, {
                    className: `ins-endblock`,
                    children: [(0, Y.jsxs)(`div`, {
                        className: `ins-endhd del`,
                        children: [(0, Y.jsx)(`span`, {
                            children: `▼ With insurer, not in HRMS`
                        }), (0, Y.jsx)(`span`, {
                            className: `ins-endcount`,
                            children: i.missing_in_system.length
                        }), (0, Y.jsx)(`span`, {
                            className: `ins-endsub`,
                            children: `Should be removed at the insurer (still being charged)`
                        })]
                    }), (0, Y.jsx)(`div`, {
                        className: `ins-tblwrap`,
                        children: (0, Y.jsxs)(`table`, {
                            className: `ins-tbl no-std`,
                            children: [(0, Y.jsx)(`thead`, {
                                children: (0, Y.jsxs)(`tr`, {
                                    children: [(0, Y.jsx)(`th`, {
                                        children: `Member`
                                    }), (0, Y.jsx)(`th`, {
                                        children: `Employee`
                                    }), (0, Y.jsx)(`th`, {
                                        children: `Relationship`
                                    }), (0, Y.jsx)(`th`, {
                                        children: `Sum Insured`
                                    }), (0, Y.jsx)(`th`, {
                                        children: `Flag`
                                    })]
                                })
                            }), (0, Y.jsx)(`tbody`, {
                                children: i.missing_in_system.length ? i.missing_in_system.map((e, n) => (0, Y.jsxs)(`tr`, {
                                    children: [(0, Y.jsx)(`td`, {
                                        style: {
                                            fontWeight: 700
                                        },
                                        children: e.name
                                    }), (0, Y.jsx)(`td`, {
                                        children: (0, Y.jsx)(Q, {
                                            name: e.employee_name,
                                            number: e.employee_number,
                                            colorIndex: e.avatar_color ? ? 0
                                        })
                                    }), (0, Y.jsx)(`td`, {
                                        children: e.relation
                                    }), (0, Y.jsx)(`td`, {
                                        children: J(e.sum_insured, t)
                                    }), (0, Y.jsx)(`td`, {
                                        children: (0, Y.jsx)(`span`, {
                                            className: `ins-reason exit`,
                                            children: e.flag || `—`
                                        })
                                    })]
                                }, n)) : (0, Y.jsx)(`tr`, {
                                    children: (0, Y.jsx)(`td`, {
                                        colSpan: 5,
                                        children: (0, Y.jsx)(`div`, {
                                            className: `ins-endempty`,
                                            children: `No stale members at insurer`
                                        })
                                    })
                                })
                            })]
                        })
                    })]
                }), (0, Y.jsxs)(`div`, {
                    className: `ins-endblock`,
                    children: [(0, Y.jsxs)(`div`, {
                        className: `ins-endhd`,
                        style: {
                            color: `var(--ink)`
                        },
                        children: [(0, Y.jsx)(`span`, {
                            children: `≠ Mismatched details`
                        }), (0, Y.jsx)(`span`, {
                            className: `ins-endcount`,
                            style: {
                                background: `rgba(234,179,8,.16)`,
                                color: `#b45309`
                            },
                            children: i.mismatched.length
                        }), (0, Y.jsx)(`span`, {
                            className: `ins-endsub`,
                            children: `Same member, different data on each side`
                        })]
                    }), (0, Y.jsx)(`div`, {
                        className: `ins-tblwrap`,
                        children: (0, Y.jsxs)(`table`, {
                            className: `ins-tbl no-std`,
                            children: [(0, Y.jsx)(`thead`, {
                                children: (0, Y.jsxs)(`tr`, {
                                    children: [(0, Y.jsx)(`th`, {
                                        children: `Member`
                                    }), (0, Y.jsx)(`th`, {
                                        children: `Employee`
                                    }), (0, Y.jsx)(`th`, {
                                        children: `Field`
                                    }), (0, Y.jsx)(`th`, {
                                        children: `HRMS`
                                    }), (0, Y.jsx)(`th`, {
                                        children: `Insurer`
                                    })]
                                })
                            }), (0, Y.jsx)(`tbody`, {
                                children: i.mismatched.length ? i.mismatched.map((e, t) => (0, Y.jsxs)(`tr`, {
                                    children: [(0, Y.jsx)(`td`, {
                                        style: {
                                            fontWeight: 700
                                        },
                                        children: e.member
                                    }), (0, Y.jsx)(`td`, {
                                        children: (0, Y.jsx)(Q, {
                                            name: e.employee_name,
                                            number: e.employee_number,
                                            colorIndex: e.avatar_color ? ? 0
                                        })
                                    }), (0, Y.jsx)(`td`, {
                                        children: e.field
                                    }), (0, Y.jsx)(`td`, {
                                        children: (0, Y.jsx)(`span`, {
                                            className: `ins-diff-new`,
                                            children: e.system
                                        })
                                    }), (0, Y.jsx)(`td`, {
                                        children: (0, Y.jsx)(`span`, {
                                            className: `ins-diff-old`,
                                            children: e.insurer
                                        })
                                    })]
                                }, t)) : (0, Y.jsx)(`tr`, {
                                    children: (0, Y.jsx)(`td`, {
                                        colSpan: 5,
                                        children: (0, Y.jsx)(`div`, {
                                            className: `ins-endempty`,
                                            children: `All details match`
                                        })
                                    })
                                })
                            })]
                        })
                    })]
                })]
            }) : (0, Y.jsx)(`div`, {
                className: `ins-endempty`,
                children: `Upload the insurer's CD statement (.xlsx) to reconcile membership.`
            })]
        }), (0, Y.jsx)(g, {
            open: o,
            onOpenChange: s,
            size: `md`,
            icon: `📊`,
            title: `Upload insurer statement`,
            subtitle: `Diff the insurer CD statement against current HRMS.`,
            children: (0, Y.jsxs)(`div`, {
                className: `ex2cl-body`,
                children: [(0, Y.jsx)(`p`, {
                    style: {
                        fontSize: 12.5,
                        color: `var(--ink-muted)`,
                        marginBottom: 12
                    },
                    children: `Upload the insurer's latest CD / member statement (.xlsx). Kredily diffs it against current HRMS membership and flags additions to send, stale members to remove, and mismatched details.`
                }), (0, Y.jsx)(X, {
                    icon: `📊`,
                    label: `Drag & drop your file here`,
                    hint: `Insurer CD statement · .xlsx · Max 5MB`,
                    accept: `.xlsx,.xls`,
                    style: {
                        marginBottom: 6
                    },
                    onFile: c
                })]
            })
        })]
    })
}

function ut(e) {
    let t = new URLSearchParams;
    e.page && t.set(`page`, String(e.page)), e.pageSize && t.set(`page_size`, String(e.pageSize)), e.q && t.set(`q`, e.q), e.covered && e.covered !== `all` && t.set(`covered`, e.covered), e.type && t.set(`type`, e.type), e.gender && t.set(`gender`, e.gender);
    let n = t.toString();
    return n ? `?${n}` : ``
}

function dt(e = {}) {
    return o({
        queryKey: [`insurance`, `members`, e],
        queryFn: () => G(`/members/${ut(e)}`, H),
        staleTime: 6e4
    })
}

function ft() {
    return s({
        mutationFn: () => G(`/members/template/`, z)
    })
}

function pt() {
    return s({
        mutationFn: () => G(`/members/export/`, z)
    })
}

function mt() {
    let e = a();
    return s({
        mutationFn: ({
            file: e
        }) => {
            let t = new FormData;
            return t.append(`file`, e), K(`/members/import/`, t, V)
        },
        onSuccess: t => {
            t.mode !== `applied` && t.applied === 0 || (e.invalidateQueries({
                queryKey: [`insurance`, `members`]
            }), e.invalidateQueries({
                queryKey: [`insurance`, `endorsement`]
            }))
        }
    })
}

function ht() {
    let e = a();
    return s({
        mutationFn: ({
            file: e
        }) => {
            let t = new FormData;
            return t.append(`file`, e), K(`/members/sync-active-list/`, t)
        },
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [`insurance`, `members`]
            }), e.invalidateQueries({
                queryKey: [`insurance`, `endorsement`]
            })
        }
    })
}
var gt = 15,
    _t = n(`/_app/insurance/admin`),
    vt = e => `${e.relation||``} ${e.relationship||``}`.trim().toLowerCase(),
    yt = (e, t) => {
        let n = e.filter(e => t.test(vt(e))),
            r = n.filter(e => e.synced).length,
            i = n.length - r;
        return !r && !i ? `—` : i ? `${r||0} (+${i})` : String(r)
    },
    bt = e => {
        let t = e.filter(e => /spouse|husband|wife/.test(vt(e)));
        if (!t.length) return `—`;
        let n = t.filter(e => !e.synced).length,
            r = t.length - n;
        return n ? r ? `Yes (+${n})` : `Pending` : `Yes`
    },
    xt = e => yt(e, /child|son|daughter/),
    St = e => yt(e, /parent|father|mother/);

function Ct() {
    let {
        locale: e
    } = f(), t = _t.useSearch(), n = _t.useNavigate(), {
        toast: r
    } = p(), i = ht(), a = ft(), o = pt(), s = mt(), c = st(), [l, u] = (0, D.useState)(!1), [d, h] = (0, D.useState)(!1), [_, v] = (0, D.useState)(null), [y, b] = (0, D.useState)(null), [x, S] = (0, D.useState)(null), [C, w] = (0, D.useState)(null), T = (0, D.useRef)(0);

    function E() {
        T.current += 1, h(!1), b(null), S(null), w(null)
    }

    function O(e) {
        T.current += 1, b(e), S(null), w(null)
    }

    function k() {
        if (!y) return;
        let e = T.current += 1,
            t = () => T.current === e;
        S(null), w(null), s.mutate({
            file: y
        }, {
            onSuccess: e => {
                t() && (S(e), b(null), e.failed.length ? r({
                    variant: `info`,
                    title: `${e.applied} of ${e.rows} rows applied`,
                    description: `${e.failed.length} row(s) could not be saved.`
                }) : e.mode === `queued` ? r({
                    variant: `info`,
                    title: `Import queued`,
                    description: e.message
                }) : r({
                    variant: `success`,
                    title: `${e.applied} row(s) applied`
                }))
            },
            onError: e => {
                if (!t()) return;
                let n = e,
                    r = n.body ? .error,
                    i = r ? .details ? .rows ? ? [],
                    a = n.status === 409 || n.status === 400 && r ? .code === `validation_error`;
                w({
                    message: r ? .message ? ? (n.status === 409 ? `An import is already running for your company.` : `Could not import that sheet.`),
                    rows: i,
                    nothingApplied: a
                })
            }
        })
    }

    function A() {
        _ && i.mutate({
            file: _
        }, {
            onSuccess: e => {
                r({
                    variant: `success`,
                    title: e.message
                }), u(!1), v(null)
            },
            onError: e => {
                r({
                    variant: `error`,
                    title: `Sync failed`,
                    description: e.body ? .error ? .message ? ? `Could not read the active member list.`
                })
            }
        })
    }
    let j = t.page ? ? 1,
        M = t.q ? ? ``,
        N = t.covered ? ? `all`,
        P = t.mtype ? ? ``,
        F = t.gender ? ? ``,
        {
            data: I,
            isLoading: L,
            isError: R,
            refetch: z
        } = dt({
            page: j,
            pageSize: gt,
            q: M,
            covered: N,
            type: P,
            gender: F
        }),
        B = e => n({
            search: t => ({ ...t,
                ...e
            }),
            replace: !0
        }),
        V = I ? .results ? ? [],
        H = I ? .count ? ? 0,
        U = V.filter(e => e.policy_covered).length;
    return (0, Y.jsxs)(`div`, {
        id: `ins-msub-all`,
        children: [(0, Y.jsxs)(`div`, {
            className: `ins-card`,
            children: [(0, Y.jsxs)(`div`, {
                className: `ins-card-hd`,
                children: [(0, Y.jsx)(`h3`, {
                    children: `Insured Members`
                }), (0, Y.jsxs)(`span`, {
                    className: `sub`,
                    id: `ins-members-meta`,
                    children: [H, ` employees · `, U, ` covered on this page`]
                }), (0, Y.jsxs)(`div`, {
                    className: `r`,
                    children: [(0, Y.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        onClick: () => u(!0),
                        children: `⬆ Upload active list`
                    }), (0, Y.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        onClick: () => h(!0),
                        children: `⬆ Import Excel`
                    }), (0, Y.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        disabled: o.isPending,
                        onClick: () => c(o, void 0, {
                            pending: `Exporting members…`,
                            failure: `Export failed`
                        }),
                        children: `⬇ Export`
                    })]
                })]
            }), (0, Y.jsxs)(`div`, {
                className: `ins-toolbar`,
                children: [(0, Y.jsx)(`div`, {
                    className: `srch`,
                    children: (0, Y.jsx)(`input`, {
                        type: `text`,
                        className: `ins-in`,
                        style: {
                            width: `100%`
                        },
                        placeholder: `Search employee, ID, policy no…`,
                        value: M,
                        onChange: e => B({
                            q: e.target.value || void 0,
                            page: 1
                        })
                    })
                }), (0, Y.jsxs)(`select`, {
                    className: `ins-sel`,
                    value: N,
                    onChange: e => B({
                        covered: e.target.value,
                        page: 1
                    }),
                    children: [(0, Y.jsx)(`option`, {
                        value: `all`,
                        children: `All coverage`
                    }), (0, Y.jsx)(`option`, {
                        value: `yes`,
                        children: `Covered`
                    }), (0, Y.jsx)(`option`, {
                        value: `no`,
                        children: `Not covered`
                    })]
                }), (0, Y.jsxs)(`select`, {
                    className: `ins-sel`,
                    value: P,
                    onChange: e => B({
                        mtype: e.target.value || void 0,
                        page: 1
                    }),
                    children: [(0, Y.jsx)(`option`, {
                        value: ``,
                        children: `All types`
                    }), (0, Y.jsx)(`option`, {
                        value: `Full Time`,
                        children: `Full Time`
                    }), (0, Y.jsx)(`option`, {
                        value: `Part Time`,
                        children: `Part Time`
                    }), (0, Y.jsx)(`option`, {
                        value: `Intern`,
                        children: `Intern`
                    }), (0, Y.jsx)(`option`, {
                        value: `On Contract`,
                        children: `On Contract`
                    })]
                }), (0, Y.jsxs)(`select`, {
                    className: `ins-sel`,
                    value: F,
                    onChange: e => B({
                        gender: e.target.value || void 0,
                        page: 1
                    }),
                    children: [(0, Y.jsx)(`option`, {
                        value: ``,
                        children: `All genders`
                    }), (0, Y.jsx)(`option`, {
                        value: `Male`,
                        children: `Male`
                    }), (0, Y.jsx)(`option`, {
                        value: `Female`,
                        children: `Female`
                    }), (0, Y.jsx)(`option`, {
                        value: `Transgender`,
                        children: `Transgender`
                    })]
                })]
            }), (0, Y.jsx)(`div`, {
                className: `ins-tblwrap`,
                children: (0, Y.jsxs)(`table`, {
                    className: `ins-tbl no-std`,
                    children: [(0, Y.jsx)(`thead`, {
                        id: `ins-members-thead`,
                        children: (0, Y.jsxs)(`tr`, {
                            children: [(0, Y.jsx)(`th`, {
                                children: `ID`
                            }), (0, Y.jsx)(`th`, {
                                children: `Employee`
                            }), (0, Y.jsx)(`th`, {
                                children: `Policy Covered`
                            }), (0, Y.jsx)(`th`, {
                                children: `Type`
                            }), (0, Y.jsx)(`th`, {
                                children: `Gender`
                            }), (0, Y.jsx)(`th`, {
                                children: `Date of Joining`
                            }), (0, Y.jsx)(`th`, {
                                children: `Sum Insured`
                            }), (0, Y.jsx)(`th`, {
                                children: `Policy No.`
                            }), (0, Y.jsx)(`th`, {
                                children: `Spouse`
                            }), (0, Y.jsx)(`th`, {
                                children: `Children`
                            }), (0, Y.jsx)(`th`, {
                                children: `Parents`
                            })]
                        })
                    }), (0, Y.jsx)(`tbody`, {
                        id: `ins-members-tb`,
                        children: L ? (0, Y.jsx)(Qe, {
                            rows: 8,
                            cols: 11
                        }) : R ? (0, Y.jsx)(Ze, {
                            colSpan: 11,
                            title: `Couldn't load members`,
                            onRetry: () => z()
                        }) : V.length === 0 ? (0, Y.jsx)(Xe, {
                            colSpan: 11,
                            title: `No members`
                        }) : V.map(t => (0, Y.jsxs)(`tr`, {
                            children: [(0, Y.jsx)(`td`, {
                                style: {
                                    fontWeight: 600
                                },
                                children: t.employee_number
                            }), (0, Y.jsx)(`td`, {
                                children: (0, Y.jsxs)(`span`, {
                                    style: {
                                        display: `inline-flex`,
                                        alignItems: `center`,
                                        gap: 8
                                    },
                                    children: [(0, Y.jsx)(at, {
                                        name: t.name,
                                        colorIndex: t.avatar_color ? ? 0
                                    }), (0, Y.jsx)(`span`, {
                                        style: {
                                            fontWeight: 600
                                        },
                                        children: t.name
                                    })]
                                })
                            }), (0, Y.jsx)(`td`, {
                                children: (0, Y.jsx)(nt, {
                                    covered: t.policy_covered
                                })
                            }), (0, Y.jsx)(`td`, {
                                children: t.type || `—`
                            }), (0, Y.jsx)(`td`, {
                                children: t.gender || `—`
                            }), (0, Y.jsx)(`td`, {
                                children: q(t.doj, e)
                            }), (0, Y.jsx)(`td`, {
                                children: t.sum_insured ? J(t.sum_insured, e) : `—`
                            }), (0, Y.jsx)(`td`, {
                                children: t.policy_number || `—`
                            }), (0, Y.jsx)(`td`, {
                                children: bt(t.dependents)
                            }), (0, Y.jsx)(`td`, {
                                children: xt(t.dependents)
                            }), (0, Y.jsx)(`td`, {
                                children: St(t.dependents)
                            })]
                        }, t.employee_uu))
                    })]
                })
            }), (0, Y.jsx)(`div`, {
                id: `ins-members-pager`,
                className: `pgr-wrap`,
                style: {
                    marginTop: 12
                },
                children: (0, Y.jsx)(m, {
                    count: H,
                    page: j,
                    pageSize: gt,
                    onPageChange: e => B({
                        page: e
                    })
                })
            })]
        }), (0, Y.jsxs)(g, {
            open: l,
            onOpenChange: e => {
                u(e), e || v(null)
            },
            size: `md`,
            icon: `📋`,
            title: `Upload current active list`,
            subtitle: `Sync the full insured roster from the insurer's live list.`,
            children: [(0, Y.jsxs)(`div`, {
                className: `ex2cl-body`,
                children: [(0, Y.jsxs)(`p`, {
                    style: {
                        fontSize: 12.5,
                        color: `var(--ink-muted)`,
                        marginBottom: 12
                    },
                    children: [`Upload the `, (0, Y.jsx)(`b`, {
                        style: {
                            color: `var(--ink)`
                        },
                        children: `current active member list`
                    }), ` the insurer shares (the live CD roster). Kredily syncs every insured member, dependent & sum insured from it — this becomes the baseline the endorsement & reconciliation work from.`]
                }), (0, Y.jsx)(X, {
                    icon: `📋`,
                    label: `Drag & drop your file here`,
                    hint: `Insurer's active member list · .xlsx / .csv · Max 5MB`,
                    accept: `.xlsx,.csv`,
                    style: {
                        marginBottom: 10
                    },
                    onFile: v
                }), (0, Y.jsx)(`div`, {
                    id: `ins-active-out`,
                    style: {
                        fontSize: 12,
                        color: `var(--ink-muted)`
                    },
                    children: _ ? (0, Y.jsxs)(`span`, {
                        style: {
                            color: `var(--accent)`,
                            fontWeight: 700
                        },
                        children: [`✓ File ready — `, _.name, `. Click “Sync all members” to apply.`]
                    }) : `Typical use: the first time you enable insurance, or after the insurer sends a refreshed active list.`
                })]
            }), (0, Y.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    justifyContent: `flex-end`,
                    gap: 10
                },
                children: [(0, Y.jsx)(`button`, {
                    type: `button`,
                    className: `ex2cl-btn ex2cl-btn-ghost`,
                    onClick: () => u(!1),
                    children: `Cancel`
                }), (0, Y.jsx)(`button`, {
                    type: `button`,
                    className: `ex2cl-btn`,
                    onClick: A,
                    disabled: !_ || i.isPending,
                    children: `Sync all members`
                })]
            })]
        }), (0, Y.jsxs)(g, {
            open: d,
            onOpenChange: e => {
                e ? h(!0) : E()
            },
            size: `md`,
            icon: `📊`,
            title: `Import insured members`,
            subtitle: `Bulk-update policy coverage from a sheet.`,
            children: [(0, Y.jsxs)(`div`, {
                className: `ex2cl-body`,
                children: [(0, Y.jsxs)(`p`, {
                    style: {
                        fontSize: 12.5,
                        color: `var(--ink-muted)`,
                        marginBottom: 12
                    },
                    children: [`Bulk-update `, (0, Y.jsx)(`b`, {
                        style: {
                            color: `var(--ink)`
                        },
                        children: `Policy Number, Policy Covered & Sum Insured`
                    }), ` from an Excel sheet.`]
                }), (0, Y.jsxs)(`ol`, {
                    style: {
                        fontSize: 12.5,
                        color: `var(--ink)`,
                        lineHeight: 1.9,
                        paddingLeft: 18
                    },
                    children: [(0, Y.jsx)(`li`, {
                        children: `Download the template pre-filled with the current member list.`
                    }), (0, Y.jsx)(`li`, {
                        children: `Fill Policy No., Policy Covered & Sum Insured. Leave a cell blank to keep its current value.`
                    }), (0, Y.jsx)(`li`, {
                        children: `Upload — the whole sheet is checked first, so nothing changes if a row is wrong.`
                    })]
                }), (0, Y.jsx)(`p`, {
                    style: {
                        fontSize: 12,
                        color: `var(--ink-muted)`,
                        marginTop: 8
                    },
                    children: `Dependents are not imported — they come from each employee’s family records.`
                }), (0, Y.jsx)(X, {
                    icon: `📊`,
                    label: `Drag & drop your file here`,
                    hint: `Filled member .xlsx / .xls / .csv · Max 5MB`,
                    accept: `.xlsx,.xls,.csv`,
                    style: {
                        margin: `14px 0`
                    },
                    onFile: O
                }), (0, Y.jsxs)(`div`, {
                    id: `ins-import-out`,
                    style: {
                        fontSize: 12,
                        color: `var(--ink-muted)`
                    },
                    children: [y && !x && !C && (0, Y.jsxs)(`span`, {
                        style: {
                            color: `var(--accent)`,
                            fontWeight: 700
                        },
                        children: [`✓ File ready — `, y.name, `. Click “Import members” to apply.`]
                    }), x && (0, Y.jsxs)(`div`, {
                        children: [(0, Y.jsx)(`div`, {
                            style: {
                                fontWeight: 700,
                                color: `var(--ink)`
                            },
                            children: x.mode === `queued` ? x.message : `${x.applied} of ${x.rows} row(s) applied.`
                        }), x.stale > 0 && (0, Y.jsxs)(`div`, {
                            style: {
                                marginTop: 4
                            },
                            children: [x.stale, ` row(s) were skipped — they changed after this sheet was uploaded.`]
                        }), x.failed.length > 0 && (0, Y.jsxs)(`div`, {
                            style: {
                                marginTop: 6
                            },
                            children: [(0, Y.jsx)(`div`, {
                                style: {
                                    fontWeight: 700,
                                    color: `var(--ink)`
                                },
                                children: `These rows could not be saved:`
                            }), (0, Y.jsx)(`ul`, {
                                style: {
                                    margin: `4px 0 0`,
                                    paddingLeft: 18
                                },
                                children: x.failed.map(e => (0, Y.jsxs)(`li`, {
                                    children: [`Row `, e.row, ` — `, e.error]
                                }, e.row))
                            })]
                        })]
                    }), C && (0, Y.jsxs)(`div`, {
                        children: [(0, Y.jsx)(`div`, {
                            style: {
                                fontWeight: 700,
                                color: `var(--danger, #d33)`
                            },
                            children: C.message
                        }), (0, Y.jsx)(`div`, {
                            style: {
                                marginTop: 4
                            },
                            children: C.nothingApplied ? `Nothing was changed — fix the sheet and upload it again.` : `Some rows may already have been applied. Export the roster to check before uploading again.`
                        }), C.rows.length > 0 && (0, Y.jsx)(`ul`, {
                            style: {
                                margin: `6px 0 0`,
                                paddingLeft: 18
                            },
                            children: C.rows.map(e => (0, Y.jsxs)(`li`, {
                                children: [`Row `, e.row, ` — `, e.error]
                            }, e.row))
                        })]
                    })]
                })]
            }), (0, Y.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    justifyContent: `space-between`,
                    gap: 10
                },
                children: [(0, Y.jsx)(`button`, {
                    type: `button`,
                    className: `ex2cl-btn ex2cl-btn-ghost`,
                    onClick: () => c(a, void 0, {
                        pending: `Downloading template…`,
                        failure: `Template download failed`
                    }),
                    disabled: a.isPending,
                    children: `⬇ Download template`
                }), (0, Y.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 10
                    },
                    children: [(0, Y.jsx)(`button`, {
                        type: `button`,
                        className: `ex2cl-btn ex2cl-btn-ghost`,
                        onClick: E,
                        children: `Done`
                    }), (0, Y.jsx)(`button`, {
                        type: `button`,
                        className: `ex2cl-btn`,
                        onClick: k,
                        disabled: !y || s.isPending,
                        children: s.isPending ? `Importing…` : `Import members`
                    })]
                })]
            })]
        })]
    })
}

function wt() {
    let {
        locale: e
    } = f(), {
        data: t,
        isError: n
    } = Ke(), [r, i] = (0, D.useState)(`endorse`), a = t ? .additions.length ? ? 0, o = t ? .deletions.length ? ? 0, s = a + o, c = [{
        icon: `＋`,
        value: a,
        label: `Additions`,
        sub: `Since last sync`,
        color: `#16a34a`
    }, {
        icon: `－`,
        value: o,
        label: `Deletions`,
        sub: `Since last sync`,
        color: `#dc2626`
    }, {
        icon: `❤️`,
        value: t ? .counts.lives_after ? ? 0,
        label: `Insured lives`,
        sub: `After this endorsement`
    }, {
        icon: `🗓️`,
        value: t ? .watermark ? q(t.watermark, e) : `Not synced`,
        label: `Last synced to insurer`,
        sub: `${s} pending`
    }];
    return (0, Y.jsxs)(`div`, {
        className: `screen active`,
        id: `ins-admin-manage`,
        children: [t ? (0, Y.jsx)(Ye, {
            tiles: c
        }) : n ? (0, Y.jsx)(Ye, {
            tiles: c.map(e => ({ ...e,
                value: `—`,
                sub: `Unavailable`,
                color: void 0
            }))
        }) : (0, Y.jsx)(`div`, {
            className: `ins-kpis`,
            children: (0, Y.jsx)($e, {
                count: 4
            })
        }), (0, Y.jsx)(`div`, {
            className: `ins-itabs`,
            children: [{
                id: `endorse`,
                label: `Endorsement`
            }, {
                id: `recon`,
                label: `Reconcile with insurer`
            }, {
                id: `all`,
                label: `All Members`
            }].map(e => (0, Y.jsx)(`button`, {
                type: `button`,
                className: `ins-itab${r===e.id?` active`:``}`,
                onClick: () => i(e.id),
                children: e.label
            }, e.id))
        }), r === `endorse` && (0, Y.jsx)(ct, {}), r === `recon` && (0, Y.jsx)(lt, {
            onBuildFromGaps: () => i(`endorse`)
        }), r === `all` && (0, Y.jsx)(Ct, {})]
    })
}

function Tt() {
    let [e, t] = (0, D.useState)(`details`), n = h(`insurance.ai`);
    return (0, Y.jsxs)(`div`, {
        className: `role-panel active`,
        id: `ins-admin`,
        children: [(0, Y.jsxs)(`div`, {
            className: `ins-hdr`,
            children: [(0, Y.jsxs)(`div`, {
                className: `ins-title`,
                children: [(0, Y.jsx)(`h2`, {
                    children: `Insurance`
                }), (0, Y.jsx)(`span`, {
                    className: `ins-pill`,
                    children: `Group Health`
                }), (0, Y.jsx)(`p`, {
                    children: `Configure your company group health policy and manage insured members & dependents.`
                })]
            }), (0, Y.jsxs)(`div`, {
                className: `ins-hdr-actions`,
                children: [n && (0, Y.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    onClick: () => t(`details`),
                    children: `✨ Import from document`
                }), (0, Y.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp bsm`,
                    onClick: () => t(`manage`),
                    children: `Manage members →`
                })]
            })]
        }), (0, Y.jsxs)(`div`, {
            className: `ins-subtabs`,
            children: [(0, Y.jsx)(`button`, {
                type: `button`,
                className: `ins-stab${e===`details`?` active`:``}`,
                onClick: () => t(`details`),
                children: `Insurance Details`
            }), (0, Y.jsx)(`button`, {
                type: `button`,
                className: `ins-stab${e===`manage`?` active`:``}`,
                onClick: () => t(`manage`),
                children: `Insurance Management`
            })]
        }), (0, Y.jsx)(`div`, {
            className: `ins-body`,
            children: e === `details` ? (0, Y.jsx)(Ge, {}) : (0, Y.jsx)(wt, {})
        })]
    })
}

function Et() {
    let {
        user: e
    } = u(), {
        data: t,
        isLoading: n,
        isError: r
    } = we();
    return (0, Y.jsxs)(`div`, {
        className: `role-panel active`,
        id: `ins-manager`,
        children: [(0, Y.jsx)(`div`, {
            className: `ins-hdr`,
            children: (0, Y.jsxs)(`div`, {
                className: `ins-title`,
                children: [(0, Y.jsx)(`h2`, {
                    children: `My Insurance`
                }), (0, Y.jsx)(`span`, {
                    className: `ins-pill`,
                    children: `Group Health`
                }), (0, Y.jsx)(`p`, {
                    children: `Your company-provided group health cover and insured dependents.`
                })]
            })
        }), (0, Y.jsxs)(`div`, {
            className: `ins-body`,
            children: [n && (0, Y.jsx)(`div`, {
                style: {
                    color: `var(--ink-muted)`,
                    fontSize: 13,
                    padding: 24
                },
                children: `Loading your insurance…`
            }), r && (0, Y.jsxs)(`div`, {
                className: `ins-empty`,
                children: [(0, Y.jsx)(`div`, {
                    className: `ic`,
                    children: `🛡️`
                }), (0, Y.jsx)(`h3`, {
                    children: `No active insurance`
                }), (0, Y.jsx)(`p`, {
                    style: {
                        fontSize: 12.5,
                        color: `var(--ink-muted)`
                    },
                    children: `We could not load your policy. Reach out to HR for details.`
                })]
            }), t && (0, Y.jsx)(Me, {
                data: t,
                name: e ? .name
            })]
        })]
    })
}
export {
    Tt as n, Ne as r, Et as t
};