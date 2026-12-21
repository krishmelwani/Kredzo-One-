import {
    i as e
} from "./chunk-aKtaBQYM.js";
import {
    t
} from "./react-DxZHKUKd.js";
import {
    t as n
} from "./link-5quioLes.js";
import {
    t as r
} from "./jsx-runtime-BqYSgJeI.js";
import {
    t as i
} from "./react-dom-rMUovVdx.js";
import {
    t as a
} from "./useRouterState-BgxL1LA3.js";
import {
    T as o,
    p as s,
    t as c
} from "./useQuery-DNYBQ5CA.js";
import {
    t as l
} from "./useMutation-BkznPyBG.js";
import {
    n as u
} from "./client-CDgxSnfv.js";
import {
    n as d
} from "./Toast-3fL0CG5X.js";
import {
    _ as f,
    o as p
} from "./ui-DNbO7hJK.js";
import {
    t as m
} from "./ConfirmDialog-DgihC2Up.js";
import {
    t as h
} from "./Modal-C3p2NS52.js";
import {
    _ as g,
    d as _,
    f as v,
    h as y,
    m as b,
    o as x,
    s as S
} from "./schemas-0EXweDvc.js";
import {
    a as C,
    c as w,
    d as T,
    h as E,
    l as D,
    n as O,
    t as k
} from "./schemas-IsLlSFHx.js";
import {
    n as A
} from "./anchors-4hyAoLnb.js";
import {
    t as j
} from "./useDebounce-DbuPVcLN.js";
import {
    f as M,
    s as N
} from "./use-scheduled-pay-items-B2ZbYG5l.js";
import {
    An as P,
    Ar as F,
    Cn as I,
    Cr as ee,
    Da as L,
    Dr as R,
    Er as z,
    Fr as B,
    Ir as V,
    Mr as H,
    Nr as te,
    On as U,
    Or as W,
    Pr as ne,
    Sn as re,
    Sr as ie,
    Tn as ae,
    Tr as oe,
    br as se,
    jn as ce,
    jr as le,
    kr as ue,
    wn as de,
    wr as fe,
    xr as pe,
    yr as G
} from "./index-BxvwRR6o.js";
import {
    t as me
} from "./KaiRunActivityStrip-BX6tkCS4.js";
import {
    i as he,
    r as ge,
    t as _e
} from "./run-steps-ELS_ghsk.js";
import {
    n as ve,
    t as ye
} from "./use-run-attendance-io-Bcs-sglL.js";
var K = r(),
    be = e(i(), 1),
    q = e(t(), 1);

function xe() {
    return a({
        select: e => e.location.state.__TSR_key ? ? e.location.state.key
    })
}

function Se(e, t, n) {
    let [r, i] = (0, q.useState)(e ? ? t);
    return (0, q.useEffect)(() => {
        e && i(e)
    }, [e, n]), [r, i]
}
async function Ce(e, t) {
    let n = e && t ? `?month=${e}&year=${t}` : ``,
        r = await fetch(`/kapi/v1/payroll/core/admin/run/overview/${n}`, {
            credentials: `include`
        });
    if (!r.ok) throw Error(`Failed to fetch run overview`);
    let i = await r.json();
    return T.parse(i.data)
}

function we(e, t) {
    return c({
        queryKey: [`payroll`, `admin`, `run`, `overview`, e, t],
        queryFn: () => Ce(e, t),
        staleTime: 6e4,
        enabled: !!(e && t)
    })
}
async function Te(e) {
    let t = await fetch(e, {
        credentials: `include`
    });
    if (!t.ok) throw Error(`Failed: ${e}`);
    return (await t.json()).data
}

function Ee(e) {
    let t = e.sort[0],
        n = {};
    for (let t of e.conditions) t.op === `between` && (n[t.field] = {
        min: t.value || void 0,
        max: t.value2 || void 0
    });
    return {
        page: e.page + 1,
        page_size: e.pageSize,
        search: e.search || void 0,
        sort: t ? .key,
        order: t ? .dir,
        ranges: Object.keys(n).length ? n : void 0
    }
}

function De(e) {
    let t = new URLSearchParams;
    t.set(`page`, String(e.page)), t.set(`page_size`, String(e.page_size)), e.search && t.set(`search`, e.search), e.sort && (t.set(`sort`, e.sort), t.set(`order`, e.order ? ? `asc`));
    for (let [n, r] of Object.entries(e.ranges ? ? {})) r.min != null && r.min !== `` && t.set(`f_${n}_min`, r.min), r.max != null && r.max !== `` && t.set(`f_${n}_max`, r.max);
    return t.toString()
}

function Oe(e, t, n) {
    return c({
        queryKey: [`payroll`, `run`, `attendance`, e, t, n],
        queryFn: () => Te(`/kapi/v1/payroll/run/attendance/${e}/${t}/?${De(n)}`).then(e => C.parse(e)),
        enabled: !!(e && t),
        placeholderData: o,
        staleTime: 3e4
    })
}

function ke(e, t) {
    return c({
        queryKey: [`payroll`, `run`, `attendance`, e, t, `absent-without-rule`],
        queryFn: () => Te(`/kapi/v1/payroll/run/attendance/${e}/${t}/absent-without-rule/`).then(e => k.parse(e).results),
        enabled: !!(e && t),
        staleTime: 3e4
    })
}

function Ae(e, t, n) {
    return c({
        queryKey: [`payroll`, `run`, `leave`, e, t, n],
        queryFn: () => Te(`/kapi/v1/payroll/run/leave/${e}/${t}/?${De(n)}`).then(e => w.parse(e)),
        enabled: !!(e && t),
        placeholderData: o,
        staleTime: 3e4
    })
}

function je(e, t) {
    let n = s();
    return l({
        mutationFn: ({
            leaveUu: e,
            action: t
        }) => u(`/kapi/v1/payroll/run/leave/${e}/action/`, {
            method: `PATCH`,
            body: JSON.stringify({
                action: t
            })
        }),
        onSuccess: () => {
            n.invalidateQueries({
                queryKey: [`payroll`, `run`, `leave`, e, t]
            })
        }
    })
}

function Me(e, t, n) {
    return c({
        queryKey: [`payroll`, `run`, `overtime`, e, t, n],
        queryFn: () => Te(`/kapi/v1/payroll/run/overtime/${e}/${t}/?${De(n)}`).then(e => D.parse(e)),
        enabled: !!(e && t),
        placeholderData: o,
        staleTime: 3e4
    })
}

function Ne(e, t) {
    let n = s();
    return l({
        mutationFn: ({
            employeeUu: n,
            overtimeHours: r
        }) => u(`/kapi/v1/payroll/run/overtime/${e}/${t}/`, {
            method: `PATCH`,
            body: JSON.stringify({
                employee_uu: n,
                overtime_hours: r
            })
        }),
        onSuccess: () => {
            n.invalidateQueries({
                queryKey: [`payroll`, `run`, `overtime`, e, t]
            })
        }
    })
}

function Pe(e, t) {
    let n = s();
    return l({
        mutationFn: ({
            employeeUu: n,
            lop: r
        }) => u(`/kapi/v1/payroll/run/pay-register/${e}/${t}/lop/`, {
            method: `PUT`,
            body: JSON.stringify({
                uuid: n,
                lop: r
            })
        }),
        onSuccess: () => {
            n.invalidateQueries({
                queryKey: [`payroll`, `run`, `attendance`, e, t]
            }), B(n, e, t)
        }
    })
}

function Fe(e, t, n) {
    let r = n;
    if (t) {
        let e = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/.exec(t);
        e ? .[1] && (r = e[1].replace(/['"]/g, ``))
    }
    let i = URL.createObjectURL(e),
        a = document.createElement(`a`);
    a.href = i, a.download = r, document.body.appendChild(a), a.click(), a.remove(), setTimeout(() => URL.revokeObjectURL(i), 100)
}

function Ie() {
    let e = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]*)/);
    return e ? decodeURIComponent(e[1]) : ``
}
async function Le(e, t) {
    let n = await fetch(`/kapi/v1/payroll/run/variable/${e}/${t}/template/`, {
        method: `GET`,
        credentials: `include`
    });
    if (!n.ok) throw Error(`Failed to download template`);
    Fe(await n.blob(), n.headers.get(`Content-Disposition`), `variable_template.xlsx`)
}
async function Re(e, t, n) {
    let r = new FormData;
    r.append(`file`, e);
    let i = await fetch(`/kapi/v1/payroll/run/variable/${t}/${n}/import/`, {
            method: `POST`,
            credentials: `include`,
            headers: {
                "X-CSRFToken": Ie()
            },
            body: r
        }),
        a = await i.json().catch(() => ({}));
    if (!i.ok) throw Error(a ? .error ? .message || a ? .message || `Import failed`);
    return a ? .data ? .message ? ? `Import submitted.`
}
async function ze(e, t) {
    let n = await fetch(`/kapi/v1/payroll/run/variable/${e}/${t}/export/`, {
            method: `POST`,
            credentials: `include`,
            headers: {
                "Content-Type": `application/json`,
                "X-CSRFToken": Ie()
            },
            body: JSON.stringify({})
        }),
        r = await n.json().catch(() => ({}));
    if (!n.ok) throw Error(r ? .error ? .message || r ? .message || `Export failed`);
    return r ? .data ? .message ? ? `Export started. You can access the file from the File Manager once ready.`
}
var Be = /^\d+(\.[0-5]\d)?$/;

function Ve(e) {
    let t = Number(e ? ? 0);
    return Number.isFinite(t) ? t.toFixed(2) : `0.00`
}

function He(e) {
    let t = String(e ? ? ``).trim();
    return t === `` ? `Required` : Be.test(t) ? null : `Use hours.minutes (minutes 00–59), e.g. 21.30`
}
var Ue = e => Math.round(e * 100) / 100,
    We = e => e.possible_working_days ? ? e.working_days ? ? 0,
    Ge = e => Math.max(0, Ue(We(e) - (e.lop ? ? 0)));

function Ke(e, t, n) {
    let r = n;
    if (t) {
        let e = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/.exec(t);
        e ? .[1] && (r = e[1].replace(/['"]/g, ``))
    }
    let i = URL.createObjectURL(e),
        a = document.createElement(`a`);
    a.href = i, a.download = r, document.body.appendChild(a), a.click(), a.remove(), setTimeout(() => URL.revokeObjectURL(i), 100)
}

function qe() {
    let e = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]*)/);
    return e ? decodeURIComponent(e[1]) : ``
}
async function Je(e, t) {
    let n = await fetch(e, {
        method: `GET`,
        credentials: `include`
    });
    if (!n.ok) throw Error(`Failed to download template`);
    Ke(await n.blob(), n.headers.get(`Content-Disposition`), t)
}
async function Ye(e, t) {
    let n = new FormData;
    n.append(`file`, t);
    let r = await fetch(e, {
            method: `POST`,
            credentials: `include`,
            headers: {
                "X-CSRFToken": qe()
            },
            body: n
        }),
        i = await r.json().catch(() => ({}));
    if (!r.ok) throw Error(i ? .error ? .message || i ? .message || `Import failed`);
    return i ? .data ? .message ? ? `Import submitted.`
}
async function J(e) {
    let t = await fetch(e, {
            method: `POST`,
            credentials: `include`,
            headers: {
                "Content-Type": `application/json`,
                "X-CSRFToken": qe()
            },
            body: JSON.stringify({})
        }),
        n = await t.json().catch(() => ({}));
    if (!t.ok) throw Error(n ? .error ? .message || n ? .message || `Export failed`);
    return n ? .data ? .message ? ? `Export started. You can access the file from the File Manager once ready.`
}
var Y = (e, t, n) => `/kapi/v1/payroll/run/${e}/${t}/${n}`,
    Xe = (e, t) => J(`${Y(`attendance`,e,t)}/export/`),
    Ze = (e, t) => J(`${Y(`leave`,e,t)}/export/`),
    Qe = (e, t) => J(`${Y(`overtime`,e,t)}/export/`),
    $e = (e, t) => Je(`${Y(`overtime`,e,t)}/template/`, `overtime_template.xlsx`),
    et = (e, t, n) => Ye(`${Y(`overtime`,t,n)}/import/`, e),
    tt = (e, t) => J(`${Y(`adhoc`,e,t)}/export/`),
    nt = (e, t) => Je(`${Y(`adhoc`,e,t)}/template/`, `adhoc_template.xlsx`),
    rt = (e, t, n) => Ye(`${Y(`adhoc`,t,n)}/import/`, e),
    it = (e, t) => J(`${Y(`tax-override`,e,t)}/export/`),
    at = (e, t) => Je(`${Y(`tax-override`,e,t)}/template/`, `income_tax_override_template.xlsx`),
    ot = (e, t, n) => Ye(`${Y(`tax-override`,t,n)}/import/`, e),
    st = (e, t) => J(`${Y(`pt-override`,e,t)}/export/`),
    ct = (e, t) => Je(`${Y(`pt-override`,e,t)}/template/`, `pt_override_template.xlsx`),
    lt = (e, t, n) => Ye(`${Y(`pt-override`,t,n)}/import/`, e),
    ut = (e, t) => J(`${Y(`salary-on-hold`,e,t)}/export/`),
    dt = (e, t, n) => J(`/kapi/v1/payroll/run/wage/${e}/${t}/${n}/export/`),
    ft = (e, t, n) => Je(`/kapi/v1/payroll/run/wage/${e}/${t}/${n}/template/`, `${e}_wage_template.xlsx`),
    pt = (e, t, n, r) => Ye(`/kapi/v1/payroll/run/wage/${e}/${n}/${r}/import/`, t);
async function mt(e) {
    let t = await fetch(e, {
        credentials: `include`
    });
    if (!t.ok) throw Error(`Failed: ${e}`);
    return (await t.json()).data
}

function ht(e, t, n) {
    return c({
        queryKey: [`payroll`, `run`, `variable`, e, t, n],
        queryFn: () => mt(`/kapi/v1/payroll/run/variable/${e}/${t}/?${se(n)}`).then(e => E.parse(e)),
        enabled: !!(e && t),
        placeholderData: o,
        staleTime: 3e4
    })
}

function gt(e, t, n) {
    return c({
        queryKey: [`payroll`, `run`, `adhoc`, e, t, n],
        queryFn: () => mt(`/kapi/v1/payroll/run/adhoc/${e}/${t}/?${se(n)}`).then(e => O.parse(e)),
        enabled: !!(e && t),
        placeholderData: o,
        staleTime: 3e4
    })
}

function _t(e, t) {
    let n = s();
    return l({
        mutationFn: ({
            employeeUu: n,
            bonusId: r,
            amount: i,
            payStatus: a
        }) => u(`/kapi/v1/payroll/run/variable/${e}/${t}/`, {
            method: `PATCH`,
            body: JSON.stringify({
                employee_uu: n,
                bonus_id: r,
                amount: i,
                pay_status: a
            })
        }),
        onSuccess: () => {
            n.invalidateQueries({
                queryKey: [`payroll`, `run`, `variable`, e, t]
            }), B(n, e, t)
        }
    })
}

function vt(e, t) {
    let n = s();
    return l({
        mutationFn: ({
            uu: n,
            amount: r,
            paymentType: i
        }) => u(`/kapi/v1/payroll/run/adhoc/${e}/${t}/`, {
            method: `PATCH`,
            body: JSON.stringify({
                uu: n,
                amount: r,
                payment_type: i
            })
        }),
        onSuccess: () => {
            n.invalidateQueries({
                queryKey: [`payroll`, `run`, `adhoc`, e, t]
            }), B(n, e, t)
        }
    })
}

function yt(e, t) {
    let n = s();
    return l({
        mutationFn: async n => (await u(`/kapi/v1/payroll/run/adhoc/${e}/${t}/`, {
            method: `DELETE`,
            body: JSON.stringify(n)
        })) ? .data ? .message ? ? `Deleted.`,
        onSuccess: () => {
            n.invalidateQueries({
                queryKey: [`payroll`, `run`, `adhoc`, e, t]
            }), B(n, e, t)
        }
    })
}

function bt(e, t) {
    let n = s();
    return l({
        mutationFn: async n => (await u(`/kapi/v1/payroll/run/adhoc/${e}/${t}/`, {
            method: `POST`,
            body: JSON.stringify(n)
        })) ? .data ? ? {},
        onSuccess: () => {
            n.invalidateQueries({
                queryKey: [`payroll`, `run`, `adhoc`]
            }), B(n, e, t)
        }
    })
}
var xt = [`Jan`, `Feb`, `Mar`, `Apr`, `May`, `Jun`, `Jul`, `Aug`, `Sep`, `Oct`, `Nov`, `Dec`];

function St(e, t) {
    return `${xt[e-1]} ${String(t%100).padStart(2,`0`)}`
}

function Ct(e, t) {
    if (!e || !t || e < 1 || e > 12) return [];
    let n = e >= 4 ? t + 2 : t + 1,
        r = [],
        i = e,
        a = t;
    for (; a < n || a === n && i <= 3;) r.push({
        value: `${String(i).padStart(2,`0`)}/${a}`,
        label: St(i, a)
    }), i += 1, i > 12 && (i = 1, a += 1);
    return r
}

function wt(e) {
    let t = e.trim();
    return /^[0-9]{1,8}(\.[0-9]{1,4})?$/.test(t) && Number(t) > 0
}

function Tt(e) {
    let t = e.trim();
    return t ? t.length > 50 ? `Component name must be 50 characters or fewer.` : /^[=+\-@]/.test(t) ? `Component name can't start with = + - or @.` : /[\u0000-\u001f\u007f]/.test(t) ? `Component name can't contain tabs or line breaks.` : `` : `Component name is required.`
}

function Et(e) {
    let t = {
        employee_uu: e.employeeUu,
        amount: Number(e.amount.trim()),
        payment_type: e.paymentType
    };
    return e.componentUu ? t.component_uu = e.componentUu : t.component_name = (e.componentName ? ? ``).trim(), e.frequency === `recurring` && e.till && (t.till = e.till), t
}

function Dt(e) {
    let t = e ? .created;
    if (!Array.isArray(t)) return null;
    let n = Array.isArray(e ? .skipped) ? e.skipped : [],
        r = t.length,
        i;
    if (r === 0) i = `No months added`;
    else {
        let e = St(t[0].month, t[0].year),
            n = St(t[r - 1].month, t[r - 1].year),
            a = r === 1 ? e : `${e} – ${n}`;
        i = `Added for ${r} month${r===1?``:`s`} (${a})`
    }
    if (!n.length) return {
        variant: `success`,
        title: i
    };
    let a = n.map(e => `${St(e.month,e.year)}${e.reason?` (${e.reason})`:``}`).join(`, `);
    return {
        variant: `warning`,
        title: i,
        description: `Skipped: ${a}`
    }
}

function Ot({
    employee: e,
    month: t,
    year: n,
    onClose: r
}) {
    let i = ae(e ? .uu ? ? null, t, n),
        a = {
            padding: `6px 10px`,
            textAlign: `left`,
            whiteSpace: `nowrap`
        },
        o = i.data ? Object.values(i.data.totals).filter(e => Number(e.days) > 0) : [];
    return (0, K.jsx)(h, {
        open: !!e,
        onOpenChange: e => {
            e || r()
        },
        icon: `💰`,
        title: `Off-day work pay — ${e?.name??``}`,
        subtitle: t && n ? `${re[t-1]} ${n} payroll. Approve or reject days in Attendance → Logs → Off-day Work.` : void 0,
        footer: (0, K.jsx)(`button`, {
            type: `button`,
            className: `btn bs`,
            onClick: r,
            children: `Close`
        }),
        children: i.isLoading ? (0, K.jsx)(`div`, {
            style: {
                fontSize: 13,
                color: `var(--ink-muted)`
            },
            children: `Loading…`
        }) : i.isError ? (0, K.jsx)(`div`, {
            style: {
                fontSize: 13,
                color: `var(--danger)`
            },
            children: `Couldn’t load the breakdown.`
        }) : i.data ? .days.length ? (0, K.jsxs)(K.Fragment, {
            children: [(0, K.jsx)(`div`, {
                style: {
                    display: `flex`,
                    gap: 16,
                    marginBottom: 10,
                    fontSize: 12.5
                },
                children: o.map(e => (0, K.jsxs)(`div`, {
                    children: [(0, K.jsx)(`b`, {
                        children: e.line
                    }), `: `, Number(e.days), ` day`, Number(e.days) === 1 ? `` : `s`, ` · `, de(e.amount)]
                }, e.line))
            }), (0, K.jsxs)(`table`, {
                style: {
                    width: `100%`,
                    borderCollapse: `collapse`,
                    fontSize: 12.5
                },
                "data-testid": `off-day-breakdown`,
                children: [(0, K.jsx)(`thead`, {
                    children: (0, K.jsxs)(`tr`, {
                        style: {
                            color: `var(--ink-muted)`
                        },
                        children: [(0, K.jsx)(`th`, {
                            style: a,
                            children: `Date`
                        }), (0, K.jsx)(`th`, {
                            style: a,
                            children: `Day`
                        }), (0, K.jsx)(`th`, {
                            style: a,
                            children: `Value`
                        }), (0, K.jsx)(`th`, {
                            style: a,
                            children: `Day rate`
                        }), (0, K.jsx)(`th`, {
                            style: a,
                            children: `Multiplier`
                        }), (0, K.jsx)(`th`, {
                            style: { ...a,
                                textAlign: `right`
                            },
                            children: `Amount`
                        })]
                    })
                }), (0, K.jsx)(`tbody`, {
                    children: i.data.days.map(e => (0, K.jsxs)(`tr`, {
                        style: {
                            borderTop: `1px solid var(--line, rgba(15,18,30,.08))`
                        },
                        children: [(0, K.jsx)(`td`, {
                            style: a,
                            children: I(e.date)
                        }), (0, K.jsx)(`td`, {
                            style: a,
                            children: e.day_kind === `holiday` ? `Holiday` : `Weekly off`
                        }), (0, K.jsx)(`td`, {
                            style: a,
                            children: Number(e.day_value) === .5 ? `Half day` : `Full day`
                        }), (0, K.jsx)(`td`, {
                            style: a,
                            children: e.day_rate ? de(e.day_rate) : `—`
                        }), (0, K.jsxs)(`td`, {
                            style: a,
                            children: [`×`, Number(e.multiplier)]
                        }), (0, K.jsx)(`td`, {
                            style: { ...a,
                                textAlign: `right`,
                                fontWeight: 700
                            },
                            children: de(e.paid_amount)
                        })]
                    }, e.uu))
                })]
            })]
        }) : (0, K.jsx)(`div`, {
            style: {
                fontSize: 13,
                color: `var(--ink-muted)`
            },
            children: `No off-day work is priced into this month.`
        })
    })
}
var kt = (e, t, n) => `/kapi/v1/payroll/run/${e}/${t}/${n}/`,
    At = {
        id: _().int(),
        employee_uu: y(),
        employee_number: y(),
        employee_name: y(),
        from_month: _().int(),
        from_month_name: y(),
        from_year: _().int(),
        amount: y(),
        warnings: x(y())
    },
    jt = v({ ...At,
        no_of_days: y(),
        components: b(y(), g())
    }),
    Mt = v({ ...At,
        to_month: _().int(),
        to_month_name: y(),
        to_year: _().int(),
        components: x(g())
    }),
    Nt = {
        employee_uu: y(),
        employee_name: y(),
        employee_number: y()
    },
    Pt = v({ ...Nt,
        sources: x(v({
            month: _().int(),
            year: _().int(),
            available: y(),
            total: y()
        }))
    }),
    Ft = v({ ...Nt,
        eff_month: _().int(),
        eff_year: _().int()
    }),
    It = v({
        run_payroll_complete: S(),
        results: x(jt),
        eligible: x(Pt)
    }),
    Lt = v({
        run_payroll_complete: S(),
        results: x(Mt),
        eligible: x(Ft)
    });
async function Rt(e) {
    return (await u(e)).data
}

function zt(e, t) {
    return c({
        queryKey: [`payroll`, `run`, `lop-arrears`, e, t],
        queryFn: async () => It.parse(await Rt(kt(`lop-arrears`, e, t))),
        enabled: !!e && !!t
    })
}

function Bt(e, t) {
    return c({
        queryKey: [`payroll`, `run`, `salary-revision-arrears`, e, t],
        queryFn: async () => Lt.parse(await Rt(kt(`salary-revision-arrears`, e, t))),
        enabled: !!e && !!t
    })
}

function Vt(e, t, n) {
    let r = s();
    return l({
        mutationFn: r => u(r.method === `POST` ? kt(e, t, n) : `${kt(e,t,n)}${r.id}/`, {
            method: r.method,
            body: r.method === `DELETE` ? void 0 : JSON.stringify(r.body)
        }),
        onSuccess: () => {
            r.invalidateQueries({
                queryKey: [`payroll`, `run`, e, t, n]
            }), r.invalidateQueries({
                queryKey: [`payroll`, `pay-register`, t, n]
            })
        }
    })
}
async function Ht(e, t, n, r) {
    return (await u(`${kt(e,t,n)}export/`, {
        method: `POST`,
        body: JSON.stringify(r ? .length ? {
            uuids: r
        } : {})
    })) ? .data ? .message ? ? `Export started. You can access the file from the File Manager once ready.`
}
var Ut = [`Jan`, `Feb`, `Mar`, `Apr`, `May`, `Jun`, `Jul`, `Aug`, `Sep`, `Oct`, `Nov`, `Dec`],
    Wt = e => Number(String(e ? ? ``).replace(/,/g, ``)),
    Gt = e => {
        let t = Wt(e);
        return String(e ? ? ``).trim() !== `` && Number.isFinite(t) ? t.toLocaleString(`en-IN`) : `—`
    };
async function Kt(e, t, n) {
    let r = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]*)/) ? .[1] ? ? ``,
        i = await fetch(`/payroll/run_payroll/copy_override/`, {
            method: `POST`,
            credentials: `include`,
            headers: {
                "Content-Type": `application/json`,
                "X-CSRFToken": r
            },
            body: JSON.stringify({
                month: Ut[t - 1],
                year: n,
                type: e
            })
        });
    if (!i.ok) {
        let e = await i.json().catch(() => null);
        throw Error(e ? .responseText || `Copy failed (HTTP ${i.status}).`)
    }
    let a = await i.json().catch(() => null);
    if (a && a.success === !1) throw Error(a.responseText || `Nothing was copied.`);
    if (!a || a.success !== !0) throw Error(`Nothing was copied. Reload the page and try again.`)
}

function X({
    width: e = `100%`,
    height: t = 12
}) {
    return (0, K.jsx)(`div`, {
        style: {
            width: e,
            height: t,
            borderRadius: 6,
            background: `rgba(91,91,255,.07)`,
            overflow: `hidden`,
            position: `relative`
        },
        children: (0, K.jsx)(`div`, {
            style: {
                position: `absolute`,
                inset: 0,
                background: `linear-gradient(90deg,transparent 0%,rgba(255,255,255,.55) 50%,transparent 100%)`,
                animation: `ktbl-shimmer 1.4s ease-in-out infinite`
            }
        })
    })
}

function qt() {
    return (0, K.jsxs)(`span`, {
        style: {
            display: `inline-flex`,
            alignItems: `center`,
            gap: 4,
            padding: `2px 8px`,
            borderRadius: 20,
            fontSize: 10.5,
            fontWeight: 700,
            background: `rgba(91,91,255,.12)`,
            color: `var(--accent)`,
            whiteSpace: `nowrap`
        },
        children: [(0, K.jsx)(`span`, {
            style: {
                width: 7,
                height: 7,
                border: `2px solid currentColor`,
                borderTopColor: `transparent`,
                borderRadius: `50%`,
                display: `inline-block`,
                animation: `rv-calc-spin .7s linear infinite`
            }
        }), `Calculating…`]
    })
}

function Z({
    rows: e = 8,
    cols: t = 6
}) {
    return (0, K.jsxs)(`div`, {
        className: `ktbl-wrap`,
        children: [(0, K.jsx)(`div`, {
            style: {
                display: `flex`,
                gap: 0,
                padding: `11px 14px`,
                borderBottom: `1px solid rgba(15,18,30,.08)`,
                background: `rgb(250,250,252)`
            },
            children: Array.from({
                length: t
            }).map((e, t) => (0, K.jsx)(`div`, {
                style: {
                    flex: t === 1 ? 2 : 1,
                    paddingRight: 24
                },
                children: (0, K.jsx)(X, {
                    height: 10,
                    width: `60%`
                })
            }, t))
        }), Array.from({
            length: e
        }).map((e, n) => (0, K.jsx)(`div`, {
            style: {
                display: `flex`,
                gap: 0,
                padding: `13px 14px`,
                borderBottom: `1px solid rgba(255,255,255,.4)`
            },
            children: Array.from({
                length: t
            }).map((e, t) => (0, K.jsx)(`div`, {
                style: {
                    flex: t === 1 ? 2 : 1,
                    paddingRight: 24
                },
                children: t === 1 ? (0, K.jsx)(X, {
                    width: `70%`
                }) : (0, K.jsx)(X, {
                    width: `${55+n*t*7%35}%`
                })
            }, t))
        }, n)), (0, K.jsxs)(`div`, {
            style: {
                padding: `10px 14px`,
                borderTop: `1px solid rgba(255,255,255,.5)`,
                background: `rgba(255,255,255,.4)`,
                display: `flex`,
                justifyContent: `space-between`,
                alignItems: `center`
            },
            children: [(0, K.jsx)(X, {
                width: 120,
                height: 10
            }), (0, K.jsx)(`div`, {
                style: {
                    display: `flex`,
                    gap: 6
                },
                children: Array.from({
                    length: 5
                }).map((e, t) => (0, K.jsx)(X, {
                    width: 28,
                    height: 28
                }, t))
            }), (0, K.jsx)(X, {
                width: 80,
                height: 10
            })]
        })]
    })
}

function Jt({
    tabs: e,
    active: t,
    onChange: n
}) {
    return (0, K.jsx)(`div`, {
        className: `p2-subrow`,
        ...A(`payroll.runInputs`),
        children: e.map(e => (0, K.jsxs)(`button`, {
            type: `button`,
            className: `p2-stab${t===e.id?` active`:``}`,
            onClick: () => n(e.id),
            children: [e.label, e.dot && (0, K.jsx)(`span`, {
                className: `p2-stab-n p2-stab-${e.dot}`,
                children: `●`
            })]
        }, e.id))
    })
}

function Yt({
    tabs: e,
    active: t,
    onChange: n
}) {
    return (0, K.jsx)(`div`, {
        className: `p2-itabs`,
        children: e.map(e => (0, K.jsx)(`button`, {
            type: `button`,
            className: `p2-itab${t===e.id?` active`:``}`,
            onClick: () => n(e.id),
            children: e.label
        }, e.id))
    })
}

function Xt({
    cols: e
}) {
    return (0, K.jsx)(`div`, {
        className: `p2-kpi`,
        style: {
            gridTemplateColumns: `repeat(${e},1fr)`,
            marginBottom: 12
        },
        children: Array.from({
            length: e
        }).map((e, t) => (0, K.jsxs)(`div`, {
            className: `p2-kpi-tile`,
            children: [(0, K.jsx)(`div`, {
                className: `p2-shim`,
                style: {
                    height: 12,
                    width: 70,
                    borderRadius: 4,
                    marginBottom: 6
                }
            }), (0, K.jsx)(`div`, {
                className: `p2-shim`,
                style: {
                    height: 22,
                    width: 90,
                    borderRadius: 4
                }
            })]
        }, t))
    })
}

function Zt({
    data: e
}) {
    if (!e.ptExpectedButZero) return (0, K.jsxs)(`div`, {
        className: `p2-kpi-tile`,
        children: [(0, K.jsx)(`div`, {
            className: `p2-kpi-lbl`,
            children: `PT`
        }), (0, K.jsx)(`div`, {
            className: `p2-kpi-val`,
            children: e.pt
        })]
    });
    let t = e.ptRows ? ? 0,
        r = e.ptMissingLocation ? ? 0;
    return (0, K.jsxs)(`div`, {
        className: `p2-kpi-tile`,
        "data-pt-warning": ``,
        role: `status`,
        style: {
            background: `var(--amber-bg)`,
            border: `1px solid var(--warning)`
        },
        children: [(0, K.jsx)(`div`, {
            className: `p2-kpi-lbl`,
            children: `PT`
        }), (0, K.jsx)(`div`, {
            className: `p2-kpi-val v-amber`,
            children: e.pt
        }), (0, K.jsxs)(`div`, {
            className: `p2-kpi-sub`,
            style: {
                color: `var(--warning)`
            },
            children: [`PT is on but ₹0 for all `, t, ` `, t === 1 ? `employee` : `employees`, r > 0 ? ` · ${r} without a work location` : ``]
        }), (0, K.jsx)(`div`, {
            className: `p2-kpi-sub`,
            children: (0, K.jsx)(n, {
                to: `/payroll/admin/cfg`,
                search: (e => ({
                    month: e.month,
                    year: e.year
                })),
                style: {
                    fontWeight: 600
                },
                children: `Check PT settings →`
            })
        })]
    })
}
var Qt = {
    total: `Employees in this cycle: active, and joined on or before the cycle end.`,
    calculated: `Employees whose salary for this cycle is calculated.`,
    pending: `Employees in this cycle not calculated yet (Total − Calculated).`,
    needsAttention: `Employees with something to fix before payroll — a calculation error, a missing PAN, or a missing Date of Birth under a PT age rule. Each employee counts once; the same count as the Hub.`
};

function $t({
    data: e,
    onNext: t
}) {
    return e ? (0, K.jsxs)(`div`, {
        id: `p2-run-ov`,
        children: [(0, K.jsxs)(`div`, {
            className: `p2-kpi`,
            style: {
                gridTemplateColumns: `repeat(5,1fr)`,
                marginBottom: 12
            },
            children: [(0, K.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                title: Qt.total,
                children: [(0, K.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Total Employees`
                }), (0, K.jsx)(`div`, {
                    className: `p2-kpi-val`,
                    children: e.totalEmployees
                })]
            }), (0, K.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                title: Qt.calculated,
                children: [(0, K.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Calculated`
                }), (0, K.jsx)(`div`, {
                    className: `p2-kpi-val v-green`,
                    children: e.calculated
                })]
            }), (0, K.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                title: Qt.pending,
                children: [(0, K.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Pending`
                }), (0, K.jsx)(`div`, {
                    className: `p2-kpi-val v-amber`,
                    children: e.pending ? ? `—`
                })]
            }), (0, K.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, K.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Gross Pay`
                }), (0, K.jsx)(`div`, {
                    className: `p2-kpi-val v-brand`,
                    children: e.grossPay
                })]
            }), (0, K.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, K.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Net Pay`
                }), (0, K.jsx)(`div`, {
                    className: `p2-kpi-val v-green`,
                    children: e.netPay
                })]
            })]
        }), (0, K.jsxs)(`div`, {
            className: `p2-kpi`,
            style: {
                gridTemplateColumns: `repeat(4,1fr)`
            },
            children: [(0, K.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, K.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Income Tax`
                }), (0, K.jsx)(`div`, {
                    className: `p2-kpi-val v-amber`,
                    children: e.incomeTax
                })]
            }), (0, K.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, K.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `PF`
                }), (0, K.jsx)(`div`, {
                    className: `p2-kpi-val`,
                    children: e.pf
                })]
            }), (0, K.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, K.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `ESI`
                }), (0, K.jsx)(`div`, {
                    className: `p2-kpi-val`,
                    children: e.esi
                })]
            }), (0, K.jsx)(Zt, {
                data: e
            })]
        }), (0, K.jsx)(`div`, {
            style: {
                display: `flex`,
                justifyContent: `flex-end`,
                gap: 8,
                marginTop: 14
            },
            children: (0, K.jsx)(`button`, {
                className: `btn bp bsm`,
                type: `button`,
                onClick: t,
                children: `Next: Attendance & Leave →`
            })
        })]
    }) : (0, K.jsxs)(`div`, {
        id: `p2-run-ov`,
        children: [(0, K.jsx)(Xt, {
            cols: 5
        }), (0, K.jsx)(Xt, {
            cols: 4
        }), (0, K.jsx)(`div`, {
            style: {
                display: `flex`,
                justifyContent: `flex-end`,
                marginTop: 14
            },
            children: (0, K.jsx)(`button`, {
                className: `btn bp bsm`,
                type: `button`,
                onClick: t,
                children: `Next: Attendance & Leave →`
            })
        })]
    })
}

function Q({
    edit: e,
    edited: t,
    editTitle: n
}) {
    return (0, K.jsxs)(`span`, {
        className: `p2-ed-act`,
        children: [t && !e.editing && (0, K.jsx)(`span`, {
            className: `p2-ed-mark`,
            title: `Edited this cycle`
        }), e.editing ? (0, K.jsxs)(K.Fragment, {
            children: [(0, K.jsx)(`button`, {
                className: `p2-ic-btn p2-ic-save`,
                type: `button`,
                title: `Save`,
                "aria-label": `Save`,
                disabled: e.saving,
                onClick: e.save,
                children: `✓`
            }), (0, K.jsx)(`button`, {
                className: `p2-ic-btn danger`,
                type: `button`,
                title: `Cancel`,
                "aria-label": `Cancel`,
                disabled: e.saving,
                onClick: e.cancel,
                children: `✕`
            })]
        }) : (0, K.jsx)(`button`, {
            className: `p2-ic-btn`,
            type: `button`,
            title: n,
            "aria-label": n,
            disabled: e.anyEditing,
            onClick: e.start,
            children: `✎`
        })]
    })
}

function en({
    onImport: e,
    onTemplate: t,
    onExport: n,
    extra: r
}) {
    let [i, a] = (0, q.useState)(!1), [o, s] = (0, q.useState)(!1), {
        toast: c
    } = d();
    return (0, K.jsxs)(`span`, {
        style: {
            display: `flex`,
            gap: 7,
            alignItems: `center`
        },
        children: [r, e && (0, K.jsx)(p, {
            trigger: (0, K.jsx)(`button`, {
                className: `btn bs bsm`,
                type: `button`,
                children: `⬆ Import`
            }),
            onSelectFile: async t => {
                a(!0);
                try {
                    await e(t), c({
                        variant: `success`,
                        title: `Import submitted`
                    })
                } catch (e) {
                    throw c({
                        variant: `error`,
                        title: `Import failed`,
                        description: e instanceof Error ? e.message : `Could not import the file.`
                    }), e
                } finally {
                    a(!1)
                }
            },
            onDownloadTemplate: t ? async () => {
                try {
                    await t()
                } catch {
                    c({
                        variant: `error`,
                        title: `Download failed`,
                        description: `Could not download the format.`
                    })
                }
            } : void 0,
            disabled: i
        }), (0, K.jsx)(`button`, {
            className: `btn bs bsm`,
            type: `button`,
            disabled: o,
            onClick: async () => {
                s(!0);
                try {
                    await n(), c({
                        variant: `success`,
                        title: `Export started`,
                        description: `You can access the file from the File Manager once ready.`
                    })
                } catch (e) {
                    c({
                        variant: `error`,
                        title: `Export failed`,
                        description: e instanceof Error ? e.message : `Could not export.`
                    })
                } finally {
                    s(!1)
                }
            },
            children: o ? `Exporting…` : `⬇ Export`
        })]
    })
}

function tn({
    onExport: e
}) {
    let [t, n] = (0, q.useState)(!1), {
        toast: r
    } = d();
    return (0, K.jsx)(`button`, {
        className: `btn bs bsm`,
        type: `button`,
        disabled: t,
        onClick: async () => {
            n(!0);
            try {
                await e(), r({
                    variant: `success`,
                    title: `Export started`,
                    description: `You can access the file from the File Manager once ready.`
                })
            } catch (e) {
                r({
                    variant: `error`,
                    title: `Export failed`,
                    description: e instanceof Error ? e.message : `Could not export.`
                })
            } finally {
                n(!1)
            }
        },
        children: t ? `Exporting…` : `⬇ Export`
    })
}

function nn({
    month: e,
    year: t
}) {
    return (0, K.jsx)(tn, {
        onExport: () => Xe(e, t)
    })
}

function rn(e, t) {
    return [{
        key: `employee_number`,
        label: `ID`,
        width: 90,
        pin: `left`,
        sortable: !0,
        render: e => (0, K.jsx)(`span`, {
            style: {
                color: `var(--ink-muted)`,
                fontWeight: 600
            },
            children: e.employee_number
        })
    }, {
        key: `employee_name`,
        label: `Employee`,
        width: 200,
        pin: `left`,
        sortable: !0,
        render: e => (0, K.jsx)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 9
            },
            children: (0, K.jsx)(`span`, {
                children: e.employee_name
            })
        })
    }, {
        key: `manager`,
        label: `Manager`,
        width: 200,
        render: e => (0, K.jsx)(`span`, {
            children: e.manager || `—`
        })
    }, {
        key: `type`,
        label: `Leave Type`,
        width: 160
    }, {
        key: `date`,
        label: `Date`,
        width: 170
    }, {
        key: `total_days`,
        label: `Days`,
        width: 90
    }, {
        key: `status`,
        label: `Status`,
        width: 120,
        render: e => (0, K.jsx)(`span`, {
            style: {
                fontSize: 11.5,
                fontWeight: 700,
                color: e.status ? .toLowerCase() === `approved` ? `var(--success)` : e.status ? .toLowerCase() === `rejected` ? `var(--danger)` : `var(--warning)`
            },
            children: e.status
        })
    }, {
        key: `action`,
        label: `Action`,
        width: 120,
        pin: `right`,
        render: n => {
            let r = n.status ? .toLowerCase();
            if (r !== `pending`) return (0, K.jsx)(`span`, {
                style: {
                    fontSize: 11.5,
                    fontWeight: 700,
                    color: r === `approved` ? `var(--success)` : r === `rejected` ? `var(--danger)` : `var(--warning)`
                },
                children: n.status
            });
            let i = t === n.leave_uu;
            return (0, K.jsxs)(`span`, {
                style: {
                    display: `flex`,
                    gap: 6,
                    alignItems: `center`
                },
                children: [(0, K.jsx)(`button`, {
                    title: `Approve`,
                    disabled: i,
                    onClick: () => e(n.leave_uu, `approve`),
                    style: {
                        border: `none`,
                        background: `none`,
                        cursor: `pointer`,
                        padding: 2,
                        color: `var(--success)`,
                        fontSize: 18,
                        lineHeight: 1
                    },
                    children: `✓`
                }), (0, K.jsx)(`button`, {
                    title: `Reject`,
                    disabled: i,
                    onClick: () => e(n.leave_uu, `reject`),
                    style: {
                        border: `none`,
                        background: `none`,
                        cursor: `pointer`,
                        padding: 2,
                        color: `var(--danger)`,
                        fontSize: 18,
                        lineHeight: 1
                    },
                    children: `✕`
                })]
            })
        }
    }]
}
var an = e => {
    let t = Number(e.overtime_amount ? ? 0),
        n = Number(e.overtime_hours ? ? 0);
    return t && n ? Math.round(t / n) : null
};

function on(e) {
    return [{
        key: `employee_number`,
        label: `ID`,
        width: 100,
        pin: `left`,
        sortable: !0,
        render: e => (0, K.jsx)(`span`, {
            style: {
                color: `var(--ink-muted)`,
                fontWeight: 600
            },
            children: e.employee_number
        })
    }, {
        key: `employee_name`,
        label: `Employee`,
        width: 200,
        pin: `left`,
        sortable: !0,
        render: e => (0, K.jsx)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 9
            },
            children: (0, K.jsx)(`span`, {
                children: e.employee_name
            })
        })
    }, {
        key: `overtime_amount`,
        label: `Overtime Pay`,
        width: 140,
        sortable: !0,
        filter: {
            type: `number`
        },
        render: e => (0, K.jsx)(`span`, {
            style: {
                fontWeight: 600
            },
            children: e.overtime_amount ? ? `—`
        })
    }, {
        key: `overtime_hours`,
        label: `Overtime Hours`,
        width: 160,
        sortable: !0,
        filter: {
            type: `number`
        },
        editable: !0,
        editor: {
            type: `number`,
            step: .5
        },
        editValue: e => e.overtime_hours,
        validate: e => {
            let t = Number(e);
            return e === `` || Number.isNaN(t) ? `Required` : t < 0 ? `≥ 0` : null
        },
        render: e => (0, K.jsx)(`span`, {
            children: e.overtime_hours ? ? `—`
        })
    }, {
        key: `overtime_rate`,
        label: `Overtime Rate`,
        width: 130,
        render: e => (0, K.jsx)(`span`, {
            children: an(e) ? ? `—`
        })
    }, {
        key: `action`,
        label: `Action`,
        width: 110,
        pin: `right`,
        render: (e, t, n) => (0, K.jsx)(Q, {
            edit: n,
            edited: !1,
            editTitle: `Edit`
        })
    }]
}

function sn({
    month: e,
    year: t,
    onClose: n
}) {
    let [r, i] = (0, q.useState)(``), [a, o] = (0, q.useState)(``), s = Pe(e, t), {
        toast: c
    } = d(), l = Number(a), u = !!r && a !== `` && !Number.isNaN(l) && l >= 0 && l <= 31;

    function f() {
        u && s.mutate({
            employeeUu: r,
            lop: l
        }, {
            onSuccess: () => {
                c({
                    variant: `success`,
                    title: `LOP added`
                }), n()
            },
            onError: e => c({
                variant: `error`,
                title: `Save failed`,
                description: e instanceof Error ? e.message : `Try again.`
            })
        })
    }
    return (0, K.jsxs)(h, {
        open: !0,
        onOpenChange: e => {
            e || n()
        },
        icon: `＋`,
        title: `Add Employee (LOP)`,
        subtitle: `Add loss-of-pay days for an employee this cycle.`,
        footer: (0, K.jsxs)(K.Fragment, {
            children: [(0, K.jsx)(`button`, {
                className: `btn bs`,
                type: `button`,
                onClick: n,
                disabled: s.isPending,
                children: `Cancel`
            }), (0, K.jsx)(`button`, {
                className: `btn bp`,
                type: `button`,
                onClick: f,
                disabled: !u || s.isPending,
                children: s.isPending ? `Saving…` : `Save`
            })]
        }),
        children: [(0, K.jsxs)(`div`, {
            className: `mfield`,
            children: [(0, K.jsx)(`label`, {
                children: `Employee`
            }), (0, K.jsx)(M, {
                value: r,
                onChange: e => i(e),
                month: e,
                year: t
            })]
        }), (0, K.jsxs)(`div`, {
            className: `mfield`,
            children: [(0, K.jsx)(`label`, {
                children: `LOP Days`
            }), (0, K.jsx)(`input`, {
                className: `form-input`,
                type: `number`,
                min: `0`,
                max: `31`,
                step: `0.5`,
                placeholder: `0`,
                value: a,
                onChange: e => o(e.target.value),
                style: {
                    width: `100%`,
                    boxSizing: `border-box`
                },
                onKeyDown: e => e.key === `Enter` && f()
            })]
        })]
    })
}

function cn({
    rows: e
}) {
    return e.length ? (0, K.jsxs)(`div`, {
        role: `alert`,
        style: {
            background: `var(--amber-bg)`,
            border: `1px solid var(--warning)`,
            borderRadius: 8,
            padding: `10px 14px`,
            margin: `10px 0`,
            fontSize: 13
        },
        children: [(0, K.jsxs)(`div`, {
            style: {
                fontWeight: 700,
                color: `var(--warning)`
            },
            children: [e.length, ` `, e.length === 1 ? `employee has` : `employees have`, ` absent days but no attendance rule, so no LOP is deducted`]
        }), (0, K.jsx)(`div`, {
            style: {
                marginTop: 4
            },
            children: e.map(e => `${e.first_name} ${e.last_name}${e.employee_number?` (${e.employee_number})`:``} · ${e.absent_days} absent`).join(`, `)
        }), (0, K.jsxs)(`div`, {
            style: {
                marginTop: 6
            },
            children: [(0, K.jsx)(n, {
                to: `/attendance`,
                search: {
                    tab: `rules`
                },
                style: {
                    fontWeight: 600
                },
                children: `Assign an attendance rule`
            }), ` `, `then re-run the LOP deduction before finalising payroll.`]
        })]
    }) : null
}

function ln({
    month: e,
    year: t,
    sub: n,
    setSub: r
}) {
    let [i, a] = (0, q.useState)(!1), [o, c] = (0, q.useState)(() => P(25)), [l, u] = (0, q.useState)({}), [f, m] = (0, q.useState)(!1), {
        toast: h
    } = d(), g = s(), _ = Ne(e, t), v = Pe(e, t), y = [{
        key: `employee_number`,
        label: `ID`,
        width: 100,
        pin: `left`,
        sortable: !0,
        render: e => (0, K.jsx)(`span`, {
            style: {
                color: `var(--ink-muted)`,
                fontWeight: 600
            },
            children: e.employee_number
        })
    }, {
        key: `first_name`,
        label: `Employee`,
        width: 200,
        pin: `left`,
        sortable: !0,
        render: e => (0, K.jsx)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 9
            },
            children: (0, K.jsxs)(`span`, {
                children: [e.first_name, ` `, e.last_name]
            })
        })
    }, {
        key: `absent_dates`,
        label: `Absent Dates`,
        width: 250,
        sortable: !0,
        render: e => (0, K.jsx)(`span`, {
            style: {
                whiteSpace: `normal`,
                lineHeight: 1.3,
                color: e.absent_dates ? void 0 : `var(--ink-faint)`
            },
            children: e.absent_dates || `—`
        })
    }, {
        key: `absent_days`,
        label: `Absent Days`,
        width: 160,
        sortable: !0,
        filter: {
            type: `number`
        },
        render: e => (0, K.jsx)(`span`, {
            children: e.absent_days ? ? 0
        })
    }, {
        key: `working_days`,
        label: `Working Days`,
        width: 160,
        sortable: !0,
        filter: {
            type: `number`
        },
        render: e => (0, K.jsx)(`span`, {
            children: We(e)
        })
    }, {
        key: `outstanding_anomalies`,
        label: `Anomalies`,
        width: 130,
        sortable: !0,
        filter: {
            type: `number`
        },
        render: e => (0, K.jsx)(`span`, {
            children: e.outstanding_anomalies ? ? 0
        })
    }, {
        key: `penalty_deduction`,
        label: `Penalty Deduction`,
        width: 170,
        render: e => (0, K.jsx)(`span`, {
            children: e.penalty_deduction ? ? 0
        })
    }, {
        key: `present`,
        label: `Present`,
        width: 130,
        render: e => (0, K.jsx)(`span`, {
            children: Ge(e)
        })
    }, {
        key: `paid_days`,
        label: `Paid Days`,
        width: 130,
        render: e => (0, K.jsx)(`span`, {
            children: Ge(e)
        })
    }, {
        key: `lop`,
        label: `Total LOP`,
        width: 160,
        sortable: !0,
        filter: {
            type: `number`
        },
        editable: !0,
        editor: {
            type: `number`,
            min: 0,
            max: 31,
            step: .5
        },
        editValue: e => e.lop,
        validate: e => {
            let t = Number(e);
            return e === `` || Number.isNaN(t) ? `Required` : t < 0 || t > 31 ? `0–31` : null
        },
        render: e => (0, K.jsx)(`span`, {
            style: {
                color: e.lop ? `var(--warning)` : void 0,
                fontWeight: e.lop ? 700 : void 0
            },
            children: e.lop
        })
    }, {
        key: `action`,
        label: `Action`,
        width: 110,
        pin: `right`,
        render: (e, t, n) => (0, K.jsx)(Q, {
            edit: n,
            edited: !1,
            editTitle: `Edit LOP`
        })
    }], [b, x] = (0, q.useState)(null), [S, C] = (0, q.useState)(() => P(25)), [w, T] = (0, q.useState)(() => P(25)), E = j(o.search, 400), {
        data: D,
        isLoading: O,
        isFetching: k
    } = Oe(e, t, Ee({ ...o,
        search: E
    })), {
        data: A = []
    } = ke(e, t), M = j(S.search, 400), {
        data: N,
        isLoading: F,
        isFetching: I
    } = Ae(e, t, Ee({ ...S,
        search: M
    })), ee = j(w.search, 400), {
        data: L,
        isLoading: R,
        isFetching: z
    } = Me(e, t, Ee({ ...w,
        search: ee
    })), V = je(e, t), H = D ? .results ? ? [], te = D ? .total ? ? 0, W = N ? .results ? ? [], ne = (L ? .results ? ? []).map(e => e.employee_uu in l ? { ...e,
        overtime_hours: l[e.employee_uu]
    } : e);
    return (0, K.jsxs)(`div`, {
        id: `p2-run-att`,
        children: [(0, K.jsx)(Yt, {
            tabs: [{
                id: `att`,
                label: `Attendance`
            }, {
                id: `leave`,
                label: `Leave`
            }, {
                id: `ot`,
                label: `Overtime`
            }],
            active: n,
            onChange: e => r(e)
        }), n === `att` && (0, K.jsxs)(K.Fragment, {
            children: [(0, K.jsx)(cn, {
                rows: A
            }), k || f ? (0, K.jsx)(Z, {}) : (0, K.jsx)(U, {
                dataMode: `server`,
                columns: y,
                data: H,
                rowKey: e => e.employee_uu,
                state: o,
                onStateChange: c,
                rowCount: te,
                searchable: !0,
                loading: O,
                editMode: `row`,
                onRowSave: (e, t) => {
                    let n = e.employee_uu,
                        r = Number(t.lop) || 0;
                    v.mutate({
                        employeeUu: n,
                        lop: r
                    }, {
                        onSuccess: () => h({
                            variant: `success`,
                            title: `LOP saved`
                        }),
                        onError: e => h({
                            variant: `error`,
                            title: `Save failed`,
                            description: e instanceof Error ? e.message : `Try again.`
                        })
                    })
                },
                actions: (0, K.jsxs)(`span`, {
                    style: {
                        display: `flex`,
                        gap: 7,
                        alignItems: `center`
                    },
                    children: [(0, K.jsx)(p, {
                        trigger: (0, K.jsx)(`button`, {
                            className: `btn bs bsm`,
                            type: `button`,
                            children: `⬇ Import`
                        }),
                        onSelectFile: async n => {
                            m(!0);
                            try {
                                let r = await ve(n, e, t);
                                await g.invalidateQueries({
                                    queryKey: [`payroll`, `run`, `attendance`, e, t]
                                }), B(g, e, t), h({
                                    variant: `success`,
                                    title: `Import submitted`,
                                    description: r
                                })
                            } catch (e) {
                                throw h({
                                    variant: `error`,
                                    title: `Import failed`,
                                    description: e instanceof Error ? e.message : `Could not import the file.`
                                }), e
                            } finally {
                                m(!1)
                            }
                        },
                        onDownloadTemplate: async () => {
                            try {
                                await ye(e, t)
                            } catch {
                                h({
                                    variant: `error`,
                                    title: `Download failed`,
                                    description: `Could not download the attendance format.`
                                })
                            }
                        }
                    }), (0, K.jsx)(nn, {
                        month: e,
                        year: t
                    })]
                }),
                emptyState: (0, K.jsxs)(K.Fragment, {
                    children: [(0, K.jsx)(`span`, {
                        className: `ktbl-empty-icon`,
                        children: `📋`
                    }), (0, K.jsx)(`span`, {
                        children: `No attendance records for this cycle`
                    })]
                })
            }), (0, K.jsx)(`div`, {
                style: {
                    marginTop: 10
                },
                children: (0, K.jsx)(`button`, {
                    className: `btn bp bsm`,
                    type: `button`,
                    onClick: () => a(!0),
                    children: `＋ Add Employee (LOP)`
                })
            })]
        }), i && (0, K.jsx)(sn, {
            month: e,
            year: t,
            onClose: () => a(!1)
        }), n === `leave` && (I ? (0, K.jsx)(Z, {
            cols: 7
        }) : (0, K.jsx)(U, {
            dataMode: `server`,
            columns: rn((e, t) => {
                x(e), V.mutate({
                    leaveUu: e,
                    action: t
                }, {
                    onSuccess: () => h({
                        variant: `success`,
                        title: t === `approve` ? `Leave approved` : `Leave rejected`
                    }),
                    onError: e => h({
                        variant: `error`,
                        title: `Action failed`,
                        description: e instanceof Error ? e.message : `Try again.`
                    }),
                    onSettled: () => x(null)
                })
            }, b),
            data: W,
            rowKey: e => e.leave_uu,
            state: S,
            onStateChange: C,
            rowCount: N ? .total ? ? 0,
            searchable: !0,
            loading: F,
            actions: (0, K.jsx)(tn, {
                onExport: () => Ze(e, t)
            }),
            emptyState: (0, K.jsxs)(K.Fragment, {
                children: [(0, K.jsx)(`span`, {
                    className: `ktbl-empty-icon`,
                    children: `🌴`
                }), (0, K.jsx)(`span`, {
                    children: `No leave records for this cycle`
                })]
            })
        })), n === `ot` && (z ? (0, K.jsx)(Z, {}) : (0, K.jsx)(U, {
            dataMode: `server`,
            columns: on(l),
            data: ne,
            rowKey: e => e.employee_uu,
            state: w,
            onStateChange: T,
            rowCount: L ? .total ? ? 0,
            searchable: !0,
            loading: R,
            editMode: `row`,
            actions: (0, K.jsx)(en, {
                onImport: n => et(n, e, t).then(() => {
                    g.invalidateQueries({
                        queryKey: [`payroll`, `run`, `overtime`, e, t]
                    })
                }),
                onTemplate: () => $e(e, t),
                onExport: () => Qe(e, t)
            }),
            onRowSave: (e, t) => {
                let n = Number(t.overtime_hours) || 0,
                    r = e.employee_uu;
                _.mutate({
                    employeeUu: r,
                    overtimeHours: n
                }, {
                    onSuccess: () => {
                        u(e => ({ ...e,
                            [r]: n
                        })), h({
                            variant: `success`,
                            title: `Overtime saved`
                        })
                    },
                    onError: e => h({
                        variant: `error`,
                        title: `Save failed`,
                        description: e instanceof Error ? e.message : `Try again.`
                    })
                })
            },
            emptyState: (0, K.jsxs)(K.Fragment, {
                children: [(0, K.jsx)(`span`, {
                    className: `ktbl-empty-icon`,
                    children: `⏱`
                }), (0, K.jsx)(`span`, {
                    children: `No overtime entries for this cycle`
                })]
            })
        }))]
    })
}

function un({
    components: e,
    query: t,
    pickedUu: n,
    onQueryChange: r,
    onPick: i,
    describedBy: a,
    labelId: o
}) {
    let [s, c] = (0, q.useState)(!1), [l, u] = (0, q.useState)(-1), d = (0, q.useRef)(null), f = (0, q.useId)(), p = t.trim(), m = e.filter(e => !p || e.name.toLowerCase().includes(p.toLowerCase())), h = e.some(e => e.name.trim().toLowerCase() === p.toLowerCase()), g = !!p && !h && !Tt(p), _ = [...m.map(e => ({
        kind: `pick`,
        c: e
    })), ...g ? [{
        kind: `create`,
        name: p
    }] : []], v = s && _.length > 0, y = v && l < _.length ? l : -1, b = e => `${f}-opt-${e}`;
    (0, q.useEffect)(() => {
        if (!v) return;

        function e(e) {
            e.key !== `Escape` || e.target !== d.current || (e.stopPropagation(), e.preventDefault(), c(!1), u(-1))
        }
        return window.addEventListener(`keydown`, e, !0), () => window.removeEventListener(`keydown`, e, !0)
    }, [v]);

    function x(e) {
        e.kind === `pick` && i(e.c), c(!1), u(-1)
    }

    function S(e) {
        e.key === `ArrowDown` ? (e.preventDefault(), c(!0), u(e => Math.min((s ? e : -1) + 1, _.length - 1))) : e.key === `ArrowUp` ? (e.preventDefault(), c(!0), u(e => Math.max(e - 1, 0))) : e.key === `Enter` && (e.preventDefault(), y >= 0 ? x(_[y]) : c(!1))
    }
    let C = {
        padding: `9px 14px`,
        cursor: `pointer`,
        fontSize: 13,
        borderBottom: `1px solid rgba(0,0,0,.05)`
    };
    return (0, K.jsxs)(`div`, {
        style: {
            position: `relative`,
            width: `100%`
        },
        onBlur: e => {
            e.currentTarget.contains(e.relatedTarget) || c(!1)
        },
        children: [(0, K.jsx)(`input`, {
            ref: d,
            className: `form-input`,
            type: `text`,
            role: `combobox`,
            "aria-labelledby": o,
            "aria-expanded": v,
            "aria-controls": f,
            "aria-autocomplete": `list`,
            "aria-activedescendant": y >= 0 ? b(y) : void 0,
            "aria-describedby": a,
            placeholder: `Select or type a new component…`,
            value: t,
            maxLength: 50,
            onChange: e => {
                r(e.target.value), c(!0), u(-1)
            },
            onFocus: () => c(!0),
            onKeyDown: S,
            style: {
                width: `100%`,
                boxSizing: `border-box`
            },
            autoComplete: `off`
        }), v && (0, K.jsx)(`div`, {
            id: f,
            role: `listbox`,
            "aria-labelledby": o,
            style: {
                position: `absolute`,
                top: `100%`,
                left: 0,
                right: 0,
                zIndex: 999,
                background: `var(--bg)`,
                color: `var(--ink)`,
                backdropFilter: `blur(16px)`,
                border: `1px solid rgba(91,91,255,.2)`,
                borderRadius: 10,
                boxShadow: `0 8px 24px rgba(15,18,30,.15)`,
                maxHeight: 220,
                overflowY: `auto`,
                marginTop: 4
            },
            children: _.map((e, t) => {
                let r = t === y,
                    i = e.kind === `pick` && String(e.c.uu_id) === n,
                    a = r ? `rgba(91,91,255,.12)` : i ? `rgba(91,91,255,.08)` : void 0;
                return (0, K.jsx)(`div`, {
                    id: b(t),
                    role: `option`,
                    "aria-selected": r || i,
                    tabIndex: -1,
                    onMouseDown: e => e.preventDefault(),
                    onMouseEnter: () => u(t),
                    onClick: () => x(e),
                    style: e.kind === `create` ? { ...C,
                        background: a,
                        color: `var(--accent)`,
                        fontWeight: 600
                    } : { ...C,
                        background: a
                    },
                    children: e.kind === `pick` ? (0, K.jsxs)(K.Fragment, {
                        children: [e.c.name, ` `, (0, K.jsxs)(`span`, {
                            style: {
                                color: `var(--ink-muted)`
                            },
                            children: [`(`, e.c.type === `D` ? `Deduction` : `Earning`, e.c.is_taxable ? ` · Taxable` : ``, `)`]
                        })]
                    }) : (0, K.jsxs)(K.Fragment, {
                        children: [`Create '`, e.name, `'`]
                    })
                }, e.kind === `pick` ? String(e.c.uu_id) : `__create__`)
            })
        })]
    })
}
var dn = `
.adh-seg{display:inline-flex;width:fit-content;max-width:100%;align-self:flex-start;gap:2px;padding:2px;border:1px solid var(--edge-soft);border-radius:var(--r-sm,12px);background:var(--glass)}
.adh-seg-opt{border:0;margin:0;cursor:pointer;padding:6px 14px;font-size:13px;line-height:1.35;font-family:inherit;border-radius:var(--r-xs,9px);transition:background-color .15s ease,color .15s ease,box-shadow .15s ease}
.adh-seg-opt[aria-checked="false"]{background:transparent;color:var(--ink-muted);font-weight:500}
.adh-seg-opt[aria-checked="false"]:hover{color:var(--ink);background:color-mix(in srgb,var(--accent) 10%,transparent)}
.adh-seg-opt[aria-checked="true"]{color:#fff;font-weight:600;box-shadow:var(--drop-sm,0 6px 14px -4px rgba(15,18,30,.1))}
.adh-seg-opt:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
`;

function fn({
    value: e,
    onChange: t,
    options: n,
    labelledBy: r
}) {
    let i = (0, q.useRef)([]);

    function a(e, r) {
        let a = n.length,
            o = (e + r + a) % a;
        t(n[o].value), i.current[o] ? .focus()
    }

    function o(e, t) {
        e.key === `ArrowRight` || e.key === `ArrowDown` ? (e.preventDefault(), a(t, 1)) : e.key === `ArrowLeft` || e.key === `ArrowUp` ? (e.preventDefault(), a(t, -1)) : e.key === `Home` ? (e.preventDefault(), a(0, 0)) : e.key === `End` && (e.preventDefault(), a(n.length - 1, 0))
    }
    return (0, K.jsxs)(`div`, {
        role: `radiogroup`,
        "aria-labelledby": r,
        className: `adh-seg`,
        children: [(0, K.jsx)(`style`, {
            children: dn
        }), n.map((n, r) => {
            let a = n.value === e;
            return (0, K.jsxs)(`button`, {
                ref: e => {
                    i.current[r] = e
                },
                type: `button`,
                role: `radio`,
                "aria-checked": a,
                tabIndex: a ? 0 : -1,
                className: `adh-seg-opt`,
                "data-value": n.value,
                style: a ? {
                    background: n.color ? ? `var(--accent)`
                } : void 0,
                onClick: () => t(n.value),
                onKeyDown: e => o(e, r),
                children: [a && (0, K.jsx)(`span`, {
                    "aria-hidden": `true`,
                    children: `✓ `
                }), n.label]
            }, n.value)
        })]
    })
}

function pn({
    components: e,
    month: t,
    year: n,
    onClose: r,
    onSaved: i
}) {
    let [a, o] = (0, q.useState)(``), [s, c] = (0, q.useState)(``), [l, u] = (0, q.useState)(``), [f, p] = (0, q.useState)(`A`), [m, g] = (0, q.useState)(``), [_, v] = (0, q.useState)(`one_time`), [y, b] = (0, q.useState)(``), [x, S] = (0, q.useState)(!1), C = (0, q.useRef)(!1), [w, T] = (0, q.useState)(``), E = bt(t, n), {
        toast: D
    } = d(), O = (0, q.useId)(), k = e => `${O}-${e}`, A = s.trim(), j = e.find(e => String(e.uu_id) === l) ? ? e.find(e => e.name.trim().toLowerCase() === A.toLowerCase()), N = !j && A ? A : ``, P = s !== `` && !j ? Tt(s) : ``, F = Ct(t, n), I = _ === `recurring`, ee = !!j || !!N && !P, L = wt(m), R = m !== `` && !L, z = I && !y, B = !!a && ee && L && !z && !x;
    async function V() {
        if (!(!B || C.current)) {
            C.current = !0, S(!0), T(``);
            try {
                let e = Et({
                        employeeUu: a,
                        componentUu: j ? String(j.uu_id) : void 0,
                        componentName: N,
                        amount: m,
                        paymentType: j ? j.type : f,
                        frequency: _,
                        till: y
                    }),
                    t = await E.mutateAsync(e);
                I && D(Dt(t) ? ? {
                    variant: `success`,
                    title: `Adhoc entry added`,
                    description: t.message
                }), i(a), r()
            } catch (e) {
                T(e instanceof Error && e.message ? e.message : `Failed to save.`)
            } finally {
                C.current = !1, S(!1)
            }
        }
    }
    let H = {
            fontSize: 12,
            color: `var(--danger)`,
            marginTop: 4
        },
        te = P ? k(`name-err`) : N ? k(`name-hint`) : void 0;
    return (0, K.jsxs)(h, {
        open: !0,
        onOpenChange: e => {
            e || r()
        },
        icon: `＋`,
        title: `Add Adhoc Entry`,
        subtitle: `Earning or deduction — this cycle only, or recurring until a month you pick.`,
        footer: (0, K.jsxs)(K.Fragment, {
            children: [(0, K.jsx)(`button`, {
                className: `btn bs`,
                type: `button`,
                onClick: r,
                disabled: x,
                children: `Cancel`
            }), (0, K.jsx)(`button`, {
                className: `btn bp`,
                type: `button`,
                onClick: V,
                disabled: !B,
                children: x ? `Saving…` : `Save`
            })]
        }),
        children: [(0, K.jsxs)(`div`, {
            className: `mfield`,
            children: [(0, K.jsx)(`label`, {
                children: `Employee`
            }), (0, K.jsx)(M, {
                value: a,
                onChange: e => o(e)
            })]
        }), (0, K.jsxs)(`div`, {
            className: `mfield`,
            children: [(0, K.jsx)(`label`, {
                id: k(`comp-label`),
                children: `Component`
            }), (0, K.jsx)(un, {
                components: e,
                query: s,
                pickedUu: l,
                labelId: k(`comp-label`),
                describedBy: te,
                onQueryChange: e => {
                    c(e), u(``)
                },
                onPick: e => {
                    c(e.name), u(String(e.uu_id))
                }
            }), P && (0, K.jsx)(`div`, {
                id: k(`name-err`),
                role: `alert`,
                style: H,
                children: P
            }), !P && N && (0, K.jsxs)(`div`, {
                id: k(`name-hint`),
                style: {
                    fontSize: 12,
                    color: `var(--ink-muted)`,
                    marginTop: 4
                },
                children: [`New component '`, N, `' will be created.`]
            })]
        }), j && (0, K.jsxs)(`div`, {
            style: {
                marginBottom: 14,
                padding: `8px 12px`,
                borderRadius: 8,
                background: `rgba(91,91,255,.06)`,
                fontSize: 12,
                color: `var(--ink-muted)`
            },
            children: [`Type: `, (0, K.jsx)(`b`, {
                children: j.type === `D` ? `Deduction` : `Earning`
            }), ` · Taxable: `, (0, K.jsx)(`b`, {
                children: j.is_taxable ? `Yes` : `No`
            })]
        }), !j && N && !P && (0, K.jsxs)(`div`, {
            className: `mfield`,
            children: [(0, K.jsx)(`label`, {
                id: k(`type-label`),
                children: `New component type`
            }), (0, K.jsx)(fn, {
                labelledBy: k(`type-label`),
                value: f,
                onChange: p,
                options: [{
                    value: `A`,
                    label: `Earning`,
                    color: `var(--success)`
                }, {
                    value: `D`,
                    label: `Deduction`,
                    color: `var(--danger)`
                }]
            })]
        }), (0, K.jsxs)(`div`, {
            className: `mfield`,
            children: [(0, K.jsx)(`label`, {
                htmlFor: k(`amount`),
                children: `Amount (₹)`
            }), (0, K.jsx)(`input`, {
                id: k(`amount`),
                className: `form-input`,
                type: `number`,
                min: `0`,
                placeholder: `0.00`,
                value: m,
                "aria-invalid": R || void 0,
                "aria-describedby": R ? k(`amount-err`) : void 0,
                onChange: e => g(e.target.value),
                style: {
                    width: `100%`,
                    boxSizing: `border-box`
                },
                onKeyDown: e => e.key === `Enter` && V()
            }), R && (0, K.jsx)(`div`, {
                id: k(`amount-err`),
                role: `alert`,
                style: H,
                children: `Enter a positive amount (numbers only, up to 4 decimals).`
            })]
        }), (0, K.jsxs)(`div`, {
            className: `mfield`,
            children: [(0, K.jsx)(`label`, {
                id: k(`freq-label`),
                children: `Frequency`
            }), (0, K.jsx)(fn, {
                labelledBy: k(`freq-label`),
                value: _,
                onChange: v,
                options: [{
                    value: `one_time`,
                    label: `One Time`
                }, {
                    value: `recurring`,
                    label: `Recurring`
                }]
            })]
        }), (0, K.jsxs)(`div`, {
            className: `mfield`,
            children: [(0, K.jsx)(`label`, {
                htmlFor: k(`till`),
                children: `Till`
            }), (0, K.jsxs)(`select`, {
                id: k(`till`),
                className: `form-input`,
                value: y,
                disabled: !I,
                onChange: e => b(e.target.value),
                "aria-describedby": z ? k(`till-err`) : void 0,
                style: {
                    width: `100%`,
                    boxSizing: `border-box`
                },
                children: [(0, K.jsx)(`option`, {
                    value: ``,
                    children: `Select month…`
                }), F.map(e => (0, K.jsx)(`option`, {
                    value: e.value,
                    children: e.label
                }, e.value))]
            }), z && (0, K.jsx)(`div`, {
                id: k(`till-err`),
                role: `alert`,
                style: H,
                children: `Pick a Till month for a recurring entry.`
            })]
        }), w && (0, K.jsx)(`div`, {
            role: `alert`,
            style: {
                fontSize: 12,
                color: `var(--danger)`
            },
            children: w
        })]
    })
}

function mn({
    month: e,
    year: t
}) {
    let {
        data: r,
        isLoading: i
    } = N(e, t);
    return (0, K.jsx)(f, {
        columns: [{
            key: `employee_name`,
            label: `Employee`,
            width: 200,
            sticky: !0,
            render: e => (0, K.jsxs)(`div`, {
                children: [(0, K.jsx)(`div`, {
                    children: e.employee_name
                }), (0, K.jsx)(`div`, {
                    style: {
                        fontSize: 11,
                        color: `var(--ink-muted)`
                    },
                    children: e.employee_number
                })]
            })
        }, {
            key: `pay_item_name`,
            label: `Pay item`,
            width: 190,
            render: e => (0, K.jsx)(`span`, {
                children: e.pay_item_name
            })
        }, {
            key: `amount`,
            label: `Amount`,
            width: 120,
            render: e => (0, K.jsxs)(`span`, {
                style: {
                    fontWeight: 700,
                    color: e.kind === `D` ? `var(--danger)` : void 0
                },
                children: [e.kind === `D` ? `−` : ``, `₹`, Number(e.amount).toLocaleString(`en-IN`)]
            })
        }, {
            key: `status`,
            label: `Status`,
            width: 150,
            render: e => (0, K.jsx)(`span`, {
                className: `chip ${e.status===`paid`?`cp`:`cl`}`,
                children: e.status === `paid` ? e.kind === `D` ? `Deducted` : `Paid` : e.kind === `D` ? `Yet to be deducted` : `Yet to be paid`
            })
        }, {
            key: `action`,
            label: ``,
            width: 90,
            sticky: `right`,
            render: () => (0, K.jsx)(n, {
                to: `/payroll/admin/sched`,
                search: (e => ({
                    month: e.month,
                    year: e.year
                })),
                style: {
                    fontWeight: 600,
                    fontSize: 12
                },
                title: `Manage in Scheduled pay items`,
                children: `Manage →`
            })
        }],
        data: r ? .results ? ? [],
        rowKey: e => e.uu,
        height: 420,
        defaultPageSize: 25,
        toolbarLeading: (0, K.jsxs)(`span`, {
            style: {
                fontSize: 11.5,
                color: `var(--ink-muted)`
            },
            children: [`Scheduled pay items for this month. They're already in the payroll; change them in `, (0, K.jsx)(`b`, {
                children: `Scheduled pay items`
            }), `.`]
        }),
        emptyState: i ? (0, K.jsx)(`span`, {
            children: `Loading…`
        }) : (0, K.jsxs)(K.Fragment, {
            children: [(0, K.jsx)(`span`, {
                className: `ktbl-empty-icon`,
                children: `🗓️`
            }), (0, K.jsx)(`span`, {
                children: `No scheduled pay items for this month`
            })]
        })
    })
}

function hn(e, t, n) {
    let r = `${e}-${t}`,
        [i, a] = (0, q.useState)(r);
    if (i !== r) {
        a(r);
        for (let e of n) e(e => e.page ? { ...e,
            page: 0
        } : e)
    }
}

function gn({
    month: e,
    year: t
}) {
    let [n, r] = (0, q.useState)(`var`), [i, a] = (0, q.useState)(!1), [o, c] = (0, q.useState)(null), l = s(), [u, f] = (0, q.useState)(!1), [m, h] = (0, q.useState)(!1), [g, _] = (0, q.useState)(() => P(25)), [v, y] = (0, q.useState)(() => P(25));
    hn(e, t, [y, _]);
    let b = j(v.search, 400),
        {
            data: x,
            isLoading: S,
            isFetching: C
        } = ht(e, t, G({ ...v,
            search: b
        })),
        w = j(g.search, 400),
        {
            data: T,
            isLoading: E,
            isFetching: D
        } = gt(e, t, G({ ...g,
            search: w
        })),
        O = _t(e, t),
        k = vt(e, t),
        A = yt(e, t),
        [M, N] = (0, q.useState)(() => ce()),
        F = `${e}/${t}/${g.search}`,
        [I, ee] = (0, q.useState)(F);
    I !== F && (ee(F), N(ce()));
    let {
        toast: L
    } = d(), [R, z] = (0, q.useState)(new Set);

    function V(e) {
        z(t => new Set([...t, e])), setTimeout(() => z(t => {
            let n = new Set(t);
            return n.delete(e), n
        }), 2500)
    }
    let H = e => `${e.employee_id}-${e.bonus_id}`,
        te = x ? .results ? ? [],
        W = T ? .results ? ? [],
        ne = T ? .adhoc_components ? ? [];

    function re(n) {
        l.invalidateQueries({
            queryKey: [`payroll`, `run`, `adhoc`, e, t]
        }), B(l, e, t), V(n)
    }
    return (0, K.jsxs)(`div`, {
        id: `p2-run-var`,
        children: [(0, K.jsx)(`style`, {
            children: `@keyframes rv-calc-spin { to { transform: rotate(360deg); } }`
        }), (0, K.jsx)(Ot, {
            employee: o,
            month: e,
            year: t,
            onClose: () => c(null)
        }), i && (0, K.jsx)(pn, {
            components: ne,
            month: e,
            year: t,
            onClose: () => a(!1),
            onSaved: re
        }), (0, K.jsx)(Yt, {
            tabs: [{
                id: `var`,
                label: `Variable`
            }, {
                id: `adhoc`,
                label: `Adhoc`
            }, {
                id: `sched`,
                label: `Scheduled`
            }],
            active: n,
            onChange: e => {
                r(e)
            }
        }), n === `sched` && (0, K.jsx)(mn, {
            month: e,
            year: t
        }), n === `var` && (S ? (0, K.jsx)(Z, {
            cols: 6
        }) : (0, K.jsx)(U, {
            dataMode: `server`,
            columns: [{
                key: `employee_id`,
                label: `ID`,
                width: 100,
                pin: `left`,
                render: e => (0, K.jsx)(`span`, {
                    style: {
                        color: `var(--ink-muted)`,
                        fontWeight: 600
                    },
                    children: e.employee_id
                })
            }, {
                key: `employee_name`,
                label: `Employee`,
                width: 200,
                pin: `left`,
                render: e => (0, K.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 9
                    },
                    children: [(0, K.jsx)(`span`, {
                        children: e.employee_name
                    }), R.has(e.employee_uu) && (0, K.jsx)(qt, {})]
                })
            }, {
                key: `bonus_type`,
                label: `Variable Type`,
                width: 180,
                render: e => (0, K.jsx)(`span`, {
                    style: {
                        color: `var(--ink-muted)`
                    },
                    children: e.bonus_type
                })
            }, {
                key: `amount`,
                label: `Amount`,
                width: 140,
                editable: !0,
                editor: {
                    type: `number`
                },
                editValue: e => String(e.amount ? ? ``).replace(/,/g, ``),
                validate: e => {
                    let t = Number(e);
                    return e === `` || Number.isNaN(t) ? `Required` : t < 0 ? `≥ 0` : null
                },
                render: e => (0, K.jsx)(`span`, {
                    children: Gt(e.amount)
                })
            }, {
                key: `pay_status`,
                label: `Pay Action`,
                width: 150,
                editable: !0,
                editor: {
                    type: `select`,
                    options: [{
                        label: `Pay`,
                        value: `Pay`
                    }, {
                        label: `On Hold`,
                        value: `On Hold`
                    }, {
                        label: `Never Pay`,
                        value: `Never Pay`
                    }]
                },
                editValue: e => e.pay_status,
                render: e => (0, K.jsx)(`span`, {
                    children: e.pay_status
                })
            }, {
                key: `action`,
                label: `Action`,
                width: 110,
                pin: `right`,
                render: (e, t, n) => (0, K.jsx)(Q, {
                    edit: n,
                    edited: !1,
                    editTitle: `Edit`
                })
            }],
            data: te,
            rowKey: H,
            state: v,
            onStateChange: y,
            rowCount: x ? .total ? ? 0,
            searchable: !0,
            loading: C,
            actions: (0, K.jsxs)(`span`, {
                style: {
                    display: `flex`,
                    gap: 10,
                    alignItems: `center`
                },
                children: [(0, K.jsxs)(`span`, {
                    style: {
                        fontSize: 11.5,
                        color: `var(--ink-muted)`
                    },
                    children: [`Variable pay due this cycle is added automatically. Edit the amount and choose `, (0, K.jsx)(`b`, {
                        children: `Pay / On Hold / Never Pay`
                    }), `.`]
                }), (0, K.jsxs)(`span`, {
                    style: {
                        display: `flex`,
                        gap: 7,
                        alignItems: `center`
                    },
                    children: [(0, K.jsx)(p, {
                        trigger: (0, K.jsx)(`button`, {
                            className: `btn bs bsm`,
                            type: `button`,
                            children: `⬆ Import`
                        }),
                        onSelectFile: async n => {
                            f(!0);
                            try {
                                let r = await Re(n, e, t);
                                await l.invalidateQueries({
                                    queryKey: [`payroll`, `run`, `variable`, e, t]
                                }), B(l, e, t), L({
                                    variant: `success`,
                                    title: `Import submitted`,
                                    description: r
                                })
                            } catch (e) {
                                throw L({
                                    variant: `error`,
                                    title: `Import failed`,
                                    description: e instanceof Error ? e.message : `Could not import the file.`
                                }), e
                            } finally {
                                f(!1)
                            }
                        },
                        onDownloadTemplate: async () => {
                            try {
                                await Le(e, t)
                            } catch {
                                L({
                                    variant: `error`,
                                    title: `Download failed`,
                                    description: `Could not download the variable format.`
                                })
                            }
                        },
                        disabled: u
                    }), (0, K.jsx)(`button`, {
                        className: `btn bs bsm`,
                        type: `button`,
                        disabled: m,
                        onClick: async () => {
                            h(!0);
                            try {
                                L({
                                    variant: `success`,
                                    title: `Export started`,
                                    description: await ze(e, t)
                                })
                            } catch (e) {
                                L({
                                    variant: `error`,
                                    title: `Export failed`,
                                    description: e instanceof Error ? e.message : `Could not export.`
                                })
                            } finally {
                                h(!1)
                            }
                        },
                        children: m ? `Exporting…` : `⬇ Export`
                    })]
                })]
            }),
            editMode: `row`,
            onRowSave: (e, t) => O.mutateAsync({
                employeeUu: e.employee_uu,
                bonusId: e.bonus_id,
                amount: Number(t.amount),
                payStatus: t.pay_status
            }, {
                onSuccess: () => {
                    L({
                        variant: `success`,
                        title: `Variable pay updated`
                    }), V(e.employee_uu)
                },
                onError: e => L({
                    variant: `error`,
                    title: `Save failed`,
                    description: e instanceof Error ? e.message : `Try again.`
                })
            }).then(() => void 0),
            emptyState: (0, K.jsxs)(K.Fragment, {
                children: [(0, K.jsx)(`span`, {
                    className: `ktbl-empty-icon`,
                    children: `💰`
                }), (0, K.jsx)(`span`, {
                    children: `No variable pay entries for this cycle`
                })]
            })
        })), n === `adhoc` && (0, K.jsxs)(K.Fragment, {
            children: [D ? (0, K.jsx)(Z, {
                cols: 7
            }) : (0, K.jsx)(U, {
                dataMode: `server`,
                columns: [{
                    key: `employee_number`,
                    label: `ID`,
                    width: 100,
                    pin: `left`,
                    sortable: !0,
                    render: e => (0, K.jsx)(`span`, {
                        style: {
                            color: `var(--ink-muted)`,
                            fontWeight: 600
                        },
                        children: e.employee_number
                    })
                }, {
                    key: `employee_name`,
                    label: `Employee`,
                    width: 200,
                    pin: `left`,
                    sortable: !0,
                    render: e => (0, K.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            gap: 9
                        },
                        children: [(0, K.jsx)(`span`, {
                            children: e.employee_name
                        }), R.has(e.employee_uu) && (0, K.jsx)(qt, {})]
                    })
                }, {
                    key: `component_type`,
                    label: `Component Type`,
                    width: 200,
                    sortable: !0,
                    render: e => (0, K.jsx)(`span`, {
                        style: {
                            fontSize: 11.5,
                            fontWeight: 700,
                            color: e.component_type === `D` ? `var(--danger)` : `var(--success)`
                        },
                        children: e.component_type === `D` ? `Deduction` : `Earning`
                    })
                }, {
                    key: `component_name`,
                    label: `Component Name`,
                    width: 200,
                    sortable: !0,
                    render: e => (0, K.jsxs)(`span`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            gap: 7,
                            minWidth: 0
                        },
                        children: [(0, K.jsx)(`span`, {
                            style: {
                                minWidth: 0,
                                overflow: `hidden`,
                                textOverflow: `ellipsis`
                            },
                            children: e.component_name
                        }), e.owned_by_expense && e.source_label && (0, K.jsx)(`span`, {
                            className: `chip cn`,
                            style: {
                                fontSize: 10,
                                flexShrink: 0
                            },
                            children: e.source_label
                        }), e.locked_by && (0, K.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bxs`,
                            onClick: () => c({
                                uu: e.employee_uu,
                                name: e.employee_name
                            }),
                            children: `Days`
                        })]
                    })
                }, {
                    key: `amount`,
                    label: `Amount`,
                    width: 130,
                    sortable: !0,
                    filter: {
                        type: `number`
                    },
                    editable: e => !e.owned_by_expense && !e.locked_by,
                    editor: {
                        type: `number`
                    },
                    editValue: e => e.amount,
                    validate: e => {
                        let t = Number(e);
                        return e === `` || Number.isNaN(t) ? `Required` : t < 0 ? `≥ 0` : null
                    },
                    render: e => (0, K.jsx)(`span`, {
                        style: {
                            fontWeight: 700
                        },
                        children: Gt(e.amount) === `—` ? `—` : `₹${Gt(e.amount)}`
                    })
                }, {
                    key: `action`,
                    label: `Action`,
                    width: 120,
                    pin: `right`,
                    render: (e, t, n) => e.owned_by_expense ? (0, K.jsxs)(`span`, {
                        className: `exp-tip exp-tip-left p2-ed-act`,
                        tabIndex: 0,
                        style: {
                            cursor: `not-allowed`
                        },
                        children: [(0, K.jsx)(`button`, {
                            className: `p2-ic-btn`,
                            type: `button`,
                            disabled: !0,
                            "aria-label": `Edit — managed by ${e.source_label??`Expense`}`,
                            children: `✎`
                        }), (0, K.jsx)(`button`, {
                            className: `p2-ic-btn danger`,
                            type: `button`,
                            disabled: !0,
                            "aria-label": `Delete — managed by ${e.source_label??`Expense`}`,
                            style: {
                                fontSize: 13
                            },
                            children: (0, K.jsxs)(`svg`, {
                                width: `13`,
                                height: `13`,
                                viewBox: `0 0 16 16`,
                                fill: `none`,
                                stroke: `currentColor`,
                                strokeWidth: `1.8`,
                                strokeLinecap: `round`,
                                strokeLinejoin: `round`,
                                children: [(0, K.jsx)(`polyline`, {
                                    points: `2 4 14 4`
                                }), (0, K.jsx)(`path`, {
                                    d: `M5 4V2h6v2`
                                }), (0, K.jsx)(`path`, {
                                    d: `M3 4l1 10h8l1-10`
                                })]
                            })
                        }), (0, K.jsx)(`span`, {
                            className: `exp-tip-body`,
                            role: `tooltip`,
                            children: e.source_label === `Leave Encashment` ? `Managed in Leave → Encashment` : `Managed in Expense → Reimbursement`
                        })]
                    }) : e.locked_by ? (0, K.jsx)(`span`, {
                        title: `Set by ${e.locked_by}`,
                        style: {
                            fontSize: 11.5,
                            color: `var(--ink-muted)`,
                            fontWeight: 600
                        },
                        children: `🔒 Auto`
                    }) : n.editing ? (0, K.jsx)(Q, {
                        edit: n,
                        edited: !1,
                        editTitle: `Edit`
                    }) : (0, K.jsxs)(`span`, {
                        className: `p2-ed-act`,
                        children: [(0, K.jsx)(`button`, {
                            className: `p2-ic-btn`,
                            type: `button`,
                            title: `Edit`,
                            "aria-label": `Edit`,
                            disabled: n.anyEditing,
                            onClick: n.start,
                            children: `✎`
                        }), (0, K.jsx)(`button`, {
                            className: `p2-ic-btn danger`,
                            type: `button`,
                            title: `Delete`,
                            "aria-label": `Delete`,
                            disabled: n.anyEditing,
                            style: {
                                fontSize: 13
                            },
                            onClick: () => {
                                A.mutate({
                                    uu: e.uu
                                }, {
                                    onSuccess: () => L({
                                        variant: `success`,
                                        title: `Adhoc entry deleted`
                                    }),
                                    onError: e => L({
                                        variant: `error`,
                                        title: `Delete failed`,
                                        description: e instanceof Error ? e.message : `Try again.`
                                    })
                                })
                            },
                            children: (0, K.jsxs)(`svg`, {
                                width: `13`,
                                height: `13`,
                                viewBox: `0 0 16 16`,
                                fill: `none`,
                                stroke: `currentColor`,
                                strokeWidth: `1.8`,
                                strokeLinecap: `round`,
                                strokeLinejoin: `round`,
                                children: [(0, K.jsx)(`polyline`, {
                                    points: `2 4 14 4`
                                }), (0, K.jsx)(`path`, {
                                    d: `M5 4V2h6v2`
                                }), (0, K.jsx)(`path`, {
                                    d: `M3 4l1 10h8l1-10`
                                })]
                            })
                        })]
                    })
                }],
                data: W,
                rowKey: e => e.uu,
                state: g,
                onStateChange: _,
                rowCount: T ? .total ? ? 0,
                searchable: !0,
                loading: E,
                selectable: !0,
                selection: M,
                onSelectionChange: e => {
                    let t = new Set(W.map(e => String(e.uu))),
                        n = new Set(W.filter(e => e.locked_by || e.owned_by_expense).map(e => String(e.uu))),
                        r = (e.mode === `all` ? W.map(e => e.uu).filter(t => !e.excluded.includes(t)) : e.selected).filter(e => !t.has(String(e)) || !n.has(String(e)));
                    N({ ...e,
                        mode: `page`,
                        selected: r,
                        excluded: [],
                        count: r.length
                    })
                },
                actions: (0, K.jsx)(en, {
                    extra: (0, K.jsxs)(K.Fragment, {
                        children: [M.selected.length > 0 && (0, K.jsx)(`button`, {
                            className: `btn bs bsm danger`,
                            type: `button`,
                            disabled: A.isPending,
                            onClick: () => {
                                let e = M.selected.map(String);
                                !e.length || !window.confirm(`Delete ${e.length} adhoc entr${e.length===1?`y`:`ies`}?`) || A.mutate({
                                    uus: e
                                }, {
                                    onSuccess: e => {
                                        L({
                                            variant: `success`,
                                            title: `Adhoc entries deleted`,
                                            description: e
                                        }), N(ce())
                                    },
                                    onError: e => L({
                                        variant: `error`,
                                        title: `Delete failed`,
                                        description: e instanceof Error ? e.message : `Try again.`
                                    })
                                })
                            },
                            children: A.isPending ? `Deleting…` : `Delete selected (${M.selected.length})`
                        }), (0, K.jsx)(`button`, {
                            className: `btn bp bsm`,
                            type: `button`,
                            onClick: () => {
                                Kt(`adhoc`, e, t).then(() => {
                                    l.invalidateQueries({
                                        queryKey: [`payroll`, `run`, `adhoc`, e, t]
                                    }), B(l, e, t), L({
                                        variant: `success`,
                                        title: `Copied`,
                                        description: `Adhoc components copied from previous month.`
                                    })
                                }).catch(e => L({
                                    variant: `error`,
                                    title: `Copy failed`,
                                    description: e instanceof Error ? e.message : `Try again.`
                                }))
                            },
                            children: `Copy from previous month`
                        })]
                    }),
                    onImport: n => rt(n, e, t).then(() => {
                        l.invalidateQueries({
                            queryKey: [`payroll`, `run`, `adhoc`, e, t]
                        }), B(l, e, t)
                    }),
                    onTemplate: () => nt(e, t),
                    onExport: () => tt(e, t)
                }),
                editMode: `row`,
                onRowSave: (e, t) => {
                    k.mutate({
                        uu: e.uu,
                        amount: Number(t.amount),
                        paymentType: `O`
                    }, {
                        onSuccess: () => {
                            L({
                                variant: `success`,
                                title: `Adhoc entry updated`
                            }), V(e.employee_uu)
                        },
                        onError: e => L({
                            variant: `error`,
                            title: `Save failed`,
                            description: e instanceof Error ? e.message : `Try again.`
                        })
                    })
                },
                emptyState: (0, K.jsxs)(K.Fragment, {
                    children: [(0, K.jsx)(`span`, {
                        className: `ktbl-empty-icon`,
                        children: `📋`
                    }), (0, K.jsx)(`span`, {
                        children: `No adhoc entries for this cycle`
                    })]
                })
            }), (0, K.jsx)(`div`, {
                style: {
                    marginTop: 10
                },
                children: (0, K.jsx)(`button`, {
                    className: `btn bp bsm`,
                    type: `button`,
                    onClick: () => a(!0),
                    children: `＋ Add Employee`
                })
            })]
        })]
    })
}
var _n = [{
    key: `id`,
    label: `ID`,
    width: 80,
    pin: `left`,
    render: e => (0, K.jsx)(`span`, {
        style: {
            color: `var(--ink-muted)`,
            fontWeight: 600
        },
        children: e.id
    })
}, {
    key: `full_name`,
    label: `Employee`,
    width: 200,
    pin: `left`,
    render: e => (0, K.jsx)(`div`, {
        style: {
            display: `flex`,
            alignItems: `center`,
            gap: 9
        },
        children: (0, K.jsx)(`span`, {
            children: e.full_name
        })
    })
}, {
    key: `old_ctc`,
    label: `Old CTC`,
    width: 140,
    render: e => (0, K.jsxs)(`span`, {
        children: [`₹`, Wt(e.old_ctc).toLocaleString(`en-IN`)]
    })
}, {
    key: `new_ctc`,
    label: `New CTC`,
    width: 140,
    render: e => (0, K.jsxs)(`span`, {
        style: {
            color: `var(--success)`,
            fontWeight: 700
        },
        children: [`₹`, Wt(e.new_ctc).toLocaleString(`en-IN`)]
    })
}, {
    key: `percentage_change`,
    label: `Changes`,
    width: 100,
    render: e => (0, K.jsxs)(`span`, {
        style: {
            fontWeight: 600
        },
        children: [Number(e.percentage_change).toFixed(1), `%`]
    })
}, {
    key: `effective_date`,
    label: `Effective Date`,
    width: 140,
    render: e => (0, K.jsx)(`span`, {
        children: String(e.effective_date)
    })
}];

function vn({
    month: e,
    year: t
}) {
    let [n, r] = (0, q.useState)(() => P(25));
    hn(e, t, [r]);
    let [i, a] = (0, q.useState)(!1), {
        toast: o
    } = d(), s = j(n.search, 400), {
        data: c,
        isLoading: l,
        isFetching: u
    } = le(e, t, G({ ...n,
        search: s
    })), f = c ? .results ? ? [];
    return (0, K.jsx)(`div`, {
        id: `p2-run-sal`,
        children: l ? (0, K.jsx)(Z, {
            cols: 6
        }) : (0, K.jsx)(U, {
            dataMode: `server`,
            columns: _n,
            data: f,
            rowKey: e => String(e.uu_id),
            state: n,
            onStateChange: r,
            rowCount: c ? .total ? ? 0,
            searchable: !0,
            loading: u,
            actions: (0, K.jsxs)(`span`, {
                style: {
                    display: `flex`,
                    gap: 10,
                    alignItems: `center`
                },
                children: [(0, K.jsx)(`span`, {
                    style: {
                        fontSize: 11.5,
                        color: `var(--ink-muted)`
                    },
                    children: `View only · revisions effective this cycle. Manage under People & Salaries.`
                }), (0, K.jsx)(`button`, {
                    className: `btn bs bsm`,
                    type: `button`,
                    disabled: i,
                    onClick: async () => {
                        a(!0);
                        try {
                            o({
                                variant: `success`,
                                title: `Export started`,
                                description: await V(e, t)
                            })
                        } catch (e) {
                            o({
                                variant: `error`,
                                title: `Export failed`,
                                description: e instanceof Error ? e.message : `Could not export.`
                            })
                        } finally {
                            a(!1)
                        }
                    },
                    children: i ? `Exporting…` : `⬇ Export`
                })]
            }),
            emptyState: (0, K.jsxs)(K.Fragment, {
                children: [(0, K.jsx)(`span`, {
                    className: `ktbl-empty-icon`,
                    children: `📊`
                }), (0, K.jsx)(`span`, {
                    children: `No salary revisions for this cycle`
                })]
            })
        })
    })
}

function yn({
    name: e,
    onConfirm: t,
    onCancel: n
}) {
    return (0, be.createPortal)((0, K.jsx)(`div`, {
        style: {
            position: `fixed`,
            inset: 0,
            zIndex: 9999,
            display: `flex`,
            alignItems: `center`,
            justifyContent: `center`,
            background: `rgba(0,0,0,0.35)`
        },
        children: (0, K.jsxs)(`div`, {
            style: {
                background: `#fff`,
                borderRadius: 12,
                padding: `28px 32px`,
                width: 360,
                boxShadow: `0 8px 32px rgba(0,0,0,0.18)`
            },
            children: [(0, K.jsx)(`div`, {
                style: {
                    fontWeight: 700,
                    fontSize: 15,
                    marginBottom: 8
                },
                children: `Remove override?`
            }), (0, K.jsxs)(`div`, {
                style: {
                    fontSize: 13,
                    color: `var(--ink-muted)`,
                    marginBottom: 24
                },
                children: [`This will remove the tax override for `, (0, K.jsx)(`b`, {
                    children: e
                }), ` and recalculate their payroll for this cycle.`]
            }), (0, K.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 10,
                    justifyContent: `flex-end`
                },
                children: [(0, K.jsx)(`button`, {
                    className: `btn bs bsm`,
                    type: `button`,
                    onClick: n,
                    children: `Cancel`
                }), (0, K.jsx)(`button`, {
                    className: `btn bsm`,
                    type: `button`,
                    style: {
                        background: `var(--danger)`,
                        color: `#fff`,
                        border: `none`
                    },
                    onClick: t,
                    children: `Remove`
                })]
            })]
        })
    }), document.body)
}

function bn({
    month: e,
    year: t
}) {
    let [n, r] = (0, q.useState)(`it`), [i, a] = (0, q.useState)(() => P(25)), [o, c] = (0, q.useState)(() => P(25)), [l, u] = (0, q.useState)(null), [f, p] = (0, q.useState)(null), [h, g] = (0, q.useState)(null), _ = (0, q.useRef)(0), v = `${e}-${t}`, y = h && h.cycle === v ? h.which : null, b = s(), {
        toast: x
    } = d(), S = !!(e && t) && y === null;
    async function C(n) {
        if (!e || !t) return;
        let r = ++_.current;
        g({
            which: n,
            cycle: v,
            run: r
        });
        try {
            await Kt(n === `it` ? `income_tax` : `professional_tax`, e, t), b.invalidateQueries({
                queryKey: [`payroll`, `run`]
            }), B(b, e, t), b.invalidateQueries({
                queryKey: [`payroll`, `admin`, `run`, `overview`, e, t]
            }), x({
                variant: `success`,
                title: `Copied`,
                description: n === `it` ? `Income tax overrides copied from previous month.` : `PT overrides copied from previous month.`
            })
        } catch (e) {
            x({
                variant: `error`,
                title: `Copy failed`,
                description: e instanceof Error ? e.message : `Try again.`
            })
        } finally {
            g(e => e && e.run === r ? null : e)
        }
    }
    let w = j(i.search, 400),
        T = j(o.search, 400),
        {
            data: E,
            isLoading: D,
            isFetching: O
        } = H(e, t, G({ ...i,
            search: w
        })),
        {
            data: k,
            isLoading: A,
            isFetching: M
        } = ue(e, t, G({ ...o,
            search: T
        })),
        {
            mutateAsync: N
        } = ne(e, t),
        {
            mutateAsync: F
        } = te(e, t),
        {
            mutateAsync: I
        } = oe(e, t),
        {
            mutateAsync: ee
        } = fe(e, t);
    async function L() {
        if (!l) return;
        let {
            uu: e,
            name: t,
            type: n
        } = l;
        u(null);
        let r = n === `it` ? F : ee;
        try {
            await r({
                employeeUu: e
            }), x({
                variant: `success`,
                title: `Override removed`,
                description: `${t}'s override has been removed.`
            })
        } catch (e) {
            x({
                variant: `error`,
                title: `Delete failed`,
                description: e instanceof Error ? e.message : `Try again.`
            })
        }
    }
    let R = e => Number(String(e ? ? ``).replace(/,/g, ``)) || 0;
    return (0, K.jsxs)(`div`, {
        id: `p2-run-tax`,
        children: [l && (0, K.jsx)(yn, {
            name: l.name,
            onConfirm: L,
            onCancel: () => u(null)
        }), (0, K.jsx)(m, {
            open: f !== null,
            title: `Confirm your action`,
            message: `This action will copy previous month's data to this month. Are you sure you want to continue?`,
            confirmLabel: `Yes`,
            cancelLabel: `No`,
            onConfirm: () => {
                f && C(f)
            },
            onCancel: () => p(null)
        }), (0, K.jsxs)(`div`, {
            className: `p2-itabs`,
            style: {
                marginBottom: 12
            },
            children: [(0, K.jsx)(`button`, {
                type: `button`,
                className: `p2-itab${n===`it`?` active`:``}`,
                onClick: () => r(`it`),
                children: `Income Tax`
            }), (0, K.jsx)(`button`, {
                type: `button`,
                className: `p2-itab${n===`pt`?` active`:``}`,
                onClick: () => r(`pt`),
                children: `Professional Tax`
            })]
        }), n === `it` && (O ? (0, K.jsx)(Z, {
            cols: 5
        }) : (0, K.jsx)(U, {
            dataMode: `server`,
            columns: [{
                key: `employee_number`,
                label: `ID`,
                width: 90,
                pin: `left`,
                sortable: !0,
                render: e => (0, K.jsx)(`span`, {
                    style: {
                        color: `var(--ink-muted)`,
                        fontWeight: 600
                    },
                    children: e.employee_number
                })
            }, {
                key: `full_name`,
                label: `Employee`,
                width: 200,
                pin: `left`,
                sortable: !0,
                render: e => (0, K.jsx)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 9
                    },
                    children: (0, K.jsx)(`span`, {
                        children: e.full_name
                    })
                })
            }, {
                key: `income_tax`,
                label: `Income Tax`,
                width: 160,
                sortable: !0,
                filter: {
                    type: `number`
                },
                editable: !0,
                editor: {
                    type: `number`
                },
                editValue: e => String(R(e.income_tax)),
                validate: e => {
                    let t = Number(e);
                    return e === `` || Number.isNaN(t) ? `Required` : t < 0 ? `≥ 0` : null
                },
                render: e => (0, K.jsxs)(`span`, {
                    children: [`₹`, R(e.income_tax).toLocaleString(`en-IN`)]
                })
            }, {
                key: `income_tax_ytd`,
                label: `Income Tax · YTD`,
                width: 160,
                sortable: !0,
                render: e => (0, K.jsxs)(`span`, {
                    style: {
                        color: `var(--ink-muted)`
                    },
                    children: [`₹`, R(e.income_tax_ytd).toLocaleString(`en-IN`)]
                })
            }, {
                key: `action`,
                label: `Action`,
                width: 130,
                pin: `right`,
                render: (e, t, n) => (0, K.jsxs)(`span`, {
                    className: `p2-ed-act`,
                    style: {
                        gap: 8
                    },
                    children: [(0, K.jsx)(Q, {
                        edit: n,
                        edited: !1,
                        editTitle: `Edit`
                    }), !n.editing && e.it_uu_id && (0, K.jsx)(`button`, {
                        className: `p2-ic-btn danger`,
                        type: `button`,
                        title: `Delete`,
                        disabled: n.anyEditing,
                        style: {
                            marginLeft: 8
                        },
                        onClick: () => u({
                            uu: String(e.uu),
                            name: e.full_name,
                            type: `it`
                        }),
                        children: (0, K.jsxs)(`svg`, {
                            width: `13`,
                            height: `13`,
                            fill: `none`,
                            stroke: `currentColor`,
                            strokeWidth: `2`,
                            viewBox: `0 0 16 16`,
                            children: [(0, K.jsx)(`polyline`, {
                                points: `2,4 14,4`
                            }), (0, K.jsx)(`path`, {
                                d: `M5 4V2h6v2M6 7v5M10 7v5`
                            }), (0, K.jsx)(`rect`, {
                                x: `3`,
                                y: `4`,
                                width: `10`,
                                height: `10`,
                                rx: `1`
                            })]
                        })
                    })]
                })
            }],
            data: E ? .results ? ? [],
            rowKey: e => String(e.uu),
            state: i,
            onStateChange: a,
            rowCount: E ? .total ? ? 0,
            searchable: !0,
            loading: D,
            editMode: `row`,
            actions: (0, K.jsx)(en, {
                extra: (0, K.jsx)(`button`, {
                    className: `btn bp bsm`,
                    type: `button`,
                    disabled: !S,
                    onClick: () => p(`it`),
                    children: y === `it` ? `Copying…` : `Copy from previous month`
                }),
                onImport: n => ot(n, e, t),
                onTemplate: () => at(e, t),
                onExport: () => it(e, t)
            }),
            onRowSave: async (e, t) => {
                try {
                    await N({
                        employeeUu: String(e.uu),
                        incomeTax: Number(t.income_tax)
                    }), x({
                        variant: `success`,
                        title: `Income tax saved`
                    })
                } catch (e) {
                    throw x({
                        variant: `error`,
                        title: `Save failed`,
                        description: e instanceof Error ? e.message : `Try again.`
                    }), e
                }
            },
            emptyState: (0, K.jsxs)(K.Fragment, {
                children: [(0, K.jsx)(`span`, {
                    className: `ktbl-empty-icon`,
                    children: `🧾`
                }), (0, K.jsx)(`span`, {
                    children: `No income tax data for this cycle`
                })]
            })
        })), n === `pt` && (M ? (0, K.jsx)(Z, {
            cols: 5
        }) : (0, K.jsx)(U, {
            dataMode: `server`,
            columns: [{
                key: `employee_number`,
                label: `ID`,
                width: 90,
                pin: `left`,
                sortable: !0,
                render: e => (0, K.jsx)(`span`, {
                    style: {
                        color: `var(--ink-muted)`,
                        fontWeight: 600
                    },
                    children: e.employee_number
                })
            }, {
                key: `full_name`,
                label: `Employee`,
                width: 200,
                pin: `left`,
                sortable: !0,
                render: e => (0, K.jsx)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 9
                    },
                    children: (0, K.jsx)(`span`, {
                        children: e.full_name
                    })
                })
            }, {
                key: `pt`,
                label: `PT`,
                width: 140,
                sortable: !0,
                filter: {
                    type: `number`
                },
                editable: !0,
                editor: {
                    type: `number`
                },
                editValue: e => String(R(e.pt)),
                validate: e => {
                    let t = Number(e);
                    return e === `` || Number.isNaN(t) ? `Required` : t < 0 ? `≥ 0` : null
                },
                render: e => (0, K.jsxs)(`span`, {
                    children: [`₹`, R(e.pt).toLocaleString(`en-IN`)]
                })
            }, {
                key: `pt_ytd`,
                label: `PT · YTD`,
                width: 140,
                sortable: !0,
                render: e => (0, K.jsxs)(`span`, {
                    style: {
                        color: `var(--ink-muted)`
                    },
                    children: [`₹`, R(e.pt_ytd).toLocaleString(`en-IN`)]
                })
            }, {
                key: `action`,
                label: `Action`,
                width: 130,
                pin: `right`,
                render: (e, t, n) => (0, K.jsxs)(`span`, {
                    className: `p2-ed-act`,
                    style: {
                        gap: 8
                    },
                    children: [(0, K.jsx)(Q, {
                        edit: n,
                        edited: !1,
                        editTitle: `Edit`
                    }), !n.editing && e.pt_uuid && (0, K.jsx)(`button`, {
                        className: `p2-ic-btn danger`,
                        type: `button`,
                        title: `Delete`,
                        disabled: n.anyEditing,
                        style: {
                            marginLeft: 8
                        },
                        onClick: () => u({
                            uu: String(e.uu),
                            name: e.full_name,
                            type: `pt`
                        }),
                        children: (0, K.jsxs)(`svg`, {
                            width: `13`,
                            height: `13`,
                            fill: `none`,
                            stroke: `currentColor`,
                            strokeWidth: `2`,
                            viewBox: `0 0 16 16`,
                            children: [(0, K.jsx)(`polyline`, {
                                points: `2,4 14,4`
                            }), (0, K.jsx)(`path`, {
                                d: `M5 4V2h6v2M6 7v5M10 7v5`
                            }), (0, K.jsx)(`rect`, {
                                x: `3`,
                                y: `4`,
                                width: `10`,
                                height: `10`,
                                rx: `1`
                            })]
                        })
                    })]
                })
            }],
            data: k ? .results ? ? [],
            rowKey: e => String(e.uu),
            state: o,
            onStateChange: c,
            rowCount: k ? .total ? ? 0,
            searchable: !0,
            loading: A,
            editMode: `row`,
            actions: (0, K.jsx)(en, {
                extra: (0, K.jsx)(`button`, {
                    className: `btn bp bsm`,
                    type: `button`,
                    disabled: !S,
                    onClick: () => p(`pt`),
                    children: y === `pt` ? `Copying…` : `Copy from previous month`
                }),
                onImport: n => lt(n, e, t),
                onTemplate: () => ct(e, t),
                onExport: () => st(e, t)
            }),
            onRowSave: async (e, t) => {
                try {
                    await I({
                        employeeUu: String(e.uu),
                        pt: Number(t.pt)
                    }), x({
                        variant: `success`,
                        title: `PT saved`
                    })
                } catch (e) {
                    throw x({
                        variant: `error`,
                        title: `Save failed`,
                        description: e instanceof Error ? e.message : `Try again.`
                    }), e
                }
            },
            emptyState: (0, K.jsxs)(K.Fragment, {
                children: [(0, K.jsx)(`span`, {
                    className: `ktbl-empty-icon`,
                    children: `🧾`
                }), (0, K.jsx)(`span`, {
                    children: `No PT data for this cycle`
                })]
            })
        }))]
    })
}

function xn({
    month: e,
    year: t,
    onClose: n,
    onSaved: r
}) {
    let [i, a] = (0, q.useState)(``), [o, s] = (0, q.useState)(`hold`), [c, l] = (0, q.useState)(!1), [f, p] = (0, q.useState)(``), {
        toast: m
    } = d();
    async function g() {
        if (i) {
            l(!0), p(``);
            try {
                await u(`/kapi/v1/payroll/run/salary-on-hold/${e}/${t}/`, {
                    method: `POST`,
                    body: JSON.stringify({
                        employee_uu: i,
                        pay_action: o
                    })
                }), m({
                    title: `Salary hold saved.`,
                    variant: `success`
                }), r(), n()
            } catch (e) {
                let t = e ? .error ? .message ? ? e ? .message ? ? `Failed to save.`;
                p(t), m({
                    title: t,
                    variant: `error`
                })
            } finally {
                l(!1)
            }
        }
    }
    return (0, K.jsxs)(h, {
        open: !0,
        onOpenChange: e => {
            e || n()
        },
        icon: `⏸`,
        title: `Add Employee`,
        subtitle: `Hold or release this employee's salary for the cycle.`,
        footer: (0, K.jsxs)(K.Fragment, {
            children: [(0, K.jsx)(`button`, {
                className: `btn bs`,
                type: `button`,
                onClick: n,
                disabled: c,
                children: `Cancel`
            }), (0, K.jsx)(`button`, {
                className: `btn bp`,
                type: `button`,
                onClick: g,
                disabled: !i || c,
                children: c ? `Saving…` : `Save`
            })]
        }),
        children: [(0, K.jsxs)(`div`, {
            className: `mfield`,
            children: [(0, K.jsx)(`label`, {
                children: `Employee`
            }), (0, K.jsx)(M, {
                value: i,
                onChange: e => a(e)
            })]
        }), (0, K.jsxs)(`div`, {
            className: `mfield`,
            children: [(0, K.jsx)(`label`, {
                children: `Pay Action`
            }), (0, K.jsxs)(`select`, {
                className: `form-input`,
                value: o,
                onChange: e => s(e.target.value),
                style: {
                    width: `100%`,
                    boxSizing: `border-box`
                },
                children: [(0, K.jsx)(`option`, {
                    value: `hold`,
                    children: `On Hold`
                }), (0, K.jsx)(`option`, {
                    value: `pay`,
                    children: `Pay`
                })]
            })]
        }), f && (0, K.jsx)(`div`, {
            style: {
                fontSize: 12,
                color: `var(--danger)`
            },
            children: f
        })]
    })
}

function Sn({
    month: e,
    year: t
}) {
    let [n, r] = (0, q.useState)(() => P(25)), [i, a] = (0, q.useState)(!1), o = s(), {
        toast: c
    } = d(), l = j(n.search, 400), {
        data: f,
        isLoading: p,
        isFetching: m
    } = F(e, t, G({ ...n,
        search: l
    })), h = f ? .results ? ? [];
    async function g(n, r) {
        try {
            await u(`/kapi/v1/payroll/run/salary-on-hold/${e}/${t}/`, {
                method: `POST`,
                body: JSON.stringify({
                    employee_uu: n,
                    pay_action: r === `On Hold` ? `hold` : `pay`
                })
            }), c({
                title: `Salary hold updated.`,
                variant: `success`
            }), o.invalidateQueries({
                queryKey: [`payroll`, `run`, `salary-on-hold`, e, t]
            })
        } catch (e) {
            c({
                title: e ? .error ? .message ? ? `Failed to update.`,
                variant: `error`
            })
        }
    }
    return (0, K.jsxs)(`div`, {
        id: `p2-run-hold`,
        children: [i && (0, K.jsx)(xn, {
            month: e,
            year: t,
            onClose: () => a(!1),
            onSaved: () => o.invalidateQueries({
                queryKey: [`payroll`, `run`, `salary-on-hold`, e, t]
            })
        }), m ? (0, K.jsx)(Z, {
            cols: 5
        }) : (0, K.jsx)(U, {
            dataMode: `server`,
            columns: [{
                key: `employee_number`,
                label: `ID`,
                width: 90,
                pin: `left`,
                sortable: !0,
                render: e => (0, K.jsx)(`span`, {
                    style: {
                        color: `var(--ink-muted)`,
                        fontWeight: 600
                    },
                    children: e.employee_number
                })
            }, {
                key: `employee_name`,
                label: `Employee`,
                width: 200,
                pin: `left`,
                sortable: !0,
                render: e => (0, K.jsx)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 9
                    },
                    children: (0, K.jsx)(`span`, {
                        children: e.employee_name
                    })
                })
            }, {
                key: `pay_action`,
                label: `Pay Action`,
                width: 150,
                sortable: !0,
                editable: !0,
                editor: {
                    type: `select`,
                    options: [{
                        label: `On Hold`,
                        value: `On Hold`
                    }, {
                        label: `Pay`,
                        value: `Pay`
                    }]
                },
                editValue: e => e.pay_action ? ? `On Hold`,
                render: e => (0, K.jsx)(`span`, {
                    children: e.pay_action ? ? `On Hold`
                })
            }, {
                key: `start_period`,
                label: `Start Period`,
                width: 140,
                sortable: !0,
                render: e => (0, K.jsx)(`span`, {
                    children: e.start_period || `—`
                })
            }, {
                key: `action`,
                label: `Action`,
                width: 110,
                pin: `right`,
                render: (e, t, n) => (0, K.jsx)(Q, {
                    edit: n,
                    edited: !1,
                    editTitle: `Edit`
                })
            }],
            data: h,
            rowKey: e => e.employee_uu,
            state: n,
            onStateChange: r,
            rowCount: f ? .total ? ? 0,
            searchable: !0,
            loading: p,
            editMode: `row`,
            actions: (0, K.jsx)(tn, {
                onExport: () => ut(e, t)
            }),
            onRowSave: (e, t) => g(e.employee_uu, t.pay_action),
            emptyState: (0, K.jsxs)(K.Fragment, {
                children: [(0, K.jsx)(`span`, {
                    className: `ktbl-empty-icon`,
                    children: `⏸`
                }), (0, K.jsx)(`span`, {
                    children: `No salary holds for this cycle`
                })]
            })
        }), (0, K.jsx)(`div`, {
            style: {
                marginTop: 10
            },
            children: (0, K.jsx)(`button`, {
                className: `btn bp bsm`,
                type: `button`,
                onClick: () => a(!0),
                children: `＋ Add Employee`
            })
        }), (0, K.jsx)(`div`, {
            style: {
                marginTop: 10,
                fontSize: 11.5,
                color: `var(--danger)`,
                lineHeight: 1.5
            },
            children: `*Note: Salary on hold cannot be reversed once payout has been initiated. If you wish to run payroll for all employees but defer payout, we recommend not keeping the salary on hold — run payroll for all employees and process payout in batches.`
        })]
    })
}

function Cn(e, t, n, r, i) {
    let a = (e, t) => Number(e[t] ? ? 0);
    return [{
        key: `employee_number`,
        label: `ID`,
        width: 90,
        pin: `left`,
        sortable: !0,
        render: e => (0, K.jsx)(`span`, {
            style: {
                color: `var(--ink-muted)`,
                fontWeight: 600
            },
            children: e.employee_number
        })
    }, {
        key: `employee_name`,
        label: `Employee`,
        width: 200,
        pin: `left`,
        sortable: !0,
        render: e => (0, K.jsx)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 9
            },
            children: (0, K.jsx)(`span`, {
                children: e.employee_name
            })
        })
    }, {
        key: e,
        label: t,
        width: 150,
        sortable: !0,
        filter: {
            type: `number`
        },
        editable: !0,
        editor: {
            type: `number`
        },
        editValue: t => a(t, e),
        validate: e => {
            let t = Number(e);
            return e === `` || Number.isNaN(t) ? `Required` : t < 0 ? `≥ 0` : null
        },
        render: t => (0, K.jsx)(`span`, {
            children: a(t, e)
        })
    }, {
        key: n,
        label: r,
        width: 170,
        sortable: !0,
        filter: {
            type: `number`
        },
        editable: !0,
        editor: {
            type: `number`,
            step: .5
        },
        editValue: e => a(e, n),
        validate: e => {
            let t = Number(e);
            return e === `` || Number.isNaN(t) ? `Required` : t < 0 ? `≥ 0` : null
        },
        render: e => (0, K.jsx)(`span`, {
            children: a(e, n)
        })
    }, {
        key: `overtime_amount`,
        label: `Overtime Amount`,
        width: 150,
        sortable: !0,
        editable: !0,
        editor: {
            type: `number`,
            step: .01
        },
        editValue: e => a(e, `overtime_amount`),
        validate: e => {
            let t = Number(e);
            return e === `` || Number.isNaN(t) ? `Required` : t < 0 ? `≥ 0` : null
        },
        render: e => (0, K.jsx)(`span`, {
            children: String(e.overtime_amount ? ? `—`)
        })
    }, {
        key: `overtime_hours`,
        label: `Overtime Hours (Hrs.MM)`,
        width: 170,
        sortable: !0,
        filter: {
            type: `number`
        },
        editable: !0,
        editor: {
            type: `text`
        },
        editValue: e => Ve(e.overtime_hours),
        validate: e => He(e),
        render: e => {
            let t = e.overtime_hours;
            return (0, K.jsx)(`span`, {
                children: t == null ? `—` : Ve(t)
            })
        }
    }, {
        key: `action`,
        label: `Action`,
        width: 110,
        pin: `right`,
        render: (e, t, n) => (0, K.jsx)(Q, {
            edit: n,
            edited: e.employee_uu in i,
            editTitle: `Edit`
        })
    }]
}

function wn({
    month: e,
    year: t
}) {
    let [n, r] = (0, q.useState)(`hourly`), [i, a] = (0, q.useState)(() => P(25)), [o, c] = (0, q.useState)(() => P(25)), [l, u] = (0, q.useState)(() => P(25)), {
        toast: f
    } = d(), p = s(), m = j(i.search, 400), h = j(o.search, 400), g = j(l.search, 400), {
        data: _,
        isLoading: v,
        isFetching: y
    } = R(e, t, G({ ...i,
        search: m
    })), {
        data: b,
        isLoading: x,
        isFetching: S
    } = z(e, t, G({ ...o,
        search: h
    })), {
        data: C,
        isLoading: w,
        isFetching: T
    } = W(e, t, G({ ...l,
        search: g
    })), {
        mutateAsync: E
    } = ie(e, t), {
        mutateAsync: D
    } = pe(e, t), {
        mutateAsync: O
    } = ee(e, t), k = _ ? .results ? ? [], A = b ? .results ? ? [], M = C ? .results ? ? [], N = Cn(`hourly_wage`, `Hourly Wage`, `hours_worked`, `No. of hours worked`, {}), F = Cn(`daily_wage`, `Daily Wage`, `days_worked`, `No. of days worked`, {}), I = Cn(`wage_per_job`, `Job Rate`, `jobs_worked`, `No. of jobs worked`, {}), L = n === `hourly` ? y : n === `daily` ? S : T, V = n === `hourly` ? v : n === `daily` ? x : w, H = n === `hourly` ? k : n === `daily` ? A : M, te = n === `hourly` ? i : n === `daily` ? o : l, ne = n === `hourly` ? a : n === `daily` ? c : u, re = n === `hourly` ? _ ? .total ? ? 0 : n === `daily` ? b ? .total ? ? 0 : C ? .total ? ? 0;
    async function ae(e, t) {
        let r = {
            employee_uu: e.employee_uu,
            ...t
        };
        try {
            n === `hourly` ? await E(r) : n === `daily` ? await D(r) : await O(r), f({
                title: `Wage updated.`,
                variant: `success`
            })
        } catch (e) {
            f({
                title: e ? .error ? .message ? ? `Failed to save.`,
                variant: `error`
            })
        }
    }
    return (0, K.jsxs)(`div`, {
        id: `p2-run-wage`,
        children: [(0, K.jsx)(Yt, {
            tabs: [{
                id: `hourly`,
                label: `Hourly Wage`
            }, {
                id: `daily`,
                label: `Daily Wage`
            }, {
                id: `job`,
                label: `Job Based Wage`
            }],
            active: n,
            onChange: e => r(e)
        }), L ? (0, K.jsx)(Z, {
            cols: 7
        }) : (0, K.jsx)(U, {
            dataMode: `server`,
            columns: n === `hourly` ? N : n === `daily` ? F : I,
            data: H,
            rowKey: e => e.employee_uu,
            state: te,
            onStateChange: ne,
            rowCount: re,
            searchable: !0,
            loading: V,
            editMode: `row`,
            actions: (() => {
                let r = n === `job` ? `job-based` : n;
                return (0, K.jsx)(en, {
                    extra: (0, K.jsx)(`button`, {
                        className: `btn bp bsm`,
                        type: `button`,
                        onClick: () => {
                            Kt(n === `job` ? `job_based_wage` : n === `daily` ? `daily_wage` : `hourly_wage`, e, t).then(() => {
                                p.invalidateQueries({
                                    queryKey: [`payroll`, `run`]
                                }), B(p, e, t), f({
                                    variant: `success`,
                                    title: `Copied`,
                                    description: `Wage overrides copied from previous month.`
                                })
                            }).catch(e => f({
                                variant: `error`,
                                title: `Copy failed`,
                                description: e instanceof Error ? e.message : `Try again.`
                            }))
                        },
                        children: `Copy from previous month`
                    }),
                    onImport: n => pt(r, n, e, t),
                    onTemplate: () => ft(r, e, t),
                    onExport: () => dt(r, e, t)
                })
            })(),
            onRowSave: ae,
            emptyState: (0, K.jsxs)(K.Fragment, {
                children: [(0, K.jsx)(`span`, {
                    className: `ktbl-empty-icon`,
                    children: `⚙`
                }), (0, K.jsxs)(`span`, {
                    children: [`No `, n, ` wage employees for this cycle`]
                })]
            })
        })]
    })
}
var $ = (e, t) => `${Ut[e-1]} ${t}`,
    Tn = e => e instanceof Error ? e.message : `Try again.`;

function En({
    list: e
}) {
    return e.length ? (0, K.jsx)(`div`, {
        style: {
            fontSize: 11,
            color: `var(--warning, #b7791f)`,
            marginTop: 2
        },
        children: e.join(` · `)
    }) : null
}

function Dn({
    month: e,
    year: t,
    eligible: n,
    editing: r,
    onClose: i
}) {
    let [a, o] = (0, q.useState)(r ? .employee_uu ? ? ``), [s, c] = (0, q.useState)(r ? `${r.from_month}-${r.from_year}` : ``), [l, u] = (0, q.useState)(r ? .no_of_days ? ? ``), [f, p] = (0, q.useState)(``), {
        toast: m
    } = d(), g = Vt(`lop-arrears`, e, t), _ = n.find(e => e.employee_uu === a), v = _ ? .sources.find(e => `${e.month}-${e.year}` === s);
    async function y() {
        p(``);
        let [e, t] = s.split(`-`).map(Number);
        try {
            r ? await g.mutateAsync({
                method: `PATCH`,
                id: r.id,
                body: {
                    no_of_days: l
                }
            }) : await g.mutateAsync({
                method: `POST`,
                body: {
                    employee_uu: a,
                    from_month: e,
                    from_year: t,
                    no_of_days: l
                }
            }), m({
                variant: `success`,
                title: r ? `LOP arrear updated` : `LOP arrear added`
            }), i()
        } catch (e) {
            p(Tn(e))
        }
    }
    return (0, K.jsxs)(h, {
        open: !0,
        onOpenChange: e => {
            e || i()
        },
        icon: `↺`,
        title: r ? `Edit LOP Reversal` : `Add LOP Reversal`,
        subtitle: `Pay back LOP days docked in an already-closed month, in this cycle.`,
        footer: (0, K.jsxs)(K.Fragment, {
            children: [(0, K.jsx)(`button`, {
                className: `btn bs`,
                type: `button`,
                onClick: i,
                disabled: g.isPending,
                children: `Cancel`
            }), (0, K.jsx)(`button`, {
                className: `btn bp`,
                type: `button`,
                onClick: y,
                disabled: !a || !s || !l || g.isPending,
                children: g.isPending ? `Saving…` : `Save`
            })]
        }),
        children: [(0, K.jsxs)(`div`, {
            className: `mfield`,
            children: [(0, K.jsx)(`label`, {
                children: `Employee`
            }), r ? (0, K.jsxs)(`div`, {
                children: [r.employee_name, ` (`, r.employee_number, `)`]
            }) : (0, K.jsxs)(`select`, {
                className: `form-input`,
                style: {
                    width: `100%`
                },
                value: a,
                onChange: e => {
                    o(e.target.value), c(``)
                },
                children: [(0, K.jsx)(`option`, {
                    value: ``,
                    children: n.length ? `Select employee` : `No employee has LOP left to reverse`
                }), n.map(e => (0, K.jsxs)(`option`, {
                    value: e.employee_uu,
                    children: [e.employee_name, ` (`, e.employee_number, `)`]
                }, e.employee_uu))]
            })]
        }), (0, K.jsxs)(`div`, {
            className: `mfield`,
            children: [(0, K.jsx)(`label`, {
                children: `LOP month`
            }), r ? (0, K.jsx)(`div`, {
                children: $(r.from_month, r.from_year)
            }) : (0, K.jsxs)(`select`, {
                className: `form-input`,
                style: {
                    width: `100%`
                },
                value: s,
                onChange: e => c(e.target.value),
                disabled: !_,
                children: [(0, K.jsx)(`option`, {
                    value: ``,
                    children: `Select month`
                }), _ ? .sources.map(e => (0, K.jsxs)(`option`, {
                    value: `${e.month}-${e.year}`,
                    children: [$(e.month, e.year), ` · `, e.available, ` of `, e.total, ` days left`]
                }, `${e.month}-${e.year}`))]
            })]
        }), (0, K.jsxs)(`div`, {
            className: `mfield`,
            children: [(0, K.jsx)(`label`, {
                children: `Days to reverse`
            }), (0, K.jsx)(`input`, {
                className: `form-input`,
                type: `number`,
                min: .5,
                step: .5,
                max: v ? Number(v.available) : void 0,
                value: l,
                onChange: e => u(e.target.value),
                style: {
                    width: `100%`
                }
            })]
        }), f && (0, K.jsx)(`div`, {
            style: {
                fontSize: 12,
                color: `var(--danger)`
            },
            children: f
        })]
    })
}

function On({
    month: e,
    year: t,
    eligible: n,
    onClose: r
}) {
    let i = (e, t) => `${t}-${String(e).padStart(2,`0`)}`,
        a = e && t ? e === 1 ? i(12, t - 1) : i(e - 1, t) : ``,
        [o, s] = (0, q.useState)(``),
        [c, l] = (0, q.useState)(``),
        [u, f] = (0, q.useState)(a),
        [p, m] = (0, q.useState)(``),
        {
            toast: g
        } = d(),
        _ = Vt(`salary-revision-arrears`, e, t);
    async function v() {
        m(``);
        let [e, t] = c.split(`-`).map(Number), [n, i] = u.split(`-`).map(Number);
        try {
            await _.mutateAsync({
                method: `POST`,
                body: {
                    employee_uu: o,
                    from_month: t,
                    from_year: e,
                    to_month: i,
                    to_year: n
                }
            }), g({
                variant: `success`,
                title: `Salary revision arrear added`
            }), r()
        } catch (e) {
            m(Tn(e))
        }
    }
    return (0, K.jsxs)(h, {
        open: !0,
        onOpenChange: e => {
            e || r()
        },
        icon: `↗`,
        title: `Add Salary Revision Arrear`,
        subtitle: `Pay the difference a backdated revision owes for months already paid at the old rate.`,
        footer: (0, K.jsxs)(K.Fragment, {
            children: [(0, K.jsx)(`button`, {
                className: `btn bs`,
                type: `button`,
                onClick: r,
                disabled: _.isPending,
                children: `Cancel`
            }), (0, K.jsx)(`button`, {
                className: `btn bp`,
                type: `button`,
                onClick: v,
                disabled: !o || !c || !u || _.isPending,
                children: _.isPending ? `Saving…` : `Save`
            })]
        }),
        children: [(0, K.jsxs)(`div`, {
            className: `mfield`,
            children: [(0, K.jsx)(`label`, {
                children: `Employee`
            }), (0, K.jsxs)(`select`, {
                className: `form-input`,
                style: {
                    width: `100%`
                },
                value: o,
                onChange: e => {
                    let t = n.find(t => t.employee_uu === e.target.value);
                    s(e.target.value), l(t ? i(t.eff_month, t.eff_year) : ``)
                },
                children: [(0, K.jsx)(`option`, {
                    value: ``,
                    children: n.length ? `Select employee` : `No employee has a backdated revision`
                }), n.map(e => (0, K.jsxs)(`option`, {
                    value: e.employee_uu,
                    children: [e.employee_name, ` (`, e.employee_number, `) · effective `, $(e.eff_month, e.eff_year)]
                }, e.employee_uu))]
            })]
        }), (0, K.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 10
            },
            children: [(0, K.jsxs)(`div`, {
                className: `mfield`,
                style: {
                    flex: 1
                },
                children: [(0, K.jsx)(`label`, {
                    children: `From month`
                }), (0, K.jsx)(`input`, {
                    className: `form-input`,
                    type: `month`,
                    value: c,
                    max: a,
                    onChange: e => l(e.target.value),
                    style: {
                        width: `100%`
                    }
                })]
            }), (0, K.jsxs)(`div`, {
                className: `mfield`,
                style: {
                    flex: 1
                },
                children: [(0, K.jsx)(`label`, {
                    children: `To month`
                }), (0, K.jsx)(`input`, {
                    className: `form-input`,
                    type: `month`,
                    value: u,
                    min: c,
                    max: a,
                    onChange: e => f(e.target.value),
                    style: {
                        width: `100%`
                    }
                })]
            })]
        }), p && (0, K.jsx)(`div`, {
            style: {
                fontSize: 12,
                color: `var(--danger)`
            },
            children: p
        })]
    })
}

function kn({
    kind: e,
    row: t,
    month: n,
    year: r,
    onClose: i
}) {
    let {
        toast: a
    } = d(), o = Vt(e, n, r);
    return (0, K.jsx)(h, {
        open: !0,
        onOpenChange: e => {
            e || i()
        },
        title: `Delete arrear?`,
        footer: (0, K.jsxs)(K.Fragment, {
            children: [(0, K.jsx)(`button`, {
                className: `btn bs`,
                type: `button`,
                onClick: i,
                disabled: o.isPending,
                children: `Cancel`
            }), (0, K.jsx)(`button`, {
                className: `btn`,
                type: `button`,
                style: {
                    background: `var(--danger)`,
                    color: `#fff`,
                    border: `none`
                },
                disabled: o.isPending,
                onClick: async () => {
                    try {
                        await o.mutateAsync({
                            method: `DELETE`,
                            id: t.id
                        }), a({
                            variant: `success`,
                            title: `Arrear deleted`
                        }), i()
                    } catch (e) {
                        a({
                            variant: `error`,
                            title: `Delete failed`,
                            description: Tn(e)
                        })
                    }
                },
                children: o.isPending ? `Deleting…` : `Delete`
            })]
        }),
        children: (0, K.jsxs)(`div`, {
            style: {
                fontSize: 13
            },
            children: [`This removes the arrear for `, (0, K.jsx)(`b`, {
                children: t.employee_name
            }), ` and recalculates their payroll for this cycle.`]
        })
    })
}

function An({
    month: e,
    year: t
}) {
    let [n, r] = (0, q.useState)(`lop`), [i, a] = (0, q.useState)(``), [o, s] = (0, q.useState)(null), [c, l] = (0, q.useState)(!1), {
        toast: u
    } = d(), p = zt(e, t), m = Bt(e, t), h = n === `lop` ? `lop-arrears` : `salary-revision-arrears`, g = n === `lop` ? p : m, _ = g.data ? .run_payroll_complete ? ? !1, v = i.toLowerCase(), y = e => !v || e.employee_name.toLowerCase().includes(v) || e.employee_number.toLowerCase().includes(v), b = (e, t) => _ ? null : (0, K.jsxs)(`span`, {
        style: {
            display: `flex`,
            gap: 8
        },
        children: [t && (0, K.jsx)(`button`, {
            className: `p2-ic-btn`,
            type: `button`,
            title: `Edit`,
            onClick: t,
            children: `✎`
        }), (0, K.jsx)(`button`, {
            className: `p2-ic-btn danger`,
            type: `button`,
            title: `Delete`,
            onClick: () => s({
                type: `delete`,
                row: e
            }),
            children: (0, K.jsxs)(`svg`, {
                width: `13`,
                height: `13`,
                fill: `none`,
                stroke: `currentColor`,
                strokeWidth: `2`,
                viewBox: `0 0 16 16`,
                children: [(0, K.jsx)(`polyline`, {
                    points: `2,4 14,4`
                }), (0, K.jsx)(`path`, {
                    d: `M5 4V2h6v2M6 7v5M10 7v5`
                }), (0, K.jsx)(`rect`, {
                    x: `3`,
                    y: `4`,
                    width: `10`,
                    height: `10`,
                    rx: `1`
                })]
            })
        })]
    }), x = [{
        key: `employee_number`,
        label: `ID`,
        width: 90,
        sticky: !0,
        sortable: !0,
        render: e => (0, K.jsx)(`span`, {
            style: {
                color: `var(--ink-muted)`,
                fontWeight: 600
            },
            children: e.employee_number
        })
    }, {
        key: `employee_name`,
        label: `Employee`,
        width: 200,
        sticky: !0,
        sortable: !0,
        render: e => (0, K.jsx)(`span`, {
            children: e.employee_name
        })
    }], S = {
        key: `amount`,
        label: `Arrear Amount`,
        width: 160,
        sortable: !0,
        sortValue: e => Number(e.amount),
        render: e => (0, K.jsxs)(`div`, {
            children: [(0, K.jsxs)(`span`, {
                style: {
                    fontWeight: 700
                },
                children: [`₹`, Number(e.amount).toLocaleString(`en-IN`)]
            }), (0, K.jsx)(En, {
                list: e.warnings
            })]
        })
    }, C = [...x, {
        key: `from`,
        label: `LOP Month`,
        width: 130,
        render: e => (0, K.jsx)(`span`, {
            children: $(e.from_month, e.from_year)
        })
    }, {
        key: `no_of_days`,
        label: `Days Reversed`,
        width: 130,
        sortable: !0,
        sortValue: e => Number(e.no_of_days),
        render: e => (0, K.jsx)(`span`, {
            children: Number(e.no_of_days)
        })
    }, S, {
        key: `action`,
        label: `Action`,
        width: 100,
        sticky: `right`,
        render: e => b(e, () => s({
            type: `edit`,
            row: e
        }))
    }], w = [...x, {
        key: `period`,
        label: `Arrear Period`,
        width: 190,
        render: e => (0, K.jsxs)(`span`, {
            children: [$(e.from_month, e.from_year), ` – `, $(e.to_month, e.to_year)]
        })
    }, S, {
        key: `action`,
        label: `Action`,
        width: 100,
        sticky: `right`,
        render: e => b(e)
    }], T = (0, K.jsxs)(`span`, {
        className: `srch`,
        style: {
            width: 240
        },
        children: [(0, K.jsxs)(`svg`, {
            fill: `none`,
            stroke: `currentColor`,
            strokeWidth: `2`,
            viewBox: `0 0 16 16`,
            children: [(0, K.jsx)(`circle`, {
                cx: `6.5`,
                cy: `6.5`,
                r: `5`
            }), (0, K.jsx)(`path`, {
                d: `M11 11l3 3`
            })]
        }), (0, K.jsx)(`input`, {
            type: `text`,
            placeholder: `Search name or ID…`,
            value: i,
            onChange: e => a(e.target.value)
        })]
    }), E = (0, K.jsxs)(`span`, {
        style: {
            display: `flex`,
            gap: 8
        },
        children: [(0, K.jsx)(`button`, {
            className: `btn bs bsm`,
            type: `button`,
            disabled: c,
            onClick: async () => {
                l(!0);
                try {
                    u({
                        variant: `success`,
                        title: `Export started`,
                        description: await Ht(h, e, t)
                    })
                } catch (e) {
                    u({
                        variant: `error`,
                        title: `Export failed`,
                        description: Tn(e)
                    })
                } finally {
                    l(!1)
                }
            },
            children: c ? `Exporting…` : `⬇ Export`
        }), !_ && (0, K.jsx)(`button`, {
            className: `btn bp bsm`,
            type: `button`,
            onClick: () => s({
                type: `add`
            }),
            children: `＋ Add Arrear`
        })]
    }), D = (0, K.jsxs)(K.Fragment, {
        children: [(0, K.jsx)(`span`, {
            className: `ktbl-empty-icon`,
            children: `↺`
        }), (0, K.jsxs)(`span`, {
            children: [`No `, n === `lop` ? `LOP reversal` : `salary revision`, ` arrears for this cycle`]
        })]
    });
    return (0, K.jsxs)(`div`, {
        id: `p2-run-arr`,
        children: [o ? .type === `delete` && (0, K.jsx)(kn, {
            kind: h,
            row: o.row,
            month: e,
            year: t,
            onClose: () => s(null)
        }), n === `lop` && (o ? .type === `add` || o ? .type === `edit`) && (0, K.jsx)(Dn, {
            month: e,
            year: t,
            eligible: p.data ? .eligible ? ? [],
            editing: o.type === `edit` ? o.row : null,
            onClose: () => s(null)
        }), n === `hike` && o ? .type === `add` && (0, K.jsx)(On, {
            month: e,
            year: t,
            eligible: m.data ? .eligible ? ? [],
            onClose: () => s(null)
        }), (0, K.jsx)(Yt, {
            tabs: [{
                id: `lop`,
                label: `LOP Reversal`
            }, {
                id: `hike`,
                label: `Salary Revision`
            }],
            active: n,
            onChange: e => {
                r(e), s(null)
            }
        }), _ && (0, K.jsx)(`div`, {
            style: {
                fontSize: 11.5,
                color: `var(--ink-muted)`,
                margin: `6px 0`
            },
            children: `Payroll for this cycle is complete — arrears are view only.`
        }), g.isError && (0, K.jsxs)(`div`, {
            style: {
                fontSize: 12,
                color: `var(--danger)`,
                margin: `6px 0`
            },
            children: [`Could not load arrears: `, Tn(g.error)]
        }), g.isLoading ? (0, K.jsx)(Z, {
            cols: 6
        }) : n === `lop` ? (0, K.jsx)(f, {
            columns: C,
            data: p.data ? .results ? ? [],
            rowKey: e => String(e.id),
            filterFn: y,
            isFiltering: !!i,
            height: 420,
            defaultPageSize: 10,
            toolbarLeading: T,
            toolbarActions: E,
            emptyState: D
        }) : (0, K.jsx)(f, {
            columns: w,
            data: m.data ? .results ? ? [],
            rowKey: e => String(e.id),
            filterFn: y,
            isFiltering: !!i,
            height: 420,
            defaultPageSize: 10,
            toolbarLeading: T,
            toolbarActions: E,
            emptyState: D
        })]
    })
}

function jn({
    overview: e
}) {
    let t = he(e ? .currentStep);
    return (0, K.jsx)(`div`, {
        className: `p2-runstrip`,
        ...A(`payroll.runStages`),
        children: _e.map((n, r) => {
            let i = t[r],
                a = i === `active` && n.id === `calculate` ? [e ? .pending ? `${e.pending} pending` : ``, e ? .pending != null && e.needsAttention ? `${e.needsAttention} need attention` : ``].filter(Boolean) : [],
                o = i === `active` ? [`In progress`, ...a].join(` · `) : ``,
                s = a.length ? `${Qt.pending} ${Qt.needsAttention}` : void 0;
            return (0, K.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`
                },
                children: [(0, K.jsxs)(`div`, {
                    className: `p2-rstep${i===`upcoming`?``:` `+i}`,
                    "data-stage": n.id,
                    "data-state": i,
                    children: [(0, K.jsx)(`div`, {
                        className: `c`,
                        children: i === `done` ? `✓` : r + 1
                    }), (0, K.jsxs)(`div`, {
                        children: [(0, K.jsx)(`div`, {
                            className: `t`,
                            children: n.label
                        }), (0, K.jsx)(`div`, {
                            className: `m`,
                            title: s,
                            children: o
                        })]
                    })]
                }), r < _e.length - 1 && (0, K.jsx)(`div`, {
                    className: `p2-rconn${i===`done`?` done`:``}`,
                    style: {
                        margin: `0 20px`
                    }
                })]
            }, n.id)
        })
    })
}

function Mn() {
    let e = L.useSearch(),
        t = e.month,
        n = e.year,
        r = xe(),
        [i, a] = Se(e.sub, `ov`, r),
        [o, s] = Se(e.view, `att`, r),
        {
            data: c
        } = we(t, n),
        l = [{
            id: `ov`,
            label: `Overview`,
            dot: `red`
        }, {
            id: `att`,
            label: `Attendance & Leave`
        }, {
            id: `var`,
            label: `Variable & Adhoc`,
            dot: `red`
        }, {
            id: `sal`,
            label: `Salary Revisions`
        }, {
            id: `arr`,
            label: `Arrears`
        }, {
            id: `tax`,
            label: `Tax Override`
        }, {
            id: `hold`,
            label: `Salary on Hold`
        }, {
            id: `wage`,
            label: `Wage based inputs`
        }],
        u = c ? .totalEmployees ? ? 0,
        d = c ? .cycleMonth ? ? ``,
        f = ge(c ? .currentStep);
    return (0, K.jsxs)(`div`, {
        style: {
            display: `flex`,
            flexDirection: `column`,
            gap: 14
        },
        children: [(0, K.jsx)(me, {
            month: t,
            year: n
        }), (0, K.jsx)(`div`, {
            className: `p2-card`,
            style: {
                padding: `12px 16px`
            },
            children: (0, K.jsx)(jn, {
                overview: c
            })
        }), (0, K.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, K.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [f ? (0, K.jsxs)(K.Fragment, {
                    children: [`Step `, c ? .currentStep, ` · `, f]
                }) : (0, K.jsx)(`span`, {
                    className: `p2-shim`,
                    style: {
                        display: `inline-block`,
                        width: 120,
                        height: 14,
                        borderRadius: 4,
                        verticalAlign: `middle`
                    }
                }), d && u ? (0, K.jsxs)(`span`, {
                    style: {
                        fontSize: 11,
                        color: `var(--ink-muted)`,
                        fontWeight: 600
                    },
                    children: [` `, d, ` · `, u, ` employees`]
                }) : (0, K.jsx)(`span`, {
                    className: `p2-shim`,
                    style: {
                        display: `inline-block`,
                        width: 140,
                        height: 14,
                        borderRadius: 4,
                        marginLeft: 8,
                        verticalAlign: `middle`
                    }
                })]
            }), (0, K.jsx)(Jt, {
                tabs: l,
                active: i,
                onChange: e => a(e)
            }), i === `ov` && (0, K.jsx)($t, {
                data: c,
                onNext: () => a(`att`)
            }), i === `att` && (0, K.jsx)(ln, {
                month: t,
                year: n,
                sub: o,
                setSub: s
            }), i === `var` && (0, K.jsx)(gn, {
                month: t,
                year: n
            }), i === `sal` && (0, K.jsx)(vn, {
                month: t,
                year: n
            }), i === `arr` && (0, K.jsx)(An, {
                month: t,
                year: n
            }), i === `tax` && (0, K.jsx)(bn, {
                month: t,
                year: n
            }), i === `hold` && (0, K.jsx)(Sn, {
                month: t,
                year: n
            }), i === `wage` && (0, K.jsx)(wn, {
                month: t,
                year: n
            })]
        })]
    })
}
var Nn = Mn;
export {
    Nn as component
};