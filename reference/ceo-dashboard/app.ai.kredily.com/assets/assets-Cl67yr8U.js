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
    n as s
} from "./client-CDgxSnfv.js";
import {
    f as c,
    h as l,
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
    t as p
} from "./Modal-C3p2NS52.js";
import {
    d as m,
    f as h,
    g,
    h as _,
    m as v,
    o as y,
    r as b,
    s as x
} from "./schemas-0EXweDvc.js";
import {
    en as S,
    tn as C
} from "./index-BxvwRR6o.js";
var w = e(t(), 1),
    T = b([`assigned`, `available`, `in_repair`, `retired`]),
    E = b([`requested`, `approved`, `rejected`, `fulfilled`, `cancelled`]),
    D = h({
        name: _().nullish(),
        icon: _().nullish()
    }),
    ee = h({
        results: y(h({
            uu_id: _(),
            name: _(),
            icon: _().nullish(),
            color: _().nullish(),
            asset_count: m().optional()
        }))
    }),
    O = h({
        uu_id: _(),
        name: _(),
        icon: _().nullish(),
        color: _().nullish()
    }).nullish(),
    k = h({
        count: m(),
        page: m(),
        page_size: m(),
        num_pages: m(),
        filters_applied: v(_(), y(_())).optional()
    }),
    A = h({
        uu_id: _(),
        device_type: D,
        device_name: _().nullish(),
        serial_number: _().nullish(),
        asset_value: m(),
        status: T,
        assignment_uu: _().nullish(),
        assigned_date: _().nullish(),
        employee_name: _().nullish(),
        employee_id: _().nullish(),
        employee_uu: _().nullish(),
        lifecycle_status: T.nullish(),
        condition: _().nullish(),
        warranty_until: _().nullish(),
        purchase_date: _().nullish(),
        location: _().nullish(),
        category: O
    }),
    j = k.extend({
        results: y(A)
    }),
    M = h({
        uu_id: _(),
        asset_uu: _().nullish(),
        device_type: D,
        device_name: _().nullish(),
        serial_number: _().nullish(),
        asset_value: m(),
        is_assigned: x(),
        assigned_date: _().nullish(),
        return_date: _().nullish(),
        due_amount: m(),
        due_cleared: x(),
        comments: _().nullish(),
        employee_name: _().nullish(),
        employee_id: _().nullish(),
        employee_uu: _().nullish(),
        acknowledged_at: _().nullish(),
        category: O
    }),
    N = k.extend({
        results: y(M)
    }),
    P = h({
        kpis: h({
            total_assets: m().optional(),
            book_value: m().optional(),
            assigned: m().optional(),
            available: m().optional(),
            dues_outstanding: m().optional(),
            my_assets: m().optional(),
            in_repair: m().optional(),
            retired: m().optional()
        }),
        by_type: y(h({
            type: _(),
            icon: _(),
            total: m(),
            assigned: m()
        })),
        schema_ready: x().optional()
    }),
    F = h({
        uu_id: _(),
        employee_name: _().nullish(),
        employee_id: _().nullish(),
        assigned_date: _().nullish(),
        return_date: _().nullish(),
        is_current: x()
    }),
    I = h({
        header: h({
            device_type: D,
            device_name: _().nullish(),
            serial_number: _().nullish()
        }),
        records: y(F)
    }),
    te = A.extend({
        history: y(F)
    }),
    L = h({
        uu: g([_(), m()]).transform(String),
        full_name: _().nullish(),
        name: _().nullish(),
        employee_number: _().nullish()
    }).loose().transform(e => ({ ...e,
        name: e.name ? ? e.full_name ? ? null
    })),
    R = h({
        employee_list: y(L).optional(),
        current_employee: L.nullish()
    }),
    z = h({
        uu_id: _(),
        status: E,
        reason: _().nullish(),
        category: O,
        category_hint: _().nullish(),
        employee_name: _().nullish(),
        employee_id: _().nullish(),
        employee_uu: _().nullish(),
        decided_at: _().nullish(),
        fulfilled_asset_uu: _().nullish(),
        created_on: _().nullish()
    }),
    B = k.extend({
        results: y(z)
    }),
    ne = h({
        job_id: _(),
        status: b([`queued`, `processing`, `done`, `error`]),
        total_rows: m().nullish(),
        processed_rows: m().nullish(),
        error_count: m().nullish(),
        errors: y(_()).nullish()
    }),
    re = h({
        file_url: _(),
        file_name: _(),
        columns: y(_()),
        required_columns: y(_()),
        optional_columns: y(_())
    }),
    ie = h({
        metrics: h({
            open_requests: m(),
            in_repair: m(),
            warranties_expiring_90d: m(),
            idle_value: m()
        }),
        highlights: y(_())
    });

function ae(e) {
    let t = new URLSearchParams;
    return e.page && t.set(`page`, String(e.page)), e.pageSize && t.set(`page_size`, String(e.pageSize)), e.q && t.set(`q`, e.q), t.toString()
}

function V(e, t, n) {
    for (let r of n ? ? []) r && e.append(t, r)
}

function H(e, t = !0) {
    return a({
        queryKey: [`assets`, `facets`, e],
        enabled: t,
        queryFn: async () => {
            let t = (await s(`/kapi/v1/assets/facets/?scope=${e}`)).data ? ? {};
            return {
                categories: t.categories ? ? [],
                statuses: t.statuses ? ? [],
                conditions: t.conditions ? ? [],
                locations: t.locations ? ? []
            }
        },
        staleTime: 5 * 6e4,
        retry: !1
    })
}

function U(e) {
    return a({
        queryKey: [`assets`, `summary`, e ? ? `default`],
        queryFn: async () => {
            let t = await s(`/kapi/v1/assets/summary/${e?`?scope=${e}`:``}`);
            return P.parse(t.data)
        },
        staleTime: 6e4
    })
}

function oe(e) {
    let t = new URLSearchParams(ae(e));
    e.type && t.set(`type`, e.type), V(t, `status`, e.status), V(t, `category`, e.category), V(t, `condition`, e.condition), V(t, `location`, e.location);
    let n = t.toString();
    return a({
        queryKey: [`assets`, `register`, e],
        queryFn: async () => {
            let e = await s(`/kapi/v1/assets/register/${n?`?${n}`:``}`);
            return j.parse(e.data)
        },
        placeholderData: e => e
    })
}

function se(e) {
    return a({
        queryKey: [`assets`, `detail`, e],
        enabled: !!e,
        queryFn: async () => {
            let t = await s(`/kapi/v1/assets/register/${e}/`);
            return te.parse(t.data)
        }
    })
}

function ce(e) {
    let t = [ae(e), e.scope ? `scope=${e.scope}` : ``].filter(Boolean).join(`&`);
    return a({
        queryKey: [`assets`, `assignments`, e],
        queryFn: async () => {
            let e = await s(`/kapi/v1/assets/assignments/${t?`?${t}`:``}`);
            return N.parse(e.data)
        },
        placeholderData: e => e
    })
}

function le() {
    return a({
        queryKey: [`assets`, `team-summary`],
        queryFn: async () => {
            let e = await s(`/kapi/v1/assets/team/summary/`);
            return P.parse(e.data)
        },
        staleTime: 6e4
    })
}

function ue(e) {
    let t = new URLSearchParams(ae({
        page: e.page,
        pageSize: 12,
        q: e.q
    }));
    V(t, `category`, e.category);
    let n = t.toString();
    return a({
        queryKey: [`assets`, `team-assignments`, e],
        queryFn: async () => {
            let e = await s(`/kapi/v1/assets/team/assignments/?${n}`);
            return N.parse(e.data)
        },
        placeholderData: e => e
    })
}

function de(e) {
    return a({
        queryKey: [`assets`, `history`, e],
        enabled: !!e,
        queryFn: async () => {
            let t = await s(`/kapi/v1/assets/history/${e}/`);
            return I.parse(t.data)
        }
    })
}

function fe(e) {
    return a({
        queryKey: [`assets`, `people`],
        enabled: e,
        queryFn: async () => {
            let e = await s(`/kapi/v1/assets/people/`);
            return R.parse(e.data)
        },
        staleTime: 3e5
    })
}

function W(e) {
    let t = i();
    return o({
        mutationFn: e,
        onSuccess: () => t.invalidateQueries({
            queryKey: [`assets`]
        })
    })
}

function pe() {
    return W(e => s(`/kapi/v1/assets/register/`, {
        method: `POST`,
        body: JSON.stringify(e)
    }))
}

function me() {
    return W(e => s(`/kapi/v1/assets/register/${e}/`, {
        method: `DELETE`
    }))
}

function he() {
    return W(e => s(`/kapi/v1/assets/assignments/`, {
        method: `POST`,
        body: JSON.stringify(e)
    }))
}

function G() {
    return W(({
        assignmentUu: e,
        ...t
    }) => s(`/kapi/v1/assets/assignments/${e}/`, {
        method: `PATCH`,
        body: JSON.stringify(t)
    }))
}

function ge() {
    return W(({
        kind: e,
        file: t
    }) => {
        let n = new FormData;
        return n.append(`file`, t), s(`/kapi/v1/assets/import/${e}/`, {
            method: `POST`,
            body: n
        })
    })
}

function _e(e, t) {
    return a({
        queryKey: [`assets`, `import-template`, e],
        enabled: t,
        queryFn: async () => {
            let t = await s(`/kapi/v1/assets/import/template/${e}/`);
            return re.parse(t.data)
        },
        staleTime: 5 * 6e4
    })
}

function K(e = !0) {
    return a({
        queryKey: [`assets`, `categories`],
        enabled: e,
        queryFn: async () => {
            let e = await s(`/kapi/v1/assets/categories/`);
            return ee.parse(e.data)
        },
        staleTime: 6e4
    })
}

function ve() {
    return W(e => s(`/kapi/v1/assets/categories/`, {
        method: `POST`,
        body: JSON.stringify(e)
    }))
}

function ye() {
    return W(e => s(`/kapi/v1/assets/categories/${e}/`, {
        method: `DELETE`
    }))
}

function be() {
    return W(e => s(`/kapi/v1/assets/register/${e}/retire/`, {
        method: `POST`
    }))
}

function xe() {
    return W(e => s(`/kapi/v1/assets/register/${e}/report-issue/`, {
        method: `POST`
    }))
}

function Se(e = {}, t = !0) {
    let n = new URLSearchParams;
    V(n, `status`, Array.isArray(e.status) ? e.status : e.status ? [e.status] : []), V(n, `category`, e.category), e.page && n.set(`page`, String(e.page));
    let r = n.toString();
    return a({
        queryKey: [`assets`, `requests`, e],
        enabled: t,
        queryFn: async () => {
            let e = await s(`/kapi/v1/assets/requests/${r?`?${r}`:``}`);
            return B.parse(e.data)
        },
        placeholderData: e => e
    })
}

function Ce() {
    return W(e => s(`/kapi/v1/assets/requests/`, {
        method: `POST`,
        body: JSON.stringify(e)
    }))
}

function we() {
    return W(({
        requestUu: e,
        action: t,
        assigned_date: n
    }) => s(`/kapi/v1/assets/requests/${e}/`, {
        method: `PATCH`,
        body: JSON.stringify({
            action: t,
            assigned_date: n
        })
    }))
}

function Te() {
    return W(e => s(`/kapi/v1/assets/assignments/${e}/acknowledge/`, {
        method: `POST`
    }))
}

function Ee() {
    return W(({
        assignmentUu: e,
        return_date: t
    }) => s(`/kapi/v1/assets/assignments/${e}/return-self/`, {
        method: `POST`,
        body: JSON.stringify({
            return_date: t
        })
    }))
}

function De(e) {
    return a({
        queryKey: [`assets`, `import-status`, e],
        enabled: !!e,
        queryFn: async () => {
            let t = await s(`/kapi/v1/assets/import/status/${e}/`);
            return ne.parse(t.data)
        },
        refetchInterval: e => {
            let t = e.state.data ? .status;
            return t === `done` || t === `error` ? !1 : 1500
        }
    })
}

function Oe(e = !0) {
    return a({
        queryKey: [`assets`, `kai`],
        enabled: e,
        queryFn: async () => {
            let e = await s(`/kapi/v1/assets/kai/`);
            return ie.parse(e.data)
        },
        staleTime: 6e4
    })
}

function ke(e) {
    let t = e === `assignments` ? `/kapi/v1/assets/assignments/export/` : `/kapi/v1/assets/register/export/`;
    window.open(t, `_blank`)
}
var q = n(),
    Ae = [
        [`laptop`, {
            icon: `💻`,
            color: `#5b5bff`
        }],
        [`desktop`, {
            icon: `🖥️`,
            color: `#7c4dff`
        }],
        [`virtual`, {
            icon: `🖥️`,
            color: `#7c4dff`
        }],
        [`monitor`, {
            icon: `📺`,
            color: `#06b6d4`
        }],
        [`mobile`, {
            icon: `📱`,
            color: `#22c55e`
        }],
        [`phone`, {
            icon: `📱`,
            color: `#22c55e`
        }],
        [`sim`, {
            icon: `📶`,
            color: `#eab308`
        }],
        [`network`, {
            icon: `📶`,
            color: `#eab308`
        }],
        [`access`, {
            icon: `🪪`,
            color: `#ec4899`
        }],
        [`security`, {
            icon: `📹`,
            color: `#ec4899`
        }],
        [`headset`, {
            icon: `🎧`,
            color: `#f97316`
        }],
        [`audio`, {
            icon: `🎧`,
            color: `#f97316`
        }],
        [`visual`, {
            icon: `🎥`,
            color: `#f97316`
        }],
        [`printer`, {
            icon: `🖨️`,
            color: `#64748b`
        }],
        [`peripheral`, {
            icon: `🖱️`,
            color: `#64748b`
        }],
        [`furniture`, {
            icon: `🪑`,
            color: `#64748b`
        }],
        [`server`, {
            icon: `🗄️`,
            color: `#3b82f6`
        }],
        [`license`, {
            icon: `🔑`,
            color: `#3b82f6`
        }],
        [`software`, {
            icon: `🔑`,
            color: `#3b82f6`
        }],
        [`pos`, {
            icon: `🧾`,
            color: `#8b5cf6`
        }],
        [`medical`, {
            icon: `🚑`,
            color: `#ef4444`
        }],
        [`industrial`, {
            icon: `🏭`,
            color: `#a16207`
        }]
    ];

function J(e) {
    let t = (e || ``).toLowerCase();
    for (let [e, n] of Ae)
        if (t.includes(e)) return n;
    return {
        icon: `📦`,
        color: `#94a3b8`
    }
}

function je(e, t = c) {
    return u(Number(e || 0), t, 0)
}

function Y() {
    let {
        locale: e
    } = d();
    return (0, w.useMemo)(() => ({
        rupees: t => je(t, e),
        fmtDate: t => Me(t, e)
    }), [e])
}

function Me(e, t = c) {
    return e ? /^(\d{4})-(\d{2})-(\d{2})/.exec(e) ? l(e.slice(0, 10), t) : e : `—`
}

function Ne(e) {
    let t = 0;
    for (let n = 0; n < e.length; n += 1) t = t * 31 + e.charCodeAt(n) | 0;
    return Math.abs(t) % 7
}

function Pe({
    name: e,
    size: t = `sm`
}) {
    let n = e || `—`,
        r = n.split(/\s+/).map(e => e[0]).filter(Boolean).slice(0, 2).join(``).toUpperCase();
    return (0, q.jsx)(`span`, {
        className: `av av-${t} av${Ne(n)}`,
        children: r
    })
}
var Fe = {
    assigned: {
        cls: `cp`,
        label: `Assigned`
    },
    available: {
        cls: `ci`,
        label: `Available`
    },
    in_repair: {
        cls: `cl`,
        label: `In Repair`
    },
    retired: {
        cls: `ca`,
        label: `Retired`
    }
};

function Ie({
    status: e
}) {
    let t = Fe[e] || Fe.available;
    return (0, q.jsx)(`span`, {
        className: `chip ${t.cls}`,
        children: t.label
    })
}
var Le = {
    requested: {
        cls: `cl`,
        label: `Requested`
    },
    approved: {
        cls: `cp`,
        label: `Approved`
    },
    fulfilled: {
        cls: `cp`,
        label: `Fulfilled`
    },
    rejected: {
        cls: `ca`,
        label: `Rejected`
    },
    cancelled: {
        cls: `ca`,
        label: `Cancelled`
    }
};

function Re({
    status: e
}) {
    let t = Le[e] || Le.requested;
    return (0, q.jsx)(`span`, {
        className: `chip ${t.cls}`,
        children: t.label
    })
}
var ze = {
    New: `cp`,
    Good: `ci`,
    Fair: `cl`,
    Damaged: `ca`
};

function Be({
    condition: e
}) {
    return e ? (0, q.jsx)(`span`, {
        className: `chip ${ze[e]||`ci`}`,
        children: e
    }) : (0, q.jsx)(`span`, {
        style: {
            color: `var(--ink-subtle)`
        },
        children: `—`
    })
}

function X({
    name: e,
    icon: t,
    color: n
}) {
    let r = J(e),
        i = t || r.icon;
    return (0, q.jsxs)(`span`, {
        style: {
            display: `inline-flex`,
            alignItems: `center`,
            gap: 8
        },
        children: [(0, q.jsx)(`span`, {
            style: {
                width: 26,
                height: 26,
                borderRadius: 8,
                display: `inline-flex`,
                alignItems: `center`,
                justifyContent: `center`,
                fontSize: 14,
                background: `${n||r.color}22`
            },
            children: i
        }), e || `—`]
    })
}
var Ve = `💻.🖥️.📺.🖱️.⌨️.📱.☎️.📞.📟.🖨️.🕹️.🎧.🎤.🎙️.📷.📹.🎥.📻.🔌.🔋.💾.💿.🧮.🪑.🚪.🗄️.📁.🗂️.🔑.🪪.🎫.📶.🛜.🧰.🔧.🛠️.🚗.🏢.📎.⌚.🖇️.📦`.split(`.`);

function He({
    value: e,
    onChange: t
}) {
    let [n, r] = (0, w.useState)(!1);
    return (0, q.jsxs)(`div`, {
        className: `ast-ipk`,
        children: [(0, q.jsxs)(`button`, {
            type: `button`,
            className: `ast-ipk-btn`,
            "aria-haspopup": `true`,
            "aria-expanded": n,
            onClick: () => r(e => !e),
            children: [(0, q.jsx)(`span`, {
                className: `ast-ipk-cur`,
                children: e
            }), ` Choose an icon`, ` `, (0, q.jsx)(`span`, {
                className: `ast-ipk-cap`,
                children: `▾ from library`
            })]
        }), n && (0, q.jsx)(`div`, {
            className: `ast-ipk-menu`,
            children: Ve.map(n => (0, q.jsx)(`button`, {
                type: `button`,
                className: `ast-ipk-opt${n===e?` sel`:``}`,
                onClick: () => {
                    t(n), r(!1)
                },
                children: n
            }, n))
        })]
    })
}

function Ue({
    name: e,
    empId: t,
    onAssign: n
}) {
    return e ? (0, q.jsxs)(`span`, {
        style: {
            display: `inline-flex`,
            alignItems: `center`,
            gap: 9
        },
        children: [(0, q.jsx)(Pe, {
            name: e
        }), (0, q.jsxs)(`span`, {
            children: [(0, q.jsx)(`span`, {
                style: {
                    fontWeight: 600
                },
                children: e
            }), (0, q.jsx)(`span`, {
                style: {
                    display: `block`,
                    fontSize: 11,
                    color: `var(--ink-muted)`
                },
                children: t
            })]
        })]
    }) : (0, q.jsx)(`span`, {
        className: `p2-link`,
        onClick: e => {
            e.stopPropagation(), n ? .()
        },
        children: `＋ Add Employee`
    })
}

function We({
    tiles: e
}) {
    return (0, q.jsx)(`div`, {
        className: `p2-kpi`,
        style: {
            marginBottom: 14
        },
        children: e.map(e => (0, q.jsxs)(`div`, {
            className: `p2-kpi-tile`,
            onClick: e.onClick,
            style: e.onClick ? {
                cursor: `pointer`
            } : void 0,
            title: e.onClick ? `View` : void 0,
            role: e.onClick ? `button` : void 0,
            tabIndex: e.onClick ? 0 : void 0,
            onKeyDown: e.onClick ? t => {
                (t.key === `Enter` || t.key === ` `) && (t.preventDefault(), e.onClick ? .())
            } : void 0,
            children: [(0, q.jsx)(`div`, {
                className: `p2-kpi-lbl`,
                children: e.l
            }), (0, q.jsx)(`div`, {
                className: `p2-kpi-val ${e.c||``}`,
                children: e.v
            }), (0, q.jsx)(`div`, {
                className: `p2-kpi-sub`,
                children: e.s || ``
            })]
        }, e.l))
    })
}

function Ge({
    records: e
}) {
    return e.length ? (0, q.jsx)(`div`, {
        className: `ast-tl`,
        children: e.map(e => (0, q.jsxs)(`div`, {
            className: `ast-tl-row${e.is_current?``:` ret`}`,
            children: [(0, q.jsx)(`div`, {
                className: `ast-tl-t`,
                children: e.employee_name || `—`
            }), (0, q.jsxs)(`div`, {
                className: `ast-tl-s`,
                children: [`Assigned `, Me(e.assigned_date), ` · `, e.is_current ? `Currently with ${e.employee_name||`—`}` : `Returned ${Me(e.return_date)}`]
            })]
        }, e.uu_id + (e.assigned_date || ``)))
    }) : (0, q.jsx)(`div`, {
        style: {
            color: `var(--ink-subtle)`,
            fontSize: 12,
            paddingLeft: 4
        },
        children: `No custody records yet`
    })
}

function Z(e, t, n) {
    return n ? Object.keys(t).filter(n => t[n].length > 0 && !(e && n in e)) : []
}

function Q(e) {
    return e && typeof e == `object` && `message` in e ? String(e.message) : `Something went wrong`
}

function $() {
    let e = new Date,
        t = e => String(e).padStart(2, `0`);
    return `${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`
}
var Ke = [`New`, `Good`, `Fair`, `Damaged`];

function qe({
    open: e,
    onOpenChange: t,
    schemaReady: n = !1
}) {
    let {
        currencySymbol: r
    } = d(), {
        toast: i
    } = f(), a = pe(), o = K(e && n).data ? .results ? ? [], [s, c] = (0, w.useState)(``), [l, u] = (0, w.useState)(``), [m, h] = (0, w.useState)(``), [g, _] = (0, w.useState)(``), [v, y] = (0, w.useState)(``), [b, x] = (0, w.useState)(``), [S, C] = (0, w.useState)(``), [T, E] = (0, w.useState)(``);
    (0, w.useEffect)(() => {
        e && (c(``), u(``), h(``), _(``), y(``), x(``), C(``), E(``))
    }, [e]);
    async function D() {
        if (!s.trim() || !l.trim()) {
            i({
                variant: `warning`,
                title: `Asset name and serial are required`
            });
            return
        }
        if (!g) {
            i({
                variant: `warning`,
                title: `Category is required`
            });
            return
        }
        let e = o.find(e => e.uu_id === g) ? .name ? ? ``;
        try {
            await a.mutateAsync({
                asset_name: s.trim(),
                asset_type: e,
                serial_number: l.trim(),
                asset_value: m || 0,
                category_uu: g,
                condition: v || void 0,
                purchase_date: b || void 0,
                warranty_until: S || void 0,
                location: T.trim() || void 0
            }), t(!1), i({
                variant: `success`,
                title: `Asset added to register`
            })
        } catch (e) {
            i({
                variant: `error`,
                title: Q(e)
            })
        }
    }
    return (0, q.jsxs)(p, {
        open: e,
        onOpenChange: t,
        title: `Add Asset`,
        size: `md`,
        children: [(0, q.jsxs)(`div`, {
            className: `form-row`,
            children: [(0, q.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, q.jsxs)(`label`, {
                    className: `form-label`,
                    children: [`Asset Name `, (0, q.jsx)(`span`, {
                        style: {
                            color: `var(--danger)`
                        },
                        children: `*`
                    })]
                }), (0, q.jsx)(`input`, {
                    className: `form-input`,
                    value: s,
                    onChange: e => c(e.target.value),
                    placeholder: `e.g. MacBook Pro 14`
                })]
            }), (0, q.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, q.jsxs)(`label`, {
                    className: `form-label`,
                    children: [`Category `, (0, q.jsx)(`span`, {
                        style: {
                            color: `var(--danger)`
                        },
                        children: `*`
                    })]
                }), (0, q.jsxs)(`select`, {
                    className: `form-input`,
                    value: g,
                    onChange: e => _(e.target.value),
                    children: [(0, q.jsx)(`option`, {
                        value: ``,
                        children: o.length ? `Select a category` : `No categories yet — add one first`
                    }), o.map(e => (0, q.jsxs)(`option`, {
                        value: e.uu_id,
                        children: [e.icon || `📦`, `  `, e.name]
                    }, e.uu_id))]
                })]
            })]
        }), (0, q.jsxs)(`div`, {
            className: `form-row`,
            children: [(0, q.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, q.jsxs)(`label`, {
                    className: `form-label`,
                    children: [`Serial Number `, (0, q.jsx)(`span`, {
                        style: {
                            color: `var(--danger)`
                        },
                        children: `*`
                    })]
                }), (0, q.jsx)(`input`, {
                    className: `form-input`,
                    value: l,
                    onChange: e => u(e.target.value),
                    placeholder: `Serial / IMEI / tag`
                })]
            }), (0, q.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, q.jsxs)(`label`, {
                    className: `form-label`,
                    children: [`Purchase Cost (`, r, `)`]
                }), (0, q.jsx)(`input`, {
                    className: `form-input`,
                    type: `number`,
                    value: m,
                    onChange: e => h(e.target.value),
                    placeholder: `e.g. 120000`
                })]
            })]
        }), (0, q.jsxs)(`div`, {
            className: `form-row`,
            children: [(0, q.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, q.jsx)(`label`, {
                    className: `form-label`,
                    children: `Purchase Date`
                }), (0, q.jsx)(`input`, {
                    className: `form-input`,
                    type: `date`,
                    value: b,
                    onChange: e => x(e.target.value)
                })]
            }), (0, q.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, q.jsx)(`label`, {
                    className: `form-label`,
                    children: `Warranty Until`
                }), (0, q.jsx)(`input`, {
                    className: `form-input`,
                    type: `date`,
                    value: S,
                    onChange: e => C(e.target.value)
                })]
            })]
        }), (0, q.jsxs)(`div`, {
            className: `form-row`,
            children: [(0, q.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, q.jsx)(`label`, {
                    className: `form-label`,
                    children: `Condition`
                }), (0, q.jsxs)(`select`, {
                    className: `form-input`,
                    value: v,
                    onChange: e => y(e.target.value),
                    children: [(0, q.jsx)(`option`, {
                        value: ``,
                        children: `—`
                    }), Ke.map(e => (0, q.jsx)(`option`, {
                        value: e,
                        children: e
                    }, e))]
                })]
            }), (0, q.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, q.jsx)(`label`, {
                    className: `form-label`,
                    children: `Location`
                }), (0, q.jsx)(`input`, {
                    className: `form-input`,
                    value: T,
                    onChange: e => E(e.target.value),
                    placeholder: `e.g. HQ · Floor 3`
                })]
            })]
        }), (0, q.jsxs)(`div`, {
            className: `modal-footer`,
            children: [(0, q.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: () => t(!1),
                children: `Cancel`
            }), (0, q.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                onClick: D,
                disabled: a.isPending,
                children: `Save Asset`
            })]
        })]
    })
}

function Je({
    open: e,
    onOpenChange: t,
    schemaReady: n = !0
}) {
    let {
        toast: r
    } = f(), i = ve(), [a, o] = (0, w.useState)(``), [s, c] = (0, w.useState)(`📦`);
    (0, w.useEffect)(() => {
        e && (o(``), c(`📦`))
    }, [e]);
    async function l() {
        if (!n) {
            t(!1);
            return
        }
        if (!a.trim()) {
            r({
                variant: `warning`,
                title: `Category name is required`
            });
            return
        }
        try {
            await i.mutateAsync({
                name: a.trim(),
                icon: s
            }), t(!1), r({
                variant: `success`,
                title: `Category created`
            })
        } catch (e) {
            r({
                variant: `error`,
                title: Q(e)
            })
        }
    }
    return (0, q.jsxs)(p, {
        open: e,
        onOpenChange: t,
        title: `Add Category`,
        size: `md`,
        children: [(0, q.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, q.jsxs)(`label`, {
                className: `form-label`,
                children: [`Category Name `, (0, q.jsx)(`span`, {
                    style: {
                        color: `var(--danger)`
                    },
                    children: `*`
                })]
            }), (0, q.jsx)(`input`, {
                className: `form-input`,
                value: a,
                onChange: e => o(e.target.value),
                placeholder: `e.g. Tablet`
            })]
        }), (0, q.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, q.jsx)(`label`, {
                className: `form-label`,
                children: `Icon`
            }), (0, q.jsx)(He, {
                value: s,
                onChange: c
            })]
        }), (0, q.jsxs)(`div`, {
            className: `modal-footer`,
            children: [(0, q.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: () => t(!1),
                children: `Cancel`
            }), (0, q.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                onClick: l,
                disabled: i.isPending,
                children: `Add Category`
            })]
        })]
    })
}

function Ye({
    open: e,
    onOpenChange: t,
    schemaReady: n = !1
}) {
    let {
        toast: r
    } = f(), i = Ce(), a = K(e && n), [o, s] = (0, w.useState)(``), [c, l] = (0, w.useState)(``), [u, d] = (0, w.useState)(``);
    (0, w.useEffect)(() => {
        e && (s(``), l(``), d(``))
    }, [e]);
    async function m() {
        if (!n) {
            t(!1);
            return
        }
        if (!u.trim()) {
            r({
                variant: `warning`,
                title: `Please add a reason`
            });
            return
        }
        if (!o && !c.trim()) {
            r({
                variant: `warning`,
                title: `Choose a category or describe what you need`
            });
            return
        }
        try {
            await i.mutateAsync({
                reason: u.trim(),
                category_uu: o || void 0,
                category_hint: o ? void 0 : c.trim() || void 0
            }), t(!1), r({
                variant: `success`,
                title: `Request raised`
            })
        } catch (e) {
            r({
                variant: `error`,
                title: Q(e)
            })
        }
    }
    let h = a.data ? .results ? ? [];
    return (0, q.jsxs)(p, {
        open: e,
        onOpenChange: t,
        title: `Request an Asset`,
        size: `md`,
        children: [(0, q.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, q.jsx)(`label`, {
                className: `form-label`,
                children: `Category`
            }), (0, q.jsxs)(`select`, {
                className: `form-input`,
                value: o,
                onChange: e => s(e.target.value),
                children: [(0, q.jsx)(`option`, {
                    value: ``,
                    children: h.length ? `Select a category` : `No categories — describe below`
                }), h.map(e => (0, q.jsxs)(`option`, {
                    value: e.uu_id,
                    children: [e.icon || `📦`, `  `, e.name]
                }, e.uu_id))]
            })]
        }), !o && (0, q.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, q.jsx)(`label`, {
                className: `form-label`,
                children: `Or describe what you need`
            }), (0, q.jsx)(`input`, {
                className: `form-input`,
                value: c,
                onChange: e => l(e.target.value),
                placeholder: `e.g. Standing desk`
            })]
        }), (0, q.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, q.jsxs)(`label`, {
                className: `form-label`,
                children: [`Reason `, (0, q.jsx)(`span`, {
                    style: {
                        color: `var(--danger)`
                    },
                    children: `*`
                })]
            }), (0, q.jsx)(`textarea`, {
                className: `form-input`,
                rows: 3,
                value: u,
                onChange: e => d(e.target.value),
                placeholder: `Why do you need this asset?`
            })]
        }), (0, q.jsxs)(`div`, {
            className: `modal-footer`,
            children: [(0, q.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: () => t(!1),
                children: `Cancel`
            }), (0, q.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                onClick: m,
                disabled: i.isPending,
                children: `Submit Request`
            })]
        })]
    })
}

function Xe({
    open: e,
    onOpenChange: t,
    asset: n
}) {
    let {
        toast: r
    } = f(), i = he(), a = G(), o = fe(e), [s, c] = (0, w.useState)(``), [l, u] = (0, w.useState)($());
    (0, w.useEffect)(() => {
        e && (c(``), u($()))
    }, [e, n ? .uu_id]);
    let d = !!n && n.status === `assigned`;
    async function m() {
        if (n) {
            if (!s) {
                r({
                    variant: `warning`,
                    title: `Pick an employee`
                });
                return
            }
            try {
                d && n.assignment_uu ? await a.mutateAsync({
                    assignmentUu: n.assignment_uu,
                    action: `reassign`,
                    employee_uu: s,
                    assigned_date: l
                }) : await i.mutateAsync({
                    asset_uu: n.uu_id,
                    employee_uu: s,
                    assigned_date: l
                }), t(!1), r({
                    variant: `success`,
                    title: `Asset assigned`
                })
            } catch (e) {
                r({
                    variant: `error`,
                    title: Q(e)
                })
            }
        }
    }
    let h = o.data ? .employee_list ? ? [];
    return (0, q.jsxs)(p, {
        open: e,
        onOpenChange: t,
        title: d ? `Edit Assignee` : `Assign Asset`,
        size: `md`,
        children: [n && (0, q.jsxs)(`div`, {
            style: {
                marginBottom: 12,
                padding: `12px 14px`,
                borderRadius: 12,
                background: `var(--surface)`,
                border: `1px solid var(--edge)`
            },
            children: [(0, q.jsx)(`b`, {
                children: n.device_name
            }), ` · `, (0, q.jsx)(`span`, {
                style: {
                    fontSize: 12.5,
                    fontWeight: 600,
                    letterSpacing: `.02em`
                },
                children: n.serial_number
            })]
        }), (0, q.jsxs)(`div`, {
            className: `form-row`,
            children: [(0, q.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, q.jsxs)(`label`, {
                    className: `form-label`,
                    children: [`Employee `, (0, q.jsx)(`span`, {
                        style: {
                            color: `var(--danger)`
                        },
                        children: `*`
                    })]
                }), (0, q.jsxs)(`select`, {
                    className: `form-input`,
                    value: s,
                    onChange: e => c(e.target.value),
                    children: [(0, q.jsx)(`option`, {
                        value: ``,
                        children: o.isLoading ? `Loading…` : `Select employee`
                    }), h.map(e => (0, q.jsxs)(`option`, {
                        value: e.uu,
                        children: [e.name, ` · `, e.employee_number]
                    }, e.uu))]
                })]
            }), (0, q.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, q.jsx)(`label`, {
                    className: `form-label`,
                    children: `Assigned Date`
                }), (0, q.jsx)(`input`, {
                    className: `form-input`,
                    type: `date`,
                    value: l,
                    onChange: e => u(e.target.value)
                })]
            })]
        }), (0, q.jsxs)(`div`, {
            className: `modal-footer`,
            children: [(0, q.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: () => t(!1),
                children: `Cancel`
            }), (0, q.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                onClick: m,
                disabled: i.isPending || a.isPending,
                children: `Save`
            })]
        })]
    })
}

function Ze({
    open: e,
    onOpenChange: t,
    asset: n
}) {
    let {
        toast: r
    } = f(), i = G(), [a, o] = (0, w.useState)($());
    (0, w.useEffect)(() => {
        e && o($())
    }, [e, n ? .uu_id]);
    async function s() {
        if (n ? .assignment_uu) try {
            await i.mutateAsync({
                assignmentUu: n.assignment_uu,
                action: `return`,
                return_date: a
            }), t(!1), r({
                variant: `success`,
                title: `Asset returned to store`
            })
        } catch (e) {
            r({
                variant: `error`,
                title: Q(e)
            })
        }
    }
    return (0, q.jsxs)(p, {
        open: e,
        onOpenChange: t,
        title: `Return / Handover`,
        size: `md`,
        children: [n && (0, q.jsxs)(`div`, {
            style: {
                marginBottom: 12,
                padding: `12px 14px`,
                borderRadius: 12,
                background: `var(--surface)`,
                border: `1px solid var(--edge)`
            },
            children: [(0, q.jsx)(`b`, {
                children: n.device_name
            }), ` · `, (0, q.jsx)(`span`, {
                style: {
                    fontSize: 12.5,
                    fontWeight: 600,
                    letterSpacing: `.02em`
                },
                children: n.serial_number
            }), (0, q.jsxs)(`div`, {
                style: {
                    fontSize: 12,
                    color: `var(--ink-muted)`,
                    marginTop: 4
                },
                children: [`Currently with `, n.employee_name || `—`]
            })]
        }), (0, q.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, q.jsx)(`label`, {
                className: `form-label`,
                children: `Returned Date`
            }), (0, q.jsx)(`input`, {
                className: `form-input`,
                type: `date`,
                value: a,
                onChange: e => o(e.target.value)
            })]
        }), (0, q.jsxs)(`div`, {
            className: `modal-footer`,
            children: [(0, q.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: () => t(!1),
                children: `Cancel`
            }), (0, q.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                onClick: s,
                disabled: i.isPending,
                children: `Confirm Return`
            })]
        })]
    })
}

function Qe({
    open: e,
    onOpenChange: t,
    assignmentUu: n,
    deviceName: r
}) {
    let {
        currencySymbol: i
    } = d(), {
        toast: a
    } = f(), o = G(), [s, c] = (0, w.useState)(``), [l, u] = (0, w.useState)(!1), [m, h] = (0, w.useState)(``);
    (0, w.useEffect)(() => {
        e && (c(``), u(!1), h(``))
    }, [e, n]);
    async function g() {
        if (n) try {
            await o.mutateAsync({
                assignmentUu: n,
                action: `fnf_settle`,
                due_amount: s === `` ? void 0 : s,
                due_cleared: l,
                comments: m || void 0
            }), t(!1), a({
                variant: `success`,
                title: `Dues updated`
            })
        } catch (e) {
            a({
                variant: `error`,
                title: Q(e)
            })
        }
    }
    return (0, q.jsxs)(p, {
        open: e,
        onOpenChange: t,
        title: `Settle Dues`,
        subtitle: r || void 0,
        size: `md`,
        children: [(0, q.jsxs)(`div`, {
            className: `form-row`,
            children: [(0, q.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, q.jsxs)(`label`, {
                    className: `form-label`,
                    children: [`Due Amount (`, i, `)`]
                }), (0, q.jsx)(`input`, {
                    className: `form-input`,
                    type: `number`,
                    value: s,
                    onChange: e => c(e.target.value),
                    placeholder: `e.g. 2500`
                })]
            }), (0, q.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, q.jsx)(`label`, {
                    className: `form-label`,
                    children: `Due Cleared`
                }), (0, q.jsxs)(`select`, {
                    className: `form-input`,
                    value: l ? `1` : `0`,
                    onChange: e => u(e.target.value === `1`),
                    children: [(0, q.jsx)(`option`, {
                        value: `0`,
                        children: `Not cleared`
                    }), (0, q.jsx)(`option`, {
                        value: `1`,
                        children: `Cleared`
                    })]
                })]
            })]
        }), (0, q.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, q.jsx)(`label`, {
                className: `form-label`,
                children: `Comments`
            }), (0, q.jsx)(`input`, {
                className: `form-input`,
                value: m,
                onChange: e => h(e.target.value),
                placeholder: `Any damage or missing accessories?`
            })]
        }), (0, q.jsxs)(`div`, {
            className: `modal-footer`,
            children: [(0, q.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: () => t(!1),
                children: `Cancel`
            }), (0, q.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                onClick: g,
                disabled: o.isPending,
                children: `Save`
            })]
        })]
    })
}

function $e({
    open: e,
    onOpenChange: t,
    assetUu: n
}) {
    let r = de(e ? n : null),
        i = r.data,
        a = J(i ? .header.device_type.name);
    return (0, q.jsxs)(p, {
        open: e,
        onOpenChange: t,
        size: `md`,
        children: [(0, q.jsxs)(`div`, {
            className: `ex2cl-head`,
            children: [(0, q.jsx)(`div`, {
                className: `ex2cl-head-ic`,
                children: `🕘`
            }), (0, q.jsxs)(`div`, {
                className: `ex2cl-head-tx`,
                children: [(0, q.jsx)(`div`, {
                    className: `ex2cl-head-t`,
                    children: `Asset History`
                }), (0, q.jsx)(`div`, {
                    className: `ex2cl-head-s`,
                    children: `Full custody chain for this asset`
                })]
            }), (0, q.jsx)(`button`, {
                type: `button`,
                className: `ex2cl-x`,
                "aria-label": `Close`,
                onClick: () => t(!1),
                children: `✕`
            })]
        }), r.isLoading && (0, q.jsx)(`div`, {
            style: {
                padding: 20,
                color: `var(--ink-muted)`
            },
            children: `Loading…`
        }), i && (0, q.jsxs)(q.Fragment, {
            children: [(0, q.jsxs)(`div`, {
                className: `ex2cl-grid`,
                style: {
                    marginBottom: 18
                },
                children: [(0, q.jsxs)(`div`, {
                    className: `ex2cl-field`,
                    children: [(0, q.jsx)(`label`, {
                        children: `Device Name`
                    }), (0, q.jsx)(`div`, {
                        style: {
                            fontWeight: 700,
                            fontSize: 14
                        },
                        children: i.header.device_name
                    })]
                }), (0, q.jsxs)(`div`, {
                    className: `ex2cl-field`,
                    children: [(0, q.jsx)(`label`, {
                        children: `Category`
                    }), (0, q.jsxs)(`div`, {
                        style: {
                            fontWeight: 700,
                            fontSize: 14
                        },
                        children: [a.icon, ` `, i.header.device_type.name || `—`]
                    })]
                }), (0, q.jsxs)(`div`, {
                    className: `ex2cl-field`,
                    children: [(0, q.jsx)(`label`, {
                        children: `Serial Number`
                    }), (0, q.jsx)(`div`, {
                        style: {
                            fontWeight: 700,
                            fontSize: 13,
                            letterSpacing: `.02em`,
                            wordBreak: `break-all`
                        },
                        children: i.header.serial_number
                    })]
                }), (0, q.jsxs)(`div`, {
                    className: `ex2cl-field`,
                    children: [(0, q.jsx)(`label`, {
                        children: `Custody Records`
                    }), (0, q.jsx)(`div`, {
                        style: {
                            fontWeight: 700,
                            fontSize: 14
                        },
                        children: i.records.length
                    })]
                })]
            }), (0, q.jsx)(`div`, {
                style: {
                    fontSize: 10.5,
                    fontWeight: 800,
                    color: `var(--ink-muted)`,
                    textTransform: `uppercase`,
                    letterSpacing: `.05em`,
                    marginBottom: 2
                },
                children: `Custody timeline`
            }), (0, q.jsx)(Ge, {
                records: i.records
            }), (0, q.jsxs)(`div`, {
                className: `ex2cl-foot`,
                children: [(0, q.jsxs)(`span`, {
                    style: {
                        fontSize: 12,
                        color: `var(--ink-muted)`,
                        fontWeight: 600
                    },
                    children: [i.records.length, ` custody record`, i.records.length === 1 ? `` : `s`]
                }), (0, q.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp`,
                    onClick: () => t(!1),
                    children: `Close`
                })]
            })]
        })]
    })
}

function et({
    open: e,
    onOpenChange: t,
    assetUu: n,
    isAdmin: r,
    schemaReady: i = !1,
    onAssign: a,
    onReturn: o,
    onFnf: s,
    onHistory: c
}) {
    let {
        rupees: l,
        fmtDate: u
    } = Y(), d = se(e ? n : null), {
        toast: m
    } = f(), h = me(), g = be(), _ = xe(), v = d.data, y = J(v ? .device_type.name);
    async function b() {
        if (v) try {
            await h.mutateAsync(v.uu_id), t(!1), m({
                variant: `success`,
                title: `Asset "${v.device_name}" deleted`
            })
        } catch (e) {
            m({
                variant: `error`,
                title: Q(e)
            })
        }
    }
    async function x() {
        if (v) try {
            await g.mutateAsync(v.uu_id), t(!1), m({
                variant: `success`,
                title: `Asset retired`
            })
        } catch (e) {
            m({
                variant: `error`,
                title: Q(e)
            })
        }
    }
    async function S() {
        if (v) try {
            await _.mutateAsync(v.uu_id), t(!1), m({
                variant: `success`,
                title: `Asset flagged for repair`
            })
        } catch (e) {
            m({
                variant: `error`,
                title: Q(e)
            })
        }
    }
    return (0, q.jsxs)(p, {
        open: e,
        onOpenChange: t,
        size: `md`,
        children: [d.isLoading && (0, q.jsx)(`div`, {
            style: {
                padding: 20,
                color: `var(--ink-muted)`
            },
            children: `Loading…`
        }), v && (0, q.jsxs)(q.Fragment, {
            children: [(0, q.jsxs)(`div`, {
                className: `ex2cl-head`,
                children: [(0, q.jsx)(`div`, {
                    className: `ex2cl-head-ic`,
                    children: y.icon
                }), (0, q.jsxs)(`div`, {
                    className: `ex2cl-head-tx`,
                    children: [(0, q.jsx)(`div`, {
                        className: `ex2cl-head-t`,
                        children: v.device_name
                    }), (0, q.jsx)(`div`, {
                        className: `ex2cl-head-s`,
                        children: v.device_type.name || `—`
                    })]
                }), (0, q.jsx)(`button`, {
                    type: `button`,
                    className: `ex2cl-x`,
                    "aria-label": `Close`,
                    onClick: () => t(!1),
                    children: `✕`
                })]
            }), (0, q.jsxs)(`div`, {
                className: `ex2cl-grid`,
                style: {
                    marginBottom: 16
                },
                children: [(0, q.jsxs)(`div`, {
                    className: `ex2cl-field`,
                    children: [(0, q.jsx)(`label`, {
                        children: `Serial Number`
                    }), (0, q.jsx)(`div`, {
                        style: {
                            fontWeight: 700,
                            fontSize: 13,
                            letterSpacing: `.02em`,
                            wordBreak: `break-all`
                        },
                        children: v.serial_number
                    })]
                }), (0, q.jsxs)(`div`, {
                    className: `ex2cl-field`,
                    children: [(0, q.jsx)(`label`, {
                        children: `Status`
                    }), (0, q.jsx)(`div`, {
                        children: (0, q.jsx)(Ie, {
                            status: v.status
                        })
                    })]
                }), (0, q.jsxs)(`div`, {
                    className: `ex2cl-field`,
                    children: [(0, q.jsx)(`label`, {
                        children: `Assigned To`
                    }), (0, q.jsx)(`div`, {
                        style: {
                            fontWeight: 600
                        },
                        children: v.employee_name ? `${v.employee_name} · ${v.employee_id}` : `—`
                    })]
                }), (0, q.jsxs)(`div`, {
                    className: `ex2cl-field`,
                    children: [(0, q.jsx)(`label`, {
                        children: `Purchase Cost`
                    }), (0, q.jsx)(`div`, {
                        style: {
                            fontWeight: 600
                        },
                        children: l(v.asset_value)
                    })]
                }), v.assigned_date && (0, q.jsxs)(`div`, {
                    className: `ex2cl-field`,
                    children: [(0, q.jsx)(`label`, {
                        children: `Assigned Date`
                    }), (0, q.jsx)(`div`, {
                        children: u(v.assigned_date)
                    })]
                }), v.category ? .name && (0, q.jsxs)(`div`, {
                    className: `ex2cl-field`,
                    children: [(0, q.jsx)(`label`, {
                        children: `Category`
                    }), (0, q.jsxs)(`div`, {
                        style: {
                            fontWeight: 600
                        },
                        children: [v.category.icon || `📦`, ` `, v.category.name]
                    })]
                }), v.condition && (0, q.jsxs)(`div`, {
                    className: `ex2cl-field`,
                    children: [(0, q.jsx)(`label`, {
                        children: `Condition`
                    }), (0, q.jsx)(`div`, {
                        children: (0, q.jsx)(Be, {
                            condition: v.condition
                        })
                    })]
                }), v.location && (0, q.jsxs)(`div`, {
                    className: `ex2cl-field`,
                    children: [(0, q.jsx)(`label`, {
                        children: `Location`
                    }), (0, q.jsx)(`div`, {
                        style: {
                            fontWeight: 600
                        },
                        children: v.location
                    })]
                }), v.purchase_date && (0, q.jsxs)(`div`, {
                    className: `ex2cl-field`,
                    children: [(0, q.jsx)(`label`, {
                        children: `Purchase Date`
                    }), (0, q.jsx)(`div`, {
                        children: u(v.purchase_date)
                    })]
                }), v.warranty_until && (0, q.jsxs)(`div`, {
                    className: `ex2cl-field`,
                    children: [(0, q.jsx)(`label`, {
                        children: `Warranty Until`
                    }), (0, q.jsx)(`div`, {
                        children: u(v.warranty_until)
                    })]
                })]
            }), (0, q.jsx)(`div`, {
                style: {
                    fontSize: 10.5,
                    fontWeight: 800,
                    color: `var(--ink-muted)`,
                    textTransform: `uppercase`,
                    letterSpacing: `.05em`,
                    marginBottom: 2
                },
                children: `Recent custody`
            }), (0, q.jsx)(Ge, {
                records: v.history.slice(0, 3)
            }), (0, q.jsxs)(`div`, {
                className: `ex2cl-foot`,
                children: [(0, q.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    onClick: () => {
                        t(!1), c ? .(v.uu_id)
                    },
                    children: `Full history`
                }), r && (0, q.jsxs)(`span`, {
                    style: {
                        display: `flex`,
                        gap: 8,
                        marginLeft: `auto`,
                        flexWrap: `wrap`
                    },
                    children: [v.status === `available` && (0, q.jsxs)(q.Fragment, {
                        children: [(0, q.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bsm`,
                            onClick: b,
                            disabled: h.isPending,
                            children: `Delete`
                        }), i && (0, q.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bsm`,
                            onClick: S,
                            disabled: _.isPending,
                            children: `Report issue`
                        }), i && (0, q.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bsm`,
                            onClick: x,
                            disabled: g.isPending,
                            children: `Retire`
                        })]
                    }), i && v.status === `in_repair` && (0, q.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: x,
                        disabled: g.isPending,
                        children: `Retire`
                    }), v.status === `assigned` && v.assignment_uu && (0, q.jsxs)(q.Fragment, {
                        children: [(0, q.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bsm`,
                            onClick: () => {
                                t(!1), s ? .(v.assignment_uu, v.device_name)
                            },
                            children: `Settle dues`
                        }), (0, q.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bsm`,
                            onClick: () => {
                                t(!1), o ? .(v)
                            },
                            children: `Return`
                        })]
                    }), (v.status === `assigned` || v.status === `available`) && (0, q.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        onClick: () => {
                            t(!1), a ? .(v)
                        },
                        children: v.status === `assigned` ? `Reassign` : `Assign`
                    })]
                })]
            })]
        })]
    })
}
var tt = {
    queued: `Queued — waiting to start…`,
    processing: `Processing rows…`,
    done: `Import complete`,
    error: `Import failed`
};

function nt({
    open: e,
    onOpenChange: t,
    schemaReady: n = !1
}) {
    let {
        toast: r
    } = f(), a = i(), o = ge(), [s, c] = (0, w.useState)(`assets`), [l, u] = (0, w.useState)(null), d = (0, w.useRef)(null), m = De(n ? l : null), h = _e(s, e && !l);
    (0, w.useEffect)(() => {
        e && u(null)
    }, [e]), (0, w.useEffect)(() => {
        m.data ? .status === `done` && a.invalidateQueries({
            queryKey: [`assets`]
        })
    }, [m.data ? .status, a]);
    async function g(e) {
        try {
            let i = (await o.mutateAsync({
                kind: s,
                file: e
            })) ? .data ? .job_id;
            n && i ? (u(i), r({
                variant: `success`,
                title: `Import queued — tracking progress`
            })) : (t(!1), r({
                variant: `success`,
                title: `Import queued successfully`
            }))
        } catch (e) {
            r({
                variant: `error`,
                title: Q(e)
            })
        }
    }
    let _ = h.data ? .required_columns ? ? [],
        v = h.data ? .optional_columns ? ? [],
        y = m.data;
    return (0, q.jsx)(p, {
        open: e,
        onOpenChange: t,
        title: `Import Assets`,
        size: `md`,
        children: l && y ? (0, q.jsxs)(`div`, {
            style: {
                padding: `8px 2px`
            },
            children: [(0, q.jsx)(`div`, {
                style: {
                    fontSize: 30,
                    textAlign: `center`
                },
                children: y.status === `done` ? `✅` : y.status === `error` ? `⚠️` : `⏳`
            }), (0, q.jsx)(`div`, {
                style: {
                    fontWeight: 700,
                    textAlign: `center`,
                    marginTop: 6
                },
                children: tt[y.status] || y.status
            }), y.total_rows != null && (0, q.jsxs)(`div`, {
                style: {
                    fontSize: 12,
                    color: `var(--ink-muted)`,
                    textAlign: `center`,
                    marginTop: 4
                },
                children: [y.processed_rows ? ? 0, ` / `, y.total_rows, ` rows`]
            }), y.status === `error` && !!y.errors ? .length && (0, q.jsx)(`div`, {
                style: {
                    fontSize: 12,
                    color: `var(--danger)`,
                    marginTop: 8
                },
                children: y.errors[0]
            }), (0, q.jsx)(`div`, {
                className: `modal-footer`,
                children: (0, q.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp`,
                    onClick: () => t(!1),
                    children: y.status === `done` || y.status === `error` ? `Close` : `Run in background`
                })
            })]
        }) : (0, q.jsxs)(q.Fragment, {
            children: [(0, q.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, q.jsx)(`label`, {
                    className: `form-label`,
                    children: `What are you importing?`
                }), (0, q.jsxs)(`select`, {
                    className: `form-input`,
                    value: s,
                    onChange: e => c(e.target.value),
                    children: [(0, q.jsx)(`option`, {
                        value: `assets`,
                        children: `Assets (register)`
                    }), (0, q.jsx)(`option`, {
                        value: `assignments`,
                        children: `Assignments`
                    })]
                })]
            }), (0, q.jsxs)(`div`, {
                style: {
                    border: `1.5px dashed rgba(91,91,255,.45)`,
                    borderRadius: 14,
                    padding: 28,
                    textAlign: `center`,
                    background: `rgba(91,91,255,.05)`,
                    cursor: `pointer`
                },
                onClick: () => d.current ? .click(),
                role: `button`,
                tabIndex: 0,
                onKeyDown: e => {
                    e.key === `Enter` && d.current ? .click()
                },
                children: [(0, q.jsx)(`div`, {
                    style: {
                        fontSize: 30
                    },
                    children: `⬆`
                }), (0, q.jsx)(`div`, {
                    style: {
                        fontWeight: 700,
                        marginTop: 6
                    },
                    children: o.isPending ? `Uploading…` : `Click to choose an .xlsx file`
                }), h.isPending ? (0, q.jsx)(`div`, {
                    style: {
                        fontSize: 12,
                        color: `var(--ink-muted)`,
                        marginTop: 4
                    },
                    children: `Loading columns…`
                }) : h.isError ? (0, q.jsx)(`div`, {
                    style: {
                        fontSize: 12,
                        color: `var(--danger)`,
                        marginTop: 4
                    },
                    children: `Couldn't load the template columns — you can still upload a sheet.`
                }) : (0, q.jsxs)(q.Fragment, {
                    children: [(0, q.jsxs)(`div`, {
                        style: {
                            fontSize: 12,
                            color: `var(--ink-muted)`,
                            marginTop: 4
                        },
                        children: [`Required columns: `, _.join(`, `)]
                    }), !!v.length && (0, q.jsxs)(`div`, {
                        style: {
                            fontSize: 12,
                            color: `var(--ink-muted)`,
                            marginTop: 2
                        },
                        children: [`Optional: `, v.join(`, `)]
                    })]
                })]
            }), (0, q.jsx)(`input`, {
                ref: d,
                type: `file`,
                accept: `.xls,.xlsx`,
                style: {
                    display: `none`
                },
                onChange: e => {
                    let t = e.target.files ? .[0];
                    t && g(t), e.target.value = ``
                }
            }), (0, q.jsxs)(`div`, {
                className: `modal-footer`,
                children: [h.isError ? (0, q.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs`,
                    style: {
                        marginRight: `auto`
                    },
                    onClick: () => h.refetch(),
                    children: `↻ Retry template`
                }) : (0, q.jsx)(`a`, {
                    className: `btn bs`,
                    href: h.data ? .file_url || void 0,
                    download: h.data ? .file_name,
                    "aria-disabled": !h.data ? .file_url,
                    style: {
                        marginRight: `auto`,
                        pointerEvents: h.data ? .file_url ? void 0 : `none`,
                        opacity: h.data ? .file_url ? void 0 : .5
                    },
                    children: `⬇ Download template`
                }), (0, q.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs`,
                    onClick: () => t(!1),
                    children: `Cancel`
                })]
            })]
        })
    })
}
var rt = e(r(), 1);

function it({
    rows: e,
    cols: t,
    rowKey: n,
    onRowClick: r,
    emptyText: i = `No assets`,
    controlsRef: a,
    server: o
}) {
    let [s, c] = (0, w.useState)(null), [l, u] = (0, w.useState)(`asc`), [d, f] = (0, w.useState)({}), p = e => e.filterKey ? ? e.key, m = e => o ? new Set(o.values[p(e)] ? ? []) : d[e.key] ? ? new Set;

    function h(e, t) {
        o ? o.onChange(p(e), [...t]) : f(n => ({ ...n,
            [e.key]: t
        }))
    }
    let [g, _] = (0, w.useState)(null), [v, y] = (0, w.useState)(new Set), [b, x] = (0, w.useState)(null), S = (0, w.useRef)(new Set), C = (0, w.useMemo)(() => Object.fromEntries(t.map(e => [e.key, e])), [t]), T = (0, w.useMemo)(() => t.filter(e => !v.has(e.key)), [t, v]), E = (0, w.useMemo)(() => t.filter(e => e.funnel), [t]), D = (0, w.useMemo)(() => t.filter(e => e.toggle !== !1), [t]);

    function ee(e) {
        e.sortable !== !1 && (s === e.key ? u(e => e === `asc` ? `desc` : `asc`) : (c(e.key), u(`asc`)))
    }

    function O(e, t) {
        e.stopPropagation();
        let n = e.currentTarget.getBoundingClientRect();
        S.current = new Set(C[t] ? m(C[t]) : []), _({
            key: t,
            x: Math.max(12, Math.min(n.left, window.innerWidth - 292)),
            y: n.bottom + 4
        })
    }
    let k = (0, w.useMemo)(() => {
            let t = g ? C[g.key] : void 0;
            if (!t) return [];
            let n = o ? .options[p(t)];
            return n ? .length ? n : [...new Set(e.map(e => t.val(e)).filter(Boolean))].sort().map(e => ({
                value: e,
                label: e
            }))
        }, [g, e, C, o ? .options]),
        A = (0, w.useMemo)(() => {
            let n = e,
                r = o ? t.filter(e => o.pageOnly ? .includes(p(e))).map(e => [e.key, m(e)]) : Object.entries(d);
            for (let [e, t] of r) {
                let r = C[e];
                r && t.size && (n = n.filter(e => t.has(r.val(e))))
            }
            let i = s ? C[s] : void 0;
            if (i) {
                let e = l === `asc` ? 1 : -1;
                n = [...n].sort((t, n) => i.val(t).localeCompare(i.val(n), void 0, {
                    numeric: !0
                }) * e)
            }
            return n
        }, [e, d, o, s, l, C, t]),
        j = e => s === e ? l === `asc` ? `▲` : `▼` : `⇅`;

    function M(e, t) {
        e.stopPropagation();
        let n = e.currentTarget.getBoundingClientRect(),
            r = t === `cols` ? n.left - 180 : n.left;
        x({
            kind: t,
            x: Math.max(12, Math.min(r, window.innerWidth - 272)),
            y: n.bottom + 6
        })
    }
    return (0, w.useImperativeHandle)(a, () => ({
        openFilterMenu: e => M(e, `filter`),
        openColPicker: e => M(e, `cols`)
    }), []), (0, q.jsxs)(q.Fragment, {
        children: [!!o ? .pageOnly ? .length && (0, q.jsx)(`div`, {
            role: `status`,
            style: {
                fontSize: 12,
                color: `var(--ink-muted)`,
                marginBottom: 6
            },
            children: `Filters apply to this page only.`
        }), (0, q.jsx)(`div`, {
            className: `p2-tbl`,
            children: (0, q.jsxs)(`table`, {
                className: `tbl-std`,
                style: {
                    width: `100%`,
                    borderCollapse: `collapse`,
                    fontSize: 13
                },
                children: [(0, q.jsx)(`thead`, {
                    children: (0, q.jsx)(`tr`, {
                        children: T.map(e => (0, q.jsx)(`th`, {
                            className: `std-sort${s===e.key||m(e).size>0?` on`:``}`,
                            children: (0, q.jsxs)(`span`, {
                                className: `std-th-inner`,
                                children: [(0, q.jsxs)(`span`, {
                                    className: `std-th-lbl`,
                                    onClick: () => ee(e),
                                    style: e.sortable === !1 ? {
                                        cursor: `default`
                                    } : void 0,
                                    children: [e.label, e.sortable !== !1 && (0, q.jsx)(`span`, {
                                        className: `std-sind`,
                                        children: j(e.key)
                                    })]
                                }), e.funnel && (0, q.jsx)(`button`, {
                                    type: `button`,
                                    className: `std-funnel${m(e).size>0?` on`:``}`,
                                    title: `Filter ${e.label}`,
                                    "aria-label": `Filter ${e.label}`,
                                    onClick: t => O(t, e.key),
                                    children: `▾`
                                })]
                            })
                        }, e.key))
                    })
                }), (0, q.jsxs)(`tbody`, {
                    children: [A.map(e => (0, q.jsx)(`tr`, {
                        onClick: r ? () => r(e) : void 0,
                        style: r ? {
                            cursor: `pointer`
                        } : void 0,
                        children: T.map(t => (0, q.jsx)(`td`, {
                            style: {
                                padding: `10px 12px`,
                                ...t.tdStyle
                            },
                            children: t.cell(e)
                        }, t.key))
                    }, n(e))), !A.length && (0, q.jsx)(`tr`, {
                        children: (0, q.jsx)(`td`, {
                            colSpan: T.length,
                            style: {
                                textAlign: `center`,
                                color: `var(--ink-subtle)`,
                                padding: 14
                            },
                            children: i
                        })
                    })]
                })]
            })
        }), b ? .kind === `filter` && (0, rt.createPortal)((0, q.jsxs)(q.Fragment, {
            children: [(0, q.jsx)(`div`, {
                style: {
                    position: `fixed`,
                    inset: 0,
                    zIndex: 9999
                },
                onClick: () => x(null)
            }), (0, q.jsxs)(`div`, {
                className: `std-funpop`,
                style: {
                    left: b.x,
                    top: b.y,
                    minWidth: 200
                },
                children: [(0, q.jsx)(`div`, {
                    className: `a2sv-hd`,
                    children: `Filter by`
                }), E.map(e => (0, q.jsxs)(`button`, {
                    type: `button`,
                    className: `a2sv-opt`,
                    onClick: t => {
                        x(null), O(t, e.key)
                    },
                    children: [(0, q.jsx)(`span`, {
                        className: `a2sv-tx`,
                        children: (0, q.jsx)(`b`, {
                            children: e.label
                        })
                    }), (0, q.jsx)(`span`, {
                        style: {
                            color: `var(--ink-subtle)`
                        },
                        children: `▾`
                    })]
                }, e.key)), !E.length && (0, q.jsx)(`div`, {
                    className: `std-funpop-item`,
                    style: {
                        color: `var(--ink-muted)`
                    },
                    children: `Nothing to filter`
                })]
            })]
        }), document.body), b ? .kind === `cols` && (0, rt.createPortal)((0, q.jsxs)(q.Fragment, {
            children: [(0, q.jsx)(`div`, {
                style: {
                    position: `fixed`,
                    inset: 0,
                    zIndex: 9999
                },
                onClick: () => x(null)
            }), (0, q.jsxs)(`div`, {
                className: `std-funpop`,
                style: {
                    left: b.x,
                    top: b.y
                },
                children: [D.map(e => (0, q.jsxs)(`label`, {
                    className: `std-funpop-item`,
                    children: [(0, q.jsx)(`input`, {
                        type: `checkbox`,
                        checked: !v.has(e.key),
                        onChange: t => y(n => {
                            let r = new Set(n);
                            return t.target.checked ? r.delete(e.key) : r.add(e.key), r
                        })
                    }), e.label]
                }, e.key)), (0, q.jsxs)(`div`, {
                    className: `std-funpop-foot`,
                    children: [(0, q.jsx)(`span`, {
                        style: {
                            fontSize: 11,
                            color: `var(--ink-muted)`
                        },
                        children: `Columns`
                    }), (0, q.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bxs`,
                        onClick: () => x(null),
                        children: `Done`
                    })]
                })]
            })]
        }), document.body), g && (0, rt.createPortal)((0, q.jsxs)(q.Fragment, {
            children: [(0, q.jsx)(`div`, {
                style: {
                    position: `fixed`,
                    inset: 0,
                    zIndex: 9999
                },
                onClick: () => _(null)
            }), (0, q.jsxs)(`div`, {
                className: `std-funpop`,
                style: {
                    left: g.x,
                    top: g.y
                },
                children: [k.map(e => (0, q.jsxs)(`label`, {
                    className: `std-funpop-item`,
                    children: [(0, q.jsx)(`input`, {
                        type: `checkbox`,
                        defaultChecked: S.current.has(e.value),
                        onChange: t => {
                            t.target.checked ? S.current.add(e.value) : S.current.delete(e.value)
                        }
                    }), e.label]
                }, e.value)), !k.length && (0, q.jsx)(`div`, {
                    className: `std-funpop-item`,
                    style: {
                        color: `var(--ink-muted)`
                    },
                    children: `No values`
                }), (0, q.jsxs)(`div`, {
                    className: `std-funpop-foot`,
                    children: [(0, q.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: () => {
                            h(C[g.key], new Set), _(null)
                        },
                        children: `Clear`
                    }), (0, q.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        onClick: () => {
                            h(C[g.key], new Set(S.current)), _(null)
                        },
                        children: `Apply`
                    })]
                })]
            })]
        }), document.body)]
    })
}

function at({
    page: e,
    numPages: t,
    count: n,
    shown: r,
    onPage: i
}) {
    return n <= 0 ? null : (0, q.jsx)(`div`, {
        className: `pgr-wrap`,
        children: (0, q.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 10,
                marginTop: 12
            },
            children: [(0, q.jsxs)(`span`, {
                className: `pgr-info`,
                children: [`Showing `, (0, q.jsx)(`b`, {
                    children: r
                }), ` of `, (0, q.jsx)(`b`, {
                    children: n
                })]
            }), (0, q.jsxs)(`span`, {
                style: {
                    marginLeft: `auto`,
                    display: `inline-flex`,
                    gap: 6,
                    alignItems: `center`
                },
                children: [(0, q.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm pgr-btn`,
                    disabled: e <= 1,
                    onClick: () => i(e - 1),
                    children: `‹ Prev`
                }), (0, q.jsxs)(`span`, {
                    style: {
                        fontSize: 12,
                        fontWeight: 700,
                        color: `var(--ink-muted)`
                    },
                    children: [e, ` / `, t]
                }), (0, q.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm pgr-btn`,
                    disabled: e >= t,
                    onClick: () => i(e + 1),
                    children: `Next ›`
                })]
            })]
        })
    })
}

function ot(e) {
    return e && typeof e == `object` && `message` in e ? String(e.message) : `Something went wrong`
}

function st({
    enabled: e = !0,
    onReviewRequests: t
}) {
    let n = Oe(e).data ? .highlights ? .join(` `) ? ? `Reviewing your asset fleet…`;
    return (0, q.jsxs)(`div`, {
        className: `p2-ai`,
        style: {
            marginBottom: 14
        },
        children: [(0, q.jsx)(`div`, {
            className: `p2-ai-icon`,
            children: `✨`
        }), (0, q.jsxs)(`div`, {
            className: `p2-ai-body`,
            children: [(0, q.jsx)(`div`, {
                className: `p2-ai-label`,
                children: `Kai · Asset Assistant`
            }), (0, q.jsx)(`div`, {
                className: `p2-ai-text`,
                children: n
            })]
        }), t && (0, q.jsx)(`div`, {
            className: `p2-ai-chips`,
            children: (0, q.jsx)(`button`, {
                type: `button`,
                className: `p2-ai-chip`,
                onClick: t,
                children: `Review requests`
            })
        })]
    })
}

function ct({
    requests: e,
    loading: t,
    canAct: n = !1,
    canIssue: r = !1,
    page: i,
    numPages: a,
    count: o,
    onPage: s,
    server: c
}) {
    let {
        toast: l
    } = f(), u = we();
    async function d(e, t) {
        try {
            await u.mutateAsync({
                requestUu: e,
                action: t
            }), l({
                variant: `success`,
                title: `Request ${t}${t.endsWith(`e`)?`d`:`ed`}`
            })
        } catch (e) {
            l({
                variant: `error`,
                title: ot(e)
            })
        }
    }
    let p = [{
        key: `req`,
        label: `Requester`,
        val: e => e.employee_name || ``,
        cell: e => (0, q.jsxs)(`span`, {
            style: {
                display: `inline-flex`,
                alignItems: `center`,
                gap: 9
            },
            children: [(0, q.jsx)(Pe, {
                name: e.employee_name
            }), (0, q.jsxs)(`span`, {
                children: [(0, q.jsx)(`span`, {
                    style: {
                        fontWeight: 600
                    },
                    children: e.employee_name || `—`
                }), (0, q.jsx)(`span`, {
                    style: {
                        display: `block`,
                        fontSize: 11,
                        color: `var(--ink-muted)`
                    },
                    children: e.employee_id
                })]
            })]
        })
    }, {
        key: `cat`,
        label: `Category`,
        funnel: !0,
        filterKey: `category`,
        val: e => e.category ? .name || `Uncategorised`,
        cell: e => e.category ? (0, q.jsx)(X, {
            name: e.category.name,
            icon: e.category.icon,
            color: e.category.color
        }) : (0, q.jsx)(`span`, {
            children: e.category_hint || `—`
        })
    }, {
        key: `reason`,
        label: `Reason`,
        sortable: !1,
        val: e => e.reason || ``,
        cell: e => (0, q.jsx)(`span`, {
            style: {
                color: `var(--ink-muted)`
            },
            children: e.reason || `—`
        })
    }, {
        key: `raised`,
        label: `Raised`,
        val: e => e.created_on || ``,
        cell: e => (0, q.jsx)(`span`, {
            style: {
                color: `var(--ink-muted)`
            },
            children: (e.created_on || ``).slice(0, 10) || `—`
        })
    }, {
        key: `status`,
        label: `Status`,
        funnel: !0,
        filterKey: `status`,
        val: e => e.status,
        cell: e => (0, q.jsx)(Re, {
            status: e.status
        })
    }];
    return (n || r) && p.push({
        key: `act`,
        label: `Action`,
        sortable: !1,
        val: () => ``,
        tdStyle: {
            whiteSpace: `nowrap`
        },
        cell: e => e.status === `requested` && n ? (0, q.jsxs)(q.Fragment, {
            children: [(0, q.jsx)(`button`, {
                type: `button`,
                className: `btn bp bxs`,
                onClick: () => d(e.uu_id, `approve`),
                children: `Approve`
            }), ` `, (0, q.jsx)(`button`, {
                type: `button`,
                className: `btn bs bxs`,
                onClick: () => d(e.uu_id, `reject`),
                children: `Reject`
            })]
        }) : e.status === `approved` && r ? (0, q.jsx)(`button`, {
            type: `button`,
            className: `btn bp bxs`,
            onClick: () => d(e.uu_id, `issue`),
            children: `Issue asset`
        }) : (0, q.jsx)(`span`, {
            style: {
                color: `var(--ink-subtle)`
            },
            children: `—`
        })
    }), (0, q.jsxs)(q.Fragment, {
        children: [(0, q.jsx)(it, {
            rows: e,
            cols: p,
            rowKey: e => e.uu_id,
            emptyText: t ? `Loading…` : `No requests`,
            server: c
        }), s && i != null && a != null && (0, q.jsx)(at, {
            page: i,
            numPages: a,
            count: o ? ? e.length,
            shown: e.length,
            onPage: s
        })]
    })
}
var lt = {
    category: [],
    status: [],
    condition: [],
    location: []
};

function ut() {
    let {
        rupees: e,
        fmtDate: t
    } = Y(), [n, r] = (0, w.useState)(`hub`), [i, a] = (0, w.useState)({}), [o, s] = (0, w.useState)(1), [c, l] = (0, w.useState)(``), [u, d] = (0, w.useState)(lt), f = u.status, [p, m] = (0, w.useState)(``), h = (0, w.useRef)(null), g = U(), _ = g.data ? .schema_ready ? ? !1, v = oe({
        page: o,
        pageSize: 12,
        q: c,
        type: p || void 0,
        status: u.status.length ? u.status : void 0,
        category: u.category.length ? u.category : void 0,
        condition: u.condition.length ? u.condition : void 0,
        location: u.location.length ? u.location : void 0
    }), y = H(`register`, n === `reg`), b = {
        values: u,
        options: {
            category: y.data ? .categories,
            status: y.data ? .statuses,
            condition: y.data ? .conditions,
            location: y.data ? .locations
        },
        onChange: (e, t) => {
            d(n => ({ ...n,
                [e]: t
            })), s(1)
        },
        pageOnly: Z(v.data ? .filters_applied, u, !!v.data)
    }, x = ce({
        page: 1,
        pageSize: 6
    }), [T, E] = (0, w.useState)(1), [D, ee] = (0, w.useState)({
        category: [],
        status: []
    }), O = Se({
        page: T,
        category: D.category.length ? D.category : void 0,
        status: D.status.length ? D.status : void 0
    }, _ && n === `req`), k = H(`requests`, _ && n === `req`), A = {
        values: D,
        options: {
            category: k.data ? .categories,
            status: k.data ? .statuses
        },
        onChange: (e, t) => {
            ee(n => ({ ...n,
                [e]: t
            })), E(1)
        },
        pageOnly: Z(O.data ? .filters_applied, D, !!O.data)
    }, j = K(_ && n === `cat`), M = ye(), N = g.data ? .kpis, P = g.data ? .by_type ? ? [], F = N ? .total_assets ? ? 0, I = O.data ? .results.filter(e => e.status === `requested` || e.status === `approved`).length ? ? 0, te = !!g.data && F === 0 && !c && !p && Object.values(u).every(e => !e.length), L = C(`assets`);

    function R(e) {
        d({ ...lt,
            status: e ? [e] : []
        }), m(``), l(``), s(1), r(`reg`)
    }

    function z(e) {
        m(e), d(lt), l(``), s(1), r(`reg`)
    }
    let B = e => a(t => ({ ...t,
        ...e
    }));
    return (0, q.jsxs)(`div`, {
        className: `role-panel`,
        id: `ass-admin`,
        style: {
            display: `flex`,
            flexDirection: `column`,
            height: `100%`
        },
        children: [(0, q.jsxs)(`div`, {
            className: `p2-hdr`,
            children: [(0, q.jsxs)(`div`, {
                className: `p2-hdr-top`,
                children: [(0, q.jsxs)(`div`, {
                    className: `p2-title`,
                    children: [(0, q.jsx)(`h2`, {
                        children: `Asset Management`
                    }), (0, q.jsx)(`div`, {
                        style: {
                            marginLeft: 14
                        },
                        children: (0, q.jsx)(`p`, {
                            children: `Track, assign & retire every company asset`
                        })
                    })]
                }), (0, q.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 8,
                        alignItems: `center`,
                        flexWrap: `wrap`
                    },
                    children: [(0, q.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: () => B({
                            import: !0
                        }),
                        children: `⬆ Import`
                    }), (0, q.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: () => ke(`register`),
                        children: `⬇ Export`
                    }), (0, q.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        onClick: () => B({
                            add: !0
                        }),
                        children: `＋ Add Asset`
                    })]
                })]
            }), (0, q.jsxs)(`div`, {
                className: `p2-subtabs`,
                children: [(0, q.jsx)(`button`, {
                    type: `button`,
                    className: `p2-stab${n===`hub`?` active`:``}`,
                    onClick: () => r(`hub`),
                    children: `✦ Hub`
                }), (0, q.jsxs)(`button`, {
                    type: `button`,
                    className: `p2-stab${n===`reg`?` active`:``}`,
                    onClick: () => r(`reg`),
                    children: [`Asset Register `, (0, q.jsx)(`span`, {
                        className: `p2-stab-n`,
                        children: F
                    })]
                }), _ && (0, q.jsxs)(`button`, {
                    type: `button`,
                    className: `p2-stab${n===`req`?` active`:``}`,
                    onClick: () => r(`req`),
                    children: [`Requests`, I ? (0, q.jsx)(`span`, {
                        className: `p2-stab-n`,
                        children: I
                    }) : null]
                }), (0, q.jsx)(`button`, {
                    type: `button`,
                    className: `p2-stab${n===`cat`?` active`:``}`,
                    onClick: () => r(`cat`),
                    children: `Categories`
                })]
            })]
        }), (0, q.jsxs)(`div`, {
            className: `screen${n===`hub`?` active`:``}`,
            id: `ass-admin-hub`,
            children: [_ && (0, q.jsx)(st, {
                onReviewRequests: () => r(`req`)
            }), (0, q.jsx)(We, {
                tiles: [{
                    l: `Total assets`,
                    v: F,
                    s: `${e(N?.book_value)} book value`,
                    c: `v-brand`,
                    onClick: () => R(``)
                }, {
                    l: `Assigned`,
                    v: N ? .assigned ? ? 0,
                    s: F ? `${Math.round((N?.assigned??0)/F*100)}% of fleet` : `—`,
                    c: `v-green`,
                    onClick: () => R(`assigned`)
                }, {
                    l: `Available`,
                    v: N ? .available ? ? 0,
                    s: `ready to issue`,
                    c: `v-blue`,
                    onClick: () => R(`available`)
                }, _ ? {
                    l: `In repair`,
                    v: N ? .in_repair ? ? 0,
                    s: `under maintenance`,
                    c: `v-amber`,
                    onClick: () => R(`in_repair`)
                } : {
                    l: `Dues outstanding`,
                    v: e(N ? .dues_outstanding),
                    s: `pending recovery`,
                    c: `v-amber`
                }]
            }), (0, q.jsxs)(`div`, {
                className: `p2-card`,
                style: {
                    marginBottom: 14
                },
                children: [(0, q.jsx)(`div`, {
                    className: `p2-card-title`,
                    children: `Quick actions`
                }), (0, q.jsxs)(`div`, {
                    className: `p2-action-grid`,
                    children: [(0, q.jsxs)(`button`, {
                        type: `button`,
                        className: `p2-action`,
                        onClick: () => B({
                            add: !0
                        }),
                        children: [(0, q.jsx)(`div`, {
                            className: `p2-action-icon`,
                            style: {
                                background: `rgba(91,91,255,.12)`
                            },
                            children: `💻`
                        }), (0, q.jsx)(`div`, {
                            className: `p2-action-title`,
                            children: `Add asset`
                        }), (0, q.jsx)(`div`, {
                            className: `p2-action-sub`,
                            children: `Register new hardware`
                        })]
                    }), (0, q.jsxs)(`button`, {
                        type: `button`,
                        className: `p2-action`,
                        onClick: () => R(`available`),
                        children: [(0, q.jsx)(`div`, {
                            className: `p2-action-icon`,
                            style: {
                                background: `rgba(16,185,129,.12)`
                            },
                            children: `🤝`
                        }), (0, q.jsx)(`div`, {
                            className: `p2-action-title`,
                            children: `Assign asset`
                        }), (0, q.jsx)(`div`, {
                            className: `p2-action-sub`,
                            children: `Hand out to an employee`
                        })]
                    }), (0, q.jsxs)(`button`, {
                        type: `button`,
                        className: `p2-action`,
                        onClick: () => R(`assigned`),
                        children: [(0, q.jsx)(`div`, {
                            className: `p2-action-icon`,
                            style: {
                                background: `rgba(234,179,8,.14)`
                            },
                            children: `🧾`
                        }), (0, q.jsx)(`div`, {
                            className: `p2-action-title`,
                            children: `Settle dues`
                        }), (0, q.jsx)(`div`, {
                            className: `p2-action-sub`,
                            children: `FnF & recoveries`
                        })]
                    }), (0, q.jsxs)(`button`, {
                        type: `button`,
                        className: `p2-action`,
                        onClick: () => B({
                            import: !0
                        }),
                        children: [(0, q.jsx)(`div`, {
                            className: `p2-action-icon`,
                            style: {
                                background: `rgba(59,130,246,.12)`
                            },
                            children: `⬆`
                        }), (0, q.jsx)(`div`, {
                            className: `p2-action-title`,
                            children: `Bulk import`
                        }), (0, q.jsx)(`div`, {
                            className: `p2-action-sub`,
                            children: `Excel upload`
                        })]
                    })]
                })]
            }), (0, q.jsxs)(`div`, {
                className: `ast-2col`,
                children: [(0, q.jsxs)(`div`, {
                    className: `p2-card`,
                    children: [(0, q.jsx)(`div`, {
                        className: `p2-card-title`,
                        children: `Recent activity`
                    }), (0, q.jsx)(`div`, {
                        className: `p2-tbl`,
                        children: (0, q.jsxs)(`table`, {
                            className: `no-std`,
                            children: [(0, q.jsx)(`thead`, {
                                children: (0, q.jsxs)(`tr`, {
                                    children: [(0, q.jsx)(`th`, {
                                        children: `Asset`
                                    }), (0, q.jsx)(`th`, {
                                        children: `Action`
                                    }), (0, q.jsx)(`th`, {
                                        children: `Who`
                                    }), (0, q.jsx)(`th`, {
                                        children: `When`
                                    })]
                                })
                            }), (0, q.jsxs)(`tbody`, {
                                children: [(x.data ? .results ? ? []).map(e => (0, q.jsxs)(`tr`, {
                                    children: [(0, q.jsx)(`td`, {
                                        style: {
                                            fontWeight: 600
                                        },
                                        children: e.device_name
                                    }), (0, q.jsx)(`td`, {
                                        children: (0, q.jsx)(`span`, {
                                            className: `chip ${e.is_assigned?`cp`:`ci`}`,
                                            children: e.is_assigned ? `Assigned` : `Available`
                                        })
                                    }), (0, q.jsx)(`td`, {
                                        children: e.employee_name || `—`
                                    }), (0, q.jsx)(`td`, {
                                        style: {
                                            color: `var(--ink-muted)`
                                        },
                                        children: t(e.assigned_date)
                                    })]
                                }, e.uu_id)), !(x.data ? .results ? ? []).length && (0, q.jsx)(`tr`, {
                                    children: (0, q.jsx)(`td`, {
                                        colSpan: 4,
                                        style: {
                                            textAlign: `center`,
                                            color: `var(--ink-subtle)`,
                                            padding: 14
                                        },
                                        children: `No activity`
                                    })
                                })]
                            })]
                        })
                    })]
                }), (0, q.jsxs)(`div`, {
                    className: `p2-card`,
                    children: [(0, q.jsx)(`div`, {
                        className: `p2-card-title`,
                        children: `Fleet by category`
                    }), (0, q.jsxs)(`div`, {
                        children: [P.map(e => {
                            let t = J(e.type),
                                n = F ? Math.round(e.total / F * 100) : 0;
                            return (0, q.jsxs)(`div`, {
                                style: {
                                    display: `flex`,
                                    alignItems: `center`,
                                    gap: 10,
                                    marginBottom: 11
                                },
                                children: [(0, q.jsx)(`span`, {
                                    style: {
                                        width: 30,
                                        height: 30,
                                        borderRadius: 9,
                                        display: `inline-flex`,
                                        alignItems: `center`,
                                        justifyContent: `center`,
                                        fontSize: 15,
                                        background: `${t.color}22`,
                                        flexShrink: 0
                                    },
                                    children: t.icon
                                }), (0, q.jsxs)(`div`, {
                                    style: {
                                        flex: 1,
                                        minWidth: 0
                                    },
                                    children: [(0, q.jsxs)(`div`, {
                                        style: {
                                            display: `flex`,
                                            justifyContent: `space-between`,
                                            fontSize: 12.5,
                                            fontWeight: 600
                                        },
                                        children: [(0, q.jsx)(`span`, {
                                            children: e.type
                                        }), (0, q.jsx)(`span`, {
                                            style: {
                                                color: `var(--ink-muted)`
                                            },
                                            children: e.total
                                        })]
                                    }), (0, q.jsx)(`div`, {
                                        style: {
                                            height: 6,
                                            borderRadius: 4,
                                            background: `rgba(120,120,140,.15)`,
                                            overflow: `hidden`,
                                            marginTop: 4
                                        },
                                        children: (0, q.jsx)(`i`, {
                                            style: {
                                                display: `block`,
                                                height: `100%`,
                                                width: `${n}%`,
                                                background: t.color,
                                                borderRadius: 4
                                            }
                                        })
                                    })]
                                })]
                            }, e.type)
                        }), !P.length && (0, q.jsx)(`div`, {
                            style: {
                                color: `var(--ink-subtle)`,
                                fontSize: 12
                            },
                            children: `No assets yet`
                        })]
                    })]
                })]
            })]
        }), (0, q.jsx)(`div`, {
            className: `screen${n===`reg`?` active`:``}`,
            id: `ass-admin-reg`,
            children: (0, q.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, q.jsxs)(`div`, {
                    className: `p2-card-title`,
                    children: [`Asset Register`, (0, q.jsx)(`span`, {
                        style: {
                            marginLeft: `auto`,
                            fontSize: 11,
                            fontWeight: 600,
                            color: `var(--ink-subtle)`
                        },
                        children: v.data ? `${v.data.count} assets` : ``
                    })]
                }), (0, q.jsxs)(`div`, {
                    className: `uni-bar`,
                    style: {
                        marginBottom: 12
                    },
                    children: [(0, q.jsx)(`div`, {
                        className: `uni-ic`,
                        children: `✦`
                    }), (0, q.jsx)(`input`, {
                        className: `uni-search`,
                        type: `text`,
                        placeholder: `Search asset, serial or assignee…`,
                        value: c,
                        onChange: e => {
                            l(e.target.value), s(1)
                        }
                    }), (0, q.jsx)(`span`, {
                        className: `uni-hint`,
                        children: `⌘K`
                    }), (0, q.jsx)(`span`, {
                        className: `uni-mid`
                    }), (0, q.jsxs)(`select`, {
                        className: `form-input`,
                        style: {
                            flexShrink: 0,
                            width: `auto`,
                            fontSize: 12.5
                        },
                        value: f.length > 1 ? `__multi__` : f[0] ? ? ``,
                        onChange: e => b.onChange(`status`, e.target.value ? [e.target.value] : []),
                        "aria-label": `Filter by status`,
                        children: [(0, q.jsx)(`option`, {
                            value: ``,
                            children: `All statuses`
                        }), f.length > 1 && (0, q.jsxs)(`option`, {
                            value: `__multi__`,
                            disabled: !0,
                            children: [f.length, ` statuses`]
                        }), (0, q.jsx)(`option`, {
                            value: `assigned`,
                            children: `Assigned`
                        }), (0, q.jsx)(`option`, {
                            value: `available`,
                            children: `Available`
                        }), _ && (0, q.jsx)(`option`, {
                            value: `in_repair`,
                            children: `In Repair`
                        }), _ && (0, q.jsx)(`option`, {
                            value: `retired`,
                            children: `Retired`
                        })]
                    }), (0, q.jsxs)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        style: {
                            flexShrink: 0
                        },
                        onClick: e => h.current ? .openFilterMenu(e),
                        children: [`⨁ `, (0, q.jsx)(`span`, {
                            className: `uni-word`,
                            children: `Filter`
                        })]
                    }), (0, q.jsxs)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        style: {
                            flexShrink: 0
                        },
                        onClick: () => ke(`register`),
                        children: [`⬇ `, (0, q.jsx)(`span`, {
                            className: `uni-word`,
                            children: `Export`
                        })]
                    }), (0, q.jsxs)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        style: {
                            flexShrink: 0
                        },
                        onClick: () => B({
                            import: !0
                        }),
                        children: [`⬆ `, (0, q.jsx)(`span`, {
                            className: `uni-word`,
                            children: `Import`
                        })]
                    }), (0, q.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm uni-ico`,
                        style: {
                            flexShrink: 0
                        },
                        title: `Columns`,
                        "aria-label": `Choose columns`,
                        onClick: e => h.current ? .openColPicker(e),
                        children: `⊞`
                    })]
                }), p && (0, q.jsx)(`div`, {
                    style: {
                        marginBottom: 10,
                        fontSize: 12
                    },
                    children: (0, q.jsxs)(`span`, {
                        className: `chip ci`,
                        children: [`Category: `, p, ` `, (0, q.jsx)(`span`, {
                            style: {
                                cursor: `pointer`,
                                marginLeft: 4
                            },
                            onClick: () => m(``),
                            children: `✕`
                        })]
                    })
                }), te && L.on ? (0, q.jsx)(S, { ...L
                }) : (0, q.jsx)(it, {
                    rows: v.data ? .results ? ? [],
                    cols: [{
                        key: `cat`,
                        label: `Category`,
                        funnel: !0,
                        filterKey: `category`,
                        val: e => e.category ? .name || `Uncategorised`,
                        cell: e => e.category ? (0, q.jsx)(X, {
                            name: e.category.name,
                            icon: e.category.icon,
                            color: e.category.color
                        }) : (0, q.jsx)(`span`, {
                            style: {
                                color: `var(--ink-muted)`
                            },
                            children: `Uncategorised`
                        })
                    }, {
                        key: `dtype`,
                        label: `Device type`,
                        val: e => e.device_type.name || ``,
                        cell: e => (0, q.jsx)(X, {
                            name: e.device_type.name
                        })
                    }, {
                        key: `name`,
                        label: `Device Name`,
                        val: e => e.device_name || ``,
                        cell: e => (0, q.jsx)(`span`, {
                            className: `p2-link`,
                            style: {
                                fontWeight: 600
                            },
                            onClick: t => {
                                t.stopPropagation(), B({
                                    detail: e.uu_id
                                })
                            },
                            children: e.device_name
                        })
                    }, {
                        key: `serial`,
                        label: `Serial Number`,
                        val: e => e.serial_number || ``,
                        cell: e => (0, q.jsx)(`span`, {
                            className: `p2-link`,
                            style: {
                                fontSize: 12,
                                letterSpacing: `.02em`,
                                fontVariantNumeric: `tabular-nums`
                            },
                            onClick: t => {
                                t.stopPropagation(), B({
                                    history: e.uu_id
                                })
                            },
                            children: e.serial_number
                        })
                    }, {
                        key: `assignee`,
                        label: `Assigned To`,
                        val: e => e.employee_name ? `${e.employee_name} ${e.employee_id}` : ``,
                        cell: e => (0, q.jsx)(Ue, {
                            name: e.employee_name,
                            empId: e.employee_id,
                            onAssign: () => B({
                                assign: e
                            })
                        })
                    }, {
                        key: `status`,
                        label: `Status`,
                        funnel: !0,
                        filterKey: `status`,
                        val: e => e.status,
                        cell: e => (0, q.jsx)(Ie, {
                            status: e.status
                        })
                    }, {
                        key: `cond`,
                        label: `Condition`,
                        funnel: !0,
                        filterKey: `condition`,
                        val: e => e.condition || ``,
                        cell: e => (0, q.jsx)(Be, {
                            condition: e.condition
                        })
                    }, {
                        key: `loc`,
                        label: `Location`,
                        funnel: !0,
                        filterKey: `location`,
                        val: e => e.location || ``,
                        tdStyle: {
                            color: `var(--ink-muted)`
                        },
                        cell: e => e.location || `—`
                    }, {
                        key: `act`,
                        label: `Action`,
                        sortable: !1,
                        toggle: !1,
                        val: () => ``,
                        tdStyle: {
                            whiteSpace: `nowrap`
                        },
                        cell: e => (0, q.jsxs)(q.Fragment, {
                            children: [(0, q.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                title: `Details`,
                                "aria-label": `View details for ${e.device_name}`,
                                onClick: t => {
                                    t.stopPropagation(), B({
                                        detail: e.uu_id
                                    })
                                },
                                children: `⛶`
                            }), ` `, (0, q.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                title: `Assign / edit assignee`,
                                "aria-label": `Assign ${e.device_name}`,
                                onClick: t => {
                                    t.stopPropagation(), B({
                                        assign: e
                                    })
                                },
                                children: `✎`
                            }), ` `, (0, q.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                title: `History`,
                                "aria-label": `History for ${e.device_name}`,
                                onClick: t => {
                                    t.stopPropagation(), B({
                                        history: e.uu_id
                                    })
                                },
                                children: `🕘`
                            })]
                        })
                    }],
                    rowKey: e => e.uu_id,
                    onRowClick: e => B({
                        detail: e.uu_id
                    }),
                    emptyText: v.isLoading ? `Loading…` : `No assets`,
                    controlsRef: h,
                    server: b
                }), v.data && (0, q.jsx)(at, {
                    page: v.data.page,
                    numPages: v.data.num_pages,
                    count: v.data.count,
                    shown: v.data.results.length,
                    onPage: s
                })]
            })
        }), _ && (0, q.jsx)(`div`, {
            className: `screen${n===`req`?` active`:``}`,
            id: `ass-admin-req`,
            children: (0, q.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, q.jsxs)(`div`, {
                    className: `p2-card-title`,
                    children: [`Asset Requests`, (0, q.jsx)(`span`, {
                        style: {
                            marginLeft: `auto`,
                            fontSize: 11,
                            fontWeight: 600,
                            color: `var(--ink-subtle)`
                        },
                        children: O.data ? `${O.data.count} requests` : ``
                    })]
                }), (0, q.jsx)(ct, {
                    requests: O.data ? .results ? ? [],
                    loading: O.isLoading,
                    canAct: !0,
                    canIssue: !0,
                    page: O.data ? .page,
                    numPages: O.data ? .num_pages,
                    count: O.data ? .count,
                    onPage: E,
                    server: A
                })]
            })
        }), (0, q.jsx)(`div`, {
            className: `screen${n===`cat`?` active`:``}`,
            id: `ass-admin-cat`,
            children: (0, q.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, q.jsxs)(`div`, {
                    className: `p2-card-title`,
                    children: [`Asset Categories`, _ && (0, q.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        style: {
                            marginLeft: `auto`
                        },
                        onClick: () => B({
                            addCat: !0
                        }),
                        children: `＋ Add Category`
                    })]
                }), (0, q.jsxs)(`div`, {
                    className: `ast-catgrid`,
                    children: [_ ? (j.data ? .results ? ? []).map(e => {
                        let t = e.icon || J(e.name).icon,
                            n = e.color || J(e.name).color;
                        return (0, q.jsxs)(`div`, {
                            className: `ast-cat`,
                            role: `button`,
                            tabIndex: 0,
                            title: `View ${e.name} in register`,
                            onClick: () => z(e.name),
                            onKeyDown: t => {
                                (t.key === `Enter` || t.key === ` `) && (t.preventDefault(), z(e.name))
                            },
                            style: {
                                cursor: `pointer`,
                                position: `relative`
                            },
                            children: [(0, q.jsx)(`div`, {
                                className: `ast-cat-ic`,
                                style: {
                                    background: `${n}22`
                                },
                                children: t
                            }), (0, q.jsx)(`div`, {
                                className: `ast-cat-nm`,
                                children: e.name
                            }), (0, q.jsxs)(`div`, {
                                className: `ast-cat-mt`,
                                children: [(0, q.jsx)(`b`, {
                                    style: {
                                        color: `var(--ink)`
                                    },
                                    children: e.asset_count ? ? 0
                                }), ` asset`, (e.asset_count ? ? 0) === 1 ? `` : `s`]
                            }), (0, q.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                style: {
                                    position: `absolute`,
                                    top: 8,
                                    right: 8
                                },
                                title: `Delete ${e.name}`,
                                "aria-label": `Delete ${e.name}`,
                                onClick: t => {
                                    t.stopPropagation(), M.mutate(e.uu_id)
                                },
                                children: `✕`
                            })]
                        }, e.uu_id)
                    }) : P.map(e => {
                        let t = J(e.type),
                            n = e.total - e.assigned,
                            r = e.total ? Math.round(e.assigned / e.total * 100) : 0;
                        return (0, q.jsxs)(`div`, {
                            className: `ast-cat`,
                            role: `button`,
                            tabIndex: 0,
                            title: `View ${e.type} in register`,
                            onClick: () => z(e.type),
                            onKeyDown: t => {
                                (t.key === `Enter` || t.key === ` `) && (t.preventDefault(), z(e.type))
                            },
                            style: {
                                cursor: `pointer`
                            },
                            children: [(0, q.jsx)(`div`, {
                                className: `ast-cat-ic`,
                                style: {
                                    background: `${t.color}22`
                                },
                                children: t.icon
                            }), (0, q.jsx)(`div`, {
                                className: `ast-cat-nm`,
                                children: e.type
                            }), (0, q.jsxs)(`div`, {
                                className: `ast-cat-mt`,
                                children: [(0, q.jsx)(`b`, {
                                    style: {
                                        color: `var(--ink)`
                                    },
                                    children: e.total
                                }), ` total · `, e.assigned, ` assigned · `, n, ` free`]
                            }), (0, q.jsx)(`div`, {
                                className: `ast-cat-bar`,
                                children: (0, q.jsx)(`i`, {
                                    style: {
                                        width: `${r}%`,
                                        background: t.color
                                    }
                                })
                            })]
                        }, e.type)
                    }), _ && !(j.data ? .results ? ? []).length && (0, q.jsx)(`div`, {
                        style: {
                            color: `var(--ink-subtle)`,
                            fontSize: 12,
                            padding: 8
                        },
                        children: `No categories yet — add your first category.`
                    }), !_ && !P.length && (0, q.jsx)(`div`, {
                        style: {
                            color: `var(--ink-subtle)`,
                            fontSize: 12,
                            padding: 8
                        },
                        children: `No categories yet — add your first asset.`
                    })]
                })]
            })
        }), (0, q.jsx)(qe, {
            open: !!i.add,
            onOpenChange: e => B({
                add: e
            }),
            schemaReady: _
        }), (0, q.jsx)(Je, {
            open: !!i.addCat,
            onOpenChange: e => B({
                addCat: e
            }),
            schemaReady: _
        }), (0, q.jsx)(nt, {
            open: !!i.import,
            onOpenChange: e => B({
                import: e
            }),
            schemaReady: _
        }), (0, q.jsx)(Xe, {
            open: !!i.assign,
            onOpenChange: e => B({
                assign: e ? i.assign : null
            }),
            asset: i.assign ? ? null
        }), (0, q.jsx)(Ze, {
            open: !!i.return,
            onOpenChange: e => B({
                return: e ? i.return : null
            }),
            asset: i.return ? ? null
        }), (0, q.jsx)(Qe, {
            open: !!i.fnf,
            onOpenChange: e => B({
                fnf: e ? i.fnf : null
            }),
            assignmentUu: i.fnf ? .uu ? ? null,
            deviceName: i.fnf ? .name
        }), (0, q.jsx)(et, {
            open: !!i.detail,
            onOpenChange: e => B({
                detail: e ? i.detail : null
            }),
            assetUu: i.detail ? ? null,
            isAdmin: !0,
            schemaReady: _,
            onAssign: e => B({
                assign: e
            }),
            onReturn: e => B({
                return: e
            }),
            onFnf: (e, t) => B({
                fnf: {
                    uu: e,
                    name: t
                }
            }),
            onHistory: e => B({
                history: e
            })
        }), (0, q.jsx)($e, {
            open: !!i.history,
            onOpenChange: e => B({
                history: e ? i.history : null
            }),
            assetUu: i.history ? ? null
        })]
    })
}

function dt() {
    let {
        rupees: e,
        fmtDate: t
    } = Y(), [n, r] = (0, w.useState)(`hub`), [i, a] = (0, w.useState)(1), [o, s] = (0, w.useState)(``), [c, l] = (0, w.useState)(1), [u, d] = (0, w.useState)(null), f = le(), p = U().data ? .schema_ready ? ? !1, [m, h] = (0, w.useState)([]), g = ue({
        page: i,
        q: o,
        category: m.length ? m : void 0
    }), _ = H(`team`, n === `team`), v = {
        values: {
            category: m
        },
        options: {
            category: _.data ? .categories
        },
        onChange: (e, t) => {
            h(t), a(1)
        },
        pageOnly: Z(g.data ? .filters_applied, {
            category: m
        }, !!g.data)
    }, [y, b] = (0, w.useState)({
        category: [],
        status: []
    }), x = Se({
        page: c,
        category: y.category.length ? y.category : void 0,
        status: y.status.length ? y.status : void 0
    }, p && n === `req`), S = H(`requests`, p && n === `req`), C = {
        values: y,
        options: {
            category: S.data ? .categories,
            status: S.data ? .statuses
        },
        onChange: (e, t) => {
            b(n => ({ ...n,
                [e]: t
            })), l(1)
        },
        pageOnly: Z(x.data ? .filters_applied, y, !!x.data)
    }, T = f.data ? .kpis, E = x.data ? .results.filter(e => e.status === `requested`).length ? ? 0, D = [{
        key: `cat`,
        label: `Category`,
        funnel: !!_.data ? .categories ? .length,
        filterKey: `category`,
        val: e => e.category ? .name || `Uncategorised`,
        cell: e => e.category ? (0, q.jsx)(X, {
            name: e.category.name,
            icon: e.category.icon,
            color: e.category.color
        }) : (0, q.jsx)(`span`, {
            style: {
                color: `var(--ink-muted)`
            },
            children: `Uncategorised`
        })
    }, {
        key: `dtype`,
        label: `Device type`,
        val: e => e.device_type.name || ``,
        cell: e => (0, q.jsx)(X, {
            name: e.device_type.name
        })
    }, {
        key: `name`,
        label: `Device Name`,
        val: e => e.device_name || ``,
        cell: e => (0, q.jsx)(`span`, {
            style: {
                fontWeight: 600
            },
            children: e.device_name
        })
    }, {
        key: `serial`,
        label: `Serial Number`,
        val: e => e.serial_number || ``,
        cell: e => (0, q.jsx)(`span`, {
            className: `p2-link`,
            style: {
                fontSize: 12,
                letterSpacing: `.02em`,
                fontVariantNumeric: `tabular-nums`
            },
            onClick: t => {
                t.stopPropagation(), e.asset_uu && d(e.asset_uu)
            },
            children: e.serial_number
        })
    }, {
        key: `holder`,
        label: `Team Member`,
        val: e => e.employee_name || ``,
        cell: e => (0, q.jsxs)(`span`, {
            style: {
                display: `inline-flex`,
                alignItems: `center`,
                gap: 9
            },
            children: [(0, q.jsx)(Pe, {
                name: e.employee_name
            }), (0, q.jsxs)(`span`, {
                children: [(0, q.jsx)(`span`, {
                    style: {
                        fontWeight: 600
                    },
                    children: e.employee_name
                }), (0, q.jsx)(`span`, {
                    style: {
                        display: `block`,
                        fontSize: 11,
                        color: `var(--ink-muted)`
                    },
                    children: e.employee_id
                })]
            })]
        })
    }, {
        key: `since`,
        label: `Since`,
        val: e => e.assigned_date || ``,
        cell: e => (0, q.jsx)(`span`, {
            style: {
                color: `var(--ink-muted)`
            },
            children: t(e.assigned_date)
        })
    }];
    return (0, q.jsxs)(`div`, {
        className: `role-panel`,
        id: `ass-manager`,
        style: {
            display: `flex`,
            flexDirection: `column`,
            height: `100%`
        },
        children: [(0, q.jsxs)(`div`, {
            className: `p2-hdr`,
            children: [(0, q.jsx)(`div`, {
                className: `p2-hdr-top`,
                children: (0, q.jsxs)(`div`, {
                    className: `p2-title`,
                    children: [(0, q.jsx)(`h2`, {
                        children: `Team Assets`
                    }), (0, q.jsx)(`div`, {
                        style: {
                            marginLeft: 14
                        },
                        children: (0, q.jsx)(`p`, {
                            children: `What your team holds`
                        })
                    })]
                })
            }), (0, q.jsxs)(`div`, {
                className: `p2-subtabs`,
                children: [(0, q.jsx)(`button`, {
                    type: `button`,
                    className: `p2-stab${n===`hub`?` active`:``}`,
                    onClick: () => r(`hub`),
                    children: `✦ Hub`
                }), (0, q.jsxs)(`button`, {
                    type: `button`,
                    className: `p2-stab${n===`team`?` active`:``}`,
                    onClick: () => r(`team`),
                    children: [`Team Assets `, (0, q.jsx)(`span`, {
                        className: `p2-stab-n`,
                        children: g.data ? .count ? ? 0
                    })]
                }), p && (0, q.jsxs)(`button`, {
                    type: `button`,
                    className: `p2-stab${n===`req`?` active`:``}`,
                    onClick: () => r(`req`),
                    children: [`Approvals`, E ? (0, q.jsx)(`span`, {
                        className: `p2-stab-n`,
                        children: E
                    }) : null]
                })]
            })]
        }), (0, q.jsxs)(`div`, {
            className: `screen${n===`hub`?` active`:``}`,
            id: `ass-manager-hub`,
            children: [(0, q.jsx)(We, {
                tiles: [{
                    l: `Team assets`,
                    v: T ? .total_assets ? ? 0,
                    s: `${e(T?.book_value)} in custody`,
                    c: `v-brand`,
                    onClick: () => r(`team`)
                }, {
                    l: `Team members`,
                    v: T ? .assigned ? ? 0,
                    s: `holding assets`,
                    c: `v-green`
                }, {
                    l: `Team dues`,
                    v: e(T ? .dues_outstanding),
                    s: `pending recovery`,
                    c: `v-amber`
                }]
            }), (0, q.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, q.jsxs)(`div`, {
                    className: `p2-card-title`,
                    children: [`Team assets`, (0, q.jsx)(`span`, {
                        className: `p2-link`,
                        onClick: () => r(`team`),
                        children: `View all →`
                    })]
                }), (0, q.jsx)(`div`, {
                    className: `p2-tbl`,
                    children: (0, q.jsxs)(`table`, {
                        className: `no-std`,
                        children: [(0, q.jsx)(`thead`, {
                            children: (0, q.jsxs)(`tr`, {
                                children: [(0, q.jsx)(`th`, {
                                    children: `Asset`
                                }), (0, q.jsx)(`th`, {
                                    children: `Member`
                                }), (0, q.jsx)(`th`, {
                                    children: `Since`
                                })]
                            })
                        }), (0, q.jsxs)(`tbody`, {
                            children: [(g.data ? .results ? ? []).slice(0, 5).map(e => (0, q.jsxs)(`tr`, {
                                children: [(0, q.jsx)(`td`, {
                                    style: {
                                        fontWeight: 600
                                    },
                                    children: e.device_name
                                }), (0, q.jsx)(`td`, {
                                    children: e.employee_name
                                }), (0, q.jsx)(`td`, {
                                    style: {
                                        color: `var(--ink-muted)`
                                    },
                                    children: t(e.assigned_date)
                                })]
                            }, e.uu_id)), !(g.data ? .results ? ? []).length && (0, q.jsx)(`tr`, {
                                children: (0, q.jsx)(`td`, {
                                    colSpan: 3,
                                    style: {
                                        textAlign: `center`,
                                        color: `var(--ink-subtle)`,
                                        padding: 14
                                    },
                                    children: g.isLoading ? `Loading…` : `No team assets`
                                })
                            })]
                        })]
                    })
                })]
            })]
        }), (0, q.jsx)(`div`, {
            className: `screen${n===`team`?` active`:``}`,
            id: `ass-manager-team`,
            children: (0, q.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, q.jsxs)(`div`, {
                    className: `p2-card-title`,
                    children: [`Team Assets`, (0, q.jsx)(`span`, {
                        style: {
                            marginLeft: `auto`,
                            fontSize: 11,
                            fontWeight: 600,
                            color: `var(--ink-subtle)`
                        },
                        children: g.data ? `${g.data.count} assets` : ``
                    })]
                }), (0, q.jsxs)(`div`, {
                    className: `uni-bar`,
                    style: {
                        marginBottom: 12
                    },
                    children: [(0, q.jsx)(`div`, {
                        className: `uni-ic`,
                        children: `✦`
                    }), (0, q.jsx)(`input`, {
                        className: `uni-search`,
                        type: `text`,
                        placeholder: `Search asset or team member…`,
                        value: o,
                        onChange: e => {
                            s(e.target.value), a(1)
                        }
                    }), (0, q.jsx)(`span`, {
                        className: `uni-hint`,
                        children: `⌘K`
                    }), (0, q.jsx)(`span`, {
                        className: `uni-mid`
                    })]
                }), (0, q.jsx)(it, {
                    rows: g.data ? .results ? ? [],
                    cols: D,
                    rowKey: e => e.uu_id,
                    emptyText: g.isLoading ? `Loading…` : `No team assets`,
                    server: v
                }), g.data && (0, q.jsx)(at, {
                    page: g.data.page,
                    numPages: g.data.num_pages,
                    count: g.data.count,
                    shown: g.data.results.length,
                    onPage: a
                })]
            })
        }), p && (0, q.jsx)(`div`, {
            className: `screen${n===`req`?` active`:``}`,
            id: `ass-manager-req`,
            children: (0, q.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, q.jsxs)(`div`, {
                    className: `p2-card-title`,
                    children: [`Team Approvals`, (0, q.jsx)(`span`, {
                        style: {
                            marginLeft: `auto`,
                            fontSize: 11,
                            fontWeight: 600,
                            color: `var(--ink-subtle)`
                        },
                        children: x.data ? `${x.data.count} requests` : ``
                    })]
                }), (0, q.jsx)(ct, {
                    requests: x.data ? .results ? ? [],
                    loading: x.isLoading,
                    canAct: !0,
                    page: x.data ? .page,
                    numPages: x.data ? .num_pages,
                    count: x.data ? .count,
                    onPage: l,
                    server: C
                })]
            })
        }), (0, q.jsx)($e, {
            open: !!u,
            onOpenChange: e => !e && d(null),
            assetUu: u
        })]
    })
}

function ft(e) {
    return e && typeof e == `object` && `message` in e ? String(e.message) : `Something went wrong`
}

function pt() {
    let {
        rupees: e,
        fmtDate: t
    } = Y(), [n, r] = (0, w.useState)(`my`), [i, a] = (0, w.useState)(null), [o, s] = (0, w.useState)(!1), {
        toast: c
    } = f(), l = U(`employee`).data ? .schema_ready ? ? !1, u = ce({
        page: 1,
        pageSize: 100,
        scope: `employee`
    }), d = Se({}, l && n === `req`), p = Te(), m = xe(), h = Ee(), g = u.data ? .results ? ? [], _ = g.reduce((e, t) => e + (t.due_cleared ? 0 : t.due_amount), 0), v = g.reduce((e, t) => e + t.asset_value, 0);
    async function y(e, t) {
        try {
            await e(), c({
                variant: `success`,
                title: t
            })
        } catch (e) {
            c({
                variant: `error`,
                title: ft(e)
            })
        }
    }

    function b({
        r: n
    }) {
        let r = J(n.device_type.name),
            i = !!n.acknowledged_at;
        return (0, q.jsxs)(`div`, {
            className: `ast-mycard`,
            children: [(0, q.jsxs)(`div`, {
                className: `top`,
                role: `button`,
                tabIndex: 0,
                style: {
                    cursor: `pointer`
                },
                title: `View custody history`,
                onClick: () => n.asset_uu && a(n.asset_uu),
                onKeyDown: e => {
                    e.key === `Enter` && n.asset_uu && a(n.asset_uu)
                },
                children: [(0, q.jsx)(`div`, {
                    className: `ic`,
                    style: {
                        background: `${r.color}22`
                    },
                    children: r.icon
                }), (0, q.jsxs)(`div`, {
                    style: {
                        flex: 1,
                        minWidth: 0
                    },
                    children: [(0, q.jsx)(`div`, {
                        className: `nm`,
                        children: n.device_name
                    }), (0, q.jsx)(`div`, {
                        className: `sr`,
                        children: n.serial_number
                    })]
                })]
            }), (0, q.jsxs)(`div`, {
                className: `meta`,
                children: [(0, q.jsxs)(`span`, {
                    children: [`Category · `, (0, q.jsx)(`b`, {
                        children: n.device_type.name || `—`
                    })]
                }), (0, q.jsxs)(`span`, {
                    children: [`Assigned · `, (0, q.jsx)(`b`, {
                        children: t(n.assigned_date)
                    })]
                }), !n.due_cleared && n.due_amount > 0 && (0, q.jsxs)(`span`, {
                    children: [`Due · `, (0, q.jsx)(`b`, {
                        children: e(n.due_amount)
                    })]
                })]
            }), (0, q.jsx)(`div`, {
                className: `foot`,
                children: l ? (0, q.jsxs)(q.Fragment, {
                    children: [i ? (0, q.jsx)(`span`, {
                        className: `chip cp`,
                        children: `Acknowledged ✓`
                    }) : (0, q.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bxs`,
                        disabled: p.isPending,
                        onClick: () => y(() => p.mutateAsync(n.uu_id), `Receipt acknowledged`),
                        children: `Acknowledge receipt`
                    }), n.asset_uu && (0, q.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        disabled: m.isPending,
                        onClick: () => y(() => m.mutateAsync(n.asset_uu), `Reported for repair`),
                        children: `Report issue`
                    }), (0, q.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        style: {
                            marginLeft: `auto`
                        },
                        disabled: h.isPending,
                        onClick: () => y(() => h.mutateAsync({
                            assignmentUu: n.uu_id
                        }), `Asset returned`),
                        children: `Return`
                    })]
                }) : (0, q.jsxs)(q.Fragment, {
                    children: [(0, q.jsx)(`span`, {
                        className: `chip cp`,
                        children: `In custody`
                    }), (0, q.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        style: {
                            marginLeft: `auto`
                        },
                        onClick: () => n.asset_uu && a(n.asset_uu),
                        children: `History`
                    })]
                })
            })]
        })
    }
    return (0, q.jsxs)(`div`, {
        className: `role-panel`,
        id: `ass-employee`,
        style: {
            display: `flex`,
            flexDirection: `column`,
            height: `100%`
        },
        children: [(0, q.jsxs)(`div`, {
            className: `p2-hdr`,
            children: [(0, q.jsxs)(`div`, {
                className: `p2-hdr-top`,
                children: [(0, q.jsxs)(`div`, {
                    className: `p2-title`,
                    children: [(0, q.jsx)(`h2`, {
                        children: `My Assets`
                    }), (0, q.jsx)(`div`, {
                        style: {
                            marginLeft: 14
                        },
                        children: (0, q.jsx)(`p`, {
                            children: `Everything issued to you`
                        })
                    })]
                }), l && (0, q.jsx)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 8,
                        alignItems: `center`
                    },
                    children: (0, q.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        onClick: () => s(!0),
                        children: `＋ Request Asset`
                    })
                })]
            }), (0, q.jsxs)(`div`, {
                className: `p2-subtabs`,
                children: [(0, q.jsxs)(`button`, {
                    type: `button`,
                    className: `p2-stab${n===`my`?` active`:``}`,
                    onClick: () => r(`my`),
                    children: [`✦ My Assets `, (0, q.jsx)(`span`, {
                        className: `p2-stab-n`,
                        children: g.length
                    })]
                }), l && (0, q.jsxs)(`button`, {
                    type: `button`,
                    className: `p2-stab${n===`req`?` active`:``}`,
                    onClick: () => r(`req`),
                    children: [`My Requests`, d.data ? .count ? (0, q.jsx)(`span`, {
                        className: `p2-stab-n`,
                        children: d.data.count
                    }) : null]
                })]
            })]
        }), (0, q.jsxs)(`div`, {
            className: `screen${n===`my`?` active`:``}`,
            id: `ass-employee-my`,
            children: [(0, q.jsx)(We, {
                tiles: [{
                    l: `Assets held`,
                    v: g.length,
                    s: `in my custody`,
                    c: `v-brand`
                }, {
                    l: `Custody value`,
                    v: e(v),
                    s: `book value held`,
                    c: `v-green`
                }, {
                    l: `Dues pending`,
                    v: e(_),
                    s: _ ? `to be settled` : `all clear`,
                    c: `v-amber`
                }]
            }), (0, q.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, q.jsx)(`div`, {
                    className: `p2-card-title`,
                    children: `Assets in my custody`
                }), (0, q.jsxs)(`div`, {
                    className: `ast-mygrid`,
                    children: [g.map(e => (0, q.jsx)(b, {
                        r: e
                    }, e.uu_id)), !g.length && (0, q.jsx)(`div`, {
                        style: {
                            padding: 24,
                            textAlign: `center`,
                            color: `var(--ink-subtle)`
                        },
                        children: u.isLoading ? `Loading…` : `No assets assigned to you yet.`
                    })]
                })]
            })]
        }), l && (0, q.jsx)(`div`, {
            className: `screen${n===`req`?` active`:``}`,
            id: `ass-employee-req`,
            children: (0, q.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, q.jsxs)(`div`, {
                    className: `p2-card-title`,
                    children: [`My Requests`, (0, q.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        style: {
                            marginLeft: `auto`
                        },
                        onClick: () => s(!0),
                        children: `＋ Request Asset`
                    })]
                }), (0, q.jsx)(`div`, {
                    className: `p2-tbl`,
                    children: (0, q.jsxs)(`table`, {
                        className: `no-std`,
                        children: [(0, q.jsx)(`thead`, {
                            children: (0, q.jsxs)(`tr`, {
                                children: [(0, q.jsx)(`th`, {
                                    children: `Category`
                                }), (0, q.jsx)(`th`, {
                                    children: `Reason`
                                }), (0, q.jsx)(`th`, {
                                    children: `Raised`
                                }), (0, q.jsx)(`th`, {
                                    children: `Status`
                                })]
                            })
                        }), (0, q.jsxs)(`tbody`, {
                            children: [(d.data ? .results ? ? []).map(e => (0, q.jsxs)(`tr`, {
                                children: [(0, q.jsx)(`td`, {
                                    style: {
                                        fontWeight: 600
                                    },
                                    children: e.category ? .name || e.category_hint || `—`
                                }), (0, q.jsx)(`td`, {
                                    style: {
                                        color: `var(--ink-muted)`
                                    },
                                    children: e.reason || `—`
                                }), (0, q.jsx)(`td`, {
                                    style: {
                                        color: `var(--ink-muted)`
                                    },
                                    children: (e.created_on || ``).slice(0, 10) || `—`
                                }), (0, q.jsx)(`td`, {
                                    children: (0, q.jsx)(Re, {
                                        status: e.status
                                    })
                                })]
                            }, e.uu_id)), !(d.data ? .results ? ? []).length && (0, q.jsx)(`tr`, {
                                children: (0, q.jsx)(`td`, {
                                    colSpan: 4,
                                    style: {
                                        textAlign: `center`,
                                        color: `var(--ink-subtle)`,
                                        padding: 14
                                    },
                                    children: d.isLoading ? `Loading…` : `No requests yet — raise one above.`
                                })
                            })]
                        })]
                    })
                })]
            })
        }), (0, q.jsx)($e, {
            open: !!i,
            onOpenChange: e => !e && a(null),
            assetUu: i
        }), (0, q.jsx)(Ye, {
            open: o,
            onOpenChange: s,
            schemaReady: l
        })]
    })
}
export {
    dt as n, ut as r, pt as t
};