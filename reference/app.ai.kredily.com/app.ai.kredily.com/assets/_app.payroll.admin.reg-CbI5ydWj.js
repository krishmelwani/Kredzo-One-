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
    t as r
} from "./react-dom-rMUovVdx.js";
import {
    p as i
} from "./useQuery-DNYBQ5CA.js";
import {
    n as a
} from "./Toast-3fL0CG5X.js";
import {
    _ as o,
    c as s,
    d as c,
    f as l,
    l as u,
    o as ee,
    u as d
} from "./ui-DNbO7hJK.js";
import {
    t as f
} from "./Modal-C3p2NS52.js";
import {
    Da as p,
    ga as m,
    vi as te
} from "./index-BxvwRR6o.js";
import {
    a as ne,
    c as re,
    i as ie,
    l as ae,
    n as oe,
    o as se,
    s as ce
} from "./use-pay-register-GNv_f7ds.js";
import {
    t as le
} from "./KaiRunActivityStrip-BX6tkCS4.js";
import {
    r as ue,
    t as de
} from "./use-kai-screen-follow-BdK69woI.js";
import {
    n as fe,
    t as pe
} from "./use-run-attendance-io-Bcs-sglL.js";
var h = e(t(), 1),
    me = e(r(), 1);

function g(e) {
    return `${e.first_name} ${e.last_name??``}`.trim()
}

function _(e) {
    if (e == null) return `—`;
    if (typeof e == `object`) {
        let t = e;
        return `value` in t ? _(t.value) : `—`
    }
    let t = String(e);
    return t === `` ? `—` : t
}

function v(e, t) {
    if (t === `Gross`) return _(e.gross);
    if (t === `LOP`) return _(e.lop);
    if (t === `Net Pay`) return _(e.net_pay);
    if (t === `Payroll Status`) return e.payroll_status ? ? `—`;
    if (t === `Total Working Days / Days Worked`) return _(e.working_days);
    if (t === `Payout Status`) return e.payout_status ? ? `—`;
    if (t === `ID`) return e.employee_number;
    if (t === `Employee Name`) return g(e) || `—`;
    let n = e.static_cols ? .[t];
    if (n != null) return _(n);
    let r = e.earnings ? .find(e => e.name === t);
    if (r) return _(r.value);
    let i = e.deductions ? .find(e => e.name === t);
    return i ? _(i.value) : `—`
}

function y(e) {
    return e === `earnings` || e === `deductions` ? e : null
}

function b(e) {
    return e.pinned === `right` && e.type === `static`
}

function he(e) {
    return b(e) ? e.key === `LOP` ? `lop` : e.key === `Net Pay` ? `netpay` : e.key === `Payroll Status` ? `status` : null : null
}

function x(e, t) {
    let n = [];
    for (let r of e) {
        let e = r[t] ? ? [];
        e.length > n.length && (n = e)
    }
    return n.map(e => e.name)
}

function ge(e, t) {
    let n = {
            earnings: x(t, `earnings`),
            deductions: x(t, `deductions`)
        },
        r = {
            earnings: new Set(n.earnings).size !== n.earnings.length,
            deductions: new Set(n.deductions).size !== n.deductions.length
        },
        i = [],
        a = new Set;
    for (let t of e) {
        let o = y(t.type);
        if (!o || !n[o].includes(t.key)) {
            i.push(t);
            continue
        }
        if (!r[o]) {
            i.push({ ...t,
                name: t.key,
                occ: 0
            });
            continue
        }
        if (a.has(o)) continue;
        a.add(o);
        let s = new Map;
        for (let t of e) t.type === o && !s.has(t.key) && s.set(t.key, t);
        let c = new Map;
        for (let e of n[o]) {
            let t = s.get(e);
            if (!t) continue;
            let n = c.get(e) ? ? 0;
            c.set(e, n + 1), i.push({ ...t,
                name: e,
                occ: n
            })
        }
    }
    let o = new Set(i.filter(b).map(e => e.key));
    return i.map(e => {
        if (b(e)) return e;
        let t = e.key;
        if (o.has(t)) {
            let n = `${e.key}__${e.type}${e.occ??0}`;
            t = n;
            for (let e = 1; o.has(t); e += 1) t = `${n}_${e}`
        }
        return o.add(t), t === e.key ? e : e.name != null || y(e.type) ? { ...e,
            key: t
        } : { ...e,
            key: t,
            name: e.key
        }
    })
}

function S(e, t) {
    let n = y(t.type);
    if (n && t.occ != null) {
        let r = t.name ? ? t.key,
            i = 0;
        for (let a of e[n] ? ? [])
            if (a.name === r) {
                if (i === t.occ) return _(a.value);
                i += 1
            }
        return `—`
    }
    return v(e, t.name ? ? t.key)
}

function C(e, t, n) {
    if (e < 400 || e >= 500) return n;
    let r = t ? .error ? .message;
    if (typeof r != `string`) return n;
    let i = r.trim();
    return !i || i.length > 300 || i.includes(`<`) ? n : i
}

function _e(e, t) {
    if (e.length === 1) return t ? `Payroll was not run for ${e[0]} — their previous month's payroll is not completed. Please complete it first. It has been run for the rest.` : `Payroll was not run for ${e[0]} — their previous month's payroll is not completed. Please complete it first.`;
    let n = e.join(`, `);
    return t ? `Payroll was not run for these employees because their previous month's payroll is not completed: ${n}. It has been run for the rest.` : `Payroll was not run for any selected employee — their previous month's payroll is not completed: ${n}. Run the earlier month first.`
}
var ve = `Payroll was approved, but this month's loan EMIs were not marked as paid. Contact support to settle them before next month's payroll.`;

function ye(e) {
    let t = Array.isArray(e ? .pass_fail_data ? .failed) ? e.pass_fail_data.failed : [],
        n = Array.isArray(e ? .pass_fail_data ? .passed) ? e.pass_fail_data.passed : [],
        r = [];
    t.length && r.push(_e(t, n.length));
    let i = e ? .loan_emi_settlement_failed === !0;
    if (i) {
        let t = e ? .loan_emi_settlement_message,
            n = typeof t == `string` && t.trim() && t.length <= 300 && !/[<>]/.test(t);
        r.push(n ? t.trim() : ve)
    }
    return r.length ? {
        title: t.length && i ? `Payroll run: check the details` : t.length ? `Previous month payroll pending` : `Loan EMIs not marked paid`,
        message: r.join(` `)
    } : null
}
var be = new Set([`na`, `n/a`, `n.a`, `n.a.`, `null`, `none`, `nil`, `undefined`, `-`, `--`, `—`, `–`]);

function w(e) {
    if (e == null) return !0;
    let t = String(e).trim().toLowerCase();
    return t === `` || be.has(t) ? !0 : /^0+$/.test(t)
}

function xe(e, t) {
    let n = w(e),
        r = w(t);
    if (n && r) return 0;
    if (n) return -1;
    if (r) return 1;
    let i = String(e).trim(),
        a = String(t).trim(),
        o = /^\d+$/.test(i),
        s = /^\d+$/.test(a);
    if (o && s) {
        let e = i.replace(/^0+/, ``),
            t = a.replace(/^0+/, ``);
        return e.length === t.length ? e === t ? i < a ? -1 : +(i > a) : e < t ? -1 : 1 : e.length - t.length
    }
    return o === s ? i.localeCompare(a, void 0, {
        numeric: !0,
        sensitivity: `base`
    }) : o ? -1 : 1
}

function Se(e) {
    return e.generated_payslip ? `Generated` : e.payroll_status === `Completed` ? `Pending` : null
}
var T = n(),
    Ce = [`Jan`, `Feb`, `Mar`, `Apr`, `May`, `Jun`, `Jul`, `Aug`, `Sep`, `Oct`, `Nov`, `Dec`];

function E() {
    return document.cookie.split(`;`).find(e => e.trim().startsWith(`csrftoken=`)) ? .split(`=`)[1] ? ? ``
}

function we(e) {
    return e.split(` `).map(e => e[0]).join(``).toUpperCase().slice(0, 2)
}
var D = {
    Pending: {
        bg: `rgba(224,138,0,.12)`,
        color: `var(--warning)`
    },
    "On Hold": {
        bg: `rgba(0,0,0,.07)`,
        color: `var(--ink-muted)`
    },
    Processing: {
        bg: `rgba(91,91,255,.12)`,
        color: `var(--accent)`
    },
    Completed: {
        bg: `rgba(22,163,74,.12)`,
        color: `var(--success)`
    },
    "Generating Payslip": {
        bg: `rgba(91,91,255,.12)`,
        color: `var(--accent)`
    },
    "Pending Calculation": {
        bg: `rgba(224,138,0,.12)`,
        color: `var(--warning)`
    },
    Calculating: {
        bg: `rgba(91,91,255,.12)`,
        color: `var(--accent)`
    }
};

function Te({
    status: e,
    spinning: t,
    label: n
}) {
    let r = D[e ? ? ``] ? ? {
        bg: `rgba(0,0,0,.06)`,
        color: `var(--ink-muted)`
    };
    return (0, T.jsxs)(`span`, {
        style: {
            display: `inline-flex`,
            alignItems: `center`,
            gap: 4,
            padding: `3px 8px`,
            borderRadius: 20,
            fontSize: 11,
            fontWeight: 700,
            background: r.bg,
            color: r.color,
            whiteSpace: `nowrap`
        },
        children: [t && (0, T.jsx)(`span`, {
            style: {
                width: 8,
                height: 8,
                border: `2px solid currentColor`,
                borderTopColor: `transparent`,
                borderRadius: `50%`,
                display: `inline-block`,
                animation: `reg-spin .7s linear infinite`
            }
        }), n ? ? e ? ? `—`]
    })
}

function Ee({
    title: e,
    message: t,
    checkLabel: n,
    onConfirm: r,
    onCancel: i
}) {
    let [a, o] = (0, h.useState)(!1), [s, c] = (0, h.useState)(!1);

    function l() {
        if (n && !a) {
            c(!0);
            return
        }
        r()
    }
    return (0, T.jsxs)(f, {
        open: !0,
        onOpenChange: e => {
            e || i()
        },
        icon: `✓`,
        title: e,
        footer: (0, T.jsxs)(T.Fragment, {
            children: [(0, T.jsx)(`button`, {
                className: `btn bs`,
                type: `button`,
                onClick: i,
                children: `No`
            }), (0, T.jsx)(`button`, {
                className: `btn bp`,
                type: `button`,
                onClick: l,
                children: `Yes`
            })]
        }),
        children: [(0, T.jsx)(`div`, {
            style: {
                fontSize: 13.5,
                color: `var(--ink-muted)`,
                marginBottom: 20,
                lineHeight: 1.6
            },
            children: t
        }), n && (0, T.jsxs)(`div`, {
            style: {
                marginBottom: 16
            },
            children: [(0, T.jsxs)(`label`, {
                style: {
                    display: `flex`,
                    alignItems: `flex-start`,
                    gap: 10,
                    cursor: `pointer`,
                    fontSize: 13.5
                },
                children: [(0, T.jsx)(`input`, {
                    type: `checkbox`,
                    checked: a,
                    onChange: e => {
                        o(e.target.checked), c(!1)
                    },
                    style: {
                        marginTop: 2,
                        width: 16,
                        height: 16,
                        flexShrink: 0
                    }
                }), (0, T.jsx)(`span`, {
                    children: n
                })]
            }), s && (0, T.jsx)(`div`, {
                style: {
                    fontSize: 12,
                    color: `var(--danger)`,
                    marginTop: 5
                },
                children: `This field is required.`
            })]
        })]
    })
}

function De({
    title: e,
    message: t,
    onClose: n
}) {
    return (0, T.jsx)(f, {
        open: !0,
        onOpenChange: e => {
            e || n()
        },
        icon: `ℹ`,
        title: e,
        footer: (0, T.jsx)(`button`, {
            className: `btn bp`,
            type: `button`,
            onClick: n,
            children: `OK`
        }),
        children: (0, T.jsx)(`div`, {
            style: {
                fontSize: 13.5,
                color: `var(--ink-muted)`,
                marginBottom: 20,
                lineHeight: 1.6
            },
            children: t
        })
    })
}
var Oe = e => e.payroll_status === `Completed` || e.payroll_status === `Pending`;

function ke({
    rows: e,
    initialIndex: t,
    month: n,
    year: r,
    onClose: i
}) {
    let [a, o] = (0, h.useState)(t), [s, c] = (0, h.useState)(null), [l, u] = (0, h.useState)(!1), [ee, d] = (0, h.useState)(null), f = e[a], p = f ? g(f) : ``, te = n ? Ce[n - 1] : ``;
    return (0, h.useEffect)(() => {
        if (!f) return;
        u(!0), d(null);
        let e = null,
            t = f.generated_payslip ? `/kapi/v1/payroll/core/payslip/${f.employee_uu}/${n}/${r}/download/` : `/kapi/v1/payroll/core/payslip/${f.employee_uu}/${n}/${r}/preview/`;
        return fetch(t, {
            credentials: `include`
        }).then(async e => {
            if (e.ok) return e.blob();
            let t = await e.json().catch(() => null);
            throw Error(t ? .error ? .message ? ? `Could not load the payslip preview.`)
        }).then(t => {
            e = URL.createObjectURL(t), c(e)
        }).catch(e => {
            c(null), d(e ? .message || `Could not load the payslip preview.`)
        }).finally(() => u(!1)), () => {
            e && URL.revokeObjectURL(e)
        }
    }, [a]), (0, me.createPortal)((0, T.jsxs)(`div`, {
        style: {
            position: `fixed`,
            inset: 0,
            zIndex: 5e3
        },
        children: [(0, T.jsxs)(`div`, {
            style: {
                position: `fixed`,
                top: 0,
                left: 0,
                right: 0,
                zIndex: 5001,
                display: `flex`,
                alignItems: `center`,
                justifyContent: `center`,
                gap: 16,
                padding: `10px 20px`,
                background: `rgba(15,18,30,.85)`,
                backdropFilter: `blur(8px)`
            },
            children: [(0, T.jsx)(`button`, {
                className: `btn bs bxs`,
                type: `button`,
                onClick: () => {
                    c(null), o(e => Math.max(0, e - 1))
                },
                disabled: a === 0,
                children: `‹ Prev`
            }), (0, T.jsxs)(`span`, {
                style: {
                    color: `#fff`,
                    fontWeight: 700,
                    fontSize: 14
                },
                children: [p, ` · `, te, ` `, r, (0, T.jsxs)(`span`, {
                    style: {
                        fontSize: 12,
                        color: `rgba(255,255,255,.6)`,
                        marginLeft: 8
                    },
                    children: [a + 1, ` / `, e.length]
                })]
            }), (0, T.jsx)(`button`, {
                className: `btn bs bxs`,
                type: `button`,
                onClick: () => {
                    c(null), o(t => Math.min(e.length - 1, t + 1))
                },
                disabled: a === e.length - 1,
                children: `Next ›`
            })]
        }), (0, T.jsx)(`div`, {
            style: {
                paddingTop: 52,
                height: `100%`,
                boxSizing: `border-box`
            },
            children: ee ? (0, T.jsx)(`div`, {
                style: {
                    position: `fixed`,
                    inset: 0,
                    zIndex: 1e3,
                    display: `flex`,
                    alignItems: `center`,
                    justifyContent: `center`,
                    background: `rgba(0,0,0,.45)`
                },
                children: (0, T.jsxs)(`div`, {
                    style: {
                        background: `#fff`,
                        borderRadius: 16,
                        padding: `24px 28px`,
                        maxWidth: 420,
                        textAlign: `center`,
                        boxShadow: `0 32px 80px rgba(0,0,0,.25)`
                    },
                    children: [(0, T.jsx)(`div`, {
                        style: {
                            fontSize: 14,
                            lineHeight: 1.6,
                            marginBottom: 16
                        },
                        children: ee
                    }), (0, T.jsx)(`button`, {
                        className: `btn bp`,
                        type: `button`,
                        onClick: i,
                        children: `OK`
                    })]
                })
            }) : (0, T.jsx)(m, {
                url: s,
                loading: l,
                fileName: `Payslip-${p.replace(` `,`-`)}-${te}-${r}.pdf`,
                onClose: i
            })
        })]
    }), document.body)
}

function O({
    w: e = `80%`,
    h: t = 10
}) {
    return (0, T.jsx)(`div`, {
        className: `p2-shim`,
        style: {
            width: e,
            height: t,
            borderRadius: 6
        }
    })
}
var Ae = `__lop_actions`,
    je = `__payslip`;

function Me({
    edit: e
}) {
    return e ? e.editing ? (0, T.jsxs)(`span`, {
        style: {
            display: `inline-flex`,
            gap: 4
        },
        children: [(0, T.jsx)(`button`, {
            className: `btn bp bxs`,
            type: `button`,
            title: `Save`,
            "aria-label": `Save`,
            style: {
                fontSize: 11,
                padding: `2px 7px`
            },
            disabled: e.saving,
            onClick: e.save,
            children: `✓`
        }), (0, T.jsx)(`button`, {
            className: `btn bs bxs`,
            type: `button`,
            title: `Cancel`,
            "aria-label": `Cancel`,
            style: {
                fontSize: 11,
                padding: `2px 7px`
            },
            disabled: e.saving,
            onClick: e.cancel,
            children: `✕`
        })]
    }) : (0, T.jsx)(`button`, {
        className: `btn bs bxs`,
        type: `button`,
        title: `Edit LOP`,
        "aria-label": `Edit LOP`,
        style: {
            fontSize: 10,
            padding: `2px 6px`
        },
        disabled: e.anyEditing,
        onClick: e.start,
        children: `✎`
    }) : null
}

function Ne({
    labels: e
}) {
    let [t, n] = (0, h.useState)(!1);
    if (!e.length) return (0, T.jsx)(`span`, {
        style: {
            color: `var(--ink-subtle)`
        },
        children: `—`
    });
    let r = e[0],
        i = e.slice(1);
    return (0, T.jsxs)(`div`, {
        style: {
            display: `flex`,
            alignItems: `center`,
            gap: 4,
            minWidth: 0
        },
        onClick: e => e.stopPropagation(),
        children: [(0, T.jsx)(`span`, {
            className: `chip ca`,
            style: {
                fontSize: 10,
                whiteSpace: `nowrap`,
                overflow: `hidden`,
                textOverflow: `ellipsis`,
                maxWidth: `100%`
            },
            title: r,
            children: r
        }), i.length > 0 && (0, T.jsxs)(c, {
            open: t,
            onOpenChange: n,
            children: [(0, T.jsx)(l, {
                asChild: !0,
                children: (0, T.jsxs)(`button`, {
                    type: `button`,
                    className: `chip ci`,
                    style: {
                        fontSize: 10,
                        fontWeight: 700,
                        padding: `1px 6px`,
                        cursor: `pointer`,
                        flexShrink: 0,
                        border: `none`
                    },
                    onMouseEnter: () => n(!0),
                    onMouseLeave: () => n(!1),
                    children: [`+`, i.length]
                })
            }), (0, T.jsx)(d, {
                children: (0, T.jsxs)(u, {
                    side: `top`,
                    align: `start`,
                    sideOffset: 4,
                    onMouseEnter: () => n(!0),
                    onMouseLeave: () => n(!1),
                    style: {
                        zIndex: 99999,
                        background: `rgba(255,255,255,.99)`,
                        backdropFilter: `blur(14px)`,
                        border: `1px solid rgba(15,18,30,.12)`,
                        borderRadius: 10,
                        boxShadow: `0 14px 36px rgba(0,0,0,.20)`,
                        padding: 8,
                        display: `flex`,
                        flexDirection: `column`,
                        gap: 5,
                        maxWidth: 240
                    },
                    children: [e.map(e => (0, T.jsx)(`span`, {
                        className: `chip ca`,
                        style: {
                            fontSize: 10.5,
                            whiteSpace: `nowrap`
                        },
                        children: e
                    }, e)), (0, T.jsx)(s, {
                        style: {
                            fill: `rgba(255,255,255,.99)`
                        }
                    })]
                })
            })]
        })]
    })
}

function Pe(e) {
    let t = e.filter(e => e.type !== `hidden` && e.pinned !== `left` && e.pinned !== `right`),
        n = new Map,
        r = [];
    for (let e of t) {
        let t = e.group ? ? `__none__`;
        n.has(t) || (n.set(t, {
            group: e.group ? ? null,
            bg: e.bg,
            edge: e.edge,
            cols: []
        }), r.push(t)), n.get(t).cols.push(e)
    }
    return r.map(e => n.get(e))
}
var k = {
    "New Joinees": `new_joinee`,
    "Exited Employees": `exited_employee`,
    Resigned: `resigned_employee`,
    "Probation Confirmed": `probation_confirmed`,
    "Probation Overdue": `probation_overdue`,
    "Change in Salary Structure": `salary_structure_changed`,
    "Change in CTC": `ctc_changed`,
    "Missing PAN": `kyc_incomplete`,
    "Net Pay Change >10%": `netpay_difference_greater_than_10`,
    "Bank Account Change": `bank_account_changed`,
    "Incomplete Profile": `profile_incomplete`
};

function A() {
    let e = p.useSearch(),
        t = e.month,
        n = e.year;
    de(`register`, {
        month: t,
        year: n
    });
    let r = i(),
        {
            toast: s
        } = a(),
        [c, l] = (0, h.useState)(``),
        [u, d] = (0, h.useState)(null),
        [f, m] = (0, h.useState)(!1),
        _ = (0, h.useRef)(null),
        y = (0, h.useRef)(null),
        [b, x] = (0, h.useState)(new Set),
        [_e, ve] = (0, h.useState)({}),
        [be, w] = (0, h.useState)(new Set),
        [Ce, D] = (0, h.useState)(!1),
        [A, j] = (0, h.useState)(!1),
        [M, N] = (0, h.useState)(new Set),
        [P, F] = (0, h.useState)(new Set),
        I = (0, h.useRef)(null),
        [L, R] = (0, h.useState)(!1),
        z = (0, h.useRef)(null);

    function Fe() {
        z.current && clearTimeout(z.current), z.current = setTimeout(() => {
            z.current = null, N(new Set)
        }, 18e4)
    }(0, h.useEffect)(() => () => {
        z.current && clearTimeout(z.current)
    }, []);
    let [B, V] = (0, h.useState)(null), [H, U] = (0, h.useState)(null), [Ie, Le] = (0, h.useState)(null);
    (0, h.useEffect)(() => {
        function e(e) {
            let t = e.target,
                n = _.current ? .contains(t),
                r = y.current ? .contains(t);
            !n && !r && m(!1)
        }
        return document.addEventListener(`mousedown`, e), () => document.removeEventListener(`mousedown`, e)
    }, []);
    let {
        data: W,
        isLoading: Re,
        dataUpdatedAt: ze
    } = re(t, n), {
        data: Be,
        dataUpdatedAt: Ve
    } = ae(t, n, L), G = (0, h.useMemo)(() => ge(W ? .columns ? ? [], W ? .rows ? ? []), [W ? .columns, W ? .rows]), K = G.filter(e => e.pinned === `left` && e.type !== `hidden`), q = G.filter(e => e.pinned === `right`), J = (0, h.useMemo)(() => Pe(G), [G]);

    function Y(e) {
        let t = [`ID`, `id`, `LOP`, `lop`, `Net Pay`, `Payroll Status`].includes(e.key) ? 140 : 200;
        return Math.max(e.w ? ? t, t)
    }
    let He = ce(Ve, ze),
        X = (0, h.useMemo)(() => (W ? .rows ? ? []).map(e => {
            let t = He ? Be ? .statuses ? .[e.employee_uu] : void 0;
            return t === `Pending Calculation` && M.has(e.employee_uu) ? { ...e,
                payroll_status: `Calculating`
            } : t ? { ...e,
                payroll_status: t
            } : M.has(e.employee_uu) ? { ...e,
                payroll_status: `Calculating`
            } : e
        }), [W ? .rows, Be, He, M]);
    (0, h.useEffect)(() => {
        ve({})
    }, [W ? .rows]), (0, h.useEffect)(() => {
        let e = [`Processing`, `Generating Payslip`, `Calculating`],
            i = X.some(t => e.includes(t.payroll_status ? ? ``)),
            a = P.size > 0 && X.some(e => P.has(e.employee_uu) && e.payroll_status !== `Completed`);
        i || a ? L || R(!0) : L && (R(!1), M.size && N(new Set), P.size && F(new Set), I.current && = (clearTimeout(I.current), null), r.invalidateQueries({
            queryKey: [`payroll`, `pay-register`, t, n]
        }))
    }, [X, M, P, L, t, n]), (0, h.useEffect)(() => () => {
        I.current && clearTimeout(I.current)
    }, []);
    let Ue = {
            "Pending Calculation": 0,
            Pending: 1,
            Completed: 2,
            "Generating Payslip": 3
        },
        We = (0, h.useMemo)(() => {
            let e = X;
            if (c) {
                let t = c.toLowerCase();
                e = e.filter(e => g(e).toLowerCase().includes(t) || e.employee_number.toLowerCase().includes(t))
            }
            if (u) {
                let t = k[u];
                t && (e = e.filter(e => e.filters ? .[t]))
            }
            return [...e].sort((e, t) => (Ue[e.payroll_status ? ? ``] ? ? 99) - (Ue[t.payroll_status ? ? ``] ? ? 99))
        }, [X, c, u]),
        Ge = `${t??``}/${n??``}`,
        [Ke, qe] = (0, h.useState)(null),
        Je = (0, h.useCallback)(e => qe({
            cycle: Ge,
            rows: e
        }), [Ge]),
        Z = ne(Ke, Ge, We),
        Q = Z.filter(e => b.has(e.employee_uu)),
        $ = ie(Z),
        Ye = se(Z, b).length,
        Xe = Q.reduce((e, t) => e + parseFloat(String(t.net_pay ? ? 0).replace(/,/g, ``) || `0`), 0);
    async function Ze(e) {
        D(!0);
        try {
            let r = await fetch(`/kapi/v1/payroll/run/pay-register/${t}/${n}/calculate/`, {
                method: `PUT`,
                credentials: `include`,
                headers: {
                    "Content-Type": `application/json`,
                    "X-CSRFToken": E()
                },
                body: JSON.stringify({
                    uuid: e
                })
            });
            if (!r.ok) {
                let e = await r.json().catch(() => null);
                U({
                    title: `Error`,
                    message: C(r.status, e, `Calculate failed. Please try again.`)
                });
                return
            }
            N(new Set(e)), Fe(), R(!0)
        } catch {
            U({
                title: `Error`,
                message: `Network error. Please try again.`
            })
        } finally {
            D(!1)
        }
    }

    function Qe() {
        if (!Q.length) {
            U({
                title: `Info`,
                message: `Please select at least one employee.`
            });
            return
        }
        let e = oe(Q);
        if (!e.length) {
            U({
                title: `Info`,
                message: `None of the selected employees can be calculated. Select employees with a "Pending Calculation" or "Error" status.`
            });
            return
        }
        let t = e.map(e => e.employee_uu);
        V({
            title: `Calculate Confirmation`,
            message: `Please confirm that you have changed the Payroll data and want to calculate payroll for ${t.length} eligible employee(s) before continuing.`,
            onConfirm: () => {
                V(null), Ze(t)
            }
        })
    }
    let [$e, et] = (0, h.useState)(!1), [tt, nt] = (0, h.useState)(!1), [rt, it] = (0, h.useState)(!1), [at, ot] = (0, h.useState)(!1);
    async function st() {
        let e = Q.filter(e => e.payroll_status === `Completed`).map(e => e.employee_uu);
        et(!0);
        try {
            let i = await fetch(`/kapi/v1/payroll/run/pay-register/${t}/${n}/revert/`, {
                method: `DELETE`,
                credentials: `include`,
                headers: {
                    "Content-Type": `application/json`,
                    "X-CSRFToken": E()
                },
                body: JSON.stringify({
                    uuid: e
                })
            });
            if (!i.ok) {
                let e = await i.json().catch(() => null);
                U({
                    title: `Error`,
                    message: C(i.status, e, `Revert failed. Please try again.`)
                });
                return
            }
            r.invalidateQueries({
                queryKey: [`payroll`, `pay-register`, t, n]
            })
        } catch {
            U({
                title: `Error`,
                message: `Network error. Please try again.`
            })
        } finally {
            et(!1)
        }
    }
    async function ct(e) {
        nt(!0);
        try {
            let i = await fetch(`/kapi/v1/payroll/run/pay-register/${t}/${n}/generate-payslips/`, {
                method: `POST`,
                credentials: `include`,
                headers: {
                    "Content-Type": `application/json`,
                    "X-CSRFToken": E()
                },
                body: JSON.stringify({
                    uuid: e
                })
            });
            if (!i.ok) {
                let e = await i.json().catch(() => null);
                U({
                    title: `Error`,
                    message: C(i.status, e, `Payslip generation failed. Please try again.`)
                });
                return
            }
            let a = (await i.json().catch(() => ({}))) ? .data ? ? {},
                o = typeof a.released == `number` ? a.released : (a.pass_fail_data ? .passed ? ? []).length,
                c = typeof a.notify_failed == `number` ? a.notify_failed : 0,
                l = a.pass_fail_data ? .failed ? ? [];
            o > 0 ? s({
                variant: `success`,
                title: `${o} payslip${o===1?``:`s`} released.${c<o?` Employees are being notified by email.`:``}`
            }) : l.length || s({
                variant: `info`,
                title: `No payslips were released.`
            }), o > 0 && c > 0 && s({
                variant: `warning`,
                title: `${c} employee${c===1?``:`s`} will not get the email — they can still open their payslip.`,
                duration: 8e3
            }), l.length && U({
                title: `Some payslips were not released`,
                message: `Payroll is still pending for: ${l.join(`, `)}.`
            }), r.invalidateQueries({
                queryKey: [`payroll`, `pay-register`, t, n]
            })
        } catch {
            U({
                title: `Error`,
                message: `Network error. Please try again.`
            })
        } finally {
            nt(!1)
        }
    }

    function lt() {
        let e = e => e.payroll_status === `Completed` && !e.generated_payslip,
            t = Q.length ? Q.filter(e).map(e => e.employee_uu) : Z.filter(e).map(e => e.employee_uu);
        if (!t.length) {
            U({
                title: `Info`,
                message: `No employees with completed payroll and pending payslip generation found.`
            });
            return
        }
        V({
            title: `Generate Payslips`,
            message: `Generate payslips for ${t.length} employee(s)?`,
            onConfirm: () => {
                V(null), ct(t)
            }
        })
    }
    async function ut(e) {
        it(!0);
        try {
            let r = await fetch(`/kapi/v1/payroll/run/pay-register/${t}/${n}/bulk-download/`, {
                    method: `POST`,
                    credentials: `include`,
                    headers: {
                        "Content-Type": `application/json`,
                        "X-CSRFToken": E()
                    },
                    body: JSON.stringify({
                        uuid: e
                    })
                }),
                i = await r.json().catch(() => ({}));
            if (!r.ok) {
                U({
                    title: `Cannot Download`,
                    message: i ? .error ? .message ? ? `Bulk download failed. Please try again.`
                });
                return
            }
            U({
                title: `Download Started`,
                message: i ? .data ? .message ? ? `Bulk payslip download started. You can access the zip from the File Manager once ready.`
            })
        } catch {
            U({
                title: `Error`,
                message: `Network error. Please try again.`
            })
        } finally {
            it(!1)
        }
    }
    async function dt(e = !1) {
        ot(!0);
        try {
            let r = await fetch(`/kapi/v1/payroll/run/pay-register/${t}/${n}/export/`, {
                    method: `POST`,
                    credentials: `include`,
                    headers: {
                        "Content-Type": `application/json`,
                        "X-CSRFToken": E()
                    },
                    body: JSON.stringify(e ? {
                        emp_uuid_list: Array.from(b),
                        split_by_location: !0
                    } : {
                        emp_uuid_list: Array.from(b)
                    })
                }),
                i = await r.json().catch(() => ({}));
            if (!r.ok) {
                U({
                    title: `Cannot Export`,
                    message: i ? .error ? .message ? ? `Export failed. Please try again.`
                });
                return
            }
            U({
                title: `Export Started`,
                message: i ? .data ? .message ? ? `Pay register export started. You can access the file from the File Manager once ready.`
            })
        } catch {
            U({
                title: `Error`,
                message: `Network error. Please try again.`
            })
        } finally {
            ot(!1)
        }
    }

    function ft() {
        let e = e => !!e.generated_payslip,
            t = Q.length ? Q : Z;
        if (!Q.length) {
            U({
                title: `Info`,
                message: `Select at least one employee to download payslips.`
            });
            return
        }
        let n = t.filter(e),
            r = t.filter(t => !e(t));
        if (!n.length) {
            U({
                title: `No Payslips`,
                message: `None of the selected employees have a generated payslip. Generate payslips before downloading.`
            });
            return
        }
        if (r.length) {
            U({
                title: `Cannot Download`,
                message: `Payslip not generated for: ${r.map(e=>`${e.first_name} ${e.last_name??``}`.trim()).join(`, `)}. Generate payslips before downloading.`
            });
            return
        }
        let i = n.map(e => e.employee_uu);
        V({
            title: `Bulk Download Payslips`,
            message: `Download payslips for ${i.length} employee(s) as a zip? The file will be available in the File Manager.`,
            onConfirm: () => {
                V(null), ut(i)
            }
        })
    }

    function pt() {
        if (!Q.filter(e => e.payroll_status === `Completed`).map(e => e.employee_uu).length) {
            U({
                title: `Info`,
                message: `Please select at least one employee with Completed status to revert.`
            });
            return
        }
        V({
            title: `Revert Payroll Confirmation`,
            message: `This action will cancel the payroll run activity of this month including any payslips that have been generated. Are you sure you want to revert payroll?`,
            onConfirm: () => {
                V(null), st()
            }
        })
    }
    async function mt() {
        let e = se(Z, b);
        j(!0);
        try {
            let i = await fetch(`/kapi/v1/payroll/run/pay-register/${t}/${n}/run/`, {
                method: `POST`,
                credentials: `include`,
                headers: {
                    "Content-Type": `application/json`,
                    "X-CSRFToken": E()
                },
                body: JSON.stringify({
                    uuid: e
                })
            });
            if (!i.ok) {
                let e = await i.json().catch(() => null);
                U({
                    title: `Error`,
                    message: C(i.status, e, `Run payroll failed. Please try again.`)
                });
                return
            }
            let a = ye((await i.json().catch(() => ({}))) ? .data);
            a && U(a), F(new Set(e)), R(!0), I.current && clearTimeout(I.current), I.current = setTimeout(() => {
                R(!1), F(new Set), I.current = null, r.invalidateQueries({
                    queryKey: [`payroll`, `pay-register`, t, n]
                })
            }, 18e4), r.invalidateQueries({
                queryKey: [`payroll`, `pay-register`, t, n]
            })
        } catch {
            U({
                title: `Error`,
                message: `Network error. Please try again.`
            })
        } finally {
            j(!1)
        }
    }

    function ht() {
        if (!se(Z, b).length) {
            U({
                title: `Info`,
                message: `Please select at least one employee with Pending status.`
            });
            return
        }
        V({
            title: `Run Payroll Confirmation`,
            message: `Please confirm that you have verified the Payroll data from Pay Register before continuing.`,
            checkLabel: `I have verified the Payroll data.`,
            onConfirm: () => {
                V(null), mt()
            }
        })
    }
    async function gt(e) {
        N(t => new Set([...t, e])), Fe(), R(!0), r.invalidateQueries({
            queryKey: [`payroll`, `pay-register`, t, n]
        }), await fetch(`/kapi/v1/payroll/run/pay-register/${t}/${n}/calculate/`, {
            method: `PUT`,
            credentials: `include`,
            headers: {
                "Content-Type": `application/json`,
                "X-CSRFToken": E()
            },
            body: JSON.stringify({
                uuid: [e]
            })
        }).catch(() => {})
    }
    async function _t(e, r) {
        w(t => new Set(t).add(e));
        try {
            let i = await fetch(`/kapi/v1/payroll/run/pay-register/${t}/${n}/lop/`, {
                method: `PUT`,
                credentials: `include`,
                headers: {
                    "Content-Type": `application/json`,
                    "X-CSRFToken": E()
                },
                body: JSON.stringify({
                    uuid: e,
                    lop: r
                })
            });
            if (!i.ok) throw U({
                title: `Error`,
                message: (await i.json().catch(() => ({}))) ? .error ? .message ? ? `Failed to save LOP.`
            }), Error(`lop-save-failed`);
            ve(t => ({ ...t,
                [e]: r
            })), await gt(e)
        } finally {
            w(t => {
                let n = new Set(t);
                return n.delete(e), n
            })
        }
    }

    function vt() {
        let e = e => Oe(e),
            t = Q.length ? Q.filter(e) : Z.filter(e);
        if (!t.length) {
            U({
                title: `Info`,
                message: `No employees with calculated payroll found to preview. Calculate payroll first.`
            });
            return
        }
        Le({
            rows: t,
            index: 0
        })
    }

    function yt(e) {
        let t = Z.filter(t => t.payroll_status === e.payroll_status),
            n = t.findIndex(t => t.employee_uu === e.employee_uu);
        Le({
            rows: t.length ? t : [e],
            index: Math.max(0, n)
        })
    }
    let bt = {
            new_joinee: `New`,
            exited_employee: `Exited`,
            resigned_employee: `Resigned`,
            probation_confirmed: `Probation Confirmed`,
            probation_overdue: `Probation Overdue`,
            salary_structure_changed: `Salary Struct. Change`,
            ctc_changed: `CTC Changed`,
            kyc_incomplete: `Missing PAN`,
            netpay_difference_greater_than_10: `Net Pay Change`,
            bank_account_changed: `Bank Acc. Change`,
            profile_incomplete: `Incomplete Profile`
        },
        xt = e => e.type === `earnings` || e.type === `deductions` || e.key === `Gross` || e.key === `Net Pay` || e.key === `LOP`,
        St = (e, t) => Number(String(S(e, t)).replace(/[₹,]/g, ``)) || 0,
        Ct = new Set([`ID`, `Employee Name`, `PAN`, `PF Number`, `ESIC Number`, `UAN Number`, `IFSC Code`, `Bank Account`]),
        wt = e => xt(e) ? {
            type: `number`
        } : Ct.has(e.key) ? {
            type: `text`
        } : {
            type: `select`,
            multi: !0,
            options: `auto`
        },
        Tt = (0, h.useMemo)(() => {
            let e = [];
            e.push({
                key: `__sel`,
                label: ``,
                width: 52,
                sticky: `left`,
                headerCheckbox: !0
            });
            for (let t of K) e.push({
                key: t.key,
                label: t.label,
                width: Y(t),
                sticky: `left`,
                resizable: !0,
                sortable: !0,
                sortValue: e => v(e, t.key),
                filter: {
                    type: `text`,
                    placeholder: `${t.label}…`
                },
                filterValue: e => v(e, t.key),
                render: t.key === `Employee Name` ? e => {
                    let t = g(e);
                    return (0, T.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            gap: 8,
                            overflow: `hidden`
                        },
                        children: [(0, T.jsx)(`div`, {
                            className: `av av-sm av0`,
                            style: {
                                flexShrink: 0
                            },
                            children: we(t)
                        }), (0, T.jsx)(`span`, {
                            style: {
                                fontWeight: 600,
                                overflow: `hidden`,
                                textOverflow: `ellipsis`,
                                whiteSpace: `nowrap`
                            },
                            children: t
                        })]
                    })
                } : e => (0, T.jsx)(`span`, {
                    style: {
                        color: `var(--ink-muted)`,
                        fontWeight: 600
                    },
                    children: v(e, t.key)
                })
            });
            e.push({
                key: `__changes`,
                label: `Changes`,
                width: 160,
                resizable: !0,
                render: e => (0, T.jsx)(Ne, {
                    labels: Object.entries(e.filters ? ? {}).filter(([, e]) => e).map(([e]) => bt[e] ? ? e)
                })
            });
            for (let t of J)
                for (let n of t.cols) {
                    let t = xt(n),
                        r = e => {
                            let t = S(e, n);
                            return t === `—` ? `` : t
                        };
                    e.push({
                        key: n.key,
                        label: n.label,
                        width: Y(n),
                        resizable: !0,
                        sortable: !t && n.key === `Bank Account` ? (e, t) => xe(S(e, n), S(t, n)) : !0,
                        sortValue: t ? e => St(e, n) : r,
                        filter: wt(n),
                        filterValue: t ? e => St(e, n) : r,
                        render: e => S(e, n)
                    })
                }
            for (let t of q) {
                let n = he(t);
                if (n === `lop`) {
                    let n = e => e.employee_uu in _e ? _e[e.employee_uu] : Number(e.lop ? ? 0);
                    e.push({
                        key: t.key,
                        label: (0, T.jsx)(`span`, {
                            style: {
                                width: `100%`,
                                textAlign: `center`
                            },
                            children: t.label
                        }),
                        width: 90,
                        sticky: `right`,
                        sortable: !0,
                        resizable: !0,
                        sortValue: e => n(e),
                        editable: !0,
                        editor: {
                            type: `number`,
                            min: 0,
                            max: 31,
                            step: .5
                        },
                        editValue: e => String(n(e)),
                        validate: e => {
                            let t = Number(e);
                            return e.trim() === `` || Number.isNaN(t) ? `Required` : t < 0 || t > 31 ? `0–31` : null
                        },
                        render: e => (0, T.jsx)(`div`, {
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                justifyContent: `center`
                            },
                            children: (0, T.jsx)(`b`, {
                                style: {
                                    color: n(e) > 0 ? `var(--danger)` : `var(--ink-muted)`,
                                    minWidth: 14,
                                    textAlign: `right`
                                },
                                children: n(e)
                            })
                        })
                    }), e.push({
                        key: Ae,
                        label: ``,
                        width: 72,
                        sticky: `right`,
                        render: (e, t, n) => (0, T.jsx)(`div`, {
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                justifyContent: `center`
                            },
                            onClick: e => e.stopPropagation(),
                            children: (0, T.jsx)(Me, {
                                edit: n
                            })
                        })
                    })
                } else n === `netpay` ? e.push({
                    key: t.key,
                    label: t.label,
                    width: Y(t),
                    sticky: `right`,
                    sortable: !0,
                    sortValue: e => Number(String(e.net_pay ? ? 0).replace(/,/g, ``)) || 0,
                    render: e => (0, T.jsx)(`span`, {
                        style: {
                            fontWeight: 700
                        },
                        children: e.net_pay ? ? `—`
                    })
                }) : n === `status` ? (e.push({
                    key: t.key,
                    label: t.label,
                    width: Y(t),
                    sticky: `right`,
                    filter: {
                        type: `select`,
                        multi: !0,
                        options: `auto`
                    },
                    filterValue: e => e.payroll_status ? ? ``,
                    render: e => {
                        let t = M.has(e.employee_uu) && e.payroll_status !== `Completed`;
                        return (0, T.jsxs)(`div`, {
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                gap: 6
                            },
                            onClick: e => e.stopPropagation(),
                            children: [(0, T.jsx)(Te, {
                                status: t ? `Calculating` : e.payroll_status,
                                spinning: t
                            }), Oe(e) && !e.generated_payslip && (0, T.jsx)(`button`, {
                                className: `btn bs bxs`,
                                type: `button`,
                                style: {
                                    fontSize: 10,
                                    padding: `2px 6px`
                                },
                                title: `Preview payslip`,
                                onClick: () => yt(e),
                                children: `👁`
                            }), e.generated_payslip && (0, T.jsx)(`button`, {
                                className: `btn bs bxs`,
                                type: `button`,
                                style: {
                                    fontSize: 10,
                                    padding: `2px 6px`
                                },
                                title: `View generated payslip`,
                                onClick: () => yt(e),
                                children: `📄`
                            })]
                        })
                    }
                }), e.push({
                    key: je,
                    label: `Payslip`,
                    width: 120,
                    sticky: `right`,
                    filter: {
                        type: `select`,
                        multi: !0,
                        options: `auto`
                    },
                    filterValue: e => Se(e) ? ? ``,
                    render: e => {
                        let t = Se(e);
                        return t ? (0, T.jsx)(Te, {
                            status: t === `Generated` ? `Completed` : `Pending`,
                            label: t
                        }) : (0, T.jsx)(`span`, {
                            style: {
                                color: `var(--ink-muted)`
                            },
                            children: `—`
                        })
                    }
                })) : e.push({
                    key: t.key,
                    label: t.label,
                    width: Y(t),
                    sticky: `right`,
                    sortable: !0,
                    render: e => S(e, t)
                })
            }
            return e
        }, [K, q, J, M]),
        Et = (0, h.useMemo)(() => {
            let e = [];
            K.length && e.push({
                label: `Employee`,
                colKeys: [`__sel`, ...K.map(e => e.key)]
            });
            for (let t of J) t.group && e.push({
                label: t.group,
                colKeys: t.cols.map(e => e.key),
                bg: t.bg ? ? void 0,
                edge: t.edge ? ? void 0
            });
            return q.length && e.push({
                label: `Payroll`,
                colKeys: q.flatMap(e => he(e) === `lop` ? [e.key, Ae] : he(e) === `status` ? [e.key, je] : [e.key])
            }), e
        }, [K, q, J]);
    return (0, T.jsxs)(`div`, {
        className: `p2-payreg`,
        style: {
            display: `flex`,
            flexDirection: `column`,
            minHeight: 0
        },
        children: [(0, T.jsx)(`style`, {
            children: `
        @keyframes reg-spin { to { transform: rotate(360deg); } }
        /* Pay register only: larger, more legible column headers. */
        .p2-payreg .ktbl thead th { font-size: 12px; letter-spacing: .02em; }
        .p2-payreg .ktbl tbody td { font-size: 13px; }
        /* Size the table to its content (minWidth still set inline) instead of
           stretching to width:100% — that stretch left a dead empty band after
           the right-pinned Payroll Status column and squeezed the middle. */
        .p2-payreg .ktbl { width: auto; }
        /* KE-8115: pinned (sticky) columns need an opaque background of their own
           or the scrollable middle columns (Changes, Department, ...) show through
           underneath them while scrolling, overlapping the frozen ID/Employee Name
           and LOP/Net Pay/Payroll Status columns. KTable.css's base .ktbl-pin rule
           already sets background:#fff !important, but Directory 2.0 additionally
           reinforces it per-view (prototype.css ~3583) — Pay Register was missing
           that same reinforcement. */
        .p2-payreg .ktbl thead th.ktbl-pin { background: #fff; }
        .p2-payreg .ktbl tbody td.ktbl-pin { background: #fff; }
        .p2-payreg .ktbl tbody tr:hover td.ktbl-pin { background: rgb(247,247,250); }
      `
        }), B && (0, T.jsx)(Ee, {
            title: B.title,
            message: B.message,
            checkLabel: B.checkLabel,
            onConfirm: B.onConfirm,
            onCancel: () => V(null)
        }), H && (0, T.jsx)(De, {
            title: H.title,
            message: H.message,
            onClose: () => U(null)
        }), Ie && (0, T.jsx)(ke, {
            rows: Ie.rows,
            initialIndex: Ie.index,
            month: t,
            year: n,
            onClose: () => Le(null)
        }), (0, T.jsx)(le, {
            month: t,
            year: n
        }), (0, T.jsx)(ue, {
            screen: `register`
        }), X.some(e => Object.values(e.filters ? ? {}).some(Boolean)) && (0, T.jsx)(`div`, {
            style: {
                marginBottom: 8,
                padding: `8px 14px`,
                borderRadius: 10,
                background: `rgba(224,138,0,.10)`,
                border: `1px solid rgba(224,138,0,.25)`,
                fontSize: 12.5,
                fontWeight: 600,
                color: `var(--warning)`,
                display: `flex`,
                alignItems: `center`,
                gap: 8
            },
            children: `⚠ There are changes in Employee Data. Please check Filters.`
        }), (0, T.jsxs)(`div`, {
            className: `p2-filter-row`,
            style: {
                marginBottom: 10
            },
            children: [(0, T.jsxs)(`div`, {
                className: `srch`,
                style: {
                    marginRight: 4
                },
                children: [(0, T.jsxs)(`svg`, {
                    fill: `none`,
                    stroke: `currentColor`,
                    strokeWidth: `2`,
                    viewBox: `0 0 16 16`,
                    children: [(0, T.jsx)(`circle`, {
                        cx: `6.5`,
                        cy: `6.5`,
                        r: `5`
                    }), (0, T.jsx)(`path`, {
                        d: `M11 11l3 3`
                    })]
                }), (0, T.jsx)(`input`, {
                    type: `text`,
                    value: c,
                    onChange: e => l(e.target.value),
                    placeholder: `Search by name, ID, dept…`
                })]
            }), (0, T.jsxs)(`div`, {
                style: {
                    position: `relative`
                },
                ref: _,
                children: [(0, T.jsxs)(`button`, {
                    className: `btn bs bsm`,
                    type: `button`,
                    onClick: () => m(e => !e),
                    children: [`⛃ Filter Employees ▾`, u && (0, T.jsx)(`span`, {
                        className: `chip ca`,
                        style: {
                            marginLeft: 5,
                            fontSize: 10
                        },
                        children: `1`
                    })]
                }), f && (0, me.createPortal)((0, T.jsxs)(`div`, {
                    ref: y,
                    style: {
                        position: `fixed`,
                        top: _.current ? _.current.getBoundingClientRect().bottom + 4 : 80,
                        left: _.current ? _.current.getBoundingClientRect().left : 0,
                        zIndex: 99999,
                        background: `var(--bg)`,
                        color: `var(--ink)`,
                        backdropFilter: `blur(16px)`,
                        border: `1px solid rgba(15,18,30,.12)`,
                        borderRadius: 12,
                        boxShadow: `0 16px 40px rgba(0,0,0,.22)`,
                        width: 280,
                        padding: 6,
                        display: `flex`,
                        flexDirection: `column`,
                        maxHeight: `min(60vh, 460px)`
                    },
                    children: [(0, T.jsx)(`div`, {
                        style: {
                            overflowY: `auto`,
                            flex: 1,
                            minHeight: 0
                        },
                        children: Object.keys(k).map(e => {
                            let t = k[e],
                                n = X.filter(e => e.filters ? .[t]).length,
                                r = u === e;
                            return (0, T.jsxs)(`div`, {
                                onClick: () => {
                                    d(r ? null : e), m(!1)
                                },
                                style: {
                                    display: `flex`,
                                    justifyContent: `space-between`,
                                    alignItems: `center`,
                                    gap: 10,
                                    padding: `9px 11px`,
                                    cursor: `pointer`,
                                    borderBottom: `1px solid rgba(15,18,30,.05)`,
                                    fontSize: 12.5,
                                    background: r ? `rgba(91,91,255,.06)` : void 0,
                                    fontWeight: r ? 700 : void 0
                                },
                                children: [(0, T.jsx)(`span`, {
                                    children: e
                                }), (0, T.jsx)(`span`, {
                                    className: `chip ${n?`ca`:`ci`}`,
                                    style: {
                                        minWidth: 22,
                                        textAlign: `center`
                                    },
                                    children: n
                                })]
                            }, e)
                        })
                    }), u && (0, T.jsx)(`div`, {
                        onClick: () => {
                            d(null), m(!1)
                        },
                        style: {
                            flexShrink: 0,
                            display: `flex`,
                            alignItems: `center`,
                            justifyContent: `center`,
                            gap: 8,
                            padding: 10,
                            marginTop: 4,
                            cursor: `pointer`,
                            fontSize: 12.5,
                            fontWeight: 700,
                            color: `var(--accent)`,
                            borderTop: `1px solid rgba(15,18,30,.08)`
                        },
                        children: `↻ Reset Filter`
                    })]
                }), document.body)]
            }), (0, T.jsxs)(`div`, {
                style: {
                    marginLeft: `auto`,
                    display: `flex`,
                    gap: 7
                },
                children: [(0, T.jsx)(ee, {
                    trigger: (0, T.jsx)(`button`, {
                        className: `btn bs bsm`,
                        type: `button`,
                        children: `⬆ LOP Import`
                    }),
                    onSelectFile: async e => {
                        if (!(!t || !n)) try {
                            let i = await fe(e, t, n);
                            r.invalidateQueries({
                                queryKey: [`payroll`, `pay-register`, t, n]
                            }), U({
                                title: `Import Submitted`,
                                message: i
                            })
                        } catch (e) {
                            throw U({
                                title: `Import Failed`,
                                message: e ? .message ? ? `LOP import failed. Please try again.`
                            }), e
                        }
                    },
                    onDownloadTemplate: () => {
                        if (t && n) return pe(t, n)
                    }
                }), (0, T.jsx)(`button`, {
                    className: `btn bs bsm`,
                    type: `button`,
                    onClick: () => dt(),
                    disabled: at,
                    children: at ? `Exporting…` : `⬇ Export`
                }), (0, T.jsx)(`button`, {
                    className: `btn bs bsm`,
                    type: `button`,
                    onClick: () => dt(!0),
                    disabled: at,
                    children: `⬇ Export by location`
                })]
            })]
        }), Re ? (0, T.jsxs)(`div`, {
            style: {
                border: `1px solid rgba(15,18,30,.10)`,
                borderRadius: 12,
                overflow: `hidden`
            },
            children: [(0, T.jsx)(`div`, {
                style: {
                    background: `rgb(250,250,252)`,
                    padding: `10px 14px`,
                    display: `flex`,
                    gap: 16,
                    borderBottom: `1px solid rgba(15,18,30,.08)`
                },
                children: [200, 90, 150, 130, 110, 100, 120, 110, 100, 90, 110, 120, 130].map((e, t) => (0, T.jsx)(O, {
                    w: e
                }, t))
            }), Array.from({
                length: 8
            }).map((e, t) => (0, T.jsx)(`div`, {
                style: {
                    padding: `12px 14px`,
                    borderBottom: `1px solid rgba(15,18,30,.06)`,
                    display: `flex`,
                    gap: 16
                },
                children: [200, 90, 150, 130, 110, 100, 120, 110, 100, 90, 110, 120, 130].map((e, t) => (0, T.jsx)(`div`, {
                    children: t === 0 ? (0, T.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            gap: 8
                        },
                        children: [(0, T.jsx)(O, {
                            w: 28,
                            h: 28
                        }), (0, T.jsx)(O, {
                            w: e - 36
                        })]
                    }) : (0, T.jsx)(O, {
                        w: e
                    })
                }, t))
            }, t))]
        }) : (0, T.jsxs)(`div`, {
            className: `preg-noupper`,
            children: [(0, T.jsx)(`style`, {
                children: `.preg-noupper .ktbl thead th{text-transform:none}`
            }), (0, T.jsx)(o, {
                columns: Tt,
                columnGroups: Et,
                data: We,
                rowKey: e => e.employee_uu,
                height: `calc(100vh - 340px)`,
                defaultPageSize: 25,
                editMode: `row`,
                loadingRowKeys: be,
                onRowSave: (e, t) => _t(String(e), parseFloat(t.LOP) || 0),
                onSelectionChange: e => x(new Set(Array.from(e, String))),
                selectedKeys: b,
                onVisibleRowsChange: Je,
                onSelectionModelChange: e => {
                    if (e.mode === `all`) {
                        let t = new Set(e.excluded.map(String));
                        x(new Set(Z.map(e => e.employee_uu).filter(e => !t.has(e))))
                    } else x(new Set(e.selected.map(String)))
                },
                emptyState: (0, T.jsxs)(T.Fragment, {
                    children: [(0, T.jsx)(`span`, {
                        className: `ktbl-empty-icon`,
                        children: `📄`
                    }), (0, T.jsx)(`span`, {
                        children: `No pay register data for this cycle`
                    })]
                }),
                filteredEmptyState: (0, T.jsxs)(T.Fragment, {
                    children: [(0, T.jsx)(`span`, {
                        className: `ktbl-empty-icon`,
                        children: `🔍`
                    }), (0, T.jsx)(`span`, {
                        children: `No employees match your filters`
                    })]
                })
            }, `${c}|${u??``}`)]
        }), (0, T.jsx)(`div`, {
            style: {
                fontSize: 11,
                color: `var(--ink-subtle)`,
                marginTop: 5
            },
            children: `← scroll horizontally to see all columns · Employee + ID frozen left · LOP, Net Pay & Status frozen right`
        }), (0, T.jsxs)(`div`, {
            style: {
                display: `flex`,
                justifyContent: `space-between`,
                alignItems: `center`,
                marginTop: 12,
                gap: 12,
                flexWrap: `wrap`
            },
            children: [(0, T.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    alignItems: `center`,
                    flex: 1,
                    minWidth: 160
                },
                children: [(0, T.jsx)(`button`, {
                    className: `btn bsm`,
                    type: `button`,
                    style: {
                        background: `var(--danger)`,
                        color: `#fff`
                    },
                    onClick: pt,
                    disabled: $e,
                    children: $e ? `REVERTING…` : `REVERT`
                }), (0, T.jsx)(`button`, {
                    className: `btn bsm`,
                    type: `button`,
                    style: {
                        background: `var(--warning)`,
                        color: `#fff`
                    },
                    onClick: Qe,
                    disabled: Ce,
                    children: Ce ? `CALCULATING…` : `CALCULATE`
                })]
            }), (0, T.jsxs)(`div`, {
                className: `ph-wrap`,
                style: {
                    display: `flex`,
                    gap: 8,
                    alignItems: `center`,
                    justifyContent: `center`,
                    flex: `0 0 auto`
                },
                children: [(0, T.jsx)(`button`, {
                    className: `btn bsm`,
                    type: `button`,
                    style: {
                        background: `var(--success)`,
                        color: `#fff`
                    },
                    onClick: ht,
                    disabled: A,
                    children: A ? `RUNNING…` : `RUN PAYROLL`
                }), (0, T.jsx)(`button`, {
                    className: `btn bp bsm`,
                    type: `button`,
                    onClick: vt,
                    children: `PREVIEW PAYSLIPS`
                }), (0, T.jsx)(`button`, {
                    className: `btn bsm`,
                    type: `button`,
                    style: {
                        background: `var(--accent)`,
                        color: `#fff`
                    },
                    onClick: lt,
                    disabled: tt,
                    children: tt ? `GENERATING…` : `GENERATE PAYSLIPS`
                }), (0, T.jsx)(te, {
                    feature: `bulk_payslip`,
                    children: (0, T.jsx)(`button`, {
                        className: `btn bp bsm`,
                        type: `button`,
                        onClick: ft,
                        disabled: rt,
                        children: rt ? `DOWNLOADING…` : `⬇ BULK DOWNLOAD`
                    })
                })]
            }), (0, T.jsxs)(`div`, {
                style: {
                    fontSize: 13,
                    color: `var(--ink-muted)`,
                    flex: 1,
                    minWidth: 160,
                    textAlign: `right`
                },
                children: [`Net Pay of Selected: `, (0, T.jsxs)(`b`, {
                    style: {
                        color: `var(--ink)`
                    },
                    children: [`₹`, Xe.toLocaleString(`en-IN`)]
                }), ` `, (0, T.jsxs)(`span`, {
                    style: {
                        color: `var(--ink-subtle)`,
                        fontSize: 12
                    },
                    children: [`(`, b.size, `)`]
                }), $.length > 0 && Ye < $.length && (0, T.jsxs)(T.Fragment, {
                    children: [` · `, (0, T.jsxs)(`button`, {
                        type: `button`,
                        className: `reg-select-ready`,
                        style: {
                            background: `none`,
                            border: `none`,
                            padding: 0,
                            font: `inherit`,
                            fontSize: 12,
                            fontWeight: 700,
                            color: `var(--accent)`,
                            cursor: `pointer`,
                            textDecoration: `underline`
                        },
                        onClick: () => x(new Set($.map(e => e.employee_uu))),
                        title: `Tick every employee whose payroll is calculated and waiting to run`,
                        children: [`Select the `, $.length, ` ready`]
                    })]
                })]
            })]
        }), (u || L) && (0, T.jsxs)(`div`, {
            style: {
                marginTop: 10,
                fontSize: 12,
                color: `var(--ink-muted)`
            },
            children: [u && (0, T.jsxs)(T.Fragment, {
                children: [`Filtered by `, (0, T.jsx)(`b`, {
                    children: u
                })]
            }), L && (0, T.jsx)(`span`, {
                style: {
                    marginLeft: 10,
                    color: `var(--accent)`,
                    fontWeight: 600
                },
                children: `⟳ Calculating…`
            })]
        })]
    })
}
var j = A;
export {
    j as component
};