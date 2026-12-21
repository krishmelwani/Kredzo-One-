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
    n as o
} from "./client-CDgxSnfv.js";
import {
    n as s
} from "./Toast-3fL0CG5X.js";
import {
    _ as c,
    o as l
} from "./ui-DNbO7hJK.js";
import {
    t as u
} from "./Modal-C3p2NS52.js";
import {
    _ as d,
    d as f,
    f as p,
    g as m,
    h,
    o as g,
    s as _
} from "./schemas-0EXweDvc.js";
import {
    a as v,
    i as y,
    n as b,
    r as ee
} from "./use-pf-esi-C6GOz0sj.js";
import {
    $r as x,
    Br as te,
    Gr as S,
    Hr as C,
    Jr as w,
    Kr as T,
    Lr as ne,
    Qr as E,
    Rr as re,
    Ur as D,
    Vr as ie,
    Wr as O,
    Xr as ae,
    Yr as oe,
    Zr as se,
    ei as ce,
    ni as k,
    qr as le,
    ri as ue,
    ti as de,
    ya as fe,
    zr as pe
} from "./index-BxvwRR6o.js";
import {
    a as me,
    i as he,
    n as A,
    r as j,
    t as ge
} from "./use-settings-rsIBjUWj.js";
import {
    a as M,
    c as N,
    d as P,
    f as _e,
    g as ve,
    h as ye,
    m as be,
    o as F,
    p as xe,
    s as Se,
    t as Ce,
    u as I
} from "./CustomPayslipFormat-BpwJMLQK.js";
var L = e(t(), 1),
    R = n(),
    z = () => {
        let e = new Date;
        return `${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`
    },
    we = e => {
        if (!e) return ``;
        let [t, n, r] = e.slice(0, 10).split(`-`);
        return t && n && r ? `${r}/${n}/${t}` : e
    },
    B = e => `${e.employee_first_name??``} ${e.employee_last_name??``}`.trim(),
    Te = e => e ? `Yes` : `No`,
    Ee = e => e === !0 || e === `True` || e === `true`;

function V({
    label: e,
    children: t
}) {
    return (0, R.jsxs)(`label`, {
        className: `pfesi-field`,
        children: [(0, R.jsx)(`span`, {
            className: `pfesi-field-lbl`,
            children: e
        }), t]
    })
}

function H({
    label: e,
    on: t,
    onChange: n
}) {
    return (0, R.jsxs)(`div`, {
        className: `pfesi-field-toggle`,
        children: [(0, R.jsx)(`span`, {
            className: `pfesi-field-lbl`,
            children: e
        }), (0, R.jsx)(T, {
            on: t,
            onChange: n
        })]
    })
}

function De({
    name: e
}) {
    return (0, R.jsxs)(`div`, {
        style: {
            display: `flex`,
            alignItems: `center`,
            gap: 9,
            minWidth: 0
        },
        children: [(0, R.jsx)(`div`, {
            className: `av av-sm av1`,
            style: {
                flexShrink: 0
            },
            children: e.split(` `).filter(Boolean).map(e => e[0]).slice(0, 2).join(``).toUpperCase() || `—`
        }), (0, R.jsx)(`span`, {
            style: {
                overflow: `hidden`,
                textOverflow: `ellipsis`,
                whiteSpace: `nowrap`
            },
            children: e || `—`
        })]
    })
}
var U = `Custom Formula`,
    W = `Fixed Amount`;

function Oe(e) {
    let t = e.formula_type === `Custom Formula`,
        n = e.formula_type === `Constant`;
    return {
        is_active: e.is_active ? ? !1,
        effective_date: e.effective_date ? ? z(),
        employer_pf_contribution_based_on: t ? U : n ? W : e.employer_contribution_based_on ? ? `Basic * 12%`,
        fixed_amount: n ? String(e.amount ? ? ``) : ``,
        custom_formula: t,
        custom_components: t ? e.formula_components ? ? [] : [],
        percent: String(e.percent ? ? 12),
        statutory_minimum: e.statutory_minimum ? ? !1,
        employer_pf_included_in_ctc: e.contribution_included_in_ctc ? ? !1,
        admin_charges_in_ctc: e.edli_included_in_ctc ? ? !1,
        lop_dependant: e.lop_dependent ? ? !1,
        individual_opt_out: e.individual_opt_out ? ? !1
    }
}

function G(e, t) {
    return t ? {
        label: `Stops from`,
        hint: `${e} applies per month based on the 1st. Pick the 1st of a month to stop it for that month.`
    } : {
        label: `Effective date`
    }
}

function ke({
    pf: e,
    minAmount: t,
    options: n,
    grossDependent: r,
    components: i,
    componentOptions: a
}) {
    let o = s().toast,
        c = v(),
        [l, u] = (0, L.useState)(!1),
        d = (0, L.useMemo)(() => Oe(e), [e]),
        [f, p] = (0, L.useState)(d),
        m = (e, t) => p(n => ({ ...n,
            [e]: t
        })),
        h = e => p(t => ({ ...t,
            is_active: e,
            effective_date: e === d.is_active ? d.effective_date : z()
        })),
        g = (0, L.useMemo)(() => [...n ? ? [], U], [n]),
        _ = f.employer_pf_contribution_based_on === U,
        y = f.employer_pf_contribution_based_on === W;

    function b(e) {
        p(t => ({ ...t,
            employer_pf_contribution_based_on: e,
            custom_formula: e === U
        }))
    }

    function ee(e) {
        p(t => ({ ...t,
            custom_components: t.custom_components.includes(e) ? t.custom_components.filter(t => t !== e) : [...t.custom_components, e]
        }))
    }
    return (0, R.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, R.jsxs)(`div`, {
            className: `p2-card-title`,
            children: [`Provident Fund (PF)`, e.effective_date && (0, R.jsxs)(`span`, {
                style: {
                    marginLeft: `auto`,
                    fontSize: 11,
                    color: `var(--ink-muted)`
                },
                children: [`Effective `, we(e.effective_date)]
            }), (0, R.jsx)(`span`, {
                style: {
                    display: `flex`,
                    gap: 6,
                    marginLeft: e.effective_date ? 10 : `auto`
                },
                children: l ? (0, R.jsxs)(R.Fragment, {
                    children: [(0, R.jsx)(`button`, {
                        className: `btn bs bxs`,
                        type: `button`,
                        disabled: c.isPending,
                        onClick: () => {
                            p(d), u(!1)
                        },
                        children: `Discard`
                    }), (0, R.jsx)(`button`, {
                        className: `btn bp bxs`,
                        type: `button`,
                        disabled: c.isPending,
                        onClick: () => {
                            if (!f.effective_date) {
                                o({
                                    variant: `error`,
                                    title: `Please provide a valid effective date.`
                                });
                                return
                            }
                            if (_ && f.custom_components.length === 0) {
                                o({
                                    variant: `error`,
                                    title: `Select at least one component for the custom formula.`
                                });
                                return
                            }
                            if (y && (!f.fixed_amount.trim() || Number(f.fixed_amount) <= 0)) {
                                o({
                                    variant: `error`,
                                    title: `Enter a valid amount.`
                                });
                                return
                            }
                            let e = { ...f,
                                effective_date: f.effective_date,
                                ..._ ? {
                                    custom_formula: !0,
                                    percent: f.percent,
                                    employee_pf_contribution_based_on: f.custom_components.map(e => a.find(t => t.name === e) ? ? {
                                        name: e,
                                        type: `basic`
                                    }),
                                    employer_pf_contribution_based_on: f.custom_components.map(e => a.find(t => t.name === e) ? ? {
                                        name: e,
                                        type: `basic`
                                    })
                                } : {
                                    custom_formula: !1,
                                    employee_pf_contribution_based_on: f.employer_pf_contribution_based_on,
                                    employer_pf_contribution_based_on: f.employer_pf_contribution_based_on,
                                    ...y ? {
                                        fixed_amount: f.fixed_amount
                                    } : {}
                                }
                            };
                            c.mutate(e, {
                                onSuccess: () => {
                                    u(!1), o({
                                        variant: `success`,
                                        title: `PF settings saved`
                                    })
                                },
                                onError: e => o({
                                    variant: `error`,
                                    title: `Couldn’t save PF`,
                                    description: e ? .message
                                })
                            })
                        },
                        children: c.isPending ? `Saving…` : `Save`
                    })]
                }) : (0, R.jsx)(`button`, {
                    className: `btn bs bxs`,
                    type: `button`,
                    onClick: () => {
                        p(d), u(!0)
                    },
                    children: `✎ Edit`
                })
            })]
        }), (0, R.jsx)(w, {
            label: `Enable PF`,
            editing: l,
            value: l ? f.is_active : !!e.is_active,
            onChange: e => h(e)
        }), (0, R.jsx)(S, {
            label: `Statutory minimum wage`,
            hint: `Apply ₹ ceiling`,
            children: (0, R.jsxs)(`span`, {
                style: {
                    fontSize: 12.5,
                    fontWeight: 700
                },
                children: [`₹`, (t ? ? 15e3).toLocaleString(`en-IN`)]
            })
        }), l ? (0, R.jsxs)(R.Fragment, {
            children: [(0, R.jsx)(S, {
                label: `Employer contribution based on`,
                children: (0, R.jsx)(`select`, {
                    className: `p2-cfg-input`,
                    value: f.employer_pf_contribution_based_on,
                    onChange: e => b(e.target.value),
                    children: g.map(e => (0, R.jsx)(`option`, {
                        value: e,
                        children: e
                    }, e))
                })
            }), y && (0, R.jsx)(S, {
                label: `Amount`,
                children: (0, R.jsx)(`input`, {
                    className: `p2-cfg-input`,
                    type: `number`,
                    min: `0`,
                    step: `0.01`,
                    placeholder: `Amount`,
                    value: f.fixed_amount,
                    onChange: e => m(`fixed_amount`, e.target.value)
                })
            }), _ && (0, R.jsx)(S, {
                label: `Custom formula`,
                children: (0, R.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        flexDirection: `column`,
                        gap: 8,
                        width: `100%`
                    },
                    children: [(0, R.jsxs)(`div`, {
                        style: {
                            maxHeight: 180,
                            overflowY: `auto`,
                            border: `1px solid rgba(15,18,30,.14)`,
                            borderRadius: 8,
                            padding: 6,
                            display: `flex`,
                            flexDirection: `column`,
                            gap: 2
                        },
                        children: [i.length === 0 && (0, R.jsx)(`span`, {
                            style: {
                                fontSize: 12,
                                color: `var(--ink-faint)`,
                                padding: 6
                            },
                            children: `No components available.`
                        }), i.map(e => (0, R.jsxs)(`label`, {
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                gap: 8,
                                padding: `5px 7px`,
                                borderRadius: 6,
                                fontSize: 12.5,
                                cursor: `pointer`
                            },
                            children: [(0, R.jsx)(`input`, {
                                type: `checkbox`,
                                checked: f.custom_components.includes(e),
                                onChange: () => ee(e)
                            }), e]
                        }, e))]
                    }), (0, R.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            gap: 8
                        },
                        children: [(0, R.jsxs)(`span`, {
                            style: {
                                fontSize: 12.5,
                                fontFamily: `monospace`,
                                color: `var(--ink-muted)`
                            },
                            children: [`(`, f.custom_components.join(` + `) || `—`, `) ×`]
                        }), (0, R.jsx)(`input`, {
                            className: `p2-cfg-input`,
                            type: `number`,
                            min: `0`,
                            step: `0.01`,
                            style: {
                                width: 80
                            },
                            value: f.percent,
                            onChange: e => m(`percent`, e.target.value)
                        }), (0, R.jsx)(`span`, {
                            style: {
                                fontSize: 12.5
                            },
                            children: `%`
                        })]
                    })]
                })
            }), (0, R.jsx)(S, { ...G(`PF`, d.is_active && !f.is_active),
                children: (0, R.jsx)(`input`, {
                    className: `p2-cfg-input`,
                    type: `date`,
                    value: f.effective_date,
                    onChange: e => m(`effective_date`, e.target.value)
                })
            })]
        }) : (0, R.jsx)(S, {
            label: `Contribution formula`,
            children: (0, R.jsx)(`span`, {
                style: {
                    fontSize: 12.5,
                    fontFamily: `monospace`
                },
                children: e.employee_formula_display ? ? e.employee_contribution_based_on ? ? `—`
            })
        }), (0, R.jsx)(w, {
            label: `Apply statutory minimum ceiling`,
            editing: l,
            value: l ? f.statutory_minimum : !!e.statutory_minimum,
            onChange: e => m(`statutory_minimum`, e)
        }), (l ? f.statutory_minimum : !!e.statutory_minimum) && (0, R.jsx)(w, {
            label: `LOP dependent`,
            editing: l,
            value: l ? f.lop_dependant : !!e.lop_dependent,
            onChange: e => m(`lop_dependant`, e)
        }), !r && (0, R.jsx)(w, {
            label: `Employer PF included in CTC`,
            editing: l,
            value: l ? f.employer_pf_included_in_ctc : !!e.contribution_included_in_ctc,
            onChange: e => m(`employer_pf_included_in_ctc`, e)
        }), (0, R.jsx)(w, {
            label: r ? `EDLI included in employer contribution` : `Include EDLI & PF admin charges in CTC`,
            editing: l,
            value: l ? f.admin_charges_in_ctc : !!e.edli_included_in_ctc,
            onChange: e => m(`admin_charges_in_ctc`, e),
            noBorder: !0
        })]
    })
}

function Ae(e) {
    return {
        is_active: e.is_active ? ? !1,
        effective_date: e.effective_date ? ? z(),
        override_allowed: e.override_allowed ? ? !1,
        employer_esi_contribution: e.include_in_ctc ? ? !1,
        new_wage_definition_enabled: e.new_wage_definition_enabled ? ? !1,
        include_sp_in_esi_wage: e.include_sp_in_esi_wage ? ? !1
    }
}

function je({
    esi: e,
    minAmount: t
}) {
    let n = s().toast,
        r = y(),
        [i, a] = (0, L.useState)(!1),
        o = (0, L.useMemo)(() => Ae(e), [e]),
        [c, l] = (0, L.useState)(o),
        u = (e, t) => l(n => ({ ...n,
            [e]: t
        })),
        d = e => l(t => ({ ...t,
            is_active: e,
            effective_date: e === o.is_active ? o.effective_date : z()
        })),
        f = i ? c.new_wage_definition_enabled : !!e.new_wage_definition_enabled,
        p = f ? `of Wages` : `of Gross Salary`;
    return (0, R.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, R.jsxs)(`div`, {
            className: `p2-card-title`,
            children: [`ESI`, e.effective_date && (0, R.jsxs)(`span`, {
                style: {
                    marginLeft: `auto`,
                    fontSize: 11,
                    color: `var(--ink-muted)`
                },
                children: [`Effective `, we(e.effective_date)]
            }), (0, R.jsx)(`span`, {
                style: {
                    display: `flex`,
                    gap: 6,
                    marginLeft: e.effective_date ? 10 : `auto`
                },
                children: i ? (0, R.jsxs)(R.Fragment, {
                    children: [(0, R.jsx)(`button`, {
                        className: `btn bs bxs`,
                        type: `button`,
                        disabled: r.isPending,
                        onClick: () => {
                            l(o), a(!1)
                        },
                        children: `Discard`
                    }), (0, R.jsx)(`button`, {
                        className: `btn bp bxs`,
                        type: `button`,
                        disabled: r.isPending,
                        onClick: () => {
                            if (!c.effective_date) {
                                n({
                                    variant: `error`,
                                    title: `Please provide a valid effective date.`
                                });
                                return
                            }
                            r.mutate({ ...c
                            }, {
                                onSuccess: () => {
                                    a(!1), n({
                                        variant: `success`,
                                        title: `ESI settings saved`
                                    })
                                },
                                onError: e => n({
                                    variant: `error`,
                                    title: `Couldn’t save ESI`,
                                    description: e ? .message
                                })
                            })
                        },
                        children: r.isPending ? `Saving…` : `Save`
                    })]
                }) : (0, R.jsx)(`button`, {
                    className: `btn bs bxs`,
                    type: `button`,
                    onClick: () => {
                        l(o), a(!0)
                    },
                    children: `✎ Edit`
                })
            })]
        }), (0, R.jsx)(w, {
            label: `Enable ESI`,
            editing: i,
            value: i ? c.is_active : !!e.is_active,
            onChange: e => d(e)
        }), (0, R.jsx)(S, {
            label: f ? `Statutory maximum monthly wages for ESI calculation` : `Statutory maximum monthly gross for ESI calculation`,
            children: (0, R.jsxs)(`span`, {
                style: {
                    fontSize: 12.5,
                    fontWeight: 700
                },
                children: [`₹`, (t ? ? 21e3).toLocaleString(`en-IN`)]
            })
        }), (0, R.jsx)(S, {
            label: `Employee contribution`,
            children: (0, R.jsxs)(`span`, {
                style: {
                    fontSize: 12.5
                },
                children: [`0.75% `, p]
            })
        }), (0, R.jsx)(S, {
            label: `Employer contribution`,
            children: (0, R.jsxs)(`span`, {
                style: {
                    fontSize: 12.5
                },
                children: [`3.25% `, p]
            })
        }), i && (0, R.jsx)(S, { ...G(`ESI`, o.is_active && !c.is_active),
            children: (0, R.jsx)(`input`, {
                className: `p2-cfg-input`,
                type: `date`,
                value: c.effective_date,
                onChange: e => u(`effective_date`, e.target.value)
            })
        }), (0, R.jsx)(w, {
            label: `Employer ESI included in CTC`,
            editing: i,
            value: i ? c.employer_esi_contribution : !!e.include_in_ctc,
            onChange: e => u(`employer_esi_contribution`, e)
        }), (0, R.jsx)(w, {
            label: `Allow individual override`,
            editing: i,
            value: i ? c.override_allowed : !!e.override_allowed,
            onChange: e => u(`override_allowed`, e)
        }), (0, R.jsx)(w, {
            label: `Enable new wage-definition ESI`,
            editing: i,
            value: f,
            onChange: e => u(`new_wage_definition_enabled`, e),
            noBorder: !f
        }), f && (0, R.jsx)(w, {
            label: `Include Special Allowance in ESI wage`,
            editing: i,
            value: i ? c.include_sp_in_esi_wage : !!e.include_sp_in_esi_wage,
            onChange: e => u(`include_sp_in_esi_wage`, e),
            noBorder: !0
        })]
    })
}

function Me(e, t, n) {
    let r = {
        pf_mode: `custom`,
        pf_components: [],
        pf_percent: ``,
        fixed_amount: ``
    };
    if (!e || !t) return r;
    let i = t.trim();
    if (/^\d+(\.\d+)?$/.test(i)) return { ...r,
        pf_mode: `fixed`,
        fixed_amount: i
    };
    let a = i.match(/^\(?\s*(.+?)\s*\)?\s*\*\s*(\d+(?:\.\d+)?)\s*%?$/);
    if (a) {
        let e = e => e.replace(/\s+/g, ``).toLowerCase(),
            t = a[1].split(`+`).map(e => e.trim()).filter(Boolean).map(t => n.find(n => e(n.name) === e(t)) ? .name).filter(e => !!e),
            r = String(Number((parseFloat(a[2]) * 100).toFixed(4)));
        if (t.length) return {
            pf_mode: `custom`,
            pf_components: t,
            pf_percent: r,
            fixed_amount: ``
        }
    }
    return r
}

function Ne(e, t, n, r) {
    let i = n && Ee(e.pf_overridden);
    return {
        pf_status: e.pf_applicable ? ? !0,
        pf_override: i,
        pf_number: e.pf_number ? ? ``,
        uan: e.uan ? ? ``,
        eps: e.eps_number ? ? ``,
        vpf: e.vpf == null ? `` : String(e.vpf),
        pf_date_joined: e.pf_date_joined && e.pf_date_joined !== `None` ? e.pf_date_joined : ``,
        pf_effective_date: ``,
        ...Me(i, e.pf_employee_formula, t),
        statutory_minimum: !!e.statutory_minimum,
        edli_included_in_ctc: !!e.edli_included_in_ctc,
        pmrpy_status: !!e.pmrpy_status,
        abry_status: !!e.abry_status,
        eps_eligible: e.eps_eligible !== !1,
        esi_status: e.esi_applicable ? ? !0,
        esi_override: r && Ee(e.esi_overridden),
        esi_number: e.esi_number ? ? ``,
        esi_employee: ``,
        esi_employer: ``,
        esi_effective_date: ``
    }
}
var Pe = [`pf_status`, `pf_override`, `pf_number`, `uan`, `eps`, `vpf`, `pf_date_joined`, `pf_effective_date`, `pf_mode`, `pf_components`, `pf_percent`, `fixed_amount`, `statutory_minimum`, `edli_included_in_ctc`, `pmrpy_status`, `abry_status`, `eps_eligible`],
    Fe = [`esi_status`, `esi_override`, `esi_number`, `esi_effective_date`, `esi_employee`, `esi_employer`];

function K(e, t) {
    if (Array.isArray(e) && Array.isArray(t)) {
        if (e.length !== t.length) return !1;
        let n = [...e].map(String).sort(),
            r = [...t].map(String).sort();
        return n.every((e, t) => e === r[t])
    }
    return e === t
}
var Ie = `Turn on Allow individual override in ESI settings first`;

function Le({
    emp: e,
    variables: t,
    componentOptions: n,
    pfActive: r,
    esiActive: i,
    pfOverrideAllowed: a,
    esiOverrideAllowed: o,
    onClose: c
}) {
    let l = s().toast,
        d = ee(),
        f = (0, L.useMemo)(() => Ne(e, n, a, o), [e, n, a, o]),
        [p, m] = (0, L.useState)(f),
        h = (e, t) => m(n => ({ ...n,
            [e]: t
        })),
        [g, _] = (0, L.useState)({}),
        v = (e, t) => _(n => ({ ...n,
            [e]: t
        })),
        y = p.pf_components.length ? `( ${p.pf_components.join(` + `)} )${p.pf_percent?` * ${p.pf_percent}%`:``}` : ``,
        b = (() => {
            if (!(p.pf_status && p.pf_override)) return null;
            if (p.pf_mode === `custom`) {
                if (p.pf_components.length === 0) return `Select at least one component.`;
                let e = Number(p.pf_percent);
                return !p.pf_percent.trim() || !Number.isFinite(e) || e <= 0 ? `Enter a valid percent greater than 0.` : null
            }
            let e = Number(p.fixed_amount);
            return !p.fixed_amount.trim() || !Number.isFinite(e) || e <= 0 ? `Enter a valid amount greater than 0.` : null
        })();
    (0, L.useEffect)(() => {
        v(`pf_employee`, b)
    }, [b]);
    let x = (0, R.jsxs)(R.Fragment, {
        children: [(0, R.jsx)(`button`, {
            className: `btn bs bsm`,
            type: `button`,
            disabled: d.isPending,
            onClick: c,
            children: `Cancel`
        }), (0, R.jsx)(`button`, {
            className: `btn bp bsm`,
            type: `button`,
            disabled: d.isPending,
            onClick: () => {
                let t = Object.entries(g).find(([e, t]) => !(!t || e.startsWith(`pf_`) && !(p.pf_status && p.pf_override) || e.startsWith(`esi_`) && !(p.esi_status && p.esi_override)));
                if (t) {
                    l({
                        variant: `error`,
                        title: `Invalid formula`,
                        description: t[1]
                    });
                    return
                }
                let r = Pe.some(e => !K(p[e], f[e])),
                    i = Fe.some(e => !K(p[e], f[e])),
                    a = r && p.pf_status && !p.pf_effective_date,
                    o = i && p.esi_status && !p.esi_effective_date;
                if (a && o) {
                    l({
                        variant: `error`,
                        title: `Please enter a valid effective date for PF and ESI settings.`
                    });
                    return
                }
                if (o) {
                    l({
                        variant: `error`,
                        title: `Please enter a valid effective date for ESI settings.`
                    });
                    return
                }
                if (a) {
                    l({
                        variant: `error`,
                        title: `Please enter a valid effective date for PF settings.`
                    });
                    return
                }
                if (!r && !i) {
                    l({
                        variant: `error`,
                        title: `Please make a change to save.`
                    });
                    return
                }
                let s = {
                    uuid: e.employee_uuid,
                    pf_edited: r,
                    esi_edited: i
                };
                if (r && (Object.assign(s, {
                        pf_status: p.pf_status,
                        pf_override: p.pf_override,
                        pf_number: p.pf_number,
                        uan: p.uan,
                        eps: p.eps,
                        pf_date_joined: p.pf_date_joined || null,
                        pf_effective_date: p.pf_effective_date || null,
                        statutory_minimum: p.statutory_minimum,
                        edli_included_in_ctc: p.edli_included_in_ctc,
                        pmrpy_status: p.pmrpy_status,
                        abry_status: p.abry_status,
                        eps_eligible: p.eps_eligible
                    }), p.vpf !== f.vpf && (s.vpf = p.vpf), p.pf_override))
                    if (p.pf_mode === `custom`) {
                        let e = p.pf_components.map(e => n.find(t => t.name === e) ? ? {
                            name: e,
                            type: `basic`
                        });
                        Object.assign(s, {
                            pf_employee: e,
                            pf_employer: e,
                            percent: p.pf_percent,
                            fixed_amount: p.fixed_amount,
                            custom_formula: !0
                        })
                    } else Object.assign(s, {
                        pf_employee: `Fixed Amount`,
                        pf_employer: `Fixed Amount`,
                        percent: p.pf_percent,
                        fixed_amount: p.fixed_amount,
                        custom_formula: !1
                    });
                i && Object.assign(s, {
                    esi_status: p.esi_status,
                    esi_override: p.esi_override,
                    esi_number: p.esi_number,
                    esi_employee: p.esi_employee,
                    esi_employer: p.esi_employer,
                    esi_effective_date: p.esi_effective_date || null
                }), d.mutate(s, {
                    onSuccess: () => {
                        c(), l({
                            variant: `success`,
                            title: `Employee PF/ESI saved`
                        })
                    },
                    onError: e => l({
                        variant: `error`,
                        title: `Couldn’t save`,
                        description: e ? .message
                    })
                })
            },
            children: d.isPending ? `Saving…` : `Save`
        })]
    });
    return (0, R.jsx)(u, {
        open: !0,
        onOpenChange: e => {
            e || c()
        },
        size: `xl`,
        title: `Edit PF & ESI`,
        description: `${B(e)} · ${e.employee_id??`—`}`,
        footer: x,
        className: `pfesi-emp-modal`,
        children: (0, R.jsxs)(`div`, {
            style: {
                display: `grid`,
                gridTemplateColumns: `1fr 1fr`,
                gap: 16
            },
            children: [r && (0, R.jsxs)(`section`, {
                className: `pfesi-modal-card`,
                children: [(0, R.jsxs)(`header`, {
                    className: `pfesi-modal-card-hd`,
                    children: [(0, R.jsx)(`span`, {
                        children: `🏛 Provident Fund`
                    }), (0, R.jsx)(T, {
                        on: p.pf_status,
                        onChange: e => h(`pf_status`, e)
                    })]
                }), p.pf_status ? (0, R.jsxs)(`div`, {
                    className: `pfesi-modal-body`,
                    children: [(0, R.jsx)(V, {
                        label: `PF Number`,
                        children: (0, R.jsx)(`input`, {
                            className: `pfesi-in`,
                            value: p.pf_number,
                            onChange: e => h(`pf_number`, e.target.value),
                            placeholder: `—`
                        })
                    }), (0, R.jsx)(V, {
                        label: `UAN`,
                        children: (0, R.jsx)(`input`, {
                            className: `pfesi-in`,
                            value: p.uan,
                            onChange: e => h(`uan`, e.target.value),
                            placeholder: `—`
                        })
                    }), (0, R.jsx)(V, {
                        label: `EPS Number`,
                        children: (0, R.jsx)(`input`, {
                            className: `pfesi-in`,
                            value: p.eps,
                            onChange: e => h(`eps`, e.target.value),
                            placeholder: `—`
                        })
                    }), (0, R.jsx)(V, {
                        label: `VPF`,
                        children: (0, R.jsx)(`input`, {
                            className: `pfesi-in`,
                            value: p.vpf,
                            onChange: e => h(`vpf`, e.target.value),
                            placeholder: `—`
                        })
                    }), (0, R.jsx)(V, {
                        label: `PF Date Joined`,
                        children: (0, R.jsx)(`input`, {
                            className: `pfesi-in`,
                            type: `date`,
                            value: p.pf_date_joined,
                            onChange: e => h(`pf_date_joined`, e.target.value)
                        })
                    }), (0, R.jsx)(V, {
                        label: `Effective Date`,
                        children: (0, R.jsx)(`input`, {
                            className: `pfesi-in`,
                            type: `date`,
                            value: p.pf_effective_date,
                            onChange: e => h(`pf_effective_date`, e.target.value)
                        })
                    }), a && (0, R.jsx)(H, {
                        label: `Override company formula`,
                        on: p.pf_override,
                        onChange: e => h(`pf_override`, e)
                    }), a && p.pf_override && (0, R.jsxs)(R.Fragment, {
                        children: [(0, R.jsxs)(`div`, {
                            className: `pfesi-field`,
                            children: [(0, R.jsx)(`span`, {
                                className: `pfesi-field-lbl`,
                                children: `Employee Contribution`
                            }), (0, R.jsxs)(`div`, {
                                className: `pfesi-builder-tabs`,
                                children: [(0, R.jsx)(`button`, {
                                    type: `button`,
                                    className: `pfesi-builder-tab${p.pf_mode===`custom`?` is-active`:``}`,
                                    onClick: () => h(`pf_mode`, `custom`),
                                    children: `Custom Formula`
                                }), (0, R.jsx)(`button`, {
                                    type: `button`,
                                    className: `pfesi-builder-tab${p.pf_mode===`fixed`?` is-active`:``}`,
                                    onClick: () => h(`pf_mode`, `fixed`),
                                    children: `Fixed Amount`
                                })]
                            }), p.pf_mode === `custom` ? (0, R.jsxs)(`div`, {
                                className: `pfesi-builder-body`,
                                children: [(0, R.jsxs)(`div`, {
                                    className: `pfesi-builder-row`,
                                    children: [(0, R.jsx)(`div`, {
                                        className: `pfesi-builder-checklist`,
                                        children: n.map(e => {
                                            let t = p.pf_components.includes(e.name);
                                            return (0, R.jsxs)(`label`, {
                                                className: `pfesi-builder-check${t?` is-checked`:``}`,
                                                children: [(0, R.jsx)(`input`, {
                                                    type: `checkbox`,
                                                    checked: t,
                                                    onChange: () => h(`pf_components`, t ? p.pf_components.filter(t => t !== e.name) : [...p.pf_components, e.name])
                                                }), (0, R.jsx)(`span`, {
                                                    children: e.name
                                                })]
                                            }, e.name)
                                        })
                                    }), (0, R.jsx)(`span`, {
                                        className: `pfesi-builder-star`,
                                        children: `*`
                                    }), (0, R.jsxs)(`div`, {
                                        className: `pfesi-builder-pct`,
                                        children: [(0, R.jsx)(`input`, {
                                            className: `pfesi-in`,
                                            type: `text`,
                                            inputMode: `decimal`,
                                            placeholder: `12`,
                                            value: p.pf_percent,
                                            onChange: e => h(`pf_percent`, e.target.value)
                                        }), (0, R.jsx)(`span`, {
                                            className: `pfesi-builder-pct-sym`,
                                            children: `%`
                                        })]
                                    })]
                                }), (0, R.jsx)(`div`, {
                                    className: `pfesi-builder-preview`,
                                    children: y || `Your formula preview will appear here`
                                })]
                            }) : (0, R.jsx)(`input`, {
                                className: `pfesi-in`,
                                type: `text`,
                                inputMode: `decimal`,
                                placeholder: `Amount`,
                                value: p.fixed_amount,
                                onChange: e => h(`fixed_amount`, e.target.value)
                            }), b && (0, R.jsx)(`div`, {
                                className: `pfesi-builder-err`,
                                children: b
                            })]
                        }), (0, R.jsx)(V, {
                            label: `Employer Contribution`,
                            children: (0, R.jsx)(`div`, {
                                className: `pfesi-builder-mirror`,
                                children: p.pf_mode === `custom` ? y || `—` : p.fixed_amount ? p.fixed_amount : `—`
                            })
                        })]
                    }), (0, R.jsx)(H, {
                        label: `Exclude PF from CTC`,
                        on: p.pmrpy_status,
                        onChange: e => h(`pmrpy_status`, e)
                    }), (0, R.jsx)(H, {
                        label: `Statutory minimum`,
                        on: p.statutory_minimum,
                        onChange: e => h(`statutory_minimum`, e)
                    }), (0, R.jsx)(H, {
                        label: `EDLI & Admin Charges`,
                        on: p.edli_included_in_ctc,
                        onChange: e => h(`edli_included_in_ctc`, e)
                    }), (0, R.jsx)(H, {
                        label: `EPS Eligible`,
                        on: p.eps_eligible,
                        onChange: e => h(`eps_eligible`, e)
                    })]
                }) : (0, R.jsx)(`div`, {
                    className: `pfesi-modal-empty`,
                    children: `PF not applicable for this employee.`
                })]
            }), i && (0, R.jsxs)(`section`, {
                className: `pfesi-modal-card`,
                children: [(0, R.jsxs)(`header`, {
                    className: `pfesi-modal-card-hd`,
                    children: [(0, R.jsx)(`span`, {
                        children: `📋 ESI`
                    }), (0, R.jsx)(T, {
                        on: p.esi_status,
                        onChange: e => h(`esi_status`, e),
                        disabled: !o && p.esi_status
                    })]
                }), !o && (0, R.jsx)(`div`, {
                    style: {
                        padding: `6px 14px 0`,
                        fontSize: 11.5,
                        color: `var(--ink-muted)`
                    },
                    children: Ie
                }), p.esi_status ? (0, R.jsxs)(`div`, {
                    className: `pfesi-modal-body`,
                    children: [(0, R.jsx)(V, {
                        label: `ESI Number`,
                        children: (0, R.jsx)(`input`, {
                            className: `pfesi-in`,
                            value: p.esi_number,
                            onChange: e => h(`esi_number`, e.target.value),
                            placeholder: `—`
                        })
                    }), (0, R.jsx)(V, {
                        label: `Effective Date`,
                        children: (0, R.jsx)(`input`, {
                            className: `pfesi-in`,
                            type: `date`,
                            value: p.esi_effective_date,
                            onChange: e => h(`esi_effective_date`, e.target.value)
                        })
                    }), o && (0, R.jsx)(H, {
                        label: `Override company formula`,
                        on: p.esi_override,
                        onChange: e => h(`esi_override`, e)
                    }), o && p.esi_override && (0, R.jsxs)(R.Fragment, {
                        children: [(0, R.jsx)(V, {
                            label: `Employee Contribution`,
                            children: (0, R.jsx)(ue, {
                                value: p.esi_employee,
                                onChange: e => h(`esi_employee`, e),
                                variables: t,
                                onError: e => v(`esi_employee`, e),
                                required: !0
                            })
                        }), (0, R.jsx)(V, {
                            label: `Employer Contribution`,
                            children: (0, R.jsx)(ue, {
                                value: p.esi_employer,
                                onChange: e => h(`esi_employer`, e),
                                variables: t,
                                onError: e => v(`esi_employer`, e)
                            })
                        })]
                    })]
                }) : (0, R.jsx)(`div`, {
                    className: `pfesi-modal-empty`,
                    children: `ESI not applicable for this employee.`
                })]
            })]
        })
    })
}

function Re({
    rows: e,
    variables: t,
    componentOptions: n,
    pfActive: r,
    esiActive: i,
    pfOverrideAllowed: a,
    esiOverrideAllowed: o
}) {
    let [u, d] = (0, L.useState)(``), [f, p] = (0, L.useState)(null), [m, h] = (0, L.useState)(!1), [g, _] = (0, L.useState)(!1), v = s().toast;
    return (0, R.jsxs)(`div`, {
        className: `p2-card`,
        style: {
            marginTop: 14
        },
        children: [(0, R.jsx)(`div`, {
            className: `p2-card-title`,
            children: `Employee Directory · per-employee override`
        }), (0, R.jsx)(c, {
            columns: [{
                key: `id`,
                label: `ID`,
                width: 90,
                render: e => (0, R.jsx)(`span`, {
                    style: {
                        color: `var(--ink-muted)`,
                        fontWeight: 600,
                        fontSize: 12
                    },
                    children: e.employee_id ? ? `—`
                })
            }, {
                key: `emp`,
                label: `Employee`,
                width: 180,
                sticky: `left`,
                truncate: !0,
                resizable: !0,
                render: e => (0, R.jsx)(De, {
                    name: B(e)
                })
            }, {
                key: `pf_app`,
                label: `PF`,
                width: 70,
                render: e => Te(e.pf_applicable)
            }, {
                key: `pf_no`,
                label: `PF Number`,
                width: 130,
                truncate: !0,
                render: e => (0, R.jsx)(`span`, {
                    style: {
                        fontFamily: `monospace`,
                        fontSize: 12
                    },
                    children: e.pf_number || `—`
                })
            }, {
                key: `uan`,
                label: `UAN`,
                width: 130,
                truncate: !0,
                render: e => (0, R.jsx)(`span`, {
                    style: {
                        fontFamily: `monospace`,
                        fontSize: 12
                    },
                    children: e.uan || `—`
                })
            }, {
                key: `esi_app`,
                label: `ESI`,
                width: 70,
                render: e => Te(e.esi_applicable)
            }, {
                key: `esi_no`,
                label: `ESI Number`,
                width: 130,
                truncate: !0,
                render: e => (0, R.jsx)(`span`, {
                    style: {
                        fontFamily: `monospace`,
                        fontSize: 12
                    },
                    children: e.esi_number || `—`
                })
            }, {
                key: `action`,
                label: `Action`,
                width: 90,
                sticky: `right`,
                render: e => (0, R.jsx)(`button`, {
                    className: `btn bs bxs`,
                    type: `button`,
                    onClick: () => p(e),
                    children: `Edit`
                })
            }],
            data: e,
            rowKey: e => e.employee_uuid,
            defaultPageSize: 25,
            toolbarLeading: (0, R.jsxs)(`span`, {
                className: `srch`,
                style: {
                    width: 240
                },
                children: [(0, R.jsxs)(`svg`, {
                    viewBox: `0 0 16 16`,
                    fill: `none`,
                    stroke: `currentColor`,
                    strokeWidth: 2,
                    children: [(0, R.jsx)(`circle`, {
                        cx: `6.5`,
                        cy: `6.5`,
                        r: `5`
                    }), (0, R.jsx)(`path`, {
                        d: `M11 11l3 3`
                    })]
                }), (0, R.jsx)(`input`, {
                    type: `text`,
                    placeholder: `Search name or ID…`,
                    value: u,
                    onChange: e => d(e.target.value)
                })]
            }),
            toolbarActions: (0, R.jsxs)(`span`, {
                style: {
                    display: `flex`,
                    gap: 7,
                    alignItems: `center`
                },
                children: [(0, R.jsx)(l, {
                    trigger: (0, R.jsx)(`button`, {
                        className: `btn bs bsm`,
                        type: `button`,
                        children: `⬆ Import`
                    }),
                    onSelectFile: async e => {
                        h(!0);
                        try {
                            v({
                                variant: `success`,
                                title: `Import submitted`,
                                description: await x(e)
                            })
                        } catch (e) {
                            throw v({
                                variant: `error`,
                                title: `Import failed`,
                                description: e instanceof Error ? e.message : `Could not import the file.`
                            }), e
                        } finally {
                            h(!1)
                        }
                    },
                    onDownloadTemplate: async () => {
                        try {
                            await oe()
                        } catch {
                            v({
                                variant: `error`,
                                title: `Download failed`,
                                description: `Could not download the PF & ESI format.`
                            })
                        }
                    },
                    disabled: m
                }), (0, R.jsx)(l, {
                    trigger: (0, R.jsx)(`button`, {
                        className: `btn bs bsm`,
                        type: `button`,
                        title: `Update only UAN, PF number, EPS number and PF joining date`,
                        children: `⬆ UAN / PF numbers`
                    }),
                    onSelectFile: async e => {
                        h(!0);
                        try {
                            v({
                                variant: `success`,
                                title: `Import submitted`,
                                description: await ce(e)
                            })
                        } catch (e) {
                            throw v({
                                variant: `error`,
                                title: `Import failed`,
                                description: e instanceof Error ? e.message : `Could not import the file.`
                            }), e
                        } finally {
                            h(!1)
                        }
                    },
                    onDownloadTemplate: async () => {
                        try {
                            await ae()
                        } catch {
                            v({
                                variant: `error`,
                                title: `Download failed`,
                                description: `Could not download the UAN / PF numbers format.`
                            })
                        }
                    },
                    disabled: m
                }), (0, R.jsx)(`button`, {
                    className: `btn bs bsm`,
                    type: `button`,
                    disabled: g,
                    onClick: async () => {
                        _(!0);
                        try {
                            v({
                                variant: `success`,
                                title: `Export started`,
                                description: await E(`pf_esi`)
                            })
                        } catch (e) {
                            v({
                                variant: `error`,
                                title: `Export failed`,
                                description: e instanceof Error ? e.message : `Could not export.`
                            })
                        } finally {
                            _(!1)
                        }
                    },
                    children: g ? `Exporting…` : `⬇ Export`
                })]
            }),
            isFiltering: !!u,
            filterFn: u ? e => {
                let t = u.toLowerCase();
                return B(e).toLowerCase().includes(t) || (e.employee_id ? ? ``).toLowerCase().includes(t)
            } : void 0,
            emptyState: (0, R.jsx)(`span`, {
                children: `No employees found.`
            }),
            filteredEmptyState: (0, R.jsxs)(`span`, {
                children: [`No employees match “`, u, `”.`]
            })
        }), f && (0, R.jsx)(Le, {
            emp: f,
            variables: t,
            componentOptions: n,
            pfActive: r,
            esiActive: i,
            pfOverrideAllowed: a,
            esiOverrideAllowed: o,
            onClose: () => p(null)
        })]
    })
}

function ze({
    data: e
}) {
    let t = e.component_list_for_formula ? ? [],
        n = !!e.pf_settings ? .is_active,
        r = !!e.esi_settings ? .is_active,
        i = !!e.pf_settings ? .override_allowed,
        a = !!e.esi_settings ? .override_allowed;
    return (0, R.jsxs)(R.Fragment, {
        children: [e.pf_wage_ceiling ? .show_prompt && (0, R.jsx)(fe, {
            state: e.pf_wage_ceiling
        }), (0, R.jsxs)(`div`, {
            style: {
                display: `grid`,
                gridTemplateColumns: `1fr 1fr`,
                gap: 14
            },
            children: [(0, R.jsx)(ke, {
                pf: e.pf_settings ? ? {},
                minAmount: e.pf_constants ? .minimum_amount,
                options: e.pf_contribution_options ? ? [],
                grossDependent: !!e.gross_dependent,
                components: t,
                componentOptions: e.component_options ? ? []
            }, `pf-${e.pf_settings?.uu_id??`none`}-${e.pf_settings?.effective_date??``}`), (0, R.jsx)(je, {
                esi: e.esi_settings ? ? {},
                minAmount: e.esi_constants ? .minimum_amount
            }, `esi-${e.esi_settings?.uu_id??`none`}-${e.esi_settings?.effective_date??``}`)]
        }), (0, R.jsx)(Re, {
            rows: e.pf_esi_list_data ? ? [],
            variables: t,
            componentOptions: e.component_options ? ? [],
            pfActive: n,
            esiActive: r,
            pfOverrideAllowed: i,
            esiOverrideAllowed: a
        })]
    })
}

function Be({
    onBack: e
}) {
    let {
        data: t,
        isLoading: n,
        isError: r,
        refetch: i
    } = b();
    return (0, R.jsxs)(R.Fragment, {
        children: [(0, R.jsx)(C, {
            label: `PF & ESI Settings`,
            onClick: e
        }), n ? (0, R.jsx)(k, {
            rows: 3
        }) : r || !t ? (0, R.jsx)(O, {
            onRetry: () => i()
        }) : (0, R.jsx)(ze, {
            data: t
        })]
    })
}
var Ve = p({
        is_active: _().optional(),
        pt_override: _().optional(),
        work_location_override: _().optional(),
        selected_states: g(h()).optional().default([]),
        state_ids: g(f()).optional().default([]),
        select_all_states: _().optional(),
        effective_date: h().nullable().optional()
    }).loose(),
    He = p({
        id: f(),
        name: h()
    }),
    Ue = p({
        employee_id: h().nullable().optional(),
        company_id: m([f(), h()]).nullable().optional(),
        employee_uuid: h(),
        employee_first_name: h().nullable().optional(),
        employee_last_name: h().nullable().optional(),
        employee_logo: h().nullable().optional(),
        employee_location: h().nullable().optional(),
        gross_salary: m([f(), h()]).nullable().optional(),
        pt_applicable: _().nullable().optional(),
        pt_location: h().nullable().optional(),
        pt_override: m([_(), h()]).nullable().optional(),
        pt_amount: m([f(), h()]).nullable().optional(),
        always_override: m([_(), h()]).nullable().optional(),
        from_date: h().nullable().optional(),
        to_date: h().nullable().optional(),
        effective_date: h().nullable().optional(),
        is_active: _().nullable().optional()
    }).loose(),
    We = p({
        active_pt: Ve.nullable().optional(),
        states: g(d()).optional().default([]),
        pt_list_data: g(d()).optional().default([])
    }).loose(),
    q = [`payroll`, `settings`, `pt`];

function Ge() {
    return i({
        queryKey: q,
        queryFn: async () => {
            let e = await o(`/kapi/v1/payroll/core/advanced/pt/`),
                t = We.parse(e.data),
                n = [];
            for (let e of t.states ? ? []) {
                let t = He.safeParse(e);
                t.success && n.push(t.data)
            }
            let r = [];
            for (let e of t.pt_list_data ? ? []) {
                let t = Ue.safeParse(e);
                t.success ? r.push(t.data) : console.warn(`[pt] skipped malformed employee row`, t.error.issues)
            }
            return {
                active_pt: t.active_pt ? ? null,
                states: n,
                pt_list_data: r
            }
        },
        staleTime: 5 * 6e4,
        retry: !1
    })
}

function Ke() {
    let e = r();
    return a({
        mutationFn: e => o(`/kapi/v1/payroll/core/advanced/pt/`, {
            method: `POST`,
            body: JSON.stringify(e)
        }),
        onSuccess: () => e.invalidateQueries({
            queryKey: q
        })
    })
}

function qe() {
    let e = r();
    return a({
        mutationFn: e => o(`/kapi/v1/payroll/core/advanced/pt/employee/`, {
            method: `POST`,
            body: JSON.stringify(e)
        }),
        onSuccess: () => e.invalidateQueries({
            queryKey: q
        })
    })
}
var J = e => `${e.employee_first_name??``} ${e.employee_last_name??``}`.trim(),
    Je = e => e ? `Yes` : `No`,
    Ye = e => {
        let [t, n, r] = e.split(`-`);
        return t && n && r ? `${r}/${n}/${t}` : ``
    },
    Xe = e => {
        if (e == null || e === ``) return `—`;
        let t = typeof e == `string` ? Number(e.replace(/,/g, ``)) : e;
        return Number.isFinite(t) ? `₹${t.toLocaleString(`en-IN`)}` : String(e)
    };

function Ze({
    name: e
}) {
    return (0, R.jsxs)(`div`, {
        style: {
            display: `flex`,
            alignItems: `center`,
            gap: 9,
            minWidth: 0
        },
        children: [(0, R.jsx)(`div`, {
            className: `av av-sm av1`,
            style: {
                flexShrink: 0
            },
            children: e.split(` `).filter(Boolean).map(e => e[0]).slice(0, 2).join(``).toUpperCase() || `—`
        }), (0, R.jsx)(`span`, {
            style: {
                overflow: `hidden`,
                textOverflow: `ellipsis`,
                whiteSpace: `nowrap`
            },
            children: e || `—`
        })]
    })
}

function Qe(e) {
    return {
        is_active: e ? .is_active ? ? !1,
        effective_date: e ? .effective_date ? ? new Date().toISOString().slice(0, 10),
        pt_override: e ? .pt_override ? ? !1,
        pt_state_per_work_location: e ? .work_location_override ? ? !1,
        all_states: e ? .select_all_states ? ? !1,
        state: e ? .selected_states ? ? []
    }
}

function $e({
    active: e,
    states: t
}) {
    let n = s().toast,
        r = Ke(),
        [i, a] = (0, L.useState)(!1),
        o = (0, L.useMemo)(() => Qe(e), [e]),
        [c, l] = (0, L.useState)(o),
        u = (e, t) => l(n => ({ ...n,
            [e]: t
        })),
        d = () => {
            let e = c.is_active ? {
                is_active: !0,
                effective_date: Ye(c.effective_date),
                pt_override: c.pt_override,
                all_states: c.all_states,
                state: c.all_states ? [] : c.state,
                pt_state_per_work_location: c.pt_state_per_work_location
            } : {
                is_active: !1,
                effective_date: Ye(c.effective_date)
            };
            r.mutate(e, {
                onSuccess: () => {
                    a(!1), n({
                        variant: `success`,
                        title: `PT settings saved`
                    })
                },
                onError: e => n({
                    variant: `error`,
                    title: `Couldn’t save PT`,
                    description: e ? .message
                })
            })
        },
        f = e => u(`state`, c.state.includes(e) ? c.state.filter(t => t !== e) : [...c.state, e]);
    return (0, R.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, R.jsxs)(`div`, {
            className: `p2-card-title`,
            children: [`Professional Tax`, (0, R.jsx)(`span`, {
                style: {
                    display: `flex`,
                    gap: 6,
                    marginLeft: `auto`
                },
                children: i ? (0, R.jsxs)(R.Fragment, {
                    children: [(0, R.jsx)(`button`, {
                        className: `btn bs bxs`,
                        type: `button`,
                        disabled: r.isPending,
                        onClick: () => {
                            l(o), a(!1)
                        },
                        children: `Discard`
                    }), (0, R.jsx)(`button`, {
                        className: `btn bp bxs`,
                        type: `button`,
                        disabled: r.isPending,
                        onClick: d,
                        children: r.isPending ? `Saving…` : `Save`
                    })]
                }) : (0, R.jsx)(`button`, {
                    className: `btn bs bxs`,
                    type: `button`,
                    onClick: () => {
                        l(o), a(!0)
                    },
                    children: `✎ Edit`
                })
            })]
        }), (0, R.jsx)(w, {
            label: `Professional Tax`,
            editing: i,
            value: i ? c.is_active : !!e ? .is_active,
            onChange: e => u(`is_active`, e)
        }), i ? (0, R.jsx)(S, {
            label: `Effective Date`,
            children: (0, R.jsx)(`input`, {
                className: `p2-cfg-input`,
                type: `date`,
                value: c.effective_date,
                onChange: e => u(`effective_date`, e.target.value)
            })
        }) : (0, R.jsx)(S, {
            label: `Effective Date`,
            children: (0, R.jsx)(`span`, {
                style: {
                    fontSize: 12.5
                },
                children: e ? .effective_date ? ? `—`
            })
        }), i ? (0, R.jsxs)(`div`, {
            className: `p2-set-row`,
            style: {
                display: `block`
            },
            children: [(0, R.jsx)(`div`, {
                className: `p2-set-lbl`,
                style: {
                    marginBottom: 8
                },
                children: `Applicable States`
            }), (0, R.jsxs)(`label`, {
                style: {
                    display: `inline-flex`,
                    alignItems: `center`,
                    gap: 6,
                    fontSize: 12.5,
                    marginBottom: 8,
                    cursor: `pointer`
                },
                children: [(0, R.jsx)(`input`, {
                    type: `checkbox`,
                    checked: c.all_states,
                    onChange: e => u(`all_states`, e.target.checked)
                }), ` All states`]
            }), !c.all_states && (0, R.jsx)(`div`, {
                style: {
                    display: `flex`,
                    gap: 6,
                    flexWrap: `wrap`
                },
                children: t.map(e => {
                    let t = c.state.includes(e.name);
                    return (0, R.jsxs)(`span`, {
                        className: `chip ${t?`cp`:`ci`}`,
                        style: {
                            cursor: `pointer`,
                            opacity: t ? 1 : .7
                        },
                        onClick: () => f(e.name),
                        children: [t ? `✓ ` : ``, e.name]
                    }, e.id)
                })
            })]
        }) : (0, R.jsxs)(`div`, {
            className: `p2-set-row`,
            children: [(0, R.jsx)(`div`, {
                className: `p2-set-lbl`,
                children: `Applicable States`
            }), (0, R.jsx)(`div`, {
                style: {
                    display: `flex`,
                    gap: 5,
                    flexWrap: `wrap`,
                    maxWidth: `60%`,
                    justifyContent: `flex-end`
                },
                children: e ? .select_all_states ? (0, R.jsx)(`span`, {
                    className: `chip ci`,
                    children: `All states`
                }) : e ? .selected_states ? .length ? e.selected_states.map(e => (0, R.jsx)(`span`, {
                    className: `chip ci`,
                    children: e
                }, e)) : (0, R.jsx)(`span`, {
                    style: {
                        fontSize: 12.5,
                        color: `var(--ink-muted)`
                    },
                    children: `—`
                })
            })]
        }), (0, R.jsx)(w, {
            label: `Allow PT state override`,
            hint: `Per-employee work-location PT`,
            editing: i,
            value: i ? c.pt_state_per_work_location : !!e ? .work_location_override,
            onChange: e => u(`pt_state_per_work_location`, e),
            noBorder: !0
        })]
    })
}

function et(e) {
    return {
        pt_applicable: e.pt_applicable ? ? !0,
        location: e.pt_location ? ? ``,
        effective_date: ``
    }
}

function tt({
    emp: e,
    states: t,
    locationOverride: n,
    onClose: r
}) {
    let i = s().toast,
        a = qe(),
        [o, c] = (0, L.useState)(() => et(e)),
        l = (e, t) => c(n => ({ ...n,
            [e]: t
        })),
        d = (0, R.jsxs)(R.Fragment, {
            children: [(0, R.jsx)(`button`, {
                className: `btn bs bsm`,
                type: `button`,
                disabled: a.isPending,
                onClick: r,
                children: `Cancel`
            }), (0, R.jsx)(`button`, {
                className: `btn bp bsm`,
                type: `button`,
                disabled: a.isPending,
                onClick: () => {
                    if (o.pt_applicable && !o.effective_date) {
                        i({
                            variant: `error`,
                            title: `Please enter a valid effective date.`
                        });
                        return
                    }
                    let t = {
                        uuid: e.employee_uuid,
                        pt_applicable: o.pt_applicable,
                        location: o.location || null,
                        effective_date: o.pt_applicable && o.effective_date || null,
                        is_active: !0
                    };
                    a.mutate(t, {
                        onSuccess: () => {
                            r(), i({
                                variant: `success`,
                                title: `Employee PT saved`
                            })
                        },
                        onError: e => i({
                            variant: `error`,
                            title: `Couldn’t save`,
                            description: e ? .message
                        })
                    })
                },
                children: a.isPending ? `Saving…` : `Save`
            })]
        });
    return (0, R.jsx)(u, {
        open: !0,
        onOpenChange: e => {
            e || r()
        },
        size: `md`,
        title: `Edit Professional Tax`,
        description: `${J(e)} · ${e.employee_id??`—`}`,
        footer: d,
        children: (0, R.jsxs)(`section`, {
            className: `pfesi-modal-card`,
            children: [(0, R.jsxs)(`header`, {
                className: `pfesi-modal-card-hd`,
                children: [(0, R.jsx)(`span`, {
                    children: `🪪 Professional Tax`
                }), (0, R.jsx)(T, {
                    on: o.pt_applicable,
                    onChange: e => l(`pt_applicable`, e)
                })]
            }), o.pt_applicable ? (0, R.jsxs)(`div`, {
                className: `pfesi-modal-body`,
                children: [n && (0, R.jsxs)(`label`, {
                    className: `pfesi-field`,
                    children: [(0, R.jsx)(`span`, {
                        className: `pfesi-field-lbl`,
                        children: `PT State`
                    }), (0, R.jsxs)(`select`, {
                        className: `pfesi-in`,
                        value: o.location,
                        onChange: e => l(`location`, e.target.value),
                        children: [(0, R.jsx)(`option`, {
                            value: ``,
                            children: `— Select state —`
                        }), t.map(e => (0, R.jsx)(`option`, {
                            value: e.name,
                            children: e.name
                        }, e.id))]
                    })]
                }), (0, R.jsxs)(`label`, {
                    className: `pfesi-field`,
                    children: [(0, R.jsx)(`span`, {
                        className: `pfesi-field-lbl`,
                        children: `Effective Date`
                    }), (0, R.jsx)(`input`, {
                        className: `pfesi-in`,
                        type: `date`,
                        value: o.effective_date,
                        onChange: e => l(`effective_date`, e.target.value)
                    })]
                })]
            }) : (0, R.jsx)(`div`, {
                className: `pfesi-modal-empty`,
                children: `PT not applicable for this employee.`
            })]
        })
    })
}

function nt({
    rows: e,
    states: t,
    locationOverride: n
}) {
    let [r, i] = (0, L.useState)(``), [a, o] = (0, L.useState)(null), [u, d] = (0, L.useState)(!1), [f, p] = (0, L.useState)(!1), m = s().toast;
    return (0, R.jsxs)(`div`, {
        className: `p2-card`,
        style: {
            marginTop: 14
        },
        children: [(0, R.jsx)(`div`, {
            className: `p2-card-title`,
            children: `Employee Directory · per-employee PT`
        }), (0, R.jsx)(c, {
            columns: [{
                key: `id`,
                label: `ID`,
                width: 90,
                render: e => (0, R.jsx)(`span`, {
                    style: {
                        color: `var(--ink-muted)`,
                        fontWeight: 600,
                        fontSize: 12
                    },
                    children: e.employee_id ? ? `—`
                })
            }, {
                key: `emp`,
                label: `Employee`,
                width: 180,
                sticky: `left`,
                truncate: !0,
                resizable: !0,
                render: e => (0, R.jsx)(Ze, {
                    name: J(e)
                })
            }, {
                key: `work_loc`,
                label: `Work Location`,
                width: 130,
                truncate: !0,
                render: e => e.employee_location || `—`
            }, {
                key: `pt_app`,
                label: `PT Applicable`,
                width: 110,
                render: e => Je(e.pt_applicable)
            }, {
                key: `pt_state`,
                label: `PT State`,
                width: 130,
                truncate: !0,
                render: e => e.pt_location || `—`
            }, {
                key: `pt_amt`,
                label: `PT Amount`,
                width: 110,
                render: e => Xe(e.pt_amount)
            }, {
                key: `action`,
                label: `Action`,
                width: 90,
                sticky: `right`,
                render: e => (0, R.jsx)(`button`, {
                    className: `btn bs bxs`,
                    type: `button`,
                    onClick: () => o(e),
                    children: `Edit`
                })
            }],
            data: e,
            rowKey: e => e.employee_uuid,
            defaultPageSize: 25,
            toolbarLeading: (0, R.jsxs)(`span`, {
                className: `srch`,
                style: {
                    width: 240
                },
                children: [(0, R.jsxs)(`svg`, {
                    viewBox: `0 0 16 16`,
                    fill: `none`,
                    stroke: `currentColor`,
                    strokeWidth: 2,
                    children: [(0, R.jsx)(`circle`, {
                        cx: `6.5`,
                        cy: `6.5`,
                        r: `5`
                    }), (0, R.jsx)(`path`, {
                        d: `M11 11l3 3`
                    })]
                }), (0, R.jsx)(`input`, {
                    type: `text`,
                    placeholder: `Search name or ID…`,
                    value: r,
                    onChange: e => i(e.target.value)
                })]
            }),
            toolbarActions: (0, R.jsxs)(`span`, {
                style: {
                    display: `flex`,
                    gap: 7,
                    alignItems: `center`
                },
                children: [(0, R.jsx)(l, {
                    trigger: (0, R.jsx)(`button`, {
                        className: `btn bs bsm`,
                        type: `button`,
                        children: `⬆ Import`
                    }),
                    onSelectFile: async e => {
                        d(!0);
                        try {
                            m({
                                variant: `success`,
                                title: `Import submitted`,
                                description: await de(e)
                            })
                        } catch (e) {
                            throw m({
                                variant: `error`,
                                title: `Import failed`,
                                description: e instanceof Error ? e.message : `Could not import the file.`
                            }), e
                        } finally {
                            d(!1)
                        }
                    },
                    onDownloadTemplate: async () => {
                        try {
                            await se()
                        } catch {
                            m({
                                variant: `error`,
                                title: `Download failed`,
                                description: `Could not download the PT format.`
                            })
                        }
                    },
                    disabled: u
                }), (0, R.jsx)(`button`, {
                    className: `btn bs bsm`,
                    type: `button`,
                    disabled: f,
                    onClick: async () => {
                        p(!0);
                        try {
                            m({
                                variant: `success`,
                                title: `Export started`,
                                description: await E(`pt`)
                            })
                        } catch (e) {
                            m({
                                variant: `error`,
                                title: `Export failed`,
                                description: e instanceof Error ? e.message : `Could not export.`
                            })
                        } finally {
                            p(!1)
                        }
                    },
                    children: f ? `Exporting…` : `⬇ Export`
                })]
            }),
            isFiltering: !!r,
            filterFn: r ? e => {
                let t = r.toLowerCase();
                return J(e).toLowerCase().includes(t) || (e.employee_id ? ? ``).toLowerCase().includes(t)
            } : void 0,
            emptyState: (0, R.jsx)(`span`, {
                children: `No employees found.`
            }),
            filteredEmptyState: (0, R.jsxs)(`span`, {
                children: [`No employees match “`, r, `”.`]
            })
        }), a && (0, R.jsx)(tt, {
            emp: a,
            states: t,
            locationOverride: n,
            onClose: () => o(null)
        })]
    })
}

function rt({
    data: e
}) {
    return (0, R.jsxs)(R.Fragment, {
        children: [(0, R.jsx)($e, {
            active: e.active_pt,
            states: e.states
        }, `pt-${e.active_pt?.effective_date??`none`}`), (0, R.jsx)(nt, {
            rows: e.pt_list_data,
            states: e.states,
            locationOverride: !!e.active_pt ? .work_location_override
        })]
    })
}

function it({
    onBack: e
}) {
    let {
        data: t,
        isLoading: n,
        isError: r,
        refetch: i
    } = Ge();
    return (0, R.jsxs)(R.Fragment, {
        children: [(0, R.jsx)(C, {
            label: `Professional Tax`,
            onClick: e
        }), n ? (0, R.jsx)(k, {
            rows: 3
        }) : r || !t ? (0, R.jsx)(O, {
            onRetry: () => i()
        }) : (0, R.jsx)(rt, {
            data: t
        })]
    })
}
var at = p({
        id: f().optional(),
        is_active: _().optional(),
        effective_date: h().nullable().optional(),
        selected_states: g(h()).optional().default([]),
        select_all_states: _().optional(),
        work_location_override: _().optional(),
        employer_included_in_ctc: _().optional(),
        lwf_override: _().optional()
    }).loose(),
    ot = p({
        employee_id: m([f(), h()]).nullable().optional(),
        employee_uu: h(),
        employee_name: h().nullable().optional(),
        work_location_state: h().nullable().optional(),
        lwf_applicable: _().nullable().optional(),
        lwf_override: _().nullable().optional(),
        lwf_location: h().nullable().optional(),
        lwf_employee_amount: m([f(), h()]).nullable().optional(),
        lwf_employer_amount: m([f(), h()]).nullable().optional()
    }).loose(),
    st = p({
        settings: at.nullable().optional(),
        available_states: g(h()).optional().default([])
    }).loose(),
    Y = [`payroll`, `settings`, `lwf`];

function ct() {
    return i({
        queryKey: Y,
        queryFn: async () => {
            let [e, t] = await Promise.all([o(`/kapi/v1/payroll/core/advanced/lwf/`), o(`/kapi/v1/payroll/core/advanced/lwf/employee/`)]), n = st.parse(e.data), r = t.data, i = [];
            for (let e of Array.isArray(r) ? r : []) {
                let t = ot.safeParse(e);
                t.success ? i.push(t.data) : console.warn(`[lwf] skipped malformed employee row`, t.error.issues)
            }
            return {
                settings: n.settings ? ? null,
                available_states: n.available_states ? ? [],
                employees: i
            }
        },
        staleTime: 5 * 6e4,
        retry: !1
    })
}

function lt() {
    let e = r();
    return a({
        mutationFn: e => o(`/kapi/v1/payroll/core/advanced/lwf/`, {
            method: `POST`,
            body: JSON.stringify(e)
        }),
        onSuccess: () => e.invalidateQueries({
            queryKey: Y
        })
    })
}

function ut() {
    let e = r();
    return a({
        mutationFn: e => o(`/kapi/v1/payroll/core/advanced/lwf/employee/`, {
            method: `POST`,
            body: JSON.stringify(e)
        }),
        onSuccess: () => e.invalidateQueries({
            queryKey: Y
        })
    })
}
var dt = e => e ? `Yes` : `No`,
    ft = e => {
        if (e == null || e === ``) return `—`;
        let t = typeof e == `string` ? Number(e.replace(/,/g, ``)) : e;
        return Number.isFinite(t) ? `₹${t.toLocaleString(`en-IN`)}` : String(e)
    };

function pt({
    name: e
}) {
    return (0, R.jsxs)(`div`, {
        style: {
            display: `flex`,
            alignItems: `center`,
            gap: 9,
            minWidth: 0
        },
        children: [(0, R.jsx)(`div`, {
            className: `av av-sm av1`,
            style: {
                flexShrink: 0
            },
            children: e.split(` `).filter(Boolean).map(e => e[0]).slice(0, 2).join(``).toUpperCase() || `—`
        }), (0, R.jsx)(`span`, {
            style: {
                overflow: `hidden`,
                textOverflow: `ellipsis`,
                whiteSpace: `nowrap`
            },
            children: e || `—`
        })]
    })
}

function mt(e) {
    return {
        is_active: e ? .is_active ? ? !1,
        effective_date: e ? .effective_date ? ? new Date().toISOString().slice(0, 10),
        lwf_override: e ? .lwf_override ? ? !0,
        work_location_override: e ? .work_location_override ? ? !1,
        employer_included_in_ctc: e ? .employer_included_in_ctc ? ? !1,
        select_all_states: e ? .select_all_states ? ? !1,
        selected_states: e ? .selected_states ? ? []
    }
}

function ht({
    settings: e,
    availableStates: t
}) {
    let n = s().toast,
        r = lt(),
        [i, a] = (0, L.useState)(!1),
        o = (0, L.useMemo)(() => mt(e), [e]),
        [c, l] = (0, L.useState)(o),
        u = (e, t) => l(n => ({ ...n,
            [e]: t
        })),
        d = e => u(`selected_states`, c.selected_states.includes(e) ? c.selected_states.filter(t => t !== e) : [...c.selected_states, e]);
    return (0, R.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, R.jsxs)(`div`, {
            className: `p2-card-title`,
            children: [`Labour Welfare Fund`, (0, R.jsx)(`span`, {
                style: {
                    display: `flex`,
                    gap: 6,
                    marginLeft: `auto`
                },
                children: i ? (0, R.jsxs)(R.Fragment, {
                    children: [(0, R.jsx)(`button`, {
                        className: `btn bs bxs`,
                        type: `button`,
                        disabled: r.isPending,
                        onClick: () => {
                            l(o), a(!1)
                        },
                        children: `Discard`
                    }), (0, R.jsx)(`button`, {
                        className: `btn bp bxs`,
                        type: `button`,
                        disabled: r.isPending,
                        onClick: () => {
                            let e = c.is_active ? {
                                is_active: !0,
                                effective_date: c.effective_date,
                                selected_states: c.select_all_states ? t : c.selected_states,
                                select_all_states: c.select_all_states,
                                work_location_override: c.work_location_override,
                                employer_included_in_ctc: c.employer_included_in_ctc,
                                lwf_override: c.lwf_override
                            } : {
                                is_active: !1,
                                effective_date: c.effective_date
                            };
                            r.mutate(e, {
                                onSuccess: () => {
                                    a(!1), n({
                                        variant: `success`,
                                        title: `LWF settings saved`
                                    })
                                },
                                onError: e => n({
                                    variant: `error`,
                                    title: `Couldn't save LWF`,
                                    description: e ? .message
                                })
                            })
                        },
                        children: r.isPending ? `Saving…` : `Save`
                    })]
                }) : (0, R.jsx)(`button`, {
                    className: `btn bs bxs`,
                    type: `button`,
                    onClick: () => {
                        l(o), a(!0)
                    },
                    children: `✎ Edit`
                })
            })]
        }), (0, R.jsx)(w, {
            label: `Labour Welfare Fund`,
            editing: i,
            value: i ? c.is_active : !!e ? .is_active,
            onChange: e => u(`is_active`, e)
        }), i ? (0, R.jsx)(S, {
            label: `Effective Date`,
            children: (0, R.jsx)(`input`, {
                className: `p2-cfg-input`,
                type: `date`,
                value: c.effective_date,
                onChange: e => u(`effective_date`, e.target.value)
            })
        }) : (0, R.jsx)(S, {
            label: `Effective Date`,
            children: (0, R.jsx)(`span`, {
                style: {
                    fontSize: 12.5
                },
                children: e ? .effective_date ? e.effective_date.split(`-`).reverse().join(`-`) : `—`
            })
        }), i ? (0, R.jsxs)(`div`, {
            className: `p2-set-row`,
            style: {
                display: `block`
            },
            children: [(0, R.jsx)(`div`, {
                className: `p2-set-lbl`,
                style: {
                    marginBottom: 8
                },
                children: `Applicable States`
            }), (0, R.jsxs)(`label`, {
                style: {
                    display: `inline-flex`,
                    alignItems: `center`,
                    gap: 6,
                    fontSize: 12.5,
                    marginBottom: 8,
                    cursor: `pointer`
                },
                children: [(0, R.jsx)(`input`, {
                    type: `checkbox`,
                    checked: c.select_all_states,
                    onChange: e => u(`select_all_states`, e.target.checked)
                }), ` All states`]
            }), !c.select_all_states && (0, R.jsx)(`div`, {
                style: {
                    display: `flex`,
                    gap: 6,
                    flexWrap: `wrap`
                },
                children: t.map(e => {
                    let t = c.selected_states.includes(e);
                    return (0, R.jsxs)(`span`, {
                        className: `chip ${t?`cp`:`ci`}`,
                        style: {
                            cursor: `pointer`,
                            opacity: t ? 1 : .7
                        },
                        onClick: () => d(e),
                        children: [t ? `✓ ` : ``, e]
                    }, e)
                })
            })]
        }) : (0, R.jsxs)(`div`, {
            className: `p2-set-row`,
            children: [(0, R.jsx)(`div`, {
                className: `p2-set-lbl`,
                children: `Applicable States`
            }), (0, R.jsx)(`div`, {
                style: {
                    display: `flex`,
                    gap: 5,
                    flexWrap: `wrap`,
                    maxWidth: `60%`,
                    justifyContent: `flex-end`
                },
                children: e ? .select_all_states ? (0, R.jsx)(`span`, {
                    className: `chip ci`,
                    children: `All states`
                }) : e ? .selected_states ? .length ? e.selected_states.map(e => (0, R.jsx)(`span`, {
                    className: `chip ci`,
                    children: e
                }, e)) : (0, R.jsx)(`span`, {
                    style: {
                        fontSize: 12.5,
                        color: `var(--ink-muted)`
                    },
                    children: `—`
                })
            })]
        }), (0, R.jsx)(w, {
            label: `Allow LWF state override`,
            hint: `Per-employee work-location LWF`,
            editing: i,
            value: i ? c.work_location_override : !!e ? .work_location_override,
            onChange: e => u(`work_location_override`, e)
        }), (0, R.jsx)(w, {
            label: `Employer contribution in CTC`,
            hint: `Include employer LWF in CTC`,
            editing: i,
            value: i ? c.employer_included_in_ctc : !!e ? .employer_included_in_ctc,
            onChange: e => u(`employer_included_in_ctc`, e)
        }), (0, R.jsx)(w, {
            label: `Allow employee amount override`,
            hint: `Per-employee custom amounts`,
            editing: i,
            value: i ? c.lwf_override : !!e ? .lwf_override,
            onChange: e => u(`lwf_override`, e),
            noBorder: !0
        })]
    })
}

function gt(e) {
    return {
        lwf_applicable: e.lwf_applicable ? ? !0,
        lwf_location: e.lwf_location ? ? ``,
        lwf_override: e.lwf_override ? ? !1,
        lwf_employee_amount: String(e.lwf_employee_amount ? ? ``),
        lwf_employer_amount: String(e.lwf_employer_amount ? ? ``),
        effective_date: ``
    }
}

function _t({
    emp: e,
    availableStates: t,
    locationOverride: n,
    amountOverride: r,
    onClose: i
}) {
    let a = s().toast,
        o = ut(),
        [c, l] = (0, L.useState)(() => gt(e)),
        d = (e, t) => l(n => ({ ...n,
            [e]: t
        })),
        f = (0, R.jsxs)(R.Fragment, {
            children: [(0, R.jsx)(`button`, {
                className: `btn bs bsm`,
                type: `button`,
                disabled: o.isPending,
                onClick: i,
                children: `Cancel`
            }), (0, R.jsx)(`button`, {
                className: `btn bp bsm`,
                type: `button`,
                disabled: o.isPending,
                onClick: () => {
                    if (c.lwf_applicable && !c.effective_date) {
                        a({
                            variant: `error`,
                            title: `Please enter a valid effective date.`
                        });
                        return
                    }
                    let t = {
                        employee_uu: e.employee_uu,
                        lwf_applicable: c.lwf_applicable,
                        lwf_location: c.lwf_location || null,
                        lwf_override: c.lwf_override,
                        lwf_employee_amount: c.lwf_override ? Number(c.lwf_employee_amount) || 0 : null,
                        lwf_employer_amount: c.lwf_override ? Number(c.lwf_employer_amount) || 0 : null,
                        effective_date: c.lwf_applicable && c.effective_date || null
                    };
                    o.mutate(t, {
                        onSuccess: () => {
                            i(), a({
                                variant: `success`,
                                title: `Employee LWF saved`
                            })
                        },
                        onError: e => a({
                            variant: `error`,
                            title: `Couldn't save`,
                            description: e ? .message
                        })
                    })
                },
                children: o.isPending ? `Saving…` : `Save`
            })]
        });
    return (0, R.jsx)(u, {
        open: !0,
        onOpenChange: e => {
            e || i()
        },
        size: `md`,
        title: `Edit Labour Welfare Fund`,
        description: `${e.employee_name??`—`}`,
        footer: f,
        children: (0, R.jsxs)(`section`, {
            className: `pfesi-modal-card`,
            children: [(0, R.jsxs)(`header`, {
                className: `pfesi-modal-card-hd`,
                children: [(0, R.jsx)(`span`, {
                    children: `🏭 LWF`
                }), (0, R.jsx)(T, {
                    on: c.lwf_applicable,
                    onChange: e => d(`lwf_applicable`, e)
                })]
            }), c.lwf_applicable ? (0, R.jsxs)(`div`, {
                className: `pfesi-modal-body`,
                children: [n && (0, R.jsxs)(`label`, {
                    className: `pfesi-field`,
                    children: [(0, R.jsx)(`span`, {
                        className: `pfesi-field-lbl`,
                        children: `LWF State`
                    }), (0, R.jsxs)(`select`, {
                        className: `pfesi-in`,
                        value: c.lwf_location,
                        onChange: e => d(`lwf_location`, e.target.value),
                        children: [(0, R.jsx)(`option`, {
                            value: ``,
                            children: `— Select state —`
                        }), t.map(e => (0, R.jsx)(`option`, {
                            value: e,
                            children: e
                        }, e))]
                    })]
                }), r && (0, R.jsxs)(R.Fragment, {
                    children: [(0, R.jsxs)(`label`, {
                        className: `pfesi-field`,
                        children: [(0, R.jsx)(`span`, {
                            className: `pfesi-field-lbl`,
                            children: `Override Amounts`
                        }), (0, R.jsx)(T, {
                            on: c.lwf_override,
                            onChange: e => d(`lwf_override`, e)
                        })]
                    }), c.lwf_override && (0, R.jsxs)(R.Fragment, {
                        children: [(0, R.jsxs)(`label`, {
                            className: `pfesi-field`,
                            children: [(0, R.jsx)(`span`, {
                                className: `pfesi-field-lbl`,
                                children: `Employee Amount (₹)`
                            }), (0, R.jsx)(`input`, {
                                className: `pfesi-in`,
                                type: `number`,
                                min: `0`,
                                step: `1`,
                                value: c.lwf_employee_amount,
                                onChange: e => d(`lwf_employee_amount`, e.target.value)
                            })]
                        }), (0, R.jsxs)(`label`, {
                            className: `pfesi-field`,
                            children: [(0, R.jsx)(`span`, {
                                className: `pfesi-field-lbl`,
                                children: `Employer Amount (₹)`
                            }), (0, R.jsx)(`input`, {
                                className: `pfesi-in`,
                                type: `number`,
                                min: `0`,
                                step: `1`,
                                value: c.lwf_employer_amount,
                                onChange: e => d(`lwf_employer_amount`, e.target.value)
                            })]
                        })]
                    })]
                }), (0, R.jsxs)(`label`, {
                    className: `pfesi-field`,
                    children: [(0, R.jsx)(`span`, {
                        className: `pfesi-field-lbl`,
                        children: `Effective Date`
                    }), (0, R.jsx)(`input`, {
                        className: `pfesi-in`,
                        type: `date`,
                        value: c.effective_date,
                        onChange: e => d(`effective_date`, e.target.value)
                    })]
                })]
            }) : (0, R.jsx)(`div`, {
                className: `pfesi-modal-empty`,
                children: `LWF not applicable for this employee.`
            })]
        })
    })
}

function vt({
    rows: e,
    availableStates: t,
    locationOverride: n,
    amountOverride: r
}) {
    let [i, a] = (0, L.useState)(``), [o, s] = (0, L.useState)(null);
    return (0, R.jsxs)(`div`, {
        className: `p2-card`,
        style: {
            marginTop: 14
        },
        children: [(0, R.jsx)(`div`, {
            className: `p2-card-title`,
            children: `Employee Directory · per-employee LWF`
        }), (0, R.jsx)(c, {
            columns: [{
                key: `emp`,
                label: `Employee`,
                width: 200,
                sticky: `left`,
                truncate: !0,
                resizable: !0,
                render: e => (0, R.jsx)(pt, {
                    name: e.employee_name ? ? `—`
                })
            }, {
                key: `work_loc`,
                label: `Work Location`,
                width: 130,
                truncate: !0,
                render: e => e.work_location_state || `—`
            }, {
                key: `lwf_app`,
                label: `LWF Applicable`,
                width: 110,
                render: e => dt(e.lwf_applicable)
            }, {
                key: `lwf_state`,
                label: `LWF State`,
                width: 130,
                truncate: !0,
                render: e => e.lwf_location || `—`
            }, {
                key: `emp_amt`,
                label: `Employee ₹`,
                width: 110,
                render: e => ft(e.lwf_employee_amount)
            }, {
                key: `er_amt`,
                label: `Employer ₹`,
                width: 110,
                render: e => ft(e.lwf_employer_amount)
            }, {
                key: `action`,
                label: `Action`,
                width: 90,
                sticky: `right`,
                render: e => (0, R.jsx)(`button`, {
                    className: `btn bs bxs`,
                    type: `button`,
                    onClick: () => s(e),
                    children: `Edit`
                })
            }],
            data: e,
            rowKey: e => e.employee_uu,
            defaultPageSize: 25,
            toolbarLeading: (0, R.jsxs)(`span`, {
                className: `srch`,
                style: {
                    width: 240
                },
                children: [(0, R.jsxs)(`svg`, {
                    viewBox: `0 0 16 16`,
                    fill: `none`,
                    stroke: `currentColor`,
                    strokeWidth: 2,
                    children: [(0, R.jsx)(`circle`, {
                        cx: `6.5`,
                        cy: `6.5`,
                        r: `5`
                    }), (0, R.jsx)(`path`, {
                        d: `M11 11l3 3`
                    })]
                }), (0, R.jsx)(`input`, {
                    type: `text`,
                    placeholder: `Search name…`,
                    value: i,
                    onChange: e => a(e.target.value)
                })]
            }),
            isFiltering: !!i,
            filterFn: i ? e => (e.employee_name ? ? ``).toLowerCase().includes(i.toLowerCase()) : void 0,
            emptyState: (0, R.jsx)(`span`, {
                children: `No employees found.`
            }),
            filteredEmptyState: (0, R.jsxs)(`span`, {
                children: [`No employees match "`, i, `".`]
            })
        }), o && (0, R.jsx)(_t, {
            emp: o,
            availableStates: t,
            locationOverride: n,
            amountOverride: r,
            onClose: () => s(null)
        })]
    })
}

function yt({
    data: e
}) {
    return (0, R.jsxs)(R.Fragment, {
        children: [(0, R.jsx)(ht, {
            settings: e.settings,
            availableStates: e.available_states
        }, `lwf-${e.settings?.effective_date??`none`}`), (0, R.jsx)(vt, {
            rows: e.employees,
            availableStates: e.available_states,
            locationOverride: !!e.settings ? .work_location_override,
            amountOverride: !!e.settings ? .lwf_override
        })]
    })
}

function bt({
    onBack: e
}) {
    let {
        data: t,
        isLoading: n,
        isError: r,
        refetch: i
    } = ct();
    return (0, R.jsxs)(R.Fragment, {
        children: [(0, R.jsx)(C, {
            label: `Labour Welfare Fund`,
            onClick: e
        }), n ? (0, R.jsx)(k, {
            rows: 3
        }) : r || !t ? (0, R.jsx)(O, {
            onRetry: () => i()
        }) : (0, R.jsx)(yt, {
            data: t
        })]
    })
}
var xt = () => {
    let e = new Date;
    return `${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`
};

function St({
    open: e,
    onOpenChange: t,
    format: n,
    formatLabel: r,
    current: i
}) {
    let a = s().toast,
        o = ve(),
        [c, l] = (0, L.useState)(i ? .address_type === `1` ? `1` : `2`),
        [d, f] = (0, L.useState)(xt());
    return (0, R.jsxs)(u, {
        open: e,
        onOpenChange: t,
        icon: `🧾`,
        title: `Set company default payslip`,
        subtitle: `${r} will apply to payslips from the effective date onward.`,
        size: `narrow`,
        footer: (0, R.jsxs)(R.Fragment, {
            children: [(0, R.jsx)(`button`, {
                className: `btn bs bsm`,
                type: `button`,
                onClick: () => t(!1),
                disabled: o.isPending,
                children: `Cancel`
            }), (0, R.jsx)(`button`, {
                className: `btn bp bsm`,
                type: `button`,
                onClick: () => {
                    o.mutate({
                        payslip_format: n,
                        address_type: c,
                        effective_date: j(d)
                    }, {
                        onSuccess: () => {
                            t(!1), a({
                                variant: `success`,
                                title: `${r} set as company default`
                            })
                        },
                        onError: e => a({
                            variant: `error`,
                            title: `Couldn’t save`,
                            description: e ? .message
                        })
                    })
                },
                disabled: o.isPending,
                children: o.isPending ? `Saving…` : `Set as default`
            })]
        }),
        children: [(0, R.jsxs)(`div`, {
            className: `p2-set-row`,
            children: [(0, R.jsxs)(`div`, {
                className: `p2-set-lbl`,
                children: [`Address to show`, (0, R.jsx)(`span`, {
                    className: `p2-set-hint`,
                    children: `Which company address prints on the payslip`
                })]
            }), (0, R.jsxs)(`select`, {
                className: `p2-cfg-input`,
                value: c,
                onChange: e => l(e.target.value),
                children: [(0, R.jsx)(`option`, {
                    value: `1`,
                    children: `Registered address`
                }), (0, R.jsx)(`option`, {
                    value: `2`,
                    children: `Local address`
                })]
            })]
        }), (0, R.jsxs)(`div`, {
            className: `p2-set-row`,
            style: {
                borderBottom: 0
            },
            children: [(0, R.jsxs)(`div`, {
                className: `p2-set-lbl`,
                children: [`Effective date`, (0, R.jsx)(`span`, {
                    className: `p2-set-hint`,
                    children: `Applies to payslips on/after this date`
                })]
            }), (0, R.jsx)(`input`, {
                className: `p2-cfg-input`,
                type: `date`,
                value: d,
                onChange: e => f(e.target.value)
            })]
        })]
    })
}

function Ct({
    open: e,
    onOpenChange: t
}) {
    let n = s().toast,
        {
            data: r,
            isLoading: i
        } = P(),
        a = ye(),
        [o, c] = (0, L.useState)(null),
        l = r ? .max_selectable ? ? 2,
        d = o ? ? r ? .selected_uu ? ? [],
        f = e => {
            c(t => {
                let n = t ? ? r ? .selected_uu ? ? [];
                return n.includes(e) ? n.filter(t => t !== e) : n.length >= l ? n : [...n, e]
            })
        };
    return (0, R.jsx)(u, {
        open: e,
        onOpenChange: t,
        icon: `🌴`,
        title: `Leave types on payslip`,
        subtitle: `Choose up to ${l} leave types to show on Format 14.`,
        size: `narrow`,
        className: `payslip-leave-modal`,
        footer: (0, R.jsxs)(R.Fragment, {
            children: [(0, R.jsx)(`button`, {
                className: `btn bs bsm`,
                type: `button`,
                onClick: () => t(!1),
                disabled: a.isPending,
                children: `Cancel`
            }), (0, R.jsx)(`button`, {
                className: `btn bp bsm`,
                type: `button`,
                onClick: () => {
                    let e = d.map(e => r ? .leave_list.find(t => t.uu === e)).filter(Boolean).map(e => ({
                        uu: e.uu,
                        leave_name: e.leave_name,
                        leave_type: e.leave_type ? ? null
                    }));
                    a.mutate(e, {
                        onSuccess: () => {
                            t(!1), n({
                                variant: `success`,
                                title: `Leave selection saved`
                            })
                        },
                        onError: e => n({
                            variant: `error`,
                            title: `Couldn’t save`,
                            description: e ? .message
                        })
                    })
                },
                disabled: a.isPending || i,
                children: a.isPending ? `Saving…` : `Save`
            })]
        }),
        children: i ? (0, R.jsx)(`div`, {
            style: {
                padding: 20,
                textAlign: `center`,
                color: `var(--ink-muted)`,
                fontSize: 12.5
            },
            children: `Loading leave types…`
        }) : !r || r.leave_list.length === 0 ? (0, R.jsx)(`div`, {
            style: {
                padding: 20,
                textAlign: `center`,
                color: `var(--ink-muted)`,
                fontSize: 12.5
            },
            children: `No leave types configured for this company.`
        }) : (0, R.jsxs)(R.Fragment, {
            children: [(0, R.jsxs)(`div`, {
                style: {
                    fontSize: 11.5,
                    color: `var(--ink-muted)`,
                    marginBottom: 8
                },
                children: [d.length, ` / `, l, ` selected`]
            }), (0, R.jsx)(`div`, {
                style: {
                    display: `flex`,
                    flexDirection: `column`,
                    gap: 2
                },
                children: r.leave_list.map(e => {
                    let t = d.includes(e.uu),
                        n = !t && d.length >= l;
                    return (0, R.jsxs)(`label`, {
                        className: `p2-set-row`,
                        style: {
                            cursor: n ? `not-allowed` : `pointer`,
                            opacity: n ? .5 : 1
                        },
                        children: [(0, R.jsxs)(`div`, {
                            className: `p2-set-lbl`,
                            children: [e.leave_name, e.leave_type && (0, R.jsx)(`span`, {
                                className: `p2-set-hint`,
                                children: e.leave_type
                            })]
                        }), (0, R.jsx)(`input`, {
                            type: `checkbox`,
                            checked: t,
                            disabled: n,
                            onChange: () => f(e.uu)
                        })]
                    }, e.uu)
                })
            })]
        })
    })
}

function wt({
    open: e,
    onOpenChange: t,
    initialFooter: n
}) {
    let r = s().toast,
        i = be(),
        [a, o] = (0, L.useState)(n);
    return (0, R.jsxs)(u, {
        open: e,
        onOpenChange: t,
        icon: `📝`,
        title: `Payslip footer`,
        subtitle: `Footer text printed at the bottom of Format 15 payslips.`,
        size: `narrow`,
        footer: (0, R.jsxs)(R.Fragment, {
            children: [(0, R.jsx)(`button`, {
                className: `btn bs bsm`,
                type: `button`,
                onClick: () => t(!1),
                disabled: i.isPending,
                children: `Cancel`
            }), (0, R.jsx)(`button`, {
                className: `btn bp bsm`,
                type: `button`,
                onClick: () => {
                    i.mutate(a, {
                        onSuccess: () => {
                            t(!1), r({
                                variant: `success`,
                                title: `Footer saved`
                            })
                        },
                        onError: e => r({
                            variant: `error`,
                            title: `Couldn’t save`,
                            description: e ? .message
                        })
                    })
                },
                disabled: i.isPending,
                children: i.isPending ? `Saving…` : `Save`
            })]
        }),
        children: [(0, R.jsx)(`textarea`, {
            className: `p2-cfg-input`,
            style: {
                width: `100%`,
                minHeight: 120,
                resize: `vertical`,
                boxSizing: `border-box`
            },
            maxLength: 500,
            rows: 5,
            value: a,
            onChange: e => o(e.target.value),
            placeholder: `e.g. This is a computer-generated payslip and does not require a signature.`
        }), (0, R.jsxs)(`div`, {
            style: {
                textAlign: `right`,
                fontSize: 11,
                color: `var(--ink-muted)`,
                marginTop: 4
            },
            children: [a.length, ` / 500`]
        })]
    })
}

function Tt({
    cfg: e,
    onBack: t
}) {
    let n = s().toast,
        r = xe(),
        [i, a] = (0, L.useState)(() => F(e)),
        [o, c] = (0, L.useState)(() => M(e));
    return (0, R.jsxs)(R.Fragment, {
        children: [(0, R.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 10,
                marginBottom: 4
            },
            children: [(0, R.jsx)(`button`, {
                className: `btn bs bxs`,
                type: `button`,
                onClick: t,
                children: `← Payslip Format`
            }), (0, R.jsx)(`div`, {
                style: {
                    fontSize: 14,
                    fontWeight: 800
                },
                children: `Custom Payslip Builder`
            }), (0, R.jsxs)(`div`, {
                style: {
                    marginLeft: `auto`,
                    display: `flex`,
                    gap: 8
                },
                children: [(0, R.jsx)(`button`, {
                    className: `btn bs bsm`,
                    type: `button`,
                    onClick: () => {
                        a(F(e)), c(M(e))
                    },
                    disabled: r.isPending,
                    children: `Reset`
                }), (0, R.jsx)(`button`, {
                    className: `btn bp bsm`,
                    type: `button`,
                    onClick: () => {
                        r.mutate({
                            sections: i,
                            address_details: o
                        }, {
                            onSuccess: () => {
                                n({
                                    variant: `success`,
                                    title: `Custom payslip saved`
                                }), t()
                            },
                            onError: e => n({
                                variant: `error`,
                                title: `Couldn’t save`,
                                description: e ? .message
                            })
                        })
                    },
                    disabled: r.isPending,
                    children: r.isPending ? `Saving…` : `Save`
                })]
            })]
        }), (0, R.jsx)(`div`, {
            style: {
                fontSize: 12,
                color: `var(--ink-muted)`,
                marginBottom: 12
            },
            children: `Edit the payslip directly — remove fields with ✕, reorder with ↑↓, and add new ones from each section’s dropdown. Changes show in place.`
        }), (0, R.jsx)(`div`, {
            style: {
                border: `1px solid rgba(15,18,30,.1)`,
                borderRadius: 12,
                overflow: `auto`,
                background: `#fff`,
                maxHeight: 620
            },
            children: (0, R.jsx)(Ce, {
                builder: e,
                editing: !0,
                sections: i,
                address: o,
                onSectionsChange: a,
                onAddressChange: c
            })
        })]
    })
}

function Et({
    onBack: e
}) {
    let {
        data: t,
        isLoading: n,
        isError: r,
        refetch: i
    } = I();
    return n ? (0, R.jsx)(k, {
        rows: 4
    }) : r || !t ? (0, R.jsx)(O, {
        onRetry: () => i()
    }) : (0, R.jsx)(Tt, {
        cfg: t,
        onBack: e
    })
}

function Dt({
    pair: e
}) {
    if (!e.label) return e.value ? (0, R.jsxs)(`div`, {
        className: `d-flex h-100`,
        children: [(0, R.jsx)(`div`, {
            className: `half semibold`,
            children: e.value
        }), (0, R.jsx)(`div`, {
            className: `half`
        })]
    }) : null;
    let t = e.label;
    return t.endsWith(`:`) && (t = t.slice(0, -1).trimEnd()), t.endsWith(`No.`) && (t = t.slice(0, -1)), (0, R.jsxs)(`div`, {
        className: `d-flex h-100`,
        children: [(0, R.jsx)(`div`, {
            className: `half`,
            children: t
        }), (0, R.jsxs)(`div`, {
            className: `half`,
            children: [`: `, e.value]
        })]
    })
}

function Ot({
    left: e,
    right: t,
    colon: n,
    extraClass: r
}) {
    let i = Math.max(e.length, t.length);
    return (0, R.jsx)(`table`, {
        className: `ps-table-common br${r?` `+r:``}`,
        children: (0, R.jsx)(`tbody`, {
            children: Array.from({
                length: i
            }).map((r, i) => (0, R.jsxs)(`tr`, {
                children: [(0, R.jsx)(`td`, {
                    width: `50%`,
                    children: e[i] ? (0, R.jsx)(Dt, {
                        pair: e[i],
                        colon: n
                    }) : null
                }), (0, R.jsx)(`td`, {
                    width: `50%`,
                    children: t[i] ? (0, R.jsx)(Dt, {
                        pair: t[i],
                        colon: n
                    }) : null
                })]
            }, i))
        })
    })
}

function X({
    row: e,
    columns: t,
    wide: n,
    header: r
}) {
    let i = n ? `half-75` : `half`,
        a = n ? `half-25 text-right` : t === `amount` ? `half text-right` : `half-2 text-right`;
    return !e.label && !e.amount ? null : (0, R.jsxs)(`div`, {
        className: `d-flex h-100`,
        children: [(0, R.jsx)(`div`, {
            className: i,
            children: e.label
        }), (0, R.jsx)(`div`, {
            className: a,
            children: e.amount
        }), t === `amount+ytd` && (0, R.jsx)(`div`, {
            className: `half-2 text-right`,
            children: r ? `YTD` : e.ytd
        }), t === `amount+fixed` && (0, R.jsx)(`div`, {
            className: `half-2 text-right`,
            children: r ? `Fixed amount` : e.fixed
        })]
    })
}

function kt({
    config: e
}) {
    let {
        earnings: t,
        deductions: n,
        totalEarnings: r,
        totalDeductions: i,
        amountColumns: a,
        wideLabel: o
    } = e, s = Math.max(t.length, n.length), c = e => ({
        label: e,
        amount: `Amount`
    });
    return (0, R.jsx)(`table`, {
        className: `ps-table-common br`,
        children: (0, R.jsxs)(`tbody`, {
            children: [(0, R.jsxs)(`tr`, {
                className: `header`,
                children: [(0, R.jsx)(`td`, {
                    width: `50%`,
                    children: (0, R.jsx)(X, {
                        row: c(`Earnings`),
                        columns: a,
                        wide: o,
                        header: !0
                    })
                }), (0, R.jsx)(`td`, {
                    width: `50%`,
                    children: (0, R.jsx)(X, {
                        row: c(`Deductions`),
                        columns: a,
                        wide: o,
                        header: !0
                    })
                })]
            }), Array.from({
                length: s
            }).map((e, r) => (0, R.jsxs)(`tr`, {
                children: [(0, R.jsx)(`td`, {
                    width: `50%`,
                    children: t[r] ? (0, R.jsx)(X, {
                        row: t[r],
                        columns: a,
                        wide: o
                    }) : null
                }), (0, R.jsx)(`td`, {
                    width: `50%`,
                    children: n[r] ? (0, R.jsx)(X, {
                        row: n[r],
                        columns: a,
                        wide: o
                    }) : null
                })]
            }, r)), (0, R.jsxs)(`tr`, {
                className: `footer`,
                children: [(0, R.jsx)(`td`, {
                    width: `50%`,
                    children: (0, R.jsx)(X, {
                        row: r,
                        columns: a,
                        wide: o
                    })
                }), (0, R.jsx)(`td`, {
                    width: `50%`,
                    children: (0, R.jsx)(X, {
                        row: i,
                        columns: a,
                        wide: o
                    })
                })]
            })]
        })
    })
}

function At({
    config: e
}) {
    let {
        earnings: t,
        deductions: n,
        totalEarnings: r,
        totalDeductions: i,
        netLabel: a,
        netValue: o
    } = e, s = Math.max(t.length, n.length);
    return (0, R.jsx)(`table`, {
        className: `ps-table-common br mbott-20`,
        children: (0, R.jsxs)(`tbody`, {
            children: [(0, R.jsxs)(`tr`, {
                className: `header`,
                children: [(0, R.jsx)(`td`, {
                    width: `50%`,
                    children: (0, R.jsxs)(`div`, {
                        className: `d-flex h-100`,
                        children: [(0, R.jsx)(`div`, {
                            className: `half`,
                            children: `Earnings`
                        }), (0, R.jsx)(`div`, {
                            className: `half text-right`,
                            children: `Amount`
                        })]
                    })
                }), (0, R.jsx)(`td`, {
                    width: `50%`,
                    children: (0, R.jsxs)(`div`, {
                        className: `d-flex h-100`,
                        children: [(0, R.jsx)(`div`, {
                            className: `half`,
                            children: `Deductions`
                        }), (0, R.jsx)(`div`, {
                            className: `half text-right`,
                            children: `Amount`
                        })]
                    })
                })]
            }), Array.from({
                length: s
            }).map((e, r) => (0, R.jsxs)(`tr`, {
                children: [(0, R.jsx)(`td`, {
                    width: `50%`,
                    children: t[r] ? (0, R.jsxs)(`div`, {
                        className: `d-flex h-100`,
                        children: [(0, R.jsx)(`div`, {
                            className: `half`,
                            children: t[r].label
                        }), (0, R.jsx)(`div`, {
                            className: `half text-right`,
                            children: t[r].amount
                        })]
                    }) : null
                }), (0, R.jsx)(`td`, {
                    width: `50%`,
                    children: n[r] ? (0, R.jsxs)(`div`, {
                        className: `d-flex h-100`,
                        children: [(0, R.jsx)(`div`, {
                            className: `half`,
                            children: n[r].label
                        }), (0, R.jsx)(`div`, {
                            className: `half text-right`,
                            children: n[r].amount
                        })]
                    }) : null
                })]
            }, r)), (0, R.jsxs)(`tr`, {
                className: `bt`,
                children: [(0, R.jsx)(`td`, {
                    width: `50%`,
                    children: (0, R.jsxs)(`div`, {
                        className: `d-flex h-100`,
                        children: [(0, R.jsx)(`div`, {
                            className: `half`
                        }), (0, R.jsx)(`div`, {
                            className: `half text-right semibold`,
                            children: r.amount
                        })]
                    })
                }), (0, R.jsx)(`td`, {
                    width: `50%`,
                    children: (0, R.jsxs)(`div`, {
                        className: `d-flex h-100`,
                        children: [(0, R.jsx)(`div`, {
                            className: `half`
                        }), (0, R.jsx)(`div`, {
                            className: `half text-right semibold`,
                            children: i.amount
                        })]
                    })
                })]
            }), (0, R.jsxs)(`tr`, {
                className: `bt`,
                children: [(0, R.jsx)(`td`, {
                    width: `50%`
                }), (0, R.jsx)(`td`, {
                    width: `50%`,
                    children: (0, R.jsxs)(`div`, {
                        className: `d-flex h-100`,
                        children: [(0, R.jsx)(`div`, {
                            className: `half semibold`,
                            children: a
                        }), (0, R.jsx)(`div`, {
                            className: `half text-right semibold`,
                            children: o
                        })]
                    })
                })]
            })]
        })
    })
}

function jt({
    config: e
}) {
    let t = e.employer;
    return t.kind === `boxed` ? (0, R.jsx)(`table`, {
        className: `ps-table-common`,
        style: {
            border: `solid 1px black`,
            width: `50%`
        },
        children: (0, R.jsxs)(`tbody`, {
            children: [t.rows.map(e => (0, R.jsx)(`tr`, {
                children: (0, R.jsx)(`td`, {
                    width: `100%`,
                    children: (0, R.jsxs)(`div`, {
                        className: `d-flex h-100`,
                        children: [(0, R.jsx)(`div`, {
                            className: `half-75`,
                            children: e.label
                        }), (0, R.jsx)(`div`, {
                            className: `half-25 text-right`,
                            children: (0, R.jsx)(`span`, {
                                children: e.value
                            })
                        })]
                    })
                })
            }, e.label)), (0, R.jsx)(`tr`, {
                className: `footer`,
                children: (0, R.jsx)(`td`, {
                    width: `100%`,
                    children: (0, R.jsxs)(`div`, {
                        className: `d-flex h-100`,
                        children: [(0, R.jsx)(`div`, {
                            className: `half-75`,
                            style: {
                                fontWeight: 600
                            },
                            children: e.netLabel
                        }), (0, R.jsx)(`div`, {
                            className: `half-25 text-right`,
                            children: (0, R.jsx)(`span`, {
                                className: `semibold`,
                                children: e.netValue
                            })
                        })]
                    })
                })
            })]
        })
    }) : t.kind === `ctc` ? (0, R.jsx)(`table`, {
        className: `ps-table-common br`,
        style: {
            width: `50%`
        },
        children: (0, R.jsxs)(`tbody`, {
            children: [(0, R.jsx)(`tr`, {
                className: `header`,
                children: (0, R.jsx)(`td`, {
                    width: `50%`,
                    children: (0, R.jsxs)(`div`, {
                        className: `d-flex h-100`,
                        children: [(0, R.jsx)(`div`, {
                            className: `half-75`,
                            children: t.header
                        }), (0, R.jsx)(`div`, {
                            className: `half-25 text-right`,
                            children: `Amount`
                        })]
                    })
                })
            }), t.rows.map(e => (0, R.jsx)(`tr`, {
                children: (0, R.jsx)(`td`, {
                    width: `50%`,
                    children: (0, R.jsxs)(`div`, {
                        className: `d-flex h-100`,
                        children: [(0, R.jsx)(`div`, {
                            className: `half-75 text-left`,
                            children: e.label
                        }), (0, R.jsx)(`div`, {
                            className: `half-25 text-right`,
                            children: e.amount
                        })]
                    })
                })
            }, e.label)), t.totalLabel && (0, R.jsx)(`tr`, {
                className: `footer`,
                children: (0, R.jsx)(`td`, {
                    width: `50%`,
                    children: (0, R.jsxs)(`div`, {
                        className: `d-flex h-100`,
                        children: [(0, R.jsx)(`div`, {
                            className: `half-75 text-left`,
                            children: t.totalLabel
                        }), (0, R.jsx)(`div`, {
                            className: `half-25 text-right`,
                            children: t.totalValue
                        })]
                    })
                })
            })]
        })
    }) : null
}
var Mt = ({
    config: e
}) => (0, R.jsx)(`table`, {
    className: `ps-table-common mbott-10`,
    children: (0, R.jsx)(`tbody`, {
        children: (0, R.jsxs)(`tr`, {
            children: [(0, R.jsx)(`td`, {
                width: `50%`,
                children: (0, R.jsxs)(`div`, {
                    className: `d-flex h-100`,
                    children: [(0, R.jsx)(`div`, {
                        className: `half`,
                        style: {
                            fontWeight: 600
                        },
                        children: e.netLabel
                    }), (0, R.jsx)(`div`, {
                        className: `half text-right`,
                        children: (0, R.jsx)(`span`, {
                            className: `semibold`,
                            children: e.netValue
                        })
                    })]
                })
            }), (0, R.jsx)(`td`, {
                width: `50%`
            })]
        })
    })
});

function Nt({
    config: e,
    extraSlot: t
}) {
    return (0, R.jsxs)(R.Fragment, {
        children: [(0, R.jsx)(`div`, {
            className: `clearfix`,
            children: (0, R.jsx)(`span`, {
                className: `amount-text m-0`,
                style: {
                    float: `left`
                },
                children: e.netInWords
            })
        }), t, e.extra.kind !== `footerText` && (0, R.jsxs)(`div`, {
            className: `ps-wrapper-footer`,
            children: [(0, R.jsx)(`hr`, {
                className: `ps-hr`
            }), (0, R.jsx)(`p`, {
                className: `text-center m-0`,
                children: `This is a system generated payslip and does not require signature.`
            })]
        })]
    })
}

function Pt({
    config: e
}) {
    let t = e.attendance;
    return t ? (0, R.jsxs)(R.Fragment, {
        children: [(0, R.jsx)(`table`, {
            className: `ps-table-common br`,
            children: (0, R.jsxs)(`tbody`, {
                children: [(0, R.jsx)(`tr`, {
                    className: `header`,
                    children: (0, R.jsx)(`td`, {
                        children: (0, R.jsxs)(`div`, {
                            className: `d-flex h-100`,
                            children: [(0, R.jsx)(`div`, {
                                className: `half`,
                                children: `Attendance`
                            }), (0, R.jsx)(`div`, {
                                className: `half`
                            })]
                        })
                    })
                }), t.rows.map(e => (0, R.jsx)(`tr`, {
                    children: (0, R.jsx)(`td`, {
                        children: (0, R.jsxs)(`div`, {
                            className: `d-flex h-100`,
                            children: [(0, R.jsx)(`div`, {
                                className: `half`,
                                children: e.label
                            }), (0, R.jsx)(`div`, {
                                className: `half text-right`,
                                children: e.value
                            })]
                        })
                    })
                }, e.label)), (0, R.jsx)(`tr`, {
                    className: `footer`,
                    children: (0, R.jsx)(`td`, {
                        children: (0, R.jsxs)(`div`, {
                            className: `d-flex h-100`,
                            children: [(0, R.jsx)(`div`, {
                                className: `half`,
                                children: t.totalLabel
                            }), (0, R.jsx)(`div`, {
                                className: `half text-right`,
                                children: t.totalValue
                            })]
                        })
                    })
                })]
            })
        }), (0, R.jsx)(`br`, {})]
    }) : null
}

function Ft({
    config: e,
    extraSlot: t,
    company: n
}) {
    let r = e.header === `left-logo-right`;
    return (0, R.jsx)(`div`, {
        className: `ps-preview`,
        children: (0, R.jsxs)(`div`, {
            className: `ps-wrapper`,
            style: {
                padding: 16
            },
            children: [(0, R.jsx)(Se, {
                kind: e.header,
                legalName: n ? .legalName,
                logo: n ? .logo,
                cin: n ? .cin,
                address: n ? .address,
                addressDetails: n ? .addressDetails
            }), r && (0, R.jsx)(`br`, {}), (0, R.jsx)(`h5`, {
                className: `text-center ps-time-period`,
                children: e.periodTitle
            }), (0, R.jsx)(Ot, {
                left: e.leftFields,
                right: e.rightFields,
                colon: e.colonPrefixed,
                extraClass: r ? `format-min-half-fix` : void 0
            }), (0, R.jsx)(`br`, {}), (0, R.jsx)(Pt, {
                config: e
            }), r ? (0, R.jsx)(At, {
                config: e
            }) : (0, R.jsx)(kt, {
                config: e
            }), !r && !e.netInDeductions && e.employer.kind === `none` && (0, R.jsx)(Mt, {
                config: e
            }), !r && e.employer.kind !== `none` && (0, R.jsxs)(R.Fragment, {
                children: [(0, R.jsx)(`br`, {}), (0, R.jsx)(jt, {
                    config: e
                })]
            }), (0, R.jsx)(Nt, {
                config: e,
                extraSlot: t
            })]
        })
    })
}

function It({
    leaves: e
}) {
    return (0, R.jsx)(`table`, {
        className: `ps-table-common br`,
        style: {
            marginBlock: `2rem`
        },
        children: (0, R.jsxs)(`tbody`, {
            children: [(0, R.jsxs)(`tr`, {
                className: `header`,
                children: [(0, R.jsx)(`td`, {
                    width: `40%`,
                    children: (0, R.jsx)(`div`, {
                        className: `h-100`,
                        style: {
                            paddingLeft: 16
                        },
                        children: `Leave Type`
                    })
                }), (0, R.jsx)(`td`, {
                    width: `20%`,
                    style: {
                        borderRight: `1px solid`
                    },
                    children: (0, R.jsx)(`div`, {
                        className: `h-100 text-center`,
                        children: `Accured`
                    })
                }), (0, R.jsx)(`td`, {
                    width: `20%`,
                    style: {
                        borderRight: `1px solid`
                    },
                    children: (0, R.jsx)(`div`, {
                        className: `h-100 text-center`,
                        children: `Applied`
                    })
                }), (0, R.jsx)(`td`, {
                    width: `20%`,
                    style: {
                        borderRight: `1px solid`
                    },
                    children: (0, R.jsx)(`div`, {
                        className: `h-100 text-center`,
                        children: `Balance`
                    })
                })]
            }), e.length === 0 ? (0, R.jsx)(`tr`, {
                className: `header`,
                children: (0, R.jsx)(`td`, {
                    colSpan: 4,
                    style: {
                        padding: 18,
                        textAlign: `center`
                    },
                    children: `Please Select the Leave Types to show here`
                })
            }) : e.map(e => (0, R.jsxs)(`tr`, {
                style: {
                    border: `1px solid`
                },
                children: [(0, R.jsx)(`td`, {
                    width: `40%`,
                    children: (0, R.jsx)(`div`, {
                        className: `h-100`,
                        style: {
                            paddingLeft: 16
                        },
                        children: e.leave_name
                    })
                }), (0, R.jsx)(`td`, {
                    width: `20%`,
                    style: {
                        borderRight: `1px solid`
                    },
                    children: (0, R.jsx)(`div`, {
                        className: `h-100 text-center`,
                        children: `10`
                    })
                }), (0, R.jsx)(`td`, {
                    width: `20%`,
                    style: {
                        borderRight: `1px solid`
                    },
                    children: (0, R.jsx)(`div`, {
                        className: `h-100 text-center`,
                        children: `2`
                    })
                }), (0, R.jsx)(`td`, {
                    width: `20%`,
                    style: {
                        borderRight: `1px solid`
                    },
                    children: (0, R.jsx)(`div`, {
                        className: `h-100 text-center`,
                        children: `8`
                    })
                })]
            }, e.uu))]
        })
    })
}

function Lt({
    footer: e
}) {
    return (0, R.jsxs)(`div`, {
        className: `ps-wrapper-footer`,
        style: {
            marginTop: 16
        },
        children: [(0, R.jsx)(`hr`, {
            className: `ps-hr`
        }), e ? (0, R.jsx)(`p`, {
            className: `text-center m-0`,
            style: {
                whiteSpace: `pre-wrap`
            },
            children: e
        }) : (0, R.jsx)(`p`, {
            className: `text-center m-0 footer-placeholder`,
            children: `[ Add Footer Text ]`
        })]
    })
}

function Rt({
    format: e,
    leaves: t = [],
    footer: n = ``,
    builder: r
}) {
    if (e === `cp`) return (0, R.jsx)(Ce, {
        builder: r
    });
    let i = N[e] ? ? N[1],
        a = null;
    i.extra.kind === `leaveSummary` ? a = (0, R.jsx)(It, {
        leaves: t
    }) : i.extra.kind === `footerText` && (a = (0, R.jsx)(Lt, {
        footer: n
    }));
    let o = r ? .company ? {
        legalName: r.company.legal_name,
        logo: r.company.logo,
        cin: r.company.cin,
        address: r.company.address
    } : void 0;
    return (0, R.jsx)(Ft, {
        config: i,
        extraSlot: a,
        company: o
    })
}
var zt = [`1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `14`, `15`, `16`, `17`, `cp`];

function Bt(e) {
    return e === `cp` ? `Custom Payslip` : `Format ${e}`
}
var Vt = zt.map(e => ({
    key: e,
    label: Bt(e),
    tag: e === `14` ? `Leaves` : e === `15` ? `Footer` : e === `cp` ? `Builder` : void 0
}));

function Ht({
    onBack: e,
    right: t
}) {
    return (0, R.jsxs)(`div`, {
        style: {
            display: `flex`,
            alignItems: `center`,
            gap: 10,
            marginBottom: 12
        },
        children: [(0, R.jsx)(`button`, {
            className: `btn bs bxs`,
            type: `button`,
            onClick: e,
            children: `← Settings`
        }), (0, R.jsx)(`div`, {
            style: {
                fontSize: 14,
                fontWeight: 800
            },
            children: `Payslip Format`
        }), (0, R.jsx)(`div`, {
            style: {
                marginLeft: `auto`,
                display: `flex`,
                gap: 8
            },
            children: t
        })]
    })
}

function Ut({
    settings: e,
    footerInitial: t,
    leaves: n,
    onBack: r
}) {
    let i = e.active_pay_slip || null,
        [a, o] = (0, L.useState)(i ? ? `2`),
        [s, c] = (0, L.useState)(`gallery`),
        [l, u] = (0, L.useState)(!1),
        [d, f] = (0, L.useState)(!1),
        [p, m] = (0, L.useState)(!1),
        h = I();
    if (s === `builder`) return (0, R.jsx)(Et, {
        onBack: () => c(`gallery`)
    });
    let g = Vt.find(e => e.key === a),
        _ = a === i,
        v = () => {
            a === `cp` ? c(`builder`) : a === `14` ? f(!0) : a === `15` && m(!0)
        },
        y = a === `cp` || a === `14` || a === `15`,
        b = a === `cp` ? `Open builder` : a === `14` ? `Edit leave types` : `Edit footer`;
    return (0, R.jsxs)(R.Fragment, {
        children: [(0, R.jsx)(Ht, {
            onBack: r,
            right: (0, R.jsx)(`button`, {
                className: `btn bp bsm`,
                type: `button`,
                onClick: () => u(!0),
                disabled: _,
                children: _ ? `✓ Company Default` : `Set as default`
            })
        }), i === null && (0, R.jsxs)(`div`, {
            className: `p2-card`,
            role: `alert`,
            style: {
                marginBottom: 12,
                borderColor: `var(--warning)`,
                fontSize: 13
            },
            children: [(0, R.jsx)(`b`, {
                children: `No payslip format is set.`
            }), ` Payroll cannot be run until you pick a format and click `, (0, R.jsx)(`b`, {
                children: `Set as default`
            }), `.`]
        }), (0, R.jsxs)(`div`, {
            style: {
                display: `grid`,
                gridTemplateColumns: `300px 1fr`,
                gap: 14
            },
            children: [(0, R.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, R.jsx)(`div`, {
                    className: `p2-card-title`,
                    children: `Templates`
                }), (0, R.jsx)(`div`, {
                    style: {
                        display: `grid`,
                        gridTemplateColumns: `1fr 1fr`,
                        gap: 8
                    },
                    children: Vt.map(e => {
                        let t = e.key === a;
                        return (0, R.jsxs)(`button`, {
                            type: `button`,
                            onClick: () => o(e.key),
                            className: `p2-card`,
                            style: {
                                padding: 10,
                                textAlign: `left`,
                                cursor: `pointer`,
                                border: t ? `2px solid var(--brand,#5b6cff)` : `1px solid rgba(15,18,30,.1)`,
                                background: t ? `rgba(91,108,255,.06)` : void 0
                            },
                            children: [(0, R.jsx)(`div`, {
                                style: {
                                    fontSize: 12,
                                    fontWeight: 700,
                                    marginBottom: 4
                                },
                                children: e.label
                            }), (0, R.jsxs)(`div`, {
                                style: {
                                    display: `flex`,
                                    gap: 4,
                                    flexWrap: `wrap`
                                },
                                children: [e.key === i && (0, R.jsx)(`span`, {
                                    className: `chip cp`,
                                    style: {
                                        fontSize: 9.5
                                    },
                                    children: `Default`
                                }), e.tag && (0, R.jsx)(`span`, {
                                    className: `chip`,
                                    style: {
                                        fontSize: 9.5
                                    },
                                    children: e.tag
                                })]
                            })]
                        }, e.key)
                    })
                })]
            }), (0, R.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, R.jsxs)(`div`, {
                    className: `p2-card-title`,
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 8
                    },
                    children: [`Preview · `, g ? .label, _ && (0, R.jsx)(`span`, {
                        className: `chip cp`,
                        children: `Company Default`
                    }), y && (0, R.jsx)(`button`, {
                        className: `btn bs bxs`,
                        type: `button`,
                        style: {
                            marginLeft: `auto`
                        },
                        onClick: v,
                        children: b
                    })]
                }), (0, R.jsx)(`div`, {
                    style: {
                        border: `1px solid rgba(15,18,30,.1)`,
                        borderRadius: 10,
                        overflow: `auto`,
                        height: 560,
                        background: `#fff`
                    },
                    children: (0, R.jsx)(Rt, {
                        format: a,
                        leaves: n,
                        footer: h.data ? .footer_text ? ? t,
                        builder: h.data
                    })
                })]
            })]
        }), l && g && (0, R.jsx)(St, {
            open: l,
            onOpenChange: u,
            format: a,
            formatLabel: g.label,
            current: e
        }), (0, R.jsx)(Ct, {
            open: d,
            onOpenChange: f
        }), (0, R.jsx)(wt, {
            open: p,
            onOpenChange: m,
            initialFooter: t
        })]
    })
}

function Wt({
    onBack: e
}) {
    let t = _e(),
        n = I(),
        r = P();
    if (t.isLoading) return (0, R.jsxs)(R.Fragment, {
        children: [(0, R.jsx)(C, {
            label: `Payslip Format`,
            onClick: e
        }), (0, R.jsx)(k, {
            rows: 3
        })]
    });
    if (t.isError || !t.data) return (0, R.jsxs)(R.Fragment, {
        children: [(0, R.jsx)(C, {
            label: `Payslip Format`,
            onClick: e
        }), (0, R.jsx)(O, {
            onRetry: () => t.refetch()
        })]
    });
    let i = (r.data ? .selected ? ? []).map(e => ({
        uu: e.uu,
        leave_name: e.leave_name ? ? ``,
        leave_type: e.leave_type ? ? null
    }));
    return (0, R.jsx)(Ut, {
        settings: t.data,
        footerInitial: n.data ? .footer_text ? ? ``,
        leaves: i,
        onBack: e
    }, t.data.active_pay_slip ? ? `none`)
}
var Gt = [{
    id: `pay`,
    icon: `⚙️`,
    title: `Pay Settings`,
    desc: `Cycle · payout date · DA · payslip decimals`
}, {
    id: `pfesi`,
    icon: `🏛`,
    title: `PF & ESI`,
    desc: `Statutory rules + per-employee overrides`
}, {
    id: `pt`,
    icon: `🪪`,
    title: `Professional Tax`,
    desc: `Per-state rules + employee overview`
}, {
    id: `lwf`,
    icon: `🏭`,
    title: `Labour Welfare Fund`,
    desc: `State-level LWF + per-employee overrides`
}, {
    id: `comp`,
    icon: `💼`,
    title: `Components`,
    desc: `Base · recurring · variable · adhoc`
}, {
    id: `payout`,
    icon: `🏦`,
    title: `Payout / Bank`,
    desc: `Per-employee bank · IFSC · bulk edit`
}, {
    id: `decl`,
    icon: `📚`,
    title: `Declaration Window`,
    desc: `Monthly/yearly window · proof deadline`
}, {
    id: `bank`,
    icon: `🏦`,
    title: `Bank Integration`,
    desc: `HDFC · ICICI · NEFT advice file`
}, {
    id: `payslip`,
    icon: `🧾`,
    title: `Payslip Format`,
    desc: `Template gallery · default · custom builder`
}];

function Kt(e) {
    return e ? (0, R.jsx)(`span`, {
        style: {
            fontSize: 12.5
        },
        children: (0, R.jsx)(`b`, {
            children: e
        })
    }) : (0, R.jsx)(`span`, {
        style: {
            fontSize: 12.5,
            color: `var(--ink-muted)`
        },
        children: `—`
    })
}

function Z(e) {
    let t = Number(e);
    return String(t <= 1 ? 31 : t - 1)
}
var Q = [`Jan`, `Feb`, `Mar`, `Apr`, `May`, `Jun`, `Jul`, `Aug`, `Sep`, `Oct`, `Nov`, `Dec`];

function qt(e) {
    return [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][e]
}

function Jt(e, t) {
    let n = e ? ? 1;
    return [8, 9, 10].map(e => {
        let r = t && t < 31 ? t : qt(e);
        return {
            month: Q[e],
            period: `${n} ${Q[e]} – ${r} ${Q[e]}`
        }
    })
}

function Yt(e) {
    let t = e.payroll_manager ? ? {};
    return {
        is_active: !0,
        quick_payroll: !1,
        effective_date: j(t.effective_date),
        gross: t.structure_gross_dependent ? ? !1,
        pay_cycle_from: String(t.pay_cycle_start_date ? ? 1),
        pay_cycle_to: Z(t.pay_cycle_start_date ? ? 1),
        payroll_input_cycle_from: String(t.leave_attendance_start_date ? ? 1),
        payroll_input_cycle_to: Z(t.leave_attendance_start_date ? ? 1),
        payout_date: String(t.pay_date ? ? 1),
        cutoff_date: String(t.cutoff_date ? ? 31),
        show_decimal_places: t.show_decimal_places ? ? !1,
        wages_esi_on_overtime: t.wages_esi_on_overtime ? ? !1,
        enable_da: t.enable_da_component ? ? !1,
        include_weekly_off: t.include_weekly_off ? ? !0,
        include_holidays: t.include_holidays ? ? !0,
        fixed_paydays: t.fixed_pay_day ? ? !1,
        fixed_paydate: String(t.fixed_pay_day_date ? ? 31),
        show_tax_projection: t.show_employee_tax_projection ? ? !1,
        show_employee_tax_computation: t.show_employee_tax_computation ? ? !1,
        month: e.month_selected ? ? `4`,
        year: String(e.year_selected ? ? e.year_list ? .[1] ? ? new Date().getFullYear()),
        pay_off_day_work: t.pay_off_day_work ? ? !1,
        off_day_pay_taxable: t.off_day_pay_taxable ? ? !0,
        off_day_pay_esi: t.off_day_pay_esi ? ? !0,
        off_day_pay_components: t.off_day_pay_components ? ? []
    }
}

function $({
    onBack: e,
    statusNote: t,
    right: n,
    hideBack: r
}) {
    return (0, R.jsxs)(`div`, {
        style: {
            display: `flex`,
            alignItems: `center`,
            gap: 10,
            marginBottom: 12
        },
        children: [!r && (0, R.jsx)(`button`, {
            className: `btn bs bxs`,
            type: `button`,
            onClick: e,
            children: `← Settings`
        }), (0, R.jsx)(`div`, {
            style: {
                fontSize: 14,
                fontWeight: 800
            },
            children: `Payroll Settings`
        }), t && (0, R.jsx)(`span`, {
            style: {
                fontSize: 11,
                color: `var(--ink-muted)`
            },
            children: t
        }), (0, R.jsx)(`div`, {
            style: {
                marginLeft: `auto`,
                display: `flex`,
                gap: 8
            },
            children: n
        })]
    })
}

function Xt({
    data: e,
    onBack: t,
    hideBack: n,
    startInEdit: r
}) {
    let i = s().toast,
        a = me(),
        [o, c] = (0, L.useState)(!!r),
        l = (0, L.useMemo)(() => Yt(e), [e]),
        [u, d] = (0, L.useState)(l),
        f = e.payroll_manager ? ? {},
        p = !!(e.tax_projection_enabled || e.tax_computation_enabled),
        m = e.payroll_ran ? ? !1,
        h = (e, t) => d(n => ({ ...n,
            [e]: t
        })),
        g = `Payroll: ${f.is_active?`On`:`Off`}${f.effective_date?` · Effective ${j(f.effective_date)}`:``}`,
        _ = Jt(o ? Number(u.pay_cycle_from) : f.pay_cycle_start_date, o ? Number(u.pay_cycle_to) : f.pay_cycle_end_date);
    return (0, R.jsxs)(R.Fragment, {
        children: [(0, R.jsx)($, {
            onBack: t,
            statusNote: g,
            right: o ? (0, R.jsxs)(R.Fragment, {
                children: [(0, R.jsx)(`button`, {
                    className: `btn bs bsm`,
                    type: `button`,
                    onClick: () => {
                        d(l), c(!1)
                    },
                    disabled: a.isPending,
                    children: `Discard`
                }), (0, R.jsx)(`button`, {
                    className: `btn bp bsm`,
                    type: `button`,
                    onClick: () => {
                        let e = ge(u);
                        a.mutate(e, {
                            onSuccess: () => {
                                c(!1), i({
                                    variant: `success`,
                                    title: `Payroll settings saved`
                                })
                            },
                            onError: e => {
                                i({
                                    variant: `error`,
                                    title: `Couldn’t save settings`,
                                    description: e ? .message
                                })
                            }
                        })
                    },
                    disabled: a.isPending,
                    children: a.isPending ? `Saving…` : `Save`
                })]
            }) : (0, R.jsx)(`button`, {
                className: `btn bs bsm`,
                type: `button`,
                onClick: () => {
                    d(l), c(!0)
                },
                children: `✎ Edit`
            }),
            hideBack: n
        }), o && !m && (0, R.jsxs)(`div`, {
            className: `p2-card`,
            style: {
                marginBottom: 14,
                display: `flex`,
                flexWrap: `wrap`,
                gap: 24,
                alignItems: `center`
            },
            children: [!u.quick_payroll && (0, R.jsxs)(`div`, {
                children: [(0, R.jsx)(`div`, {
                    style: {
                        fontSize: 11,
                        fontWeight: 700,
                        color: `var(--ink-subtle)`,
                        textTransform: `uppercase`,
                        letterSpacing: `.06em`,
                        marginBottom: 6
                    },
                    children: `Salary structure based on`
                }), (0, R.jsxs)(`label`, {
                    style: {
                        marginRight: 14,
                        fontSize: 12.5,
                        cursor: `pointer`
                    },
                    children: [(0, R.jsx)(`input`, {
                        type: `radio`,
                        checked: u.gross,
                        onChange: () => h(`gross`, !0)
                    }), ` Gross`]
                }), (0, R.jsxs)(`label`, {
                    style: {
                        fontSize: 12.5,
                        cursor: `pointer`
                    },
                    children: [(0, R.jsx)(`input`, {
                        type: `radio`,
                        checked: !u.gross,
                        onChange: () => h(`gross`, !1)
                    }), ` CTC`]
                })]
            }), !u.quick_payroll && (0, R.jsxs)(`div`, {
                children: [(0, R.jsx)(`div`, {
                    style: {
                        fontSize: 11,
                        fontWeight: 700,
                        color: `var(--ink-subtle)`,
                        textTransform: `uppercase`,
                        letterSpacing: `.06em`,
                        marginBottom: 6
                    },
                    children: `Effective Date`
                }), (0, R.jsx)(`input`, {
                    className: `p2-cfg-input`,
                    type: `date`,
                    value: A(u.effective_date),
                    onChange: e => h(`effective_date`, j(e.target.value))
                })]
            }), u.quick_payroll && (0, R.jsxs)(R.Fragment, {
                children: [(0, R.jsxs)(`div`, {
                    children: [(0, R.jsx)(`div`, {
                        style: {
                            fontSize: 11,
                            fontWeight: 700,
                            color: `var(--ink-subtle)`,
                            textTransform: `uppercase`,
                            letterSpacing: `.06em`,
                            marginBottom: 6
                        },
                        children: `Month`
                    }), (0, R.jsx)(`select`, {
                        className: `p2-cfg-input`,
                        value: u.month,
                        onChange: e => h(`month`, e.target.value),
                        children: (e.month_list ? ? []).map(e => (0, R.jsx)(`option`, {
                            value: e.value,
                            children: e.label
                        }, e.value))
                    })]
                }), (0, R.jsxs)(`div`, {
                    children: [(0, R.jsx)(`div`, {
                        style: {
                            fontSize: 11,
                            fontWeight: 700,
                            color: `var(--ink-subtle)`,
                            textTransform: `uppercase`,
                            letterSpacing: `.06em`,
                            marginBottom: 6
                        },
                        children: `Year`
                    }), (0, R.jsx)(`select`, {
                        className: `p2-cfg-input`,
                        value: u.year,
                        onChange: e => h(`year`, e.target.value),
                        children: (e.year_list ? ? []).map(e => (0, R.jsx)(`option`, {
                            value: String(e),
                            children: e
                        }, e))
                    })]
                })]
            })]
        }), o && m && !u.quick_payroll && (0, R.jsx)(`div`, {
            className: `p2-card`,
            style: {
                marginBottom: 14,
                display: `flex`,
                flexWrap: `wrap`,
                gap: 24,
                alignItems: `center`
            },
            children: (0, R.jsxs)(`div`, {
                children: [(0, R.jsx)(`div`, {
                    style: {
                        fontSize: 11,
                        fontWeight: 700,
                        color: `var(--ink-subtle)`,
                        textTransform: `uppercase`,
                        letterSpacing: `.06em`,
                        marginBottom: 6
                    },
                    children: `Effective Date`
                }), (0, R.jsx)(`input`, {
                    className: `p2-cfg-input`,
                    type: `date`,
                    value: A(u.effective_date),
                    onChange: e => h(`effective_date`, j(e.target.value))
                }), (0, R.jsx)(`div`, {
                    style: {
                        fontSize: 11,
                        color: `var(--ink-muted)`,
                        marginTop: 6,
                        maxWidth: 420
                    },
                    children: `Payroll has already run under the current configuration. Changing this date starts a new effective-dated configuration from that date onward — earlier payroll runs are preserved.`
                })]
            })
        }), (0, R.jsxs)(`div`, {
            style: {
                display: `grid`,
                gridTemplateColumns: `1fr 1fr`,
                gap: 14
            },
            children: [(0, R.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, R.jsx)(`div`, {
                    className: `p2-card-title`,
                    children: `Pay Settings`
                }), (0, R.jsx)(S, {
                    label: `Pay Frequency`,
                    children: (0, R.jsx)(`span`, {
                        style: {
                            fontSize: 12.5
                        },
                        children: `Monthly`
                    })
                }), o && !u.quick_payroll ? (0, R.jsxs)(R.Fragment, {
                    children: [(0, R.jsx)(S, {
                        label: `Pay Cycle`,
                        children: (0, R.jsxs)(`span`, {
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                gap: 8,
                                fontSize: 12.5
                            },
                            children: [`From `, (0, R.jsx)(D, {
                                value: u.pay_cycle_from,
                                onChange: e => d(t => ({ ...t,
                                    pay_cycle_from: e,
                                    pay_cycle_to: Z(e)
                                }))
                            }), ` To `, (0, R.jsx)(`b`, {
                                style: {
                                    display: `inline-block`,
                                    minWidth: 22,
                                    textAlign: `center`
                                },
                                children: u.pay_cycle_to
                            })]
                        })
                    }), (0, R.jsx)(S, {
                        label: `Attendance & Leave Input Cycle`,
                        children: (0, R.jsxs)(`span`, {
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                gap: 8,
                                fontSize: 12.5
                            },
                            children: [`From `, (0, R.jsx)(D, {
                                value: u.payroll_input_cycle_from,
                                onChange: e => d(t => ({ ...t,
                                    payroll_input_cycle_from: e,
                                    payroll_input_cycle_to: Z(e)
                                }))
                            }), ` To `, (0, R.jsx)(`b`, {
                                style: {
                                    display: `inline-block`,
                                    minWidth: 22,
                                    textAlign: `center`
                                },
                                children: u.payroll_input_cycle_to
                            })]
                        })
                    }), (0, R.jsx)(S, {
                        label: `Payout Date`,
                        hint: `Day of the month`,
                        children: (0, R.jsx)(D, {
                            value: u.payout_date,
                            onChange: e => h(`payout_date`, e)
                        })
                    }), (0, R.jsxs)(`div`, {
                        className: `p2-set-row`,
                        style: {
                            borderBottom: 0
                        },
                        children: [(0, R.jsxs)(`div`, {
                            className: `p2-set-lbl`,
                            children: [`DOJ Cut-off for New Joiners`, (0, R.jsx)(`span`, {
                                className: `p2-set-hint`,
                                children: `Day of the month`
                            })]
                        }), (0, R.jsx)(D, {
                            value: u.cutoff_date,
                            onChange: e => h(`cutoff_date`, e)
                        })]
                    })]
                }) : (0, R.jsxs)(R.Fragment, {
                    children: [(0, R.jsx)(S, {
                        label: `Pay Cycle`,
                        children: (0, R.jsxs)(`span`, {
                            style: {
                                fontSize: 12.5
                            },
                            children: [`From `, (0, R.jsx)(`b`, {
                                children: f.pay_cycle_start_date ? ? 1
                            }), ` to `, (0, R.jsx)(`b`, {
                                children: f.pay_cycle_end_date ? ? 31
                            })]
                        })
                    }), (0, R.jsx)(S, {
                        label: `Attendance & Leave Input Cycle`,
                        children: (0, R.jsxs)(`span`, {
                            style: {
                                fontSize: 12.5
                            },
                            children: [`From `, (0, R.jsx)(`b`, {
                                children: f.leave_attendance_start_date ? ? 1
                            }), ` to `, (0, R.jsx)(`b`, {
                                children: f.leave_attendance_end_date ? ? 31
                            })]
                        })
                    }), (0, R.jsx)(S, {
                        label: `Payout Date`,
                        hint: `Day of the month`,
                        children: Kt(f.pay_date)
                    }), (0, R.jsxs)(`div`, {
                        className: `p2-set-row`,
                        style: {
                            borderBottom: 0
                        },
                        children: [(0, R.jsxs)(`div`, {
                            className: `p2-set-lbl`,
                            children: [`DOJ Cut-off for New Joiners`, (0, R.jsx)(`span`, {
                                className: `p2-set-hint`,
                                children: `Day of the month`
                            })]
                        }), Kt(f.cutoff_date)]
                    })]
                })]
            }), (0, R.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, R.jsx)(`div`, {
                    className: `p2-card-title`,
                    children: `Calculation Options`
                }), (0, R.jsx)(w, {
                    label: `Decimal value in payslip`,
                    hint: `Show paise on payslips`,
                    editing: o,
                    value: o ? u.show_decimal_places : !!f.show_decimal_places,
                    onChange: e => h(`show_decimal_places`, e)
                }), (0, R.jsx)(w, {
                    label: `Wage ESI for overtime`,
                    hint: `Include OT in ESI wage base`,
                    editing: o,
                    value: o ? u.wages_esi_on_overtime : !!f.wages_esi_on_overtime,
                    onChange: e => h(`wages_esi_on_overtime`, e)
                }), (0, R.jsx)(w, {
                    label: `Enable DA for payroll calculation`,
                    hint: `Dearness Allowance in CTC`,
                    editing: o,
                    value: o ? u.enable_da : !!f.enable_da_component,
                    onChange: e => h(`enable_da`, e)
                }), (0, R.jsxs)(`div`, {
                    style: {
                        marginTop: 14
                    },
                    children: [(0, R.jsx)(`div`, {
                        style: {
                            fontSize: 11,
                            fontWeight: 700,
                            color: `var(--ink-subtle)`,
                            textTransform: `uppercase`,
                            letterSpacing: `.06em`,
                            marginBottom: 6
                        },
                        children: `Example`
                    }), (0, R.jsx)(`div`, {
                        className: `p2-tbl`,
                        children: (0, R.jsxs)(`table`, {
                            children: [(0, R.jsx)(`thead`, {
                                children: (0, R.jsxs)(`tr`, {
                                    children: [(0, R.jsx)(`th`, {
                                        children: `Month`
                                    }), (0, R.jsx)(`th`, {
                                        children: `Pay Period`
                                    })]
                                })
                            }), (0, R.jsx)(`tbody`, {
                                children: _.map(e => (0, R.jsxs)(`tr`, {
                                    children: [(0, R.jsx)(`td`, {
                                        children: e.month
                                    }), (0, R.jsx)(`td`, {
                                        children: e.period
                                    })]
                                }, e.month))
                            })]
                        })
                    })]
                })]
            }), (0, R.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, R.jsx)(`div`, {
                    className: `p2-card-title`,
                    children: `Pay Days Calculation`
                }), (0, R.jsx)(w, {
                    label: `Include Weekly Offs`,
                    hint: `Count Sat/Sun as paid days`,
                    editing: o,
                    value: o ? u.include_weekly_off : !!f.include_weekly_off,
                    onChange: e => h(`include_weekly_off`, e)
                }), (0, R.jsx)(w, {
                    label: `Include Holidays`,
                    hint: `Count declared holidays as paid`,
                    editing: o,
                    value: o ? u.include_holidays : !!f.include_holidays,
                    onChange: e => h(`include_holidays`, e)
                }), o ? (0, R.jsxs)(`div`, {
                    className: `p2-set-row`,
                    style: {
                        borderBottom: 0
                    },
                    children: [(0, R.jsxs)(`div`, {
                        className: `p2-set-lbl`,
                        children: [`Fixed Paydays`, u.fixed_paydays && (0, R.jsx)(`span`, {
                            className: `p2-set-hint`,
                            children: `Day of month`
                        })]
                    }), (0, R.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            gap: 10
                        },
                        children: [u.fixed_paydays && (0, R.jsx)(D, {
                            value: u.fixed_paydate,
                            onChange: e => h(`fixed_paydate`, e)
                        }), (0, R.jsx)(T, {
                            on: u.fixed_paydays,
                            onChange: e => h(`fixed_paydays`, e)
                        })]
                    })]
                }) : (0, R.jsxs)(`div`, {
                    className: `p2-set-row`,
                    style: {
                        borderBottom: 0
                    },
                    children: [(0, R.jsxs)(`div`, {
                        className: `p2-set-lbl`,
                        children: [`Fixed Paydays`, (0, R.jsx)(`span`, {
                            className: `p2-set-hint`,
                            children: f.fixed_pay_day && f.fixed_pay_day_date ? `Day ${f.fixed_pay_day_date} of month` : `Always 30 days regardless of month`
                        })]
                    }), (0, R.jsx)(le, {
                        on: f.fixed_pay_day
                    })]
                })]
            }), (0, R.jsx)(Zt, {
                data: e,
                editing: o,
                form: u,
                set: h
            }), p && (0, R.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, R.jsx)(`div`, {
                    className: `p2-card-title`,
                    children: `Access Control`
                }), (0, R.jsx)(w, {
                    label: `Show tax projection to employees`,
                    editing: o,
                    disabled: !e.tax_projection_enabled,
                    value: o ? u.show_tax_projection : !!f.show_employee_tax_projection,
                    onChange: e => h(`show_tax_projection`, e),
                    noBorder: !!e.quick_payroll
                }), !e.quick_payroll && (0, R.jsx)(w, {
                    label: `Show tax computation to employees`,
                    editing: o,
                    disabled: !e.tax_computation_enabled,
                    value: o ? u.show_employee_tax_computation : !!f.show_employee_tax_computation,
                    onChange: e => h(`show_employee_tax_computation`, e),
                    noBorder: !0
                })]
            })]
        })]
    })
}

function Zt({
    data: e,
    editing: t,
    form: n,
    set: r
}) {
    let i = e.payroll_manager ? ? {},
        a = e.off_day_pay_component_choices ? ? [],
        o = t ? !!n.pay_off_day_work : !!i.pay_off_day_work,
        s = (t ? n.off_day_pay_components : i.off_day_pay_components) ? ? [],
        c = a.filter(e => s.includes(e.uu_id)).map(e => e.name),
        l = (e, t) => r(`off_day_pay_components`, t ? [...s, e] : s.filter(t => t !== e));
    return (0, R.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, R.jsx)(`div`, {
            className: `p2-card-title`,
            children: `Weekly-off & Holiday Work Pay`
        }), (0, R.jsx)(w, {
            label: `Pay off-day work`,
            hint: `Pay days worked on weekly offs / holidays, for rules set to Pay`,
            editing: t,
            value: o,
            onChange: e => r(`pay_off_day_work`, e),
            noBorder: !o
        }), o && (0, R.jsxs)(R.Fragment, {
            children: [(0, R.jsx)(w, {
                label: `Taxable`,
                hint: `Week-off / Holiday Work Pay counts towards TDS`,
                editing: t,
                value: t ? !!n.off_day_pay_taxable : !!i.off_day_pay_taxable,
                onChange: e => r(`off_day_pay_taxable`, e)
            }), (0, R.jsx)(w, {
                label: `ESI applicable`,
                hint: `Include in the ESI wage base`,
                editing: t,
                value: t ? !!n.off_day_pay_esi : !!i.off_day_pay_esi,
                onChange: e => r(`off_day_pay_esi`, e)
            }), (0, R.jsxs)(`div`, {
                className: `p2-set-row`,
                style: {
                    borderBottom: 0,
                    alignItems: `flex-start`
                },
                children: [(0, R.jsxs)(`div`, {
                    className: `p2-set-lbl`,
                    children: [`Day rate components`, (0, R.jsx)(`span`, {
                        className: `p2-set-hint`,
                        children: `Day rate = these components ÷ the month’s total days. None ticked = all regular earnings.`
                    })]
                }), t ? (0, R.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        flexDirection: `column`,
                        gap: 6
                    },
                    children: [a.length === 0 && (0, R.jsx)(`span`, {
                        style: {
                            fontSize: 12.5,
                            color: `var(--ink-muted)`
                        },
                        children: `No components`
                    }), a.map(e => (0, R.jsxs)(`label`, {
                        style: {
                            fontSize: 12.5,
                            cursor: `pointer`,
                            display: `flex`,
                            alignItems: `center`,
                            gap: 6
                        },
                        children: [(0, R.jsx)(`input`, {
                            type: `checkbox`,
                            checked: s.includes(e.uu_id),
                            onChange: t => l(e.uu_id, t.target.checked)
                        }), ` `, e.name]
                    }, e.uu_id))]
                }) : (0, R.jsx)(`span`, {
                    style: {
                        fontSize: 12.5,
                        textAlign: `right`
                    },
                    children: c.length ? c.join(`, `) : `All regular earnings`
                })]
            })]
        })]
    })
}

function Qt({
    onBack: e,
    hideBack: t,
    startInEdit: n
}) {
    let {
        data: r,
        isLoading: i,
        isError: a,
        refetch: o
    } = he();
    if (i) return (0, R.jsxs)(R.Fragment, {
        children: [(0, R.jsx)($, {
            onBack: e,
            hideBack: t
        }), (0, R.jsx)(k, {
            rows: 3
        })]
    });
    if (a || !r) return (0, R.jsxs)(R.Fragment, {
        children: [(0, R.jsx)($, {
            onBack: e,
            hideBack: t
        }), (0, R.jsx)(O, {
            onRetry: () => o()
        })]
    });
    let s = r.payroll_manager ? ? {};
    return (0, R.jsx)(Xt, {
        data: r,
        onBack: e,
        hideBack: t,
        startInEdit: n
    }, `pay-${s.uu_id??`none`}-${s.effective_date??``}`)
}

function $t() {
    let [e, t] = (0, L.useState)(`home`), n = () => t(`home`);
    return e === `pay` ? (0, R.jsx)(Qt, {
        onBack: n
    }) : e === `pfesi` ? (0, R.jsx)(Be, {
        onBack: n
    }) : e === `pt` ? (0, R.jsx)(it, {
        onBack: n
    }) : e === `lwf` ? (0, R.jsx)(bt, {
        onBack: n
    }) : e === `comp` ? (0, R.jsx)(re, {
        onBack: n
    }) : e === `payout` ? (0, R.jsx)(te, {
        onBack: n
    }) : e === `decl` ? (0, R.jsx)(pe, {
        onBack: n
    }) : e === `tds` ? (0, R.jsx)(ie, {
        onBack: n
    }) : e === `bank` ? (0, R.jsx)(ne, {
        onBack: n
    }) : e === `payslip` ? (0, R.jsx)(Wt, {
        onBack: n
    }) : (0, R.jsx)(`div`, {
        id: `p2-cfg-home`,
        style: {
            display: `grid`,
            gridTemplateColumns: `repeat(3,1fr)`,
            gap: 12
        },
        children: Gt.map(e => (0, R.jsxs)(`div`, {
            className: `p2-card`,
            style: {
                padding: 18
            },
            children: [(0, R.jsx)(`div`, {
                style: {
                    fontSize: 24,
                    marginBottom: 8
                },
                children: e.icon
            }), (0, R.jsx)(`div`, {
                style: {
                    fontSize: 13,
                    fontWeight: 700,
                    marginBottom: 4
                },
                children: e.title
            }), (0, R.jsx)(`div`, {
                style: {
                    fontSize: 11.5,
                    color: `var(--ink-muted)`,
                    marginBottom: 10
                },
                children: e.desc
            }), (0, R.jsx)(`button`, {
                className: `btn bs bsm`,
                type: `button`,
                onClick: () => t(e.id),
                children: `Configure`
            })]
        }, e.id))
    })
}
export {
    $t as n, Qt as t
};