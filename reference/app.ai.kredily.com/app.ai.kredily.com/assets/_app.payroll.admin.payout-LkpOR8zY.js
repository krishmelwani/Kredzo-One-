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
} from "./useQuery-DNYBQ5CA.js";
import {
    t as i
} from "./useAuth-DkEkuI-s.js";
import {
    _ as a,
    c as o,
    d as s,
    f as c,
    l,
    u
} from "./ui-DNbO7hJK.js";
import {
    t as d
} from "./Modal-C3p2NS52.js";
import {
    d as f,
    f as p,
    g as m,
    h,
    i as g,
    o as _,
    s as v
} from "./schemas-0EXweDvc.js";
import {
    Da as ee
} from "./index-BxvwRR6o.js";
var y = e(t(), 1);
async function b(e) {
    let t = await fetch(e, {
        credentials: `include`
    });
    if (!t.ok) throw Error(`Failed: ${e}`);
    return (await t.json()).data
}
var x = h().nullish().transform(e => e ? ? void 0),
    S = p({
        uu: h(),
        employee_uu: h(),
        run_payroll_pk: m([f(), h()]).optional(),
        employee_status: x,
        first_name: h(),
        last_name: x,
        employee_number: x,
        location: x,
        department: x,
        designation: x,
        bank: x,
        ifsc: x,
        payment_mode: x,
        account_number: x,
        netpay: m([f(), h()]).optional(),
        netpay_actual: m([f(), h()]).optional(),
        emipay: m([f(), h()]).optional(),
        finalpay: m([f(), h()]).optional(),
        finalpay_actual: m([f(), h()]).optional(),
        payment_status: x,
        payout_date: x,
        utr: x,
        transaction_details: x,
        paid_via_icici: v().optional(),
        transaction_msg: x,
        emi_exists: v().optional(),
        emi_status: x
    }),
    te = p({
        payout_enabled: v().optional(),
        payout_enabled_msg: h().optional(),
        bank_integration_route: h().optional(),
        is_neft_window_open: v().optional(),
        bank_holiday: m([v(), h(), g()]).optional(),
        is_payroll_lock: v().optional(),
        balance: m([f(), h()]).optional(),
        integration_category: h().nullable().optional(),
        token_valid: v().optional(),
        amount_validation: h().optional(),
        failed_message: h().nullable().optional(),
        outstanding_emis: v().optional(),
        payment_status_count: p({
            paid: f().optional(),
            unpaid: f().optional(),
            initiated: f().optional(),
            failed: f().optional(),
            pending: f().optional(),
            uncertain: f().optional(),
            approval_pending: f().optional()
        }).optional(),
        payout_details_list: _(S).optional()
    });

function ne(e, t) {
    return r({
        queryKey: [`payroll`, `payout`, e, t],
        queryFn: async () => {
            let n = await b(`/kapi/v1/payroll/run/payout/${e}/${t}/`);
            return te.parse(n)
        },
        enabled: !!(e && t),
        staleTime: 3e4
    })
}
var C = n(),
    re = 7,
    ie = [{
        key: `icici`,
        label: `ICICI`
    }, {
        key: `axis`,
        label: `AXIS`
    }, {
        key: `hdfc`,
        label: `HDFC`
    }, {
        key: `bank_of_baroda`,
        label: `BOB`
    }];

function ae(e) {
    return Math.abs((e.charCodeAt(0) || 0) + (e.charCodeAt(1) || 0)) % re
}
var oe = 3e4;

function w(e) {
    let t = typeof e == `string` ? Number(e.replace(/,/g, ``)) : e ? ? 0;
    return `₹` + (isNaN(t) ? `0` : t.toLocaleString(`en-IN`))
}

function T(e) {
    if (e == null || typeof e == `string` && e.trim() === ``) return null;
    let t = typeof e == `string` ? Number(e.replace(/,/g, ``)) : e;
    return isNaN(t) ? null : t
}

function se() {
    let e = document.cookie.match(/csrftoken=([^;]+)/);
    return e ? e[1] : ``
}
async function E(e, t) {
    let n = await fetch(e, {
        method: `POST`,
        credentials: `include`,
        headers: {
            "Content-Type": `application/json`,
            "X-CSRFToken": se()
        },
        body: JSON.stringify(t)
    });
    if (!(n.headers.get(`content-type`) || ``).includes(`application/json`)) throw n.redirected || n.url.includes(`/login`) ? Error(`Session expired — please log in again.`) : Error(`Something went wrong. Please try again or contact support.`);
    let r = await n.json();
    if (!n.ok || r.status === `error`) throw Error(r ? .error ? .message || r ? .message || `Request failed`);
    return r.data
}

function D(e) {
    let t = (e ? ? ``).toLowerCase();
    return t === `paid` ? {
        cls: `chip cp`,
        label: `Paid`
    } : t === `initiated` ? {
        cls: `chip ca`,
        label: `Initiated`
    } : t === `failed` ? {
        cls: `chip cd`,
        label: `Failed`
    } : t === `pending` ? {
        cls: `chip ca`,
        label: `Pending`
    } : t === `uncertain` ? {
        cls: `chip ci`,
        label: `Please Check With Bank`
    } : t === `approval_pending` ? {
        cls: `chip ca`,
        label: `Approval Pending`
    } : {
        cls: `chip ci`,
        label: e || `UnPaid`
    }
}

function ce({
    cls: e,
    label: t,
    tooltip: n,
    canClick: r,
    onClick: i
}) {
    let [a, d] = (0, y.useState)(!1);
    return n ? (0, C.jsxs)(s, {
        open: a,
        onOpenChange: d,
        children: [(0, C.jsx)(c, {
            asChild: !0,
            children: (0, C.jsx)(`span`, {
                className: e,
                style: {
                    cursor: r ? `pointer` : `help`
                },
                onMouseEnter: () => d(!0),
                onMouseLeave: () => d(!1),
                onClick: e => {
                    e.stopPropagation(), i()
                },
                children: t
            })
        }), (0, C.jsx)(u, {
            children: (0, C.jsxs)(l, {
                side: `top`,
                align: `end`,
                sideOffset: 4,
                onOpenAutoFocus: e => e.preventDefault(),
                style: {
                    zIndex: 99999,
                    maxWidth: 260,
                    padding: `9px 11px`,
                    background: `rgba(33,38,58,.97)`,
                    color: `#fff`,
                    borderRadius: 9,
                    fontSize: 11.5,
                    lineHeight: 1.45,
                    boxShadow: `0 12px 32px rgba(0,0,0,.28)`
                },
                children: [n, (0, C.jsx)(o, {
                    style: {
                        fill: `rgba(33,38,58,.97)`
                    }
                })]
            })
        })]
    }) : (0, C.jsx)(`span`, {
        className: e,
        style: {
            cursor: r ? `pointer` : `default`
        },
        title: r ? `Click to change pay status` : void 0,
        onClick: e => {
            e.stopPropagation(), i()
        },
        children: t
    })
}

function O({
    title: e,
    generating: t,
    generatingMsg: n,
    onClose: r,
    onSubmit: i,
    onResend: a,
    submitting: o,
    error: s
}) {
    let [c, l] = (0, y.useState)(``), [u, f] = (0, y.useState)(60);
    return (0, y.useEffect)(() => {
        if (t) return;
        f(60);
        let e = setInterval(() => f(e => e > 0 ? e - 1 : 0), 1e3);
        return () => clearInterval(e)
    }, [t]), (0, C.jsx)(d, {
        open: !0,
        onOpenChange: e => {
            e || r()
        },
        icon: `🔒`,
        title: e,
        size: `narrow`,
        footer: (0, C.jsxs)(C.Fragment, {
            children: [(0, C.jsx)(`button`, {
                className: `btn bs bsm`,
                type: `button`,
                onClick: r,
                disabled: o,
                children: `Cancel`
            }), (0, C.jsx)(`button`, {
                className: `btn bp bsm`,
                type: `button`,
                onClick: () => c.trim() && i(c.trim()),
                disabled: t || o || !c.trim(),
                children: o ? `Processing…` : `✓ Submit`
            })]
        }),
        children: t ? (0, C.jsx)(`div`, {
            style: {
                textAlign: `center`,
                padding: `20px 0`,
                color: `var(--ink-muted)`,
                fontSize: 13
            },
            children: n
        }) : (0, C.jsxs)(C.Fragment, {
            children: [(0, C.jsxs)(`div`, {
                className: `mfield`,
                children: [(0, C.jsx)(`label`, {
                    children: `OTP`
                }), (0, C.jsx)(`input`, {
                    className: `form-input`,
                    type: `text`,
                    placeholder: `Enter OTP`,
                    value: c,
                    onChange: e => l(e.target.value),
                    onKeyDown: e => e.key === `Enter` && c.trim() && i(c.trim()),
                    autoFocus: !0
                })]
            }), s && (0, C.jsx)(`div`, {
                style: {
                    color: `var(--danger)`,
                    fontSize: 12,
                    marginBottom: 8
                },
                children: s
            }), (0, C.jsx)(`div`, {
                style: {
                    fontSize: 11.5,
                    color: `var(--ink-muted)`
                },
                children: u > 0 ? `Resend OTP in ${u}s` : (0, C.jsx)(`button`, {
                    type: `button`,
                    disabled: o,
                    style: {
                        background: `none`,
                        border: 0,
                        padding: 0,
                        font: `inherit`,
                        cursor: `pointer`,
                        color: `var(--accent)`,
                        fontWeight: 600
                    },
                    onClick: () => {
                        l(``), a()
                    },
                    children: `Resend OTP`
                })
            })]
        })
    })
}

function le({
    emp: e,
    currentStatus: t,
    onClose: n,
    onSaved: r,
    month: i,
    year: a
}) {
    let [o, s] = (0, y.useState)(``), [c, l] = (0, y.useState)(``), [u, f] = (0, y.useState)(!1), [p, m] = (0, y.useState)(``);
    async function h() {
        if (!o) {
            m(`Select a new status`);
            return
        }
        if (o === t) {
            n();
            return
        }
        m(``), f(!0);
        try {
            await E(`/kapi/v1/payroll/run/payout/${i}/${a}/manual-status/`, {
                uuid: e.uu,
                current_status: t,
                new_status: o,
                transaction_details: c
            }), r()
        } catch (e) {
            m(e instanceof Error ? e.message : `Update failed`), f(!1)
        }
    }
    return (0, C.jsxs)(d, {
        open: !0,
        onOpenChange: e => {
            e || n()
        },
        icon: `✎`,
        title: `Manual Status Update`,
        size: `narrow`,
        footer: (0, C.jsxs)(C.Fragment, {
            children: [(0, C.jsx)(`button`, {
                className: `btn bs bsm`,
                type: `button`,
                onClick: n,
                disabled: u,
                children: `Cancel`
            }), (0, C.jsx)(`button`, {
                className: `btn bp bsm`,
                type: `button`,
                onClick: h,
                disabled: u,
                children: u ? `Saving…` : `✓ Save`
            })]
        }),
        children: [(0, C.jsxs)(`div`, {
            className: `mgrid`,
            children: [(0, C.jsxs)(`div`, {
                className: `mfield`,
                children: [(0, C.jsx)(`label`, {
                    children: `ID`
                }), (0, C.jsx)(`input`, {
                    className: `form-input`,
                    value: e.employee_number ? ? ``,
                    disabled: !0
                })]
            }), (0, C.jsxs)(`div`, {
                className: `mfield`,
                children: [(0, C.jsx)(`label`, {
                    children: `Employee`
                }), (0, C.jsx)(`input`, {
                    className: `form-input`,
                    value: `${e.first_name} ${e.last_name??``}`.trim(),
                    disabled: !0
                })]
            }), (0, C.jsxs)(`div`, {
                className: `mfield`,
                children: [(0, C.jsx)(`label`, {
                    children: `Current Status`
                }), (0, C.jsx)(`input`, {
                    className: `form-input`,
                    value: t,
                    disabled: !0
                })]
            }), (0, C.jsxs)(`div`, {
                className: `mfield`,
                children: [(0, C.jsx)(`label`, {
                    children: `New Status`
                }), (0, C.jsxs)(`select`, {
                    className: `form-input f-select`,
                    value: o,
                    onChange: e => s(e.target.value),
                    children: [(0, C.jsx)(`option`, {
                        value: ``,
                        children: `Select…`
                    }), (0, C.jsx)(`option`, {
                        value: `Paid`,
                        children: `Paid`
                    }), (0, C.jsx)(`option`, {
                        value: `Unpaid`,
                        children: `Unpaid`
                    })]
                })]
            }), (0, C.jsxs)(`div`, {
                className: `mfield`,
                style: {
                    gridColumn: `1 / -1`
                },
                children: [(0, C.jsx)(`label`, {
                    children: `Transaction Details`
                }), (0, C.jsx)(`input`, {
                    className: `form-input`,
                    placeholder: `Transaction Details`,
                    value: c,
                    onChange: e => l(e.target.value)
                })]
            })]
        }), p && (0, C.jsx)(`div`, {
            style: {
                color: `var(--danger)`,
                fontSize: 12
            },
            children: p
        })]
    })
}

function ue({
    empCount: e,
    onClose: t,
    onSaved: n,
    month: r,
    year: i,
    selected: a,
    employees: o
}) {
    let [s, c] = (0, y.useState)(``), [l, u] = (0, y.useState)(!1), [f, p] = (0, y.useState)(``);
    async function m() {
        if (!s) {
            p(`Select a new status`);
            return
        }
        p(``), u(!0);
        try {
            let e = o.filter(e => a.has(e.uu)).map(e => ({
                uuid: e.uu,
                current_status: e.payment_status ? ? ``,
                net_pay: e.netpay ? ? 0
            }));
            await E(`/kapi/v1/payroll/run/payout/${r}/${i}/bulk-manual-status/`, {
                new_status: s,
                employees: e
            }), n()
        } catch (e) {
            p(e instanceof Error ? e.message : `Bulk update failed`), u(!1)
        }
    }
    return (0, C.jsxs)(d, {
        open: !0,
        onOpenChange: e => {
            e || t()
        },
        icon: `≡`,
        title: `Bulk Status Update · ${e} employees`,
        size: `narrow`,
        footer: (0, C.jsxs)(C.Fragment, {
            children: [(0, C.jsx)(`button`, {
                className: `btn bs bsm`,
                type: `button`,
                onClick: t,
                disabled: l,
                children: `Cancel`
            }), (0, C.jsx)(`button`, {
                className: `btn bp bsm`,
                type: `button`,
                onClick: m,
                disabled: l,
                children: l ? `Saving…` : `✓ Save`
            })]
        }),
        children: [(0, C.jsxs)(`div`, {
            className: `mfield`,
            children: [(0, C.jsx)(`label`, {
                children: `New Status`
            }), (0, C.jsxs)(`select`, {
                className: `form-input f-select`,
                value: s,
                onChange: e => c(e.target.value),
                children: [(0, C.jsx)(`option`, {
                    value: ``,
                    children: `Select…`
                }), (0, C.jsx)(`option`, {
                    value: `Paid`,
                    children: `Paid`
                }), (0, C.jsx)(`option`, {
                    value: `Unpaid`,
                    children: `Unpaid`
                })]
            })]
        }), f && (0, C.jsx)(`div`, {
            style: {
                color: `var(--danger)`,
                fontSize: 12
            },
            children: f
        })]
    })
}

function k() {
    let e = ee.useSearch(),
        t = e.month,
        n = e.year,
        {
            data: r,
            isLoading: o,
            isError: s,
            refetch: c
        } = ne(t, n),
        l = i().user,
        u = !!l ? .isSettingsAdmin && (l.actualRole !== `partner` || l.isMultiCompany),
        [f, p] = (0, y.useState)(``),
        [m, h] = (0, y.useState)(``),
        [g, _] = (0, y.useState)(new Set),
        [v, b] = (0, y.useState)(!1),
        [x, S] = (0, y.useState)(!1),
        [te, re] = (0, y.useState)(``),
        [se, k] = (0, y.useState)(!1),
        [de, A] = (0, y.useState)(``),
        [fe, j] = (0, y.useState)(!1),
        [pe, me] = (0, y.useState)(!1),
        [he, ge] = (0, y.useState)(``),
        [_e, ve] = (0, y.useState)(!1),
        [ye, M] = (0, y.useState)(``),
        [N, P] = (0, y.useState)(null),
        [be, F] = (0, y.useState)(!1),
        [I, L] = (0, y.useState)(null),
        [R, xe] = (0, y.useState)(!1),
        [z, B] = (0, y.useState)(!1),
        Se = r ? .payout_details_list ? ? [],
        V = r ? .outstanding_emis ? ? !1,
        H = r ? .payout_enabled ? ? !1,
        U = r ? .token_valid ? ? !1,
        W = r ? .is_neft_window_open ? ? !0,
        G = !!r ? .bank_holiday,
        K = r ? .payment_status_count ? ? {},
        Ce = typeof r ? .balance == `string` ? parseFloat(r.balance) : r ? .balance ? ? 0,
        q = r ? .integration_category === `1`,
        we = H || (K.paid ? ? 0) > 0 || (K.initiated ? ? 0) > 0 || (K.failed ? ? 0) > 0 || (K.pending ? ? 0) > 0,
        J = (0, y.useMemo)(() => {
            let e = Se;
            if (f) {
                let t = f.toLowerCase();
                e = e.filter(e => `${e.first_name} ${e.last_name??``}`.toLowerCase().includes(t) || (e.employee_number ? ? ``).toLowerCase().includes(t) || (e.bank ? ? ``).toLowerCase().includes(t) || (e.department ? ? ``).toLowerCase().includes(t))
            }
            return m && (e = e.filter(e => (e.payment_mode ? ? `Bank Transfer`) === m)), e
        }, [Se, f, m]),
        [Y, Te] = (0, y.useState)(null),
        Ee = e => (e.payment_status ? ? ``).toLowerCase() === `unpaid` || !e.payment_status,
        X = (0, y.useMemo)(() => J.filter(Ee), [J]),
        Z = J.filter(e => g.has(e.uu)),
        De = Z.reduce((e, t) => {
            let n = V ? t.finalpay ? ? t.netpay ? ? 0 : t.netpay ? ? 0;
            return e + (typeof n == `string` ? Number(n.replace(/,/g, ``)) || 0 : n)
        }, 0),
        Q = Z.reduce((e, t) => {
            let n = t.finalpay_actual ? ? (V ? t.finalpay ? ? t.netpay ? ? 0 : t.netpay ? ? 0),
                r = typeof n == `string` ? Number(n.replace(/,/g, ``)) || 0 : n;
            return e + Math.round(r * 100)
        }, 0) / 100,
        $ = Z.filter(e => !e.paid_via_icici && q);

    function Oe() {
        g.size === X.length && X.length > 0 ? _(new Set) : _(new Set(X.map(e => e.uu)))
    }

    function ke(e) {
        _(t => {
            let n = new Set(t);
            return n.has(e) ? n.delete(e) : n.add(e), n
        })
    }
    async function Ae() {
        if (!(R || z)) {
            xe(!0), B(!0), window.setTimeout(() => B(!1), oe);
            try {
                await E(`/kapi/v1/payroll/run/payout/${t}/${n}/refresh-status/`, {}), c()
            } catch {
                c()
            } finally {
                xe(!1)
            }
        }
    }
    async function je() {
        if (g.size !== 0) {
            if (g.size > 50) {
                alert(`ICICI: Maximum 50 employees per payout.`);
                return
            }
            if (r ? .failed_message) {
                alert(r.failed_message);
                return
            }
            if (!U) {
                alert(`Token Expired! Please regenerate from bank integration settings.`);
                return
            }
            if (r ? .amount_validation === `1` && Q > Ce) {
                alert(`Insufficient balance to process this amount. Please check and try again.`);
                return
            }
            b(!0), await Me()
        }
    }
    async function Me() {
        A(``), S(!0);
        try {
            re((await E(`/kapi/v1/payroll/run/payout/${t}/${n}/generate-otp/`, {
                amount: Q
            })).uniqueid ? ? ``)
        } catch (e) {
            A(e instanceof Error ? e.message : `OTP generation failed`)
        } finally {
            S(!1)
        }
    }
    async function Ne(e) {
        k(!0), A(``);
        try {
            await E(`/kapi/v1/payroll/run/payout/${t}/${n}/process/`, {
                employees: Z.map(e => ({
                    uuid: e.uu
                })),
                otp: e,
                uniqueid: te
            }), b(!1), _(new Set), c()
        } catch (e) {
            A(e instanceof Error ? e.message : `Payout failed`)
        } finally {
            k(!1)
        }
    }
    async function Pe() {
        $.length !== 0 && (j(!0), await Fe())
    }
    async function Fe() {
        M(``), me(!0);
        try {
            ge((await E(`/kapi/v1/payroll/run/payout/${t}/${n}/generate-otp/`, {
                amount: De,
                imps: !0
            })).uniqueid ? ? ``)
        } catch (e) {
            M(e instanceof Error ? e.message : `OTP generation failed`)
        } finally {
            me(!1)
        }
    }
    async function Ie(e) {
        ve(!0), M(``);
        try {
            await E(`/kapi/v1/payroll/run/payout/${t}/${n}/imps-verify/`, {
                employees: $.map(e => ({
                    uuid: e.uu
                })),
                otp: e,
                uniqueid: he
            }), j(!1), _(new Set), c()
        } catch (e) {
            M(e instanceof Error ? e.message : `Verification failed`)
        } finally {
            ve(!1)
        }
    }
    let Le = (0, y.useCallback)(async e => {
            let r = new Map(J.map(e => [e.uu, e])),
                i = (Y ? Y.map(e => r.get(String(e))).filter(e => !!e) : J).map(e => ({
                    uuid: e.uu,
                    "net-pay": V ? e.finalpay ? ? e.netpay ? ? 0 : e.netpay ? ? 0,
                    current_status: e.payment_status ? ? ``,
                    month: t,
                    year: n
                }));
            if (!i.length) {
                L({
                    title: `Nothing to Export`,
                    message: `There are no employees to export for this cycle.`
                });
                return
            }
            try {
                L({
                    title: `Export Started`,
                    message: (await E(`/kapi/v1/payroll/run/payout/${t}/${n}/export/`, {
                        doc_type: e,
                        emp_data: i
                    })) ? .message ? ? `Bank advice export started. You can access the file from the File Manager once ready.`
                })
            } catch (e) {
                L({
                    title: `Export Failed`,
                    message: e instanceof Error ? e.message : `Export failed. Please try again.`
                })
            }
        }, [Y, J, V, t, n]),
        Re = (0, y.useMemo)(() => {
            let e = [{
                key: `__chk`,
                width: 44,
                sticky: `left`,
                label: (0, C.jsx)(`input`, {
                    type: `checkbox`,
                    checked: X.length > 0 && g.size === X.length,
                    disabled: X.length === 0,
                    onChange: Oe,
                    title: `Select all unpaid`,
                    style: {
                        display: `block`,
                        margin: `0 auto`,
                        cursor: `pointer`
                    }
                }),
                render: e => Ee(e) ? (0, C.jsx)(`input`, {
                    type: `checkbox`,
                    checked: g.has(e.uu),
                    onChange: () => ke(e.uu),
                    style: {
                        cursor: `pointer`
                    }
                }) : null
            }, {
                key: `__emp`,
                label: `Employee`,
                width: 200,
                sticky: `left`,
                sortable: !0,
                sortValue: e => `${e.first_name} ${e.last_name??``}`.trim(),
                render: e => {
                    let t = `${e.first_name} ${e.last_name??``}`.trim(),
                        n = t.split(` `).map(e => e[0]).join(``).slice(0, 2).toUpperCase();
                    return (0, C.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            gap: 9
                        },
                        children: [(0, C.jsx)(`div`, {
                            className: `av av-sm av${ae(t)}`,
                            style: {
                                flexShrink: 0
                            },
                            children: n
                        }), (0, C.jsx)(`span`, {
                            style: {
                                fontWeight: 500
                            },
                            children: t
                        })]
                    })
                }
            }, {
                key: `employee_number`,
                label: `ID`,
                width: 90,
                fallback: `—`,
                sortable: !0,
                filter: {
                    type: `text`,
                    placeholder: `ID…`
                },
                render: e => (0, C.jsx)(`span`, {
                    style: {
                        color: `var(--ink-muted)`,
                        fontWeight: 600,
                        fontSize: 12
                    },
                    children: e.employee_number || `—`
                })
            }, {
                key: `department`,
                label: `Department`,
                width: 150,
                fallback: `—`,
                sortable: !0,
                filter: {
                    type: `select`,
                    multi: !0,
                    options: `auto`
                },
                filterValue: e => e.department ? ? ``
            }, {
                key: `designation`,
                label: `Designation`,
                width: 150,
                fallback: `—`,
                sortable: !0,
                filter: {
                    type: `select`,
                    multi: !0,
                    options: `auto`
                },
                filterValue: e => e.designation ? ? ``
            }, {
                key: `location`,
                label: `Location`,
                width: 140,
                fallback: `—`,
                sortable: !0,
                filter: {
                    type: `select`,
                    multi: !0,
                    options: `auto`
                },
                filterValue: e => e.location ? ? ``
            }, {
                key: `payment_mode`,
                label: `Payment Mode`,
                width: 130,
                sortable: !0,
                filter: {
                    type: `select`,
                    multi: !0,
                    options: `auto`
                },
                filterValue: e => e.payment_mode || `Bank Transfer`,
                render: e => (0, C.jsx)(`span`, {
                    className: `chip ci`,
                    children: e.payment_mode || `Bank Transfer`
                })
            }, {
                key: `bank`,
                label: `Bank`,
                width: 150,
                fallback: `—`,
                sortable: !0,
                filter: {
                    type: `select`,
                    multi: !0,
                    options: `auto`
                },
                filterValue: e => e.bank ? ? ``,
                render: e => (0, C.jsx)(`span`, {
                    style: {
                        fontWeight: 600,
                        fontSize: 12.5
                    },
                    children: e.bank || `—`
                })
            }, {
                key: `ifsc`,
                label: `IFSC`,
                width: 120,
                fallback: `—`,
                sortable: !0,
                filter: {
                    type: `text`,
                    placeholder: `IFSC…`
                },
                render: e => (0, C.jsx)(`span`, {
                    style: {
                        fontFamily: `monospace`,
                        fontSize: 12
                    },
                    children: e.ifsc || `—`
                })
            }, {
                key: `account_number`,
                label: `Account No.`,
                width: 150,
                fallback: `—`,
                filter: {
                    type: `text`,
                    placeholder: `Account…`
                },
                render: e => (0, C.jsx)(`span`, {
                    style: {
                        fontFamily: `monospace`,
                        fontSize: 12
                    },
                    children: e.account_number || `—`
                })
            }, {
                key: `payout_date`,
                label: `Payout Date`,
                width: 110,
                fallback: `—`,
                sortable: !0,
                filter: {
                    type: `date`
                }
            }, {
                key: `utr`,
                label: `UTR No.`,
                width: 140,
                fallback: `—`,
                sortable: !0,
                filter: {
                    type: `text`,
                    placeholder: `UTR…`
                },
                render: e => (0, C.jsx)(`span`, {
                    style: {
                        fontFamily: `monospace`,
                        fontSize: 12
                    },
                    children: e.utr || `—`
                })
            }, {
                key: `transaction_details`,
                label: `Txn Details`,
                width: 150,
                fallback: `—`,
                filter: {
                    type: `text`,
                    placeholder: `Txn…`
                }
            }];
            return V ? e.push({
                key: `netpay`,
                label: `Net Pay`,
                width: 110,
                sortable: !0,
                sortValue: e => T(e.netpay),
                render: e => (0, C.jsx)(`span`, {
                    style: {
                        fontWeight: 600
                    },
                    children: w(e.netpay)
                })
            }, {
                key: `emipay`,
                label: `EMI`,
                width: 100,
                sortable: !0,
                sortValue: e => T(e.emipay),
                render: e => (0, C.jsx)(`span`, {
                    style: {
                        fontWeight: 600
                    },
                    children: w(e.emipay)
                })
            }, {
                key: `finalpay`,
                label: `Final Pay`,
                width: 110,
                sortable: !0,
                sortValue: e => T(e.finalpay),
                render: e => (0, C.jsx)(`span`, {
                    style: {
                        fontWeight: 700,
                        color: `var(--success)`
                    },
                    children: w(e.finalpay)
                })
            }, {
                key: `emi_status`,
                label: `EMI Status`,
                width: 110,
                sortable: !0,
                render: e => (0, C.jsx)(`span`, {
                    className: e.emi_status === `Paid` ? `chip cp` : `chip ca`,
                    children: e.emi_status || `—`
                })
            }) : e.push({
                key: `netpay`,
                label: `Net Pay`,
                width: 110,
                sortable: !0,
                sortValue: e => T(e.netpay),
                render: e => (0, C.jsx)(`span`, {
                    style: {
                        fontWeight: 700,
                        color: `var(--success)`
                    },
                    children: w(e.netpay)
                })
            }), e.push({
                key: `__status`,
                label: `Status`,
                width: 140,
                sticky: `right`,
                sortable: !0,
                sortValue: e => D(e.payment_status).label,
                filter: {
                    type: `select`,
                    multi: !0,
                    options: `auto`
                },
                filterValue: e => e.payment_status ? ? ``,
                render: e => {
                    let t = D(e.payment_status),
                        n = !H || (e.payment_status ? ? ``).toLowerCase() === `unpaid`,
                        r = e.paid_via_icici ? e.transaction_msg ? ? `` : ``;
                    return (0, C.jsx)(ce, {
                        cls: t.cls,
                        label: t.label,
                        tooltip: r,
                        canClick: n,
                        onClick: () => n && P(e)
                    })
                }
            }), e
        }, [J, g, V, H, X]);
    return s ? (0, C.jsxs)(`div`, {
        style: {
            display: `flex`,
            flexDirection: `column`,
            alignItems: `center`,
            padding: 48,
            gap: 12
        },
        children: [(0, C.jsx)(`div`, {
            style: {
                fontSize: 32
            },
            children: `⚠️`
        }), (0, C.jsx)(`div`, {
            style: {
                fontWeight: 700,
                fontSize: 14
            },
            children: `Failed to load payout data`
        }), (0, C.jsx)(`div`, {
            style: {
                fontSize: 12.5,
                color: `var(--ink-muted)`
            },
            children: `Could not reach the server.`
        }), (0, C.jsx)(`button`, {
            className: `btn bp bsm`,
            type: `button`,
            onClick: () => c(),
            children: `Retry`
        })]
    }) : (0, C.jsxs)(`div`, {
        children: [!o && (0, C.jsxs)(`div`, {
            className: `p2-card`,
            style: {
                padding: 14,
                marginBottom: 14,
                borderLeft: `3px solid ${H?`var(--info)`:`var(--warning)`}`
            },
            children: [(0, C.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `flex-start`,
                    gap: 11
                },
                children: [(0, C.jsx)(`div`, {
                    style: {
                        fontSize: 20
                    },
                    children: H ? `🪪` : `🏦`
                }), (0, C.jsxs)(`div`, {
                    style: {
                        flex: 1
                    },
                    children: [(0, C.jsx)(`div`, {
                        style: {
                            fontSize: 12.5,
                            fontWeight: 700
                        },
                        children: H ? `Payout KYC · Verified` : `Bank Integration Required`
                    }), (0, C.jsxs)(`div`, {
                        style: {
                            fontSize: 11.5,
                            color: `var(--ink-muted)`,
                            marginTop: 2,
                            lineHeight: 1.45
                        },
                        children: [H ? `Company PAN, GST & Certificate of Incorporation on file. Direct bank disbursal is enabled.` : r ? .payout_enabled_msg ? ? `Please setup ICICI bank integration before using payout features.`, !H && u && r ? .bank_integration_route && (0, C.jsxs)(C.Fragment, {
                            children: [` `, (0, C.jsx)(`a`, {
                                href: r.bank_integration_route,
                                target: `_blank`,
                                rel: `noreferrer`,
                                style: {
                                    color: `var(--accent)`
                                },
                                children: `Click Here`
                            })]
                        })]
                    }), H && r ? .failed_message && (0, C.jsx)(`div`, {
                        style: {
                            fontSize: 11.5,
                            color: `var(--danger)`,
                            marginTop: 4
                        },
                        children: r.failed_message
                    })]
                }), (0, C.jsx)(`span`, {
                    className: H ? `chip cp` : `chip ca`,
                    style: {
                        flexShrink: 0
                    },
                    children: H ? `KYC Complete` : `Setup Required`
                })]
            }), H && (0, C.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 18,
                    marginTop: 10,
                    flexWrap: `wrap`,
                    alignItems: `center`
                },
                children: [(0, C.jsxs)(`div`, {
                    style: {
                        fontSize: 12
                    },
                    children: [(0, C.jsx)(`span`, {
                        style: {
                            color: `var(--ink-muted)`,
                            fontWeight: 600
                        },
                        children: `NEFT Window: `
                    }), (0, C.jsx)(`span`, {
                        className: W ? `chip cp` : `chip cd`,
                        style: {
                            fontSize: 11
                        },
                        children: W ? `Open` : `Closed`
                    })]
                }), G && (0, C.jsx)(`span`, {
                    className: `chip ca`,
                    style: {
                        fontSize: 11
                    },
                    children: `Bank Holiday`
                })]
            })]
        }), !o && H && (!W || G) && (0, C.jsx)(`div`, {
            style: {
                textAlign: `center`,
                fontWeight: 700,
                fontSize: 13,
                color: `var(--ink-muted)`,
                marginBottom: 10
            },
            children: `Payouts are restricted between 6:30 PM and 1:30 AM and on bank holidays.`
        }), !o && H && W && !G && !U && (0, C.jsx)(`div`, {
            style: {
                textAlign: `center`,
                fontWeight: 700,
                fontSize: 13,
                color: `var(--danger)`,
                marginBottom: 10
            },
            children: `Token Expired! Please go to bank integration settings to generate a new token.`
        }), o ? (0, C.jsx)(`div`, {
            className: `ktbl-wrap`,
            children: (0, C.jsx)(`div`, {
                style: {
                    padding: 32,
                    display: `flex`,
                    flexDirection: `column`,
                    gap: 10
                },
                children: Array.from({
                    length: 8
                }).map((e, t) => (0, C.jsx)(`div`, {
                    className: `p2-shim`,
                    style: {
                        height: 38,
                        borderRadius: 8
                    }
                }, t))
            })
        }) : (0, C.jsx)(a, {
            columns: Re,
            data: J,
            rowKey: e => e.uu,
            onProcessedKeysChange: Te,
            height: 480,
            defaultPageSize: 25,
            toolbarLeading: (0, C.jsxs)(`span`, {
                className: `srch`,
                style: {
                    width: 240
                },
                children: [(0, C.jsxs)(`svg`, {
                    fill: `none`,
                    stroke: `currentColor`,
                    strokeWidth: `2`,
                    viewBox: `0 0 16 16`,
                    children: [(0, C.jsx)(`circle`, {
                        cx: `6.5`,
                        cy: `6.5`,
                        r: `5`
                    }), (0, C.jsx)(`path`, {
                        d: `M11 11l3 3`
                    })]
                }), (0, C.jsx)(`input`, {
                    type: `text`,
                    value: f,
                    onChange: e => {
                        p(e.target.value), _(new Set)
                    },
                    placeholder: `Search employee, bank, department…`
                })]
            }),
            toolbarActions: (0, C.jsxs)(`span`, {
                style: {
                    display: `flex`,
                    gap: 7,
                    alignItems: `center`
                },
                children: [g.size > 0 && (0, C.jsxs)(`span`, {
                    style: {
                        fontSize: 12,
                        color: `var(--ink-muted)`,
                        fontWeight: 600
                    },
                    children: [g.size, ` selected`]
                }), (0, C.jsxs)(`select`, {
                    className: `f-input f-select`,
                    value: m,
                    onChange: e => h(e.target.value),
                    style: {
                        width: `auto`,
                        padding: `5px 10px`,
                        fontSize: 12.5
                    },
                    children: [(0, C.jsx)(`option`, {
                        value: ``,
                        children: `All Payment Modes`
                    }), (0, C.jsx)(`option`, {
                        value: `Bank Transfer`,
                        children: `Bank Transfer`
                    }), (0, C.jsx)(`option`, {
                        value: `Cheque`,
                        children: `Cheque`
                    }), (0, C.jsx)(`option`, {
                        value: `Cash`,
                        children: `Cash`
                    })]
                }), (0, C.jsx)(`button`, {
                    className: `btn bs bsm`,
                    type: `button`,
                    onClick: Ae,
                    disabled: R || z,
                    title: z && !R ? `Status was just refreshed. Available again in 30 seconds.` : `Refresh ICICI transaction status`,
                    children: R ? `↻ Refreshing…` : `↻ Refresh Status`
                }), (0, C.jsxs)(`button`, {
                    className: `btn bs bsm`,
                    type: `button`,
                    onClick: () => F(!0),
                    disabled: g.size === 0,
                    title: g.size === 0 ? `Select at least one employee` : void 0,
                    children: [`✎ Bulk Status Update`, g.size > 0 ? ` (${g.size})` : ``]
                }), (0, C.jsx)(`span`, {
                    style: {
                        fontSize: 11.5,
                        fontWeight: 700,
                        color: `var(--ink-subtle)`
                    },
                    children: `Bank advice:`
                }), ie.map(e => (0, C.jsxs)(`button`, {
                    className: `btn bs bsm`,
                    type: `button`,
                    onClick: () => Le(e.key),
                    children: [e.label, ` ⬇`]
                }, e.key))]
            }),
            emptyState: (0, C.jsxs)(C.Fragment, {
                children: [(0, C.jsx)(`span`, {
                    style: {
                        fontSize: 32,
                        opacity: .4
                    },
                    children: `💸`
                }), (0, C.jsx)(`span`, {
                    children: `No employees found for this cycle.`
                })]
            }),
            filteredEmptyState: (0, C.jsxs)(C.Fragment, {
                children: [(0, C.jsx)(`span`, {
                    style: {
                        fontSize: 32,
                        opacity: .4
                    },
                    children: `🔍`
                }), (0, C.jsx)(`span`, {
                    children: `No results match your search.`
                })]
            }),
            isFiltering: !!(f || m)
        }), !o && we && (0, C.jsx)(`div`, {
            style: {
                display: `flex`,
                gap: 20,
                flexWrap: `wrap`,
                margin: `12px 0`,
                justifyContent: `center`
            },
            children: [{
                key: `paid`,
                label: `Paid`,
                cls: `chip cp`
            }, {
                key: `initiated`,
                label: `Initiated`,
                cls: `chip ca`
            }, {
                key: `failed`,
                label: `Failed`,
                cls: `chip cd`
            }, {
                key: `unpaid`,
                label: `Unpaid`,
                cls: `chip`
            }, {
                key: `pending`,
                label: `Pending`,
                cls: `chip ca`
            }, {
                key: `uncertain`,
                label: `Uncertain`,
                cls: `chip`
            }, {
                key: `approval_pending`,
                label: `Approval Pending`,
                cls: `chip ca`
            }].map(({
                key: e,
                label: t,
                cls: n
            }) => (0, C.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 6,
                    fontSize: 12.5
                },
                children: [(0, C.jsx)(`span`, {
                    className: n,
                    children: t
                }), (0, C.jsx)(`span`, {
                    style: {
                        fontWeight: 800,
                        fontSize: 14
                    },
                    children: K[e] ? ? 0
                })]
            }, e))
        }), (0, C.jsxs)(`div`, {
            style: {
                display: `flex`,
                justifyContent: `space-between`,
                alignItems: `center`,
                marginTop: 14,
                gap: 12,
                flexWrap: `wrap`
            },
            children: [(0, C.jsx)(`div`, {
                style: {
                    flex: 1,
                    minWidth: 140
                }
            }), (0, C.jsxs)(`div`, {
                style: {
                    flex: `0 0 auto`,
                    display: `flex`,
                    gap: 8
                },
                children: [q && $.length > 0 && (0, C.jsxs)(`button`, {
                    className: `btn bs bsm`,
                    type: `button`,
                    onClick: Pe,
                    children: [`✓ Verify Bank Accounts (`, $.length, `)`]
                }), H && (0, C.jsx)(`button`, {
                    className: `btn bp bsm`,
                    type: `button`,
                    disabled: g.size === 0 || !W || G || !U || q && $.length > 0,
                    onClick: je,
                    title: !W || G ? `NEFT window is closed` : U ? g.size === 0 ? `Select at least one employee` : q && $.length > 0 ? `Verify unverified bank accounts first` : void 0 : `Token expired`,
                    children: `⚡ Process Direct Payout`
                })]
            }), (0, C.jsxs)(`div`, {
                style: {
                    flex: 1,
                    minWidth: 140,
                    textAlign: `right`,
                    paddingRight: 64,
                    fontSize: 12,
                    color: `var(--ink-muted)`
                },
                children: [`Selected · `, (0, C.jsx)(`b`, {
                    style: {
                        color: `var(--success)`,
                        fontSize: 13
                    },
                    children: Q ? w(Q) : `₹0`
                }), ` `, (0, C.jsxs)(`span`, {
                    style: {
                        color: `var(--ink-subtle)`
                    },
                    children: [`(`, g.size, `)`]
                })]
            })]
        }), v && (0, C.jsx)(O, {
            title: `Payout OTP`,
            generating: x,
            generatingMsg: `Sending OTP to registered mobile…`,
            onClose: () => {
                b(!1), A(``)
            },
            onSubmit: Ne,
            onResend: Me,
            submitting: se,
            error: de
        }), fe && (0, C.jsx)(O, {
            title: `Verify Bank Account — OTP`,
            generating: pe,
            generatingMsg: `Sending OTP for IMPS verification…`,
            onClose: () => {
                j(!1), M(``)
            },
            onSubmit: Ie,
            onResend: Fe,
            submitting: _e,
            error: ye
        }), N && (0, C.jsx)(le, {
            emp: N,
            currentStatus: N.payment_status ? ? `UnPaid`,
            month: t,
            year: n,
            onClose: () => P(null),
            onSaved: () => {
                P(null), c()
            }
        }), be && (0, C.jsx)(ue, {
            empCount: g.size,
            selected: g,
            employees: J,
            month: t,
            year: n,
            onClose: () => F(!1),
            onSaved: () => {
                F(!1), _(new Set), c()
            }
        }), I && (0, C.jsx)(d, {
            open: !0,
            onOpenChange: e => {
                e || L(null)
            },
            icon: `📄`,
            title: I.title,
            size: `narrow`,
            footer: (0, C.jsx)(`button`, {
                className: `btn bp`,
                type: `button`,
                onClick: () => L(null),
                children: `OK`
            }),
            children: (0, C.jsx)(`p`, {
                style: {
                    fontSize: 13,
                    lineHeight: 1.5,
                    color: `var(--ink)`,
                    margin: 0
                },
                children: I.message
            })
        })]
    })
}
var de = k;
export {
    de as component
};