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
    t as i
} from "./useQuery-DNYBQ5CA.js";
import {
    n as a
} from "./client-CDgxSnfv.js";
import {
    n as o
} from "./Toast-3fL0CG5X.js";
import "./ui-DNbO7hJK.js";
import {
    t as s
} from "./Modal-C3p2NS52.js";
import {
    d as c,
    f as l,
    h as u,
    o as d,
    s as f
} from "./schemas-0EXweDvc.js";
import {
    Da as p,
    vi as m
} from "./index-BxvwRR6o.js";
import {
    t as h
} from "./KaiRunActivityStrip-BX6tkCS4.js";
import {
    n as g,
    r as _,
    t as v
} from "./use-kai-screen-follow-BdK69woI.js";
var y = e(t(), 1),
    b = l({
        id: c(),
        request_name: u(),
        full_name: u(),
        status: u(),
        created_time: u(),
        passed_employee: c(),
        failed_employee: c(),
        failed_entries: d(l({
            employee_id: c().nullable(),
            employee_name: u().nullable(),
            employee_code: u().nullable(),
            reason: u()
        })).optional().default([])
    });

function x() {
    return i({
        queryKey: [`payroll`, `audit-log`],
        queryFn: () => a(`/kapi/v1/payroll/core/audit-history/`).then(e => d(b).parse(e.data.logs)),
        staleTime: 2 * 6e4
    })
}

function S(e) {
    let t = /^\[(.*?)\] ([\s\S]*)$/.exec(e);
    return t ? {
        code: t[1] || null,
        text: t[2]
    } : {
        code: null,
        text: e
    }
}
var C = n();

function w() {
    let e = document.cookie.match(/csrftoken=([^;]+)/);
    return e ? e[1] : ``
}

function T({
    open: e,
    onClose: t
}) {
    let n = r();
    return (0, C.jsx)(s, {
        open: e,
        onOpenChange: e => {
            e || t()
        },
        icon: `ℹ`,
        title: `Your request for export has been queued`,
        size: `narrow`,
        footer: (0, C.jsxs)(C.Fragment, {
            children: [(0, C.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: t,
                children: `Close`
            }), (0, C.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                onClick: () => {
                    t(), n({
                        to: `/my-profile/$tab`,
                        params: {
                            tab: `filemgr`
                        }
                    })
                },
                children: `File Manager`
            })]
        }),
        children: (0, C.jsxs)(`div`, {
            style: {
                fontSize: 13,
                color: `var(--ink-muted)`,
                lineHeight: 1.6
            },
            children: [`As soon as the export process is complete, you will receive an email with the download link. You may also view the status of your request by clicking `, (0, C.jsx)(`b`, {
                children: `File Manager`
            }), `.`]
        })
    })
}
async function E(e) {
    await a(e, {
        method: `POST`,
        body: JSON.stringify({})
    })
}
var D = l({
    selected_states: d(u()).optional(),
    select_all_states: f().optional()
});

function O() {
    return i({
        queryKey: [`payroll`, `pt-settings`],
        queryFn: () => a(`/kapi/v1/payroll/core/advanced/pt/`).then(e => D.parse(e.data)),
        staleTime: 5 * 6e4
    })
}

function k({
    h: e = 14,
    w: t = `100%`
}) {
    return (0, C.jsx)(`div`, {
        className: `p2-shim`,
        style: {
            height: e,
            width: t,
            borderRadius: 5
        }
    })
}
var A = 5;

function j() {
    let {
        data: e,
        isLoading: t
    } = x(), [n, r] = (0, y.useState)(!1), [i, a] = (0, y.useState)(0), [s, c] = (0, y.useState)(null), {
        toast: l
    } = o(), [u, d] = (0, y.useState)(null);
    async function f(e) {
        d(e);
        try {
            let t = await fetch(`/kapi/v1/payroll/core/audit-history/${e}/failed-rows/`, {
                credentials: `include`
            });
            if (!t.ok) {
                l({
                    variant: `error`,
                    title: (await t.json().catch(() => ({}))) ? .error ? .message ? ? `Download failed. Please try again.`
                });
                return
            }
            let n = await t.blob(),
                r = /filename="?([^"]+)"?/.exec(t.headers.get(`Content-Disposition`) ? ? ``),
                i = document.createElement(`a`);
            i.href = URL.createObjectURL(n), i.download = r ? .[1] ? ? `failed_rows.xlsx`, document.body.appendChild(i), i.click(), i.remove(), setTimeout(() => URL.revokeObjectURL(i.href), 100)
        } catch {
            l({
                variant: `error`,
                title: `Download failed. Please try again.`
            })
        } finally {
            d(null)
        }
    }
    let p = e ? ? [],
        m = n ? p.slice(i * A, (i + 1) * A) : p.slice(0, A),
        h = Math.ceil(p.length / A);

    function g(e) {
        return e === `Completed` ? `var(--success)` : e === `Failed` ? `var(--danger)` : `var(--amber)`
    }

    function _(e) {
        try {
            return new Date(e).toLocaleDateString(`en-IN`, {
                day: `numeric`,
                month: `short`,
                year: `numeric`
            })
        } catch {
            return e
        }
    }
    return (0, C.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, C.jsxs)(`div`, {
            className: `p2-card-title`,
            children: [`Audit Log`, !t && p.length > A && (0, C.jsx)(`span`, {
                className: `p2-link`,
                style: {
                    marginLeft: `auto`,
                    cursor: `pointer`
                },
                onClick: () => {
                    r(e => !e), a(0)
                },
                children: n ? `Show less ↑` : `View all (${p.length}) →`
            })]
        }), (0, C.jsx)(`div`, {
            className: `p2-tbl`,
            children: (0, C.jsxs)(`table`, {
                children: [(0, C.jsx)(`thead`, {
                    children: (0, C.jsxs)(`tr`, {
                        children: [(0, C.jsx)(`th`, {
                            children: `Date`
                        }), (0, C.jsx)(`th`, {
                            children: `Action`
                        }), (0, C.jsx)(`th`, {
                            children: `Done By`
                        }), (0, C.jsx)(`th`, {
                            children: `Status`
                        }), (0, C.jsx)(`th`, {
                            children: `Employees`
                        })]
                    })
                }), (0, C.jsx)(`tbody`, {
                    children: t ? Array.from({
                        length: 5
                    }).map((e, t) => (0, C.jsx)(`tr`, {
                        children: Array.from({
                            length: 5
                        }).map((e, t) => (0, C.jsx)(`td`, {
                            children: (0, C.jsx)(k, {})
                        }, t))
                    }, t)) : m.length === 0 ? (0, C.jsx)(`tr`, {
                        children: (0, C.jsx)(`td`, {
                            colSpan: 5,
                            style: {
                                textAlign: `center`,
                                color: `var(--ink-muted)`,
                                padding: 20
                            },
                            children: `No audit history in the last 30 days.`
                        })
                    }) : m.map(e => (0, C.jsxs)(y.Fragment, {
                        children: [(0, C.jsxs)(`tr`, {
                            children: [(0, C.jsx)(`td`, {
                                style: {
                                    fontSize: 12.5
                                },
                                children: _(e.created_time)
                            }), (0, C.jsx)(`td`, {
                                style: {
                                    fontWeight: 600
                                },
                                children: e.request_name
                            }), (0, C.jsx)(`td`, {
                                style: {
                                    fontSize: 12.5
                                },
                                children: e.full_name
                            }), (0, C.jsx)(`td`, {
                                children: (0, C.jsx)(`span`, {
                                    style: {
                                        fontSize: 11,
                                        fontWeight: 700,
                                        color: g(e.status)
                                    },
                                    children: e.status
                                })
                            }), (0, C.jsxs)(`td`, {
                                style: {
                                    fontSize: 12.5
                                },
                                children: [e.passed_employee > 0 && (0, C.jsxs)(`span`, {
                                    style: {
                                        color: `var(--success)`
                                    },
                                    children: [`✓ `, e.passed_employee]
                                }), e.failed_employee > 0 && (e.failed_entries.length > 0 ? (0, C.jsxs)(`span`, {
                                    className: `p2-link`,
                                    style: {
                                        color: `var(--danger)`,
                                        marginLeft: 6,
                                        cursor: `pointer`
                                    },
                                    onClick: () => c(s === e.id ? null : e.id),
                                    children: [`✗ `, e.failed_employee, ` `, s === e.id ? `▴` : `▾`]
                                }) : (0, C.jsxs)(`span`, {
                                    style: {
                                        color: `var(--danger)`,
                                        marginLeft: 6
                                    },
                                    children: [`✗ `, e.failed_employee]
                                })), e.failed_employee > 0 && (0, C.jsx)(`span`, {
                                    className: `p2-link`,
                                    style: {
                                        marginLeft: 8,
                                        cursor: u === e.id ? `default` : `pointer`,
                                        fontSize: 11.5
                                    },
                                    onClick: () => {
                                        u === null && f(e.id)
                                    },
                                    children: u === e.id ? `Downloading…` : `⬇ Failed rows`
                                })]
                            })]
                        }), s === e.id && e.failed_entries.length > 0 && (0, C.jsx)(`tr`, {
                            children: (0, C.jsxs)(`td`, {
                                colSpan: 5,
                                style: {
                                    background: `var(--surface-2, #fafafa)`,
                                    padding: `8px 14px`
                                },
                                children: [(0, C.jsx)(`div`, {
                                    style: {
                                        fontSize: 12,
                                        fontWeight: 700,
                                        marginBottom: 4
                                    },
                                    children: `Failed employees`
                                }), e.failed_entries.map((e, t) => {
                                    let {
                                        code: n,
                                        text: r
                                    } = S(e.reason);
                                    return (0, C.jsxs)(`div`, {
                                        style: {
                                            fontSize: 12.5,
                                            padding: `2px 0`
                                        },
                                        children: [(0, C.jsx)(`span`, {
                                            style: {
                                                fontWeight: 600
                                            },
                                            children: e.employee_name ? `${e.employee_name}${e.employee_code?` (${e.employee_code})`:``}` : n ? ? `Unknown employee`
                                        }), (0, C.jsxs)(`span`, {
                                            style: {
                                                color: `var(--danger)`
                                            },
                                            children: [` — `, r]
                                        })]
                                    }, `${e.employee_id??`none`}-${t}`)
                                }), e.failed_employee > e.failed_entries.length && (0, C.jsxs)(`div`, {
                                    style: {
                                        fontSize: 12,
                                        color: `var(--ink-muted)`,
                                        paddingTop: 4
                                    },
                                    children: [`Showing `, e.failed_entries.length, ` of `, e.failed_employee, ` failed employees.`]
                                })]
                            })
                        })]
                    }, e.id))
                })]
            })
        }), n && h > 1 && (0, C.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 6,
                justifyContent: `flex-end`,
                marginTop: 10,
                alignItems: `center`
            },
            children: [(0, C.jsxs)(`span`, {
                style: {
                    fontSize: 12,
                    color: `var(--ink-muted)`
                },
                children: [`Page `, i + 1, ` / `, h]
            }), (0, C.jsx)(`button`, {
                className: `btn bs bxs`,
                type: `button`,
                disabled: i === 0,
                onClick: () => a(e => e - 1),
                children: `‹`
            }), (0, C.jsx)(`button`, {
                className: `btn bs bxs`,
                type: `button`,
                disabled: i >= h - 1,
                onClick: () => a(e => e + 1),
                children: `›`
            })]
        })]
    })
}

function M() {
    let {
        toast: e
    } = o(), {
        month: t,
        year: n
    } = p.useSearch(), {
        data: r,
        isLoading: i
    } = O(), [a, s] = (0, y.useState)(!1), [c, l] = (0, y.useState)(null), u = r ? .select_all_states ? `All States` : (r ? .selected_states ? ? []).join(` · `) || `—`, d = !!r ? .select_all_states || (r ? .selected_states ? ? []).some(e => String(e).toLowerCase().includes(`maharashtra`));
    async function f(r, i) {
        if (!t || !n) {
            e({
                variant: `error`,
                title: `Select a payroll cycle first.`
            });
            return
        }
        l(r);
        try {
            await E(`/kapi/v1/payroll/core/compliance/${i}/export/${t}/${n}/`), s(!0)
        } catch (t) {
            e({
                variant: `error`,
                title: `Export failed`,
                description: t instanceof Error ? t.message : `Please try again.`
            })
        } finally {
            l(null)
        }
    }
    async function h() {
        if (!n) {
            e({
                variant: `error`,
                title: `Select a payroll cycle first.`
            });
            return
        }
        l(`tds`);
        try {
            let r = await fetch(`/kapi/v1/payroll/core/compliance/form-24q/challan-export/`, {
                method: `POST`,
                credentials: `include`,
                headers: {
                    "Content-Type": `application/json`,
                    "X-CSRFToken": w()
                },
                body: JSON.stringify({
                    year: n,
                    month: t
                })
            });
            if (!r.ok) {
                e({
                    variant: `error`,
                    title: (await r.json().catch(() => ({}))) ? .error ? .message ? ? `Export failed. Please try again.`
                });
                return
            }
            let i = await r.blob(),
                a = r.headers.get(`Content-Disposition`),
                o = (a && /filename="?([^"]+)"?/.exec(a)) ? .[1] ? ? `form24q_challan.xlsx`,
                s = document.createElement(`a`);
            s.href = URL.createObjectURL(i), s.download = o, document.body.appendChild(s), s.click(), s.remove(), setTimeout(() => URL.revokeObjectURL(s.href), 100)
        } catch {
            e({
                variant: `error`,
                title: `Export failed. Please try again.`
            })
        } finally {
            l(null)
        }
    }
    return (0, C.jsxs)(C.Fragment, {
        children: [(0, C.jsxs)(`div`, {
            style: {
                display: `grid`,
                gridTemplateColumns: `repeat(4,1fr)`,
                gap: 12,
                marginBottom: 14
            },
            children: [(0, C.jsxs)(`div`, {
                className: `p2-card`,
                style: {
                    padding: 14
                },
                children: [(0, C.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 11
                    },
                    children: [(0, C.jsx)(`div`, {
                        style: {
                            width: 42,
                            height: 42,
                            borderRadius: 12,
                            background: `var(--blue-bg)`,
                            display: `flex`,
                            alignItems: `center`,
                            justifyContent: `center`,
                            fontSize: 20
                        },
                        children: `🏛`
                    }), (0, C.jsxs)(`div`, {
                        children: [(0, C.jsx)(`div`, {
                            style: {
                                fontSize: 12.5,
                                fontWeight: 700
                            },
                            children: `PF Challan`
                        }), (0, C.jsx)(`div`, {
                            style: {
                                fontSize: 11,
                                color: `var(--ink-muted)`
                            },
                            children: `PF ECR · XLSX`
                        })]
                    })]
                }), (0, C.jsx)(m, {
                    feature: `pf_esi_challan`,
                    block: !0,
                    children: (0, C.jsx)(`button`, {
                        className: `btn bp bxs`,
                        type: `button`,
                        style: {
                            marginTop: 10,
                            width: `100%`
                        },
                        disabled: c === `pf`,
                        onClick: () => f(`pf`, `pf-ecr`),
                        children: c === `pf` ? `Queuing…` : `Download`
                    })
                })]
            }), (0, C.jsxs)(`div`, {
                className: `p2-card`,
                style: {
                    padding: 14
                },
                children: [(0, C.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 11
                    },
                    children: [(0, C.jsx)(`div`, {
                        style: {
                            width: 42,
                            height: 42,
                            borderRadius: 12,
                            background: `var(--green-bg)`,
                            display: `flex`,
                            alignItems: `center`,
                            justifyContent: `center`,
                            fontSize: 20
                        },
                        children: `📋`
                    }), (0, C.jsxs)(`div`, {
                        children: [(0, C.jsx)(`div`, {
                            style: {
                                fontSize: 12.5,
                                fontWeight: 700
                            },
                            children: `ESI Challan`
                        }), (0, C.jsx)(`div`, {
                            style: {
                                fontSize: 11,
                                color: `var(--ink-muted)`
                            },
                            children: `ESI Challan · XLSX`
                        })]
                    })]
                }), (0, C.jsx)(m, {
                    feature: `pf_esi_challan`,
                    block: !0,
                    children: (0, C.jsx)(`button`, {
                        className: `btn bp bxs`,
                        type: `button`,
                        style: {
                            marginTop: 10,
                            width: `100%`
                        },
                        disabled: c === `esi`,
                        onClick: () => f(`esi`, `esi-challan`),
                        children: c === `esi` ? `Queuing…` : `Download`
                    })
                })]
            }), (0, C.jsxs)(`div`, {
                className: `p2-card`,
                style: {
                    padding: 14
                },
                children: [(0, C.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 11
                    },
                    children: [(0, C.jsx)(`div`, {
                        style: {
                            width: 42,
                            height: 42,
                            borderRadius: 12,
                            background: `var(--amber-bg)`,
                            display: `flex`,
                            alignItems: `center`,
                            justifyContent: `center`,
                            fontSize: 20
                        },
                        children: `📊`
                    }), (0, C.jsxs)(`div`, {
                        children: [(0, C.jsx)(`div`, {
                            style: {
                                fontSize: 12.5,
                                fontWeight: 700
                            },
                            children: `TDS Returns`
                        }), (0, C.jsx)(`div`, {
                            style: {
                                fontSize: 11,
                                color: `var(--ink-muted)`
                            },
                            children: `Form 24Q · Quarterly e-TDS`
                        })]
                    })]
                }), (0, C.jsx)(m, {
                    feature: `form_24q`,
                    block: !0,
                    children: (0, C.jsx)(`button`, {
                        className: `btn bs bxs`,
                        type: `button`,
                        style: {
                            marginTop: 10,
                            width: `100%`
                        },
                        disabled: c === `tds`,
                        onClick: h,
                        children: c === `tds` ? `Downloading…` : `Export 24Q`
                    })
                })]
            }), (0, C.jsxs)(`div`, {
                className: `p2-card`,
                style: {
                    padding: 14
                },
                children: [(0, C.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 11
                    },
                    children: [(0, C.jsx)(`div`, {
                        style: {
                            width: 42,
                            height: 42,
                            borderRadius: 12,
                            background: `var(--violet-bg)`,
                            display: `flex`,
                            alignItems: `center`,
                            justifyContent: `center`,
                            fontSize: 20
                        },
                        children: `🪪`
                    }), (0, C.jsxs)(`div`, {
                        children: [(0, C.jsx)(`div`, {
                            style: {
                                fontSize: 12.5,
                                fontWeight: 700
                            },
                            children: `PT Filing`
                        }), (0, C.jsx)(`div`, {
                            style: {
                                fontSize: 11,
                                color: `var(--ink-muted)`
                            },
                            children: i ? (0, C.jsx)(k, {
                                w: 80,
                                h: 10
                            }) : u
                        })]
                    })]
                }), i ? null : d ? (0, C.jsx)(`button`, {
                    className: `btn bp bxs`,
                    type: `button`,
                    style: {
                        marginTop: 10,
                        width: `100%`
                    },
                    disabled: c === `pt`,
                    onClick: () => f(`pt`, `pt-form3b`),
                    children: c === `pt` ? `Queuing…` : `Download Form 3B`
                }) : (0, C.jsx)(`div`, {
                    style: {
                        marginTop: 10,
                        fontSize: 11,
                        color: `var(--ink-muted)`,
                        lineHeight: 1.4
                    },
                    children: `Form III-B applies to Maharashtra PT only — not applicable for this company's states.`
                })]
            })]
        }), (0, C.jsx)(j, {}), (0, C.jsx)(T, {
            open: a,
            onClose: () => s(!1)
        })]
    })
}
var N = [{
        label: `PF ECR Form`,
        kind: `pf-ecr`,
        types: [`xlsx`, `csv`, `txt`]
    }, {
        label: `PF Arrear ECR`,
        kind: `pf-arrear-ecr`,
        types: [`xlsx`, `csv`, `txt`]
    }, {
        label: `PF Bulk Add`,
        kind: `pf-bulk-add`,
        types: [`xlsx`, `txt`]
    }, {
        label: `Bulk KYC`,
        kind: `pf-bulk-kyc`,
        types: [`xlsx`, `txt`]
    }, {
        label: `Bulk Exit`,
        kind: `pf-bulk-exit`,
        types: [`xlsx`, `txt`]
    }],
    P = [{
        label: `PF Register`,
        kind: `pf-register`
    }, {
        label: `PT Register`,
        kind: `pt-register`
    }, {
        label: `TDS Register`,
        kind: `tds-register`
    }, {
        label: `Reconciliation Report`,
        kind: `reconciliation`
    }, {
        label: `Net Pay Report`,
        kind: `net-pay`
    }, {
        label: `Gross vs Net Pay`,
        kind: `gross-vs-netpay`
    }, {
        label: `Form 'T' (Muster Roll-cum-Register of Wages)`,
        kind: `form-t`
    }];

function F() {
    let {
        toast: e
    } = o(), {
        month: t,
        year: n
    } = p.useSearch(), [r, i] = (0, y.useState)(!1), [a, s] = (0, y.useState)(null), c = (0, y.useRef)(null);

    function l() {
        c.current ? .click()
    }
    async function u(t) {
        let n = t.target.files ? .[0];
        if (t.target.value = ``, n) {
            s(`import`);
            try {
                let t = new FormData;
                t.append(`file`, n);
                let r = await fetch(`/kapi/v1/payroll/core/compliance/pf-esi/import/`, {
                        method: `POST`,
                        credentials: `include`,
                        headers: {
                            "X-CSRFToken": w()
                        },
                        body: t
                    }),
                    i = await r.json().catch(() => ({}));
                if (!r.ok) {
                    e({
                        variant: `error`,
                        title: i ? .error ? .message ? ? `Import failed. Please try again.`
                    });
                    return
                }
                e({
                    variant: `success`,
                    title: i ? .data ? .message ? ? `Import submitted.`
                })
            } catch {
                e({
                    variant: `error`,
                    title: `Import failed. Please try again.`
                })
            } finally {
                s(null)
            }
        }
    }
    async function d(r) {
        if (!t || !n) {
            e({
                variant: `error`,
                title: `Select a payroll cycle first.`
            });
            return
        }
        s(r);
        try {
            await E(`/kapi/v1/payroll/core/compliance/${r}/export/${t}/${n}/`), i(!0)
        } catch {
            e({
                variant: `error`,
                title: `Export failed. Please try again.`
            })
        } finally {
            s(null)
        }
    }
    async function f() {
        if (!t || !n) {
            e({
                variant: `error`,
                title: `Select a payroll cycle first.`
            });
            return
        }
        let r = new Date(n, t, 0).getDate(),
            a = e => String(e).padStart(2, `0`),
            o = `01/${a(t)}/${n}`,
            c = `${a(r)}/${a(t)}/${n}`;
        s(`muster`);
        try {
            let t = await fetch(`/kapi/v1/payroll/core/compliance/muster-roll/export/`, {
                    method: `POST`,
                    credentials: `include`,
                    headers: {
                        "Content-Type": `application/json`,
                        "X-CSRFToken": w()
                    },
                    body: JSON.stringify({
                        start_date: o,
                        end_date: c
                    })
                }),
                n = await t.json().catch(() => ({}));
            if (!t.ok) {
                e({
                    variant: `error`,
                    title: n ? .error ? .message ? ? `Export failed. Please try again.`
                });
                return
            }
            i(!0)
        } catch {
            e({
                variant: `error`,
                title: `Export failed. Please try again.`
            })
        } finally {
            s(null)
        }
    }
    async function h() {
        if (!n) {
            e({
                variant: `error`,
                title: `Select a payroll cycle first.`
            });
            return
        }
        s(`24q`);
        try {
            let r = await fetch(`/kapi/v1/payroll/core/compliance/form-24q/challan-export/`, {
                method: `POST`,
                credentials: `include`,
                headers: {
                    "Content-Type": `application/json`,
                    "X-CSRFToken": w()
                },
                body: JSON.stringify({
                    year: n,
                    month: t
                })
            });
            if (!r.ok) {
                e({
                    variant: `error`,
                    title: (await r.json().catch(() => ({}))) ? .error ? .message ? ? `Export failed.`
                });
                return
            }
            let i = await r.blob(),
                a = r.headers.get(`Content-Disposition`),
                o = a && /filename="?([^"]+)"?/.exec(a),
                s = document.createElement(`a`);
            s.href = URL.createObjectURL(i), s.download = o ? .[1] ? ? `form24q_challan.xlsx`, document.body.appendChild(s), s.click(), s.remove(), setTimeout(() => URL.revokeObjectURL(s.href), 100)
        } catch {
            e({
                variant: `error`,
                title: `Export failed. Please try again.`
            })
        } finally {
            s(null)
        }
    }
    async function g(r, a) {
        if (!t || !n) {
            e({
                variant: `error`,
                title: `Select a payroll cycle first.`
            });
            return
        }
        s(`${r}:${a}`);
        try {
            await E(`/kapi/v1/payroll/core/compliance/pf/${r}/${a}/export/${t}/${n}/`), i(!0)
        } catch {
            e({
                variant: `error`,
                title: `Export failed. Please try again.`
            })
        } finally {
            s(null)
        }
    }
    return (0, C.jsxs)(C.Fragment, {
        children: [(0, C.jsx)(`input`, {
            ref: c,
            type: `file`,
            accept: `.xlsx,.xls`,
            style: {
                display: `none`
            },
            onChange: u
        }), (0, C.jsxs)(`div`, {
            className: `p2-card`,
            style: {
                marginBottom: 14
            },
            children: [(0, C.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [`⬆ Bulk Import · PF & ESI`, (0, C.jsx)(`span`, {
                    style: {
                        fontSize: 11,
                        color: `var(--ink-muted)`,
                        fontWeight: 600,
                        marginLeft: 6
                    },
                    children: `Upload statutory data, map columns to employee records, validate & commit`
                })]
            }), (0, C.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 10,
                    flexWrap: `wrap`
                },
                children: [(0, C.jsx)(`button`, {
                    className: `btn bp bsm`,
                    type: `button`,
                    disabled: a === `import`,
                    onClick: l,
                    children: `⬆ Import PF Details`
                }), (0, C.jsx)(`button`, {
                    className: `btn bp bsm`,
                    type: `button`,
                    disabled: a === `import`,
                    onClick: l,
                    children: `⬆ Import ESI Details`
                })]
            })]
        }), (0, C.jsxs)(`div`, {
            style: {
                display: `grid`,
                gridTemplateColumns: `1fr 1fr`,
                gap: 14
            },
            children: [(0, C.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, C.jsx)(`div`, {
                    className: `p2-card-title`,
                    children: `Provident Fund (PF)`
                }), N.map(e => (0, C.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 10,
                        padding: `7px 0`,
                        borderTop: `1px solid rgba(15,18,30,.06)`
                    },
                    children: [(0, C.jsx)(`span`, {
                        style: {
                            fontSize: 12.5,
                            fontWeight: 600,
                            minWidth: 110
                        },
                        children: e.label
                    }), (0, C.jsx)(`span`, {
                        style: {
                            display: `flex`,
                            gap: 6,
                            flexWrap: `wrap`
                        },
                        children: e.types.map(t => (0, C.jsx)(m, {
                            feature: `pf_esi_challan`,
                            children: (0, C.jsx)(`button`, {
                                className: `btn bs bxs`,
                                type: `button`,
                                disabled: a === `${e.kind}:${t}`,
                                onClick: () => g(e.kind, t),
                                children: a === `${e.kind}:${t}` ? `…` : t.toUpperCase()
                            })
                        }, t))
                    })]
                }, e.kind))]
            }), (0, C.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, C.jsx)(`div`, {
                    className: `p2-card-title`,
                    children: `ESI`
                }), (0, C.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 10,
                        padding: `7px 0`,
                        borderTop: `1px solid rgba(15,18,30,.06)`
                    },
                    children: [(0, C.jsx)(`span`, {
                        style: {
                            fontSize: 12.5,
                            fontWeight: 600,
                            minWidth: 110
                        },
                        children: `ESI`
                    }), (0, C.jsx)(m, {
                        feature: `pf_esi_challan`,
                        children: (0, C.jsx)(`button`, {
                            className: `btn bs bxs`,
                            type: `button`,
                            disabled: a === `esi-challan`,
                            onClick: () => d(`esi-challan`),
                            children: a === `esi-challan` ? `…` : `XLS`
                        })
                    })]
                })]
            })]
        }), (0, C.jsxs)(`div`, {
            className: `p2-card`,
            style: {
                marginTop: 14
            },
            children: [(0, C.jsx)(`div`, {
                className: `p2-card-title`,
                children: `Reports & Registers`
            }), (0, C.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 10,
                    flexWrap: `wrap`
                },
                children: [P.map(e => (0, C.jsx)(`button`, {
                    className: `btn bs bsm`,
                    type: `button`,
                    disabled: a === e.kind,
                    onClick: () => d(e.kind),
                    children: a === e.kind ? `Queuing…` : `⬇ ${e.label}`
                }, e.kind)), (0, C.jsx)(m, {
                    feature: `form_24q`,
                    children: (0, C.jsx)(`button`, {
                        className: `btn bs bsm`,
                        type: `button`,
                        disabled: a === `24q`,
                        onClick: h,
                        children: a === `24q` ? `Downloading…` : `⬇ Form 24Q`
                    })
                }), (0, C.jsx)(`button`, {
                    className: `btn bs bsm`,
                    type: `button`,
                    disabled: a === `muster`,
                    onClick: f,
                    children: a === `muster` ? `Queuing…` : `⬇ Muster Roll`
                })]
            })]
        }), (0, C.jsx)(T, {
            open: r,
            onClose: () => i(!1)
        })]
    })
}
var I = e => e ? `₹${Math.round(e).toLocaleString(`en-IN`)}` : `—`;

function L() {
    let {
        toast: e
    } = o(), {
        month: t,
        year: n
    } = p.useSearch(), [r, i] = (0, y.useState)(null), [a, s] = (0, y.useState)({
        debit: 0,
        credit: 0
    }), [c, l] = (0, y.useState)(!1), [u, d] = (0, y.useState)(!1), [f, m] = (0, y.useState)(!1);
    async function h() {
        if (!t || !n) {
            e({
                variant: `error`,
                title: `Select a payroll cycle first.`
            });
            return
        }
        l(!0);
        try {
            let r = await fetch(`/kapi/v1/payroll/core/compliance/journal-voucher/${t}/${n}/`, {
                    credentials: `include`
                }),
                a = await r.json().catch(() => ({}));
            if (!r.ok) {
                e({
                    variant: `error`,
                    title: a ? .error ? .message ? ? `Could not generate Journal Voucher.`
                });
                return
            }
            i(a ? .data ? .rows ? ? []), s({
                debit: a ? .data ? .total_debit ? ? 0,
                credit: a ? .data ? .total_credit ? ? 0
            })
        } catch {
            e({
                variant: `error`,
                title: `Could not generate Journal Voucher.`
            })
        } finally {
            l(!1)
        }
    }
    async function g() {
        if (!t || !n) {
            e({
                variant: `error`,
                title: `Select a payroll cycle first.`
            });
            return
        }
        d(!0);
        try {
            let r = await fetch(`/kapi/v1/payroll/core/compliance/journal-voucher/${t}/${n}/`, {
                    method: `POST`,
                    credentials: `include`,
                    headers: {
                        "Content-Type": `application/json`,
                        "X-CSRFToken": w()
                    },
                    body: JSON.stringify({})
                }),
                i = await r.json().catch(() => ({}));
            if (!r.ok) {
                e({
                    variant: `error`,
                    title: i ? .error ? .message ? ? `Export failed. Please try again.`
                });
                return
            }
            m(!0)
        } catch {
            e({
                variant: `error`,
                title: `Export failed. Please try again.`
            })
        } finally {
            d(!1)
        }
    }
    return (0, C.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, C.jsxs)(`div`, {
            className: `p2-card-title`,
            children: [`Journal Voucher`, (0, C.jsx)(`span`, {
                style: {
                    fontSize: 11,
                    color: `var(--ink-muted)`,
                    fontWeight: 600,
                    marginLeft: 6
                },
                children: `Double-entry by account head`
            })]
        }), (0, C.jsxs)(`div`, {
            style: {
                display: `flex`,
                justifyContent: `flex-end`,
                gap: 7,
                marginBottom: 10
            },
            children: [(0, C.jsx)(`button`, {
                className: `btn bp bsm`,
                type: `button`,
                disabled: c,
                onClick: h,
                children: c ? `Generating…` : `↺ Generate Journal Voucher`
            }), (0, C.jsx)(`button`, {
                className: `btn bs bsm`,
                type: `button`,
                disabled: u || !r,
                onClick: g,
                children: u ? `Queuing…` : `⬇ Export`
            })]
        }), r === null ? (0, C.jsxs)(`div`, {
            style: {
                textAlign: `center`,
                padding: 36,
                color: `var(--ink-muted)`,
                fontSize: 13
            },
            children: [`Click `, (0, C.jsx)(`b`, {
                children: `Generate Journal Voucher`
            }), ` to view the debit/credit breakdown.`]
        }) : r.length === 0 ? (0, C.jsx)(`div`, {
            style: {
                textAlign: `center`,
                padding: 36,
                color: `var(--ink-muted)`,
                fontSize: 13
            },
            children: `No journal voucher data for this cycle.`
        }) : (0, C.jsx)(`div`, {
            className: `p2-tbl`,
            children: (0, C.jsxs)(`table`, {
                children: [(0, C.jsx)(`thead`, {
                    children: (0, C.jsxs)(`tr`, {
                        children: [(0, C.jsx)(`th`, {
                            children: `Description Of Account Head`
                        }), (0, C.jsx)(`th`, {
                            children: `# Employees`
                        }), (0, C.jsx)(`th`, {
                            style: {
                                textAlign: `right`
                            },
                            children: `Debit (₹)`
                        }), (0, C.jsx)(`th`, {
                            style: {
                                textAlign: `right`
                            },
                            children: `Credit (₹)`
                        })]
                    })
                }), (0, C.jsxs)(`tbody`, {
                    children: [r.map((e, t) => (0, C.jsxs)(`tr`, {
                        children: [(0, C.jsx)(`td`, {
                            style: {
                                fontWeight: 600
                            },
                            children: e.name
                        }), (0, C.jsx)(`td`, {
                            children: e.no_of_employees
                        }), (0, C.jsx)(`td`, {
                            style: {
                                textAlign: `right`,
                                fontVariantNumeric: `tabular-nums`,
                                color: e.debit ? `var(--ink)` : `var(--ink-subtle)`
                            },
                            children: I(e.debit)
                        }), (0, C.jsx)(`td`, {
                            style: {
                                textAlign: `right`,
                                fontVariantNumeric: `tabular-nums`,
                                color: e.credit ? `var(--success)` : `var(--ink-subtle)`
                            },
                            children: I(e.credit)
                        })]
                    }, `${e.name}-${t}`)), (0, C.jsxs)(`tr`, {
                        style: {
                            fontWeight: 800,
                            borderTop: `2px solid rgba(15,18,30,.12)`
                        },
                        children: [(0, C.jsx)(`td`, {
                            children: `Total`
                        }), (0, C.jsx)(`td`, {}), (0, C.jsx)(`td`, {
                            style: {
                                textAlign: `right`,
                                fontVariantNumeric: `tabular-nums`
                            },
                            children: I(a.debit)
                        }), (0, C.jsx)(`td`, {
                            style: {
                                textAlign: `right`,
                                fontVariantNumeric: `tabular-nums`
                            },
                            children: I(a.credit)
                        })]
                    })]
                })]
            })
        }), (0, C.jsx)(T, {
            open: f,
            onClose: () => m(!1)
        })]
    })
}

function R() {
    let [e, t] = (0, y.useState)(`filings`), {
        month: n,
        year: r
    } = p.useSearch();
    return v(`compliance`, {
        setTab: e => t(e),
        month: n,
        year: r
    }), (0, C.jsxs)(`div`, {
        children: [(0, C.jsx)(h, {
            month: n,
            year: r,
            workflow: `compliance_cop`
        }), (0, C.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 8
            },
            children: [(0, C.jsx)(`div`, {
                className: `p2-subrow`,
                style: {
                    flex: 1,
                    minWidth: 0
                },
                children: [`filings`, `stat`, `jv`].map((n, r) => (0, C.jsx)(`button`, {
                    type: `button`,
                    className: `p2-stab${e===n?` active`:``}`,
                    onClick: () => t(n),
                    children: [`Filings & Challans`, `Statutory Files & Reports`, `Journal Voucher`][r]
                }, n))
            }), (0, C.jsx)(g, {})]
        }), (0, C.jsx)(_, {
            screen: `compliance`,
            activeTab: e,
            setTab: e => t(e)
        }), e === `filings` && (0, C.jsx)(M, {}), e === `stat` && (0, C.jsx)(F, {}), e === `jv` && (0, C.jsx)(L, {})]
    })
}
var z = R;
export {
    z as component
};