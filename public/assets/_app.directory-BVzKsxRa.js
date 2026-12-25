import {
    i as e,
    r as t,
    t as n
} from "./chunk-aKtaBQYM.js";
import {
    t as r
} from "./react-DxZHKUKd.js";
import {
    n as i
} from "./useStore-C_ggVIha.js";
import {
    t as a
} from "./jsx-runtime-BqYSgJeI.js";
import {
    n as o
} from "./useNavigate-BdPvFcYt.js";
import {
    t as s
} from "./react-dom-rMUovVdx.js";
import {
    T as c,
    p as l,
    t as u
} from "./useQuery-DNYBQ5CA.js";
import {
    t as d
} from "./useMutation-BkznPyBG.js";
import {
    n as f,
    s as p
} from "./client-CDgxSnfv.js";
import {
    a as m,
    c as h,
    j as g,
    l as _,
    n as v,
    o as y,
    r as b,
    t as x,
    u as S
} from "./useAuth-DkEkuI-s.js";
import {
    n as C
} from "./OrgLocaleProvider-DNA7X0rP.js";
import {
    n as w
} from "./Toast-3fL0CG5X.js";
import {
    _ as T,
    a as E,
    i as D,
    m as O,
    t as k,
    v as A
} from "./ui-DNbO7hJK.js";
import {
    a as j,
    n as M
} from "./flags-cTElMGO7.js";
import "./flags-NQsAO1qb.js";
import {
    t as N
} from "./ConfirmDialog-DgihC2Up.js";
import {
    a as P,
    i as F,
    n as I,
    o as L,
    s as R,
    t as z
} from "./dist-CyobRlBJ2.js";
import {
    t as B
} from "./Modal-C3p2NS52.js";
import {
    _ as V,
    d as H,
    f as U,
    g as ee,
    h as W,
    m as te,
    o as G,
    s as ne
} from "./schemas-0EXweDvc.js";
import {
    t as re
} from "./useDebounce-DbuPVcLN.js";
import {
    $ as ie,
    An as ae,
    At as oe,
    B as K,
    Bt as se,
    Ct as ce,
    Et as le,
    F as ue,
    Gt as de,
    H as fe,
    I as pe,
    In as me,
    J as he,
    Jt as ge,
    K as _e,
    L as ve,
    M as ye,
    On as be,
    P as xe,
    Q as Se,
    Qn as Ce,
    R as we,
    Rn as Te,
    Si as Ee,
    St as De,
    Tt as Oe,
    U as ke,
    V as Ae,
    W as je,
    X as Me,
    Y as Ne,
    Z as Pe,
    Zn as Fe,
    an as Ie,
    bi as Le,
    dr as Re,
    en as ze,
    et as Be,
    j as Ve,
    jn as He,
    mr as Ue,
    nt as We,
    on as Ge,
    pr as Ke,
    q as qe,
    qt as Je,
    so as Ye,
    sr as Xe,
    tn as Ze,
    tt as Qe,
    ur as $e,
    wt as et,
    z as tt
} from "./index-BxvwRR6o.js";
import {
    t as nt
} from "./error-message-6rImLCL_.js";
import {
    t as rt
} from "./use-designations-CwO0MpXJ.js";
import {
    n as it,
    r as at,
    t as ot
} from "./use-directory-employees-CL9m7YIF.js";
import {
    t as st
} from "./use-export-download-Dm26w4Eq.js";
import {
    t as ct
} from "./use-directory-bootstrap-BZTb6O7y.js";
import {
    a as lt,
    i as ut,
    n as dt,
    o as ft,
    r as pt,
    s as mt,
    t as ht
} from "./DirectorySkeleton-BPrqkcFh.js";
import {
    a as gt,
    c as _t,
    i as vt,
    n as yt,
    o as bt,
    r as xt,
    s as St,
    t as Ct
} from "./use-deletion-requests-Ct-s_vVm.js";
import {
    a as wt,
    i as Tt,
    n as Et,
    r as Dt,
    t as Ot
} from "./use-directory-license-t3M3r07u.js";
import {
    t as kt
} from "./WiL2Drill-CcWbWbBS.js";
import {
    i as At
} from "./hooks-TMFbGxt4.js";
var q = e(r(), 1);

function jt(e) {
    let t = 0;
    for (let n = 0; n < e.length; n++) t = t * 31 + e.charCodeAt(n) >>> 0;
    return t
}

function Mt(e, t) {
    return e[(t % e.length + e.length) % e.length]
}

function Nt(e, t, n) {
    let r = [],
        i = new Set,
        a = n;
    for (; r.length < t && i.size < e.length;) {
        a = a * 1103515245 + 12345 >>> 0;
        let t = a % e.length;
        i.has(t) || (i.add(t), r.push(e[t]))
    }
    return r
}

function Pt(e) {
    return e.split(` `).map(e => e[0]).slice(0, 2).join(``).toUpperCase()
}
var Ft = `Aanya.Aarav.Aditya.Akira.Ananya.Ankur.Arjun.Asha.Avani.Bhavin.Chetan.Devika.Dhruv.Esha.Farah.Gaurav.Harsha.Ira.Ishita.Jay.Kabir.Kavya.Krishna.Lakshmi.Maya.Meera.Mihir.Naina.Neel.Nidhi.Om.Pooja.Prachi.Pranav.Rahul.Raj.Reema.Rhea.Riya.Rohit.Saanvi.Sahil.Samar.Sara.Shanaya.Shreya.Tanvi.Uday.Vihaan.Yash.Zara`.split(`.`),
    It = [`Sharma`, `Patel`, `Mehta`, `Kumar`, `Singh`, `Verma`, `Nair`, `Iyer`, `Reddy`, `Rao`, `Joshi`, `Desai`, `Gupta`, `Kapoor`, `Banerjee`, `Chopra`, `Bose`, `Bhat`, `Pillai`, `Menon`, `Khanna`, `Saxena`, `Sinha`, `Mukherjee`],
    Lt = [{
        n: `Engineering`,
        icon: `⚙️`,
        bg: `rgba(91,91,255,.12)`,
        c: `var(--accent)`
    }, {
        n: `Design`,
        icon: `🎨`,
        bg: `rgba(236,72,153,.14)`,
        c: `#be185d`
    }, {
        n: `Product`,
        icon: `🚀`,
        bg: `rgba(138,77,255,.14)`,
        c: `var(--accent-2)`
    }, {
        n: `Sales`,
        icon: `📈`,
        bg: `rgba(22,163,74,.14)`,
        c: `var(--success)`
    }, {
        n: `Finance`,
        icon: `💰`,
        bg: `rgba(14,165,233,.12)`,
        c: `#0284c7`
    }, {
        n: `HR`,
        icon: `🤝`,
        bg: `rgba(224,138,0,.14)`,
        c: `var(--warning)`
    }, {
        n: `Marketing`,
        icon: `📣`,
        bg: `rgba(13,148,136,.14)`,
        c: `var(--teal)`
    }, {
        n: `Operations`,
        icon: `🛠`,
        bg: `rgba(107,114,128,.12)`,
        c: `#475569`
    }],
    Rt = [`Mumbai`, `Bangalore`, `Delhi`, `Hyderabad`, `Pune`, `Remote`],
    zt = [`Junior`, `Mid`, `Senior`, `Lead`, `Manager`, `Director`],
    Bt = `React,TypeScript,Next.js,Node.js,Python,Go,Rust,FastAPI,GraphQL,gRPC,PostgreSQL,Redis,Kafka,AWS,GCP,Kubernetes,Docker,Terraform,iOS · Swift,Android · Kotlin,React Native,Pandas,PyTorch,LangChain,RAG,dbt,Snowflake,BigQuery,Airflow,Tableau,Looker,MLOps,LLM Eval,Figma,Design Systems,Prototyping,UX Research,Motion · Rive,Accessibility · WCAG,Service Design,Webflow,Product Strategy,Discovery,Roadmapping,OKRs,Mixpanel,Amplitude,Jobs-to-be-Done,Salesforce,HubSpot,SEO,Content,Brand,GTM Strategy,Lifecycle Marketing,Paid Acquisition,GST · Indian Tax,Compliance · PF/ESI,Payroll Operations,FP&A,Audit,Treasury,Talent Acquisition,HRBP,L&D,Stakeholder Mgmt,Coaching,Public Speaking,Negotiation,Hindi · English · Bilingual`.split(`,`),
    Vt = [`online`, `online`, `online`, `online`, `wfh`, `wfh`, `away`, `leave`],
    Ht = [`act`, `act`, `act`, `act`, `act`, `act`, `act`, `act`, `onb`, `pre`, `not`],
    Ut = {
        Engineering: [`Engineer`, `Sr. Engineer`, `Tech Lead`, `Backend Engineer`, `SRE`, `iOS Engineer`],
        Design: [`Designer`, `Sr. Designer`, `Design Lead`, `UX Researcher`, `Brand Designer`],
        Product: [`PM`, `Sr. PM`, `Group PM`, `Product Lead`],
        Sales: [`AE`, `Sr. AE`, `RM`, `VP Sales`],
        Finance: [`Analyst`, `Sr. Analyst`, `Controller`, `Finance Lead`],
        HR: [`HRBP`, `Sr. HRBP`, `Talent Lead`],
        Marketing: [`Marketer`, `Sr. Marketer`, `Content Lead`],
        Operations: [`Ops Specialist`, `Ops Lead`, `Workplace`]
    };
(function() {
    let e = [];
    for (let t = 0; t < 60; t++) {
        let n = jt(`p` + t + `_` + t * 7),
            r = Mt(Ft, n),
            i = Mt(It, n >> 3),
            a = r + ` ` + i,
            o = Mt(Lt, n >> 5),
            s = Mt(Rt, n >> 7),
            c = Mt(zt, n >> 9),
            l = Mt(Vt, n >> 11),
            u = Mt(Ht, n >> 13),
            d = Nt(Bt, 3, n >> 15),
            f = parseFloat((n % 72 / 12).toFixed(1)),
            p = n % 7,
            m = Mt(Ut[o.n] ?? [`Specialist`], n >> 17);
        e.push({
            id: `EMP-` + String(1e3 + t).padStart(5, `0`),
            uu: `mock-` + String(1e3 + t),
            name: a,
            dept: o.n,
            role: m,
            loc: s,
            grade: c,
            presence: l,
            life: u,
            skills: d,
            tenure: f,
            av: p,
            email: (r + `.` + i).toLowerCase() + `@kredily.com`,
            phone: `+91 9` + String(jt(a)).slice(-9),
            mgr: t < 6 ? null : jt(a) % 6
        })
    }
    return e
})();
var Wt = {
        online: `Online`,
        wfh: `Working from home`,
        leave: `On leave today`,
        away: `Away`
    },
    Gt = {
        act: `Active`,
        onb: `Onboarding`,
        pre: `Pending`,
        not: `Notice`,
        ext: `Exited`
    },
    Kt = {
        act: `cp`,
        onb: `cn`,
        pre: `cw`,
        not: `cl`,
        ext: `ci`
    },
    J = a();

function qt({
    open: e,
    employees: t,
    busy: n,
    onConfirm: r,
    onClose: i
}) {
    let {
        formatDate: a
    } = C(), [o, s] = (0, q.useState)(``), [c, l] = (0, q.useState)(new Set), u = (0, q.useRef)(!1);
    (0, q.useEffect)(() => {
        if (e && !u.current) l(new Set(t.map(e => e.uu)));
        else if (e) {
            let e = new Set(t.map(e => e.uu));
            l(t => {
                let n = new Set([...t].filter(t => e.has(t)));
                return n.size === t.size ? t : n
            })
        } else s(``);
        u.current = e
    }, [e, t]);
    let d = e => [e.first_name, e.last_name].filter(Boolean).join(` `) || `—`,
        f = (0, q.useMemo)(() => {
            let e = o.trim().toLowerCase();
            return e ? t.filter(t => `${d(t)} ${t.employee_number??``} ${t.official_email??``}`.toLowerCase().includes(e)) : t
        }, [t, o]),
        p = f.length > 0 && f.every(e => c.has(e.uu)),
        m = f.some(e => c.has(e.uu));

    function h(e) {
        l(t => {
            let n = new Set(t);
            for (let t of f) e ? n.add(t.uu) : n.delete(t.uu);
            return n
        })
    }

    function g(e) {
        l(t => {
            let n = new Set(t);
            return n.has(e) ? n.delete(e) : n.add(e), n
        })
    }
    let _ = f.filter(e => c.has(e.uu)).map(e => e.uu),
        v = _.length,
        y = c.size - v,
        b = {
            position: `sticky`,
            top: 0,
            background: `var(--bg)`,
            zIndex: 1,
            padding: `8px 10px`,
            textAlign: `left`,
            fontWeight: 600,
            whiteSpace: `nowrap`
        },
        x = {
            padding: `8px 10px`,
            borderTop: `1px solid var(--border)`,
            whiteSpace: `nowrap`
        };
    return (0, J.jsxs)(B, {
        open: e,
        onOpenChange: e => {
            !e && !n && i()
        },
        size: `xwide`,
        title: `Bulk probation confirmation`,
        subtitle: `Employees past their probation end date who are not confirmed yet, across the company.`,
        footer: (0, J.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                alignItems: `center`,
                width: `100%`
            },
            children: [(0, J.jsxs)(`span`, {
                style: {
                    marginRight: `auto`,
                    fontSize: 13,
                    color: `var(--ink-muted)`
                },
                children: [v, ` of `, t.length, ` selected · their probation status becomes Confirmed`, y > 0 && (0, J.jsxs)(`span`, {
                    "data-testid": `probation-hidden-note`,
                    children: [` · `, y, ` ticked but hidden by the search won’t be confirmed`]
                })]
            }), (0, J.jsx)(`button`, {
                className: `btn bs bsm`,
                disabled: n,
                onClick: i,
                children: `Cancel`
            }), (0, J.jsxs)(`button`, {
                className: `btn bp bsm`,
                disabled: n || v === 0,
                onClick: () => r(_),
                children: [`✓ Confirm`, v ? ` ${v} employee${v===1?``:`s`}` : ``]
            })]
        }),
        children: [(0, J.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 10,
                alignItems: `center`,
                marginBottom: 12,
                flexWrap: `wrap`
            },
            children: [(0, J.jsxs)(`span`, {
                className: `chip cp`,
                "data-testid": `probation-eligible-count`,
                children: [t.length, ` employee`, t.length === 1 ? `` : `s`, ` eligible for confirmation`]
            }), (0, J.jsx)(`input`, {
                type: `search`,
                value: o,
                onChange: e => s(e.target.value),
                placeholder: `Search name, employee no. or email`,
                "aria-label": `Search eligible employees`,
                style: {
                    marginLeft: `auto`,
                    minWidth: 260,
                    padding: `7px 10px`,
                    borderRadius: 8,
                    border: `1px solid var(--border)`,
                    fontSize: 13,
                    background: `transparent`,
                    color: `inherit`
                }
            })]
        }), (0, J.jsx)(`div`, {
            style: {
                maxHeight: `48vh`,
                overflow: `auto`,
                border: `1px solid var(--border)`,
                borderRadius: 10
            },
            children: (0, J.jsxs)(`table`, {
                "data-testid": `probation-due-table`,
                style: {
                    width: `100%`,
                    tableLayout: `fixed`,
                    borderCollapse: `collapse`,
                    fontSize: 13
                },
                children: [(0, J.jsxs)(`colgroup`, {
                    children: [(0, J.jsx)(`col`, {
                        style: {
                            width: 40
                        }
                    }), (0, J.jsx)(`col`, {
                        style: {
                            width: `27%`
                        }
                    }), (0, J.jsx)(`col`, {
                        style: {
                            width: `13%`
                        }
                    }), (0, J.jsx)(`col`, {}), (0, J.jsx)(`col`, {
                        style: {
                            width: `15%`
                        }
                    }), (0, J.jsx)(`col`, {
                        style: {
                            width: `15%`
                        }
                    })]
                }), (0, J.jsx)(`thead`, {
                    children: (0, J.jsxs)(`tr`, {
                        style: {
                            color: `var(--ink-muted)`,
                            fontSize: 11,
                            textTransform: `uppercase`,
                            letterSpacing: `.04em`
                        },
                        children: [(0, J.jsx)(`th`, {
                            style: b,
                            children: (0, J.jsx)(`input`, {
                                type: `checkbox`,
                                "aria-label": `Select all shown`,
                                checked: p,
                                ref: e => {
                                    e && (e.indeterminate = !p && m)
                                },
                                onChange: e => h(e.target.checked)
                            })
                        }), (0, J.jsx)(`th`, {
                            style: b,
                            children: `Employee`
                        }), (0, J.jsx)(`th`, {
                            style: b,
                            children: `Employee no.`
                        }), (0, J.jsx)(`th`, {
                            style: b,
                            children: `Email`
                        }), (0, J.jsx)(`th`, {
                            style: b,
                            children: `Date of joining`
                        }), (0, J.jsx)(`th`, {
                            style: b,
                            children: `Probation ended`
                        })]
                    })
                }), (0, J.jsxs)(`tbody`, {
                    children: [f.length === 0 && (0, J.jsx)(`tr`, {
                        children: (0, J.jsxs)(`td`, {
                            colSpan: 6,
                            style: { ...x,
                                textAlign: `center`,
                                color: `var(--ink-muted)`
                            },
                            children: [`No employees match “`, o, `”.`]
                        })
                    }), f.map(e => (0, J.jsxs)(`tr`, {
                        onClick: () => g(e.uu),
                        style: {
                            cursor: `pointer`
                        },
                        children: [(0, J.jsx)(`td`, {
                            style: x,
                            onClick: e => e.stopPropagation(),
                            children: (0, J.jsx)(`input`, {
                                type: `checkbox`,
                                "aria-label": `Select ${d(e)}`,
                                checked: c.has(e.uu),
                                onChange: () => g(e.uu)
                            })
                        }), (0, J.jsx)(`td`, {
                            style: { ...x,
                                fontWeight: 600,
                                whiteSpace: `normal`,
                                overflowWrap: `anywhere`
                            },
                            children: d(e)
                        }), (0, J.jsx)(`td`, {
                            style: { ...x,
                                overflow: `hidden`,
                                textOverflow: `ellipsis`
                            },
                            children: e.employee_number || `—`
                        }), (0, J.jsx)(`td`, {
                            style: { ...x,
                                color: `var(--ink-muted)`,
                                overflow: `hidden`,
                                textOverflow: `ellipsis`
                            },
                            title: e.official_email ?? void 0,
                            children: e.official_email || `—`
                        }), (0, J.jsx)(`td`, {
                            style: x,
                            children: e.date_of_join ? a(e.date_of_join) : `—`
                        }), (0, J.jsx)(`td`, {
                            style: x,
                            children: e.probation_end_date ? a(e.probation_end_date) : `—`
                        })]
                    }, e.uu))]
                })]
            })
        })]
    })
}

function Jt({
    isLoading: e,
    isError: t,
    due: n,
    onOpen: r,
    onRetry: i
}) {
    if (e) return {
        key: `probation`,
        label: `✓ Confirm Probation`,
        disabled: !0,
        hint: `Checking probation…`,
        onClick: r
    };
    if (t || !n) return {
        key: `probation`,
        label: `↻ Confirm Probation — retry`,
        note: `Couldn’t load probation list - retry`,
        onClick: i
    };
    let a = n.length;
    return {
        key: `probation`,
        label: `✓ Confirm Probation${a>0?` (${a} due)`:``}`,
        disabled: a === 0,
        hint: `Nobody is past their probation end date`,
        note: `applies to every overdue employee, not your selection — you pick who in the next step`,
        onClick: r
    }
}

function Yt(e) {
    return `directory:segments:admin:${e}`
}

function Xt(e) {
    try {
        let t = localStorage.getItem(Yt(e));
        return t ? JSON.parse(t) : []
    } catch {
        return []
    }
}

function Zt(e, t) {
    localStorage.setItem(Yt(e), JSON.stringify(t))
}

function Qt({
    userId: e,
    current: t,
    onApply: n,
    onSaved: r
}) {
    let [i, a] = (0, q.useState)(!1), [o, s] = (0, q.useState)(``), [c, l] = (0, q.useState)(() => Xt(e)), u = (0, q.useRef)(null);
    (0, q.useEffect)(() => {
        if (!i) return;

        function e(e) {
            u.current && !u.current.contains(e.target) && a(!1)
        }
        let t = setTimeout(() => document.addEventListener(`mousedown`, e), 0);
        return () => {
            clearTimeout(t), document.removeEventListener(`mousedown`, e)
        }
    }, [i]);

    function d(t) {
        l(t), Zt(e, t)
    }

    function f() {
        let e = o.trim();
        if (!e) return;
        let n = {
            id: crypto.randomUUID(),
            name: e,
            ...t()
        };
        d([...c.filter(t => t.name !== e), n]), s(``), r ?.(e), a(!1)
    }
    return (0, J.jsxs)(`div`, {
        style: {
            position: `relative`
        },
        ref: u,
        children: [(0, J.jsx)(`button`, {
            className: `btn bs bsm k2-bar-ico`,
            title: `Smart segments`,
            "aria-label": `Smart segments`,
            onClick: () => a(e => !e),
            children: `★`
        }), i && (0, J.jsxs)(`div`, {
            className: `qa-menu`,
            style: {
                position: `absolute`,
                top: `calc(100% + 6px)`,
                right: 0,
                width: 260,
                padding: 10
            },
            children: [(0, J.jsx)(`div`, {
                style: {
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: `.04em`,
                    textTransform: `uppercase`,
                    color: `var(--ink-muted)`,
                    marginBottom: 6
                },
                children: `Save current view`
            }), (0, J.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 6,
                    marginBottom: 10
                },
                children: [(0, J.jsx)(`input`, {
                    className: `f-input`,
                    style: {
                        flex: 1
                    },
                    placeholder: `Name this segment…`,
                    value: o,
                    autoFocus: !0,
                    onChange: e => s(e.target.value),
                    onKeyDown: e => {
                        e.key === `Enter` && f()
                    }
                }), (0, J.jsx)(`button`, {
                    className: `btn bp bsm`,
                    disabled: !o.trim(),
                    onClick: f,
                    children: `Save`
                })]
            }), (0, J.jsx)(`div`, {
                style: {
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: `.04em`,
                    textTransform: `uppercase`,
                    color: `var(--ink-muted)`,
                    marginBottom: 6
                },
                children: `Saved segments`
            }), c.length === 0 ? (0, J.jsx)(`div`, {
                style: {
                    fontSize: 12,
                    color: `var(--ink-muted)`,
                    padding: `4px 0`
                },
                children: `No saved segments yet.`
            }) : c.map(e => (0, J.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 6,
                    padding: `4px 0`
                },
                children: [(0, J.jsxs)(`button`, {
                    className: `btn bs bxs`,
                    style: {
                        flex: 1,
                        textAlign: `left`
                    },
                    onClick: () => {
                        n(e), a(!1)
                    },
                    children: [`⭐ `, e.name]
                }), (0, J.jsx)(`button`, {
                    className: `d2-person-act`,
                    title: `Delete ${e.name}`,
                    onClick: () => d(c.filter(t => t.id !== e.id)),
                    children: `✕`
                })]
            }, e.id))]
        })]
    })
}
var $t = U({
    custom_fields: G(U({
        key: W(),
        name: W().default(``),
        type: W().default(``),
        options: G(W()).default([]),
        required: ne().default(!1)
    }))
});

function en() {
    return u({
        queryKey: [`directory`, `custom-fields`],
        queryFn: async () => {
            let e = await f(`/kapi/v1/company/profile/custom-fields/`);
            return $t.parse(e.data).custom_fields
        },
        staleTime: 3e5
    })
}

function tn(e, t) {
    return e.mode === `all` ? {
        select_all: !0,
        exclude_uuids: e.excluded.map(String),
        filters: t.filters,
        search: t.search,
        show_inactive: t.show_inactive
    } : {
        uuids: e.selected.map(String)
    }
}

function nn(e, t) {
    return f(e, {
        method: `POST`,
        body: JSON.stringify(t)
    })
}

function rn() {
    let e = l();
    return d({
        mutationFn: e => nn(`/kapi/v1/company/directory/bulk-delete/`, e),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`directory`, `employees`]
        })
    })
}

function an() {
    let e = l();
    return d({
        mutationFn: e => nn(`/kapi/v1/company/directory/bulk-mail/`, e),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`directory`, `employees`]
        })
    })
}

function on() {
    return u({
        queryKey: [`directory`, `probation`],
        queryFn: async () => (await f(`/kapi/v1/company/directory/probation/`)).data
    })
}

function sn() {
    let e = l();
    return d({
        mutationFn: e => nn(`/kapi/v1/company/directory/probation/`, e ? {
            uuids: e
        } : {}),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [`directory`, `employees`]
            }), e.invalidateQueries({
                queryKey: [`directory`, `probation`]
            })
        }
    })
}

function cn() {
    let e = l();
    return d({
        mutationFn: e => nn(`/kapi/v1/company/directory/bulk-edit/`, { ...e.target,
            updates: e.updates
        }),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`directory`, `employees`]
        })
    })
}

function ln() {
    let e = l();
    return d({
        mutationFn: async e => {
            let t = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]*)/) ?.[1] ?? ``,
                n = new FormData;
            n.append(`csv_file`, e);
            let r = await fetch(`/kapi/v1/company/directory/import/`, {
                    method: `POST`,
                    headers: {
                        "X-CSRFToken": decodeURIComponent(t)
                    },
                    credentials: `include`,
                    body: n
                }),
                i = await r.json().catch(() => null);
            if (!r.ok || i ?.status !== `success`) throw Error(i ?.error ?.message || i ?.message || `Import failed`);
            return i.data
        },
        onSuccess: () => e.invalidateQueries({
            queryKey: [`directory`, `employees`]
        })
    })
}
var un = {
    "employee-id": `/kapi/v1/company/directory/employee-id-update/`,
    "last-working-day": `/kapi/v1/company/directory/last-working-day-update/`
};

function dn(e) {
    let t = e === `employee-id` ? `bulk_update_employee_number.xlsx` : `bulk_update_last_working_day.xlsx`;
    return st(`${un[e]}template/`, t)
}

function fn(e) {
    let t = l();
    return d({
        mutationFn: async t => {
            let n = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]*)/) ?.[1] ?? ``,
                r = new FormData;
            r.append(`csv_file`, t);
            let i = await fetch(`${un[e]}`, {
                    method: `POST`,
                    headers: {
                        "X-CSRFToken": decodeURIComponent(n)
                    },
                    credentials: `include`,
                    body: r
                }),
                a = await i.json().catch(() => null);
            if (!i.ok || a ?.status !== `success`) throw Error(a ?.error ?.message || a ?.message || `Update failed`);
            let o = a.data ?? {};
            return {
                processed: o.processed ?? 0,
                updated: o.updated ?? 0,
                missed: o.missed ?? {}
            }
        },
        onSuccess: () => t.invalidateQueries({
            queryKey: [`directory`, `employees`]
        })
    })
}
var pn = [{
        key: `department`,
        label: `Department`
    }, {
        key: `sub_department`,
        label: `Sub Department`
    }, {
        key: `manager`,
        label: `Reporting Manager`
    }, {
        key: `secondary_manager`,
        label: `Secondary Manager`
    }, {
        key: `designation`,
        label: `Designation`
    }, {
        key: `grade`,
        label: `Grade`
    }, {
        key: `location`,
        label: `Location`
    }, {
        key: `employee_status`,
        label: `Employee Status`
    }, {
        key: `employee_type`,
        label: `Employee Type`
    }, {
        key: `probation`,
        label: `Probation Status`
    }],
    mn = {
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: `.06em`,
        textTransform: `uppercase`,
        color: `var(--ink-muted)`,
        marginBottom: 8
    };

function hn(e) {
    if (!e) return ``;
    let [t, n, r] = e.split(`-`);
    return `${r}/${n}/${t}`
}
var gn = new Set([`manager`, `secondary_manager`]),
    _n = 10;

function vn(e, t) {
    let n = t.toLowerCase().trim();
    return n ? e.label.toLowerCase().includes(n) || (e.number ?? ``).toLowerCase() === n || (e.email ?? ``).toLowerCase() === n : !1
}

function yn({
    id: e,
    label: t,
    options: n,
    value: r,
    onChange: i
}) {
    let a = (0, q.useId)(),
        o = (0, q.useMemo)(() => n.find(e => e.value === r), [n, r]),
        [s, c] = (0, q.useState)(``),
        [l, u] = (0, q.useState)(!1),
        [d, f] = (0, q.useState)(0),
        p = (0, q.useRef)(null),
        m = (0, q.useMemo)(() => l ? n.filter(e => vn(e, s)) : [], [n, s, l]),
        h = m.slice(0, _n),
        g = l && s.trim() !== ``;
    (0, q.useEffect)(() => {
        if (!l) return;
        let e = e => {
            p.current ?.contains(e.target) || u(!1)
        };
        return document.addEventListener(`mousedown`, e), () => document.removeEventListener(`mousedown`, e)
    }, [l]), (0, q.useEffect)(() => {
        g && document.getElementById(`${a}-${d}`) ?.scrollIntoView ?.({
            block: `nearest`
        })
    }, [g, d, a]);
    let _ = e => {
        i(e.value), u(!1)
    };
    return (0, J.jsxs)(`div`, {
        className: `d2-field`,
        ref: p,
        style: {
            position: `relative`
        },
        children: [(0, J.jsxs)(`span`, {
            id: `${e}-lbl`,
            children: [t, ` `, (0, J.jsx)(`span`, {
                style: {
                    color: `var(--ink-subtle)`,
                    fontWeight: 400
                },
                children: `optional`
            })]
        }), (0, J.jsxs)(`div`, {
            style: {
                position: `relative`
            },
            children: [(0, J.jsx)(`input`, {
                id: e,
                className: `f-input`,
                type: `text`,
                role: `combobox`,
                autoComplete: `off`,
                "aria-labelledby": `${e}-lbl`,
                "aria-describedby": `bulk-edit-hint`,
                "aria-expanded": g,
                "aria-controls": a,
                "aria-autocomplete": `list`,
                "aria-activedescendant": g && h[d] ? `${a}-${d}` : void 0,
                placeholder: `Type a name, Emp ID or email`,
                value: l ? s : o ?.label ?? ``,
                style: r ? {
                    paddingRight: 30
                } : void 0,
                onFocus: () => {
                    c(``), u(!0), f(0)
                },
                onClick: () => {
                    l || (c(``), u(!0), f(0))
                },
                onChange: e => {
                    let t = e.target.value,
                        n = o ?.label ?? ``;
                    c(!l && n && t.startsWith(n) ? t.slice(n.length) : t), u(!0), f(0)
                },
                onKeyDown: e => {
                    e.key === `ArrowDown` ? (e.preventDefault(), f(e => Math.min(e + 1, Math.max(h.length - 1, 0)))) : e.key === `ArrowUp` ? (e.preventDefault(), f(e => Math.max(e - 1, 0))) : e.key === `Enter` ? g && h[d] && (e.preventDefault(), _(h[d])) : e.key === `Escape` && u(!1)
                },
                onBlur: () => u(!1)
            }), r && (0, J.jsx)(`button`, {
                type: `button`,
                "aria-label": `Clear ${t}`,
                title: `Clear`,
                onMouseDown: e => e.preventDefault(),
                onClick: () => {
                    i(``), c(``), u(!1)
                },
                style: {
                    position: `absolute`,
                    right: 6,
                    top: `50%`,
                    transform: `translateY(-50%)`,
                    background: `none`,
                    border: 0,
                    cursor: `pointer`,
                    color: `var(--ink-muted)`,
                    fontSize: 13,
                    padding: 4
                },
                children: `✕`
            })]
        }), g && (0, J.jsxs)(`div`, {
            id: a,
            role: `listbox`,
            "aria-label": t,
            className: `std-funpop`,
            onMouseDown: e => e.preventDefault(),
            style: {
                position: `absolute`,
                top: `100%`,
                left: 0,
                right: 0,
                maxWidth: `none`,
                maxHeight: 260,
                marginTop: 2
            },
            children: [h.map((e, t) => (0, J.jsxs)(`div`, {
                id: `${a}-${t}`,
                role: `option`,
                "aria-selected": t === d,
                className: `std-funpop-item`,
                style: {
                    display: `block`,
                    background: t === d ? `rgba(91,91,255,.1)` : void 0
                },
                onMouseEnter: () => f(t),
                onMouseDown: t => {
                    t.preventDefault(), _(e)
                },
                children: [(0, J.jsx)(`div`, {
                    style: {
                        fontWeight: 600
                    },
                    children: e.label
                }), e.number && (0, J.jsx)(`div`, {
                    style: {
                        fontSize: 11,
                        color: `var(--ink-muted)`
                    },
                    children: e.number
                })]
            }, e.value)), h.length === 0 && (0, J.jsxs)(`div`, {
                role: `presentation`,
                style: {
                    padding: `8px 9px`,
                    fontSize: 12.5,
                    color: `var(--ink-muted)`
                },
                children: [`No employee matches “`, s.trim(), `”.`]
            }), m.length > h.length && (0, J.jsxs)(`div`, {
                role: `presentation`,
                style: {
                    padding: `6px 9px`,
                    fontSize: 11.5,
                    color: `var(--ink-muted)`
                },
                children: [`Showing `, h.length, ` of `, m.length, `. Keep typing to narrow.`]
            })]
        })]
    })
}

function bn({
    count: e,
    options: t,
    optionsState: n = `ready`,
    onRetryOptions: r,
    saving: i,
    onClose: a,
    onApply: o,
    quickActions: s,
    canEditFields: c = !0
}) {
    let [l, u] = (0, q.useState)({}), [d, f] = (0, q.useState)(``), p = {};
    for (let e of pn) l[e.key] && (p[e.key] = l[e.key]);
    let m = Object.keys(p).length;
    d && (p.effective_date = hn(d));
    let h = e > 0 && m > 0 && !!t,
        g = t ? pn.filter(e => t[e.key].length > 0) : [],
        _ = !!s && s.length > 0;
    return (0, J.jsx)(`div`, {
        className: `d2-modal-overlay`,
        onMouseDown: a,
        children: (0, J.jsxs)(`div`, {
            className: `d2-modal`,
            role: `dialog`,
            "aria-modal": `true`,
            "aria-label": `Bulk Action`,
            style: {
                maxWidth: 760
            },
            onMouseDown: e => e.stopPropagation(),
            children: [(0, J.jsxs)(`div`, {
                className: `d2-modal-head`,
                children: [(0, J.jsx)(`span`, {
                    children: `✎ Bulk Action`
                }), (0, J.jsx)(`button`, {
                    className: `d2-modal-x`,
                    onClick: a,
                    "aria-label": `Close`,
                    children: `✕`
                })]
            }), (0, J.jsxs)(`div`, {
                className: `d2-modal-body`,
                children: [(0, J.jsx)(`div`, {
                    style: {
                        fontSize: 12.5,
                        color: `var(--ink-muted)`,
                        marginBottom: 10
                    },
                    children: `Run an action on, or edit fields for, the selected employees.`
                }), (0, J.jsx)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 12,
                        marginBottom: 12
                    },
                    children: (0, J.jsxs)(`span`, {
                        className: `chip cn`,
                        style: {
                            fontSize: 12
                        },
                        children: [(0, J.jsx)(`b`, {
                            children: e
                        }), `\xA0Employee`, e === 1 ? `` : `s`, ` Selected`]
                    })
                }), _ && (0, J.jsxs)(J.Fragment, {
                    children: [(0, J.jsx)(`div`, {
                        style: mn,
                        id: `bulk-quick-lbl`,
                        children: `Quick actions`
                    }), (0, J.jsx)(`div`, {
                        role: `group`,
                        "aria-labelledby": `bulk-quick-lbl`,
                        style: {
                            display: `flex`,
                            flexWrap: `wrap`,
                            gap: 8,
                            marginBottom: 6
                        },
                        "data-testid": `bulk-quick-actions`,
                        children: s.map(e => (0, J.jsx)(`button`, {
                            type: `button`,
                            className: `btn ${e.danger?`br`:`bs`} bsm`,
                            disabled: e.disabled,
                            title: e.disabled ? e.hint : e.note,
                            onClick: e.onClick,
                            children: e.label
                        }, e.key))
                    }), (0, J.jsx)(`div`, {
                        style: {
                            fontSize: 11.5,
                            color: `var(--ink-muted)`,
                            marginBottom: 16
                        },
                        "data-testid": `bulk-quick-notes`,
                        children: Array.from(s.reduce((e, t) => {
                            let n = t.disabled ? t.hint : t.note;
                            return n && e.set(n, [...e.get(n) ?? [], t.label.replace(/^\W+\s*/, ``)]), e
                        }, new Map)).map(([e, t]) => (0, J.jsxs)(`div`, {
                            children: [t.join(`, `), `: `, e]
                        }, e))
                    })]
                }), c && (0, J.jsxs)(J.Fragment, {
                    children: [_ && (0, J.jsx)(`div`, {
                        style: mn,
                        children: `Edit fields`
                    }), t ? (0, J.jsxs)(J.Fragment, {
                        children: [(0, J.jsx)(`div`, {
                            id: `bulk-edit-hint`,
                            style: {
                                fontSize: 11.5,
                                color: `var(--ink-muted)`,
                                marginBottom: 10
                            },
                            children: `Apply the same changes to the selected employees. Leave a field blank to keep its current value.`
                        }), (0, J.jsxs)(`label`, {
                            className: `d2-field`,
                            style: {
                                marginBottom: 12,
                                maxWidth: 260
                            },
                            children: [(0, J.jsxs)(`span`, {
                                children: [`Effective Date `, (0, J.jsx)(`span`, {
                                    style: {
                                        color: `var(--ink-subtle)`,
                                        fontWeight: 400
                                    },
                                    children: `optional`
                                })]
                            }), (0, J.jsx)(`input`, {
                                type: `date`,
                                className: `f-input`,
                                value: d,
                                onChange: e => f(e.target.value)
                            })]
                        }), (0, J.jsx)(`div`, {
                            className: `d2-form-grid`,
                            children: g.map(e => gn.has(e.key) ? (0, J.jsx)(yn, {
                                id: `bulk-edit-${e.key}`,
                                label: e.label,
                                options: t[e.key],
                                value: l[e.key] ?? ``,
                                onChange: t => u(n => ({ ...n,
                                    [e.key]: t
                                }))
                            }, e.key) : (0, J.jsxs)(`label`, {
                                className: `d2-field`,
                                children: [(0, J.jsxs)(`span`, {
                                    children: [e.label, ` `, (0, J.jsx)(`span`, {
                                        style: {
                                            color: `var(--ink-subtle)`,
                                            fontWeight: 400
                                        },
                                        children: `optional`
                                    })]
                                }), (0, J.jsxs)(`select`, {
                                    className: `f-input f-select`,
                                    "aria-describedby": `bulk-edit-hint`,
                                    value: l[e.key] ?? ``,
                                    onChange: t => u(n => ({ ...n,
                                        [e.key]: t.target.value
                                    })),
                                    children: [(0, J.jsx)(`option`, {
                                        value: ``,
                                        "aria-label": `No change`
                                    }), t[e.key].map(e => (0, J.jsx)(`option`, {
                                        value: e.value,
                                        children: e.label
                                    }, e.value))]
                                })]
                            }, e.key))
                        })]
                    }) : (0, J.jsx)(`div`, {
                        style: {
                            fontSize: 12.5,
                            color: `var(--ink-muted)`,
                            margin: `6px 0 16px`
                        },
                        "data-testid": `bulk-fields-state`,
                        children: n === `error` ? (0, J.jsxs)(J.Fragment, {
                            children: [`Couldn’t load the fields. `, r && (0, J.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                onClick: r,
                                children: `Retry`
                            })]
                        }) : `Loading fields…`
                    })]
                }), (0, J.jsxs)(`div`, {
                    className: `d2-modal-foot`,
                    children: [(0, J.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: a,
                        children: c ? `Cancel` : `Close`
                    }), c && (0, J.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        disabled: !h || i,
                        onClick: () => o(p),
                        children: i ? `Saving…` : `Save changes`
                    })]
                })]
            })]
        })
    })
}
var xn = [{
    id: `email`,
    label: `Email`,
    icon: `✉`
}, {
    id: `whatsapp`,
    label: `WhatsApp`,
    icon: `🟢`
}, {
    id: `sms`,
    label: `SMS`,
    icon: `💬`
}];

function Sn({
    name: e,
    onClose: t,
    onSend: n
}) {
    let r = !e,
        [i, a] = (0, q.useState)(``),
        [o, s] = (0, q.useState)(`email`),
        c = o === `whatsapp` || o === `sms`;
    return (0, J.jsx)(`div`, {
        className: `d2-modal-overlay`,
        onMouseDown: t,
        children: (0, J.jsxs)(`div`, {
            className: `d2-modal`,
            style: {
                maxWidth: 440
            },
            onMouseDown: e => e.stopPropagation(),
            children: [(0, J.jsxs)(`div`, {
                className: `d2-modal-head`,
                children: [(0, J.jsx)(`span`, {
                    children: `✉ Send KredFlow invitation link`
                }), (0, J.jsx)(`button`, {
                    className: `d2-modal-x`,
                    onClick: t,
                    "aria-label": `Close`,
                    children: `✕`
                })]
            }), (0, J.jsxs)(`div`, {
                className: `d2-modal-body`,
                children: [(0, J.jsx)(`div`, {
                    style: {
                        fontSize: 12,
                        color: `var(--ink-muted)`,
                        marginBottom: 10
                    },
                    children: r ? `Invite a new employee to set up their KredFlow account.` : (0, J.jsxs)(J.Fragment, {
                        children: [`Re-invite `, (0, J.jsx)(`b`, {
                            children: e
                        }), ` to finish signing in.`]
                    })
                }), r && (0, J.jsxs)(`label`, {
                    className: `d2-field`,
                    style: {
                        marginBottom: 12
                    },
                    children: [(0, J.jsx)(`span`, {
                        children: c ? `Employee mobile number` : `Employee name or email`
                    }), (0, J.jsx)(`input`, {
                        className: `f-input`,
                        type: c ? `tel` : `text`,
                        value: i,
                        onChange: e => a(e.target.value),
                        placeholder: c ? `e.g. +91 98765 43210` : `e.g. priya@company.com`,
                        autoFocus: !0
                    })]
                }), (0, J.jsx)(`div`, {
                    style: {
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: `.04em`,
                        textTransform: `uppercase`,
                        color: `var(--ink-muted)`,
                        marginBottom: 8
                    },
                    children: `Send via`
                }), (0, J.jsx)(`div`, {
                    role: `radiogroup`,
                    style: {
                        display: `flex`,
                        gap: 8
                    },
                    children: xn.map(e => {
                        let t = o === e.id;
                        return (0, J.jsxs)(`button`, {
                            type: `button`,
                            role: `radio`,
                            "aria-checked": t,
                            onClick: () => s(e.id),
                            className: `d2-fchip${t?` on`:``}`,
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                gap: 6
                            },
                            children: [(0, J.jsx)(`span`, {
                                children: e.icon
                            }), e.label]
                        }, e.id)
                    })
                }), (0, J.jsxs)(`div`, {
                    className: `d2-modal-foot`,
                    children: [(0, J.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: t,
                        children: `Cancel`
                    }), (0, J.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        onClick: () => {
                            let r = xn.find(e => e.id === o) ?.label ?? `Email`;
                            n(e || i.trim() || `new employee`, [r]), t()
                        },
                        children: `Send invitation`
                    })]
                })]
            })]
        })
    })
}
var Cn = [{
    key: `import`,
    label: `Import employees`
}, {
    key: `employee-id`,
    label: `Update Employee ID`
}, {
    key: `last-working-day`,
    label: `Update Last Working Day`
}];

function wn({
    onClose: e,
    onImported: t
}) {
    let [n, r] = (0, q.useState)(`import`), [i, a] = (0, q.useState)(null), [o, s] = (0, q.useState)(null), c = (0, q.useRef)(null), l = ln(), [u, d] = (0, q.useState)(!1), f = l.isPending || u;

    function p(e) {
        s(null), a(e.target.files ?.[0] ?? null)
    }
    async function m() {
        if (i) {
            s(null);
            try {
                let n = await l.mutateAsync(i);
                t(n.queued ? `${i.name} queued for import — you'll see the new employees shortly.` : `${n.created} employee${n.created===1?``:`s`} imported from ${i.name}.`), e()
            } catch (e) {
                s(e instanceof Error ? e.message : `Import failed`)
            }
        }
    }

    function h(e) {
        r(e), a(null), s(null)
    }
    return (0, J.jsx)(`div`, {
        className: `d2-modal-overlay`,
        onMouseDown: e,
        children: (0, J.jsxs)(`div`, {
            className: `d2-modal`,
            style: {
                maxWidth: 560
            },
            onMouseDown: e => e.stopPropagation(),
            children: [(0, J.jsxs)(`div`, {
                className: `d2-modal-head`,
                children: [(0, J.jsx)(`span`, {
                    children: `⬆ Import employees`
                }), (0, J.jsx)(`button`, {
                    className: `d2-modal-x`,
                    onClick: e,
                    "aria-label": `Close`,
                    children: `✕`
                })]
            }), (0, J.jsxs)(`div`, {
                className: `d2-modal-body`,
                children: [(0, J.jsx)(`div`, {
                    role: `radiogroup`,
                    "aria-label": `Import type`,
                    style: {
                        display: `flex`,
                        gap: 14,
                        marginBottom: 12,
                        flexWrap: `wrap`,
                        fontSize: 12
                    },
                    children: Cn.map(e => (0, J.jsxs)(`label`, {
                        style: {
                            display: `flex`,
                            gap: 5,
                            alignItems: `center`,
                            cursor: `pointer`
                        },
                        children: [(0, J.jsx)(`input`, {
                            type: `radio`,
                            name: `import-mode`,
                            checked: n === e.key,
                            disabled: f,
                            onChange: () => h(e.key)
                        }), e.label]
                    }, e.key))
                }), n === `import` ? (0, J.jsxs)(J.Fragment, {
                    children: [(0, J.jsx)(`div`, {
                        style: {
                            fontSize: 12,
                            color: `var(--ink-muted)`,
                            marginBottom: 10
                        },
                        children: `Upload a filled-in employee file, then commit. Use the sample as your template.`
                    }), (0, J.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            gap: 8,
                            marginBottom: 10,
                            alignItems: `center`,
                            flexWrap: `wrap`
                        },
                        children: [(0, J.jsx)(`input`, {
                            ref: c,
                            type: `file`,
                            accept: `.xlsx,.xls,.csv`,
                            onChange: p,
                            disabled: l.isPending,
                            style: {
                                display: `none`
                            },
                            "aria-label": `Employee file`,
                            "data-testid": `import-file-input`
                        }), (0, J.jsxs)(`button`, {
                            type: `button`,
                            className: `btn bp bsm`,
                            onClick: () => c.current ?.click(),
                            disabled: l.isPending,
                            children: [`⬆ `, i ? `Change file` : `Upload Excel Sheet`]
                        }), (0, J.jsx)(`span`, {
                            style: {
                                fontSize: 11,
                                color: `var(--ink-muted)`
                            },
                            children: `.xlsx, .xls or .csv`
                        }), (0, J.jsx)(`a`, {
                            className: `btn bs bxs`,
                            href: `/kapi/v1/company/directory/import/`,
                            download: !0,
                            style: {
                                marginLeft: `auto`,
                                textDecoration: `none`
                            },
                            children: `⬇ Download sample (XLSX)`
                        })]
                    }), i && (0, J.jsxs)(`div`, {
                        style: {
                            marginTop: 10,
                            fontSize: 12
                        },
                        children: [(0, J.jsx)(`span`, {
                            className: `chip cp`,
                            children: (0, J.jsx)(`b`, {
                                children: i.name
                            })
                        }), (0, J.jsx)(`span`, {
                            style: {
                                color: `var(--ink-muted)`,
                                marginLeft: 8
                            },
                            children: l.isPending ? `importing…` : `ready to import`
                        })]
                    }), o && (0, J.jsx)(`div`, {
                        style: {
                            marginTop: 10,
                            fontSize: 12,
                            color: `var(--danger, #d33)`
                        },
                        children: o
                    }), (0, J.jsxs)(`div`, {
                        className: `d2-modal-foot`,
                        children: [(0, J.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bsm`,
                            onClick: e,
                            disabled: l.isPending,
                            children: `Cancel`
                        }), (0, J.jsx)(`button`, {
                            type: `button`,
                            className: `btn bp bsm`,
                            disabled: !i || l.isPending,
                            onClick: m,
                            children: l.isPending ? `Importing…` : `Import`
                        })]
                    })]
                }) : (0, J.jsx)(En, {
                    mode: n,
                    onClose: e,
                    onImported: t,
                    onBusyChange: d
                }, n)]
            })]
        })
    })
}
var Tn = {
    "employee-id": `Employees ID updated successfully.`,
    "last-working-day": `Last working day updated successfully.`
};

function En({
    mode: e,
    onClose: t,
    onImported: n,
    onBusyChange: r
}) {
    let [i, a] = (0, q.useState)(null), [o, s] = (0, q.useState)(null), [c, l] = (0, q.useState)(null), u = fn(e);
    (0, q.useEffect)(() => {
        r(u.isPending)
    }, [u.isPending, r]);
    async function d() {
        s(null);
        try {
            await dn(e)
        } catch (e) {
            s(e instanceof Error ? e.message : `Download failed`)
        }
    }

    function f(e) {
        s(null), l(null), a(e.target.files ?.[0] ?? null)
    }
    async function p() {
        if (i) {
            s(null), l(null);
            try {
                let r = await u.mutateAsync(i);
                Object.keys(r.missed).length > 0 ? l(r) : (n(Tn[e]), t())
            } catch (e) {
                s(e instanceof Error ? e.message : `Update failed`)
            }
        }
    }
    let m = c ? Object.entries(c.missed) : [];
    return (0, J.jsxs)(J.Fragment, {
        children: [(0, J.jsx)(`div`, {
            style: {
                fontSize: 12,
                color: `var(--ink-muted)`,
                marginBottom: 10
            },
            children: `Download the template, fill it in, then upload it.`
        }), (0, J.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                marginBottom: 10,
                alignItems: `center`,
                flexWrap: `wrap`
            },
            children: [(0, J.jsx)(`input`, {
                type: `file`,
                accept: `.xlsx,.xls,.csv`,
                onChange: f,
                disabled: u.isPending,
                style: {
                    fontSize: 12
                }
            }), (0, J.jsx)(`button`, {
                type: `button`,
                className: `btn bs bxs`,
                onClick: d,
                style: {
                    marginLeft: `auto`
                },
                children: `⬇ Download template`
            })]
        }), i && (0, J.jsxs)(`div`, {
            style: {
                marginTop: 10,
                fontSize: 12
            },
            children: [(0, J.jsx)(`span`, {
                className: `chip cp`,
                children: (0, J.jsx)(`b`, {
                    children: i.name
                })
            }), (0, J.jsx)(`span`, {
                style: {
                    color: `var(--ink-muted)`,
                    marginLeft: 8
                },
                children: u.isPending ? `updating…` : `ready to update`
            })]
        }), o && (0, J.jsx)(`div`, {
            style: {
                marginTop: 10,
                fontSize: 12,
                color: `var(--danger, #d33)`
            },
            children: o
        }), c && (0, J.jsxs)(`div`, {
            style: {
                marginTop: 10,
                fontSize: 12
            },
            children: [c.updated > 0 && (0, J.jsxs)(`div`, {
                style: {
                    marginBottom: 6
                },
                children: [`Number of employees updated: `, c.updated]
            }), (0, J.jsxs)(`table`, {
                style: {
                    width: `100%`,
                    borderCollapse: `collapse`
                },
                "aria-label": `Rows with errors`,
                children: [(0, J.jsx)(`thead`, {
                    children: (0, J.jsxs)(`tr`, {
                        children: [(0, J.jsx)(`th`, {
                            style: {
                                textAlign: `left`,
                                padding: `4px 6px`,
                                borderBottom: `1px solid var(--border, #ddd)`
                            },
                            children: `Row`
                        }), (0, J.jsx)(`th`, {
                            style: {
                                textAlign: `left`,
                                padding: `4px 6px`,
                                borderBottom: `1px solid var(--border, #ddd)`
                            },
                            children: `Error`
                        })]
                    })
                }), (0, J.jsx)(`tbody`, {
                    children: m.map(([e, t]) => (0, J.jsxs)(`tr`, {
                        children: [(0, J.jsx)(`td`, {
                            style: {
                                padding: `4px 6px`
                            },
                            children: e
                        }), (0, J.jsx)(`td`, {
                            style: {
                                padding: `4px 6px`,
                                color: `var(--danger, #d33)`
                            },
                            children: t
                        })]
                    }, e))
                })]
            })]
        }), (0, J.jsxs)(`div`, {
            className: `d2-modal-foot`,
            children: [(0, J.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: t,
                disabled: u.isPending,
                children: c ? `Close` : `Cancel`
            }), (0, J.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                disabled: !i || u.isPending,
                onClick: p,
                children: u.isPending ? `Updating…` : `Update`
            })]
        })]
    })
}
var Dn = [{
        value: `9`,
        label: `Diploma`
    }, {
        value: `10`,
        label: `Under Graduation`
    }, {
        value: `11`,
        label: `Post Graduation`
    }, {
        value: `12`,
        label: `Certification`
    }, {
        value: `18`,
        label: `Doctorate`
    }, {
        value: `19`,
        label: `Pre University`
    }, {
        value: `20`,
        label: `Other Education`
    }],
    On = {
        READY: `Ready`,
        UPLOADED: `Uploaded`,
        SKIPPED_DUPLICATE: `Skipped (duplicate)`,
        UNMATCHED: `Not matched`,
        REJECTED: `Rejected`,
        FAILED: `Failed`
    },
    kn = `/kapi/v1/company/directory/documents/bulk-upload/`;
async function An(e, t) {
    return (await f(`${kn}check/`, {
        method: `POST`,
        body: JSON.stringify({ ...e,
            files: t.map(e => ({
                name: e.name,
                size: e.size,
                content_type: e.type
            }))
        })
    })).data
}
async function jn(e, t) {
    let n = new FormData;
    n.append(`category`, e.category), e.doc_type && n.append(`doc_type`, e.doc_type), n.append(`on_duplicate`, e.on_duplicate);
    for (let e of t) n.append(`files`, e, e.name);
    return (await f(kn, {
        method: `POST`,
        body: n
    })).data
}

function Mn(e) {
    let t = [],
        n = [],
        r = 0;
    for (let i = 0; i < e.length; i++)(n.length >= 10 || n.length > 0 && r + e[i] > 8388608) && (t.push(n), n = [], r = 0), n.push(i), r += e[i];
    return n.length && t.push(n), t
}

function Nn(e) {
    return e.reduce((e, t) => (e[t.outcome] = (e[t.outcome] ?? 0) + 1, e), {})
}

function Pn(e) {
    return `"${(/^[=+\-@\t\r]/.test(e)?`'${e}`:e).replace(/"/g,`""`)}"`
}

function Fn(e) {
    let t = [`File`, `Outcome`, `Employee`, `Employee ID`, `Title`, `Reason`],
        n = e.map(e => [e.name, On[e.outcome] ?? e.outcome, e.employee ?.name ?? ``, e.employee ?.employee_number ?? ``, e.title ?? ``, e.reason ?? ``].map(Pn).join(`,`));
    return [t.map(Pn).join(`,`), ...n].join(`\r
`)
}
var In = [`FEATURE_NOT_IN_PLAN`, `SUBSCRIPTION_EXPIRED`, `SEATS_EXCEEDED`, `ENTITLEMENT_CHECK_FAILED`, `UNAUTHORIZED`, `SESSION_EXPIRED`, `COMPANY_SUSPENDED`, `FORBIDDEN`],
    Ln = e => e instanceof p && (In.includes(e.code) || e.status === 429 || e.status === 401);

function Rn({
    onClose: e,
    onDone: t
}) {
    let [n, r] = (0, q.useState)(`work`), [i, a] = (0, q.useState)(`12`), [o, s] = (0, q.useState)(`skip`), [c, l] = (0, q.useState)([]), [u, d] = (0, q.useState)([]), [f, p] = (0, q.useState)(`setup`), [m, h] = (0, q.useState)(!1), [g, _] = (0, q.useState)(0), [v, y] = (0, q.useState)(0), [b, x] = (0, q.useState)(null), S = {
        category: n,
        on_duplicate: o,
        ...n === `certificate` ? {
            doc_type: i
        } : {}
    };

    function C(e) {
        let t = Array.from(e.target.files ?? []);
        if (x(null), d([]), p(`setup`), t.length > 500) {
            l([]), x(`Choose at most 500 files per run.`);
            return
        }
        l(t)
    }
    async function w() {
        if (c.length) {
            h(!0), x(null);
            try {
                d((await An(S, c)).rows), p(`checked`)
            } catch (e) {
                x(e instanceof Error ? e.message : `Could not check the files`)
            } finally {
                h(!1)
            }
        }
    }
    async function T() {
        let e = u.map((e, t) => e.outcome === `READY` ? t : -1).filter(e => e >= 0);
        if (!e.length) return;
        p(`uploading`), h(!0), x(null), _(0), y(e.length);
        let n = [...u],
            r = Mn(e.map(e => c[e].size)),
            i = 0;
        for (let t of r) {
            let r = t.map(t => e[t]);
            try {
                let e = await jn(S, r.map(e => c[e]));
                if (e.rows.length !== r.length) throw Error(`The answer did not match the files sent.`);
                r.forEach((t, r) => {
                    n[t] = e.rows[r]
                })
            } catch (t) {
                let i = t instanceof Error ? t.message : `The request failed`;
                if (Ln(t)) {
                    for (let t of e) n[t].outcome === `READY` && (n[t] = { ...n[t],
                        outcome: `FAILED`,
                        reason: `Not sent. ${i}`
                    });
                    x(i);
                    break
                }
                r.forEach(e => {
                    n[e] = { ...n[e],
                        outcome: `FAILED`,
                        reason: i
                    }
                })
            }
            i += t.length, _(i), d([...n])
        }
        d(n), h(!1), p(`done`);
        let a = Nn(n);
        a.UPLOADED && t(`${a.UPLOADED} document${a.UPLOADED===1?``:`s`} uploaded.`)
    }

    function E() {
        let e = URL.createObjectURL(new Blob([`﻿` + Fn(u)], {
                type: `text/csv;charset=utf-8`
            })),
            t = document.createElement(`a`);
        t.href = e, t.download = `bulk-documents-report.csv`, document.body.appendChild(t), t.click(), t.remove(), URL.revokeObjectURL(e)
    }
    let D = Nn(u),
        O = D.READY ?? 0,
        k = f === `uploading`;
    return (0, J.jsx)(`div`, {
        className: `d2-modal-overlay`,
        onMouseDown: k ? void 0 : e,
        children: (0, J.jsxs)(`div`, {
            className: `d2-modal`,
            role: `dialog`,
            "aria-modal": `true`,
            "aria-label": `Upload documents`,
            style: {
                maxWidth: 760
            },
            onMouseDown: e => e.stopPropagation(),
            children: [(0, J.jsxs)(`div`, {
                className: `d2-modal-head`,
                children: [(0, J.jsx)(`span`, {
                    children: `📎 Upload documents`
                }), (0, J.jsx)(`button`, {
                    className: `d2-modal-x`,
                    onClick: e,
                    disabled: k,
                    "aria-label": `Close`,
                    children: `✕`
                })]
            }), (0, J.jsxs)(`div`, {
                className: `d2-modal-body`,
                children: [(0, J.jsxs)(`div`, {
                    style: {
                        fontSize: 12,
                        color: `var(--ink-muted)`,
                        marginBottom: 10
                    },
                    children: [`Choose many files at once. Each file is matched to a person by the Employee ID at the start of its name, e.g. `, (0, J.jsx)(`b`, {
                        children: `EMP001_Offer letter.pdf`
                    }), ` (PDF, JPG, PNG, DOC or DOCX, up to 5 MB each).`]
                }), f === `setup` || f === `checked` ? (0, J.jsxs)(J.Fragment, {
                    children: [(0, J.jsxs)(`div`, {
                        className: `d2-form-grid`,
                        style: {
                            marginBottom: 10
                        },
                        children: [(0, J.jsxs)(`label`, {
                            className: `d2-field`,
                            children: [(0, J.jsx)(`span`, {
                                children: `Document type`
                            }), (0, J.jsxs)(`select`, {
                                className: `f-input`,
                                disabled: m,
                                value: n,
                                onChange: e => {
                                    r(e.target.value), d([]), p(`setup`)
                                },
                                children: [(0, J.jsx)(`option`, {
                                    value: `work`,
                                    children: `Work document`
                                }), (0, J.jsx)(`option`, {
                                    value: `certificate`,
                                    children: `Certificate`
                                })]
                            })]
                        }), n === `certificate` && (0, J.jsxs)(`label`, {
                            className: `d2-field`,
                            children: [(0, J.jsx)(`span`, {
                                children: `Certificate type`
                            }), (0, J.jsx)(`select`, {
                                className: `f-input`,
                                disabled: m,
                                value: i,
                                onChange: e => {
                                    a(e.target.value), d([]), p(`setup`)
                                },
                                children: Dn.map(e => (0, J.jsx)(`option`, {
                                    value: e.value,
                                    children: e.label
                                }, e.value))
                            })]
                        }), (0, J.jsxs)(`label`, {
                            className: `d2-field`,
                            children: [(0, J.jsx)(`span`, {
                                children: `If the person already has a document with this title`
                            }), (0, J.jsxs)(`select`, {
                                className: `f-input`,
                                disabled: m,
                                value: o,
                                onChange: e => {
                                    s(e.target.value), d([]), p(`setup`)
                                },
                                children: [(0, J.jsx)(`option`, {
                                    value: `skip`,
                                    children: `Skip it (keep the existing one)`
                                }), (0, J.jsx)(`option`, {
                                    value: `add`,
                                    children: `Add it as another document`
                                })]
                            })]
                        })]
                    }), (0, J.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            gap: 8,
                            marginBottom: 10,
                            alignItems: `center`,
                            flexWrap: `wrap`
                        },
                        children: [(0, J.jsx)(`input`, {
                            type: `file`,
                            multiple: !0,
                            accept: `.pdf,.jpg,.jpeg,.png,.doc,.docx`,
                            onChange: C,
                            disabled: m,
                            style: {
                                fontSize: 12
                            },
                            "aria-label": `Choose files`
                        }), c.length > 0 && (0, J.jsxs)(`span`, {
                            className: `chip cp`,
                            children: [(0, J.jsx)(`b`, {
                                children: c.length
                            }), `\xA0file`, c.length === 1 ? `` : `s`, ` chosen`]
                        })]
                    })]
                }) : null, u.length > 0 && (0, J.jsxs)(J.Fragment, {
                    children: [(0, J.jsx)(`div`, {
                        style: {
                            display: `flex`,
                            gap: 6,
                            flexWrap: `wrap`,
                            marginBottom: 8
                        },
                        "data-testid": `bulk-docs-counts`,
                        children: Object.keys(On).filter(e => D[e]).map(e => (0, J.jsxs)(`span`, {
                            className: `chip cn`,
                            children: [On[e], `: `, (0, J.jsx)(`b`, {
                                children: D[e]
                            })]
                        }, e))
                    }), (0, J.jsx)(`div`, {
                        style: {
                            maxHeight: 280,
                            overflow: `auto`,
                            border: `1px solid var(--border, #e5e7eb)`,
                            borderRadius: 6
                        },
                        children: (0, J.jsxs)(`table`, {
                            style: {
                                width: `100%`,
                                fontSize: 12,
                                borderCollapse: `collapse`
                            },
                            "data-testid": `bulk-docs-rows`,
                            children: [(0, J.jsx)(`thead`, {
                                children: (0, J.jsxs)(`tr`, {
                                    style: {
                                        textAlign: `left`
                                    },
                                    children: [(0, J.jsx)(`th`, {
                                        style: {
                                            padding: `6px 8px`
                                        },
                                        children: `File`
                                    }), (0, J.jsx)(`th`, {
                                        style: {
                                            padding: `6px 8px`
                                        },
                                        children: `Person`
                                    }), (0, J.jsx)(`th`, {
                                        style: {
                                            padding: `6px 8px`
                                        },
                                        children: `Title`
                                    }), (0, J.jsx)(`th`, {
                                        style: {
                                            padding: `6px 8px`
                                        },
                                        children: `Result`
                                    })]
                                })
                            }), (0, J.jsx)(`tbody`, {
                                children: u.map((e, t) => (0, J.jsxs)(`tr`, {
                                    style: {
                                        borderTop: `1px solid var(--border, #e5e7eb)`
                                    },
                                    children: [(0, J.jsx)(`td`, {
                                        style: {
                                            padding: `6px 8px`,
                                            wordBreak: `break-all`
                                        },
                                        children: e.name
                                    }), (0, J.jsx)(`td`, {
                                        style: {
                                            padding: `6px 8px`
                                        },
                                        children: e.employee ? `${e.employee.name} (${e.employee.employee_number})` : `—`
                                    }), (0, J.jsx)(`td`, {
                                        style: {
                                            padding: `6px 8px`
                                        },
                                        children: e.title || `—`
                                    }), (0, J.jsxs)(`td`, {
                                        style: {
                                            padding: `6px 8px`
                                        },
                                        children: [(0, J.jsx)(`b`, {
                                            children: On[e.outcome] ?? e.outcome
                                        }), e.reason ? (0, J.jsxs)(`span`, {
                                            style: {
                                                color: `var(--ink-muted)`
                                            },
                                            children: [` — `, e.reason]
                                        }) : null]
                                    })]
                                }, `${e.name}-${t}`))
                            })]
                        })
                    })]
                }), f === `uploading` && (0, J.jsxs)(`div`, {
                    style: {
                        marginTop: 10,
                        fontSize: 12
                    },
                    role: `status`,
                    children: [`Uploading… `, g, ` of `, v, ` files`]
                }), b && (0, J.jsx)(`div`, {
                    role: `alert`,
                    style: {
                        marginTop: 10,
                        fontSize: 12,
                        color: `var(--danger, #d33)`
                    },
                    children: b
                }), (0, J.jsxs)(`div`, {
                    className: `d2-modal-foot`,
                    children: [f === `done` && u.length > 0 && (0, J.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: E,
                        style: {
                            marginRight: `auto`
                        },
                        children: `⬇ Download report (CSV)`
                    }), (0, J.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: e,
                        disabled: k,
                        children: f === `done` ? `Close` : `Cancel`
                    }), f === `setup` && (0, J.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        disabled: !c.length || m,
                        onClick: w,
                        children: m ? `Checking…` : `Check files`
                    }), f === `checked` && (0, J.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        disabled: O === 0 || m,
                        onClick: T,
                        children: `Upload ${O} file${O===1?``:`s`}`
                    })]
                })]
            })]
        })
    })
}

function zn({
    status: e,
    canUpgrade: t,
    onOpen: n,
    onUpgrade: r
}) {
    return e === `blocked` || e === `hidden` ? {
        key: `documents`,
        label: `🔒 Upload documents`,
        disabled: !0,
        onClick: n,
        hint: e === `blocked` ? `Switched off for your account. Contact support.` : `Not available for your account.`
    } : e === `locked` || e === `expired` ? {
        key: `documents`,
        label: `🔒 Upload documents`,
        note: `Elite plan: files are matched by Employee ID in the file name, not your selection`,
        disabled: !t,
        hint: `Included in the Elite plan. Ask an admin to upgrade.`,
        onClick: r
    } : {
        key: `documents`,
        label: `📎 Upload documents`,
        note: `matched by Employee ID in the file name; not limited to your selection`,
        onClick: n
    }
}

function Bn({
    employee: e,
    onClose: t,
    onSubmit: n,
    submitting: r
}) {
    let i = $e(e.uu),
        a = Re(e.uu),
        o = (0, q.useMemo)(() => {
            let e = i.data ?.by_type ?? [],
                t = {},
                n = {};
            return e.forEach(e => {
                e.leave_type && (t[e.leave_type] = parseFloat(e.balance ?? `0`), n[e.leave_type] = parseFloat(e.overdraft ?? `0`))
            }), {
                balanceByType: t,
                overdraftByType: n,
                types: e.filter(e => e.leave_type).map(e => ({
                    code: e.leave_type,
                    label: e.leave_type_label
                })),
                weekendByType: Ue(a.data ?.rules ?? []),
                attachmentByType: Ke(a.data ?.rules ?? [])
            }
        }, [i.data, a.data]),
        s = `Apply Leave · ${e.name}`,
        c = (0, J.jsx)(`button`, {
            className: `btn bs`,
            onClick: t,
            children: `Close`
        });
    if (i.isLoading || a.isLoading) return (0, J.jsx)(Ce, {
        title: s,
        onClose: t,
        foot: c,
        children: (0, J.jsxs)(`div`, {
            role: `status`,
            style: {
                fontSize: 13,
                color: `var(--ink-muted)`
            },
            children: [`Loading `, e.name, `'s leave types…`]
        })
    });
    let l = i.isError && !i.data;
    return l || o.types.length === 0 ? (0, J.jsx)(Ce, {
        title: s,
        onClose: t,
        foot: c,
        children: (0, J.jsx)(`div`, {
            role: `alert`,
            style: {
                fontSize: 13
            },
            children: l ? `Couldn't load ${e.name}'s leave types. Please try again.` : `${e.name} has no leave types assigned yet. Assign a leave rule first.`
        })
    }) : (0, J.jsx)(Fe, {
        forEmployee: e,
        types: o.types,
        balanceByType: o.balanceByType,
        overdraftByType: o.overdraftByType,
        weekendByType: o.weekendByType,
        attachmentByType: o.attachmentByType,
        submitting: r,
        onClose: t,
        onSubmit: n
    })
}

function Vn({
    warning: e
}) {
    return (0, J.jsx)(N, {
        open: !!e,
        title: `Leave clubbing rule`,
        message: (0, J.jsxs)(J.Fragment, {
            children: [(0, J.jsx)(`span`, {
                children: e ?.message
            }), (0, J.jsx)(`br`, {}), (0, J.jsx)(`span`, {
                children: `Apply anyway?`
            })]
        }),
        confirmLabel: `Apply anyway`,
        variant: `danger`,
        onConfirm: () => e ?.confirm(),
        onCancel: () => e ?.cancel()
    })
}
var Hn = e(s(), 1);

function Un(e, t) {
    if (!e || !t) return ``;
    let [n, r] = t.split(`:`).map(Number), i = n >= 12 ? `PM` : `AM`, a = (n + 11) % 12 + 1;
    return `${e} ${String(a).padStart(2,`0`)}:${String(r).padStart(2,`0`)} ${i}`
}

function Wn({
    forEmployee: e,
    onClose: t
}) {
    let {
        toast: n
    } = w(), r = me(), [i, a] = (0, q.useState)(``), [o, s] = (0, q.useState)(``), [c, l] = (0, q.useState)(``), [u, d] = (0, q.useState)(`P`), [f, p] = (0, q.useState)(``), m = !!i && !!f.trim() && (u !== `P` || !!o && !!c);
    return (0, Hn.createPortal)((0, J.jsx)(`div`, {
        className: `a2-modal-overlay`,
        style: {
            display: `flex`
        },
        onClick: t,
        children: (0, J.jsxs)(`div`, {
            className: `a2-modal`,
            onClick: e => e.stopPropagation(),
            children: [(0, J.jsxs)(`div`, {
                className: `a2-modal-head`,
                children: [(0, J.jsxs)(`div`, {
                    className: `a2-modal-title`,
                    children: [`Regularize Attendance · `, e.name]
                }), (0, J.jsx)(`button`, {
                    className: `a2-modal-x`,
                    onClick: t,
                    "aria-label": `Close`,
                    children: `✕`
                })]
            }), (0, J.jsxs)(`div`, {
                className: `a2-modal-body`,
                children: [(0, J.jsxs)(`div`, {
                    className: `lv2-apply-impact`,
                    role: `note`,
                    style: {
                        marginBottom: 12
                    },
                    children: [(0, J.jsx)(`span`, {
                        style: {
                            fontSize: 14
                        },
                        children: `🕐`
                    }), (0, J.jsxs)(`div`, {
                        children: [`Marking attendance on behalf of `, (0, J.jsx)(`b`, {
                            children: e.name
                        }), `.`]
                    })]
                }), (0, J.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, J.jsx)(`label`, {
                        className: `f-label`,
                        children: `Date`
                    }), (0, J.jsx)(`input`, {
                        className: `f-input`,
                        type: `date`,
                        value: i,
                        onChange: e => a(e.target.value)
                    })]
                }), (0, J.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, J.jsx)(`label`, {
                        className: `f-label`,
                        children: `Status`
                    }), (0, J.jsxs)(`select`, {
                        className: `f-input f-select`,
                        value: u,
                        onChange: e => d(e.target.value),
                        children: [(0, J.jsx)(`option`, {
                            value: `P`,
                            children: `Present`
                        }), (0, J.jsx)(`option`, {
                            value: `A`,
                            children: `Absent`
                        })]
                    })]
                }), u === `P` && (0, J.jsxs)(`div`, {
                    className: `form-row`,
                    children: [(0, J.jsxs)(`div`, {
                        className: `form-group`,
                        style: {
                            margin: 0
                        },
                        children: [(0, J.jsx)(`label`, {
                            className: `f-label`,
                            children: `Time In`
                        }), (0, J.jsx)(`input`, {
                            className: `f-input`,
                            type: `time`,
                            value: o,
                            onChange: e => s(e.target.value)
                        })]
                    }), (0, J.jsxs)(`div`, {
                        className: `form-group`,
                        style: {
                            margin: 0
                        },
                        children: [(0, J.jsx)(`label`, {
                            className: `f-label`,
                            children: `Time Out`
                        }), (0, J.jsx)(`input`, {
                            className: `f-input`,
                            type: `time`,
                            value: c,
                            onChange: e => l(e.target.value)
                        })]
                    })]
                }), (0, J.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, J.jsxs)(`label`, {
                        className: `f-label`,
                        children: [`Comment `, (0, J.jsx)(`span`, {
                            style: {
                                color: `var(--danger)`
                            },
                            children: `*`
                        })]
                    }), (0, J.jsx)(`textarea`, {
                        className: `f-input`,
                        rows: 2,
                        style: {
                            resize: `none`
                        },
                        placeholder: `Reason for regularization…`,
                        value: f,
                        onChange: e => p(e.target.value)
                    })]
                })]
            }), (0, J.jsxs)(`div`, {
                className: `a2-modal-foot`,
                children: [(0, J.jsx)(`button`, {
                    className: `btn bs`,
                    onClick: t,
                    children: `Cancel`
                }), (0, J.jsx)(`button`, {
                    className: `btn bp`,
                    onClick: () => {
                        m && r.mutate({
                            uu: null,
                            date: i,
                            empUu: e.uu,
                            attStatus: u,
                            empTimeIn: u === `P` ? Un(i, o) : ``,
                            empTimeOut: u === `P` ? Un(i, c) : ``,
                            editComment: f.trim()
                        }, {
                            onSuccess: () => {
                                n({
                                    variant: `success`,
                                    title: `Attendance updated for ${e.name}`
                                }), t()
                            },
                            onError: () => n({
                                variant: `error`,
                                title: `Failed to update attendance`
                            })
                        })
                    },
                    disabled: !m || r.isPending,
                    children: r.isPending ? `Saving…` : `Save`
                })]
            })]
        })
    }), document.body)
}

function Gn(e, t) {
    return u({
        queryKey: [`on-behalf-capabilities`, e],
        enabled: t && !!e,
        staleTime: 6e4,
        queryFn: async () => (await f(`/kapi/v1/company/directory/employees/${e}/on-behalf-capabilities/`)).data
    })
}
var Kn = (0, q.createContext)(null);

function qn({
    children: e
}) {
    let [t, n] = (0, q.useState)(null), r = (0, q.useCallback)(e => n(e), []), i = (0, q.useCallback)(() => n(null), []);
    return (0, q.useEffect)(() => {
        if (!t) return;

        function e(e) {
            e.key === `Escape` && i()
        }
        return document.addEventListener(`keydown`, e), () => document.removeEventListener(`keydown`, e)
    }, [t, i]), (0, J.jsxs)(Kn.Provider, {
        value: {
            open: r
        },
        children: [e, (0, J.jsx)(`div`, {
            id: `rp`,
            className: t ? `open` : void 0,
            children: t && (0, J.jsx)(Yn, {
                p: t,
                onClose: i
            })
        })]
    })
}

function Jn() {
    let e = (0, q.useContext)(Kn);
    if (!e) throw Error(`useProfileDrawer must be used inside <ProfileDrawerProvider>`);
    return e
}

function Yn({
    p: e,
    onClose: t
}) {
    let n = o(),
        {
            user: r
        } = x(),
        {
            toast: i
        } = w(),
        a = j(`peoplexp.v2`),
        s = r ?.actualRole === `admin` || r ?.actualRole === `ceo` || r ?.actualRole === `partner`,
        c = r ?.actualRole === `manager` || r ?.actualRole === `admin` || r ?.actualRole === `ceo`,
        l = Gn(e.uu, c),
        [u, d] = (0, q.useState)(!1),
        [f, p] = (0, q.useState)(!1),
        m = Xe();
    return (0, J.jsxs)(J.Fragment, {
        children: [(0, J.jsx)(`button`, {
            "aria-label": `Close`,
            onClick: t,
            style: {
                position: `absolute`,
                top: 16,
                right: 16,
                zIndex: 3,
                background: `rgba(255,255,255,.92)`,
                border: `none`,
                borderRadius: 8,
                width: 28,
                height: 28,
                cursor: `pointer`,
                fontSize: 16,
                lineHeight: 1,
                display: `flex`,
                alignItems: `center`,
                justifyContent: `center`,
                color: `#1a1d29`,
                boxShadow: `0 2px 8px rgba(0,0,0,.18)`
            },
            children: `×`
        }), (0, J.jsxs)(`div`, {
            className: `d2-prof-cover`,
            children: [e.logo ? (0, J.jsx)(`div`, {
                className: `av av-lg d2-prof-av`,
                style: {
                    backgroundImage: `url(${e.logo})`,
                    backgroundSize: `cover`,
                    backgroundPosition: `center`
                }
            }) : (0, J.jsx)(`div`, {
                className: `av av-lg d2-prof-av av${e.av}`,
                children: Pt(e.name)
            }), (0, J.jsx)(`span`, {
                className: `d2-prof-presence`
            })]
        }), (0, J.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `flex-start`,
                justifyContent: `space-between`,
                gap: 10
            },
            children: [(0, J.jsxs)(`div`, {
                children: [(0, J.jsx)(`div`, {
                    className: `d2-prof-name`,
                    children: e.name
                }), (0, J.jsxs)(`div`, {
                    className: `d2-prof-role`,
                    children: [e.role, ` · `, e.dept]
                })]
            }), (0, J.jsx)(`span`, {
                className: `chip ${Kt[e.life]}`,
                style: {
                    fontSize: 10,
                    fontWeight: 700
                },
                children: Gt[e.life]
            })]
        }), s && (0, J.jsx)(`button`, {
            className: `btn bp bsm`,
            style: {
                width: `100%`,
                marginTop: 14,
                justifyContent: `center`
            },
            onClick: () => {
                t(), n({
                    to: `/people/$uu`,
                    params: {
                        uu: e.uu
                    }
                })
            },
            children: `👤 View full profile`
        }), (0, J.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 6,
                marginTop: 10
            },
            children: [a && (0, J.jsx)(`button`, {
                className: `btn bp bsm`,
                onClick: () => n({
                    to: `/peoplexp`
                }),
                children: `💬 Message`
            }), e.phone && (0, J.jsx)(`a`, {
                className: `btn bs bsm`,
                href: `tel:${e.phone}`,
                children: `📞 Call`
            })]
        }), c && (l.isLoading ? (0, J.jsxs)(`div`, {
            style: {
                display: `flex`,
                flexDirection: `column`,
                gap: 6,
                marginTop: 8
            },
            children: [(0, J.jsx)(ht, {
                h: 30,
                r: 8
            }), (0, J.jsx)(ht, {
                h: 30,
                r: 8
            }), (0, J.jsx)(ht, {
                h: 30,
                r: 8
            })]
        }) : l.data ?.leave || l.data ?.attendance || l.data ?.declaration ? (0, J.jsxs)(`div`, {
            style: {
                display: `flex`,
                flexDirection: `column`,
                gap: 6,
                marginTop: 8
            },
            children: [l.data ?.leave && (0, J.jsx)(`button`, {
                className: `btn bs bsm`,
                style: {
                    width: `100%`,
                    justifyContent: `center`
                },
                onClick: () => d(!0),
                children: `🌴 Apply Leave`
            }), l.data ?.attendance && (0, J.jsx)(`button`, {
                className: `btn bs bsm`,
                style: {
                    width: `100%`,
                    justifyContent: `center`
                },
                onClick: () => p(!0),
                children: `🕐 Regularize Attendance`
            }), l.data ?.declaration && (0, J.jsx)(`button`, {
                className: `btn bs bsm`,
                style: {
                    width: `100%`,
                    justifyContent: `center`
                },
                onClick: () => {
                    t(), n({
                        to: `/payroll/reportee/$uu/tax`,
                        params: {
                            uu: e.uu
                        },
                        search: {
                            name: e.name
                        }
                    })
                },
                children: `📄 Tax Declaration`
            })]
        }) : null), f && (0, J.jsx)(Wn, {
            forEmployee: {
                uu: e.uu,
                name: e.name
            },
            onClose: () => p(!1)
        }), u && (0, J.jsx)(Bn, {
            employee: {
                uu: e.uu,
                name: e.name
            },
            submitting: m.isPending,
            onClose: () => d(!1),
            onSubmit: t => m.mutate(t, {
                onSuccess: () => {
                    i({
                        variant: `success`,
                        title: `Leave applied for ${e.name}`
                    }), d(!1)
                }
            })
        }), (0, J.jsx)(Vn, {
            warning: m.clubbingWarning
        }), (0, J.jsxs)(`div`, {
            className: `d2-prof-section`,
            children: [(0, J.jsx)(`div`, {
                className: `d2-prof-section-lbl`,
                children: `Profile`
            }), (0, J.jsxs)(`div`, {
                className: `d2-prof-row`,
                children: [(0, J.jsx)(`span`, {
                    children: `🪪`
                }), (0, J.jsxs)(`span`, {
                    children: [(0, J.jsx)(`b`, {
                        children: e.id
                    }), ` · `, e.grade || `—`]
                })]
            }), (0, J.jsxs)(`div`, {
                className: `d2-prof-row`,
                children: [(0, J.jsx)(`span`, {
                    children: `✉`
                }), (0, J.jsx)(`span`, {
                    style: {
                        color: `var(--ink-muted)`
                    },
                    children: e.email || `—`
                })]
            }), (0, J.jsxs)(`div`, {
                className: `d2-prof-row`,
                children: [(0, J.jsx)(`span`, {
                    children: `📞`
                }), (0, J.jsx)(`span`, {
                    style: {
                        color: `var(--ink-muted)`
                    },
                    children: e.phone || `—`
                })]
            }), (0, J.jsxs)(`div`, {
                className: `d2-prof-row`,
                children: [(0, J.jsx)(`span`, {
                    children: `📍`
                }), (0, J.jsx)(`span`, {
                    style: {
                        color: `var(--ink-muted)`
                    },
                    children: e.loc || `—`
                })]
            }), (0, J.jsxs)(`div`, {
                className: `d2-prof-row`,
                children: [(0, J.jsx)(`span`, {
                    children: `⏳`
                }), (0, J.jsxs)(`span`, {
                    style: {
                        color: `var(--ink-muted)`
                    },
                    children: [e.tenure, ` years · `, Wt[e.presence]]
                })]
            })]
        }), e.skills.length > 0 && (0, J.jsxs)(`div`, {
            className: `d2-prof-section`,
            children: [(0, J.jsx)(`div`, {
                className: `d2-prof-section-lbl`,
                children: `Skills`
            }), (0, J.jsx)(`div`, {
                className: `d2-cloud`,
                children: e.skills.map(e => (0, J.jsx)(`span`, {
                    className: `d2-cloud-tag`,
                    children: e
                }, e))
            })]
        })]
    })
}

function Xn({
    p: e
}) {
    let {
        open: t
    } = Jn(), n = Pt(e.name);
    return (0, J.jsxs)(`div`, {
        className: `d2-person`,
        onClick: () => t(e),
        children: [(0, J.jsx)(`div`, {
            className: `d2-person-cover`
        }), (0, J.jsxs)(`div`, {
            style: {
                position: `relative`,
                display: `inline-block`
            },
            children: [e.logo ? (0, J.jsx)(`div`, {
                className: `av av-lg d2-person-av`,
                style: {
                    backgroundImage: `url(${e.logo})`,
                    backgroundSize: `cover`,
                    backgroundPosition: `center`
                }
            }) : (0, J.jsx)(`div`, {
                className: `av av-lg av${e.av} d2-person-av`,
                children: n
            }), (0, J.jsx)(`span`, {
                className: `d2-person-presence ${e.presence}`,
                title: e.presence
            })]
        }), (0, J.jsx)(`div`, {
            className: `d2-person-name`,
            children: e.name
        }), (0, J.jsxs)(`div`, {
            className: `d2-person-role`,
            children: [e.role, ` · `, e.dept]
        }), (0, J.jsxs)(`div`, {
            className: `d2-person-meta`,
            children: [e.loc, (0, J.jsx)(`span`, {
                className: `dot`
            }), e.tenure, `y`]
        }), (0, J.jsx)(`div`, {
            className: `d2-person-skills`,
            children: e.skills.slice(0, 3).map((e, t) => (0, J.jsx)(`span`, {
                className: `d2-skill${t===1?` alt`:t===2?` alt2`:``}`,
                children: e
            }, e))
        }), (0, J.jsxs)(`div`, {
            className: `d2-person-actions`,
            onClick: e => e.stopPropagation(),
            children: [M(`peoplexp.v2`) && (0, J.jsx)(`button`, {
                className: `d2-person-act`,
                title: `Message`,
                onClick: () => {
                    window.location.href = `/peoplexp`
                },
                children: `💬`
            }), e.phone && (0, J.jsx)(`a`, {
                className: `d2-person-act`,
                title: `Call ${e.name}`,
                href: `tel:${e.phone.replace(/\s+/g,``)}`,
                children: `📞`
            }), (0, J.jsx)(`button`, {
                className: `d2-person-act`,
                title: `View`,
                onClick: () => t(e),
                children: `↗`
            })]
        })]
    })
}
var Zn = [{
    key: `dept`,
    label: `Department`,
    backend: `department`
}, {
    key: `role`,
    label: `Designation`,
    backend: `designation`
}, {
    key: `grade`,
    label: `Grade`,
    backend: `grade`
}, {
    key: `loc`,
    label: `Location`,
    backend: `location`
}];

function Qn(e) {
    return (e ?? []).filter(e => Zn.some(t => t.key === e.field))
}

function $n(e, t) {
    return (t[e] ?? []).map(e => ({
        v: e,
        l: e
    }))
}

function er({
    anchor: e,
    options: t,
    value: n,
    onApply: r,
    onClose: i
}) {
    let a = (0, q.useRef)(null),
        [o, s] = (0, q.useState)(n.length ? n : [{
            field: `dept`,
            value: ``
        }]);
    (0, q.useEffect)(() => {
        function e(e) {
            a.current && !a.current.contains(e.target) && i()
        }

        function t(e) {
            e.key === `Escape` && i()
        }
        let n = setTimeout(() => document.addEventListener(`mousedown`, e), 0);
        return document.addEventListener(`keydown`, t), () => {
            clearTimeout(n), document.removeEventListener(`mousedown`, e), document.removeEventListener(`keydown`, t)
        }
    }, [i]);

    function c(e, t) {
        s(n => n.map((n, r) => r === e ? { ...n,
            ...t
        } : n))
    }

    function l() {
        s(e => [...e, {
            field: `dept`,
            value: ``
        }])
    }

    function u(e) {
        s(t => t.filter((t, n) => n !== e))
    }
    let d = Math.max(12, Math.min(e.left, window.innerWidth - 540 - 12));
    return (0, J.jsxs)(`div`, {
        className: `dir-fb-pop`,
        ref: a,
        style: {
            top: e.top,
            left: d
        },
        children: [(0, J.jsx)(`div`, {
            className: `dir-fb-hd`,
            children: `Advanced Filter`
        }), (0, J.jsx)(`div`, {
            className: `dir-fb-sub`,
            children: `Combine conditions to narrow the list. Each row is AND-combined; backend-filterable fields only.`
        }), o.map((e, n) => (0, J.jsxs)(`div`, {
            className: `dir-fb-cond`,
            children: [(0, J.jsx)(`select`, {
                value: e.field,
                onChange: e => c(n, {
                    field: e.target.value,
                    value: ``
                }),
                children: Zn.map(e => (0, J.jsx)(`option`, {
                    value: e.key,
                    children: e.label
                }, e.key))
            }), (0, J.jsx)(`span`, {
                style: {
                    fontSize: 12,
                    color: `var(--ink-muted)`
                },
                children: `is`
            }), (0, J.jsxs)(`select`, {
                value: e.value,
                onChange: e => c(n, {
                    value: e.target.value
                }),
                children: [(0, J.jsx)(`option`, {
                    value: ``,
                    children: `—`
                }), $n(e.field, t).map(e => (0, J.jsx)(`option`, {
                    value: e.v,
                    children: e.l
                }, e.v))]
            }), (0, J.jsx)(`button`, {
                className: `dir-fb-rm`,
                onClick: () => u(n),
                "aria-label": `Remove condition`,
                children: `×`
            })]
        }, n)), (0, J.jsx)(`button`, {
            className: `btn bs bxs`,
            onClick: l,
            style: {
                marginTop: 2
            },
            children: `+ Add condition`
        }), (0, J.jsxs)(`div`, {
            className: `dir-fb-foot`,
            children: [(0, J.jsx)(`button`, {
                className: `btn bs bsm`,
                onClick: () => {
                    s([]), r([])
                },
                children: `Clear all`
            }), (0, J.jsx)(`button`, {
                className: `btn bp bsm`,
                onClick: () => r(o.filter(e => e.value)),
                children: `Apply`
            })]
        })]
    })
}
var tr = `/kapi/v1/company/directory/export/xlsx/`;

function nr() {
    return u({
        queryKey: [`directory`, `export-fields`],
        queryFn: async () => (await f(tr)).data,
        staleTime: 5 * 6e4
    })
}

function rr() {
    return d({
        mutationFn: e => f(tr, {
            method: `POST`,
            body: JSON.stringify(e)
        })
    })
}
var ir = [{
    value: `active`,
    label: `All Active Employees`
}, {
    value: `inactive`,
    label: `All Inactive Employees`
}, {
    value: `all`,
    label: `All Employees`
}];

function ar({
    selectedUuids: e,
    selectAllActive: t,
    defaultScope: n,
    listQuery: r,
    onClose: i,
    onQueued: a
}) {
    (0, q.useEffect)(() => {
        function e(e) {
            e.key === `Escape` && i()
        }
        return document.addEventListener(`keydown`, e), () => document.removeEventListener(`keydown`, e)
    }, [i]);
    let o = nr(),
        s = rr(),
        [c, l] = (0, q.useState)(n),
        [u, d] = (0, q.useState)(new Set),
        [f, p] = (0, q.useState)(new Set),
        [m, h] = (0, q.useState)(null),
        g = e.length > 0,
        _ = { ...r ?.search ? {
                search: r.search
            } : {},
            ...r ?.filters && Object.keys(r.filters).length ? {
                filters: r.filters
            } : {},
            ...r ?.sort_by && Object.keys(r.sort_by).length ? {
                sort_by: r.sort_by
            } : {}
        },
        v = !!(_.search || _.filters),
        y = o.data ?.optional ?? [],
        b = o.data ?.custom ?? [],
        x = y.length + b.length,
        S = x > 0 && u.size + f.size === x,
        C = (0, q.useRef)(null),
        w = u.size + f.size,
        T = (0, q.useRef)(w);
    (0, q.useEffect)(() => {
        let e = C.current;
        e && w > T.current && (e.scrollTop = e.scrollHeight), T.current = w
    }, [w]);

    function E(e, t, n) {
        let r = new Set(e);
        r.has(t) ? r.delete(t) : r.add(t), n(r)
    }

    function D() {
        if (S) {
            d(new Set), p(new Set);
            return
        }
        d(new Set(y)), p(new Set(b.map(e => e.key)))
    }
    async function O() {
        h(null);
        try {
            await s.mutateAsync({
                scope: g ? `selected` : c,
                ...g ? {
                    uuids: e
                } : _,
                optional_fields: y.filter(e => u.has(e)),
                custom_fields: b.filter(e => f.has(e.key)).map(e => e.key)
            }), a(`Export queued. We’ll email you when it’s ready — it will also be listed under File Manager → Logs.`), i()
        } catch (e) {
            h(e instanceof Error ? e.message : `Could not start the export.`)
        }
    }
    let k = g ? `${e.length} selected employee${e.length===1?``:`s`}` : ir.find(e => e.value === c).label;
    return (0, J.jsx)(`div`, {
        className: `d2-modal-overlay`,
        onMouseDown: i,
        children: (0, J.jsxs)(`div`, {
            className: `d2-modal`,
            role: `dialog`,
            "aria-modal": `true`,
            "aria-labelledby": `directory-export-title`,
            style: {
                maxWidth: 760
            },
            onMouseDown: e => e.stopPropagation(),
            children: [(0, J.jsxs)(`div`, {
                className: `d2-modal-head`,
                children: [(0, J.jsx)(`span`, {
                    id: `directory-export-title`,
                    children: `⬇ Export`
                }), (0, J.jsx)(`button`, {
                    className: `d2-modal-x`,
                    onClick: i,
                    "aria-label": `Close`,
                    children: `✕`
                })]
            }), (0, J.jsxs)(`div`, {
                className: `d2-modal-body`,
                children: [(0, J.jsx)(`div`, {
                    style: {
                        marginBottom: 12
                    },
                    children: (0, J.jsx)(`span`, {
                        className: `fchip on`,
                        children: k
                    })
                }), o.isLoading && (0, J.jsx)(`div`, {
                    style: {
                        fontSize: 12,
                        color: `var(--ink-muted)`
                    },
                    children: `Loading fields…`
                }), o.isError && (0, J.jsx)(`div`, {
                    style: {
                        fontSize: 12,
                        color: `var(--danger, #d33)`
                    },
                    children: `Could not load export fields. Close and try again.`
                }), o.data && (0, J.jsxs)(J.Fragment, {
                    children: [(0, J.jsx)(`div`, {
                        style: {
                            fontWeight: 600,
                            fontSize: 13,
                            marginBottom: 6
                        },
                        children: `Selected Fields`
                    }), (0, J.jsxs)(`div`, {
                        ref: C,
                        style: {
                            display: `flex`,
                            flexWrap: `wrap`,
                            gap: 6,
                            maxHeight: 160,
                            overflowY: `auto`,
                            marginBottom: 14
                        },
                        children: [o.data.required.map(e => (0, J.jsx)(`span`, {
                            className: `fchip`,
                            children: e
                        }, e)), y.filter(e => u.has(e)).map(e => (0, J.jsx)(`span`, {
                            className: `fchip on`,
                            "data-testid": `export-selected-chip`,
                            children: e
                        }, `opt-${e}`)), b.filter(e => f.has(e.key)).map(e => (0, J.jsx)(`span`, {
                            className: `fchip on`,
                            "data-testid": `export-selected-chip`,
                            children: e.label
                        }, `cf-${e.key}`))]
                    }), (0, J.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            marginBottom: 6
                        },
                        children: [(0, J.jsx)(`span`, {
                            style: {
                                fontWeight: 600,
                                fontSize: 13
                            },
                            children: `Select Optional Fields`
                        }), (0, J.jsxs)(`label`, {
                            style: {
                                marginLeft: `auto`,
                                fontSize: 12,
                                display: `flex`,
                                gap: 6,
                                alignItems: `center`,
                                cursor: `pointer`
                            },
                            children: [(0, J.jsx)(`input`, {
                                type: `checkbox`,
                                checked: S,
                                onChange: D,
                                disabled: x === 0
                            }), ` Select All`]
                        })]
                    }), (0, J.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            flexWrap: `wrap`,
                            gap: 6,
                            maxHeight: 170,
                            overflowY: `auto`
                        },
                        children: [y.map(e => (0, J.jsxs)(`label`, {
                            className: `fchip${u.has(e)?` on`:``}`,
                            children: [(0, J.jsx)(`input`, {
                                type: `checkbox`,
                                checked: u.has(e),
                                onChange: () => E(u, e, d)
                            }), ` `, e]
                        }, e)), b.map(e => (0, J.jsxs)(`label`, {
                            className: `fchip${f.has(e.key)?` on`:``}`,
                            children: [(0, J.jsx)(`input`, {
                                type: `checkbox`,
                                checked: f.has(e.key),
                                onChange: () => E(f, e.key, p)
                            }), ` `, e.label]
                        }, e.key))]
                    })]
                }), !g && t && (0, J.jsx)(`div`, {
                    style: {
                        marginTop: 14,
                        fontSize: 12,
                        color: `var(--ink-muted)`,
                        textAlign: `center`
                    },
                    children: `Your selection across pages isn’t applied to the export — choose which employees to include below.`
                }), !g && (0, J.jsx)(`div`, {
                    role: `radiogroup`,
                    "aria-label": `Employees to export`,
                    style: {
                        display: `flex`,
                        flexWrap: `wrap`,
                        justifyContent: `center`,
                        gap: 18,
                        marginTop: 18,
                        fontSize: 13
                    },
                    children: ir.map(e => (0, J.jsxs)(`label`, {
                        style: {
                            display: `flex`,
                            gap: 6,
                            alignItems: `center`,
                            cursor: `pointer`
                        },
                        children: [(0, J.jsx)(`input`, {
                            type: `radio`,
                            name: `directory-export-scope`,
                            value: e.value,
                            checked: c === e.value,
                            onChange: () => l(e.value)
                        }), ` `, e.label]
                    }, e.value))
                }), !g && (v || _.sort_by) && (0, J.jsxs)(`div`, {
                    style: {
                        marginTop: 10,
                        fontSize: 12,
                        color: `var(--ink-muted)`,
                        textAlign: `center`
                    },
                    children: [v ? `Only employees matching your current search and filters are exported` : `Rows are exported`, _.sort_by ? `, in the list’s sort order.` : `.`]
                }), m && (0, J.jsx)(`div`, {
                    style: {
                        marginTop: 10,
                        fontSize: 12,
                        color: `var(--danger, #d33)`
                    },
                    children: m
                }), (0, J.jsxs)(`div`, {
                    className: `d2-modal-foot`,
                    children: [(0, J.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: i,
                        disabled: s.isPending,
                        children: `Cancel`
                    }), (0, J.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        disabled: !o.data || s.isPending,
                        onClick: O,
                        children: s.isPending ? `Queuing…` : `Download Your Excel Sheet`
                    })]
                })]
            })]
        })
    })
}
var or = [`Added by mistake`, `Duplicate record`, `Test data`, `Other`];

function sr({
    list: e
}) {
    return (0, J.jsx)(`ul`, {
        style: {
            margin: `4px 0 0`,
            paddingLeft: 18,
            fontSize: 13,
            maxHeight: 120,
            overflowY: `auto`
        },
        children: e.map(e => (0, J.jsxs)(`li`, {
            children: [e.name, e.employee_number ? ` (${e.employee_number})` : ``]
        }, e.uuid))
    })
}
var cr = {
    border: `1px solid var(--border)`,
    borderRadius: 8,
    padding: `10px 12px`,
    marginBottom: 10
};

function lr({
    open: e,
    target: t,
    onClose: n,
    onDone: r
}) {
    let {
        toast: i
    } = w(), a = x().user ?.roleKey === `ceo`, o = gt(), s = St(), [c, l] = (0, q.useState)(``), [u, d] = (0, q.useState)(``), [f, p] = (0, q.useState)(null), {
        mutate: m
    } = o;
    (0, q.useEffect)(() => {
        m(t)
    }, []);
    let h = o.data,
        g = f === `proceed`,
        _ = g ? h ?.payroll.length ?? 0 : 0,
        v = (h ?.auto.length ?? 0) + (h ?.approval.length ?? 0) + _,
        y = c !== `` && (c !== `Other` || u.trim() !== ``),
        b = (h ?.payroll.length ?? 0) > 0 && f === null,
        S = !!h && v > 0 && y && !b && !s.isPending;

    function C() {
        s.mutate({ ...t,
            reason: c,
            reason_text: c === `Other` ? u.trim() : ``,
            include_payroll: g
        }, {
            onSuccess: e => {
                let s = (e.storage_errors?.length || 0) + (e.auth_errors?.length || 0);
                i({
                    title: `Permanently Delete Employees`,
                    message: [e.auto_deleted > 0 && `${e.auto_deleted} permanently deleted`, s > 0 && `${s} cleanup issue${s === 1 ? '' : 's'} — see details`, e.pending > 0 && `${e.pending} sent for approval`, e.errors.length > 0 && `${e.errors.length} skipped — ${e.errors[0].error}`].filter(Boolean).join(` · `) || `No request created`,
                    variant: e.created > 0 ? (s > 0 ? `info` : `success`) : `error`
                }), e.created > 0 && r(e.created), n()
            },
            onError: e => i({
                title: `Delete employees`,
                message: e.message,
                variant: `error`
            })
        })
    }
    return (0, J.jsxs)(B, {
        open: e,
        onOpenChange: e => {
            e || n()
        },
        size: `narrow`,
        title: `Delete employees`,
        subtitle: `This action is permanent and cannot be undone. All employee-owned data and uploaded files will be permanently removed.`,
        footer: (0, J.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                justifyContent: `flex-end`,
                width: `100%`
            },
            children: [(0, J.jsx)(`button`, {
                className: `btn bs bsm`,
                onClick: n,
                children: `Cancel`
            }), (0, J.jsx)(`button`, {
                className: `btn bp bsm`,
                disabled: !S,
                style: {
                    background: `var(--danger)`,
                    borderColor: `var(--danger)`
                },
                onClick: C,
                children: h && h.auto.length > 0 && h.approval.length === 0 && _ === 0 ? `Delete` : `Submit`
            })]
        }),
        children: [o.isPending && (0, J.jsx)(`p`, {
            style: {
                color: `var(--ink-muted)`
            },
            children: `Checking selected employees…`
        }), o.isError && (0, J.jsx)(`p`, {
            style: {
                color: `var(--danger)`
            },
            children: o.error.message || `Could not check the selection.`
        }), h && (0, J.jsxs)(J.Fragment, {
            children: [h.auto.length > 0 && (0, J.jsxs)(`div`, {
                style: cr,
                children: [(0, J.jsxs)(`div`, {
                    style: {
                        fontWeight: 600
                    },
                    children: [`Permanently deleted — this action cannot be undone (`, h.auto.length, `)`]
                }), (0, J.jsx)(sr, {
                    list: h.auto
                })]
            }), h.approval.length > 0 && (0, J.jsxs)(`div`, {
                style: cr,
                children: [(0, J.jsxs)(`div`, {
                    style: {
                        fontWeight: 600
                    },
                    children: [a ? `Needs KredFlow approval` : `Needs CEO + KredFlow approval`, ` (`, h.approval.length, `)`]
                }), (0, J.jsx)(sr, {
                    list: h.approval
                })]
            }), h.payroll.length > 0 && (0, J.jsxs)(`div`, {
                style: cr,
                children: [(0, J.jsxs)(`div`, {
                    style: {
                        fontWeight: 600
                    },
                    children: [`Has payroll history (`, h.payroll.length, `)`]
                }), (0, J.jsx)(`div`, {
                    style: {
                        fontSize: 12,
                        color: `var(--ink-muted)`
                    },
                    children: `These employees have payroll/statutory data — Exit is recommended.`
                }), (0, J.jsx)(sr, {
                    list: h.payroll
                }), (0, J.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 8,
                        marginTop: 8,
                        flexWrap: `wrap`
                    },
                    children: [(0, J.jsx)(`a`, {
                        className: `btn bsm ${f===`exit`?`bp`:`bs`}`,
                        href: `/exit`,
                        onClick: () => p(`exit`),
                        children: `Exit (recommended)`
                    }), (0, J.jsx)(`button`, {
                        type: `button`,
                        className: `btn bsm ${f===`proceed`?`bp`:`bs`}`,
                        "aria-pressed": f === `proceed`,
                        onClick: () => p(`proceed`),
                        children: `Include & Permanently Delete`
                    })]
                })]
            }), h.blocked.length > 0 && (0, J.jsxs)(`div`, {
                style: { ...cr,
                    borderColor: `var(--danger)`
                },
                children: [(0, J.jsxs)(`div`, {
                    style: {
                        fontWeight: 600,
                        color: `var(--danger)`
                    },
                    children: [`Cannot be deleted (`, h.blocked.length, `)`]
                }), (0, J.jsx)(`ul`, {
                    style: {
                        margin: `4px 0 0`,
                        paddingLeft: 18,
                        fontSize: 13
                    },
                    children: h.blocked.map((e, t) => (0, J.jsxs)(`li`, {
                        children: [e.name, ` — `, e.error]
                    }, t))
                })]
            }), v === 0 && h.payroll.length === 0 && (0, J.jsx)(`p`, {
                style: {
                    color: `var(--ink-muted)`,
                    fontSize: 13
                },
                children: `Nothing in this selection can be deleted.`
            }), (0, J.jsx)(E, {
                label: `Reason`,
                value: c,
                placeholder: `Select a reason`,
                onValueChange: e => l(e),
                options: or.map(e => ({
                    value: e,
                    label: e
                }))
            }), c === `Other` && (0, J.jsx)(`input`, {
                className: `inp`,
                style: {
                    width: `100%`,
                    marginTop: 8
                },
                value: u,
                "aria-label": `Reason details`,
                placeholder: `Tell us why`,
                onChange: e => d(e.target.value)
            })]
        })]
    })
}

function ur({
    open: e,
    onClose: t
}) {
    let {
        toast: n
    } = w(), {
        data: r,
        isLoading: i,
        isError: a
    } = bt(e), o = vt(), s = xt(), c = _t(), [l, u] = (0, q.useState)(null), [d, f] = (0, q.useState)({}), [p, m] = (0, q.useState)([]), [h, g] = (0, q.useState)(null), _ = r ?.results ?? [], v = r ?.is_ceo ?? !1, y = r ?.can_act ?? v, b = _.filter(e => e.status === `pending_ceo`), x = e => m(t => t.includes(e) ? t.filter(t => t !== e) : [...t, e]);

    function S(e) {
        o.mutate({
            uus: p,
            action: e
        }, {
            onSuccess: t => {
                let r = t.updated;
                n({
                    title: `Deletion requests`,
                    message: e === `reject` ? `Rejected ${r} request${r===1?``:`s`}.` : [`Approved ${r}.`, t.pending_kredily > 0 && `${t.pending_kredily} sent to KredFlow for approval.`, t.kredily_review > 0 && `${t.kredily_review} with payroll history sent to KredFlow for review.`].filter(Boolean).join(` `),
                    variant: `success`
                }), m([])
            },
            onError: e => n({
                title: `Deletion requests`,
                message: e.message,
                variant: `error`
            }),
            onSettled: () => g(null)
        })
    }

    function C(e, t) {
        let r = () => u(null),
            i = e => n({
                title: `Deletion requests`,
                message: e.message,
                variant: `error`
            });
        e === `cancel` ? s.mutate({
            uus: [t.uu]
        }, {
            onSuccess: e => n({
                title: `Deletion requests`,
                message: e.cancelled > 0 ? `Cancelled the request for ${t.name}.` : `Could not cancel the request for ${t.name}.`,
                variant: e.cancelled > 0 ? `success` : `error`
            }),
            onError: i,
            onSettled: r
        }) : c.mutate({
            uus: [t.uu]
        }, {
            onSuccess: e => {
                f(n => {
                    let r = { ...n
                    };
                    return e.errors.length ? r[t.uu] = e.errors[0].error : delete r[t.uu], r
                }), n(e.restored > 0 ? {
                    title: `Deletion requests`,
                    message: `Restored ${t.name}.`,
                    variant: `success`
                } : {
                    title: `Deletion requests`,
                    message: e.errors[0] ?.error ?? `Could not restore.`,
                    variant: `error`
                })
            },
            onError: i,
            onSettled: r
        })
    }
    let T = p.length,
        E = !v || b.length === 0 ? void 0 : h ? (0, J.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                alignItems: `center`,
                justifyContent: `flex-end`,
                width: `100%`
            },
            children: [(0, J.jsx)(`span`, {
                style: {
                    marginRight: `auto`,
                    fontSize: 13,
                    color: h === `approve` ? `var(--danger)` : `var(--ink)`
                },
                children: h === `approve` ? `Approve deletion of ${T} employee${T===1?``:`s`}? KredFlow reviews it next; nothing is removed until then.` : `Reject ${T} request${T===1?``:`s`}? The employees stay as they are.`
            }), (0, J.jsx)(`button`, {
                className: `btn bs bsm`,
                disabled: o.isPending,
                onClick: () => g(null),
                children: `Cancel`
            }), (0, J.jsx)(`button`, {
                className: `btn bp bsm`,
                disabled: o.isPending,
                style: h === `approve` ? {
                    background: `var(--danger)`,
                    borderColor: `var(--danger)`
                } : void 0,
                onClick: () => S(h),
                children: h === `approve` ? `Approve` : `Reject`
            })]
        }) : (0, J.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                justifyContent: `flex-end`,
                width: `100%`
            },
            children: [(0, J.jsxs)(`button`, {
                className: `btn bs bsm`,
                disabled: !T || o.isPending,
                onClick: () => g(`reject`),
                children: [`Reject`, T ? ` (${T})` : ``]
            }), (0, J.jsxs)(`button`, {
                className: `btn bp bsm`,
                disabled: !T || o.isPending,
                onClick: () => g(`approve`),
                children: [`Approve deletion`, T ? ` (${T})` : ``]
            })]
        });
    return (0, J.jsxs)(B, {
        open: e,
        onOpenChange: e => {
            e || t()
        },
        size: `wide`,
        title: `Deletion requests`,
        subtitle: v ? `Approve to send a deletion to KredFlow. Deleted employees can be restored for 30 days.` : `Only the CEO can approve a deletion.`,
        footer: E,
        children: [i && (0, J.jsx)(`p`, {
            style: {
                color: `var(--ink-muted)`
            },
            children: `Loading…`
        }), a && (0, J.jsx)(`p`, {
            style: {
                color: `var(--danger)`
            },
            children: `Could not load deletion requests.`
        }), !i && !a && _.length === 0 && (0, J.jsx)(`p`, {
            style: {
                color: `var(--ink-muted)`
            },
            children: `No deletion requests yet. Select employees in the directory and choose “Delete”.`
        }), _.length > 0 && (0, J.jsx)(`div`, {
            style: {
                overflowX: `auto`
            },
            children: (0, J.jsxs)(`table`, {
                style: {
                    width: `100%`,
                    borderCollapse: `collapse`,
                    fontSize: 13
                },
                children: [(0, J.jsx)(`thead`, {
                    children: (0, J.jsxs)(`tr`, {
                        style: {
                            textAlign: `left`,
                            color: `var(--ink-muted)`,
                            fontSize: 11
                        },
                        children: [v && (0, J.jsx)(`th`, {
                            style: {
                                width: 28
                            }
                        }), (0, J.jsx)(`th`, {
                            children: `Employee`
                        }), (0, J.jsx)(`th`, {
                            children: `Requested by`
                        }), (0, J.jsx)(`th`, {
                            children: `Requested on`
                        }), (0, J.jsx)(`th`, {
                            children: `Status`
                        }), y && (0, J.jsx)(`th`, {})]
                    })
                }), (0, J.jsx)(`tbody`, {
                    children: _.map(e => (0, J.jsxs)(`tr`, {
                        style: {
                            borderTop: `1px solid var(--border)`
                        },
                        children: [v && (0, J.jsx)(`td`, {
                            children: e.status === `pending_ceo` && (0, J.jsx)(`input`, {
                                type: `checkbox`,
                                "aria-label": `Select ${e.name}`,
                                checked: p.includes(e.uu),
                                onChange: () => x(e.uu)
                            })
                        }), (0, J.jsxs)(`td`, {
                            style: {
                                padding: `8px 4px`
                            },
                            children: [(0, J.jsx)(`div`, {
                                style: {
                                    fontWeight: 600
                                },
                                children: e.name || `—`
                            }), (0, J.jsx)(`div`, {
                                style: {
                                    fontSize: 11,
                                    color: `var(--ink-muted)`
                                },
                                children: e.email || e.phone || ``
                            })]
                        }), (0, J.jsx)(`td`, {
                            children: e.requested_by || `—`
                        }), (0, J.jsx)(`td`, {
                            children: e.requested_on ? new Date(e.requested_on).toLocaleDateString() : `—`
                        }), (0, J.jsx)(`td`, {
                            children: (0, J.jsx)(dr, {
                                row: e,
                                error: d[e.uu]
                            })
                        }), y && (0, J.jsx)(`td`, {
                            style: {
                                whiteSpace: `nowrap`
                            },
                            children: l ?.uu === e.uu ? (0, J.jsxs)(`span`, {
                                style: {
                                    display: `inline-flex`,
                                    gap: 6,
                                    alignItems: `center`,
                                    fontSize: 12
                                },
                                children: [l.kind === `cancel` ? `Cancel this request?` : `Restore?`, (0, J.jsx)(`button`, {
                                    className: `btn bp bsm`,
                                    disabled: s.isPending || c.isPending,
                                    onClick: () => C(l.kind, e),
                                    children: `Yes`
                                }), (0, J.jsx)(`button`, {
                                    className: `btn bs bsm`,
                                    onClick: () => u(null),
                                    children: `No`
                                })]
                            }) : (0, J.jsxs)(J.Fragment, {
                                children: [e.can_cancel && (0, J.jsx)(`button`, {
                                    className: `btn bs bsm`,
                                    onClick: () => u({
                                        kind: `cancel`,
                                        uu: e.uu
                                    }),
                                    children: `Cancel`
                                }), e.can_restore && (0, J.jsx)(`button`, {
                                    className: `btn bs bsm`,
                                    onClick: () => u({
                                        kind: `restore`,
                                        uu: e.uu
                                    }),
                                    children: `Restore`
                                })]
                            })
                        })]
                    }, e.uu))
                })]
            })
        })]
    })
}

function dr({
    row: e,
    error: t
}) {
    let n = [e.status === `failed` ? `Nothing was deleted. KredFlow support sees this and can retry it.` : ``, e.status === `rejected` && (e.kredily_comments || e.job ?.error) || ``, e.status === `suspended` && e.days_left != null ? `Purges in ${e.days_left} day${e.days_left===1?``:`s`}` : ``, e.reason ? `Reason: ${e.reason}` : ``, e.payroll_history ? `Has payroll history` : ``].filter(Boolean);
    return (0, J.jsxs)(`div`, {
        children: [(0, J.jsx)(O, {
            variant: Ct[e.status],
            label: yt[e.status]
        }), n.map(e => (0, J.jsx)(`div`, {
            style: {
                fontSize: 11,
                color: `var(--ink-muted)`,
                marginTop: 2
            },
            children: e
        }, e)), t && (0, J.jsx)(`div`, {
            style: {
                fontSize: 11,
                color: `var(--danger)`,
                marginTop: 2
            },
            children: t
        })]
    })
}
var fr = [];

function pr(e) {
    let t = 0;
    for (let n = 0; n < e.length; n++) t = t * 31 + e.charCodeAt(n) >>> 0;
    return t % 10
}
var mr = e => e ? (0, J.jsx)(`span`, {
    style: {
        fontSize: 12.5,
        color: `var(--ink-muted)`
    },
    children: e
}) : (0, J.jsx)(`span`, {
    style: {
        color: `var(--ink-muted)`
    },
    children: `—`
});

function _useDirLive() {
    let e = l();
    (0, q.useEffect)(() => {
        let t = () => {
            e.invalidateQueries({
                queryKey: [`directory`, `employees`]
            }), e.invalidateQueries({
                queryKey: [`directory`, `lifecycle`]
            })
        };
        return window.addEventListener(`kredily:directory-updated`, t), () => window.removeEventListener(`kredily:directory-updated`, t)
    }, [e])
}

function hr({
    initialSearch: e,
    onAddPerson: t
}) {
    _useDirLive();
    let {
        toast: n
    } = w(), {
        user: r
    } = x(), i = r ?.id ?? `guest`, {
        open: a
    } = Jn(), [o, s] = (0, q.useState)(`grid`), [c, l] = (0, q.useState)(() => ({ ...ae(25),
        search: e ?? ``
    })), [u, d] = (0, q.useState)(`active`), [f, p] = (0, q.useState)(He()), [m, h] = (0, q.useState)(null), [g, _] = (0, q.useState)(!1), [y, b] = (0, q.useState)(!1), [S, C] = (0, q.useState)(!1), [T, E] = (0, q.useState)(!1), D = r ?.roleKey === `ceo` || r ?.roleKey === `hr_admin`, [O, k] = (0, q.useState)(!1), [A, j] = (0, q.useState)(null), [P, F] = (0, q.useState)([]), I = (0, q.useMemo)(() => ot(c, {
        show_inactive: u === `inactive`
    }), [c, u]), {
        data: L,
        isLoading: R,
        isError: z
    } = at(I), B = cn(), V = an(), H = rn(), U = ct(), ee = U.data, W = on(), te = W.data, G = v(`editProfiles`), ne = sn();

    function re(e) {
        V.mutate({
            uuids: [e.uu]
        }, {
            onSuccess: t => {
                let r = t.data ?.results ?.[0],
                    i = t.data ?.sent ?? 0,
                    a = t.data ?.failed ?? 0;
                n(i > 0 ? {
                    title: r ?.auth_flow === `existing_user_verification` ? `Verification link sent` : r ?.auth_flow === `recovery_resend` ? `Activation link sent` : `Invitation sent`,
                    message: r ?.auth_flow === `existing_user_verification` ? `${e.name} already has a confirmed auth account. Verification sign-in link sent (not an Invite User email).` : r ?.auth_flow === `recovery_resend` ? `Password-setup link sent to ${e.name}.` : `Invite User email sent to ${e.name}.`,
                    variant: r ?.auth_flow === `existing_user_verification` ? `info` : `success`
                } : r ?.code === `ALREADY_ACTIVATED` ? {
                    title: `Already active`,
                    message: `${e.name} has already activated their account.`,
                    variant: `info`
                } : a > 0 ? {
                    title: `Reinvite failed`,
                    message: r ?.detail || t.message || `Could not send the activation link to ${e.name}.`,
                    variant: `error`
                } : {
                    title: `Invitation not sent`,
                    message: r ?.detail || t.message || `No invitation was sent to ${e.name}.`,
                    variant: `info`
                })
            },
            onError: t => n({
                title: `Reinvite failed`,
                message: t ?.message || t ?.detail || `Could not send the activation link to ${e.name}. Please try again.`,
                variant: `error`
            })
        })
    }
    let oe = (0, q.useMemo)(() => (L ?.employees ?? []).map(ie), [L]),
        K = L ?.pagination.total_records ?? 0,
        se = Ze(`directory`),
        ce = L ?.counts.active,
        le = L ?.counts.inactive,
        ue = (0, q.useMemo)(() => ({
            dept: L ?.directory_filters.department ?? [],
            role: L ?.directory_filters.designation ?? [],
            grade: L ?.directory_filters.grade ?? [],
            loc: L ?.directory_filters.location ?? []
        }), [L]),
        de = (0, q.useMemo)(() => ({
            dept: L ?.directory_filters.department ?? [],
            role: L ?.directory_filters.designation ?? [],
            grade: L ?.directory_filters.grade ?? [],
            loc: L ?.directory_filters.location ?? []
        }), [L]);

    function fe(e) {
        l(e)
    }

    function pe(e) {
        let t = e.currentTarget.getBoundingClientRect();
        j(e => e ? null : {
            top: t.bottom + 6,
            left: t.left
        })
    }

    function me(e) {
        F(e), j(null);
        let t = {};
        for (let n of e) n.value && (t[n.field] ??= []).push(n.value);
        let n = Object.entries(t).map(([e, t]) => ({
            field: e,
            op: `anyof`,
            value: t,
            label: Zn.find(t => t.key === e) ?.label ?? e
        }));
        l(e => ({ ...e,
            conditions: n,
            page: 0
        }))
    }
    let {
        data: he = []
    } = en(), ge = (0, q.useMemo)(() => he.map(e => ({
        key: `cf_${e.key}`,
        label: e.name,
        width: 160,
        render: t => mr(String(t.customData ?.[e.key] ?? ``))
    })), [he]), _e = (0, q.useMemo)(() => [{
        key: `id`,
        label: `ID`,
        width: 100,
        pin: `left`,
        sortable: !0,
        render: e => (0, J.jsx)(`span`, {
            style: {
                fontSize: 12,
                color: `var(--ink-muted)`,
                fontWeight: 600
            },
            children: e.id
        })
    }, {
        key: `name`,
        label: `Employee Name`,
        width: 232,
        pin: `left`,
        sortable: !0,
        render: e => (0, J.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 9
            },
            children: [(0, J.jsx)(`div`, {
                className: `av av-sm av${e.av}`,
                children: Pt(e.name)
            }), (0, J.jsxs)(`div`, {
                children: [(0, J.jsx)(`div`, {
                    style: {
                        fontWeight: 500,
                        fontSize: 13
                    },
                    children: e.name
                }), (0, J.jsx)(`div`, {
                    style: {
                        fontSize: 11,
                        color: `var(--ink-muted)`
                    },
                    children: e.role || `—`
                })]
            })]
        })
    }, {
        key: `dept`,
        label: `Department`,
        width: 150,
        sortable: !0,
        filter: {
            type: `select`,
            multi: !0,
            options: `auto`
        },
        render: e => mr(e.dept)
    }, {
        key: `role`,
        label: `Designation`,
        width: 168,
        sortable: !0,
        filter: {
            type: `select`,
            multi: !0,
            options: `auto`
        },
        render: e => mr(e.role)
    }, {
        key: `grade`,
        label: `Grade`,
        width: 104,
        sortable: !0,
        filter: {
            type: `select`,
            multi: !0,
            options: `auto`
        },
        render: e => e.grade ? (0, J.jsx)(`span`, {
            style: {
                background: `rgba(91,91,255,.1)`,
                color: `var(--accent)`,
                fontSize: 11,
                padding: `2px 8px`,
                borderRadius: 8,
                fontWeight: 600
            },
            children: e.grade
        }) : (0, J.jsx)(`span`, {
            style: {
                color: `var(--ink-muted)`
            },
            children: `—`
        })
    }, {
        key: `mgr`,
        label: `Employee Manager`,
        width: 184,
        sortable: !0,
        render: e => e.mgrName ? (0, J.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 6
            },
            children: [e.mgrLogo ? (0, J.jsx)(`div`, {
                className: `av av-sm`,
                style: {
                    width: 22,
                    height: 22,
                    flexShrink: 0,
                    backgroundImage: `url(${e.mgrLogo})`,
                    backgroundSize: `cover`,
                    backgroundPosition: `center`
                }
            }) : (0, J.jsx)(`div`, {
                className: `av av-sm av${pr(e.mgrName)}`,
                style: {
                    width: 22,
                    height: 22,
                    fontSize: 9
                },
                children: Pt(e.mgrName)
            }), (0, J.jsx)(`span`, {
                style: {
                    fontSize: 12.5
                },
                children: e.mgrName
            })]
        }) : (0, J.jsx)(`span`, {
            style: {
                color: `var(--ink-muted)`
            },
            children: `—`
        })
    }, {
        key: `email`,
        label: `Email`,
        width: 200,
        sortable: !0,
        render: e => mr(e.email)
    }, {
        key: `phone`,
        label: `Phone`,
        width: 140,
        sortable: !0,
        render: e => mr(e.phone)
    }, {
        key: `loc`,
        label: `Location`,
        width: 130,
        sortable: !0,
        filter: {
            type: `select`,
            multi: !0,
            options: `auto`
        },
        render: e => mr(e.loc)
    }, {
        key: `signed`,
        label: `Signed In`,
        width: 120,
        render: e => e.signedIn ? (0, J.jsx)(`span`, {
            className: `chip cp`,
            style: {
                fontSize: 11
            },
            children: `Yes`
        }) : (0, J.jsx)(`button`, {
            className: `btn bs bxs`,
            title: `Resend activation`,
            disabled: V.isPending,
            onClick: () => re(e),
            children: `↻ Reinvite`
        })
    }, {
        key: `doj`,
        label: `Date of Joining`,
        width: 140,
        sortable: !0,
        render: e => mr(e.doj)
    }, ...ge, {
        key: `life`,
        label: `Status`,
        width: 128,
        pin: `right`,
        sortable: !0,
        render: e => (0, J.jsx)(`span`, {
            className: `chip ${Kt[e.life]}`,
            style: {
                fontSize: 11
            },
            children: Gt[e.life]
        })
    }, {
        key: `action`,
        label: `Action`,
        width: 118,
        pin: `right`,
        render: e => (0, J.jsxs)(`div`, {
            className: `d2-row-actions`,
            children: [(0, J.jsx)(`button`, {
                className: `d2-person-act`,
                title: `View profile`,
                onClick: () => a(e),
                children: `↗`
            }), M(`peoplexp.v2`) && (0, J.jsx)(`button`, {
                className: `d2-person-act`,
                title: `Message`,
                onClick: () => {
                    window.location.href = `/peoplexp`
                },
                children: `💬`
            })]
        })
    }], [n, a, V.isPending, ge]);

    function ve(e) {
        B.mutate({
            target: tn(f, I),
            updates: e
        }, {
            onSuccess: e => {
                let t = e.data.updated ?? f.count,
                    r = e.data.skipped ?? [];
                if (r.length) {
                    let e = r[0].reason || `Not permitted.`;
                    n({
                        title: `Bulk Edit`,
                        message: t > 0 ? `Updated ${t} employee${t===1?``:`s`} · ${r.length} skipped — ${e}` : `No changes applied — ${e}`,
                        variant: t > 0 ? `info` : `error`
                    })
                } else n({
                    title: `Bulk Edit`,
                    message: `Updated ${t} employee${t===1?``:`s`}`,
                    variant: `success`
                });
                h(null)
            },
            onError: () => n({
                title: `Bulk Edit`,
                message: `Failed to update. Please try again.`,
                variant: `error`
            })
        })
    }

    function ye() {
        H.mutate(tn(f, I), {
            onSuccess: e => {
                let t = e ?.data ?.updated ?? f.count,
                    r = e ?.data ?.skipped ?? [];
                if (r.length) {
                    let e = r[0].reason || `Not permitted.`;
                    n({
                        title: `Deactivate`,
                        message: t > 0 ? `${t} moved to Inactive · ${r.length} skipped — ${e}` : `No changes applied — ${e}`,
                        variant: t > 0 ? `info` : `error`
                    })
                } else n({
                    title: `Deactivated`,
                    message: `${t} employee${t===1?``:`s`} moved to Inactive`,
                    variant: `success`
                });
                p(He())
            },
            onError: () => n({
                title: `Deactivate`,
                message: `Failed to deactivate. Please try again.`,
                variant: `error`
            })
        })
    }

    function xe(e) {
        ne.mutate(e, {
            onSuccess: t => {
                let r = t.data.confirmed ?? e.length;
                n({
                    title: `Confirm Probation`,
                    message: `Confirmed probation for ${r} employee${r===1?``:`s`}`,
                    variant: `success`
                }), k(!1)
            },
            onError: () => n({
                title: `Confirm Probation`,
                message: `Failed to confirm. Please try again.`,
                variant: `error`
            })
        })
    }

    function Se() {
        V.mutate(tn(f, I), {
            onSuccess: e => {
                let t = e.data.sent ?? 0,
                    r = e.data.failed ?? 0,
                    a = e.data.results ?? [],
                    o = a.length > 0 && a.every(e => e.code === `ALREADY_ACTIVATED`),
                    s = a.find(e => e.status === `failed`) || a.find(e => e.status === `skipped`),
                    i = e => `${e} employee${e===1?``:`s`}`;
                n(r > 0 ? {
                    title: `Resend Activation`,
                    message: t > 0 ? `Sent to ${i(t)} · ${r} failed (${s ?.detail || `email delivery failed`}).` : s ?.detail || e.message || `Failed to send invitation email to ${i(r)}.`,
                    variant: t > 0 ? `info` : `error`
                } : t > 0 ? {
                    title: `Resend Activation`,
                    message: e.message || `Invite User email sent to ${i(t)}.`,
                    variant: a.filter(e => e.status === `sent`).some(e => e.auth_flow === `existing_user_verification`) ? `info` : `success`
                } : o ? {
                    title: `Resend Activation`,
                    message: `Everyone selected has already activated their account.`,
                    variant: `info`
                } : {
                    title: `Resend Activation`,
                    message: s ?.detail || e.message || `No pending employees required an invitation.`,
                    variant: `info`
                })
            },
            onSettled: () => b(!1),
            onError: e => n({
                title: `Resend Activation`,
                message: e ?.message || e ?.detail || `Failed to send. Please try again.`,
                variant: `error`
            })
        })
    }
    let Ce = `Select employees in the list first`,
        we = Ee(`documents_bulk_upload`),
        Te = [Jt({
            isLoading: W.isLoading,
            isError: W.isError,
            due: te,
            onOpen: () => {
                h(null), k(!0)
            },
            onRetry: () => {
                W.refetch()
            }
        }), zn({
            status: we.status,
            canUpgrade: we.canUpgrade,
            onOpen: () => {
                h(`documents`)
            },
            onUpgrade: () => {
                h(null), Le(`documents_bulk_upload`)
            }
        }), {
            key: `resend`,
            label: `↻ Resend Activation`,
            disabled: f.count === 0 || V.isPending,
            hint: V.isPending ? `Sending…` : Ce,
            onClick: () => {
                h(null), b(!0)
            }
        }, {
            key: `deactivate`,
            label: `⊘ Deactivate`,
            disabled: f.count === 0,
            hint: Ce,
            onClick: () => {
                h(null), _(!0)
            }
        }, ...D && u === `inactive` ? [{
            key: `delete`,
            label: `🗑 Permanently Delete`,
            danger: !0,
            disabled: f.count === 0,
            hint: Ce,
            onClick: () => {
                h(null), C(!0)
            }
        }] : [], ...D ? [{
            key: `deletion-requests`,
            label: `Deletion requests`,
            onClick: () => {
                h(null), E(!0)
            }
        }] : []],
        De = (0, J.jsxs)(J.Fragment, {
            children: [(0, J.jsxs)(`button`, {
                className: `btn bs bsm${P.length?` k2-bar-active`:``}`,
                onClick: pe,
                children: [`⨁ Filter`, P.length ? ` (${P.length})` : ``]
            }), (0, J.jsx)(`button`, {
                className: `btn bs bsm`,
                onClick: () => h(`invite`),
                children: `✉ Mail`
            }), (0, J.jsxs)(`button`, {
                className: `btn bp bsm`,
                onClick: () => h(`bulk`),
                children: [`✎ Bulk Action`, f.count > 0 ? ` (${f.count})` : ``]
            }), (0, J.jsx)(`button`, {
                className: `btn bs bsm k2-bar-ico`,
                title: `Import`,
                onClick: () => h(`import`),
                children: `⬆`
            }), (0, J.jsx)(`button`, {
                className: `btn bs bsm k2-bar-ico`,
                title: `Export`,
                onClick: () => h(`export`),
                children: `⬇`
            })]
        });

    function Oe(e) {
        F(Qn(e.conds)), d(e.roster), l(t => ({ ...t,
            search: e.search,
            sort: e.sort,
            conditions: e.conditions,
            page: 0
        })), p(He()), n({
            title: `Segment applied`,
            message: `Showing "${e.name}".`,
            variant: `info`
        })
    }
    let ke = (0, J.jsx)(Qt, {
        userId: i,
        current: () => ({
            search: c.search,
            sort: c.sort,
            conditions: c.conditions,
            conds: P,
            roster: u
        }),
        onApply: Oe,
        onSaved: e => n({
            title: `Segment saved`,
            message: `"${e}" saved. Reopen ★ to apply it anytime.`,
            variant: `success`
        })
    });
    if (z) return (0, J.jsx)(`div`, {
        className: `d2-card`,
        style: {
            textAlign: `center`,
            color: `var(--danger)`
        },
        children: `Failed to load employees.`
    });
    let Ae = L && !I.search && Object.keys(I.filters ?? {}).length === 0 && (ce ?? 0) + (le ?? 0) === 0 && se.on ? (0, J.jsx)(ze, { ...se
        }) : null,
        je = R && !L ? (0, J.jsx)(dt, {
            count: 12
        }) : Ae ?? (0, J.jsx)(`div`, {
            className: `d2-grid`,
            id: `d2-people-grid`,
            children: oe.map(e => (0, J.jsx)(Xn, {
                p: e
            }, e.uu))
        });
    return (0, J.jsxs)(J.Fragment, {
        children: [(0, J.jsx)(be, {
            columns: _e,
            data: oe,
            rowKey: e => e.uu,
            dataMode: `server`,
            rowCount: K,
            state: c,
            onStateChange: fe,
            loading: R,
            selectable: !0,
            selection: f,
            onSelectionChange: p,
            autoFilterOptions: ue,
            columnPicker: !0,
            columnStorageKey: `dir-people-cols`,
            searchable: !0,
            searchPlaceholder: `Search by name, skill, department, location…`,
            segments: [{
                value: `active`,
                label: `Active`,
                count: ce
            }, {
                value: `inactive`,
                label: `Inactive`,
                count: le
            }],
            segValue: u,
            onSegChange: e => {
                d(e), l(e => ({ ...e,
                    page: 0
                })), p(He())
            },
            actions: De,
            view: o,
            onViewChange: s,
            gridSlot: je,
            trailing: ke,
            emptyState: Ae ? (0, J.jsx)(`div`, {
                style: {
                    whiteSpace: `normal`
                },
                children: Ae
            }) : `No employees match your filters`
        }), A && (0, J.jsx)(er, {
            anchor: A,
            options: de,
            value: P,
            onApply: me,
            onClose: () => j(null)
        }), m === `export` && (0, J.jsx)(ar, {
            selectedUuids: f.mode === `page` ? f.selected.map(String) : [],
            selectAllActive: f.mode === `all` && f.count > 0,
            defaultScope: u,
            listQuery: {
                search: I.search,
                filters: I.filters,
                sort_by: I.sort_by
            },
            onClose: () => h(null),
            onQueued: e => n({
                title: `Export`,
                message: e,
                variant: `success`
            })
        }), m === `bulk` && (0, J.jsx)(bn, {
            count: f.count,
            options: ee,
            saving: B.isPending,
            onClose: () => h(null),
            onApply: ve,
            optionsState: ee ? `ready` : U.isError ? `error` : `loading`,
            onRetryOptions: () => U.refetch(),
            quickActions: Te,
            canEditFields: G
        }), (0, J.jsx)(N, {
            open: y,
            title: `Resend activation?`,
            message: `An activation link (email, or an OTP to the mobile) goes to ${f.count} selected employee${f.count===1?``:`s`} who haven't activated yet.`,
            confirmLabel: `Send`,
            variant: `primary`,
            onConfirm: Se,
            onCancel: () => b(!1)
        }), m === `invite` && (0, J.jsx)(Sn, {
            onClose: () => h(null),
            onSend: () => {
                h(null), t ? t() : n({
                    title: `Add Person`,
                    message: `Use “+ Add Person” to create and invite a new employee.`,
                    variant: `info`
                })
            }
        }), m === `documents` && (0, J.jsx)(Rn, {
            onClose: () => h(null),
            onDone: e => n({
                title: `Documents`,
                message: e,
                variant: `success`
            })
        }), m === `import` && (0, J.jsx)(wn, {
            onClose: () => h(null),
            onImported: e => n({
                title: `Import`,
                message: e,
                variant: `success`
            })
        }), (0, J.jsx)(N, {
            open: g,
            title: `Deactivate selected employees?`,
            message: `${f.count} employee${f.count===1?``:`s`} will be moved to Inactive. This can be reversed by an admin.`,
            confirmLabel: `Deactivate`,
            variant: `danger`,
            onConfirm: ye,
            onCancel: () => _(!1)
        }), S && (0, J.jsx)(lr, {
            open: !0,
            target: tn(f, I),
            onClose: () => C(!1),
            onDone: () => {
                p(He()), E(!0)
            }
        }), (0, J.jsx)(ur, {
            open: T,
            onClose: () => E(!1)
        }), (0, J.jsx)(qt, {
            open: O,
            employees: te ?? fr,
            busy: ne.isPending,
            onConfirm: xe,
            onClose: () => k(!1)
        })]
    })
}

function gr(e) {
    if (typeof e == `string` || typeof e == `number`) return `` + e;
    let t = ``;
    if (Array.isArray(e))
        for (let n = 0, r; n < e.length; n++)(r = gr(e[n])) !== `` && (t += (t && ` `) + r);
    else
        for (let n in e) e[n] && (t += (t && ` `) + n);
    return t
}
var _r = {
    value: () => {}
};

function vr() {
    for (var e = 0, t = arguments.length, n = {}, r; e < t; ++e) {
        if (!(r = arguments[e] + ``) || r in n || /[\s.]/.test(r)) throw Error(`illegal type: ` + r);
        n[r] = []
    }
    return new yr(n)
}

function yr(e) {
    this._ = e
}

function br(e, t) {
    return e.trim().split(/^|\s+/).map(function(e) {
        var n = ``,
            r = e.indexOf(`.`);
        if (r >= 0 && (n = e.slice(r + 1), e = e.slice(0, r)), e && !t.hasOwnProperty(e)) throw Error(`unknown type: ` + e);
        return {
            type: e,
            name: n
        }
    })
}
yr.prototype = vr.prototype = {
    constructor: yr,
    on: function(e, t) {
        var n = this._,
            r = br(e + ``, n),
            i, a = -1,
            o = r.length;
        if (arguments.length < 2) {
            for (; ++a < o;)
                if ((i = (e = r[a]).type) && (i = xr(n[i], e.name))) return i;
            return
        }
        if (t != null && typeof t != `function`) throw Error(`invalid callback: ` + t);
        for (; ++a < o;)
            if (i = (e = r[a]).type) n[i] = Sr(n[i], e.name, t);
            else if (t == null)
            for (i in n) n[i] = Sr(n[i], e.name, null);
        return this
    },
    copy: function() {
        var e = {},
            t = this._;
        for (var n in t) e[n] = t[n].slice();
        return new yr(e)
    },
    call: function(e, t) {
        if ((i = arguments.length - 2) > 0)
            for (var n = Array(i), r = 0, i, a; r < i; ++r) n[r] = arguments[r + 2];
        if (!this._.hasOwnProperty(e)) throw Error(`unknown type: ` + e);
        for (a = this._[e], r = 0, i = a.length; r < i; ++r) a[r].value.apply(t, n)
    },
    apply: function(e, t, n) {
        if (!this._.hasOwnProperty(e)) throw Error(`unknown type: ` + e);
        for (var r = this._[e], i = 0, a = r.length; i < a; ++i) r[i].value.apply(t, n)
    }
};

function xr(e, t) {
    for (var n = 0, r = e.length, i; n < r; ++n)
        if ((i = e[n]).name === t) return i.value
}

function Sr(e, t, n) {
    for (var r = 0, i = e.length; r < i; ++r)
        if (e[r].name === t) {
            e[r] = _r, e = e.slice(0, r).concat(e.slice(r + 1));
            break
        }
    return n != null && e.push({
        name: t,
        value: n
    }), e
}
var Cr = {
    svg: `http://www.w3.org/2000/svg`,
    xhtml: `http://www.w3.org/1999/xhtml`,
    xlink: `http://www.w3.org/1999/xlink`,
    xml: `http://www.w3.org/XML/1998/namespace`,
    xmlns: `http://www.w3.org/2000/xmlns/`
};

function wr(e) {
    var t = e += ``,
        n = t.indexOf(`:`);
    return n >= 0 && (t = e.slice(0, n)) !== `xmlns` && (e = e.slice(n + 1)), Cr.hasOwnProperty(t) ? {
        space: Cr[t],
        local: e
    } : e
}

function Tr(e) {
    return function() {
        var t = this.ownerDocument,
            n = this.namespaceURI;
        return n === `http://www.w3.org/1999/xhtml` && t.documentElement.namespaceURI === `http://www.w3.org/1999/xhtml` ? t.createElement(e) : t.createElementNS(n, e)
    }
}

function Er(e) {
    return function() {
        return this.ownerDocument.createElementNS(e.space, e.local)
    }
}

function Dr(e) {
    var t = wr(e);
    return (t.local ? Er : Tr)(t)
}

function Or() {}

function kr(e) {
    return e == null ? Or : function() {
        return this.querySelector(e)
    }
}

function Ar(e) {
    typeof e != `function` && (e = kr(e));
    for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i)
        for (var a = t[i], o = a.length, s = r[i] = Array(o), c, l, u = 0; u < o; ++u)(c = a[u]) && (l = e.call(c, c.__data__, u, a)) && (`__data__` in c && (l.__data__ = c.__data__), s[u] = l);
    return new va(r, this._parents)
}

function jr(e) {
    return e == null ? [] : Array.isArray(e) ? e : Array.from(e)
}

function Mr() {
    return []
}

function Nr(e) {
    return e == null ? Mr : function() {
        return this.querySelectorAll(e)
    }
}

function Pr(e) {
    return function() {
        return jr(e.apply(this, arguments))
    }
}

function Fr(e) {
    e = typeof e == `function` ? Pr(e) : Nr(e);
    for (var t = this._groups, n = t.length, r = [], i = [], a = 0; a < n; ++a)
        for (var o = t[a], s = o.length, c, l = 0; l < s; ++l)(c = o[l]) && (r.push(e.call(c, c.__data__, l, o)), i.push(c));
    return new va(r, i)
}

function Ir(e) {
    return function() {
        return this.matches(e)
    }
}

function Lr(e) {
    return function(t) {
        return t.matches(e)
    }
}
var Rr = Array.prototype.find;

function zr(e) {
    return function() {
        return Rr.call(this.children, e)
    }
}

function Br() {
    return this.firstElementChild
}

function Vr(e) {
    return this.select(e == null ? Br : zr(typeof e == `function` ? e : Lr(e)))
}
var Hr = Array.prototype.filter;

function Ur() {
    return Array.from(this.children)
}

function Wr(e) {
    return function() {
        return Hr.call(this.children, e)
    }
}

function Gr(e) {
    return this.selectAll(e == null ? Ur : Wr(typeof e == `function` ? e : Lr(e)))
}

function Kr(e) {
    typeof e != `function` && (e = Ir(e));
    for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i)
        for (var a = t[i], o = a.length, s = r[i] = [], c, l = 0; l < o; ++l)(c = a[l]) && e.call(c, c.__data__, l, a) && s.push(c);
    return new va(r, this._parents)
}

function qr(e) {
    return Array(e.length)
}

function Jr() {
    return new va(this._enter || this._groups.map(qr), this._parents)
}

function Yr(e, t) {
    this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t
}
Yr.prototype = {
    constructor: Yr,
    appendChild: function(e) {
        return this._parent.insertBefore(e, this._next)
    },
    insertBefore: function(e, t) {
        return this._parent.insertBefore(e, t)
    },
    querySelector: function(e) {
        return this._parent.querySelector(e)
    },
    querySelectorAll: function(e) {
        return this._parent.querySelectorAll(e)
    }
};

function Xr(e) {
    return function() {
        return e
    }
}

function Zr(e, t, n, r, i, a) {
    for (var o = 0, s, c = t.length, l = a.length; o < l; ++o)(s = t[o]) ? (s.__data__ = a[o], r[o] = s) : n[o] = new Yr(e, a[o]);
    for (; o < c; ++o)(s = t[o]) && (i[o] = s)
}

function Qr(e, t, n, r, i, a, o) {
    var s, c, l = new Map,
        u = t.length,
        d = a.length,
        f = Array(u),
        p;
    for (s = 0; s < u; ++s)(c = t[s]) && (f[s] = p = o.call(c, c.__data__, s, t) + ``, l.has(p) ? i[s] = c : l.set(p, c));
    for (s = 0; s < d; ++s) p = o.call(e, a[s], s, a) + ``, (c = l.get(p)) ? (r[s] = c, c.__data__ = a[s], l.delete(p)) : n[s] = new Yr(e, a[s]);
    for (s = 0; s < u; ++s)(c = t[s]) && l.get(f[s]) === c && (i[s] = c)
}

function $r(e) {
    return e.__data__
}

function ei(e, t) {
    if (!arguments.length) return Array.from(this, $r);
    var n = t ? Qr : Zr,
        r = this._parents,
        i = this._groups;
    typeof e != `function` && (e = Xr(e));
    for (var a = i.length, o = Array(a), s = Array(a), c = Array(a), l = 0; l < a; ++l) {
        var u = r[l],
            d = i[l],
            f = d.length,
            p = ti(e.call(u, u && u.__data__, l, r)),
            m = p.length,
            h = s[l] = Array(m),
            g = o[l] = Array(m);
        n(u, d, h, g, c[l] = Array(f), p, t);
        for (var _ = 0, v = 0, y, b; _ < m; ++_)
            if (y = h[_]) {
                for (_ >= v && (v = _ + 1); !(b = g[v]) && ++v < m;);
                y._next = b || null
            }
    }
    return o = new va(o, r), o._enter = s, o._exit = c, o
}

function ti(e) {
    return typeof e == `object` && `length` in e ? e : Array.from(e)
}

function ni() {
    return new va(this._exit || this._groups.map(qr), this._parents)
}

function ri(e, t, n) {
    var r = this.enter(),
        i = this,
        a = this.exit();
    return typeof e == `function` ? (r = e(r), r &&= r.selection()) : r = r.append(e + ``), t != null && (i = t(i), i &&= i.selection()), n == null ? a.remove() : n(a), r && i ? r.merge(i).order() : i
}

function ii(e) {
    for (var t = e.selection ? e.selection() : e, n = this._groups, r = t._groups, i = n.length, a = r.length, o = Math.min(i, a), s = Array(i), c = 0; c < o; ++c)
        for (var l = n[c], u = r[c], d = l.length, f = s[c] = Array(d), p, m = 0; m < d; ++m)(p = l[m] || u[m]) && (f[m] = p);
    for (; c < i; ++c) s[c] = n[c];
    return new va(s, this._parents)
}

function ai() {
    for (var e = this._groups, t = -1, n = e.length; ++t < n;)
        for (var r = e[t], i = r.length - 1, a = r[i], o; --i >= 0;)(o = r[i]) && (a && o.compareDocumentPosition(a) ^ 4 && a.parentNode.insertBefore(o, a), a = o);
    return this
}

function oi(e) {
    e ||= si;

    function t(t, n) {
        return t && n ? e(t.__data__, n.__data__) : !t - !n
    }
    for (var n = this._groups, r = n.length, i = Array(r), a = 0; a < r; ++a) {
        for (var o = n[a], s = o.length, c = i[a] = Array(s), l, u = 0; u < s; ++u)(l = o[u]) && (c[u] = l);
        c.sort(t)
    }
    return new va(i, this._parents).order()
}

function si(e, t) {
    return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN
}

function ci() {
    var e = arguments[0];
    return arguments[0] = this, e.apply(null, arguments), this
}

function li() {
    return Array.from(this)
}

function ui() {
    for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
        for (var r = e[t], i = 0, a = r.length; i < a; ++i) {
            var o = r[i];
            if (o) return o
        }
    return null
}

function di() {
    let e = 0;
    for (let t of this) ++e;
    return e
}

function fi() {
    return !this.node()
}

function pi(e) {
    for (var t = this._groups, n = 0, r = t.length; n < r; ++n)
        for (var i = t[n], a = 0, o = i.length, s; a < o; ++a)(s = i[a]) && e.call(s, s.__data__, a, i);
    return this
}

function mi(e) {
    return function() {
        this.removeAttribute(e)
    }
}

function hi(e) {
    return function() {
        this.removeAttributeNS(e.space, e.local)
    }
}

function gi(e, t) {
    return function() {
        this.setAttribute(e, t)
    }
}

function _i(e, t) {
    return function() {
        this.setAttributeNS(e.space, e.local, t)
    }
}

function vi(e, t) {
    return function() {
        var n = t.apply(this, arguments);
        n == null ? this.removeAttribute(e) : this.setAttribute(e, n)
    }
}

function yi(e, t) {
    return function() {
        var n = t.apply(this, arguments);
        n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n)
    }
}

function bi(e, t) {
    var n = wr(e);
    if (arguments.length < 2) {
        var r = this.node();
        return n.local ? r.getAttributeNS(n.space, n.local) : r.getAttribute(n)
    }
    return this.each((t == null ? n.local ? hi : mi : typeof t == `function` ? n.local ? yi : vi : n.local ? _i : gi)(n, t))
}

function xi(e) {
    return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView
}

function Si(e) {
    return function() {
        this.style.removeProperty(e)
    }
}

function Ci(e, t, n) {
    return function() {
        this.style.setProperty(e, t, n)
    }
}

function wi(e, t, n) {
    return function() {
        var r = t.apply(this, arguments);
        r == null ? this.style.removeProperty(e) : this.style.setProperty(e, r, n)
    }
}

function Ti(e, t, n) {
    return arguments.length > 1 ? this.each((t == null ? Si : typeof t == `function` ? wi : Ci)(e, t, n ?? ``)) : Ei(this.node(), e)
}

function Ei(e, t) {
    return e.style.getPropertyValue(t) || xi(e).getComputedStyle(e, null).getPropertyValue(t)
}

function Di(e) {
    return function() {
        delete this[e]
    }
}

function Oi(e, t) {
    return function() {
        this[e] = t
    }
}

function ki(e, t) {
    return function() {
        var n = t.apply(this, arguments);
        n == null ? delete this[e] : this[e] = n
    }
}

function Ai(e, t) {
    return arguments.length > 1 ? this.each((t == null ? Di : typeof t == `function` ? ki : Oi)(e, t)) : this.node()[e]
}

function ji(e) {
    return e.trim().split(/^|\s+/)
}

function Mi(e) {
    return e.classList || new Ni(e)
}

function Ni(e) {
    this._node = e, this._names = ji(e.getAttribute(`class`) || ``)
}
Ni.prototype = {
    add: function(e) {
        this._names.indexOf(e) < 0 && (this._names.push(e), this._node.setAttribute(`class`, this._names.join(` `)))
    },
    remove: function(e) {
        var t = this._names.indexOf(e);
        t >= 0 && (this._names.splice(t, 1), this._node.setAttribute(`class`, this._names.join(` `)))
    },
    contains: function(e) {
        return this._names.indexOf(e) >= 0
    }
};

function Pi(e, t) {
    for (var n = Mi(e), r = -1, i = t.length; ++r < i;) n.add(t[r])
}

function Fi(e, t) {
    for (var n = Mi(e), r = -1, i = t.length; ++r < i;) n.remove(t[r])
}

function Ii(e) {
    return function() {
        Pi(this, e)
    }
}

function Li(e) {
    return function() {
        Fi(this, e)
    }
}

function Ri(e, t) {
    return function() {
        (t.apply(this, arguments) ? Pi : Fi)(this, e)
    }
}

function zi(e, t) {
    var n = ji(e + ``);
    if (arguments.length < 2) {
        for (var r = Mi(this.node()), i = -1, a = n.length; ++i < a;)
            if (!r.contains(n[i])) return !1;
        return !0
    }
    return this.each((typeof t == `function` ? Ri : t ? Ii : Li)(n, t))
}

function Bi() {
    this.textContent = ``
}

function Vi(e) {
    return function() {
        this.textContent = e
    }
}

function Hi(e) {
    return function() {
        var t = e.apply(this, arguments);
        this.textContent = t ?? ``
    }
}

function Ui(e) {
    return arguments.length ? this.each(e == null ? Bi : (typeof e == `function` ? Hi : Vi)(e)) : this.node().textContent
}

function Wi() {
    this.innerHTML = ``
}

function Gi(e) {
    return function() {
        this.innerHTML = e
    }
}

function Ki(e) {
    return function() {
        var t = e.apply(this, arguments);
        this.innerHTML = t ?? ``
    }
}

function qi(e) {
    return arguments.length ? this.each(e == null ? Wi : (typeof e == `function` ? Ki : Gi)(e)) : this.node().innerHTML
}

function Ji() {
    this.nextSibling && this.parentNode.appendChild(this)
}

function Yi() {
    return this.each(Ji)
}

function Xi() {
    this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild)
}

function Zi() {
    return this.each(Xi)
}

function Qi(e) {
    var t = typeof e == `function` ? e : Dr(e);
    return this.select(function() {
        return this.appendChild(t.apply(this, arguments))
    })
}

function $i() {
    return null
}

function ea(e, t) {
    var n = typeof e == `function` ? e : Dr(e),
        r = t == null ? $i : typeof t == `function` ? t : kr(t);
    return this.select(function() {
        return this.insertBefore(n.apply(this, arguments), r.apply(this, arguments) || null)
    })
}

function ta() {
    var e = this.parentNode;
    e && e.removeChild(this)
}

function na() {
    return this.each(ta)
}

function ra() {
    var e = this.cloneNode(!1),
        t = this.parentNode;
    return t ? t.insertBefore(e, this.nextSibling) : e
}

function ia() {
    var e = this.cloneNode(!0),
        t = this.parentNode;
    return t ? t.insertBefore(e, this.nextSibling) : e
}

function aa(e) {
    return this.select(e ? ia : ra)
}

function oa(e) {
    return arguments.length ? this.property(`__data__`, e) : this.node().__data__
}

function sa(e) {
    return function(t) {
        e.call(this, t, this.__data__)
    }
}

function ca(e) {
    return e.trim().split(/^|\s+/).map(function(e) {
        var t = ``,
            n = e.indexOf(`.`);
        return n >= 0 && (t = e.slice(n + 1), e = e.slice(0, n)), {
            type: e,
            name: t
        }
    })
}

function la(e) {
    return function() {
        var t = this.__on;
        if (t) {
            for (var n = 0, r = -1, i = t.length, a; n < i; ++n) a = t[n], (!e.type || a.type === e.type) && a.name === e.name ? this.removeEventListener(a.type, a.listener, a.options) : t[++r] = a;
            ++r ? t.length = r : delete this.__on
        }
    }
}

function ua(e, t, n) {
    return function() {
        var r = this.__on,
            i, a = sa(t);
        if (r) {
            for (var o = 0, s = r.length; o < s; ++o)
                if ((i = r[o]).type === e.type && i.name === e.name) {
                    this.removeEventListener(i.type, i.listener, i.options), this.addEventListener(i.type, i.listener = a, i.options = n), i.value = t;
                    return
                }
        }
        this.addEventListener(e.type, a, n), i = {
            type: e.type,
            name: e.name,
            value: t,
            listener: a,
            options: n
        }, r ? r.push(i) : this.__on = [i]
    }
}

function da(e, t, n) {
    var r = ca(e + ``),
        i, a = r.length,
        o;
    if (arguments.length < 2) {
        var s = this.node().__on;
        if (s) {
            for (var c = 0, l = s.length, u; c < l; ++c)
                for (i = 0, u = s[c]; i < a; ++i)
                    if ((o = r[i]).type === u.type && o.name === u.name) return u.value
        }
        return
    }
    for (s = t ? ua : la, i = 0; i < a; ++i) this.each(s(r[i], t, n));
    return this
}

function fa(e, t, n) {
    var r = xi(e),
        i = r.CustomEvent;
    typeof i == `function` ? i = new i(t, n) : (i = r.document.createEvent(`Event`), n ? (i.initEvent(t, n.bubbles, n.cancelable), i.detail = n.detail) : i.initEvent(t, !1, !1)), e.dispatchEvent(i)
}

function pa(e, t) {
    return function() {
        return fa(this, e, t)
    }
}

function ma(e, t) {
    return function() {
        return fa(this, e, t.apply(this, arguments))
    }
}

function ha(e, t) {
    return this.each((typeof t == `function` ? ma : pa)(e, t))
}

function* ga() {
    for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
        for (var r = e[t], i = 0, a = r.length, o; i < a; ++i)(o = r[i]) && (yield o)
}
var _a = [null];

function va(e, t) {
    this._groups = e, this._parents = t
}

function ya() {
    return new va([
        [document.documentElement]
    ], _a)
}

function ba() {
    return this
}
va.prototype = ya.prototype = {
    constructor: va,
    select: Ar,
    selectAll: Fr,
    selectChild: Vr,
    selectChildren: Gr,
    filter: Kr,
    data: ei,
    enter: Jr,
    exit: ni,
    join: ri,
    merge: ii,
    selection: ba,
    order: ai,
    sort: oi,
    call: ci,
    nodes: li,
    node: ui,
    size: di,
    empty: fi,
    each: pi,
    attr: bi,
    style: Ti,
    property: Ai,
    classed: zi,
    text: Ui,
    html: qi,
    raise: Yi,
    lower: Zi,
    append: Qi,
    insert: ea,
    remove: na,
    clone: aa,
    datum: oa,
    on: da,
    dispatch: ha,
    [Symbol.iterator]: ga
};

function xa(e) {
    return typeof e == `string` ? new va([
        [document.querySelector(e)]
    ], [document.documentElement]) : new va([
        [e]
    ], _a)
}

function Sa(e) {
    let t;
    for (; t = e.sourceEvent;) e = t;
    return e
}

function Ca(e, t) {
    if (e = Sa(e), t === void 0 && (t = e.currentTarget), t) {
        var n = t.ownerSVGElement || t;
        if (n.createSVGPoint) {
            var r = n.createSVGPoint();
            return r.x = e.clientX, r.y = e.clientY, r = r.matrixTransform(t.getScreenCTM().inverse()), [r.x, r.y]
        }
        if (t.getBoundingClientRect) {
            var i = t.getBoundingClientRect();
            return [e.clientX - i.left - t.clientLeft, e.clientY - i.top - t.clientTop]
        }
    }
    return [e.pageX, e.pageY]
}
var wa = {
        passive: !1
    },
    Ta = {
        capture: !0,
        passive: !1
    };

function Ea(e) {
    e.stopImmediatePropagation()
}

function Da(e) {
    e.preventDefault(), e.stopImmediatePropagation()
}

function Oa(e) {
    var t = e.document.documentElement,
        n = xa(e).on(`dragstart.drag`, Da, Ta);
    `onselectstart` in t ? n.on(`selectstart.drag`, Da, Ta) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = `none`)
}

function ka(e, t) {
    var n = e.document.documentElement,
        r = xa(e).on(`dragstart.drag`, null);
    t && (r.on(`click.drag`, Da, Ta), setTimeout(function() {
        r.on(`click.drag`, null)
    }, 0)), `onselectstart` in n ? r.on(`selectstart.drag`, null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect)
}
var Aa = e => () => e;

function ja(e, {
    sourceEvent: t,
    subject: n,
    target: r,
    identifier: i,
    active: a,
    x: o,
    y: s,
    dx: c,
    dy: l,
    dispatch: u
}) {
    Object.defineProperties(this, {
        type: {
            value: e,
            enumerable: !0,
            configurable: !0
        },
        sourceEvent: {
            value: t,
            enumerable: !0,
            configurable: !0
        },
        subject: {
            value: n,
            enumerable: !0,
            configurable: !0
        },
        target: {
            value: r,
            enumerable: !0,
            configurable: !0
        },
        identifier: {
            value: i,
            enumerable: !0,
            configurable: !0
        },
        active: {
            value: a,
            enumerable: !0,
            configurable: !0
        },
        x: {
            value: o,
            enumerable: !0,
            configurable: !0
        },
        y: {
            value: s,
            enumerable: !0,
            configurable: !0
        },
        dx: {
            value: c,
            enumerable: !0,
            configurable: !0
        },
        dy: {
            value: l,
            enumerable: !0,
            configurable: !0
        },
        _: {
            value: u
        }
    })
}
ja.prototype.on = function() {
    var e = this._.on.apply(this._, arguments);
    return e === this._ ? this : e
};

function Ma(e) {
    return !e.ctrlKey && !e.button
}

function Na() {
    return this.parentNode
}

function Pa(e, t) {
    return t ?? {
        x: e.x,
        y: e.y
    }
}

function Fa() {
    return navigator.maxTouchPoints || `ontouchstart` in this
}

function Ia() {
    var e = Ma,
        t = Na,
        n = Pa,
        r = Fa,
        i = {},
        a = vr(`start`, `drag`, `end`),
        o = 0,
        s, c, l, u, d = 0;

    function f(e) {
        e.on(`mousedown.drag`, p).filter(r).on(`touchstart.drag`, g).on(`touchmove.drag`, _, wa).on(`touchend.drag touchcancel.drag`, v).style(`touch-action`, `none`).style(`-webkit-tap-highlight-color`, `rgba(0,0,0,0)`)
    }

    function p(n, r) {
        if (!(u || !e.call(this, n, r))) {
            var i = y(this, t.call(this, n, r), n, r, `mouse`);
            i && (xa(n.view).on(`mousemove.drag`, m, Ta).on(`mouseup.drag`, h, Ta), Oa(n.view), Ea(n), l = !1, s = n.clientX, c = n.clientY, i(`start`, n))
        }
    }

    function m(e) {
        if (Da(e), !l) {
            var t = e.clientX - s,
                n = e.clientY - c;
            l = t * t + n * n > d
        }
        i.mouse(`drag`, e)
    }

    function h(e) {
        xa(e.view).on(`mousemove.drag mouseup.drag`, null), ka(e.view, l), Da(e), i.mouse(`end`, e)
    }

    function g(n, r) {
        if (e.call(this, n, r)) {
            var i = n.changedTouches,
                a = t.call(this, n, r),
                o = i.length,
                s, c;
            for (s = 0; s < o; ++s)(c = y(this, a, n, r, i[s].identifier, i[s])) && (Ea(n), c(`start`, n, i[s]))
        }
    }

    function _(e) {
        var t = e.changedTouches,
            n = t.length,
            r, a;
        for (r = 0; r < n; ++r)(a = i[t[r].identifier]) && (Da(e), a(`drag`, e, t[r]))
    }

    function v(e) {
        var t = e.changedTouches,
            n = t.length,
            r, a;
        for (u && clearTimeout(u), u = setTimeout(function() {
                u = null
            }, 500), r = 0; r < n; ++r)(a = i[t[r].identifier]) && (Ea(e), a(`end`, e, t[r]))
    }

    function y(e, t, r, s, c, l) {
        var u = a.copy(),
            d = Ca(l || r, t),
            p, m, h;
        if ((h = n.call(e, new ja(`beforestart`, {
                sourceEvent: r,
                target: f,
                identifier: c,
                active: o,
                x: d[0],
                y: d[1],
                dx: 0,
                dy: 0,
                dispatch: u
            }), s)) != null) return p = h.x - d[0] || 0, m = h.y - d[1] || 0,
            function n(r, a, l) {
                var g = d,
                    _;
                switch (r) {
                    case `start`:
                        i[c] = n, _ = o++;
                        break;
                    case `end`:
                        delete i[c], --o;
                    case `drag`:
                        d = Ca(l || a, t), _ = o;
                        break
                }
                u.call(r, e, new ja(r, {
                    sourceEvent: a,
                    subject: h,
                    target: f,
                    identifier: c,
                    active: _,
                    x: d[0] + p,
                    y: d[1] + m,
                    dx: d[0] - g[0],
                    dy: d[1] - g[1],
                    dispatch: u
                }), s)
            }
    }
    return f.filter = function(t) {
        return arguments.length ? (e = typeof t == `function` ? t : Aa(!!t), f) : e
    }, f.container = function(e) {
        return arguments.length ? (t = typeof e == `function` ? e : Aa(e), f) : t
    }, f.subject = function(e) {
        return arguments.length ? (n = typeof e == `function` ? e : Aa(e), f) : n
    }, f.touchable = function(e) {
        return arguments.length ? (r = typeof e == `function` ? e : Aa(!!e), f) : r
    }, f.on = function() {
        var e = a.on.apply(a, arguments);
        return e === a ? f : e
    }, f.clickDistance = function(e) {
        return arguments.length ? (d = (e = +e) * e, f) : Math.sqrt(d)
    }, f
}

function La(e, t, n) {
    e.prototype = t.prototype = n, n.constructor = e
}

function Ra(e, t) {
    var n = Object.create(e.prototype);
    for (var r in t) n[r] = t[r];
    return n
}

function za() {}
var Ba = .7,
    Va = 1 / Ba,
    Ha = `\\s*([+-]?\\d+)\\s*`,
    Ua = `\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*`,
    Wa = `\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*`,
    Ga = /^#([0-9a-f]{3,8})$/,
    Ka = RegExp(`^rgb\\(${Ha},${Ha},${Ha}\\)$`),
    qa = RegExp(`^rgb\\(${Wa},${Wa},${Wa}\\)$`),
    Ja = RegExp(`^rgba\\(${Ha},${Ha},${Ha},${Ua}\\)$`),
    Ya = RegExp(`^rgba\\(${Wa},${Wa},${Wa},${Ua}\\)$`),
    Xa = RegExp(`^hsl\\(${Ua},${Wa},${Wa}\\)$`),
    Za = RegExp(`^hsla\\(${Ua},${Wa},${Wa},${Ua}\\)$`),
    Qa = {
        aliceblue: 15792383,
        antiquewhite: 16444375,
        aqua: 65535,
        aquamarine: 8388564,
        azure: 15794175,
        beige: 16119260,
        bisque: 16770244,
        black: 0,
        blanchedalmond: 16772045,
        blue: 255,
        blueviolet: 9055202,
        brown: 10824234,
        burlywood: 14596231,
        cadetblue: 6266528,
        chartreuse: 8388352,
        chocolate: 13789470,
        coral: 16744272,
        cornflowerblue: 6591981,
        cornsilk: 16775388,
        crimson: 14423100,
        cyan: 65535,
        darkblue: 139,
        darkcyan: 35723,
        darkgoldenrod: 12092939,
        darkgray: 11119017,
        darkgreen: 25600,
        darkgrey: 11119017,
        darkkhaki: 12433259,
        darkmagenta: 9109643,
        darkolivegreen: 5597999,
        darkorange: 16747520,
        darkorchid: 10040012,
        darkred: 9109504,
        darksalmon: 15308410,
        darkseagreen: 9419919,
        darkslateblue: 4734347,
        darkslategray: 3100495,
        darkslategrey: 3100495,
        darkturquoise: 52945,
        darkviolet: 9699539,
        deeppink: 16716947,
        deepskyblue: 49151,
        dimgray: 6908265,
        dimgrey: 6908265,
        dodgerblue: 2003199,
        firebrick: 11674146,
        floralwhite: 16775920,
        forestgreen: 2263842,
        fuchsia: 16711935,
        gainsboro: 14474460,
        ghostwhite: 16316671,
        gold: 16766720,
        goldenrod: 14329120,
        gray: 8421504,
        green: 32768,
        greenyellow: 11403055,
        grey: 8421504,
        honeydew: 15794160,
        hotpink: 16738740,
        indianred: 13458524,
        indigo: 4915330,
        ivory: 16777200,
        khaki: 15787660,
        lavender: 15132410,
        lavenderblush: 16773365,
        lawngreen: 8190976,
        lemonchiffon: 16775885,
        lightblue: 11393254,
        lightcoral: 15761536,
        lightcyan: 14745599,
        lightgoldenrodyellow: 16448210,
        lightgray: 13882323,
        lightgreen: 9498256,
        lightgrey: 13882323,
        lightpink: 16758465,
        lightsalmon: 16752762,
        lightseagreen: 2142890,
        lightskyblue: 8900346,
        lightslategray: 7833753,
        lightslategrey: 7833753,
        lightsteelblue: 11584734,
        lightyellow: 16777184,
        lime: 65280,
        limegreen: 3329330,
        linen: 16445670,
        magenta: 16711935,
        maroon: 8388608,
        mediumaquamarine: 6737322,
        mediumblue: 205,
        mediumorchid: 12211667,
        mediumpurple: 9662683,
        mediumseagreen: 3978097,
        mediumslateblue: 8087790,
        mediumspringgreen: 64154,
        mediumturquoise: 4772300,
        mediumvioletred: 13047173,
        midnightblue: 1644912,
        mintcream: 16121850,
        mistyrose: 16770273,
        moccasin: 16770229,
        navajowhite: 16768685,
        navy: 128,
        oldlace: 16643558,
        olive: 8421376,
        olivedrab: 7048739,
        orange: 16753920,
        orangered: 16729344,
        orchid: 14315734,
        palegoldenrod: 15657130,
        palegreen: 10025880,
        paleturquoise: 11529966,
        palevioletred: 14381203,
        papayawhip: 16773077,
        peachpuff: 16767673,
        peru: 13468991,
        pink: 16761035,
        plum: 14524637,
        powderblue: 11591910,
        purple: 8388736,
        rebeccapurple: 6697881,
        red: 16711680,
        rosybrown: 12357519,
        royalblue: 4286945,
        saddlebrown: 9127187,
        salmon: 16416882,
        sandybrown: 16032864,
        seagreen: 3050327,
        seashell: 16774638,
        sienna: 10506797,
        silver: 12632256,
        skyblue: 8900331,
        slateblue: 6970061,
        slategray: 7372944,
        slategrey: 7372944,
        snow: 16775930,
        springgreen: 65407,
        steelblue: 4620980,
        tan: 13808780,
        teal: 32896,
        thistle: 14204888,
        tomato: 16737095,
        turquoise: 4251856,
        violet: 15631086,
        wheat: 16113331,
        white: 16777215,
        whitesmoke: 16119285,
        yellow: 16776960,
        yellowgreen: 10145074
    };
La(za, ro, {
    copy(e) {
        return Object.assign(new this.constructor, this, e)
    },
    displayable() {
        return this.rgb().displayable()
    },
    hex: $a,
    formatHex: $a,
    formatHex8: eo,
    formatHsl: to,
    formatRgb: no,
    toString: no
});

function $a() {
    return this.rgb().formatHex()
}

function eo() {
    return this.rgb().formatHex8()
}

function to() {
    return _o(this).formatHsl()
}

function no() {
    return this.rgb().formatRgb()
}

function ro(e) {
    var t, n;
    return e = (e + ``).trim().toLowerCase(), (t = Ga.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? io(t) : n === 3 ? new co(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? ao(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? ao(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = Ka.exec(e)) ? new co(t[1], t[2], t[3], 1) : (t = qa.exec(e)) ? new co(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = Ja.exec(e)) ? ao(t[1], t[2], t[3], t[4]) : (t = Ya.exec(e)) ? ao(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = Xa.exec(e)) ? go(t[1], t[2] / 100, t[3] / 100, 1) : (t = Za.exec(e)) ? go(t[1], t[2] / 100, t[3] / 100, t[4]) : Qa.hasOwnProperty(e) ? io(Qa[e]) : e === `transparent` ? new co(NaN, NaN, NaN, 0) : null
}

function io(e) {
    return new co(e >> 16 & 255, e >> 8 & 255, e & 255, 1)
}

function ao(e, t, n, r) {
    return r <= 0 && (e = t = n = NaN), new co(e, t, n, r)
}

function oo(e) {
    return e instanceof za || (e = ro(e)), e ? (e = e.rgb(), new co(e.r, e.g, e.b, e.opacity)) : new co
}

function so(e, t, n, r) {
    return arguments.length === 1 ? oo(e) : new co(e, t, n, r ?? 1)
}

function co(e, t, n, r) {
    this.r = +e, this.g = +t, this.b = +n, this.opacity = +r
}
La(co, so, Ra(za, {
    brighter(e) {
        return e = e == null ? Va : Va ** +e, new co(this.r * e, this.g * e, this.b * e, this.opacity)
    },
    darker(e) {
        return e = e == null ? Ba : Ba ** +e, new co(this.r * e, this.g * e, this.b * e, this.opacity)
    },
    rgb() {
        return this
    },
    clamp() {
        return new co(mo(this.r), mo(this.g), mo(this.b), po(this.opacity))
    },
    displayable() {
        return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1
    },
    hex: lo,
    formatHex: lo,
    formatHex8: uo,
    formatRgb: fo,
    toString: fo
}));

function lo() {
    return `#${ho(this.r)}${ho(this.g)}${ho(this.b)}`
}

function uo() {
    return `#${ho(this.r)}${ho(this.g)}${ho(this.b)}${ho((isNaN(this.opacity)?1:this.opacity)*255)}`
}

function fo() {
    let e = po(this.opacity);
    return `${e===1?`rgb(`:`rgba(`}${mo(this.r)}, ${mo(this.g)}, ${mo(this.b)}${e===1?`)`:`, ${e})`}`
}

function po(e) {
    return isNaN(e) ? 1 : Math.max(0, Math.min(1, e))
}

function mo(e) {
    return Math.max(0, Math.min(255, Math.round(e) || 0))
}

function ho(e) {
    return e = mo(e), (e < 16 ? `0` : ``) + e.toString(16)
}

function go(e, t, n, r) {
    return r <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new yo(e, t, n, r)
}

function _o(e) {
    if (e instanceof yo) return new yo(e.h, e.s, e.l, e.opacity);
    if (e instanceof za || (e = ro(e)), !e) return new yo;
    if (e instanceof yo) return e;
    e = e.rgb();
    var t = e.r / 255,
        n = e.g / 255,
        r = e.b / 255,
        i = Math.min(t, n, r),
        a = Math.max(t, n, r),
        o = NaN,
        s = a - i,
        c = (a + i) / 2;
    return s ? (o = t === a ? (n - r) / s + (n < r) * 6 : n === a ? (r - t) / s + 2 : (t - n) / s + 4, s /= c < .5 ? a + i : 2 - a - i, o *= 60) : s = c > 0 && c < 1 ? 0 : o, new yo(o, s, c, e.opacity)
}

function vo(e, t, n, r) {
    return arguments.length === 1 ? _o(e) : new yo(e, t, n, r ?? 1)
}

function yo(e, t, n, r) {
    this.h = +e, this.s = +t, this.l = +n, this.opacity = +r
}
La(yo, vo, Ra(za, {
    brighter(e) {
        return e = e == null ? Va : Va ** +e, new yo(this.h, this.s, this.l * e, this.opacity)
    },
    darker(e) {
        return e = e == null ? Ba : Ba ** +e, new yo(this.h, this.s, this.l * e, this.opacity)
    },
    rgb() {
        var e = this.h % 360 + (this.h < 0) * 360,
            t = isNaN(e) || isNaN(this.s) ? 0 : this.s,
            n = this.l,
            r = n + (n < .5 ? n : 1 - n) * t,
            i = 2 * n - r;
        return new co(So(e >= 240 ? e - 240 : e + 120, i, r), So(e, i, r), So(e < 120 ? e + 240 : e - 120, i, r), this.opacity)
    },
    clamp() {
        return new yo(bo(this.h), xo(this.s), xo(this.l), po(this.opacity))
    },
    displayable() {
        return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1
    },
    formatHsl() {
        let e = po(this.opacity);
        return `${e===1?`hsl(`:`hsla(`}${bo(this.h)}, ${xo(this.s)*100}%, ${xo(this.l)*100}%${e===1?`)`:`, ${e})`}`
    }
}));

function bo(e) {
    return e = (e || 0) % 360, e < 0 ? e + 360 : e
}

function xo(e) {
    return Math.max(0, Math.min(1, e || 0))
}

function So(e, t, n) {
    return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255
}
var Co = e => () => e;

function wo(e, t) {
    return function(n) {
        return e + n * t
    }
}

function To(e, t, n) {
    return e **= +n, t = t ** +n - e, n = 1 / n,
        function(r) {
            return (e + r * t) ** +n
        }
}

function Eo(e) {
    return (e = +e) == 1 ? Do : function(t, n) {
        return n - t ? To(t, n, e) : Co(isNaN(t) ? n : t)
    }
}

function Do(e, t) {
    var n = t - e;
    return n ? wo(e, n) : Co(isNaN(e) ? t : e)
}
var Oo = (function e(t) {
    var n = Eo(t);

    function r(e, t) {
        var r = n((e = so(e)).r, (t = so(t)).r),
            i = n(e.g, t.g),
            a = n(e.b, t.b),
            o = Do(e.opacity, t.opacity);
        return function(t) {
            return e.r = r(t), e.g = i(t), e.b = a(t), e.opacity = o(t), e + ``
        }
    }
    return r.gamma = e, r
})(1);

function ko(e, t) {
    t ||= [];
    var n = e ? Math.min(t.length, e.length) : 0,
        r = t.slice(),
        i;
    return function(a) {
        for (i = 0; i < n; ++i) r[i] = e[i] * (1 - a) + t[i] * a;
        return r
    }
}

function Ao(e) {
    return ArrayBuffer.isView(e) && !(e instanceof DataView)
}

function jo(e, t) {
    var n = t ? t.length : 0,
        r = e ? Math.min(n, e.length) : 0,
        i = Array(r),
        a = Array(n),
        o;
    for (o = 0; o < r; ++o) i[o] = Bo(e[o], t[o]);
    for (; o < n; ++o) a[o] = t[o];
    return function(e) {
        for (o = 0; o < r; ++o) a[o] = i[o](e);
        return a
    }
}

function Mo(e, t) {
    var n = new Date;
    return e = +e, t = +t,
        function(r) {
            return n.setTime(e * (1 - r) + t * r), n
        }
}

function No(e, t) {
    return e = +e, t = +t,
        function(n) {
            return e * (1 - n) + t * n
        }
}

function Po(e, t) {
    var n = {},
        r = {},
        i;
    for (i in (typeof e != `object` || !e) && (e = {}), (typeof t != `object` || !t) && (t = {}), t) i in e ? n[i] = Bo(e[i], t[i]) : r[i] = t[i];
    return function(e) {
        for (i in n) r[i] = n[i](e);
        return r
    }
}
var Fo = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
    Io = new RegExp(Fo.source, `g`);

function Lo(e) {
    return function() {
        return e
    }
}

function Ro(e) {
    return function(t) {
        return e(t) + ``
    }
}

function zo(e, t) {
    var n = Fo.lastIndex = Io.lastIndex = 0,
        r, i, a, o = -1,
        s = [],
        c = [];
    for (e += ``, t += ``;
        (r = Fo.exec(e)) && (i = Io.exec(t));)(a = i.index) > n && (a = t.slice(n, a), s[o] ? s[o] += a : s[++o] = a), (r = r[0]) === (i = i[0]) ? s[o] ? s[o] += i : s[++o] = i : (s[++o] = null, c.push({
        i: o,
        x: No(r, i)
    })), n = Io.lastIndex;
    return n < t.length && (a = t.slice(n), s[o] ? s[o] += a : s[++o] = a), s.length < 2 ? c[0] ? Ro(c[0].x) : Lo(t) : (t = c.length, function(e) {
        for (var n = 0, r; n < t; ++n) s[(r = c[n]).i] = r.x(e);
        return s.join(``)
    })
}

function Bo(e, t) {
    var n = typeof t,
        r;
    return t == null || n === `boolean` ? Co(t) : (n === `number` ? No : n === `string` ? (r = ro(t)) ? (t = r, Oo) : zo : t instanceof ro ? Oo : t instanceof Date ? Mo : Ao(t) ? ko : Array.isArray(t) ? jo : typeof t.valueOf != `function` && typeof t.toString != `function` || isNaN(t) ? Po : No)(e, t)
}
var Vo = 180 / Math.PI,
    Ho = {
        translateX: 0,
        translateY: 0,
        rotate: 0,
        skewX: 0,
        scaleX: 1,
        scaleY: 1
    };

function Uo(e, t, n, r, i, a) {
    var o, s, c;
    return (o = Math.sqrt(e * e + t * t)) && (e /= o, t /= o), (c = e * n + t * r) && (n -= e * c, r -= t * c), (s = Math.sqrt(n * n + r * r)) && (n /= s, r /= s, c /= s), e * r < t * n && (e = -e, t = -t, c = -c, o = -o), {
        translateX: i,
        translateY: a,
        rotate: Math.atan2(t, e) * Vo,
        skewX: Math.atan(c) * Vo,
        scaleX: o,
        scaleY: s
    }
}
var Wo;

function Go(e) {
    let t = new(typeof DOMMatrix == `function` ? DOMMatrix : WebKitCSSMatrix)(e + ``);
    return t.isIdentity ? Ho : Uo(t.a, t.b, t.c, t.d, t.e, t.f)
}

function Ko(e) {
    return e == null || (Wo ||= document.createElementNS(`http://www.w3.org/2000/svg`, `g`), Wo.setAttribute(`transform`, e), !(e = Wo.transform.baseVal.consolidate())) ? Ho : (e = e.matrix, Uo(e.a, e.b, e.c, e.d, e.e, e.f))
}

function qo(e, t, n, r) {
    function i(e) {
        return e.length ? e.pop() + ` ` : ``
    }

    function a(e, r, i, a, o, s) {
        if (e !== i || r !== a) {
            var c = o.push(`translate(`, null, t, null, n);
            s.push({
                i: c - 4,
                x: No(e, i)
            }, {
                i: c - 2,
                x: No(r, a)
            })
        } else(i || a) && o.push(`translate(` + i + t + a + n)
    }

    function o(e, t, n, a) {
        e === t ? t && n.push(i(n) + `rotate(` + t + r) : (e - t > 180 ? t += 360 : t - e > 180 && (e += 360), a.push({
            i: n.push(i(n) + `rotate(`, null, r) - 2,
            x: No(e, t)
        }))
    }

    function s(e, t, n, a) {
        e === t ? t && n.push(i(n) + `skewX(` + t + r) : a.push({
            i: n.push(i(n) + `skewX(`, null, r) - 2,
            x: No(e, t)
        })
    }

    function c(e, t, n, r, a, o) {
        if (e !== n || t !== r) {
            var s = a.push(i(a) + `scale(`, null, `,`, null, `)`);
            o.push({
                i: s - 4,
                x: No(e, n)
            }, {
                i: s - 2,
                x: No(t, r)
            })
        } else(n !== 1 || r !== 1) && a.push(i(a) + `scale(` + n + `,` + r + `)`)
    }
    return function(t, n) {
        var r = [],
            i = [];
        return t = e(t), n = e(n), a(t.translateX, t.translateY, n.translateX, n.translateY, r, i), o(t.rotate, n.rotate, r, i), s(t.skewX, n.skewX, r, i), c(t.scaleX, t.scaleY, n.scaleX, n.scaleY, r, i), t = n = null,
            function(e) {
                for (var t = -1, n = i.length, a; ++t < n;) r[(a = i[t]).i] = a.x(e);
                return r.join(``)
            }
    }
}
var Jo = qo(Go, `px, `, `px)`, `deg)`),
    Yo = qo(Ko, `, `, `)`, `)`),
    Xo = 1e-12;

function Zo(e) {
    return ((e = Math.exp(e)) + 1 / e) / 2
}

function Qo(e) {
    return ((e = Math.exp(e)) - 1 / e) / 2
}

function $o(e) {
    return ((e = Math.exp(2 * e)) - 1) / (e + 1)
}
var es = (function e(t, n, r) {
        function i(e, i) {
            var a = e[0],
                o = e[1],
                s = e[2],
                c = i[0],
                l = i[1],
                u = i[2],
                d = c - a,
                f = l - o,
                p = d * d + f * f,
                m, h;
            if (p < Xo) h = Math.log(u / s) / t, m = function(e) {
                return [a + e * d, o + e * f, s * Math.exp(t * e * h)]
            };
            else {
                var g = Math.sqrt(p),
                    _ = (u * u - s * s + r * p) / (2 * s * n * g),
                    v = (u * u - s * s - r * p) / (2 * u * n * g),
                    y = Math.log(Math.sqrt(_ * _ + 1) - _);
                h = (Math.log(Math.sqrt(v * v + 1) - v) - y) / t, m = function(e) {
                    var r = e * h,
                        i = Zo(y),
                        c = s / (n * g) * (i * $o(t * r + y) - Qo(y));
                    return [a + c * d, o + c * f, s * i / Zo(t * r + y)]
                }
            }
            return m.duration = h * 1e3 * t / Math.SQRT2, m
        }
        return i.rho = function(t) {
            var n = Math.max(.001, +t),
                r = n * n;
            return e(n, r, r * r)
        }, i
    })(Math.SQRT2, 2, 4),
    ts = 0,
    ns = 0,
    rs = 0,
    is = 1e3,
    as, os, ss = 0,
    cs = 0,
    ls = 0,
    us = typeof performance == `object` && performance.now ? performance : Date,
    ds = typeof window == `object` && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
        setTimeout(e, 17)
    };

function fs() {
    return cs ||= (ds(ps), us.now() + ls)
}

function ps() {
    cs = 0
}

function ms() {
    this._call = this._time = this._next = null
}
ms.prototype = hs.prototype = {
    constructor: ms,
    restart: function(e, t, n) {
        if (typeof e != `function`) throw TypeError(`callback is not a function`);
        n = (n == null ? fs() : +n) + (t == null ? 0 : +t), !this._next && os !== this && (os ? os._next = this : as = this, os = this), this._call = e, this._time = n, bs()
    },
    stop: function() {
        this._call && (this._call = null, this._time = 1 / 0, bs())
    }
};

function hs(e, t, n) {
    var r = new ms;
    return r.restart(e, t, n), r
}

function gs() {
    fs(), ++ts;
    for (var e = as, t; e;)(t = cs - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
    --ts
}

function _s() {
    cs = (ss = us.now()) + ls, ts = ns = 0;
    try {
        gs()
    } finally {
        ts = 0, ys(), cs = 0
    }
}

function vs() {
    var e = us.now(),
        t = e - ss;
    t > is && (ls -= t, ss = e)
}

function ys() {
    for (var e, t = as, n, r = 1 / 0; t;) t._call ? (r > t._time && (r = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : as = n);
    os = e, bs(r)
}

function bs(e) {
    ts || (ns &&= clearTimeout(ns), e - cs > 24 ? (e < 1 / 0 && (ns = setTimeout(_s, e - us.now() - ls)), rs &&= clearInterval(rs)) : (rs ||= (ss = us.now(), setInterval(vs, is)), ts = 1, ds(_s)))
}

function xs(e, t, n) {
    var r = new ms;
    return t = t == null ? 0 : +t, r.restart(n => {
        r.stop(), e(n + t)
    }, t, n), r
}
var Ss = vr(`start`, `end`, `cancel`, `interrupt`),
    Cs = [];

function ws(e, t, n, r, i, a) {
    var o = e.__transition;
    if (!o) e.__transition = {};
    else if (n in o) return;
    Os(e, n, {
        name: t,
        index: r,
        group: i,
        on: Ss,
        tween: Cs,
        time: a.time,
        delay: a.delay,
        duration: a.duration,
        ease: a.ease,
        timer: null,
        state: 0
    })
}

function Ts(e, t) {
    var n = Ds(e, t);
    if (n.state > 0) throw Error(`too late; already scheduled`);
    return n
}

function Es(e, t) {
    var n = Ds(e, t);
    if (n.state > 3) throw Error(`too late; already running`);
    return n
}

function Ds(e, t) {
    var n = e.__transition;
    if (!n || !(n = n[t])) throw Error(`transition not found`);
    return n
}

function Os(e, t, n) {
    var r = e.__transition,
        i;
    r[t] = n, n.timer = hs(a, 0, n.time);

    function a(e) {
        n.state = 1, n.timer.restart(o, n.delay, n.time), n.delay <= e && o(e - n.delay)
    }

    function o(a) {
        var l, u, d, f;
        if (n.state !== 1) return c();
        for (l in r)
            if (f = r[l], f.name === n.name) {
                if (f.state === 3) return xs(o);
                f.state === 4 ? (f.state = 6, f.timer.stop(), f.on.call(`interrupt`, e, e.__data__, f.index, f.group), delete r[l]) : +l < t && (f.state = 6, f.timer.stop(), f.on.call(`cancel`, e, e.__data__, f.index, f.group), delete r[l])
            }
        if (xs(function() {
                n.state === 3 && (n.state = 4, n.timer.restart(s, n.delay, n.time), s(a))
            }), n.state = 2, n.on.call(`start`, e, e.__data__, n.index, n.group), n.state === 2) {
            for (n.state = 3, i = Array(d = n.tween.length), l = 0, u = -1; l < d; ++l)(f = n.tween[l].value.call(e, e.__data__, n.index, n.group)) && (i[++u] = f);
            i.length = u + 1
        }
    }

    function s(t) {
        for (var r = t < n.duration ? n.ease.call(null, t / n.duration) : (n.timer.restart(c), n.state = 5, 1), a = -1, o = i.length; ++a < o;) i[a].call(e, r);
        n.state === 5 && (n.on.call(`end`, e, e.__data__, n.index, n.group), c())
    }

    function c() {
        for (var i in n.state = 6, n.timer.stop(), delete r[t], r) return;
        delete e.__transition
    }
}

function ks(e, t) {
    var n = e.__transition,
        r, i, a = !0,
        o;
    if (n) {
        for (o in t = t == null ? null : t + ``, n) {
            if ((r = n[o]).name !== t) {
                a = !1;
                continue
            }
            i = r.state > 2 && r.state < 5, r.state = 6, r.timer.stop(), r.on.call(i ? `interrupt` : `cancel`, e, e.__data__, r.index, r.group), delete n[o]
        }
        a && delete e.__transition
    }
}

function As(e) {
    return this.each(function() {
        ks(this, e)
    })
}

function js(e, t) {
    var n, r;
    return function() {
        var i = Es(this, e),
            a = i.tween;
        if (a !== n) {
            r = n = a;
            for (var o = 0, s = r.length; o < s; ++o)
                if (r[o].name === t) {
                    r = r.slice(), r.splice(o, 1);
                    break
                }
        }
        i.tween = r
    }
}

function Ms(e, t, n) {
    var r, i;
    if (typeof n != `function`) throw Error();
    return function() {
        var a = Es(this, e),
            o = a.tween;
        if (o !== r) {
            i = (r = o).slice();
            for (var s = {
                    name: t,
                    value: n
                }, c = 0, l = i.length; c < l; ++c)
                if (i[c].name === t) {
                    i[c] = s;
                    break
                }
            c === l && i.push(s)
        }
        a.tween = i
    }
}

function Ns(e, t) {
    var n = this._id;
    if (e += ``, arguments.length < 2) {
        for (var r = Ds(this.node(), n).tween, i = 0, a = r.length, o; i < a; ++i)
            if ((o = r[i]).name === e) return o.value;
        return null
    }
    return this.each((t == null ? js : Ms)(n, e, t))
}

function Ps(e, t, n) {
    var r = e._id;
    return e.each(function() {
            var e = Es(this, r);
            (e.value ||= {})[t] = n.apply(this, arguments)
        }),
        function(e) {
            return Ds(e, r).value[t]
        }
}

function Fs(e, t) {
    var n;
    return (typeof t == `number` ? No : t instanceof ro ? Oo : (n = ro(t)) ? (t = n, Oo) : zo)(e, t)
}

function Is(e) {
    return function() {
        this.removeAttribute(e)
    }
}

function Ls(e) {
    return function() {
        this.removeAttributeNS(e.space, e.local)
    }
}

function Rs(e, t, n) {
    var r, i = n + ``,
        a;
    return function() {
        var o = this.getAttribute(e);
        return o === i ? null : o === r ? a : a = t(r = o, n)
    }
}

function zs(e, t, n) {
    var r, i = n + ``,
        a;
    return function() {
        var o = this.getAttributeNS(e.space, e.local);
        return o === i ? null : o === r ? a : a = t(r = o, n)
    }
}

function Bs(e, t, n) {
    var r, i, a;
    return function() {
        var o, s = n(this),
            c;
        return s == null ? void this.removeAttribute(e) : (o = this.getAttribute(e), c = s + ``, o === c ? null : o === r && c === i ? a : (i = c, a = t(r = o, s)))
    }
}

function Vs(e, t, n) {
    var r, i, a;
    return function() {
        var o, s = n(this),
            c;
        return s == null ? void this.removeAttributeNS(e.space, e.local) : (o = this.getAttributeNS(e.space, e.local), c = s + ``, o === c ? null : o === r && c === i ? a : (i = c, a = t(r = o, s)))
    }
}

function Hs(e, t) {
    var n = wr(e),
        r = n === `transform` ? Yo : Fs;
    return this.attrTween(e, typeof t == `function` ? (n.local ? Vs : Bs)(n, r, Ps(this, `attr.` + e, t)) : t == null ? (n.local ? Ls : Is)(n) : (n.local ? zs : Rs)(n, r, t))
}

function Us(e, t) {
    return function(n) {
        this.setAttribute(e, t.call(this, n))
    }
}

function Ws(e, t) {
    return function(n) {
        this.setAttributeNS(e.space, e.local, t.call(this, n))
    }
}

function Gs(e, t) {
    var n, r;

    function i() {
        var i = t.apply(this, arguments);
        return i !== r && (n = (r = i) && Ws(e, i)), n
    }
    return i._value = t, i
}

function Ks(e, t) {
    var n, r;

    function i() {
        var i = t.apply(this, arguments);
        return i !== r && (n = (r = i) && Us(e, i)), n
    }
    return i._value = t, i
}

function qs(e, t) {
    var n = `attr.` + e;
    if (arguments.length < 2) return (n = this.tween(n)) && n._value;
    if (t == null) return this.tween(n, null);
    if (typeof t != `function`) throw Error();
    var r = wr(e);
    return this.tween(n, (r.local ? Gs : Ks)(r, t))
}

function Js(e, t) {
    return function() {
        Ts(this, e).delay = +t.apply(this, arguments)
    }
}

function Ys(e, t) {
    return t = +t,
        function() {
            Ts(this, e).delay = t
        }
}

function Xs(e) {
    var t = this._id;
    return arguments.length ? this.each((typeof e == `function` ? Js : Ys)(t, e)) : Ds(this.node(), t).delay
}

function Zs(e, t) {
    return function() {
        Es(this, e).duration = +t.apply(this, arguments)
    }
}

function Qs(e, t) {
    return t = +t,
        function() {
            Es(this, e).duration = t
        }
}

function $s(e) {
    var t = this._id;
    return arguments.length ? this.each((typeof e == `function` ? Zs : Qs)(t, e)) : Ds(this.node(), t).duration
}

function ec(e, t) {
    if (typeof t != `function`) throw Error();
    return function() {
        Es(this, e).ease = t
    }
}

function tc(e) {
    var t = this._id;
    return arguments.length ? this.each(ec(t, e)) : Ds(this.node(), t).ease
}

function nc(e, t) {
    return function() {
        var n = t.apply(this, arguments);
        if (typeof n != `function`) throw Error();
        Es(this, e).ease = n
    }
}

function rc(e) {
    if (typeof e != `function`) throw Error();
    return this.each(nc(this._id, e))
}

function ic(e) {
    typeof e != `function` && (e = Ir(e));
    for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i)
        for (var a = t[i], o = a.length, s = r[i] = [], c, l = 0; l < o; ++l)(c = a[l]) && e.call(c, c.__data__, l, a) && s.push(c);
    return new Nc(r, this._parents, this._name, this._id)
}

function ac(e) {
    if (e._id !== this._id) throw Error();
    for (var t = this._groups, n = e._groups, r = t.length, i = n.length, a = Math.min(r, i), o = Array(r), s = 0; s < a; ++s)
        for (var c = t[s], l = n[s], u = c.length, d = o[s] = Array(u), f, p = 0; p < u; ++p)(f = c[p] || l[p]) && (d[p] = f);
    for (; s < r; ++s) o[s] = t[s];
    return new Nc(o, this._parents, this._name, this._id)
}

function oc(e) {
    return (e + ``).trim().split(/^|\s+/).every(function(e) {
        var t = e.indexOf(`.`);
        return t >= 0 && (e = e.slice(0, t)), !e || e === `start`
    })
}

function sc(e, t, n) {
    var r, i, a = oc(t) ? Ts : Es;
    return function() {
        var o = a(this, e),
            s = o.on;
        s !== r && (i = (r = s).copy()).on(t, n), o.on = i
    }
}

function cc(e, t) {
    var n = this._id;
    return arguments.length < 2 ? Ds(this.node(), n).on.on(e) : this.each(sc(n, e, t))
}

function lc(e) {
    return function() {
        var t = this.parentNode;
        for (var n in this.__transition)
            if (+n !== e) return;
        t && t.removeChild(this)
    }
}

function uc() {
    return this.on(`end.remove`, lc(this._id))
}

function dc(e) {
    var t = this._name,
        n = this._id;
    typeof e != `function` && (e = kr(e));
    for (var r = this._groups, i = r.length, a = Array(i), o = 0; o < i; ++o)
        for (var s = r[o], c = s.length, l = a[o] = Array(c), u, d, f = 0; f < c; ++f)(u = s[f]) && (d = e.call(u, u.__data__, f, s)) && (`__data__` in u && (d.__data__ = u.__data__), l[f] = d, ws(l[f], t, n, f, l, Ds(u, n)));
    return new Nc(a, this._parents, t, n)
}

function fc(e) {
    var t = this._name,
        n = this._id;
    typeof e != `function` && (e = Nr(e));
    for (var r = this._groups, i = r.length, a = [], o = [], s = 0; s < i; ++s)
        for (var c = r[s], l = c.length, u, d = 0; d < l; ++d)
            if (u = c[d]) {
                for (var f = e.call(u, u.__data__, d, c), p, m = Ds(u, n), h = 0, g = f.length; h < g; ++h)(p = f[h]) && ws(p, t, n, h, f, m);
                a.push(f), o.push(u)
            }
    return new Nc(a, o, t, n)
}
var pc = ya.prototype.constructor;

function mc() {
    return new pc(this._groups, this._parents)
}

function hc(e, t) {
    var n, r, i;
    return function() {
        var a = Ei(this, e),
            o = (this.style.removeProperty(e), Ei(this, e));
        return a === o ? null : a === n && o === r ? i : i = t(n = a, r = o)
    }
}

function gc(e) {
    return function() {
        this.style.removeProperty(e)
    }
}

function _c(e, t, n) {
    var r, i = n + ``,
        a;
    return function() {
        var o = Ei(this, e);
        return o === i ? null : o === r ? a : a = t(r = o, n)
    }
}

function vc(e, t, n) {
    var r, i, a;
    return function() {
        var o = Ei(this, e),
            s = n(this),
            c = s + ``;
        return s ?? (c = s = (this.style.removeProperty(e), Ei(this, e))), o === c ? null : o === r && c === i ? a : (i = c, a = t(r = o, s))
    }
}

function yc(e, t) {
    var n, r, i, a = `style.` + t,
        o = `end.` + a,
        s;
    return function() {
        var c = Es(this, e),
            l = c.on,
            u = c.value[a] == null ? s ||= gc(t) : void 0;
        (l !== n || i !== u) && (r = (n = l).copy()).on(o, i = u), c.on = r
    }
}

function bc(e, t, n) {
    var r = (e += ``) == `transform` ? Jo : Fs;
    return t == null ? this.styleTween(e, hc(e, r)).on(`end.style.` + e, gc(e)) : typeof t == `function` ? this.styleTween(e, vc(e, r, Ps(this, `style.` + e, t))).each(yc(this._id, e)) : this.styleTween(e, _c(e, r, t), n).on(`end.style.` + e, null)
}

function xc(e, t, n) {
    return function(r) {
        this.style.setProperty(e, t.call(this, r), n)
    }
}

function Sc(e, t, n) {
    var r, i;

    function a() {
        var a = t.apply(this, arguments);
        return a !== i && (r = (i = a) && xc(e, a, n)), r
    }
    return a._value = t, a
}

function Cc(e, t, n) {
    var r = `style.` + (e += ``);
    if (arguments.length < 2) return (r = this.tween(r)) && r._value;
    if (t == null) return this.tween(r, null);
    if (typeof t != `function`) throw Error();
    return this.tween(r, Sc(e, t, n ?? ``))
}

function wc(e) {
    return function() {
        this.textContent = e
    }
}

function Tc(e) {
    return function() {
        var t = e(this);
        this.textContent = t ?? ``
    }
}

function Ec(e) {
    return this.tween(`text`, typeof e == `function` ? Tc(Ps(this, `text`, e)) : wc(e == null ? `` : e + ``))
}

function Dc(e) {
    return function(t) {
        this.textContent = e.call(this, t)
    }
}

function Oc(e) {
    var t, n;

    function r() {
        var r = e.apply(this, arguments);
        return r !== n && (t = (n = r) && Dc(r)), t
    }
    return r._value = e, r
}

function kc(e) {
    var t = `text`;
    if (arguments.length < 1) return (t = this.tween(t)) && t._value;
    if (e == null) return this.tween(t, null);
    if (typeof e != `function`) throw Error();
    return this.tween(t, Oc(e))
}

function Ac() {
    for (var e = this._name, t = this._id, n = Fc(), r = this._groups, i = r.length, a = 0; a < i; ++a)
        for (var o = r[a], s = o.length, c, l = 0; l < s; ++l)
            if (c = o[l]) {
                var u = Ds(c, t);
                ws(c, e, n, l, o, {
                    time: u.time + u.delay + u.duration,
                    delay: 0,
                    duration: u.duration,
                    ease: u.ease
                })
            }
    return new Nc(r, this._parents, e, n)
}

function jc() {
    var e, t, n = this,
        r = n._id,
        i = n.size();
    return new Promise(function(a, o) {
        var s = {
                value: o
            },
            c = {
                value: function() {
                    --i === 0 && a()
                }
            };
        n.each(function() {
            var n = Es(this, r),
                i = n.on;
            i !== e && (t = (e = i).copy(), t._.cancel.push(s), t._.interrupt.push(s), t._.end.push(c)), n.on = t
        }), i === 0 && a()
    })
}
var Mc = 0;

function Nc(e, t, n, r) {
    this._groups = e, this._parents = t, this._name = n, this._id = r
}

function Pc(e) {
    return ya().transition(e)
}

function Fc() {
    return ++Mc
}
var Ic = ya.prototype;
Nc.prototype = Pc.prototype = {
    constructor: Nc,
    select: dc,
    selectAll: fc,
    selectChild: Ic.selectChild,
    selectChildren: Ic.selectChildren,
    filter: ic,
    merge: ac,
    selection: mc,
    transition: Ac,
    call: Ic.call,
    nodes: Ic.nodes,
    node: Ic.node,
    size: Ic.size,
    empty: Ic.empty,
    each: Ic.each,
    on: cc,
    attr: Hs,
    attrTween: qs,
    style: bc,
    styleTween: Cc,
    text: Ec,
    textTween: kc,
    remove: uc,
    tween: Ns,
    delay: Xs,
    duration: $s,
    ease: tc,
    easeVarying: rc,
    end: jc,
    [Symbol.iterator]: Ic[Symbol.iterator]
};

function Lc(e) {
    return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2
}
var Rc = {
    time: null,
    delay: 0,
    duration: 250,
    ease: Lc
};

function zc(e, t) {
    for (var n; !(n = e.__transition) || !(n = n[t]);)
        if (!(e = e.parentNode)) throw Error(`transition ${t} not found`);
    return n
}

function Bc(e) {
    var t, n;
    e instanceof Nc ? (t = e._id, e = e._name) : (t = Fc(), (n = Rc).time = fs(), e = e == null ? null : e + ``);
    for (var r = this._groups, i = r.length, a = 0; a < i; ++a)
        for (var o = r[a], s = o.length, c, l = 0; l < s; ++l)(c = o[l]) && ws(c, e, t, l, o, n || zc(c, t));
    return new Nc(r, this._parents, e, t)
}
ya.prototype.interrupt = As, ya.prototype.transition = Bc;
var Vc = e => () => e;

function Hc(e, {
    sourceEvent: t,
    target: n,
    transform: r,
    dispatch: i
}) {
    Object.defineProperties(this, {
        type: {
            value: e,
            enumerable: !0,
            configurable: !0
        },
        sourceEvent: {
            value: t,
            enumerable: !0,
            configurable: !0
        },
        target: {
            value: n,
            enumerable: !0,
            configurable: !0
        },
        transform: {
            value: r,
            enumerable: !0,
            configurable: !0
        },
        _: {
            value: i
        }
    })
}

function Uc(e, t, n) {
    this.k = e, this.x = t, this.y = n
}
Uc.prototype = {
    constructor: Uc,
    scale: function(e) {
        return e === 1 ? this : new Uc(this.k * e, this.x, this.y)
    },
    translate: function(e, t) {
        return e === 0 & t === 0 ? this : new Uc(this.k, this.x + this.k * e, this.y + this.k * t)
    },
    apply: function(e) {
        return [e[0] * this.k + this.x, e[1] * this.k + this.y]
    },
    applyX: function(e) {
        return e * this.k + this.x
    },
    applyY: function(e) {
        return e * this.k + this.y
    },
    invert: function(e) {
        return [(e[0] - this.x) / this.k, (e[1] - this.y) / this.k]
    },
    invertX: function(e) {
        return (e - this.x) / this.k
    },
    invertY: function(e) {
        return (e - this.y) / this.k
    },
    rescaleX: function(e) {
        return e.copy().domain(e.range().map(this.invertX, this).map(e.invert, e))
    },
    rescaleY: function(e) {
        return e.copy().domain(e.range().map(this.invertY, this).map(e.invert, e))
    },
    toString: function() {
        return `translate(` + this.x + `,` + this.y + `) scale(` + this.k + `)`
    }
};
var Wc = new Uc(1, 0, 0);
Gc.prototype = Uc.prototype;

function Gc(e) {
    for (; !e.__zoom;)
        if (!(e = e.parentNode)) return Wc;
    return e.__zoom
}

function Kc(e) {
    e.stopImmediatePropagation()
}

function qc(e) {
    e.preventDefault(), e.stopImmediatePropagation()
}

function Jc(e) {
    return (!e.ctrlKey || e.type === `wheel`) && !e.button
}

function Yc() {
    var e = this;
    return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute(`viewBox`) ? (e = e.viewBox.baseVal, [
        [e.x, e.y],
        [e.x + e.width, e.y + e.height]
    ]) : [
        [0, 0],
        [e.width.baseVal.value, e.height.baseVal.value]
    ]) : [
        [0, 0],
        [e.clientWidth, e.clientHeight]
    ]
}

function Xc() {
    return this.__zoom || Wc
}

function Zc(e) {
    return -e.deltaY * (e.deltaMode === 1 ? .05 : e.deltaMode ? 1 : .002) * (e.ctrlKey ? 10 : 1)
}

function Qc() {
    return navigator.maxTouchPoints || `ontouchstart` in this
}

function $c(e, t, n) {
    var r = e.invertX(t[0][0]) - n[0][0],
        i = e.invertX(t[1][0]) - n[1][0],
        a = e.invertY(t[0][1]) - n[0][1],
        o = e.invertY(t[1][1]) - n[1][1];
    return e.translate(i > r ? (r + i) / 2 : Math.min(0, r) || Math.max(0, i), o > a ? (a + o) / 2 : Math.min(0, a) || Math.max(0, o))
}

function el() {
    var e = Jc,
        t = Yc,
        n = $c,
        r = Zc,
        i = Qc,
        a = [0, 1 / 0],
        o = [
            [-1 / 0, -1 / 0],
            [1 / 0, 1 / 0]
        ],
        s = 250,
        c = es,
        l = vr(`start`, `zoom`, `end`),
        u, d, f, p = 500,
        m = 150,
        h = 0,
        g = 10;

    function _(e) {
        e.property(`__zoom`, Xc).on(`wheel.zoom`, w, {
            passive: !1
        }).on(`mousedown.zoom`, T).on(`dblclick.zoom`, E).filter(i).on(`touchstart.zoom`, D).on(`touchmove.zoom`, O).on(`touchend.zoom touchcancel.zoom`, k).style(`-webkit-tap-highlight-color`, `rgba(0,0,0,0)`)
    }
    _.transform = function(e, t, n, r) {
        var i = e.selection ? e.selection() : e;
        i.property(`__zoom`, Xc), e === i ? i.interrupt().each(function() {
            S(this, arguments).event(r).start().zoom(null, typeof t == `function` ? t.apply(this, arguments) : t).end()
        }) : x(e, t, n, r)
    }, _.scaleBy = function(e, t, n, r) {
        _.scaleTo(e, function() {
            return this.__zoom.k * (typeof t == `function` ? t.apply(this, arguments) : t)
        }, n, r)
    }, _.scaleTo = function(e, r, i, a) {
        _.transform(e, function() {
            var e = t.apply(this, arguments),
                a = this.__zoom,
                s = i == null ? b(e) : typeof i == `function` ? i.apply(this, arguments) : i,
                c = a.invert(s),
                l = typeof r == `function` ? r.apply(this, arguments) : r;
            return n(y(v(a, l), s, c), e, o)
        }, i, a)
    }, _.translateBy = function(e, r, i, a) {
        _.transform(e, function() {
            return n(this.__zoom.translate(typeof r == `function` ? r.apply(this, arguments) : r, typeof i == `function` ? i.apply(this, arguments) : i), t.apply(this, arguments), o)
        }, null, a)
    }, _.translateTo = function(e, r, i, a, s) {
        _.transform(e, function() {
            var e = t.apply(this, arguments),
                s = this.__zoom,
                c = a == null ? b(e) : typeof a == `function` ? a.apply(this, arguments) : a;
            return n(Wc.translate(c[0], c[1]).scale(s.k).translate(typeof r == `function` ? -r.apply(this, arguments) : -r, typeof i == `function` ? -i.apply(this, arguments) : -i), e, o)
        }, a, s)
    };

    function v(e, t) {
        return t = Math.max(a[0], Math.min(a[1], t)), t === e.k ? e : new Uc(t, e.x, e.y)
    }

    function y(e, t, n) {
        var r = t[0] - n[0] * e.k,
            i = t[1] - n[1] * e.k;
        return r === e.x && i === e.y ? e : new Uc(e.k, r, i)
    }

    function b(e) {
        return [(+e[0][0] + +e[1][0]) / 2, (+e[0][1] + +e[1][1]) / 2]
    }

    function x(e, n, r, i) {
        e.on(`start.zoom`, function() {
            S(this, arguments).event(i).start()
        }).on(`interrupt.zoom end.zoom`, function() {
            S(this, arguments).event(i).end()
        }).tween(`zoom`, function() {
            var e = this,
                a = arguments,
                o = S(e, a).event(i),
                s = t.apply(e, a),
                l = r == null ? b(s) : typeof r == `function` ? r.apply(e, a) : r,
                u = Math.max(s[1][0] - s[0][0], s[1][1] - s[0][1]),
                d = e.__zoom,
                f = typeof n == `function` ? n.apply(e, a) : n,
                p = c(d.invert(l).concat(u / d.k), f.invert(l).concat(u / f.k));
            return function(e) {
                if (e === 1) e = f;
                else {
                    var t = p(e),
                        n = u / t[2];
                    e = new Uc(n, l[0] - t[0] * n, l[1] - t[1] * n)
                }
                o.zoom(null, e)
            }
        })
    }

    function S(e, t, n) {
        return !n && e.__zooming || new C(e, t)
    }

    function C(e, n) {
        this.that = e, this.args = n, this.active = 0, this.sourceEvent = null, this.extent = t.apply(e, n), this.taps = 0
    }
    C.prototype = {
        event: function(e) {
            return e && (this.sourceEvent = e), this
        },
        start: function() {
            return ++this.active === 1 && (this.that.__zooming = this, this.emit(`start`)), this
        },
        zoom: function(e, t) {
            return this.mouse && e !== `mouse` && (this.mouse[1] = t.invert(this.mouse[0])), this.touch0 && e !== `touch` && (this.touch0[1] = t.invert(this.touch0[0])), this.touch1 && e !== `touch` && (this.touch1[1] = t.invert(this.touch1[0])), this.that.__zoom = t, this.emit(`zoom`), this
        },
        end: function() {
            return --this.active === 0 && (delete this.that.__zooming, this.emit(`end`)), this
        },
        emit: function(e) {
            var t = xa(this.that).datum();
            l.call(e, this.that, new Hc(e, {
                sourceEvent: this.sourceEvent,
                target: _,
                type: e,
                transform: this.that.__zoom,
                dispatch: l
            }), t)
        }
    };

    function w(t, ...i) {
        if (!e.apply(this, arguments)) return;
        var s = S(this, i).event(t),
            c = this.__zoom,
            l = Math.max(a[0], Math.min(a[1], c.k * 2 ** r.apply(this, arguments))),
            u = Ca(t);
        if (s.wheel)(s.mouse[0][0] !== u[0] || s.mouse[0][1] !== u[1]) && (s.mouse[1] = c.invert(s.mouse[0] = u)), clearTimeout(s.wheel);
        else if (c.k === l) return;
        else s.mouse = [u, c.invert(u)], ks(this), s.start();
        qc(t), s.wheel = setTimeout(d, m), s.zoom(`mouse`, n(y(v(c, l), s.mouse[0], s.mouse[1]), s.extent, o));

        function d() {
            s.wheel = null, s.end()
        }
    }

    function T(t, ...r) {
        if (f || !e.apply(this, arguments)) return;
        var i = t.currentTarget,
            a = S(this, r, !0).event(t),
            s = xa(t.view).on(`mousemove.zoom`, d, !0).on(`mouseup.zoom`, p, !0),
            c = Ca(t, i),
            l = t.clientX,
            u = t.clientY;
        Oa(t.view), Kc(t), a.mouse = [c, this.__zoom.invert(c)], ks(this), a.start();

        function d(e) {
            if (qc(e), !a.moved) {
                var t = e.clientX - l,
                    r = e.clientY - u;
                a.moved = t * t + r * r > h
            }
            a.event(e).zoom(`mouse`, n(y(a.that.__zoom, a.mouse[0] = Ca(e, i), a.mouse[1]), a.extent, o))
        }

        function p(e) {
            s.on(`mousemove.zoom mouseup.zoom`, null), ka(e.view, a.moved), qc(e), a.event(e).end()
        }
    }

    function E(r, ...i) {
        if (e.apply(this, arguments)) {
            var a = this.__zoom,
                c = Ca(r.changedTouches ? r.changedTouches[0] : r, this),
                l = a.invert(c),
                u = a.k * (r.shiftKey ? .5 : 2),
                d = n(y(v(a, u), c, l), t.apply(this, i), o);
            qc(r), s > 0 ? xa(this).transition().duration(s).call(x, d, c, r) : xa(this).call(_.transform, d, c, r)
        }
    }

    function D(t, ...n) {
        if (e.apply(this, arguments)) {
            var r = t.touches,
                i = r.length,
                a = S(this, n, t.changedTouches.length === i).event(t),
                o, s, c, l;
            for (Kc(t), s = 0; s < i; ++s) c = r[s], l = Ca(c, this), l = [l, this.__zoom.invert(l), c.identifier], a.touch0 ? !a.touch1 && a.touch0[2] !== l[2] && (a.touch1 = l, a.taps = 0) : (a.touch0 = l, o = !0, a.taps = 1 + !!u);
            u &&= clearTimeout(u), o && (a.taps < 2 && (d = l[0], u = setTimeout(function() {
                u = null
            }, p)), ks(this), a.start())
        }
    }

    function O(e, ...t) {
        if (this.__zooming) {
            var r = S(this, t).event(e),
                i = e.changedTouches,
                a = i.length,
                s, c, l, u;
            for (qc(e), s = 0; s < a; ++s) c = i[s], l = Ca(c, this), r.touch0 && r.touch0[2] === c.identifier ? r.touch0[0] = l : r.touch1 && r.touch1[2] === c.identifier && (r.touch1[0] = l);
            if (c = r.that.__zoom, r.touch1) {
                var d = r.touch0[0],
                    f = r.touch0[1],
                    p = r.touch1[0],
                    m = r.touch1[1],
                    h = (h = p[0] - d[0]) * h + (h = p[1] - d[1]) * h,
                    g = (g = m[0] - f[0]) * g + (g = m[1] - f[1]) * g;
                c = v(c, Math.sqrt(h / g)), l = [(d[0] + p[0]) / 2, (d[1] + p[1]) / 2], u = [(f[0] + m[0]) / 2, (f[1] + m[1]) / 2]
            } else if (r.touch0) l = r.touch0[0], u = r.touch0[1];
            else return;
            r.zoom(`touch`, n(y(c, l, u), r.extent, o))
        }
    }

    function k(e, ...t) {
        if (this.__zooming) {
            var n = S(this, t).event(e),
                r = e.changedTouches,
                i = r.length,
                a, o;
            for (Kc(e), f && clearTimeout(f), f = setTimeout(function() {
                    f = null
                }, p), a = 0; a < i; ++a) o = r[a], n.touch0 && n.touch0[2] === o.identifier ? delete n.touch0 : n.touch1 && n.touch1[2] === o.identifier && delete n.touch1;
            if (n.touch1 && !n.touch0 && (n.touch0 = n.touch1, delete n.touch1), n.touch0) n.touch0[1] = this.__zoom.invert(n.touch0[0]);
            else if (n.end(), n.taps === 2 && (o = Ca(o, this), Math.hypot(d[0] - o[0], d[1] - o[1]) < g)) {
                var s = xa(this).on(`dblclick.zoom`);
                s && s.apply(this, arguments)
            }
        }
    }
    return _.wheelDelta = function(e) {
        return arguments.length ? (r = typeof e == `function` ? e : Vc(+e), _) : r
    }, _.filter = function(t) {
        return arguments.length ? (e = typeof t == `function` ? t : Vc(!!t), _) : e
    }, _.touchable = function(e) {
        return arguments.length ? (i = typeof e == `function` ? e : Vc(!!e), _) : i
    }, _.extent = function(e) {
        return arguments.length ? (t = typeof e == `function` ? e : Vc([
            [+e[0][0], +e[0][1]],
            [+e[1][0], +e[1][1]]
        ]), _) : t
    }, _.scaleExtent = function(e) {
        return arguments.length ? (a[0] = +e[0], a[1] = +e[1], _) : [a[0], a[1]]
    }, _.translateExtent = function(e) {
        return arguments.length ? (o[0][0] = +e[0][0], o[1][0] = +e[1][0], o[0][1] = +e[0][1], o[1][1] = +e[1][1], _) : [
            [o[0][0], o[0][1]],
            [o[1][0], o[1][1]]
        ]
    }, _.constrain = function(e) {
        return arguments.length ? (n = e, _) : n
    }, _.duration = function(e) {
        return arguments.length ? (s = +e, _) : s
    }, _.interpolate = function(e) {
        return arguments.length ? (c = e, _) : c
    }, _.on = function() {
        var e = l.on.apply(l, arguments);
        return e === l ? _ : e
    }, _.clickDistance = function(e) {
        return arguments.length ? (h = (e = +e) * e, _) : Math.sqrt(h)
    }, _.tapDistance = function(e) {
        return arguments.length ? (g = +e, _) : g
    }, _
}
var tl = {
        error001: (e = `react`) => `Seems like you have not used ${e===`svelte`?`SvelteFlowProvider`:`ReactFlowProvider`} as an ancestor. Help: https://${e}flow.dev/error#001`,
        error002: () => `It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.`,
        error003: e => `Node type "${e}" not found. Using fallback type "default".`,
        error004: () => `The parent container needs a width and a height to render the graph.`,
        error005: () => `Only child nodes can use a parent extent.`,
        error006: () => `Can't create edge. An edge needs a source and a target.`,
        error007: e => `The old edge with id=${e} does not exist.`,
        error009: e => `Marker type "${e}" doesn't exist.`,
        error008: (e, {
            id: t,
            sourceHandle: n,
            targetHandle: r
        }) => `Couldn't create edge for ${e} handle id: "${e===`source`?n:r}", edge id: ${t}.`,
        error010: () => `Handle: No node id found. Make sure to only use a Handle inside a custom Node.`,
        error011: e => `Edge type "${e}" not found. Using fallback type "default".`,
        error012: e => `Node with id "${e}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`,
        error013: (e = `react`) => `It seems that you haven't loaded the styles. Please import '@xyflow/${e}/dist/style.css' or base.css to make sure everything is working properly.`,
        error014: () => `useNodeConnections: No node ID found. Call useNodeConnections inside a custom Node or provide a node ID.`,
        error015: () => `It seems that you are trying to drag a node that is not initialized. Please use onNodesChange as explained in the docs.`,
        error016: e => `Edge with id "${e}" does not exist, it may have been removed. This can happen when an edge is deleted before the "onEdgeClick" handler is called.`
    },
    nl = [
        [-1 / 0, -1 / 0],
        [1 / 0, 1 / 0]
    ],
    rl = [`Enter`, ` `, `Escape`],
    il = {
        "node.a11yDescription.default": `Press enter or space to select a node. Press delete to remove it and escape to cancel.`,
        "node.a11yDescription.keyboardDisabled": `Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel.`,
        "node.a11yDescription.ariaLiveMessage": ({
            direction: e,
            x: t,
            y: n
        }) => `Moved selected node ${e}. New position, x: ${t}, y: ${n}`,
        "edge.a11yDescription.default": `Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.`,
        "controls.ariaLabel": `Control Panel`,
        "controls.zoomIn.ariaLabel": `Zoom In`,
        "controls.zoomOut.ariaLabel": `Zoom Out`,
        "controls.fitView.ariaLabel": `Fit View`,
        "controls.interactive.ariaLabel": `Toggle Interactivity`,
        "minimap.ariaLabel": `Mini Map`,
        "handle.ariaLabel": `Handle`
    },
    al;
(function(e) {
    e.Strict = `strict`, e.Loose = `loose`
})(al ||= {});
var ol;
(function(e) {
    e.Free = `free`, e.Vertical = `vertical`, e.Horizontal = `horizontal`
})(ol ||= {});
var sl;
(function(e) {
    e.Partial = `partial`, e.Full = `full`
})(sl ||= {});
var cl = {
        inProgress: !1,
        isValid: null,
        from: null,
        fromHandle: null,
        fromPosition: null,
        fromNode: null,
        to: null,
        toHandle: null,
        toPosition: null,
        toNode: null,
        pointer: null
    },
    ll;
(function(e) {
    e.Bezier = `default`, e.Straight = `straight`, e.Step = `step`, e.SmoothStep = `smoothstep`, e.SimpleBezier = `simplebezier`
})(ll ||= {});
var ul;
(function(e) {
    e.Arrow = `arrow`, e.ArrowClosed = `arrowclosed`
})(ul ||= {});
var Y;
(function(e) {
    e.Left = `left`, e.Top = `top`, e.Right = `right`, e.Bottom = `bottom`
})(Y ||= {});
var dl = {
    [Y.Left]: Y.Right,
    [Y.Right]: Y.Left,
    [Y.Top]: Y.Bottom,
    [Y.Bottom]: Y.Top
};

function fl(e) {
    return e === null ? null : e ? `valid` : `invalid`
}
var pl = e => `id` in e && `source` in e && `target` in e,
    ml = e => `id` in e && `position` in e && !(`source` in e) && !(`target` in e),
    hl = e => `id` in e && `internals` in e && !(`source` in e) && !(`target` in e),
    gl = (e, t = [0, 0]) => {
        let {
            width: n,
            height: r
        } = Xl(e), i = e.origin ?? t, a = n * i[0], o = r * i[1];
        return {
            x: e.position.x - a,
            y: e.position.y - o
        }
    },
    _l = (e, t = {
        nodeOrigin: [0, 0]
    }) => e.length === 0 ? {
        x: 0,
        y: 0,
        width: 0,
        height: 0
    } : Ml(e.reduce((e, n) => {
        let r = typeof n == `string`,
            i = !t.nodeLookup && !r ? n : void 0;
        return t.nodeLookup && (i = r ? t.nodeLookup.get(n) : hl(n) ? n : t.nodeLookup.get(n.id)), Al(e, i ? Pl(i, t.nodeOrigin) : {
            x: 0,
            y: 0,
            x2: 0,
            y2: 0
        })
    }, {
        x: 1 / 0,
        y: 1 / 0,
        x2: -1 / 0,
        y2: -1 / 0
    })),
    vl = (e, t = {}) => {
        let n = {
                x: 1 / 0,
                y: 1 / 0,
                x2: -1 / 0,
                y2: -1 / 0
            },
            r = !1;
        return e.forEach(e => {
            (t.filter === void 0 || t.filter(e)) && (n = Al(n, Pl(e)), r = !0)
        }), r ? Ml(n) : {
            x: 0,
            y: 0,
            width: 0,
            height: 0
        }
    },
    yl = (e, t, [n, r, i] = [0, 0, 1], a = !1, o = !1) => {
        let s = (t.x - n) / i,
            c = (t.y - r) / i,
            l = t.width / i,
            u = t.height / i,
            d = [];
        for (let t of e.values()) {
            let {
                measured: e,
                selectable: n = !0,
                hidden: r = !1
            } = t;
            if (o && !n || r) continue;
            let i = e.width ?? t.width ?? t.initialWidth ?? 0,
                f = e.height ?? t.height ?? t.initialHeight ?? 0,
                {
                    x: p,
                    y: m
                } = t.internals.positionAbsolute,
                h = Il(s, c, l, u, p, m, i, f),
                g = i * f,
                _ = a && h > 0;
            (!t.internals.handleBounds || _ || h >= g || t.dragging) && d.push(t)
        }
        return d
    },
    bl = (e, t) => {
        let n = new Set;
        return e.forEach(e => {
            n.add(e.id)
        }), t.filter(e => n.has(e.source) || n.has(e.target))
    };

function xl(e, t) {
    let n = new Map,
        r = t ?.nodes ? new Set(t.nodes.map(e => e.id)) : null;
    return e.forEach(e => {
        e.measured.width && e.measured.height && (t ?.includeHiddenNodes || !e.hidden) && (!r || r.has(e.id)) && n.set(e.id, e)
    }), n
}
async function Sl({
    nodes: e,
    width: t,
    height: n,
    panZoom: r,
    minZoom: i,
    maxZoom: a
}, o) {
    if (e.size === 0) return !0;
    let s = ql(vl(xl(e, o)), t, n, o ?.minZoom ?? i, o ?.maxZoom ?? a, o ?.padding ?? .1);
    return await r.setViewport(s, {
        duration: o ?.duration,
        ease: o ?.ease,
        interpolate: o ?.interpolate
    }), !0
}

function Cl({
    nodeId: e,
    nextPosition: t,
    nodeLookup: n,
    nodeOrigin: r = [0, 0],
    nodeExtent: i,
    onError: a
}) {
    let o = n.get(e),
        s = o.parentId ? n.get(o.parentId) : void 0,
        {
            x: c,
            y: l
        } = s ? s.internals.positionAbsolute : {
            x: 0,
            y: 0
        },
        u = o.origin ?? r,
        d = o.extent || i;
    if (o.extent === `parent` && !o.expandParent)
        if (!s) a ?.(`005`, tl.error005());
        else {
            let e = s.measured.width,
                t = s.measured.height;
            e && t && (d = [
                [c, l],
                [c + e, l + t]
            ])
        }
    else s && Yl(o.extent) && (d = [
        [o.extent[0][0] + c, o.extent[0][1] + l],
        [o.extent[1][0] + c, o.extent[1][1] + l]
    ]);
    let f = Yl(d) ? El(t, d, o.measured) : t;
    return (o.measured.width === void 0 || o.measured.height === void 0) && a ?.(`015`, tl.error015()), {
        position: {
            x: f.x - c + (o.measured.width ?? 0) * u[0],
            y: f.y - l + (o.measured.height ?? 0) * u[1]
        },
        positionAbsolute: f
    }
}
async function wl({
    nodesToRemove: e = [],
    edgesToRemove: t = [],
    nodes: n,
    edges: r,
    onBeforeDelete: i
}) {
    let a = new Set(e.map(e => e.id)),
        o = [];
    for (let e of n) {
        if (e.deletable === !1) continue;
        let t = a.has(e.id),
            n = !t && e.parentId && o.find(t => t.id === e.parentId);
        (t || n) && o.push(e)
    }
    let s = new Set(t.map(e => e.id)),
        c = r.filter(e => e.deletable !== !1),
        l = bl(o, c);
    for (let e of c) s.has(e.id) && !l.find(t => t.id === e.id) && l.push(e);
    if (!i) return {
        edges: l,
        nodes: o
    };
    let u = await i({
        nodes: o,
        edges: l
    });
    return typeof u == `boolean` ? u ? {
        edges: l,
        nodes: o
    } : {
        edges: [],
        nodes: []
    } : u
}
var Tl = (e, t = 0, n = 1) => Math.min(Math.max(e, t), n),
    El = (e = {
        x: 0,
        y: 0
    }, t, n) => ({
        x: Tl(e.x, t[0][0], t[1][0] - (n ?.width ?? 0)),
        y: Tl(e.y, t[0][1], t[1][1] - (n ?.height ?? 0))
    });

function Dl(e, t, n) {
    let {
        width: r,
        height: i
    } = Xl(n), {
        x: a,
        y: o
    } = n.internals.positionAbsolute;
    return El(e, [
        [a, o],
        [a + r, o + i]
    ], t)
}
var Ol = (e, t, n) => e < t ? Tl(Math.abs(e - t), 1, t) / t : e > n ? -Tl(Math.abs(e - n), 1, t) / t : 0,
    kl = (e, t, n = 15, r = 40) => [Ol(e.x, r, t.width - r) * n, Ol(e.y, r, t.height - r) * n],
    Al = (e, t) => ({
        x: Math.min(e.x, t.x),
        y: Math.min(e.y, t.y),
        x2: Math.max(e.x2, t.x2),
        y2: Math.max(e.y2, t.y2)
    }),
    jl = ({
        x: e,
        y: t,
        width: n,
        height: r
    }) => ({
        x: e,
        y: t,
        x2: e + n,
        y2: t + r
    }),
    Ml = ({
        x: e,
        y: t,
        x2: n,
        y2: r
    }) => ({
        x: e,
        y: t,
        width: n - e,
        height: r - t
    }),
    Nl = (e, t = [0, 0]) => {
        let {
            x: n,
            y: r
        } = hl(e) ? e.internals.positionAbsolute : gl(e, t);
        return {
            x: n,
            y: r,
            width: e.measured ?.width ?? e.width ?? e.initialWidth ?? 0,
            height: e.measured ?.height ?? e.height ?? e.initialHeight ?? 0
        }
    },
    Pl = (e, t = [0, 0]) => {
        let {
            x: n,
            y: r
        } = hl(e) ? e.internals.positionAbsolute : gl(e, t);
        return {
            x: n,
            y: r,
            x2: n + (e.measured ?.width ?? e.width ?? e.initialWidth ?? 0),
            y2: r + (e.measured ?.height ?? e.height ?? e.initialHeight ?? 0)
        }
    },
    Fl = (e, t) => Ml(Al(jl(e), jl(t))),
    Il = (e, t, n, r, i, a, o, s) => {
        let c = Math.max(0, Math.min(e + n, i + o) - Math.max(e, i)),
            l = Math.max(0, Math.min(t + r, a + s) - Math.max(t, a));
        return Math.ceil(c * l)
    },
    Ll = (e, t) => Il(e.x, e.y, e.width, e.height, t.x, t.y, t.width, t.height),
    Rl = e => zl(e.width) && zl(e.height) && zl(e.x) && zl(e.y),
    zl = e => !isNaN(e) && isFinite(e),
    Bl = (e, t) => (e, t) => {},
    Vl = (e, t = [1, 1]) => ({
        x: t[0] * Math.round(e.x / t[0]),
        y: t[1] * Math.round(e.y / t[1])
    }),
    Hl = ({
        x: e,
        y: t
    }, [n, r, i], a = !1, o = [1, 1]) => {
        let s = {
            x: (e - n) / i,
            y: (t - r) / i
        };
        return a ? Vl(s, o) : s
    },
    Ul = ({
        x: e,
        y: t
    }, [n, r, i]) => ({
        x: e * i + n,
        y: t * i + r
    });

function Wl(e, t) {
    if (typeof e == `number`) return Math.floor((t - t / (1 + e)) * .5);
    if (typeof e == `string` && e.endsWith(`px`)) {
        let t = parseFloat(e);
        if (!Number.isNaN(t)) return Math.floor(t)
    }
    if (typeof e == `string` && e.endsWith(`%`)) {
        let n = parseFloat(e);
        if (!Number.isNaN(n)) return Math.floor(t * n * .01)
    }
    return console.error(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`), 0
}

function Gl(e, t, n) {
    if (typeof e == `string` || typeof e == `number`) {
        let r = Wl(e, n),
            i = Wl(e, t);
        return {
            top: r,
            right: i,
            bottom: r,
            left: i,
            x: i * 2,
            y: r * 2
        }
    }
    if (typeof e == `object`) {
        let r = Wl(e.top ?? e.y ?? 0, n),
            i = Wl(e.bottom ?? e.y ?? 0, n),
            a = Wl(e.left ?? e.x ?? 0, t),
            o = Wl(e.right ?? e.x ?? 0, t);
        return {
            top: r,
            right: o,
            bottom: i,
            left: a,
            x: a + o,
            y: r + i
        }
    }
    return {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        x: 0,
        y: 0
    }
}

function Kl(e, t, n, r, i, a) {
    let {
        x: o,
        y: s
    } = Ul(e, [t, n, r]), {
        x: c,
        y: l
    } = Ul({
        x: e.x + e.width,
        y: e.y + e.height
    }, [t, n, r]), u = i - c, d = a - l;
    return {
        left: Math.floor(o),
        top: Math.floor(s),
        right: Math.floor(u),
        bottom: Math.floor(d)
    }
}
var ql = (e, t, n, r, i, a) => {
        let o = Gl(a, t, n),
            s = (t - o.x) / e.width,
            c = (n - o.y) / e.height,
            l = Tl(Math.min(s, c), r, i),
            u = e.x + e.width / 2,
            d = e.y + e.height / 2,
            f = t / 2 - u * l,
            p = n / 2 - d * l,
            m = Kl(e, f, p, l, t, n),
            h = {
                left: Math.min(m.left - o.left, 0),
                top: Math.min(m.top - o.top, 0),
                right: Math.min(m.right - o.right, 0),
                bottom: Math.min(m.bottom - o.bottom, 0)
            };
        return {
            x: f - h.left + h.right,
            y: p - h.top + h.bottom,
            zoom: l
        }
    },
    Jl = () => typeof navigator < `u` && navigator ?.userAgent ?.indexOf(`Mac`) >= 0;

function Yl(e) {
    return e != null && e !== `parent`
}

function Xl(e) {
    return {
        width: e.measured ?.width ?? e.width ?? e.initialWidth ?? 0,
        height: e.measured ?.height ?? e.height ?? e.initialHeight ?? 0
    }
}

function Zl(e) {
    return (e.measured ?.width ?? e.width ?? e.initialWidth) !== void 0 && (e.measured ?.height ?? e.height ?? e.initialHeight) !== void 0
}

function Ql(e, t = {
    width: 0,
    height: 0
}, n, r, i) {
    let a = { ...e
        },
        o = r.get(n);
    if (o) {
        let e = o.origin || i;
        a.x += o.internals.positionAbsolute.x - (t.width ?? 0) * e[0], a.y += o.internals.positionAbsolute.y - (t.height ?? 0) * e[1]
    }
    return a
}

function $l(e, t) {
    if (e.size !== t.size) return !1;
    for (let n of e)
        if (!t.has(n)) return !1;
    return !0
}

function eu() {
    let e, t;
    return {
        promise: new Promise((n, r) => {
            e = n, t = r
        }),
        resolve: e,
        reject: t
    }
}

function tu(e) {
    return { ...il,
        ...e || {}
    }
}

function nu(e, {
    snapGrid: t = [0, 0],
    snapToGrid: n = !1,
    transform: r,
    containerBounds: i
}) {
    let {
        x: a,
        y: o
    } = cu(e), s = Hl({
        x: a - (i ?.left ?? 0),
        y: o - (i ?.top ?? 0)
    }, r), {
        x: c,
        y: l
    } = n ? Vl(s, t) : s;
    return {
        xSnapped: c,
        ySnapped: l,
        ...s
    }
}
var ru = e => ({
        width: e.offsetWidth,
        height: e.offsetHeight
    }),
    iu = e => e ?.getRootNode ?.() || window ?.document,
    au = [`INPUT`, `SELECT`, `TEXTAREA`];

function ou(e) {
    let t = e.composedPath ?.() ?.[0] || e.target;
    return t ?.nodeType === 1 ? au.includes(t.nodeName) || t.hasAttribute(`contenteditable`) || !!t.closest(`.nokey`) : !1
}
var su = e => `clientX` in e,
    cu = (e, t) => {
        let n = su(e),
            r = n ? e.clientX : e.touches ?.[0].clientX,
            i = n ? e.clientY : e.touches ?.[0].clientY;
        return {
            x: r - (t ?.left ?? 0),
            y: i - (t ?.top ?? 0)
        }
    },
    lu = (e, t, n, r, i) => {
        let a = t.querySelectorAll(`.${e}`);
        return !a || !a.length ? null : Array.from(a).map(t => {
            let a = t.getBoundingClientRect();
            return {
                id: t.getAttribute(`data-handleid`),
                type: e,
                nodeId: i,
                position: t.getAttribute(`data-handlepos`),
                x: (a.left - n.left) / r,
                y: (a.top - n.top) / r,
                ...ru(t)
            }
        })
    };

function uu({
    sourceX: e,
    sourceY: t,
    targetX: n,
    targetY: r,
    sourceControlX: i,
    sourceControlY: a,
    targetControlX: o,
    targetControlY: s
}) {
    let c = e * .125 + i * .375 + o * .375 + n * .125,
        l = t * .125 + a * .375 + s * .375 + r * .125;
    return [c, l, Math.abs(c - e), Math.abs(l - t)]
}

function du(e, t) {
    return e >= 0 ? .5 * e : t * 25 * Math.sqrt(-e)
}

function fu({
    pos: e,
    x1: t,
    y1: n,
    x2: r,
    y2: i,
    c: a
}) {
    switch (e) {
        case Y.Left:
            return [t - du(t - r, a), n];
        case Y.Right:
            return [t + du(r - t, a), n];
        case Y.Top:
            return [t, n - du(n - i, a)];
        case Y.Bottom:
            return [t, n + du(i - n, a)]
    }
}

function pu({
    sourceX: e,
    sourceY: t,
    sourcePosition: n = Y.Bottom,
    targetX: r,
    targetY: i,
    targetPosition: a = Y.Top,
    curvature: o = .25
}) {
    let [s, c] = fu({
        pos: n,
        x1: e,
        y1: t,
        x2: r,
        y2: i,
        c: o
    }), [l, u] = fu({
        pos: a,
        x1: r,
        y1: i,
        x2: e,
        y2: t,
        c: o
    }), [d, f, p, m] = uu({
        sourceX: e,
        sourceY: t,
        targetX: r,
        targetY: i,
        sourceControlX: s,
        sourceControlY: c,
        targetControlX: l,
        targetControlY: u
    });
    return [`M${e},${t} C${s},${c} ${l},${u} ${r},${i}`, d, f, p, m]
}

function mu({
    sourceX: e,
    sourceY: t,
    targetX: n,
    targetY: r
}) {
    let i = Math.abs(n - e) / 2,
        a = n < e ? n + i : n - i,
        o = Math.abs(r - t) / 2;
    return [a, r < t ? r + o : r - o, i, o]
}

function hu({
    sourceNode: e,
    targetNode: t,
    selected: n = !1,
    zIndex: r = 0,
    elevateOnSelect: i = !1,
    zIndexMode: a = `basic`
}) {
    return a === `manual` ? r : (i && n ? r + 1e3 : r) + Math.max(e.parentId || i && e.selected ? e.internals.z : 0, t.parentId || i && t.selected ? t.internals.z : 0)
}

function gu({
    sourceNode: e,
    targetNode: t,
    width: n,
    height: r,
    transform: i
}) {
    let a = Al(Pl(e), Pl(t));
    return a.x === a.x2 && (a.x2 += 1), a.y === a.y2 && (a.y2 += 1), Ll({
        x: -i[0] / i[2],
        y: -i[1] / i[2],
        width: n / i[2],
        height: r / i[2]
    }, Ml(a)) > 0
}
var _u = ({
        source: e,
        sourceHandle: t,
        target: n,
        targetHandle: r
    }) => `xy-edge__${e}${t||``}-${n}${r||``}`,
    vu = (e, t) => t.some(t => t.source === e.source && t.target === e.target && (t.sourceHandle === e.sourceHandle || !t.sourceHandle && !e.sourceHandle) && (t.targetHandle === e.targetHandle || !t.targetHandle && !e.targetHandle)),
    yu = (e, t, n = {}) => {
        if (!e.source || !e.target) return n.onError ?.(`006`, tl.error006()), t;
        let r = n.getEdgeId || _u,
            i;
        return i = pl(e) ? { ...e
        } : { ...e,
            id: r(e)
        }, vu(i, t) ? t : (i.sourceHandle === null && delete i.sourceHandle, i.targetHandle === null && delete i.targetHandle, t.concat(i))
    };

function bu({
    sourceX: e,
    sourceY: t,
    targetX: n,
    targetY: r
}) {
    let [i, a, o, s] = mu({
        sourceX: e,
        sourceY: t,
        targetX: n,
        targetY: r
    });
    return [`M ${e},${t}L ${n},${r}`, i, a, o, s]
}
var xu = {
        [Y.Left]: {
            x: -1,
            y: 0
        },
        [Y.Right]: {
            x: 1,
            y: 0
        },
        [Y.Top]: {
            x: 0,
            y: -1
        },
        [Y.Bottom]: {
            x: 0,
            y: 1
        }
    },
    Su = ({
        source: e,
        sourcePosition: t = Y.Bottom,
        target: n
    }) => t === Y.Left || t === Y.Right ? e.x < n.x ? {
        x: 1,
        y: 0
    } : {
        x: -1,
        y: 0
    } : e.y < n.y ? {
        x: 0,
        y: 1
    } : {
        x: 0,
        y: -1
    },
    Cu = (e, t) => Math.sqrt((t.x - e.x) ** 2 + (t.y - e.y) ** 2);

function wu({
    source: e,
    sourcePosition: t = Y.Bottom,
    target: n,
    targetPosition: r = Y.Top,
    center: i,
    offset: a,
    stepPosition: o
}) {
    let s = xu[t],
        c = xu[r],
        l = {
            x: e.x + s.x * a,
            y: e.y + s.y * a
        },
        u = {
            x: n.x + c.x * a,
            y: n.y + c.y * a
        },
        d = Su({
            source: l,
            sourcePosition: t,
            target: u
        }),
        f = d.x === 0 ? `y` : `x`,
        p = d[f],
        m = [],
        h, g, _ = {
            x: 0,
            y: 0
        },
        v = {
            x: 0,
            y: 0
        },
        [, , y, b] = mu({
            sourceX: e.x,
            sourceY: e.y,
            targetX: n.x,
            targetY: n.y
        });
    if (s[f] * c[f] === -1) {
        f === `x` ? (h = i.x ?? l.x + (u.x - l.x) * o, g = i.y ?? (l.y + u.y) / 2) : (h = i.x ?? (l.x + u.x) / 2, g = i.y ?? l.y + (u.y - l.y) * o);
        let e = [{
                x: h,
                y: l.y
            }, {
                x: h,
                y: u.y
            }],
            t = [{
                x: l.x,
                y: g
            }, {
                x: u.x,
                y: g
            }];
        m = s[f] === p ? f === `x` ? e : t : f === `x` ? t : e
    } else {
        let i = [{
                x: l.x,
                y: u.y
            }],
            o = [{
                x: u.x,
                y: l.y
            }];
        if (m = f === `x` ? s.x === p ? o : i : s.y === p ? i : o, t === r) {
            let t = Math.abs(e[f] - n[f]);
            if (t <= a) {
                let r = Math.min(a - 1, a - t);
                s[f] === p ? _[f] = (l[f] > e[f] ? -1 : 1) * r : v[f] = (u[f] > n[f] ? -1 : 1) * r
            }
        }
        if (t !== r) {
            let e = f === `x` ? `y` : `x`,
                t = s[f] === c[e],
                n = l[e] > u[e],
                r = l[e] < u[e];
            (s[f] === 1 && (!t && n || t && r) || s[f] !== 1 && (!t && r || t && n)) && (m = f === `x` ? i : o)
        }
        let d = {
                x: l.x + _.x,
                y: l.y + _.y
            },
            y = {
                x: u.x + v.x,
                y: u.y + v.y
            };
        Math.max(Math.abs(d.x - m[0].x), Math.abs(y.x - m[0].x)) >= Math.max(Math.abs(d.y - m[0].y), Math.abs(y.y - m[0].y)) ? (h = (d.x + y.x) / 2, g = m[0].y) : (h = m[0].x, g = (d.y + y.y) / 2)
    }
    let x = {
            x: l.x + _.x,
            y: l.y + _.y
        },
        S = {
            x: u.x + v.x,
            y: u.y + v.y
        };
    return [
        [e, ...x.x !== m[0].x || x.y !== m[0].y ? [x] : [], ...m, ...S.x !== m[m.length - 1].x || S.y !== m[m.length - 1].y ? [S] : [], n], h, g, y, b
    ]
}

function Tu(e, t, n, r) {
    let i = Math.min(Cu(e, t) / 2, Cu(t, n) / 2, r),
        {
            x: a,
            y: o
        } = t;
    if (e.x === a && a === n.x || e.y === o && o === n.y) return `L${a} ${o}`;
    if (e.y === o) {
        let t = e.x < n.x ? -1 : 1,
            r = e.y < n.y ? 1 : -1;
        return `L ${a+i*t},${o}Q ${a},${o} ${a},${o+i*r}`
    }
    let s = e.x < n.x ? 1 : -1;
    return `L ${a},${o+i*(e.y<n.y?-1:1)}Q ${a},${o} ${a+i*s},${o}`
}

function Eu({
    sourceX: e,
    sourceY: t,
    sourcePosition: n = Y.Bottom,
    targetX: r,
    targetY: i,
    targetPosition: a = Y.Top,
    borderRadius: o = 5,
    centerX: s,
    centerY: c,
    offset: l = 20,
    stepPosition: u = .5
}) {
    let [d, f, p, m, h] = wu({
        source: {
            x: e,
            y: t
        },
        sourcePosition: n,
        target: {
            x: r,
            y: i
        },
        targetPosition: a,
        center: {
            x: s,
            y: c
        },
        offset: l,
        stepPosition: u
    }), g = `M${d[0].x} ${d[0].y}`;
    for (let e = 1; e < d.length - 1; e++) g += Tu(d[e - 1], d[e], d[e + 1], o);
    return g += `L${d[d.length-1].x} ${d[d.length-1].y}`, [g, f, p, m, h]
}

function Du(e) {
    return e && !!(e.internals.handleBounds || e.handles ?.length) && !!(e.measured.width || e.width || e.initialWidth)
}

function Ou(e) {
    let {
        sourceNode: t,
        targetNode: n
    } = e;
    if (!Du(t) || !Du(n)) return null;
    let r = t.internals.handleBounds || ku(t.handles),
        i = n.internals.handleBounds || ku(n.handles),
        a = ju(r ?.source ?? [], e.sourceHandle),
        o = ju(e.connectionMode === al.Strict ? i ?.target ?? [] : (i ?.target ?? []).concat(i ?.source ?? []), e.targetHandle);
    if (!a || !o) return e.onError ?.(`008`, tl.error008(a ? `target` : `source`, {
        id: e.id,
        sourceHandle: e.sourceHandle,
        targetHandle: e.targetHandle
    })), null;
    let s = a ?.position || Y.Bottom,
        c = o ?.position || Y.Top,
        l = Au(t, a, s),
        u = Au(n, o, c);
    return {
        sourceX: l.x,
        sourceY: l.y,
        targetX: u.x,
        targetY: u.y,
        sourcePosition: s,
        targetPosition: c
    }
}

function ku(e) {
    if (!e) return null;
    let t = [],
        n = [];
    for (let r of e) r.width = r.width ?? 1, r.height = r.height ?? 1, r.type === `source` ? t.push(r) : r.type === `target` && n.push(r);
    return {
        source: t,
        target: n
    }
}

function Au(e, t, n = Y.Left, r = !1) {
    let i = (t ?.x ?? 0) + e.internals.positionAbsolute.x,
        a = (t ?.y ?? 0) + e.internals.positionAbsolute.y,
        {
            width: o,
            height: s
        } = t ?? Xl(e);
    if (r) return {
        x: i + o / 2,
        y: a + s / 2
    };
    switch (t ?.position ?? n) {
        case Y.Top:
            return {
                x: i + o / 2,
                y: a
            };
        case Y.Right:
            return {
                x: i + o,
                y: a + s / 2
            };
        case Y.Bottom:
            return {
                x: i + o / 2,
                y: a + s
            };
        case Y.Left:
            return {
                x: i,
                y: a + s / 2
            }
    }
}

function ju(e, t) {
    return e && (t ? e.find(e => e.id === t) : e[0]) || null
}

function Mu(e, t) {
    return e ? typeof e == `string` ? e : `${t?`${t}__`:``}${Object.keys(e).sort().map(t=>`${t}=${e[t]}`).join(`&`)}` : ``
}

function Nu(e, {
    id: t,
    defaultColor: n,
    defaultMarkerStart: r,
    defaultMarkerEnd: i
}) {
    let a = new Set;
    return e.reduce((e, o) => ([o.markerStart || r, o.markerEnd || i].forEach(r => {
        if (r && typeof r == `object`) {
            let i = Mu(r, t);
            a.has(i) || (e.push({
                id: i,
                color: r.color || n,
                ...r
            }), a.add(i))
        }
    }), e), []).sort((e, t) => e.id.localeCompare(t.id))
}
var Pu = 1e3,
    Fu = 10,
    Iu = {
        nodeOrigin: [0, 0],
        nodeExtent: nl,
        elevateNodesOnSelect: !0,
        zIndexMode: `basic`,
        defaults: {}
    },
    Lu = { ...Iu,
        checkEquality: !0
    };

function Ru(e, t) {
    let n = { ...e
    };
    for (let e in t) t[e] !== void 0 && (n[e] = t[e]);
    return n
}

function zu(e, t, n) {
    let r = Ru(Iu, n);
    for (let n of e.values())
        if (n.parentId) Wu(n, e, t, r);
        else {
            let e = El(gl(n, r.nodeOrigin), Yl(n.extent) ? n.extent : r.nodeExtent, Xl(n));
            n.internals.positionAbsolute = e
        }
}

function Bu(e, t) {
    if (!e.handles) return e.measured ? t ?.internals.handleBounds : void 0;
    let n = [],
        r = [];
    for (let t of e.handles) {
        let i = {
            id: t.id,
            width: t.width ?? 1,
            height: t.height ?? 1,
            nodeId: e.id,
            x: t.x,
            y: t.y,
            position: t.position,
            type: t.type
        };
        t.type === `source` ? n.push(i) : t.type === `target` && r.push(i)
    }
    return {
        source: n,
        target: r
    }
}

function Vu(e) {
    return e === `manual`
}

function Hu(e, t, n, r = {}) {
    let i = Ru(Lu, r),
        a = {
            i: 0
        },
        o = new Map(t),
        s = i ?.elevateNodesOnSelect && !Vu(i.zIndexMode) ? Pu : 0,
        c = e.length > 0,
        l = !1;
    t.clear(), n.clear();
    for (let u of e) {
        let e = o.get(u.id);
        if (i.checkEquality && u === e ?.internals.userNode) t.set(u.id, e);
        else {
            let n = El(gl(u, i.nodeOrigin), Yl(u.extent) ? u.extent : i.nodeExtent, Xl(u));
            e = { ...i.defaults,
                ...u,
                measured: {
                    width: u.measured ?.width,
                    height: u.measured ?.height
                },
                internals: {
                    positionAbsolute: n,
                    handleBounds: Bu(u, e),
                    z: Gu(u, s, i.zIndexMode),
                    userNode: u
                }
            }, t.set(u.id, e)
        }(e.measured === void 0 || e.measured.width === void 0 || e.measured.height === void 0) && !e.hidden && (c = !1), u.parentId && Wu(e, t, n, r, a), l ||= u.selected ?? !1
    }
    return {
        nodesInitialized: c,
        hasSelectedNodes: l
    }
}

function Uu(e, t) {
    if (!e.parentId) return;
    let n = t.get(e.parentId);
    n ? n.set(e.id, e) : t.set(e.parentId, new Map([
        [e.id, e]
    ]))
}

function Wu(e, t, n, r, i) {
    let {
        elevateNodesOnSelect: a,
        nodeOrigin: o,
        nodeExtent: s,
        zIndexMode: c
    } = Ru(Iu, r), l = e.parentId, u = t.get(l);
    if (!u) {
        console.warn(`Parent node ${l} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);
        return
    }
    Uu(e, n), i && !u.parentId && u.internals.rootParentIndex === void 0 && c === `auto` && (u.internals.rootParentIndex = ++i.i, u.internals.z = u.internals.z + i.i * Fu), i && u.internals.rootParentIndex !== void 0 && (i.i = u.internals.rootParentIndex);
    let {
        x: d,
        y: f,
        z: p
    } = Ku(e, u, o, s, a && !Vu(c) ? Pu : 0, c), {
        positionAbsolute: m
    } = e.internals, h = d !== m.x || f !== m.y;
    (h || p !== e.internals.z) && t.set(e.id, { ...e,
        internals: { ...e.internals,
            positionAbsolute: h ? {
                x: d,
                y: f
            } : m,
            z: p
        }
    })
}

function Gu(e, t, n) {
    let r = zl(e.zIndex) ? e.zIndex : 0;
    return Vu(n) ? r : r + (e.selected ? t : 0)
}

function Ku(e, t, n, r, i, a) {
    let {
        x: o,
        y: s
    } = t.internals.positionAbsolute, c = Xl(e), l = gl(e, n), u = Yl(e.extent) ? El(l, e.extent, c) : l, d = El({
        x: o + u.x,
        y: s + u.y
    }, r, c);
    e.extent === `parent` && (d = Dl(d, c, t));
    let f = Gu(e, i, a),
        p = t.internals.z ?? 0;
    return {
        x: d.x,
        y: d.y,
        z: p >= f ? p + 1 : f
    }
}

function qu(e, t, n, r = [0, 0]) {
    let i = [],
        a = new Map;
    for (let n of e) {
        let e = t.get(n.parentId);
        if (!e) continue;
        let r = Fl(a.get(n.parentId) ?.expandedRect ?? Nl(e), n.rect);
        a.set(n.parentId, {
            expandedRect: r,
            parent: e
        })
    }
    return a.size > 0 && a.forEach(({
        expandedRect: t,
        parent: a
    }, o) => {
        let s = a.internals.positionAbsolute,
            c = Xl(a),
            l = a.origin ?? r,
            u = t.x < s.x ? Math.round(Math.abs(s.x - t.x)) : 0,
            d = t.y < s.y ? Math.round(Math.abs(s.y - t.y)) : 0,
            f = Math.max(c.width, Math.round(t.width)),
            p = Math.max(c.height, Math.round(t.height)),
            m = (f - c.width) * l[0],
            h = (p - c.height) * l[1];
        (u > 0 || d > 0 || m || h) && (i.push({
            id: o,
            type: `position`,
            position: {
                x: a.position.x - u + m,
                y: a.position.y - d + h
            }
        }), n.get(o) ?.forEach(t => {
            e.some(e => e.id === t.id) || i.push({
                id: t.id,
                type: `position`,
                position: {
                    x: t.position.x + u,
                    y: t.position.y + d
                }
            })
        })), (c.width < t.width || c.height < t.height || u || d) && i.push({
            id: o,
            type: `dimensions`,
            setAttributes: !0,
            dimensions: {
                width: f + (u ? l[0] * u - m : 0),
                height: p + (d ? l[1] * d - h : 0)
            }
        })
    }), i
}

function Ju(e, t, n, r, i, a, o) {
    let s = r ?.querySelector(`.xyflow__viewport`),
        c = !1;
    if (!s) return {
        changes: [],
        updatedInternals: c
    };
    let l = [],
        u = window.getComputedStyle(s),
        {
            m22: d
        } = new window.DOMMatrixReadOnly(u.transform),
        f = [];
    for (let r of e.values()) {
        let e = t.get(r.id);
        if (!e) continue;
        if (e.hidden) {
            t.set(e.id, { ...e,
                internals: { ...e.internals,
                    handleBounds: void 0
                }
            }), c = !0;
            continue
        }
        let s = ru(r.nodeElement),
            u = e.measured.width !== s.width || e.measured.height !== s.height;
        if (s.width && s.height && (u || !e.internals.handleBounds || r.force)) {
            let p = r.nodeElement.getBoundingClientRect(),
                m = Yl(e.extent) ? e.extent : a,
                {
                    positionAbsolute: h
                } = e.internals;
            e.parentId && e.extent === `parent` ? h = Dl(h, s, t.get(e.parentId)) : m && (h = El(h, m, s));
            let g = { ...e,
                measured: s,
                internals: { ...e.internals,
                    positionAbsolute: h,
                    handleBounds: {
                        source: lu(`source`, r.nodeElement, p, d, e.id),
                        target: lu(`target`, r.nodeElement, p, d, e.id)
                    }
                }
            };
            t.set(e.id, g), e.parentId && Wu(g, t, n, {
                nodeOrigin: i,
                zIndexMode: o
            }), c = !0, u && (l.push({
                id: e.id,
                type: `dimensions`,
                dimensions: s
            }), e.expandParent && e.parentId && f.push({
                id: e.id,
                parentId: e.parentId,
                rect: Nl(g, i)
            }))
        }
    }
    if (f.length > 0) {
        let e = qu(f, t, n, i);
        l.push(...e)
    }
    return {
        changes: l,
        updatedInternals: c
    }
}
async function Yu({
    delta: e,
    panZoom: t,
    transform: n,
    translateExtent: r,
    width: i,
    height: a
}) {
    if (!t || !e.x && !e.y) return !1;
    let o = await t.setViewportConstrained({
        x: n[0] + e.x,
        y: n[1] + e.y,
        zoom: n[2]
    }, [
        [0, 0],
        [i, a]
    ], r);
    return !!o && (o.x !== n[0] || o.y !== n[1] || o.k !== n[2])
}

function Xu(e, t, n, r, i, a) {
    let o = i,
        s = r.get(o) || new Map;
    r.set(o, s.set(n, t)), o = `${i}-${e}`;
    let c = r.get(o) || new Map;
    if (r.set(o, c.set(n, t)), a) {
        o = `${i}-${e}-${a}`;
        let s = r.get(o) || new Map;
        r.set(o, s.set(n, t))
    }
}

function Zu(e, t, n) {
    e.clear(), t.clear();
    for (let r of n) {
        let {
            source: n,
            target: i,
            sourceHandle: a = null,
            targetHandle: o = null
        } = r, s = {
            edgeId: r.id,
            source: n,
            target: i,
            sourceHandle: a,
            targetHandle: o
        }, c = `${n}-${a}--${i}-${o}`;
        Xu(`source`, s, `${i}-${o}--${n}-${a}`, e, n, a), Xu(`target`, s, c, e, i, o), t.set(r.id, r)
    }
}

function Qu(e, t) {
    if (!e.parentId) return !1;
    let n = t.get(e.parentId);
    return n ? n.selected ? !0 : Qu(n, t) : !1
}

function $u(e, t, n) {
    let r = e;
    do {
        if (r ?.matches ?.(t)) return !0;
        if (r === n) return !1;
        r = r ?.parentElement
    } while (r);
    return !1
}

function ed(e, t, n, r) {
    let i = new Map;
    for (let [a, o] of e)
        if ((o.selected || o.id === r) && (!o.parentId || !Qu(o, e)) && (o.draggable || t && o.draggable === void 0)) {
            let t = e.get(a);
            t && i.set(a, {
                id: a,
                position: t.position || {
                    x: 0,
                    y: 0
                },
                distance: {
                    x: n.x - t.internals.positionAbsolute.x,
                    y: n.y - t.internals.positionAbsolute.y
                },
                extent: t.extent,
                parentId: t.parentId,
                origin: t.origin,
                expandParent: t.expandParent,
                internals: {
                    positionAbsolute: t.internals.positionAbsolute || {
                        x: 0,
                        y: 0
                    }
                },
                measured: {
                    width: t.measured.width ?? 0,
                    height: t.measured.height ?? 0
                }
            })
        }
    return i
}

function td({
    nodeId: e,
    dragItems: t,
    nodeLookup: n,
    dragging: r = !0
}) {
    let i = [];
    for (let [e, a] of t) {
        let t = n.get(e) ?.internals.userNode;
        t && i.push({ ...t,
            position: a.position,
            dragging: r
        })
    }
    if (!e) return [i[0], i];
    let a = n.get(e) ?.internals.userNode;
    return [a ? { ...a,
        position: t.get(e) ?.position || a.position,
        dragging: r
    } : i[0], i]
}

function nd({
    dragItems: e,
    snapGrid: t,
    x: n,
    y: r
}) {
    let i = e.values().next().value;
    if (!i) return null;
    let a = {
            x: n - i.distance.x,
            y: r - i.distance.y
        },
        o = Vl(a, t);
    return {
        x: o.x - a.x,
        y: o.y - a.y
    }
}

function rd({
    onNodeMouseDown: e,
    getStoreItems: t,
    onDragStart: n,
    onDrag: r,
    onDragStop: i
}) {
    let a = {
            x: null,
            y: null
        },
        o = 0,
        s = new Map,
        c = !1,
        l = {
            x: 0,
            y: 0
        },
        u = null,
        d = !1,
        f = null,
        p = !1,
        m = !1,
        h = null;

    function g({
        noDragClassName: g,
        handleSelector: _,
        domNode: v,
        isSelectable: y,
        nodeId: b,
        nodeClickDistance: x = 0
    }) {
        f = xa(v);

        function S({
            x: e,
            y: n
        }) {
            let {
                nodeLookup: i,
                nodeExtent: o,
                snapGrid: c,
                snapToGrid: l,
                nodeOrigin: u,
                onNodeDrag: d,
                onSelectionDrag: f,
                onError: p,
                updateNodePositions: g
            } = t();
            a = {
                x: e,
                y: n
            };
            let _ = !1,
                v = s.size > 1,
                y = v && o ? jl(vl(s)) : null,
                x = v && l ? nd({
                    dragItems: s,
                    snapGrid: c,
                    x: e,
                    y: n
                }) : null;
            for (let [t, r] of s) {
                if (!i.has(t)) continue;
                let a = {
                    x: e - r.distance.x,
                    y: n - r.distance.y
                };
                l && (a = x ? {
                    x: Math.round(a.x + x.x),
                    y: Math.round(a.y + x.y)
                } : Vl(a, c));
                let s = null;
                if (v && o && !r.extent && y) {
                    let {
                        positionAbsolute: e
                    } = r.internals, t = e.x - y.x + o[0][0], n = e.x + r.measured.width - y.x2 + o[1][0], i = e.y - y.y + o[0][1], a = e.y + r.measured.height - y.y2 + o[1][1];
                    s = [
                        [t, i],
                        [n, a]
                    ]
                }
                let {
                    position: d,
                    positionAbsolute: f
                } = Cl({
                    nodeId: t,
                    nextPosition: a,
                    nodeLookup: i,
                    nodeExtent: s || o,
                    nodeOrigin: u,
                    onError: p
                });
                _ = _ || r.position.x !== d.x || r.position.y !== d.y, r.position = d, r.internals.positionAbsolute = f
            }
            if (m ||= _, _ && (g(s, !0), h && (r || d || !b && f))) {
                let [e, t] = td({
                    nodeId: b,
                    dragItems: s,
                    nodeLookup: i
                });
                r ?.(h, s, e, t), d ?.(h, e, t), b || f ?.(h, t)
            }
        }
        async function C() {
            if (!u) return;
            let {
                transform: e,
                panBy: n,
                autoPanSpeed: r,
                autoPanOnNodeDrag: i
            } = t();
            if (!i) {
                c = !1, cancelAnimationFrame(o);
                return
            }
            let [s, d] = kl(l, u, r);
            (s !== 0 || d !== 0) && (a.x = (a.x ?? 0) - s / e[2], a.y = (a.y ?? 0) - d / e[2], await n({
                x: s,
                y: d
            }) && S(a)), o = requestAnimationFrame(C)
        }

        function w(r) {
            let {
                nodeLookup: i,
                multiSelectionActive: o,
                nodesDraggable: c,
                transform: l,
                snapGrid: f,
                snapToGrid: p,
                selectNodesOnDrag: m,
                onNodeDragStart: h,
                onSelectionDragStart: g,
                unselectNodesAndEdges: _
            } = t();
            d = !0, (!m || !y) && !o && b && (i.get(b) ?.selected || _()), y && m && b && e ?.(b);
            let v = nu(r.sourceEvent, {
                transform: l,
                snapGrid: f,
                snapToGrid: p,
                containerBounds: u
            });
            if (a = v, s = ed(i, c, v, b), s.size > 0 && (n || h || !b && g)) {
                let [e, t] = td({
                    nodeId: b,
                    dragItems: s,
                    nodeLookup: i
                });
                n ?.(r.sourceEvent, s, e, t), h ?.(r.sourceEvent, e, t), b || g ?.(r.sourceEvent, t)
            }
        }
        let T = Ia().clickDistance(x).on(`start`, e => {
            let {
                domNode: n,
                nodeDragThreshold: r,
                transform: i,
                snapGrid: o,
                snapToGrid: s
            } = t();
            u = n ?.getBoundingClientRect() || null, p = !1, m = !1, h = e.sourceEvent, r === 0 && w(e), a = nu(e.sourceEvent, {
                transform: i,
                snapGrid: o,
                snapToGrid: s,
                containerBounds: u
            }), l = cu(e.sourceEvent, u)
        }).on(`drag`, e => {
            let {
                autoPanOnNodeDrag: n,
                transform: r,
                snapGrid: i,
                snapToGrid: o,
                nodeDragThreshold: f,
                nodeLookup: m
            } = t(), g = nu(e.sourceEvent, {
                transform: r,
                snapGrid: i,
                snapToGrid: o,
                containerBounds: u
            });
            if (h = e.sourceEvent, (e.sourceEvent.type === `touchmove` && e.sourceEvent.touches.length > 1 || b && !m.has(b)) && (p = !0), !p) {
                if (!c && n && d && (c = !0, C()), !d) {
                    let t = cu(e.sourceEvent, u),
                        n = t.x - l.x,
                        r = t.y - l.y;
                    Math.sqrt(n * n + r * r) > f && w(e)
                }(a.x !== g.xSnapped || a.y !== g.ySnapped) && s && d && (l = cu(e.sourceEvent, u), S(g))
            }
        }).on(`end`, e => {
            if (!d || p) {
                p && s.size > 0 && t().updateNodePositions(s, !1);
                return
            }
            if (c = !1, d = !1, cancelAnimationFrame(o), s.size > 0) {
                let {
                    nodeLookup: n,
                    updateNodePositions: r,
                    onNodeDragStop: a,
                    onSelectionDragStop: o
                } = t();
                if (m &&= (r(s, !1), !1), i || a || !b && o) {
                    let [t, r] = td({
                        nodeId: b,
                        dragItems: s,
                        nodeLookup: n,
                        dragging: !1
                    });
                    i ?.(e.sourceEvent, s, t, r), a ?.(e.sourceEvent, t, r), b || o ?.(e.sourceEvent, r)
                }
            }
        }).filter(e => {
            let t = e.target;
            return !e.button && (!g || !$u(t, `.${g}`, v)) && (!_ || $u(t, _, v))
        });
        f.call(T)
    }

    function _() {
        f ?.on(`.drag`, null)
    }
    return {
        update: g,
        destroy: _
    }
}

function id(e, t, n) {
    let r = [],
        i = {
            x: e.x - n,
            y: e.y - n,
            width: n * 2,
            height: n * 2
        };
    for (let e of t.values()) Ll(i, Nl(e)) > 0 && r.push(e);
    return r
}
var ad = 250;

function od(e, t, n, r) {
    let i = [],
        a = 1 / 0,
        o = id(e, n, t + ad);
    for (let n of o) {
        let o = [...n.internals.handleBounds ?.source ?? [], ...n.internals.handleBounds ?.target ?? []];
        for (let s of o) {
            if (r.nodeId === s.nodeId && r.type === s.type && r.id === s.id) continue;
            let {
                x: o,
                y: c
            } = Au(n, s, s.position, !0), l = Math.sqrt((o - e.x) ** 2 + (c - e.y) ** 2);
            l > t || (l < a ? (i = [{ ...s,
                x: o,
                y: c
            }], a = l) : l === a && i.push({ ...s,
                x: o,
                y: c
            }))
        }
    }
    if (!i.length) return null;
    if (i.length > 1) {
        let e = r.type === `source` ? `target` : `source`;
        return i.find(t => t.type === e) ?? i[0]
    }
    return i[0]
}

function sd(e, t, n, r, i, a = !1) {
    let o = r.get(e);
    if (!o) return null;
    let s = i === `strict` ? o.internals.handleBounds ?.[t] : [...o.internals.handleBounds ?.source ?? [], ...o.internals.handleBounds ?.target ?? []],
        c = (n ? s ?.find(e => e.id === n) : s ?.[0]) ?? null;
    return c && a ? { ...c,
        ...Au(o, c, c.position, !0)
    } : c
}

function cd(e, t) {
    return e || (t ?.classList.contains(`target`) ? `target` : t ?.classList.contains(`source`) ? `source` : null)
}

function ld(e, t) {
    let n = null;
    return t ? n = !0 : e && !t && (n = !1), n
}
var ud = () => !0;

function dd(e, {
    connectionMode: t,
    connectionRadius: n,
    handleId: r,
    nodeId: i,
    edgeUpdaterType: a,
    isTarget: o,
    domNode: s,
    nodeLookup: c,
    lib: l,
    autoPanOnConnect: u,
    flowId: d,
    panBy: f,
    cancelConnection: p,
    onConnectStart: m,
    onConnect: h,
    onConnectEnd: g,
    isValidConnection: _ = ud,
    onReconnectEnd: v,
    updateConnection: y,
    getTransform: b,
    getFromHandle: x,
    autoPanSpeed: S,
    dragThreshold: C = 1,
    handleDomNode: w
}) {
    let T = iu(e.target),
        E = 0,
        D, {
            x: O,
            y: k
        } = cu(e),
        A = cd(a, w),
        j = s ?.getBoundingClientRect(),
        M = !1;
    if (!j || !A) return;
    let N = sd(i, A, r, c, t);
    if (!N) return;
    let P = cu(e, j),
        F = !1,
        I = null,
        L = !1,
        R = null;

    function z() {
        if (!u || !j) return;
        let [e, t] = kl(P, j, S);
        f({
            x: e,
            y: t
        }), E = requestAnimationFrame(z)
    }
    let B = { ...N,
            nodeId: i,
            type: A,
            position: N.position
        },
        V = c.get(i),
        H = {
            inProgress: !0,
            isValid: null,
            from: Au(V, B, Y.Left, !0),
            fromHandle: B,
            fromPosition: B.position,
            fromNode: V,
            to: P,
            toHandle: null,
            toPosition: dl[B.position],
            toNode: null,
            pointer: P
        };

    function U() {
        M = !0, y(H), m ?.(e, {
            nodeId: i,
            handleId: r,
            handleType: A
        })
    }
    C === 0 && U();

    function ee(e) {
        if (!M) {
            let {
                x: t,
                y: n
            } = cu(e), r = t - O, i = n - k;
            if (!(r * r + i * i > C * C)) return;
            U()
        }
        if (!x() || !B) {
            W(e);
            return
        }
        let a = b();
        P = cu(e, j), D = od(Hl(P, a, !1, [1, 1]), n, c, B), F ||= (z(), !0);
        let s = fd(e, {
            handle: D,
            connectionMode: t,
            fromNodeId: i,
            fromHandleId: r,
            fromType: o ? `target` : `source`,
            isValidConnection: _,
            doc: T,
            lib: l,
            flowId: d,
            nodeLookup: c
        });
        R = s.handleDomNode, I = s.connection, L = ld(!!D, s.isValid);
        let u = c.get(i),
            f = u ? Au(u, B, Y.Left, !0) : H.from,
            p = { ...H,
                from: f,
                isValid: L,
                to: s.toHandle && L ? Ul({
                    x: s.toHandle.x,
                    y: s.toHandle.y
                }, a) : P,
                toHandle: s.toHandle,
                toPosition: L && s.toHandle ? s.toHandle.position : dl[B.position],
                toNode: s.toHandle ? c.get(s.toHandle.nodeId) : null,
                pointer: P
            };
        y(p), H = p
    }

    function W(e) {
        if (!(`touches` in e && e.touches.length > 0)) {
            if (M) {
                (D || R) && I && L && h ?.(I);
                let {
                    inProgress: t,
                    ...n
                } = H, r = { ...n,
                    toPosition: H.toHandle ? H.toPosition : null
                };
                g ?.(e, r), a && v ?.(e, r)
            }
            p(), cancelAnimationFrame(E), F = !1, L = !1, I = null, R = null, T.removeEventListener(`mousemove`, ee), T.removeEventListener(`mouseup`, W), T.removeEventListener(`touchmove`, ee), T.removeEventListener(`touchend`, W)
        }
    }
    T.addEventListener(`mousemove`, ee), T.addEventListener(`mouseup`, W), T.addEventListener(`touchmove`, ee), T.addEventListener(`touchend`, W)
}

function fd(e, {
    handle: t,
    connectionMode: n,
    fromNodeId: r,
    fromHandleId: i,
    fromType: a,
    doc: o,
    lib: s,
    flowId: c,
    isValidConnection: l = ud,
    nodeLookup: u
}) {
    let d = a === `target`,
        f = t ? o.querySelector(`.${s}-flow__handle[data-id="${c}-${t?.nodeId}-${t?.id}-${t?.type}"]`) : null,
        {
            x: p,
            y: m
        } = cu(e),
        h = o.elementFromPoint(p, m),
        g = h ?.classList.contains(`${s}-flow__handle`) ? h : f,
        _ = {
            handleDomNode: g,
            isValid: !1,
            connection: null,
            toHandle: null
        };
    if (g) {
        let e = cd(void 0, g),
            t = g.getAttribute(`data-nodeid`),
            a = g.getAttribute(`data-handleid`),
            o = g.classList.contains(`connectable`),
            s = g.classList.contains(`connectableend`);
        if (!t || !e) return _;
        let c = {
            source: d ? t : r,
            sourceHandle: d ? a : i,
            target: d ? r : t,
            targetHandle: d ? i : a
        };
        _.connection = c, _.isValid = o && s && (n === al.Strict ? d && e === `source` || !d && e === `target` : t !== r || a !== i) && l(c), _.toHandle = sd(t, e, a, u, n, !0)
    }
    return _
}
var pd = {
    onPointerDown: dd,
    isValid: fd
};

function md({
    domNode: e,
    panZoom: t,
    getTransform: n,
    getViewScale: r
}) {
    let i = xa(e);

    function a({
        translateExtent: e,
        width: a,
        height: o,
        zoomStep: s = 1,
        pannable: c = !0,
        zoomable: l = !0,
        inversePan: u = !1
    }) {
        let d = e => {
                if (e.sourceEvent.type !== `wheel` || !t) return;
                let r = n(),
                    i = e.sourceEvent.ctrlKey && Jl() ? 10 : 1,
                    a = -e.sourceEvent.deltaY * (e.sourceEvent.deltaMode === 1 ? .05 : e.sourceEvent.deltaMode ? 1 : .002) * s,
                    o = r[2] * 2 ** (a * i);
                t.scaleTo(o)
            },
            f = [0, 0],
            p = el().on(`start`, e => {
                (e.sourceEvent.type === `mousedown` || e.sourceEvent.type === `touchstart`) && (f = [e.sourceEvent.clientX ?? e.sourceEvent.touches[0].clientX, e.sourceEvent.clientY ?? e.sourceEvent.touches[0].clientY])
            }).on(`zoom`, c ? i => {
                let s = n();
                if (i.sourceEvent.type !== `mousemove` && i.sourceEvent.type !== `touchmove` || !t) return;
                let c = [i.sourceEvent.clientX ?? i.sourceEvent.touches[0].clientX, i.sourceEvent.clientY ?? i.sourceEvent.touches[0].clientY],
                    l = [c[0] - f[0], c[1] - f[1]];
                f = c;
                let d = r() * Math.max(s[2], Math.log(s[2])) * (u ? -1 : 1),
                    p = {
                        x: s[0] - l[0] * d,
                        y: s[1] - l[1] * d
                    },
                    m = [
                        [0, 0],
                        [a, o]
                    ];
                t.setViewportConstrained({
                    x: p.x,
                    y: p.y,
                    zoom: s[2]
                }, m, e)
            } : null).on(`zoom.wheel`, l ? d : null);
        i.call(p, {})
    }

    function o() {
        i.on(`zoom`, null)
    }
    return {
        update: a,
        destroy: o,
        pointer: Ca
    }
}
var hd = e => ({
        x: e.x,
        y: e.y,
        zoom: e.k
    }),
    gd = ({
        x: e,
        y: t,
        zoom: n
    }) => Wc.translate(e, t).scale(n),
    _d = (e, t) => e.target.closest(`.${t}`),
    vd = (e, t) => t === 2 && Array.isArray(e) && e.includes(2),
    yd = e => ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2,
    bd = (e, t = 0, n = yd, r = () => {}) => {
        let i = typeof t == `number` && t > 0;
        return i || r(), i ? e.transition().duration(t).ease(n).on(`end`, r) : e
    },
    xd = e => {
        let t = e.ctrlKey && Jl() ? 10 : 1;
        return -e.deltaY * (e.deltaMode === 1 ? .05 : e.deltaMode ? 1 : .002) * t
    };

function Sd({
    zoomPanValues: e,
    noWheelClassName: t,
    d3Selection: n,
    d3Zoom: r,
    panOnScrollMode: i,
    panOnScrollSpeed: a,
    zoomOnPinch: o,
    onPanZoomStart: s,
    onPanZoom: c,
    onPanZoomEnd: l
}) {
    return u => {
        if (_d(u, t)) return u.ctrlKey && u.preventDefault(), !1;
        u.preventDefault(), u.stopImmediatePropagation();
        let d = n.property(`__zoom`).k || 1;
        if (u.ctrlKey && o) {
            let e = Ca(u),
                t = d * 2 ** xd(u);
            r.scaleTo(n, t, e, u);
            return
        }
        let f = u.deltaMode === 1 ? 20 : 1,
            p = i === ol.Vertical ? 0 : u.deltaX * f,
            m = i === ol.Horizontal ? 0 : u.deltaY * f;
        !Jl() && u.shiftKey && i !== ol.Vertical && (p = u.deltaY * f, m = 0), r.translateBy(n, -(p / d) * a, -(m / d) * a, {
            internal: !0
        });
        let h = hd(n.property(`__zoom`));
        clearTimeout(e.panScrollTimeout), e.isPanScrolling ? (c ?.(u, h), e.panScrollTimeout = setTimeout(() => {
            l ?.(u, h), e.isPanScrolling = !1
        }, 150)) : (e.isPanScrolling = !0, s ?.(u, h))
    }
}

function Cd({
    noWheelClassName: e,
    preventScrolling: t,
    d3ZoomHandler: n
}) {
    return function(r, i) {
        let a = r.type === `wheel`,
            o = !t && a && !r.ctrlKey,
            s = _d(r, e);
        if (r.ctrlKey && a && s && r.preventDefault(), o || s) return null;
        r.preventDefault(), n.call(this, r, i)
    }
}

function wd({
    zoomPanValues: e,
    onDraggingChange: t,
    onPanZoomStart: n
}) {
    return r => {
        if (r.sourceEvent ?.internal) return;
        let i = hd(r.transform);
        e.mouseButton = r.sourceEvent ?.button || 0, e.isZoomingOrPanning = !0, e.prevViewport = i, r.sourceEvent ?.type === `mousedown` && t(!0), n && n ?.(r.sourceEvent, i)
    }
}

function Td({
    zoomPanValues: e,
    panOnDrag: t,
    onPaneContextMenu: n,
    onTransformChange: r,
    onPanZoom: i
}) {
    return a => {
        e.usedRightMouseButton = !!(n && vd(t, e.mouseButton ?? 0)), a.sourceEvent ?.sync || r([a.transform.x, a.transform.y, a.transform.k]), i && !a.sourceEvent ?.internal && i ?.(a.sourceEvent, hd(a.transform))
    }
}

function Ed({
    zoomPanValues: e,
    panOnDrag: t,
    panOnScroll: n,
    onDraggingChange: r,
    onPanZoomEnd: i,
    onPaneContextMenu: a
}) {
    return o => {
        if (!o.sourceEvent ?.internal && (e.isZoomingOrPanning = !1, a && vd(t, e.mouseButton ?? 0) && !e.usedRightMouseButton && o.sourceEvent && a(o.sourceEvent), e.usedRightMouseButton = !1, r(!1), i)) {
            let t = hd(o.transform);
            e.prevViewport = t, clearTimeout(e.timerId), e.timerId = setTimeout(() => {
                i ?.(o.sourceEvent, t)
            }, n ? 150 : 0)
        }
    }
}

function Dd({
    zoomActivationKeyPressed: e,
    zoomOnScroll: t,
    zoomOnPinch: n,
    panOnDrag: r,
    panOnScroll: i,
    zoomOnDoubleClick: a,
    userSelectionActive: o,
    noWheelClassName: s,
    noPanClassName: c,
    lib: l,
    connectionInProgress: u
}) {
    return d => {
        let f = e || t,
            p = n && d.ctrlKey,
            m = d.type === `wheel`;
        if (d.button === 1 && d.type === `mousedown` && (_d(d, `${l}-flow__node`) || _d(d, `${l}-flow__edge`))) return !0;
        if (!r && !f && !i && !a && !n || o || u && !m || _d(d, s) && m || _d(d, c) && (!m || i && m && !e) || !n && d.ctrlKey && m) return !1;
        if (!n && d.type === `touchstart` && d.touches ?.length > 1) return d.preventDefault(), !1;
        if (!f && !i && !p && m || !r && (d.type === `mousedown` || d.type === `touchstart`) || Array.isArray(r) && !r.includes(d.button) && d.type === `mousedown`) return !1;
        let h = Array.isArray(r) && r.includes(d.button) || !d.button || d.button <= 1;
        return (!d.ctrlKey || m) && h
    }
}

function Od({
    domNode: e,
    minZoom: t,
    maxZoom: n,
    translateExtent: r,
    viewport: i,
    onPanZoom: a,
    onPanZoomStart: o,
    onPanZoomEnd: s,
    onDraggingChange: c
}) {
    let l = {
            isZoomingOrPanning: !1,
            usedRightMouseButton: !1,
            prevViewport: {},
            mouseButton: 0,
            timerId: void 0,
            panScrollTimeout: void 0,
            isPanScrolling: !1
        },
        u = e.getBoundingClientRect(),
        d = el().scaleExtent([t, n]).translateExtent(r),
        f = xa(e).call(d);
    v({
        x: i.x,
        y: i.y,
        zoom: Tl(i.zoom, t, n)
    }, [
        [0, 0],
        [u.width, u.height]
    ], r);
    let p = f.on(`wheel.zoom`),
        m = f.on(`dblclick.zoom`);
    d.wheelDelta(xd);
    async function h(e, t) {
        return f ? new Promise(n => {
            d ?.interpolate(t ?.interpolate === `linear` ? Bo : es).transform(bd(f, t ?.duration, t ?.ease, () => n(!0)), e)
        }) : !1
    }

    function g({
        noWheelClassName: e,
        noPanClassName: t,
        onPaneContextMenu: n,
        userSelectionActive: r,
        panOnScroll: i,
        panOnDrag: u,
        panOnScrollMode: h,
        panOnScrollSpeed: g,
        preventScrolling: v,
        zoomOnPinch: y,
        zoomOnScroll: b,
        zoomOnDoubleClick: x,
        zoomActivationKeyPressed: S,
        lib: C,
        onTransformChange: w,
        connectionInProgress: T,
        paneClickDistance: E,
        selectionOnDrag: D
    }) {
        r && !l.isZoomingOrPanning && _();
        let O = i && !S && !r;
        d.clickDistance(D ? 1 / 0 : !zl(E) || E < 0 ? 0 : E);
        let k = O ? Sd({
            zoomPanValues: l,
            noWheelClassName: e,
            d3Selection: f,
            d3Zoom: d,
            panOnScrollMode: h,
            panOnScrollSpeed: g,
            zoomOnPinch: y,
            onPanZoomStart: o,
            onPanZoom: a,
            onPanZoomEnd: s
        }) : Cd({
            noWheelClassName: e,
            preventScrolling: v,
            d3ZoomHandler: p
        });
        f.on(`wheel.zoom`, k, {
            passive: !1
        });
        let A = wd({
            zoomPanValues: l,
            onDraggingChange: c,
            onPanZoomStart: o
        });
        d.on(`start`, A);
        let j = Td({
            zoomPanValues: l,
            panOnDrag: u,
            onPaneContextMenu: !!n,
            onPanZoom: a,
            onTransformChange: w
        });
        d.on(`zoom`, j);
        let M = Ed({
            zoomPanValues: l,
            panOnDrag: u,
            panOnScroll: i,
            onPaneContextMenu: n,
            onPanZoomEnd: s,
            onDraggingChange: c
        });
        d.on(`end`, M);
        let N = Dd({
            zoomActivationKeyPressed: S,
            panOnDrag: u,
            zoomOnScroll: b,
            panOnScroll: i,
            zoomOnDoubleClick: x,
            zoomOnPinch: y,
            userSelectionActive: r,
            noPanClassName: t,
            noWheelClassName: e,
            lib: C,
            connectionInProgress: T
        });
        d.filter(N), x ? f.on(`dblclick.zoom`, m) : f.on(`dblclick.zoom`, null)
    }

    function _() {
        d.on(`zoom`, null)
    }
    async function v(e, t, n) {
        let r = gd(e),
            i = d ?.constrain()(r, t, n);
        return i && await h(i), i
    }
    async function y(e, t) {
        let n = gd(e);
        return await h(n, t), n
    }

    function b(e) {
        if (f) {
            let t = gd(e),
                n = f.property(`__zoom`);
            (n.k !== e.zoom || n.x !== e.x || n.y !== e.y) && d ?.transform(f, t, null, {
                sync: !0
            })
        }
    }

    function x() {
        let e = f ? Gc(f.node()) : {
            x: 0,
            y: 0,
            k: 1
        };
        return {
            x: e.x,
            y: e.y,
            zoom: e.k
        }
    }
    async function S(e, t) {
        return f ? new Promise(n => {
            d ?.interpolate(t ?.interpolate === `linear` ? Bo : es).scaleTo(bd(f, t ?.duration, t ?.ease, () => n(!0)), e)
        }) : !1
    }
    async function C(e, t) {
        return f ? new Promise(n => {
            d ?.interpolate(t ?.interpolate === `linear` ? Bo : es).scaleBy(bd(f, t ?.duration, t ?.ease, () => n(!0)), e)
        }) : !1
    }

    function w(e) {
        d ?.scaleExtent(e)
    }

    function T(e) {
        d ?.translateExtent(e)
    }

    function E(e) {
        let t = !zl(e) || e < 0 ? 0 : e;
        d ?.clickDistance(t)
    }
    return {
        update: g,
        destroy: _,
        setViewport: y,
        setViewportConstrained: v,
        getViewport: x,
        scaleTo: S,
        scaleBy: C,
        setScaleExtent: w,
        setTranslateExtent: T,
        syncViewport: b,
        setClickDistance: E
    }
}
var kd;
(function(e) {
    e.Line = `line`, e.Handle = `handle`
})(kd ||= {});

function Ad({
    width: e,
    prevWidth: t,
    height: n,
    prevHeight: r,
    affectsX: i,
    affectsY: a
}) {
    let o = e - t,
        s = n - r,
        c = [o > 0 ? 1 : o < 0 ? -1 : 0, s > 0 ? 1 : s < 0 ? -1 : 0];
    return o && i && (c[0] *= -1), s && a && (c[1] *= -1), c
}

function jd(e) {
    return {
        isHorizontal: e.includes(`right`) || e.includes(`left`),
        isVertical: e.includes(`bottom`) || e.includes(`top`),
        affectsX: e.includes(`left`),
        affectsY: e.includes(`top`)
    }
}

function Md(e, t) {
    return Math.max(0, t - e)
}

function Nd(e, t) {
    return Math.max(0, e - t)
}

function Pd(e, t, n) {
    return Math.max(0, t - e, e - n)
}

function Fd(e, t) {
    return e ? !t : t
}

function Id(e, t, n, r, i, a, o, s) {
    let {
        affectsX: c,
        affectsY: l
    } = t, {
        isHorizontal: u,
        isVertical: d
    } = t, f = u && d, {
        xSnapped: p,
        ySnapped: m
    } = n, {
        minWidth: h,
        maxWidth: g,
        minHeight: _,
        maxHeight: v
    } = r, {
        x: y,
        y: b,
        width: x,
        height: S,
        aspectRatio: C
    } = e, w = Math.floor(u ? p - e.pointerX : 0), T = Math.floor(d ? m - e.pointerY : 0), E = x + (c ? -w : w), D = S + (l ? -T : T), O = -a[0] * x, k = -a[1] * S, A = Pd(E, h, g), j = Pd(D, _, v);
    if (o) {
        let e = 0,
            t = 0;
        c && w < 0 ? e = Md(y + w + O, o[0][0]) : !c && w > 0 && (e = Nd(y + E + O, o[1][0])), l && T < 0 ? t = Md(b + T + k, o[0][1]) : !l && T > 0 && (t = Nd(b + D + k, o[1][1])), A = Math.max(A, e), j = Math.max(j, t)
    }
    if (s) {
        let e = 0,
            t = 0;
        c && w > 0 ? e = Nd(y + w, s[0][0]) : !c && w < 0 && (e = Md(y + E, s[1][0])), l && T > 0 ? t = Nd(b + T, s[0][1]) : !l && T < 0 && (t = Md(b + D, s[1][1])), A = Math.max(A, e), j = Math.max(j, t)
    }
    if (i) {
        if (u) {
            let e = Pd(E / C, _, v) * C;
            if (A = Math.max(A, e), o) {
                let e = 0;
                e = !c && !l || c && !l && f ? Nd(b + k + E / C, o[1][1]) * C : Md(b + k + (c ? w : -w) / C, o[0][1]) * C, A = Math.max(A, e)
            }
            if (s) {
                let e = 0;
                e = !c && !l || c && !l && f ? Md(b + E / C, s[1][1]) * C : Nd(b + (c ? w : -w) / C, s[0][1]) * C, A = Math.max(A, e)
            }
        }
        if (d) {
            let e = Pd(D * C, h, g) / C;
            if (j = Math.max(j, e), o) {
                let e = 0;
                e = !c && !l || l && !c && f ? Nd(y + D * C + O, o[1][0]) / C : Md(y + (l ? T : -T) * C + O, o[0][0]) / C, j = Math.max(j, e)
            }
            if (s) {
                let e = 0;
                e = !c && !l || l && !c && f ? Md(y + D * C, s[1][0]) / C : Nd(y + (l ? T : -T) * C, s[0][0]) / C, j = Math.max(j, e)
            }
        }
    }
    T += T < 0 ? j : -j, w += w < 0 ? A : -A, i && (f ? E > D * C ? T = (Fd(c, l) ? -w : w) / C : w = (Fd(c, l) ? -T : T) * C : u ? (T = w / C, l = c) : (w = T * C, c = l));
    let M = c ? y + w : y,
        N = l ? b + T : b;
    return {
        width: x + (c ? -w : w),
        height: S + (l ? -T : T),
        x: a[0] * w * (c ? -1 : 1) + M,
        y: a[1] * T * (l ? -1 : 1) + N
    }
}
var Ld = {
        width: 0,
        height: 0,
        x: 0,
        y: 0
    },
    Rd = { ...Ld,
        pointerX: 0,
        pointerY: 0,
        aspectRatio: 1
    };

function zd(e, t, n) {
    let r = t.position.x + e.position.x,
        i = t.position.y + e.position.y,
        a = e.measured.width ?? 0,
        o = e.measured.height ?? 0,
        s = n[0] * a,
        c = n[1] * o;
    return [
        [r - s, i - c],
        [r + a - s, i + o - c]
    ]
}

function Bd({
    domNode: e,
    nodeId: t,
    getStoreItems: n,
    onChange: r,
    onEnd: i
}) {
    let a = xa(e),
        o = {
            controlDirection: jd(`bottom-right`),
            boundaries: {
                minWidth: 0,
                minHeight: 0,
                maxWidth: Number.MAX_VALUE,
                maxHeight: Number.MAX_VALUE
            },
            resizeDirection: void 0,
            keepAspectRatio: !1
        };

    function s({
        controlPosition: e,
        boundaries: s,
        keepAspectRatio: c,
        resizeDirection: l,
        onResizeStart: u,
        onResize: d,
        onResizeEnd: f,
        shouldResize: p
    }) {
        let m = { ...Ld
            },
            h = { ...Rd
            };
        o = {
            boundaries: s,
            resizeDirection: l,
            keepAspectRatio: c,
            controlDirection: jd(e)
        };
        let g, _ = null,
            v = [],
            y, b, x, S = !1,
            C = Ia().on(`start`, e => {
                let {
                    nodeLookup: r,
                    transform: i,
                    snapGrid: a,
                    snapToGrid: o,
                    nodeOrigin: s,
                    paneDomNode: c
                } = n();
                if (g = r.get(t), !g) return;
                _ = c ?.getBoundingClientRect() ?? null;
                let {
                    xSnapped: l,
                    ySnapped: d
                } = nu(e.sourceEvent, {
                    transform: i,
                    snapGrid: a,
                    snapToGrid: o,
                    containerBounds: _
                });
                m = {
                    width: g.measured.width ?? 0,
                    height: g.measured.height ?? 0,
                    x: g.position.x ?? 0,
                    y: g.position.y ?? 0
                }, h = { ...m,
                    pointerX: l,
                    pointerY: d,
                    aspectRatio: m.width / m.height
                }, y = void 0, b = Yl(g.extent) ? g.extent : void 0, g.parentId && (g.extent === `parent` || g.expandParent) && (y = r.get(g.parentId)), y && g.extent === `parent` && (b = [
                    [0, 0],
                    [y.measured.width, y.measured.height]
                ]), v = [], x = void 0;
                for (let [e, n] of r)
                    if (n.parentId === t && (v.push({
                            id: e,
                            position: { ...n.position
                            },
                            extent: n.extent
                        }), n.extent === `parent` || n.expandParent)) {
                        let e = zd(n, g, n.origin ?? s);
                        x = x ? [
                            [Math.min(e[0][0], x[0][0]), Math.min(e[0][1], x[0][1])],
                            [Math.max(e[1][0], x[1][0]), Math.max(e[1][1], x[1][1])]
                        ] : e
                    }
                u ?.(e, { ...m
                })
            }).on(`drag`, e => {
                let {
                    transform: t,
                    snapGrid: i,
                    snapToGrid: a,
                    nodeOrigin: s
                } = n(), c = nu(e.sourceEvent, {
                    transform: t,
                    snapGrid: i,
                    snapToGrid: a,
                    containerBounds: _
                }), l = [];
                if (!g) return;
                let {
                    x: u,
                    y: f,
                    width: C,
                    height: w
                } = m, T = {}, E = g.origin ?? s, {
                    width: D,
                    height: O,
                    x: k,
                    y: A
                } = Id(h, o.controlDirection, c, o.boundaries, o.keepAspectRatio, E, b, x), j = D !== C, M = O !== w, N = k !== u && j, P = A !== f && M;
                if (!N && !P && !j && !M) return;
                if ((N || P || E[0] === 1 || E[1] === 1) && (T.x = N ? k : m.x, T.y = P ? A : m.y, m.x = T.x, m.y = T.y, v.length > 0)) {
                    let e = k - u,
                        t = A - f;
                    for (let n of v) n.position = {
                        x: n.position.x - e + E[0] * (D - C),
                        y: n.position.y - t + E[1] * (O - w)
                    }, l.push(n)
                }
                if ((j || M) && (T.width = j && (!o.resizeDirection || o.resizeDirection === `horizontal`) ? D : m.width, T.height = M && (!o.resizeDirection || o.resizeDirection === `vertical`) ? O : m.height, m.width = T.width, m.height = T.height), y && g.expandParent) {
                    let e = E[0] * (T.width ?? 0);
                    T.x && T.x < e && (m.x = e, h.x -= T.x - e);
                    let t = E[1] * (T.height ?? 0);
                    T.y && T.y < t && (m.y = t, h.y -= T.y - t)
                }
                let F = Ad({
                        width: m.width,
                        prevWidth: C,
                        height: m.height,
                        prevHeight: w,
                        affectsX: o.controlDirection.affectsX,
                        affectsY: o.controlDirection.affectsY
                    }),
                    I = { ...m,
                        direction: F
                    };
                p ?.(e, I) !== !1 && (S = !0, d ?.(e, I), r(T, l))
            }).on(`end`, e => {
                S &&= (f ?.(e, { ...m
                }), i ?.({ ...m
                }), !1)
            });
        a.call(C)
    }

    function c() {
        a.on(`.drag`, null)
    }
    return {
        update: s,
        destroy: c
    }
}
var Vd = e(i(), 1),
    Hd = e => {
        let t, n = new Set,
            r = (e, r) => {
                let i = typeof e == `function` ? e(t) : e;
                if (!Object.is(i, t)) {
                    let e = t;
                    t = r ?? (typeof i != `object` || !i) ? i : Object.assign({}, t, i), n.forEach(n => n(t, e))
                }
            },
            i = () => t,
            a = {
                setState: r,
                getState: i,
                getInitialState: () => o,
                subscribe: e => (n.add(e), () => n.delete(e)),
                destroy: () => {
                    n.clear()
                }
            },
            o = t = e(r, i, a);
        return a
    },
    Ud = e => e ? Hd(e) : Hd,
    {
        useDebugValue: Wd
    } = q.default,
    {
        useSyncExternalStoreWithSelector: Gd
    } = Vd.default,
    Kd = e => e;

function qd(e, t = Kd, n) {
    let r = Gd(e.subscribe, e.getState, e.getServerState || e.getInitialState, t, n);
    return Wd(r), r
}
var Jd = (e, t) => {
        let n = Ud(e),
            r = (e, r = t) => qd(n, e, r);
        return Object.assign(r, n), r
    },
    Yd = (e, t) => e ? Jd(e, t) : Jd;

function X(e, t) {
    if (Object.is(e, t)) return !0;
    if (typeof e != `object` || !e || typeof t != `object` || !t) return !1;
    if (e instanceof Map && t instanceof Map) {
        if (e.size !== t.size) return !1;
        for (let [n, r] of e)
            if (!Object.is(r, t.get(n))) return !1;
        return !0
    }
    if (e instanceof Set && t instanceof Set) {
        if (e.size !== t.size) return !1;
        for (let n of e)
            if (!t.has(n)) return !1;
        return !0
    }
    let n = Object.keys(e);
    if (n.length !== Object.keys(t).length) return !1;
    for (let r of n)
        if (!Object.prototype.hasOwnProperty.call(t, r) || !Object.is(e[r], t[r])) return !1;
    return !0
}
var Xd = (0, q.createContext)(null),
    Zd = Xd.Provider,
    Qd = tl.error001(`react`);

function Z(e, t) {
    let n = (0, q.useContext)(Xd);
    if (n === null) throw Error(Qd);
    return qd(n, e, t)
}

function Q() {
    let e = (0, q.useContext)(Xd);
    if (e === null) throw Error(Qd);
    return (0, q.useMemo)(() => ({
        getState: e.getState,
        setState: e.setState,
        subscribe: e.subscribe
    }), [e])
}
var $d = {
        display: `none`
    },
    ef = {
        position: `absolute`,
        width: 1,
        height: 1,
        margin: -1,
        border: 0,
        padding: 0,
        overflow: `hidden`,
        clip: `rect(0px, 0px, 0px, 0px)`,
        clipPath: `inset(100%)`
    },
    tf = `react-flow__node-desc`,
    nf = `react-flow__edge-desc`,
    rf = `react-flow__aria-live`,
    af = e => e.ariaLiveMessage,
    of = e => e.ariaLabelConfig;

function sf({
    rfId: e
}) {
    let t = Z(af);
    return (0, J.jsx)(`div`, {
        id: `${rf}-${e}`,
        "aria-live": `assertive`,
        "aria-atomic": `true`,
        style: ef,
        children: t
    })
}

function cf({
    rfId: e,
    disableKeyboardA11y: t
}) {
    let n = Z( of );
    return (0, J.jsxs)(J.Fragment, {
        children: [(0, J.jsx)(`div`, {
            id: `${tf}-${e}`,
            style: $d,
            children: t ? n[`node.a11yDescription.default`] : n[`node.a11yDescription.keyboardDisabled`]
        }), (0, J.jsx)(`div`, {
            id: `${nf}-${e}`,
            style: $d,
            children: n[`edge.a11yDescription.default`]
        }), !t && (0, J.jsx)(sf, {
            rfId: e
        })]
    })
}
var lf = (0, q.forwardRef)(({
    position: e = `top-left`,
    children: t,
    className: n,
    style: r,
    ...i
}, a) => (0, J.jsx)(`div`, {
    className: gr([`react-flow__panel`, n, ...`${e}`.split(`-`)]),
    style: r,
    ref: a,
    ...i,
    children: t
}));
lf.displayName = `Panel`;
var uf = `https://reactflow.dev?utm_source=attribution`;

function df({
    proOptions: e,
    position: t = `bottom-right`
}) {
    return e ?.hideAttribution ? null : (0, J.jsx)(lf, {
        position: t,
        className: `react-flow__attribution`,
        "data-message": `Please only hide this attribution when you are subscribed to React Flow Pro: ${uf}`,
        children: (0, J.jsx)(`a`, {
            href: uf,
            target: `_blank`,
            rel: `noopener noreferrer`,
            "aria-label": `React Flow attribution`,
            children: `React Flow`
        })
    })
}
var ff = e => {
        let t = [],
            n = [];
        for (let [, n] of e.nodeLookup) n.selected && t.push(n.internals.userNode);
        for (let [, t] of e.edgeLookup) t.selected && n.push(t);
        return {
            selectedNodes: t,
            selectedEdges: n
        }
    },
    pf = e => e.id;

function mf(e, t) {
    return X(e.selectedNodes.map(pf), t.selectedNodes.map(pf)) && X(e.selectedEdges.map(pf), t.selectedEdges.map(pf))
}

function hf({
    onSelectionChange: e
}) {
    let t = Q(),
        {
            selectedNodes: n,
            selectedEdges: r
        } = Z(ff, mf);
    return (0, q.useEffect)(() => {
        let i = {
            nodes: n,
            edges: r
        };
        e ?.(i), t.getState().onSelectionChangeHandlers.forEach(e => e(i))
    }, [n, r, e]), null
}
var gf = e => !!e.onSelectionChangeHandlers;

function _f({
    onSelectionChange: e
}) {
    let t = Z(gf);
    return e || t ? (0, J.jsx)(hf, {
        onSelectionChange: e
    }) : null
}
var vf = [0, 0],
    yf = {
        x: 0,
        y: 0,
        zoom: 1
    },
    bf = [...`nodes.edges.defaultNodes.defaultEdges.onConnect.onConnectStart.onConnectEnd.onClickConnectStart.onClickConnectEnd.nodesDraggable.autoPanOnNodeFocus.nodesConnectable.nodesFocusable.edgesFocusable.edgesReconnectable.elevateNodesOnSelect.elevateEdgesOnSelect.minZoom.maxZoom.nodeExtent.onNodesChange.onEdgesChange.elementsSelectable.connectionMode.snapGrid.snapToGrid.translateExtent.connectOnClick.defaultEdgeOptions.fitView.fitViewOptions.onNodesDelete.onEdgesDelete.onDelete.onNodeDrag.onNodeDragStart.onNodeDragStop.onSelectionDrag.onSelectionDragStart.onSelectionDragStop.onMoveStart.onMove.onMoveEnd.noPanClassName.nodeOrigin.autoPanOnConnect.autoPanOnNodeDrag.onError.connectionRadius.isValidConnection.selectNodesOnDrag.nodeDragThreshold.connectionDragThreshold.onBeforeDelete.debug.autoPanSpeed.ariaLabelConfig.zIndexMode`.split(`.`), `rfId`],
    xf = e => ({
        setNodes: e.setNodes,
        setEdges: e.setEdges,
        setMinZoom: e.setMinZoom,
        setMaxZoom: e.setMaxZoom,
        setTranslateExtent: e.setTranslateExtent,
        setNodeExtent: e.setNodeExtent,
        reset: e.reset,
        setDefaultNodesAndEdges: e.setDefaultNodesAndEdges
    }),
    Sf = {
        translateExtent: nl,
        nodeOrigin: vf,
        minZoom: .5,
        maxZoom: 2,
        elementsSelectable: !0,
        noPanClassName: `nopan`,
        rfId: `1`
    };

function Cf(e) {
    let {
        setNodes: t,
        setEdges: n,
        setMinZoom: r,
        setMaxZoom: i,
        setTranslateExtent: a,
        setNodeExtent: o,
        reset: s,
        setDefaultNodesAndEdges: c
    } = Z(xf, X), l = Q();
    (0, q.useEffect)(() => (c(e.defaultNodes, e.defaultEdges), () => {
        u.current = Sf, s()
    }), []);
    let u = (0, q.useRef)(Sf);
    return (0, q.useEffect)(() => {
        for (let s of bf) {
            let c = e[s];
            c !== u.current[s] && e[s] !== void 0 && (s === `nodes` ? t(c) : s === `edges` ? n(c) : s === `minZoom` ? r(c) : s === `maxZoom` ? i(c) : s === `translateExtent` ? a(c) : s === `nodeExtent` ? o(c) : s === `ariaLabelConfig` ? l.setState({
                ariaLabelConfig: tu(c)
            }) : s === `fitView` ? l.setState({
                fitViewQueued: c
            }) : s === `fitViewOptions` ? l.setState({
                fitViewOptions: c
            }) : l.setState({
                [s]: c
            }))
        }
        u.current = e
    }, bf.map(t => e[t])), null
}

function wf() {
    return typeof window > `u` || !window.matchMedia ? null : window.matchMedia(`(prefers-color-scheme: dark)`)
}

function Tf(e) {
    let [t, n] = (0, q.useState)(e === `system` ? null : e);
    return (0, q.useEffect)(() => {
        if (e !== `system`) {
            n(e);
            return
        }
        let t = wf(),
            r = () => n(t ?.matches ? `dark` : `light`);
        return r(), t ?.addEventListener(`change`, r), () => {
            t ?.removeEventListener(`change`, r)
        }
    }, [e]), t === null ? wf() ?.matches ? `dark` : `light` : t
}
var Ef = typeof document < `u` ? document : null;

function Df(e = null, t = {
    target: Ef,
    actInsideInputWithModifier: !0
}) {
    let [n, r] = (0, q.useState)(!1), i = (0, q.useRef)(!1), a = (0, q.useRef)(new Set([])), [o, s] = (0, q.useMemo)(() => {
        if (e !== null) {
            let t = (Array.isArray(e) ? e : [e]).filter(e => typeof e == `string`).map(e => e.replace(`+`, `
`).replace(`

`, `
+`).split(`
`));
            return [t, t.reduce((e, t) => e.concat(...t), [])]
        }
        return [
            [],
            []
        ]
    }, [e]);
    return (0, q.useEffect)(() => {
        let n = t ?.target ?? Ef,
            c = t ?.actInsideInputWithModifier ?? !0;
        if (e !== null) {
            let e = e => {
                    if (i.current = e.ctrlKey || e.metaKey || e.shiftKey || e.altKey, (!i.current || i.current && !c) && ou(e)) return !1;
                    let n = kf(e.code, s);
                    if (a.current.add(e[n]), Of(o, a.current, !1)) {
                        let n = e.composedPath ?.() ?.[0] || e.target,
                            a = n ?.nodeName === `BUTTON` || n ?.nodeName === `A`;
                        t.preventDefault !== !1 && (i.current || !a) && e.preventDefault(), r(!0)
                    }
                },
                l = e => {
                    let t = kf(e.code, s);
                    Of(o, a.current, !0) ? (r(!1), a.current.clear()) : a.current.delete(e[t]), e.key === `Meta` && a.current.clear(), i.current = !1
                },
                u = () => {
                    a.current.clear(), r(!1)
                };
            return n ?.addEventListener(`keydown`, e), n ?.addEventListener(`keyup`, l), window.addEventListener(`blur`, u), window.addEventListener(`contextmenu`, u), () => {
                n ?.removeEventListener(`keydown`, e), n ?.removeEventListener(`keyup`, l), window.removeEventListener(`blur`, u), window.removeEventListener(`contextmenu`, u)
            }
        }
    }, [e, r]), n
}

function Of(e, t, n) {
    return e.filter(e => n || e.length === t.size).some(e => e.every(e => t.has(e)))
}

function kf(e, t) {
    return t.includes(e) ? `code` : `key`
}
var Af = () => {
    let e = Q();
    return (0, q.useMemo)(() => ({
        zoomIn: async t => {
            let {
                panZoom: n
            } = e.getState();
            return n ? n.scaleBy(1.2, t) : !1
        },
        zoomOut: async t => {
            let {
                panZoom: n
            } = e.getState();
            return n ? n.scaleBy(1 / 1.2, t) : !1
        },
        zoomTo: async (t, n) => {
            let {
                panZoom: r
            } = e.getState();
            return r ? r.scaleTo(t, n) : !1
        },
        getZoom: () => e.getState().transform[2],
        setViewport: async (t, n) => {
            let {
                transform: [r, i, a],
                panZoom: o
            } = e.getState();
            return o ? (await o.setViewport({
                x: t.x ?? r,
                y: t.y ?? i,
                zoom: t.zoom ?? a
            }, n), !0) : !1
        },
        getViewport: () => {
            let [t, n, r] = e.getState().transform;
            return {
                x: t,
                y: n,
                zoom: r
            }
        },
        setCenter: async (t, n, r) => e.getState().setCenter(t, n, r),
        fitBounds: async (t, n) => {
            let {
                width: r,
                height: i,
                minZoom: a,
                maxZoom: o,
                panZoom: s
            } = e.getState(), c = ql(t, r, i, a, o, n ?.padding ?? .1);
            return s ? (await s.setViewport(c, {
                duration: n ?.duration,
                ease: n ?.ease,
                interpolate: n ?.interpolate
            }), !0) : !1
        },
        screenToFlowPosition: (t, n = {}) => {
            let {
                transform: r,
                snapGrid: i,
                snapToGrid: a,
                domNode: o
            } = e.getState();
            if (!o) return t;
            let {
                x: s,
                y: c
            } = o.getBoundingClientRect(), l = {
                x: t.x - s,
                y: t.y - c
            }, u = n.snapGrid ?? i;
            return Hl(l, r, n.snapToGrid ?? a, u)
        },
        flowToScreenPosition: t => {
            let {
                transform: n,
                domNode: r
            } = e.getState();
            if (!r) return t;
            let {
                x: i,
                y: a
            } = r.getBoundingClientRect(), o = Ul(t, n);
            return {
                x: o.x + i,
                y: o.y + a
            }
        }
    }), [])
};

function jf(e, t) {
    let n = [],
        r = new Map,
        i = [];
    for (let t of e)
        if (t.type === `add`) {
            i.push(t);
            continue
        } else if (t.type === `remove` || t.type === `replace`) r.set(t.id, [t]);
    else {
        let e = r.get(t.id);
        e ? e.push(t) : r.set(t.id, [t])
    }
    for (let e of t) {
        let t = r.get(e.id);
        if (!t) {
            n.push(e);
            continue
        }
        if (t[0].type === `remove`) continue;
        if (t[0].type === `replace`) {
            n.push({ ...t[0].item
            });
            continue
        }
        let i = { ...e
        };
        for (let e of t) Mf(e, i);
        n.push(i)
    }
    return i.length && i.forEach(e => {
        e.index === void 0 ? n.push({ ...e.item
        }) : n.splice(e.index, 0, { ...e.item
        })
    }), n
}

function Mf(e, t) {
    switch (e.type) {
        case `select`:
            t.selected = e.selected;
            break;
        case `position`:
            e.position !== void 0 && (t.position = e.position), e.dragging !== void 0 && (t.dragging = e.dragging);
            break;
        case `dimensions`:
            e.dimensions !== void 0 && (t.measured = { ...e.dimensions
            }, e.setAttributes && ((e.setAttributes === !0 || e.setAttributes === `width`) && (t.width = e.dimensions.width), (e.setAttributes === !0 || e.setAttributes === `height`) && (t.height = e.dimensions.height))), typeof e.resizing == `boolean` && (t.resizing = e.resizing);
            break
    }
}

function Nf(e, t) {
    return jf(e, t)
}

function Pf(e, t) {
    return jf(e, t)
}

function Ff(e, t) {
    return {
        id: e,
        type: `select`,
        selected: t
    }
}

function If(e, t = new Set, n = !1) {
    let r = [];
    for (let [i, a] of e) {
        let e = t.has(i);
        !(a.selected === void 0 && !e) && a.selected !== e && (n && (a.selected = e), r.push(Ff(a.id, e)))
    }
    return r
}

function Lf({
    items: e = [],
    lookup: t
}) {
    let n = [],
        r = new Map(e.map(e => [e.id, e]));
    for (let [r, i] of e.entries()) {
        let e = t.get(i.id),
            a = e ?.internals ?.userNode ?? e;
        a !== void 0 && a !== i && n.push({
            id: i.id,
            item: i,
            type: `replace`
        }), a === void 0 && n.push({
            item: i,
            type: `add`,
            index: r
        })
    }
    for (let [e] of t) r.get(e) === void 0 && n.push({
        id: e,
        type: `remove`
    });
    return n
}

function Rf(e) {
    return {
        id: e.id,
        type: `remove`
    }
}
var zf = Bl(`React Flow`, `https://reactflow.dev/`);

function Bf(e, t, n = {}) {
    return yu(e, t, { ...n,
        onError: n.onError ?? zf
    })
}
var Vf = e => ml(e),
    Hf = e => pl(e);

function Uf(e) {
    return (0, q.forwardRef)(e)
}
var Wf = typeof window < `u` ? q.useLayoutEffect : q.useEffect;

function Gf(e) {
    let [t, n] = (0, q.useState)(BigInt(0)), [r] = (0, q.useState)(() => Kf(() => n(e => e + BigInt(1))));
    return Wf(() => {
        let t = r.get();
        t.length && (e(t), r.reset())
    }, [t]), r
}

function Kf(e) {
    let t = [];
    return {
        get: () => t,
        reset: () => {
            t = []
        },
        push: n => {
            t.push(n), e()
        }
    }
}
var qf = (0, q.createContext)(null);

function Jf({
    children: e
}) {
    let t = Q(),
        n = Gf((0, q.useCallback)(e => {
            let {
                nodes: n = [],
                setNodes: r,
                hasDefaultNodes: i,
                onNodesChange: a,
                nodeLookup: o,
                fitViewQueued: s,
                onNodesChangeMiddlewareMap: c
            } = t.getState(), l = n;
            for (let t of e) l = typeof t == `function` ? t(l) : t;
            let u = Lf({
                items: l,
                lookup: o
            });
            for (let e of c.values()) u = e(u);
            i && r(l), u.length > 0 ? a ?.(u) : s && window.requestAnimationFrame(() => {
                let {
                    fitViewQueued: e,
                    nodes: n,
                    setNodes: r
                } = t.getState();
                e && r(n)
            })
        }, [])),
        r = Gf((0, q.useCallback)(e => {
            let {
                edges: n = [],
                setEdges: r,
                hasDefaultEdges: i,
                onEdgesChange: a,
                edgeLookup: o
            } = t.getState(), s = n;
            for (let t of e) s = typeof t == `function` ? t(s) : t;
            i ? r(s) : a && a(Lf({
                items: s,
                lookup: o
            }))
        }, [])),
        i = (0, q.useMemo)(() => ({
            nodeQueue: n,
            edgeQueue: r
        }), []);
    return (0, J.jsx)(qf.Provider, {
        value: i,
        children: e
    })
}

function Yf() {
    let e = (0, q.useContext)(qf);
    if (!e) throw Error(`useBatchContext must be used within a BatchProvider`);
    return e
}
var Xf = e => !!e.panZoom;

function Zf() {
    let e = Af(),
        t = Q(),
        n = Yf(),
        r = Z(Xf),
        i = (0, q.useMemo)(() => {
            let e = e => t.getState().nodeLookup.get(e),
                r = e => {
                    n.nodeQueue.push(e)
                },
                i = e => {
                    n.edgeQueue.push(e)
                },
                a = e => {
                    let {
                        nodeLookup: n,
                        nodeOrigin: r
                    } = t.getState(), i = Vf(e) ? e : n.get(e.id), a = i.parentId ? Ql(i.position, i.measured, i.parentId, n, r) : i.position;
                    return Nl({ ...i,
                        position: a,
                        width: i.measured ?.width ?? i.width,
                        height: i.measured ?.height ?? i.height
                    })
                },
                o = (e, t, n = {
                    replace: !1
                }) => {
                    r(r => r.map(r => {
                        if (r.id === e) {
                            let e = typeof t == `function` ? t(r) : t;
                            return n.replace && Vf(e) ? e : { ...r,
                                ...e
                            }
                        }
                        return r
                    }))
                },
                s = (e, t, n = {
                    replace: !1
                }) => {
                    i(r => r.map(r => {
                        if (r.id === e) {
                            let e = typeof t == `function` ? t(r) : t;
                            return n.replace && Hf(e) ? e : { ...r,
                                ...e
                            }
                        }
                        return r
                    }))
                };
            return {
                getNodes: () => t.getState().nodes.map(e => ({ ...e
                })),
                getNode: t => e(t) ?.internals.userNode,
                getInternalNode: e,
                getEdges: () => {
                    let {
                        edges: e = []
                    } = t.getState();
                    return e.map(e => ({ ...e
                    }))
                },
                getEdge: e => t.getState().edgeLookup.get(e),
                setNodes: r,
                setEdges: i,
                addNodes: e => {
                    let t = Array.isArray(e) ? e : [e];
                    n.nodeQueue.push(e => [...e, ...t])
                },
                addEdges: e => {
                    let t = Array.isArray(e) ? e : [e];
                    n.edgeQueue.push(e => [...e, ...t])
                },
                toObject: () => {
                    let {
                        nodes: e = [],
                        edges: n = [],
                        transform: r
                    } = t.getState(), [i, a, o] = r;
                    return {
                        nodes: e.map(e => ({ ...e
                        })),
                        edges: n.map(e => ({ ...e
                        })),
                        viewport: {
                            x: i,
                            y: a,
                            zoom: o
                        }
                    }
                },
                deleteElements: async ({
                    nodes: e = [],
                    edges: n = []
                }) => {
                    let {
                        nodes: r,
                        edges: i,
                        onNodesDelete: a,
                        onEdgesDelete: o,
                        triggerNodeChanges: s,
                        triggerEdgeChanges: c,
                        onDelete: l,
                        onBeforeDelete: u
                    } = t.getState(), {
                        nodes: d,
                        edges: f
                    } = await wl({
                        nodesToRemove: e,
                        edgesToRemove: n,
                        nodes: r,
                        edges: i,
                        onBeforeDelete: u
                    }), p = f.length > 0, m = d.length > 0;
                    if (p) {
                        let e = f.map(Rf);
                        o ?.(f), c(e)
                    }
                    if (m) {
                        let e = d.map(Rf);
                        a ?.(d), s(e)
                    }
                    return (m || p) && l ?.({
                        nodes: d,
                        edges: f
                    }), {
                        deletedNodes: d,
                        deletedEdges: f
                    }
                },
                getIntersectingNodes: (e, n = !0, r) => {
                    let i = Rl(e),
                        o = i ? e : a(e),
                        s = r !== void 0;
                    return o ? (r || t.getState().nodes).filter(r => {
                        let a = t.getState().nodeLookup.get(r.id);
                        if (a && !i && (r.id === e.id || !a.internals.positionAbsolute)) return !1;
                        let c = Nl(s ? r : a),
                            l = Ll(c, o);
                        return n && l > 0 || l >= c.width * c.height || l >= o.width * o.height
                    }) : []
                },
                isNodeIntersecting: (e, t, n = !0) => {
                    let r = Rl(e) ? e : a(e);
                    if (!r) return !1;
                    let i = Ll(r, t);
                    return n && i > 0 || i >= t.width * t.height || i >= r.width * r.height
                },
                updateNode: o,
                updateNodeData: (e, t, n = {
                    replace: !1
                }) => {
                    o(e, e => {
                        let r = typeof t == `function` ? t(e) : t;
                        return n.replace ? { ...e,
                            data: r
                        } : { ...e,
                            data: { ...e.data,
                                ...r
                            }
                        }
                    }, n)
                },
                updateEdge: s,
                updateEdgeData: (e, t, n = {
                    replace: !1
                }) => {
                    s(e, e => {
                        let r = typeof t == `function` ? t(e) : t;
                        return n.replace ? { ...e,
                            data: r
                        } : { ...e,
                            data: { ...e.data,
                                ...r
                            }
                        }
                    }, n)
                },
                getNodesBounds: e => {
                    let {
                        nodeLookup: n,
                        nodeOrigin: r
                    } = t.getState();
                    return _l(e, {
                        nodeLookup: n,
                        nodeOrigin: r
                    })
                },
                getHandleConnections: ({
                    type: e,
                    id: n,
                    nodeId: r
                }) => Array.from(t.getState().connectionLookup.get(`${r}-${e}${n?`-${n}`:``}`) ?.values() ?? []),
                getNodeConnections: ({
                    type: e,
                    handleId: n,
                    nodeId: r
                }) => Array.from(t.getState().connectionLookup.get(`${r}${e?n?`-${e}-${n}`:`-${e}`:``}`) ?.values() ?? []),
                fitView: async e => {
                    let r = t.getState().fitViewResolver ?? eu();
                    return t.setState({
                        fitViewQueued: !0,
                        fitViewOptions: e,
                        fitViewResolver: r
                    }), n.nodeQueue.push(e => [...e]), r.promise
                }
            }
        }, []);
    return (0, q.useMemo)(() => ({ ...i,
        ...e,
        viewportInitialized: r
    }), [r])
}
var Qf = e => e.selected,
    $f = typeof window < `u` ? window : void 0;

function ep({
    deleteKeyCode: e,
    multiSelectionKeyCode: t
}) {
    let n = Q(),
        {
            deleteElements: r
        } = Zf(),
        i = Df(e, {
            actInsideInputWithModifier: !1
        }),
        a = Df(t, {
            target: $f
        });
    (0, q.useEffect)(() => {
        if (i) {
            let {
                edges: e,
                nodes: t
            } = n.getState();
            r({
                nodes: t.filter(Qf),
                edges: e.filter(Qf)
            }), n.setState({
                nodesSelectionActive: !1
            })
        }
    }, [i]), (0, q.useEffect)(() => {
        n.setState({
            multiSelectionActive: a
        })
    }, [a])
}

function tp(e) {
    let t = Q();
    (0, q.useEffect)(() => {
        let n = () => {
            if (!e.current || !(e.current.checkVisibility ?.() ?? !0)) return !1;
            let n = ru(e.current);
            (n.height === 0 || n.width === 0) && t.getState().onError ?.(`004`, tl.error004()), t.setState({
                width: n.width || 500,
                height: n.height || 500
            })
        };
        if (e.current) {
            n(), window.addEventListener(`resize`, n);
            let t = new ResizeObserver(() => n());
            return t.observe(e.current), () => {
                window.removeEventListener(`resize`, n), t && e.current && t.unobserve(e.current)
            }
        }
    }, [])
}
var np = {
        position: `absolute`,
        width: `100%`,
        height: `100%`,
        top: 0,
        left: 0
    },
    rp = e => ({
        userSelectionActive: e.userSelectionActive,
        lib: e.lib,
        connectionInProgress: e.connection.inProgress
    });

function ip({
    onPaneContextMenu: e,
    zoomOnScroll: t = !0,
    zoomOnPinch: n = !0,
    panOnScroll: r = !1,
    panOnScrollSpeed: i = .5,
    panOnScrollMode: a = ol.Free,
    zoomOnDoubleClick: o = !0,
    panOnDrag: s = !0,
    defaultViewport: c,
    translateExtent: l,
    minZoom: u,
    maxZoom: d,
    zoomActivationKeyCode: f,
    preventScrolling: p = !0,
    children: m,
    noWheelClassName: h,
    noPanClassName: g,
    onViewportChange: _,
    isControlledViewport: v,
    paneClickDistance: y,
    selectionOnDrag: b
}) {
    let x = Q(),
        S = (0, q.useRef)(null),
        {
            userSelectionActive: C,
            lib: w,
            connectionInProgress: T
        } = Z(rp, X),
        E = Df(f),
        D = (0, q.useRef)();
    tp(S);
    let O = (0, q.useCallback)(e => {
        _ ?.({
            x: e[0],
            y: e[1],
            zoom: e[2]
        }), v || x.setState({
            transform: e
        })
    }, [_, v]);
    return (0, q.useEffect)(() => {
        if (S.current) {
            D.current = Od({
                domNode: S.current,
                minZoom: u,
                maxZoom: d,
                translateExtent: l,
                viewport: c,
                onDraggingChange: e => x.setState(t => t.paneDragging === e ? t : {
                    paneDragging: e
                }),
                onPanZoomStart: (e, t) => {
                    let {
                        onViewportChangeStart: n,
                        onMoveStart: r
                    } = x.getState();
                    r ?.(e, t), n ?.(t)
                },
                onPanZoom: (e, t) => {
                    let {
                        onViewportChange: n,
                        onMove: r
                    } = x.getState();
                    r ?.(e, t), n ?.(t)
                },
                onPanZoomEnd: (e, t) => {
                    let {
                        onViewportChangeEnd: n,
                        onMoveEnd: r
                    } = x.getState();
                    r ?.(e, t), n ?.(t)
                }
            });
            let {
                x: e,
                y: t,
                zoom: n
            } = D.current.getViewport();
            return x.setState({
                panZoom: D.current,
                transform: [e, t, n],
                domNode: S.current.closest(`.react-flow`)
            }), () => {
                D.current ?.destroy()
            }
        }
    }, []), (0, q.useEffect)(() => {
        D.current ?.update({
            onPaneContextMenu: e,
            zoomOnScroll: t,
            zoomOnPinch: n,
            panOnScroll: r,
            panOnScrollSpeed: i,
            panOnScrollMode: a,
            zoomOnDoubleClick: o,
            panOnDrag: s,
            zoomActivationKeyPressed: E,
            preventScrolling: p,
            noPanClassName: g,
            userSelectionActive: C,
            noWheelClassName: h,
            lib: w,
            onTransformChange: O,
            connectionInProgress: T,
            selectionOnDrag: b,
            paneClickDistance: y
        })
    }, [e, t, n, r, i, a, o, s, E, p, g, C, h, w, O, T, b, y]), (0, J.jsx)(`div`, {
        className: `react-flow__renderer`,
        ref: S,
        style: np,
        children: m
    })
}
var ap = e => ({
    userSelectionActive: e.userSelectionActive,
    userSelectionRect: e.userSelectionRect
});

function op() {
    let {
        userSelectionActive: e,
        userSelectionRect: t
    } = Z(ap, X);
    return e && t ? (0, J.jsx)(`div`, {
        className: `react-flow__selection react-flow__container`,
        style: {
            width: t.width,
            height: t.height,
            transform: `translate(${t.x}px, ${t.y}px)`
        }
    }) : null
}
var sp = (e, t) => n => {
        n.target === t.current && e ?.(n)
    },
    cp = e => ({
        userSelectionActive: e.userSelectionActive,
        elementsSelectable: e.elementsSelectable,
        dragging: e.paneDragging,
        panBy: e.panBy,
        autoPanSpeed: e.autoPanSpeed
    });

function lp({
    isSelecting: e,
    selectionKeyPressed: t,
    selectionMode: n = sl.Full,
    panOnDrag: r,
    autoPanOnSelection: i,
    paneClickDistance: a,
    selectionOnDrag: o,
    onSelectionStart: s,
    onSelectionEnd: c,
    onPaneClick: l,
    onPaneContextMenu: u,
    onPaneScroll: d,
    onPaneMouseEnter: f,
    onPaneMouseMove: p,
    onPaneMouseLeave: m,
    children: h
}) {
    let g = (0, q.useRef)(0),
        _ = Q(),
        {
            userSelectionActive: v,
            elementsSelectable: y,
            dragging: b,
            panBy: x,
            autoPanSpeed: S
        } = Z(cp, X),
        C = y && (e || v),
        w = (0, q.useRef)(null),
        T = (0, q.useRef)(),
        E = (0, q.useRef)(new Set),
        D = (0, q.useRef)(new Set),
        O = (0, q.useRef)(!1),
        k = (0, q.useRef)(!1),
        A = (0, q.useRef)({
            x: 0,
            y: 0
        }),
        j = (0, q.useRef)(!1),
        M = e => {
            if (k.current || O.current || _.getState().connection.inProgress) {
                k.current = !1, O.current = !1;
                return
            }
            l ?.(e), _.getState().resetSelectedElements(), _.setState({
                nodesSelectionActive: !1
            })
        },
        N = e => {
            if (Array.isArray(r) && r ?.includes(2)) {
                e.preventDefault();
                return
            }
            u ?.(e)
        },
        P = d ? e => d(e) : void 0,
        F = e => {
            k.current &&= (e.stopPropagation(), !1)
        },
        I = n => {
            let {
                domNode: r,
                transform: i
            } = _.getState();
            if (T.current = r ?.getBoundingClientRect(), !T.current) return;
            let a = n.target === w.current;
            if (!a && n.target.closest(`.nokey`) || !e || !(o && a || t) || n.button !== 0 || !n.isPrimary) return;
            n.target ?.setPointerCapture ?.(n.pointerId), k.current = !1;
            let {
                x: s,
                y: c
            } = cu(n.nativeEvent, T.current), l = Hl({
                x: s,
                y: c
            }, i);
            _.setState({
                userSelectionRect: {
                    width: 0,
                    height: 0,
                    startX: l.x,
                    startY: l.y,
                    x: s,
                    y: c
                }
            }), a || (n.stopPropagation(), n.preventDefault())
        };

    function L(e, t) {
        let {
            userSelectionRect: r
        } = _.getState();
        if (!r) return;
        let {
            transform: i,
            nodeLookup: a,
            edgeLookup: o,
            connectionLookup: s,
            triggerNodeChanges: c,
            triggerEdgeChanges: l,
            defaultEdgeOptions: u
        } = _.getState(), d = {
            x: r.startX,
            y: r.startY
        }, {
            x: f,
            y: p
        } = Ul(d, i), m = {
            startX: d.x,
            startY: d.y,
            x: e < f ? e : f,
            y: t < p ? t : p,
            width: Math.abs(e - f),
            height: Math.abs(t - p)
        }, h = E.current, g = D.current;
        E.current = new Set(yl(a, m, i, n === sl.Partial, !0).map(e => e.id)), D.current = new Set;
        let v = u ?.selectable ?? !0;
        for (let e of E.current) {
            let t = s.get(e);
            if (t)
                for (let {
                        edgeId: e
                    } of t.values()) {
                    let t = o.get(e);
                    t && (t.selectable ?? v) && D.current.add(e)
                }
        }
        $l(h, E.current) || c(If(a, E.current, !0)), $l(g, D.current) || l(If(o, D.current)), _.setState({
            userSelectionRect: m,
            userSelectionActive: !0,
            nodesSelectionActive: !1
        })
    }

    function R() {
        if (!i || !T.current) return;
        let [e, t] = kl(A.current, T.current, S);
        x({
            x: e,
            y: t
        }).then(e => {
            if (!k.current || !e) {
                g.current = requestAnimationFrame(R);
                return
            }
            let {
                x: t,
                y: n
            } = A.current;
            L(t, n), g.current = requestAnimationFrame(R)
        })
    }
    let z = () => {
        cancelAnimationFrame(g.current), g.current = 0, j.current = !1
    };
    return (0, q.useEffect)(() => () => z(), []), (0, J.jsxs)(`div`, {
        className: gr([`react-flow__pane`, {
            draggable: r === !0 || Array.isArray(r) && r.includes(0),
            dragging: b,
            selection: e
        }]),
        onClick: C ? void 0 : sp(M, w),
        onContextMenu: sp(N, w),
        onWheel: sp(P, w),
        onPointerEnter: C ? void 0 : f,
        onPointerMove: C ? e => {
            let {
                userSelectionRect: n,
                transform: r,
                resetSelectedElements: i
            } = _.getState();
            if (!T.current || !n) return;
            let {
                x: o,
                y: c
            } = cu(e.nativeEvent, T.current);
            A.current = {
                x: o,
                y: c
            };
            let l = Ul({
                x: n.startX,
                y: n.startY
            }, r);
            if (!k.current) {
                let n = t ? 0 : a;
                if (Math.hypot(o - l.x, c - l.y) <= n) return;
                i(), s ?.(e)
            }
            k.current = !0, j.current ||= (R(), !0), L(o, c)
        } : p,
        onPointerUp: e => {
            if (!C) {
                e.target === w.current && _.getState().connection.inProgress && (O.current = !0);
                return
            }
            e.button === 0 && (e.target ?.releasePointerCapture ?.(e.pointerId), !v && e.target === w.current && _.getState().userSelectionRect && M ?.(e), _.setState({
                userSelectionActive: !1,
                userSelectionRect: null
            }), k.current && (c ?.(e), _.setState({
                nodesSelectionActive: E.current.size > 0
            })), z())
        },
        onPointerCancel: C ? e => {
            e.target ?.releasePointerCapture ?.(e.pointerId), z()
        } : void 0,
        onPointerDownCapture: C ? I : void 0,
        onClickCapture: C ? F : void 0,
        onPointerLeave: m,
        ref: w,
        style: np,
        children: [h, (0, J.jsx)(op, {})]
    })
}

function up({
    id: e,
    store: t,
    unselect: n = !1,
    nodeRef: r
}) {
    let {
        addSelectedNodes: i,
        unselectNodesAndEdges: a,
        multiSelectionActive: o,
        nodeLookup: s,
        onError: c
    } = t.getState(), l = s.get(e);
    if (!l) {
        c ?.(`012`, tl.error012(e));
        return
    }
    t.setState({
        nodesSelectionActive: !1
    }), l.selected ? (n || l.selected && o) && (a({
        nodes: [l],
        edges: []
    }), requestAnimationFrame(() => r ?.current ?.blur())) : i([e])
}

function dp({
    nodeRef: e,
    disabled: t = !1,
    noDragClassName: n,
    handleSelector: r,
    nodeId: i,
    isSelectable: a,
    nodeClickDistance: o
}) {
    let s = Q(),
        [c, l] = (0, q.useState)(!1),
        u = (0, q.useRef)();
    return (0, q.useEffect)(() => {
        u.current = rd({
            getStoreItems: () => s.getState(),
            onNodeMouseDown: t => {
                up({
                    id: t,
                    store: s,
                    nodeRef: e
                })
            },
            onDragStart: () => {
                l(!0)
            },
            onDragStop: () => {
                l(!1)
            }
        })
    }, []), (0, q.useEffect)(() => {
        if (!(t || !e.current || !u.current)) return u.current.update({
            noDragClassName: n,
            handleSelector: r,
            domNode: e.current,
            isSelectable: a,
            nodeId: i,
            nodeClickDistance: o
        }), () => {
            u.current ?.destroy()
        }
    }, [n, r, t, a, e, i, o]), c
}
var fp = e => t => t.selected && (t.draggable || e && t.draggable === void 0);

function pp() {
    let e = Q();
    return (0, q.useCallback)(t => {
        let {
            nodeExtent: n,
            snapToGrid: r,
            snapGrid: i,
            nodesDraggable: a,
            onError: o,
            updateNodePositions: s,
            nodeLookup: c,
            nodeOrigin: l
        } = e.getState(), u = new Map, d = fp(a), f = r ? i[0] : 5, p = r ? i[1] : 5, m = t.direction.x * f * t.factor, h = t.direction.y * p * t.factor;
        for (let [, e] of c) {
            if (!d(e)) continue;
            let t = {
                x: e.internals.positionAbsolute.x + m,
                y: e.internals.positionAbsolute.y + h
            };
            r && (t = Vl(t, i));
            let {
                position: a,
                positionAbsolute: s
            } = Cl({
                nodeId: e.id,
                nextPosition: t,
                nodeLookup: c,
                nodeExtent: n,
                nodeOrigin: l,
                onError: o
            });
            e.position = a, e.internals.positionAbsolute = s, u.set(e.id, e)
        }
        s(u)
    }, [])
}
var mp = (0, q.createContext)(null),
    hp = mp.Provider;
mp.Consumer;
var gp = () => (0, q.useContext)(mp),
    _p = e => ({
        connectOnClick: e.connectOnClick,
        noPanClassName: e.noPanClassName,
        rfId: e.rfId
    }),
    vp = (0, q.createContext)(null);

function yp({
    children: e
}) {
    let t = Z(_p, X);
    return (0, J.jsx)(vp.Provider, {
        value: t,
        children: e
    })
}

function bp() {
    let e = (0, q.useContext)(vp);
    if (!e) throw Error(`useHandleConfig must be used within a HandleConfigProvider`);
    return e
}
var xp = {
        connectingFrom: !1,
        connectingTo: !1,
        clickConnecting: !1,
        isPossibleEndHandle: !0,
        connectionInProcess: !1,
        clickConnectionInProcess: !1,
        valid: !1
    },
    Sp = (e, t, n) => r => {
        let {
            connectionClickStartHandle: i,
            connectionMode: a,
            connection: o
        } = r, {
            fromHandle: s,
            toHandle: c,
            isValid: l
        } = o;
        if (!s && !i) return xp;
        let u = c ?.nodeId === e && c ?.id === t && c ?.type === n;
        return {
            connectingFrom: s ?.nodeId === e && s ?.id === t && s ?.type === n,
            connectingTo: u,
            clickConnecting: i ?.nodeId === e && i ?.id === t && i ?.type === n,
            isPossibleEndHandle: a === al.Strict ? s ?.type !== n : e !== s ?.nodeId || t !== s ?.id,
            connectionInProcess: !!s,
            clickConnectionInProcess: !!i,
            valid: u && l
        }
    };

function Cp({
    type: e = `source`,
    position: t = Y.Top,
    isValidConnection: n,
    isConnectable: r = !0,
    isConnectableStart: i = !0,
    isConnectableEnd: a = !0,
    id: o,
    onConnect: s,
    children: c,
    className: l,
    onMouseDown: u,
    onTouchStart: d,
    ...f
}, p) {
    let m = o || null,
        h = e === `target`,
        g = Q(),
        _ = gp(),
        {
            connectOnClick: v,
            noPanClassName: y,
            rfId: b
        } = bp(),
        {
            connectingFrom: x,
            connectingTo: S,
            clickConnecting: C,
            isPossibleEndHandle: w,
            connectionInProcess: T,
            clickConnectionInProcess: E,
            valid: D
        } = Z(Sp(_, m, e), X);
    _ || g.getState().onError ?.(`010`, tl.error010());
    let O = e => {
            let {
                defaultEdgeOptions: t,
                onConnect: n,
                hasDefaultEdges: r
            } = g.getState(), i = { ...t,
                ...e
            };
            if (r) {
                let {
                    edges: e,
                    setEdges: t,
                    onError: n
                } = g.getState();
                t(Bf(i, e, {
                    onError: n
                }))
            }
            n ?.(i), s ?.(i)
        },
        k = e => {
            if (!_) return;
            let t = su(e.nativeEvent);
            if (i && (t && e.button === 0 || !t)) {
                let t = g.getState();
                pd.onPointerDown(e.nativeEvent, {
                    handleDomNode: e.currentTarget,
                    autoPanOnConnect: t.autoPanOnConnect,
                    connectionMode: t.connectionMode,
                    connectionRadius: t.connectionRadius,
                    domNode: t.domNode,
                    nodeLookup: t.nodeLookup,
                    lib: t.lib,
                    isTarget: h,
                    handleId: m,
                    nodeId: _,
                    flowId: t.rfId,
                    panBy: t.panBy,
                    cancelConnection: t.cancelConnection,
                    onConnectStart: t.onConnectStart,
                    onConnectEnd: (...e) => g.getState().onConnectEnd ?.(...e),
                    updateConnection: t.updateConnection,
                    onConnect: O,
                    isValidConnection: n || ((...e) => g.getState().isValidConnection ?.(...e) ?? !0),
                    getTransform: () => g.getState().transform,
                    getFromHandle: () => g.getState().connection.fromHandle,
                    autoPanSpeed: t.autoPanSpeed,
                    dragThreshold: t.connectionDragThreshold
                })
            }
            t ? u ?.(e) : d ?.(e)
        };
    return (0, J.jsx)(`div`, {
        "data-handleid": m,
        "data-nodeid": _,
        "data-handlepos": t,
        "data-id": `${b}-${_}-${m}-${e}`,
        className: gr([`react-flow__handle`, `react-flow__handle-${t}`, `nodrag`, y, l, {
            source: !h,
            target: h,
            connectable: r,
            connectablestart: i,
            connectableend: a,
            clickconnecting: C,
            connectingfrom: x,
            connectingto: S,
            valid: D,
            connectionindicator: r && (!T || w) && (T || E ? a : i)
        }]),
        onMouseDown: k,
        onTouchStart: k,
        onClick: v ? t => {
            let {
                onClickConnectStart: r,
                onClickConnectEnd: a,
                connectionClickStartHandle: o,
                connectionMode: s,
                isValidConnection: c,
                lib: l,
                rfId: u,
                nodeLookup: d,
                connection: f
            } = g.getState();
            if (!_ || !o && !i) return;
            if (!o) {
                r ?.(t.nativeEvent, {
                    nodeId: _,
                    handleId: m,
                    handleType: e
                }), g.setState({
                    connectionClickStartHandle: {
                        nodeId: _,
                        type: e,
                        id: m
                    }
                });
                return
            }
            let p = iu(t.target),
                h = n || c,
                {
                    connection: v,
                    isValid: y
                } = pd.isValid(t.nativeEvent, {
                    handle: {
                        nodeId: _,
                        id: m,
                        type: e
                    },
                    connectionMode: s,
                    fromNodeId: o.nodeId,
                    fromHandleId: o.id || null,
                    fromType: o.type,
                    isValidConnection: h,
                    flowId: u,
                    doc: p,
                    lib: l,
                    nodeLookup: d
                });
            y && v && O(v);
            let b = structuredClone(f);
            delete b.inProgress, b.toPosition = b.toHandle ? b.toHandle.position : null, a ?.(t, b), g.setState({
                connectionClickStartHandle: null
            })
        } : void 0,
        ref: p,
        ...f,
        children: c
    })
}
var wp = (0, q.memo)(Uf(Cp));

function Tp({
    data: e,
    isConnectable: t,
    sourcePosition: n = Y.Bottom
}) {
    return (0, J.jsxs)(J.Fragment, {
        children: [e ?.label, (0, J.jsx)(wp, {
            type: `source`,
            position: n,
            isConnectable: t
        })]
    })
}

function Ep({
    data: e,
    isConnectable: t,
    targetPosition: n = Y.Top,
    sourcePosition: r = Y.Bottom
}) {
    return (0, J.jsxs)(J.Fragment, {
        children: [(0, J.jsx)(wp, {
            type: `target`,
            position: n,
            isConnectable: t
        }), e ?.label, (0, J.jsx)(wp, {
            type: `source`,
            position: r,
            isConnectable: t
        })]
    })
}

function Dp() {
    return null
}

function Op({
    data: e,
    isConnectable: t,
    targetPosition: n = Y.Top
}) {
    return (0, J.jsxs)(J.Fragment, {
        children: [(0, J.jsx)(wp, {
            type: `target`,
            position: n,
            isConnectable: t
        }), e ?.label]
    })
}
var kp = {
        ArrowUp: {
            x: 0,
            y: -1
        },
        ArrowDown: {
            x: 0,
            y: 1
        },
        ArrowLeft: {
            x: -1,
            y: 0
        },
        ArrowRight: {
            x: 1,
            y: 0
        }
    },
    Ap = {
        input: Tp,
        default: Ep,
        output: Op,
        group: Dp
    };

function jp(e) {
    return e.internals.handleBounds === void 0 ? {
        width: e.width ?? e.initialWidth ?? e.style ?.width,
        height: e.height ?? e.initialHeight ?? e.style ?.height
    } : {
        width: e.width ?? e.style ?.width,
        height: e.height ?? e.style ?.height
    }
}
var Mp = e => {
    let {
        width: t,
        height: n,
        x: r,
        y: i
    } = vl(e.nodeLookup, {
        filter: e => !!e.selected
    });
    return {
        width: zl(t) ? t : null,
        height: zl(n) ? n : null,
        userSelectionActive: e.userSelectionActive,
        transformString: `translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${r}px,${i}px)`
    }
};

function Np({
    onSelectionContextMenu: e,
    noPanClassName: t,
    disableKeyboardA11y: n
}) {
    let r = Q(),
        {
            width: i,
            height: a,
            transformString: o,
            userSelectionActive: s
        } = Z(Mp, X),
        c = pp(),
        l = (0, q.useRef)(null);
    (0, q.useEffect)(() => {
        n || l.current ?.focus({
            preventScroll: !0
        })
    }, [n]);
    let u = !s && i !== null && a !== null;
    if (dp({
            nodeRef: l,
            disabled: !u
        }), !u) return null;
    let d = e ? t => {
        e(t, r.getState().nodes.filter(e => e.selected))
    } : void 0;
    return (0, J.jsx)(`div`, {
        className: gr([`react-flow__nodesselection`, `react-flow__container`, t]),
        style: {
            transform: o
        },
        children: (0, J.jsx)(`div`, {
            ref: l,
            className: `react-flow__nodesselection-rect`,
            onContextMenu: d,
            tabIndex: n ? void 0 : -1,
            onKeyDown: n ? void 0 : e => {
                Object.prototype.hasOwnProperty.call(kp, e.key) && (e.preventDefault(), c({
                    direction: kp[e.key],
                    factor: e.shiftKey ? 4 : 1
                }))
            },
            style: {
                width: i,
                height: a
            }
        })
    })
}
var Pp = typeof window < `u` ? window : void 0,
    Fp = e => ({
        nodesSelectionActive: e.nodesSelectionActive,
        userSelectionActive: e.userSelectionActive
    });

function Ip({
    children: e,
    onPaneClick: t,
    onPaneMouseEnter: n,
    onPaneMouseMove: r,
    onPaneMouseLeave: i,
    onPaneContextMenu: a,
    onPaneScroll: o,
    paneClickDistance: s,
    deleteKeyCode: c,
    selectionKeyCode: l,
    selectionOnDrag: u,
    selectionMode: d,
    onSelectionStart: f,
    onSelectionEnd: p,
    multiSelectionKeyCode: m,
    panActivationKeyCode: h,
    zoomActivationKeyCode: g,
    elementsSelectable: _,
    zoomOnScroll: v,
    zoomOnPinch: y,
    panOnScroll: b,
    panOnScrollSpeed: x,
    panOnScrollMode: S,
    zoomOnDoubleClick: C,
    panOnDrag: w,
    autoPanOnSelection: T,
    defaultViewport: E,
    translateExtent: D,
    minZoom: O,
    maxZoom: k,
    preventScrolling: A,
    onSelectionContextMenu: j,
    noWheelClassName: M,
    noPanClassName: N,
    disableKeyboardA11y: P,
    onViewportChange: F,
    isControlledViewport: I
}) {
    let {
        nodesSelectionActive: L,
        userSelectionActive: R
    } = Z(Fp, X), z = Df(l, {
        target: Pp
    }), B = Df(h, {
        target: Pp
    }), V = B || w, H = B || b, U = u && V !== !0, ee = z || R || U;
    return ep({
        deleteKeyCode: c,
        multiSelectionKeyCode: m
    }), (0, J.jsx)(ip, {
        onPaneContextMenu: a,
        elementsSelectable: _,
        zoomOnScroll: v,
        zoomOnPinch: y,
        panOnScroll: H,
        panOnScrollSpeed: x,
        panOnScrollMode: S,
        zoomOnDoubleClick: C,
        panOnDrag: !z && V,
        defaultViewport: E,
        translateExtent: D,
        minZoom: O,
        maxZoom: k,
        zoomActivationKeyCode: g,
        preventScrolling: A,
        noWheelClassName: M,
        noPanClassName: N,
        onViewportChange: F,
        isControlledViewport: I,
        paneClickDistance: s,
        selectionOnDrag: U,
        children: (0, J.jsxs)(lp, {
            onSelectionStart: f,
            onSelectionEnd: p,
            onPaneClick: t,
            onPaneMouseEnter: n,
            onPaneMouseMove: r,
            onPaneMouseLeave: i,
            onPaneContextMenu: a,
            onPaneScroll: o,
            panOnDrag: V,
            autoPanOnSelection: T,
            isSelecting: !!ee,
            selectionMode: d,
            selectionKeyPressed: z,
            paneClickDistance: s,
            selectionOnDrag: U,
            children: [e, L && (0, J.jsx)(Np, {
                onSelectionContextMenu: j,
                noPanClassName: N,
                disableKeyboardA11y: P
            })]
        })
    })
}
Ip.displayName = `FlowRenderer`;
var Lp = (0, q.memo)(Ip),
    Rp = e => t => e ? yl(t.nodeLookup, {
        x: 0,
        y: 0,
        width: t.width,
        height: t.height
    }, t.transform, !0).map(e => e.id) : Array.from(t.nodeLookup.keys());

function zp(e) {
    return Z((0, q.useCallback)(Rp(e), [e]), X)
}
var Bp = e => e.updateNodeInternals;

function Vp() {
    let e = Z(Bp),
        [t] = (0, q.useState)(() => typeof ResizeObserver > `u` ? null : new ResizeObserver(t => {
            let n = new Map;
            t.forEach(e => {
                let t = e.target.getAttribute(`data-id`);
                n.set(t, {
                    id: t,
                    nodeElement: e.target,
                    force: !0
                })
            }), e(n)
        }));
    return (0, q.useEffect)(() => () => {
        t ?.disconnect()
    }, [t]), t
}

function Hp({
    node: e,
    nodeType: t,
    hasDimensions: n,
    resizeObserver: r
}) {
    let i = Q(),
        a = (0, q.useRef)(null),
        o = (0, q.useRef)(null),
        s = (0, q.useRef)(e.sourcePosition),
        c = (0, q.useRef)(e.targetPosition),
        l = (0, q.useRef)(t),
        u = n && !!e.internals.handleBounds;
    return (0, q.useEffect)(() => {
        a.current && !e.hidden && (!u || o.current !== a.current) && (o.current && r ?.unobserve(o.current), r ?.observe(a.current), o.current = a.current)
    }, [u, e.hidden]), (0, q.useEffect)(() => () => {
        o.current &&= (r ?.unobserve(o.current), null)
    }, []), (0, q.useEffect)(() => {
        if (a.current) {
            let n = l.current !== t,
                r = s.current !== e.sourcePosition,
                o = c.current !== e.targetPosition;
            (n || r || o) && (l.current = t, s.current = e.sourcePosition, c.current = e.targetPosition, i.getState().updateNodeInternals(new Map([
                [e.id, {
                    id: e.id,
                    nodeElement: a.current,
                    force: !0
                }]
            ])))
        }
    }, [e.id, t, e.sourcePosition, e.targetPosition]), a
}

function Up({
    id: e,
    onClick: t,
    onMouseEnter: n,
    onMouseMove: r,
    onMouseLeave: i,
    onContextMenu: a,
    onDoubleClick: o,
    nodesDraggable: s,
    elementsSelectable: c,
    nodesConnectable: l,
    nodesFocusable: u,
    resizeObserver: d,
    noDragClassName: f,
    noPanClassName: p,
    disableKeyboardA11y: m,
    rfId: h,
    nodeTypes: g,
    nodeClickDistance: _,
    onError: v
}) {
    let {
        node: y,
        internals: b,
        isParent: x
    } = Z(t => {
        let n = t.nodeLookup.get(e),
            r = t.parentLookup.has(e);
        return {
            node: n,
            internals: n.internals,
            isParent: r
        }
    }, X), S = y.type || `default`, C = g ?.[S] || Ap[S];
    C === void 0 && (v ?.(`003`, tl.error003(S)), S = `default`, C = g ?.default || Ap.default);
    let w = !!(y.draggable || s && y.draggable === void 0),
        T = !!(y.selectable || c && y.selectable === void 0),
        E = !!(y.connectable || l && y.connectable === void 0),
        D = !!(y.focusable || u && y.focusable === void 0),
        O = Q(),
        k = Zl(y),
        A = Hp({
            node: y,
            nodeType: S,
            hasDimensions: k,
            resizeObserver: d
        }),
        j = dp({
            nodeRef: A,
            disabled: y.hidden || !w,
            noDragClassName: f,
            handleSelector: y.dragHandle,
            nodeId: e,
            isSelectable: T,
            nodeClickDistance: _
        }),
        M = pp();
    if (y.hidden) return null;
    let N = Xl(y),
        P = jp(y),
        F = T || w || t || n || r || i,
        I = n ? e => n(e, { ...b.userNode
        }) : void 0,
        L = r ? e => r(e, { ...b.userNode
        }) : void 0,
        R = i ? e => i(e, { ...b.userNode
        }) : void 0,
        z = a ? e => a(e, { ...b.userNode
        }) : void 0,
        B = o ? e => o(e, { ...b.userNode
        }) : void 0,
        V = n => {
            let {
                selectNodesOnDrag: r,
                nodeDragThreshold: i
            } = O.getState();
            T && (!r || !w || i > 0) && up({
                id: e,
                store: O,
                nodeRef: A
            }), t && t(n, { ...b.userNode
            })
        },
        H = t => {
            if (!(ou(t.nativeEvent) || m)) {
                if (rl.includes(t.key) && T) up({
                    id: e,
                    store: O,
                    unselect: t.key === `Escape`,
                    nodeRef: A
                });
                else if (w && y.selected && Object.prototype.hasOwnProperty.call(kp, t.key)) {
                    t.preventDefault();
                    let {
                        ariaLabelConfig: e
                    } = O.getState();
                    O.setState({
                        ariaLiveMessage: e[`node.a11yDescription.ariaLiveMessage`]({
                            direction: t.key.replace(`Arrow`, ``).toLowerCase(),
                            x: ~~b.positionAbsolute.x,
                            y: ~~b.positionAbsolute.y
                        })
                    }), M({
                        direction: kp[t.key],
                        factor: t.shiftKey ? 4 : 1
                    })
                }
            }
        },
        U = () => {
            if (m || !A.current ?.matches(`:focus-visible`)) return;
            let {
                transform: t,
                width: n,
                height: r,
                autoPanOnNodeFocus: i,
                setCenter: a
            } = O.getState();
            i && (yl(new Map([
                [e, y]
            ]), {
                x: 0,
                y: 0,
                width: n,
                height: r
            }, t, !0).length > 0 || a(y.position.x + N.width / 2, y.position.y + N.height / 2, {
                zoom: t[2]
            }))
        };
    return (0, J.jsx)(`div`, {
        className: gr([`react-flow__node`, `react-flow__node-${S}`, {
            [p]: w
        }, y.className, {
            selected: y.selected,
            selectable: T,
            parent: x,
            draggable: w,
            dragging: j
        }]),
        ref: A,
        style: {
            zIndex: b.z,
            transform: `translate(${b.positionAbsolute.x}px,${b.positionAbsolute.y}px)`,
            pointerEvents: F ? `all` : `none`,
            visibility: k ? `visible` : `hidden`,
            ...y.style,
            ...P
        },
        "data-id": e,
        "data-testid": `rf__node-${e}`,
        onMouseEnter: I,
        onMouseMove: L,
        onMouseLeave: R,
        onContextMenu: z,
        onClick: V,
        onDoubleClick: B,
        onKeyDown: D ? H : void 0,
        tabIndex: D ? 0 : void 0,
        onFocus: D ? U : void 0,
        role: y.ariaRole ?? (D ? `group` : void 0),
        "aria-roledescription": `node`,
        "aria-describedby": m ? void 0 : `${tf}-${h}`,
        "aria-label": y.ariaLabel,
        ...y.domAttributes,
        children: (0, J.jsx)(hp, {
            value: e,
            children: (0, J.jsx)(C, {
                id: e,
                data: y.data,
                type: S,
                positionAbsoluteX: b.positionAbsolute.x,
                positionAbsoluteY: b.positionAbsolute.y,
                selected: y.selected ?? !1,
                selectable: T,
                draggable: w,
                deletable: y.deletable ?? !0,
                isConnectable: E,
                sourcePosition: y.sourcePosition,
                targetPosition: y.targetPosition,
                dragging: j,
                dragHandle: y.dragHandle,
                zIndex: b.z,
                parentId: y.parentId,
                ...N
            })
        })
    })
}
var Wp = (0, q.memo)(Up),
    Gp = e => ({
        nodesDraggable: e.nodesDraggable,
        nodesConnectable: e.nodesConnectable,
        nodesFocusable: e.nodesFocusable,
        elementsSelectable: e.elementsSelectable,
        onError: e.onError
    });

function Kp(e) {
    let {
        nodesDraggable: t,
        nodesConnectable: n,
        nodesFocusable: r,
        elementsSelectable: i,
        onError: a
    } = Z(Gp, X), o = zp(e.onlyRenderVisibleElements), s = Vp();
    return (0, J.jsx)(`div`, {
        className: `react-flow__nodes`,
        style: np,
        children: o.map(o => (0, J.jsx)(Wp, {
            id: o,
            nodeTypes: e.nodeTypes,
            nodeExtent: e.nodeExtent,
            onClick: e.onNodeClick,
            onMouseEnter: e.onNodeMouseEnter,
            onMouseMove: e.onNodeMouseMove,
            onMouseLeave: e.onNodeMouseLeave,
            onContextMenu: e.onNodeContextMenu,
            onDoubleClick: e.onNodeDoubleClick,
            noDragClassName: e.noDragClassName,
            noPanClassName: e.noPanClassName,
            rfId: e.rfId,
            disableKeyboardA11y: e.disableKeyboardA11y,
            resizeObserver: s,
            nodesDraggable: t,
            nodesConnectable: n,
            nodesFocusable: r,
            elementsSelectable: i,
            nodeClickDistance: e.nodeClickDistance,
            onError: a
        }, o))
    })
}
Kp.displayName = `NodeRenderer`;
var qp = (0, q.memo)(Kp);

function Jp(e) {
    return Z((0, q.useCallback)(t => {
        if (!e) return t.edges.map(e => e.id);
        let n = [];
        if (t.width && t.height)
            for (let e of t.edges) {
                let r = t.nodeLookup.get(e.source),
                    i = t.nodeLookup.get(e.target);
                r && i && gu({
                    sourceNode: r,
                    targetNode: i,
                    width: t.width,
                    height: t.height,
                    transform: t.transform
                }) && n.push(e.id)
            }
        return n
    }, [e]), X)
}
var Yp = ({
        color: e = `none`,
        strokeWidth: t = 1
    }) => (0, J.jsx)(`polyline`, {
        className: `arrow`,
        style: {
            strokeWidth: t,
            ...e && {
                stroke: e
            }
        },
        strokeLinecap: `round`,
        fill: `none`,
        strokeLinejoin: `round`,
        points: `-5,-4 0,0 -5,4`
    }),
    Xp = ({
        color: e = `none`,
        strokeWidth: t = 1
    }) => (0, J.jsx)(`polyline`, {
        className: `arrowclosed`,
        style: {
            strokeWidth: t,
            ...e && {
                stroke: e,
                fill: e
            }
        },
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
        points: `-5,-4 0,0 -5,4 -5,-4`
    }),
    Zp = {
        [ul.Arrow]: Yp,
        [ul.ArrowClosed]: Xp
    };

function Qp(e) {
    let t = Q();
    return (0, q.useMemo)(() => Object.prototype.hasOwnProperty.call(Zp, e) ? Zp[e] : (t.getState().onError ?.(`009`, tl.error009(e)), null), [e])
}
var $p = ({
        id: e,
        type: t,
        color: n,
        width: r = 12.5,
        height: i = 12.5,
        markerUnits: a = `strokeWidth`,
        strokeWidth: o,
        orient: s = `auto-start-reverse`
    }) => {
        let c = Qp(t);
        return c ? (0, J.jsx)(`marker`, {
            className: `react-flow__arrowhead`,
            id: e,
            markerWidth: `${r}`,
            markerHeight: `${i}`,
            viewBox: `-10 -10 20 20`,
            markerUnits: a,
            orient: s,
            refX: `0`,
            refY: `0`,
            children: (0, J.jsx)(c, {
                color: n,
                strokeWidth: o
            })
        }) : null
    },
    em = ({
        defaultColor: e,
        rfId: t
    }) => {
        let n = Z(e => e.edges),
            r = Z(e => e.defaultEdgeOptions),
            i = (0, q.useMemo)(() => Nu(n, {
                id: t,
                defaultColor: e,
                defaultMarkerStart: r ?.markerStart,
                defaultMarkerEnd: r ?.markerEnd
            }), [n, r, t, e]);
        return i.length ? (0, J.jsx)(`svg`, {
            className: `react-flow__marker`,
            "aria-hidden": `true`,
            children: (0, J.jsx)(`defs`, {
                children: i.map(e => (0, J.jsx)($p, {
                    id: e.id,
                    type: e.type,
                    color: e.color,
                    width: e.width,
                    height: e.height,
                    markerUnits: e.markerUnits,
                    strokeWidth: e.strokeWidth,
                    orient: e.orient
                }, e.id))
            })
        }) : null
    };
em.displayName = `MarkerDefinitions`;
var tm = (0, q.memo)(em);

function nm({
    x: e,
    y: t,
    label: n,
    labelStyle: r,
    labelShowBg: i = !0,
    labelBgStyle: a,
    labelBgPadding: o = [2, 4],
    labelBgBorderRadius: s = 2,
    children: c,
    className: l,
    ...u
}) {
    let [d, f] = (0, q.useState)({
        x: 1,
        y: 0,
        width: 0,
        height: 0
    }), p = gr([`react-flow__edge-textwrapper`, l]), m = (0, q.useRef)(null);
    return (0, q.useEffect)(() => {
        if (m.current) {
            let e = m.current.getBBox();
            f({
                x: e.x,
                y: e.y,
                width: e.width,
                height: e.height
            })
        }
    }, [n]), n ? (0, J.jsxs)(`g`, {
        transform: `translate(${e-d.width/2} ${t-d.height/2})`,
        className: p,
        visibility: d.width ? `visible` : `hidden`,
        ...u,
        children: [i && (0, J.jsx)(`rect`, {
            width: d.width + 2 * o[0],
            x: -o[0],
            y: -o[1],
            height: d.height + 2 * o[1],
            className: `react-flow__edge-textbg`,
            style: a,
            rx: s,
            ry: s
        }), (0, J.jsx)(`text`, {
            className: `react-flow__edge-text`,
            y: d.height / 2,
            dy: `0.3em`,
            ref: m,
            style: r,
            children: n
        }), c]
    }) : null
}
nm.displayName = `EdgeText`;
var rm = (0, q.memo)(nm);

function im({
    path: e,
    labelX: t,
    labelY: n,
    label: r,
    labelStyle: i,
    labelShowBg: a,
    labelBgStyle: o,
    labelBgPadding: s,
    labelBgBorderRadius: c,
    interactionWidth: l = 20,
    ...u
}) {
    return (0, J.jsxs)(J.Fragment, {
        children: [(0, J.jsx)(`path`, { ...u,
            d: e,
            fill: `none`,
            className: gr([`react-flow__edge-path`, u.className])
        }), l ? (0, J.jsx)(`path`, {
            d: e,
            fill: `none`,
            strokeOpacity: 0,
            strokeWidth: l,
            className: `react-flow__edge-interaction`
        }) : null, r && zl(t) && zl(n) ? (0, J.jsx)(rm, {
            x: t,
            y: n,
            label: r,
            labelStyle: i,
            labelShowBg: a,
            labelBgStyle: o,
            labelBgPadding: s,
            labelBgBorderRadius: c
        }) : null]
    })
}

function am({
    pos: e,
    x1: t,
    y1: n,
    x2: r,
    y2: i
}) {
    return e === Y.Left || e === Y.Right ? [.5 * (t + r), n] : [t, .5 * (n + i)]
}

function om({
    sourceX: e,
    sourceY: t,
    sourcePosition: n = Y.Bottom,
    targetX: r,
    targetY: i,
    targetPosition: a = Y.Top
}) {
    let [o, s] = am({
        pos: n,
        x1: e,
        y1: t,
        x2: r,
        y2: i
    }), [c, l] = am({
        pos: a,
        x1: r,
        y1: i,
        x2: e,
        y2: t
    }), [u, d, f, p] = uu({
        sourceX: e,
        sourceY: t,
        targetX: r,
        targetY: i,
        sourceControlX: o,
        sourceControlY: s,
        targetControlX: c,
        targetControlY: l
    });
    return [`M${e},${t} C${o},${s} ${c},${l} ${r},${i}`, u, d, f, p]
}

function sm(e) {
    return (0, q.memo)(({
        id: t,
        sourceX: n,
        sourceY: r,
        targetX: i,
        targetY: a,
        sourcePosition: o,
        targetPosition: s,
        label: c,
        labelStyle: l,
        labelShowBg: u,
        labelBgStyle: d,
        labelBgPadding: f,
        labelBgBorderRadius: p,
        style: m,
        markerEnd: h,
        markerStart: g,
        interactionWidth: _
    }) => {
        let [v, y, b] = om({
            sourceX: n,
            sourceY: r,
            sourcePosition: o,
            targetX: i,
            targetY: a,
            targetPosition: s
        });
        return (0, J.jsx)(im, {
            id: e.isInternal ? void 0 : t,
            path: v,
            labelX: y,
            labelY: b,
            label: c,
            labelStyle: l,
            labelShowBg: u,
            labelBgStyle: d,
            labelBgPadding: f,
            labelBgBorderRadius: p,
            style: m,
            markerEnd: h,
            markerStart: g,
            interactionWidth: _
        })
    })
}
var cm = sm({
        isInternal: !1
    }),
    lm = sm({
        isInternal: !0
    });
cm.displayName = `SimpleBezierEdge`, lm.displayName = `SimpleBezierEdgeInternal`;

function um(e) {
    return (0, q.memo)(({
        id: t,
        sourceX: n,
        sourceY: r,
        targetX: i,
        targetY: a,
        label: o,
        labelStyle: s,
        labelShowBg: c,
        labelBgStyle: l,
        labelBgPadding: u,
        labelBgBorderRadius: d,
        style: f,
        sourcePosition: p = Y.Bottom,
        targetPosition: m = Y.Top,
        markerEnd: h,
        markerStart: g,
        pathOptions: _,
        interactionWidth: v
    }) => {
        let [y, b, x] = Eu({
            sourceX: n,
            sourceY: r,
            sourcePosition: p,
            targetX: i,
            targetY: a,
            targetPosition: m,
            borderRadius: _ ?.borderRadius,
            offset: _ ?.offset,
            stepPosition: _ ?.stepPosition
        });
        return (0, J.jsx)(im, {
            id: e.isInternal ? void 0 : t,
            path: y,
            labelX: b,
            labelY: x,
            label: o,
            labelStyle: s,
            labelShowBg: c,
            labelBgStyle: l,
            labelBgPadding: u,
            labelBgBorderRadius: d,
            style: f,
            markerEnd: h,
            markerStart: g,
            interactionWidth: v
        })
    })
}
var dm = um({
        isInternal: !1
    }),
    fm = um({
        isInternal: !0
    });
dm.displayName = `SmoothStepEdge`, fm.displayName = `SmoothStepEdgeInternal`;

function pm(e) {
    return (0, q.memo)(({
        id: t,
        ...n
    }) => {
        let r = e.isInternal ? void 0 : t;
        return (0, J.jsx)(dm, { ...n,
            id: r,
            pathOptions: (0, q.useMemo)(() => ({
                borderRadius: 0,
                offset: n.pathOptions ?.offset
            }), [n.pathOptions ?.offset])
        })
    })
}
var mm = pm({
        isInternal: !1
    }),
    hm = pm({
        isInternal: !0
    });
mm.displayName = `StepEdge`, hm.displayName = `StepEdgeInternal`;

function gm(e) {
    return (0, q.memo)(({
        id: t,
        sourceX: n,
        sourceY: r,
        targetX: i,
        targetY: a,
        label: o,
        labelStyle: s,
        labelShowBg: c,
        labelBgStyle: l,
        labelBgPadding: u,
        labelBgBorderRadius: d,
        style: f,
        markerEnd: p,
        markerStart: m,
        interactionWidth: h
    }) => {
        let [g, _, v] = bu({
            sourceX: n,
            sourceY: r,
            targetX: i,
            targetY: a
        });
        return (0, J.jsx)(im, {
            id: e.isInternal ? void 0 : t,
            path: g,
            labelX: _,
            labelY: v,
            label: o,
            labelStyle: s,
            labelShowBg: c,
            labelBgStyle: l,
            labelBgPadding: u,
            labelBgBorderRadius: d,
            style: f,
            markerEnd: p,
            markerStart: m,
            interactionWidth: h
        })
    })
}
var _m = gm({
        isInternal: !1
    }),
    vm = gm({
        isInternal: !0
    });
_m.displayName = `StraightEdge`, vm.displayName = `StraightEdgeInternal`;

function ym(e) {
    return (0, q.memo)(({
        id: t,
        sourceX: n,
        sourceY: r,
        targetX: i,
        targetY: a,
        sourcePosition: o = Y.Bottom,
        targetPosition: s = Y.Top,
        label: c,
        labelStyle: l,
        labelShowBg: u,
        labelBgStyle: d,
        labelBgPadding: f,
        labelBgBorderRadius: p,
        style: m,
        markerEnd: h,
        markerStart: g,
        pathOptions: _,
        interactionWidth: v
    }) => {
        let [y, b, x] = pu({
            sourceX: n,
            sourceY: r,
            sourcePosition: o,
            targetX: i,
            targetY: a,
            targetPosition: s,
            curvature: _ ?.curvature
        });
        return (0, J.jsx)(im, {
            id: e.isInternal ? void 0 : t,
            path: y,
            labelX: b,
            labelY: x,
            label: c,
            labelStyle: l,
            labelShowBg: u,
            labelBgStyle: d,
            labelBgPadding: f,
            labelBgBorderRadius: p,
            style: m,
            markerEnd: h,
            markerStart: g,
            interactionWidth: v
        })
    })
}
var bm = ym({
        isInternal: !1
    }),
    xm = ym({
        isInternal: !0
    });
bm.displayName = `BezierEdge`, xm.displayName = `BezierEdgeInternal`;
var Sm = {
        default: xm,
        straight: vm,
        step: hm,
        smoothstep: fm,
        simplebezier: lm
    },
    Cm = {
        sourceX: null,
        sourceY: null,
        targetX: null,
        targetY: null,
        sourcePosition: null,
        targetPosition: null,
        zIndex: void 0
    },
    wm = (e, t, n) => n === Y.Left ? e - t : n === Y.Right ? e + t : e,
    Tm = (e, t, n) => n === Y.Top ? e - t : n === Y.Bottom ? e + t : e,
    Em = `react-flow__edgeupdater`;

function Dm({
    position: e,
    centerX: t,
    centerY: n,
    radius: r = 10,
    onMouseDown: i,
    onMouseEnter: a,
    onMouseOut: o,
    type: s
}) {
    return (0, J.jsx)(`circle`, {
        onMouseDown: i,
        onMouseEnter: a,
        onMouseOut: o,
        className: gr([Em, `${Em}-${s}`]),
        cx: wm(t, r, e),
        cy: Tm(n, r, e),
        r,
        stroke: `transparent`,
        fill: `transparent`
    })
}

function Om({
    isReconnectable: e,
    reconnectRadius: t,
    edge: n,
    sourceX: r,
    sourceY: i,
    targetX: a,
    targetY: o,
    sourcePosition: s,
    targetPosition: c,
    onReconnect: l,
    onReconnectStart: u,
    onReconnectEnd: d,
    setReconnecting: f,
    setUpdateHover: p
}) {
    let m = Q(),
        h = (e, t) => {
            if (e.button !== 0) return;
            let {
                autoPanOnConnect: r,
                domNode: i,
                connectionMode: a,
                connectionRadius: o,
                lib: s,
                onConnectStart: c,
                cancelConnection: p,
                nodeLookup: h,
                rfId: g,
                panBy: _,
                updateConnection: v
            } = m.getState(), y = t.type === `target`;
            pd.onPointerDown(e.nativeEvent, {
                autoPanOnConnect: r,
                connectionMode: a,
                connectionRadius: o,
                domNode: i,
                handleId: t.id,
                nodeId: t.nodeId,
                nodeLookup: h,
                isTarget: y,
                edgeUpdaterType: t.type,
                lib: s,
                flowId: g,
                cancelConnection: p,
                panBy: _,
                isValidConnection: (...e) => m.getState().isValidConnection ?.(...e) ?? !0,
                onConnect: e => l ?.(n, e),
                onConnectStart: (r, i) => {
                    f(!0), u ?.(e, n, t.type), c ?.(r, i)
                },
                onConnectEnd: (...e) => m.getState().onConnectEnd ?.(...e),
                onReconnectEnd: (e, r) => {
                    f(!1), d ?.(e, n, t.type, r)
                },
                updateConnection: v,
                getTransform: () => m.getState().transform,
                getFromHandle: () => m.getState().connection.fromHandle,
                dragThreshold: m.getState().connectionDragThreshold,
                handleDomNode: e.currentTarget
            })
        },
        g = e => h(e, {
            nodeId: n.target,
            id: n.targetHandle ?? null,
            type: `target`
        }),
        _ = e => h(e, {
            nodeId: n.source,
            id: n.sourceHandle ?? null,
            type: `source`
        }),
        v = () => p(!0),
        y = () => p(!1);
    return (0, J.jsxs)(J.Fragment, {
        children: [(e === !0 || e === `source`) && (0, J.jsx)(Dm, {
            position: s,
            centerX: r,
            centerY: i,
            radius: t,
            onMouseDown: g,
            onMouseEnter: v,
            onMouseOut: y,
            type: `source`
        }), (e === !0 || e === `target`) && (0, J.jsx)(Dm, {
            position: c,
            centerX: a,
            centerY: o,
            radius: t,
            onMouseDown: _,
            onMouseEnter: v,
            onMouseOut: y,
            type: `target`
        })]
    })
}

function km({
    id: e,
    edgesFocusable: t,
    edgesReconnectable: n,
    elementsSelectable: r,
    onClick: i,
    onDoubleClick: a,
    onContextMenu: o,
    onMouseEnter: s,
    onMouseMove: c,
    onMouseLeave: l,
    reconnectRadius: u,
    onReconnect: d,
    onReconnectStart: f,
    onReconnectEnd: p,
    rfId: m,
    edgeTypes: h,
    noPanClassName: g,
    onError: _,
    disableKeyboardA11y: v
}) {
    let y = Z(t => t.edgeLookup.get(e)),
        b = Z(e => e.defaultEdgeOptions);
    y = b ? { ...b,
        ...y
    } : y;
    let x = y.type || `default`,
        S = h ?.[x] || Sm[x];
    S === void 0 && (_ ?.(`011`, tl.error011(x)), x = `default`, S = h ?.default || Sm.default);
    let C = !!(y.focusable || t && y.focusable === void 0),
        w = d !== void 0 && (y.reconnectable || n && y.reconnectable === void 0),
        T = !!(y.selectable || r && y.selectable === void 0),
        E = (0, q.useRef)(null),
        [D, O] = (0, q.useState)(!1),
        [k, A] = (0, q.useState)(!1),
        j = Q(),
        {
            zIndex: M = y.zIndex,
            sourceX: N,
            sourceY: P,
            targetX: F,
            targetY: I,
            sourcePosition: L,
            targetPosition: R
        } = Z((0, q.useCallback)(t => {
            let n = t.nodeLookup.get(y.source),
                r = t.nodeLookup.get(y.target);
            if (!n || !r) return Cm;
            let i = Ou({
                    id: e,
                    sourceNode: n,
                    targetNode: r,
                    sourceHandle: y.sourceHandle || null,
                    targetHandle: y.targetHandle || null,
                    connectionMode: t.connectionMode,
                    onError: _
                }),
                a = hu({
                    selected: y.selected,
                    zIndex: y.zIndex,
                    sourceNode: n,
                    targetNode: r,
                    elevateOnSelect: t.elevateEdgesOnSelect,
                    zIndexMode: t.zIndexMode
                });
            return { ...i || Cm,
                zIndex: a
            }
        }, [y.source, y.target, y.sourceHandle, y.targetHandle, y.selected, y.zIndex]), X),
        z = (0, q.useMemo)(() => y.markerStart ? `url('#${Mu(y.markerStart,m)}')` : void 0, [y.markerStart, m]),
        B = (0, q.useMemo)(() => y.markerEnd ? `url('#${Mu(y.markerEnd,m)}')` : void 0, [y.markerEnd, m]);
    if (y.hidden || N === null || P === null || F === null || I === null) return null;
    let V = t => {
            let {
                addSelectedEdges: n,
                unselectNodesAndEdges: r,
                multiSelectionActive: a
            } = j.getState();
            T && (j.setState({
                nodesSelectionActive: !1
            }), y.selected && a ? (r({
                nodes: [],
                edges: [y]
            }), E.current ?.blur()) : n([e])), i && i(t, y)
        },
        H = a ? e => {
            a(e, { ...y
            })
        } : void 0,
        U = o ? e => {
            o(e, { ...y
            })
        } : void 0,
        ee = s ? e => {
            s(e, { ...y
            })
        } : void 0,
        W = c ? e => {
            c(e, { ...y
            })
        } : void 0,
        te = l ? e => {
            l(e, { ...y
            })
        } : void 0;
    return (0, J.jsx)(`svg`, {
        style: {
            zIndex: M
        },
        children: (0, J.jsxs)(`g`, {
            className: gr([`react-flow__edge`, `react-flow__edge-${x}`, y.className, g, {
                selected: y.selected,
                animated: y.animated,
                inactive: !T && !i,
                updating: D,
                selectable: T
            }]),
            onClick: V,
            onDoubleClick: H,
            onContextMenu: U,
            onMouseEnter: ee,
            onMouseMove: W,
            onMouseLeave: te,
            onKeyDown: C ? t => {
                if (!v && rl.includes(t.key) && T) {
                    let {
                        unselectNodesAndEdges: n,
                        addSelectedEdges: r
                    } = j.getState();
                    t.key === `Escape` ? (E.current ?.blur(), n({
                        edges: [y]
                    })) : r([e])
                }
            } : void 0,
            tabIndex: C ? 0 : void 0,
            role: y.ariaRole ?? (C ? `group` : `img`),
            "aria-roledescription": `edge`,
            "data-id": e,
            "data-testid": `rf__edge-${e}`,
            "aria-label": y.ariaLabel === null ? void 0 : y.ariaLabel || `Edge from ${y.source} to ${y.target}`,
            "aria-describedby": C ? `${nf}-${m}` : void 0,
            ref: E,
            ...y.domAttributes,
            children: [!k && (0, J.jsx)(S, {
                id: e,
                source: y.source,
                target: y.target,
                type: y.type,
                selected: y.selected,
                animated: y.animated,
                selectable: T,
                deletable: y.deletable ?? !0,
                label: y.label,
                labelStyle: y.labelStyle,
                labelShowBg: y.labelShowBg,
                labelBgStyle: y.labelBgStyle,
                labelBgPadding: y.labelBgPadding,
                labelBgBorderRadius: y.labelBgBorderRadius,
                sourceX: N,
                sourceY: P,
                targetX: F,
                targetY: I,
                sourcePosition: L,
                targetPosition: R,
                data: y.data,
                style: y.style,
                sourceHandleId: y.sourceHandle,
                targetHandleId: y.targetHandle,
                markerStart: z,
                markerEnd: B,
                pathOptions: `pathOptions` in y ? y.pathOptions : void 0,
                interactionWidth: y.interactionWidth
            }), w && (0, J.jsx)(Om, {
                edge: y,
                isReconnectable: w,
                reconnectRadius: u,
                onReconnect: d,
                onReconnectStart: f,
                onReconnectEnd: p,
                sourceX: N,
                sourceY: P,
                targetX: F,
                targetY: I,
                sourcePosition: L,
                targetPosition: R,
                setUpdateHover: O,
                setReconnecting: A
            })]
        })
    })
}
var Am = (0, q.memo)(km),
    jm = e => ({
        edgesFocusable: e.edgesFocusable,
        edgesReconnectable: e.edgesReconnectable,
        elementsSelectable: e.elementsSelectable,
        connectionMode: e.connectionMode,
        onError: e.onError
    });

function Mm({
    defaultMarkerColor: e,
    onlyRenderVisibleElements: t,
    rfId: n,
    edgeTypes: r,
    noPanClassName: i,
    onReconnect: a,
    onEdgeContextMenu: o,
    onEdgeMouseEnter: s,
    onEdgeMouseMove: c,
    onEdgeMouseLeave: l,
    onEdgeClick: u,
    reconnectRadius: d,
    onEdgeDoubleClick: f,
    onReconnectStart: p,
    onReconnectEnd: m,
    disableKeyboardA11y: h
}) {
    let {
        edgesFocusable: g,
        edgesReconnectable: _,
        elementsSelectable: v,
        onError: y
    } = Z(jm, X), b = Jp(t);
    return (0, J.jsxs)(`div`, {
        className: `react-flow__edges`,
        children: [(0, J.jsx)(tm, {
            defaultColor: e,
            rfId: n
        }), b.map(e => (0, J.jsx)(Am, {
            id: e,
            edgesFocusable: g,
            edgesReconnectable: _,
            elementsSelectable: v,
            noPanClassName: i,
            onReconnect: a,
            onContextMenu: o,
            onMouseEnter: s,
            onMouseMove: c,
            onMouseLeave: l,
            onClick: u,
            reconnectRadius: d,
            onDoubleClick: f,
            onReconnectStart: p,
            onReconnectEnd: m,
            rfId: n,
            onError: y,
            edgeTypes: r,
            disableKeyboardA11y: h
        }, e))]
    })
}
Mm.displayName = `EdgeRenderer`;
var Nm = (0, q.memo)(Mm),
    Pm = e => `translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]})`;

function Fm({
    children: e
}) {
    return (0, J.jsx)(`div`, {
        className: `react-flow__viewport xyflow__viewport react-flow__container`,
        style: {
            transform: Z(Pm)
        },
        children: e
    })
}

function Im(e) {
    let t = Zf(),
        n = (0, q.useRef)(!1);
    (0, q.useEffect)(() => {
        !n.current && t.viewportInitialized && e && (setTimeout(() => e(t), 1), n.current = !0)
    }, [e, t.viewportInitialized])
}
var Lm = e => e.panZoom ?.syncViewport;

function Rm(e) {
    let t = Z(Lm),
        n = Q();
    return (0, q.useEffect)(() => {
        e && (t ?.(e), n.setState({
            transform: [e.x, e.y, e.zoom]
        }))
    }, [e, t]), null
}

function zm(e) {
    return e.connection.inProgress ? { ...e.connection,
        to: Hl(e.connection.to, e.transform)
    } : { ...e.connection
    }
}

function Bm(e) {
    return e ? t => e(zm(t)) : zm
}

function Vm(e) {
    return Z(Bm(e), X)
}
var Hm = e => ({
    nodesConnectable: e.nodesConnectable,
    isValid: e.connection.isValid,
    inProgress: e.connection.inProgress,
    width: e.width,
    height: e.height
});

function Um({
    containerStyle: e,
    style: t,
    type: n,
    component: r
}) {
    let {
        nodesConnectable: i,
        width: a,
        height: o,
        isValid: s,
        inProgress: c
    } = Z(Hm, X);
    return a && i && c ? (0, J.jsx)(`svg`, {
        style: e,
        width: a,
        height: o,
        className: `react-flow__connectionline react-flow__container`,
        children: (0, J.jsx)(`g`, {
            className: gr([`react-flow__connection`, fl(s)]),
            children: (0, J.jsx)(Wm, {
                style: t,
                type: n,
                CustomComponent: r,
                isValid: s
            })
        })
    }) : null
}
var Wm = ({
    style: e,
    type: t = ll.Bezier,
    CustomComponent: n,
    isValid: r
}) => {
    let {
        inProgress: i,
        from: a,
        fromNode: o,
        fromHandle: s,
        fromPosition: c,
        to: l,
        toNode: u,
        toHandle: d,
        toPosition: f,
        pointer: p
    } = Vm();
    if (!i) return;
    if (n) return (0, J.jsx)(n, {
        connectionLineType: t,
        connectionLineStyle: e,
        fromNode: o,
        fromHandle: s,
        fromX: a.x,
        fromY: a.y,
        toX: l.x,
        toY: l.y,
        fromPosition: c,
        toPosition: f,
        connectionStatus: fl(r),
        toNode: u,
        toHandle: d,
        pointer: p
    });
    let m = ``,
        h = {
            sourceX: a.x,
            sourceY: a.y,
            sourcePosition: c,
            targetX: l.x,
            targetY: l.y,
            targetPosition: f
        };
    switch (t) {
        case ll.Bezier:
            [m] = pu(h);
            break;
        case ll.SimpleBezier:
            [m] = om(h);
            break;
        case ll.Step:
            [m] = Eu({ ...h,
                borderRadius: 0
            });
            break;
        case ll.SmoothStep:
            [m] = Eu(h);
            break;
        default:
            [m] = bu(h)
    }
    return (0, J.jsx)(`path`, {
        d: m,
        fill: `none`,
        className: `react-flow__connection-path`,
        style: e
    })
};
Wm.displayName = `ConnectionLine`;
var Gm = {};

function Km(e = Gm) {
    (0, q.useRef)(e), Q(), (0, q.useEffect)(() => {}, [e])
}

function qm() {
    Q(), (0, q.useRef)(!1), (0, q.useEffect)(() => {}, [])
}

function Jm({
    nodeTypes: e,
    edgeTypes: t,
    onInit: n,
    onNodeClick: r,
    onEdgeClick: i,
    onNodeDoubleClick: a,
    onEdgeDoubleClick: o,
    onNodeMouseEnter: s,
    onNodeMouseMove: c,
    onNodeMouseLeave: l,
    onNodeContextMenu: u,
    onSelectionContextMenu: d,
    onSelectionStart: f,
    onSelectionEnd: p,
    connectionLineType: m,
    connectionLineStyle: h,
    connectionLineComponent: g,
    connectionLineContainerStyle: _,
    selectionKeyCode: v,
    selectionOnDrag: y,
    selectionMode: b,
    multiSelectionKeyCode: x,
    panActivationKeyCode: S,
    zoomActivationKeyCode: C,
    deleteKeyCode: w,
    onlyRenderVisibleElements: T,
    elementsSelectable: E,
    defaultViewport: D,
    translateExtent: O,
    minZoom: k,
    maxZoom: A,
    preventScrolling: j,
    defaultMarkerColor: M,
    zoomOnScroll: N,
    zoomOnPinch: P,
    panOnScroll: F,
    panOnScrollSpeed: I,
    panOnScrollMode: L,
    zoomOnDoubleClick: R,
    panOnDrag: z,
    autoPanOnSelection: B,
    onPaneClick: V,
    onPaneMouseEnter: H,
    onPaneMouseMove: U,
    onPaneMouseLeave: ee,
    onPaneScroll: W,
    onPaneContextMenu: te,
    paneClickDistance: G,
    nodeClickDistance: ne,
    onEdgeContextMenu: re,
    onEdgeMouseEnter: ie,
    onEdgeMouseMove: ae,
    onEdgeMouseLeave: oe,
    reconnectRadius: K,
    onReconnect: se,
    onReconnectStart: ce,
    onReconnectEnd: le,
    noDragClassName: ue,
    noWheelClassName: de,
    noPanClassName: fe,
    disableKeyboardA11y: pe,
    nodeExtent: me,
    rfId: he,
    viewport: ge,
    onViewportChange: _e
}) {
    return Km(e), Km(t), qm(), Im(n), Rm(ge), (0, J.jsx)(Lp, {
        onPaneClick: V,
        onPaneMouseEnter: H,
        onPaneMouseMove: U,
        onPaneMouseLeave: ee,
        onPaneContextMenu: te,
        onPaneScroll: W,
        paneClickDistance: G,
        deleteKeyCode: w,
        selectionKeyCode: v,
        selectionOnDrag: y,
        selectionMode: b,
        onSelectionStart: f,
        onSelectionEnd: p,
        multiSelectionKeyCode: x,
        panActivationKeyCode: S,
        zoomActivationKeyCode: C,
        elementsSelectable: E,
        zoomOnScroll: N,
        zoomOnPinch: P,
        zoomOnDoubleClick: R,
        panOnScroll: F,
        panOnScrollSpeed: I,
        panOnScrollMode: L,
        panOnDrag: z,
        autoPanOnSelection: B,
        defaultViewport: D,
        translateExtent: O,
        minZoom: k,
        maxZoom: A,
        onSelectionContextMenu: d,
        preventScrolling: j,
        noDragClassName: ue,
        noWheelClassName: de,
        noPanClassName: fe,
        disableKeyboardA11y: pe,
        onViewportChange: _e,
        isControlledViewport: !!ge,
        children: (0, J.jsxs)(Fm, {
            children: [(0, J.jsx)(Nm, {
                edgeTypes: t,
                onEdgeClick: i,
                onEdgeDoubleClick: o,
                onReconnect: se,
                onReconnectStart: ce,
                onReconnectEnd: le,
                onlyRenderVisibleElements: T,
                onEdgeContextMenu: re,
                onEdgeMouseEnter: ie,
                onEdgeMouseMove: ae,
                onEdgeMouseLeave: oe,
                reconnectRadius: K,
                defaultMarkerColor: M,
                noPanClassName: fe,
                disableKeyboardA11y: pe,
                rfId: he
            }), (0, J.jsx)(Um, {
                style: h,
                type: m,
                component: g,
                containerStyle: _
            }), (0, J.jsx)(`div`, {
                className: `react-flow__edgelabel-renderer`
            }), (0, J.jsx)(qp, {
                nodeTypes: e,
                onNodeClick: r,
                onNodeDoubleClick: a,
                onNodeMouseEnter: s,
                onNodeMouseMove: c,
                onNodeMouseLeave: l,
                onNodeContextMenu: u,
                nodeClickDistance: ne,
                onlyRenderVisibleElements: T,
                noPanClassName: fe,
                noDragClassName: ue,
                disableKeyboardA11y: pe,
                nodeExtent: me,
                rfId: he
            }), (0, J.jsx)(`div`, {
                className: `react-flow__viewport-portal`
            })]
        })
    })
}
Jm.displayName = `GraphView`;
var Ym = (0, q.memo)(Jm),
    Xm = Bl(`React Flow`, `https://reactflow.dev/`),
    Zm = ({
        nodes: e,
        edges: t,
        defaultNodes: n,
        defaultEdges: r,
        width: i,
        height: a,
        fitView: o,
        fitViewOptions: s,
        minZoom: c = .5,
        maxZoom: l = 2,
        nodeOrigin: u,
        nodeExtent: d,
        zIndexMode: f = `basic`
    } = {}) => {
        let p = new Map,
            m = new Map,
            h = new Map,
            g = new Map,
            _ = r ?? t ?? [],
            v = n ?? e ?? [],
            y = u ?? [0, 0],
            b = d ?? nl;
        Zu(h, g, _);
        let {
            nodesInitialized: x
        } = Hu(v, p, m, {
            nodeOrigin: y,
            nodeExtent: b,
            zIndexMode: f
        }), S = [0, 0, 1];
        if (o && i && a) {
            let {
                x: e,
                y: t,
                zoom: n
            } = ql(vl(p, {
                filter: e => !!((e.width || e.initialWidth) && (e.height || e.initialHeight))
            }), i, a, c, l, s ?.padding ?? .1);
            S = [e, t, n]
        }
        return {
            rfId: `1`,
            width: i ?? 0,
            height: a ?? 0,
            transform: S,
            nodes: v,
            nodesInitialized: x,
            nodeLookup: p,
            parentLookup: m,
            edges: _,
            edgeLookup: g,
            connectionLookup: h,
            onNodesChange: null,
            onEdgesChange: null,
            hasDefaultNodes: n !== void 0,
            hasDefaultEdges: r !== void 0,
            panZoom: null,
            minZoom: c,
            maxZoom: l,
            translateExtent: nl,
            nodeExtent: b,
            nodesSelectionActive: !1,
            userSelectionActive: !1,
            userSelectionRect: null,
            connectionMode: al.Strict,
            domNode: null,
            paneDragging: !1,
            noPanClassName: `nopan`,
            nodeOrigin: y,
            nodeDragThreshold: 1,
            connectionDragThreshold: 1,
            snapGrid: [15, 15],
            snapToGrid: !1,
            nodesDraggable: !0,
            nodesConnectable: !0,
            nodesFocusable: !0,
            edgesFocusable: !0,
            edgesReconnectable: !0,
            elementsSelectable: !0,
            elevateNodesOnSelect: !0,
            elevateEdgesOnSelect: !0,
            selectNodesOnDrag: !0,
            multiSelectionActive: !1,
            fitViewQueued: o ?? !1,
            fitViewOptions: s,
            fitViewResolver: null,
            connection: { ...cl
            },
            connectionClickStartHandle: null,
            connectOnClick: !0,
            ariaLiveMessage: ``,
            autoPanOnConnect: !0,
            autoPanOnNodeDrag: !0,
            autoPanOnNodeFocus: !0,
            autoPanSpeed: 15,
            connectionRadius: 20,
            onError: Xm,
            isValidConnection: void 0,
            onSelectionChangeHandlers: [],
            lib: `react`,
            debug: !1,
            ariaLabelConfig: il,
            zIndexMode: f,
            onNodesChangeMiddlewareMap: new Map,
            onEdgesChangeMiddlewareMap: new Map
        }
    },
    Qm = ({
        nodes: e,
        edges: t,
        defaultNodes: n,
        defaultEdges: r,
        width: i,
        height: a,
        fitView: o,
        fitViewOptions: s,
        minZoom: c,
        maxZoom: l,
        nodeOrigin: u,
        nodeExtent: d,
        zIndexMode: f
    }) => Yd((p, m) => {
        async function h() {
            let {
                nodeLookup: e,
                panZoom: t,
                fitViewOptions: n,
                fitViewResolver: r,
                width: i,
                height: a,
                minZoom: o,
                maxZoom: s
            } = m();
            t && (await Sl({
                nodes: e,
                width: i,
                height: a,
                panZoom: t,
                minZoom: o,
                maxZoom: s
            }, n), r ?.resolve(!0), p({
                fitViewResolver: null
            }))
        }
        return { ...Zm({
                nodes: e,
                edges: t,
                width: i,
                height: a,
                fitView: o,
                fitViewOptions: s,
                minZoom: c,
                maxZoom: l,
                nodeOrigin: u,
                nodeExtent: d,
                defaultNodes: n,
                defaultEdges: r,
                zIndexMode: f
            }),
            setNodes: e => {
                let {
                    nodeLookup: t,
                    parentLookup: n,
                    nodeOrigin: r,
                    elevateNodesOnSelect: i,
                    fitViewQueued: a,
                    zIndexMode: o,
                    nodesSelectionActive: s
                } = m(), {
                    nodesInitialized: c,
                    hasSelectedNodes: l
                } = Hu(e, t, n, {
                    nodeOrigin: r,
                    nodeExtent: d,
                    elevateNodesOnSelect: i,
                    checkEquality: !0,
                    zIndexMode: o
                }), u = s && l;
                a && c ? (h(), p({
                    nodes: e,
                    nodesInitialized: c,
                    fitViewQueued: !1,
                    fitViewOptions: void 0,
                    nodesSelectionActive: u
                })) : p({
                    nodes: e,
                    nodesInitialized: c,
                    nodesSelectionActive: u
                })
            },
            setEdges: e => {
                let {
                    connectionLookup: t,
                    edgeLookup: n
                } = m();
                Zu(t, n, e), p({
                    edges: e
                })
            },
            setDefaultNodesAndEdges: (e, t) => {
                if (e) {
                    let {
                        setNodes: t
                    } = m();
                    t(e), p({
                        hasDefaultNodes: !0
                    })
                }
                if (t) {
                    let {
                        setEdges: e
                    } = m();
                    e(t), p({
                        hasDefaultEdges: !0
                    })
                }
            },
            updateNodeInternals: e => {
                let {
                    triggerNodeChanges: t,
                    nodeLookup: n,
                    parentLookup: r,
                    domNode: i,
                    nodeOrigin: a,
                    nodeExtent: o,
                    debug: s,
                    fitViewQueued: c,
                    zIndexMode: l
                } = m(), {
                    changes: u,
                    updatedInternals: d
                } = Ju(e, n, r, i, a, o, l);
                d && (zu(n, r, {
                    nodeOrigin: a,
                    nodeExtent: o,
                    zIndexMode: l
                }), c ? (h(), p({
                    fitViewQueued: !1,
                    fitViewOptions: void 0
                })) : p({}), u ?.length > 0 && (s && console.log(`React Flow: trigger node changes`, u), t ?.(u)))
            },
            updateNodePositions: (e, t = !1) => {
                let n = [],
                    r = [],
                    {
                        nodeLookup: i,
                        triggerNodeChanges: a,
                        connection: o,
                        updateConnection: s,
                        onNodesChangeMiddlewareMap: c
                    } = m();
                for (let [a, c] of e) {
                    let e = i.get(a),
                        l = !!(e ?.expandParent && e ?.parentId && c ?.position),
                        u = {
                            id: a,
                            type: `position`,
                            position: l ? {
                                x: Math.max(0, c.position.x),
                                y: Math.max(0, c.position.y)
                            } : c.position,
                            dragging: t
                        };
                    if (e && o.inProgress && o.fromNode.id === e.id) {
                        let t = Au(e, o.fromHandle, Y.Left, !0);
                        s({ ...o,
                            from: t
                        })
                    }
                    l && e.parentId && n.push({
                        id: a,
                        parentId: e.parentId,
                        rect: { ...c.internals.positionAbsolute,
                            width: c.measured.width ?? 0,
                            height: c.measured.height ?? 0
                        }
                    }), r.push(u)
                }
                if (n.length > 0) {
                    let {
                        parentLookup: e,
                        nodeOrigin: t
                    } = m(), a = qu(n, i, e, t);
                    r.push(...a)
                }
                for (let e of c.values()) r = e(r);
                a(r)
            },
            triggerNodeChanges: e => {
                let {
                    onNodesChange: t,
                    setNodes: n,
                    nodes: r,
                    hasDefaultNodes: i,
                    debug: a
                } = m();
                e ?.length && (i && n(Nf(e, r)), a && console.log(`React Flow: trigger node changes`, e), t ?.(e))
            },
            triggerEdgeChanges: e => {
                let {
                    onEdgesChange: t,
                    setEdges: n,
                    edges: r,
                    hasDefaultEdges: i,
                    debug: a
                } = m();
                e ?.length && (i && n(Pf(e, r)), a && console.log(`React Flow: trigger edge changes`, e), t ?.(e))
            },
            addSelectedNodes: e => {
                let {
                    multiSelectionActive: t,
                    edgeLookup: n,
                    nodeLookup: r,
                    triggerNodeChanges: i,
                    triggerEdgeChanges: a
                } = m();
                if (t) {
                    i(e.map(e => Ff(e, !0)));
                    return
                }
                i(If(r, new Set([...e]), !0)), a(If(n))
            },
            addSelectedEdges: e => {
                let {
                    multiSelectionActive: t,
                    edgeLookup: n,
                    nodeLookup: r,
                    triggerNodeChanges: i,
                    triggerEdgeChanges: a
                } = m();
                if (t) {
                    a(e.map(e => Ff(e, !0)));
                    return
                }
                a(If(n, new Set([...e]))), i(If(r, new Set, !0))
            },
            unselectNodesAndEdges: ({
                nodes: e,
                edges: t
            } = {}) => {
                let {
                    edges: n,
                    nodes: r,
                    nodeLookup: i,
                    triggerNodeChanges: a,
                    triggerEdgeChanges: o
                } = m(), s = e || r, c = t || n, l = [];
                for (let e of s) {
                    if (!e.selected) continue;
                    let t = i.get(e.id);
                    t && (t.selected = !1), l.push(Ff(e.id, !1))
                }
                let u = [];
                for (let e of c) e.selected && u.push(Ff(e.id, !1));
                a(l), o(u)
            },
            setMinZoom: e => {
                let {
                    panZoom: t,
                    maxZoom: n
                } = m();
                t ?.setScaleExtent([e, n]), p({
                    minZoom: e
                })
            },
            setMaxZoom: e => {
                let {
                    panZoom: t,
                    minZoom: n
                } = m();
                t ?.setScaleExtent([n, e]), p({
                    maxZoom: e
                })
            },
            setTranslateExtent: e => {
                m().panZoom ?.setTranslateExtent(e), p({
                    translateExtent: e
                })
            },
            resetSelectedElements: () => {
                let {
                    edges: e,
                    nodes: t,
                    triggerNodeChanges: n,
                    triggerEdgeChanges: r,
                    elementsSelectable: i
                } = m();
                if (!i) return;
                let a = t.reduce((e, t) => t.selected ? [...e, Ff(t.id, !1)] : e, []),
                    o = e.reduce((e, t) => t.selected ? [...e, Ff(t.id, !1)] : e, []);
                n(a), r(o)
            },
            setNodeExtent: e => {
                let {
                    nodes: t,
                    nodeLookup: n,
                    parentLookup: r,
                    nodeOrigin: i,
                    elevateNodesOnSelect: a,
                    nodeExtent: o,
                    zIndexMode: s
                } = m();
                e[0][0] === o[0][0] && e[0][1] === o[0][1] && e[1][0] === o[1][0] && e[1][1] === o[1][1] || (Hu(t, n, r, {
                    nodeOrigin: i,
                    nodeExtent: e,
                    elevateNodesOnSelect: a,
                    checkEquality: !1,
                    zIndexMode: s
                }), p({
                    nodeExtent: e
                }))
            },
            panBy: e => {
                let {
                    transform: t,
                    width: n,
                    height: r,
                    panZoom: i,
                    translateExtent: a
                } = m();
                return Yu({
                    delta: e,
                    panZoom: i,
                    transform: t,
                    translateExtent: a,
                    width: n,
                    height: r
                })
            },
            setCenter: async (e, t, n) => {
                let {
                    width: r,
                    height: i,
                    maxZoom: a,
                    panZoom: o
                } = m();
                if (!o) return !1;
                let s = n ?.zoom === void 0 ? a : n.zoom;
                return await o.setViewport({
                    x: r / 2 - e * s,
                    y: i / 2 - t * s,
                    zoom: s
                }, {
                    duration: n ?.duration,
                    ease: n ?.ease,
                    interpolate: n ?.interpolate
                }), !0
            },
            cancelConnection: () => {
                p({
                    connection: { ...cl
                    }
                })
            },
            updateConnection: e => {
                p({
                    connection: e
                })
            },
            reset: () => p({ ...Zm()
            })
        }
    }, Object.is);

function $m({
    initialNodes: e,
    initialEdges: t,
    defaultNodes: n,
    defaultEdges: r,
    initialWidth: i,
    initialHeight: a,
    initialMinZoom: o,
    initialMaxZoom: s,
    initialFitViewOptions: c,
    fitView: l,
    nodeOrigin: u,
    nodeExtent: d,
    zIndexMode: f,
    children: p
}) {
    let [m] = (0, q.useState)(() => Qm({
        nodes: e,
        edges: t,
        defaultNodes: n,
        defaultEdges: r,
        width: i,
        height: a,
        fitView: l,
        minZoom: o,
        maxZoom: s,
        fitViewOptions: c,
        nodeOrigin: u,
        nodeExtent: d,
        zIndexMode: f
    }));
    return (0, J.jsx)(Zd, {
        value: m,
        children: (0, J.jsx)(Jf, {
            children: (0, J.jsx)(yp, {
                children: p
            })
        })
    })
}

function eh({
    children: e,
    nodes: t,
    edges: n,
    defaultNodes: r,
    defaultEdges: i,
    width: a,
    height: o,
    fitView: s,
    fitViewOptions: c,
    minZoom: l,
    maxZoom: u,
    nodeOrigin: d,
    nodeExtent: f,
    zIndexMode: p
}) {
    return (0, q.useContext)(Xd) ? (0, J.jsx)(J.Fragment, {
        children: e
    }) : (0, J.jsx)($m, {
        initialNodes: t,
        initialEdges: n,
        defaultNodes: r,
        defaultEdges: i,
        initialWidth: a,
        initialHeight: o,
        fitView: s,
        initialFitViewOptions: c,
        initialMinZoom: l,
        initialMaxZoom: u,
        nodeOrigin: d,
        nodeExtent: f,
        zIndexMode: p,
        children: e
    })
}
var th = {
    width: `100%`,
    height: `100%`,
    overflow: `hidden`,
    position: `relative`,
    zIndex: 0
};

function nh({
    nodes: e,
    edges: t,
    defaultNodes: n,
    defaultEdges: r,
    className: i,
    nodeTypes: a,
    edgeTypes: o,
    onNodeClick: s,
    onEdgeClick: c,
    onInit: l,
    onMove: u,
    onMoveStart: d,
    onMoveEnd: f,
    onConnect: p,
    onConnectStart: m,
    onConnectEnd: h,
    onClickConnectStart: g,
    onClickConnectEnd: _,
    onNodeMouseEnter: v,
    onNodeMouseMove: y,
    onNodeMouseLeave: b,
    onNodeContextMenu: x,
    onNodeDoubleClick: S,
    onNodeDragStart: C,
    onNodeDrag: w,
    onNodeDragStop: T,
    onNodesDelete: E,
    onEdgesDelete: D,
    onDelete: O,
    onSelectionChange: k,
    onSelectionDragStart: A,
    onSelectionDrag: j,
    onSelectionDragStop: M,
    onSelectionContextMenu: N,
    onSelectionStart: P,
    onSelectionEnd: F,
    onBeforeDelete: I,
    connectionMode: L,
    connectionLineType: R = ll.Bezier,
    connectionLineStyle: z,
    connectionLineComponent: B,
    connectionLineContainerStyle: V,
    deleteKeyCode: H = `Backspace`,
    selectionKeyCode: U = `Shift`,
    selectionOnDrag: ee = !1,
    selectionMode: W = sl.Full,
    panActivationKeyCode: te = `Space`,
    multiSelectionKeyCode: G = Jl() ? `Meta` : `Control`,
    zoomActivationKeyCode: ne = Jl() ? `Meta` : `Control`,
    snapToGrid: re,
    snapGrid: ie,
    onlyRenderVisibleElements: ae = !1,
    selectNodesOnDrag: oe,
    nodesDraggable: K,
    autoPanOnNodeFocus: se,
    nodesConnectable: ce,
    nodesFocusable: le,
    nodeOrigin: ue = vf,
    edgesFocusable: de,
    edgesReconnectable: fe,
    elementsSelectable: pe = !0,
    defaultViewport: me = yf,
    minZoom: he = .5,
    maxZoom: ge = 2,
    translateExtent: _e = nl,
    preventScrolling: ve = !0,
    nodeExtent: ye,
    defaultMarkerColor: be = `#b1b1b7`,
    zoomOnScroll: xe = !0,
    zoomOnPinch: Se = !0,
    panOnScroll: Ce = !1,
    panOnScrollSpeed: we = .5,
    panOnScrollMode: Te = ol.Free,
    zoomOnDoubleClick: Ee = !0,
    panOnDrag: De = !0,
    onPaneClick: Oe,
    onPaneMouseEnter: ke,
    onPaneMouseMove: Ae,
    onPaneMouseLeave: je,
    onPaneScroll: Me,
    onPaneContextMenu: Ne,
    paneClickDistance: Pe = 1,
    nodeClickDistance: Fe = 0,
    children: Ie,
    onReconnect: Le,
    onReconnectStart: Re,
    onReconnectEnd: ze,
    onEdgeContextMenu: Be,
    onEdgeDoubleClick: Ve,
    onEdgeMouseEnter: He,
    onEdgeMouseMove: Ue,
    onEdgeMouseLeave: We,
    reconnectRadius: Ge = 10,
    onNodesChange: Ke,
    onEdgesChange: qe,
    noDragClassName: Je = `nodrag`,
    noWheelClassName: Ye = `nowheel`,
    noPanClassName: Xe = `nopan`,
    fitView: Ze,
    fitViewOptions: Qe,
    connectOnClick: $e,
    attributionPosition: et,
    proOptions: tt,
    defaultEdgeOptions: nt,
    elevateNodesOnSelect: rt = !0,
    elevateEdgesOnSelect: it = !1,
    disableKeyboardA11y: at = !1,
    autoPanOnConnect: ot,
    autoPanOnNodeDrag: st,
    autoPanOnSelection: ct = !0,
    autoPanSpeed: lt,
    connectionRadius: ut,
    isValidConnection: dt,
    onError: ft,
    style: pt,
    id: mt,
    nodeDragThreshold: ht,
    connectionDragThreshold: gt,
    viewport: _t,
    onViewportChange: vt,
    width: yt,
    height: bt,
    colorMode: xt = `light`,
    debug: St,
    onScroll: Ct,
    ariaLabelConfig: wt,
    zIndexMode: Tt = `basic`,
    ...Et
}, Dt) {
    let Ot = mt || `1`,
        kt = Tf(xt),
        At = (0, q.useCallback)(e => {
            e.currentTarget.scrollTo({
                top: 0,
                left: 0,
                behavior: `instant`
            }), Ct ?.(e)
        }, [Ct]);
    return (0, J.jsx)(`div`, {
        "data-testid": `rf__wrapper`,
        ...Et,
        onScroll: At,
        style: { ...pt,
            ...th
        },
        ref: Dt,
        className: gr([`react-flow`, i, kt]),
        id: mt,
        role: `application`,
        children: (0, J.jsxs)(eh, {
            nodes: e,
            edges: t,
            width: yt,
            height: bt,
            fitView: Ze,
            fitViewOptions: Qe,
            minZoom: he,
            maxZoom: ge,
            nodeOrigin: ue,
            nodeExtent: ye,
            zIndexMode: Tt,
            children: [(0, J.jsx)(Cf, {
                nodes: e,
                edges: t,
                defaultNodes: n,
                defaultEdges: r,
                onConnect: p,
                onConnectStart: m,
                onConnectEnd: h,
                onClickConnectStart: g,
                onClickConnectEnd: _,
                nodesDraggable: K,
                autoPanOnNodeFocus: se,
                nodesConnectable: ce,
                nodesFocusable: le,
                edgesFocusable: de,
                edgesReconnectable: fe,
                elementsSelectable: pe,
                elevateNodesOnSelect: rt,
                elevateEdgesOnSelect: it,
                minZoom: he,
                maxZoom: ge,
                nodeExtent: ye,
                onNodesChange: Ke,
                onEdgesChange: qe,
                snapToGrid: re,
                snapGrid: ie,
                connectionMode: L,
                translateExtent: _e,
                connectOnClick: $e,
                defaultEdgeOptions: nt,
                fitView: Ze,
                fitViewOptions: Qe,
                onNodesDelete: E,
                onEdgesDelete: D,
                onDelete: O,
                onNodeDragStart: C,
                onNodeDrag: w,
                onNodeDragStop: T,
                onSelectionDrag: j,
                onSelectionDragStart: A,
                onSelectionDragStop: M,
                onMove: u,
                onMoveStart: d,
                onMoveEnd: f,
                noPanClassName: Xe,
                nodeOrigin: ue,
                rfId: Ot,
                autoPanOnConnect: ot,
                autoPanOnNodeDrag: st,
                autoPanSpeed: lt,
                onError: ft,
                connectionRadius: ut,
                isValidConnection: dt,
                selectNodesOnDrag: oe,
                nodeDragThreshold: ht,
                connectionDragThreshold: gt,
                onBeforeDelete: I,
                debug: St,
                ariaLabelConfig: wt,
                zIndexMode: Tt
            }), (0, J.jsx)(Ym, {
                onInit: l,
                onNodeClick: s,
                onEdgeClick: c,
                onNodeMouseEnter: v,
                onNodeMouseMove: y,
                onNodeMouseLeave: b,
                onNodeContextMenu: x,
                onNodeDoubleClick: S,
                nodeTypes: a,
                edgeTypes: o,
                connectionLineType: R,
                connectionLineStyle: z,
                connectionLineComponent: B,
                connectionLineContainerStyle: V,
                selectionKeyCode: U,
                selectionOnDrag: ee,
                selectionMode: W,
                deleteKeyCode: H,
                multiSelectionKeyCode: G,
                panActivationKeyCode: te,
                zoomActivationKeyCode: ne,
                onlyRenderVisibleElements: ae,
                defaultViewport: me,
                translateExtent: _e,
                minZoom: he,
                maxZoom: ge,
                preventScrolling: ve,
                zoomOnScroll: xe,
                zoomOnPinch: Se,
                zoomOnDoubleClick: Ee,
                panOnScroll: Ce,
                panOnScrollSpeed: we,
                panOnScrollMode: Te,
                panOnDrag: De,
                autoPanOnSelection: ct,
                onPaneClick: Oe,
                onPaneMouseEnter: ke,
                onPaneMouseMove: Ae,
                onPaneMouseLeave: je,
                onPaneScroll: Me,
                onPaneContextMenu: Ne,
                paneClickDistance: Pe,
                nodeClickDistance: Fe,
                onSelectionContextMenu: N,
                onSelectionStart: P,
                onSelectionEnd: F,
                onReconnect: Le,
                onReconnectStart: Re,
                onReconnectEnd: ze,
                onEdgeContextMenu: Be,
                onEdgeDoubleClick: Ve,
                onEdgeMouseEnter: He,
                onEdgeMouseMove: Ue,
                onEdgeMouseLeave: We,
                reconnectRadius: Ge,
                defaultMarkerColor: be,
                noDragClassName: Je,
                noWheelClassName: Ye,
                noPanClassName: Xe,
                rfId: Ot,
                disableKeyboardA11y: at,
                nodeExtent: ye,
                viewport: _t,
                onViewportChange: vt
            }), (0, J.jsx)(_f, {
                onSelectionChange: k
            }), Ie, (0, J.jsx)(df, {
                proOptions: tt,
                position: et
            }), (0, J.jsx)(cf, {
                rfId: Ot,
                disableKeyboardA11y: at
            })]
        })
    })
}
var rh = Uf(nh);
tl.error014();

function ih({
    dimensions: e,
    lineWidth: t,
    variant: n,
    className: r
}) {
    return (0, J.jsx)(`path`, {
        strokeWidth: t,
        d: `M${e[0]/2} 0 V${e[1]} M0 ${e[1]/2} H${e[0]}`,
        className: gr([`react-flow__background-pattern`, n, r])
    })
}

function ah({
    radius: e,
    className: t
}) {
    return (0, J.jsx)(`circle`, {
        cx: e,
        cy: e,
        r: e,
        className: gr([`react-flow__background-pattern`, `dots`, t])
    })
}
var oh;
(function(e) {
    e.Lines = `lines`, e.Dots = `dots`, e.Cross = `cross`
})(oh ||= {});
var sh = {
        [oh.Dots]: 1,
        [oh.Lines]: 1,
        [oh.Cross]: 6
    },
    ch = e => ({
        transform: e.transform,
        patternId: `pattern-${e.rfId}`
    });

function lh({
    id: e,
    variant: t = oh.Dots,
    gap: n = 20,
    size: r,
    lineWidth: i = 1,
    offset: a = 0,
    color: o,
    bgColor: s,
    style: c,
    className: l,
    patternClassName: u
}) {
    let d = (0, q.useRef)(null),
        {
            transform: f,
            patternId: p
        } = Z(ch, X),
        m = r || sh[t],
        h = t === oh.Dots,
        g = t === oh.Cross,
        _ = Array.isArray(n) ? n : [n, n],
        v = [_[0] * f[2] || 1, _[1] * f[2] || 1],
        y = m * f[2],
        b = Array.isArray(a) ? a : [a, a],
        x = g ? [y, y] : v,
        S = [b[0] * f[2] || 1 + x[0] / 2, b[1] * f[2] || 1 + x[1] / 2],
        C = `${p}${e||``}`;
    return (0, J.jsxs)(`svg`, {
        className: gr([`react-flow__background`, l]),
        style: { ...c,
            ...np,
            "--xy-background-color-props": s,
            "--xy-background-pattern-color-props": o
        },
        ref: d,
        "data-testid": `rf__background`,
        children: [(0, J.jsx)(`pattern`, {
            id: C,
            x: f[0] % v[0],
            y: f[1] % v[1],
            width: v[0],
            height: v[1],
            patternUnits: `userSpaceOnUse`,
            patternTransform: `translate(-${S[0]},-${S[1]})`,
            children: h ? (0, J.jsx)(ah, {
                radius: y / 2,
                className: u
            }) : (0, J.jsx)(ih, {
                dimensions: x,
                lineWidth: i,
                variant: t,
                className: u
            })
        }), (0, J.jsx)(`rect`, {
            x: `0`,
            y: `0`,
            width: `100%`,
            height: `100%`,
            fill: `url(#${C})`
        })]
    })
}
lh.displayName = `Background`;
var uh = (0, q.memo)(lh);

function dh() {
    return (0, J.jsx)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 32 32`,
        children: (0, J.jsx)(`path`, {
            d: `M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z`
        })
    })
}

function fh() {
    return (0, J.jsx)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 32 5`,
        children: (0, J.jsx)(`path`, {
            d: `M0 0h32v4.2H0z`
        })
    })
}

function ph() {
    return (0, J.jsx)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 32 30`,
        children: (0, J.jsx)(`path`, {
            d: `M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z`
        })
    })
}

function mh() {
    return (0, J.jsx)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 25 32`,
        children: (0, J.jsx)(`path`, {
            d: `M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z`
        })
    })
}

function hh() {
    return (0, J.jsx)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 25 32`,
        children: (0, J.jsx)(`path`, {
            d: `M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z`
        })
    })
}

function gh({
    children: e,
    className: t,
    ...n
}) {
    return (0, J.jsx)(`button`, {
        type: `button`,
        className: gr([`react-flow__controls-button`, t]),
        ...n,
        children: e
    })
}
var _h = e => ({
    isInteractive: e.nodesDraggable || e.nodesConnectable || e.elementsSelectable,
    minZoomReached: e.transform[2] <= e.minZoom,
    maxZoomReached: e.transform[2] >= e.maxZoom,
    ariaLabelConfig: e.ariaLabelConfig
});

function vh({
    style: e,
    showZoom: t = !0,
    showFitView: n = !0,
    showInteractive: r = !0,
    fitViewOptions: i,
    onZoomIn: a,
    onZoomOut: o,
    onFitView: s,
    onInteractiveChange: c,
    className: l,
    children: u,
    position: d = `bottom-left`,
    orientation: f = `vertical`,
    "aria-label": p
}) {
    let m = Q(),
        {
            isInteractive: h,
            minZoomReached: g,
            maxZoomReached: _,
            ariaLabelConfig: v
        } = Z(_h, X),
        {
            zoomIn: y,
            zoomOut: b,
            fitView: x
        } = Zf();
    return (0, J.jsxs)(lf, {
        className: gr([`react-flow__controls`, f === `horizontal` ? `horizontal` : `vertical`, l]),
        position: d,
        style: e,
        "data-testid": `rf__controls`,
        "aria-label": p ?? v[`controls.ariaLabel`],
        children: [t && (0, J.jsxs)(J.Fragment, {
            children: [(0, J.jsx)(gh, {
                onClick: () => {
                    y(), a ?.()
                },
                className: `react-flow__controls-zoomin`,
                title: v[`controls.zoomIn.ariaLabel`],
                "aria-label": v[`controls.zoomIn.ariaLabel`],
                disabled: _,
                children: (0, J.jsx)(dh, {})
            }), (0, J.jsx)(gh, {
                onClick: () => {
                    b(), o ?.()
                },
                className: `react-flow__controls-zoomout`,
                title: v[`controls.zoomOut.ariaLabel`],
                "aria-label": v[`controls.zoomOut.ariaLabel`],
                disabled: g,
                children: (0, J.jsx)(fh, {})
            })]
        }), n && (0, J.jsx)(gh, {
            className: `react-flow__controls-fitview`,
            onClick: () => {
                x(i), s ?.()
            },
            title: v[`controls.fitView.ariaLabel`],
            "aria-label": v[`controls.fitView.ariaLabel`],
            children: (0, J.jsx)(ph, {})
        }), r && (0, J.jsx)(gh, {
            className: `react-flow__controls-interactive`,
            onClick: () => {
                m.setState({
                    nodesDraggable: !h,
                    nodesConnectable: !h,
                    elementsSelectable: !h
                }), c ?.(!h)
            },
            title: v[`controls.interactive.ariaLabel`],
            "aria-label": v[`controls.interactive.ariaLabel`],
            children: h ? (0, J.jsx)(hh, {}) : (0, J.jsx)(mh, {})
        }), u]
    })
}
vh.displayName = `Controls`, (0, q.memo)(vh);

function yh({
    id: e,
    x: t,
    y: n,
    width: r,
    height: i,
    style: a,
    color: o,
    strokeColor: s,
    strokeWidth: c,
    className: l,
    borderRadius: u,
    shapeRendering: d,
    selected: f,
    onClick: p
}) {
    let {
        background: m,
        backgroundColor: h
    } = a || {}, g = o || m || h;
    return (0, J.jsx)(`rect`, {
        className: gr([`react-flow__minimap-node`, {
            selected: f
        }, l]),
        x: t,
        y: n,
        rx: u,
        ry: u,
        width: r,
        height: i,
        style: {
            fill: g,
            stroke: s,
            strokeWidth: c
        },
        shapeRendering: d,
        onClick: p ? t => p(t, e) : void 0
    })
}
var bh = (0, q.memo)(yh),
    xh = e => e.nodes.map(e => e.id),
    Sh = e => e instanceof Function ? e : () => e;

function Ch({
    nodeStrokeColor: e,
    nodeColor: t,
    nodeClassName: n = ``,
    nodeBorderRadius: r = 5,
    nodeStrokeWidth: i,
    nodeComponent: a = bh,
    onClick: o
}) {
    let s = Z(xh, X),
        c = Sh(t),
        l = Sh(e),
        u = Sh(n),
        d = typeof window > `u` || window.chrome ? `crispEdges` : `geometricPrecision`;
    return (0, J.jsx)(J.Fragment, {
        children: s.map(e => (0, J.jsx)(Th, {
            id: e,
            nodeColorFunc: c,
            nodeStrokeColorFunc: l,
            nodeClassNameFunc: u,
            nodeBorderRadius: r,
            nodeStrokeWidth: i,
            NodeComponent: a,
            onClick: o,
            shapeRendering: d
        }, e))
    })
}

function wh({
    id: e,
    nodeColorFunc: t,
    nodeStrokeColorFunc: n,
    nodeClassNameFunc: r,
    nodeBorderRadius: i,
    nodeStrokeWidth: a,
    shapeRendering: o,
    NodeComponent: s,
    onClick: c
}) {
    let {
        node: l,
        x: u,
        y: d,
        width: f,
        height: p
    } = Z(t => {
        let n = t.nodeLookup.get(e);
        if (!n) return {
            node: void 0,
            x: 0,
            y: 0,
            width: 0,
            height: 0
        };
        let r = n.internals.userNode,
            {
                x: i,
                y: a
            } = n.internals.positionAbsolute,
            {
                width: o,
                height: s
            } = Xl(r);
        return {
            node: r,
            x: i,
            y: a,
            width: o,
            height: s
        }
    }, X);
    return !l || l.hidden || !Zl(l) ? null : (0, J.jsx)(s, {
        x: u,
        y: d,
        width: f,
        height: p,
        style: l.style,
        selected: !!l.selected,
        className: r(l),
        color: t(l),
        borderRadius: i,
        strokeColor: n(l),
        strokeWidth: a,
        shapeRendering: o,
        onClick: c,
        id: l.id
    })
}
var Th = (0, q.memo)(wh),
    Eh = (0, q.memo)(Ch),
    Dh = 200,
    Oh = 150,
    kh = e => !e.hidden,
    Ah = e => {
        let t = {
            x: -e.transform[0] / e.transform[2],
            y: -e.transform[1] / e.transform[2],
            width: e.width / e.transform[2],
            height: e.height / e.transform[2]
        };
        return {
            viewBB: t,
            boundingRect: e.nodeLookup.size > 0 ? Fl(vl(e.nodeLookup, {
                filter: kh
            }), t) : t,
            rfId: e.rfId,
            panZoom: e.panZoom,
            translateExtent: e.translateExtent,
            flowWidth: e.width,
            flowHeight: e.height,
            ariaLabelConfig: e.ariaLabelConfig
        }
    },
    jh = `react-flow__minimap-desc`;

function Mh({
    style: e,
    className: t,
    nodeStrokeColor: n,
    nodeColor: r,
    nodeClassName: i = ``,
    nodeBorderRadius: a = 5,
    nodeStrokeWidth: o,
    nodeComponent: s,
    bgColor: c,
    maskColor: l,
    maskStrokeColor: u,
    maskStrokeWidth: d,
    position: f = `bottom-right`,
    onClick: p,
    onNodeClick: m,
    pannable: h = !1,
    zoomable: g = !1,
    ariaLabel: _,
    inversePan: v,
    zoomStep: y = 1,
    offsetScale: b = 5
}) {
    let x = Q(),
        S = (0, q.useRef)(null),
        {
            boundingRect: C,
            viewBB: w,
            rfId: T,
            panZoom: E,
            translateExtent: D,
            flowWidth: O,
            flowHeight: k,
            ariaLabelConfig: A
        } = Z(Ah, X),
        j = e ?.width ?? Dh,
        M = e ?.height ?? Oh,
        N = C.width / j,
        P = C.height / M,
        F = Math.max(N, P),
        I = F * j,
        L = F * M,
        R = b * F,
        z = C.x - (I - C.width) / 2 - R,
        B = C.y - (L - C.height) / 2 - R,
        V = I + R * 2,
        H = L + R * 2,
        U = `${jh}-${T}`,
        ee = (0, q.useRef)(0),
        W = (0, q.useRef)();
    ee.current = F, (0, q.useEffect)(() => {
        if (S.current && E) return W.current = md({
            domNode: S.current,
            panZoom: E,
            getTransform: () => x.getState().transform,
            getViewScale: () => ee.current
        }), () => {
            W.current ?.destroy()
        }
    }, [E]), (0, q.useEffect)(() => {
        W.current ?.update({
            translateExtent: D,
            width: O,
            height: k,
            inversePan: v,
            pannable: h,
            zoomStep: y,
            zoomable: g
        })
    }, [h, g, v, y, D, O, k]);
    let te = p ? e => {
            let [t, n] = W.current ?.pointer(e) || [0, 0];
            p(e, {
                x: t,
                y: n
            })
        } : void 0,
        G = m ? (0, q.useCallback)((e, t) => {
            let n = x.getState().nodeLookup.get(t).internals.userNode;
            m(e, n)
        }, []) : void 0,
        ne = _ ?? A[`minimap.ariaLabel`];
    return (0, J.jsx)(lf, {
        position: f,
        style: { ...e,
            "--xy-minimap-background-color-props": typeof c == `string` ? c : void 0,
            "--xy-minimap-mask-background-color-props": typeof l == `string` ? l : void 0,
            "--xy-minimap-mask-stroke-color-props": typeof u == `string` ? u : void 0,
            "--xy-minimap-mask-stroke-width-props": typeof d == `number` ? d * F : void 0,
            "--xy-minimap-node-background-color-props": typeof r == `string` ? r : void 0,
            "--xy-minimap-node-stroke-color-props": typeof n == `string` ? n : void 0,
            "--xy-minimap-node-stroke-width-props": typeof o == `number` ? o : void 0
        },
        className: gr([`react-flow__minimap`, t]),
        "data-testid": `rf__minimap`,
        children: (0, J.jsxs)(`svg`, {
            width: j,
            height: M,
            viewBox: `${z} ${B} ${V} ${H}`,
            className: `react-flow__minimap-svg`,
            role: `img`,
            "aria-labelledby": U,
            ref: S,
            onClick: te,
            children: [ne && (0, J.jsx)(`title`, {
                id: U,
                children: ne
            }), (0, J.jsx)(Eh, {
                onClick: G,
                nodeColor: r,
                nodeStrokeColor: n,
                nodeBorderRadius: a,
                nodeClassName: i,
                nodeStrokeWidth: o,
                nodeComponent: s
            }), (0, J.jsx)(`path`, {
                className: `react-flow__minimap-mask`,
                d: `M${z-R},${B-R}h${V+R*2}v${H+R*2}h${-V-R*2}z
        M${w.x},${w.y}h${w.width}v${w.height}h${-w.width}z`,
                fillRule: `evenodd`,
                pointerEvents: `none`
            })]
        })
    })
}
Mh.displayName = `MiniMap`, (0, q.memo)(Mh);
var Nh = e => t => e ? `${Math.max(1/t.transform[2],1)}` : void 0,
    Ph = {
        [kd.Line]: `right`,
        [kd.Handle]: `bottom-right`
    };

function Fh({
    nodeId: e,
    position: t,
    variant: n = kd.Handle,
    className: r,
    style: i = void 0,
    children: a,
    color: o,
    minWidth: s = 10,
    minHeight: c = 10,
    maxWidth: l = Number.MAX_VALUE,
    maxHeight: u = Number.MAX_VALUE,
    keepAspectRatio: d = !1,
    resizeDirection: f,
    autoScale: p = !0,
    shouldResize: m,
    onResizeStart: h,
    onResize: g,
    onResizeEnd: _
}) {
    let v = gp(),
        y = typeof e == `string` ? e : v,
        b = Q(),
        x = (0, q.useRef)(null),
        S = n === kd.Handle,
        C = Z((0, q.useCallback)(Nh(S && p), [S, p]), X),
        w = (0, q.useRef)(null),
        T = t ?? Ph[n];
    return (0, q.useEffect)(() => {
        if (!(!x.current || !y)) return w.current ||= Bd({
            domNode: x.current,
            nodeId: y,
            getStoreItems: () => {
                let {
                    nodeLookup: e,
                    transform: t,
                    snapGrid: n,
                    snapToGrid: r,
                    nodeOrigin: i,
                    domNode: a
                } = b.getState();
                return {
                    nodeLookup: e,
                    transform: t,
                    snapGrid: n,
                    snapToGrid: r,
                    nodeOrigin: i,
                    paneDomNode: a
                }
            },
            onChange: (e, t) => {
                let {
                    triggerNodeChanges: n,
                    nodeLookup: r,
                    parentLookup: i,
                    nodeOrigin: a
                } = b.getState(), o = [], s = {
                    x: e.x,
                    y: e.y
                }, c = r.get(y);
                if (c && c.expandParent && c.parentId) {
                    let t = c.origin ?? a,
                        n = e.width ?? c.measured.width ?? 0,
                        l = e.height ?? c.measured.height ?? 0,
                        u = qu([{
                            id: c.id,
                            parentId: c.parentId,
                            rect: {
                                width: n,
                                height: l,
                                ...Ql({
                                    x: e.x ?? c.position.x,
                                    y: e.y ?? c.position.y
                                }, {
                                    width: n,
                                    height: l
                                }, c.parentId, r, t)
                            }
                        }], r, i, a);
                    o.push(...u), s.x = e.x ? Math.max(t[0] * n, e.x) : void 0, s.y = e.y ? Math.max(t[1] * l, e.y) : void 0
                }
                if (s.x !== void 0 && s.y !== void 0) {
                    let e = {
                        id: y,
                        type: `position`,
                        position: { ...s
                        }
                    };
                    o.push(e)
                }
                if (e.width !== void 0 && e.height !== void 0) {
                    let t = {
                        id: y,
                        type: `dimensions`,
                        resizing: !0,
                        setAttributes: f ? f === `horizontal` ? `width` : `height` : !0,
                        dimensions: {
                            width: e.width,
                            height: e.height
                        }
                    };
                    o.push(t)
                }
                for (let e of t) {
                    let t = { ...e,
                        type: `position`
                    };
                    o.push(t)
                }
                n(o)
            },
            onEnd: ({
                width: e,
                height: t
            }) => {
                let n = {
                    id: y,
                    type: `dimensions`,
                    resizing: !1,
                    dimensions: {
                        width: e,
                        height: t
                    }
                };
                b.getState().triggerNodeChanges([n])
            }
        }), w.current.update({
            controlPosition: T,
            boundaries: {
                minWidth: s,
                minHeight: c,
                maxWidth: l,
                maxHeight: u
            },
            keepAspectRatio: d,
            resizeDirection: f,
            onResizeStart: h,
            onResize: g,
            onResizeEnd: _,
            shouldResize: m
        }), () => {
            w.current ?.destroy()
        }
    }, [T, s, c, l, u, d, h, g, _, m]), (0, J.jsx)(`div`, {
        className: gr([`react-flow__resize-control`, `nodrag`, ...T.split(`-`), n, r]),
        ref: x,
        style: { ...i,
            scale: C,
            ...o && {
                [S ? `backgroundColor` : `borderColor`]: o
            }
        },
        children: a
    })
}(0, q.memo)(Fh);
var Ih = n(((e, t) => {
        function n() {
            this.__data__ = [], this.size = 0
        }
        t.exports = n
    })),
    Lh = n(((e, t) => {
        function n(e, t) {
            return e === t || e !== e && t !== t
        }
        t.exports = n
    })),
    Rh = n(((e, t) => {
        var n = Lh();

        function r(e, t) {
            for (var r = e.length; r--;)
                if (n(e[r][0], t)) return r;
            return -1
        }
        t.exports = r
    })),
    zh = n(((e, t) => {
        var n = Rh(),
            r = Array.prototype.splice;

        function i(e) {
            var t = this.__data__,
                i = n(t, e);
            return i < 0 ? !1 : (i == t.length - 1 ? t.pop() : r.call(t, i, 1), --this.size, !0)
        }
        t.exports = i
    })),
    Bh = n(((e, t) => {
        var n = Rh();

        function r(e) {
            var t = this.__data__,
                r = n(t, e);
            return r < 0 ? void 0 : t[r][1]
        }
        t.exports = r
    })),
    Vh = n(((e, t) => {
        var n = Rh();

        function r(e) {
            return n(this.__data__, e) > -1
        }
        t.exports = r
    })),
    Hh = n(((e, t) => {
        var n = Rh();

        function r(e, t) {
            var r = this.__data__,
                i = n(r, e);
            return i < 0 ? (++this.size, r.push([e, t])) : r[i][1] = t, this
        }
        t.exports = r
    })),
    Uh = n(((e, t) => {
        var n = Ih(),
            r = zh(),
            i = Bh(),
            a = Vh(),
            o = Hh();

        function s(e) {
            var t = -1,
                n = e == null ? 0 : e.length;
            for (this.clear(); ++t < n;) {
                var r = e[t];
                this.set(r[0], r[1])
            }
        }
        s.prototype.clear = n, s.prototype.delete = r, s.prototype.get = i, s.prototype.has = a, s.prototype.set = o, t.exports = s
    })),
    Wh = n(((e, t) => {
        var n = Uh();

        function r() {
            this.__data__ = new n, this.size = 0
        }
        t.exports = r
    })),
    Gh = n(((e, t) => {
        function n(e) {
            var t = this.__data__,
                n = t.delete(e);
            return this.size = t.size, n
        }
        t.exports = n
    })),
    Kh = n(((e, t) => {
        function n(e) {
            return this.__data__.get(e)
        }
        t.exports = n
    })),
    qh = n(((e, t) => {
        function n(e) {
            return this.__data__.has(e)
        }
        t.exports = n
    })),
    Jh = n(((e, t) => {
        t.exports = typeof global == `object` && global && global.Object === Object && global
    })),
    Yh = n(((e, t) => {
        var n = Jh(),
            r = typeof self == `object` && self && self.Object === Object && self;
        t.exports = n || r || Function(`return this`)()
    })),
    Xh = n(((e, t) => {
        t.exports = Yh().Symbol
    })),
    Zh = n(((e, t) => {
        var n = Xh(),
            r = Object.prototype,
            i = r.hasOwnProperty,
            a = r.toString,
            o = n ? n.toStringTag : void 0;

        function s(e) {
            var t = i.call(e, o),
                n = e[o];
            try {
                e[o] = void 0;
                var r = !0
            } catch {}
            var s = a.call(e);
            return r && (t ? e[o] = n : delete e[o]), s
        }
        t.exports = s
    })),
    Qh = n(((e, t) => {
        var n = Object.prototype.toString;

        function r(e) {
            return n.call(e)
        }
        t.exports = r
    })),
    $h = n(((e, t) => {
        var n = Xh(),
            r = Zh(),
            i = Qh(),
            a = `[object Null]`,
            o = `[object Undefined]`,
            s = n ? n.toStringTag : void 0;

        function c(e) {
            return e == null ? e === void 0 ? o : a : s && s in Object(e) ? r(e) : i(e)
        }
        t.exports = c
    })),
    eg = n(((e, t) => {
        function n(e) {
            var t = typeof e;
            return e != null && (t == `object` || t == `function`)
        }
        t.exports = n
    })),
    tg = n(((e, t) => {
        var n = $h(),
            r = eg(),
            i = `[object AsyncFunction]`,
            a = `[object Function]`,
            o = `[object GeneratorFunction]`,
            s = `[object Proxy]`;

        function c(e) {
            if (!r(e)) return !1;
            var t = n(e);
            return t == a || t == o || t == i || t == s
        }
        t.exports = c
    })),
    ng = n(((e, t) => {
        t.exports = Yh()[`__core-js_shared__`]
    })),
    rg = n(((e, t) => {
        var n = ng(),
            r = function() {
                var e = /[^.]+$/.exec(n && n.keys && n.keys.IE_PROTO || ``);
                return e ? `Symbol(src)_1.` + e : ``
            }();

        function i(e) {
            return !!r && r in e
        }
        t.exports = i
    })),
    ig = n(((e, t) => {
        var n = Function.prototype.toString;

        function r(e) {
            if (e != null) {
                try {
                    return n.call(e)
                } catch {}
                try {
                    return e + ``
                } catch {}
            }
            return ``
        }
        t.exports = r
    })),
    ag = n(((e, t) => {
        var n = tg(),
            r = rg(),
            i = eg(),
            a = ig(),
            o = /[\\^$.*+?()[\]{}|]/g,
            s = /^\[object .+?Constructor\]$/,
            c = Function.prototype,
            l = Object.prototype,
            u = c.toString,
            d = l.hasOwnProperty,
            f = RegExp(`^` + u.call(d).replace(o, `\\$&`).replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, `$1.*?`) + `$`);

        function p(e) {
            return !i(e) || r(e) ? !1 : (n(e) ? f : s).test(a(e))
        }
        t.exports = p
    })),
    og = n(((e, t) => {
        function n(e, t) {
            return e ?.[t]
        }
        t.exports = n
    })),
    sg = n(((e, t) => {
        var n = ag(),
            r = og();

        function i(e, t) {
            var i = r(e, t);
            return n(i) ? i : void 0
        }
        t.exports = i
    })),
    cg = n(((e, t) => {
        t.exports = sg()(Yh(), `Map`)
    })),
    lg = n(((e, t) => {
        t.exports = sg()(Object, `create`)
    })),
    ug = n(((e, t) => {
        var n = lg();

        function r() {
            this.__data__ = n ? n(null) : {}, this.size = 0
        }
        t.exports = r
    })),
    dg = n(((e, t) => {
        function n(e) {
            var t = this.has(e) && delete this.__data__[e];
            return this.size -= +!!t, t
        }
        t.exports = n
    })),
    fg = n(((e, t) => {
        var n = lg(),
            r = `__lodash_hash_undefined__`,
            i = Object.prototype.hasOwnProperty;

        function a(e) {
            var t = this.__data__;
            if (n) {
                var a = t[e];
                return a === r ? void 0 : a
            }
            return i.call(t, e) ? t[e] : void 0
        }
        t.exports = a
    })),
    pg = n(((e, t) => {
        var n = lg(),
            r = Object.prototype.hasOwnProperty;

        function i(e) {
            var t = this.__data__;
            return n ? t[e] !== void 0 : r.call(t, e)
        }
        t.exports = i
    })),
    mg = n(((e, t) => {
        var n = lg(),
            r = `__lodash_hash_undefined__`;

        function i(e, t) {
            var i = this.__data__;
            return this.size += +!this.has(e), i[e] = n && t === void 0 ? r : t, this
        }
        t.exports = i
    })),
    hg = n(((e, t) => {
        var n = ug(),
            r = dg(),
            i = fg(),
            a = pg(),
            o = mg();

        function s(e) {
            var t = -1,
                n = e == null ? 0 : e.length;
            for (this.clear(); ++t < n;) {
                var r = e[t];
                this.set(r[0], r[1])
            }
        }
        s.prototype.clear = n, s.prototype.delete = r, s.prototype.get = i, s.prototype.has = a, s.prototype.set = o, t.exports = s
    })),
    gg = n(((e, t) => {
        var n = hg(),
            r = Uh(),
            i = cg();

        function a() {
            this.size = 0, this.__data__ = {
                hash: new n,
                map: new(i || r),
                string: new n
            }
        }
        t.exports = a
    })),
    _g = n(((e, t) => {
        function n(e) {
            var t = typeof e;
            return t == `string` || t == `number` || t == `symbol` || t == `boolean` ? e !== `__proto__` : e === null
        }
        t.exports = n
    })),
    vg = n(((e, t) => {
        var n = _g();

        function r(e, t) {
            var r = e.__data__;
            return n(t) ? r[typeof t == `string` ? `string` : `hash`] : r.map
        }
        t.exports = r
    })),
    yg = n(((e, t) => {
        var n = vg();

        function r(e) {
            var t = n(this, e).delete(e);
            return this.size -= +!!t, t
        }
        t.exports = r
    })),
    bg = n(((e, t) => {
        var n = vg();

        function r(e) {
            return n(this, e).get(e)
        }
        t.exports = r
    })),
    xg = n(((e, t) => {
        var n = vg();

        function r(e) {
            return n(this, e).has(e)
        }
        t.exports = r
    })),
    Sg = n(((e, t) => {
        var n = vg();

        function r(e, t) {
            var r = n(this, e),
                i = r.size;
            return r.set(e, t), this.size += r.size == i ? 0 : 1, this
        }
        t.exports = r
    })),
    Cg = n(((e, t) => {
        var n = gg(),
            r = yg(),
            i = bg(),
            a = xg(),
            o = Sg();

        function s(e) {
            var t = -1,
                n = e == null ? 0 : e.length;
            for (this.clear(); ++t < n;) {
                var r = e[t];
                this.set(r[0], r[1])
            }
        }
        s.prototype.clear = n, s.prototype.delete = r, s.prototype.get = i, s.prototype.has = a, s.prototype.set = o, t.exports = s
    })),
    wg = n(((e, t) => {
        var n = Uh(),
            r = cg(),
            i = Cg(),
            a = 200;

        function o(e, t) {
            var o = this.__data__;
            if (o instanceof n) {
                var s = o.__data__;
                if (!r || s.length < a - 1) return s.push([e, t]), this.size = ++o.size, this;
                o = this.__data__ = new i(s)
            }
            return o.set(e, t), this.size = o.size, this
        }
        t.exports = o
    })),
    Tg = n(((e, t) => {
        var n = Uh(),
            r = Wh(),
            i = Gh(),
            a = Kh(),
            o = qh(),
            s = wg();

        function c(e) {
            var t = this.__data__ = new n(e);
            this.size = t.size
        }
        c.prototype.clear = r, c.prototype.delete = i, c.prototype.get = a, c.prototype.has = o, c.prototype.set = s, t.exports = c
    })),
    Eg = n(((e, t) => {
        function n(e, t) {
            for (var n = -1, r = e == null ? 0 : e.length; ++n < r && t(e[n], n, e) !== !1;);
            return e
        }
        t.exports = n
    })),
    Dg = n(((e, t) => {
        var n = sg();
        t.exports = function() {
            try {
                var e = n(Object, `defineProperty`);
                return e({}, ``, {}), e
            } catch {}
        }()
    })),
    Og = n(((e, t) => {
        var n = Dg();

        function r(e, t, r) {
            t == `__proto__` && n ? n(e, t, {
                configurable: !0,
                enumerable: !0,
                value: r,
                writable: !0
            }) : e[t] = r
        }
        t.exports = r
    })),
    kg = n(((e, t) => {
        var n = Og(),
            r = Lh(),
            i = Object.prototype.hasOwnProperty;

        function a(e, t, a) {
            var o = e[t];
            (!(i.call(e, t) && r(o, a)) || a === void 0 && !(t in e)) && n(e, t, a)
        }
        t.exports = a
    })),
    Ag = n(((e, t) => {
        var n = kg(),
            r = Og();

        function i(e, t, i, a) {
            var o = !i;
            i ||= {};
            for (var s = -1, c = t.length; ++s < c;) {
                var l = t[s],
                    u = a ? a(i[l], e[l], l, i, e) : void 0;
                u === void 0 && (u = e[l]), o ? r(i, l, u) : n(i, l, u)
            }
            return i
        }
        t.exports = i
    })),
    jg = n(((e, t) => {
        function n(e, t) {
            for (var n = -1, r = Array(e); ++n < e;) r[n] = t(n);
            return r
        }
        t.exports = n
    })),
    Mg = n(((e, t) => {
        function n(e) {
            return typeof e == `object` && !!e
        }
        t.exports = n
    })),
    Ng = n(((e, t) => {
        var n = $h(),
            r = Mg(),
            i = `[object Arguments]`;

        function a(e) {
            return r(e) && n(e) == i
        }
        t.exports = a
    })),
    Pg = n(((e, t) => {
        var n = Ng(),
            r = Mg(),
            i = Object.prototype,
            a = i.hasOwnProperty,
            o = i.propertyIsEnumerable;
        t.exports = n(function() {
            return arguments
        }()) ? n : function(e) {
            return r(e) && a.call(e, `callee`) && !o.call(e, `callee`)
        }
    })),
    Fg = n(((e, t) => {
        t.exports = Array.isArray
    })),
    Ig = n(((e, t) => {
        function n() {
            return !1
        }
        t.exports = n
    })),
    Lg = n(((e, t) => {
        var n = Yh(),
            r = Ig(),
            i = typeof e == `object` && e && !e.nodeType && e,
            a = i && typeof t == `object` && t && !t.nodeType && t,
            o = a && a.exports === i ? n.Buffer : void 0;
        t.exports = (o ? o.isBuffer : void 0) || r
    })),
    Rg = n(((e, t) => {
        var n = 9007199254740991,
            r = /^(?:0|[1-9]\d*)$/;

        function i(e, t) {
            var i = typeof e;
            return t ??= n, !!t && (i == `number` || i != `symbol` && r.test(e)) && e > -1 && e % 1 == 0 && e < t
        }
        t.exports = i
    })),
    zg = n(((e, t) => {
        var n = 9007199254740991;

        function r(e) {
            return typeof e == `number` && e > -1 && e % 1 == 0 && e <= n
        }
        t.exports = r
    })),
    Bg = n(((e, t) => {
        var n = $h(),
            r = zg(),
            i = Mg(),
            a = `[object Arguments]`,
            o = `[object Array]`,
            s = `[object Boolean]`,
            c = `[object Date]`,
            l = `[object Error]`,
            u = `[object Function]`,
            d = `[object Map]`,
            f = `[object Number]`,
            p = `[object Object]`,
            m = `[object RegExp]`,
            h = `[object Set]`,
            g = `[object String]`,
            _ = `[object WeakMap]`,
            v = `[object ArrayBuffer]`,
            y = `[object DataView]`,
            b = `[object Float32Array]`,
            x = `[object Float64Array]`,
            S = `[object Int8Array]`,
            C = `[object Int16Array]`,
            w = `[object Int32Array]`,
            T = `[object Uint8Array]`,
            E = `[object Uint8ClampedArray]`,
            D = `[object Uint16Array]`,
            O = `[object Uint32Array]`,
            k = {};
        k[b] = k[x] = k[S] = k[C] = k[w] = k[T] = k[E] = k[D] = k[O] = !0, k[a] = k[o] = k[v] = k[s] = k[y] = k[c] = k[l] = k[u] = k[d] = k[f] = k[p] = k[m] = k[h] = k[g] = k[_] = !1;

        function A(e) {
            return i(e) && r(e.length) && !!k[n(e)]
        }
        t.exports = A
    })),
    Vg = n(((e, t) => {
        function n(e) {
            return function(t) {
                return e(t)
            }
        }
        t.exports = n
    })),
    Hg = n(((e, t) => {
        var n = Jh(),
            r = typeof e == `object` && e && !e.nodeType && e,
            i = r && typeof t == `object` && t && !t.nodeType && t,
            a = i && i.exports === r && n.process;
        t.exports = function() {
            try {
                return i && i.require && i.require(`util`).types || a && a.binding && a.binding(`util`)
            } catch {}
        }()
    })),
    Ug = n(((e, t) => {
        var n = Bg(),
            r = Vg(),
            i = Hg(),
            a = i && i.isTypedArray;
        t.exports = a ? r(a) : n
    })),
    Wg = n(((e, t) => {
        var n = jg(),
            r = Pg(),
            i = Fg(),
            a = Lg(),
            o = Rg(),
            s = Ug(),
            c = Object.prototype.hasOwnProperty;

        function l(e, t) {
            var l = i(e),
                u = !l && r(e),
                d = !l && !u && a(e),
                f = !l && !u && !d && s(e),
                p = l || u || d || f,
                m = p ? n(e.length, String) : [],
                h = m.length;
            for (var g in e)(t || c.call(e, g)) && !(p && (g == `length` || d && (g == `offset` || g == `parent`) || f && (g == `buffer` || g == `byteLength` || g == `byteOffset`) || o(g, h))) && m.push(g);
            return m
        }
        t.exports = l
    })),
    Gg = n(((e, t) => {
        var n = Object.prototype;

        function r(e) {
            var t = e && e.constructor;
            return e === (typeof t == `function` && t.prototype || n)
        }
        t.exports = r
    })),
    Kg = n(((e, t) => {
        function n(e, t) {
            return function(n) {
                return e(t(n))
            }
        }
        t.exports = n
    })),
    qg = n(((e, t) => {
        t.exports = Kg()(Object.keys, Object)
    })),
    Jg = n(((e, t) => {
        var n = Gg(),
            r = qg(),
            i = Object.prototype.hasOwnProperty;

        function a(e) {
            if (!n(e)) return r(e);
            var t = [];
            for (var a in Object(e)) i.call(e, a) && a != `constructor` && t.push(a);
            return t
        }
        t.exports = a
    })),
    Yg = n(((e, t) => {
        var n = tg(),
            r = zg();

        function i(e) {
            return e != null && r(e.length) && !n(e)
        }
        t.exports = i
    })),
    Xg = n(((e, t) => {
        var n = Wg(),
            r = Jg(),
            i = Yg();

        function a(e) {
            return i(e) ? n(e) : r(e)
        }
        t.exports = a
    })),
    Zg = n(((e, t) => {
        var n = Ag(),
            r = Xg();

        function i(e, t) {
            return e && n(t, r(t), e)
        }
        t.exports = i
    })),
    Qg = n(((e, t) => {
        function n(e) {
            var t = [];
            if (e != null)
                for (var n in Object(e)) t.push(n);
            return t
        }
        t.exports = n
    })),
    $g = n(((e, t) => {
        var n = eg(),
            r = Gg(),
            i = Qg(),
            a = Object.prototype.hasOwnProperty;

        function o(e) {
            if (!n(e)) return i(e);
            var t = r(e),
                o = [];
            for (var s in e) s == `constructor` && (t || !a.call(e, s)) || o.push(s);
            return o
        }
        t.exports = o
    })),
    e_ = n(((e, t) => {
        var n = Wg(),
            r = $g(),
            i = Yg();

        function a(e) {
            return i(e) ? n(e, !0) : r(e)
        }
        t.exports = a
    })),
    t_ = n(((e, t) => {
        var n = Ag(),
            r = e_();

        function i(e, t) {
            return e && n(t, r(t), e)
        }
        t.exports = i
    })),
    n_ = n(((e, t) => {
        var n = Yh(),
            r = typeof e == `object` && e && !e.nodeType && e,
            i = r && typeof t == `object` && t && !t.nodeType && t,
            a = i && i.exports === r ? n.Buffer : void 0,
            o = a ? a.allocUnsafe : void 0;

        function s(e, t) {
            if (t) return e.slice();
            var n = e.length,
                r = o ? o(n) : new e.constructor(n);
            return e.copy(r), r
        }
        t.exports = s
    })),
    r_ = n(((e, t) => {
        function n(e, t) {
            var n = -1,
                r = e.length;
            for (t ||= Array(r); ++n < r;) t[n] = e[n];
            return t
        }
        t.exports = n
    })),
    i_ = n(((e, t) => {
        function n(e, t) {
            for (var n = -1, r = e == null ? 0 : e.length, i = 0, a = []; ++n < r;) {
                var o = e[n];
                t(o, n, e) && (a[i++] = o)
            }
            return a
        }
        t.exports = n
    })),
    a_ = n(((e, t) => {
        function n() {
            return []
        }
        t.exports = n
    })),
    o_ = n(((e, t) => {
        var n = i_(),
            r = a_(),
            i = Object.prototype.propertyIsEnumerable,
            a = Object.getOwnPropertySymbols;
        t.exports = a ? function(e) {
            return e == null ? [] : (e = Object(e), n(a(e), function(t) {
                return i.call(e, t)
            }))
        } : r
    })),
    s_ = n(((e, t) => {
        var n = Ag(),
            r = o_();

        function i(e, t) {
            return n(e, r(e), t)
        }
        t.exports = i
    })),
    c_ = n(((e, t) => {
        function n(e, t) {
            for (var n = -1, r = t.length, i = e.length; ++n < r;) e[i + n] = t[n];
            return e
        }
        t.exports = n
    })),
    l_ = n(((e, t) => {
        t.exports = Kg()(Object.getPrototypeOf, Object)
    })),
    u_ = n(((e, t) => {
        var n = c_(),
            r = l_(),
            i = o_(),
            a = a_();
        t.exports = Object.getOwnPropertySymbols ? function(e) {
            for (var t = []; e;) n(t, i(e)), e = r(e);
            return t
        } : a
    })),
    d_ = n(((e, t) => {
        var n = Ag(),
            r = u_();

        function i(e, t) {
            return n(e, r(e), t)
        }
        t.exports = i
    })),
    f_ = n(((e, t) => {
        var n = c_(),
            r = Fg();

        function i(e, t, i) {
            var a = t(e);
            return r(e) ? a : n(a, i(e))
        }
        t.exports = i
    })),
    p_ = n(((e, t) => {
        var n = f_(),
            r = o_(),
            i = Xg();

        function a(e) {
            return n(e, i, r)
        }
        t.exports = a
    })),
    m_ = n(((e, t) => {
        var n = f_(),
            r = u_(),
            i = e_();

        function a(e) {
            return n(e, i, r)
        }
        t.exports = a
    })),
    h_ = n(((e, t) => {
        t.exports = sg()(Yh(), `DataView`)
    })),
    g_ = n(((e, t) => {
        t.exports = sg()(Yh(), `Promise`)
    })),
    __ = n(((e, t) => {
        t.exports = sg()(Yh(), `Set`)
    })),
    v_ = n(((e, t) => {
        t.exports = sg()(Yh(), `WeakMap`)
    })),
    y_ = n(((e, t) => {
        var n = h_(),
            r = cg(),
            i = g_(),
            a = __(),
            o = v_(),
            s = $h(),
            c = ig(),
            l = `[object Map]`,
            u = `[object Object]`,
            d = `[object Promise]`,
            f = `[object Set]`,
            p = `[object WeakMap]`,
            m = `[object DataView]`,
            h = c(n),
            g = c(r),
            _ = c(i),
            v = c(a),
            y = c(o),
            b = s;
        (n && b(new n(new ArrayBuffer(1))) != m || r && b(new r) != l || i && b(i.resolve()) != d || a && b(new a) != f || o && b(new o) != p) && (b = function(e) {
            var t = s(e),
                n = t == u ? e.constructor : void 0,
                r = n ? c(n) : ``;
            if (r) switch (r) {
                case h:
                    return m;
                case g:
                    return l;
                case _:
                    return d;
                case v:
                    return f;
                case y:
                    return p
            }
            return t
        }), t.exports = b
    })),
    b_ = n(((e, t) => {
        var n = Object.prototype.hasOwnProperty;

        function r(e) {
            var t = e.length,
                r = new e.constructor(t);
            return t && typeof e[0] == `string` && n.call(e, `index`) && (r.index = e.index, r.input = e.input), r
        }
        t.exports = r
    })),
    x_ = n(((e, t) => {
        t.exports = Yh().Uint8Array
    })),
    S_ = n(((e, t) => {
        var n = x_();

        function r(e) {
            var t = new e.constructor(e.byteLength);
            return new n(t).set(new n(e)), t
        }
        t.exports = r
    })),
    C_ = n(((e, t) => {
        var n = S_();

        function r(e, t) {
            var r = t ? n(e.buffer) : e.buffer;
            return new e.constructor(r, e.byteOffset, e.byteLength)
        }
        t.exports = r
    })),
    w_ = n(((e, t) => {
        var n = /\w*$/;

        function r(e) {
            var t = new e.constructor(e.source, n.exec(e));
            return t.lastIndex = e.lastIndex, t
        }
        t.exports = r
    })),
    T_ = n(((e, t) => {
        var n = Xh(),
            r = n ? n.prototype : void 0,
            i = r ? r.valueOf : void 0;

        function a(e) {
            return i ? Object(i.call(e)) : {}
        }
        t.exports = a
    })),
    E_ = n(((e, t) => {
        var n = S_();

        function r(e, t) {
            var r = t ? n(e.buffer) : e.buffer;
            return new e.constructor(r, e.byteOffset, e.length)
        }
        t.exports = r
    })),
    D_ = n(((e, t) => {
        var n = S_(),
            r = C_(),
            i = w_(),
            a = T_(),
            o = E_(),
            s = `[object Boolean]`,
            c = `[object Date]`,
            l = `[object Map]`,
            u = `[object Number]`,
            d = `[object RegExp]`,
            f = `[object Set]`,
            p = `[object String]`,
            m = `[object Symbol]`,
            h = `[object ArrayBuffer]`,
            g = `[object DataView]`,
            _ = `[object Float32Array]`,
            v = `[object Float64Array]`,
            y = `[object Int8Array]`,
            b = `[object Int16Array]`,
            x = `[object Int32Array]`,
            S = `[object Uint8Array]`,
            C = `[object Uint8ClampedArray]`,
            w = `[object Uint16Array]`,
            T = `[object Uint32Array]`;

        function E(e, t, E) {
            var D = e.constructor;
            switch (t) {
                case h:
                    return n(e);
                case s:
                case c:
                    return new D(+e);
                case g:
                    return r(e, E);
                case _:
                case v:
                case y:
                case b:
                case x:
                case S:
                case C:
                case w:
                case T:
                    return o(e, E);
                case l:
                    return new D;
                case u:
                case p:
                    return new D(e);
                case d:
                    return i(e);
                case f:
                    return new D;
                case m:
                    return a(e)
            }
        }
        t.exports = E
    })),
    O_ = n(((e, t) => {
        var n = eg(),
            r = Object.create;
        t.exports = function() {
            function e() {}
            return function(t) {
                if (!n(t)) return {};
                if (r) return r(t);
                e.prototype = t;
                var i = new e;
                return e.prototype = void 0, i
            }
        }()
    })),
    k_ = n(((e, t) => {
        var n = O_(),
            r = l_(),
            i = Gg();

        function a(e) {
            return typeof e.constructor == `function` && !i(e) ? n(r(e)) : {}
        }
        t.exports = a
    })),
    A_ = n(((e, t) => {
        var n = y_(),
            r = Mg(),
            i = `[object Map]`;

        function a(e) {
            return r(e) && n(e) == i
        }
        t.exports = a
    })),
    j_ = n(((e, t) => {
        var n = A_(),
            r = Vg(),
            i = Hg(),
            a = i && i.isMap;
        t.exports = a ? r(a) : n
    })),
    M_ = n(((e, t) => {
        var n = y_(),
            r = Mg(),
            i = `[object Set]`;

        function a(e) {
            return r(e) && n(e) == i
        }
        t.exports = a
    })),
    N_ = n(((e, t) => {
        var n = M_(),
            r = Vg(),
            i = Hg(),
            a = i && i.isSet;
        t.exports = a ? r(a) : n
    })),
    P_ = n(((e, t) => {
        var n = Tg(),
            r = Eg(),
            i = kg(),
            a = Zg(),
            o = t_(),
            s = n_(),
            c = r_(),
            l = s_(),
            u = d_(),
            d = p_(),
            f = m_(),
            p = y_(),
            m = b_(),
            h = D_(),
            g = k_(),
            _ = Fg(),
            v = Lg(),
            y = j_(),
            b = eg(),
            x = N_(),
            S = Xg(),
            C = e_(),
            w = 1,
            T = 2,
            E = 4,
            D = `[object Arguments]`,
            O = `[object Array]`,
            k = `[object Boolean]`,
            A = `[object Date]`,
            j = `[object Error]`,
            M = `[object Function]`,
            N = `[object GeneratorFunction]`,
            P = `[object Map]`,
            F = `[object Number]`,
            I = `[object Object]`,
            L = `[object RegExp]`,
            R = `[object Set]`,
            z = `[object String]`,
            B = `[object Symbol]`,
            V = `[object WeakMap]`,
            H = `[object ArrayBuffer]`,
            U = `[object DataView]`,
            ee = `[object Float32Array]`,
            W = `[object Float64Array]`,
            te = `[object Int8Array]`,
            G = `[object Int16Array]`,
            ne = `[object Int32Array]`,
            re = `[object Uint8Array]`,
            ie = `[object Uint8ClampedArray]`,
            ae = `[object Uint16Array]`,
            oe = `[object Uint32Array]`,
            K = {};
        K[D] = K[O] = K[H] = K[U] = K[k] = K[A] = K[ee] = K[W] = K[te] = K[G] = K[ne] = K[P] = K[F] = K[I] = K[L] = K[R] = K[z] = K[B] = K[re] = K[ie] = K[ae] = K[oe] = !0, K[j] = K[M] = K[V] = !1;

        function se(e, t, O, k, A, j) {
            var P, F = t & w,
                L = t & T,
                R = t & E;
            if (O && (P = A ? O(e, k, A, j) : O(e)), P !== void 0) return P;
            if (!b(e)) return e;
            var z = _(e);
            if (z) {
                if (P = m(e), !F) return c(e, P)
            } else {
                var B = p(e),
                    V = B == M || B == N;
                if (v(e)) return s(e, F);
                if (B == I || B == D || V && !A) {
                    if (P = L || V ? {} : g(e), !F) return L ? u(e, o(P, e)) : l(e, a(P, e))
                } else {
                    if (!K[B]) return A ? e : {};
                    P = h(e, B, F)
                }
            }
            j ||= new n;
            var H = j.get(e);
            if (H) return H;
            j.set(e, P), x(e) ? e.forEach(function(n) {
                P.add(se(n, t, O, n, e, j))
            }) : y(e) && e.forEach(function(n, r) {
                P.set(r, se(n, t, O, r, e, j))
            });
            var U = z ? void 0 : (R ? L ? f : d : L ? C : S)(e);
            return r(U || e, function(n, r) {
                U && (r = n, n = e[r]), i(P, r, se(n, t, O, r, e, j))
            }), P
        }
        t.exports = se
    })),
    F_ = n(((e, t) => {
        var n = P_(),
            r = 4;

        function i(e) {
            return n(e, r)
        }
        t.exports = i
    })),
    I_ = n(((e, t) => {
        function n(e) {
            return function() {
                return e
            }
        }
        t.exports = n
    })),
    L_ = n(((e, t) => {
        function n(e) {
            return function(t, n, r) {
                for (var i = -1, a = Object(t), o = r(t), s = o.length; s--;) {
                    var c = o[e ? s : ++i];
                    if (n(a[c], c, a) === !1) break
                }
                return t
            }
        }
        t.exports = n
    })),
    R_ = n(((e, t) => {
        t.exports = L_()()
    })),
    z_ = n(((e, t) => {
        var n = R_(),
            r = Xg();

        function i(e, t) {
            return e && n(e, t, r)
        }
        t.exports = i
    })),
    B_ = n(((e, t) => {
        var n = Yg();

        function r(e, t) {
            return function(r, i) {
                if (r == null) return r;
                if (!n(r)) return e(r, i);
                for (var a = r.length, o = t ? a : -1, s = Object(r);
                    (t ? o-- : ++o < a) && i(s[o], o, s) !== !1;);
                return r
            }
        }
        t.exports = r
    })),
    V_ = n(((e, t) => {
        var n = z_();
        t.exports = B_()(n)
    })),
    H_ = n(((e, t) => {
        function n(e) {
            return e
        }
        t.exports = n
    })),
    U_ = n(((e, t) => {
        var n = H_();

        function r(e) {
            return typeof e == `function` ? e : n
        }
        t.exports = r
    })),
    W_ = n(((e, t) => {
        var n = Eg(),
            r = V_(),
            i = U_(),
            a = Fg();

        function o(e, t) {
            return (a(e) ? n : r)(e, i(t))
        }
        t.exports = o
    })),
    G_ = n(((e, t) => {
        t.exports = W_()
    })),
    K_ = n(((e, t) => {
        var n = V_();

        function r(e, t) {
            var r = [];
            return n(e, function(e, n, i) {
                t(e, n, i) && r.push(e)
            }), r
        }
        t.exports = r
    })),
    q_ = n(((e, t) => {
        var n = `__lodash_hash_undefined__`;

        function r(e) {
            return this.__data__.set(e, n), this
        }
        t.exports = r
    })),
    J_ = n(((e, t) => {
        function n(e) {
            return this.__data__.has(e)
        }
        t.exports = n
    })),
    Y_ = n(((e, t) => {
        var n = Cg(),
            r = q_(),
            i = J_();

        function a(e) {
            var t = -1,
                r = e == null ? 0 : e.length;
            for (this.__data__ = new n; ++t < r;) this.add(e[t])
        }
        a.prototype.add = a.prototype.push = r, a.prototype.has = i, t.exports = a
    })),
    X_ = n(((e, t) => {
        function n(e, t) {
            for (var n = -1, r = e == null ? 0 : e.length; ++n < r;)
                if (t(e[n], n, e)) return !0;
            return !1
        }
        t.exports = n
    })),
    Z_ = n(((e, t) => {
        function n(e, t) {
            return e.has(t)
        }
        t.exports = n
    })),
    Q_ = n(((e, t) => {
        var n = Y_(),
            r = X_(),
            i = Z_(),
            a = 1,
            o = 2;

        function s(e, t, s, c, l, u) {
            var d = s & a,
                f = e.length,
                p = t.length;
            if (f != p && !(d && p > f)) return !1;
            var m = u.get(e),
                h = u.get(t);
            if (m && h) return m == t && h == e;
            var g = -1,
                _ = !0,
                v = s & o ? new n : void 0;
            for (u.set(e, t), u.set(t, e); ++g < f;) {
                var y = e[g],
                    b = t[g];
                if (c) var x = d ? c(b, y, g, t, e, u) : c(y, b, g, e, t, u);
                if (x !== void 0) {
                    if (x) continue;
                    _ = !1;
                    break
                }
                if (v) {
                    if (!r(t, function(e, t) {
                            if (!i(v, t) && (y === e || l(y, e, s, c, u))) return v.push(t)
                        })) {
                        _ = !1;
                        break
                    }
                } else if (!(y === b || l(y, b, s, c, u))) {
                    _ = !1;
                    break
                }
            }
            return u.delete(e), u.delete(t), _
        }
        t.exports = s
    })),
    $_ = n(((e, t) => {
        function n(e) {
            var t = -1,
                n = Array(e.size);
            return e.forEach(function(e, r) {
                n[++t] = [r, e]
            }), n
        }
        t.exports = n
    })),
    ev = n(((e, t) => {
        function n(e) {
            var t = -1,
                n = Array(e.size);
            return e.forEach(function(e) {
                n[++t] = e
            }), n
        }
        t.exports = n
    })),
    tv = n(((e, t) => {
        var n = Xh(),
            r = x_(),
            i = Lh(),
            a = Q_(),
            o = $_(),
            s = ev(),
            c = 1,
            l = 2,
            u = `[object Boolean]`,
            d = `[object Date]`,
            f = `[object Error]`,
            p = `[object Map]`,
            m = `[object Number]`,
            h = `[object RegExp]`,
            g = `[object Set]`,
            _ = `[object String]`,
            v = `[object Symbol]`,
            y = `[object ArrayBuffer]`,
            b = `[object DataView]`,
            x = n ? n.prototype : void 0,
            S = x ? x.valueOf : void 0;

        function C(e, t, n, x, C, w, T) {
            switch (n) {
                case b:
                    if (e.byteLength != t.byteLength || e.byteOffset != t.byteOffset) return !1;
                    e = e.buffer, t = t.buffer;
                case y:
                    return !(e.byteLength != t.byteLength || !w(new r(e), new r(t)));
                case u:
                case d:
                case m:
                    return i(+e, +t);
                case f:
                    return e.name == t.name && e.message == t.message;
                case h:
                case _:
                    return e == t + ``;
                case p:
                    var E = o;
                case g:
                    var D = x & c;
                    if (E ||= s, e.size != t.size && !D) return !1;
                    var O = T.get(e);
                    if (O) return O == t;
                    x |= l, T.set(e, t);
                    var k = a(E(e), E(t), x, C, w, T);
                    return T.delete(e), k;
                case v:
                    if (S) return S.call(e) == S.call(t)
            }
            return !1
        }
        t.exports = C
    })),
    nv = n(((e, t) => {
        var n = p_(),
            r = 1,
            i = Object.prototype.hasOwnProperty;

        function a(e, t, a, o, s, c) {
            var l = a & r,
                u = n(e),
                d = u.length;
            if (d != n(t).length && !l) return !1;
            for (var f = d; f--;) {
                var p = u[f];
                if (!(l ? p in t : i.call(t, p))) return !1
            }
            var m = c.get(e),
                h = c.get(t);
            if (m && h) return m == t && h == e;
            var g = !0;
            c.set(e, t), c.set(t, e);
            for (var _ = l; ++f < d;) {
                p = u[f];
                var v = e[p],
                    y = t[p];
                if (o) var b = l ? o(y, v, p, t, e, c) : o(v, y, p, e, t, c);
                if (!(b === void 0 ? v === y || s(v, y, a, o, c) : b)) {
                    g = !1;
                    break
                }
                _ ||= p == `constructor`
            }
            if (g && !_) {
                var x = e.constructor,
                    S = t.constructor;
                x != S && `constructor` in e && `constructor` in t && !(typeof x == `function` && x instanceof x && typeof S == `function` && S instanceof S) && (g = !1)
            }
            return c.delete(e), c.delete(t), g
        }
        t.exports = a
    })),
    rv = n(((e, t) => {
        var n = Tg(),
            r = Q_(),
            i = tv(),
            a = nv(),
            o = y_(),
            s = Fg(),
            c = Lg(),
            l = Ug(),
            u = 1,
            d = `[object Arguments]`,
            f = `[object Array]`,
            p = `[object Object]`,
            m = Object.prototype.hasOwnProperty;

        function h(e, t, h, g, _, v) {
            var y = s(e),
                b = s(t),
                x = y ? f : o(e),
                S = b ? f : o(t);
            x = x == d ? p : x, S = S == d ? p : S;
            var C = x == p,
                w = S == p,
                T = x == S;
            if (T && c(e)) {
                if (!c(t)) return !1;
                y = !0, C = !1
            }
            if (T && !C) return v ||= new n, y || l(e) ? r(e, t, h, g, _, v) : i(e, t, x, h, g, _, v);
            if (!(h & u)) {
                var E = C && m.call(e, `__wrapped__`),
                    D = w && m.call(t, `__wrapped__`);
                if (E || D) {
                    var O = E ? e.value() : e,
                        k = D ? t.value() : t;
                    return v ||= new n, _(O, k, h, g, v)
                }
            }
            return T ? (v ||= new n, a(e, t, h, g, _, v)) : !1
        }
        t.exports = h
    })),
    iv = n(((e, t) => {
        var n = rv(),
            r = Mg();

        function i(e, t, a, o, s) {
            return e === t ? !0 : e == null || t == null || !r(e) && !r(t) ? e !== e && t !== t : n(e, t, a, o, i, s)
        }
        t.exports = i
    })),
    av = n(((e, t) => {
        var n = Tg(),
            r = iv(),
            i = 1,
            a = 2;

        function o(e, t, o, s) {
            var c = o.length,
                l = c,
                u = !s;
            if (e == null) return !l;
            for (e = Object(e); c--;) {
                var d = o[c];
                if (u && d[2] ? d[1] !== e[d[0]] : !(d[0] in e)) return !1
            }
            for (; ++c < l;) {
                d = o[c];
                var f = d[0],
                    p = e[f],
                    m = d[1];
                if (u && d[2]) {
                    if (p === void 0 && !(f in e)) return !1
                } else {
                    var h = new n;
                    if (s) var g = s(p, m, f, e, t, h);
                    if (!(g === void 0 ? r(m, p, i | a, s, h) : g)) return !1
                }
            }
            return !0
        }
        t.exports = o
    })),
    ov = n(((e, t) => {
        var n = eg();

        function r(e) {
            return e === e && !n(e)
        }
        t.exports = r
    })),
    sv = n(((e, t) => {
        var n = ov(),
            r = Xg();

        function i(e) {
            for (var t = r(e), i = t.length; i--;) {
                var a = t[i],
                    o = e[a];
                t[i] = [a, o, n(o)]
            }
            return t
        }
        t.exports = i
    })),
    cv = n(((e, t) => {
        function n(e, t) {
            return function(n) {
                return n == null ? !1 : n[e] === t && (t !== void 0 || e in Object(n))
            }
        }
        t.exports = n
    })),
    lv = n(((e, t) => {
        var n = av(),
            r = sv(),
            i = cv();

        function a(e) {
            var t = r(e);
            return t.length == 1 && t[0][2] ? i(t[0][0], t[0][1]) : function(r) {
                return r === e || n(r, e, t)
            }
        }
        t.exports = a
    })),
    uv = n(((e, t) => {
        var n = $h(),
            r = Mg(),
            i = `[object Symbol]`;

        function a(e) {
            return typeof e == `symbol` || r(e) && n(e) == i
        }
        t.exports = a
    })),
    dv = n(((e, t) => {
        var n = Fg(),
            r = uv(),
            i = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
            a = /^\w*$/;

        function o(e, t) {
            if (n(e)) return !1;
            var o = typeof e;
            return o == `number` || o == `symbol` || o == `boolean` || e == null || r(e) ? !0 : a.test(e) || !i.test(e) || t != null && e in Object(t)
        }
        t.exports = o
    })),
    fv = n(((e, t) => {
        var n = Cg(),
            r = `Expected a function`;

        function i(e, t) {
            if (typeof e != `function` || t != null && typeof t != `function`) throw TypeError(r);
            var a = function() {
                var n = arguments,
                    r = t ? t.apply(this, n) : n[0],
                    i = a.cache;
                if (i.has(r)) return i.get(r);
                var o = e.apply(this, n);
                return a.cache = i.set(r, o) || i, o
            };
            return a.cache = new(i.Cache || n), a
        }
        i.Cache = n, t.exports = i
    })),
    pv = n(((e, t) => {
        var n = fv(),
            r = 500;

        function i(e) {
            var t = n(e, function(e) {
                    return i.size === r && i.clear(), e
                }),
                i = t.cache;
            return t
        }
        t.exports = i
    })),
    mv = n(((e, t) => {
        var n = pv(),
            r = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
            i = /\\(\\)?/g;
        t.exports = n(function(e) {
            var t = [];
            return e.charCodeAt(0) === 46 && t.push(``), e.replace(r, function(e, n, r, a) {
                t.push(r ? a.replace(i, `$1`) : n || e)
            }), t
        })
    })),
    hv = n(((e, t) => {
        function n(e, t) {
            for (var n = -1, r = e == null ? 0 : e.length, i = Array(r); ++n < r;) i[n] = t(e[n], n, e);
            return i
        }
        t.exports = n
    })),
    gv = n(((e, t) => {
        var n = Xh(),
            r = hv(),
            i = Fg(),
            a = uv(),
            o = 1 / 0,
            s = n ? n.prototype : void 0,
            c = s ? s.toString : void 0;

        function l(e) {
            if (typeof e == `string`) return e;
            if (i(e)) return r(e, l) + ``;
            if (a(e)) return c ? c.call(e) : ``;
            var t = e + ``;
            return t == `0` && 1 / e == -o ? `-0` : t
        }
        t.exports = l
    })),
    _v = n(((e, t) => {
        var n = gv();

        function r(e) {
            return e == null ? `` : n(e)
        }
        t.exports = r
    })),
    vv = n(((e, t) => {
        var n = Fg(),
            r = dv(),
            i = mv(),
            a = _v();

        function o(e, t) {
            return n(e) ? e : r(e, t) ? [e] : i(a(e))
        }
        t.exports = o
    })),
    yv = n(((e, t) => {
        var n = uv(),
            r = 1 / 0;

        function i(e) {
            if (typeof e == `string` || n(e)) return e;
            var t = e + ``;
            return t == `0` && 1 / e == -r ? `-0` : t
        }
        t.exports = i
    })),
    bv = n(((e, t) => {
        var n = vv(),
            r = yv();

        function i(e, t) {
            t = n(t, e);
            for (var i = 0, a = t.length; e != null && i < a;) e = e[r(t[i++])];
            return i && i == a ? e : void 0
        }
        t.exports = i
    })),
    xv = n(((e, t) => {
        var n = bv();

        function r(e, t, r) {
            var i = e == null ? void 0 : n(e, t);
            return i === void 0 ? r : i
        }
        t.exports = r
    })),
    Sv = n(((e, t) => {
        function n(e, t) {
            return e != null && t in Object(e)
        }
        t.exports = n
    })),
    Cv = n(((e, t) => {
        var n = vv(),
            r = Pg(),
            i = Fg(),
            a = Rg(),
            o = zg(),
            s = yv();

        function c(e, t, c) {
            t = n(t, e);
            for (var l = -1, u = t.length, d = !1; ++l < u;) {
                var f = s(t[l]);
                if (!(d = e != null && c(e, f))) break;
                e = e[f]
            }
            return d || ++l != u ? d : (u = e == null ? 0 : e.length, !!u && o(u) && a(f, u) && (i(e) || r(e)))
        }
        t.exports = c
    })),
    wv = n(((e, t) => {
        var n = Sv(),
            r = Cv();

        function i(e, t) {
            return e != null && r(e, t, n)
        }
        t.exports = i
    })),
    Tv = n(((e, t) => {
        var n = iv(),
            r = xv(),
            i = wv(),
            a = dv(),
            o = ov(),
            s = cv(),
            c = yv(),
            l = 1,
            u = 2;

        function d(e, t) {
            return a(e) && o(t) ? s(c(e), t) : function(a) {
                var o = r(a, e);
                return o === void 0 && o === t ? i(a, e) : n(t, o, l | u)
            }
        }
        t.exports = d
    })),
    Ev = n(((e, t) => {
        function n(e) {
            return function(t) {
                return t ?.[e]
            }
        }
        t.exports = n
    })),
    Dv = n(((e, t) => {
        var n = bv();

        function r(e) {
            return function(t) {
                return n(t, e)
            }
        }
        t.exports = r
    })),
    Ov = n(((e, t) => {
        var n = Ev(),
            r = Dv(),
            i = dv(),
            a = yv();

        function o(e) {
            return i(e) ? n(a(e)) : r(e)
        }
        t.exports = o
    })),
    kv = n(((e, t) => {
        var n = lv(),
            r = Tv(),
            i = H_(),
            a = Fg(),
            o = Ov();

        function s(e) {
            return typeof e == `function` ? e : e == null ? i : typeof e == `object` ? a(e) ? r(e[0], e[1]) : n(e) : o(e)
        }
        t.exports = s
    })),
    Av = n(((e, t) => {
        var n = i_(),
            r = K_(),
            i = kv(),
            a = Fg();

        function o(e, t) {
            return (a(e) ? n : r)(e, i(t, 3))
        }
        t.exports = o
    })),
    jv = n(((e, t) => {
        var n = Object.prototype.hasOwnProperty;

        function r(e, t) {
            return e != null && n.call(e, t)
        }
        t.exports = r
    })),
    Mv = n(((e, t) => {
        var n = jv(),
            r = Cv();

        function i(e, t) {
            return e != null && r(e, t, n)
        }
        t.exports = i
    })),
    Nv = n(((e, t) => {
        var n = Jg(),
            r = y_(),
            i = Pg(),
            a = Fg(),
            o = Yg(),
            s = Lg(),
            c = Gg(),
            l = Ug(),
            u = `[object Map]`,
            d = `[object Set]`,
            f = Object.prototype.hasOwnProperty;

        function p(e) {
            if (e == null) return !0;
            if (o(e) && (a(e) || typeof e == `string` || typeof e.splice == `function` || s(e) || l(e) || i(e))) return !e.length;
            var t = r(e);
            if (t == u || t == d) return !e.size;
            if (c(e)) return !n(e).length;
            for (var p in e)
                if (f.call(e, p)) return !1;
            return !0
        }
        t.exports = p
    })),
    Pv = n(((e, t) => {
        function n(e) {
            return e === void 0
        }
        t.exports = n
    })),
    Fv = n(((e, t) => {
        var n = V_(),
            r = Yg();

        function i(e, t) {
            var i = -1,
                a = r(e) ? Array(e.length) : [];
            return n(e, function(e, n, r) {
                a[++i] = t(e, n, r)
            }), a
        }
        t.exports = i
    })),
    Iv = n(((e, t) => {
        var n = hv(),
            r = kv(),
            i = Fv(),
            a = Fg();

        function o(e, t) {
            return (a(e) ? n : i)(e, r(t, 3))
        }
        t.exports = o
    })),
    Lv = n(((e, t) => {
        function n(e, t, n, r) {
            var i = -1,
                a = e == null ? 0 : e.length;
            for (r && a && (n = e[++i]); ++i < a;) n = t(n, e[i], i, e);
            return n
        }
        t.exports = n
    })),
    Rv = n(((e, t) => {
        function n(e, t, n, r, i) {
            return i(e, function(e, i, a) {
                n = r ? (r = !1, e) : t(n, e, i, a)
            }), n
        }
        t.exports = n
    })),
    zv = n(((e, t) => {
        var n = Lv(),
            r = V_(),
            i = kv(),
            a = Rv(),
            o = Fg();

        function s(e, t, s) {
            var c = o(e) ? n : a,
                l = arguments.length < 3;
            return c(e, i(t, 4), s, l, r)
        }
        t.exports = s
    })),
    Bv = n(((e, t) => {
        var n = $h(),
            r = Fg(),
            i = Mg(),
            a = `[object String]`;

        function o(e) {
            return typeof e == `string` || !r(e) && i(e) && n(e) == a
        }
        t.exports = o
    })),
    Vv = n(((e, t) => {
        t.exports = Ev()(`length`)
    })),
    Hv = n(((e, t) => {
        var n = RegExp(`[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]`);

        function r(e) {
            return n.test(e)
        }
        t.exports = r
    })),
    Uv = n(((e, t) => {
        var n = `\\ud800-\\udfff`,
            r = `\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff`,
            i = `\\ufe0e\\ufe0f`,
            a = `[` + n + `]`,
            o = `[` + r + `]`,
            s = `\\ud83c[\\udffb-\\udfff]`,
            c = `(?:` + o + `|` + s + `)`,
            l = `[^` + n + `]`,
            u = `(?:\\ud83c[\\udde6-\\uddff]){2}`,
            d = `[\\ud800-\\udbff][\\udc00-\\udfff]`,
            f = `\\u200d`,
            p = c + `?`,
            m = `[` + i + `]?`,
            h = `(?:` + f + `(?:` + [l, u, d].join(`|`) + `)` + m + p + `)*`,
            g = m + p + h,
            _ = `(?:` + [l + o + `?`, o, u, d, a].join(`|`) + `)`,
            v = RegExp(s + `(?=` + s + `)|` + _ + g, `g`);

        function y(e) {
            for (var t = v.lastIndex = 0; v.test(e);) ++t;
            return t
        }
        t.exports = y
    })),
    Wv = n(((e, t) => {
        var n = Vv(),
            r = Hv(),
            i = Uv();

        function a(e) {
            return r(e) ? i(e) : n(e)
        }
        t.exports = a
    })),
    Gv = n(((e, t) => {
        var n = Jg(),
            r = y_(),
            i = Yg(),
            a = Bv(),
            o = Wv(),
            s = `[object Map]`,
            c = `[object Set]`;

        function l(e) {
            if (e == null) return 0;
            if (i(e)) return a(e) ? o(e) : e.length;
            var t = r(e);
            return t == s || t == c ? e.size : n(e).length
        }
        t.exports = l
    })),
    Kv = n(((e, t) => {
        var n = Eg(),
            r = O_(),
            i = z_(),
            a = kv(),
            o = l_(),
            s = Fg(),
            c = Lg(),
            l = tg(),
            u = eg(),
            d = Ug();

        function f(e, t, f) {
            var p = s(e),
                m = p || c(e) || d(e);
            if (t = a(t, 4), f == null) {
                var h = e && e.constructor;
                f = m ? p ? new h : [] : u(e) && l(h) ? r(o(e)) : {}
            }
            return (m ? n : i)(e, function(e, n, r) {
                return t(f, e, n, r)
            }), f
        }
        t.exports = f
    })),
    qv = n(((e, t) => {
        var n = Xh(),
            r = Pg(),
            i = Fg(),
            a = n ? n.isConcatSpreadable : void 0;

        function o(e) {
            return i(e) || r(e) || !!(a && e && e[a])
        }
        t.exports = o
    })),
    Jv = n(((e, t) => {
        var n = c_(),
            r = qv();

        function i(e, t, a, o, s) {
            var c = -1,
                l = e.length;
            for (a ||= r, s ||= []; ++c < l;) {
                var u = e[c];
                t > 0 && a(u) ? t > 1 ? i(u, t - 1, a, o, s) : n(s, u) : o || (s[s.length] = u)
            }
            return s
        }
        t.exports = i
    })),
    Yv = n(((e, t) => {
        function n(e, t, n) {
            switch (n.length) {
                case 0:
                    return e.call(t);
                case 1:
                    return e.call(t, n[0]);
                case 2:
                    return e.call(t, n[0], n[1]);
                case 3:
                    return e.call(t, n[0], n[1], n[2])
            }
            return e.apply(t, n)
        }
        t.exports = n
    })),
    Xv = n(((e, t) => {
        var n = Yv(),
            r = Math.max;

        function i(e, t, i) {
            return t = r(t === void 0 ? e.length - 1 : t, 0),
                function() {
                    for (var a = arguments, o = -1, s = r(a.length - t, 0), c = Array(s); ++o < s;) c[o] = a[t + o];
                    o = -1;
                    for (var l = Array(t + 1); ++o < t;) l[o] = a[o];
                    return l[t] = i(c), n(e, this, l)
                }
        }
        t.exports = i
    })),
    Zv = n(((e, t) => {
        var n = I_(),
            r = Dg(),
            i = H_();
        t.exports = r ? function(e, t) {
            return r(e, `toString`, {
                configurable: !0,
                enumerable: !1,
                value: n(t),
                writable: !0
            })
        } : i
    })),
    Qv = n(((e, t) => {
        var n = 800,
            r = 16,
            i = Date.now;

        function a(e) {
            var t = 0,
                a = 0;
            return function() {
                var o = i(),
                    s = r - (o - a);
                if (a = o, s > 0) {
                    if (++t >= n) return arguments[0]
                } else t = 0;
                return e.apply(void 0, arguments)
            }
        }
        t.exports = a
    })),
    $v = n(((e, t) => {
        var n = Zv();
        t.exports = Qv()(n)
    })),
    ey = n(((e, t) => {
        var n = H_(),
            r = Xv(),
            i = $v();

        function a(e, t) {
            return i(r(e, t, n), e + ``)
        }
        t.exports = a
    })),
    ty = n(((e, t) => {
        function n(e, t, n, r) {
            for (var i = e.length, a = n + (r ? 1 : -1); r ? a-- : ++a < i;)
                if (t(e[a], a, e)) return a;
            return -1
        }
        t.exports = n
    })),
    ny = n(((e, t) => {
        function n(e) {
            return e !== e
        }
        t.exports = n
    })),
    ry = n(((e, t) => {
        function n(e, t, n) {
            for (var r = n - 1, i = e.length; ++r < i;)
                if (e[r] === t) return r;
            return -1
        }
        t.exports = n
    })),
    iy = n(((e, t) => {
        var n = ty(),
            r = ny(),
            i = ry();

        function a(e, t, a) {
            return t === t ? i(e, t, a) : n(e, r, a)
        }
        t.exports = a
    })),
    ay = n(((e, t) => {
        var n = iy();

        function r(e, t) {
            return !!(e != null && e.length) && n(e, t, 0) > -1
        }
        t.exports = r
    })),
    oy = n(((e, t) => {
        function n(e, t, n) {
            for (var r = -1, i = e == null ? 0 : e.length; ++r < i;)
                if (n(t, e[r])) return !0;
            return !1
        }
        t.exports = n
    })),
    sy = n(((e, t) => {
        function n() {}
        t.exports = n
    })),
    cy = n(((e, t) => {
        var n = __(),
            r = sy(),
            i = ev();
        t.exports = n && 1 / i(new n([, -0]))[1] == 1 / 0 ? function(e) {
            return new n(e)
        } : r
    })),
    ly = n(((e, t) => {
        var n = Y_(),
            r = ay(),
            i = oy(),
            a = Z_(),
            o = cy(),
            s = ev(),
            c = 200;

        function l(e, t, l) {
            var u = -1,
                d = r,
                f = e.length,
                p = !0,
                m = [],
                h = m;
            if (l) p = !1, d = i;
            else if (f >= c) {
                var g = t ? null : o(e);
                if (g) return s(g);
                p = !1, d = a, h = new n
            } else h = t ? [] : m;
            outer: for (; ++u < f;) {
                var _ = e[u],
                    v = t ? t(_) : _;
                if (_ = l || _ !== 0 ? _ : 0, p && v === v) {
                    for (var y = h.length; y--;)
                        if (h[y] === v) continue outer;
                    t && h.push(v), m.push(_)
                } else d(h, v, l) || (h !== m && h.push(v), m.push(_))
            }
            return m
        }
        t.exports = l
    })),
    uy = n(((e, t) => {
        var n = Yg(),
            r = Mg();

        function i(e) {
            return r(e) && n(e)
        }
        t.exports = i
    })),
    dy = n(((e, t) => {
        var n = Jv(),
            r = ey(),
            i = ly(),
            a = uy();
        t.exports = r(function(e) {
            return i(n(e, 1, a, !0))
        })
    })),
    fy = n(((e, t) => {
        var n = hv();

        function r(e, t) {
            return n(t, function(t) {
                return e[t]
            })
        }
        t.exports = r
    })),
    py = n(((e, t) => {
        var n = fy(),
            r = Xg();

        function i(e) {
            return e == null ? [] : n(e, r(e))
        }
        t.exports = i
    })),
    my = n(((e, n) => {
        var r;
        if (typeof t == `function`) try {
            r = {
                clone: F_(),
                constant: I_(),
                each: G_(),
                filter: Av(),
                has: Mv(),
                isArray: Fg(),
                isEmpty: Nv(),
                isFunction: tg(),
                isUndefined: Pv(),
                keys: Xg(),
                map: Iv(),
                reduce: zv(),
                size: Gv(),
                transform: Kv(),
                union: dy(),
                values: py()
            }
        } catch {}
        r ||= window._, n.exports = r
    })),
    hy = n(((e, t) => {
        var n = my();
        t.exports = o;
        var r = `\0`,
            i = `\0`,
            a = ``;

        function o(e) {
            this._isDirected = n.has(e, `directed`) ? e.directed : !0, this._isMultigraph = n.has(e, `multigraph`) ? e.multigraph : !1, this._isCompound = n.has(e, `compound`) ? e.compound : !1, this._label = void 0, this._defaultNodeLabelFn = n.constant(void 0), this._defaultEdgeLabelFn = n.constant(void 0), this._nodes = {}, this._isCompound && (this._parent = {}, this._children = {}, this._children[i] = {}), this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}
        }
        o.prototype._nodeCount = 0, o.prototype._edgeCount = 0, o.prototype.isDirected = function() {
            return this._isDirected
        }, o.prototype.isMultigraph = function() {
            return this._isMultigraph
        }, o.prototype.isCompound = function() {
            return this._isCompound
        }, o.prototype.setGraph = function(e) {
            return this._label = e, this
        }, o.prototype.graph = function() {
            return this._label
        }, o.prototype.setDefaultNodeLabel = function(e) {
            return n.isFunction(e) || (e = n.constant(e)), this._defaultNodeLabelFn = e, this
        }, o.prototype.nodeCount = function() {
            return this._nodeCount
        }, o.prototype.nodes = function() {
            return n.keys(this._nodes)
        }, o.prototype.sources = function() {
            var e = this;
            return n.filter(this.nodes(), function(t) {
                return n.isEmpty(e._in[t])
            })
        }, o.prototype.sinks = function() {
            var e = this;
            return n.filter(this.nodes(), function(t) {
                return n.isEmpty(e._out[t])
            })
        }, o.prototype.setNodes = function(e, t) {
            var r = arguments,
                i = this;
            return n.each(e, function(e) {
                r.length > 1 ? i.setNode(e, t) : i.setNode(e)
            }), this
        }, o.prototype.setNode = function(e, t) {
            return n.has(this._nodes, e) ? (arguments.length > 1 && (this._nodes[e] = t), this) : (this._nodes[e] = arguments.length > 1 ? t : this._defaultNodeLabelFn(e), this._isCompound && (this._parent[e] = i, this._children[e] = {}, this._children[i][e] = !0), this._in[e] = {}, this._preds[e] = {}, this._out[e] = {}, this._sucs[e] = {}, ++this._nodeCount, this)
        }, o.prototype.node = function(e) {
            return this._nodes[e]
        }, o.prototype.hasNode = function(e) {
            return n.has(this._nodes, e)
        }, o.prototype.removeNode = function(e) {
            var t = this;
            if (n.has(this._nodes, e)) {
                var r = function(e) {
                    t.removeEdge(t._edgeObjs[e])
                };
                delete this._nodes[e], this._isCompound && (this._removeFromParentsChildList(e), delete this._parent[e], n.each(this.children(e), function(e) {
                    t.setParent(e)
                }), delete this._children[e]), n.each(n.keys(this._in[e]), r), delete this._in[e], delete this._preds[e], n.each(n.keys(this._out[e]), r), delete this._out[e], delete this._sucs[e], --this._nodeCount
            }
            return this
        }, o.prototype.setParent = function(e, t) {
            if (!this._isCompound) throw Error(`Cannot set parent in a non-compound graph`);
            if (n.isUndefined(t)) t = i;
            else {
                t += ``;
                for (var r = t; !n.isUndefined(r); r = this.parent(r))
                    if (r === e) throw Error(`Setting ` + t + ` as parent of ` + e + ` would create a cycle`);
                this.setNode(t)
            }
            return this.setNode(e), this._removeFromParentsChildList(e), this._parent[e] = t, this._children[t][e] = !0, this
        }, o.prototype._removeFromParentsChildList = function(e) {
            delete this._children[this._parent[e]][e]
        }, o.prototype.parent = function(e) {
            if (this._isCompound) {
                var t = this._parent[e];
                if (t !== i) return t
            }
        }, o.prototype.children = function(e) {
            if (n.isUndefined(e) && (e = i), this._isCompound) {
                var t = this._children[e];
                if (t) return n.keys(t)
            } else if (e === i) return this.nodes();
            else if (this.hasNode(e)) return []
        }, o.prototype.predecessors = function(e) {
            var t = this._preds[e];
            if (t) return n.keys(t)
        }, o.prototype.successors = function(e) {
            var t = this._sucs[e];
            if (t) return n.keys(t)
        }, o.prototype.neighbors = function(e) {
            var t = this.predecessors(e);
            if (t) return n.union(t, this.successors(e))
        }, o.prototype.isLeaf = function(e) {
            return (this.isDirected() ? this.successors(e) : this.neighbors(e)).length === 0
        }, o.prototype.filterNodes = function(e) {
            var t = new this.constructor({
                directed: this._isDirected,
                multigraph: this._isMultigraph,
                compound: this._isCompound
            });
            t.setGraph(this.graph());
            var r = this;
            n.each(this._nodes, function(n, r) {
                e(r) && t.setNode(r, n)
            }), n.each(this._edgeObjs, function(e) {
                t.hasNode(e.v) && t.hasNode(e.w) && t.setEdge(e, r.edge(e))
            });
            var i = {};

            function a(e) {
                var n = r.parent(e);
                return n === void 0 || t.hasNode(n) ? (i[e] = n, n) : n in i ? i[n] : a(n)
            }
            return this._isCompound && n.each(t.nodes(), function(e) {
                t.setParent(e, a(e))
            }), t
        }, o.prototype.setDefaultEdgeLabel = function(e) {
            return n.isFunction(e) || (e = n.constant(e)), this._defaultEdgeLabelFn = e, this
        }, o.prototype.edgeCount = function() {
            return this._edgeCount
        }, o.prototype.edges = function() {
            return n.values(this._edgeObjs)
        }, o.prototype.setPath = function(e, t) {
            var r = this,
                i = arguments;
            return n.reduce(e, function(e, n) {
                return i.length > 1 ? r.setEdge(e, n, t) : r.setEdge(e, n), n
            }), this
        }, o.prototype.setEdge = function() {
            var e, t, r, i, a = !1,
                o = arguments[0];
            typeof o == `object` && o && `v` in o ? (e = o.v, t = o.w, r = o.name, arguments.length === 2 && (i = arguments[1], a = !0)) : (e = o, t = arguments[1], r = arguments[3], arguments.length > 2 && (i = arguments[2], a = !0)), e = `` + e, t = `` + t, n.isUndefined(r) || (r = `` + r);
            var c = l(this._isDirected, e, t, r);
            if (n.has(this._edgeLabels, c)) return a && (this._edgeLabels[c] = i), this;
            if (!n.isUndefined(r) && !this._isMultigraph) throw Error(`Cannot set a named edge when isMultigraph = false`);
            this.setNode(e), this.setNode(t), this._edgeLabels[c] = a ? i : this._defaultEdgeLabelFn(e, t, r);
            var d = u(this._isDirected, e, t, r);
            return e = d.v, t = d.w, Object.freeze(d), this._edgeObjs[c] = d, s(this._preds[t], e), s(this._sucs[e], t), this._in[t][c] = d, this._out[e][c] = d, this._edgeCount++, this
        }, o.prototype.edge = function(e, t, n) {
            var r = arguments.length === 1 ? d(this._isDirected, arguments[0]) : l(this._isDirected, e, t, n);
            return this._edgeLabels[r]
        }, o.prototype.hasEdge = function(e, t, r) {
            var i = arguments.length === 1 ? d(this._isDirected, arguments[0]) : l(this._isDirected, e, t, r);
            return n.has(this._edgeLabels, i)
        }, o.prototype.removeEdge = function(e, t, n) {
            var r = arguments.length === 1 ? d(this._isDirected, arguments[0]) : l(this._isDirected, e, t, n),
                i = this._edgeObjs[r];
            return i && (e = i.v, t = i.w, delete this._edgeLabels[r], delete this._edgeObjs[r], c(this._preds[t], e), c(this._sucs[e], t), delete this._in[t][r], delete this._out[e][r], this._edgeCount--), this
        }, o.prototype.inEdges = function(e, t) {
            var r = this._in[e];
            if (r) {
                var i = n.values(r);
                return t ? n.filter(i, function(e) {
                    return e.v === t
                }) : i
            }
        }, o.prototype.outEdges = function(e, t) {
            var r = this._out[e];
            if (r) {
                var i = n.values(r);
                return t ? n.filter(i, function(e) {
                    return e.w === t
                }) : i
            }
        }, o.prototype.nodeEdges = function(e, t) {
            var n = this.inEdges(e, t);
            if (n) return n.concat(this.outEdges(e, t))
        };

        function s(e, t) {
            e[t] ? e[t]++ : e[t] = 1
        }

        function c(e, t) {
            --e[t] || delete e[t]
        }

        function l(e, t, i, o) {
            var s = `` + t,
                c = `` + i;
            if (!e && s > c) {
                var l = s;
                s = c, c = l
            }
            return s + a + c + a + (n.isUndefined(o) ? r : o)
        }

        function u(e, t, n, r) {
            var i = `` + t,
                a = `` + n;
            if (!e && i > a) {
                var o = i;
                i = a, a = o
            }
            var s = {
                v: i,
                w: a
            };
            return r && (s.name = r), s
        }

        function d(e, t) {
            return l(e, t.v, t.w, t.name)
        }
    })),
    gy = n(((e, t) => {
        t.exports = `2.1.8`
    })),
    _y = n(((e, t) => {
        t.exports = {
            Graph: hy(),
            version: gy()
        }
    })),
    vy = n(((e, t) => {
        var n = my(),
            r = hy();
        t.exports = {
            write: i,
            read: s
        };

        function i(e) {
            var t = {
                options: {
                    directed: e.isDirected(),
                    multigraph: e.isMultigraph(),
                    compound: e.isCompound()
                },
                nodes: a(e),
                edges: o(e)
            };
            return n.isUndefined(e.graph()) || (t.value = n.clone(e.graph())), t
        }

        function a(e) {
            return n.map(e.nodes(), function(t) {
                var r = e.node(t),
                    i = e.parent(t),
                    a = {
                        v: t
                    };
                return n.isUndefined(r) || (a.value = r), n.isUndefined(i) || (a.parent = i), a
            })
        }

        function o(e) {
            return n.map(e.edges(), function(t) {
                var r = e.edge(t),
                    i = {
                        v: t.v,
                        w: t.w
                    };
                return n.isUndefined(t.name) || (i.name = t.name), n.isUndefined(r) || (i.value = r), i
            })
        }

        function s(e) {
            var t = new r(e.options).setGraph(e.value);
            return n.each(e.nodes, function(e) {
                t.setNode(e.v, e.value), e.parent && t.setParent(e.v, e.parent)
            }), n.each(e.edges, function(e) {
                t.setEdge({
                    v: e.v,
                    w: e.w,
                    name: e.name
                }, e.value)
            }), t
        }
    })),
    yy = n(((e, t) => {
        var n = my();
        t.exports = r;

        function r(e) {
            var t = {},
                r = [],
                i;

            function a(r) {
                n.has(t, r) || (t[r] = !0, i.push(r), n.each(e.successors(r), a), n.each(e.predecessors(r), a))
            }
            return n.each(e.nodes(), function(e) {
                i = [], a(e), i.length && r.push(i)
            }), r
        }
    })),
    by = n(((e, t) => {
        var n = my();
        t.exports = r;

        function r() {
            this._arr = [], this._keyIndices = {}
        }
        r.prototype.size = function() {
            return this._arr.length
        }, r.prototype.keys = function() {
            return this._arr.map(function(e) {
                return e.key
            })
        }, r.prototype.has = function(e) {
            return n.has(this._keyIndices, e)
        }, r.prototype.priority = function(e) {
            var t = this._keyIndices[e];
            if (t !== void 0) return this._arr[t].priority
        }, r.prototype.min = function() {
            if (this.size() === 0) throw Error(`Queue underflow`);
            return this._arr[0].key
        }, r.prototype.add = function(e, t) {
            var r = this._keyIndices;
            if (e = String(e), !n.has(r, e)) {
                var i = this._arr,
                    a = i.length;
                return r[e] = a, i.push({
                    key: e,
                    priority: t
                }), this._decrease(a), !0
            }
            return !1
        }, r.prototype.removeMin = function() {
            this._swap(0, this._arr.length - 1);
            var e = this._arr.pop();
            return delete this._keyIndices[e.key], this._heapify(0), e.key
        }, r.prototype.decrease = function(e, t) {
            var n = this._keyIndices[e];
            if (t > this._arr[n].priority) throw Error(`New priority is greater than current priority. Key: ` + e + ` Old: ` + this._arr[n].priority + ` New: ` + t);
            this._arr[n].priority = t, this._decrease(n)
        }, r.prototype._heapify = function(e) {
            var t = this._arr,
                n = 2 * e,
                r = n + 1,
                i = e;
            n < t.length && (i = t[n].priority < t[i].priority ? n : i, r < t.length && (i = t[r].priority < t[i].priority ? r : i), i !== e && (this._swap(e, i), this._heapify(i)))
        }, r.prototype._decrease = function(e) {
            for (var t = this._arr, n = t[e].priority, r; e !== 0 && (r = e >> 1, !(t[r].priority < n));) this._swap(e, r), e = r
        }, r.prototype._swap = function(e, t) {
            var n = this._arr,
                r = this._keyIndices,
                i = n[e],
                a = n[t];
            n[e] = a, n[t] = i, r[a.key] = e, r[i.key] = t
        }
    })),
    xy = n(((e, t) => {
        var n = my(),
            r = by();
        t.exports = a;
        var i = n.constant(1);

        function a(e, t, n, r) {
            return o(e, String(t), n || i, r || function(t) {
                return e.outEdges(t)
            })
        }

        function o(e, t, n, i) {
            var a = {},
                o = new r,
                s, c, l = function(e) {
                    var t = e.v === s ? e.w : e.v,
                        r = a[t],
                        i = n(e),
                        l = c.distance + i;
                    if (i < 0) throw Error(`dijkstra does not allow negative edge weights. Bad edge: ` + e + ` Weight: ` + i);
                    l < r.distance && (r.distance = l, r.predecessor = s, o.decrease(t, l))
                };
            for (e.nodes().forEach(function(e) {
                    var n = e === t ? 0 : 1 / 0;
                    a[e] = {
                        distance: n
                    }, o.add(e, n)
                }); o.size() > 0 && (s = o.removeMin(), c = a[s], c.distance !== 1 / 0);) i(s).forEach(l);
            return a
        }
    })),
    Sy = n(((e, t) => {
        var n = xy(),
            r = my();
        t.exports = i;

        function i(e, t, i) {
            return r.transform(e.nodes(), function(r, a) {
                r[a] = n(e, a, t, i)
            }, {})
        }
    })),
    Cy = n(((e, t) => {
        var n = my();
        t.exports = r;

        function r(e) {
            var t = 0,
                r = [],
                i = {},
                a = [];

            function o(s) {
                var c = i[s] = {
                    onStack: !0,
                    lowlink: t,
                    index: t++
                };
                if (r.push(s), e.successors(s).forEach(function(e) {
                        n.has(i, e) ? i[e].onStack && (c.lowlink = Math.min(c.lowlink, i[e].index)) : (o(e), c.lowlink = Math.min(c.lowlink, i[e].lowlink))
                    }), c.lowlink === c.index) {
                    var l = [],
                        u;
                    do u = r.pop(), i[u].onStack = !1, l.push(u); while (s !== u);
                    a.push(l)
                }
            }
            return e.nodes().forEach(function(e) {
                n.has(i, e) || o(e)
            }), a
        }
    })),
    wy = n(((e, t) => {
        var n = my(),
            r = Cy();
        t.exports = i;

        function i(e) {
            return n.filter(r(e), function(t) {
                return t.length > 1 || t.length === 1 && e.hasEdge(t[0], t[0])
            })
        }
    })),
    Ty = n(((e, t) => {
        var n = my();
        t.exports = i;
        var r = n.constant(1);

        function i(e, t, n) {
            return a(e, t || r, n || function(t) {
                return e.outEdges(t)
            })
        }

        function a(e, t, n) {
            var r = {},
                i = e.nodes();
            return i.forEach(function(e) {
                r[e] = {}, r[e][e] = {
                    distance: 0
                }, i.forEach(function(t) {
                    e !== t && (r[e][t] = {
                        distance: 1 / 0
                    })
                }), n(e).forEach(function(n) {
                    var i = n.v === e ? n.w : n.v,
                        a = t(n);
                    r[e][i] = {
                        distance: a,
                        predecessor: e
                    }
                })
            }), i.forEach(function(e) {
                var t = r[e];
                i.forEach(function(n) {
                    var a = r[n];
                    i.forEach(function(n) {
                        var r = a[e],
                            i = t[n],
                            o = a[n],
                            s = r.distance + i.distance;
                        s < o.distance && (o.distance = s, o.predecessor = i.predecessor)
                    })
                })
            }), r
        }
    })),
    Ey = n(((e, t) => {
        var n = my();
        t.exports = r, r.CycleException = i;

        function r(e) {
            var t = {},
                r = {},
                a = [];

            function o(s) {
                if (n.has(r, s)) throw new i;
                n.has(t, s) || (r[s] = !0, t[s] = !0, n.each(e.predecessors(s), o), delete r[s], a.push(s))
            }
            if (n.each(e.sinks(), o), n.size(t) !== e.nodeCount()) throw new i;
            return a
        }

        function i() {}
        i.prototype = Error()
    })),
    Dy = n(((e, t) => {
        var n = Ey();
        t.exports = r;

        function r(e) {
            try {
                n(e)
            } catch (e) {
                if (e instanceof n.CycleException) return !1;
                throw e
            }
            return !0
        }
    })),
    Oy = n(((e, t) => {
        var n = my();
        t.exports = r;

        function r(e, t, r) {
            n.isArray(t) || (t = [t]);
            var a = (e.isDirected() ? e.successors : e.neighbors).bind(e),
                o = [],
                s = {};
            return n.each(t, function(t) {
                if (!e.hasNode(t)) throw Error(`Graph does not have node: ` + t);
                i(e, t, r === `post`, s, a, o)
            }), o
        }

        function i(e, t, r, a, o, s) {
            n.has(a, t) || (a[t] = !0, r || s.push(t), n.each(o(t), function(t) {
                i(e, t, r, a, o, s)
            }), r && s.push(t))
        }
    })),
    ky = n(((e, t) => {
        var n = Oy();
        t.exports = r;

        function r(e, t) {
            return n(e, t, `post`)
        }
    })),
    Ay = n(((e, t) => {
        var n = Oy();
        t.exports = r;

        function r(e, t) {
            return n(e, t, `pre`)
        }
    })),
    jy = n(((e, t) => {
        var n = my(),
            r = hy(),
            i = by();
        t.exports = a;

        function a(e, t) {
            var a = new r,
                o = {},
                s = new i,
                c;

            function l(e) {
                var n = e.v === c ? e.w : e.v,
                    r = s.priority(n);
                if (r !== void 0) {
                    var i = t(e);
                    i < r && (o[n] = c, s.decrease(n, i))
                }
            }
            if (e.nodeCount() === 0) return a;
            n.each(e.nodes(), function(e) {
                s.add(e, 1 / 0), a.setNode(e)
            }), s.decrease(e.nodes()[0], 0);
            for (var u = !1; s.size() > 0;) {
                if (c = s.removeMin(), n.has(o, c)) a.setEdge(c, o[c]);
                else if (u) throw Error(`Input graph is not connected: ` + e);
                else u = !0;
                e.nodeEdges(c).forEach(l)
            }
            return a
        }
    })),
    My = n(((e, t) => {
        t.exports = {
            components: yy(),
            dijkstra: xy(),
            dijkstraAll: Sy(),
            findCycles: wy(),
            floydWarshall: Ty(),
            isAcyclic: Dy(),
            postorder: ky(),
            preorder: Ay(),
            prim: jy(),
            tarjan: Cy(),
            topsort: Ey()
        }
    })),
    Ny = n(((e, t) => {
        var n = _y();
        t.exports = {
            Graph: n.Graph,
            json: vy(),
            alg: My(),
            version: n.version
        }
    })),
    Py = n(((e, n) => {
        var r;
        if (typeof t == `function`) try {
            r = Ny()
        } catch {}
        r ||= window.graphlib, n.exports = r
    })),
    Fy = n(((e, t) => {
        var n = P_(),
            r = 1,
            i = 4;

        function a(e) {
            return n(e, r | i)
        }
        t.exports = a
    })),
    Iy = n(((e, t) => {
        var n = Lh(),
            r = Yg(),
            i = Rg(),
            a = eg();

        function o(e, t, o) {
            if (!a(o)) return !1;
            var s = typeof t;
            return (s == `number` ? r(o) && i(t, o.length) : s == `string` && t in o) ? n(o[t], e) : !1
        }
        t.exports = o
    })),
    Ly = n(((e, t) => {
        var n = ey(),
            r = Lh(),
            i = Iy(),
            a = e_(),
            o = Object.prototype,
            s = o.hasOwnProperty;
        t.exports = n(function(e, t) {
            e = Object(e);
            var n = -1,
                c = t.length,
                l = c > 2 ? t[2] : void 0;
            for (l && i(t[0], t[1], l) && (c = 1); ++n < c;)
                for (var u = t[n], d = a(u), f = -1, p = d.length; ++f < p;) {
                    var m = d[f],
                        h = e[m];
                    (h === void 0 || r(h, o[m]) && !s.call(e, m)) && (e[m] = u[m])
                }
            return e
        })
    })),
    Ry = n(((e, t) => {
        var n = kv(),
            r = Yg(),
            i = Xg();

        function a(e) {
            return function(t, a, o) {
                var s = Object(t);
                if (!r(t)) {
                    var c = n(a, 3);
                    t = i(t), a = function(e) {
                        return c(s[e], e, s)
                    }
                }
                var l = e(t, a, o);
                return l > -1 ? s[c ? t[l] : l] : void 0
            }
        }
        t.exports = a
    })),
    zy = n(((e, t) => {
        var n = /\s/;

        function r(e) {
            for (var t = e.length; t-- && n.test(e.charAt(t)););
            return t
        }
        t.exports = r
    })),
    By = n(((e, t) => {
        var n = zy(),
            r = /^\s+/;

        function i(e) {
            return e && e.slice(0, n(e) + 1).replace(r, ``)
        }
        t.exports = i
    })),
    Vy = n(((e, t) => {
        var n = By(),
            r = eg(),
            i = uv(),
            a = NaN,
            o = /^[-+]0x[0-9a-f]+$/i,
            s = /^0b[01]+$/i,
            c = /^0o[0-7]+$/i,
            l = parseInt;

        function u(e) {
            if (typeof e == `number`) return e;
            if (i(e)) return a;
            if (r(e)) {
                var t = typeof e.valueOf == `function` ? e.valueOf() : e;
                e = r(t) ? t + `` : t
            }
            if (typeof e != `string`) return e === 0 ? e : +e;
            e = n(e);
            var u = s.test(e);
            return u || c.test(e) ? l(e.slice(2), u ? 2 : 8) : o.test(e) ? a : +e
        }
        t.exports = u
    })),
    Hy = n(((e, t) => {
        var n = Vy(),
            r = 1 / 0,
            i = 17976931348623157e292;

        function a(e) {
            return e ? (e = n(e), e === r || e === -r ? (e < 0 ? -1 : 1) * i : e === e ? e : 0) : e === 0 ? e : 0
        }
        t.exports = a
    })),
    Uy = n(((e, t) => {
        var n = Hy();

        function r(e) {
            var t = n(e),
                r = t % 1;
            return t === t ? r ? t - r : t : 0
        }
        t.exports = r
    })),
    Wy = n(((e, t) => {
        var n = ty(),
            r = kv(),
            i = Uy(),
            a = Math.max;

        function o(e, t, o) {
            var s = e == null ? 0 : e.length;
            if (!s) return -1;
            var c = o == null ? 0 : i(o);
            return c < 0 && (c = a(s + c, 0)), n(e, r(t, 3), c)
        }
        t.exports = o
    })),
    Gy = n(((e, t) => {
        t.exports = Ry()(Wy())
    })),
    Ky = n(((e, t) => {
        var n = Jv();

        function r(e) {
            return e != null && e.length ? n(e, 1) : []
        }
        t.exports = r
    })),
    qy = n(((e, t) => {
        var n = R_(),
            r = U_(),
            i = e_();

        function a(e, t) {
            return e == null ? e : n(e, r(t), i)
        }
        t.exports = a
    })),
    Jy = n(((e, t) => {
        function n(e) {
            var t = e == null ? 0 : e.length;
            return t ? e[t - 1] : void 0
        }
        t.exports = n
    })),
    Yy = n(((e, t) => {
        var n = Og(),
            r = z_(),
            i = kv();

        function a(e, t) {
            var a = {};
            return t = i(t, 3), r(e, function(e, r, i) {
                n(a, r, t(e, r, i))
            }), a
        }
        t.exports = a
    })),
    Xy = n(((e, t) => {
        var n = uv();

        function r(e, t, r) {
            for (var i = -1, a = e.length; ++i < a;) {
                var o = e[i],
                    s = t(o);
                if (s != null && (c === void 0 ? s === s && !n(s) : r(s, c))) var c = s,
                    l = o
            }
            return l
        }
        t.exports = r
    })),
    Zy = n(((e, t) => {
        function n(e, t) {
            return e > t
        }
        t.exports = n
    })),
    Qy = n(((e, t) => {
        var n = Xy(),
            r = Zy(),
            i = H_();

        function a(e) {
            return e && e.length ? n(e, i, r) : void 0
        }
        t.exports = a
    })),
    $y = n(((e, t) => {
        var n = Og(),
            r = Lh();

        function i(e, t, i) {
            (i !== void 0 && !r(e[t], i) || i === void 0 && !(t in e)) && n(e, t, i)
        }
        t.exports = i
    })),
    eb = n(((e, t) => {
        var n = $h(),
            r = l_(),
            i = Mg(),
            a = `[object Object]`,
            o = Function.prototype,
            s = Object.prototype,
            c = o.toString,
            l = s.hasOwnProperty,
            u = c.call(Object);

        function d(e) {
            if (!i(e) || n(e) != a) return !1;
            var t = r(e);
            if (t === null) return !0;
            var o = l.call(t, `constructor`) && t.constructor;
            return typeof o == `function` && o instanceof o && c.call(o) == u
        }
        t.exports = d
    })),
    tb = n(((e, t) => {
        function n(e, t) {
            if (!(t === `constructor` && typeof e[t] == `function`) && t != `__proto__`) return e[t]
        }
        t.exports = n
    })),
    nb = n(((e, t) => {
        var n = Ag(),
            r = e_();

        function i(e) {
            return n(e, r(e))
        }
        t.exports = i
    })),
    rb = n(((e, t) => {
        var n = $y(),
            r = n_(),
            i = E_(),
            a = r_(),
            o = k_(),
            s = Pg(),
            c = Fg(),
            l = uy(),
            u = Lg(),
            d = tg(),
            f = eg(),
            p = eb(),
            m = Ug(),
            h = tb(),
            g = nb();

        function _(e, t, _, v, y, b, x) {
            var S = h(e, _),
                C = h(t, _),
                w = x.get(C);
            if (w) {
                n(e, _, w);
                return
            }
            var T = b ? b(S, C, _ + ``, e, t, x) : void 0,
                E = T === void 0;
            if (E) {
                var D = c(C),
                    O = !D && u(C),
                    k = !D && !O && m(C);
                T = C, D || O || k ? c(S) ? T = S : l(S) ? T = a(S) : O ? (E = !1, T = r(C, !0)) : k ? (E = !1, T = i(C, !0)) : T = [] : p(C) || s(C) ? (T = S, s(S) ? T = g(S) : (!f(S) || d(S)) && (T = o(C))) : E = !1
            }
            E && (x.set(C, T), y(T, C, v, b, x), x.delete(C)), n(e, _, T)
        }
        t.exports = _
    })),
    ib = n(((e, t) => {
        var n = Tg(),
            r = $y(),
            i = R_(),
            a = rb(),
            o = eg(),
            s = e_(),
            c = tb();

        function l(e, t, u, d, f) {
            e !== t && i(t, function(i, s) {
                if (f ||= new n, o(i)) a(e, t, s, u, l, d, f);
                else {
                    var p = d ? d(c(e, s), i, s + ``, e, t, f) : void 0;
                    p === void 0 && (p = i), r(e, s, p)
                }
            }, s)
        }
        t.exports = l
    })),
    ab = n(((e, t) => {
        var n = ey(),
            r = Iy();

        function i(e) {
            return n(function(t, n) {
                var i = -1,
                    a = n.length,
                    o = a > 1 ? n[a - 1] : void 0,
                    s = a > 2 ? n[2] : void 0;
                for (o = e.length > 3 && typeof o == `function` ? (a--, o) : void 0, s && r(n[0], n[1], s) && (o = a < 3 ? void 0 : o, a = 1), t = Object(t); ++i < a;) {
                    var c = n[i];
                    c && e(t, c, i, o)
                }
                return t
            })
        }
        t.exports = i
    })),
    ob = n(((e, t) => {
        var n = ib();
        t.exports = ab()(function(e, t, r) {
            n(e, t, r)
        })
    })),
    sb = n(((e, t) => {
        function n(e, t) {
            return e < t
        }
        t.exports = n
    })),
    cb = n(((e, t) => {
        var n = Xy(),
            r = sb(),
            i = H_();

        function a(e) {
            return e && e.length ? n(e, i, r) : void 0
        }
        t.exports = a
    })),
    lb = n(((e, t) => {
        var n = Xy(),
            r = kv(),
            i = sb();

        function a(e, t) {
            return e && e.length ? n(e, r(t, 2), i) : void 0
        }
        t.exports = a
    })),
    ub = n(((e, t) => {
        var n = Yh();
        t.exports = function() {
            return n.Date.now()
        }
    })),
    db = n(((e, t) => {
        var n = kg(),
            r = vv(),
            i = Rg(),
            a = eg(),
            o = yv();

        function s(e, t, s, c) {
            if (!a(e)) return e;
            t = r(t, e);
            for (var l = -1, u = t.length, d = u - 1, f = e; f != null && ++l < u;) {
                var p = o(t[l]),
                    m = s;
                if (p === `__proto__` || p === `constructor` || p === `prototype`) return e;
                if (l != d) {
                    var h = f[p];
                    m = c ? c(h, p, f) : void 0, m === void 0 && (m = a(h) ? h : i(t[l + 1]) ? [] : {})
                }
                n(f, p, m), f = f[p]
            }
            return e
        }
        t.exports = s
    })),
    fb = n(((e, t) => {
        var n = bv(),
            r = db(),
            i = vv();

        function a(e, t, a) {
            for (var o = -1, s = t.length, c = {}; ++o < s;) {
                var l = t[o],
                    u = n(e, l);
                a(u, l) && r(c, i(l, e), u)
            }
            return c
        }
        t.exports = a
    })),
    pb = n(((e, t) => {
        var n = fb(),
            r = wv();

        function i(e, t) {
            return n(e, t, function(t, n) {
                return r(e, n)
            })
        }
        t.exports = i
    })),
    mb = n(((e, t) => {
        var n = Ky(),
            r = Xv(),
            i = $v();

        function a(e) {
            return i(r(e, void 0, n), e + ``)
        }
        t.exports = a
    })),
    hb = n(((e, t) => {
        var n = pb();
        t.exports = mb()(function(e, t) {
            return e == null ? {} : n(e, t)
        })
    })),
    gb = n(((e, t) => {
        var n = Math.ceil,
            r = Math.max;

        function i(e, t, i, a) {
            for (var o = -1, s = r(n((t - e) / (i || 1)), 0), c = Array(s); s--;) c[a ? s : ++o] = e, e += i;
            return c
        }
        t.exports = i
    })),
    _b = n(((e, t) => {
        var n = gb(),
            r = Iy(),
            i = Hy();

        function a(e) {
            return function(t, a, o) {
                return o && typeof o != `number` && r(t, a, o) && (a = o = void 0), t = i(t), a === void 0 ? (a = t, t = 0) : a = i(a), o = o === void 0 ? t < a ? 1 : -1 : i(o), n(t, a, o, e)
            }
        }
        t.exports = a
    })),
    vb = n(((e, t) => {
        t.exports = _b()()
    })),
    yb = n(((e, t) => {
        function n(e, t) {
            var n = e.length;
            for (e.sort(t); n--;) e[n] = e[n].value;
            return e
        }
        t.exports = n
    })),
    bb = n(((e, t) => {
        var n = uv();

        function r(e, t) {
            if (e !== t) {
                var r = e !== void 0,
                    i = e === null,
                    a = e === e,
                    o = n(e),
                    s = t !== void 0,
                    c = t === null,
                    l = t === t,
                    u = n(t);
                if (!c && !u && !o && e > t || o && s && l && !c && !u || i && s && l || !r && l || !a) return 1;
                if (!i && !o && !u && e < t || u && r && a && !i && !o || c && r && a || !s && a || !l) return -1
            }
            return 0
        }
        t.exports = r
    })),
    xb = n(((e, t) => {
        var n = bb();

        function r(e, t, r) {
            for (var i = -1, a = e.criteria, o = t.criteria, s = a.length, c = r.length; ++i < s;) {
                var l = n(a[i], o[i]);
                if (l) return i >= c ? l : l * (r[i] == `desc` ? -1 : 1)
            }
            return e.index - t.index
        }
        t.exports = r
    })),
    Sb = n(((e, t) => {
        var n = hv(),
            r = bv(),
            i = kv(),
            a = Fv(),
            o = yb(),
            s = Vg(),
            c = xb(),
            l = H_(),
            u = Fg();

        function d(e, t, d) {
            t = t.length ? n(t, function(e) {
                return u(e) ? function(t) {
                    return r(t, e.length === 1 ? e[0] : e)
                } : e
            }) : [l];
            var f = -1;
            return t = n(t, s(i)), o(a(e, function(e, r, i) {
                return {
                    criteria: n(t, function(t) {
                        return t(e)
                    }),
                    index: ++f,
                    value: e
                }
            }), function(e, t) {
                return c(e, t, d)
            })
        }
        t.exports = d
    })),
    Cb = n(((e, t) => {
        var n = Jv(),
            r = Sb(),
            i = ey(),
            a = Iy();
        t.exports = i(function(e, t) {
            if (e == null) return [];
            var i = t.length;
            return i > 1 && a(e, t[0], t[1]) ? t = [] : i > 2 && a(t[0], t[1], t[2]) && (t = [t[0]]), r(e, n(t, 1), [])
        })
    })),
    wb = n(((e, t) => {
        var n = _v(),
            r = 0;

        function i(e) {
            var t = ++r;
            return n(e) + t
        }
        t.exports = i
    })),
    Tb = n(((e, t) => {
        function n(e, t, n) {
            for (var r = -1, i = e.length, a = t.length, o = {}; ++r < i;) {
                var s = r < a ? t[r] : void 0;
                n(o, e[r], s)
            }
            return o
        }
        t.exports = n
    })),
    Eb = n(((e, t) => {
        var n = kg(),
            r = Tb();

        function i(e, t) {
            return r(e || [], t || [], n)
        }
        t.exports = i
    })),
    $ = n(((e, n) => {
        var r;
        if (typeof t == `function`) try {
            r = {
                cloneDeep: Fy(),
                constant: I_(),
                defaults: Ly(),
                each: G_(),
                filter: Av(),
                find: Gy(),
                flatten: Ky(),
                forEach: W_(),
                forIn: qy(),
                has: Mv(),
                isUndefined: Pv(),
                last: Jy(),
                map: Iv(),
                mapValues: Yy(),
                max: Qy(),
                merge: ob(),
                min: cb(),
                minBy: lb(),
                now: ub(),
                pick: hb(),
                range: vb(),
                reduce: zv(),
                sortBy: Cb(),
                uniqueId: wb(),
                values: py(),
                zipObject: Eb()
            }
        } catch {}
        r ||= window._, n.exports = r
    })),
    Db = n(((e, t) => {
        t.exports = n;

        function n() {
            var e = {};
            e._next = e._prev = e, this._sentinel = e
        }
        n.prototype.dequeue = function() {
            var e = this._sentinel,
                t = e._prev;
            if (t !== e) return r(t), t
        }, n.prototype.enqueue = function(e) {
            var t = this._sentinel;
            e._prev && e._next && r(e), e._next = t._next, t._next._prev = e, t._next = e, e._prev = t
        }, n.prototype.toString = function() {
            for (var e = [], t = this._sentinel, n = t._prev; n !== t;) e.push(JSON.stringify(n, i)), n = n._prev;
            return `[` + e.join(`, `) + `]`
        };

        function r(e) {
            e._prev._next = e._next, e._next._prev = e._prev, delete e._next, delete e._prev
        }

        function i(e, t) {
            if (e !== `_next` && e !== `_prev`) return t
        }
    })),
    Ob = n(((e, t) => {
        var n = $(),
            r = Py().Graph,
            i = Db();
        t.exports = o;
        var a = n.constant(1);

        function o(e, t) {
            if (e.nodeCount() <= 1) return [];
            var r = l(e, t || a),
                i = s(r.graph, r.buckets, r.zeroIdx);
            return n.flatten(n.map(i, function(t) {
                return e.outEdges(t.v, t.w)
            }), !0)
        }

        function s(e, t, n) {
            for (var r = [], i = t[t.length - 1], a = t[0], o; e.nodeCount();) {
                for (; o = a.dequeue();) c(e, t, n, o);
                for (; o = i.dequeue();) c(e, t, n, o);
                if (e.nodeCount()) {
                    for (var s = t.length - 2; s > 0; --s)
                        if (o = t[s].dequeue(), o) {
                            r = r.concat(c(e, t, n, o, !0));
                            break
                        }
                }
            }
            return r
        }

        function c(e, t, r, i, a) {
            var o = a ? [] : void 0;
            return n.forEach(e.inEdges(i.v), function(n) {
                var i = e.edge(n),
                    s = e.node(n.v);
                a && o.push({
                    v: n.v,
                    w: n.w
                }), s.out -= i, u(t, r, s)
            }), n.forEach(e.outEdges(i.v), function(n) {
                var i = e.edge(n),
                    a = n.w,
                    o = e.node(a);
                o.in -= i, u(t, r, o)
            }), e.removeNode(i.v), o
        }

        function l(e, t) {
            var a = new r,
                o = 0,
                s = 0;
            n.forEach(e.nodes(), function(e) {
                a.setNode(e, {
                    v: e,
                    in: 0,
                    out: 0
                })
            }), n.forEach(e.edges(), function(e) {
                var n = a.edge(e.v, e.w) || 0,
                    r = t(e),
                    i = n + r;
                a.setEdge(e.v, e.w, i), s = Math.max(s, a.node(e.v).out += r), o = Math.max(o, a.node(e.w).in += r)
            });
            var c = n.range(s + o + 3).map(function() {
                    return new i
                }),
                l = o + 1;
            return n.forEach(a.nodes(), function(e) {
                u(c, l, a.node(e))
            }), {
                graph: a,
                buckets: c,
                zeroIdx: l
            }
        }

        function u(e, t, n) {
            n.out ? n.in ? e[n.out - n.in + t].enqueue(n) : e[e.length - 1].enqueue(n) : e[0].enqueue(n)
        }
    })),
    kb = n(((e, t) => {
        var n = $(),
            r = Ob();
        t.exports = {
            run: i,
            undo: o
        };

        function i(e) {
            var t = e.graph().acyclicer === `greedy` ? r(e, i(e)) : a(e);
            n.forEach(t, function(t) {
                var r = e.edge(t);
                e.removeEdge(t), r.forwardName = t.name, r.reversed = !0, e.setEdge(t.w, t.v, r, n.uniqueId(`rev`))
            });

            function i(e) {
                return function(t) {
                    return e.edge(t).weight
                }
            }
        }

        function a(e) {
            var t = [],
                r = {},
                i = {};

            function a(o) {
                n.has(i, o) || (i[o] = !0, r[o] = !0, n.forEach(e.outEdges(o), function(e) {
                    n.has(r, e.w) ? t.push(e) : a(e.w)
                }), delete r[o])
            }
            return n.forEach(e.nodes(), a), t
        }

        function o(e) {
            n.forEach(e.edges(), function(t) {
                var n = e.edge(t);
                if (n.reversed) {
                    e.removeEdge(t);
                    var r = n.forwardName;
                    delete n.reversed, delete n.forwardName, e.setEdge(t.w, t.v, n, r)
                }
            })
        }
    })),
    Ab = n(((e, t) => {
        var n = $(),
            r = Py().Graph;
        t.exports = {
            addDummyNode: i,
            simplify: a,
            asNonCompoundGraph: o,
            successorWeights: s,
            predecessorWeights: c,
            intersectRect: l,
            buildLayerMatrix: u,
            normalizeRanks: d,
            removeEmptyRanks: f,
            addBorderNode: p,
            maxRank: m,
            partition: h,
            time: g,
            notime: _
        };

        function i(e, t, r, i) {
            var a;
            do a = n.uniqueId(i); while (e.hasNode(a));
            return r.dummy = t, e.setNode(a, r), a
        }

        function a(e) {
            var t = new r().setGraph(e.graph());
            return n.forEach(e.nodes(), function(n) {
                t.setNode(n, e.node(n))
            }), n.forEach(e.edges(), function(n) {
                var r = t.edge(n.v, n.w) || {
                        weight: 0,
                        minlen: 1
                    },
                    i = e.edge(n);
                t.setEdge(n.v, n.w, {
                    weight: r.weight + i.weight,
                    minlen: Math.max(r.minlen, i.minlen)
                })
            }), t
        }

        function o(e) {
            var t = new r({
                multigraph: e.isMultigraph()
            }).setGraph(e.graph());
            return n.forEach(e.nodes(), function(n) {
                e.children(n).length || t.setNode(n, e.node(n))
            }), n.forEach(e.edges(), function(n) {
                t.setEdge(n, e.edge(n))
            }), t
        }

        function s(e) {
            var t = n.map(e.nodes(), function(t) {
                var r = {};
                return n.forEach(e.outEdges(t), function(t) {
                    r[t.w] = (r[t.w] || 0) + e.edge(t).weight
                }), r
            });
            return n.zipObject(e.nodes(), t)
        }

        function c(e) {
            var t = n.map(e.nodes(), function(t) {
                var r = {};
                return n.forEach(e.inEdges(t), function(t) {
                    r[t.v] = (r[t.v] || 0) + e.edge(t).weight
                }), r
            });
            return n.zipObject(e.nodes(), t)
        }

        function l(e, t) {
            var n = e.x,
                r = e.y,
                i = t.x - n,
                a = t.y - r,
                o = e.width / 2,
                s = e.height / 2;
            if (!i && !a) throw Error(`Not possible to find intersection inside of the rectangle`);
            var c, l;
            return Math.abs(a) * o > Math.abs(i) * s ? (a < 0 && (s = -s), c = s * i / a, l = s) : (i < 0 && (o = -o), c = o, l = o * a / i), {
                x: n + c,
                y: r + l
            }
        }

        function u(e) {
            var t = n.map(n.range(m(e) + 1), function() {
                return []
            });
            return n.forEach(e.nodes(), function(r) {
                var i = e.node(r),
                    a = i.rank;
                n.isUndefined(a) || (t[a][i.order] = r)
            }), t
        }

        function d(e) {
            var t = n.min(n.map(e.nodes(), function(t) {
                return e.node(t).rank
            }));
            n.forEach(e.nodes(), function(r) {
                var i = e.node(r);
                n.has(i, `rank`) && (i.rank -= t)
            })
        }

        function f(e) {
            var t = n.min(n.map(e.nodes(), function(t) {
                    return e.node(t).rank
                })),
                r = [];
            n.forEach(e.nodes(), function(n) {
                var i = e.node(n).rank - t;
                r[i] || (r[i] = []), r[i].push(n)
            });
            var i = 0,
                a = e.graph().nodeRankFactor;
            n.forEach(r, function(t, r) {
                n.isUndefined(t) && r % a !== 0 ? --i : i && n.forEach(t, function(t) {
                    e.node(t).rank += i
                })
            })
        }

        function p(e, t, n, r) {
            var a = {
                width: 0,
                height: 0
            };
            return arguments.length >= 4 && (a.rank = n, a.order = r), i(e, `border`, a, t)
        }

        function m(e) {
            return n.max(n.map(e.nodes(), function(t) {
                var r = e.node(t).rank;
                if (!n.isUndefined(r)) return r
            }))
        }

        function h(e, t) {
            var r = {
                lhs: [],
                rhs: []
            };
            return n.forEach(e, function(e) {
                t(e) ? r.lhs.push(e) : r.rhs.push(e)
            }), r
        }

        function g(e, t) {
            var r = n.now();
            try {
                return t()
            } finally {
                console.log(e + ` time: ` + (n.now() - r) + `ms`)
            }
        }

        function _(e, t) {
            return t()
        }
    })),
    jb = n(((e, t) => {
        var n = $(),
            r = Ab();
        t.exports = {
            run: i,
            undo: o
        };

        function i(e) {
            e.graph().dummyChains = [], n.forEach(e.edges(), function(t) {
                a(e, t)
            })
        }

        function a(e, t) {
            var n = t.v,
                i = e.node(n).rank,
                a = t.w,
                o = e.node(a).rank,
                s = t.name,
                c = e.edge(t),
                l = c.labelRank;
            if (o !== i + 1) {
                e.removeEdge(t);
                var u, d, f;
                for (f = 0, ++i; i < o; ++f, ++i) c.points = [], d = {
                    width: 0,
                    height: 0,
                    edgeLabel: c,
                    edgeObj: t,
                    rank: i
                }, u = r.addDummyNode(e, `edge`, d, `_d`), i === l && (d.width = c.width, d.height = c.height, d.dummy = `edge-label`, d.labelpos = c.labelpos), e.setEdge(n, u, {
                    weight: c.weight
                }, s), f === 0 && e.graph().dummyChains.push(u), n = u;
                e.setEdge(n, a, {
                    weight: c.weight
                }, s)
            }
        }

        function o(e) {
            n.forEach(e.graph().dummyChains, function(t) {
                var n = e.node(t),
                    r = n.edgeLabel,
                    i;
                for (e.setEdge(n.edgeObj, r); n.dummy;) i = e.successors(t)[0], e.removeNode(t), r.points.push({
                    x: n.x,
                    y: n.y
                }), n.dummy === `edge-label` && (r.x = n.x, r.y = n.y, r.width = n.width, r.height = n.height), t = i, n = e.node(t)
            })
        }
    })),
    Mb = n(((e, t) => {
        var n = $();
        t.exports = {
            longestPath: r,
            slack: i
        };

        function r(e) {
            var t = {};

            function r(i) {
                var a = e.node(i);
                if (n.has(t, i)) return a.rank;
                t[i] = !0;
                var o = n.min(n.map(e.outEdges(i), function(t) {
                    return r(t.w) - e.edge(t).minlen
                }));
                return (o === 1 / 0 || o == null) && (o = 0), a.rank = o
            }
            n.forEach(e.sources(), r)
        }

        function i(e, t) {
            return e.node(t.w).rank - e.node(t.v).rank - e.edge(t).minlen
        }
    })),
    Nb = n(((e, t) => {
        var n = $(),
            r = Py().Graph,
            i = Mb().slack;
        t.exports = a;

        function a(e) {
            var t = new r({
                    directed: !1
                }),
                n = e.nodes()[0],
                a = e.nodeCount();
            t.setNode(n, {});
            for (var l, u; o(t, e) < a;) l = s(t, e), u = t.hasNode(l.v) ? i(e, l) : -i(e, l), c(t, e, u);
            return t
        }

        function o(e, t) {
            function r(a) {
                n.forEach(t.nodeEdges(a), function(n) {
                    var o = n.v,
                        s = a === o ? n.w : o;
                    !e.hasNode(s) && !i(t, n) && (e.setNode(s, {}), e.setEdge(a, s, {}), r(s))
                })
            }
            return n.forEach(e.nodes(), r), e.nodeCount()
        }

        function s(e, t) {
            return n.minBy(t.edges(), function(n) {
                if (e.hasNode(n.v) !== e.hasNode(n.w)) return i(t, n)
            })
        }

        function c(e, t, r) {
            n.forEach(e.nodes(), function(e) {
                t.node(e).rank += r
            })
        }
    })),
    Pb = n(((e, t) => {
        var n = $(),
            r = Nb(),
            i = Mb().slack,
            a = Mb().longestPath,
            o = Py().alg.preorder,
            s = Py().alg.postorder,
            c = Ab().simplify;
        t.exports = l, l.initLowLimValues = p, l.initCutValues = u, l.calcCutValue = f, l.leaveEdge = h, l.enterEdge = g, l.exchangeEdges = _;

        function l(e) {
            e = c(e), a(e);
            var t = r(e);
            p(t), u(t, e);
            for (var n, i; n = h(t);) i = g(t, e, n), _(t, e, n, i)
        }

        function u(e, t) {
            var r = s(e, e.nodes());
            r = r.slice(0, r.length - 1), n.forEach(r, function(n) {
                d(e, t, n)
            })
        }

        function d(e, t, n) {
            var r = e.node(n).parent;
            e.edge(n, r).cutvalue = f(e, t, n)
        }

        function f(e, t, r) {
            var i = e.node(r).parent,
                a = !0,
                o = t.edge(r, i),
                s = 0;
            return o ||= (a = !1, t.edge(i, r)), s = o.weight, n.forEach(t.nodeEdges(r), function(n) {
                var o = n.v === r,
                    c = o ? n.w : n.v;
                if (c !== i) {
                    var l = o === a,
                        u = t.edge(n).weight;
                    if (s += l ? u : -u, y(e, r, c)) {
                        var d = e.edge(r, c).cutvalue;
                        s += l ? -d : d
                    }
                }
            }), s
        }

        function p(e, t) {
            arguments.length < 2 && (t = e.nodes()[0]), m(e, {}, 1, t)
        }

        function m(e, t, r, i, a) {
            var o = r,
                s = e.node(i);
            return t[i] = !0, n.forEach(e.neighbors(i), function(a) {
                n.has(t, a) || (r = m(e, t, r, a, i))
            }), s.low = o, s.lim = r++, a ? s.parent = a : delete s.parent, r
        }

        function h(e) {
            return n.find(e.edges(), function(t) {
                return e.edge(t).cutvalue < 0
            })
        }

        function g(e, t, r) {
            var a = r.v,
                o = r.w;
            t.hasEdge(a, o) || (a = r.w, o = r.v);
            var s = e.node(a),
                c = e.node(o),
                l = s,
                u = !1;
            s.lim > c.lim && (l = c, u = !0);
            var d = n.filter(t.edges(), function(t) {
                return u === b(e, e.node(t.v), l) && u !== b(e, e.node(t.w), l)
            });
            return n.minBy(d, function(e) {
                return i(t, e)
            })
        }

        function _(e, t, n, r) {
            var i = n.v,
                a = n.w;
            e.removeEdge(i, a), e.setEdge(r.v, r.w, {}), p(e), u(e, t), v(e, t)
        }

        function v(e, t) {
            var r = o(e, n.find(e.nodes(), function(e) {
                return !t.node(e).parent
            }));
            r = r.slice(1), n.forEach(r, function(n) {
                var r = e.node(n).parent,
                    i = t.edge(n, r),
                    a = !1;
                i || (i = t.edge(r, n), a = !0), t.node(n).rank = t.node(r).rank + (a ? i.minlen : -i.minlen)
            })
        }

        function y(e, t, n) {
            return e.hasEdge(t, n)
        }

        function b(e, t, n) {
            return n.low <= t.lim && t.lim <= n.lim
        }
    })),
    Fb = n(((e, t) => {
        var n = Mb().longestPath,
            r = Nb(),
            i = Pb();
        t.exports = a;

        function a(e) {
            switch (e.graph().ranker) {
                case `network-simplex`:
                    c(e);
                    break;
                case `tight-tree`:
                    s(e);
                    break;
                case `longest-path`:
                    o(e);
                    break;
                default:
                    c(e)
            }
        }
        var o = n;

        function s(e) {
            n(e), r(e)
        }

        function c(e) {
            i(e)
        }
    })),
    Ib = n(((e, t) => {
        var n = $();
        t.exports = r;

        function r(e) {
            var t = a(e);
            n.forEach(e.graph().dummyChains, function(n) {
                for (var r = e.node(n), a = r.edgeObj, o = i(e, t, a.v, a.w), s = o.path, c = o.lca, l = 0, u = s[l], d = !0; n !== a.w;) {
                    if (r = e.node(n), d) {
                        for (;
                            (u = s[l]) !== c && e.node(u).maxRank < r.rank;) l++;
                        u === c && (d = !1)
                    }
                    if (!d) {
                        for (; l < s.length - 1 && e.node(u = s[l + 1]).minRank <= r.rank;) l++;
                        u = s[l]
                    }
                    e.setParent(n, u), n = e.successors(n)[0]
                }
            })
        }

        function i(e, t, n, r) {
            var i = [],
                a = [],
                o = Math.min(t[n].low, t[r].low),
                s = Math.max(t[n].lim, t[r].lim),
                c = n,
                l;
            do c = e.parent(c), i.push(c); while (c && (t[c].low > o || s > t[c].lim));
            for (l = c, c = r;
                (c = e.parent(c)) !== l;) a.push(c);
            return {
                path: i.concat(a.reverse()),
                lca: l
            }
        }

        function a(e) {
            var t = {},
                r = 0;

            function i(a) {
                var o = r;
                n.forEach(e.children(a), i), t[a] = {
                    low: o,
                    lim: r++
                }
            }
            return n.forEach(e.children(), i), t
        }
    })),
    Lb = n(((e, t) => {
        var n = $(),
            r = Ab();
        t.exports = {
            run: i,
            cleanup: c
        };

        function i(e) {
            var t = r.addDummyNode(e, `root`, {}, `_root`),
                i = o(e),
                c = n.max(n.values(i)) - 1,
                l = 2 * c + 1;
            e.graph().nestingRoot = t, n.forEach(e.edges(), function(t) {
                e.edge(t).minlen *= l
            });
            var u = s(e) + 1;
            n.forEach(e.children(), function(n) {
                a(e, t, l, u, c, i, n)
            }), e.graph().nodeRankFactor = l
        }

        function a(e, t, i, o, s, c, l) {
            var u = e.children(l);
            if (!u.length) {
                l !== t && e.setEdge(t, l, {
                    weight: 0,
                    minlen: i
                });
                return
            }
            var d = r.addBorderNode(e, `_bt`),
                f = r.addBorderNode(e, `_bb`),
                p = e.node(l);
            e.setParent(d, l), p.borderTop = d, e.setParent(f, l), p.borderBottom = f, n.forEach(u, function(n) {
                a(e, t, i, o, s, c, n);
                var r = e.node(n),
                    u = r.borderTop ? r.borderTop : n,
                    p = r.borderBottom ? r.borderBottom : n,
                    m = r.borderTop ? o : 2 * o,
                    h = u === p ? s - c[l] + 1 : 1;
                e.setEdge(d, u, {
                    weight: m,
                    minlen: h,
                    nestingEdge: !0
                }), e.setEdge(p, f, {
                    weight: m,
                    minlen: h,
                    nestingEdge: !0
                })
            }), e.parent(l) || e.setEdge(t, d, {
                weight: 0,
                minlen: s + c[l]
            })
        }

        function o(e) {
            var t = {};

            function r(i, a) {
                var o = e.children(i);
                o && o.length && n.forEach(o, function(e) {
                    r(e, a + 1)
                }), t[i] = a
            }
            return n.forEach(e.children(), function(e) {
                r(e, 1)
            }), t
        }

        function s(e) {
            return n.reduce(e.edges(), function(t, n) {
                return t + e.edge(n).weight
            }, 0)
        }

        function c(e) {
            var t = e.graph();
            e.removeNode(t.nestingRoot), delete t.nestingRoot, n.forEach(e.edges(), function(t) {
                e.edge(t).nestingEdge && e.removeEdge(t)
            })
        }
    })),
    Rb = n(((e, t) => {
        var n = $(),
            r = Ab();
        t.exports = i;

        function i(e) {
            function t(r) {
                var i = e.children(r),
                    o = e.node(r);
                if (i.length && n.forEach(i, t), n.has(o, `minRank`)) {
                    o.borderLeft = [], o.borderRight = [];
                    for (var s = o.minRank, c = o.maxRank + 1; s < c; ++s) a(e, `borderLeft`, `_bl`, r, o, s), a(e, `borderRight`, `_br`, r, o, s)
                }
            }
            n.forEach(e.children(), t)
        }

        function a(e, t, n, i, a, o) {
            var s = {
                    width: 0,
                    height: 0,
                    rank: o,
                    borderType: t
                },
                c = a[t][o - 1],
                l = r.addDummyNode(e, `border`, s, n);
            a[t][o] = l, e.setParent(l, i), c && e.setEdge(c, l, {
                weight: 1
            })
        }
    })),
    zb = n(((e, t) => {
        var n = $();
        t.exports = {
            adjust: r,
            undo: i
        };

        function r(e) {
            var t = e.graph().rankdir.toLowerCase();
            (t === `lr` || t === `rl`) && a(e)
        }

        function i(e) {
            var t = e.graph().rankdir.toLowerCase();
            (t === `bt` || t === `rl`) && s(e), (t === `lr` || t === `rl`) && (l(e), a(e))
        }

        function a(e) {
            n.forEach(e.nodes(), function(t) {
                o(e.node(t))
            }), n.forEach(e.edges(), function(t) {
                o(e.edge(t))
            })
        }

        function o(e) {
            var t = e.width;
            e.width = e.height, e.height = t
        }

        function s(e) {
            n.forEach(e.nodes(), function(t) {
                c(e.node(t))
            }), n.forEach(e.edges(), function(t) {
                var r = e.edge(t);
                n.forEach(r.points, c), n.has(r, `y`) && c(r)
            })
        }

        function c(e) {
            e.y = -e.y
        }

        function l(e) {
            n.forEach(e.nodes(), function(t) {
                u(e.node(t))
            }), n.forEach(e.edges(), function(t) {
                var r = e.edge(t);
                n.forEach(r.points, u), n.has(r, `x`) && u(r)
            })
        }

        function u(e) {
            var t = e.x;
            e.x = e.y, e.y = t
        }
    })),
    Bb = n(((e, t) => {
        var n = $();
        t.exports = r;

        function r(e) {
            var t = {},
                r = n.filter(e.nodes(), function(t) {
                    return !e.children(t).length
                }),
                i = n.max(n.map(r, function(t) {
                    return e.node(t).rank
                })),
                a = n.map(n.range(i + 1), function() {
                    return []
                });

            function o(r) {
                n.has(t, r) || (t[r] = !0, a[e.node(r).rank].push(r), n.forEach(e.successors(r), o))
            }
            var s = n.sortBy(r, function(t) {
                return e.node(t).rank
            });
            return n.forEach(s, o), a
        }
    })),
    Vb = n(((e, t) => {
        var n = $();
        t.exports = r;

        function r(e, t) {
            for (var n = 0, r = 1; r < t.length; ++r) n += i(e, t[r - 1], t[r]);
            return n
        }

        function i(e, t, r) {
            for (var i = n.zipObject(r, n.map(r, function(e, t) {
                    return t
                })), a = n.flatten(n.map(t, function(t) {
                    return n.sortBy(n.map(e.outEdges(t), function(t) {
                        return {
                            pos: i[t.w],
                            weight: e.edge(t).weight
                        }
                    }), `pos`)
                }), !0), o = 1; o < r.length;) o <<= 1;
            var s = 2 * o - 1;
            --o;
            var c = n.map(Array(s), function() {
                    return 0
                }),
                l = 0;
            return n.forEach(a.forEach(function(e) {
                var t = e.pos + o;
                c[t] += e.weight;
                for (var n = 0; t > 0;) t % 2 && (n += c[t + 1]), t = t - 1 >> 1, c[t] += e.weight;
                l += e.weight * n
            })), l
        }
    })),
    Hb = n(((e, t) => {
        var n = $();
        t.exports = r;

        function r(e, t) {
            return n.map(t, function(t) {
                var r = e.inEdges(t);
                if (r.length) {
                    var i = n.reduce(r, function(t, n) {
                        var r = e.edge(n),
                            i = e.node(n.v);
                        return {
                            sum: t.sum + r.weight * i.order,
                            weight: t.weight + r.weight
                        }
                    }, {
                        sum: 0,
                        weight: 0
                    });
                    return {
                        v: t,
                        barycenter: i.sum / i.weight,
                        weight: i.weight
                    }
                } else return {
                    v: t
                }
            })
        }
    })),
    Ub = n(((e, t) => {
        var n = $();
        t.exports = r;

        function r(e, t) {
            var r = {};
            return n.forEach(e, function(e, t) {
                var i = r[e.v] = {
                    indegree: 0,
                    in: [],
                    out: [],
                    vs: [e.v],
                    i: t
                };
                n.isUndefined(e.barycenter) || (i.barycenter = e.barycenter, i.weight = e.weight)
            }), n.forEach(t.edges(), function(e) {
                var t = r[e.v],
                    i = r[e.w];
                !n.isUndefined(t) && !n.isUndefined(i) && (i.indegree++, t.out.push(r[e.w]))
            }), i(n.filter(r, function(e) {
                return !e.indegree
            }))
        }

        function i(e) {
            var t = [];

            function r(e) {
                return function(t) {
                    t.merged || (n.isUndefined(t.barycenter) || n.isUndefined(e.barycenter) || t.barycenter >= e.barycenter) && a(e, t)
                }
            }

            function i(t) {
                return function(n) {
                    n.in.push(t), --n.indegree === 0 && e.push(n)
                }
            }
            for (; e.length;) {
                var o = e.pop();
                t.push(o), n.forEach(o.in.reverse(), r(o)), n.forEach(o.out, i(o))
            }
            return n.map(n.filter(t, function(e) {
                return !e.merged
            }), function(e) {
                return n.pick(e, [`vs`, `i`, `barycenter`, `weight`])
            })
        }

        function a(e, t) {
            var n = 0,
                r = 0;
            e.weight && (n += e.barycenter * e.weight, r += e.weight), t.weight && (n += t.barycenter * t.weight, r += t.weight), e.vs = t.vs.concat(e.vs), e.barycenter = n / r, e.weight = r, e.i = Math.min(t.i, e.i), t.merged = !0
        }
    })),
    Wb = n(((e, t) => {
        var n = $(),
            r = Ab();
        t.exports = i;

        function i(e, t) {
            var i = r.partition(e, function(e) {
                    return n.has(e, `barycenter`)
                }),
                s = i.lhs,
                c = n.sortBy(i.rhs, function(e) {
                    return -e.i
                }),
                l = [],
                u = 0,
                d = 0,
                f = 0;
            s.sort(o(!!t)), f = a(l, c, f), n.forEach(s, function(e) {
                f += e.vs.length, l.push(e.vs), u += e.barycenter * e.weight, d += e.weight, f = a(l, c, f)
            });
            var p = {
                vs: n.flatten(l, !0)
            };
            return d && (p.barycenter = u / d, p.weight = d), p
        }

        function a(e, t, r) {
            for (var i; t.length && (i = n.last(t)).i <= r;) t.pop(), e.push(i.vs), r++;
            return r
        }

        function o(e) {
            return function(t, n) {
                return t.barycenter < n.barycenter ? -1 : t.barycenter > n.barycenter ? 1 : e ? n.i - t.i : t.i - n.i
            }
        }
    })),
    Gb = n(((e, t) => {
        var n = $(),
            r = Hb(),
            i = Ub(),
            a = Wb();
        t.exports = o;

        function o(e, t, l, u) {
            var d = e.children(t),
                f = e.node(t),
                p = f ? f.borderLeft : void 0,
                m = f ? f.borderRight : void 0,
                h = {};
            p && (d = n.filter(d, function(e) {
                return e !== p && e !== m
            }));
            var g = r(e, d);
            n.forEach(g, function(t) {
                if (e.children(t.v).length) {
                    var r = o(e, t.v, l, u);
                    h[t.v] = r, n.has(r, `barycenter`) && c(t, r)
                }
            });
            var _ = i(g, l);
            s(_, h);
            var v = a(_, u);
            if (p && (v.vs = n.flatten([p, v.vs, m], !0), e.predecessors(p).length)) {
                var y = e.node(e.predecessors(p)[0]),
                    b = e.node(e.predecessors(m)[0]);
                n.has(v, `barycenter`) || (v.barycenter = 0, v.weight = 0), v.barycenter = (v.barycenter * v.weight + y.order + b.order) / (v.weight + 2), v.weight += 2
            }
            return v
        }

        function s(e, t) {
            n.forEach(e, function(e) {
                e.vs = n.flatten(e.vs.map(function(e) {
                    return t[e] ? t[e].vs : e
                }), !0)
            })
        }

        function c(e, t) {
            n.isUndefined(e.barycenter) ? (e.barycenter = t.barycenter, e.weight = t.weight) : (e.barycenter = (e.barycenter * e.weight + t.barycenter * t.weight) / (e.weight + t.weight), e.weight += t.weight)
        }
    })),
    Kb = n(((e, t) => {
        var n = $(),
            r = Py().Graph;
        t.exports = i;

        function i(e, t, i) {
            var o = a(e),
                s = new r({
                    compound: !0
                }).setGraph({
                    root: o
                }).setDefaultNodeLabel(function(t) {
                    return e.node(t)
                });
            return n.forEach(e.nodes(), function(r) {
                var a = e.node(r),
                    c = e.parent(r);
                (a.rank === t || a.minRank <= t && t <= a.maxRank) && (s.setNode(r), s.setParent(r, c || o), n.forEach(e[i](r), function(t) {
                    var i = t.v === r ? t.w : t.v,
                        a = s.edge(i, r),
                        o = n.isUndefined(a) ? 0 : a.weight;
                    s.setEdge(i, r, {
                        weight: e.edge(t).weight + o
                    })
                }), n.has(a, `minRank`) && s.setNode(r, {
                    borderLeft: a.borderLeft[t],
                    borderRight: a.borderRight[t]
                }))
            }), s
        }

        function a(e) {
            for (var t; e.hasNode(t = n.uniqueId(`_root`)););
            return t
        }
    })),
    qb = n(((e, t) => {
        var n = $();
        t.exports = r;

        function r(e, t, r) {
            var i = {},
                a;
            n.forEach(r, function(n) {
                for (var r = e.parent(n), o, s; r;) {
                    if (o = e.parent(r), o ? (s = i[o], i[o] = r) : (s = a, a = r), s && s !== r) {
                        t.setEdge(s, r);
                        return
                    }
                    r = o
                }
            })
        }
    })),
    Jb = n(((e, t) => {
        var n = $(),
            r = Bb(),
            i = Vb(),
            a = Gb(),
            o = Kb(),
            s = qb(),
            c = Py().Graph,
            l = Ab();
        t.exports = u;

        function u(e) {
            var t = l.maxRank(e),
                a = d(e, n.range(1, t + 1), `inEdges`),
                o = d(e, n.range(t - 1, -1, -1), `outEdges`),
                s = r(e);
            p(e, s);
            for (var c = 1 / 0, u, m = 0, h = 0; h < 4; ++m, ++h) {
                f(m % 2 ? a : o, m % 4 >= 2), s = l.buildLayerMatrix(e);
                var g = i(e, s);
                g < c && (h = 0, u = n.cloneDeep(s), c = g)
            }
            p(e, u)
        }

        function d(e, t, r) {
            return n.map(t, function(t) {
                return o(e, t, r)
            })
        }

        function f(e, t) {
            var r = new c;
            n.forEach(e, function(e) {
                var i = e.graph().root,
                    o = a(e, i, r, t);
                n.forEach(o.vs, function(t, n) {
                    e.node(t).order = n
                }), s(e, r, o.vs)
            })
        }

        function p(e, t) {
            n.forEach(t, function(t) {
                n.forEach(t, function(t, n) {
                    e.node(t).order = n
                })
            })
        }
    })),
    Yb = n(((e, t) => {
        var n = $(),
            r = Py().Graph,
            i = Ab();
        t.exports = {
            positionX: g,
            findType1Conflicts: a,
            findType2Conflicts: o,
            addConflict: c,
            hasConflict: l,
            verticalAlignment: u,
            horizontalCompaction: d,
            alignCoordinates: m,
            findSmallestWidthAlignment: p,
            balance: h
        };

        function a(e, t) {
            var r = {};

            function i(t, i) {
                var a = 0,
                    o = 0,
                    l = t.length,
                    u = n.last(i);
                return n.forEach(i, function(t, d) {
                    var f = s(e, t),
                        p = f ? e.node(f).order : l;
                    (f || t === u) && (n.forEach(i.slice(o, d + 1), function(t) {
                        n.forEach(e.predecessors(t), function(n) {
                            var i = e.node(n),
                                o = i.order;
                            (o < a || p < o) && !(i.dummy && e.node(t).dummy) && c(r, n, t)
                        })
                    }), o = d + 1, a = p)
                }), i
            }
            return n.reduce(t, i), r
        }

        function o(e, t) {
            var r = {};

            function i(t, i, a, o, s) {
                var l;
                n.forEach(n.range(i, a), function(i) {
                    l = t[i], e.node(l).dummy && n.forEach(e.predecessors(l), function(t) {
                        var n = e.node(t);
                        n.dummy && (n.order < o || n.order > s) && c(r, t, l)
                    })
                })
            }

            function a(t, r) {
                var a = -1,
                    o, s = 0;
                return n.forEach(r, function(n, c) {
                    if (e.node(n).dummy === `border`) {
                        var l = e.predecessors(n);
                        l.length && (o = e.node(l[0]).order, i(r, s, c, a, o), s = c, a = o)
                    }
                    i(r, s, r.length, o, t.length)
                }), r
            }
            return n.reduce(t, a), r
        }

        function s(e, t) {
            if (e.node(t).dummy) return n.find(e.predecessors(t), function(t) {
                return e.node(t).dummy
            })
        }

        function c(e, t, n) {
            if (t > n) {
                var r = t;
                t = n, n = r
            }
            var i = e[t];
            i || (e[t] = i = {}), i[n] = !0
        }

        function l(e, t, r) {
            if (t > r) {
                var i = t;
                t = r, r = i
            }
            return n.has(e[t], r)
        }

        function u(e, t, r, i) {
            var a = {},
                o = {},
                s = {};
            return n.forEach(t, function(e) {
                n.forEach(e, function(e, t) {
                    a[e] = e, o[e] = e, s[e] = t
                })
            }), n.forEach(t, function(e) {
                var t = -1;
                n.forEach(e, function(e) {
                    var c = i(e);
                    if (c.length) {
                        c = n.sortBy(c, function(e) {
                            return s[e]
                        });
                        for (var u = (c.length - 1) / 2, d = Math.floor(u), f = Math.ceil(u); d <= f; ++d) {
                            var p = c[d];
                            o[e] === e && t < s[p] && !l(r, e, p) && (o[p] = e, o[e] = a[e] = a[p], t = s[p])
                        }
                    }
                })
            }), {
                root: a,
                align: o
            }
        }

        function d(e, t, r, i, a) {
            var o = {},
                s = f(e, t, r, a),
                c = a ? `borderLeft` : `borderRight`;

            function l(e, t) {
                for (var n = s.nodes(), r = n.pop(), i = {}; r;) i[r] ? e(r) : (i[r] = !0, n.push(r), n = n.concat(t(r))), r = n.pop()
            }

            function u(e) {
                o[e] = s.inEdges(e).reduce(function(e, t) {
                    return Math.max(e, o[t.v] + s.edge(t))
                }, 0)
            }

            function d(t) {
                var n = s.outEdges(t).reduce(function(e, t) {
                        return Math.min(e, o[t.w] - s.edge(t))
                    }, 1 / 0),
                    r = e.node(t);
                n !== 1 / 0 && r.borderType !== c && (o[t] = Math.max(o[t], n))
            }
            return l(u, s.predecessors.bind(s)), l(d, s.successors.bind(s)), n.forEach(i, function(e) {
                o[e] = o[r[e]]
            }), o
        }

        function f(e, t, i, a) {
            var o = new r,
                s = e.graph(),
                c = _(s.nodesep, s.edgesep, a);
            return n.forEach(t, function(t) {
                var r;
                n.forEach(t, function(t) {
                    var n = i[t];
                    if (o.setNode(n), r) {
                        var a = i[r],
                            s = o.edge(a, n);
                        o.setEdge(a, n, Math.max(c(e, t, r), s || 0))
                    }
                    r = t
                })
            }), o
        }

        function p(e, t) {
            return n.minBy(n.values(t), function(t) {
                var r = -1 / 0,
                    i = 1 / 0;
                return n.forIn(t, function(t, n) {
                    var a = v(e, n) / 2;
                    r = Math.max(t + a, r), i = Math.min(t - a, i)
                }), r - i
            })
        }

        function m(e, t) {
            var r = n.values(t),
                i = n.min(r),
                a = n.max(r);
            n.forEach([`u`, `d`], function(r) {
                n.forEach([`l`, `r`], function(o) {
                    var s = r + o,
                        c = e[s],
                        l;
                    if (c !== t) {
                        var u = n.values(c);
                        l = o === `l` ? i - n.min(u) : a - n.max(u), l && (e[s] = n.mapValues(c, function(e) {
                            return e + l
                        }))
                    }
                })
            })
        }

        function h(e, t) {
            return n.mapValues(e.ul, function(r, i) {
                if (t) return e[t.toLowerCase()][i];
                var a = n.sortBy(n.map(e, i));
                return (a[1] + a[2]) / 2
            })
        }

        function g(e) {
            var t = i.buildLayerMatrix(e),
                r = n.merge(a(e, t), o(e, t)),
                s = {},
                c;
            return n.forEach([`u`, `d`], function(i) {
                c = i === `u` ? t : n.values(t).reverse(), n.forEach([`l`, `r`], function(t) {
                    t === `r` && (c = n.map(c, function(e) {
                        return n.values(e).reverse()
                    }));
                    var a = (i === `u` ? e.predecessors : e.successors).bind(e),
                        o = u(e, c, r, a),
                        l = d(e, c, o.root, o.align, t === `r`);
                    t === `r` && (l = n.mapValues(l, function(e) {
                        return -e
                    })), s[i + t] = l
                })
            }), m(s, p(e, s)), h(s, e.graph().align)
        }

        function _(e, t, r) {
            return function(i, a, o) {
                var s = i.node(a),
                    c = i.node(o),
                    l = 0,
                    u;
                if (l += s.width / 2, n.has(s, `labelpos`)) switch (s.labelpos.toLowerCase()) {
                    case `l`:
                        u = -s.width / 2;
                        break;
                    case `r`:
                        u = s.width / 2;
                        break
                }
                if (u && (l += r ? u : -u), u = 0, l += (s.dummy ? t : e) / 2, l += (c.dummy ? t : e) / 2, l += c.width / 2, n.has(c, `labelpos`)) switch (c.labelpos.toLowerCase()) {
                    case `l`:
                        u = c.width / 2;
                        break;
                    case `r`:
                        u = -c.width / 2;
                        break
                }
                return u && (l += r ? u : -u), u = 0, l
            }
        }

        function v(e, t) {
            return e.node(t).width
        }
    })),
    Xb = n(((e, t) => {
        var n = $(),
            r = Ab(),
            i = Yb().positionX;
        t.exports = a;

        function a(e) {
            e = r.asNonCompoundGraph(e), o(e), n.forEach(i(e), function(t, n) {
                e.node(n).x = t
            })
        }

        function o(e) {
            var t = r.buildLayerMatrix(e),
                i = e.graph().ranksep,
                a = 0;
            n.forEach(t, function(t) {
                var r = n.max(n.map(t, function(t) {
                    return e.node(t).height
                }));
                n.forEach(t, function(t) {
                    e.node(t).y = a + r / 2
                }), a += r + i
            })
        }
    })),
    Zb = n(((e, t) => {
        var n = $(),
            r = kb(),
            i = jb(),
            a = Fb(),
            o = Ab().normalizeRanks,
            s = Ib(),
            c = Ab().removeEmptyRanks,
            l = Lb(),
            u = Rb(),
            d = zb(),
            f = Jb(),
            p = Xb(),
            m = Ab(),
            h = Py().Graph;
        t.exports = g;

        function g(e, t) {
            var n = t && t.debugTiming ? m.time : m.notime;
            n(`layout`, function() {
                var t = n(`  buildLayoutGraph`, function() {
                    return D(e)
                });
                n(`  runLayout`, function() {
                    _(t, n)
                }), n(`  updateInputGraph`, function() {
                    v(e, t)
                })
            })
        }

        function _(e, t) {
            t(`    makeSpaceForEdgeLabels`, function() {
                O(e)
            }), t(`    removeSelfEdges`, function() {
                L(e)
            }), t(`    acyclic`, function() {
                r.run(e)
            }), t(`    nestingGraph.run`, function() {
                l.run(e)
            }), t(`    rank`, function() {
                a(m.asNonCompoundGraph(e))
            }), t(`    injectEdgeLabelProxies`, function() {
                k(e)
            }), t(`    removeEmptyRanks`, function() {
                c(e)
            }), t(`    nestingGraph.cleanup`, function() {
                l.cleanup(e)
            }), t(`    normalizeRanks`, function() {
                o(e)
            }), t(`    assignRankMinMax`, function() {
                A(e)
            }), t(`    removeEdgeLabelProxies`, function() {
                j(e)
            }), t(`    normalize.run`, function() {
                i.run(e)
            }), t(`    parentDummyChains`, function() {
                s(e)
            }), t(`    addBorderSegments`, function() {
                u(e)
            }), t(`    order`, function() {
                f(e)
            }), t(`    insertSelfEdges`, function() {
                R(e)
            }), t(`    adjustCoordinateSystem`, function() {
                d.adjust(e)
            }), t(`    position`, function() {
                p(e)
            }), t(`    positionSelfEdges`, function() {
                z(e)
            }), t(`    removeBorderNodes`, function() {
                I(e)
            }), t(`    normalize.undo`, function() {
                i.undo(e)
            }), t(`    fixupEdgeLabelCoords`, function() {
                P(e)
            }), t(`    undoCoordinateSystem`, function() {
                d.undo(e)
            }), t(`    translateGraph`, function() {
                M(e)
            }), t(`    assignNodeIntersects`, function() {
                N(e)
            }), t(`    reversePoints`, function() {
                F(e)
            }), t(`    acyclic.undo`, function() {
                r.undo(e)
            })
        }

        function v(e, t) {
            n.forEach(e.nodes(), function(n) {
                var r = e.node(n),
                    i = t.node(n);
                r && (r.x = i.x, r.y = i.y, t.children(n).length && (r.width = i.width, r.height = i.height))
            }), n.forEach(e.edges(), function(r) {
                var i = e.edge(r),
                    a = t.edge(r);
                i.points = a.points, n.has(a, `x`) && (i.x = a.x, i.y = a.y)
            }), e.graph().width = t.graph().width, e.graph().height = t.graph().height
        }
        var y = [`nodesep`, `edgesep`, `ranksep`, `marginx`, `marginy`],
            b = {
                ranksep: 50,
                edgesep: 20,
                nodesep: 50,
                rankdir: `tb`
            },
            x = [`acyclicer`, `ranker`, `rankdir`, `align`],
            S = [`width`, `height`],
            C = {
                width: 0,
                height: 0
            },
            w = [`minlen`, `weight`, `width`, `height`, `labeloffset`],
            T = {
                minlen: 1,
                weight: 1,
                width: 0,
                height: 0,
                labeloffset: 10,
                labelpos: `r`
            },
            E = [`labelpos`];

        function D(e) {
            var t = new h({
                    multigraph: !0,
                    compound: !0
                }),
                r = V(e.graph());
            return t.setGraph(n.merge({}, b, B(r, y), n.pick(r, x))), n.forEach(e.nodes(), function(r) {
                var i = V(e.node(r));
                t.setNode(r, n.defaults(B(i, S), C)), t.setParent(r, e.parent(r))
            }), n.forEach(e.edges(), function(r) {
                var i = V(e.edge(r));
                t.setEdge(r, n.merge({}, T, B(i, w), n.pick(i, E)))
            }), t
        }

        function O(e) {
            var t = e.graph();
            t.ranksep /= 2, n.forEach(e.edges(), function(n) {
                var r = e.edge(n);
                r.minlen *= 2, r.labelpos.toLowerCase() !== `c` && (t.rankdir === `TB` || t.rankdir === `BT` ? r.width += r.labeloffset : r.height += r.labeloffset)
            })
        }

        function k(e) {
            n.forEach(e.edges(), function(t) {
                var n = e.edge(t);
                if (n.width && n.height) {
                    var r = e.node(t.v),
                        i = {
                            rank: (e.node(t.w).rank - r.rank) / 2 + r.rank,
                            e: t
                        };
                    m.addDummyNode(e, `edge-proxy`, i, `_ep`)
                }
            })
        }

        function A(e) {
            var t = 0;
            n.forEach(e.nodes(), function(r) {
                var i = e.node(r);
                i.borderTop && (i.minRank = e.node(i.borderTop).rank, i.maxRank = e.node(i.borderBottom).rank, t = n.max(t, i.maxRank))
            }), e.graph().maxRank = t
        }

        function j(e) {
            n.forEach(e.nodes(), function(t) {
                var n = e.node(t);
                n.dummy === `edge-proxy` && (e.edge(n.e).labelRank = n.rank, e.removeNode(t))
            })
        }

        function M(e) {
            var t = 1 / 0,
                r = 0,
                i = 1 / 0,
                a = 0,
                o = e.graph(),
                s = o.marginx || 0,
                c = o.marginy || 0;

            function l(e) {
                var n = e.x,
                    o = e.y,
                    s = e.width,
                    c = e.height;
                t = Math.min(t, n - s / 2), r = Math.max(r, n + s / 2), i = Math.min(i, o - c / 2), a = Math.max(a, o + c / 2)
            }
            n.forEach(e.nodes(), function(t) {
                l(e.node(t))
            }), n.forEach(e.edges(), function(t) {
                var r = e.edge(t);
                n.has(r, `x`) && l(r)
            }), t -= s, i -= c, n.forEach(e.nodes(), function(n) {
                var r = e.node(n);
                r.x -= t, r.y -= i
            }), n.forEach(e.edges(), function(r) {
                var a = e.edge(r);
                n.forEach(a.points, function(e) {
                    e.x -= t, e.y -= i
                }), n.has(a, `x`) && (a.x -= t), n.has(a, `y`) && (a.y -= i)
            }), o.width = r - t + s, o.height = a - i + c
        }

        function N(e) {
            n.forEach(e.edges(), function(t) {
                var n = e.edge(t),
                    r = e.node(t.v),
                    i = e.node(t.w),
                    a, o;
                n.points ? (a = n.points[0], o = n.points[n.points.length - 1]) : (n.points = [], a = i, o = r), n.points.unshift(m.intersectRect(r, a)), n.points.push(m.intersectRect(i, o))
            })
        }

        function P(e) {
            n.forEach(e.edges(), function(t) {
                var r = e.edge(t);
                if (n.has(r, `x`)) switch ((r.labelpos === `l` || r.labelpos === `r`) && (r.width -= r.labeloffset), r.labelpos) {
                    case `l`:
                        r.x -= r.width / 2 + r.labeloffset;
                        break;
                    case `r`:
                        r.x += r.width / 2 + r.labeloffset;
                        break
                }
            })
        }

        function F(e) {
            n.forEach(e.edges(), function(t) {
                var n = e.edge(t);
                n.reversed && n.points.reverse()
            })
        }

        function I(e) {
            n.forEach(e.nodes(), function(t) {
                if (e.children(t).length) {
                    var r = e.node(t),
                        i = e.node(r.borderTop),
                        a = e.node(r.borderBottom),
                        o = e.node(n.last(r.borderLeft)),
                        s = e.node(n.last(r.borderRight));
                    r.width = Math.abs(s.x - o.x), r.height = Math.abs(a.y - i.y), r.x = o.x + r.width / 2, r.y = i.y + r.height / 2
                }
            }), n.forEach(e.nodes(), function(t) {
                e.node(t).dummy === `border` && e.removeNode(t)
            })
        }

        function L(e) {
            n.forEach(e.edges(), function(t) {
                if (t.v === t.w) {
                    var n = e.node(t.v);
                    n.selfEdges ||= [], n.selfEdges.push({
                        e: t,
                        label: e.edge(t)
                    }), e.removeEdge(t)
                }
            })
        }

        function R(e) {
            var t = m.buildLayerMatrix(e);
            n.forEach(t, function(t) {
                var r = 0;
                n.forEach(t, function(t, i) {
                    var a = e.node(t);
                    a.order = i + r, n.forEach(a.selfEdges, function(t) {
                        m.addDummyNode(e, `selfedge`, {
                            width: t.label.width,
                            height: t.label.height,
                            rank: a.rank,
                            order: i + ++r,
                            e: t.e,
                            label: t.label
                        }, `_se`)
                    }), delete a.selfEdges
                })
            })
        }

        function z(e) {
            n.forEach(e.nodes(), function(t) {
                var n = e.node(t);
                if (n.dummy === `selfedge`) {
                    var r = e.node(n.e.v),
                        i = r.x + r.width / 2,
                        a = r.y,
                        o = n.x - i,
                        s = r.height / 2;
                    e.setEdge(n.e, n.label), e.removeNode(t), n.label.points = [{
                        x: i + 2 * o / 3,
                        y: a - s
                    }, {
                        x: i + 5 * o / 6,
                        y: a - s
                    }, {
                        x: i + o,
                        y: a
                    }, {
                        x: i + 5 * o / 6,
                        y: a + s
                    }, {
                        x: i + 2 * o / 3,
                        y: a + s
                    }], n.label.x = n.x, n.label.y = n.y
                }
            })
        }

        function B(e, t) {
            return n.mapValues(n.pick(e, t), Number)
        }

        function V(e) {
            var t = {};
            return n.forEach(e, function(e, n) {
                t[n.toLowerCase()] = e
            }), t
        }
    })),
    Qb = n(((e, t) => {
        var n = $(),
            r = Ab(),
            i = Py().Graph;
        t.exports = {
            debugOrdering: a
        };

        function a(e) {
            var t = r.buildLayerMatrix(e),
                a = new i({
                    compound: !0,
                    multigraph: !0
                }).setGraph({});
            return n.forEach(e.nodes(), function(t) {
                a.setNode(t, {
                    label: t
                }), a.setParent(t, `layer` + e.node(t).rank)
            }), n.forEach(e.edges(), function(e) {
                a.setEdge(e.v, e.w, {}, e.name)
            }), n.forEach(t, function(e, t) {
                var r = `layer` + t;
                a.setNode(r, {
                    rank: `same`
                }), n.reduce(e, function(e, t) {
                    return a.setEdge(e, t, {
                        style: `invis`
                    }), t
                })
            }), a
        }
    })),
    $b = n(((e, t) => {
        t.exports = `0.8.5`
    })),
    ex = e(n(((e, t) => {
        t.exports = {
            graphlib: Py(),
            layout: Zb(),
            debug: Qb(),
            util: {
                time: Ab().time,
                notime: Ab().notime
            },
            version: $b()
        }
    }))(), 1);

function tx() {
    return u({
        queryKey: [`directory`, `org-chart`],
        queryFn: async () => {
            let e = await f(`/kapi/v1/company/directory/org-chart/`);
            return Pe.parse(e.data)
        },
        staleTime: 3e5
    })
}

function nx(e, t) {
    if (e.length <= 8) return null;
    let n = e => (t.get(e) ?.length ?? 0) > 0,
        r = e.filter(e => !n(e));
    return r.length < 2 ? null : {
        branches: e.filter(n),
        leaves: r
    }
}

function rx(e, t) {
    let n = e.length > 12,
        r = n && !t ? e.slice(0, 12) : e,
        i = e.length - r.length,
        a = r.map(e => ({
            kind: `card`,
            id: e
        }));
    i > 0 ? a.push({
        kind: `more`,
        hidden: i
    }) : n && a.push({
        kind: `less`
    });
    let o = Math.max(1, Math.min(a.length, n && t ? 8 : 4)),
        s = Math.ceil(a.length / o);
    return {
        cells: a.map((e, t) => ({ ...e,
            col: t % o,
            row: Math.floor(t / o)
        })),
        cols: o,
        rows: s,
        hidden: i,
        width: 32 + o * 244 + (o - 1) * 16,
        height: 32 + s * 104 + (s - 1) * 16
    }
}

function ix(e, t) {
    return {
        x: e.x + 16 + t.col * 260,
        y: e.y + 16 + t.row * 120
    }
}
var ax = [`#5B5BFF`, `#8A4DFF`, `#16A34A`, `#0EA5E9`, `#F59E0B`, `#EC4899`, `#0D9488`, `#475569`, `#be185d`, `#2563EB`];

function ox(e) {
    let t = 0;
    for (let n = 0; n < e.length; n++) t = t * 31 + e.charCodeAt(n) >>> 0;
    return ax[t % ax.length]
}
var sx = (0, q.memo)(({
    data: e
}) => {
    let t = e.directCount > 0;
    return (0, J.jsxs)(`div`, {
        className: `d2-orgflow-card${e.isRoot?` root`:``}`,
        onClick: () => t && e.onToggle(e.nodeId),
        style: {
            width: 244,
            height: 104,
            cursor: t ? `pointer` : `default`
        },
        children: [(0, J.jsx)(wp, {
            type: `target`,
            position: Y.Top,
            style: {
                opacity: 0
            }
        }), (0, J.jsxs)(`div`, {
            className: `d2-orgflow-row`,
            children: [e.logo ? (0, J.jsx)(`img`, {
                className: `d2-orgflow-av`,
                src: e.logo,
                alt: e.name
            }) : (0, J.jsx)(`div`, {
                className: `d2-orgflow-av d2-orgflow-av-fallback`,
                style: {
                    background: e.color
                },
                children: Pt(e.name)
            }), (0, J.jsxs)(`div`, {
                className: `d2-orgflow-body`,
                children: [(0, J.jsx)(`div`, {
                    className: `d2-orgflow-name`,
                    title: e.name,
                    children: e.name
                }), (0, J.jsx)(`div`, {
                    className: `d2-orgflow-role`,
                    title: e.designation,
                    children: e.designation || `—`
                }), e.department && (0, J.jsx)(`div`, {
                    className: `d2-orgflow-dept`,
                    children: e.department
                })]
            })]
        }), t && (0, J.jsx)(`div`, {
            className: `d2-orgflow-toggle${e.collapsed?` collapsed`:``}`,
            title: e.collapsed ? `Expand` : `Collapse`,
            children: e.collapsed ? `+${e.directCount}` : `−`
        }), (0, J.jsx)(wp, {
            type: `source`,
            position: Y.Bottom,
            style: {
                opacity: 0
            }
        })]
    })
});
sx.displayName = `OrgCardNode`;
var cx = (0, q.memo)(({
    data: e
}) => (0, J.jsx)(`div`, {
    className: `d2-orgflow-group`,
    style: {
        width: e.width,
        height: e.height
    },
    children: (0, J.jsx)(wp, {
        type: `target`,
        position: Y.Top,
        style: {
            opacity: 0
        }
    })
}));
cx.displayName = `OrgGroupNode`;
var lx = (0, q.memo)(({
    data: e
}) => (0, J.jsx)(`button`, {
    type: `button`,
    className: `d2-orgflow-more nopan`,
    title: e.title,
    onClick: () => e.onToggleGroup(e.managerId),
    style: {
        width: 244,
        height: 104
    },
    children: e.label
}));
lx.displayName = `OrgMoreNode`;
var ux = {
    orgCard: sx,
    orgGroup: cx,
    orgMore: lx
};

function dx(e, t, n) {
    let r = new ex.default.graphlib.Graph;
    r.setGraph({
        rankdir: `TB`,
        nodesep: 36,
        ranksep: 72,
        marginx: 20,
        marginy: 20
    }), r.setDefaultEdgeLabel(() => ({}));
    let i = e => n.get(e) ?? {
        w: 244,
        h: 104
    };
    return e.forEach(e => r.setNode(e.id, {
        width: i(e.id).w,
        height: i(e.id).h
    })), t.forEach(e => r.setEdge(e.source, e.target)), ex.default.layout(r), e.map(e => {
        let t = r.node(e.id),
            {
                w: n,
                h: a
            } = i(e.id);
        return { ...e,
            position: {
                x: t.x - n / 2,
                y: t.y - a / 2
            }
        }
    })
}

function fx({
    raw: e
}) {
    let t = Zf(),
        [n, r] = (0, q.useState)(new Set),
        [i, a] = (0, q.useState)(new Set),
        o = (0, q.useRef)(!1),
        {
            childrenMap: s,
            roots: c,
            rootIds: l
        } = (0, q.useMemo)(() => {
            let t = new Set(e.map(e => e.id)),
                n = new Map,
                r = [];
            for (let i of e) {
                let e = i.manager_id && t.has(i.manager_id) ? i.manager_id : null;
                e ? n.set(e, [...n.get(e) ?? [], i.id]) : r.push(i)
            }
            return {
                childrenMap: n,
                roots: r,
                rootIds: new Set(r.map(e => e.id))
            }
        }, [e]),
        u = (0, q.useMemo)(() => new Map(e.map(e => [e.id, e])), [e]),
        d = (0, q.useCallback)(e => {
            r(t => {
                let n = new Set(t);
                return n.has(e) ? n.delete(e) : n.add(e), n
            })
        }, []),
        f = (0, q.useCallback)(e => {
            a(t => {
                let n = new Set(t);
                return n.has(e) ? n.delete(e) : (n.add(e), o.current = !0), n
            })
        }, []),
        {
            nodes: p,
            edges: m
        } = (0, q.useMemo)(() => {
            let e = [],
                t = [],
                r = [...c.map(e => e.id)];
            for (; r.length;) {
                let a = r.shift();
                if (e.push(a), n.has(a)) continue;
                let o = s.get(a) ?? [],
                    c = nx(o, s);
                if (!c) {
                    r.push(...o);
                    continue
                }
                r.push(...c.branches), t.push({
                    managerId: a,
                    leaves: c.leaves,
                    grid: rx(c.leaves, i.has(a))
                })
            }
            let a = new Set(e),
                o = e => {
                    let t = u.get(e);
                    return {
                        id: e,
                        type: `orgCard`,
                        position: {
                            x: 0,
                            y: 0
                        },
                        data: {
                            nodeId: e,
                            name: t.name,
                            designation: t.designation,
                            department: t.department,
                            logo: t.logo,
                            color: ox(e),
                            directCount: (s.get(e) ?? []).length,
                            collapsed: n.has(e),
                            isRoot: l.has(e),
                            onToggle: d
                        }
                    }
                },
                p = {
                    type: `smoothstep`,
                    style: {
                        stroke: `var(--ink-subtle, #c7c7d1)`,
                        strokeWidth: 1.5
                    },
                    markerEnd: {
                        type: ul.ArrowClosed,
                        color: `var(--ink-subtle, #c7c7d1)`
                    }
                },
                m = e.map(o),
                h = [];
            for (let t of e) {
                let e = u.get(t);
                e.manager_id && a.has(e.manager_id) && h.push({
                    id: `${e.manager_id}->${t}`,
                    source: e.manager_id,
                    target: t,
                    ...p
                })
            }
            let g = new Map;
            for (let {
                    managerId: e,
                    grid: n
                } of t) {
                let t = `grp:${e}`;
                g.set(t, {
                    w: n.width,
                    h: n.height
                }), m.push({
                    id: t,
                    type: `orgGroup`,
                    position: {
                        x: 0,
                        y: 0
                    },
                    data: {
                        width: n.width,
                        height: n.height
                    }
                }), h.push({
                    id: `${e}->${t}`,
                    source: e,
                    target: t,
                    ...p
                })
            }
            let _ = dx(m, h, g),
                v = new Map(_.map(e => [e.id, e.position])),
                y = [];
            for (let {
                    managerId: e,
                    leaves: n,
                    grid: r
                } of t) {
                let t = v.get(`grp:${e}`);
                for (let i of r.cells) {
                    let r = ix(t, i);
                    if (i.kind === `card`) {
                        y.push({ ...o(i.id),
                            position: r
                        });
                        continue
                    }
                    y.push({
                        id: `more:${e}`,
                        type: `orgMore`,
                        position: r,
                        data: {
                            managerId: e,
                            onToggleGroup: f,
                            label: i.kind === `more` ? `+${i.hidden} more` : `Show fewer`,
                            title: i.kind === `more` ? `Show all ${n.length} reports` : `Collapse this team`
                        }
                    })
                }
            }
            return {
                nodes: [..._, ...y],
                edges: h
            }
        }, [c, l, s, u, n, i, d, f]);
    return (0, q.useEffect)(() => {
        if (o.current) {
            o.current = !1;
            return
        }
        let e = setTimeout(() => t.fitView({
            padding: .2,
            duration: 300
        }), 50);
        return () => clearTimeout(e)
    }, [p.length, t]), (0, J.jsx)(rh, {
        nodes: p,
        edges: m,
        nodeTypes: ux,
        fitView: !0,
        minZoom: .2,
        maxZoom: 1.8,
        nodesDraggable: !1,
        nodesConnectable: !1,
        elementsSelectable: !1,
        proOptions: {
            hideAttribution: !0
        },
        children: (0, J.jsx)(uh, {
            variant: oh.Dots,
            gap: 20,
            size: 1,
            color: `rgba(0,0,0,.06)`
        })
    })
}

function px(e) {
    let t = e => /[",\n]/.test(e) ? `"${e.replace(/"/g,`""`)}"` : e,
        n = new Map(e.map(e => [e.id, e.name])),
        r = [`Employee`, `Designation`, `Department`, `Reports To`].join(`,`),
        i = e.map(e => [e.name, e.designation || ``, e.department || ``, e.manager_id && n.get(e.manager_id) || ``].map(t).join(`,`)).join(`
`),
        a = new Blob([r + `
` + i], {
            type: `text/csv;charset=utf-8;`
        }),
        o = URL.createObjectURL(a),
        s = document.createElement(`a`);
    return s.href = o, s.download = `org-chart_${e.length}.csv`, document.body.appendChild(s), s.click(), s.remove(), setTimeout(() => URL.revokeObjectURL(o), 1e3), e.length
}

function mx({
    nodes: e
}) {
    let t = Zf(),
        {
            toast: n
        } = w();

    function r() {
        let t = px(e);
        n({
            title: `Export`,
            message: `Exported the reporting hierarchy for ${t} employee${t===1?``:`s`} to CSV`,
            variant: `success`
        })
    }
    return (0, J.jsxs)(`div`, {
        className: `d2-filter-row`,
        children: [(0, J.jsx)(`button`, {
            className: `d2-fchip on`,
            children: `Top-down`
        }), (0, J.jsxs)(`div`, {
            style: {
                marginLeft: `auto`,
                display: `flex`,
                gap: 5
            },
            children: [(0, J.jsx)(`button`, {
                className: `btn bs bxs`,
                onClick: () => t.zoomOut(),
                children: `−`
            }), (0, J.jsx)(`button`, {
                className: `btn bs bxs`,
                onClick: () => t.fitView({
                    padding: .2,
                    duration: 300
                }),
                children: `Fit`
            }), (0, J.jsx)(`button`, {
                className: `btn bs bxs`,
                onClick: () => t.zoomIn(),
                children: `+`
            }), (0, J.jsx)(`button`, {
                className: `btn bp bxs`,
                onClick: r,
                children: `⬇ Export`
            })]
        })]
    })
}

function hx({
    onGoToPeople: e
}) {
    let {
        data: t,
        isLoading: n,
        isError: r
    } = tx();
    return n ? (0, J.jsx)(lt, {}) : r || !t ? (0, J.jsx)(`div`, {
        className: `d2-card`,
        style: {
            textAlign: `center`,
            color: `var(--danger)`
        },
        children: `Failed to load org chart.`
    }) : t.nodes.length === 0 ? (0, J.jsxs)(`div`, {
        className: `d2-card`,
        style: {
            textAlign: `center`,
            padding: `32px 20px`
        },
        children: [(0, J.jsx)(`div`, {
            style: {
                fontSize: 14,
                fontWeight: 700,
                marginBottom: 4
            },
            children: `No reporting structure has been set up yet`
        }), (0, J.jsx)(`div`, {
            style: {
                fontSize: 12.5,
                color: `var(--ink-muted)`,
                marginBottom: e ? 16 : 0
            },
            children: `Assign a manager to each employee in the People list to build the org chart.`
        }), e && (0, J.jsx)(`button`, {
            className: `btn bp bsm`,
            onClick: e,
            children: `Assign Managers →`
        })]
    }) : (0, J.jsxs)($m, {
        children: [(0, J.jsx)(mx, {
            nodes: t.nodes
        }), (0, J.jsx)(`div`, {
            className: `d2-orgflow-wrap`,
            children: (0, J.jsx)(fx, {
                raw: t.nodes
            })
        })]
    })
}

function gx() {
    let e = l();
    return d({
        mutationFn: e => f(`/kapi/v1/company/directory/add-employee/`, {
            method: `POST`,
            body: JSON.stringify(e)
        }),
        onSuccess: t => {
            t.status && (e.invalidateQueries({
                queryKey: [`directory`, `employees`]
            }), e.invalidateQueries({
                queryKey: [`directory`, `overview`]
            }), e.invalidateQueries({
                queryKey: [`directory`, `lifecycle`]
            }))
        }
    })
}
var _x = [`employee_id`, `official_email`, `phone_number`];
async function vx(e) {
    return (await f(`/kapi/v1/company/directory/add-employee/check/`, {
        method: `POST`,
        body: JSON.stringify(e)
    })) ?.data ?? {}
}
var yx = [`Permanent`, `Contract`, `Intern`],
    bx = [`Billable`, `Non-billable`],
    xx = [`Male`, `Female`, `Transgender`],
    Sx = {
        first_name: ``,
        middle_name: ``,
        last_name: ``,
        official_email: ``,
        phone_number: ``,
        date_of_birth: ``,
        gender: ``,
        employee_id: ``,
        department: ``,
        sub_department: ``,
        current_designation: ``,
        job_title: ``,
        reporting_manager: ``,
        work_location: ``,
        employee_type: ``,
        probation_period: ``,
        date_of_join: ``,
        billing_status: ``,
        ctc: ``,
        account_holder_name: ``,
        bank_name: ``,
        city: ``,
        branch_name: ``,
        ifsc_code: ``,
        account_number: ``
    };

function Cx(e) {
    if (!e) return ``;
    if (typeof e == `string`) return e;
    if (Array.isArray(e)) return e.map(Cx).filter(Boolean).join(` `);
    if (typeof e == `object`) {
        let t = e;
        return typeof t.validation == `string` ? t.validation : Object.entries(t).filter(([e]) => e !== `status`).map(([e, t]) => `${e.replace(/_/g,` `)}: ${Cx(t)}`).join(` · `)
    }
    return String(e)
}
var wx = e => e.trim().toLowerCase();

function Tx(e) {
    let t = new Set,
        n = [];
    for (let r of e) {
        let e = wx(r);
        !e || t.has(e) || (t.add(e), n.push({
            value: r,
            label: r.trim()
        }))
    }
    return n
}

function Ex(e) {
    if (!e) return ``;
    let [t, n, r] = e.split(`-`);
    return `${r}/${n}/${t}`
}

function Dx(e) {
    if (!e) return !1;
    let [t, n, r] = e.split(`-`).map(Number);
    if (!t || !n || !r) return !1;
    let i = new Date(t, n - 1, r),
        a = new Date;
    return a.setHours(0, 0, 0, 0), i > a
}
var Ox = {
        employee_id: {
            status: `idle`
        },
        official_email: {
            status: `idle`
        },
        phone_number: {
            status: `idle`
        }
    },
    kx = {
        employee_id: `Employee ID already Exists.`,
        official_email: `Email is already in Use.`,
        phone_number: `Phone Number is already in Use.`
    };

function Ax(e) {
    if (!e) return {};
    let t = {};
    for (let n of Object.keys(Sx)) typeof e[n] == `string` && (t[n] = e[n]);
    return t
}
var jx = e => {
    let t = new Date(e);
    return `${String(t.getHours()).padStart(2,`0`)}:${String(t.getMinutes()).padStart(2,`0`)}`
};

function Mx({
    onClose: e
}) {
    let {
        currencySymbol: t
    } = C(), {
        toast: n
    } = w(), r = gx(), {
        data: i = []
    } = ge(), {
        data: a = []
    } = en(), o = Ge(), s = rt(), c = Ie(), l = (0, q.useContext)(b), u = l ?.user ?.id ?? ``, d = m(l ?.user ?.org), g = !!(u && d), [v, x] = (0, q.useState)(() => g ? _(u, d) : null), [T, E] = (0, q.useState)(() => v ?.step ?? 1), [D, O] = (0, q.useState)(() => v ?.pre ?? !1), [k, A] = (0, q.useState)(() => ({ ...Sx,
        ...Ax(v ?.form)
    })), [j, M] = (0, q.useState)(() => ({ ...v ?.cf ?? {}
    })), [N, P] = (0, q.useState)(!1), [F, I] = (0, q.useState)(``), [L, R] = (0, q.useState)(!1), [z, B] = (0, q.useState)(Ox), [V, H] = (0, q.useState)(!1), U = (0, q.useRef)(!1), ee = (0, q.useRef)(k);
    (0, q.useLayoutEffect)(() => {
        ee.current = k
    }, [k]);
    let W = _x.some(e => z[e].status === `taken`);
    async function te(e) {
        let t = {};
        for (let n of e) {
            let e = ee.current[n].trim();
            e && (t[n] = e)
        }
        let n = Object.keys(t);
        if (!n.length) return !1;
        B(e => {
            let r = { ...e
            };
            for (let e of n) r[e] = {
                status: `checking`,
                value: t[e]
            };
            return r
        });
        let r = !1;
        try {
            let e = await vx(t);
            B(r => {
                let i = { ...r
                };
                for (let r of n) {
                    let n = t[r];
                    if (ee.current[r].trim() !== n) continue;
                    let a = e[r];
                    if (!a) {
                        i[r] = {
                            status: `idle`
                        };
                        continue
                    }
                    a.taken ? i[r] = {
                        status: `taken`,
                        value: n,
                        message: a.message || kx[r]
                    } : i[r] = {
                        status: `free`,
                        value: n
                    }
                }
                return i
            });
            for (let i of n) e[i] ?.taken && ee.current[i].trim() === t[i] && (r = !0)
        } catch {
            B(e => {
                let r = { ...e
                };
                for (let i of n) {
                    let n = e[i];
                    n.status === `checking` && n.value === t[i] && (r[i] = {
                        status: `idle`
                    })
                }
                return r
            })
        }
        return r
    }

    function G(e) {
        let t = k[e].trim(),
            n = z[e];
        if (!t) {
            n.status !== `idle` && B(t => ({ ...t,
                [e]: {
                    status: `idle`
                }
            }));
            return
        }
        n.status !== `idle` && n.value === t || te([e])
    }
    let ne = (0, q.useMemo)(() => Tx((o.data ?.departments ?? []).map(e => e.name)), [o.data]),
        re = (0, q.useMemo)(() => {
            let e = new Set((o.data ?.departments ?? []).filter(e => k.department && wx(e.name) === wx(k.department)).map(e => e.id));
            return e.size ? Tx((o.data ?.sub_departments ?? []).filter(t => e.has(t.department_id)).map(e => e.name)) : []
        }, [o.data, k.department]),
        ie = (0, q.useMemo)(() => Tx((s.data ?.designations ?? []).map(e => e.name)), [s.data]),
        ae = (0, q.useMemo)(() => Tx((c.data ?.addresses ?? []).map(e => e.title)), [c.data]),
        oe = (e, t, n, r) => e.isLoading ? `Loading…` : e.isError ? `Could not load options` : t ? n : r;
    async function K() {
        if (W) return E(1), !0;
        let e = _x.filter(e => {
            let t = k[e].trim(),
                n = z[e];
            return t && !((n.status === `free` || n.status === `taken`) && n.value === t)
        });
        if (!e.length) return !1;
        H(!0);
        let t = await te(e);
        return H(!1), t ? (E(1), !0) : !1
    }
    let se = h(k, j);

    function ce() {
        if (se === 0) {
            g && y(u, d), e();
            return
        }
        P(!0)
    }

    function le() {
        g && S(u, d, {
            savedAt: Date.now(),
            step: T,
            pre: D,
            form: { ...k
            },
            cf: { ...j
            }
        }), e()
    }

    function ue() {
        g && y(u, d), e()
    }

    function de() {
        g && y(u, d), A(Sx), M({}), O(!1), E(1), B(Ox), I(``), x(null)
    }
    let fe = [k.first_name.trim(), k.last_name.trim()].filter(Boolean).join(` `) || k.official_email.trim() || `this person`,
        pe = a.filter(e => e.required),
        me = a.filter(e => !e.required);
    async function he() {
        let e = k.ifsc_code.trim();
        if (!e) {
            n({
                title: `Find My Branch`,
                message: `Enter an IFSC code first.`,
                variant: `info`
            });
            return
        }
        R(!0);
        try {
            let t = (await f(`/kapi/v1/company/directory/ifsc/?code=${encodeURIComponent(e)}`)).data;
            A(e => ({ ...e,
                bank_name: t.bank || ``,
                branch_name: t.branch || ``,
                city: t.city || ``
            })), n({
                title: `Branch found`,
                message: `${t.bank||``}${t.branch?` · `+t.branch:``}`,
                variant: `success`
            })
        } catch (e) {
            n({
                title: `Find My Branch`,
                message: e instanceof p && e.status === 404 ? `No branch found for that IFSC code.` : e instanceof p ? e.message : `Could not look up branch.`,
                variant: `error`
            })
        } finally {
            R(!1)
        }
    }
    let _e = e => t => A(n => ({ ...n,
            [e]: t.target.value
        })),
        ve = e => t => M(n => ({ ...n,
            [e]: t.target.value
        })),
        ye = !!(k.first_name.trim() && k.last_name.trim() && (k.official_email.trim() || k.phone_number.trim()));

    function be() {
        if (!ye) return `First name, last name, and email or phone are required.`;
        for (let e of pe)
            if (!(j[e.key] ?? ``).trim()) return `${e.name} is required.`;
        if (D) {
            if (!k.date_of_join) return `DOJ is a mandatory field for Pre-onboarding employee.`;
            if (!Dx(k.date_of_join)) return `DOJ should be future dated for Pre-onboarding employee.`
        }
        return ``
    }
    async function xe(e) {
        if (e === 2) {
            let e = be();
            if (e) {
                I(e), E(1);
                return
            }
            if (await K()) return
        }
        I(``), E(e)
    }
    async function Se() {
        if (!U.current) {
            U.current = !0;
            try {
                await Ce()
            } finally {
                U.current = !1
            }
        }
    }
    async function Ce() {
        let t = be();
        if (t) {
            I(t), E(1);
            return
        }
        if (await K()) return;
        let i = D;
        if (!D && k.date_of_join && Dx(k.date_of_join)) {
            if (!window.confirm(`You have entered a future dated DOJ. This will automatically consider the employee's joining status as 'Pre-onboarding' and give them limited access until they join. Continue?`)) return;
            i = !0
        }
        let o = {
            first_name: k.first_name.trim(),
            last_name: k.last_name.trim(),
            employee_type: k.employee_type || `Permanent`
        };
        k.middle_name.trim() && (o.middle_name = k.middle_name.trim()), k.official_email.trim() && (o.official_email = k.official_email.trim()), k.phone_number.trim() && (o.phone_number = k.phone_number.trim()), k.employee_id.trim() && (o.employee_id = k.employee_id.trim()), k.department && (o.department = k.department), k.sub_department && (o.sub_department = k.sub_department), k.current_designation && (o.current_designation = k.current_designation), k.job_title.trim() && (o.job_title = k.job_title.trim()), k.reporting_manager && (o.reporting_manager = k.reporting_manager), k.work_location && (o.work_location = k.work_location), k.date_of_birth && (o.date_of_birth = Ex(k.date_of_birth)), k.date_of_join && (o.date_of_join = Ex(k.date_of_join)), k.gender && (o.gender = k.gender.toLowerCase()), k.billing_status && (o.billing_status = k.billing_status), i && (o.prejoinee = !0);
        let s = {};
        for (let e of a) {
            let t = (j[e.key] ?? ``).trim();
            t && (s[e.key] = t)
        }
        Object.keys(s).length && (o.custom_fields = s), I(``);
        try {
            let t = await r.mutateAsync(o);
            if (t.status) {
                g && y(u, d);
                let r = t.invitation;
                n(r && !r.sent ? {
                    title: r.code === `ALREADY_ACTIVATED` ? `Employee added` : `Employee added · Invite not sent`,
                    message: t.message || `${k.first_name} ${k.last_name} added, but invitation email was not sent.`,
                    variant: r.code === `ALREADY_ACTIVATED` || r.skipped ? `info` : `error`
                } : r ?.authFlow === `existing_user_verification` ? {
                    title: `Verification link sent`,
                    message: t.message || `${k.first_name} ${k.last_name} added as Pending. Verification sign-in link sent to existing account.`,
                    variant: `info`
                } : {
                    title: r ?.authFlow === `recovery_resend` ? `Activation link sent` : `Employee invited`,
                    message: t.message || `${k.first_name} ${k.last_name} added.`,
                    variant: `success`
                }), e()
            } else I(Cx(t.message) || `Could not add employee.`), E(1)
        } catch (e) {
            I(e instanceof p ? e.message : `Failed to add employee.`), E(1)
        }
    }
    let we = (e, t, n) => (0, J.jsxs)(`label`, {
            className: `ex2cl-field`,
            children: [(0, J.jsxs)(`span`, {
                children: [e, n ?.req && (0, J.jsx)(`span`, {
                    className: `cm-req`,
                    children: ` *`
                })]
            }), (0, J.jsx)(`input`, {
                className: `form-input`,
                type: n ?.type || `text`,
                placeholder: n ?.ph || ``,
                value: k[t],
                onChange: _e(t)
            })]
        }),
        Te = (e, t, n) => {
            let r = z[t],
                i = `ap-dup-${t}`,
                a = r.status === `taken` ? ` ap-dup-bad` : r.status === `free` ? ` ap-dup-ok` : r.status === `checking` ? ` ap-dup-busy` : ``;
            return (0, J.jsxs)(`label`, {
                className: `ex2cl-field`,
                children: [(0, J.jsxs)(`span`, {
                    children: [e, n ?.req && (0, J.jsx)(`span`, {
                        className: `cm-req`,
                        children: ` *`
                    })]
                }), (0, J.jsxs)(`span`, {
                    className: `ap-dup-wrap`,
                    children: [(0, J.jsx)(`input`, {
                        className: `form-input${a}`,
                        type: n ?.type || `text`,
                        placeholder: n ?.ph || ``,
                        value: k[t],
                        onChange: e => {
                            let n = e.target.value;
                            A(e => ({ ...e,
                                [t]: n
                            })), r.status !== `idle` && B(e => ({ ...e,
                                [t]: {
                                    status: `idle`
                                }
                            }))
                        },
                        onBlur: () => G(t),
                        "aria-invalid": r.status === `taken` || void 0,
                        "aria-busy": r.status === `checking` || void 0,
                        "aria-describedby": r.status === `idle` ? void 0 : i
                    }), r.status === `checking` && (0, J.jsx)(`span`, {
                        className: `ap-dup-spin`,
                        "aria-hidden": `true`
                    })]
                }), r.status === `checking` && (0, J.jsx)(`span`, {
                    id: i,
                    className: `ap-dup-msg busy`,
                    children: `Checking…`
                }), r.status === `taken` && (0, J.jsxs)(`span`, {
                    id: i,
                    className: `ap-dup-msg bad`,
                    role: `alert`,
                    children: [(0, J.jsxs)(`svg`, {
                        viewBox: `0 0 16 16`,
                        fill: `none`,
                        stroke: `currentColor`,
                        strokeWidth: `1.6`,
                        "aria-hidden": `true`,
                        children: [(0, J.jsx)(`circle`, {
                            cx: `8`,
                            cy: `8`,
                            r: `6.5`
                        }), (0, J.jsx)(`path`, {
                            d: `M8 4.5v4M8 11v.5`
                        })]
                    }), r.message]
                }), r.status === `free` && (0, J.jsxs)(`span`, {
                    id: i,
                    className: `ap-dup-msg ok`,
                    children: [(0, J.jsx)(`svg`, {
                        viewBox: `0 0 16 16`,
                        fill: `none`,
                        stroke: `currentColor`,
                        strokeWidth: `1.8`,
                        "aria-hidden": `true`,
                        children: (0, J.jsx)(`path`, {
                            d: `M3.5 8.5l3 3 6-7`
                        })
                    }), `Available`]
                })]
            })
        },
        Ee = (e, t, n, r) => (0, J.jsxs)(`label`, {
            className: `ex2cl-field`,
            children: [(0, J.jsx)(`span`, {
                children: e
            }), (0, J.jsxs)(`select`, {
                className: `form-input f-select`,
                value: k[t],
                onChange: _e(t),
                children: [(0, J.jsx)(`option`, {
                    value: ``,
                    children: r
                }), n.map(e => (0, J.jsx)(`option`, {
                    value: e,
                    children: e
                }, e))]
            })]
        }),
        De = (e, t, n, r, i) => (0, J.jsxs)(`label`, {
            className: `ex2cl-field`,
            children: [(0, J.jsx)(`span`, {
                children: e
            }), (0, J.jsxs)(`select`, {
                className: `form-input f-select`,
                value: k[t],
                disabled: !n.length && !k[t],
                onChange: i ? e => {
                    let t = e.target.value;
                    A(e => ({ ...e,
                        ...i(t)
                    }))
                } : _e(t),
                children: [(0, J.jsx)(`option`, {
                    value: ``,
                    children: r
                }), n.map(e => (0, J.jsx)(`option`, {
                    value: e.value,
                    children: e.label
                }, e.value))]
            })]
        }),
        Oe = e => {
            let t = j[e.key] ?? ``,
                n;
            return n = e.type === `dropdown` ? (0, J.jsxs)(`select`, {
                className: `form-input f-select`,
                value: t,
                onChange: ve(e.key),
                children: [(0, J.jsx)(`option`, {
                    value: ``,
                    children: `Select`
                }), e.options.map(e => (0, J.jsx)(`option`, {
                    value: e,
                    children: e
                }, e))]
            }) : e.type === `boolean` ? (0, J.jsxs)(`select`, {
                className: `form-input f-select`,
                value: t,
                onChange: ve(e.key),
                children: [(0, J.jsx)(`option`, {
                    value: ``,
                    children: `Select`
                }), (0, J.jsx)(`option`, {
                    value: `true`,
                    children: `Yes`
                }), (0, J.jsx)(`option`, {
                    value: `false`,
                    children: `No`
                })]
            }) : (0, J.jsx)(`input`, {
                className: `form-input`,
                type: e.type === `date` ? `date` : e.type === `number` ? `number` : `text`,
                value: t,
                onChange: ve(e.key)
            }), (0, J.jsxs)(`label`, {
                className: `ex2cl-field`,
                children: [(0, J.jsxs)(`span`, {
                    children: [e.name, e.required && (0, J.jsx)(`span`, {
                        className: `cm-req`,
                        children: ` *`
                    })]
                }), n]
            }, e.key)
        };
    return (0, J.jsx)(`div`, {
        className: `d2-modal-overlay`,
        onMouseDown: ce,
        children: (0, J.jsxs)(`div`, {
            className: `d2-modal`,
            style: {
                maxWidth: 960,
                position: `relative`
            },
            onMouseDown: e => e.stopPropagation(),
            children: [(0, J.jsxs)(`div`, {
                className: `d2-modal-body`,
                children: [(0, J.jsxs)(`div`, {
                    className: `ex2cl-head`,
                    children: [(0, J.jsx)(`div`, {
                        className: `ex2cl-head-ic`,
                        children: `👤`
                    }), (0, J.jsxs)(`div`, {
                        className: `ex2cl-head-tx`,
                        children: [(0, J.jsx)(`div`, {
                            className: `ex2cl-head-t`,
                            children: `Onboard Employee`
                        }), (0, J.jsx)(`div`, {
                            className: `ex2cl-head-s`,
                            children: `Add a new employee to KredFlow`
                        })]
                    }), (0, J.jsx)(`button`, {
                        className: `ex2cl-x`,
                        onClick: ce,
                        "aria-label": `Close`,
                        children: `✕`
                    })]
                }), v && (0, J.jsxs)(`div`, {
                    className: `ap-draft-strip`,
                    role: `status`,
                    children: [(0, J.jsxs)(`svg`, {
                        viewBox: `0 0 24 24`,
                        fill: `none`,
                        stroke: `currentColor`,
                        strokeWidth: `2`,
                        "aria-hidden": `true`,
                        children: [(0, J.jsx)(`path`, {
                            d: `M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z`
                        }), (0, J.jsx)(`path`, {
                            d: `M14 3v6h6M8 13h8M8 17h5`
                        })]
                    }), (0, J.jsxs)(`span`, {
                        className: `ap-draft-strip-tx`,
                        children: [`Restored your unsaved draft from `, jx(v.savedAt), ` (`, h(v.form, v.cf), ` fields).`]
                    }), (0, J.jsx)(`button`, {
                        type: `button`,
                        className: `ap-draft-link`,
                        onClick: de,
                        children: `Discard and start blank`
                    })]
                }), (0, J.jsxs)(`div`, {
                    className: `cm-step-head`,
                    children: [(0, J.jsxs)(`button`, {
                        type: `button`,
                        className: T === 1 ? `on` : T > 1 ? `done` : ``,
                        onClick: () => void xe(1),
                        children: [(0, J.jsx)(`span`, {
                            className: `cm-step-n`,
                            children: `1`
                        }), `Mandatory Info`]
                    }), (0, J.jsxs)(`button`, {
                        type: `button`,
                        className: T === 2 ? `on` : ``,
                        onClick: () => void xe(2),
                        children: [(0, J.jsx)(`span`, {
                            className: `cm-step-n`,
                            children: `2`
                        }), `Optional Info`]
                    })]
                }), T === 1 && (0, J.jsxs)(`div`, {
                    children: [(0, J.jsxs)(`div`, {
                        className: `cm-sec-row`,
                        children: [(0, J.jsx)(`span`, {
                            className: `cm-sec-t`,
                            children: `Mandatory Info`
                        }), (0, J.jsxs)(`span`, {
                            className: `cm-sec-right`,
                            children: [(0, J.jsxs)(`span`, {
                                className: `cm-sw-wrap`,
                                children: [(0, J.jsx)(`span`, {
                                    children: `No`
                                }), (0, J.jsx)(`span`, {
                                    className: `cm-sw${D?` on`:``}`,
                                    onClick: () => O(e => !e),
                                    role: `switch`,
                                    "aria-checked": D
                                }), (0, J.jsx)(`span`, {
                                    style: {
                                        color: `var(--ink-muted)`
                                    },
                                    children: `Yes`
                                })]
                            }), (0, J.jsx)(`span`, {
                                style: {
                                    fontSize: 12.5,
                                    fontWeight: 700,
                                    color: `var(--ink)`
                                },
                                children: `Pre-Onboarding`
                            }), (0, J.jsx)(`span`, {
                                className: `cm-info`,
                                title: `Pre-Onboarding lets the employee fill in their own details before their joining date.`,
                                children: `ⓘ`
                            })]
                        })]
                    }), (0, J.jsxs)(`div`, {
                        className: `cm-grid3`,
                        children: [we(`First Name`, `first_name`, {
                            req: !0,
                            ph: `e.g. Aarav`
                        }), we(`Middle Name`, `middle_name`), we(`Last Name`, `last_name`, {
                            req: !0,
                            ph: `e.g. Menon`
                        }), Te(`Employee ID`, `employee_id`, {
                            ph: `auto if blank`
                        }), Te(`Official Email ID`, `official_email`, {
                            req: !0,
                            type: `email`,
                            ph: `name@company.com`
                        }), Te(`Phone Number`, `phone_number`, {
                            req: !0,
                            type: `tel`,
                            ph: `+91 ·········`
                        }), D && we(`Date of Joining`, `date_of_join`, {
                            req: !0,
                            type: `date`
                        }), pe.map(Oe)]
                    })]
                }), T === 2 && (0, J.jsxs)(`div`, {
                    children: [(0, J.jsx)(`div`, {
                        className: `cm-sec`,
                        children: `Personal`
                    }), (0, J.jsxs)(`div`, {
                        className: `cm-grid3`,
                        children: [we(`Date of Birth`, `date_of_birth`, {
                            type: `date`
                        }), (0, J.jsxs)(`label`, {
                            className: `ex2cl-field ex2cl-span`,
                            style: {
                                gridColumn: `span 2`
                            },
                            children: [(0, J.jsx)(`span`, {
                                children: `Select Gender`
                            }), (0, J.jsx)(`div`, {
                                className: `cm-seg`,
                                children: xx.map(e => (0, J.jsx)(`button`, {
                                    type: `button`,
                                    className: k.gender === e ? `on` : ``,
                                    onClick: () => A(t => ({ ...t,
                                        gender: e
                                    })),
                                    children: e
                                }, e))
                            })]
                        })]
                    }), (0, J.jsx)(`div`, {
                        className: `cm-sec`,
                        children: `Work`
                    }), (0, J.jsxs)(`div`, {
                        className: `cm-grid3`,
                        children: [De(`Department`, `department`, ne, oe(o, ne.length, `Select department`, `No departments configured`), e => ({
                            sub_department: ``,
                            department: e
                        })), De(`Sub Department`, `sub_department`, re, k.department ? oe(o, re.length, `Select sub department`, `No sub departments`) : `Select a department first`), De(`Designation`, `current_designation`, ie, oe(s, ie.length, `Select designation`, `No designations configured`)), we(`Job Title`, `job_title`, {
                            ph: `e.g. Backend Engineer`
                        }), De(`Reporting Manager`, `reporting_manager`, i, i.length ? `Select manager` : `No managers found`), De(`Work Location`, `work_location`, ae, oe(c, ae.length, `Select location`, `No company addresses`)), Ee(`Employee Type`, `employee_type`, yx, `Select type`), we(`Probation Period`, `probation_period`, {
                            ph: `e.g. 3 months`
                        }), !D && we(`Date of Joining`, `date_of_join`, {
                            type: `date`
                        }), Ee(`Billing Status`, `billing_status`, bx, `Select billing status`)]
                    }), (0, J.jsx)(`div`, {
                        className: `cm-sec`,
                        children: `Salary Details`
                    }), (0, J.jsxs)(`div`, {
                        className: `cm-grid3`,
                        children: [we(`CTC`, `ctc`, {
                            ph: `${t} per annum`
                        }), we(`Account Holder's Name`, `account_holder_name`), (0, J.jsx)(`label`, {
                            className: `ex2cl-field`,
                            style: {
                                justifyContent: `flex-end`
                            },
                            children: (0, J.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bsm`,
                                onClick: he,
                                disabled: L,
                                children: L ? `… Looking up` : `🔍 Find My Branch`
                            })
                        }), we(`Bank Name`, `bank_name`), we(`City`, `city`), we(`Branch Name`, `branch_name`), we(`IFSC Code`, `ifsc_code`, {
                            ph: `e.g. HDFC0001234`
                        }), we(`Account Number`, `account_number`)]
                    }), me.length > 0 && (0, J.jsxs)(J.Fragment, {
                        children: [(0, J.jsx)(`div`, {
                            className: `cm-sec`,
                            children: `Additional Info`
                        }), (0, J.jsx)(`div`, {
                            className: `cm-grid3`,
                            children: me.map(Oe)
                        })]
                    })]
                }), F && (0, J.jsx)(`div`, {
                    className: `d2-modal-err`,
                    style: {
                        marginTop: 12
                    },
                    children: F
                }), (0, J.jsx)(`div`, {
                    className: `ex2cl-foot`,
                    children: T === 1 ? (0, J.jsxs)(J.Fragment, {
                        children: [(0, J.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs`,
                            onClick: ce,
                            disabled: r.isPending,
                            children: `Cancel`
                        }), (0, J.jsx)(`button`, {
                            type: `button`,
                            className: `btn bp`,
                            onClick: () => void xe(2),
                            disabled: W || V,
                            children: V ? `Checking…` : `Next →`
                        })]
                    }) : (0, J.jsxs)(J.Fragment, {
                        children: [(0, J.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs`,
                            onClick: () => void xe(1),
                            disabled: r.isPending || V,
                            children: `← Back`
                        }), (0, J.jsx)(`button`, {
                            type: `button`,
                            className: `btn bp`,
                            onClick: () => void Se(),
                            disabled: r.isPending || V || !ye || W,
                            children: r.isPending ? `Saving…` : V ? `Checking…` : `✓ Save`
                        })]
                    })
                })]
            }), N && (0, J.jsx)(`div`, {
                className: `ap-draft-confirm`,
                onMouseDown: e => e.stopPropagation(),
                children: (0, J.jsxs)(`div`, {
                    className: `ap-draft-card`,
                    role: `dialog`,
                    "aria-modal": `true`,
                    "aria-labelledby": `ap-draft-t`,
                    children: [(0, J.jsx)(`div`, {
                        id: `ap-draft-t`,
                        className: `ap-draft-t`,
                        children: `Keep what you typed?`
                    }), (0, J.jsxs)(`div`, {
                        className: `ap-draft-s`,
                        children: [se, ` `, se === 1 ? `field` : `fields`, ` filled for `, fe, `. Keep it as a draft for this tab, or discard it.`]
                    }), (0, J.jsxs)(`div`, {
                        className: `ap-draft-foot`,
                        children: [(0, J.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs`,
                            onClick: () => P(!1),
                            children: `Keep editing`
                        }), (0, J.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs`,
                            onClick: ue,
                            children: `Discard`
                        }), (0, J.jsx)(`button`, {
                            type: `button`,
                            className: `btn bp`,
                            onClick: le,
                            autoFocus: !0,
                            children: `Keep as draft`
                        })]
                    })]
                })
            })]
        })
    })
}
var Nx = e => `₹${e.toLocaleString(`en-IN`,{maximumFractionDigits:2})}`;

function Px({
    onClose: e
}) {
    let {
        toast: t
    } = w(), n = l(), {
        data: r,
        isLoading: i,
        isError: a
    } = Tt(!0), [o, s] = (0, q.useState)(1), [c, u] = (0, q.useState)(!1), d = r ? Dt(r, o) : null;
    async function f() {
        if (r) {
            u(!0);
            try {
                if (!await Ot()) throw Error(`Could not load the payment SDK.`);
                let i = await Et(o),
                    a = window.Razorpay;
                new a({
                    key: i.key_id,
                    amount: i.amount,
                    currency: i.currency || `INR`,
                    order_id: i.order_id,
                    name: `KredFlow`,
                    description: `${o} licence${o===1?``:`s`} · ${r.plan??``}`,
                    prefill: {
                        name: i.employee_name
                    },
                    theme: {
                        color: `#5b5bff`
                    },
                    handler: async r => {
                        try {
                            (await wt(r)).status === `success` ? (t({
                                title: `Payment successful`,
                                message: `${o} licence${o===1?``:`s`} added`,
                                variant: `success`
                            }), n.invalidateQueries({
                                queryKey: [`directory`, `overview`]
                            }), n.invalidateQueries({
                                queryKey: [`directory`, `license-info`]
                            }), e()) : t({
                                title: `Verification failed`,
                                message: `Payment captured but verification failed. Contact support.`,
                                variant: `error`
                            })
                        } catch {
                            t({
                                title: `Verification failed`,
                                message: `Could not verify the payment.`,
                                variant: `error`
                            })
                        } finally {
                            u(!1)
                        }
                    },
                    modal: {
                        ondismiss: () => u(!1)
                    }
                }).open()
            } catch (e) {
                t({
                    title: `Purchase`,
                    message: e instanceof Error ? e.message : `Could not start checkout.`,
                    variant: `error`
                }), u(!1)
            }
        }
    }
    return (0, J.jsx)(`div`, {
        className: `d2-modal-overlay`,
        onMouseDown: e,
        children: (0, J.jsxs)(`div`, {
            className: `d2-modal`,
            style: {
                maxWidth: 640
            },
            onMouseDown: e => e.stopPropagation(),
            children: [(0, J.jsxs)(`div`, {
                className: `d2-modal-head`,
                children: [(0, J.jsx)(`span`, {
                    children: `🎫 Purchase Licences`
                }), (0, J.jsx)(`button`, {
                    className: `d2-modal-x`,
                    onClick: e,
                    "aria-label": `Close`,
                    children: `✕`
                })]
            }), (0, J.jsxs)(`div`, {
                className: `d2-modal-body`,
                children: [i && (0, J.jsx)(`div`, {
                    style: {
                        padding: 24,
                        textAlign: `center`,
                        color: `var(--ink-muted)`
                    },
                    children: `Loading plan…`
                }), a && (0, J.jsx)(`div`, {
                    className: `d2-card`,
                    style: {
                        textAlign: `center`,
                        color: `var(--danger)`
                    },
                    children: `Failed to load plan details.`
                }), r && !r.eligible && (0, J.jsxs)(`div`, {
                    className: `d2-card`,
                    style: {
                        textAlign: `center`,
                        color: `var(--ink-muted)`
                    },
                    children: [`Licence purchase isn’t available on the `, (0, J.jsx)(`b`, {
                        children: r.plan ?? `current`
                    }), ` plan.`]
                }), r && r.eligible && d && (0, J.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 18,
                        flexWrap: `wrap`
                    },
                    children: [(0, J.jsxs)(`div`, {
                        style: {
                            flex: `1 1 280px`,
                            display: `flex`,
                            flexDirection: `column`,
                            gap: 10
                        },
                        children: [(0, J.jsxs)(`div`, {
                            className: `plan_modal_list_ele`,
                            style: {
                                display: `flex`,
                                justifyContent: `space-between`
                            },
                            children: [(0, J.jsx)(`span`, {
                                children: `Your Plan`
                            }), (0, J.jsx)(`b`, {
                                children: r.plan ?? `—`
                            })]
                        }), (0, J.jsxs)(`div`, {
                            className: `plan_modal_list_ele`,
                            style: {
                                display: `flex`,
                                justifyContent: `space-between`
                            },
                            children: [(0, J.jsx)(`span`, {
                                children: `Expiry Date`
                            }), (0, J.jsx)(`b`, {
                                children: r.plan_expiry ?? `—`
                            })]
                        }), (0, J.jsxs)(`div`, {
                            className: `plan_modal_list_ele`,
                            style: {
                                display: `flex`,
                                justifyContent: `space-between`
                            },
                            children: [(0, J.jsx)(`span`, {
                                children: `Total Purchased Licences`
                            }), (0, J.jsx)(`b`, {
                                children: r.purchased_licences
                            })]
                        }), (0, J.jsxs)(`div`, {
                            className: `plan_modal_list_ele`,
                            style: {
                                display: `flex`,
                                justifyContent: `space-between`
                            },
                            children: [(0, J.jsx)(`span`, {
                                children: `Price / Employee`
                            }), (0, J.jsxs)(`b`, {
                                children: [Nx(r.price_per_employee), `/mo`]
                            })]
                        }), Object.entries(r.addons).length > 0 && (0, J.jsxs)(`div`, {
                            style: {
                                fontSize: 12,
                                color: `var(--ink-muted)`
                            },
                            children: [(0, J.jsx)(`div`, {
                                style: {
                                    fontWeight: 600,
                                    marginBottom: 4
                                },
                                children: `Add-ons`
                            }), Object.entries(r.addons).map(([e, t]) => (0, J.jsxs)(`div`, {
                                style: {
                                    display: `flex`,
                                    justifyContent: `space-between`
                                },
                                children: [(0, J.jsx)(`span`, {
                                    children: e
                                }), (0, J.jsxs)(`span`, {
                                    children: [Nx(t), `/user/mo`]
                                })]
                            }, e))]
                        }), (0, J.jsxs)(`label`, {
                            className: `d2-field`,
                            style: {
                                marginTop: 6
                            },
                            children: [(0, J.jsx)(`span`, {
                                children: `Select No. of Licences`
                            }), (0, J.jsx)(`input`, {
                                className: `f-input`,
                                type: `number`,
                                min: 1,
                                max: 999,
                                value: o,
                                onChange: e => s(Math.max(1, Math.min(999, Math.floor(Number(e.target.value) || 1))))
                            })]
                        })]
                    }), (0, J.jsxs)(`div`, {
                        style: {
                            flex: `1 1 220px`,
                            background: `rgba(91,91,255,.06)`,
                            borderRadius: 12,
                            padding: 16,
                            alignSelf: `flex-start`
                        },
                        children: [(0, J.jsx)(`div`, {
                            style: {
                                fontWeight: 700,
                                marginBottom: 10
                            },
                            children: `Billing summary`
                        }), d.canPurchase ? (0, J.jsxs)(J.Fragment, {
                            children: [(0, J.jsxs)(`div`, {
                                style: {
                                    display: `flex`,
                                    justifyContent: `space-between`,
                                    marginBottom: 6
                                },
                                children: [(0, J.jsxs)(`span`, {
                                    style: {
                                        color: `var(--ink-muted)`
                                    },
                                    children: [`Pro-rata (`, d.remainingDays, ` days)`]
                                }), (0, J.jsx)(`span`, {
                                    children: Nx(d.base)
                                })]
                            }), (0, J.jsxs)(`div`, {
                                style: {
                                    display: `flex`,
                                    justifyContent: `space-between`,
                                    marginBottom: 6
                                },
                                children: [(0, J.jsxs)(`span`, {
                                    style: {
                                        color: `var(--ink-muted)`
                                    },
                                    children: [`GST (`, Math.round(r.gst_rate * 100), `%)`]
                                }), (0, J.jsx)(`span`, {
                                    children: Nx(d.gst)
                                })]
                            }), (0, J.jsxs)(`div`, {
                                style: {
                                    display: `flex`,
                                    justifyContent: `space-between`,
                                    borderTop: `1px solid rgba(91,91,255,.18)`,
                                    paddingTop: 8,
                                    marginTop: 4,
                                    fontWeight: 700
                                },
                                children: [(0, J.jsx)(`span`, {
                                    children: `Grand Total`
                                }), (0, J.jsx)(`span`, {
                                    children: Nx(d.grand)
                                })]
                            })]
                        }) : (0, J.jsx)(`div`, {
                            style: {
                                fontSize: 12.5,
                                color: `var(--danger)`,
                                lineHeight: 1.5
                            },
                            children: `No active plan expiry to pro-rate against, so a licence purchase can’t be priced right now. Contact support to renew your plan first.`
                        }), (0, J.jsx)(`button`, {
                            className: `btn bp bsm`,
                            style: {
                                width: `100%`,
                                marginTop: 14
                            },
                            disabled: c || !d.canPurchase || d.grand <= 0,
                            onClick: f,
                            children: c ? `Processing…` : `Pay ${Nx(d.grand)}`
                        }), (0, J.jsx)(`div`, {
                            style: {
                                fontSize: 10.5,
                                color: `var(--ink-subtle)`,
                                marginTop: 8,
                                textAlign: `center`
                            },
                            children: `Final amount is confirmed securely on the server.`
                        })]
                    })]
                })]
            })]
        })
    })
}
var Fx = [{
    id: `email`,
    label: `Email`,
    icon: `✉`
}, {
    id: `whatsapp`,
    label: `WhatsApp`,
    icon: `🟢`
}, {
    id: `sms`,
    label: `SMS`,
    icon: `💬`
}];

function Ix({
    resend: e,
    total: t,
    notSigned: n,
    sending: r,
    onClose: i,
    onConfirm: a
}) {
    let {
        formatNumber: o
    } = C(), [s, c] = (0, q.useState)([`email`]), l = e ? n : t, u = e ? `Resend activation to pending employees` : `Roll out KredFlow to all employees`, d = e ? (0, J.jsxs)(J.Fragment, {
        children: [`Resend the activation link to the `, (0, J.jsx)(`b`, {
            children: o(n, 0)
        }), ` employee`, n === 1 ? `` : `s`, ` who haven’t signed in yet.`]
    }) : (0, J.jsxs)(J.Fragment, {
        children: [`Send an activation link to all `, (0, J.jsx)(`b`, {
            children: o(t, 0)
        }), ` employees so they can set up their KredFlow accounts.`]
    }), f = e ? `Resend to ${l}` : `Roll out to ${l}`;

    function p(e) {
        c(t => t.includes(e) ? t.filter(t => t !== e) : [...t, e])
    }
    return (0, J.jsx)(`div`, {
        className: `d2-modal-overlay`,
        onMouseDown: i,
        children: (0, J.jsxs)(`div`, {
            className: `d2-modal`,
            style: {
                maxWidth: 440
            },
            onMouseDown: e => e.stopPropagation(),
            children: [(0, J.jsxs)(`div`, {
                className: `d2-modal-head`,
                children: [(0, J.jsxs)(`span`, {
                    children: [`🚀 `, u]
                }), (0, J.jsx)(`button`, {
                    type: `button`,
                    className: `d2-modal-x`,
                    onClick: i,
                    "aria-label": `Close`,
                    children: `✕`
                })]
            }), (0, J.jsxs)(`div`, {
                className: `d2-modal-body`,
                children: [(0, J.jsx)(`div`, {
                    style: {
                        fontSize: 12,
                        color: `var(--ink-muted)`,
                        marginBottom: 12
                    },
                    children: d
                }), (0, J.jsx)(`div`, {
                    style: {
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: `.04em`,
                        textTransform: `uppercase`,
                        color: `var(--ink-muted)`,
                        marginBottom: 8
                    },
                    children: `Send via`
                }), (0, J.jsx)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 8
                    },
                    children: Fx.map(e => {
                        let t = s.includes(e.id);
                        return (0, J.jsxs)(`button`, {
                            type: `button`,
                            role: `checkbox`,
                            "aria-checked": t,
                            onClick: () => p(e.id),
                            className: `d2-fchip${t?` on`:``}`,
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                gap: 6
                            },
                            children: [(0, J.jsx)(`span`, {
                                children: e.icon
                            }), e.label]
                        }, e.id)
                    })
                }), (0, J.jsxs)(`div`, {
                    className: `d2-modal-foot`,
                    children: [(0, J.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: i,
                        children: `Cancel`
                    }), (0, J.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        disabled: r || s.length === 0 || l === 0,
                        onClick: () => a(s),
                        children: r ? `Sending…` : f
                    })]
                })]
            })]
        })
    })
}

function Lx() {
    return u({
        queryKey: [`directory`, `overview`],
        queryFn: async () => {
            let e = await f(`/kapi/v1/company/directory/overview/`);
            return he.parse(e.data)
        },
        staleTime: 3e5
    })
}

function Rx() {
    return u({
        queryKey: [`directory`, `lifecycle`],
        queryFn: async () => {
            let e = await f(`/kapi/v1/company/directory/lifecycle/`);
            return _e.parse(e.data)
        },
        staleTime: 3e5
    })
}
async function zx(e, t, n = 25) {
    let r = await f(`/kapi/v1/company/directory/lifecycle/stage/?stage=${encodeURIComponent(e)}&page=${t}&page_size=${n}`);
    return Me.parse(r.data)
}
var Bx = [`directory`, `settings`];

function Vx() {
    return u({
        queryKey: Bx,
        queryFn: async () => {
            let e = await f(`/kapi/v1/company/directory/settings/`);
            return Ne.parse(e.data)
        },
        staleTime: 3e5
    })
}

function Hx() {
    let e = l();
    return d({
        mutationFn: async e => {
            await f(`/kapi/v1/company/directory/settings/`, {
                method: `PATCH`,
                body: JSON.stringify(e)
            })
        },
        onMutate: async t => {
            await e.cancelQueries({
                queryKey: Bx
            });
            let n = e.getQueryData(Bx);
            return e.setQueryData(Bx, e => e && { ...e,
                ...t
            }), {
                prev: n
            }
        },
        onError: (t, n, r) => {
            r ?.prev && e.setQueryData(Bx, r.prev)
        },
        onSettled: () => e.invalidateQueries({
            queryKey: Bx
        })
    })
}

function Ux() {
    let e = l();
    return d({
        mutationFn: () => f(`/kapi/v1/company/directory/rollout/`, {
            method: `POST`,
            body: JSON.stringify({})
        }),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`directory`, `overview`]
        })
    })
}
var Wx = [`headcount`, `attrition`],
    Gx = {
        headcount: {
            q: `How fast are we growing?`,
            chart: `hc`,
            narr: ``,
            stats: [],
            follow: [],
            followText: []
        },
        attrition: {
            q: `Which departments are losing people?`,
            chart: `hc`,
            narr: ``,
            stats: [],
            follow: [],
            followText: []
        }
    };

function Kx() {
    let {
        formatNumber: e
    } = C(), {
        data: t,
        isLoading: n,
        isError: r
    } = et(`directory`), i = Je(), {
        toast: a
    } = w(), o = Oe(`directory`), [s, c] = (0, q.useState)(null), [l, u] = (0, q.useState)(`normal`), d = e => {
        let t = e.trim();
        t && (c({
            q: t,
            chart: `hc`,
            narr: `Reading your headcount and growth signals…`,
            stats: [],
            follow: [],
            followText: []
        }), o.mutate({
            question: t,
            mode: l
        }, {
            onSuccess: e => c(e),
            onError: () => c({
                q: t,
                chart: `hc`,
                narr: `The Copilot is temporarily unavailable — the headcount analytics below remain accurate.`,
                stats: [],
                follow: [],
                followText: []
            })
        }))
    }, f = e => d(Gx[e] ?.q ?? e), p = () => c(null);
    if (n) return (0, J.jsx)(`div`, {
        id: `view-wi`,
        className: `view active`,
        children: (0, J.jsx)(`div`, {
            className: `wi-foot-note`,
            style: {
                marginTop: 60
            },
            children: `Loading directory intelligence…`
        })
    });
    if (r || !t) return (0, J.jsx)(`div`, {
        id: `view-wi`,
        className: `view active`,
        children: (0, J.jsxs)(`div`, {
            className: `wi-card`,
            style: {
                marginTop: 24,
                padding: 24
            },
            children: [(0, J.jsx)(`h3`, {
                children: `Directory intelligence is restricted`
            }), (0, J.jsx)(`p`, {
                className: `wi-foot-note`,
                style: {
                    marginTop: 8
                },
                children: `Org headcount analytics is available to admin/HR roles. If you believe you should have access, contact your administrator.`
            })]
        })
    });
    let m = ce(t),
        h = De(t),
        g = de(se, h),
        _ = m.headcount.length > 0,
        v = `${t.company.name} · ${e(t.company.totalPeople,0)} people`,
        y = s != null,
        b = s ?? Gx.headcount;
    return (0, J.jsxs)(`div`, {
        id: `view-wi`,
        className: `view active`,
        children: [(0, J.jsxs)(`div`, {
            className: `wi-copilot${y?` has-answer`:``}`,
            children: [(0, J.jsx)(oe, {
                suggest: Wx,
                answers: Gx,
                onAskText: d,
                onPick: f,
                busy: o.isPending,
                mode: l,
                onMode: u,
                compact: y,
                onBack: y ? p : void 0
            }), y && (0, J.jsx)(le, {
                answer: b,
                answers: Gx,
                series: m,
                scope: g,
                isNight: i,
                scopeSuffix: ``,
                onPick: f,
                onAsk: d,
                onExport: () => a({
                    variant: `info`,
                    title: `Exporting directory report…`
                }),
                onRetention: () => void 0,
                onRow: () => void 0,
                loading: o.isPending
            })]
        }), _ ? (0, J.jsx)(kt, {
            theme: `headcount`,
            embedded: !0,
            scopeText: v,
            isNight: i,
            onBack: () => void 0,
            onExport: () => a({
                variant: `info`,
                title: `Exporting directory report…`
            }),
            onRow: () => void 0,
            series: m,
            live: h
        }) : (0, J.jsxs)(`div`, {
            className: `wi-card`,
            style: {
                marginTop: 16,
                padding: 24
            },
            children: [(0, J.jsx)(`h3`, {
                children: `Headcount analytics is still collecting`
            }), (0, J.jsx)(`p`, {
                className: `wi-foot-note`,
                style: {
                    marginTop: 8
                },
                children: `We’re assembling this company’s headcount trends. Check back shortly.`
            })]
        })]
    })
}
var qx = U({
    data: U({
        total: H().int(),
        results: G(Te.extend({
            uu: W(),
            name: W(),
            employee_number: W(),
            email: W()
        }))
    })
});

function Jx(e) {
    return u({
        queryKey: We,
        queryFn: async () => qx.parse(await f(`/kapi/v1/company/directory/failing-emails/`)).data,
        enabled: e,
        staleTime: 6e4
    })
}

function Yx({
    enabled: e
}) {
    let {
        formatDate: t
    } = C(), {
        data: n
    } = Jx(e), [r, i] = (0, q.useState)(!1), [a, o] = (0, q.useState)(!1), s = e ? n ?.total ?? 0 : 0, c = n ?.results ?? [];
    return !r && (s === 0 || a) ? null : (0, J.jsxs)(J.Fragment, {
        children: [s > 0 && !a && (0, J.jsxs)(`div`, {
            role: `status`,
            style: {
                display: `flex`,
                flexShrink: 0,
                alignItems: `center`,
                gap: 13,
                background: `rgba(224,138,0,.1)`,
                border: `1px solid rgba(224,138,0,.3)`,
                borderRadius: 16,
                padding: `12px 16px`,
                margin: `14px 24px 0`
            },
            children: [(0, J.jsx)(`span`, {
                "aria-hidden": `true`,
                style: {
                    fontSize: 17
                },
                children: `✉`
            }), (0, J.jsxs)(`div`, {
                style: {
                    flex: 1,
                    minWidth: 0
                },
                children: [(0, J.jsxs)(`div`, {
                    style: {
                        fontSize: 13,
                        fontWeight: 700,
                        color: `var(--ink)`
                    },
                    children: [s === 1 ? `1 employee is` : `${s} employees are`, ` not getting KredFlow emails`]
                }), (0, J.jsx)(`div`, {
                    style: {
                        fontSize: 12,
                        color: `var(--ink-muted)`,
                        marginTop: 1
                    },
                    children: `Their mail server refused our mail, so invites, OTPs and payslip mails do not reach them.`
                })]
            }), (0, J.jsx)(`button`, {
                className: `btn bs bsm`,
                type: `button`,
                style: {
                    flexShrink: 0
                },
                onClick: () => i(!0),
                children: `View and fix`
            }), (0, J.jsx)(`button`, {
                type: `button`,
                onClick: () => o(!0),
                title: `Dismiss`,
                "aria-label": `Dismiss`,
                style: {
                    flexShrink: 0,
                    background: `none`,
                    border: `none`,
                    color: `var(--ink-muted)`,
                    fontSize: 16,
                    cursor: `pointer`,
                    lineHeight: 1,
                    padding: 4
                },
                children: `✕`
            })]
        }), (0, J.jsxs)(B, {
            open: r,
            onOpenChange: e => {
                e || i(!1)
            },
            size: `wide`,
            title: `Employees not getting KredFlow emails`,
            subtitle: `Check that the address is correct, then unblock it. A wrong address must be corrected on the employee's profile.`,
            children: [c.length === 0 && (0, J.jsx)(`p`, {
                style: {
                    color: `var(--ink-muted)`
                },
                children: `All addresses are working.`
            }), c.length > 0 && (0, J.jsx)(`div`, {
                style: {
                    overflowX: `auto`
                },
                children: (0, J.jsxs)(`table`, {
                    style: {
                        width: `100%`,
                        borderCollapse: `collapse`,
                        fontSize: 13
                    },
                    children: [(0, J.jsx)(`thead`, {
                        children: (0, J.jsxs)(`tr`, {
                            style: {
                                textAlign: `left`,
                                color: `var(--ink-muted)`,
                                fontSize: 11
                            },
                            children: [(0, J.jsx)(`th`, {
                                scope: `col`,
                                children: `Employee`
                            }), (0, J.jsx)(`th`, {
                                scope: `col`,
                                children: `Failing since`
                            }), (0, J.jsx)(`th`, {
                                scope: `col`,
                                children: `Reason`
                            }), (0, J.jsx)(`th`, {
                                scope: `col`,
                                "aria-label": `Action`
                            })]
                        })
                    }), (0, J.jsx)(`tbody`, {
                        children: c.map(e => (0, J.jsxs)(`tr`, {
                            style: {
                                borderTop: `1px solid var(--border)`
                            },
                            children: [(0, J.jsxs)(`td`, {
                                children: [(0, J.jsx)(`a`, {
                                    href: `/people/${e.uu}`,
                                    target: `_blank`,
                                    rel: `noreferrer`,
                                    style: {
                                        fontWeight: 600,
                                        color: `var(--accent)`
                                    },
                                    children: e.name
                                }), (0, J.jsx)(`div`, {
                                    style: {
                                        fontSize: 11,
                                        color: `var(--ink-muted)`
                                    },
                                    children: [e.employee_number, e.email].filter(Boolean).join(` · `)
                                })]
                            }), (0, J.jsx)(`td`, {
                                style: {
                                    whiteSpace: `nowrap`
                                },
                                children: e.since ? t(e.since) : `—`
                            }), (0, J.jsx)(`td`, {
                                style: {
                                    fontSize: 12
                                },
                                children: (0, J.jsx)(Be, {
                                    delivery: e
                                })
                            }), (0, J.jsx)(`td`, {
                                style: {
                                    whiteSpace: `nowrap`,
                                    textAlign: `right`
                                },
                                children: (0, J.jsx)(Qe, {
                                    uu: e.uu,
                                    delivery: e
                                })
                            })]
                        }, e.uu))
                    })]
                })
            }), s > c.length && c.length > 0 && (0, J.jsxs)(`p`, {
                style: {
                    color: `var(--ink-muted)`,
                    fontSize: 12
                },
                children: [`Showing the first `, c.length, ` of `, s, `. The others appear as these are fixed.`]
            })]
        })]
    })
}
var Xx = U({
        enabled: ne(),
        configured: ne(),
        prefix: W(),
        digits_count: H(),
        starting_from: H().nullable().optional(),
        current_number: W(),
        next_number: W()
    }),
    Zx = `/kapi/v1/company/directory/settings/employee-id/`,
    Qx = [`directory`, `settings`, `employee-id`];

function $x() {
    return u({
        queryKey: Qx,
        queryFn: async () => {
            let e = await f(Zx);
            return Xx.parse(e.data)
        },
        staleTime: 6e4
    })
}

function eS() {
    let e = l();
    return d({
        mutationFn: async e => {
            let t = await f(Zx, {
                method: `PUT`,
                body: JSON.stringify(e)
            });
            return Xx.parse(t.data)
        },
        onSuccess: t => {
            e.setQueryData(Qx, t), e.invalidateQueries({
                queryKey: [`directory`, `settings`],
                exact: !0
            })
        }
    })
}
var tS = {
        fontSize: 12,
        fontWeight: 600,
        color: `var(--ink-muted)`,
        marginBottom: 4,
        display: `flex`,
        alignItems: `center`,
        gap: 6
    },
    nS = {
        fontSize: 13,
        fontWeight: 600
    },
    rS = `var(--accent)`;

function iS() {
    let {
        user: e
    } = x();
    return e ?.actualRole === `ceo` ? (0, J.jsx)(aS, {}) : null
}

function aS() {
    let {
        toast: e
    } = w(), {
        data: t,
        isLoading: n,
        isError: r
    } = $x(), i = eS(), [a, o] = (0, q.useState)(!1), [s, c] = (0, q.useState)(!1), [l, u] = (0, q.useState)(``), d = () => {
        t && (c(t.enabled), u(t.next_number), o(!0))
    }, f = () => {
        let t = l.trim();
        if (s && !t) {
            e({
                title: `Error`,
                message: `Please enter a valid Next Employee ID.`,
                variant: `error`
            });
            return
        }
        i.mutate({
            enabled: s,
            next_number: t
        }, {
            onSuccess: () => {
                o(!1), e({
                    title: `Saved`,
                    message: `Employee ID settings updated.`,
                    variant: `success`
                })
            },
            onError: t => e({
                title: `Error`,
                message: t.message || `Could not save Employee ID settings.`,
                variant: `error`
            })
        })
    }, p = a ? s : !!t ?.enabled;
    return (0, J.jsxs)(`div`, {
        className: `d2-card`,
        style: {
            marginTop: 14,
            maxWidth: 640
        },
        children: [(0, J.jsxs)(`div`, {
            className: `d2-card-title`,
            children: [(0, J.jsx)(`span`, {
                children: `🔢 Employee ID Generation`
            }), t && !a && (0, J.jsx)(`button`, {
                type: `button`,
                className: `d2-link`,
                onClick: d,
                "aria-label": `Edit Employee ID generation`,
                children: `✎ Edit`
            })]
        }), (0, J.jsx)(`div`, {
            style: {
                fontSize: 11,
                color: `var(--ink-muted)`,
                marginBottom: 8
            },
            children: `When on, a person added with a blank Employee ID gets the next ID in this series.`
        }), n && (0, J.jsx)(`div`, {
            style: {
                fontSize: 12,
                color: `var(--ink-muted)`
            },
            children: `Loading…`
        }), r && (0, J.jsx)(`div`, {
            style: {
                fontSize: 12,
                color: `var(--danger)`
            },
            children: `Failed to load Employee ID settings.`
        }), t && (0, J.jsxs)(J.Fragment, {
            children: [(0, J.jsxs)(`label`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    justifyContent: `space-between`,
                    gap: 10,
                    padding: `8px 0`,
                    borderBottom: `1px solid rgba(0,0,0,.05)`,
                    cursor: a ? `pointer` : `default`
                },
                children: [(0, J.jsx)(`span`, {
                    style: {
                        fontSize: 13,
                        fontWeight: 600
                    },
                    children: `Enable Employee ID Generation`
                }), (0, J.jsx)(`input`, {
                    type: `checkbox`,
                    className: `d2-switch`,
                    "aria-label": `Enable Employee ID Generation`,
                    checked: p,
                    disabled: !a || i.isPending,
                    onChange: () => c(!s)
                })]
            }), p && (0, J.jsxs)(`div`, {
                style: {
                    display: `grid`,
                    gridTemplateColumns: `1fr 1fr`,
                    gap: 14,
                    paddingTop: 12
                },
                children: [(0, J.jsxs)(`div`, {
                    children: [(0, J.jsx)(`div`, {
                        style: tS,
                        children: `Prefix`
                    }), a ? (0, J.jsx)(`input`, {
                        className: `form-input`,
                        value: t.prefix,
                        disabled: !0
                    }) : (0, J.jsx)(`div`, {
                        style: nS,
                        children: t.prefix || `—`
                    })]
                }), (0, J.jsxs)(`div`, {
                    children: [(0, J.jsxs)(`div`, {
                        style: tS,
                        children: [`No of Digits`, (0, J.jsx)(`span`, {
                            title: `Automated Employee Number Generation`,
                            "aria-label": `Automated Employee Number Generation`,
                            role: `img`,
                            tabIndex: 0,
                            style: {
                                cursor: `help`
                            },
                            children: `ⓘ`
                        })]
                    }), a ? (0, J.jsx)(`input`, {
                        className: `form-input`,
                        value: t.digits_count || ``,
                        disabled: !0
                    }) : (0, J.jsx)(`div`, {
                        style: nS,
                        children: t.digits_count || `—`
                    })]
                }), (0, J.jsxs)(`div`, {
                    children: [(0, J.jsxs)(`div`, {
                        style: tS,
                        children: [`Starting From`, (0, J.jsx)(`span`, {
                            style: {
                                background: `#E1ECFE`,
                                color: `#377DF5`,
                                borderRadius: 8,
                                fontSize: 10,
                                padding: `0 8px`
                            },
                            children: `AI Recommended`
                        })]
                    }), a ? (0, J.jsx)(`input`, {
                        className: `form-input`,
                        value: t.starting_from ?? ``,
                        disabled: !0
                    }) : (0, J.jsx)(`div`, {
                        style: nS,
                        children: t.starting_from ?? `—`
                    })]
                }), (0, J.jsxs)(`div`, {
                    children: [(0, J.jsx)(`div`, {
                        style: tS,
                        children: `Next Employee ID (Auto-Generated)`
                    }), a ? (0, J.jsx)(`input`, {
                        className: `form-input`,
                        "aria-label": `Next Employee ID`,
                        value: l,
                        onChange: e => u(e.target.value),
                        placeholder: `e.g. EMP0101`,
                        style: {
                            color: rS
                        }
                    }) : (0, J.jsx)(`div`, {
                        style: { ...nS,
                            color: rS
                        },
                        children: t.next_number || `—`
                    })]
                })]
            }), a && (0, J.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    justifyContent: `flex-end`,
                    gap: 8,
                    paddingTop: 14,
                    marginTop: 12,
                    borderTop: `1px solid rgba(0,0,0,.05)`
                },
                children: [(0, J.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    disabled: i.isPending,
                    onClick: () => o(!1),
                    children: `Cancel`
                }), (0, J.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp bsm`,
                    disabled: i.isPending,
                    onClick: f,
                    children: i.isPending ? `Saving…` : `Save`
                })]
            })]
        })]
    })
}
var oS = ye.split(`,`),
    sS = `Accepted formats: .jpeg, .jpg, .pdf, .png (up to 5 MB)`,
    cS = `pv-proof-pan-error`,
    lS = `pv-proof-file-msg`;

function uS(e) {
    if (!e) return ``;
    let t = e.name.lastIndexOf(`.`),
        n = t >= 0 ? e.name.slice(t).toLowerCase() : ``;
    return oS.includes(n) ? e.size <= 0 ? `The file is empty.` : e.size > 5242880 ? `The file must be 5 MB or smaller.` : `` : `Accepted formats: .jpeg, .jpg, .pdf, .png`
}

function dS({
    target: e,
    onClose: t
}) {
    let {
        toast: n
    } = w(), r = ke(), i = we(e.key), [a, o] = (0, q.useState)(i[0] ?.value ?? ``), [s, c] = (0, q.useState)(null), [l, u] = (0, q.useState)(() => pe(e.panPrefill)), [d, f] = (0, q.useState)(!1), [p, m] = (0, q.useState)(!1), h = (0, q.useRef)(!1), g = r.isPending, _ = a === `3`, v = Ve.test(l), y = _ && !v && (d || p), b = uS(s) || (p && !s ? `Choose a file to upload.` : ``), x = !!a && !!s && !uS(s) && (!_ || v), S = e.replacing ? `Upload new` : `Upload`;
    async function C() {
        if (!(g || h.current) && (m(!0), !(!x || !s))) {
            h.current = !0;
            try {
                let i = await r.mutateAsync({
                    employee_uu: e.employee_uu,
                    key: e.key,
                    doc_type: a,
                    file: s,
                    pan_number: _ ? l : void 0
                });
                n(i.verified ? {
                    variant: `success`,
                    title: `Proof uploaded and verified`,
                    message: `${e.fieldLabel} for ${e.employeeName} is verified.`
                } : i.reason === `failed` ? {
                    variant: `error`,
                    title: `Uploaded, not verified`,
                    message: `Verification failed. Select the field and press Verify to try again.`
                } : {
                    variant: `info`,
                    title: `Proof uploaded — field still incomplete`,
                    message: `${e.fieldLabel} for ${e.employeeName} still needs its details before it can be verified.`
                }), t()
            } catch (e) {
                n({
                    variant: `error`,
                    title: `Proof upload failed`,
                    message: e instanceof Error ? e.message : `Please try again.`
                })
            } finally {
                h.current = !1
            }
        }
    }
    return (0, J.jsxs)(B, {
        open: !0,
        onOpenChange: e => {
            !e && !g && t()
        },
        title: `${S} ${e.fieldLabel} proof`,
        subtitle: e.employeeName,
        footer: (0, J.jsxs)(J.Fragment, {
            children: [(0, J.jsx)(`button`, {
                className: `btn bs`,
                type: `button`,
                disabled: g,
                onClick: t,
                children: `✕ Cancel`
            }), (0, J.jsx)(`button`, {
                className: `btn bp`,
                type: `button`,
                disabled: g,
                onClick: C,
                children: g ? `Uploading…` : `✓ Upload and verify`
            })]
        }),
        children: [(0, J.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, J.jsx)(`label`, {
                className: `form-label`,
                htmlFor: `pv-proof-doc-type`,
                children: `Document type`
            }), (0, J.jsx)(`select`, {
                id: `pv-proof-doc-type`,
                className: `form-input`,
                value: a,
                disabled: g || i.length < 2,
                onChange: e => o(e.target.value),
                children: i.map(e => (0, J.jsx)(`option`, {
                    value: e.value,
                    children: e.label
                }, e.value))
            })]
        }), _ && (0, J.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, J.jsxs)(`label`, {
                className: `form-label`,
                htmlFor: `pv-proof-pan`,
                children: [`PAN number`, (0, J.jsx)(`span`, {
                    style: {
                        color: `#ef4444`
                    },
                    children: ` *`
                })]
            }), (0, J.jsx)(`input`, {
                id: `pv-proof-pan`,
                className: `form-input`,
                placeholder: `ABCDE1234F`,
                maxLength: 10,
                autoComplete: `off`,
                value: l,
                disabled: g,
                "aria-invalid": y,
                "aria-describedby": [y ? cS : ``, e.key === `pan_number` ? `` : `pv-proof-pan-hint`].filter(Boolean).join(` `) || void 0,
                onChange: e => {
                    f(!0), u(pe(e.target.value))
                }
            }), y && (0, J.jsx)(`div`, {
                id: cS,
                "data-testid": `pv-proof-pan-error`,
                role: `alert`,
                style: {
                    fontSize: 11.5,
                    color: `var(--danger)`,
                    marginTop: 5
                },
                children: `Enter a valid PAN number (for example ABCDE1234F).`
            }), e.key !== `pan_number` && (0, J.jsx)(`div`, {
                id: `pv-proof-pan-hint`,
                "data-testid": `pv-proof-pan-hint`,
                style: {
                    fontSize: 11.5,
                    color: `var(--ink-muted)`,
                    marginTop: 5
                },
                children: `Must match the PAN on record.`
            })]
        }), (0, J.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, J.jsxs)(`label`, {
                className: `form-label`,
                htmlFor: `pv-proof-file`,
                children: [`Upload file`, (0, J.jsx)(`span`, {
                    style: {
                        color: `#ef4444`
                    },
                    children: ` *`
                })]
            }), (0, J.jsx)(`input`, {
                id: `pv-proof-file`,
                className: `form-input`,
                type: `file`,
                accept: ye,
                disabled: g,
                "aria-invalid": !!b,
                "aria-describedby": lS,
                onChange: e => c(e.target.files ?.[0] ?? null)
            }), (0, J.jsx)(`div`, {
                id: lS,
                "data-testid": `pv-proof-file-msg`,
                role: b ? `alert` : void 0,
                style: {
                    fontSize: 11.5,
                    color: b ? `var(--danger)` : `var(--ink-muted)`,
                    marginTop: 5
                },
                children: b || sS
            })]
        }), (0, J.jsx)(`div`, {
            style: {
                fontSize: 12,
                color: `var(--ink-muted)`
            },
            children: `The document is added to the employee’s Documents. The field is verified if the details are complete.`
        })]
    })
}
var fS = {
    verified: `Verified`,
    pending: `Pending`,
    incomplete: `Incomplete`,
    unknown: `Unknown`
};

function pS({
    status: e
}) {
    return e === `verified` ? (0, J.jsx)(`span`, {
        className: `pv-chip pv-verified pv-tick`,
        role: `img`,
        "aria-label": `Verified`,
        title: `Verified`,
        children: (0, J.jsx)(`svg`, {
            width: `12`,
            height: `12`,
            viewBox: `0 0 24 24`,
            fill: `none`,
            stroke: `currentColor`,
            strokeWidth: `3.2`,
            strokeLinecap: `round`,
            strokeLinejoin: `round`,
            "aria-hidden": `true`,
            children: (0, J.jsx)(`path`, {
                d: `M5 12.5l4.5 4.5L19 7.5`
            })
        })
    }) : (0, J.jsx)(`span`, {
        className: `pv-chip pv-${e}`,
        children: fS[e]
    })
}
var mS = {
        official_email: `Contact`,
        date_of_birth: `Identity`,
        permanent_address: `Address`,
        personal_email: `Personal`
    },
    hS = [{
        value: ``,
        label: `All`,
        count: `all`
    }, {
        value: `ready`,
        label: `Ready to verify`,
        count: `ready`
    }, {
        value: `incomplete`,
        label: `Incomplete`,
        count: `incomplete`
    }];

function gS(e) {
    let t = e.indexOf(`@`);
    return t < 0 ? e : (0, J.jsxs)(J.Fragment, {
        children: [e.slice(0, t + 1), (0, J.jsx)(`wbr`, {}), e.slice(t + 1)]
    })
}

function _S() {
    return (0, J.jsxs)(`svg`, {
        width: `14`,
        height: `14`,
        viewBox: `0 0 24 24`,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `2`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
        "aria-hidden": `true`,
        children: [(0, J.jsx)(`path`, {
            d: `M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z`
        }), (0, J.jsx)(`circle`, {
            cx: `12`,
            cy: `12`,
            r: `3`
        })]
    })
}

function vS() {
    return (0, J.jsxs)(`svg`, {
        width: `14`,
        height: `14`,
        viewBox: `0 0 24 24`,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `2`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
        "aria-hidden": `true`,
        children: [(0, J.jsx)(`path`, {
            d: `M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`
        }), (0, J.jsx)(`path`, {
            d: `M17 8l-5-5-5 5`
        }), (0, J.jsx)(`path`, {
            d: `M12 3v12`
        })]
    })
}
var yS = {
        permanent_address: 280,
        current_address: 280,
        official_email: 260,
        personal_email: 260
    },
    bS = 190,
    xS = 16,
    SS = {
        whiteSpace: `normal`,
        overflowWrap: `anywhere`,
        wordBreak: `break-word`
    };

function CS(e) {
    return `/docs/doc-proxy/?uu=${encodeURIComponent(e)}`
}

function wS(e) {
    return e === `pending` || e === `incomplete`
}

function TS(e, t) {
    return t.filter(t => wS(e.cells[t] ?.status))
}

function ES(e, t, n) {
    let r = !1,
        i = { ...e
        };
    for (let e of t) {
        let t = i[e.employee_uu];
        if (!t ?.length) continue;
        let a = new Set(TS(e, n)),
            o = t.filter(e => a.has(e));
        o.length !== t.length && (r = !0, o.length ? i[e.employee_uu] = o : delete i[e.employee_uu])
    }
    return r ? i : e
}

function DS(e, t) {
    return t === 0 || e === 0 ? `none` : e === t ? `all` : `some`
}

function OS(e, t, n) {
    let r = 0,
        i = 0;
    for (let a of e) {
        let e = n[a.employee_uu] ?? [];
        for (let n of TS(a, t)) r += 1, e.includes(n) && (i += 1)
    }
    return DS(i, r)
}

function kS(e, t, n) {
    let r = 0,
        i = 0;
    for (let a of e) TS(a, [t]).length && (r += 1, (n[a.employee_uu] ?? []).includes(t) && (i += 1));
    return DS(i, r)
}

function AS({
    state: e,
    disabled: t,
    ariaLabel: n,
    onToggle: r
}) {
    let i = (0, q.useRef)(null);
    return (0, q.useEffect)(() => {
        i.current && (i.current.indeterminate = e === `some`)
    }, [e]), (0, J.jsx)(`input`, {
        ref: i,
        type: `checkbox`,
        "aria-label": n,
        checked: e === `all`,
        disabled: t,
        onClick: e => e.stopPropagation(),
        onChange: r
    })
}

function jS(e, t) {
    let n = { ...e
    };
    for (let {
            employee_uu: e,
            keys: r
        } of t) {
        let t = (n[e] ?? []).filter(e => !r.includes(e));
        t.length ? n[e] = t : delete n[e]
    }
    return n
}

function MS() {
    return (0, J.jsx)(`div`, {
        className: `d2-card`,
        "data-testid": `profile-verification-locked`,
        children: (0, J.jsxs)(`div`, {
            className: `d2-empty`,
            children: [(0, J.jsx)(`div`, {
                className: `d2-empty-icon`,
                children: `🔒`
            }), (0, J.jsxs)(`div`, {
                className: `d2-empty-title`,
                children: [`Profile verification isn’t enabled for your company`, ` `, (0, J.jsx)(O, {
                    variant: `neutral`,
                    label: `🔒 Locked`,
                    dot: !1
                })]
            }), (0, J.jsx)(`div`, {
                style: {
                    fontSize: 12.5
                },
                children: `Ask your KredFlow admin to turn on profile verification to verify employee details here.`
            })]
        })
    })
}

function NS() {
    let {
        toast: e
    } = w(), [t, n] = (0, q.useState)(() => ae(25)), r = re(t.search.trim(), 300), [i, a] = (0, q.useState)(``), o = i === r ? t.page : 0, s = e => {
        e.search === t.search ? (n(e), a(r)) : n({ ...e,
            page: t.page
        })
    }, [c, l] = (0, q.useState)(``), u = e => {
        l(e), n({ ...t,
            page: 0
        })
    }, {
        data: d,
        isLoading: f,
        isError: m,
        error: h,
        refetch: g
    } = fe((0, q.useMemo)(() => ({
        page: o + 1,
        page_size: t.pageSize,
        search: r || void 0,
        ...c ? {
            status: c
        } : {}
    }), [o, t.pageSize, r, c])), _ = je(), v = Ae(), [y, b] = (0, q.useState)({}), [x, S] = (0, q.useState)(null), [C, T] = (0, q.useState)(null), E = (0, q.useRef)(!0);
    if ((0, q.useEffect)(() => (E.current = !0, () => {
            E.current = !1
        }), []), d && !m && c && d.counts == null && l(``), d && !m && !f && d.results.length === 0 && d.count > 0 && o > 0) {
        let e = Math.max(0, Math.ceil(d.count / t.pageSize) - 1);
        e < o && n({ ...t,
            page: e
        })
    }
    let D = (0, q.useMemo)(() => d ?.fields ?? [], [d]),
        O = (0, q.useMemo)(() => d ?.results ?? [], [d]),
        k = (0, q.useMemo)(() => D.filter(e => e.selectable !== !1).map(e => e.key), [D]),
        [A, j] = (0, q.useState)(O);
    A !== O && (j(O), b(e => ES(e, O, k)));
    let M = (0, q.useMemo)(() => tt(y), [y]),
        P = M.length,
        F = M.reduce((e, t) => e + t.keys.length, 0),
        I = _.isPending || v.isPending,
        L = (0, q.useMemo)(() => new Set(O.map(e => e.employee_uu)), [O]),
        R = M.filter(e => !L.has(e.employee_uu)).length,
        z = (0, q.useCallback)((e, t) => b(n => {
            let r = n[e] ?? [],
                i = r.includes(t) ? r.filter(e => e !== t) : [...r, t];
            return { ...n,
                [e]: i
            }
        }), []),
        B = (0, q.useCallback)(e => b(t => {
            let n = TS(e, k),
                r = t[e.employee_uu] ?? [],
                i = n.length > 0 && n.every(e => r.includes(e));
            return { ...t,
                [e.employee_uu]: i ? [] : n
            }
        }), [k]),
        V = (0, q.useCallback)(() => b(e => {
            let t = OS(O, k, e) === `all`,
                n = { ...e
                };
            for (let e of O) n[e.employee_uu] = t ? [] : TS(e, k);
            return n
        }), [O, k]),
        H = (0, q.useCallback)(e => b(t => {
            let n = kS(O, e, t) === `all`,
                r = { ...t
                };
            for (let t of O) {
                if (!TS(t, [e]).length) continue;
                let i = r[t.employee_uu] ?? [];
                r[t.employee_uu] = n ? i.filter(t => t !== e) : i.includes(e) ? i : [...i, e]
            }
            return r
        }), [O]),
        U = (0, q.useMemo)(() => new Set(k.filter(e => O.some(t => TS(t, [e]).length))), [k, O]),
        ee = (0, q.useMemo)(() => [{
            key: `_select`,
            width: 44,
            pin: `left`,
            hideable: !1,
            label: (0, J.jsx)(`span`, {
                className: `pv-hline`,
                children: (0, J.jsx)(AS, {
                    state: OS(O, k, y),
                    disabled: I || !O.some(e => TS(e, k).length),
                    ariaLabel: `Select all fields for everyone on this page`,
                    onToggle: V
                })
            }),
            render: e => {
                let t = TS(e, k),
                    n = y[e.employee_uu] ?? [],
                    r = t.length > 0 && t.every(e => n.includes(e));
                return (0, J.jsx)(`span`, {
                    className: `pv-rowbox`,
                    children: (0, J.jsx)(`input`, {
                        type: `checkbox`,
                        "aria-label": `Select all fields for ${e.name||e.employee_id}`,
                        checked: r,
                        disabled: t.length === 0 || I,
                        onChange: () => B(e)
                    })
                })
            }
        }, {
            key: `name`,
            label: (0, J.jsx)(`span`, {
                className: `pv-hline`,
                children: `Employee`
            }),
            width: 220,
            pin: `left`,
            hideable: !1,
            render: e => (0, J.jsxs)(`div`, {
                style: {
                    minWidth: 0,
                    ...SS
                },
                children: [(0, J.jsx)(`div`, {
                    className: `pv-emp-name`,
                    children: e.name || `—`
                }), (0, J.jsx)(`div`, {
                    className: `pv-emp-id`,
                    children: e.employee_id || `—`
                })]
            })
        }, ...D.map(e => ({
            key: e.key,
            width: yS[e.key] ?? bS,
            label: (0, J.jsxs)(`span`, {
                className: `pv-hcell`,
                children: [(0, J.jsx)(`span`, {
                    className: `pv-grp`,
                    "aria-hidden": !mS[e.key] || void 0,
                    children: mS[e.key] ?? `\xA0`
                }), U.has(e.key) ? (0, J.jsxs)(`span`, {
                    className: `pv-hline`,
                    children: [(0, J.jsx)(AS, {
                        state: kS(O, e.key, y),
                        disabled: I,
                        ariaLabel: `Select ${e.label} for everyone on this page`,
                        onToggle: () => H(e.key)
                    }), e.label]
                }) : (0, J.jsx)(`span`, {
                    className: `pv-hline`,
                    children: e.label
                })]
            }),
            render: t => {
                let n = t.cells[e.key];
                if (!n) return (0, J.jsx)(`span`, {
                    style: {
                        color: `var(--ink-subtle)`
                    },
                    children: `—`
                });
                let r = e.selectable !== !1 && wS(n.status),
                    i = (y[t.employee_uu] ?? []).includes(e.key),
                    a = t.name || t.employee_id,
                    o = n.proof ?.doc_url && n.proof.doc_uu ? CS(n.proof.doc_uu) : ``,
                    s = ue(e.key) && wS(n.status),
                    c = n.proof ? `Upload new proof` : `Upload proof`;
                return (0, J.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        flexDirection: `column`,
                        gap: 4,
                        minWidth: 0
                    },
                    title: n.value_display ?? void 0,
                    children: [(0, J.jsxs)(`span`, {
                        className: `pv-line`,
                        children: [r ? (0, J.jsx)(`input`, {
                            type: `checkbox`,
                            "aria-label": `${e.label} for ${t.name||t.employee_id}`,
                            checked: i,
                            disabled: I,
                            onChange: () => z(t.employee_uu, e.key)
                        }) : U.has(e.key) && (0, J.jsx)(`span`, {
                            "aria-hidden": `true`,
                            style: {
                                display: `inline-block`,
                                width: xS,
                                flex: `none`
                            }
                        }), (e.selectable !== !1 || n.status === `verified`) && (0, J.jsx)(pS, {
                            status: n.status
                        }), (o || s) && (0, J.jsxs)(`span`, {
                            className: `pv-acts`,
                            children: [o && (0, J.jsxs)(`a`, {
                                className: `pv-ic`,
                                href: o,
                                target: `_blank`,
                                rel: `noopener noreferrer`,
                                title: n.proof ?.doc_type_label || n.proof ?.doc_name || void 0,
                                "aria-label": `View proof: ${e.label}, ${a}`,
                                children: [(0, J.jsx)(_S, {}), (0, J.jsx)(`span`, {
                                    className: `sr-only-pv`,
                                    children: `View proof`
                                })]
                            }), s && (0, J.jsxs)(`button`, {
                                type: `button`,
                                className: `pv-ic`,
                                disabled: I,
                                title: c,
                                "aria-label": `${c}: ${e.label}, ${a}`,
                                onClick: () => T({
                                    employee_uu: t.employee_uu,
                                    employeeName: a,
                                    key: e.key,
                                    fieldLabel: e.label,
                                    panPrefill: t.cells.pan_number ?.value_display ?? ``,
                                    replacing: !!n.proof
                                }),
                                children: [(0, J.jsx)(vS, {}), (0, J.jsx)(`span`, {
                                    className: `sr-only-pv`,
                                    children: c
                                })]
                            })]
                        })]
                    }), n.value_display && (0, J.jsx)(`span`, {
                        "data-testid": `pv-value-${e.key}`,
                        className: `pv-val`,
                        style: {
                            paddingLeft: U.has(e.key) ? 22 : 0,
                            ...SS
                        },
                        children: e.key.endsWith(`_email`) ? gS(n.value_display) : n.value_display
                    })]
                })
            }
        }))], [D, k, U, O, y, I, z, B, V, H]);
    if (m && h instanceof p && h.status === 403) return (0, J.jsx)(MS, {});
    if (m && !d) return (0, J.jsxs)(`div`, {
        className: `d2-card`,
        style: {
            textAlign: `center`
        },
        children: [(0, J.jsx)(`div`, {
            style: {
                color: `var(--danger)`,
                marginBottom: 8
            },
            children: `Couldn’t load profile verification.`
        }), (0, J.jsx)(`button`, {
            type: `button`,
            className: `btn bs bsm`,
            onClick: () => g(),
            children: `Retry`
        })]
    });

    function W(t) {
        if (P > 200) {
            e({
                variant: `error`,
                title: `Too many employees selected`,
                message: `Select up to 200 employees at a time.`
            });
            return
        }
        if (t === `verify` && F > 500) {
            e({
                variant: `error`,
                title: `Too many fields selected`,
                message: `At most 500 fields can be verified per request. Select fewer fields or use a smaller page size.`
            });
            return
        }
        S(t)
    }
    async function te(t) {
        S(null);
        let n = M,
            r = t === `verify` ? _ : v,
            i = t === `verify` ? xe(n) : [n],
            a = 0,
            o = [],
            s = [];
        try {
            for (let e of i) {
                let n = await r.mutateAsync(e);
                a += (t === `verify` ? n.verified : n.notified) ?? 0, o = o.concat(n.skipped), s = s.concat(e)
            }
            e({
                variant: a > 0 ? `success` : `info`,
                title: t === `verify` ? `Profile verification` : `Employees notified`,
                message: K(t === `verify` ? `verified` : `notified`, a, o)
            }), E.current && b(e => jS(e, n))
        } catch (n) {
            let r = s.length > 0 ? ` ${K(`verified`,a,o)} before the error.` : ``;
            e({
                variant: `error`,
                title: t === `verify` ? `Verification failed` : `Notify failed`,
                message: `${n instanceof Error?n.message:`Please try again.`}${r}`
            }), s.length && E.current && b(e => jS(e, s))
        }
    }
    let G = (0, J.jsxs)(J.Fragment, {
            children: [(0, J.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                disabled: F === 0 || I,
                onClick: () => W(`verify`),
                children: _.isPending ? `Verifying…` : `Verify selected`
            }), (0, J.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                disabled: F === 0 || I,
                onClick: () => W(`notify`),
                children: v.isPending ? `Notifying…` : `Notify selected`
            })]
        }),
        ne = `${ve(F,`field`)} for ${ve(P,`employee`)}`,
        ie = R > 0 ? ` (includes ${ve(R,`employee`)} not on this page)` : ``;
    return (0, J.jsxs)(`div`, {
        className: `screen active`,
        id: `d2-admin-verify`,
        children: [(0, J.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 12,
                flexWrap: `wrap`,
                margin: `0 0 10px`,
                fontSize: 12.5,
                color: `var(--ink-muted)`
            },
            children: [d ?.counts && (0, J.jsx)(`span`, {
                className: `pv-filters`,
                role: `group`,
                "aria-label": `Show employees`,
                children: hS.map(e => (0, J.jsxs)(`button`, {
                    type: `button`,
                    className: `pv-filter`,
                    "aria-pressed": c === e.value,
                    disabled: I,
                    onClick: () => u(e.value),
                    children: [e.label, ` · `, d.counts ?.[e.count] ?? 0]
                }, e.value || `all`))
            }), (0, J.jsxs)(`span`, {
                "data-testid": `pv-legend`,
                style: {
                    display: `inline-flex`,
                    alignItems: `center`,
                    gap: 14,
                    flexWrap: `wrap`
                },
                children: [(0, J.jsxs)(`span`, {
                    children: [(0, J.jsx)(pS, {
                        status: `verified`
                    }), ` Verified. Employee edits reset it.`]
                }), (0, J.jsxs)(`span`, {
                    children: [(0, J.jsx)(pS, {
                        status: `pending`
                    }), ` Ready to verify`]
                }), (0, J.jsxs)(`span`, {
                    children: [(0, J.jsx)(pS, {
                        status: `incomplete`
                    }), ` Missing data or proof (Notify the employee)`]
                }), (0, J.jsxs)(`span`, {
                    className: `pv-legend-ic`,
                    children: [(0, J.jsx)(_S, {}), ` View proof`]
                }), (0, J.jsxs)(`span`, {
                    className: `pv-legend-ic`,
                    children: [(0, J.jsx)(vS, {}), ` Upload proof`]
                })]
            }), F > 0 && (0, J.jsxs)(J.Fragment, {
                children: [(0, J.jsxs)(`span`, {
                    "data-testid": `pv-selection`,
                    style: {
                        fontWeight: 700,
                        color: `var(--ink)`
                    },
                    children: [ne, ` selected`, ie]
                }), (0, J.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    disabled: I,
                    onClick: () => b({}),
                    children: `Clear selection`
                })]
            })]
        }), (0, J.jsx)(be, {
            columns: ee,
            data: O,
            rowKey: e => e.employee_uu,
            dataMode: `server`,
            rowCount: d ?.count ?? 0,
            state: o === t.page ? t : { ...t,
                page: o
            },
            onStateChange: s,
            loading: f,
            searchable: !0,
            searchPlaceholder: `Search by name or employee ID…`,
            actions: G,
            emptyState: r ? `No employees match your search` : c === `ready` ? `No employees have fields ready to verify` : c === `incomplete` ? `No employees have incomplete fields` : `No active employees to verify`
        }), (0, J.jsx)(N, {
            open: x === `verify`,
            title: `Verify selected fields?`,
            message: `Verify ${ne}${ie}. Only fields with complete data are verified; the rest are skipped.`,
            confirmLabel: `Verify`,
            variant: `success`,
            onCancel: () => S(null),
            onConfirm: () => te(`verify`)
        }), (0, J.jsx)(N, {
            open: x === `notify`,
            title: `Notify selected employees?`,
            message: `Ask ${ve(P,`employee`)}${ie} to complete ${ve(F,`field`)}. Employees with an official email get an email; everyone gets an in-app notification.`,
            confirmLabel: `Notify`,
            onCancel: () => S(null),
            onConfirm: () => te(`notify`)
        }), C && (0, J.jsx)(dS, {
            target: C,
            onClose: () => T(null)
        }, `${C.employee_uu}:${C.key}`)]
    })
}
var PS = U({
        code: W(),
        message: W()
    }),
    FS = U({
        uu: W(),
        check_type: W(),
        status: W(),
        score: H().nullish(),
        source: W().nullish(),
        label: W().nullish(),
        reasons: G(PS).default([]),
        extracted: te(W(), V()).default({}),
        created_at: W().nullish(),
        file_url: W().nullish(),
        decided_by: U({
            id: H(),
            name: W()
        }).nullish(),
        decided_at: W().nullish()
    }),
    IS = U({
        id: H(),
        name: W(),
        emp_code: W().nullish(),
        designation: W().nullish(),
        department: W().nullish(),
        photo: W().nullish()
    }),
    LS = U({
        uu: W(),
        employee: IS,
        status: W(),
        mode: W(),
        joining_date: W().nullish(),
        progress: U({
            done: H(),
            total: H()
        }),
        needs_review: H().default(0),
        needs_fix: H().default(0),
        invited_at: W().nullish(),
        last_reminded_at: W().nullish(),
        last_activity_at: W().nullish()
    }),
    RS = U({
        counts: U({
            invited: H().default(0),
            in_progress: H().default(0),
            submitted: H().default(0),
            in_review: H().default(0),
            completed: H().default(0),
            cancelled: H().default(0),
            overdue: H().default(0)
        }),
        count: H(),
        results: G(LS)
    }),
    zS = U({
        key: W(),
        status: W(),
        is_required: ne().default(!0),
        order: H().default(0),
        due_date: W().nullish(),
        review_note: W().nullish(),
        data: te(W(), V()).default({}),
        checks: G(FS).default([])
    }),
    BS = LS.extend({
        steps: G(zS).default([]),
        events: G(U({
            at: W(),
            text: W()
        })).default([])
    }),
    VS = U({
        journey_uu: W(),
        employee: IS,
        step_key: W(),
        submitted_at: W().nullish(),
        data: te(W(), V()).default({}),
        checks: G(FS).default([])
    }),
    HS = U({
        count: H().optional(),
        results: G(VS)
    }),
    US = U({
        results: G(U({
            id: H(),
            uu: W(),
            employee_number: W(),
            first_name: W(),
            last_name: W(),
            employee_status: W()
        }))
    }),
    WS = U({
        created: G(U({
            employee_id: H(),
            uu: W()
        })).default([]),
        skipped: G(U({
            employee_id: H(),
            reason: W()
        })).default([])
    }),
    GS = U({
        step_key: W(),
        is_required: ne().default(!0),
        order: H().default(0),
        due_offset_days: H().nullish(),
        owner: W().default(`employee`)
    }),
    KS = U({
        uu: W(),
        name: W(),
        mode: W(),
        department_id: H().nullish(),
        grade: W().nullish(),
        is_default: ne().default(!1),
        is_active: ne().default(!0),
        hr_review: te(W(), ne()).default({}),
        steps: G(GS).default([])
    }),
    qS = ee([G(KS), U({
        results: G(KS)
    }).transform(e => e.results)]),
    JS = `/kapi/v1/employee-onboarding`;

function YS(e, t) {
    return e.parse(t ?.data)
}
var XS = e => ({
        method: `POST`,
        body: JSON.stringify(e)
    }),
    ZS = e => encodeURIComponent(e);
async function QS(e) {
    let t = new URLSearchParams;
    return e.status && t.set(`status`, e.status), e.q && t.set(`q`, e.q), t.set(`page`, String(e.page)), t.set(`page_size`, String(e.page_size)), YS(RS, await f(`${JS}/journeys/?${t.toString()}`))
}
async function $S(e) {
    return YS(BS, await f(`${JS}/journeys/${ZS(e)}/`))
}
async function eC(e) {
    return YS(US, await f(`${JS}/candidates/${e?`?q=${encodeURIComponent(e)}`:``}`)).results
}
async function tC(e) {
    return YS(WS, await f(`${JS}/journeys/`, XS(e)))
}
async function nC(e) {
    await f(`${JS}/journeys/${ZS(e)}/remind/`, {
        method: `POST`
    })
}
async function rC(e, t) {
    await f(`${JS}/journeys/${ZS(e)}/cancel/`, XS({
        reason: t
    }))
}
async function iC(e) {
    let t = YS(HS, await f(`${JS}/review/?${new URLSearchParams({page:String(e),page_size:`25`}).toString()}`));
    return {
        count: t.count ?? t.results.length,
        results: t.results
    }
}
async function aC(e, t, n) {
    return YS(zS, await f(`${JS}/journeys/${ZS(e)}/steps/${ZS(t)}/decide/`, XS(n)))
}
async function oC() {
    return YS(qS, await f(`${JS}/templates/`))
}
async function sC(e) {
    return YS(KS, await f(`${JS}/templates/`, XS(e)))
}
async function cC(e, t) {
    return YS(KS, await f(`${JS}/templates/${ZS(e)}/`, {
        method: `PUT`,
        body: JSON.stringify(t)
    }))
}
async function lC(e) {
    await f(`${JS}/templates/${ZS(e)}/`, {
        method: `DELETE`
    })
}

function uC() {
    let e = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]*)/);
    return e ? decodeURIComponent(e[1]) : ``
}
var dC = class extends Error {
    status;
    code;
    details;
    constructor(e, t, n, r = {}) {
        super(n), this.name = `ConfirmError`, this.status = e, this.code = t, this.details = r
    }
};
async function fC(e, t, n) {
    let r = await fetch(`${JS}/journeys/${ZS(e)}/steps/${ZS(t)}/confirm/`, {
            method: `POST`,
            credentials: `include`,
            headers: {
                "Content-Type": `application/json`,
                Accept: `application/json`,
                "X-CSRFToken": uC()
            },
            body: JSON.stringify({
                submitted_at: n
            })
        }).catch(() => {
            throw new dC(0, `NETWORK_ERROR`, `Network request failed. Check your connection.`)
        }),
        i = await r.text().catch(() => ``),
        a;
    try {
        a = i ? JSON.parse(i) : void 0
    } catch {
        a = void 0
    }
    if (!r.ok) throw new dC(r.status, a ?.error ?.code ?? `ERROR`, a ?.error ?.message || nt(a, r.status), a ?.error ?.details ?? {})
}
var pC = [`joiners`];

function mC(e) {
    return u({
        queryKey: [...pC, `journeys`, e],
        queryFn: () => QS(e),
        placeholderData: c,
        staleTime: 15e3
    })
}

function hC(e) {
    return u({
        queryKey: [...pC, `journey`, e],
        queryFn: () => $S(e),
        enabled: !!e,
        staleTime: 0,
        gcTime: 6e4
    })
}

function gC(e) {
    return u({
        queryKey: [...pC, `candidates`, e],
        queryFn: () => eC(e),
        placeholderData: c,
        staleTime: 15e3
    })
}

function _C(e = 1) {
    return u({
        queryKey: [...pC, `review`, e],
        queryFn: () => iC(e),
        placeholderData: c,
        staleTime: 15e3
    })
}

function vC() {
    return u({
        queryKey: [...pC, `templates`],
        queryFn: oC,
        staleTime: 6e4
    })
}

function yC() {
    let e = l();
    return () => e.invalidateQueries({
        queryKey: pC
    })
}
var bC = e => (e instanceof p || e instanceof dC) && e.status === 409;

function xC() {
    return d({
        mutationFn: e => tC(e),
        onSuccess: yC()
    })
}

function SC() {
    return d({
        mutationFn: e => nC(e),
        onSuccess: yC()
    })
}

function CC() {
    return d({
        mutationFn: e => rC(e.uu, e.reason),
        onSuccess: yC()
    })
}

function wC() {
    let e = yC();
    return d({
        mutationFn: e => aC(e.uu, e.stepKey, e.body),
        onSuccess: e,
        onError: t => {
            bC(t) && e()
        }
    })
}

function TC() {
    let e = yC();
    return d({
        mutationFn: e => fC(e.uu, e.stepKey, e.submittedAt),
        onSuccess: e,
        onError: t => {
            bC(t) && e()
        }
    })
}

function EC() {
    return d({
        mutationFn: e => e.uu ? cC(e.uu, e.body) : sC(e.body),
        onSuccess: yC()
    })
}

function DC() {
    return d({
        mutationFn: e => lC(e),
        onSuccess: yC()
    })
}
var OC = [`selfie`, `pan`, `bank`],
    kC = [`aadhaar`, `consent`, `personal`, `address`, `family`, `education`, `uan`, `documents`, `policies`],
    AC = [...OC, ...kC],
    jC = e => AC.indexOf(e),
    MC = {
        selfie: `Selfie with live check`,
        pan: `PAN card`,
        bank: `Bank account`,
        aadhaar: `Aadhaar`,
        consent: `Consent`,
        personal: `Personal details`,
        address: `Address`,
        family: `Family and nominee`,
        education: `Education and work`,
        uan: `UAN, PF and ESIC`,
        documents: `Documents`,
        policies: `Policies`
    },
    NC = {
        aadhaar: `Twelve digits typed, masked copy uploaded, only the last four stored`,
        consent: `What KredFlow stores and why, with a tick to agree`,
        personal: `Gender, marital status, blood group, personal email`,
        address: `Current and permanent address`,
        family: `Family members and a PF or gratuity nominee`,
        education: `Qualifications and past employers, with letters`,
        uan: `UAN, and whether PF applies`,
        documents: `Address proof and any other document you ask for`,
        policies: `Read and accept your company policies`
    },
    PC = e => MC[e] ?? e,
    FC = {
        invited: `Invited`,
        in_progress: `In progress`,
        submitted: `Submitted`,
        in_review: `In review`,
        completed: `Completed`,
        cancelled: `Cancelled`,
        overdue: `Overdue`
    },
    IC = {
        locked: `Locked`,
        todo: `To do`,
        in_progress: `In progress`,
        submitted: `Waiting for HR`,
        needs_fix: `Needs a fix`,
        approved: `Approved`,
        skipped: `Skipped`
    },
    LC = {
        new_hire: `New hire`,
        migration: `Complete your record`
    },
    RC = {
        ALREADY_ACTIVE_JOURNEY: `Already has an onboarding in progress`,
        NOT_FOUND: `Employee not found`
    },
    zC = e => e.split(/\s+/).filter(Boolean).slice(0, 2).map(e => e[0] ?.toUpperCase()).join(``) || `?`,
    BC = [`Jan`, `Feb`, `Mar`, `Apr`, `May`, `Jun`, `Jul`, `Aug`, `Sep`, `Oct`, `Nov`, `Dec`];

function VC(e) {
    if (!e) return ``;
    let t = /^\d{4}-\d{2}-\d{2}$/.test(e) ? new Date(`${e}T00:00:00`) : new Date(e);
    return Number.isNaN(t.getTime()) ? `` : `${t.getDate()} ${BC[t.getMonth()]} ${t.getFullYear()}`
}

function HC(e, t = Date.now()) {
    if (!e) return ``;
    let n = new Date(e).getTime();
    if (Number.isNaN(n)) return ``;
    let r = Math.max(0, Math.round((t - n) / 6e4));
    if (r < 1) return `Just now`;
    if (r < 60) return `${r} min ago`;
    let i = Math.round(r / 60);
    if (i < 24) return `${i} ${i===1?`hour`:`hours`} ago`;
    let a = Math.round(i / 24);
    return a <= 14 ? `${a} ${a===1?`day`:`days`} ago` : VC(e)
}

function UC(e) {
    return e == null ? `md` : e >= 85 ? `hi` : e >= 60 ? `md` : `lo`
}

function WC(e) {
    for (let t = e.length - 1; t >= 0; --t)
        if (e[t].source !== `hr`) return e[t];
    return e[e.length - 1]
}

function GC(e) {
    try {
        return /\.(png|jpe?g|webp|gif)$/i.test(new URL(e, `http://x`).pathname)
    } catch {
        return !1
    }
}
var KC = e => e instanceof Error && e.message ? e.message : `Something went wrong. Please try again.`;

function qC({
    person: e,
    large: t
}) {
    return (0, J.jsx)(`span`, {
        className: `jn-av${t?` lg`:``}`,
        "aria-hidden": `true`,
        children: e.photo ? (0, J.jsx)(`img`, {
            src: e.photo,
            alt: ``
        }) : zC(e.name)
    })
}
var JC = {
    invited: ``,
    in_progress: `accent`,
    submitted: `warn`,
    in_review: `warn`,
    completed: `ok`,
    cancelled: ``,
    overdue: `bad`
};

function YC({
    status: e
}) {
    return (0, J.jsx)(`span`, {
        className: `jn-st ${JC[e]??``}`,
        children: FC[e] ?? e
    })
}
var XC = {
    passed: `ok`,
    review: `warn`,
    failed: `bad`,
    error: `bad`,
    pending: ``
};

function ZC(e) {
    return e.check_type === `selfie` ? e.reasons.some(e => e.code === `LOW_QUALITY`) ? `Low photo quality` : `Photo quality OK` : `${Math.round(e.score??0)}% match`
}

function QC({
    check: e
}) {
    let t = e.source === `hr`,
        n = e.label || (t ? `Sent back by HR` : `HR will confirm`),
        r = e.reasons.filter(e => e.code !== `HR_REVIEW_REQUIRED`);
    return (0, J.jsxs)(`div`, {
        className: `jn-check`,
        children: [(0, J.jsxs)(`div`, {
            className: `jn-check-top`,
            children: [(0, J.jsx)(`span`, {
                className: `jn-st ${XC[e.status]??``}`,
                children: n
            }), e.score != null && !t && (0, J.jsx)(`span`, {
                className: `jn-score ${UC(e.score)}`,
                children: ZC(e)
            }), e.decided_by && (0, J.jsxs)(`span`, {
                className: `jn-muted`,
                children: [e.decided_by.name, e.decided_at ? `, ${HC(e.decided_at)}` : ``]
            })]
        }), r.length > 0 && (0, J.jsx)(`ul`, {
            className: `jn-reasons`,
            children: r.map(t => (0, J.jsx)(`li`, {
                className: e.status === `failed` ? `bad` : void 0,
                children: t.message
            }, t.code))
        })]
    })
}

function $C({
    checks: e
}) {
    let [t, n] = (0, q.useState)(!1), r = e.slice(0, -1), i = e[e.length - 1];
    return i ? (0, J.jsxs)(J.Fragment, {
        children: [r.length > 0 && (0, J.jsx)(`button`, {
            type: `button`,
            className: `jn-link earlier`,
            "aria-expanded": t,
            onClick: () => n(e => !e),
            children: t ? `Hide earlier attempts` : `Show ${r.length} earlier ${r.length===1?`attempt`:`attempts`}`
        }), t && r.map(e => (0, J.jsx)(QC, {
            check: e
        }, e.uu)), (0, J.jsx)(QC, {
            check: i
        })]
    }) : null
}
var ew = {
        pan_number: `PAN`,
        pan_last4: `PAN ending`,
        name_on_pan: `Name on PAN`,
        name: `Name`,
        dob: `Date of birth`,
        date_of_birth: `Date of birth`,
        account_number: `Account`,
        account_last4: `Account ending`,
        ifsc: `IFSC`,
        holder_name: `Name on account`,
        last4: `Ending`,
        aadhaar_last4: `Aadhaar ending`,
        uan: `UAN`,
        uan_last4: `UAN ending`,
        current: `Lives at`,
        permanent: `Permanent address`,
        alternate_mobile: `Other mobile`
    },
    tw = new Set([`masked`, `permanent_same`]),
    nw = e => {
        if (ew[e]) return ew[e];
        let t = e.replace(/_/g, ` `);
        return t.charAt(0).toUpperCase() + t.slice(1)
    },
    rw = [`line1`, `line2`, `city`, `state`, `pincode`];

function iw(e) {
    if (e == null || e === ``) return null;
    if (typeof e == `boolean`) return e ? `Yes` : `No`;
    if (typeof e == `string` && /^\d{4}-\d{2}-\d{2}$/.test(e)) return VC(e);
    if (typeof e == `object` && !Array.isArray(e) && `line1` in e) {
        let t = e;
        return rw.map(e => t[e]).filter(e => typeof e == `string` && e !== ``).join(`, `) || null
    }
    return typeof e == `object` ? null : String(e)
}

function aw(e) {
    let t = [];
    for (let [n, r] of Object.entries(e)) {
        if (tw.has(n)) continue;
        let i = n === `permanent` && r == null && e.permanent_same === !0 ? `Same as where they live` : iw(r);
        i !== null && t.push([n, i])
    }
    return t
}

function ow(e, t) {
    return aw(e).length > 0 || !t ? e : t.extracted
}

function sw({
    data: e
}) {
    let t = aw(e);
    return t.length === 0 ? null : (0, J.jsx)(`div`, {
        className: `jn-chips`,
        children: t.map(([e, t]) => (0, J.jsxs)(`span`, {
            className: `jn-chip`,
            children: [(0, J.jsx)(`span`, {
                children: nw(e)
            }), (0, J.jsx)(`b`, {
                children: t
            })]
        }, e))
    })
}

function cw({
    url: e
}) {
    return e ? (0, J.jsxs)(`div`, {
        className: `jn-doc`,
        children: [GC(e) && (0, J.jsx)(`img`, {
            src: e,
            alt: `Uploaded document`
        }), (0, J.jsx)(`a`, {
            className: `jn-link`,
            href: e,
            target: `_blank`,
            rel: `noopener noreferrer`,
            children: `Open document`
        })]
    }) : null
}

function lw({
    checked: e,
    onChange: t,
    label: n,
    disabled: r
}) {
    return (0, J.jsx)(k, {
        checked: e,
        onChange: t,
        label: n,
        disabled: r,
        className: `jn-sw`
    })
}

function uw() {
    return (0, J.jsx)(`svg`, {
        viewBox: `0 0 24 24`,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `2.6`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
        "aria-hidden": `true`,
        children: (0, J.jsx)(`path`, {
            d: `M5 12.5l4.5 4.5L19 7.5`
        })
    })
}
var dw = new Set([`submitted`, `needs_fix`]),
    fw = new Set([`completed`, `cancelled`]),
    pw = 1440 * 60 * 1e3;

function mw({
    step: e,
    index: t
}) {
    return e.status === `approved` ? (0, J.jsx)(`span`, {
        className: `jn-mark ok`,
        children: (0, J.jsx)(uw, {})
    }) : e.status === `submitted` ? (0, J.jsx)(`span`, {
        className: `jn-mark wait`,
        children: t
    }) : e.status === `needs_fix` ? (0, J.jsx)(`span`, {
        className: `jn-mark bad`,
        children: t
    }) : (0, J.jsx)(`span`, {
        className: `jn-mark`,
        children: t
    })
}

function hw({
    step: e,
    index: t,
    open: n,
    onToggle: r
}) {
    let i = WC(e.checks),
        a = ow(e.data, i),
        o = [...e.checks].reverse().find(e => e.file_url) ?.file_url,
        s = e.checks.length > 0 || Object.keys(e.data).length > 0 || !!e.review_note,
        c = [IC[e.status] ?? e.status, e.due_date ? `due ${VC(e.due_date)}` : ``].filter(Boolean).join(` · `);
    return (0, J.jsxs)(`div`, {
        className: `jn-step${e.status===`needs_fix`?` fix`:``}`,
        children: [(0, J.jsxs)(`button`, {
            type: `button`,
            className: `jn-step-row`,
            "aria-expanded": s ? n : void 0,
            disabled: !s,
            onClick: r,
            children: [(0, J.jsx)(mw, {
                step: e,
                index: t
            }), (0, J.jsxs)(`span`, {
                className: `jn-step-tx`,
                children: [(0, J.jsx)(`div`, {
                    className: `jn-step-n`,
                    children: PC(e.key)
                }), (0, J.jsx)(`div`, {
                    className: `jn-step-s`,
                    children: c
                })]
            })]
        }), n && s && (0, J.jsxs)(`div`, {
            className: `jn-step-more`,
            children: [e.review_note && (0, J.jsx)(`div`, {
                className: `jn-note`,
                children: e.review_note
            }), (0, J.jsx)($C, {
                checks: e.checks
            }), (0, J.jsx)(sw, {
                data: a
            }), (0, J.jsx)(cw, {
                url: o
            })]
        })]
    })
}

function gw({
    uu: e,
    onClose: t,
    onGoReview: n
}) {
    let {
        toast: r
    } = w(), {
        data: i,
        isLoading: a,
        isError: o
    } = hC(e), s = SC(), c = CC(), [l, u] = (0, q.useState)(new Set), [d, f] = (0, q.useState)(!1), [p, m] = (0, q.useState)(``);
    (0, q.useEffect)(() => {
        u(new Set(i ?.steps.filter(e => dw.has(e.status)).map(e => e.key)))
    }, [i ?.uu]);
    let h = e => u(t => {
            let n = new Set(t);
            return n.has(e) ? n.delete(e) : n.add(e), n
        }),
        g = !!i ?.last_reminded_at && Date.now() - Date.parse(i.last_reminded_at) < pw;
    return (0, J.jsxs)(J.Fragment, {
        children: [(0, J.jsx)(L, {
            open: !!e,
            onOpenChange: e => {
                e || t()
            },
            children: (0, J.jsxs)(P, {
                children: [(0, J.jsx)(F, {
                    className: `jn jn-overlay`
                }), (0, J.jsxs)(I, {
                    className: `jn jn-drawer`,
                    "aria-describedby": void 0,
                    children: [(0, J.jsxs)(`div`, {
                        className: `jn-d-head`,
                        children: [i && (0, J.jsx)(qC, {
                            person: i.employee,
                            large: !0
                        }), (0, J.jsxs)(`div`, {
                            className: `jn-d-head-tx`,
                            children: [(0, J.jsx)(R, {
                                className: `jn-d-name`,
                                children: i ?.employee.name ?? `Joiner`
                            }), i && (0, J.jsxs)(J.Fragment, {
                                children: [(0, J.jsx)(`div`, {
                                    className: `jn-who-s`,
                                    children: [i.employee.emp_code, i.employee.designation, i.employee.department].filter(Boolean).join(` · `)
                                }), (0, J.jsxs)(`div`, {
                                    className: `jn-d-meta`,
                                    children: [(0, J.jsx)(YC, {
                                        status: i.status
                                    }), (0, J.jsx)(`span`, {
                                        className: `jn-muted`,
                                        children: LC[i.mode] ?? i.mode
                                    }), i.joining_date && (0, J.jsxs)(`span`, {
                                        className: `jn-muted`,
                                        children: [`Joining `, VC(i.joining_date)]
                                    })]
                                })]
                            })]
                        }), (0, J.jsx)(z, {
                            className: `jn-x`,
                            "aria-label": `Close`,
                            children: `×`
                        })]
                    }), (0, J.jsxs)(`div`, {
                        className: `jn-d-body`,
                        children: [a && (0, J.jsx)(`div`, {
                            className: `jn-empty`,
                            children: `Loading`
                        }), o && (0, J.jsx)(`div`, {
                            className: `jn-empty`,
                            children: (0, J.jsx)(`b`, {
                                children: `Could not load this joiner`
                            })
                        }), i && (0, J.jsxs)(J.Fragment, {
                            children: [(0, J.jsxs)(`section`, {
                                children: [(0, J.jsx)(`h3`, {
                                    className: `jn-h`,
                                    children: `Steps`
                                }), (0, J.jsx)(`div`, {
                                    className: `jn-steps`,
                                    children: i.steps.map((e, t) => (0, J.jsx)(hw, {
                                        step: e,
                                        index: t + 1,
                                        open: l.has(e.key),
                                        onToggle: () => h(e.key)
                                    }, e.key))
                                })]
                            }), i.events.length > 0 && (0, J.jsxs)(`section`, {
                                children: [(0, J.jsx)(`h3`, {
                                    className: `jn-h`,
                                    children: `Activity`
                                }), (0, J.jsx)(`ol`, {
                                    className: `jn-tl`,
                                    children: i.events.map((e, t) => (0, J.jsxs)(`li`, {
                                        children: [e.text, (0, J.jsx)(`time`, {
                                            dateTime: e.at,
                                            children: HC(e.at)
                                        })]
                                    }, `${e.at}-${t}`))
                                })]
                            })]
                        })]
                    }), i && !fw.has(i.status) && (0, J.jsxs)(`div`, {
                        className: `jn-d-foot`,
                        children: [i.needs_review > 0 && (0, J.jsxs)(`button`, {
                            type: `button`,
                            className: `btn bp bsm`,
                            onClick: n,
                            children: [`Review `, i.needs_review]
                        }), (0, J.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bsm`,
                            onClick: () => s.mutate(e, {
                                onSuccess: () => r({
                                    variant: `success`,
                                    title: `Reminder sent to ${i?.employee.name??`the joiner`}`
                                }),
                                onError: e => r({
                                    variant: `error`,
                                    title: `Could not send the reminder`,
                                    description: KC(e)
                                })
                            }),
                            disabled: s.isPending || g,
                            title: g ? `One reminder a day. You can send another tomorrow.` : void 0,
                            children: g ? `Reminded today` : `Remind`
                        }), (0, J.jsx)(`span`, {
                            style: {
                                flex: 1
                            }
                        }), (0, J.jsx)(`button`, {
                            type: `button`,
                            className: `jn-link bad`,
                            onClick: () => f(!0),
                            children: `Cancel onboarding`
                        })]
                    })]
                })]
            })
        }), (0, J.jsx)(B, {
            open: d,
            onOpenChange: e => {
                f(e), e || m(``)
            },
            title: `Cancel this onboarding`,
            subtitle: i ? `${i.employee.name} will no longer be able to continue.` : void 0,
            className: `jn`,
            footer: (0, J.jsxs)(J.Fragment, {
                children: [(0, J.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    onClick: () => f(!1),
                    children: `Keep it`
                }), (0, J.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp bsm`,
                    onClick: () => c.mutate({
                        uu: e,
                        reason: p.trim()
                    }, {
                        onSuccess: () => {
                            r({
                                variant: `success`,
                                title: `Onboarding cancelled`
                            }), f(!1), m(``)
                        },
                        onError: e => r({
                            variant: `error`,
                            title: `Could not cancel`,
                            description: KC(e)
                        })
                    }),
                    disabled: !p.trim() || c.isPending,
                    children: `Cancel onboarding`
                })]
            }),
            children: (0, J.jsx)(`div`, {
                className: `jn jn-form`,
                children: (0, J.jsxs)(`div`, {
                    className: `jn-fld`,
                    children: [(0, J.jsx)(`label`, {
                        htmlFor: `jn-cancel-reason`,
                        children: `Reason`
                    }), (0, J.jsx)(`textarea`, {
                        id: `jn-cancel-reason`,
                        className: `jn-ta`,
                        value: p,
                        onChange: e => m(e.target.value),
                        placeholder: `Why is this being cancelled?`
                    })]
                })
            })
        })]
    })
}
var _w = 25,
    vw = [{
        key: `all`,
        label: `All`
    }, {
        key: `invited`,
        label: FC.invited
    }, {
        key: `in_progress`,
        label: FC.in_progress
    }, {
        key: `submitted`,
        label: FC.submitted
    }, {
        key: `in_review`,
        label: FC.in_review,
        tone: `warn`
    }, {
        key: `completed`,
        label: FC.completed
    }, {
        key: `overdue`,
        label: FC.overdue,
        tone: `warn`
    }, {
        key: `cancelled`,
        label: FC.cancelled
    }];

function yw(e, t) {
    return e ? t === `all` ? e.invited + e.in_progress + e.submitted + e.in_review + e.completed + e.cancelled : e[t] ?? 0 : null
}

function bw(e, t) {
    let [n, r] = (0, q.useState)(e);
    return (0, q.useEffect)(() => {
        let n = setTimeout(() => r(e), t);
        return () => clearTimeout(n)
    }, [e, t]), n
}

function xw({
    onGoReview: e,
    onStart: t
}) {
    let [n, r] = (0, q.useState)(`all`), [i, a] = (0, q.useState)(() => ae(_w)), [o, s] = (0, q.useState)(null), c = bw(i.search.trim(), 250), {
        data: l,
        isLoading: u,
        isError: d,
        refetch: f
    } = mC({
        status: n === `all` ? void 0 : n,
        q: c || void 0,
        page: i.page + 1,
        page_size: i.pageSize
    }), p = e => {
        r(t => t === e ? `all` : e), a(e => ({ ...e,
            page: 0
        }))
    }, m = (0, q.useMemo)(() => [{
        key: `name`,
        label: `Joiner`,
        width: 280,
        pin: `left`,
        render: e => (0, J.jsxs)(`div`, {
            className: `jn-who`,
            children: [(0, J.jsx)(qC, {
                person: e.employee
            }), (0, J.jsxs)(`div`, {
                className: `jn-who-tx`,
                children: [(0, J.jsx)(`div`, {
                    className: `jn-who-n`,
                    children: e.employee.name
                }), (0, J.jsx)(`div`, {
                    className: `jn-who-s`,
                    children: [e.employee.emp_code, e.employee.designation].filter(Boolean).join(` · `) || LC[e.mode] || ``
                })]
            })]
        })
    }, {
        key: `status`,
        label: `Status`,
        width: 130,
        render: e => (0, J.jsx)(YC, {
            status: e.status
        })
    }, {
        key: `progress`,
        label: `Progress`,
        width: 170,
        render: e => {
            let {
                done: t,
                total: n
            } = e.progress;
            return (0, J.jsxs)(`div`, {
                className: `jn-prog`,
                children: [(0, J.jsx)(`span`, {
                    className: `jn-bar`,
                    children: (0, J.jsx)(`i`, {
                        style: {
                            width: `${n?Math.round(t/n*100):0}%`
                        }
                    })
                }), (0, J.jsxs)(`span`, {
                    className: `jn-prog-n`,
                    children: [t, `/`, n]
                })]
            })
        }
    }, {
        key: `review`,
        label: `Needs review`,
        width: 240,
        render: e => (0, J.jsxs)(`div`, {
            className: `jn-chips`,
            children: [e.needs_review > 0 ? (0, J.jsxs)(`span`, {
                className: `jn-st warn`,
                children: [e.needs_review, ` to review`]
            }) : null, e.needs_fix > 0 ? (0, J.jsxs)(`span`, {
                className: `jn-st bad`,
                children: [e.needs_fix, ` sent back`]
            }) : null]
        })
    }, {
        key: `joining`,
        label: `Joining`,
        width: 120,
        render: e => (0, J.jsx)(`span`, {
            className: `jn-muted`,
            children: VC(e.joining_date)
        })
    }, {
        key: `activity`,
        label: `Last activity`,
        width: 130,
        render: e => (0, J.jsx)(`span`, {
            className: `jn-muted`,
            children: HC(e.last_activity_at)
        })
    }], []);
    return (0, J.jsxs)(J.Fragment, {
        children: [(0, J.jsx)(`div`, {
            className: `jn-tiles`,
            role: `group`,
            "aria-label": `Filter by status`,
            children: vw.map(e => {
                let t = yw(l ?.counts, e.key),
                    r = n === e.key;
                return (0, J.jsxs)(`button`, {
                    type: `button`,
                    className: `jn-tile${r?` on`:``}${e.tone?` warn`:``}`,
                    "aria-pressed": r,
                    "aria-label": t == null ? e.label : `${t} ${e.label}`,
                    onClick: () => p(e.key),
                    children: [(0, J.jsx)(`span`, {
                        className: `jn-tile-n`,
                        children: t ?? `-`
                    }), (0, J.jsx)(`span`, {
                        className: `jn-tile-l`,
                        children: e.label
                    })]
                }, e.key)
            })
        }), d ? (0, J.jsxs)(`div`, {
            className: `jn-empty`,
            children: [(0, J.jsx)(`b`, {
                children: `Could not load joiners`
            }), (0, J.jsx)(`button`, {
                type: `button`,
                className: `jn-link`,
                onClick: () => f(),
                children: `Try again`
            })]
        }) : (0, J.jsx)(be, {
            dataMode: `server`,
            state: i,
            onStateChange: e => a(e.search === i.search ? e : { ...e,
                page: 0
            }),
            rowCount: l ?.count ?? 0,
            columns: m,
            data: l ?.results ?? [],
            rowKey: e => e.uu,
            loading: u,
            searchable: !0,
            searchPlaceholder: `Search by name or code`,
            onRowClick: e => s(e.uu),
            emptyState: (0, J.jsxs)(`div`, {
                className: `jn-empty`,
                children: [(0, J.jsx)(`b`, {
                    children: n === `all` && !c ? `No onboardings yet` : `No joiners match`
                }), n === `all` && !c ? (0, J.jsx)(`button`, {
                    type: `button`,
                    className: `jn-link`,
                    onClick: t,
                    children: `Start onboarding`
                }) : `Try a different status or search.`]
            })
        }), (0, J.jsx)(gw, {
            uu: o,
            onClose: () => s(null),
            onGoReview: () => {
                s(null), e()
            }
        })]
    })
}

function Sw({
    item: e,
    pending: t,
    onClose: n,
    onSubmit: r
}) {
    let [i, a] = (0, q.useState)(``), [o, s] = (0, q.useState)(!1), c = (0, q.useMemo)(() => [...new Set((e ?.checks ?? []).filter(e => e.source !== `hr`).flatMap(e => e.reasons.map(e => e.message)))], [e]);
    (0, q.useEffect)(() => {
        e && (a(``), s(!1))
    }, [e ?.journey_uu, e ?.step_key]);
    let l = !i.trim();
    return (0, J.jsx)(B, {
        open: !!e,
        onOpenChange: e => {
            e || n()
        },
        title: `Ask to fix`,
        subtitle: e ? `${e.employee.name} will see this on their ${PC(e.step_key)} step.` : void 0,
        className: `jn`,
        footer: (0, J.jsxs)(J.Fragment, {
            children: [(0, J.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: n,
                children: `Cancel`
            }), (0, J.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                onClick: () => {
                    s(!0), !l && r({
                        reason: i.trim()
                    })
                },
                disabled: t,
                children: `Ask to fix`
            })]
        }),
        children: (0, J.jsx)(`div`, {
            className: `jn jn-form`,
            children: (0, J.jsxs)(`div`, {
                className: `jn-fld`,
                children: [(0, J.jsx)(`label`, {
                    htmlFor: `jn-fix-reason`,
                    children: `What needs to change`
                }), (0, J.jsx)(`textarea`, {
                    id: `jn-fix-reason`,
                    className: `jn-ta`,
                    value: i,
                    onChange: e => a(e.target.value),
                    "aria-invalid": o && l,
                    placeholder: `Say what to correct, in a line or two.`
                }), o && l && (0, J.jsx)(`span`, {
                    className: `jn-err`,
                    role: `alert`,
                    children: `A reason is required.`
                }), c.length > 0 && (0, J.jsx)(`div`, {
                    className: `jn-chips`,
                    children: c.map(e => (0, J.jsx)(`button`, {
                        type: `button`,
                        className: `jn-chip`,
                        onClick: () => a(e),
                        children: e
                    }, e))
                })]
            })
        })
    })
}

function Cw({
    open: e,
    onOpenChange: t,
    priceLine: n,
    via: r
}) {
    return (0, J.jsx)(B, {
        open: e,
        onOpenChange: t,
        title: `Confirming with ${r} is on Elite`,
        subtitle: `KredFlow checks the number with the source and marks it confirmed.`,
        className: `jn`,
        footer: (0, J.jsxs)(J.Fragment, {
            children: [(0, J.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: () => t(!1),
                children: `Not now`
            }), (0, J.jsx)(`a`, {
                className: `btn bp bsm`,
                href: `/subscription/plans`,
                children: `See the Elite plan`
            })]
        }),
        children: (0, J.jsxs)(`div`, {
            className: `jn jn-elite-sheet`,
            children: [(0, J.jsx)(`div`, {
                className: `jn-elite-price`,
                children: n
            }), (0, J.jsx)(`div`, {
                children: `Until then you can read the document yourself and approve it, or ask the employee to fix it.`
            })]
        })
    })
}
var ww = {
    pan: `ITD`,
    bank: `bank`
};

function Tw() {
    let {
        toast: e
    } = w(), [t, n] = (0, q.useState)(1), {
        data: r,
        isLoading: i,
        isError: a,
        refetch: o
    } = _C(t), s = wC(), c = TC(), [l, u] = (0, q.useState)(null), [d, f] = (0, q.useState)(null), p = s.isPending || c.isPending, m = r ?.count ?? 0, h = Math.max(1, Math.ceil(m / 25));
    (0, q.useEffect)(() => {
        r && t > h && n(h)
    }, [r, t, h]);
    let g = t => s.mutate({
            uu: t.journey_uu,
            stepKey: t.step_key,
            body: {
                decision: `approve`,
                submitted_at: t.submitted_at ?? null
            }
        }, {
            onSuccess: () => e({
                variant: `success`,
                title: `${PC(t.step_key)} approved for ${t.employee.name}`
            }),
            onError: t => e({
                variant: `error`,
                title: `Could not approve`,
                description: KC(t)
            })
        }),
        _ = t => {
            if (!l) return;
            let n = l;
            s.mutate({
                uu: n.journey_uu,
                stepKey: n.step_key,
                body: {
                    decision: `fix`,
                    reason: t.reason
                }
            }, {
                onSuccess: () => {
                    u(null), e({
                        variant: `success`,
                        title: `Asked ${n.employee.name} to fix ${PC(n.step_key)}`
                    })
                },
                onError: t => e({
                    variant: `error`,
                    title: `Could not send the request`,
                    description: KC(t)
                })
            })
        },
        v = t => {
            let n = t.step_key;
            c.mutate({
                uu: t.journey_uu,
                stepKey: n,
                submittedAt: t.submitted_at ?? null
            }, {
                onSuccess: () => e({
                    variant: `success`,
                    title: `${PC(n)} confirmed with ${ww[n]}`
                }),
                onError: t => {
                    if (t instanceof dC && t.status === 402) {
                        let e = t.details.price_line;
                        f({
                            priceLine: typeof e == `string` && e ? e : t.message,
                            via: ww[n]
                        })
                    } else t instanceof dC && t.code === `PROVIDER_NOT_CONFIGURED` ? e({
                        variant: `warning`,
                        title: `Not set up yet`,
                        description: `Confirming with ${ww[n]} is not available for your company yet. You can still approve by hand.`
                    }) : e({
                        variant: `error`,
                        title: `Could not confirm`,
                        description: KC(t)
                    })
                }
            })
        };
    if (i) return (0, J.jsx)(`div`, {
        className: `jn-empty`,
        children: `Loading`
    });
    if (a) return (0, J.jsxs)(`div`, {
        className: `jn-empty`,
        children: [(0, J.jsx)(`b`, {
            children: `Could not load the review queue`
        }), (0, J.jsx)(`button`, {
            type: `button`,
            className: `jn-link`,
            onClick: () => o(),
            children: `Try again`
        })]
    });
    let y = r ?.results ?? [];
    return y.length === 0 ? (0, J.jsxs)(`div`, {
        className: `jn-empty`,
        children: [(0, J.jsx)(`b`, {
            children: `Nothing waiting on you`
        }), `Steps that need a person to look will show up here.`]
    }) : (0, J.jsxs)(J.Fragment, {
        children: [(0, J.jsx)(`div`, {
            className: `jn-rv`,
            children: y.map(e => {
                let t = WC(e.checks),
                    n = [...e.checks].reverse().find(e => e.file_url) ?.file_url,
                    r = ww[e.step_key];
                return (0, J.jsxs)(`article`, {
                    className: `jn-card`,
                    "aria-label": `${e.employee.name}, ${PC(e.step_key)}`,
                    children: [(0, J.jsx)(`div`, {
                        className: `jn-card-top`,
                        children: (0, J.jsxs)(`div`, {
                            className: `jn-who`,
                            children: [(0, J.jsx)(qC, {
                                person: e.employee,
                                large: !0
                            }), (0, J.jsxs)(`div`, {
                                className: `jn-who-tx`,
                                children: [(0, J.jsx)(`div`, {
                                    className: `jn-who-n`,
                                    children: e.employee.name
                                }), (0, J.jsxs)(`div`, {
                                    className: `jn-who-s`,
                                    children: [PC(e.step_key), e.submitted_at ? ` · sent ${HC(e.submitted_at)}` : ``]
                                })]
                            })]
                        })
                    }), (0, J.jsx)($C, {
                        checks: e.checks
                    }), (0, J.jsx)(sw, {
                        data: ow(e.data, t)
                    }), (0, J.jsx)(cw, {
                        url: n
                    }), (0, J.jsxs)(`div`, {
                        className: `jn-card-actions`,
                        children: [(0, J.jsx)(`button`, {
                            type: `button`,
                            className: `btn bp bsm`,
                            disabled: p,
                            onClick: () => g(e),
                            children: `Approve`
                        }), (0, J.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bsm`,
                            disabled: p,
                            onClick: () => u(e),
                            children: `Ask to fix`
                        }), r && (0, J.jsxs)(J.Fragment, {
                            children: [(0, J.jsx)(`span`, {
                                className: `grow`
                            }), (0, J.jsxs)(`button`, {
                                type: `button`,
                                className: `btn bs bsm`,
                                disabled: p,
                                onClick: () => v(e),
                                children: [`Confirm with `, r]
                            })]
                        })]
                    })]
                }, `${e.journey_uu}-${e.step_key}`)
            })
        }), m > 25 && (0, J.jsx)(D, {
            className: `jn-rv-pager`,
            count: m,
            page: t,
            pageSize: 25,
            onPageChange: n
        }), (0, J.jsx)(Sw, {
            item: l,
            pending: s.isPending,
            onClose: () => u(null),
            onSubmit: _
        }), (0, J.jsx)(Cw, {
            open: !!d,
            onOpenChange: e => {
                e || f(null)
            },
            priceLine: d ?.priceLine ?? ``,
            via: d ?.via ?? ``
        })]
    })
}
var Ew = e => `${e.first_name} ${e.last_name}`.trim();

function Dw({
    selected: e,
    onToggle: t
}) {
    let [n, r] = (0, q.useState)(``), [i, a] = (0, q.useState)(``);
    (0, q.useEffect)(() => {
        let e = setTimeout(() => a(n.trim()), n ? 250 : 0);
        return () => clearTimeout(e)
    }, [n]);
    let o = gC(i),
        s = o.data ?? [],
        c = o.isError;
    return (0, J.jsxs)(`div`, {
        className: `jn-pick`,
        children: [(0, J.jsx)(`input`, {
            className: `jn-in`,
            type: `search`,
            placeholder: `Search by name or employee code`,
            "aria-label": `Search employees`,
            value: n,
            onChange: e => r(e.target.value)
        }), e.size > 0 && (0, J.jsx)(`div`, {
            className: `jn-chips`,
            "aria-label": `Selected employees`,
            children: [...e.values()].map(e => (0, J.jsxs)(`span`, {
                className: `jn-chip`,
                children: [(0, J.jsx)(`b`, {
                    children: Ew(e)
                }), (0, J.jsx)(`button`, {
                    type: `button`,
                    className: `jn-link`,
                    "aria-label": `Remove ${Ew(e)}`,
                    onClick: () => t(e),
                    children: `×`
                })]
            }, e.id))
        }), (0, J.jsxs)(`div`, {
            className: `jn-pick-list`,
            role: `group`,
            "aria-label": `Employees`,
            children: [c && (0, J.jsx)(`div`, {
                className: `jn-empty`,
                children: `Could not search employees.`
            }), !c && s.length === 0 && !o.isPending && (0, J.jsx)(`div`, {
                className: `jn-empty`,
                children: `No employees found.`
            }), s.map(n => (0, J.jsxs)(`label`, {
                className: `jn-pick-row`,
                children: [(0, J.jsx)(`input`, {
                    type: `checkbox`,
                    checked: e.has(n.id),
                    onChange: () => t(n)
                }), (0, J.jsx)(`span`, {
                    className: `jn-av`,
                    "aria-hidden": `true`,
                    children: zC(Ew(n))
                }), (0, J.jsx)(`span`, {
                    children: Ew(n)
                }), (0, J.jsx)(`span`, {
                    className: `code`,
                    children: n.employee_number
                })]
            }, n.id))]
        })]
    })
}

function Ow({
    open: e,
    onOpenChange: t
}) {
    let {
        toast: n
    } = w(), r = vC(), i = xC(), [a, o] = (0, q.useState)(new Map), [s, c] = (0, q.useState)(`new_hire`), [l, u] = (0, q.useState)(``), [d, f] = (0, q.useState)(!0), [p, m] = (0, q.useState)(null);
    (0, q.useEffect)(() => {
        e && (o(new Map), c(`new_hire`), u(``), f(!0), m(null), i.reset())
    }, [e]);
    let h = (0, q.useMemo)(() => (r.data ?? []).filter(e => e.is_active && e.mode === s), [r.data, s]),
        g = e => o(t => {
            let n = new Map(t);
            return n.has(e.id) ? n.delete(e.id) : n.set(e.id, e), n
        }),
        _ = () => i.mutate({
            employee_ids: [...a.keys()],
            template_uu: l || void 0,
            mode: s,
            send_invite: d
        }, {
            onSuccess: e => m(e),
            onError: e => n({
                variant: `error`,
                title: `Could not start onboarding`,
                description: KC(e)
            })
        }),
        v = e => {
            let t = a.get(e);
            return t ? Ew(t) : `Employee ${e}`
        },
        y = a.size;
    return (0, J.jsx)(B, {
        open: e,
        onOpenChange: t,
        title: `Start onboarding`,
        subtitle: p ? void 0 : `Pick who to invite. They get a link to finish their details.`,
        className: `jn`,
        footer: p ? (0, J.jsx)(`button`, {
            type: `button`,
            className: `btn bp bsm`,
            onClick: () => t(!1),
            children: `Close`
        }) : (0, J.jsxs)(J.Fragment, {
            children: [(0, J.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: () => t(!1),
                children: `Cancel`
            }), (0, J.jsxs)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                disabled: y === 0 || i.isPending,
                onClick: _,
                children: [d ? `Send invite` : `Start`, y > 0 ? ` to ${y}` : ``]
            })]
        }),
        children: p ? (0, J.jsxs)(`div`, {
            className: `jn jn-res`,
            children: [p.created.length > 0 && (0, J.jsxs)(`div`, {
                children: [(0, J.jsxs)(`h3`, {
                    className: `jn-h`,
                    children: [`Started (`, p.created.length, `)`]
                }), (0, J.jsx)(`ul`, {
                    className: `jn-res-list`,
                    children: p.created.map(e => (0, J.jsx)(`li`, {
                        children: (0, J.jsx)(`span`, {
                            children: v(e.employee_id)
                        })
                    }, e.uu))
                })]
            }), p.skipped.length > 0 && (0, J.jsxs)(`div`, {
                children: [(0, J.jsxs)(`h3`, {
                    className: `jn-h`,
                    children: [`Skipped (`, p.skipped.length, `)`]
                }), (0, J.jsx)(`ul`, {
                    className: `jn-res-list`,
                    children: p.skipped.map(e => (0, J.jsxs)(`li`, {
                        children: [(0, J.jsx)(`span`, {
                            children: v(e.employee_id)
                        }), (0, J.jsx)(`span`, {
                            className: `jn-res-why`,
                            children: RC[e.reason] ?? e.reason
                        })]
                    }, e.employee_id))
                })]
            })]
        }) : (0, J.jsxs)(`div`, {
            className: `jn jn-form`,
            children: [(0, J.jsxs)(`div`, {
                className: `jn-fld`,
                children: [(0, J.jsx)(`span`, {
                    className: `jn-lbl`,
                    children: `Employees`
                }), (0, J.jsx)(Dw, {
                    selected: a,
                    onToggle: g
                })]
            }), (0, J.jsxs)(`div`, {
                className: `jn-fld`,
                children: [(0, J.jsx)(`span`, {
                    className: `jn-lbl`,
                    id: `jn-mode-l`,
                    children: `What is this for`
                }), (0, J.jsx)(`div`, {
                    className: `jn-seg`,
                    role: `group`,
                    "aria-labelledby": `jn-mode-l`,
                    children: [`new_hire`, `migration`].map(e => (0, J.jsx)(`button`, {
                        type: `button`,
                        className: s === e ? `on` : ``,
                        "aria-pressed": s === e,
                        onClick: () => {
                            c(e), u(``)
                        },
                        children: LC[e]
                    }, e))
                }), (0, J.jsx)(`span`, {
                    className: `jn-hint`,
                    children: s === `new_hire` ? `For people who have just joined or are about to.` : `For current employees whose record is missing details.`
                })]
            }), (0, J.jsxs)(`div`, {
                className: `jn-fld`,
                children: [(0, J.jsx)(`label`, {
                    htmlFor: `jn-start-tpl`,
                    children: `Template`
                }), (0, J.jsxs)(`select`, {
                    id: `jn-start-tpl`,
                    className: `jn-sel`,
                    value: l,
                    onChange: e => u(e.target.value),
                    children: [(0, J.jsx)(`option`, {
                        value: ``,
                        children: `Company default`
                    }), h.map(e => (0, J.jsx)(`option`, {
                        value: e.uu,
                        children: e.name
                    }, e.uu))]
                })]
            }), (0, J.jsxs)(`label`, {
                className: `jn-check-line`,
                children: [(0, J.jsx)(`input`, {
                    type: `checkbox`,
                    checked: d,
                    onChange: e => f(e.target.checked)
                }), `Send the invite now`]
            })]
        })
    })
}

function kw({
    open: e,
    onOpenChange: t,
    have: n,
    onAdd: r
}) {
    let i = kC.filter(e => !n.includes(e));
    return (0, J.jsx)(B, {
        open: e,
        onOpenChange: t,
        layer: `raised`,
        title: `Add a step`,
        subtitle: `Steps run after bank, always in this order.`,
        className: `jn`,
        children: (0, J.jsxs)(`div`, {
            className: `jn jn-add-list`,
            children: [i.length === 0 && (0, J.jsx)(`div`, {
                className: `jn-empty`,
                children: `Every step is already in this template.`
            }), i.map(e => (0, J.jsxs)(`button`, {
                type: `button`,
                className: `jn-add-item`,
                onClick: () => {
                    r(e), t(!1)
                },
                children: [(0, J.jsx)(`b`, {
                    children: PC(e)
                }), (0, J.jsx)(`span`, {
                    children: NC[e]
                })]
            }, e))]
        })
    })
}
var Aw = e => OC.includes(e),
    jw = e => ({
        step_key: e,
        is_required: !0,
        due_offset_days: null,
        owner: `employee`,
        hr_review: !0
    });

function Mw(e) {
    let t = [...e ?.steps ?? []].sort((e, t) => e.order - t.order),
        n = OC.map(e => {
            let n = t.find(t => t.step_key === e);
            return n ? { ...jw(e),
                due_offset_days: n.due_offset_days ?? null
            } : jw(e)
        }),
        r = t.filter(e => !Aw(e.step_key)).map(t => ({
            step_key: t.step_key,
            is_required: t.is_required,
            due_offset_days: t.due_offset_days ?? null,
            owner: t.owner === `hr` ? `hr` : `employee`,
            hr_review: e ?.hr_review[t.step_key] ?? !0
        }));
    return [...n, ...r]
}

function Nw({
    open: e,
    template: t,
    onClose: n
}) {
    let {
        toast: r
    } = w(), i = EC(), a = ct(), [o, s] = (0, q.useState)(``), [c, l] = (0, q.useState)(`new_hire`), [u, d] = (0, q.useState)(``), [f, p] = (0, q.useState)(``), [m, h] = (0, q.useState)(!1), [g, _] = (0, q.useState)([]), [v, y] = (0, q.useState)(!1), [b, x] = (0, q.useState)(!1);
    (0, q.useEffect)(() => {
        e && (s(t ?.name ?? ``), l(t ?.mode === `migration` ? `migration` : `new_hire`), d(t ?.department_id == null ? `` : String(t.department_id)), p(t ?.grade ?? ``), h(t ?.is_default ?? !1), _(Mw(t)), x(!1))
    }, [e, t ?.uu]);
    let S = (e, t) => _(n => n.map((n, r) => r === e ? { ...n,
            ...t
        } : n)),
        C = !o.trim(),
        T = () => {
            if (x(!0), C) return;
            let e = g.filter(e => !Aw(e.step_key)),
                a = {
                    name: o.trim(),
                    mode: c,
                    department_id: u ? Number(u) : null,
                    grade: f || null,
                    is_default: m,
                    is_active: !0,
                    hr_review: Object.fromEntries(e.map(e => [e.step_key, e.hr_review])),
                    steps: g.map((e, t) => ({
                        step_key: e.step_key,
                        is_required: e.is_required,
                        order: t + 1,
                        due_offset_days: e.due_offset_days,
                        owner: e.owner
                    }))
                };
            i.mutate({
                uu: t ?.uu ?? null,
                body: a
            }, {
                onSuccess: () => {
                    r({
                        variant: `success`,
                        title: t ? `Template saved` : `Template created`
                    }), n()
                },
                onError: e => r({
                    variant: `error`,
                    title: `Could not save the template`,
                    description: KC(e)
                })
            })
        },
        E = a.data ?.department ?? [],
        D = a.data ?.grade ?? [];
    return (0, J.jsxs)(J.Fragment, {
        children: [(0, J.jsx)(B, {
            open: e,
            onOpenChange: e => {
                e || n()
            },
            size: `wide`,
            title: t ? `Edit template` : `New template`,
            subtitle: `Selfie, PAN and bank are always first and always required.`,
            className: `jn`,
            footer: (0, J.jsxs)(J.Fragment, {
                children: [(0, J.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    onClick: n,
                    children: `Cancel`
                }), (0, J.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp bsm`,
                    onClick: T,
                    disabled: i.isPending,
                    children: t ? `Save template` : `Create template`
                })]
            }),
            children: (0, J.jsxs)(`div`, {
                className: `jn jn-form`,
                children: [(0, J.jsxs)(`div`, {
                    className: `jn-fld`,
                    children: [(0, J.jsx)(`label`, {
                        htmlFor: `jn-tpl-name`,
                        children: `Name`
                    }), (0, J.jsx)(`input`, {
                        id: `jn-tpl-name`,
                        className: `jn-in`,
                        value: o,
                        onChange: e => s(e.target.value),
                        "aria-invalid": b && C,
                        placeholder: `For example, Engineering new hires`
                    }), b && C && (0, J.jsx)(`span`, {
                        className: `jn-err`,
                        role: `alert`,
                        children: `Give the template a name.`
                    })]
                }), (0, J.jsxs)(`div`, {
                    className: `jn-fld`,
                    children: [(0, J.jsx)(`span`, {
                        className: `jn-lbl`,
                        id: `jn-tpl-mode-l`,
                        children: `Used for`
                    }), (0, J.jsx)(`div`, {
                        className: `jn-seg`,
                        role: `group`,
                        "aria-labelledby": `jn-tpl-mode-l`,
                        children: [`new_hire`, `migration`].map(e => (0, J.jsx)(`button`, {
                            type: `button`,
                            className: c === e ? `on` : ``,
                            "aria-pressed": c === e,
                            onClick: () => l(e),
                            children: LC[e]
                        }, e))
                    })]
                }), (0, J.jsxs)(`div`, {
                    className: `jn-row2`,
                    children: [(0, J.jsxs)(`div`, {
                        className: `jn-fld`,
                        children: [(0, J.jsx)(`label`, {
                            htmlFor: `jn-tpl-dept`,
                            children: `Department`
                        }), (0, J.jsxs)(`select`, {
                            id: `jn-tpl-dept`,
                            className: `jn-sel`,
                            value: u,
                            onChange: e => d(e.target.value),
                            children: [(0, J.jsx)(`option`, {
                                value: ``,
                                children: `Any department`
                            }), E.map(e => (0, J.jsx)(`option`, {
                                value: e.value,
                                children: e.label
                            }, e.value))]
                        })]
                    }), (0, J.jsxs)(`div`, {
                        className: `jn-fld`,
                        children: [(0, J.jsx)(`label`, {
                            htmlFor: `jn-tpl-grade`,
                            children: `Grade`
                        }), (0, J.jsxs)(`select`, {
                            id: `jn-tpl-grade`,
                            className: `jn-sel`,
                            value: f,
                            onChange: e => p(e.target.value),
                            children: [(0, J.jsx)(`option`, {
                                value: ``,
                                children: `Any grade`
                            }), D.map(e => (0, J.jsx)(`option`, {
                                value: e.value,
                                children: e.label
                            }, e.value))]
                        })]
                    })]
                }), (0, J.jsxs)(`label`, {
                    className: `jn-check-line`,
                    children: [(0, J.jsx)(lw, {
                        checked: m,
                        onChange: h,
                        label: `Use as the default template`
                    }), `Use as the default for `, LC[c].toLowerCase()]
                }), (0, J.jsxs)(`div`, {
                    className: `jn-fld`,
                    children: [(0, J.jsx)(`span`, {
                        className: `jn-lbl`,
                        children: `Steps`
                    }), (0, J.jsxs)(`div`, {
                        className: `jn-te`,
                        children: [(0, J.jsxs)(`div`, {
                            className: `jn-te-head`,
                            "aria-hidden": `true`,
                            children: [(0, J.jsx)(`span`, {
                                children: `Step`
                            }), (0, J.jsx)(`span`, {
                                children: `Required`
                            }), (0, J.jsx)(`span`, {
                                children: `HR reviews`
                            }), (0, J.jsx)(`span`, {
                                children: `Due in days`
                            }), (0, J.jsx)(`span`, {
                                children: `Owner`
                            }), (0, J.jsx)(`span`, {})]
                        }), g.map((e, t) => {
                            let n = Aw(e.step_key);
                            return (0, J.jsxs)(`div`, {
                                className: `jn-te-row`,
                                "data-step": e.step_key,
                                children: [(0, J.jsx)(`div`, {
                                    className: `jn-te-n`,
                                    children: (0, J.jsxs)(`span`, {
                                        children: [PC(e.step_key), (0, J.jsx)(`small`, {
                                            children: n ? `Always first` : NC[e.step_key]
                                        })]
                                    })
                                }), (0, J.jsx)(`div`, {
                                    children: n ? (0, J.jsx)(`span`, {
                                        className: `jn-lock`,
                                        children: `Always`
                                    }) : (0, J.jsx)(lw, {
                                        checked: e.is_required,
                                        onChange: e => S(t, {
                                            is_required: e
                                        }),
                                        label: `${PC(e.step_key)} is required`
                                    })
                                }), (0, J.jsx)(`div`, {
                                    children: n ? (0, J.jsx)(`span`, {
                                        className: `jn-lock`,
                                        children: `Automatic`
                                    }) : (0, J.jsx)(lw, {
                                        checked: e.hr_review,
                                        onChange: e => S(t, {
                                            hr_review: e
                                        }),
                                        label: `HR reviews ${PC(e.step_key)}`
                                    })
                                }), (0, J.jsx)(`input`, {
                                    className: `jn-in`,
                                    type: `number`,
                                    min: 0,
                                    max: 365,
                                    "aria-label": `${PC(e.step_key)} due in days`,
                                    value: e.due_offset_days ?? ``,
                                    onChange: e => S(t, {
                                        due_offset_days: e.target.value === `` ? null : Math.max(0, Number(e.target.value))
                                    })
                                }), n ? (0, J.jsx)(`span`, {
                                    className: `jn-lock`,
                                    children: `Employee`
                                }) : (0, J.jsxs)(`select`, {
                                    className: `jn-sel`,
                                    "aria-label": `${PC(e.step_key)} owner`,
                                    value: e.owner,
                                    onChange: e => S(t, {
                                        owner: e.target.value
                                    }),
                                    children: [(0, J.jsx)(`option`, {
                                        value: `employee`,
                                        children: `Employee`
                                    }), (0, J.jsx)(`option`, {
                                        value: `hr`,
                                        children: `HR`
                                    })]
                                }), (0, J.jsx)(`div`, {
                                    className: `jn-te-act`,
                                    children: n ? (0, J.jsx)(`span`, {
                                        className: `jn-lock`,
                                        children: `Locked`
                                    }) : (0, J.jsx)(J.Fragment, {
                                        children: (0, J.jsx)(`button`, {
                                            type: `button`,
                                            className: `jn-ib`,
                                            "aria-label": `Remove ${PC(e.step_key)}`,
                                            onClick: () => _(e => e.filter((e, n) => n !== t)),
                                            children: `×`
                                        })
                                    })
                                })]
                            }, e.step_key)
                        })]
                    }), (0, J.jsx)(`div`, {
                        children: (0, J.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bsm`,
                            onClick: () => y(!0),
                            children: `Add a step`
                        })
                    })]
                })]
            })
        }), (0, J.jsx)(kw, {
            open: v,
            onOpenChange: y,
            have: g.map(e => e.step_key),
            onAdd: e => _(t => [...t, {
                step_key: e,
                is_required: !0,
                due_offset_days: null,
                owner: `employee`,
                hr_review: !0
            }].sort((e, t) => jC(e.step_key) - jC(t.step_key)))
        })]
    })
}

function Pw({
    creating: e,
    onCloseCreate: t
}) {
    let {
        toast: n
    } = w(), {
        data: r,
        isLoading: i,
        isError: a,
        refetch: o
    } = vC(), s = ct(), c = DC(), [l, u] = (0, q.useState)(null), [d, f] = (0, q.useState)(null), p = (r ?? []).filter(e => e.is_active), m = e => [e.department_id == null ? `` : s.data ?.department.find(t => t.value === String(e.department_id)) ?.label ?? `One department`, e.grade ? s.data ?.grade.find(t => t.value === e.grade) ?.label ?? e.grade : ``].filter(Boolean).join(` · `) || `Everyone`;
    return i ? (0, J.jsx)(`div`, {
        className: `jn-empty`,
        children: `Loading`
    }) : a ? (0, J.jsxs)(`div`, {
        className: `jn-empty`,
        children: [(0, J.jsx)(`b`, {
            children: `Could not load templates`
        }), (0, J.jsx)(`button`, {
            type: `button`,
            className: `jn-link`,
            onClick: () => o(),
            children: `Try again`
        })]
    }) : (0, J.jsxs)(J.Fragment, {
        children: [p.length === 0 ? (0, J.jsxs)(`div`, {
            className: `jn-empty`,
            children: [(0, J.jsx)(`b`, {
                children: `No templates yet`
            }), `Without one, new joiners get selfie, PAN and bank.`]
        }) : (0, J.jsx)(`div`, {
            className: `jn-tpls`,
            children: p.map(e => (0, J.jsxs)(`article`, {
                className: `jn-card`,
                "aria-label": e.name,
                children: [(0, J.jsxs)(`div`, {
                    children: [(0, J.jsxs)(`div`, {
                        className: `jn-tpl-name`,
                        children: [e.name, e.is_default && (0, J.jsx)(`span`, {
                            className: `jn-st accent plain`,
                            children: `Default`
                        })]
                    }), (0, J.jsxs)(`div`, {
                        className: `jn-tpl-meta`,
                        children: [LC[e.mode] ?? e.mode, ` · `, m(e)]
                    })]
                }), (0, J.jsx)(`div`, {
                    className: `jn-chips`,
                    children: [...e.steps].sort((e, t) => e.order - t.order).map(e => (0, J.jsx)(`span`, {
                        className: `jn-chip`,
                        children: (0, J.jsx)(`b`, {
                            children: PC(e.step_key)
                        })
                    }, e.step_key))
                }), (0, J.jsxs)(`div`, {
                    className: `jn-card-actions`,
                    children: [(0, J.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: () => u(e),
                        children: `Edit`
                    }), (0, J.jsx)(`span`, {
                        className: `grow`
                    }), (0, J.jsx)(`button`, {
                        type: `button`,
                        className: `jn-link bad`,
                        onClick: () => f(e),
                        children: `Deactivate`
                    })]
                })]
            }, e.uu))
        }), (0, J.jsx)(Nw, {
            open: e || !!l,
            template: l,
            onClose: () => {
                u(null), t()
            }
        }), (0, J.jsx)(B, {
            open: !!d,
            onOpenChange: e => {
                e || f(null)
            },
            title: `Deactivate this template`,
            subtitle: d ? `${d.name} will no longer be offered when you start onboarding.` : void 0,
            className: `jn`,
            footer: (0, J.jsxs)(J.Fragment, {
                children: [(0, J.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    onClick: () => f(null),
                    children: `Keep it`
                }), (0, J.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp bsm`,
                    onClick: () => {
                        if (!d) return;
                        let e = d;
                        c.mutate(e.uu, {
                            onSuccess: () => {
                                f(null), n({
                                    variant: `success`,
                                    title: `${e.name} deactivated`
                                })
                            },
                            onError: e => n({
                                variant: `error`,
                                title: `Could not deactivate`,
                                description: KC(e)
                            })
                        })
                    },
                    disabled: c.isPending,
                    children: `Deactivate`
                })]
            }),
            children: (0, J.jsx)(`div`, {
                className: `jn jn-hint`,
                children: `Joiners already invited with it are not affected.`
            })
        })]
    })
}
var Fw = [{
    key: `board`,
    label: `Board`
}, {
    key: `review`,
    label: `Review`
}, {
    key: `templates`,
    label: `Templates`
}];

function Iw({
    tab: e,
    onTab: t
}) {
    let [n, r] = (0, q.useState)(!1), [i, a] = (0, q.useState)(!1), o = _C().data ?.count ?? 0;
    return At().data ?.enabled === !1 ? (0, J.jsx)(`div`, {
        className: `jn jn-page`,
        id: `view-joiners`,
        children: (0, J.jsx)(`div`, {
            className: `jn-empty`,
            children: (0, J.jsx)(`b`, {
                children: `Onboarding isn't switched on for your company yet.`
            })
        })
    }) : (0, J.jsxs)(`div`, {
        className: `jn jn-page`,
        id: `view-joiners`,
        children: [(0, J.jsxs)(`div`, {
            className: `jn-hdr`,
            children: [(0, J.jsx)(`div`, {
                className: `jn-hdr-tx`,
                children: (0, J.jsx)(`p`, {
                    className: `jn-sub`,
                    children: `Invite people, follow their progress and check what they send.`
                })
            }), e === `templates` ? (0, J.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                onClick: () => a(!0),
                children: `New template`
            }) : (0, J.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                onClick: () => r(!0),
                children: `Start onboarding`
            })]
        }), (0, J.jsx)(`div`, {
            className: `jn-tabs`,
            role: `tablist`,
            "aria-label": `Joiners sections`,
            children: Fw.map(n => (0, J.jsxs)(`button`, {
                type: `button`,
                role: `tab`,
                "aria-selected": e === n.key,
                className: `jn-tab${e===n.key?` on`:``}`,
                onClick: () => t(n.key),
                children: [n.label, n.key === `review` && o > 0 && (0, J.jsx)(`span`, {
                    className: `jn-tab-n`,
                    children: o
                })]
            }, n.key))
        }), e === `board` && (0, J.jsx)(xw, {
            onGoReview: () => t(`review`),
            onStart: () => r(!0)
        }), e === `review` && (0, J.jsx)(Tw, {}), e === `templates` && (0, J.jsx)(Pw, {
            creating: i,
            onCloseCreate: () => a(!1)
        }), (0, J.jsx)(Ow, {
            open: n,
            onOpenChange: r
        })]
    })
}

function Lw(e, t) {
    return {
        id: e.employee_number || e.uu,
        uu: e.uu,
        name: e.name,
        dept: ``,
        role: e.designation,
        loc: ``,
        grade: ``,
        presence: `away`,
        life: t,
        skills: [],
        tenure: 0,
        av: Rw(e.name),
        email: e.email || ``,
        phone: e.phone || ``,
        mgr: null
    }
}

function Rw(e) {
    let t = 0;
    for (let n = 0; n < e.length; n++) t = t * 31 + e.charCodeAt(n) >>> 0;
    return t % 10
}

function zw(e) {
    if (!e) return null;
    let t = Date.now() - new Date(e).getTime();
    return Math.max(0, Math.floor(t / 864e5))
}
var Bw = [`overview`, `people`, `org`, `lifecycle`, `joiners`, `insights`, `intelligence`, `verify`, `settings`];

function Vw({
    onSearch: e
}) {
    return (0, J.jsxs)(`div`, {
        className: `d2-uni`,
        children: [(0, J.jsx)(`div`, {
            className: `d2-uni-icon`,
            children: `✦`
        }), (0, J.jsx)(`input`, {
            placeholder: `Ask anything · 'designers in Mumbai with React skills', 'who reports to Priya?', 'new joiners in May'…`,
            type: `text`,
            onChange: t => e(t.target.value)
        }), (0, J.jsx)(`span`, {
            className: `d2-uni-hint`,
            children: `⌘K`
        }), (0, J.jsxs)(`div`, {
            className: `d2-uni-saved`,
            children: [(0, J.jsx)(`button`, {
                className: `d2-saved-chip`,
                onClick: () => e(`new joiners`),
                children: `⭐ New joiners`
            }), (0, J.jsx)(`button`, {
                className: `d2-saved-chip`,
                onClick: () => e(`incomplete profile`),
                children: `⚠ Incomplete`
            }), (0, J.jsx)(`button`, {
                className: `d2-saved-chip`,
                onClick: () => e(`exiting`),
                children: `⏳ Exiting`
            })]
        })]
    })
}

function Hw({
    label: e,
    text: t,
    chips: n
}) {
    let {
        toast: r
    } = w();
    return (0, J.jsxs)(`div`, {
        className: `d2-ai`,
        children: [(0, J.jsx)(`div`, {
            className: `d2-ai-icon`,
            children: `✦`
        }), (0, J.jsxs)(`div`, {
            className: `d2-ai-body`,
            children: [(0, J.jsx)(`div`, {
                className: `d2-ai-label`,
                children: e
            }), (0, J.jsx)(`div`, {
                className: `d2-ai-text`,
                children: t
            })]
        }), (0, J.jsx)(`div`, {
            className: `d2-ai-chips`,
            children: n.map(e => (0, J.jsx)(`button`, {
                className: `d2-ai-chip`,
                onClick: e.onClick ?? (() => r({
                    title: e.label,
                    message: e.msg,
                    variant: `info`
                })),
                children: e.label
            }, e.label))
        })]
    })
}
var Uw = [`var(--accent)`, `var(--success)`, `var(--accent-2)`, `var(--info)`, `var(--teal)`, `var(--warning)`];

function Ww({
    segs: e,
    size: t = 120,
    center: n
}) {
    let r = (t - 16) / 2,
        i = 2 * Math.PI * r,
        a = t / 2,
        o = e.reduce((e, t) => e + t.v, 0) || 1,
        s = 0,
        c = n ?? `${e[0]?Math.round(e[0].v/o*100):0}%`,
        l = t * (String(c).length > 4 ? .16 : .22);
    return (0, J.jsxs)(`svg`, {
        width: t,
        height: t,
        viewBox: `0 0 ${t} ${t}`,
        style: {
            transform: `rotate(-90deg)`
        },
        children: [(0, J.jsx)(`circle`, {
            cx: a,
            cy: a,
            r,
            fill: `none`,
            stroke: `rgba(15,18,30,.08)`,
            strokeWidth: 14
        }), e.map((e, t) => {
            let n = i * (e.v / o),
                c = `${n.toFixed(1)} ${(i-n).toFixed(1)}`,
                l = -s;
            return s += n, (0, J.jsx)(`circle`, {
                cx: a,
                cy: a,
                r,
                fill: `none`,
                stroke: e.color,
                strokeWidth: 14,
                strokeDasharray: c,
                strokeDashoffset: l.toFixed(1)
            }, t)
        }), (0, J.jsx)(`text`, {
            x: a,
            y: a,
            transform: `rotate(90 ${a} ${a})`,
            textAnchor: `middle`,
            dy: `0.35em`,
            style: {
                fontSize: l,
                fontWeight: 800,
                fill: `var(--ink)`
            },
            children: c
        })]
    })
}

function Gw({
    label: e,
    color: t,
    value: n,
    max: r,
    onClick: i
}) {
    return (0, J.jsxs)(`div`, {
        className: `d2-ins-bar-row`,
        style: {
            cursor: i ? `pointer` : `default`
        },
        onClick: i,
        children: [(0, J.jsxs)(`span`, {
            className: `d2-ins-bar-lbl`,
            children: [(0, J.jsx)(`span`, {
                className: `d2-ins-bar-dot`,
                style: {
                    background: t
                }
            }), e]
        }), (0, J.jsx)(`span`, {
            className: `d2-ins-track`,
            children: (0, J.jsx)(`span`, {
                className: `d2-ins-fill`,
                style: {
                    width: `${Math.round(n/r*100)}%`,
                    background: t
                }
            })
        }), (0, J.jsx)(`span`, {
            className: `d2-ins-bar-val`,
            children: n
        })]
    })
}

function Kw({
    color: e,
    name: t,
    val: n
}) {
    return (0, J.jsxs)(`div`, {
        className: `d2-ins-leg`,
        children: [(0, J.jsx)(`span`, {
            className: `d2-ins-leg-dot`,
            style: {
                background: e
            }
        }), (0, J.jsx)(`span`, {
            className: `d2-ins-leg-name`,
            children: t
        }), (0, J.jsx)(`span`, {
            className: `d2-ins-leg-val`,
            children: n
        })]
    })
}

function qw({
    onTabChange: e,
    onOpenPeople: t
}) {
    let {
        toast: n
    } = w(), r = j(`wi.v2`), {
        data: i,
        isLoading: a,
        isError: o
    } = Lx();
    if (a) return (0, J.jsx)(`div`, {
        id: `d2-admin-overview`,
        children: (0, J.jsx)(ft, {})
    });
    if (o || !i) return (0, J.jsx)(`div`, {
        className: `screen active`,
        id: `d2-admin-overview`,
        children: (0, J.jsx)(`div`, {
            className: `d2-card`,
            style: {
                textAlign: `center`,
                color: `var(--danger)`
            },
            children: `Failed to load overview.`
        })
    });
    let {
        kpis: s,
        lifecycle: c,
        by_department: l,
        by_location: u,
        by_gender: d,
        tenure_buckets: f,
        by_employee_type: p,
        new_joiners: m,
        celebrations: h
    } = i, g = {
        Female: `var(--accent-2)`,
        Male: `var(--accent)`,
        Other: `var(--teal)`
    }, _ = Math.max(1, ...l.map(e => e.count)), v = Math.max(1, ...f.map(e => e.count)), y = d.reduce((e, t) => e + t.count, 0) || 1, b = [{
        k: `pre`,
        label: `Prejoiners`,
        cls: `s-pre`,
        val: c.prejoiner,
        sub: `offer accepted · joining soon`
    }, {
        k: `onb`,
        label: `Onboarding`,
        cls: `s-onb`,
        val: c.onboarding,
        sub: `in first 30 days`
    }, {
        k: `act`,
        label: `Active`,
        cls: `s-act`,
        val: c.active,
        sub: `confirmed staff`
    }, {
        k: `not`,
        label: `Notice`,
        cls: `s-not`,
        val: c.notice,
        sub: `serving notice`
    }, {
        k: `ext`,
        label: `Exited 90d`,
        cls: `s-ext`,
        val: c.exited,
        sub: `offboarded recently`
    }];
    return (0, J.jsxs)(`div`, {
        className: `screen active`,
        id: `d2-admin-overview`,
        children: [(0, J.jsx)(Vw, {
            onSearch: () => e(`people`)
        }), (0, J.jsx)(Hw, {
            label: `KIA · People Insight`,
            text: `${s.profile_gaps} ${s.profile_gaps===1?`profile needs`:`profiles need`} attention (PAN not verified) · ${h.length} ${h.length===1?`celebration`:`celebrations`} this week · ${s.new_joiners_30d} joined in the last 30 days.`,
            chips: [...r ? [{
                label: `Retention plan`,
                msg: ``,
                onClick: () => e(`intelligence`)
            }] : []]
        }), (0, J.jsxs)(`div`, {
            className: `d2-kpi-row`,
            children: [(0, J.jsxs)(`div`, {
                className: `d2-kpi`,
                onClick: () => e(`people`),
                style: {
                    cursor: `pointer`
                },
                children: [(0, J.jsxs)(`div`, {
                    className: `d2-kpi-head`,
                    children: [(0, J.jsx)(`div`, {
                        className: `d2-kpi-icon`,
                        style: {
                            background: `rgba(91,91,255,.12)`,
                            color: `var(--accent)`
                        },
                        children: `👥`
                    }), (0, J.jsx)(`div`, {
                        className: `d2-kpi-lbl`,
                        children: `Headcount`
                    })]
                }), (0, J.jsx)(`div`, {
                    className: `d2-kpi-val`,
                    style: {
                        color: `var(--accent)`
                    },
                    children: s.headcount
                }), (0, J.jsx)(`div`, {
                    className: `d2-kpi-sub`,
                    children: s.new_joiners_30d > 0 ? (0, J.jsxs)(J.Fragment, {
                        children: [(0, J.jsxs)(`span`, {
                            className: `up`,
                            children: [`▲ +`, s.new_joiners_30d]
                        }), ` last 30 days`]
                    }) : `active staff`
                })]
            }), (0, J.jsxs)(`div`, {
                className: `d2-kpi`,
                onClick: () => e(`insights`),
                style: {
                    cursor: `pointer`
                },
                children: [(0, J.jsxs)(`div`, {
                    className: `d2-kpi-head`,
                    children: [(0, J.jsx)(`div`, {
                        className: `d2-kpi-icon`,
                        style: {
                            background: `rgba(22,163,74,.14)`,
                            color: `var(--success)`
                        },
                        children: `🌱`
                    }), (0, J.jsx)(`div`, {
                        className: `d2-kpi-lbl`,
                        children: `New Joiners`
                    })]
                }), (0, J.jsx)(`div`, {
                    className: `d2-kpi-val`,
                    style: {
                        color: `var(--success)`
                    },
                    children: s.new_joiners_30d
                }), (0, J.jsx)(`div`, {
                    className: `d2-kpi-sub`,
                    children: `last 30 days`
                })]
            }), (0, J.jsxs)(`div`, {
                className: `d2-kpi`,
                onClick: () => e(`insights`),
                style: {
                    cursor: `pointer`
                },
                children: [(0, J.jsxs)(`div`, {
                    className: `d2-kpi-head`,
                    children: [(0, J.jsx)(`div`, {
                        className: `d2-kpi-icon`,
                        style: {
                            background: `rgba(46,99,255,.12)`,
                            color: `var(--info)`
                        },
                        children: `⏱`
                    }), (0, J.jsx)(`div`, {
                        className: `d2-kpi-lbl`,
                        children: `Avg Tenure`
                    })]
                }), (0, J.jsxs)(`div`, {
                    className: `d2-kpi-val`,
                    style: {
                        color: `var(--info)`
                    },
                    children: [s.avg_tenure_years, ` `, (0, J.jsx)(`span`, {
                        style: {
                            fontSize: 14,
                            fontWeight: 600,
                            color: `var(--ink-muted)`
                        },
                        children: `y`
                    })]
                }), (0, J.jsx)(`div`, {
                    className: `d2-kpi-sub`,
                    children: `across org`
                })]
            }), (0, J.jsxs)(`div`, {
                className: `d2-kpi`,
                onClick: () => e(`insights`),
                style: {
                    cursor: `pointer`
                },
                children: [(0, J.jsxs)(`div`, {
                    className: `d2-kpi-head`,
                    children: [(0, J.jsx)(`div`, {
                        className: `d2-kpi-icon`,
                        style: {
                            background: `rgba(236,72,153,.12)`,
                            color: `#be185d`
                        },
                        children: `⚖`
                    }), (0, J.jsx)(`div`, {
                        className: `d2-kpi-lbl`,
                        children: `Gender Mix`
                    })]
                }), (0, J.jsxs)(`div`, {
                    className: `d2-kpi-val`,
                    style: {
                        color: `#be185d`
                    },
                    children: [s.female_pct, ` `, (0, J.jsx)(`span`, {
                        style: {
                            fontSize: 14,
                            fontWeight: 600,
                            color: `var(--ink-muted)`
                        },
                        children: `% W`
                    })]
                }), (0, J.jsx)(`div`, {
                    className: `d2-kpi-sub`,
                    children: `of workforce`
                })]
            }), (0, J.jsxs)(`div`, {
                className: `d2-kpi`,
                onClick: () => t({}),
                style: {
                    cursor: `pointer`
                },
                children: [(0, J.jsxs)(`div`, {
                    className: `d2-kpi-head`,
                    children: [(0, J.jsx)(`div`, {
                        className: `d2-kpi-icon`,
                        style: {
                            background: `rgba(224,138,0,.14)`,
                            color: `var(--warning)`
                        },
                        children: `⚠`
                    }), (0, J.jsx)(`div`, {
                        className: `d2-kpi-lbl`,
                        children: `Profile Gaps`
                    })]
                }), (0, J.jsx)(`div`, {
                    className: `d2-kpi-val`,
                    style: {
                        color: `var(--warning)`
                    },
                    children: s.profile_gaps
                }), (0, J.jsx)(`div`, {
                    className: `d2-kpi-sub`,
                    children: `need attention`
                })]
            })]
        }), (0, J.jsxs)(`div`, {
            className: `d2-card`,
            style: {
                marginBottom: 14
            },
            children: [(0, J.jsxs)(`div`, {
                className: `d2-card-title`,
                children: [(0, J.jsx)(`span`, {
                    children: `👤 Workforce Lifecycle`
                }), (0, J.jsx)(`button`, {
                    className: `d2-link`,
                    onClick: () => e(`lifecycle`),
                    children: `Open pipeline →`
                })]
            }), (0, J.jsx)(`div`, {
                className: `d2-funnel`,
                children: b.map(t => (0, J.jsxs)(`button`, {
                    className: `d2-funnel-stage ${t.cls}`,
                    onClick: () => e(`lifecycle`),
                    children: [(0, J.jsx)(`div`, {
                        className: `d2-funnel-lbl`,
                        children: t.label
                    }), (0, J.jsx)(`div`, {
                        className: `d2-funnel-val`,
                        children: t.val
                    }), (0, J.jsx)(`div`, {
                        className: `d2-funnel-sub`,
                        children: t.sub
                    })]
                }, t.k))
            })]
        }), (0, J.jsxs)(`div`, {
            className: `d2-hub`,
            children: [(0, J.jsx)(`div`, {
                className: `d2-hub-main`,
                children: (0, J.jsxs)(`div`, {
                    className: `d2-card`,
                    children: [(0, J.jsxs)(`div`, {
                        className: `d2-card-title`,
                        children: [(0, J.jsx)(`span`, {
                            children: `📊 Insights`
                        }), (0, J.jsx)(`button`, {
                            className: `d2-link`,
                            onClick: () => e(`insights`),
                            children: `Full analytics →`
                        })]
                    }), (0, J.jsxs)(`div`, {
                        className: `d2-ins-grid`,
                        children: [(0, J.jsxs)(`div`, {
                            className: `d2-ins-panel d2-ins-wide`,
                            children: [(0, J.jsxs)(`div`, {
                                className: `d2-ins-head`,
                                children: [(0, J.jsx)(`span`, {
                                    className: `d2-ins-title`,
                                    children: `👥 Headcount by department`
                                }), (0, J.jsxs)(`span`, {
                                    className: `d2-ins-meta`,
                                    children: [s.headcount, ` people · tap a bar to filter`]
                                })]
                            }), (0, J.jsx)(`div`, {
                                className: `d2-ins-bars`,
                                children: l.map((e, n) => (0, J.jsx)(Gw, {
                                    label: e.name,
                                    color: Uw[n % Uw.length],
                                    value: e.count,
                                    max: _,
                                    onClick: () => t(e.name === `Unassigned` ? {} : {
                                        dept: e.name
                                    })
                                }, e.name))
                            })]
                        }), (0, J.jsxs)(`div`, {
                            className: `d2-ins-panel`,
                            children: [(0, J.jsx)(`div`, {
                                className: `d2-ins-head`,
                                children: (0, J.jsx)(`span`, {
                                    className: `d2-ins-title`,
                                    children: `📍 Location distribution`
                                })
                            }), (0, J.jsxs)(`div`, {
                                className: `d2-ins-donut-row`,
                                children: [(0, J.jsx)(`div`, {
                                    children: (0, J.jsx)(Ww, {
                                        size: 104,
                                        segs: u.map((e, t) => ({
                                            v: e.count,
                                            color: Uw[t % Uw.length]
                                        }))
                                    })
                                }), (0, J.jsx)(`div`, {
                                    className: `d2-ins-legend`,
                                    children: u.map((e, n) => (0, J.jsx)(`div`, {
                                        onClick: () => t(e.name === `Unassigned` ? {} : {
                                            loc: e.name
                                        }),
                                        style: {
                                            cursor: `pointer`
                                        },
                                        children: (0, J.jsx)(Kw, {
                                            color: Uw[n % Uw.length],
                                            name: e.name,
                                            val: e.count
                                        })
                                    }, e.name))
                                })]
                            })]
                        }), (0, J.jsxs)(`div`, {
                            className: `d2-ins-panel`,
                            children: [(0, J.jsx)(`div`, {
                                className: `d2-ins-head`,
                                children: (0, J.jsx)(`span`, {
                                    className: `d2-ins-title`,
                                    children: `⚧ Gender diversity`
                                })
                            }), (0, J.jsxs)(`div`, {
                                className: `d2-ins-donut-row`,
                                children: [(0, J.jsx)(`div`, {
                                    children: (0, J.jsx)(Ww, {
                                        size: 104,
                                        segs: d.map(e => ({
                                            v: e.count,
                                            color: g[e.name] ?? `var(--teal)`
                                        }))
                                    })
                                }), (0, J.jsx)(`div`, {
                                    className: `d2-ins-legend`,
                                    children: d.map(e => (0, J.jsx)(Kw, {
                                        color: g[e.name] ?? `var(--teal)`,
                                        name: e.name,
                                        val: `${Math.round(e.count/y*100)}%`
                                    }, e.name))
                                })]
                            })]
                        }), (0, J.jsxs)(`div`, {
                            className: `d2-ins-panel d2-ins-wide`,
                            children: [(0, J.jsx)(`div`, {
                                className: `d2-ins-head`,
                                children: (0, J.jsx)(`span`, {
                                    className: `d2-ins-title`,
                                    children: `⏳ Tenure & employee type`
                                })
                            }), (0, J.jsxs)(`div`, {
                                className: `d2-ins-donut-row`,
                                style: {
                                    alignItems: `flex-start`,
                                    gap: 18
                                },
                                children: [(0, J.jsx)(`div`, {
                                    className: `d2-ins-bars`,
                                    style: {
                                        flex: 1,
                                        minWidth: 0
                                    },
                                    children: f.map((e, t) => (0, J.jsx)(Gw, {
                                        label: e.name,
                                        color: Uw[t % Uw.length],
                                        value: e.count,
                                        max: v
                                    }, e.name))
                                }), (0, J.jsxs)(`div`, {
                                    className: `d2-ins-donut-row`,
                                    style: {
                                        gap: 12
                                    },
                                    children: [(0, J.jsx)(Ww, {
                                        size: 84,
                                        segs: p.map((e, t) => ({
                                            v: e.count,
                                            color: Uw[t % Uw.length]
                                        }))
                                    }), (0, J.jsx)(`div`, {
                                        className: `d2-ins-legend`,
                                        children: p.map((e, t) => (0, J.jsx)(Kw, {
                                            color: Uw[t % Uw.length],
                                            name: e.name,
                                            val: e.count
                                        }, e.name))
                                    })]
                                })]
                            })]
                        })]
                    })]
                })
            }), (0, J.jsxs)(`div`, {
                className: `d2-hub-side`,
                children: [(0, J.jsxs)(`div`, {
                    className: `d2-card`,
                    children: [(0, J.jsxs)(`div`, {
                        className: `d2-card-title`,
                        children: [(0, J.jsx)(`span`, {
                            children: `🌱 New Joiners`
                        }), (0, J.jsx)(`button`, {
                            className: `d2-link`,
                            onClick: () => e(`people`),
                            children: `See all →`
                        })]
                    }), (0, J.jsxs)(`div`, {
                        className: `d2-note-list`,
                        children: [m.length === 0 && (0, J.jsx)(`div`, {
                            style: {
                                fontSize: 12,
                                color: `var(--ink-muted)`,
                                padding: `6px 0`
                            },
                            children: `No new joiners in the last 30 days.`
                        }), m.map(e => {
                            let t = zw(e.date_of_join);
                            return (0, J.jsxs)(`div`, {
                                className: `d2-note`,
                                onClick: () => n({
                                    title: e.name,
                                    message: e.designation,
                                    variant: `info`
                                }),
                                children: [(0, J.jsx)(`div`, {
                                    className: `av av-sm av${Rw(e.name)}`,
                                    children: Pt(e.name)
                                }), (0, J.jsxs)(`div`, {
                                    className: `d2-note-body`,
                                    children: [(0, J.jsx)(`div`, {
                                        className: `d2-note-name`,
                                        children: e.name
                                    }), (0, J.jsx)(`div`, {
                                        className: `d2-note-sub`,
                                        children: e.designation || `—`
                                    })]
                                }), t !== null && (0, J.jsxs)(`div`, {
                                    className: `d2-note-meta`,
                                    children: [t, `d ago`]
                                })]
                            }, e.uu)
                        })]
                    })]
                }), (0, J.jsxs)(`div`, {
                    className: `d2-card`,
                    children: [(0, J.jsxs)(`div`, {
                        className: `d2-card-title`,
                        children: [(0, J.jsx)(`span`, {
                            children: `🎉 This Week`
                        }), (0, J.jsx)(`button`, {
                            className: `d2-link`,
                            onClick: () => n({
                                title: `Kudos`,
                                message: `Drafting kudos messages…`,
                                variant: `info`
                            }),
                            children: `Send kudos →`
                        })]
                    }), (0, J.jsxs)(`div`, {
                        className: `d2-note-list`,
                        children: [h.length === 0 && (0, J.jsx)(`div`, {
                            style: {
                                fontSize: 12,
                                color: `var(--ink-muted)`,
                                padding: `6px 0`
                            },
                            children: `No celebrations this week.`
                        }), h.map(e => {
                            let t = e.type === `birthday` ? `🎂 Birthday` : `🎉 ${e.years??``}${e.years?`-yr`:``} work anniversary`;
                            return (0, J.jsxs)(`div`, {
                                className: `d2-note`,
                                onClick: () => n({
                                    title: e.name,
                                    message: t,
                                    variant: `info`
                                }),
                                children: [(0, J.jsx)(`div`, {
                                    className: `av av-sm av${Rw(e.name)}`,
                                    children: Pt(e.name)
                                }), (0, J.jsxs)(`div`, {
                                    className: `d2-note-body`,
                                    children: [(0, J.jsx)(`div`, {
                                        className: `d2-note-name`,
                                        children: e.name
                                    }), (0, J.jsx)(`div`, {
                                        className: `d2-note-sub`,
                                        children: t
                                    })]
                                })]
                            }, `${e.type}-${e.uu}`)
                        })]
                    })]
                })]
            })]
        })]
    })
}

function Jw({
    initialSearch: e,
    onAddPerson: t,
    showBanner: n,
    onRollout: r,
    onDismissBanner: i
}) {
    return (0, J.jsxs)(`div`, {
        className: `screen active`,
        id: `d2-admin-people`,
        children: [n && (0, J.jsxs)(`div`, {
            id: `d2-rollout-banner`,
            style: {
                display: `flex`,
                flexShrink: 0,
                alignItems: `center`,
                gap: 13,
                background: `linear-gradient(135deg,rgba(91,91,255,.12),rgba(138,77,255,.08))`,
                border: `1px solid rgba(91,91,255,.26)`,
                borderRadius: 16,
                padding: `12px 16px`,
                marginBottom: 14
            },
            children: [(0, J.jsx)(`span`, {
                style: {
                    width: 34,
                    height: 34,
                    borderRadius: 11,
                    background: `linear-gradient(135deg,var(--accent),var(--accent-2))`,
                    display: `inline-flex`,
                    alignItems: `center`,
                    justifyContent: `center`,
                    color: `#fff`,
                    fontSize: 17,
                    flexShrink: 0
                },
                children: `🚀`
            }), (0, J.jsxs)(`div`, {
                style: {
                    flex: 1,
                    minWidth: 0
                },
                children: [(0, J.jsx)(`div`, {
                    style: {
                        fontSize: 13,
                        fontWeight: 700,
                        color: `var(--ink)`
                    },
                    children: `Ready to get your team on board?`
                }), (0, J.jsxs)(`div`, {
                    style: {
                        fontSize: 12,
                        color: `var(--ink-muted)`,
                        marginTop: 1
                    },
                    children: [`Use `, (0, J.jsx)(`b`, {
                        children: `Roll Out KredFlow`
                    }), ` to send activation links to everyone at once. To invite people individually first, use the `, (0, J.jsx)(`b`, {
                        children: `Reinvite`
                    }), ` button in the list.`]
                })]
            }), (0, J.jsx)(`button`, {
                className: `btn bp bsm`,
                style: {
                    flexShrink: 0
                },
                onClick: r,
                children: `Roll Out Now`
            }), (0, J.jsx)(`button`, {
                onClick: i,
                title: `Dismiss`,
                style: {
                    flexShrink: 0,
                    background: `none`,
                    border: `none`,
                    color: `var(--ink-muted)`,
                    fontSize: 16,
                    cursor: `pointer`,
                    lineHeight: 1,
                    padding: 4
                },
                children: `✕`
            })]
        }), (0, J.jsx)(hr, {
            initialSearch: e,
            onAddPerson: t
        })]
    })
}

function Yw({
    onTabChange: e
}) {
    return (0, J.jsx)(`div`, {
        className: `screen active`,
        id: `d2-admin-org`,
        children: (0, J.jsx)(hx, {
            onGoToPeople: () => e(`people`)
        })
    })
}
var Xw = [{
    k: `pre`,
    label: `Prejoiners`,
    color: `var(--accent)`,
    sub: `Offer accepted`
}, {
    k: `onb`,
    label: `Onboarding`,
    color: `var(--info)`,
    sub: `First 30 days`
}, {
    k: `act`,
    label: `Active`,
    color: `var(--success)`,
    sub: `Confirmed`
}, {
    k: `not`,
    label: `Notice`,
    color: `var(--warning)`,
    sub: `Serving notice`
}, {
    k: `ext`,
    label: `Exited`,
    color: `var(--danger)`,
    sub: `Last 90 days`
}];

function Zw({
    meta: e,
    initialPeople: t,
    count: n
}) {
    let {
        toast: r
    } = w(), {
        open: i
    } = Jn(), [a, o] = (0, q.useState)([]), [s, c] = (0, q.useState)(1), [l, u] = (0, q.useState)(!1);
    (0, q.useEffect)(() => {
        o([]), c(1)
    }, [t]);
    let d = [...t, ...a],
        f = d.length < n;
    async function p() {
        if (!l) {
            u(!0);
            try {
                let t = s + 1,
                    n = await zx(e.k, t, 25);
                o(e => [...e, ...n.people]), c(t)
            } catch {
                r({
                    title: `Error`,
                    message: `Could not load more.`,
                    variant: `error`
                })
            } finally {
                u(!1)
            }
        }
    }
    return (0, J.jsxs)(`div`, {
        className: `d2-card`,
        children: [(0, J.jsxs)(`div`, {
            className: `d2-card-title`,
            style: {
                color: e.color,
                gap: 8
            },
            children: [(0, J.jsx)(`span`, {
                children: e.label
            }), (0, J.jsx)(`span`, {
                style: {
                    fontWeight: 800,
                    fontSize: 13
                },
                children: n
            })]
        }), (0, J.jsx)(`div`, {
            style: {
                fontSize: 11,
                color: `var(--ink-muted)`,
                marginBottom: 8
            },
            children: e.sub
        }), (0, J.jsxs)(`div`, {
            style: {
                display: `flex`,
                flexDirection: `column`,
                gap: 6
            },
            children: [d.map(t => (0, J.jsxs)(`div`, {
                className: `d2-note`,
                onClick: () => i(Lw(t, e.k)),
                style: {
                    cursor: `pointer`
                },
                children: [t.logo ? (0, J.jsx)(`img`, {
                    className: `av av-sm`,
                    src: t.logo,
                    alt: t.name,
                    style: {
                        objectFit: `cover`
                    }
                }) : (0, J.jsx)(`div`, {
                    className: `av av-sm av${Rw(t.name)}`,
                    children: Pt(t.name)
                }), (0, J.jsxs)(`div`, {
                    className: `d2-note-body`,
                    children: [(0, J.jsx)(`div`, {
                        className: `d2-note-name`,
                        style: {
                            fontSize: 12
                        },
                        children: t.name.split(` `)[0]
                    }), (0, J.jsx)(`div`, {
                        className: `d2-note-sub`,
                        children: t.designation || `—`
                    })]
                })]
            }, t.uu)), n === 0 && (0, J.jsx)(`div`, {
                style: {
                    color: `var(--ink-subtle)`,
                    fontSize: 12
                },
                children: `None`
            }), f && (0, J.jsx)(`button`, {
                className: `d2-loadmore`,
                disabled: l,
                onClick: p,
                children: l ? `Loading…` : `Load more (${n-d.length})`
            })]
        })]
    })
}

function Qw() {
    let {
        data: e,
        isLoading: t,
        isError: n
    } = Rx();
    if (t) return (0, J.jsx)(`div`, {
        id: `d2-admin-lifecycle`,
        children: (0, J.jsx)(ut, {})
    });
    if (n || !e) return (0, J.jsx)(`div`, {
        className: `screen active`,
        id: `d2-admin-lifecycle`,
        children: (0, J.jsx)(`div`, {
            className: `d2-card`,
            style: {
                textAlign: `center`,
                color: `var(--danger)`
            },
            children: `Failed to load lifecycle.`
        })
    });
    let r = e.stages;
    return (0, J.jsxs)(`div`, {
        className: `screen active`,
        id: `d2-admin-lifecycle`,
        children: [(0, J.jsx)(Hw, {
            label: `Lifecycle assistant`,
            text: `${r.onb.count} onboarding · ${r.not.count} serving notice · ${r.pre.count} prejoiners · ${r.ext.count} exited in the last 90 days.`,
            chips: [{
                label: `Auto-nudge`,
                msg: `Nudges queued`
            }]
        }), (0, J.jsx)(`div`, {
            className: `d2-2col`,
            id: `d2-lifecycle-cols`,
            style: {
                gridTemplateColumns: `repeat(5,minmax(0,1fr))`
            },
            children: Xw.map(e => (0, J.jsx)(Zw, {
                meta: e,
                initialPeople: r[e.k].people,
                count: r[e.k].count
            }, e.k))
        })]
    })
}
var $w = [`#5B5BFF`, `#8A4DFF`, `#10B981`, `#F59E0B`, `#0EA5E9`, `#EC4899`, `#475569`, `#0D9488`],
    eT = [`linear-gradient(90deg,#10B981,#22C55E)`, `linear-gradient(90deg,#5B5BFF,#8A4DFF)`, `linear-gradient(90deg,#0EA5E9,#2563EB)`, `linear-gradient(90deg,#F59E0B,#D97706)`, `linear-gradient(90deg,#EC4899,#BE185D)`];

function tT() {
    let {
        data: e
    } = Lx(), t = e ?.by_department.filter(e => e.name !== `Unassigned`) ?? [], n = t.reduce((e, t) => e + t.count, 0) || 1, r = e ?.tenure_buckets ?? [], i = Math.max(1, ...r.map(e => e.count)), a = 2 * Math.PI * 40, o = 0, s = t.map((e, t) => {
        let r = a * (e.count / n),
            i = { ...e,
                color: $w[t % $w.length],
                da: `${r.toFixed(0)} ${a.toFixed(0)}`,
                offset: `${(-o).toFixed(0)}`
            };
        return o += r, i
    });
    return (0, J.jsx)(`div`, {
        className: `screen active`,
        id: `d2-admin-insights`,
        children: (0, J.jsxs)(`div`, {
            className: `d2-2col`,
            children: [(0, J.jsxs)(`div`, {
                className: `d2-card`,
                children: [(0, J.jsx)(`div`, {
                    className: `d2-card-title`,
                    children: (0, J.jsx)(`span`, {
                        children: `📈 Headcount Trend · 12 months`
                    })
                }), (0, J.jsxs)(`svg`, {
                    style: {
                        width: `100%`,
                        height: 160
                    },
                    viewBox: `0 0 360 140`,
                    children: [(0, J.jsx)(`defs`, {
                        children: (0, J.jsxs)(`linearGradient`, {
                            id: `d2-tr`,
                            x1: `0`,
                            x2: `0`,
                            y1: `0`,
                            y2: `1`,
                            children: [(0, J.jsx)(`stop`, {
                                offset: `0%`,
                                stopColor: `#5B5BFF`,
                                stopOpacity: `.25`
                            }), (0, J.jsx)(`stop`, {
                                offset: `100%`,
                                stopColor: `#5B5BFF`,
                                stopOpacity: `0`
                            })]
                        })
                    }), (0, J.jsx)(`path`, {
                        d: `M5 110 L35 100 L65 92 L95 88 L125 80 L155 76 L185 65 L215 60 L245 52 L275 46 L305 38 L335 30 L355 28`,
                        fill: `none`,
                        stroke: `#5B5BFF`,
                        strokeLinecap: `round`,
                        strokeLinejoin: `round`,
                        strokeWidth: `2.4`
                    }), (0, J.jsx)(`path`, {
                        d: `M5 110 L35 100 L65 92 L95 88 L125 80 L155 76 L185 65 L215 60 L245 52 L275 46 L305 38 L335 30 L355 28 L355 138 L5 138 Z`,
                        fill: `url(#d2-tr)`
                    }), (0, J.jsx)(`g`, {
                        fill: `#94939d`,
                        fontFamily: `Inter`,
                        fontSize: `9`,
                        children: [`Jun`, `Aug`, `Oct`, `Dec`, `Feb`, `Apr`].map((e, t) => (0, J.jsx)(`text`, {
                            x: 5 + t * 60,
                            y: `138`,
                            children: e
                        }, e))
                    })]
                }), (0, J.jsx)(`div`, {
                    style: {
                        fontSize: 11,
                        color: `var(--ink-subtle)`,
                        paddingTop: 8,
                        borderTop: `1px solid rgba(0,0,0,.06)`
                    },
                    children: `Illustrative — historical headcount tracking isn’t available yet.`
                })]
            }), (0, J.jsxs)(`div`, {
                className: `d2-card`,
                children: [(0, J.jsx)(`div`, {
                    className: `d2-card-title`,
                    children: (0, J.jsx)(`span`, {
                        children: `🥧 Department Mix`
                    })
                }), t.length === 0 ? (0, J.jsx)(`div`, {
                    style: {
                        fontSize: 12.5,
                        color: `var(--ink-muted)`,
                        padding: `20px 0`,
                        textAlign: `center`
                    },
                    children: `No department data yet.`
                }) : (0, J.jsxs)(`div`, {
                    className: `d2-don`,
                    children: [(0, J.jsxs)(`svg`, {
                        height: `140`,
                        viewBox: `0 0 100 100`,
                        width: `140`,
                        children: [(0, J.jsx)(`circle`, {
                            cx: `50`,
                            cy: `50`,
                            fill: `none`,
                            r: `40`,
                            stroke: `rgba(0,0,0,.05)`,
                            strokeWidth: `18`
                        }), s.map(e => (0, J.jsx)(`circle`, {
                            cx: `50`,
                            cy: `50`,
                            fill: `none`,
                            r: `40`,
                            stroke: e.color,
                            strokeDasharray: e.da,
                            strokeDashoffset: e.offset,
                            strokeWidth: `18`,
                            transform: `rotate(-90 50 50)`
                        }, e.name))]
                    }), (0, J.jsx)(`div`, {
                        className: `d2-don-legend`,
                        children: s.map(e => (0, J.jsxs)(`div`, {
                            className: `d2-don-row`,
                            children: [(0, J.jsx)(`span`, {
                                className: `d2-don-sw`,
                                style: {
                                    background: e.color
                                }
                            }), (0, J.jsx)(`span`, {
                                className: `d2-don-lbl`,
                                children: e.name
                            }), (0, J.jsx)(`span`, {
                                className: `d2-don-val`,
                                children: e.count
                            })]
                        }, e.name))
                    })]
                })]
            }), (0, J.jsxs)(`div`, {
                className: `d2-card`,
                children: [(0, J.jsx)(`div`, {
                    className: `d2-card-title`,
                    children: (0, J.jsx)(`span`, {
                        children: `📊 Tenure Distribution`
                    })
                }), r.length === 0 ? (0, J.jsx)(`div`, {
                    style: {
                        fontSize: 12.5,
                        color: `var(--ink-muted)`,
                        padding: `20px 0`,
                        textAlign: `center`
                    },
                    children: `No tenure data yet.`
                }) : r.map((e, t) => (0, J.jsxs)(`div`, {
                    className: `d2-bar-row`,
                    children: [(0, J.jsx)(`span`, {
                        className: `d2-bar-lbl`,
                        children: e.name
                    }), (0, J.jsx)(`div`, {
                        className: `d2-bar-track`,
                        children: (0, J.jsx)(`div`, {
                            className: `d2-bar-fill`,
                            style: {
                                width: `${Math.round(e.count/i*100)}%`,
                                background: eT[t % eT.length]
                            }
                        })
                    }), (0, J.jsx)(`span`, {
                        className: `d2-bar-val`,
                        children: e.count
                    })]
                }, e.name))]
            })]
        })
    })
}
var nT = [{
    key: `show_department`,
    label: `Department`,
    desc: `Show department in the directory`
}, {
    key: `show_designation`,
    label: `Designation / role`,
    desc: `Show job title in the directory`
}, {
    key: `show_email`,
    label: `Work email`,
    desc: `Show official email to employees`
}, {
    key: `show_phone_no`,
    label: `Phone number`,
    desc: `Show phone number to employees`
}, {
    key: `show_work_location`,
    label: `Work location`,
    desc: `Show office / location in the directory`
}];

function rT() {
    let {
        toast: e
    } = w(), {
        data: t,
        isLoading: n,
        isError: r
    } = Vx(), i = Hx(), a = t ?? {};
    return (0, J.jsxs)(`div`, {
        className: `screen active`,
        id: `d2-admin-settings`,
        children: [(0, J.jsx)(`div`, {
            className: `d2-2col`,
            children: (0, J.jsxs)(`div`, {
                className: `d2-card`,
                children: [(0, J.jsxs)(`div`, {
                    className: `d2-card-title`,
                    children: [(0, J.jsx)(`span`, {
                        children: `🔒 Privacy & Visibility`
                    }), i.isPending && (0, J.jsx)(`span`, {
                        style: {
                            fontSize: 11,
                            color: `var(--ink-muted)`
                        },
                        children: `Saving…`
                    })]
                }), (0, J.jsx)(`div`, {
                    style: {
                        fontSize: 11,
                        color: `var(--ink-muted)`,
                        marginBottom: 8
                    },
                    children: `Control which fields employees can see in the directory.`
                }), n && (0, J.jsx)(`div`, {
                    style: {
                        fontSize: 12,
                        color: `var(--ink-muted)`
                    },
                    children: `Loading…`
                }), r && (0, J.jsx)(`div`, {
                    style: {
                        fontSize: 12,
                        color: `var(--danger)`
                    },
                    children: `Failed to load settings.`
                }), t && nT.map((t, n) => (0, J.jsxs)(`label`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        justifyContent: `space-between`,
                        gap: 10,
                        padding: `8px 0`,
                        borderBottom: n < nT.length - 1 ? `1px solid rgba(0,0,0,.05)` : void 0,
                        cursor: `pointer`
                    },
                    children: [(0, J.jsxs)(`span`, {
                        children: [(0, J.jsx)(`span`, {
                            style: {
                                fontSize: 13,
                                fontWeight: 600
                            },
                            children: t.label
                        }), (0, J.jsx)(`span`, {
                            style: {
                                display: `block`,
                                fontSize: 11,
                                color: `var(--ink-muted)`
                            },
                            children: t.desc
                        })]
                    }), (0, J.jsx)(`input`, {
                        type: `checkbox`,
                        className: `d2-switch`,
                        checked: !!a[t.key],
                        disabled: i.isPending,
                        onChange: () => i.mutate({
                            [t.key]: !a[t.key]
                        }, {
                            onError: () => e({
                                title: `Error`,
                                message: `Could not save setting.`,
                                variant: `error`
                            })
                        })
                    })]
                }, t.key))]
            })
        }), (0, J.jsx)(iS, {})]
    })
}

function iT({
    initialQuery: e,
    initialView: t,
    initialJoinersTab: n
}) {
    let {
        formatNumber: r
    } = C(), i = At().data, a = i ?.enabled === !0 && i.is_admin === !0, [o, s] = (0, q.useState)(n ?? `board`), c = j(`wi.v2`), {
        user: l
    } = x(), u = l ?.isAttendanceAdmin === !0, [d, f] = (0, q.useState)(() => {
        let n = Bw.includes(t) ? t : void 0;
        return n && (n !== `intelligence` || c) && (n !== `verify` || u) ? n : e ? `people` : `overview`
    }), [p, m] = (0, q.useState)({}), [h, g] = (0, q.useState)(!1), [_, y] = (0, q.useState)(!1), [b, S] = (0, q.useState)(!1), [T, E] = (0, q.useState)(!1), {
        toast: D
    } = w(), O = v(`editProfiles`), k = O || l ?.actualRole === `partner`, {
        data: A
    } = Lx(), M = A ?.lifecycle.notice, N = !!A ?.rolled_out, P = A ?.signed_in_stats.signed_in ?? 0, F = A ?.signed_in_stats.not_signed_in ?? 0, I = P + F, L = Ux(), R = an(), z = L.isPending || R.isPending;

    function B(e) {
        N ? R.mutate({
            select_all: !0,
            exclude_uuids: [],
            filters: {},
            search: ``,
            show_inactive: !1
        }, {
            onSuccess: e => {
                let t = e.data ?.sent ?? 0,
                    r = e.data ?.failed ?? 0,
                    a = e.data ?.results ?? [],
                    o = a.length > 0 && a.every(e => e.code === `ALREADY_ACTIVATED`),
                    s = a.find(e => e.status === `failed`) || a.find(e => e.status === `skipped`);
                S(!1), D(r > 0 ? {
                    title: t > 0 ? `Resend Activation` : `Resend failed`,
                    message: e.message || s ?.detail || `Could not resend activation links.`,
                    variant: t > 0 ? `info` : `error`
                } : t > 0 ? {
                    title: `Activation resent`,
                    message: e.message || `Invite User email sent to ${t} employee${t===1?``:`s`}.`,
                    variant: a.filter(e => e.status === `sent`).some(e => e.auth_flow === `existing_user_verification`) ? `info` : `success`
                } : o ? {
                    title: `Nothing to resend`,
                    message: `Everyone has already signed in.`,
                    variant: `info`
                } : {
                    title: `Invitation not sent`,
                    message: s ?.detail || e.message || `No pending employees required an invitation.`,
                    variant: `info`
                })
            },
            onError: e => D({
                title: `Resend failed`,
                message: e ?.message || e ?.detail || `Could not resend activation links. Please try again.`,
                variant: `error`
            })
        }) : L.mutate(void 0, {
            onSuccess: () => {
                S(!1), D({
                    title: `KredFlow rolled out`,
                    message: `Activation links are being sent to your team.`,
                    variant: `success`
                })
            },
            onError: () => D({
                title: `Rollout failed`,
                message: `Could not roll out. Please try again.`,
                variant: `error`
            })
        })
    }
    let V = e => {
            m(e), f(`people`)
        },
        H = [{
            key: `overview`,
            label: `Overview`
        }, {
            key: `people`,
            label: `People`,
            badge: A ? String(A.kpis.headcount) : void 0
        }, {
            key: `org`,
            label: `Org Chart`
        }, {
            key: `lifecycle`,
            label: `Lifecycle`,
            badge: M ? String(M) : void 0,
            badgeCls: `d2-stab-amber`
        }, ...a ? [{
            key: `joiners`,
            label: `Joiners`
        }] : [], {
            key: `insights`,
            label: `Insights`
        }, ...c ? [{
            key: `intelligence`,
            label: `✦ Intelligence`
        }] : [], ...u ? [{
            key: `verify`,
            label: `Verify`
        }] : [], {
            key: `settings`,
            label: `Settings`
        }];
    return (0, J.jsxs)(`div`, {
        className: `role-panel active`,
        id: `d2-admin`,
        children: [(0, J.jsxs)(`div`, {
            className: `d2-hdr`,
            children: [(0, J.jsxs)(`div`, {
                className: `d2-hdr-top`,
                children: [(0, J.jsxs)(`div`, {
                    className: `d2-title`,
                    children: [(0, J.jsx)(`h2`, {
                        children: `People`
                    }), A && (0, J.jsxs)(`p`, {
                        children: [`· `, A.kpis.headcount, ` employees · `, A.by_department.filter(e => e.name !== `Unassigned`).length, ` departments · `, A.by_location.filter(e => e.name !== `Unassigned`).length, ` locations`]
                    })]
                }), (0, J.jsxs)(`div`, {
                    className: `d2-hdr-actions`,
                    children: [A && (0, J.jsxs)(`div`, {
                        style: {
                            background: `rgba(91,91,255,.08)`,
                            border: `1px solid rgba(91,91,255,.2)`,
                            borderRadius: 10,
                            padding: `5px 10px`,
                            fontSize: 11.5
                        },
                        children: [(0, J.jsx)(`span`, {
                            style: {
                                color: `var(--accent)`,
                                fontWeight: 700
                            },
                            children: A.plan.name
                        }), ` · `, (0, J.jsx)(`b`, {
                            children: `${A.plan.used_seats}/${A.plan.total_seats}`
                        }), ` used · `, (0, J.jsx)(`b`, {
                            children: A.plan.available_seats
                        }), ` seats available`]
                    }), (0, J.jsx)(`button`, {
                        className: `btn bs bsm`,
                        title: A ? `${A.plan.available_seats} licenses available` : void 0,
                        onClick: () => y(!0),
                        children: `🎫 Purchase Licenses`
                    }), A && N && (0, J.jsxs)(`span`, {
                        title: `Employees who have signed in`,
                        style: {
                            display: `inline-flex`,
                            alignItems: `center`,
                            gap: 6,
                            fontSize: 11.5,
                            fontWeight: 700,
                            color: `var(--ink-muted)`,
                            background: `rgba(16,185,129,.10)`,
                            border: `1px solid rgba(16,185,129,.28)`,
                            borderRadius: 20,
                            padding: `5px 11px`
                        },
                        children: [`✓ `, r(P, 0), ` / `, r(I, 0), ` signed in`]
                    }), O && A && (0, J.jsx)(`button`, {
                        className: `btn bp bsm`,
                        title: N ? `Resend activation to employees who haven’t signed in` : `Send activation links to your whole team`,
                        onClick: () => S(!0),
                        children: N ? `↻ Resend Activation` : `🚀 Roll Out KredFlow`
                    }), k && (0, J.jsx)(`button`, {
                        className: `btn bp bsm`,
                        onClick: () => g(!0),
                        children: `+ Add Person`
                    })]
                })]
            }), (0, J.jsxs)(`div`, {
                className: `d2-subtab-row`,
                children: [(0, J.jsx)(`div`, {
                    className: `d2-subtabs`,
                    children: H.map(e => (0, J.jsxs)(`button`, {
                        className: `d2-stab${d===e.key?` active`:``}`,
                        onClick: () => f(e.key),
                        children: [e.label, e.badge && (0, J.jsx)(`span`, {
                            className: `d2-stab-n${e.badgeCls?` `+e.badgeCls:``}`,
                            children: e.badge
                        })]
                    }, e.key))
                }), A && d === `people` && (0, J.jsxs)(`span`, {
                    className: `d2-peoplestats`,
                    children: [(0, J.jsxs)(`span`, {
                        className: `d2-an-item`,
                        children: [(0, J.jsx)(`span`, {
                            className: `d2-an-ic`,
                            style: {
                                background: `rgba(14,165,233,.12)`,
                                color: `#0ea5e9`
                            },
                            children: `📱`
                        }), `Mobile Users `, (0, J.jsx)(`span`, {
                            className: `d2-an-val`,
                            children: A.signed_in_stats.mobile_users
                        })]
                    }), (0, J.jsxs)(`span`, {
                        className: `d2-an-item`,
                        children: [(0, J.jsx)(`span`, {
                            className: `d2-an-ic`,
                            style: {
                                background: `rgba(16,185,129,.12)`,
                                color: `#10b981`
                            },
                            children: `✓`
                        }), `Signed In `, (0, J.jsx)(`span`, {
                            className: `d2-an-val`,
                            children: A.signed_in_stats.signed_in
                        })]
                    }), (0, J.jsxs)(`span`, {
                        className: `d2-an-item`,
                        children: [(0, J.jsx)(`span`, {
                            className: `d2-an-ic`,
                            style: {
                                background: `rgba(245,158,11,.14)`,
                                color: `#d97706`
                            },
                            children: `🌙`
                        }), `Not Signed In `, (0, J.jsx)(`span`, {
                            className: `d2-an-val`,
                            children: A.signed_in_stats.not_signed_in
                        })]
                    })]
                })]
            })]
        }), (0, J.jsx)(Yx, {
            enabled: O && (d === `overview` || d === `people`)
        }), d === `overview` && (0, J.jsx)(qw, {
            onTabChange: f,
            onOpenPeople: V
        }), d === `people` && (0, J.jsx)(Jw, {
            initialSearch: e,
            initialDept: p.dept,
            initialLoc: p.loc,
            onAddPerson: k ? () => g(!0) : void 0,
            showBanner: O && !!A && !N && !T,
            onRollout: () => S(!0),
            onDismissBanner: () => E(!0)
        }), d === `org` && (0, J.jsx)(Yw, {
            onTabChange: f
        }), d === `lifecycle` && (0, J.jsx)(Qw, {}), d === `joiners` && (0, J.jsx)(`div`, {
            className: `screen active`,
            id: `d2-admin-joiners`,
            children: (0, J.jsx)(Iw, {
                tab: o,
                onTab: s
            })
        }), d === `insights` && (0, J.jsx)(tT, {}), d === `intelligence` && (0, J.jsx)(`div`, {
            className: `screen active`,
            id: `d2-admin-intelligence`,
            children: (0, J.jsx)(Kx, {})
        }), d === `verify` && u && (0, J.jsx)(NS, {}), d === `settings` && (0, J.jsx)(rT, {}), h && (0, J.jsx)(Mx, {
            onClose: () => g(!1)
        }), _ && (0, J.jsx)(Px, {
            onClose: () => y(!1)
        }), b && (0, J.jsx)(Ix, {
            resend: N,
            total: I,
            notSigned: F,
            sending: z,
            onClose: () => S(!1),
            onConfirm: B
        })]
    })
}
var aT = [{
        key: `dept`,
        label: `Department`
    }, {
        key: `role`,
        label: `Designation`
    }, {
        key: `grade`,
        label: `Grade`
    }, {
        key: `mgr`,
        label: `Employee Manager`
    }, {
        key: `email`,
        label: `Email`
    }, {
        key: `phone`,
        label: `Phone`
    }, {
        key: `loc`,
        label: `Location`
    }, {
        key: `doj`,
        label: `Date of Joining`
    }],
    oT = new Set([`dept`, `role`, `grade`, `mgr`, `email`, `phone`, `doj`]);

function sT({
    anchor: e,
    visible: t,
    onToggle: n,
    onClose: r
}) {
    let i = (0, q.useRef)(null);
    (0, q.useEffect)(() => {
        function e(e) {
            i.current && !i.current.contains(e.target) && r()
        }
        let t = setTimeout(() => document.addEventListener(`mousedown`, e), 0);
        return () => {
            clearTimeout(t), document.removeEventListener(`mousedown`, e)
        }
    }, [r]);
    let a = Math.max(12, Math.min(e.left - 230, window.innerWidth - 244));
    return (0, J.jsxs)(`div`, {
        className: `qa-menu dir-col-menu`,
        ref: i,
        style: {
            position: `fixed`,
            top: e.top,
            left: a
        },
        children: [(0, J.jsx)(`div`, {
            className: `dir-col-hd`,
            children: `Choose Columns`
        }), (0, J.jsx)(`div`, {
            className: `dir-col-note`,
            children: `ID, Employee, Status & Action are pinned and always shown.`
        }), aT.map(e => (0, J.jsxs)(`label`, {
            className: `dir-col-item`,
            children: [(0, J.jsx)(`input`, {
                type: `checkbox`,
                checked: t.has(e.key),
                onChange: t => n(e.key, t.target.checked)
            }), (0, J.jsx)(`span`, {
                children: e.label
            })]
        }, e.key))]
    })
}
var cT = {
    act: `cp`,
    onb: `cn`,
    pre: `cw`,
    not: `cl`,
    ext: `ci`
};

function lT(e) {
    let t = 0;
    for (let n = 0; n < e.length; n++) t = t * 31 + e.charCodeAt(n) >>> 0;
    return t % 10
}

function uT({
    data: e,
    options: t,
    state: n,
    onStateChange: r,
    rowCount: i,
    searchable: a,
    searchPlaceholder: o,
    toolbarLeading: s,
    toolbarActions: c,
    toolbarTrailing: l,
    selectionActions: u,
    onSelectionModelChange: d
}) {
    let {
        open: f
    } = Jn(), [p, m] = (0, q.useState)(() => new Set(oT)), [h, g] = (0, q.useState)(null), _ = n != null && r != null, [v, y] = (0, q.useState)(140);
    (0, q.useEffect)(() => {
        function e() {
            let e = document.querySelector(`#view-directory2 .d2-hdr`);
            if (!e) return;
            let t = getComputedStyle(e).position === `sticky` ? e.getBoundingClientRect().bottom : document.getElementById(`content`) ?.getBoundingClientRect().top ?? 0;
            y(Math.round(Math.max(0, t)))
        }
        e();
        let t = setTimeout(e, 120);
        return window.addEventListener(`resize`, e), () => {
            clearTimeout(t), window.removeEventListener(`resize`, e)
        }
    }, []);

    function b(e, t) {
        m(n => {
            let r = new Set(n);
            return t ? r.add(e) : r.delete(e), r
        })
    }

    function x(e) {
        e.stopPropagation();
        let t = e.currentTarget.getBoundingClientRect();
        g(e => e ? null : {
            top: t.bottom + 6,
            left: t.right
        })
    }
    return (0, J.jsxs)(`div`, {
        className: `dir-list-view`,
        children: [(0, J.jsx)(T, {
            columns: (0, q.useMemo)(() => {
                let e = e => e && e.length ? {
                        type: `select`,
                        multi: !0,
                        options: e.map(e => ({
                            label: e,
                            value: e
                        }))
                    } : void 0,
                    n = e => e ? (0, J.jsx)(`span`, {
                        style: {
                            fontSize: 12.5,
                            color: `var(--ink-muted)`
                        },
                        children: e
                    }) : (0, J.jsx)(`span`, {
                        style: {
                            color: `var(--ink-muted)`
                        },
                        children: `—`
                    }),
                    r = {
                        dept: {
                            key: `dept`,
                            label: (0, J.jsx)(`span`, {
                                style: {
                                    whiteSpace: `nowrap`
                                },
                                children: `Department`
                            }),
                            width: 168,
                            sortable: !0,
                            filter: e(t ?.dept)
                        },
                        role: {
                            key: `role`,
                            label: (0, J.jsx)(`span`, {
                                style: {
                                    whiteSpace: `nowrap`
                                },
                                children: `Designation`
                            }),
                            width: 176,
                            sortable: !0,
                            filter: e(t ?.role)
                        },
                        grade: {
                            key: `grade`,
                            label: `Grade`,
                            width: 100,
                            sortable: !0,
                            filter: e(t ?.grade),
                            render: e => e.grade ? (0, J.jsx)(`span`, {
                                style: {
                                    background: `rgba(91,91,255,.1)`,
                                    color: `var(--accent)`,
                                    fontSize: 11,
                                    padding: `2px 8px`,
                                    borderRadius: 8,
                                    fontWeight: 600
                                },
                                children: e.grade
                            }) : (0, J.jsx)(`span`, {
                                style: {
                                    color: `var(--ink-muted)`
                                },
                                children: `—`
                            })
                        },
                        mgr: {
                            key: `mgr`,
                            label: `Employee Manager`,
                            width: 180,
                            sortable: !0,
                            render: e => e.mgrName ? (0, J.jsxs)(`div`, {
                                style: {
                                    display: `flex`,
                                    alignItems: `center`,
                                    gap: 6
                                },
                                children: [e.mgrLogo ? (0, J.jsx)(`div`, {
                                    className: `av av-sm`,
                                    style: {
                                        width: 22,
                                        height: 22,
                                        flexShrink: 0,
                                        backgroundImage: `url(${e.mgrLogo})`,
                                        backgroundSize: `cover`,
                                        backgroundPosition: `center`
                                    }
                                }) : (0, J.jsx)(`div`, {
                                    className: `av av-sm av${lT(e.mgrName)}`,
                                    style: {
                                        width: 22,
                                        height: 22,
                                        fontSize: 9
                                    },
                                    children: Pt(e.mgrName)
                                }), (0, J.jsx)(`span`, {
                                    style: {
                                        fontSize: 12.5
                                    },
                                    children: e.mgrName
                                })]
                            }) : (0, J.jsx)(`span`, {
                                style: {
                                    color: `var(--ink-muted)`
                                },
                                children: `—`
                            })
                        },
                        email: {
                            key: `email`,
                            label: `Email`,
                            width: 200,
                            sortable: !0,
                            render: e => n(e.email)
                        },
                        phone: {
                            key: `phone`,
                            label: `Phone`,
                            width: 140,
                            sortable: !0,
                            render: e => n(e.phone)
                        },
                        loc: {
                            key: `loc`,
                            label: `Location`,
                            width: 130,
                            sortable: !0,
                            filter: e(t ?.loc),
                            render: e => n(e.loc)
                        },
                        doj: {
                            key: `doj`,
                            label: `Date of Joining`,
                            width: 140,
                            sortable: !0,
                            render: e => n(e.doj ?? ``)
                        }
                    };
                return [{
                    key: `select`,
                    label: ``,
                    width: 44,
                    sticky: `left`,
                    headerCheckbox: !0
                }, {
                    key: `id`,
                    label: `ID`,
                    width: 108,
                    sticky: `left`,
                    sortable: !0,
                    render: e => (0, J.jsx)(`span`, {
                        style: {
                            fontSize: 12,
                            color: `var(--ink-muted)`,
                            fontWeight: 600
                        },
                        children: e.id
                    })
                }, {
                    key: `name`,
                    label: `Employee Name`,
                    width: 226,
                    sticky: `left`,
                    sortable: !0,
                    render: e => (0, J.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            gap: 9
                        },
                        children: [e.logo ? (0, J.jsx)(`div`, {
                            className: `av av-sm`,
                            style: {
                                flexShrink: 0,
                                backgroundImage: `url(${e.logo})`,
                                backgroundSize: `cover`,
                                backgroundPosition: `center`
                            }
                        }) : (0, J.jsx)(`div`, {
                            className: `av av-sm av${e.av}`,
                            style: {
                                flexShrink: 0
                            },
                            children: Pt(e.name)
                        }), (0, J.jsxs)(`div`, {
                            style: {
                                minWidth: 0,
                                flex: 1
                            },
                            children: [(0, J.jsx)(`div`, {
                                style: {
                                    fontWeight: 500,
                                    fontSize: 13,
                                    overflow: `hidden`,
                                    textOverflow: `ellipsis`,
                                    whiteSpace: `nowrap`
                                },
                                title: e.name,
                                children: e.name
                            }), (0, J.jsx)(`div`, {
                                style: {
                                    fontSize: 11,
                                    color: `var(--ink-muted)`,
                                    overflow: `hidden`,
                                    textOverflow: `ellipsis`,
                                    whiteSpace: `nowrap`
                                },
                                title: e.role || void 0,
                                children: e.role || `—`
                            })]
                        })]
                    })
                }, ...[`dept`, `role`, `grade`, `mgr`, `email`, `phone`, `loc`, `doj`].filter(e => p.has(e)).map(e => r[e]), {
                    key: `life`,
                    label: `Status`,
                    width: 128,
                    sticky: `right`,
                    sortable: !0,
                    render: e => (0, J.jsx)(`span`, {
                        className: `chip ${cT[e.life]}`,
                        style: {
                            fontSize: 11
                        },
                        children: Gt[e.life]
                    })
                }, {
                    key: `action`,
                    label: `Action`,
                    width: 118,
                    sticky: `right`,
                    render: e => (0, J.jsxs)(`div`, {
                        className: `d2-row-actions`,
                        children: [(0, J.jsx)(`button`, {
                            className: `d2-person-act`,
                            title: `View profile`,
                            onClick: () => f(e),
                            children: `↗`
                        }), M(`peoplexp.v2`) && (0, J.jsx)(`button`, {
                            className: `d2-person-act`,
                            title: `Message`,
                            onClick: () => {
                                window.location.href = `/peoplexp`
                            },
                            children: `💬`
                        })]
                    })
                }]
            }, [t, f, p]),
            data: e,
            rowKey: e => e.uu,
            stickyHeader: !0,
            stickyTop: v,
            searchable: a,
            searchPlaceholder: o,
            toolbarLeading: s,
            toolbarActions: (0, J.jsxs)(J.Fragment, {
                children: [c, (0, J.jsx)(`button`, {
                    className: `btn bs bsm k2-bar-ico`,
                    title: `Choose columns`,
                    "aria-label": `Choose columns`,
                    onClick: x,
                    children: `⊞`
                })]
            }),
            toolbarTrailing: l,
            densityToggle: !0,
            densityStorageKey: `dir-people-density`,
            selectionBar: !0,
            selectionActions: u,
            onSelectionModelChange: d,
            ..._ ? {
                dataMode: `server`,
                rowCount: i ?? 0,
                state: n,
                onStateChange: r
            } : {}
        }), h && (0, J.jsx)(sT, {
            anchor: h,
            visible: p,
            onToggle: b,
            onClose: () => g(null)
        })]
    })
}
var dT = [{
    label: `ID`,
    get: e => e.id
}, {
    label: `Employee`,
    get: e => e.name
}, {
    label: `Department`,
    get: e => e.dept
}, {
    label: `Designation`,
    get: e => e.role
}, {
    label: `Grade`,
    get: e => e.grade
}, {
    label: `Manager`,
    get: e => e.mgrName ?? ``
}, {
    label: `Email`,
    get: e => e.email
}, {
    label: `Phone`,
    get: e => e.phone
}, {
    label: `Location`,
    get: e => e.loc
}, {
    label: `Date of Joining`,
    get: e => e.doj ?? ``
}, {
    label: `Status`,
    get: e => Gt[e.life]
}];

function fT(e) {
    return /[",\n]/.test(e) ? `"${e.replace(/"/g,`""`)}"` : e
}

function pT(e, t) {
    let n = dT.map(e => fT(e.label)).join(`,`),
        r = e.map(e => dT.map(t => fT(t.get(e))).join(`,`)).join(`
`),
        i = new Blob([n + `
` + r], {
            type: `text/csv;charset=utf-8;`
        }),
        a = URL.createObjectURL(i),
        o = document.createElement(`a`);
    return o.href = a, o.download = `directory_${t}_${e.length}.csv`, document.body.appendChild(o), o.click(), o.remove(), setTimeout(() => URL.revokeObjectURL(a), 1e3), e.length
}

function mT(e) {
    return `directory:savedView:employee:${e}`
}

function hT(e) {
    try {
        let t = localStorage.getItem(mT(e));
        return t ? JSON.parse(t) : null
    } catch {
        return null
    }
}

function gT({
    initialSearch: e
}) {
    let {
        toast: t
    } = w(), {
        user: n
    } = x(), r = n ?.id ?? `guest`, i = (0, q.useMemo)(() => hT(r), [r]), [a, o] = (0, q.useState)(() => ({ ...A(25),
        search: e ?? i ?.search ?? ``,
        filters: i ?.filters ?? {},
        sort: i ?.sort ?? null,
        pageSize: i ?.pageSize ?? 25
    })), [s, c] = (0, q.useState)(null), [l, u] = (0, q.useState)(() => Qn(i ?.conds)), {
        data: d,
        isLoading: f,
        isError: p
    } = at((0, q.useMemo)(() => it(a, {
        search: a.search
    }), [a])), m = (0, q.useMemo)(() => (d ?.employees ?? []).map(ie), [d]), h = d ?.pagination.total_records ?? 0, g = (0, q.useMemo)(() => d && {
        dept: d.directory_filters.department,
        role: d.directory_filters.designation,
        grade: d.directory_filters.grade,
        loc: d.directory_filters.location
    }, [d]), _ = (0, q.useMemo)(() => ({
        dept: d ?.directory_filters.department ?? [],
        role: d ?.directory_filters.designation ?? [],
        grade: d ?.directory_filters.grade ?? [],
        loc: d ?.directory_filters.location ?? []
    }), [d]);

    function v(e) {
        let t = e.currentTarget.getBoundingClientRect();
        c(e => e ? null : {
            top: t.bottom + 6,
            left: t.left
        })
    }

    function y(e) {
        u(e), c(null);
        let t = {};
        for (let n of e) n.value && (t[n.field] ??= []).push(n.value);
        o(e => ({ ...e,
            filters: t,
            page: 0
        }))
    }

    function b() {
        let e = pT(m, `filtered`);
        t({
            title: `Export`,
            message: `Exported ${e} employee${e===1?``:`s`} to CSV`,
            variant: `success`
        })
    }

    function S() {
        let e = {
            search: a.search,
            filters: a.filters,
            sort: a.sort,
            pageSize: a.pageSize,
            conds: l
        };
        localStorage.setItem(mT(r), JSON.stringify(e)), t({
            title: `View saved`,
            message: `Your search, filters, and sort will be restored next time you open Directory.`,
            variant: `success`
        })
    }
    let C = (0, J.jsxs)(J.Fragment, {
        children: [(0, J.jsxs)(`button`, {
            className: `btn bs bsm${l.length?` k2-bar-active`:``}`,
            onClick: v,
            children: [`⨁ Filter`, l.length ? ` (${l.length})` : ``]
        }), (0, J.jsx)(`button`, {
            className: `btn bs bsm k2-bar-ico`,
            title: `Export`,
            onClick: b,
            children: `⬇`
        })]
    });
    return (0, J.jsxs)(J.Fragment, {
        children: [p && (0, J.jsx)(`div`, {
            className: `d2-card`,
            style: {
                textAlign: `center`,
                color: `var(--danger)`
            },
            children: `Failed to load employees.`
        }), f && !d && (0, J.jsx)(mt, {
            rows: 10
        }), !p && d && (0, J.jsx)(uT, {
            data: m,
            options: g || void 0,
            state: a,
            onStateChange: o,
            rowCount: h,
            searchable: !0,
            searchPlaceholder: `Search by name, employee no, department, location…`,
            toolbarActions: C,
            toolbarTrailing: (0, J.jsx)(`button`, {
                className: `btn bs bsm k2-bar-ico`,
                title: `Save view`,
                onClick: S,
                children: `★`
            })
        }), s && (0, J.jsx)(er, {
            anchor: s,
            options: _,
            value: l,
            onApply: y,
            onClose: () => c(null)
        })]
    })
}

function _T() {
    return u({
        queryKey: [`directory`, `me`],
        queryFn: async () => {
            let e = await f(`/kapi/v1/company/directory/me/`);
            return qe.parse(e.data)
        },
        staleTime: 3e5
    })
}
var vT = [`team`, `network`, `coverage`, `org`, `directory`];

function yT(e) {
    let t = 0;
    for (let n = 0; n < e.length; n++) t = t * 31 + e.charCodeAt(n) >>> 0;
    return t % 10
}

function bT(e) {
    return {
        id: e.employee_number || e.uu,
        uu: e.uu,
        name: e.name,
        dept: e.department,
        role: e.designation,
        loc: e.location,
        grade: ``,
        presence: `away`,
        life: `act`,
        skills: [],
        tenure: Se(e.date_of_join),
        av: yT(e.uu),
        email: e.email || ``,
        phone: e.phone || ``,
        mgr: null
    }
}

function xT() {
    let {
        toast: e
    } = w(), [t, n] = (0, q.useState)(`grid`), {
        data: r,
        isLoading: i,
        isError: a
    } = _T();
    if (i) return (0, J.jsx)(`div`, {
        className: `screen active`,
        id: `d2-manager-team`,
        children: (0, J.jsx)(dt, {
            count: 6
        })
    });
    if (a || !r ?.is_employee) return (0, J.jsx)(`div`, {
        className: `screen active`,
        id: `d2-manager-team`,
        children: (0, J.jsx)(`div`, {
            className: `d2-card`,
            style: {
                textAlign: `center`,
                color: `var(--ink-muted)`
            },
            children: `No team data available.`
        })
    });
    let o = r.reportees ?? [],
        s = o.map(bT);
    return (0, J.jsxs)(`div`, {
        className: `screen active`,
        id: `d2-manager-team`,
        children: [(0, J.jsxs)(`div`, {
            className: `d2-kpi-row`,
            style: {
                gridTemplateColumns: `repeat(2,1fr)`
            },
            children: [(0, J.jsxs)(`div`, {
                className: `d2-kpi`,
                children: [(0, J.jsxs)(`div`, {
                    className: `d2-kpi-head`,
                    children: [(0, J.jsx)(`div`, {
                        className: `d2-kpi-icon`,
                        style: {
                            background: `rgba(91,91,255,.12)`,
                            color: `var(--accent)`
                        },
                        children: `👥`
                    }), (0, J.jsx)(`div`, {
                        className: `d2-kpi-lbl`,
                        children: `Team Size`
                    })]
                }), (0, J.jsx)(`div`, {
                    className: `d2-kpi-val`,
                    style: {
                        color: `var(--accent)`
                    },
                    children: o.length
                }), (0, J.jsx)(`div`, {
                    className: `d2-kpi-sub`,
                    children: `direct reports`
                })]
            }), (0, J.jsxs)(`div`, {
                className: `d2-kpi`,
                children: [(0, J.jsxs)(`div`, {
                    className: `d2-kpi-head`,
                    children: [(0, J.jsx)(`div`, {
                        className: `d2-kpi-icon`,
                        style: {
                            background: `rgba(138,77,255,.14)`,
                            color: `var(--accent-2)`
                        },
                        children: `🪴`
                    }), (0, J.jsx)(`div`, {
                        className: `d2-kpi-lbl`,
                        children: `Manager`
                    })]
                }), (0, J.jsx)(`div`, {
                    className: `d2-kpi-val`,
                    style: {
                        color: `var(--accent-2)`,
                        fontSize: 18
                    },
                    children: r.manager ?.name ?? `—`
                }), (0, J.jsx)(`div`, {
                    className: `d2-kpi-sub`,
                    children: r.manager ?.designation ?? `top of chart`
                })]
            })]
        }), o.length === 0 ? (0, J.jsx)(`div`, {
            className: `d2-card`,
            style: {
                textAlign: `center`,
                color: `var(--ink-muted)`
            },
            children: `You have no direct reports on record.`
        }) : (0, J.jsxs)(J.Fragment, {
            children: [(0, J.jsxs)(`div`, {
                className: `d2-filter-row`,
                children: [(0, J.jsx)(`button`, {
                    className: `d2-fchip on`,
                    children: `All`
                }), (0, J.jsxs)(`div`, {
                    className: `d2-tog`,
                    style: {
                        marginLeft: `auto`
                    },
                    children: [(0, J.jsxs)(`button`, {
                        className: `d2-tog-btn${t===`grid`?` active`:``}`,
                        onClick: () => n(`grid`),
                        children: [(0, J.jsxs)(`svg`, {
                            fill: `none`,
                            stroke: `currentColor`,
                            strokeWidth: `2`,
                            viewBox: `0 0 16 16`,
                            children: [(0, J.jsx)(`rect`, {
                                height: `5`,
                                width: `5`,
                                x: `2`,
                                y: `2`
                            }), (0, J.jsx)(`rect`, {
                                height: `5`,
                                width: `5`,
                                x: `9`,
                                y: `2`
                            }), (0, J.jsx)(`rect`, {
                                height: `5`,
                                width: `5`,
                                x: `2`,
                                y: `9`
                            }), (0, J.jsx)(`rect`, {
                                height: `5`,
                                width: `5`,
                                x: `9`,
                                y: `9`
                            })]
                        }), `Grid`]
                    }), (0, J.jsxs)(`button`, {
                        className: `d2-tog-btn${t===`list`?` active`:``}`,
                        onClick: () => n(`list`),
                        children: [(0, J.jsx)(`svg`, {
                            fill: `none`,
                            stroke: `currentColor`,
                            strokeWidth: `2`,
                            viewBox: `0 0 16 16`,
                            children: (0, J.jsx)(`path`, {
                                d: `M3 4h10M3 8h10M3 12h10`
                            })
                        }), `List`]
                    })]
                })]
            }), t === `grid` ? (0, J.jsx)(`div`, {
                className: `d2-grid`,
                children: s.map(e => (0, J.jsx)(Xn, {
                    p: e
                }, e.id))
            }) : (0, J.jsxs)(J.Fragment, {
                children: [(0, J.jsx)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 6,
                        justifyContent: `flex-end`,
                        marginBottom: 10
                    },
                    children: (0, J.jsx)(`button`, {
                        className: `btn bs bsm`,
                        onClick: () => {
                            let t = pT(s, `all`);
                            e({
                                title: `Export`,
                                message: t ? `Exported ${t} team member${t===1?``:`s`} to CSV` : `No team to export`,
                                variant: t ? `success` : `info`
                            })
                        },
                        children: `⬇ Export`
                    })
                }), (0, J.jsx)(uT, {
                    data: s
                })]
            })]
        })]
    })
}

function ST({
    id: e,
    icon: t,
    title: n,
    note: r
}) {
    return (0, J.jsx)(`div`, {
        className: `screen active`,
        id: e,
        children: (0, J.jsxs)(`div`, {
            className: `d2-card`,
            style: {
                textAlign: `center`,
                padding: `52px 20px`
            },
            children: [(0, J.jsx)(`div`, {
                style: {
                    fontSize: 34,
                    marginBottom: 10
                },
                children: t
            }), (0, J.jsx)(`div`, {
                style: {
                    fontSize: 15,
                    fontWeight: 800,
                    letterSpacing: `-.01em`
                },
                children: n
            }), (0, J.jsx)(`div`, {
                style: {
                    fontSize: 12.5,
                    color: `var(--ink-muted)`,
                    marginTop: 6,
                    maxWidth: 360,
                    marginInline: `auto`
                },
                children: r
            }), (0, J.jsx)(`span`, {
                className: `d2-pill`,
                style: {
                    marginTop: 14,
                    display: `inline-block`
                },
                children: `Coming soon`
            })]
        })
    })
}

function CT() {
    return (0, J.jsx)(`div`, {
        className: `screen active`,
        id: `d2-manager-org`,
        children: (0, J.jsx)(hx, {})
    })
}

function wT({
    initialQuery: e
}) {
    return (0, J.jsxs)(`div`, {
        className: `screen active`,
        id: `d2-manager-directory`,
        children: [(0, J.jsxs)(`div`, {
            style: {
                marginBottom: 12
            },
            children: [(0, J.jsx)(`div`, {
                style: {
                    fontSize: 15,
                    fontWeight: 800,
                    letterSpacing: `-.01em`
                },
                children: `🗂 Employee Directory`
            }), (0, J.jsx)(`div`, {
                style: {
                    fontSize: 12.5,
                    color: `var(--ink-muted)`
                },
                children: `Browse the full company directory. Field-level access is governed by your role & permissions.`
            })]
        }), (0, J.jsx)(gT, {
            initialSearch: e
        })]
    })
}

function TT({
    initialQuery: e,
    initialView: t
}) {
    let {
        toast: n
    } = w(), r = j(`peoplexp.v2`), [i, a] = (0, q.useState)(vT.includes(t) ? t : e ? `directory` : `team`);
    return (0, J.jsxs)(`div`, {
        className: `role-panel active`,
        id: `d2-manager`,
        children: [(0, J.jsxs)(`div`, {
            className: `d2-hdr`,
            children: [(0, J.jsxs)(`div`, {
                className: `d2-hdr-top`,
                children: [(0, J.jsxs)(`div`, {
                    className: `d2-title`,
                    children: [(0, J.jsx)(`h2`, {
                        children: `My Team & Network`
                    }), (0, J.jsx)(`p`, {
                        children: `· Your reporting line & the company directory`
                    })]
                }), (0, J.jsxs)(`div`, {
                    className: `d2-hdr-actions`,
                    children: [(0, J.jsx)(`button`, {
                        className: `btn bs bsm`,
                        onClick: () => n({
                            title: `1:1s`,
                            message: `Schedule 1:1`,
                            variant: `info`
                        }),
                        children: `📅 1:1s`
                    }), r && (0, J.jsx)(`button`, {
                        className: `btn bp bsm`,
                        onClick: () => {
                            window.location.href = `/peoplexp`
                        },
                        children: `✨ Recognize`
                    })]
                })]
            }), (0, J.jsx)(`div`, {
                className: `d2-subtabs`,
                children: [{
                    key: `team`,
                    label: `My Team`
                }, {
                    key: `network`,
                    label: `Network`
                }, {
                    key: `coverage`,
                    label: `Coverage`
                }, {
                    key: `org`,
                    label: `Org Chart`
                }, {
                    key: `directory`,
                    label: `Directory`
                }].map(e => (0, J.jsx)(`button`, {
                    className: `d2-stab${i===e.key?` active`:``}`,
                    onClick: () => a(e.key),
                    children: e.label
                }, e.key))
            })]
        }), i === `team` && (0, J.jsx)(xT, {}), i === `network` && (0, J.jsx)(ST, {
            id: `d2-manager-network`,
            icon: `🔎`,
            title: `Network`,
            note: `Cross-team collaboration insights and the expert finder are on the way.`
        }), i === `coverage` && (0, J.jsx)(ST, {
            id: `d2-manager-coverage`,
            icon: `🛡`,
            title: `Coverage`,
            note: `Skill coverage maps and vacation overlap risk are on the way.`
        }), i === `org` && (0, J.jsx)(CT, {}), i === `directory` && (0, J.jsx)(wT, {
            initialQuery: e
        })]
    })
}

function ET(e) {
    let t = 0;
    for (let n = 0; n < e.length; n++) t = t * 31 + e.charCodeAt(n) >>> 0;
    return t % 10
}

function DT(e) {
    return {
        id: e.employee_number || e.uu,
        uu: e.uu,
        name: e.name,
        dept: e.department,
        role: e.designation,
        loc: e.location,
        grade: ``,
        presence: `away`,
        life: `act`,
        skills: [],
        tenure: Se(e.date_of_join),
        av: ET(e.uu),
        email: e.email || ``,
        phone: e.phone || ``,
        mgr: null
    }
}

function OT({
    onOpenNotable: e
}) {
    let [t, n] = (0, q.useState)(``), [r, i] = (0, q.useState)(``), [a, o] = (0, q.useState)(``);
    (0, q.useEffect)(() => {
        let e = setTimeout(() => i(t), 350);
        return () => clearTimeout(e)
    }, [t]);
    let {
        data: s,
        isLoading: c,
        isError: l
    } = at((0, q.useMemo)(() => ({
        page: 1,
        page_size: 24,
        search: r || void 0,
        filters: a ? {
            department: [a]
        } : {}
    }), [r, a])), u = (0, q.useMemo)(() => (s ?.employees ?? []).map(ie), [s]), d = [`All`, ...s ?.directory_filters.department ?? []];
    return (0, J.jsxs)(`div`, {
        className: `screen active`,
        id: `d2-employee-discover`,
        children: [(0, J.jsxs)(`div`, {
            className: `d2-uni`,
            children: [(0, J.jsx)(`div`, {
                className: `d2-uni-icon`,
                children: `✦`
            }), (0, J.jsx)(`input`, {
                placeholder: `Find anyone · name, department, location…`,
                type: `text`,
                value: t,
                onChange: e => n(e.target.value)
            }), (0, J.jsx)(`span`, {
                className: `d2-uni-hint`,
                children: `⌘K`
            })]
        }), (0, J.jsxs)(`div`, {
            className: `d2-qa`,
            style: {
                marginBottom: 14
            },
            children: [(0, J.jsxs)(`button`, {
                className: `d2-qa-btn`,
                onClick: e,
                children: [(0, J.jsx)(`div`, {
                    className: `d2-qa-icon`,
                    style: {
                        background: `rgba(22,163,74,.14)`,
                        color: `var(--success)`
                    },
                    children: `🌱`
                }), (0, J.jsx)(`div`, {
                    className: `d2-qa-title`,
                    children: `New Joiners`
                }), (0, J.jsx)(`div`, {
                    className: `d2-qa-sub`,
                    children: `last 30 days`
                })]
            }), (0, J.jsxs)(`button`, {
                className: `d2-qa-btn`,
                onClick: e,
                children: [(0, J.jsx)(`div`, {
                    className: `d2-qa-icon`,
                    style: {
                        background: `rgba(236,72,153,.14)`,
                        color: `#be185d`
                    },
                    children: `🎉`
                }), (0, J.jsx)(`div`, {
                    className: `d2-qa-title`,
                    children: `Celebrations`
                }), (0, J.jsx)(`div`, {
                    className: `d2-qa-sub`,
                    children: `this week`
                })]
            })]
        }), (0, J.jsx)(`div`, {
            className: `d2-filter-row`,
            children: d.map(e => (0, J.jsx)(`button`, {
                className: `d2-fchip${a===e||!a&&e===`All`?` on`:``}`,
                onClick: () => o(e === `All` ? `` : e),
                children: e
            }, e))
        }), l && (0, J.jsx)(`div`, {
            className: `d2-card`,
            style: {
                textAlign: `center`,
                color: `var(--danger)`
            },
            children: `Failed to load.`
        }), c && !s ? (0, J.jsx)(dt, {
            count: 12
        }) : (0, J.jsx)(`div`, {
            className: `d2-grid`,
            children: u.map(e => (0, J.jsx)(Xn, {
                p: e
            }, e.id))
        })]
    })
}

function kT({
    b: e
}) {
    let {
        toast: t
    } = w();
    return (0, J.jsxs)(`div`, {
        className: `d2-row`,
        onClick: () => t({
            title: e.name,
            message: `${e.designation||`—`}${e.department?` · `+e.department:``}`,
            variant: `info`
        }),
        style: {
            cursor: `pointer`
        },
        children: [e.logo ? (0, J.jsx)(`img`, {
            className: `av av-sm`,
            src: e.logo,
            alt: e.name,
            style: {
                objectFit: `cover`
            }
        }) : (0, J.jsx)(`div`, {
            className: `av av-sm av${ET(e.uu)}`,
            children: Pt(e.name)
        }), (0, J.jsxs)(`div`, {
            style: {
                flex: 1
            },
            children: [(0, J.jsx)(`div`, {
                style: {
                    fontWeight: 600,
                    fontSize: 13
                },
                children: e.name
            }), (0, J.jsxs)(`div`, {
                style: {
                    fontSize: 11.5,
                    color: `var(--ink-muted)`
                },
                children: [e.designation || `—`, e.department ? ` · ` + e.department : ``]
            })]
        })]
    })
}

function AT({
    title: e,
    b: t,
    action: n
}) {
    return (0, J.jsxs)(`div`, {
        className: `d2-card`,
        children: [(0, J.jsx)(`div`, {
            className: `d2-card-title`,
            children: (0, J.jsx)(`span`, {
                children: e
            })
        }), t ? (0, J.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 14,
                alignItems: `center`,
                padding: `10px 0`
            },
            children: [t.logo ? (0, J.jsx)(`img`, {
                className: `av av-lg`,
                src: t.logo,
                alt: t.name,
                style: {
                    objectFit: `cover`
                }
            }) : (0, J.jsx)(`div`, {
                className: `av av-lg av${ET(t.uu)}`,
                children: Pt(t.name)
            }), (0, J.jsxs)(`div`, {
                style: {
                    flex: 1
                },
                children: [(0, J.jsx)(`div`, {
                    style: {
                        fontSize: 14,
                        fontWeight: 700
                    },
                    children: t.name
                }), (0, J.jsxs)(`div`, {
                    style: {
                        fontSize: 12,
                        color: `var(--ink-muted)`
                    },
                    children: [t.designation || `—`, t.department ? ` · ` + t.department : ``]
                })]
            }), n]
        }) : (0, J.jsx)(`div`, {
            style: {
                fontSize: 12.5,
                color: `var(--ink-muted)`,
                padding: `10px 0`
            },
            children: `Not assigned.`
        })]
    })
}

function jT() {
    let {
        data: e,
        isLoading: t,
        isError: n
    } = _T();
    if (t) return (0, J.jsx)(`div`, {
        className: `screen active`,
        id: `d2-employee-mynetwork`,
        children: (0, J.jsx)(pt, {})
    });
    if (n || !e ?.is_employee) return (0, J.jsx)(`div`, {
        className: `screen active`,
        id: `d2-employee-mynetwork`,
        children: (0, J.jsx)(`div`, {
            className: `d2-card`,
            style: {
                textAlign: `center`,
                color: `var(--ink-muted)`
            },
            children: `No reporting context available.`
        })
    });
    let r = e.peers ?? [],
        i = e.reportees ?? [];
    return (0, J.jsxs)(`div`, {
        className: `screen active`,
        id: `d2-employee-mynetwork`,
        children: [(0, J.jsxs)(`div`, {
            className: `d2-2col`,
            children: [(0, J.jsx)(AT, {
                title: `👔 My Manager`,
                b: e.manager
            }), (0, J.jsx)(AT, {
                title: `🪴 Skip-level`,
                b: e.skip_level
            })]
        }), r.length > 0 && (0, J.jsxs)(`div`, {
            className: `d2-card`,
            style: {
                marginTop: 14
            },
            children: [(0, J.jsx)(`div`, {
                className: `d2-card-title`,
                children: (0, J.jsx)(`span`, {
                    children: `🤝 My Team (peers)`
                })
            }), (0, J.jsx)(`div`, {
                className: `d2-grid`,
                children: r.map(e => (0, J.jsx)(Xn, {
                    p: DT(e)
                }, e.uu))
            })]
        }), i.length > 0 && (0, J.jsxs)(`div`, {
            className: `d2-card`,
            style: {
                marginTop: 14
            },
            children: [(0, J.jsxs)(`div`, {
                className: `d2-card-title`,
                children: [(0, J.jsx)(`span`, {
                    children: `🔗 My Direct Reports`
                }), (0, J.jsx)(`span`, {
                    style: {
                        fontSize: 11.5,
                        color: `var(--ink-muted)`
                    },
                    children: i.length
                })]
            }), (0, J.jsx)(`div`, {
                className: `d2-list`,
                children: i.map(e => (0, J.jsx)(kT, {
                    b: e
                }, e.uu))
            })]
        }), r.length === 0 && i.length === 0 && (0, J.jsx)(`div`, {
            className: `d2-card`,
            style: {
                marginTop: 14,
                textAlign: `center`,
                color: `var(--ink-muted)`
            },
            children: `No peers or direct reports on record.`
        })]
    })
}

function MT() {
    let {
        toast: e
    } = w(), {
        data: t,
        isLoading: n,
        isError: r
    } = Lx();
    if (n) return (0, J.jsx)(`div`, {
        className: `screen active`,
        id: `d2-employee-notable`,
        children: (0, J.jsx)(pt, {})
    });
    if (r || !t) return (0, J.jsx)(`div`, {
        className: `screen active`,
        id: `d2-employee-notable`,
        children: (0, J.jsx)(`div`, {
            className: `d2-card`,
            style: {
                textAlign: `center`,
                color: `var(--danger)`
            },
            children: `Failed to load.`
        })
    });
    let i = t.new_joiners,
        a = t.celebrations;
    return (0, J.jsx)(`div`, {
        className: `screen active`,
        id: `d2-employee-notable`,
        children: (0, J.jsxs)(`div`, {
            className: `d2-2col`,
            children: [(0, J.jsxs)(`div`, {
                className: `d2-card`,
                children: [(0, J.jsx)(`div`, {
                    className: `d2-card-title`,
                    children: (0, J.jsx)(`span`, {
                        children: `🌱 New Joiners · last 30d`
                    })
                }), (0, J.jsxs)(`div`, {
                    className: `d2-note-list`,
                    children: [i.length === 0 && (0, J.jsx)(`div`, {
                        style: {
                            fontSize: 12,
                            color: `var(--ink-muted)`,
                            padding: `6px 0`
                        },
                        children: `No new joiners in the last 30 days.`
                    }), i.map(t => (0, J.jsxs)(`div`, {
                        className: `d2-note`,
                        style: {
                            cursor: `pointer`
                        },
                        onClick: () => e({
                            title: t.name,
                            message: `Say hi to ${t.name}!`,
                            variant: `info`
                        }),
                        children: [(0, J.jsx)(`div`, {
                            className: `av av-sm av${ET(t.uu)}`,
                            children: Pt(t.name)
                        }), (0, J.jsxs)(`div`, {
                            className: `d2-note-body`,
                            children: [(0, J.jsx)(`div`, {
                                className: `d2-note-name`,
                                children: t.name
                            }), (0, J.jsx)(`div`, {
                                className: `d2-note-sub`,
                                children: t.designation || `—`
                            })]
                        }), (0, J.jsx)(`button`, {
                            className: `btn bp bxs`,
                            onClick: n => {
                                n.stopPropagation(), e({
                                    title: `Hi sent!`,
                                    message: `Said hi to ${t.name}`,
                                    variant: `success`
                                })
                            },
                            children: `👋 Hi`
                        })]
                    }, t.uu))]
                })]
            }), (0, J.jsxs)(`div`, {
                className: `d2-card`,
                children: [(0, J.jsx)(`div`, {
                    className: `d2-card-title`,
                    children: (0, J.jsx)(`span`, {
                        children: `🎉 This Week's Celebrations`
                    })
                }), (0, J.jsxs)(`div`, {
                    className: `d2-note-list`,
                    children: [a.length === 0 && (0, J.jsx)(`div`, {
                        style: {
                            fontSize: 12,
                            color: `var(--ink-muted)`,
                            padding: `6px 0`
                        },
                        children: `No celebrations this week.`
                    }), a.map(t => {
                        let n = t.type === `birthday` ? `🎂 Birthday` : `🎉 ${t.years??``}${t.years?`-yr`:``} work anniversary`;
                        return (0, J.jsxs)(`div`, {
                            className: `d2-note`,
                            style: {
                                cursor: `pointer`
                            },
                            onClick: () => e({
                                title: t.name,
                                message: n,
                                variant: `info`
                            }),
                            children: [(0, J.jsx)(`div`, {
                                className: `av av-sm av${ET(t.uu)}`,
                                children: Pt(t.name)
                            }), (0, J.jsxs)(`div`, {
                                className: `d2-note-body`,
                                children: [(0, J.jsx)(`div`, {
                                    className: `d2-note-name`,
                                    children: t.name
                                }), (0, J.jsx)(`div`, {
                                    className: `d2-note-sub`,
                                    children: n
                                })]
                            })]
                        }, `${t.type}-${t.uu}`)
                    })]
                })]
            })]
        })
    })
}

function NT({
    initialQuery: e
}) {
    return (0, J.jsxs)(`div`, {
        className: `screen active`,
        id: `d2-employee-directory`,
        children: [(0, J.jsxs)(`div`, {
            style: {
                marginBottom: 12
            },
            children: [(0, J.jsx)(`div`, {
                style: {
                    fontSize: 15,
                    fontWeight: 800,
                    letterSpacing: `-.01em`
                },
                children: `🗂 Company Directory`
            }), (0, J.jsx)(`div`, {
                style: {
                    fontSize: 12.5,
                    color: `var(--ink-muted)`
                },
                children: `Find anyone across the company. The fields you can see are set by your role & permissions.`
            })]
        }), (0, J.jsx)(gT, {
            initialSearch: e
        })]
    })
}

function PT({
    initialQuery: e
}) {
    let t = o(),
        n = j(`peoplexp.v2`),
        [r, i] = (0, q.useState)(e ? `directory` : `discover`);
    return (0, J.jsxs)(`div`, {
        className: `role-panel active`,
        id: `d2-employee`,
        children: [(0, J.jsxs)(`div`, {
            className: `d2-hdr`,
            children: [(0, J.jsxs)(`div`, {
                className: `d2-hdr-top`,
                children: [(0, J.jsxs)(`div`, {
                    className: `d2-title`,
                    children: [(0, J.jsx)(`h2`, {
                        children: `People · Discover`
                    }), (0, J.jsx)(`p`, {
                        children: `· Find colleagues · share work · build network`
                    })]
                }), (0, J.jsxs)(`div`, {
                    className: `d2-hdr-actions`,
                    children: [(0, J.jsx)(`button`, {
                        className: `btn bs bsm`,
                        onClick: () => t({
                            to: `/my-profile`
                        }),
                        children: `✎ Edit profile`
                    }), n && (0, J.jsx)(`button`, {
                        className: `btn bp bsm`,
                        onClick: () => t({
                            to: `/peoplexp`
                        }),
                        children: `💬 Konnect`
                    })]
                })]
            }), (0, J.jsx)(`div`, {
                className: `d2-subtabs`,
                children: [{
                    key: `discover`,
                    label: `Discover`
                }, {
                    key: `mynetwork`,
                    label: `My Network`
                }, {
                    key: `notable`,
                    label: `New & Notable`
                }, {
                    key: `directory`,
                    label: `Directory`
                }].map(e => (0, J.jsx)(`button`, {
                    className: `d2-stab${r===e.key?` active`:``}`,
                    onClick: () => i(e.key),
                    children: e.label
                }, e.key))
            })]
        }), r === `discover` && (0, J.jsx)(OT, {
            onOpenNotable: () => i(`notable`)
        }), r === `mynetwork` && (0, J.jsx)(jT, {}), r === `notable` && (0, J.jsx)(MT, {}), r === `directory` && (0, J.jsx)(NT, {
            initialQuery: e
        })]
    })
}

function FT() {
    let {
        role: e
    } = g(), {
        user: t,
        isLoading: n
    } = x(), r = j(`directory.v2`), i = j(`directory.all`), a = j(`directory.managers`), {
        q: o,
        view: s,
        tab: c
    } = Ye.useSearch();
    if (n) return null;
    let l = t ?.actualRole ?? `employee`;
    if (!(l === `admin` || l === `ceo` || t ?.isMultiCompany || r && (l === `manager` ? i || a : i))) return window.location.href = `/dashboard`, null;
    let u = `${s??``}:${o??``}:${c??``}`,
        d;
    switch (e) {
        case `admin`:
        case `ceo`:
            d = (0, J.jsx)(iT, {
                initialQuery: o,
                initialView: s,
                initialJoinersTab: c
            }, u);
            break;
        case `manager`:
            d = (0, J.jsx)(TT, {
                initialQuery: o,
                initialView: s
            }, u);
            break;
        case `employee`:
            d = (0, J.jsx)(PT, {
                initialQuery: o
            }, u);
            break
    }
    return (0, J.jsx)(`div`, {
        id: `view-directory2`,
        className: `view active`,
        children: (0, J.jsx)(qn, {
            children: d
        })
    })
}
export {
    FT as component
};