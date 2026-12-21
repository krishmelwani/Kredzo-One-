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
    p as i,
    t as a
} from "./useQuery-DNYBQ5CA.js";
import {
    t as o
} from "./useMutation-BkznPyBG.js";
import {
    M as s,
    d as c,
    f as l,
    v as u
} from "./useAuth-DkEkuI-s.js";
import {
    n as d
} from "./OrgLocaleProvider-DNA7X0rP.js";
import {
    n as f
} from "./Toast-3fL0CG5X.js";
import "./ui-DNbO7hJK.js";
import {
    C as p,
    S as m,
    a as h,
    b as g,
    c as _,
    d as v,
    f as y,
    g as b,
    h as x,
    l as S,
    m as C,
    n as ee,
    o as w,
    p as T,
    r as E,
    s as D,
    u as O,
    v as k,
    w as te,
    x as A
} from "./use-bootstrap-DCBq_PnX.js";
var j = e(t(), 1),
    ne = e(r(), 1),
    M = n(),
    re = e => e.split(` `).map(e => e[0]).slice(0, 2).join(``).toUpperCase(),
    N = e => `${Math.floor(e/60)}h ${e%60}m`,
    P = (e, t, n = l) => u(e, { ...n,
        currency: t in c ? t : `INR`
    }, 0),
    F = (e, t, n = l) => u(e, { ...n,
        currency: t in c ? t : `INR`
    }),
    I = {
        Approved: `cp`,
        Rejected: `ca`,
        Pending: `cl`,
        Draft: `ci`,
        Ongoing: `cp`,
        Submitted: `cn`,
        Locked: `ci`,
        "Mgr approved": `cn`,
        Sent: `cp`,
        Paid: `cp`,
        Void: `ca`
    };

function L({
    st: e
}) {
    return (0, M.jsx)(`span`, {
        className: `chip ${I[e]||`ci`}`,
        children: e
    })
}

function R({
    name: e,
    color: t
}) {
    return (0, M.jsx)(`span`, {
        className: `tim-av`,
        style: {
            background: t
        },
        children: re(e)
    })
}

function ie({
    on: e,
    onToggle: t
}) {
    return (0, M.jsx)(`span`, {
        className: `tim-sw${e?` on`:``}`,
        onClick: t
    })
}

function z({
    ph: e,
    onSearch: t,
    actions: n
}) {
    return (0, M.jsxs)(`div`, {
        className: `uni-bar`,
        children: [(0, M.jsx)(`div`, {
            className: `uni-ic`,
            children: `✦`
        }), (0, M.jsx)(`input`, {
            className: `uni-search`,
            type: `text`,
            placeholder: e,
            onInput: e => t(e.target.value)
        }), (0, M.jsx)(`span`, {
            className: `uni-hint`,
            children: `⌘K`
        }), n ? (0, M.jsx)(`span`, {
            style: {
                display: `flex`,
                gap: 8,
                flexShrink: 0
            },
            children: n
        }) : null]
    })
}

function B({
    widths: e,
    cols: t,
    data: n,
    searchKeys: r,
    query: i = ``,
    empty: a,
    pageSize: o,
    rowKey: s
}) {
    let [c, l] = (0, j.useState)({
        col: null,
        dir: 1
    }), [u, d] = (0, j.useState)({}), [f, p] = (0, j.useState)(null), [m, h] = (0, j.useState)(1), g = (0, j.useRef)(new Set), _ = (e, t) => t.val ? t.val(e) : String(e[t.key] ? ? ``), v = (0, j.useMemo)(() => {
        let e = n,
            a = i.trim().toLowerCase();
        a && (e = e.filter(e => r(e).toLowerCase().includes(a)));
        for (let [n, r] of Object.entries(u)) {
            let i = t.find(e => e.key === n);
            i && r.size && (e = e.filter(e => r.has(String(_(e, i)))))
        }
        if (c.col) {
            let n = t.find(e => e.key === c.col);
            n && (e = [...e].sort((e, t) => {
                let r = _(e, n),
                    i = _(t, n);
                return typeof r == `number` && typeof i == `number` ? (r - i) * c.dir : String(r).localeCompare(String(i), void 0, {
                    numeric: !0
                }) * c.dir
            }))
        }
        return e
    }, [n, i, u, c, t, r]), y = o ? Math.max(1, Math.ceil(v.length / o)) : 1, b = o ? v.slice((m - 1) * o, m * o) : v, x = (0, j.useMemo)(() => {
        if (!f) return [];
        let e = t.find(e => e.key === f.key);
        return e ? [...new Set(n.map(t => String(_(t, e))))].sort() : []
    }, [f, n, t]), S = e => c.col === e ? c.dir === 1 ? `▲` : `▼` : `⇅`;
    return (0, M.jsxs)(M.Fragment, {
        children: [(0, M.jsx)(`div`, {
            className: `tim-tblwrap`,
            children: (0, M.jsxs)(`table`, {
                className: `tbl-std`,
                children: [(0, M.jsx)(`colgroup`, {
                    children: e.map((e, t) => (0, M.jsx)(`col`, {
                        style: {
                            width: e
                        }
                    }, t))
                }), (0, M.jsx)(`thead`, {
                    children: (0, M.jsx)(`tr`, {
                        children: t.map(e => (0, M.jsx)(`th`, {
                            className: `std-sort${c.col===e.key||(u[e.key]?.size??0)>0?` on`:``}`,
                            children: (0, M.jsxs)(`span`, {
                                className: `std-th-inner`,
                                children: [(0, M.jsxs)(`span`, {
                                    className: `std-th-lbl`,
                                    onClick: e.sortable === !1 ? void 0 : () => l(t => t.col === e.key ? {
                                        col: e.key,
                                        dir: t.dir === 1 ? -1 : 1
                                    } : {
                                        col: e.key,
                                        dir: 1
                                    }),
                                    children: [e.label, e.sortable !== !1 && e.label ? (0, M.jsx)(`span`, {
                                        className: `std-sind`,
                                        children: S(e.key)
                                    }) : null]
                                }), e.funnel && (0, M.jsx)(`button`, {
                                    type: `button`,
                                    className: `std-funnel${(u[e.key]?.size??0)>0?` on`:``}`,
                                    onClick: t => {
                                        t.stopPropagation();
                                        let n = t.currentTarget.getBoundingClientRect();
                                        g.current = new Set(u[e.key] ? ? []), p({
                                            key: e.key,
                                            x: Math.max(12, Math.min(n.left, window.innerWidth - 292)),
                                            y: n.bottom + 4
                                        })
                                    },
                                    children: `▾`
                                })]
                            })
                        }, e.key))
                    })
                }), (0, M.jsxs)(`tbody`, {
                    children: [b.map((e, n) => (0, M.jsx)(`tr`, {
                        children: t.map(t => (0, M.jsx)(ae, {
                            children: t.cell(e)
                        }, t.key))
                    }, s(e, n))), !b.length && (0, M.jsx)(`tr`, {
                        children: (0, M.jsx)(`td`, {
                            colSpan: t.length,
                            className: `tim-empty`,
                            children: a
                        })
                    })]
                })]
            })
        }), (0, M.jsx)(`div`, {
            className: `pgr-wrap`,
            children: o && y > 1 && (0, M.jsxs)(`div`, {
                className: `pgr`,
                children: [(0, M.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    disabled: m <= 1,
                    onClick: () => h(e => e - 1),
                    children: `‹`
                }), (0, M.jsxs)(`span`, {
                    className: `tim-tiny`,
                    style: {
                        alignSelf: `center`,
                        padding: `0 8px`
                    },
                    children: [m, ` / `, y]
                }), (0, M.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    disabled: m >= y,
                    onClick: () => h(e => e + 1),
                    children: `›`
                })]
            })
        }), f && (0, ne.createPortal)((0, M.jsxs)(M.Fragment, {
            children: [(0, M.jsx)(`div`, {
                style: {
                    position: `fixed`,
                    inset: 0,
                    zIndex: 9999
                },
                onClick: () => p(null)
            }), (0, M.jsxs)(`div`, {
                className: `std-funpop`,
                style: {
                    left: f.x,
                    top: f.y
                },
                children: [x.map(e => (0, M.jsxs)(`label`, {
                    className: `std-funpop-item`,
                    children: [(0, M.jsx)(`input`, {
                        type: `checkbox`,
                        defaultChecked: g.current.has(e),
                        onChange: t => {
                            t.target.checked ? g.current.add(e) : g.current.delete(e)
                        }
                    }), e]
                }, e)), (0, M.jsxs)(`div`, {
                    className: `std-funpop-foot`,
                    children: [(0, M.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: () => {
                            d(e => ({ ...e,
                                [f.key]: new Set
                            })), p(null)
                        },
                        children: `Clear`
                    }), (0, M.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        onClick: () => {
                            d(e => ({ ...e,
                                [f.key]: new Set(g.current)
                            })), p(null)
                        },
                        children: `Apply`
                    })]
                })]
            })]
        }), document.body)]
    })
}

function ae({
    children: e
}) {
    return (0, M.jsx)(M.Fragment, {
        children: e
    })
}

function V({
    open: e,
    title: t,
    onClose: n,
    children: r
}) {
    return e ? (0, ne.createPortal)((0, M.jsx)(`div`, {
        id: `modal-overlay`,
        className: `open`,
        onClick: n,
        children: (0, M.jsx)(`div`, {
            className: `modal`,
            onClick: e => e.stopPropagation(),
            children: (0, M.jsxs)(`div`, {
                id: `modal-inner`,
                children: [(0, M.jsx)(`div`, {
                    className: `modal-title`,
                    children: t
                }), r]
            })
        })
    }), document.body) : null
}

function H({
    onCancel: e,
    onSave: t,
    saveLabel: n = `Save`,
    saving: r = !1,
    saveDisabled: i = !1,
    saveTitle: a
}) {
    return (0, M.jsxs)(`div`, {
        style: {
            display: `flex`,
            justifyContent: `flex-end`,
            gap: 9,
            marginTop: 16
        },
        children: [(0, M.jsx)(`button`, {
            type: `button`,
            className: `btn bs`,
            onClick: e,
            children: `Cancel`
        }), (0, M.jsx)(`button`, {
            type: `button`,
            className: `btn bp`,
            onClick: t,
            disabled: r || i,
            title: i ? a : void 0,
            style: r || i ? {
                opacity: .55,
                cursor: `not-allowed`
            } : void 0,
            children: r ? `Saving…` : n
        })]
    })
}
var U = [`#6366f1`, `#0ea5e9`, `#16a34a`, `#db2777`, `#8a4dff`, `#ea580c`],
    W = e => U[e % U.length],
    oe = {
        draft: `Draft`,
        pending: `Pending`,
        mgr_approved: `Mgr approved`,
        approved: `Approved`,
        rejected: `Rejected`
    };

function G(e) {
    return {
        id: 0,
        uu: e.uu,
        emp: e.employee_name || `#${e.employee_id}`,
        av: W(e.employee_id),
        project: e.project_name,
        task: e.task_name,
        desc: e.description,
        tags: [],
        date: e.work_date,
        start: e.start_time ? ? ``,
        end: e.end_time ? ? ``,
        mins: e.total_minutes,
        bill: e.billing_status === `billable`,
        status: oe[e.status] ? ? `Draft`,
        locked: e.locked
    }
}

function se(e) {
    return {
        uu: e.uu,
        name: e.name || `#${e.employee_id}`,
        desig: e.designation,
        email: e.email,
        dept: e.department,
        rate: e.billing_rate ? ? 0,
        rateRaw: e.billing_rate ? ? null,
        seat: e.seat,
        av: W(e.employee_id)
    }
}

function K(e) {
    return {
        uu: e.uu,
        name: e.client_name,
        org: e.organisation_name,
        email: e.email,
        country: e.country,
        currency: e.currency,
        gst: e.gst_number,
        poc: e.finance_poc
    }
}
var q = {
    ongoing: `Ongoing`,
    on_hold: `On hold`,
    completed: `Completed`,
    archived: `Archived`
};

function ce(e) {
    return {
        uu: e.uu,
        mgrUu: e.manager_uu,
        clientUu: e.client_uu,
        name: e.project_name,
        desc: e.description,
        client: e.client_name,
        mgr: e.manager_name || (e.manager_uu ? `#${e.manager_employee_id}` : `—`),
        type: e.project_type === `external` ? `External` : `Internal`,
        status: q[e.status] ? ? `Ongoing`,
        budType: e.budget_type,
        budget: e.budget_amount ? ? 0,
        used: 0,
        tasks: [],
        ccy: e.currency,
        members: e.members
    }
}
var J = e => [`timesheet`, ...e],
    le = () => a({
        queryKey: J([`clients`]),
        queryFn: () => w(`/clients/`, T(_))
    }),
    Y = () => a({
        queryKey: J([`projects`]),
        queryFn: () => w(`/projects/`, T(k))
    }),
    X = e => a({
        queryKey: J([`tasks`, e ? ? `all`]),
        queryFn: () => w(`/tasks/${e?`?project=${e}`:``}`, T(p))
    }),
    ue = () => a({
        queryKey: J([`projects`, `log`]),
        queryFn: () => w(`/projects/?for=log`, T(x))
    }),
    de = e => a({
        queryKey: J([`tasks`, `log`, e ? ? `all`]),
        queryFn: () => w(`/tasks/?for=log${e?`&project=${e}`:``}`, T(p))
    }),
    fe = () => a({
        queryKey: J([`members`]),
        queryFn: () => w(`/members/`, T(b))
    }),
    pe = (e, t = !0) => a({
        queryKey: J([`member-directory`, e]),
        queryFn: () => w(`/members/directory/${e?`?q=${encodeURIComponent(e)}`:``}`, T(O)),
        enabled: t
    });

function me(e) {
    for (let t of [`clients`, `projects`, `tasks`, `members`, `member-directory`, `dashboard`]) e.invalidateQueries({
        queryKey: J([t])
    })
}

function Z(e) {
    let t = i();
    return o({
        mutationFn: e,
        onSuccess: () => me(t)
    })
}
var he = () => Z(e => D(`POST`, `/clients/`, e, _)),
    ge = () => Z(({
        uu: e,
        ...t
    }) => D(`PATCH`, `/clients/${e}/`, t, _)),
    _e = () => Z(e => D(`DELETE`, `/clients/${e}/`, void 0, g)),
    ve = () => Z(e => D(`POST`, `/projects/`, e, k)),
    ye = () => Z(({
        uu: e,
        ...t
    }) => D(`PATCH`, `/projects/${e}/`, t, k)),
    be = () => Z(e => D(`DELETE`, `/projects/${e}/`, void 0, g)),
    xe = () => Z(e => D(`POST`, `/tasks/`, e, p)),
    Se = () => Z(({
        uu: e,
        ...t
    }) => D(`PATCH`, `/tasks/${e}/`, t, p)),
    Ce = () => Z(e => D(`POST`, `/members/`, e, b)),
    we = () => Z(({
        uu: e,
        billing_rate: t
    }) => D(`PATCH`, `/members/${e}/rate/`, {
        billing_rate: t
    }, b)),
    Te = () => Z(({
        member_uu: e,
        active: t
    }) => D(`POST`, `/seats/`, {
        member_uu: e,
        active: t
    }, g)),
    Ee = e => a({
        queryKey: J([`logs`, e ? ? `all`]),
        queryFn: () => w(`/logs/${e?`?date=${e}`:``}`, T(C))
    }),
    De = () => a({
        queryKey: J([`queue`]),
        queryFn: () => w(`/logs/queue/`, T(C))
    });

function Q(e) {
    e.invalidateQueries({
        queryKey: J([`logs`])
    }), e.invalidateQueries({
        queryKey: J([`queue`])
    }), e.invalidateQueries({
        queryKey: J([`dashboard`])
    })
}

function Oe(e = 1e4) {
    return navigator.geolocation ? new Promise(t => {
        navigator.geolocation.getCurrentPosition(e => t({
            latitude: e.coords.latitude,
            longitude: e.coords.longitude
        }), () => t(null), {
            timeout: e,
            maximumAge: 6e4
        })
    }) : Promise.resolve(null)
}

function ke() {
    let e = i();
    return o({
        mutationFn: e => D(`POST`, `/logs/`, e, C),
        onSuccess: () => Q(e)
    })
}

function Ae() {
    let e = i();
    return o({
        mutationFn: ({
            uu: e,
            patch: t
        }) => D(`PATCH`, `/logs/${e}/`, t, C),
        onSuccess: () => Q(e)
    })
}

function je() {
    let e = i();
    return o({
        mutationFn: e => D(`DELETE`, `/logs/${e}/`, void 0, g),
        onSuccess: () => Q(e)
    })
}

function Me() {
    let e = i();
    return o({
        mutationFn: e => D(`POST`, `/logs/${e}/duplicate/`, {}, C),
        onSuccess: () => Q(e)
    })
}

function Ne() {
    let e = i();
    return o({
        mutationFn: e => D(`POST`, `/periods/submit/`, e ? {
            log_uus: e
        } : {}, g),
        onSuccess: () => Q(e)
    })
}

function Pe() {
    let e = i();
    return o({
        mutationFn: e => D(`POST`, `/approvals/approve/`, e, g),
        onSuccess: () => Q(e)
    })
}

function Fe() {
    let e = i();
    return o({
        mutationFn: e => D(`POST`, `/approvals/reject/`, e, g),
        onSuccess: () => Q(e)
    })
}
var Ie = () => a({
        queryKey: J([`dashboard`]),
        queryFn: () => w(`/dashboard/`, S)
    }),
    Le = (e = 30) => a({
        queryKey: J([`report`, `util`, e]),
        queryFn: () => w(`/reports/utilization/?days=${e}`, T(te))
    }),
    Re = () => a({
        queryKey: J([`report`, `sla`]),
        queryFn: () => w(`/reports/sla/`, m)
    }),
    ze = () => o({
        mutationFn: ({
            kind: e,
            days: t
        }) => D(`POST`, `/reports/share/`, {
            kind: e,
            days: t
        }, A)
    }),
    Be = (e, t, n) => h(`/reports/export/?kind=${e}&format=${t}&days=${n}`, `timesheet-${e}.${t}`),
    Ve = (e, t) => !(t instanceof E && (t.status < 500 || t.status === 503)) && e < 2,
    He = e => a({
        queryKey: J([`invoices`, e ? ? `all`]),
        queryFn: () => w(`/invoices/${e?`?status=${e}`:``}`, T(v)),
        retry: Ve
    }),
    Ue = e => a({
        queryKey: J([`invoice`, e ? ? ``]),
        queryFn: () => w(`/invoices/${e}/`, v),
        enabled: e != null,
        retry: Ve
    });

function $(e) {
    let t = i();
    return o({
        mutationFn: e,
        onSuccess: e => {
            t.setQueryData(J([`invoice`, e.uu]), e), t.invalidateQueries({
                queryKey: J([`invoices`])
            }), Q(t)
        },
        onError: () => {
            t.invalidateQueries({
                queryKey: J([`invoice`])
            }), t.invalidateQueries({
                queryKey: J([`invoices`])
            })
        }
    })
}
var We = () => $(e => D(`POST`, `/invoices/`, e, v)),
    Ge = () => $(({
        uu: e,
        ...t
    }) => D(`PATCH`, `/invoices/${e}/`, t, v)),
    Ke = () => $(e => D(`DELETE`, `/invoices/${e}/`, void 0, v)),
    qe = () => $(({
        uu: e,
        to: t,
        cc: n
    }) => D(`POST`, `/invoices/${e}/send/`, {
        to: t,
        cc: n
    }, v)),
    Je = () => $(e => D(`POST`, `/invoices/${e}/mark-paid/`, {}, v)),
    Ye = (e, t) => h(`/invoices/${e}/pdf/`, `${t}.pdf`),
    Xe = () => a({
        queryKey: J([`settings`]),
        queryFn: () => w(`/settings/`, g)
    }),
    Ze = (e = !0) => a({
        queryKey: J([`ip-allowlist`]),
        queryFn: () => w(`/settings/ip-allowlist/`, y),
        enabled: e
    });

function Qe(e) {
    let t = i();
    return o({
        mutationFn: e,
        onSuccess: () => t.invalidateQueries({
            queryKey: J([`ip-allowlist`])
        })
    })
}
var $e = () => Qe(e => D(`POST`, `/settings/ip-allowlist/`, {
        ip: e
    }, g)),
    et = () => Qe(e => D(`DELETE`, `/settings/ip-allowlist/`, {
        ip: e
    }, g));

function tt() {
    let e = i();
    return o({
        mutationFn: e => D(`PATCH`, `/settings/`, e, g),
        onSuccess: () => e.invalidateQueries({
            queryKey: J([`settings`])
        })
    })
}
var nt = [`Sun`, `Mon`, `Tue`, `Wed`, `Thu`, `Fri`, `Sat`],
    rt = [`Jan`, `Feb`, `Mar`, `Apr`, `May`, `Jun`, `Jul`, `Aug`, `Sep`, `Oct`, `Nov`, `Dec`],
    it = e => `${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`,
    at = () => it(new Date),
    ot = e => {
        let [t, n, r] = e.split(`-`).map(Number), i = new Date(t, n - 1, r), a = new Date(t, n - 1, r - (i.getDay() + 6) % 7);
        return Array.from({
            length: 7
        }, (e, t) => {
            let n = new Date(a.getFullYear(), a.getMonth(), a.getDate() + t);
            return {
                iso: it(n),
                label: `${nt[n.getDay()]} ${n.getDate()}`,
                date: n
            }
        })
    },
    st = e => {
        let t = e[0].date,
            n = e[e.length - 1].date,
            r = `${n.getDate()} ${rt[n.getMonth()]} ${n.getFullYear()}`;
        return t.getFullYear() === n.getFullYear() ? t.getMonth() === n.getMonth() ? `${t.getDate()}–${r}` : `${t.getDate()} ${rt[t.getMonth()]} – ${r}` : `${t.getDate()} ${rt[t.getMonth()]} ${t.getFullYear()} – ${r}`
    };

function ct() {
    let {
        toast: e
    } = f(), [t, n] = (0, j.useState)(``), r = Ee(), i = r.data ? .items ? ? [], a = i.map(G), o = at(), s = (0, j.useMemo)(() => ot(o), [o]), c = s.map(e => ({ ...e,
        mins: i.filter(t => t.work_date === e.iso).reduce((e, t) => e + t.total_minutes, 0)
    })), l = c.reduce((e, t) => e + t.mins, 0), u = Ne(), d = () => u.mutate(void 0, {
        onSuccess: () => e({
            variant: `success`,
            title: `Timesheet submitted for approval`
        }),
        onError: t => e({
            variant: `error`,
            title: t.message || `Could not submit`
        })
    });
    return (0, M.jsxs)(M.Fragment, {
        children: [(0, M.jsxs)(`div`, {
            className: `tim-head`,
            style: {
                marginBottom: 14
            },
            children: [(0, M.jsx)(`div`, {
                className: `tim-sub`,
                children: `Submit the whole week, or pick individual logs. Rejected logs can be edited and re-submitted.`
            }), (0, M.jsx)(`div`, {
                className: `tim-right`,
                children: (0, M.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp tim-bsm`,
                    onClick: d,
                    children: `Submit this week`
                })
            })]
        }), (0, M.jsxs)(`div`, {
            className: `tim-card`,
            children: [(0, M.jsxs)(`div`, {
                className: `tim-card-t`,
                children: [`Weekly period · `, st(s), (0, M.jsxs)(`span`, {
                    className: `r`,
                    children: [(0, M.jsx)(L, {
                        st: `Draft`
                    }), ` `, (0, M.jsxs)(`span`, {
                        className: `tim-tiny`,
                        children: [`Total `, N(l)]
                    })]
                })]
            }), (0, M.jsx)(`div`, {
                className: `tim-wgrid`,
                children: c.map(e => (0, M.jsxs)(`div`, {
                    className: `tim-wday${e.iso===o?` today`:``}`,
                    children: [(0, M.jsx)(`div`, {
                        className: `dn`,
                        children: e.label
                    }), (0, M.jsx)(`div`, {
                        className: `dh`,
                        children: e.mins ? N(e.mins) : `—`
                    })]
                }, e.iso))
            })]
        }), (0, M.jsxs)(`div`, {
            className: `tim-card`,
            children: [(0, M.jsxs)(`div`, {
                className: `tim-card-t`,
                children: [`My logs`, r.isLoading ? (0, M.jsx)(`span`, {
                    className: `r tim-tiny`,
                    children: `Loading…`
                }) : null]
            }), (0, M.jsx)(z, {
                ph: `Search project or description…`,
                onSearch: n,
                actions: (0, M.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp bsm`,
                    onClick: d,
                    children: `Submit selected`
                })
            }), (0, M.jsx)(B, {
                widths: [`26%`, `30%`, `13%`, `13%`, `10%`, `8%`],
                cols: [{
                    key: `project`,
                    label: `Project / Task`,
                    cell: e => (0, M.jsxs)(`td`, {
                        children: [(0, M.jsx)(`b`, {
                            children: e.project
                        }), (0, M.jsx)(`div`, {
                            className: `tim-tiny`,
                            children: e.task
                        })]
                    })
                }, {
                    key: `desc`,
                    label: `Description`,
                    cell: e => (0, M.jsx)(`td`, {
                        children: e.desc
                    })
                }, {
                    key: `date`,
                    label: `Date`,
                    cell: e => (0, M.jsx)(`td`, {
                        children: e.date
                    })
                }, {
                    key: `start`,
                    label: `Time`,
                    cell: e => (0, M.jsxs)(`td`, {
                        children: [e.start, `–`, e.end]
                    })
                }, {
                    key: `mins`,
                    label: `Total`,
                    val: e => e.mins,
                    cell: e => (0, M.jsx)(`td`, {
                        children: N(e.mins)
                    })
                }, {
                    key: `status`,
                    label: `Status`,
                    funnel: !0,
                    cell: t => (0, M.jsxs)(`td`, {
                        children: [(0, M.jsx)(L, {
                            st: t.status
                        }), t.status === `Rejected` ? (0, M.jsxs)(M.Fragment, {
                            children: [` `, (0, M.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs tim-bxs`,
                                onClick: () => e({
                                    variant: `success`,
                                    title: `Edit & resubmit`
                                }),
                                children: `Fix →`
                            })]
                        }) : null]
                    })
                }],
                data: a,
                query: t,
                searchKeys: e => `${e.project} ${e.task} ${e.desc}`,
                empty: `No logs`,
                rowKey: e => e.uu
            })]
        })]
    })
}

function lt({
    role: e
}) {
    let {
        toast: t
    } = f(), n = De(), r = (n.data ? .items ? ? []).map(G), i = Pe(), a = Fe(), [o, s] = (0, j.useState)(``), [c, l] = (0, j.useState)(null), [u, d] = (0, j.useState)(``), p = e === `manager` ? `your team` : `the organisation`, m = t => t.status === `Pending` || e === `admin` && t.status === `Mgr approved`, h = e === `admin`, g = n => i.mutate({
        log_uu: n,
        as_admin: h
    }, {
        onSuccess: () => t({
            variant: `success`,
            title: e === `manager` ? `Approved — sent to Admin for final` : `Approved & locked`
        }),
        onError: e => t({
            variant: `error`,
            title: e.message
        })
    });
    return (0, M.jsxs)(M.Fragment, {
        children: [(0, M.jsx)(`div`, {
            className: `tim-head`,
            style: {
                marginBottom: 14
            },
            children: (0, M.jsxs)(`div`, {
                className: `tim-sub`,
                children: [`Review and approve time logs across `, p, `. Approved periods lock automatically.`]
            })
        }), (0, M.jsxs)(`div`, {
            className: `tim-card`,
            children: [(0, M.jsxs)(`div`, {
                className: `tim-card-t`,
                children: [`Pending & recent logs`, n.isLoading ? (0, M.jsx)(`span`, {
                    className: `r tim-tiny`,
                    children: `Loading…`
                }) : null]
            }), (0, M.jsx)(z, {
                ph: `Search employee or project…`,
                onSearch: s,
                actions: (0, M.jsxs)(M.Fragment, {
                    children: [(0, M.jsxs)(`label`, {
                        className: `tim-opt`,
                        style: {
                            fontSize: 12
                        },
                        children: [(0, M.jsx)(`input`, {
                            type: `checkbox`,
                            onClick: e => document.querySelectorAll(`.timq`).forEach(t => {
                                t.checked = e.target.checked
                            })
                        }), ` Select all`]
                    }), (0, M.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: () => t({
                            variant: `info`,
                            title: `Reject needs a reason — use the per-row Reject`
                        }),
                        children: `✕ Reject`
                    }), (0, M.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        onClick: () => {
                            let e = r.filter(m).map(e => e.uu);
                            if (!e.length) {
                                t({
                                    variant: `error`,
                                    title: `Nothing pending to approve`
                                });
                                return
                            }
                            i.mutate({
                                log_uus: e,
                                as_admin: h
                            }, {
                                onSuccess: () => t({
                                    variant: `success`,
                                    title: `Logs approved & locked`
                                }),
                                onError: e => t({
                                    variant: `error`,
                                    title: e.message
                                })
                            })
                        },
                        children: `✓ Bulk Approve`
                    })]
                })
            }), (0, M.jsx)(B, {
                widths: [`5%`, `18%`, `22%`, `11%`, `11%`, `9%`, `12%`, `12%`],
                cols: [{
                    key: `_sel`,
                    label: ``,
                    sortable: !1,
                    cell: e => (0, M.jsx)(`td`, {
                        children: m(e) ? (0, M.jsx)(`input`, {
                            type: `checkbox`,
                            className: `timq`
                        }) : null
                    })
                }, {
                    key: `emp`,
                    label: `Employee`,
                    funnel: !0,
                    cell: e => (0, M.jsx)(`td`, {
                        children: (0, M.jsxs)(`span`, {
                            className: `tim-ec`,
                            children: [(0, M.jsx)(R, {
                                name: e.emp,
                                color: e.av
                            }), e.emp]
                        })
                    })
                }, {
                    key: `project`,
                    label: `Project / Task`,
                    cell: e => (0, M.jsxs)(`td`, {
                        children: [(0, M.jsx)(`b`, {
                            children: e.project
                        }), (0, M.jsx)(`div`, {
                            className: `tim-tiny`,
                            children: e.task
                        })]
                    })
                }, {
                    key: `date`,
                    label: `Date`,
                    cell: e => (0, M.jsx)(`td`, {
                        children: e.date
                    })
                }, {
                    key: `start`,
                    label: `Time`,
                    cell: e => (0, M.jsxs)(`td`, {
                        children: [e.start, `–`, e.end]
                    })
                }, {
                    key: `mins`,
                    label: `Duration`,
                    val: e => e.mins,
                    cell: e => (0, M.jsx)(`td`, {
                        children: N(e.mins)
                    })
                }, {
                    key: `status`,
                    label: `Status`,
                    funnel: !0,
                    cell: e => (0, M.jsx)(`td`, {
                        children: (0, M.jsx)(L, {
                            st: e.status
                        })
                    })
                }, {
                    key: `_act`,
                    label: `Action`,
                    sortable: !1,
                    cell: e => (0, M.jsx)(`td`, {
                        style: {
                            whiteSpace: `nowrap`,
                            textAlign: `right`
                        },
                        children: m(e) ? (0, M.jsxs)(M.Fragment, {
                            children: [(0, M.jsx)(`button`, {
                                type: `button`,
                                className: `btn bp tim-bxs`,
                                onClick: () => g(e.uu),
                                children: `Approve`
                            }), ` `, (0, M.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs tim-bxs`,
                                onClick: () => l(e.uu),
                                children: `Reject`
                            })]
                        }) : (0, M.jsx)(ut, {
                            log: e
                        })
                    })
                }],
                data: r,
                query: o,
                searchKeys: e => `${e.emp} ${e.project} ${e.task}`,
                empty: `No logs`,
                rowKey: e => e.uu
            })]
        }), (0, M.jsxs)(V, {
            open: c != null,
            title: `Reject time log`,
            onClose: () => l(null),
            children: [(0, M.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, M.jsx)(`label`, {
                    children: `Reason for rejection (required)`
                }), (0, M.jsx)(`textarea`, {
                    className: `form-input`,
                    rows: 3,
                    placeholder: `e.g. Wrong project — should bill to Nimbus`,
                    value: u,
                    onChange: e => d(e.target.value)
                })]
            }), (0, M.jsx)(H, {
                onCancel: () => l(null),
                onSave: () => {
                    c && (a.mutate({
                        log_uu: c,
                        reason: u,
                        as_admin: h
                    }, {
                        onSuccess: () => t({
                            variant: `success`,
                            title: `Rejected — employee notified to re-submit`
                        }),
                        onError: e => t({
                            variant: `error`,
                            title: e.message
                        })
                    }), l(null), d(``))
                },
                saveLabel: `Reject & notify`
            })]
        })]
    })
}

function ut({
    log: e
}) {
    let [t, n] = (0, j.useState)(!1);
    return (0, M.jsxs)(M.Fragment, {
        children: [(0, M.jsx)(`button`, {
            type: `button`,
            className: `btn bs tim-bxs`,
            onClick: () => n(!0),
            children: `👁`
        }), (0, M.jsxs)(V, {
            open: t,
            title: `Time log detail`,
            onClose: () => n(!1),
            children: [(0, M.jsx)(`div`, {
                className: `tim-grid2`,
                children: [
                    [`Employee`, e.emp],
                    [`Project`, e.project],
                    [`Task`, e.task],
                    [`Date`, e.date],
                    [`Time`, `${e.start}–${e.end}`],
                    [`Duration`, N(e.mins)],
                    [`Billing`, e.bill ? `Billable` : `Non-billable`],
                    [`Status`, e.status]
                ].map(([e, t]) => (0, M.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, M.jsx)(`label`, {
                        children: e
                    }), (0, M.jsx)(`div`, {
                        style: {
                            fontWeight: 600
                        },
                        children: t
                    })]
                }, e))
            }), (0, M.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, M.jsx)(`label`, {
                    children: `Description`
                }), (0, M.jsx)(`div`, {
                    children: e.desc
                })]
            }), (0, M.jsx)(`div`, {
                style: {
                    display: `flex`,
                    justifyContent: `flex-end`,
                    marginTop: 14
                },
                children: (0, M.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs`,
                    onClick: () => n(!1),
                    children: `Close`
                })
            })]
        })]
    })
}
var dt = `Aditi Rao`,
    ft = `#6366f1`,
    pt = [`2026-07-11`, `2026-07-13`, `2026-07-14`, `2026-07-15`],
    mt = [{
        name: `Acme Corp`,
        org: `Acme Technologies Pvt Ltd`,
        email: `billing@acme.com`,
        country: `IND`,
        currency: `INR`,
        gst: `29ABCDE1234F1Z5`,
        poc: `Ritu Sharma`
    }, {
        name: `Nimbus Inc`,
        org: `Nimbus Cloud Inc`,
        email: `ap@nimbus.io`,
        country: `USA`,
        currency: `USD`,
        gst: `—`,
        poc: `Dan Reeves`
    }, {
        name: `Zenith Retail`,
        org: `Zenith Retail Ltd`,
        email: `finance@zenith.co.uk`,
        country: `GBR`,
        currency: `GBP`,
        gst: `GB123456789`,
        poc: `Ellie Wong`
    }],
    ht = [{
        name: `Acme Mobile App`,
        desc: `iOS + Android rebuild`,
        client: `Acme Corp`,
        mgr: `Priya Sharma`,
        type: `External`,
        status: `Ongoing`,
        budType: `hours`,
        budget: 600,
        used: 428,
        tasks: [{
            n: `Development`,
            bill: !0,
            rate: 2200
        }, {
            n: `QA & Testing`,
            bill: !0,
            rate: 1500
        }, {
            n: `Design`,
            bill: !0,
            rate: 1800
        }, {
            n: `Standups`,
            bill: !1,
            rate: 0
        }]
    }, {
        name: `Nimbus Data Platform`,
        desc: `ETL + dashboards`,
        client: `Nimbus Inc`,
        mgr: `Priya Sharma`,
        type: `External`,
        status: `Ongoing`,
        budType: `fees`,
        budget: 42e5,
        used: 399e4,
        tasks: [{
            n: `Backend`,
            bill: !0,
            rate: 2800
        }, {
            n: `DevOps`,
            bill: !0,
            rate: 2600
        }, {
            n: `Docs`,
            bill: !1,
            rate: 0
        }]
    }, {
        name: `Zenith POS Upgrade`,
        desc: `Store rollout`,
        client: `Zenith Retail`,
        mgr: `Arjun Devraj`,
        type: `External`,
        status: `Ongoing`,
        budType: `hours`,
        budget: 320,
        used: 96,
        tasks: [{
            n: `Integration`,
            bill: !0,
            rate: 2e3
        }, {
            n: `Training`,
            bill: !0,
            rate: 1200
        }]
    }, {
        name: `Internal — HRMS 2.0`,
        desc: `Kredily revamp`,
        client: null,
        mgr: `Arjun Devraj`,
        type: `Internal`,
        status: `Ongoing`,
        budType: `none`,
        budget: 0,
        used: 0,
        tasks: [{
            n: `Frontend`,
            bill: !1,
            rate: 0
        }, {
            n: `Prototype`,
            bill: !1,
            rate: 0
        }]
    }],
    gt = [{
        name: `Aditi Rao`,
        desig: `Sr. Engineer`,
        email: `aditi@kredily.com`,
        dept: `Engineering`,
        rate: 2200,
        seat: !0,
        av: `#6366f1`
    }, {
        name: `Rohit Verma`,
        desig: `Engineer`,
        email: `rohit@kredily.com`,
        dept: `Engineering`,
        rate: 1800,
        seat: !0,
        av: `#0ea5e9`
    }, {
        name: `Meera Iyer`,
        desig: `QA Lead`,
        email: `meera@kredily.com`,
        dept: `Quality`,
        rate: 1500,
        seat: !0,
        av: `#16a34a`
    }, {
        name: `Sameer Khan`,
        desig: `Designer`,
        email: `sameer@kredily.com`,
        dept: `Design`,
        rate: 1800,
        seat: !0,
        av: `#db2777`
    }, {
        name: `Neha Gupta`,
        desig: `DevOps`,
        email: `neha@kredily.com`,
        dept: `Engineering`,
        rate: 2600,
        seat: !0,
        av: `#8a4dff`
    }, {
        name: `Vikram Singh`,
        desig: `Analyst`,
        email: `vikram@kredily.com`,
        dept: `Data`,
        rate: 1400,
        seat: !1,
        av: `#ea580c`
    }],
    _t = [{
        id: 1,
        emp: `Aditi Rao`,
        av: `#6366f1`,
        project: `Acme Mobile App`,
        task: `Development`,
        desc: `Auth screens + API wiring`,
        tags: [`frontend`],
        date: `2026-07-15`,
        start: `10:00`,
        end: `14:00`,
        mins: 240,
        bill: !0,
        status: `Pending`
    }, {
        id: 2,
        emp: `Aditi Rao`,
        av: `#6366f1`,
        project: `Acme Mobile App`,
        task: `Standups`,
        desc: `Daily sync`,
        tags: [],
        date: `2026-07-15`,
        start: `09:30`,
        end: `09:45`,
        mins: 15,
        bill: !1,
        status: `Draft`
    }, {
        id: 3,
        emp: `Rohit Verma`,
        av: `#0ea5e9`,
        project: `Nimbus Data Platform`,
        task: `Backend`,
        desc: `ETL pipeline fixes`,
        tags: [`api`],
        date: `2026-07-14`,
        start: `11:00`,
        end: `16:00`,
        mins: 300,
        bill: !0,
        status: `Pending`
    }, {
        id: 4,
        emp: `Meera Iyer`,
        av: `#16a34a`,
        project: `Acme Mobile App`,
        task: `QA & Testing`,
        desc: `Regression suite`,
        tags: [],
        date: `2026-07-14`,
        start: `10:00`,
        end: `13:30`,
        mins: 210,
        bill: !0,
        status: `Approved`
    }, {
        id: 5,
        emp: `Aditi Rao`,
        av: `#6366f1`,
        project: `Zenith POS Upgrade`,
        task: `Integration`,
        desc: `POS API mapping`,
        tags: [`api`],
        date: `2026-07-11`,
        start: `10:00`,
        end: `11:00`,
        mins: 60,
        bill: !0,
        status: `Rejected`
    }, {
        id: 6,
        emp: `Sameer Khan`,
        av: `#db2777`,
        project: `Acme Mobile App`,
        task: `Design`,
        desc: `Onboarding polish`,
        tags: [`design`],
        date: `2026-07-13`,
        start: `14:00`,
        end: `17:00`,
        mins: 180,
        bill: !0,
        status: `Approved`
    }, {
        id: 7,
        emp: `Neha Gupta`,
        av: `#8a4dff`,
        project: `Nimbus Data Platform`,
        task: `DevOps`,
        desc: `CI pipeline`,
        tags: [],
        date: `2026-07-13`,
        start: `09:00`,
        end: `12:30`,
        mins: 210,
        bill: !0,
        status: `Pending`
    }];
s(e => ({
    clients: mt,
    projects: ht,
    members: gt,
    logs: _t,
    nextId: 8,
    dateIdx: 3,
    addLog: t => e(e => ({
        logs: [{ ...t,
            id: e.nextId
        }, ...e.logs],
        nextId: e.nextId + 1
    })),
    dupLog: t => e(e => {
        let n = e.logs.find(e => e.id === t);
        return n ? {
            logs: [{ ...n,
                id: e.nextId,
                status: `Draft`
            }, ...e.logs],
            nextId: e.nextId + 1
        } : e
    }),
    delLog: t => e(e => ({
        logs: e.logs.filter(e => e.id !== t)
    })),
    submitMine: () => e(e => ({
        logs: e.logs.map(e => e.emp === `Aditi Rao` && (e.status === `Draft` || e.status === `Rejected`) ? { ...e,
            status: `Pending`
        } : e)
    })),
    bulkApprove: () => e(e => ({
        logs: e.logs.map(e => e.status === `Pending` ? { ...e,
            status: `Approved`
        } : e)
    })),
    approve: t => e(e => ({
        logs: e.logs.map(e => e.id === t ? { ...e,
            status: `Approved`
        } : e)
    })),
    reject: t => e(e => ({
        logs: e.logs.map(e => e.id === t ? { ...e,
            status: `Rejected`
        } : e)
    })),
    toggleSeat: t => e(e => ({
        members: e.members.map((e, n) => n === t ? { ...e,
            seat: !e.seat
        } : e)
    })),
    saveMember: (t, n) => e(e => ({
        members: e.members.map((e, r) => r === t ? { ...e,
            ...n
        } : e)
    })),
    saveClient: (t, n) => e(e => ({
        clients: e.clients.map((e, r) => r === t ? { ...e,
            ...n
        } : e)
    })),
    addClient: t => e(e => ({
        clients: [...e.clients, t]
    })),
    saveProject: (t, n) => e(e => ({
        projects: e.projects.map((e, r) => r === t ? { ...e,
            ...n
        } : e)
    })),
    addProject: t => e(e => ({
        projects: [...e.projects, t]
    })),
    addTask: (t, n) => e(e => ({
        projects: e.projects.map(e => e.name === t ? { ...e,
            tasks: [...e.tasks, n]
        } : e)
    })),
    navDate: t => e(e => ({
        dateIdx: Math.max(0, Math.min(pt.length - 1, e.dateIdx + t))
    })),
    copyLastWeek: () => e(e => ({
        logs: [...[
            [`Acme Mobile App`, `Development`, `Sprint planning`],
            [`Nimbus Data Platform`, `Backend`, `API refactor`]
        ].map((t, n) => ({
            id: e.nextId + n,
            emp: dt,
            av: ft,
            project: t[0],
            task: t[1],
            desc: t[2],
            tags: [],
            date: pt[e.dateIdx],
            start: `10:00`,
            end: `12:00`,
            mins: 120,
            bill: !0,
            status: `Draft`
        })), ...e.logs],
        nextId: e.nextId + 2
    }))
}));
var vt = (e, t) => t(e, `weekdayMedium`),
    yt = e => {
        let t = (e || ``).split(`:`).map(Number);
        return (t[0] || 0) * 60 + (t[1] || 0)
    },
    bt = () => {
        let e = new Date;
        return `${String(e.getHours()).padStart(2,`0`)}:${String(e.getMinutes()).padStart(2,`0`)}`
    },
    xt = e => `${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`,
    St = () => xt(new Date),
    Ct = (e, t) => {
        let [n, r, i] = e.split(`-`).map(Number);
        return xt(new Date(n, r - 1, i + t))
    };

function wt() {
    let {
        formatDate: e
    } = d(), {
        toast: t
    } = f(), [n, r] = (0, j.useState)(St), i = St(), a = ue(), o = a.data ? .items ? ? [], [s, c] = (0, j.useState)(``), l = de(s || void 0), u = l.data ? .items ? ? [], p = Ee(n), m = (p.data ? .items ? ? []).map(G), h = (0, j.useMemo)(() => ot(n), [n]), g = Ee().data ? .items ? ? [], _ = h.map(e => {
        let t = g.filter(t => t.work_date === e.iso);
        return { ...e,
            mins: t.reduce((e, t) => e + t.total_minutes, 0),
            submitted: t.length > 0 && t.some(e => e.status !== `draft`)
        }
    }), v = _.reduce((e, t) => e + t.mins, 0), y = ke(), b = Ae(), x = je(), S = Me(), C = ee(), w = C.data, T = w ? .geofence_required ? ? !1, E = w ? .is_member ? ? !0, D = a.isError || l.isError || p.isError || C.isError, [O, k] = (0, j.useState)(``), [te, A] = (0, j.useState)(``), [ne, re] = (0, j.useState)(``), [P, F] = (0, j.useState)(bt()), [I, R] = (0, j.useState)(``), [ie] = (0, j.useState)(``), [z, ae] = (0, j.useState)(null), V = (0, j.useRef)(null), H = (0, j.useRef)(null), [U, W] = (0, j.useState)(null), [oe, se] = (0, j.useState)(0), K = (0, j.useRef)(null), q = U != null;
    (0, j.useEffect)(() => {
        if (U != null) {
            let e = () => se(Math.floor((Date.now() - U) / 1e3));
            return e(), K.current = setInterval(e, 1e3), () => {
                clearInterval(K.current), K.current = null
            }
        }
        se(0)
    }, [U]);

    function ce() {
        F(bt()), R(``), W(Date.now())
    }

    function J() {
        R(bt()), W(null)
    }

    function le(e) {
        let n = (p.data ? .items ? ? []).find(t => t.uu === e);
        if (!n) {
            t({
                variant: `error`,
                title: `Could not load this entry`,
                description: `Refresh the page and try again.`
            });
            return
        }
        ae(e), k(n.description), c(n.project_uu), A(n.task_uu), F(n.start_time ? ? ``), R(n.end_time ? ? ``), V.current ? .scrollIntoView ? .({
            block: `nearest`,
            behavior: `smooth`
        }), H.current ? .focus({
            preventScroll: !0
        })
    }
    let Y = z == null ? void 0 : m.find(e => e.uu === z);

    function X() {
        ae(null), k(``), re(``), A(``), F(bt()), R(``), W(null)
    }

    function fe() {
        z && b.mutate({
            uu: z,
            patch: {
                description: O,
                start_time: P,
                end_time: I
            }
        }, {
            onSuccess: () => {
                X(), t({
                    variant: `success`,
                    title: `Time entry updated`
                })
            },
            onError: e => t({
                variant: `error`,
                title: e.message || `Could not update entry`
            })
        })
    }
    let pe = Math.max(0, yt(I) - yt(P));
    async function me() {
        if (!s) {
            t({
                variant: `error`,
                title: `Pick a project first`
            });
            return
        }
        let e = T ? await Oe() : null;
        y.mutate({
            project_uu: s,
            task_uu: te || void 0,
            description: O,
            work_date: n,
            start_time: P,
            end_time: I,
            ...e ? ? {}
        }, {
            onSuccess: () => {
                k(``), re(``), t({
                    variant: `success`,
                    title: `Time entry added`
                })
            },
            onError: e => t({
                variant: `error`,
                title: e.message || `Could not add entry`
            })
        })
    }
    let Z = (0, j.useMemo)(() => [{
        key: `project`,
        label: `Project / Task`,
        cell: e => (0, M.jsxs)(`td`, {
            children: [(0, M.jsx)(`b`, {
                children: e.project
            }), (0, M.jsx)(`div`, {
                className: `tim-tiny`,
                children: e.task
            })]
        })
    }, {
        key: `desc`,
        label: `Description`,
        cell: e => (0, M.jsxs)(`td`, {
            children: [e.desc, ` `, e.tags.map(e => (0, M.jsxs)(`span`, {
                className: `tim-tag`,
                children: [`#`, e]
            }, e))]
        })
    }, {
        key: `start`,
        label: `Time`,
        cell: e => (0, M.jsxs)(`td`, {
            children: [e.start, `–`, e.end]
        })
    }, {
        key: `mins`,
        label: `Duration`,
        val: e => e.mins,
        cell: e => (0, M.jsx)(`td`, {
            children: N(e.mins)
        })
    }, {
        key: `bill`,
        label: `Billing`,
        val: e => e.bill ? `Billable` : `Non-bill`,
        cell: e => (0, M.jsx)(`td`, {
            children: e.bill ? (0, M.jsx)(`span`, {
                className: `chip cp`,
                children: `Billable`
            }) : (0, M.jsx)(`span`, {
                className: `chip ci`,
                children: `Non-bill`
            })
        })
    }, {
        key: `status`,
        label: `Status`,
        funnel: !0,
        cell: e => (0, M.jsx)(`td`, {
            children: (0, M.jsx)(L, {
                st: e.status
            })
        })
    }, {
        key: `_act`,
        label: ``,
        sortable: !1,
        cell: e => (0, M.jsxs)(`td`, {
            style: {
                whiteSpace: `nowrap`,
                textAlign: `right`
            },
            children: [(0, M.jsx)(`button`, {
                type: `button`,
                className: `btn bs tim-bxs`,
                disabled: e.locked || !E,
                title: e.locked ? `Locked entries can’t be edited` : E ? `Edit this entry` : `You must be a workspace member to edit entries`,
                onClick: () => le(e.uu),
                children: `✎`
            }), ` `, (0, M.jsx)(`button`, {
                type: `button`,
                className: `btn bs tim-bxs`,
                onClick: () => S.mutate(e.uu, {
                    onSuccess: () => t({
                        variant: `success`,
                        title: `Log duplicated`
                    })
                }),
                children: `⧉`
            }), ` `, (0, M.jsx)(`button`, {
                type: `button`,
                className: `btn bs tim-bxs`,
                disabled: e.locked || !E,
                onClick: () => x.mutate(e.uu, {
                    onSuccess: () => t({
                        variant: `success`,
                        title: `Log deleted`
                    }),
                    onError: e => t({
                        variant: `error`,
                        title: e.message
                    })
                }),
                children: `🗑`
            })]
        })
    }], [t, S, x, p.data, E]);

    function he(e) {
        !e || e === n || e > i || (z != null && X(), q && J(), r(e))
    }
    return (0, M.jsxs)(M.Fragment, {
        children: [(0, M.jsxs)(`div`, {
            className: `tim-head`,
            style: {
                marginBottom: 14
            },
            children: [(0, M.jsx)(`div`, {
                className: `tim-sub`,
                children: `Start–End is the default; use ▶ to time entries live.`
            }), (0, M.jsx)(`div`, {
                className: `tim-right`,
                children: (0, M.jsxs)(`span`, {
                    className: `tim-dnav`,
                    children: [(0, M.jsx)(`button`, {
                        type: `button`,
                        onClick: () => he(Ct(n, -1)),
                        children: `‹`
                    }), (0, M.jsxs)(`label`, {
                        className: `lbl`,
                        style: {
                            position: `relative`,
                            cursor: `pointer`
                        },
                        children: [vt(n, e), (0, M.jsx)(`input`, {
                            type: `date`,
                            value: n,
                            max: i,
                            "aria-label": `Select date`,
                            onChange: e => he(e.target.value),
                            style: {
                                position: `absolute`,
                                inset: 0,
                                width: `100%`,
                                height: `100%`,
                                opacity: 0,
                                border: `none`,
                                padding: 0,
                                cursor: `pointer`
                            }
                        })]
                    }), (0, M.jsx)(`button`, {
                        type: `button`,
                        onClick: () => he(Ct(n, 1)),
                        children: `›`
                    })]
                })
            })]
        }), E && D && (0, M.jsxs)(`div`, {
            className: `tim-gate`,
            style: {
                marginBottom: 12
            },
            children: [`⚠️`, (0, M.jsxs)(`div`, {
                children: [(0, M.jsx)(`b`, {
                    children: `Couldn't load your timesheet`
                }), (0, M.jsx)(`div`, {
                    className: `tim-tiny`,
                    children: `Projects, tasks or entries failed to load, so this screen may look empty when it is not. Reload the page to try again.`
                })]
            })]
        }), E && !D && a.isSuccess && o.length === 0 && (0, M.jsxs)(`div`, {
            className: `tim-gate`,
            style: {
                marginBottom: 12
            },
            children: [`📁`, (0, M.jsxs)(`div`, {
                children: [(0, M.jsx)(`b`, {
                    children: `You are not on any project yet`
                }), (0, M.jsx)(`div`, {
                    className: `tim-tiny`,
                    children: `Ask an admin to add you under Workspace → Projects.`
                })]
            })]
        }), !E && (0, M.jsxs)(`div`, {
            className: `tim-gate`,
            style: {
                marginBottom: 12
            },
            children: [`🔒`, (0, M.jsxs)(`div`, {
                children: [(0, M.jsx)(`b`, {
                    children: `You are not a member of this timesheet workspace`
                }), (0, M.jsx)(`div`, {
                    className: `tim-tiny`,
                    children: `Time entries can only be logged by workspace members. Ask an admin to add you under Workspace → Members → ＋ Add from directory.`
                })]
            })]
        }), (0, M.jsx)(`div`, {
            role: `status`,
            className: z == null ? void 0 : `tim-gate`,
            style: z == null ? void 0 : {
                marginBottom: 8
            },
            children: z != null && (0, M.jsxs)(M.Fragment, {
                children: [(0, M.jsx)(`span`, {
                    "aria-hidden": `true`,
                    children: `✎`
                }), (0, M.jsxs)(`div`, {
                    children: [(0, M.jsxs)(`b`, {
                        children: [`Editing entry`, Y ? ` · ${Y.end?`${Y.start}–${Y.end}`:Y.start} · ${Y.project}` : ``]
                    }), (0, M.jsx)(`div`, {
                        className: `tim-tiny`,
                        children: `Change the description or the start/end times below, then press Update entry. Project, task and tags stay fixed on an existing entry — duplicate it to re-assign.`
                    })]
                })]
            })
        }), z != null && (0, M.jsx)(`div`, {
            style: {
                marginBottom: 8
            },
            children: (0, M.jsx)(`button`, {
                type: `button`,
                className: `btn bs tim-bxs`,
                onClick: X,
                children: `Cancel editing`
            })
        }), (0, M.jsxs)(`div`, {
            className: `tim-comp`,
            ref: V,
            children: [(0, M.jsx)(`div`, {
                className: `desc`,
                children: (0, M.jsx)(`input`, {
                    ref: H,
                    placeholder: `What are you working on?`,
                    value: O,
                    disabled: !E,
                    onChange: e => k(e.target.value)
                })
            }), (0, M.jsxs)(`select`, {
                value: s,
                disabled: !E || z != null,
                title: z == null ? void 0 : `Project can’t be changed on an existing entry — duplicate it instead`,
                onChange: e => {
                    c(e.target.value), A(``)
                },
                children: [(0, M.jsx)(`option`, {
                    value: ``,
                    children: `Project`
                }), o.map(e => (0, M.jsx)(`option`, {
                    value: e.uu,
                    children: e.project_name
                }, e.uu))]
            }), (0, M.jsxs)(`select`, {
                value: te,
                disabled: !E || z != null,
                title: z == null ? void 0 : `Task can’t be changed on an existing entry — duplicate it instead`,
                onChange: e => A(e.target.value),
                children: [(0, M.jsx)(`option`, {
                    value: ``,
                    children: `Task`
                }), u.map(e => (0, M.jsx)(`option`, {
                    value: e.uu,
                    children: e.name
                }, e.uu))]
            }), (0, M.jsx)(`input`, {
                placeholder: `#tags`,
                style: {
                    width: 84
                },
                value: ne,
                disabled: !E || z != null,
                title: z == null ? void 0 : `Tags can’t be changed on an existing entry`,
                onChange: e => re(e.target.value)
            }), (0, M.jsx)(`input`, {
                type: `time`,
                className: `tim-tb tim-time`,
                title: `Start time`,
                value: P,
                disabled: !E || q,
                onChange: e => F(e.target.value)
            }), (0, M.jsx)(`span`, {
                children: `–`
            }), (0, M.jsx)(`input`, {
                type: `time`,
                className: `tim-tb tim-time`,
                title: `End time`,
                value: I,
                disabled: !E || q,
                onChange: e => R(e.target.value)
            }), (0, M.jsx)(`div`, {
                className: `tim-dur`,
                children: N(q ? Math.floor(oe / 60) : pe)
            }), (0, M.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                onClick: z == null ? me : fe,
                disabled: y.isPending || b.isPending || !E || q,
                title: q ? `Stop the timer first` : E ? void 0 : `You must be a workspace member to log time`,
                children: z == null ? `Add entry` : `Update entry`
            }), z != null && (0, M.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: X,
                children: `Cancel`
            }), (0, M.jsx)(`button`, {
                type: `button`,
                className: `tim-play${q?` rec`:``}`,
                disabled: !E || z != null || n !== i,
                title: E ? z == null ? n === i ? q ? `Stop timer and fill end time` : `Start timer` : `Timer is only available for today` : `Stop editing first to use the timer` : `You must be a workspace member to use the timer`,
                onClick: q ? J : ce,
                children: q ? `⏹` : `▶`
            })]
        }), (0, M.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                margin: `12px 0 4px`,
                flexWrap: `wrap`
            },
            children: [(0, M.jsx)(`button`, {
                type: `button`,
                className: `btn bs tim-bxs tim-unbuilt`,
                disabled: !0,
                title: `Not available yet — copy a previous week's logs is planned for a later release`,
                children: `⧉ Copy last week`
            }), (0, M.jsx)(`button`, {
                type: `button`,
                className: `btn bs tim-bxs`,
                onClick: () => {
                    let e = o.find(e => e.project_name.startsWith(`Acme`));
                    e && c(e.uu), k(`Feature development`), t({
                        variant: `success`,
                        title: `Loaded favourite`
                    })
                },
                children: `★ Favourite: Acme · Development`
            }), (0, M.jsx)(`span`, {
                className: `tim-tiny`,
                style: {
                    marginLeft: `auto`,
                    alignSelf: `center`
                },
                children: `Rounding: nearest 15 min · Overlap: warn`
            })]
        }), (0, M.jsxs)(`div`, {
            className: `tim-card`,
            children: [(0, M.jsxs)(`div`, {
                className: `tim-card-t`,
                children: [`This week`, (0, M.jsxs)(`span`, {
                    className: `r tim-tiny`,
                    children: [`Total: `, N(v)]
                })]
            }), (0, M.jsx)(`div`, {
                className: `tim-wgrid`,
                children: _.map(e => (0, M.jsxs)(`div`, {
                    className: `tim-wday${e.iso===n?` today`:``}`,
                    children: [(0, M.jsx)(`div`, {
                        className: `dn`,
                        children: e.label
                    }), (0, M.jsx)(`div`, {
                        className: `dh`,
                        children: e.mins ? N(e.mins) : `—`
                    }), (0, M.jsx)(`div`, {
                        className: `db`,
                        children: e.mins ? e.submitted ? `submitted` : `draft` : ``
                    })]
                }, e.iso))
            })]
        }), (0, M.jsxs)(`div`, {
            className: `tim-card`,
            children: [(0, M.jsxs)(`div`, {
                className: `tim-card-t`,
                children: [`Today's logs`, p.isLoading ? (0, M.jsx)(`span`, {
                    className: `r tim-tiny`,
                    children: `Loading…`
                }) : null]
            }), (0, M.jsx)(B, {
                widths: [`22%`, `26%`, `13%`, `11%`, `11%`, `9%`, `8%`],
                cols: Z,
                data: m,
                query: ie,
                searchKeys: e => `${e.project} ${e.task} ${e.desc}`,
                empty: `No time logs yet for today. Add your first entry above.`,
                rowKey: e => e.uu
            })]
        })]
    })
}
export {
    Re as A, G as B, De as C, Te as D, qe as E, ye as F, ie as G, ce as H, Se as I, V as J, z as K, Le as L, ge as M, Ge as N, Xe as O, we as P, F as Q, Ke as R, Y as S, tt as T, R as U, se as V, L as W, N as X, B as Y, P as Z, He as _, Be as a, pe as b, le as c, ve as d, xe as f, Ue as g, be as h, Ye as i, X as j, ze as k, he as l, _e as m, ct as n, $e as o, Ie as p, H as q, lt as r, Ce as s, wt as t, We as u, Ze as v, et as w, fe as x, Je as y, K as z
};