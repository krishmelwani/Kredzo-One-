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
    T as i,
    p as a,
    t as o
} from "./useQuery-DNYBQ5CA.js";
import {
    t as s
} from "./useMutation-BkznPyBG.js";
import {
    n as c
} from "./client-CDgxSnfv.js";
import {
    E as l,
    S as u,
    T as d,
    g as f,
    t as p,
    v as m
} from "./useAuth-DkEkuI-s.js";
import {
    n as h
} from "./OrgLocaleProvider-DNA7X0rP.js";
import {
    n as g
} from "./Toast-3fL0CG5X.js";
import {
    a as _,
    m as v
} from "./ui-DNbO7hJK.js";
import {
    a as y
} from "./flags-cTElMGO7.js";
import "./flags-NQsAO1qb.js";
import {
    t as b
} from "./ConfirmDialog-DgihC2Up.js";
import {
    t as x
} from "./Modal-C3p2NS52.js";
import {
    d as S,
    f as C,
    g as w,
    h as T,
    l as E,
    m as D,
    o as O,
    r as k,
    s as A
} from "./schemas-0EXweDvc.js";
import {
    t as j
} from "./useDebounce-DbuPVcLN.js";
import {
    Si as M,
    vi as N,
    vo as P
} from "./index-BxvwRR6o.js";
import {
    t as F
} from "./proto-BD_StoX0.js";
import {
    i as I,
    n as ee,
    r as L,
    t as te
} from "./use-admins-Cq3C_y9O.js";
import {
    a as R,
    i as z,
    n as B,
    r as V,
    t as H
} from "./WorkWeekGrid-DMd-3VBc.js";
var U = e(t(), 1),
    W = `/kapi/v1/company/settings`;

function ne() {
    let e = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/);
    return e ? decodeURIComponent(e[1]) : ``
}
var G = class extends Error {
    status;
    body;
    constructor(e, t, n) {
        super(e), this.name = `SettingsApiError`, this.status = t, this.body = n
    }
};
async function K(e, t) {
    let n = await fetch(`${W}${e}`, {
            credentials: `include`,
            headers: {
                Accept: `application/json`
            }
        }),
        r = await n.json().catch(() => ({}));
    if (!n.ok) throw new G(r ? .error ? .message || typeof r ? .detail == `string` && r.detail || `GET ${e} → ${n.status}`, n.status, r);
    return t.parse(r.data)
}
async function q(e, t, n, r) {
    let i = await fetch(`${W}${t}`, {
            method: e,
            credentials: `include`,
            headers: {
                "Content-Type": `application/json`,
                "X-CSRFToken": ne(),
                Accept: `application/json`
            },
            body: n == null ? void 0 : JSON.stringify(n)
        }),
        a = await i.json().catch(() => ({}));
    if (!i.ok) throw new G(a ? .error ? .message || typeof a ? .detail == `string` && a.detail || `${e} ${t} → ${i.status}`, i.status, a);
    return r ? r.parse(a.data) : a.data
}
var re = O(O(k([`0`, `1`, `2`]))).length(5),
    ie = C({
        uu: T(),
        name: T(),
        description: T().default(``),
        is_default: A(),
        grid: re,
        employee_count: S().nullish()
    }),
    ae = C({
        employee_uu: T(),
        name: T(),
        employee_number: T().default(``),
        department: T().default(``),
        designation: T().default(``),
        location: T().default(``),
        rule_name: T().nullable(),
        rule_uu: T().nullable()
    }),
    J = C({
        id: S(),
        name: T()
    }),
    oe = C({
        departments: O(J),
        designations: O(J),
        locations: O(J)
    }),
    se = C({
        data: O(ae),
        total: S(),
        page: S(),
        pageSize: S(),
        filters: oe.optional()
    }),
    ce = C({
        employee_uus: O(T())
    }),
    le = C({
        job_id: T(),
        status: T(),
        total: S()
    }),
    ue = C({
        job_id: T(),
        status: k([`queued`, `running`, `done`, `failed`]),
        total: S(),
        processed: S().default(0),
        applied: S().default(0),
        errors: O(C({
            employee_uu: T(),
            error: T()
        })).default([])
    }),
    de = C({
        rules: O(ie),
        unassigned_count: S().nullish()
    }),
    fe = D(k([`attendance`, `leave`, `payroll`]), A()),
    pe = C({
        show_directory: A(),
        show_manager_directory: A(),
        show_email: A(),
        show_phone: A(),
        show_social: A(),
        show_work_location: A(),
        show_department: A(),
        show_designation: A(),
        vendor_payout: A(),
        comp_change_alert: A(),
        enable_payroll_view_access_manager: A(),
        is_hr_not_allowed: A(),
        show_dob: A(),
        show_marital_status: A(),
        available_hrs: O(C({
            id: T(),
            name: T()
        })),
        hr_vendor_admins: O(C({
            id: T(),
            name: T()
        }))
    }),
    me = C({
        granted: A(),
        derived: A(),
        editable: A().optional().default(!1)
    }),
    he = C({
        id: T(),
        name: T(),
        cells: O(me)
    }),
    ge = C({
        category: T(),
        perms: O(he)
    }),
    _e = C({
        roles: O(C({
            key: T(),
            name: T(),
            icon: T(),
            scope: T(),
            payroll: A(),
            description: T(),
            assigned: O(C({
                id: T(),
                name: T()
            }))
        })),
        capabilities: O(ge),
        matrix_editable: E(!1)
    }),
    ve = C({
        matrix: C({
            columns: O(T()),
            rows: O(C({
                name: T(),
                values: O(A())
            })),
            editable: E(!1)
        }),
        comp_change_alert: A()
    }),
    ye = C({
        support_granted: A(),
        start_time: T().nullable(),
        end_time: T().nullable()
    }),
    be = C({
        date: T().nullable(),
        description: T(),
        type: k([`cr`, `dr`]),
        amount: S(),
        balance: S()
    }),
    xe = C({
        connected: A(),
        ledger: O(be),
        start_date: T().default(``),
        end_date: T().default(``)
    }),
    Se = C({
        data: O(C({
            date: T().nullable(),
            message: T(),
            employee_count: S(),
            status: k([`ok`, `fail`])
        })),
        total: S(),
        page: S(),
        pageSize: S()
    }),
    Ce = C({
        connected: A(),
        status: T().optional(),
        registration_status: T().optional(),
        last_message: T().nullable().optional(),
        enabled: A().optional(),
        corp_id: T().nullable().optional(),
        user_id: T().nullable().optional(),
        token: T().nullable().optional(),
        valid_till: T().nullable().optional(),
        account_title: T().nullable().optional(),
        account_number: T().nullable().optional()
    }),
    we = C({
        registration_status: T(),
        message: T().default(``)
    }),
    Te = C({
        token: T().nullable(),
        valid_till: T().nullable(),
        message: T().default(``)
    }),
    Ee = C({
        accounts: O(C({
            id: S(),
            account_title: T().nullable(),
            account_number: T().nullable(),
            ifsc: T().nullable(),
            linked: A()
        }))
    }),
    De = C({
        status: E(!0),
        message: T().default(``)
    }),
    Oe = C({
        status: E(!1),
        message: T().default(``)
    });
C({
    status: T().transform(e => e.toUpperCase())
}), w([De, Oe]);
var ke = de,
    Ae = se,
    je = _e,
    Me = C({
        localization: C({
            timezone: T(),
            time_format: k([`12h`, `24h`]),
            date_format: k([`DD/MM/YYYY`, `MM/DD/YYYY`, `YYYY-MM-DD`, `DD-MMM-YYYY`]),
            currency: T(),
            currency_format: k([`en-IN`, `en-US`, `de-DE`, `fr-FR`])
        }),
        catalogs: C({
            timezones: O(C({
                id: T(),
                label: T()
            })),
            currencies: O(C({
                code: T(),
                symbol: T(),
                decimals: S(),
                default_format: T(),
                name: T()
            })),
            date_formats: O(T()),
            number_formats: O(T()),
            time_formats: O(T())
        })
    }),
    Ne = xe,
    Pe = Se,
    Fe = Ce,
    Y = 60 * 1e3;

function Ie() {
    return o({
        queryKey: [`settings`, `workweek`],
        queryFn: () => K(`/workweek/`, ke),
        staleTime: Y
    })
}

function Le(e) {
    let t = new URLSearchParams;
    for (let n of [`search`, `department`, `designation`, `location`, `rule`]) {
        let r = e[n] ? .trim();
        r && t.set(n, r)
    }
    return t
}

function Re(e = 1, t = {}, n = !0) {
    let r = Le(t);
    return r.set(`page`, String(e)), o({
        queryKey: [`settings`, `workweek`, `assignments`, r.toString()],
        queryFn: () => K(`/workweek/assignments/?${r}`, Ae),
        staleTime: Y,
        placeholderData: i,
        enabled: n
    })
}

function ze(e = !0) {
    return o({
        queryKey: [`settings`, `workweek-assignment-filters`],
        queryFn: () => K(`/workweek/assignments/?facets=1&pageSize=1`, Ae).then(e => e.filters ? ? null),
        staleTime: Y,
        enabled: e
    })
}

function Be(e) {
    let t = Le(e);
    return t.set(`ids_only`, `1`), K(`/workweek/assignments/?${t}`, ce).then(e => e.employee_uus)
}
var Ve = 1500,
    He = 300 * 1e3,
    Ue = 3,
    We = class extends Error {
        constructor() {
            super(`The assignment is still running in the background. Check back in a few minutes.`), this.name = `AssignJobTimeoutError`
        }
    };

function Ge(e) {
    return K(`/workweek/assignments/jobs/${encodeURIComponent(e)}/`, ue)
}
var Ke = e => new Promise(t => {
    setTimeout(t, e)
});
async function qe(e, t, {
    intervalMs: n = Ve,
    limitMs: r = He
} = {}) {
    let i = Math.max(1, Math.ceil(r / n)),
        a = 0;
    for (let r = 0; r < i; r += 1) {
        await Ke(n);
        let r;
        try {
            r = await Ge(e)
        } catch (e) {
            if (a += 1, a > Ue || e instanceof G && e.status === 404) throw e;
            continue
        }
        if (a = 0, t ? .(r), r.status === `done` || r.status === `failed`) return r
    }
    throw new We
}

function Je() {
    let e = a(),
        t = () => e.invalidateQueries({
            queryKey: [`settings`, `workweek`]
        });
    return {
        create: s({
            mutationFn: e => q(`POST`, `/workweek/`, e),
            onSuccess: t
        }),
        update: s({
            mutationFn: e => q(`PUT`, `/workweek/`, e),
            onSuccess: t
        }),
        remove: s({
            mutationFn: e => q(`DELETE`, `/workweek/`, {
                uu: e
            }),
            onSuccess: t
        }),
        assign: s({
            mutationFn: e => q(`POST`, `/workweek/assignments/`, e, le)
        }),
        setDefault: s({
            mutationFn: ({
                uu: e,
                effective_date: t
            }) => q(`POST`, `/workweek/${encodeURIComponent(e)}/set-default/`, {
                effective_date: t
            }),
            onSuccess: t
        }),
        invalidate: t
    }
}

function Ye() {
    return o({
        queryKey: [`settings`, `modules`],
        queryFn: () => K(`/modules/`, fe),
        staleTime: Y
    })
}

function Xe() {
    let e = a();
    return s({
        mutationFn: e => q(`PUT`, `/modules/`, e),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`settings`, `modules`]
        })
    })
}

function Ze() {
    return o({
        queryKey: [`settings`, `localization`],
        queryFn: () => K(`/localization/`, Me),
        staleTime: Y
    })
}

function Qe() {
    let e = a();
    return s({
        mutationFn: e => q(`PUT`, `/localization/`, e),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`settings`, `localization`]
        })
    })
}

function $e() {
    return o({
        queryKey: [`settings`, `controls`],
        queryFn: () => K(`/controls/`, pe),
        staleTime: Y
    })
}

function et() {
    let e = a(),
        t = () => e.invalidateQueries({
            queryKey: [`settings`, `controls`]
        });
    return {
        setControl: s({
            mutationFn: e => q(`PUT`, `/controls/`, e),
            onSuccess: t
        }),
        promoteHrs: s({
            mutationFn: e => q(`PUT`, `/controls/hr-vendor-admins/`, {
                ids: e
            }),
            onSuccess: t
        }),
        demoteHr: s({
            mutationFn: e => q(`DELETE`, `/controls/hr-vendor-admins/`, {
                id: e
            }),
            onSuccess: t
        })
    }
}

function tt() {
    return o({
        queryKey: [`settings`, `roles`],
        queryFn: () => K(`/roles/`, je),
        staleTime: Y
    })
}

function nt() {
    let e = a();
    return s({
        mutationFn: e => q(`PATCH`, `/roles/`, e),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`settings`, `roles`]
        })
    })
}

function rt() {
    return o({
        queryKey: [`settings`, `notifications`],
        queryFn: () => K(`/notifications/`, ve),
        staleTime: Y
    })
}

function it() {
    return o({
        queryKey: [`settings`, `support`],
        queryFn: () => K(`/support-access/`, ye),
        staleTime: Y
    })
}

function at() {
    let e = a();
    return s({
        mutationFn: e => q(`POST`, `/support-access/`, e),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`settings`, `support`]
        })
    })
}

function ot() {
    return o({
        queryKey: [`settings`, `bank`, `kredpay`],
        queryFn: () => K(`/bank/kredpay/`, Ne),
        staleTime: Y
    })
}

function st(e = 1) {
    return o({
        queryKey: [`settings`, `bank`, `kredpay`, `logs`, e],
        queryFn: () => K(`/bank/kredpay/logs/?page=${e}`, Pe),
        staleTime: Y
    })
}

function ct(e = {}) {
    return o({
        enabled: e.enabled ? ? !0,
        queryKey: [`settings`, `bank`, `icici`],
        queryFn: () => K(`/bank/icici/details/`, Fe),
        staleTime: Y
    })
}

function lt(e = 1) {
    return o({
        queryKey: [`settings`, `bank`, `icici`, `logs`, e],
        queryFn: () => K(`/bank/icici/logs/?page=${e}`, Pe),
        staleTime: Y
    })
}

function X(e) {
    let t = a();
    return s({
        mutationFn: e,
        onSettled: () => {
            for (let e of [
                    [`settings`, `bank`, `icici`, `accounts`],
                    [`payroll`, `settings`, `bank-integration`],
                    [`payroll`, `payout`]
                ]) t.invalidateQueries({
                queryKey: e
            });
            return t.invalidateQueries({
                queryKey: [`settings`, `bank`, `icici`],
                exact: !0
            })
        }
    })
}
var ut = () => X(e => q(`POST`, `/bank/icici/register/`, e, we)),
    dt = () => X(() => q(`POST`, `/bank/icici/refresh/`, {}, we)),
    ft = () => X(() => q(`POST`, `/bank/icici/disable/`, {}, we)),
    pt = () => X(e => q(`PUT`, `/bank/icici/token/`, e, Te)),
    mt = () => X(e => q(`POST`, `/bank/icici/accounts/select/`, e, we));

function ht(e) {
    return o({
        queryKey: [`settings`, `bank`, `icici`, `accounts`],
        queryFn: () => K(`/bank/icici/accounts/`, Ee),
        staleTime: Y,
        enabled: e
    })
}
var Z = n(),
    gt = V,
    _t = R,
    vt = H,
    yt = B,
    bt = (e, t) => t == null ? e : `${e} (${t})`,
    xt = e => `${e} ${e===1?`employee`:`employees`}`;

function St({
    active: e
}) {
    let {
        data: t
    } = Ie(), {
        create: n,
        update: r,
        remove: i,
        setDefault: a
    } = Je(), {
        toast: o
    } = g(), s = t ? .rules ? ? [], [c, l] = (0, U.useState)(`create`), [u, d] = (0, U.useState)(null), [f, p] = (0, U.useState)(null), [m, h] = (0, U.useState)(!1), [_, v] = (0, U.useState)([]), [y, S] = (0, U.useState)(``), [C, w] = (0, U.useState)(``), [T, E] = (0, U.useState)(!1), [D, O] = (0, U.useState)(null), [k, A] = (0, U.useState)(null), [j, M] = (0, U.useState)(``), N = (0, U.useMemo)(() => s.find(e => e.uu === u) ? ? s[0] ? ? null, [s, u]), P = f ? ? N, F = e => {
        p(null), d(e.uu), h(!1)
    }, I = e => {
        v(e.grid.map(e => [...e])), S(e.name), w(e.description), h(!0)
    }, ee = e => {
        let t = z.find(t => t.key === e),
            n = _t(t ? t.rows : [`wwwwwwo`, `wwwwwwo`, `wwwwwwo`, `wwwwwwo`, `wwwwwwo`]);
        p({
            name: t ? t.name : `Custom Rule`,
            description: t ? `This rule sets a work week with ${t.desc.charAt(0).toLowerCase()}${t.desc.slice(1)}` : `Custom work-week rule.`,
            grid: n
        }), v(n.map(e => [...e])), S(t ? t.name : `Custom Rule`), w(t ? `This rule sets a work week with ${t.desc.charAt(0).toLowerCase()}${t.desc.slice(1)}` : `Custom work-week rule.`), h(!0), d(null), E(!1)
    }, L = (e, t) => v(n => n.map((n, r) => r === e ? n.map((e, n) => n === t ? gt[e] : e) : n)), te = () => {
        if (!y.trim()) {
            o({
                variant: `error`,
                title: `Rule name is required.`
            });
            return
        }
        f ? n.mutate({
            name: y.trim(),
            description: C.trim(),
            grid: _
        }, {
            onSuccess: () => {
                p(null), h(!1), o({
                    variant: `success`,
                    title: `Work week rule created`
                })
            },
            onError: e => o({
                variant: `error`,
                title: e instanceof Error ? e.message : `Create failed`
            })
        }) : N && r.mutate({
            uu: N.uu,
            name: y.trim(),
            description: C.trim(),
            grid: _
        }, {
            onSuccess: () => {
                h(!1), o({
                    variant: `success`,
                    title: `Work week saved`
                })
            },
            onError: e => o({
                variant: `error`,
                title: e instanceof Error ? e.message : `Save failed`
            })
        })
    }, R = e => n.mutate({
        name: `${e.name} Copy`,
        description: e.description,
        grid: e.grid
    }, {
        onSuccess: () => o({
            variant: `success`,
            title: `Rule duplicated`
        }),
        onError: e => o({
            variant: `error`,
            title: e instanceof Error ? e.message : `Duplicate failed`
        })
    }), B = e => O(e), V = e => i.mutate(e.uu, {
        onSuccess: () => {
            d(null), O(null), o({
                variant: `success`,
                title: `Rule deleted`
            })
        },
        onError: e => {
            O(null), o({
                variant: `error`,
                title: e instanceof Error ? e.message : `Delete failed`
            })
        }
    }), H = () => {
        if (!k) return;
        if (!j) {
            o({
                variant: `error`,
                title: `Pick an effective date.`
            });
            return
        }
        let [e, t, n] = j.split(`-`);
        a.mutate({
            uu: k.uu,
            effective_date: `${n}/${t}/${e}`
        }, {
            onSuccess: () => {
                o({
                    variant: `success`,
                    title: `"${k.name}" is now the company default`
                }), A(null)
            },
            onError: e => o({
                variant: `error`,
                title: e instanceof Error ? e.message : `Set default failed`
            })
        })
    }, W = m ? _ : P ? .grid ? ? [];
    return (0, Z.jsxs)(Z.Fragment, {
        children: [(0, Z.jsxs)(`div`, {
            className: `set-pane-h`,
            children: [(0, Z.jsxs)(`div`, {
                children: [(0, Z.jsx)(`div`, {
                    className: `set-pane-t`,
                    children: `Work Week`
                }), (0, Z.jsx)(`div`, {
                    className: `set-pane-s`,
                    children: `Create work-week rules and assign them to employees.`
                })]
            }), (0, Z.jsxs)(`div`, {
                className: `set-itabs`,
                children: [(0, Z.jsx)(`button`, {
                    className: `set-itab${c===`create`?` active`:``}`,
                    onClick: () => l(`create`),
                    children: `Create`
                }), (0, Z.jsx)(`button`, {
                    className: `set-itab${c===`assign`?` active`:``}`,
                    onClick: () => l(`assign`),
                    children: `Assign`
                })]
            })]
        }), c === `create` ? (0, Z.jsxs)(`div`, {
            className: `ww-create`,
            children: [(0, Z.jsxs)(`div`, {
                className: `ww-rail`,
                children: [s.map(e => (0, Z.jsxs)(`div`, {
                    className: `ww-rule${!f&&N?.uu===e.uu?` active`:``}`,
                    onClick: () => F(e),
                    children: [(0, Z.jsx)(`span`, {
                        className: `ww-rule-dot${e.is_default?` def`:``}`
                    }), (0, Z.jsxs)(`div`, {
                        className: `ww-rule-body`,
                        children: [(0, Z.jsxs)(`div`, {
                            className: `ww-rule-name`,
                            children: [e.name, e.is_default && (0, Z.jsx)(`span`, {
                                className: `ww-rule-star`,
                                children: ` ★ DEFAULT`
                            })]
                        }), (0, Z.jsx)(`div`, {
                            className: `ww-rule-emp`,
                            children: e.employee_count == null ? `5-week cycle` : xt(e.employee_count)
                        })]
                    }), (0, Z.jsxs)(`div`, {
                        className: `ww-rule-acts`,
                        children: [(0, Z.jsx)(`button`, {
                            title: `Duplicate`,
                            onClick: t => {
                                t.stopPropagation(), R(e)
                            },
                            children: `⧉`
                        }), !e.is_default && (0, Z.jsx)(`button`, {
                            title: `Delete`,
                            onClick: t => {
                                t.stopPropagation(), B(e)
                            },
                            children: `🗑`
                        })]
                    })]
                }, e.uu)), (0, Z.jsx)(`button`, {
                    className: `ww-new`,
                    onClick: () => E(!0),
                    children: `＋ Create New Rule`
                })]
            }), (0, Z.jsx)(`div`, {
                className: `ww-detail`,
                children: P ? (0, Z.jsxs)(Z.Fragment, {
                    children: [(0, Z.jsxs)(`div`, {
                        className: `ww-det-head`,
                        children: [(0, Z.jsxs)(`div`, {
                            className: `ww-det-headl`,
                            children: [(0, Z.jsxs)(`div`, {
                                className: `ww-det-name`,
                                children: [m ? y || `New rule` : P.name, !f && N ? .is_default && (0, Z.jsx)(`span`, {
                                    className: `ww-def-badge`,
                                    children: ` ★ Default`
                                })]
                            }), (0, Z.jsx)(`div`, {
                                className: `ww-det-sub`,
                                children: `weekly-off pattern over a 5-week cycle`
                            })]
                        }), !f && N && (0, Z.jsxs)(`div`, {
                            className: `ww-det-actions`,
                            children: [N.is_default ? (0, Z.jsx)(`span`, {
                                className: `ww-def`,
                                children: `✓ Company Default`
                            }) : (0, Z.jsx)(`button`, {
                                className: `btn bs bsm`,
                                disabled: a.isPending,
                                onClick: () => {
                                    M(``), A(N)
                                },
                                children: `☆ Set as Default`
                            }), (0, Z.jsx)(`button`, {
                                className: `btn bs bsm`,
                                onClick: () => R(N),
                                children: `⧉ Duplicate`
                            }), !N.is_default && (0, Z.jsx)(`button`, {
                                className: `btn bs bsm`,
                                title: `Delete rule`,
                                onClick: () => B(N),
                                children: `🗑`
                            })]
                        })]
                    }), (0, Z.jsxs)(`div`, {
                        className: `ww-sec`,
                        children: [(0, Z.jsxs)(`div`, {
                            className: `ww-sec-h`,
                            children: [`Overview `, (0, Z.jsx)(`span`, {
                                className: `ww-edit`,
                                title: `Edit`,
                                onClick: () => m ? h(!1) : N && I(N),
                                children: m ? `✕` : `✎`
                            })]
                        }), m ? (0, Z.jsxs)(Z.Fragment, {
                            children: [(0, Z.jsx)(`div`, {
                                className: `ww-f-lbl`,
                                children: `Rule Name`
                            }), (0, Z.jsx)(`input`, {
                                className: `form-input`,
                                value: y,
                                onChange: e => S(e.target.value),
                                style: {
                                    marginBottom: 12
                                }
                            }), (0, Z.jsx)(`div`, {
                                className: `ww-f-lbl`,
                                children: `Description`
                            }), (0, Z.jsx)(`textarea`, {
                                className: `form-input`,
                                rows: 2,
                                value: C,
                                onChange: e => w(e.target.value)
                            })]
                        }) : (0, Z.jsxs)(Z.Fragment, {
                            children: [(0, Z.jsx)(`div`, {
                                className: `ww-f-lbl`,
                                children: `Rule Name`
                            }), (0, Z.jsx)(`div`, {
                                className: `ww-f-val`,
                                children: P.name
                            }), (0, Z.jsx)(`div`, {
                                className: `ww-f-lbl`,
                                children: `Description`
                            }), (0, Z.jsx)(`div`, {
                                className: `ww-f-val`,
                                children: P.description
                            })]
                        })]
                    }), (0, Z.jsxs)(`div`, {
                        className: `ww-sec`,
                        children: [(0, Z.jsx)(`div`, {
                            className: `ww-sec-h`,
                            children: `Rule Settings`
                        }), (0, Z.jsx)(vt, {
                            grid: W,
                            editable: m,
                            onCycle: L
                        }), (0, Z.jsxs)(`div`, {
                            className: `ww-legend`,
                            children: [(0, Z.jsxs)(`span`, {
                                children: [(0, Z.jsx)(`i`, {
                                    style: {
                                        background: `#22c55e`
                                    }
                                }), `Working Day`]
                            }), (0, Z.jsxs)(`span`, {
                                children: [(0, Z.jsx)(`i`, {
                                    style: {
                                        background: `#ef4444`
                                    }
                                }), `Weekly Off`]
                            }), (0, Z.jsxs)(`span`, {
                                children: [(0, Z.jsx)(`i`, {
                                    style: {
                                        background: `#eab308`
                                    }
                                }), `Half Day`]
                            })]
                        }), (0, Z.jsx)(`div`, {
                            className: `ww-hint`,
                            children: `Click a day to cycle: Working Day → Half Day → Weekly Off.`
                        })]
                    }), m && (0, Z.jsxs)(`div`, {
                        className: `ww-foot`,
                        children: [(0, Z.jsx)(`button`, {
                            className: `btn bs bsm`,
                            onClick: () => {
                                h(!1), p(null)
                            },
                            children: `Cancel`
                        }), (0, Z.jsx)(`button`, {
                            className: `btn bp bsm`,
                            disabled: n.isPending || r.isPending,
                            onClick: te,
                            children: `Save`
                        })]
                    })]
                }) : (0, Z.jsx)(`div`, {
                    style: {
                        color: `var(--ink-muted)`,
                        fontSize: 13
                    },
                    children: `No work-week rules yet — create one.`
                })
            })]
        }) : (0, Z.jsx)(Tt, {
            active: e && c === `assign`,
            rules: s,
            unassigned: t ? .unassigned_count
        }), (0, Z.jsx)(b, {
            open: D !== null,
            title: `Delete Work Week Rule`,
            message: `Delete the rule "${D?.name??``}"? Employees assigned to it fall back to the company default. This cannot be undone.`,
            confirmLabel: `Delete`,
            onConfirm: () => D && V(D),
            onCancel: () => O(null)
        }), (0, Z.jsxs)(x, {
            open: k !== null,
            onOpenChange: e => {
                e || A(null)
            },
            icon: `★`,
            title: `Set Company Default`,
            subtitle: `Make "${k?.name??``}" the company default work week.`,
            footer: (0, Z.jsxs)(Z.Fragment, {
                children: [(0, Z.jsx)(`button`, {
                    className: `btn bs`,
                    onClick: () => A(null),
                    children: `Cancel`
                }), (0, Z.jsx)(`button`, {
                    className: `btn bp`,
                    disabled: a.isPending,
                    onClick: H,
                    children: a.isPending ? `Applying…` : `Set as Default`
                })]
            }),
            children: [(0, Z.jsxs)(`div`, {
                style: {
                    fontSize: 13,
                    color: `var(--ink-muted)`,
                    marginBottom: 12
                },
                children: [`This rule will be assigned to `, (0, Z.jsx)(`b`, {
                    children: `all active employees`
                }), ` from the effective date, replacing their current work-week rule. New joiners will also get this rule.`]
            }), (0, Z.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, Z.jsx)(`label`, {
                    className: `form-label`,
                    children: `Effective Date`
                }), (0, Z.jsx)(`input`, {
                    className: `form-input`,
                    type: `date`,
                    value: j,
                    onChange: e => M(e.target.value)
                })]
            })]
        }), (0, Z.jsx)(x, {
            open: T,
            onOpenChange: E,
            icon: `🗓`,
            title: `New Work Week Rule`,
            subtitle: `Start from a standard week-off pattern, then fine-tune any day.`,
            children: (0, Z.jsxs)(`div`, {
                className: `ww-preset-grid`,
                children: [z.map(e => (0, Z.jsxs)(`button`, {
                    className: `ww-preset`,
                    onClick: () => ee(e.key),
                    children: [(0, Z.jsx)(`div`, {
                        className: `ww-preset-t`,
                        children: e.name
                    }), (0, Z.jsx)(`div`, {
                        className: `ww-preset-d`,
                        children: e.desc
                    }), (0, Z.jsx)(yt, {
                        row: e.rows[0]
                    })]
                }, e.key)), (0, Z.jsxs)(`button`, {
                    className: `ww-preset custom`,
                    onClick: () => ee(`custom`),
                    children: [(0, Z.jsx)(`div`, {
                        className: `ww-preset-t`,
                        style: {
                            color: `var(--accent)`
                        },
                        children: `＋ Custom week off`
                    }), (0, Z.jsx)(`div`, {
                        className: `ww-preset-d`,
                        children: `Build your own pattern from a blank grid.`
                    })]
                })]
            })
        })]
    })
}
var Ct = 5e3,
    wt = [{
        key: `department`,
        label: `All departments`,
        options: `departments`
    }, {
        key: `designation`,
        label: `All designations`,
        options: `designations`
    }, {
        key: `location`,
        label: `All locations`,
        options: `locations`
    }];

function Tt({
    active: e,
    rules: t,
    unassigned: n
}) {
    let [r, i] = (0, U.useState)(``), a = j(r, 300), [o, s] = (0, U.useState)({
        search: ``,
        page: 1
    }), c = o.search === a ? o.page : o.holdFor === a ? o.holdPage ? ? 1 : 1, l = e => s({
        search: a,
        page: typeof e == `function` ? e(c) : e
    }), [u, d] = (0, U.useState)({
        department: ``,
        designation: ``,
        location: ``,
        rule: ``
    }), f = u.rule === `none` || t.some(e => e.uu === u.rule) ? u.rule : ``, p = (0, U.useMemo)(() => ({
        search: a,
        ...u,
        rule: f
    }), [a, u, f]), {
        data: m,
        isLoading: h,
        isError: _,
        isPlaceholderData: v
    } = Re(c, p, e), {
        data: y
    } = ze(e), {
        assign: b,
        invalidate: S
    } = Je(), {
        toast: C
    } = g(), [w, T] = (0, U.useState)(new Set), [E, D] = (0, U.useState)(!1), O = (0, U.useRef)(0), [k, A] = (0, U.useState)(!1), [M, N] = (0, U.useState)(null), [P, F] = (0, U.useState)(!1), [I, ee] = (0, U.useState)(``), [L, te] = (0, U.useState)(``);
    if (!e) return null;
    let R = m ? .data ? ? [],
        z = m ? .total ? ? 0,
        B = m ? Math.max(1, Math.ceil(m.total / m.pageSize)) : 1,
        V = R.length > 0 && R.every(e => w.has(e.employee_uu)),
        H = v || r !== a,
        W = H || E,
        ne = e => T(t => {
            let n = new Set(t);
            return n.has(e) ? n.delete(e) : n.add(e), n
        }),
        G = () => T(e => {
            let t = new Set(e);
            return R.forEach(e => V ? t.delete(e.employee_uu) : t.add(e.employee_uu)), t
        }),
        K = () => {
            O.current += 1, T(new Set)
        },
        q = e => {
            i(e), s({
                search: e,
                page: 1,
                holdFor: a,
                holdPage: c
            }), K()
        },
        re = (e, t) => {
            d(n => ({ ...n,
                [e]: t
            })), l(1), K()
        },
        ie = () => {
            let e = O.current;
            D(!0), Be(p).then(t => {
                e === O.current && T(e => new Set([...e, ...t]))
            }).catch(t => {
                e === O.current && C({
                    variant: `error`,
                    title: t instanceof Error ? t.message : `Could not select all`
                })
            }).finally(() => D(!1))
        },
        ae = async () => {
            if (k) return;
            if (!I) {
                C({
                    variant: `error`,
                    title: `Pick a work-week rule.`
                });
                return
            }
            if (!L) {
                C({
                    variant: `error`,
                    title: `Pick an effective date.`
                });
                return
            }
            let [e, t, n] = L.split(`-`), r = [...w];
            A(!0), N({
                done: 0,
                total: r.length
            });
            let i = new Set,
                a = [],
                o = 0;
            try {
                for (let s = 0; s < r.length; s += Ct) {
                    let c = r.slice(s, s + Ct),
                        l = await qe((await b.mutateAsync({
                            effective_date: `${n}/${t}/${e}`,
                            assignments: c.map(e => ({
                                employee_uu: e,
                                rule_uu: I
                            }))
                        })).job_id, e => N({
                            done: s + e.processed,
                            total: r.length
                        }));
                    if (o += l.applied, l.status === `failed`) throw a.push(...l.errors.map(e => e.employee_uu)), Error(`The assignment stopped part-way. Try again.`);
                    a.push(...l.errors.map(e => e.employee_uu)), c.forEach(e => i.add(e))
                }
            } catch (e) {
                if (e instanceof We) C({
                    variant: `info`,
                    title: e.message
                });
                else {
                    let t = new Set(a);
                    T(new Set(r.filter(e => !i.has(e) || t.has(e)))), C({
                        variant: `error`,
                        title: `Assigned ${o} of ${r.length}. ${e instanceof Error?e.message:`Assign failed`}`
                    })
                }
                return
            } finally {
                A(!1), N(null), S()
            }
            if (a.length) {
                T(new Set(a)), C({
                    variant: `error`,
                    title: `Assigned ${r.length-a.length} of ${r.length}; ${a.length} could not be assigned and are still selected.`
                });
                return
            }
            F(!1), T(new Set), C({
                variant: `success`,
                title: `Assigned to ${r.length} employee(s)`
            })
        },
        J = M ? `Assigning… ${M.done} of ${M.total}` : `Assigning…`;
    return (0, Z.jsxs)(Z.Fragment, {
        children: [(0, Z.jsxs)(`div`, {
            className: `uni-bar`,
            children: [(0, Z.jsx)(`input`, {
                className: `uni-search`,
                placeholder: `Search by name or ID…`,
                value: r,
                disabled: E,
                onChange: e => q(e.target.value)
            }), wt.map(e => (0, Z.jsxs)(`select`, {
                className: `form-input`,
                style: {
                    width: `auto`,
                    minWidth: 150
                },
                "aria-label": e.label,
                disabled: E,
                value: u[e.key],
                onChange: t => re(e.key, t.target.value),
                children: [(0, Z.jsx)(`option`, {
                    value: ``,
                    children: e.label
                }), (y ? .[e.options] ? ? []).map(e => (0, Z.jsx)(`option`, {
                    value: String(e.id),
                    children: e.name || `—`
                }, e.id))]
            }, e.key)), (0, Z.jsxs)(`select`, {
                className: `form-input`,
                style: {
                    width: `auto`,
                    minWidth: 150
                },
                "aria-label": `All work week rules`,
                disabled: E,
                value: f,
                onChange: e => re(`rule`, e.target.value),
                children: [(0, Z.jsx)(`option`, {
                    value: ``,
                    children: `All work week rules`
                }), t.map(e => (0, Z.jsx)(`option`, {
                    value: e.uu,
                    children: bt(`${e.name}${e.is_default?` ★`:``}`, e.employee_count)
                }, e.uu)), (0, Z.jsx)(`option`, {
                    value: `none`,
                    children: bt(`No rule assigned`, n)
                })]
            }), (0, Z.jsx)(`span`, {
                className: `uni-mid`
            }), (0, Z.jsxs)(`span`, {
                className: `ww-asg-sel`,
                children: [w.size, ` selected`]
            }), w.size > 0 && (0, Z.jsx)(`button`, {
                className: `btn bs bsm`,
                onClick: K,
                children: `Clear`
            }), (0, Z.jsx)(`button`, {
                className: `btn bs bsm`,
                disabled: z === 0 || E || H,
                onClick: ie,
                children: E ? `Selecting…` : `Select all ${z}`
            }), (0, Z.jsx)(`button`, {
                className: `btn bp bsm`,
                disabled: w.size === 0 || E || k,
                onClick: () => F(!0),
                children: k ? J : `＋ Assign Work Week`
            })]
        }), (0, Z.jsxs)(`div`, {
            className: `set-card`,
            style: {
                padding: `6px 6px 12px`
            },
            children: [(0, Z.jsx)(`div`, {
                className: `set-tbl-wrap`,
                children: (0, Z.jsxs)(`table`, {
                    className: `set-tbl no-std`,
                    children: [(0, Z.jsx)(`thead`, {
                        children: (0, Z.jsxs)(`tr`, {
                            children: [(0, Z.jsx)(`th`, {
                                style: {
                                    width: 34,
                                    textAlign: `center`
                                },
                                children: (0, Z.jsx)(`input`, {
                                    type: `checkbox`,
                                    "aria-label": `Select this page`,
                                    checked: V,
                                    disabled: R.length === 0 || W,
                                    onChange: G
                                })
                            }), (0, Z.jsx)(`th`, {
                                children: `ID`
                            }), (0, Z.jsx)(`th`, {
                                children: `Employee Name`
                            }), (0, Z.jsx)(`th`, {
                                children: `Department`
                            }), (0, Z.jsx)(`th`, {
                                children: `Location`
                            }), (0, Z.jsx)(`th`, {
                                children: `Rules Applied`
                            })]
                        })
                    }), (0, Z.jsx)(`tbody`, {
                        children: h ? (0, Z.jsx)(`tr`, {
                            children: (0, Z.jsx)(`td`, {
                                colSpan: 6,
                                style: {
                                    textAlign: `center`,
                                    padding: 20,
                                    color: `var(--ink-muted)`
                                },
                                children: `Loading…`
                            })
                        }) : _ && !m ? (0, Z.jsx)(`tr`, {
                            children: (0, Z.jsx)(`td`, {
                                colSpan: 6,
                                style: {
                                    textAlign: `center`,
                                    padding: 20,
                                    color: `var(--ink-muted)`
                                },
                                children: `Couldn't load employees. Try again.`
                            })
                        }) : R.length === 0 ? (0, Z.jsx)(`tr`, {
                            children: (0, Z.jsx)(`td`, {
                                colSpan: 6,
                                style: {
                                    textAlign: `center`,
                                    padding: 20,
                                    color: `var(--ink-muted)`
                                },
                                children: `No employees`
                            })
                        }) : R.map(e => (0, Z.jsxs)(`tr`, {
                            children: [(0, Z.jsx)(`td`, {
                                style: {
                                    textAlign: `center`
                                },
                                children: (0, Z.jsx)(`input`, {
                                    type: `checkbox`,
                                    "aria-label": `Select ${e.name}`,
                                    checked: w.has(e.employee_uu),
                                    disabled: W,
                                    onChange: () => ne(e.employee_uu)
                                })
                            }), (0, Z.jsx)(`td`, {
                                children: e.employee_number
                            }), (0, Z.jsx)(`td`, {
                                children: e.name
                            }), (0, Z.jsx)(`td`, {
                                children: e.department || `—`
                            }), (0, Z.jsx)(`td`, {
                                children: e.location || `—`
                            }), (0, Z.jsx)(`td`, {
                                children: (0, Z.jsx)(`span`, {
                                    className: `chip ci`,
                                    children: e.rule_name || `—`
                                })
                            })]
                        }, e.employee_uu))
                    })]
                })
            }), B > 1 && (0, Z.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    justifyContent: `flex-end`,
                    padding: `8px 10px`,
                    alignItems: `center`
                },
                children: [(0, Z.jsx)(`button`, {
                    className: `btn bs bxs`,
                    disabled: c <= 1,
                    onClick: () => l(e => e - 1),
                    children: `‹ Prev`
                }), (0, Z.jsxs)(`span`, {
                    style: {
                        fontSize: 12,
                        color: `var(--ink-muted)`
                    },
                    children: [`Page `, c, ` / `, B]
                }), (0, Z.jsx)(`button`, {
                    className: `btn bs bxs`,
                    disabled: c >= B,
                    onClick: () => l(e => e + 1),
                    children: `Next ›`
                })]
            })]
        }), (0, Z.jsxs)(x, {
            open: P,
            onOpenChange: F,
            icon: `📅`,
            title: `Assign Work Week`,
            subtitle: `Apply a work week rule to ${w.size} selected employee(s).`,
            footer: (0, Z.jsxs)(Z.Fragment, {
                children: [(0, Z.jsx)(`button`, {
                    className: `btn bs`,
                    onClick: () => F(!1),
                    children: k ? `Close` : `Cancel`
                }), (0, Z.jsx)(`button`, {
                    className: `btn bp`,
                    disabled: k,
                    onClick: ae,
                    children: k ? J : `Assign`
                })]
            }),
            children: [(0, Z.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, Z.jsx)(`label`, {
                    className: `form-label`,
                    children: `Work Week Rule`
                }), (0, Z.jsxs)(`select`, {
                    className: `form-input`,
                    value: I,
                    disabled: k,
                    onChange: e => ee(e.target.value),
                    children: [(0, Z.jsx)(`option`, {
                        value: ``,
                        children: `Select a rule…`
                    }), t.map(e => (0, Z.jsx)(`option`, {
                        value: e.uu,
                        children: e.name
                    }, e.uu))]
                })]
            }), (0, Z.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, Z.jsx)(`label`, {
                    className: `form-label`,
                    children: `Effective Date`
                }), (0, Z.jsx)(`input`, {
                    className: `form-input`,
                    type: `date`,
                    value: L,
                    disabled: k,
                    onChange: e => te(e.target.value)
                })]
            })]
        })]
    })
}
var Et = 1234567.89;

function Dt() {
    let {
        data: e,
        isLoading: t,
        isError: n
    } = Ze(), r = Qe(), {
        setLocale: i
    } = h(), [a, o] = (0, U.useState)(null), [s, c] = (0, U.useState)(!1), [p, g] = (0, U.useState)(``), [_, v] = (0, U.useState)(null), [y, b] = (0, U.useState)(!1);
    (0, U.useEffect)(() => {
        e && !a && o(e.localization)
    }, [e, a]);
    let S = (0, U.useMemo)(() => a ? l(a) : null, [a]),
        C = (0, U.useMemo)(() => {
            if (!S) return null;
            let e = d(new Date, S.timezone);
            return {
                date: f(e, S),
                time: u(e, S),
                money: m(Et, S)
            }
        }, [S]);
    if (n) return kt((0, Z.jsx)(`div`, {
        className: `set-card`,
        style: {
            color: `var(--ink-muted)`,
            padding: 20
        },
        children: `Failed to load localization settings.`
    }));
    if (t || !e || !a) return kt((0, Z.jsx)(`div`, {
        className: `set-card`,
        style: {
            color: `var(--ink-muted)`,
            padding: 20
        },
        children: `Loading…`
    }));
    let w = e.catalogs,
        T = a.currency !== e.localization.currency,
        E = JSON.stringify(a) !== JSON.stringify(e.localization),
        D = (e, t) => {
            b(!1), v(null), o(n => {
                if (!n) return n;
                let r = { ...n,
                    [e]: t
                };
                if (e === `currency`) {
                    let e = w.currencies.find(e => e.code === t);
                    e && w.number_formats.includes(e.default_format) && (r.currency_format = e.default_format)
                }
                return r
            })
        },
        O = e => {
            v(null), r.mutate(e ? { ...a,
                confirm_currency: e
            } : a, {
                onSuccess: () => {
                    c(!1), g(``), b(!0), i(a)
                },
                onError: e => {
                    c(!1), v(e instanceof G ? e.message : `Failed to save localization settings.`)
                }
            })
        };
    return kt((0, Z.jsxs)(Z.Fragment, {
        children: [(0, Z.jsxs)(`div`, {
            className: `set-card`,
            children: [(0, Z.jsxs)(`div`, {
                style: {
                    display: `grid`,
                    gridTemplateColumns: `repeat(auto-fit, minmax(220px, 1fr))`,
                    gap: 14
                },
                children: [(0, Z.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, Z.jsx)(`label`, {
                        className: `form-label`,
                        children: `Time Zone`
                    }), (0, Z.jsx)(`select`, {
                        className: `form-input`,
                        value: a.timezone,
                        onChange: e => D(`timezone`, e.target.value),
                        children: w.timezones.map(e => (0, Z.jsx)(`option`, {
                            value: e.id,
                            children: e.label
                        }, e.id))
                    })]
                }), (0, Z.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, Z.jsx)(`label`, {
                        className: `form-label`,
                        children: `Time Format`
                    }), (0, Z.jsx)(`select`, {
                        className: `form-input`,
                        value: a.time_format,
                        onChange: e => D(`time_format`, e.target.value),
                        children: w.time_formats.map(e => (0, Z.jsx)(`option`, {
                            value: e,
                            children: e === `12h` ? `12-hour (9:30 PM)` : `24-hour (21:30)`
                        }, e))
                    })]
                }), (0, Z.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, Z.jsx)(`label`, {
                        className: `form-label`,
                        children: `Date Format`
                    }), (0, Z.jsx)(`select`, {
                        className: `form-input`,
                        value: a.date_format,
                        onChange: e => D(`date_format`, e.target.value),
                        children: w.date_formats.map(e => (0, Z.jsx)(`option`, {
                            value: e,
                            children: e
                        }, e))
                    })]
                }), (0, Z.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, Z.jsx)(`label`, {
                        className: `form-label`,
                        children: `Currency`
                    }), (0, Z.jsx)(`select`, {
                        className: `form-input`,
                        value: a.currency,
                        onChange: e => D(`currency`, e.target.value),
                        children: w.currencies.map(e => (0, Z.jsxs)(`option`, {
                            value: e.code,
                            children: [e.code, ` — `, e.name, ` (`, e.symbol, `)`]
                        }, e.code))
                    })]
                }), (0, Z.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, Z.jsx)(`label`, {
                        className: `form-label`,
                        children: `Number Format`
                    }), (0, Z.jsx)(`select`, {
                        className: `form-input`,
                        value: a.currency_format,
                        onChange: e => D(`currency_format`, e.target.value),
                        children: w.number_formats.map(e => (0, Z.jsx)(`option`, {
                            value: e,
                            children: Ot[e] ? ? e
                        }, e))
                    })]
                })]
            }), C && (0, Z.jsxs)(`div`, {
                style: {
                    marginTop: 14,
                    padding: `10px 12px`,
                    borderRadius: 10,
                    background: `var(--bg-subtle, rgba(127,127,127,.08))`,
                    display: `flex`,
                    gap: 18,
                    flexWrap: `wrap`,
                    fontSize: 13
                },
                children: [(0, Z.jsxs)(`span`, {
                    children: [(0, Z.jsx)(`span`, {
                        style: {
                            color: `var(--ink-subtle)`
                        },
                        children: `Preview\xA0·\xA0Date`
                    }), ` `, (0, Z.jsx)(`b`, {
                        children: C.date
                    })]
                }), (0, Z.jsxs)(`span`, {
                    children: [(0, Z.jsx)(`span`, {
                        style: {
                            color: `var(--ink-subtle)`
                        },
                        children: `Time`
                    }), ` `, (0, Z.jsx)(`b`, {
                        children: C.time
                    })]
                }), (0, Z.jsxs)(`span`, {
                    children: [(0, Z.jsx)(`span`, {
                        style: {
                            color: `var(--ink-subtle)`
                        },
                        children: `Amount`
                    }), ` `, (0, Z.jsx)(`b`, {
                        children: C.money
                    })]
                })]
            }), _ && (0, Z.jsx)(`div`, {
                style: {
                    marginTop: 10,
                    fontSize: 12.5,
                    color: `var(--danger, #e5484d)`
                },
                children: _
            }), y && !E && (0, Z.jsx)(`div`, {
                style: {
                    marginTop: 10,
                    fontSize: 12.5,
                    color: `var(--success, #30a46c)`
                },
                children: `Saved.`
            }), (0, Z.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    justifyContent: `flex-end`,
                    gap: 8,
                    marginTop: 14
                },
                children: [(0, Z.jsx)(`button`, {
                    className: `btn bs`,
                    disabled: !E || r.isPending,
                    onClick: () => {
                        o(e.localization), v(null)
                    },
                    children: `Reset`
                }), (0, Z.jsx)(`button`, {
                    className: `btn bp`,
                    disabled: !E || r.isPending,
                    onClick: () => {
                        if (T) {
                            g(``), c(!0);
                            return
                        }
                        O()
                    },
                    children: r.isPending ? `Saving…` : `Save Changes`
                })]
            }), (0, Z.jsx)(`div`, {
                style: {
                    fontSize: 11.5,
                    color: `var(--ink-subtle)`,
                    marginTop: 10
                },
                children: `Display formatting only — product screens adopt these settings in the next release. Stored data, statutory reports and bank files are unaffected.`
            })]
        }), (0, Z.jsxs)(x, {
            open: s,
            onOpenChange: e => {
                c(e), e || g(``)
            },
            icon: `💱`,
            title: `Change company currency?`,
            subtitle: `This relabels displayed amounts from ${e.localization.currency} to ${a.currency}.`,
            footer: (0, Z.jsxs)(Z.Fragment, {
                children: [(0, Z.jsx)(`button`, {
                    className: `btn bs`,
                    onClick: () => c(!1),
                    children: `Cancel`
                }), (0, Z.jsx)(`button`, {
                    className: `btn bp`,
                    disabled: p.trim().toUpperCase() !== a.currency || r.isPending,
                    onClick: () => O(a.currency),
                    children: r.isPending ? `Saving…` : `Change to ${a.currency}`
                })]
            }),
            children: [(0, Z.jsxs)(`div`, {
                style: {
                    fontSize: 13,
                    lineHeight: 1.5,
                    marginBottom: 12
                },
                children: [(0, Z.jsx)(`b`, {
                    children: `Amounts are NOT converted.`
                }), ` Existing salaries, expenses and reports keep their numeric values and are simply displayed with the new currency symbol. Once salary or payroll data exists, the currency is locked and can only be corrected by support.`]
            }), (0, Z.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, Z.jsxs)(`label`, {
                    className: `form-label`,
                    children: [`Type `, (0, Z.jsx)(`b`, {
                        children: a.currency
                    }), ` to confirm`]
                }), (0, Z.jsx)(`input`, {
                    className: `form-input`,
                    value: p,
                    onChange: e => g(e.target.value),
                    placeholder: a.currency,
                    autoFocus: !0
                })]
            })]
        })]
    }))
}
var Ot = {
    "en-IN": `1,23,456.78 (Indian)`,
    "en-US": `123,456.78`,
    "de-DE": `123.456,78`,
    "fr-FR": `123 456,78`
};

function kt(e) {
    return (0, Z.jsxs)(Z.Fragment, {
        children: [(0, Z.jsx)(`div`, {
            className: `set-pane-h`,
            children: (0, Z.jsxs)(`div`, {
                children: [(0, Z.jsx)(`div`, {
                    className: `set-pane-t`,
                    children: `Localization`
                }), (0, Z.jsx)(`div`, {
                    className: `set-pane-s`,
                    children: `Time zone, date & time format, currency and number format for this company.`
                })]
            })
        }), e]
    })
}
var At = [{
    key: `attendance`,
    ic: `⏰`,
    name: `Attendance`,
    desc: `Shift rosters, geo & IP-based punch-in, regularization and live presence tracking.`,
    chips: [`Shifts`, `Geofencing`, `Regularization`]
}, {
    key: `leave`,
    ic: `🌴`,
    name: `Leave`,
    desc: `Leave policies, accrual rule-sets, holiday calendars and multi-level approval flows.`,
    chips: [`Policies`, `Accruals`, `Holidays`]
}, {
    key: `payroll`,
    ic: `💰`,
    name: `Payroll`,
    desc: `Salary structures, payslips, statutory compliance (PF / ESI / TDS) and payouts.`,
    chips: [`Payslips`, `PF / ESI`, `TDS`]
}];

function jt() {
    let {
        data: e,
        isLoading: t
    } = Ye(), n = Xe(), {
        toast: r
    } = g(), i = (e, t) => {
        n.mutate({
            module: e,
            enabled: !t
        }, {
            onSuccess: () => r({
                variant: `success`,
                title: `${At.find(t=>t.key===e).name} ${t?`disabled`:`enabled`}`
            }),
            onError: e => r({
                variant: `error`,
                title: e instanceof Error ? e.message : `Update failed`
            })
        })
    };
    return (0, Z.jsxs)(Z.Fragment, {
        children: [(0, Z.jsx)(`div`, {
            className: `set-pane-h`,
            children: (0, Z.jsxs)(`div`, {
                children: [(0, Z.jsx)(`div`, {
                    className: `set-pane-t`,
                    children: `Module Selector`
                }), (0, Z.jsx)(`div`, {
                    className: `set-pane-s`,
                    children: `Enable or disable modules for your company.`
                })]
            })
        }), (0, Z.jsx)(`div`, {
            className: `set-mods`,
            children: At.map(r => {
                let a = !!e ? .[r.key];
                return (0, Z.jsxs)(`div`, {
                    className: `set-mod${a?` on`:``}`,
                    "data-mod": r.name,
                    onClick: () => !t && !n.isPending && i(r.key, a),
                    children: [(0, Z.jsxs)(`div`, {
                        className: `set-mod-top`,
                        children: [(0, Z.jsx)(`span`, {
                            className: `set-mod-ic`,
                            children: r.ic
                        }), (0, Z.jsx)(`span`, {
                            className: `set-mod-name`,
                            children: r.name
                        }), (0, Z.jsx)(`span`, {
                            className: `set-mod-state`,
                            children: t ? `…` : a ? `Enabled` : `Disabled`
                        })]
                    }), (0, Z.jsx)(`div`, {
                        className: `set-mod-desc`,
                        children: r.desc
                    }), (0, Z.jsx)(`div`, {
                        className: `set-mod-chips`,
                        children: r.chips.map(e => (0, Z.jsx)(`span`, {
                            className: `set-mod-chip`,
                            children: e
                        }, e))
                    }), (0, Z.jsxs)(`div`, {
                        className: `set-mod-foot`,
                        children: [(0, Z.jsx)(`span`, {
                            children: `👥`
                        }), ` `, a ? `Active for all employees` : `Disabled for all employees`]
                    })]
                }, r.key)
            })
        }), (0, Z.jsxs)(`div`, {
            className: `set-mod-note`,
            children: [(0, Z.jsx)(`span`, {
                children: `ℹ️`
            }), (0, Z.jsx)(`span`, {
                children: `Turning a module off hides it across the app and pauses its automations. Historical data is retained and restored the moment you re-enable it.`
            })]
        })]
    })
}
var Mt = `/kapi/v1/company/deletion/`,
    Nt = [`company`, `deletion`];

function Pt() {
    return o({
        queryKey: Nt,
        queryFn: async () => (await c(Mt)).data
    })
}

function Ft() {
    return s({
        mutationFn: async () => (await c(`${Mt}otp/`, {
            method: `POST`,
            body: `{}`
        })).data
    })
}

function It() {
    let e = a();
    return s({
        mutationFn: async e => (await c(Mt, {
            method: `POST`,
            body: JSON.stringify(e)
        })).data,
        onSuccess: t => {
            t.request.status !== `suspended` && e.invalidateQueries({
                queryKey: Nt
            })
        }
    })
}

function Lt() {
    let e = a();
    return s({
        mutationFn: async () => (await c(`${Mt}cancel/`, {
            method: `POST`,
            body: `{}`
        })).data,
        onSuccess: () => e.invalidateQueries({
            queryKey: Nt
        })
    })
}
var Rt = [`Trial / testing`, `Moving to another tool`, `Business closed`, `Duplicate account`, `Other`],
    zt = {
        pending: `Sent to Kredily`,
        awaiting_second: `Awaiting second Kredily approval`,
        rejected: `Rejected`,
        suspended: `Suspended`,
        restored: `Restored`,
        cancelled: `Cancelled`,
        purged: `Deleted`
    },
    Bt = {
        pending: `warning`,
        awaiting_second: `warning`,
        rejected: `inactive`,
        suspended: `danger`,
        restored: `success`,
        cancelled: `inactive`,
        purged: `inactive`
    };

function Vt() {
    let {
        data: e
    } = Pt(), {
        toast: t
    } = g(), n = Lt(), [r, i] = (0, U.useState)(!1), [a, o] = (0, U.useState)(!1);
    if (!e) return null;
    let s = e.request,
        c = s && (s.status === `pending` || s.status === `awaiting_second`);
    return (0, Z.jsxs)(`div`, {
        className: `set-card set-danger`,
        children: [(0, Z.jsx)(`div`, {
            className: `set-sec-t`,
            style: {
                color: `#dc2626`
            },
            children: `Delete Company`
        }), s ? (0, Z.jsxs)(Z.Fragment, {
            children: [(0, Z.jsxs)(`div`, {
                className: `set-sec-d`,
                style: {
                    display: `flex`,
                    gap: 8,
                    alignItems: `center`,
                    flexWrap: `wrap`
                },
                children: [(0, Z.jsx)(v, {
                    variant: Bt[s.status],
                    label: zt[s.status]
                }), s.status === `suspended` && s.days_left != null && (0, Z.jsxs)(`span`, {
                    children: [`Purges in `, s.days_left, ` days`]
                })]
            }), s.reason && (0, Z.jsxs)(`div`, {
                className: `set-sec-d`,
                children: [`Reason: `, s.reason]
            }), s.kredily_comments && (0, Z.jsxs)(`div`, {
                className: `set-sec-d`,
                children: [`Kredily: `, s.kredily_comments]
            }), c && e.is_ceo && (a ? (0, Z.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    alignItems: `center`
                },
                children: [(0, Z.jsx)(`span`, {
                    style: {
                        fontSize: 13
                    },
                    children: `Cancel the deletion request?`
                }), (0, Z.jsx)(`button`, {
                    className: `btn bp bsm`,
                    disabled: n.isPending,
                    onClick: () => n.mutate(void 0, {
                        onSuccess: () => t({
                            variant: `success`,
                            title: `Deletion request cancelled`
                        }),
                        onError: e => t({
                            variant: `error`,
                            title: e instanceof Error ? e.message : `Failed`
                        }),
                        onSettled: () => o(!1)
                    }),
                    children: `Yes, cancel`
                }), (0, Z.jsx)(`button`, {
                    className: `btn bs bsm`,
                    onClick: () => o(!1),
                    children: `No`
                })]
            }) : (0, Z.jsx)(`button`, {
                className: `btn bs bsm`,
                onClick: () => o(!0),
                children: `Cancel request`
            }))]
        }) : e.is_ceo ? (0, Z.jsxs)(Z.Fragment, {
            children: [(0, Z.jsx)(`div`, {
                className: `set-sec-d`,
                children: `Delete this company and all associated data.`
            }), (0, Z.jsx)(`button`, {
                className: `btn-danger`,
                onClick: () => i(!0),
                children: `Delete company`
            }), r && (0, Z.jsx)(Ut, {
                open: !0,
                info: e,
                onClose: () => i(!1)
            })]
        }) : (0, Z.jsx)(`div`, {
            className: `set-sec-d`,
            children: `Only the CEO can delete the company.`
        })]
    })
}
var Ht = [`info`, `reason`, `name`, `otp`];

function Ut({
    open: e,
    info: t,
    onClose: n
}) {
    let {
        toast: r
    } = g(), i = Ft(), a = It(), [o, s] = (0, U.useState)(`info`), [c, l] = (0, U.useState)(!1), [u, d] = (0, U.useState)(``), [f, p] = (0, U.useState)(``), [m, h] = (0, U.useState)(``), [v, y] = (0, U.useState)(``), b = t.route === `auto`, S = !t.open_payroll_run || c, C = u !== `` && (u !== `Other` || f.trim() !== ``), w = m === t.legal_name, T = Ht.indexOf(o), E = () => window.location.assign(`/login?suspended=1`), D = o === `info` ? S : o === `reason` ? C : o === `name` ? w : !1;

    function O() {
        let e = Ht[T + 1];
        e === `otp` ? i.mutate(void 0, {
            onSuccess: e => {
                r({
                    variant: `info`,
                    title: `OTP sent to ${e.sent_to.email_masked} / ${e.sent_to.mobile_masked}`
                }), s(`otp`)
            },
            onError: e => r({
                variant: `error`,
                title: e instanceof Error ? e.message : `Could not send OTP`
            })
        }) : s(e)
    }

    function k() {
        a.mutate({
            legal_name: m,
            otp: v.trim(),
            reason: u,
            reason_text: u === `Other` ? f.trim() : ``,
            acknowledge_payroll: c
        }, {
            onSuccess: e => {
                if (e.request.status === `suspended`) {
                    s(`done`);
                    return
                }
                r({
                    variant: `success`,
                    title: `Deletion request sent to Kredily`
                }), n()
            },
            onError: e => r({
                variant: `error`,
                title: e instanceof Error ? e.message : `Failed`
            })
        })
    }
    let A = o === `done` ? (0, Z.jsx)(`div`, {
        style: {
            display: `flex`,
            justifyContent: `flex-end`,
            width: `100%`
        },
        children: (0, Z.jsx)(`button`, {
            className: `btn bp bsm`,
            onClick: E,
            children: `Go to login`
        })
    }) : (0, Z.jsxs)(`div`, {
        style: {
            display: `flex`,
            gap: 8,
            justifyContent: `flex-end`,
            width: `100%`
        },
        children: [T > 0 && (0, Z.jsx)(`button`, {
            className: `btn bs bsm`,
            onClick: () => s(Ht[T - 1]),
            children: `Back`
        }), (0, Z.jsx)(`button`, {
            className: `btn bs bsm`,
            onClick: n,
            children: `Cancel`
        }), o === `otp` ? (0, Z.jsx)(`button`, {
            className: `btn bp bsm`,
            disabled: v.trim().length < 4 || a.isPending,
            style: {
                background: `var(--danger)`,
                borderColor: `var(--danger)`
            },
            onClick: k,
            children: b ? `Delete company` : `Send for review`
        }) : (0, Z.jsx)(`button`, {
            className: `btn bp bsm`,
            disabled: !D || i.isPending,
            onClick: O,
            children: `Next`
        })]
    });
    return (0, Z.jsxs)(x, {
        open: e,
        onOpenChange: e => {
            e || (o === `done` ? E() : n())
        },
        size: `narrow`,
        title: `Delete company`,
        subtitle: o === `done` ? void 0 : `Step ${T+1} of ${Ht.length}`,
        footer: A,
        children: [o === `done` && (0, Z.jsxs)(`p`, {
            style: {
                fontSize: 13
            },
            children: [(0, Z.jsx)(`b`, {
                children: `Company suspended`
            }), ` — check your email for the restore link and data export.`]
        }), o === `info` && (0, Z.jsxs)(`div`, {
            style: {
                fontSize: 13,
                display: `flex`,
                flexDirection: `column`,
                gap: 10
            },
            children: [(0, Z.jsxs)(`div`, {
                children: [(0, Z.jsx)(`b`, {
                    children: t.headcount
                }), ` employee`, t.headcount === 1 ? `` : `s`, ` in this company.`]
            }), b ? (0, Z.jsxs)(`div`, {
                children: [`The company is `, (0, Z.jsx)(`b`, {
                    children: `suspended immediately`
                }), `. You have 30 days to restore it, and a data export is emailed to you. After that everything is deleted for good.`]
            }) : (0, Z.jsxs)(`div`, {
                children: [`This is `, (0, Z.jsx)(`b`, {
                    children: `sent to Kredily for review`
                }), `. The company keeps working until Kredily approves.`]
            }), t.open_payroll_run && (0, Z.jsxs)(`label`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    alignItems: `flex-start`,
                    color: `var(--danger)`
                },
                children: [(0, Z.jsx)(`input`, {
                    type: `checkbox`,
                    checked: c,
                    onChange: e => l(e.target.checked)
                }), (0, Z.jsx)(`span`, {
                    children: `A payroll run is open for this month. I understand it will not be completed if the company is deleted.`
                })]
            })]
        }), o === `reason` && (0, Z.jsxs)(Z.Fragment, {
            children: [(0, Z.jsx)(_, {
                label: `Reason`,
                value: u,
                placeholder: `Select a reason`,
                onValueChange: d,
                options: Rt.map(e => ({
                    value: e,
                    label: e
                }))
            }), u === `Other` && (0, Z.jsx)(`input`, {
                className: `inp`,
                style: {
                    width: `100%`,
                    marginTop: 8
                },
                value: f,
                "aria-label": `Reason details`,
                placeholder: `Tell us why`,
                onChange: e => p(e.target.value)
            })]
        }), o === `name` && (0, Z.jsxs)(Z.Fragment, {
            children: [(0, Z.jsxs)(`label`, {
                htmlFor: `cd-name`,
                style: {
                    display: `block`,
                    fontSize: 13,
                    marginBottom: 6
                },
                children: [`Type the company's legal name exactly to confirm: `, (0, Z.jsx)(`b`, {
                    children: t.legal_name
                })]
            }), (0, Z.jsx)(`input`, {
                id: `cd-name`,
                className: `inp`,
                style: {
                    width: `100%`
                },
                value: m,
                onChange: e => h(e.target.value)
            })]
        }), o === `otp` && (0, Z.jsxs)(Z.Fragment, {
            children: [(0, Z.jsx)(`label`, {
                htmlFor: `cd-otp`,
                style: {
                    display: `block`,
                    fontSize: 13,
                    marginBottom: 6
                },
                children: `Enter the OTP sent to your email and mobile.`
            }), (0, Z.jsx)(`input`, {
                id: `cd-otp`,
                className: `inp`,
                style: {
                    width: `100%`
                },
                inputMode: `numeric`,
                value: v,
                onChange: e => y(e.target.value)
            }), (0, Z.jsx)(`button`, {
                className: `btn bs bsm`,
                style: {
                    marginTop: 8
                },
                disabled: i.isPending,
                onClick: () => i.mutate(void 0, {
                    onSuccess: () => r({
                        variant: `info`,
                        title: `OTP re-sent`
                    }),
                    onError: e => r({
                        variant: `error`,
                        title: e instanceof Error ? e.message : `Could not send OTP`
                    })
                }),
                children: `Resend OTP`
            })]
        })]
    })
}

function Wt() {
    let {
        data: e
    } = $e(), {
        setControl: t,
        promoteHrs: n,
        demoteHr: r
    } = et(), {
        toast: i
    } = g(), {
        user: a
    } = p(), o = a ? .actualRole === `partner`, s = !o || !!a ? .isMultiCompanyOwner, [c, l] = (0, U.useState)(!1), u = (0, U.useRef)(null);
    (0, U.useEffect)(() => {
        if (!c) return;
        let e = e => {
            u.current && !u.current.contains(e.target) && l(!1)
        };
        return document.addEventListener(`click`, e), () => document.removeEventListener(`click`, e)
    }, [c]);
    let d = n => {
            if (!e) return;
            let r = !e[n];
            t.mutate({
                [n]: r
            }, {
                onError: e => i({
                    variant: `error`,
                    title: e instanceof Error ? e.message : `Update failed`
                })
            })
        },
        f = ({
            k: t,
            label: n,
            tip: r,
            deferred: i
        }) => {
            let a = t && e ? !!e[t] : !1;
            return (0, Z.jsxs)(`div`, {
                className: `set-row`,
                children: [(0, Z.jsxs)(`span`, {
                    className: `set-row-lbl`,
                    children: [n, r && (0, Z.jsx)(`span`, {
                        title: r,
                        style: {
                            cursor: `help`,
                            color: `var(--ink-subtle)`
                        },
                        children: ` ⓘ`
                    })]
                }), (0, Z.jsx)(`span`, {
                    className: `set-sw${a?` on`:``}`,
                    style: i ? {
                        cursor: `not-allowed`,
                        opacity: .5
                    } : void 0,
                    title: i ? `Coming soon` : void 0,
                    onClick: () => !i && t && d(t)
                })]
            })
        },
        m = new Set((e ? .hr_vendor_admins ? ? []).map(e => e.id)),
        h = [...e ? .available_hrs ? ? [], ...e ? .hr_vendor_admins ? ? []],
        _ = (e, t) => {
            t ? n.mutate([e], {
                onError: e => i({
                    variant: `error`,
                    title: e instanceof Error ? e.message : `Failed`
                })
            }) : r.mutate(e, {
                onError: e => i({
                    variant: `error`,
                    title: e instanceof Error ? e.message : `Failed`
                })
            })
        },
        v = (e ? .hr_vendor_admins ? ? []).map(e => e.name).join(` · `) || `None`;
    return (0, Z.jsxs)(Z.Fragment, {
        children: [(0, Z.jsx)(`div`, {
            className: `set-pane-h`,
            children: (0, Z.jsxs)(`div`, {
                children: [(0, Z.jsx)(`div`, {
                    className: `set-pane-t`,
                    children: `Controls`
                }), (0, Z.jsx)(`div`, {
                    className: `set-pane-s`,
                    children: `Directory visibility, HR & manager permissions, and company data.`
                })]
            })
        }), (0, Z.jsxs)(`div`, {
            className: `set-card`,
            style: {
                marginBottom: 14
            },
            children: [(0, Z.jsx)(`div`, {
                className: `set-sec-t`,
                children: `Directory Controls`
            }), (0, Z.jsx)(`div`, {
                className: `set-sec-d`,
                children: `Make employee information visible to all employees`
            }), (0, Z.jsx)(f, {
                k: `show_directory`,
                label: `Enable Directory for All`
            }), (0, Z.jsx)(f, {
                k: `show_manager_directory`,
                label: `Enable Directory for Managers`
            }), (0, Z.jsx)(f, {
                k: `show_email`,
                label: `Show Email in Directory`
            }), (0, Z.jsx)(f, {
                k: `show_phone`,
                label: `Show Mobile Number in Directory`
            }), (0, Z.jsx)(f, {
                k: `show_social`,
                label: `Show Social Info in Directory`
            }), (0, Z.jsx)(f, {
                k: `show_work_location`,
                label: `Show Work Location in Directory`
            }), (0, Z.jsx)(f, {
                k: `show_department`,
                label: `Show Department in Directory`
            }), (0, Z.jsx)(f, {
                k: `show_designation`,
                label: `Show Designation in Directory`
            }), (0, Z.jsx)(f, {
                k: `show_dob`,
                label: `Show Date of Birth on Profiles`
            }), (0, Z.jsx)(f, {
                k: `show_marital_status`,
                label: `Show Marital Status on Profiles`
            })]
        }), (0, Z.jsxs)(`div`, {
            className: `set-card`,
            style: {
                marginBottom: 14
            },
            children: [(0, Z.jsx)(`div`, {
                className: `set-sec-t`,
                children: `Permissions`
            }), (0, Z.jsx)(`div`, {
                className: `set-sec-d`,
                children: `Change employee permissions`
            }), (0, Z.jsx)(f, {
                k: `vendor_payout`,
                label: `Enable Vendor Payout for HR`
            }), !o && (0, Z.jsxs)(`div`, {
                style: {
                    padding: `4px 4px 10px`
                },
                children: [(0, Z.jsx)(`div`, {
                    className: `ww-f-lbl`,
                    children: `Available HRs`
                }), (0, Z.jsxs)(`div`, {
                    className: `set-msel${c?` open`:``}`,
                    id: `set-hr-msel`,
                    ref: u,
                    children: [(0, Z.jsxs)(`button`, {
                        type: `button`,
                        className: `set-msel-btn`,
                        onClick: () => l(e => !e),
                        children: [(0, Z.jsxs)(`span`, {
                            children: [m.size, ` selected`]
                        }), (0, Z.jsx)(`span`, {
                            className: `set-msel-caret`,
                            children: `▾`
                        })]
                    }), (0, Z.jsx)(`div`, {
                        className: `set-msel-pop`,
                        children: h.length === 0 ? (0, Z.jsx)(`div`, {
                            className: `set-msel-opt`,
                            style: {
                                color: `var(--ink-subtle)`
                            },
                            children: `No HR admins available`
                        }) : h.map(e => (0, Z.jsxs)(`label`, {
                            className: `set-msel-opt`,
                            children: [(0, Z.jsx)(`input`, {
                                type: `checkbox`,
                                checked: m.has(e.id),
                                onChange: t => _(e.id, t.target.checked)
                            }), (0, Z.jsx)(`span`, {
                                children: e.name
                            })]
                        }, e.id))
                    })]
                }), (0, Z.jsx)(`div`, {
                    className: `ww-f-lbl`,
                    style: {
                        marginTop: 10
                    },
                    children: `HRs with Vendor Payout Access`
                }), (0, Z.jsx)(`div`, {
                    id: `set-hr-access`,
                    style: {
                        fontSize: 12.5,
                        color: `var(--ink-muted)`
                    },
                    children: v
                })]
            }), (0, Z.jsx)(f, {
                label: `Enable Payroll Lock for HR`,
                deferred: !0
            }), (0, Z.jsx)(f, {
                k: `comp_change_alert`,
                label: `Notify Admins on Company's Data change`
            }), (0, Z.jsx)(f, {
                label: `Enable Payroll View Access for Managers`,
                deferred: !0
            }), (0, Z.jsx)(f, {
                label: `Show Salary Revision History to Employees`,
                deferred: !0
            }), (0, Z.jsx)(f, {
                k: `is_hr_not_allowed`,
                label: `HR Admin should Not Edit their Own Records`,
                tip: `When enabled, an HR admin cannot edit their own employee record.`
            })]
        }), s && (0, Z.jsx)(Vt, {})]
    })
}
var Gt = {
        ceo: `ceo`,
        hradmin: `hr_admin`,
        finance: `finance_admin`,
        hrexec: `hr_executive`,
        kredeye: `kredeye_admin`
    },
    Kt = {
        manager: `Managed in Team structure`,
        hrvendor: `Managed in Controls → Vendor Payout`,
        partner: `Managed in the Partner portal`
    },
    qt = {
        ceo: `CEO`,
        hr_admin: `HR Admin`,
        finance_admin: `Finance Admin`,
        hr_executive: `HR Executive`,
        kredeye_admin: `Kredeye Admin`
    };

function Jt() {
    let {
        data: e,
        isLoading: t,
        error: n
    } = tt(), {
        data: r
    } = I(), {
        data: i
    } = ee(), {
        assign: o,
        remove: s
    } = te(), c = nt(), l = a(), u = () => l.invalidateQueries({
        queryKey: [`settings`, `roles`]
    }), {
        toast: d
    } = g(), [f, p] = (0, U.useState)(`roles`), [m, h] = (0, U.useState)(null), [_, v] = (0, U.useState)(``), [y, S] = (0, U.useState)(null), [C, w] = (0, U.useState)(null), [T, E] = (0, U.useState)(null), {
        employees: D,
        searching: O,
        capped: k
    } = L(m !== null, _);
    if (t) return (0, Z.jsxs)(`div`, {
        className: `cpx-empty`,
        children: [(0, Z.jsx)(`div`, {
            className: `cpx-empty-ic`,
            children: `⏳`
        }), `Loading roles…`]
    });
    if (n || !e) return (0, Z.jsxs)(`div`, {
        className: `cpx-empty`,
        children: [(0, Z.jsx)(`div`, {
            className: `cpx-empty-ic`,
            children: `⚠️`
        }), `Failed to load roles.`]
    });
    let A = e.roles,
        j = e.capabilities.reduce((e, t) => e + t.perms.length, 0),
        M = [
            [`●`, A.reduce((e, t) => e + t.assigned.length, 0), `Admins assigned`],
            [`◆`, A.length, `Admin roles`],
            [`▲`, r ? .stats.employees ? ? `—`, `Employees governed`],
            [`✦`, j, `Capabilities`]
        ],
        N = t => e.capabilities.reduce((e, n) => e + n.perms.filter(e => e.cells[t] ? .granted).length, 0),
        P = e => i ? .roles.find(t => t.holders.some(t => t.uuid === e)) ? .role_key,
        R = e => i ? .roles.find(t => t.role_key === e) ? .holders.length ? ? 0,
        z = D.filter(e => {
            if (!m) return !0;
            let t = P(e.uu);
            return !((m.roleKey === `finance_admin` || m.roleKey === `hr_executive`) && (t === `ceo` || t === `hr_admin` && R(`hr_admin`) === 1))
        }),
        B = (e, t) => o.mutate({
            role_key: e,
            uuid: t
        }, {
            onSuccess: () => {
                u(), h(null), S(null), d({
                    variant: `success`,
                    title: `${qt[e]??`Role`} updated`
                })
            },
            onError: e => d({
                variant: `error`,
                title: e instanceof Error ? e.message : `Assign failed`
            })
        }),
        V = (e, t) => w({
            message: `Are you sure you want to remove Admin access for ${t}?`,
            onYes: () => s.mutate(e, {
                onSuccess: () => {
                    u(), d({
                        variant: `success`,
                        title: `Role removed`
                    })
                },
                onError: e => d({
                    variant: `error`,
                    title: e instanceof Error ? e.message : `Remove failed`
                })
            })
        }),
        H = () => {
            if (!m || !y) return;
            let e = m.roleKey,
                t = P(y.uu);
            if (e === `finance_admin` && R(`ceo`) === 0 && R(`hr_admin`) === 0) {
                d({
                    variant: `error`,
                    title: `Please assign CEO or HR admin before assigning Finance admin.`
                });
                return
            }
            if (e === `finance_admin` || e === `hr_executive`) {
                if (t === `ceo`) {
                    d({
                        variant: `error`,
                        title: `CEO cannot be ${qt[e]}, please change the CEO to proceed.`
                    });
                    return
                }
                if (t === `hr_admin` && R(`hr_admin`) === 1) {
                    d({
                        variant: `error`,
                        title: `One user cannot hold dual Admin rights. Add another HR admin before reassigning access.`
                    });
                    return
                }
            }
            if (t && t !== e) {
                w({
                    message: `This employee already holds ${qt[t]??t} access. Changing the role removes their previous access. Continue?`,
                    onYes: () => B(e, y.uu)
                });
                return
            }
            B(e, y.uu)
        },
        W = (e, t, n) => {
            E(`${e}:${t}`), c.mutate({
                cap_id: e,
                role_key: t,
                granted: n
            }, {
                onSuccess: () => {
                    u(), d({
                        variant: `success`,
                        title: n ? `Permission granted` : `Permission revoked`
                    })
                },
                onError: e => d({
                    variant: `error`,
                    title: e instanceof Error ? e.message : `Update failed`
                }),
                onSettled: () => E(null)
            })
        },
        ne = e => {
            let t = Gt[e.key];
            t && (v(``), S(null), h({
                settingsKey: e.key,
                roleKey: t,
                label: e.name
            }))
        };
    return (0, Z.jsxs)(`div`, {
        children: [(0, Z.jsx)(`div`, {
            className: `cpx-stats`,
            children: M.map(([e, t, n]) => (0, Z.jsxs)(`div`, {
                className: `cpx-stat`,
                children: [(0, Z.jsx)(`div`, {
                    className: `cpx-stat-ico`,
                    children: e
                }), (0, Z.jsx)(`div`, {
                    className: `cpx-stat-v`,
                    children: t
                }), (0, Z.jsx)(`div`, {
                    className: `cpx-stat-l`,
                    children: n
                })]
            }, n))
        }), (0, Z.jsxs)(`div`, {
            className: `rp-seg`,
            children: [(0, Z.jsx)(`button`, {
                className: `rp-seg-btn${f===`roles`?` active`:``}`,
                onClick: () => p(`roles`),
                children: `Admin roles`
            }), (0, Z.jsx)(`button`, {
                className: `rp-seg-btn${f===`matrix`?` active`:``}`,
                onClick: () => p(`matrix`),
                children: `Permission matrix`
            })]
        }), f === `roles` ? (0, Z.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, Z.jsx)(`div`, {
                className: `p2-card-title`,
                children: `ADMIN ROLES`
            }), (0, Z.jsx)(`div`, {
                className: `cpx-admin-grid rp-roles-grid`,
                children: A.map((e, t) => {
                    let n = !!Gt[e.key];
                    return (0, Z.jsxs)(`div`, {
                        className: `cpx-role`,
                        children: [(0, Z.jsxs)(`div`, {
                            className: `cpx-role-top`,
                            children: [(0, Z.jsx)(`div`, {
                                className: `cpx-role-ic`,
                                children: e.icon
                            }), (0, Z.jsxs)(`div`, {
                                children: [(0, Z.jsx)(`div`, {
                                    className: `cpx-role-h`,
                                    children: e.name
                                }), (0, Z.jsxs)(`div`, {
                                    className: `cpx-role-sub`,
                                    children: [e.assigned.length, ` assigned · `, e.scope]
                                })]
                            })]
                        }), (0, Z.jsx)(`div`, {
                            className: `cpx-role-desc`,
                            style: {
                                minHeight: 0,
                                marginBottom: 9
                            },
                            children: e.description
                        }), (0, Z.jsxs)(`div`, {
                            style: {
                                display: `flex`,
                                gap: 6,
                                flexWrap: `wrap`
                            },
                            children: [(0, Z.jsx)(`span`, {
                                className: `cpx-tag ${e.payroll?`ok`:``}`,
                                children: e.payroll ? `Payroll access` : `No payroll`
                            }), (0, Z.jsxs)(`span`, {
                                className: `cpx-tag`,
                                children: [N(t), ` permissions`]
                            })]
                        }), (0, Z.jsxs)(`div`, {
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                justifyContent: `space-between`,
                                gap: 8,
                                marginTop: 10,
                                paddingTop: 10,
                                borderTop: `1px solid rgba(15,18,30,.06)`
                            },
                            children: [(0, Z.jsx)(`div`, {
                                className: `cpx-avstack`,
                                children: e.assigned.length ? n ? (0, Z.jsx)(`div`, {
                                    style: {
                                        display: `flex`,
                                        flexWrap: `wrap`,
                                        gap: 6,
                                        alignItems: `center`
                                    },
                                    children: e.assigned.map((e, n) => (0, Z.jsxs)(`span`, {
                                        style: {
                                            display: `inline-flex`,
                                            alignItems: `center`,
                                            gap: 4
                                        },
                                        children: [(0, Z.jsx)(F, {
                                            name: e.name,
                                            idx: t * 3 + n
                                        }), (0, Z.jsx)(`span`, {
                                            style: {
                                                fontSize: 11,
                                                color: `var(--ink-muted)`
                                            },
                                            children: e.name
                                        }), (0, Z.jsx)(`button`, {
                                            className: `cp-edit-btn`,
                                            type: `button`,
                                            title: `Remove ${e.name}'s admin access`,
                                            style: {
                                                fontSize: 12
                                            },
                                            onClick: () => V(e.id, e.name),
                                            children: `✕`
                                        })]
                                    }, e.id))
                                }) : (0, Z.jsxs)(Z.Fragment, {
                                    children: [e.assigned.map((e, n) => (0, Z.jsx)(F, {
                                        name: e.name,
                                        idx: t * 3 + n
                                    }, e.id)), (0, Z.jsx)(`span`, {
                                        style: {
                                            fontSize: 11,
                                            color: `var(--ink-muted)`,
                                            marginLeft: 8
                                        },
                                        children: e.assigned.map(e => e.name).join(`, `)
                                    })]
                                }) : (0, Z.jsx)(`span`, {
                                    style: {
                                        fontSize: 11.5,
                                        color: `var(--ink-subtle)`
                                    },
                                    children: `Unassigned`
                                })
                            }), (0, Z.jsx)(`button`, {
                                className: `btn bs bxs`,
                                title: n ? void 0 : `${Kt[e.key]} — View opens the permission matrix`,
                                onClick: () => n ? ne(e) : p(`matrix`),
                                children: n ? e.assigned.length ? `Manage` : `Assign` : `View`
                            })]
                        })]
                    }, e.key)
                })
            })]
        }) : (0, Z.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, Z.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [`PERMISSION MATRIX `, (0, Z.jsx)(`span`, {
                    style: {
                        fontWeight: 600,
                        fontSize: 11,
                        color: `var(--ink-muted)`,
                        marginLeft: 8
                    },
                    children: `Most grants are derived from live access rules; on-behalf cells are editable`
                })]
            }), (0, Z.jsx)(`div`, {
                style: {
                    overflowX: `auto`
                },
                children: (0, Z.jsxs)(`table`, {
                    className: `cpx-matrix no-std`,
                    children: [(0, Z.jsx)(`thead`, {
                        children: (0, Z.jsxs)(`tr`, {
                            children: [(0, Z.jsx)(`th`, {
                                children: `Capability`
                            }), A.map(e => (0, Z.jsx)(`th`, {
                                children: e.name
                            }, e.key))]
                        })
                    }), (0, Z.jsx)(`tbody`, {
                        children: e.capabilities.flatMap(e => [(0, Z.jsx)(`tr`, {
                            children: (0, Z.jsx)(`td`, {
                                colSpan: A.length + 1,
                                style: {
                                    textAlign: `left`,
                                    textTransform: `uppercase`,
                                    fontSize: 10,
                                    letterSpacing: `.06em`,
                                    color: `var(--accent)`,
                                    fontWeight: 800,
                                    background: `rgba(91,91,255,.05)`
                                },
                                children: e.category
                            })
                        }, `cat-${e.category}`), ...e.perms.map(e => (0, Z.jsxs)(`tr`, {
                            children: [(0, Z.jsx)(`td`, {
                                children: e.name
                            }), e.cells.map((t, n) => {
                                if (t.editable) {
                                    let r = A[n] ? .key ? ? ``,
                                        i = T === `${e.id}:${r}`;
                                    return (0, Z.jsx)(`td`, {
                                        children: (0, Z.jsx)(`button`, {
                                            type: `button`,
                                            className: `rp-cell-toggle`,
                                            disabled: i || c.isPending,
                                            title: `${t.granted?`Revoke`:`Grant`} “${e.name}” for ${A[n]?.name??r}`,
                                            onClick: () => W(e.id, r, !t.granted),
                                            style: {
                                                background: `none`,
                                                border: 0,
                                                cursor: i ? `wait` : `pointer`,
                                                padding: 2
                                            },
                                            children: i ? (0, Z.jsx)(`span`, {
                                                style: {
                                                    opacity: .5
                                                },
                                                children: `⏳`
                                            }) : t.granted ? (0, Z.jsx)(`span`, {
                                                className: `cpx-yes`,
                                                children: `✔`
                                            }) : (0, Z.jsx)(`span`, {
                                                className: `cpx-no`,
                                                children: `✕`
                                            })
                                        })
                                    }, n)
                                }
                                return (0, Z.jsx)(`td`, {
                                    children: (0, Z.jsx)(`span`, {
                                        style: t.derived ? void 0 : {
                                            opacity: .45
                                        },
                                        title: t.derived ? void 0 : `Policy-defined — not enforced by a single rule`,
                                        children: t.granted ? (0, Z.jsx)(`span`, {
                                            className: `cpx-yes`,
                                            children: `✔`
                                        }) : (0, Z.jsx)(`span`, {
                                            className: `cpx-no`,
                                            children: `✕`
                                        })
                                    })
                                }, n)
                            })]
                        }, e.id))])
                    })]
                })
            })]
        }), (0, Z.jsxs)(x, {
            open: m !== null,
            onOpenChange: e => !e && h(null),
            title: `Assign ${m?.label??``}`,
            footer: (0, Z.jsxs)(Z.Fragment, {
                children: [(0, Z.jsx)(`button`, {
                    className: `btn bs`,
                    onClick: () => h(null),
                    children: `✕ Cancel`
                }), (0, Z.jsx)(`button`, {
                    className: `btn bp`,
                    disabled: !y || o.isPending,
                    onClick: H,
                    children: o.isPending ? `Saving…` : `✓ Assign`
                })]
            }),
            children: [(0, Z.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, Z.jsx)(`label`, {
                    className: `form-label`,
                    children: `Find Employee`
                }), (0, Z.jsx)(`input`, {
                    className: `form-input`,
                    value: _,
                    onChange: e => v(e.target.value),
                    placeholder: `Search employees…`
                })]
            }), (0, Z.jsxs)(`div`, {
                style: {
                    maxHeight: 240,
                    overflowY: `auto`,
                    border: `1px solid rgba(15,18,30,.1)`,
                    borderRadius: 10,
                    padding: 6
                },
                children: [k && !_.trim() && (0, Z.jsx)(`div`, {
                    style: {
                        padding: `4px 8px 8px`,
                        fontSize: 11.5,
                        color: `var(--ink-subtle)`
                    },
                    children: `Showing the first 200 employees. Type a name to search everyone.`
                }), O ? (0, Z.jsx)(`div`, {
                    style: {
                        padding: `14px 8px`,
                        textAlign: `center`,
                        color: `var(--ink-subtle)`,
                        fontSize: 12.5
                    },
                    children: `Loading employees…`
                }) : z.length === 0 ? (0, Z.jsxs)(`div`, {
                    style: {
                        padding: `14px 8px`,
                        textAlign: `center`,
                        color: `var(--ink-subtle)`,
                        fontSize: 12.5
                    },
                    children: [`No eligible employees`, _ ? ` for "${_}"` : ``, `.`]
                }) : z.map(e => (0, Z.jsxs)(`div`, {
                    role: `option`,
                    onClick: () => S({
                        uu: e.uu,
                        name: e.name
                    }),
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 10,
                        padding: `8px 10px`,
                        borderRadius: 8,
                        cursor: `pointer`,
                        background: y ? .uu === e.uu ? `rgba(91,91,255,.1)` : void 0
                    },
                    children: [(0, Z.jsx)(F, {
                        name: e.name,
                        idx: 0
                    }), (0, Z.jsxs)(`div`, {
                        style: {
                            flex: 1
                        },
                        children: [(0, Z.jsx)(`div`, {
                            style: {
                                fontSize: 13,
                                fontWeight: 600
                            },
                            children: e.name
                        }), e.sub && (0, Z.jsx)(`div`, {
                            style: {
                                fontSize: 11,
                                color: `var(--ink-muted)`
                            },
                            children: e.sub
                        })]
                    }), y ? .uu === e.uu && (0, Z.jsx)(`span`, {
                        style: {
                            color: `var(--accent)`,
                            fontWeight: 700
                        },
                        children: `✓`
                    })]
                }, e.uu))]
            })]
        }), (0, Z.jsx)(b, {
            open: C !== null,
            title: `Confirm Your Action`,
            message: C ? .message,
            confirmLabel: `Yes`,
            onConfirm: () => C ? .onYes(),
            onCancel: () => w(null)
        })]
    })
}

function Yt() {
    let {
        data: e,
        isLoading: t,
        error: n
    } = rt();
    return (0, Z.jsxs)(Z.Fragment, {
        children: [(0, Z.jsx)(`div`, {
            className: `set-pane-h`,
            children: (0, Z.jsxs)(`div`, {
                children: [(0, Z.jsx)(`div`, {
                    className: `set-pane-t`,
                    children: `Notifications`
                }), (0, Z.jsx)(`div`, {
                    className: `set-pane-s`,
                    children: `Email notifications for HR events, by user role.`
                })]
            })
        }), (0, Z.jsxs)(`div`, {
            className: `set-card`,
            children: [(0, Z.jsx)(`div`, {
                className: `set-tbl-wrap`,
                children: (0, Z.jsxs)(`table`, {
                    className: `set-tbl no-std`,
                    children: [(0, Z.jsx)(`thead`, {
                        children: (0, Z.jsxs)(`tr`, {
                            children: [(0, Z.jsx)(`th`, {
                                children: `Notification Type`
                            }), (e ? .matrix.columns ? ? [`CEO Admin`, `HR Admin`, `HR Executive`]).map(e => (0, Z.jsx)(`th`, {
                                children: e
                            }, e))]
                        })
                    }), (0, Z.jsx)(`tbody`, {
                        children: t ? (0, Z.jsx)(`tr`, {
                            children: (0, Z.jsx)(`td`, {
                                colSpan: 4,
                                style: {
                                    textAlign: `center`,
                                    color: `var(--ink-muted)`,
                                    padding: 20
                                },
                                children: `Loading…`
                            })
                        }) : n ? (0, Z.jsx)(`tr`, {
                            children: (0, Z.jsx)(`td`, {
                                colSpan: 4,
                                style: {
                                    textAlign: `center`,
                                    color: `var(--ink-muted)`,
                                    padding: 20
                                },
                                children: `Failed to load notifications.`
                            })
                        }) : e.matrix.rows.map(e => (0, Z.jsxs)(`tr`, {
                            children: [(0, Z.jsx)(`td`, {
                                children: e.name
                            }), e.values.map((e, t) => (0, Z.jsx)(`td`, {
                                children: (0, Z.jsx)(`span`, {
                                    className: `set-sw${e?` on`:``}`,
                                    style: {
                                        cursor: `not-allowed`,
                                        opacity: .7
                                    },
                                    title: `Notification preferences are read-only in this release`
                                })
                            }, t))]
                        }, e.name))
                    })]
                })
            }), (0, Z.jsx)(`div`, {
                style: {
                    fontSize: 11.5,
                    color: `var(--ink-subtle)`,
                    marginTop: 10
                },
                children: `Preferences are read-only in this release.`
            })]
        })]
    })
}

function Xt(e, t) {
    if (!e || !t) return null;
    let [n, r, i] = e.split(`-`), [a, o] = t.split(`:`), s = parseInt(a, 10), c = s >= 12 ? `PM` : `AM`;
    return s = s % 12 || 12, `${i}/${r}/${n} ${String(s).padStart(2,`0`)}:${o}:00 ${c}`
}

function Zt() {
    let {
        data: e
    } = it(), t = at(), {
        toast: n
    } = g(), [r, i] = (0, U.useState)(``), [a, o] = (0, U.useState)(``), [s, c] = (0, U.useState)(``), [l, u] = (0, U.useState)(``), [d, f] = (0, U.useState)(!1), p = !!e ? .support_granted;
    return (0, Z.jsxs)(Z.Fragment, {
        children: [(0, Z.jsx)(`div`, {
            className: `set-pane-h`,
            children: (0, Z.jsxs)(`div`, {
                children: [(0, Z.jsx)(`div`, {
                    className: `set-pane-t`,
                    children: `Support Access`
                }), (0, Z.jsx)(`div`, {
                    className: `set-pane-s`,
                    children: `Grant Kredily support a time-boxed window into your account.`
                })]
            })
        }), (0, Z.jsxs)(`div`, {
            className: `set-card`,
            children: [(0, Z.jsx)(`div`, {
                className: `set-acc-warn`,
                children: p ? `Kredily support has access to your account${e?.end_time?` until ${e.end_time}`:``}.` : `Kredily support doesn't have access to your account.`
            }), (0, Z.jsx)(`div`, {
                style: {
                    fontSize: 13,
                    color: `var(--ink-muted)`,
                    marginBottom: 14
                },
                children: `Allow Kredily support team to access your account to assist you:`
            }), (0, Z.jsxs)(`div`, {
                className: `set-acc-row`,
                children: [(0, Z.jsx)(`label`, {
                    children: `Access From`
                }), (0, Z.jsx)(`input`, {
                    className: `form-input`,
                    type: `date`,
                    value: r,
                    onChange: e => i(e.target.value)
                }), (0, Z.jsx)(`input`, {
                    className: `form-input`,
                    type: `time`,
                    value: a,
                    onChange: e => o(e.target.value)
                })]
            }), (0, Z.jsxs)(`div`, {
                className: `set-acc-row`,
                children: [(0, Z.jsx)(`label`, {
                    children: `Access To`
                }), (0, Z.jsx)(`input`, {
                    className: `form-input`,
                    type: `date`,
                    value: s,
                    onChange: e => c(e.target.value)
                }), (0, Z.jsx)(`input`, {
                    className: `form-input`,
                    type: `time`,
                    value: l,
                    onChange: e => u(e.target.value)
                })]
            }), (0, Z.jsxs)(`label`, {
                className: `set-acc-agree`,
                children: [(0, Z.jsx)(`input`, {
                    type: `checkbox`,
                    checked: d,
                    onChange: e => f(e.target.checked)
                }), ` I agree that Kredily support team will have access to my account between the time selected above.`]
            }), (0, Z.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    flexWrap: `wrap`
                },
                children: [(0, Z.jsx)(`button`, {
                    className: `btn bp bsm`,
                    disabled: t.isPending,
                    onClick: () => {
                        let e = Xt(r, a),
                            i = Xt(s, l);
                        if (!e || !i) {
                            n({
                                variant: `error`,
                                title: `Select both an Access From and Access To date & time.`
                            });
                            return
                        }
                        if (!d) {
                            n({
                                variant: `error`,
                                title: `Please accept the support-access agreement.`
                            });
                            return
                        }
                        t.mutate({
                            granted: !0,
                            start_time: e,
                            end_time: i,
                            agreed: !0
                        }, {
                            onSuccess: () => n({
                                variant: `success`,
                                title: `Support access window saved`
                            }),
                            onError: e => n({
                                variant: `error`,
                                title: e instanceof Error ? e.message : `Failed to save`
                            })
                        })
                    },
                    children: t.isPending ? `Saving…` : `Allow Access`
                }), p && (0, Z.jsx)(`button`, {
                    className: `btn bs bsm`,
                    disabled: t.isPending,
                    onClick: () => t.mutate({
                        granted: !1
                    }, {
                        onSuccess: () => n({
                            variant: `success`,
                            title: `Support access revoked`
                        }),
                        onError: e => n({
                            variant: `error`,
                            title: e instanceof Error ? e.message : `Failed to revoke`
                        })
                    }),
                    children: `Revoke Access`
                })]
            })]
        })]
    })
}

function Qt({
    initialTab: e
} = {}) {
    let [t, n] = (0, U.useState)(e === `icici` ? `icici` : `kredpay`), r = M(`icici_integration`).status, i = r !== `loading`, a = ct({
        enabled: i
    }), o = i && a.data ? .enabled !== !1, s = o && r === `open` ? t : `kredpay`;
    return (0, Z.jsxs)(Z.Fragment, {
        children: [(0, Z.jsx)(`div`, {
            className: `set-pane-h`,
            children: (0, Z.jsxs)(`div`, {
                children: [(0, Z.jsx)(`div`, {
                    className: `set-pane-t`,
                    children: `Bank Integration`
                }), (0, Z.jsx)(`div`, {
                    className: `set-pane-s`,
                    children: `Wallet ledger, payout logs & corporate banking.`
                })]
            })
        }), (0, Z.jsxs)(`div`, {
            className: `set-itabs`,
            children: [(0, Z.jsx)(`button`, {
                className: `set-itab${s===`kredpay`?` active`:``}`,
                onClick: () => n(`kredpay`),
                children: `KredPay Wallet`
            }), o && (0, Z.jsx)(N, {
                feature: `icici_integration`,
                children: (0, Z.jsx)(`button`, {
                    className: `set-itab${s===`icici`?` active`:``}`,
                    onClick: () => n(`icici`),
                    children: `ICICI Business Banking`
                })
            })]
        }), s === `kredpay` ? (0, Z.jsx)($t, {}) : (0, Z.jsx)(on, {})]
    })
}

function $t() {
    let {
        data: e,
        isLoading: t,
        error: n
    } = ot(), [r, i] = (0, U.useState)(`ledger`);
    return t ? (0, Z.jsxs)(`div`, {
        className: `cpx-empty`,
        children: [(0, Z.jsx)(`div`, {
            className: `cpx-empty-ic`,
            children: `⏳`
        }), `Loading KredPay data…`]
    }) : n || !e ? (0, Z.jsxs)(`div`, {
        className: `cpx-empty`,
        children: [(0, Z.jsx)(`div`, {
            className: `cpx-empty-ic`,
            children: `⚠️`
        }), `Failed to load KredPay data.`]
    }) : e.connected ? (0, Z.jsxs)(Z.Fragment, {
        children: [(0, Z.jsxs)(`div`, {
            className: `set-itabs`,
            style: {
                marginBottom: 14
            },
            children: [(0, Z.jsx)(`button`, {
                className: `set-itab${r===`ledger`?` active`:``}`,
                onClick: () => i(`ledger`),
                children: `Wallet Ledger`
            }), (0, Z.jsx)(`button`, {
                className: `set-itab${r===`logs`?` active`:``}`,
                onClick: () => i(`logs`),
                children: `Payout Logs`
            })]
        }), r === `ledger` ? (0, Z.jsx)(en, {
            data: e
        }) : (0, Z.jsx)(tn, {})]
    }) : (0, Z.jsx)(`div`, {
        className: `set-card`,
        children: (0, Z.jsxs)(`div`, {
            className: `set-soon`,
            children: [(0, Z.jsx)(`b`, {
                children: `KredPay Wallet not connected`
            }), (0, Z.jsx)(`span`, {
                children: `Enable KredPay in your Kredily dashboard to see your wallet ledger and payout logs here.`
            })]
        })
    })
}

function en({
    data: e
}) {
    return (0, Z.jsxs)(`div`, {
        className: `set-card`,
        children: [e.start_date && (0, Z.jsxs)(`div`, {
            className: `set-int-tag`,
            style: {
                marginBottom: 12
            },
            children: [e.start_date, ` — `, e.end_date]
        }), (0, Z.jsx)(`div`, {
            className: `set-tbl-wrap`,
            children: e.ledger.length === 0 ? (0, Z.jsxs)(`div`, {
                className: `set-soon`,
                children: [(0, Z.jsx)(`b`, {
                    children: `No ledger entries`
                }), (0, Z.jsx)(`span`, {
                    children: `Transactions will appear here once your wallet is active.`
                })]
            }) : (0, Z.jsxs)(`table`, {
                className: `set-tbl no-std`,
                children: [(0, Z.jsx)(`thead`, {
                    children: (0, Z.jsxs)(`tr`, {
                        children: [(0, Z.jsx)(`th`, {
                            children: `Date`
                        }), (0, Z.jsx)(`th`, {
                            children: `Description`
                        }), (0, Z.jsx)(`th`, {
                            children: `Type`
                        }), (0, Z.jsx)(`th`, {
                            children: `Amount`
                        }), (0, Z.jsx)(`th`, {
                            children: `Balance`
                        })]
                    })
                }), (0, Z.jsx)(`tbody`, {
                    children: e.ledger.map((e, t) => (0, Z.jsxs)(`tr`, {
                        children: [(0, Z.jsx)(`td`, {
                            children: e.date || `—`
                        }), (0, Z.jsx)(`td`, {
                            children: e.description
                        }), (0, Z.jsx)(`td`, {
                            className: e.type === `cr` ? `bk-cr` : `bk-dr`,
                            children: e.type === `cr` ? `Credit` : `Debit`
                        }), (0, Z.jsxs)(`td`, {
                            children: [`₹`, e.amount.toLocaleString(`en-IN`)]
                        }), (0, Z.jsxs)(`td`, {
                            children: [`₹`, e.balance.toLocaleString(`en-IN`)]
                        })]
                    }, t))
                })]
            })
        })]
    })
}

function tn() {
    let [e, t] = (0, U.useState)(1), {
        data: n,
        isLoading: r
    } = st(e);
    if (r) return (0, Z.jsx)(`div`, {
        className: `set-card`,
        children: (0, Z.jsx)(`div`, {
            className: `set-soon`,
            children: `Loading payout logs…`
        })
    });
    let i = n ? .data ? ? [],
        a = n ? Math.max(1, Math.ceil(n.total / n.pageSize)) : 1;
    return (0, Z.jsxs)(`div`, {
        className: `set-card`,
        children: [(0, Z.jsx)(`div`, {
            className: `set-tbl-wrap`,
            children: i.length === 0 ? (0, Z.jsxs)(`div`, {
                className: `set-soon`,
                children: [(0, Z.jsx)(`b`, {
                    children: `No payout logs`
                }), (0, Z.jsx)(`span`, {
                    children: `Completed payouts will appear here.`
                })]
            }) : (0, Z.jsxs)(`table`, {
                className: `set-tbl no-std`,
                children: [(0, Z.jsx)(`thead`, {
                    children: (0, Z.jsxs)(`tr`, {
                        children: [(0, Z.jsx)(`th`, {
                            children: `Date`
                        }), (0, Z.jsx)(`th`, {
                            children: `Message`
                        }), (0, Z.jsx)(`th`, {
                            children: `Employees`
                        }), (0, Z.jsx)(`th`, {
                            children: `Status`
                        })]
                    })
                }), (0, Z.jsx)(`tbody`, {
                    children: i.map((e, t) => (0, Z.jsxs)(`tr`, {
                        children: [(0, Z.jsx)(`td`, {
                            children: e.date || `—`
                        }), (0, Z.jsx)(`td`, {
                            children: e.message
                        }), (0, Z.jsx)(`td`, {
                            children: e.employee_count
                        }), (0, Z.jsx)(`td`, {
                            children: (0, Z.jsx)(`span`, {
                                className: e.status === `ok` ? `bk-ok` : `bk-fail`,
                                children: e.status === `ok` ? `✓ OK` : `✕ Failed`
                            })
                        })]
                    }, t))
                })]
            })
        }), a > 1 && (0, Z.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                justifyContent: `flex-end`,
                padding: `8px 10px`,
                alignItems: `center`
            },
            children: [(0, Z.jsx)(`button`, {
                className: `btn bs bxs`,
                disabled: e <= 1,
                onClick: () => t(e => e - 1),
                children: `‹ Prev`
            }), (0, Z.jsxs)(`span`, {
                style: {
                    fontSize: 12,
                    color: `var(--ink-muted)`
                },
                children: [`Page `, e, ` / `, a]
            }), (0, Z.jsx)(`button`, {
                className: `btn bs bxs`,
                disabled: e >= a,
                onClick: () => t(e => e + 1),
                children: `Next ›`
            })]
        })]
    })
}

function nn(e) {
    let t = (e.registration_status ? ? (e.status === `Active` ? `REGISTERED` : e.status ? ? ``)).toUpperCase();
    return t === `REGISTERED` || t === `PENDING` || t === `FAILED` || t === `DEREGISTERED` ? t : `NOT_REGISTERED`
}
var Q = e => e instanceof Error && e.message || `Something went wrong. Try again.`,
    rn = /^\S{1,32}$/,
    an = {
        fontSize: 12,
        color: `var(--danger)`,
        marginTop: 4
    },
    $ = {
        fontSize: 12.5,
        color: `var(--ink-muted)`
    };

function on() {
    let {
        data: e,
        isLoading: t,
        error: n
    } = ct();
    if (t) return (0, Z.jsxs)(`div`, {
        className: `cpx-empty`,
        children: [(0, Z.jsx)(`div`, {
            className: `cpx-empty-ic`,
            children: `⏳`
        }), `Loading ICICI data…`]
    });
    if (n || !e) return (0, Z.jsxs)(`div`, {
        className: `cpx-empty`,
        children: [(0, Z.jsx)(`div`, {
            className: `cpx-empty-ic`,
            children: `⚠️`
        }), `Failed to load ICICI data. Reload the page to try again.`]
    });
    let r = nn(e);
    return (0, Z.jsxs)(Z.Fragment, {
        children: [r === `REGISTERED` ? (0, Z.jsx)(fn, {
            data: e
        }) : r === `PENDING` ? (0, Z.jsx)(un, {
            data: e
        }) : r === `FAILED` ? (0, Z.jsx)(dn, {
            data: e
        }) : (0, Z.jsx)(ln, {
            data: e,
            disabled: r === `DEREGISTERED`
        }), (0, Z.jsx)(yn, {})]
    })
}

function sn({
    chip: e,
    tone: t,
    actions: n,
    children: r
}) {
    let i = p().user,
        a = i ? .actualRole !== `partner` || !!i ? .isMultiCompany;
    return (0, Z.jsxs)(`div`, {
        className: `set-card`,
        style: {
            marginBottom: 14
        },
        children: [(0, Z.jsxs)(`div`, {
            className: `set-card-h`,
            children: [(0, Z.jsx)(`div`, {
                className: `bk-icici-logo`,
                children: `ICICI`
            }), (0, Z.jsxs)(`div`, {
                children: [(0, Z.jsx)(`div`, {
                    className: `set-card-t`,
                    children: `ICICI Business Banking`
                }), (0, Z.jsx)(`span`, {
                    className: `set-int-status${t===`ok`?` ok`:``}`,
                    style: t === `bad` ? {
                        background: `var(--red-bg)`,
                        color: `var(--danger)`
                    } : void 0,
                    children: e
                })]
            }), a && n && (0, Z.jsx)(`div`, {
                className: `set-int-actions`,
                children: n
            })]
        }), r]
    })
}

function cn({
    data: e
}) {
    let t = [
        [`Corporate ID`, e.corp_id],
        [`User ID`, e.user_id],
        [`Account`, e.account_title],
        [`Account #`, e.account_number],
        [`Token`, e.token],
        [`Valid Till`, e.valid_till]
    ].filter(([, e]) => e);
    return t.length ? (0, Z.jsxs)(`div`, {
        className: `set-int-sec`,
        children: [(0, Z.jsx)(`div`, {
            className: `set-int-sec-t`,
            children: `Account Details`
        }), (0, Z.jsx)(`div`, {
            className: `bk-kv-grid`,
            children: t.map(([e, t]) => (0, Z.jsxs)(`div`, {
                className: `bk-kv`,
                children: [(0, Z.jsx)(`span`, {
                    className: `k`,
                    children: e
                }), (0, Z.jsx)(`span`, {
                    className: `v`,
                    children: t
                })]
            }, e))
        })]
    }) : null
}

function ln({
    data: e,
    disabled: t
}) {
    let [n, r] = (0, U.useState)(!1);
    return (0, Z.jsxs)(Z.Fragment, {
        children: [(0, Z.jsxs)(sn, {
            chip: t ? `Disabled` : `Not linked`,
            actions: (0, Z.jsx)(`button`, {
                className: `btn bp bsm`,
                onClick: () => r(!0),
                children: `＋ Link ICICI Account`
            }),
            children: [(0, Z.jsx)(`div`, {
                className: `set-int-tag`,
                children: t ? `ICICI was disabled for this company. Link the account again to resume direct payouts.` : `Link your ICICI corporate account to pay salaries straight from it. Keep the Corp ID and User ID from your ICICI Corporate Banking login ready.`
            }), t && e.last_message && (0, Z.jsxs)(`div`, {
                className: `set-mod-note`,
                children: [`Last message from ICICI: `, e.last_message]
            })]
        }), (0, Z.jsx)(gn, {
            open: n,
            onOpenChange: r
        })]
    })
}

function un({
    data: e
}) {
    return (0, Z.jsxs)(sn, {
        chip: `Pending approval`,
        actions: (0, Z.jsxs)(Z.Fragment, {
            children: [(0, Z.jsx)(pn, {}), (0, Z.jsx)(mn, {})]
        }),
        children: [(0, Z.jsx)(cn, {
            data: e
        }), (0, Z.jsx)(`div`, {
            className: `set-mod-note`,
            children: `Approve the registration in the ICICI Corporate Banking Portal, then press Refresh Status.`
        })]
    })
}

function dn({
    data: e
}) {
    return (0, Z.jsxs)(sn, {
        chip: `Failed`,
        tone: `bad`,
        actions: (0, Z.jsx)(mn, {
            clear: !0
        }),
        children: [(0, Z.jsx)(cn, {
            data: e
        }), (0, Z.jsxs)(`div`, {
            className: `set-mod-note`,
            children: [e.last_message ? `ICICI said: ${e.last_message.replace(/\.$/,``)}. ` : ``, `Press Clear and Set Up Again, then link the account with the correct Corp ID and User ID. If it fails again, contact ICICI.`]
        })]
    })
}

function fn({
    data: e
}) {
    let [t, n] = (0, U.useState)(!1), [r, i] = (0, U.useState)(!1), a = !!e.account_number;
    return (0, Z.jsxs)(Z.Fragment, {
        children: [(0, Z.jsxs)(sn, {
            chip: `Active`,
            tone: `ok`,
            actions: (0, Z.jsxs)(Z.Fragment, {
                children: [(0, Z.jsx)(pn, {}), (0, Z.jsx)(`button`, {
                    className: `btn bs bsm`,
                    onClick: () => i(!0),
                    children: a ? `Change Account` : `Select Account`
                }), (0, Z.jsx)(`button`, {
                    className: `btn bp bsm`,
                    onClick: () => n(!0),
                    children: e.token ? `Change Token` : `＋ Add Token`
                }), (0, Z.jsx)(mn, {})]
            }),
            children: [(0, Z.jsx)(cn, {
                data: e
            }), (!a || !e.token) && (0, Z.jsx)(`div`, {
                className: `set-mod-note`,
                children: a ? `Next, add the payout token issued by ICICI.` : `Next, select the ICICI account to pay salaries from.`
            })]
        }), (0, Z.jsx)(_n, {
            open: t,
            onOpenChange: n,
            hasToken: !!e.token
        }), (0, Z.jsx)(vn, {
            open: r,
            onOpenChange: i
        })]
    })
}

function pn() {
    let e = dt(),
        {
            toast: t
        } = g();
    return (0, Z.jsx)(`button`, {
        className: `btn bs bsm`,
        disabled: e.isPending,
        onClick: () => e.mutate(void 0, {
            onSuccess: e => t({
                variant: `success`,
                title: e.message
            }),
            onError: e => t({
                variant: `error`,
                title: `Could not refresh`,
                description: Q(e)
            })
        }),
        children: e.isPending ? `Checking…` : `↻ Refresh Status`
    })
}

function mn({
    clear: e = !1
}) {
    let t = ft(),
        {
            toast: n
        } = g(),
        [r, i] = (0, U.useState)(!1),
        a = () => {
            i(!1), t.mutate(void 0, {
                onSuccess: e => n({
                    variant: `success`,
                    title: e.message
                }),
                onError: t => n({
                    variant: `error`,
                    title: e ? `Could not clear the setup` : `Could not disable ICICI`,
                    description: Q(t)
                })
            })
        };
    return (0, Z.jsxs)(Z.Fragment, {
        children: [(0, Z.jsx)(`button`, {
            className: e ? `btn bp bsm` : `btn br bsm`,
            disabled: t.isPending,
            onClick: () => e ? a() : i(!0),
            children: t.isPending ? `Working…` : e ? `Clear and Set Up Again` : `Disable`
        }), (0, Z.jsx)(x, {
            open: r,
            onOpenChange: i,
            icon: `⚠️`,
            title: `Disable ICICI?`,
            subtitle: `Kredily's access at ICICI is withdrawn, and salary payouts from this account stop until you link it again.`,
            footer: (0, Z.jsxs)(Z.Fragment, {
                children: [(0, Z.jsx)(`button`, {
                    className: `btn bs`,
                    onClick: () => i(!1),
                    children: `Cancel`
                }), (0, Z.jsx)(`button`, {
                    className: `btn br`,
                    onClick: a,
                    children: `Disable ICICI`
                })]
            }),
            children: (0, Z.jsx)(`p`, {
                style: $,
                children: `You can link the account again at any time. ICICI will ask for approval again.`
            })
        })]
    })
}

function hn({
    id: e,
    label: t,
    value: n,
    onChange: r
}) {
    return (0, Z.jsxs)(`div`, {
        className: `form-group`,
        children: [(0, Z.jsx)(`label`, {
            className: `form-label`,
            htmlFor: e,
            children: t
        }), (0, Z.jsx)(`input`, {
            id: e,
            className: `form-input`,
            value: n,
            maxLength: 32,
            autoComplete: `off`,
            onChange: e => r(e.target.value)
        })]
    })
}

function gn({
    open: e,
    onOpenChange: t
}) {
    let [n, r] = (0, U.useState)(``), [i, a] = (0, U.useState)(``), [o, s] = (0, U.useState)(``), [c, l] = (0, U.useState)(``), u = ut(), {
        toast: d
    } = g(), f = e => {
        e || l(``), t(e)
    };
    return (0, Z.jsxs)(x, {
        open: e,
        onOpenChange: e => {
            (e || !u.isPending) && f(e)
        },
        icon: `🏦`,
        title: `Link ICICI Account`,
        subtitle: `Enter the IDs from your ICICI Corporate Banking login. After you submit, approve the request in the ICICI portal.`,
        footer: (0, Z.jsxs)(Z.Fragment, {
            children: [(0, Z.jsx)(`button`, {
                className: `btn bs`,
                disabled: u.isPending,
                onClick: () => f(!1),
                children: `Cancel`
            }), (0, Z.jsx)(`button`, {
                className: `btn bp`,
                disabled: u.isPending,
                onClick: () => {
                    let e = n.trim(),
                        t = i.trim(),
                        c = o.trim(),
                        p = e ? rn.test(e) ? t ? rn.test(t) ? c && !rn.test(c) ? `The Alias ID must be up to 32 characters with no spaces.` : `` : `The User ID must be up to 32 characters with no spaces.` : `Enter the User ID.` : `The Corp ID must be up to 32 characters with no spaces.` : `Enter the Corp ID.`;
                    l(p), !p && u.mutate({
                        corp_id: e,
                        user_id: t,
                        ...c ? {
                            alias_id: c
                        } : {}
                    }, {
                        onSuccess: e => {
                            d({
                                variant: `success`,
                                title: e.message
                            }), f(!1), r(``), a(``), s(``)
                        },
                        onError: e => l(Q(e))
                    })
                },
                children: u.isPending ? `Sending to ICICI…` : `Link Account`
            })]
        }),
        children: [(0, Z.jsx)(hn, {
            id: `icici-corp`,
            label: `Corp ID`,
            value: n,
            onChange: r
        }), (0, Z.jsx)(hn, {
            id: `icici-user`,
            label: `User ID`,
            value: i,
            onChange: a
        }), (0, Z.jsx)(hn, {
            id: `icici-alias`,
            label: `Alias ID (optional)`,
            value: o,
            onChange: s
        }), c && (0, Z.jsx)(`div`, {
            role: `alert`,
            style: an,
            children: c
        })]
    })
}

function _n({
    open: e,
    onOpenChange: t,
    hasToken: n
}) {
    let [r, i] = (0, U.useState)(``), [a, o] = (0, U.useState)(``), [s, c] = (0, U.useState)(``), l = pt(), {
        toast: u
    } = g(), d = new Date().toLocaleDateString(`en-CA`), f = e => {
        e || (c(``), i(``), o(``)), t(e)
    };
    return (0, Z.jsxs)(x, {
        open: e,
        onOpenChange: e => {
            (e || !l.isPending) && f(e)
        },
        icon: `🔐`,
        title: n ? `Change ICICI Token` : `Add ICICI Token`,
        subtitle: `Enter the token number and expiry date that ICICI issued for payouts.`,
        footer: (0, Z.jsxs)(Z.Fragment, {
            children: [(0, Z.jsx)(`button`, {
                className: `btn bs`,
                disabled: l.isPending,
                onClick: () => f(!1),
                children: `Cancel`
            }), (0, Z.jsx)(`button`, {
                className: `btn bp`,
                disabled: l.isPending,
                onClick: () => {
                    let e = r.trim(),
                        t = /^\d{4,10}$/.test(e) ? Number(e) > 2147483647 ? `That token number is too large. Check the number on your ICICI token.` : a ? a < d ? `That expiry date has passed. Enter the expiry date of a current token.` : `` : `Enter the token's expiry date.` : `The token number must be 4 to 10 digits, as shown on your ICICI token.`;
                    c(t), !t && l.mutate({
                        token_number: e,
                        expiry_date: a
                    }, {
                        onSuccess: e => {
                            u({
                                variant: `success`,
                                title: e.message
                            }), f(!1)
                        },
                        onError: e => c(Q(e))
                    })
                },
                children: l.isPending ? `Saving…` : `Save Token`
            })]
        }),
        children: [(0, Z.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, Z.jsx)(`label`, {
                className: `form-label`,
                htmlFor: `icici-token`,
                children: `Token Number`
            }), (0, Z.jsx)(`input`, {
                id: `icici-token`,
                className: `form-input`,
                inputMode: `numeric`,
                maxLength: 10,
                autoComplete: `off`,
                placeholder: `4 to 10 digits`,
                value: r,
                onChange: e => i(e.target.value.replace(/\D/g, ``))
            })]
        }), (0, Z.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, Z.jsx)(`label`, {
                className: `form-label`,
                htmlFor: `icici-expiry`,
                children: `Expiry Date`
            }), (0, Z.jsx)(`input`, {
                id: `icici-expiry`,
                className: `form-input`,
                type: `date`,
                min: d,
                value: a,
                onChange: e => o(e.target.value)
            })]
        }), s && (0, Z.jsx)(`div`, {
            role: `alert`,
            style: an,
            children: s
        })]
    })
}

function vn({
    open: e,
    onOpenChange: t
}) {
    let {
        data: n,
        isLoading: r,
        error: i
    } = ht(e), a = mt(), {
        toast: o
    } = g(), [s, c] = (0, U.useState)(null), [l, u] = (0, U.useState)(``), d = n ? .accounts ? ? [], f = s ? ? d.find(e => e.linked) ? .id ? ? null, p = e => {
        e || (u(``), c(null)), t(e)
    };
    return (0, Z.jsxs)(x, {
        open: e,
        onOpenChange: e => {
            (e || !a.isPending) && p(e)
        },
        icon: `🏦`,
        title: `Account for Payouts`,
        subtitle: `Choose the ICICI account salaries are paid from. ICICI checks that it is mapped to your Corp ID.`,
        footer: (0, Z.jsxs)(Z.Fragment, {
            children: [(0, Z.jsx)(`button`, {
                className: `btn bs`,
                disabled: a.isPending,
                onClick: () => p(!1),
                children: `Cancel`
            }), (0, Z.jsx)(`button`, {
                className: `btn bp`,
                disabled: a.isPending || !d.length,
                onClick: () => {
                    if (f == null) {
                        u(`Choose an account from the list.`);
                        return
                    }
                    u(``), a.mutate({
                        account_id: f
                    }, {
                        onSuccess: e => {
                            o({
                                variant: `success`,
                                title: e.message
                            }), p(!1)
                        },
                        onError: e => u(Q(e))
                    })
                },
                children: a.isPending ? `Checking with ICICI…` : `Use This Account`
            })]
        }),
        children: [r ? (0, Z.jsx)(`p`, {
            style: $,
            children: `Loading accounts…`
        }) : i ? (0, Z.jsx)(`p`, {
            role: `alert`,
            style: an,
            children: Q(i)
        }) : d.length ? (0, Z.jsx)(`div`, {
            role: `radiogroup`,
            "aria-label": `ICICI accounts`,
            children: d.map(e => (0, Z.jsxs)(`label`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 10,
                    padding: `10px 0`,
                    fontSize: 13,
                    borderBottom: `1px solid var(--edge-soft)`,
                    cursor: `pointer`
                },
                children: [(0, Z.jsx)(`input`, {
                    type: `radio`,
                    name: `icici-account`,
                    style: {
                        accentColor: `var(--accent)`
                    },
                    checked: f === e.id,
                    onChange: () => c(e.id)
                }), (0, Z.jsxs)(`span`, {
                    style: {
                        flex: 1
                    },
                    children: [(0, Z.jsx)(`b`, {
                        children: e.account_title || `ICICI account`
                    }), ` `, (0, Z.jsx)(`span`, {
                        style: $,
                        children: e.account_number
                    })]
                }), (0, Z.jsx)(`span`, {
                    style: $,
                    children: e.linked ? `In use` : e.ifsc
                })]
            }, e.id))
        }) : (0, Z.jsx)(`p`, {
            style: $,
            children: `No ICICI accounts found. Add your ICICI current account under Company Profile → Statutory → Bank Account Info, then come back here.`
        }), l && (0, Z.jsx)(`div`, {
            role: `alert`,
            style: an,
            children: l
        })]
    })
}

function yn() {
    let [e, t] = (0, U.useState)(1), {
        data: n,
        isLoading: r
    } = lt(e);
    return (0, Z.jsxs)(`div`, {
        className: `set-card`,
        style: {
            marginTop: 14
        },
        children: [(0, Z.jsx)(`div`, {
            className: `set-int-sec-t`,
            style: {
                marginTop: 0
            },
            children: `Transaction Logs`
        }), (0, Z.jsx)(`div`, {
            className: `set-tbl-wrap`,
            children: r ? (0, Z.jsx)(`div`, {
                className: `set-soon`,
                children: `Loading transaction logs…`
            }) : !n || n.data.length === 0 ? (0, Z.jsxs)(`div`, {
                className: `set-soon`,
                children: [(0, Z.jsx)(`b`, {
                    children: `No transaction logs`
                }), (0, Z.jsx)(`span`, {
                    children: `ICICI transaction history will appear here once payouts are processed.`
                })]
            }) : (0, Z.jsxs)(`table`, {
                className: `set-tbl no-std`,
                children: [(0, Z.jsx)(`thead`, {
                    children: (0, Z.jsxs)(`tr`, {
                        children: [(0, Z.jsx)(`th`, {
                            children: `Date`
                        }), (0, Z.jsx)(`th`, {
                            children: `Message`
                        }), (0, Z.jsx)(`th`, {
                            children: `Employees`
                        }), (0, Z.jsx)(`th`, {
                            children: `Status`
                        })]
                    })
                }), (0, Z.jsx)(`tbody`, {
                    children: n.data.map((e, t) => (0, Z.jsxs)(`tr`, {
                        children: [(0, Z.jsx)(`td`, {
                            children: e.date || `—`
                        }), (0, Z.jsx)(`td`, {
                            children: e.message
                        }), (0, Z.jsx)(`td`, {
                            children: e.employee_count
                        }), (0, Z.jsx)(`td`, {
                            children: (0, Z.jsx)(`span`, {
                                className: e.status === `ok` ? `bk-ok` : `bk-fail`,
                                children: e.status === `ok` ? `✓ OK` : `✕ Failed`
                            })
                        })]
                    }, t))
                })]
            })
        }), n && Math.ceil(n.total / n.pageSize) > 1 && (0, Z.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                justifyContent: `flex-end`,
                padding: `8px 10px`,
                alignItems: `center`
            },
            children: [(0, Z.jsx)(`button`, {
                className: `btn bs bxs`,
                disabled: e <= 1,
                onClick: () => t(e => e - 1),
                children: `‹ Prev`
            }), (0, Z.jsxs)(`span`, {
                style: {
                    fontSize: 12,
                    color: `var(--ink-muted)`
                },
                children: [`Page `, e, ` / `, Math.ceil(n.total / n.pageSize)]
            }), (0, Z.jsx)(`button`, {
                className: `btn bs bxs`,
                disabled: e >= Math.ceil(n.total / n.pageSize),
                onClick: () => t(e => e + 1),
                children: `Next ›`
            })]
        })]
    })
}
var bn = [`workweek`, `modules`, `localization`, `controls`, `perms2`, `notif`, `support`, `bank`],
    xn = e => bn.includes(e),
    Sn = () => {
        let e = typeof window < `u` ? window.location.hostname.split(`.`)[0] : ``;
        return (e && e !== `localhost` && e !== `app` ? e : `CO`).slice(0, 4)
    };

function Cn({
    initialPane: e,
    initialTab: t
} = {}) {
    let n = r(),
        [i, a] = (0, U.useState)(xn(e) ? e : `workweek`),
        o = y(`localization.v2`),
        s = p().user ? .actualRole === `partner`,
        c = (e => e === `localization` && !o || s && (e === `perms2` || e === `support`))(i) ? `workweek` : i,
        l = e => c === e ? ` active` : ``;
    return (0, Z.jsx)(`div`, {
        id: `view-settings`,
        className: `view active`,
        children: (0, Z.jsxs)(`div`, {
            className: `set-shell`,
            children: [(0, Z.jsxs)(`div`, {
                className: `set-head`,
                children: [(0, Z.jsx)(`div`, {
                    className: `set-logo`,
                    children: Sn()
                }), (0, Z.jsxs)(`div`, {
                    children: [(0, Z.jsx)(`div`, {
                        className: `set-co`,
                        children: `Company Settings`
                    }), (0, Z.jsx)(`div`, {
                        className: `set-co-sub`,
                        children: `Workspace, governance & integrations`
                    })]
                })]
            }), (0, Z.jsxs)(`div`, {
                className: `set-body`,
                children: [(0, Z.jsxs)(`nav`, {
                    className: `set-rail`,
                    "aria-label": `Settings sections`,
                    children: [(0, Z.jsx)(`div`, {
                        className: `set-rail-grp`,
                        children: `Workspace`
                    }), (0, Z.jsxs)(`button`, {
                        className: `set-nav${l(`workweek`)}`,
                        onClick: () => a(`workweek`),
                        children: [(0, Z.jsx)(`span`, {
                            className: `set-nav-ic`,
                            children: `🗓`
                        }), `Work Week`]
                    }), (0, Z.jsxs)(`button`, {
                        className: `set-nav${l(`modules`)}`,
                        onClick: () => a(`modules`),
                        children: [(0, Z.jsx)(`span`, {
                            className: `set-nav-ic`,
                            children: `🧩`
                        }), `Module Selector`]
                    }), o && (0, Z.jsxs)(`button`, {
                        className: `set-nav${l(`localization`)}`,
                        onClick: () => a(`localization`),
                        children: [(0, Z.jsx)(`span`, {
                            className: `set-nav-ic`,
                            children: `🌐`
                        }), `Localization`]
                    }), (0, Z.jsx)(`div`, {
                        className: `set-rail-grp`,
                        children: `Governance`
                    }), (0, Z.jsxs)(`button`, {
                        className: `set-nav${l(`controls`)}`,
                        onClick: () => a(`controls`),
                        children: [(0, Z.jsx)(`span`, {
                            className: `set-nav-ic`,
                            children: `🛡`
                        }), `Controls`]
                    }), !s && (0, Z.jsxs)(`button`, {
                        className: `set-nav${l(`perms2`)}`,
                        onClick: () => a(`perms2`),
                        children: [(0, Z.jsx)(`span`, {
                            className: `set-nav-ic`,
                            children: `👥`
                        }), `Roles & Permissions`]
                    }), (0, Z.jsxs)(`button`, {
                        className: `set-nav${l(`notif`)}`,
                        onClick: () => a(`notif`),
                        children: [(0, Z.jsx)(`span`, {
                            className: `set-nav-ic`,
                            children: `🔔`
                        }), `Notifications`]
                    }), !s && (0, Z.jsxs)(`button`, {
                        className: `set-nav${l(`support`)}`,
                        onClick: () => a(`support`),
                        children: [(0, Z.jsx)(`span`, {
                            className: `set-nav-ic`,
                            children: `🎧`
                        }), `Support Access`]
                    }), (0, Z.jsx)(`div`, {
                        className: `set-rail-grp`,
                        children: `Integrations`
                    }), (0, Z.jsxs)(`button`, {
                        className: `set-nav${l(`bank`)}`,
                        onClick: () => a(`bank`),
                        children: [(0, Z.jsx)(`span`, {
                            className: `set-nav-ic`,
                            children: `🏦`
                        }), `Bank Integration`]
                    }), (0, Z.jsx)(`div`, {
                        className: `set-rail-grp`,
                        children: `More`
                    }), (0, Z.jsxs)(`button`, {
                        className: `set-nav`,
                        onClick: () => n({
                            to: `/onboarding`
                        }),
                        children: [(0, Z.jsx)(`span`, {
                            className: `set-nav-ic`,
                            children: `🪄`
                        }), `Setup Wizard`]
                    })]
                }), (0, Z.jsxs)(`div`, {
                    className: `set-main`,
                    children: [(0, Z.jsx)(`section`, {
                        className: `set-pane${l(`workweek`)}`,
                        id: `set-pane-workweek`,
                        children: (0, Z.jsx)(St, {
                            active: c === `workweek`
                        })
                    }), (0, Z.jsx)(`section`, {
                        className: `set-pane${l(`modules`)}`,
                        id: `set-pane-modules`,
                        children: (0, Z.jsx)(jt, {})
                    }), o && (0, Z.jsx)(`section`, {
                        className: `set-pane${l(`localization`)}`,
                        id: `set-pane-localization`,
                        children: (0, Z.jsx)(Dt, {})
                    }), (0, Z.jsx)(`section`, {
                        className: `set-pane${l(`controls`)}`,
                        id: `set-pane-controls`,
                        children: (0, Z.jsx)(Wt, {})
                    }), !s && (0, Z.jsxs)(`section`, {
                        className: `set-pane${l(`perms2`)}`,
                        id: `set-pane-perms2`,
                        children: [(0, Z.jsx)(`div`, {
                            className: `set-pane-h`,
                            children: (0, Z.jsxs)(`div`, {
                                children: [(0, Z.jsx)(`div`, {
                                    className: `set-pane-t`,
                                    children: `Roles & Permissions`
                                }), (0, Z.jsx)(`div`, {
                                    className: `set-pane-s`,
                                    children: `Admin roles, assignments and the full capability matrix — the same manager shown in Company Profile → Admin.`
                                })]
                            })
                        }), (0, Z.jsx)(Jt, {})]
                    }), (0, Z.jsx)(`section`, {
                        className: `set-pane${l(`notif`)}`,
                        id: `set-pane-notif`,
                        children: (0, Z.jsx)(Yt, {})
                    }), !s && (0, Z.jsx)(`section`, {
                        className: `set-pane${l(`support`)}`,
                        id: `set-pane-support`,
                        children: (0, Z.jsx)(Zt, {})
                    }), (0, Z.jsx)(`section`, {
                        className: `set-pane${l(`bank`)}`,
                        id: `set-pane-bank`,
                        children: (0, Z.jsx)(Qt, {
                            initialTab: t
                        })
                    })]
                })]
            })]
        })
    })
}

function wn() {
    let {
        user: e,
        isLoading: t
    } = p(), {
        pane: n,
        tab: r
    } = P.useSearch();
    return t ? null : e ? .isSettingsAdmin ? (0, Z.jsx)(Cn, {
        initialPane: n,
        initialTab: r
    }) : (window.location.href = `/dashboard`, null)
}
export {
    wn as component
};