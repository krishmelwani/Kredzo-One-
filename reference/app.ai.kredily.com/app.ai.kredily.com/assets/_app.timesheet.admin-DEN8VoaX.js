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
} from "./OrgLocaleProvider-DNA7X0rP.js";
import {
    n as i
} from "./Toast-3fL0CG5X.js";
import "./ui-DNbO7hJK.js";
import {
    n as a
} from "./anchors-4hyAoLnb.js";
import {
    t as o
} from "./ModuleRoleGate-TmLHWIsH.js";
import {
    C as s,
    E as c,
    G as l,
    J as u,
    K as d,
    N as f,
    O as p,
    Q as m,
    R as h,
    S as g,
    T as _,
    W as v,
    X as y,
    Y as b,
    Z as x,
    _ as S,
    g as C,
    i as w,
    j as T,
    o as E,
    r as D,
    t as O,
    u as k,
    v as A,
    w as j,
    y as M
} from "./TimTracker-1zRmhA9R.js";
import {
    i as N
} from "./use-bootstrap-DCBq_PnX.js";
import {
    n as P,
    r as F,
    t as I
} from "./TimWorkspace-DlOUxPFN.js";
var L = e(t(), 1),
    R = n();

function z(e) {
    let t = [],
        n = new Set;
    for (let r of e.split(/[,;\s]+/)) {
        let e = r.trim();
        !e || n.has(e.toLowerCase()) || (n.add(e.toLowerCase()), t.push(e))
    }
    return t
}
var B = e => e.charAt(0).toUpperCase() + e.slice(1);

function V({
    uu: e,
    onClose: t
}) {
    let {
        locale: n,
        formatDateTime: a
    } = r(), {
        toast: o
    } = i(), s = C(e), l = s.data, d = f(), p = c(), [h, g] = (0, L.useState)(!1), _ = p.isPending || h, b = l ? .status === `draft`, S = (0, L.useRef)(null), [T, E] = (0, L.useState)(null), [D, O] = (0, L.useState)(`0`), [k, A] = (0, L.useState)(`30`), [j, M] = (0, L.useState)(``), [N, P] = (0, L.useState)(``), [F, I] = (0, L.useState)(``);
    (0, L.useEffect)(() => {
        !l || T === l.uu || (O(String(l.tax_pct)), A(String(l.payment_terms_days)), M(l.notes), P(l.status === `draft` ? l.client_email : l.sent_to.to.join(`, `)), I(l.status === `draft` ? `` : l.sent_to.cc.join(`, `)), E(l.uu))
    }, [l, T]);
    let V = e => o({
        variant: `error`,
        title: e.message
    });

    function H(e, t) {
        if (!l || !b || _) return;
        let n = () => {
                e === `tax_pct` ? O(String(l.tax_pct)) : e === `payment_terms_days` ? A(String(l.payment_terms_days)) : M(l.notes)
            },
            r;
        if (e === `notes`) r = t.trim();
        else if (r = Number(t), t.trim() === `` || Number.isNaN(r)) {
            n();
            return
        }
        r !== l[e] && (S.current = d.mutateAsync({
            uu: l.uu,
            [e]: r
        }).catch(e => {
            V(e), n()
        }))
    }

    function U() {
        let e = {
                notes: j.trim()
            },
            t = Number(D);
        D.trim() !== `` && !Number.isNaN(t) && (e.tax_pct = t);
        let n = Number(k);
        return k.trim() !== `` && !Number.isNaN(n) && (e.payment_terms_days = n), e
    }
    let W = z(N),
        G = z(F);
    async function K() {
        if (!(!l || !b || _ || W.length === 0)) {
            g(!0);
            try {
                S.current && await S.current, await d.mutateAsync({
                    uu: l.uu,
                    ...U()
                })
            } catch (e) {
                V(e), g(!1);
                return
            }
            p.mutate({
                uu: l.uu,
                to: W,
                cc: G
            }, {
                onSuccess: e => o({
                    variant: `success`,
                    title: `Invoice ${e.number} sent to ${W[0]}`
                }),
                onError: V,
                onSettled: () => g(!1)
            })
        }
    }

    function q() {
        l && w(l.uu, l.number ? ? `draft-${l.uu}`).catch(V)
    }
    let J = l ? .currency ? ? `INR`,
        Y = l ? .lines.reduce((e, t) => e + t.billable_minutes, 0) ? ? 0,
        X = l ? .number ? `Invoice ${l.number} — ${l.project_name}` : `Invoice preview — ${l?.project_name??``}`,
        Z = W.length === 0,
        Q = !b || _;
    return (0, R.jsx)(u, {
        open: e != null,
        title: X,
        onClose: () => {
            _ || t()
        },
        children: s.isError ? (0, R.jsx)(`div`, {
            className: `tim-tiny v-red`,
            style: {
                padding: `12px 0`
            },
            children: s.error.message
        }) : l ? (0, R.jsxs)(R.Fragment, {
            children: [b ? (0, R.jsx)(`div`, {
                className: `tim-tiny`,
                style: {
                    marginBottom: 10
                },
                children: `Draft invoice generated from approved billable logs.`
            }) : (0, R.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 8,
                    marginBottom: 10
                },
                children: [(0, R.jsx)(v, {
                    st: B(l.status)
                }), (0, R.jsx)(`span`, {
                    className: `tim-tiny`,
                    children: l.sent_at ? (0, R.jsxs)(R.Fragment, {
                        children: [`Sent to `, l.sent_to.to.join(`, `) || `—`, l.sent_to.cc.length ? ` (cc ${l.sent_to.cc.join(`, `)})` : ``, ` on `, a(l.sent_at), l.sent_by_name ? ` by ${l.sent_by_name}` : ``]
                    }) : l.status === `void` ? `Cancelled — its hours are back in the rollup.` : null
                })]
            }), (0, R.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, R.jsx)(`label`, {
                    children: `Client`
                }), (0, R.jsx)(`div`, {
                    style: {
                        fontWeight: 600
                    },
                    children: l.client_name || `—`
                })]
            }), (0, R.jsxs)(`div`, {
                className: `tim-grid2`,
                children: [(0, R.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, R.jsx)(`label`, {
                        children: `Billable hours`
                    }), (0, R.jsx)(`div`, {
                        style: {
                            fontWeight: 600
                        },
                        children: y(Y)
                    })]
                }), (0, R.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, R.jsxs)(`label`, {
                        children: [`Amount (`, J, `)`]
                    }), (0, R.jsx)(`div`, {
                        style: {
                            fontWeight: 700
                        },
                        className: `v-green`,
                        children: m(l.total, J, n)
                    })]
                })]
            }), l.excluded_no_rate_minutes > 0 && (0, R.jsxs)(`div`, {
                className: `tim-tiny v-amber`,
                style: {
                    marginBottom: 10
                },
                children: [y(l.excluded_no_rate_minutes), ` of approved time has no billing rate and is not on this invoice.`]
            }), (0, R.jsx)(`div`, {
                className: `tim-tblwrap`,
                style: {
                    marginBottom: 12
                },
                children: (0, R.jsxs)(`table`, {
                    className: `tbl-std`,
                    style: {
                        width: `100%`
                    },
                    children: [(0, R.jsx)(`colgroup`, {
                        children: [`46%`, `16%`, `18%`, `20%`].map(e => (0, R.jsx)(`col`, {
                            style: {
                                width: e
                            }
                        }, e))
                    }), (0, R.jsx)(`thead`, {
                        children: (0, R.jsxs)(`tr`, {
                            children: [(0, R.jsx)(`th`, {
                                children: `Description`
                            }), (0, R.jsx)(`th`, {
                                children: `Hours`
                            }), (0, R.jsx)(`th`, {
                                children: `Rate`
                            }), (0, R.jsx)(`th`, {
                                children: `Amount`
                            })]
                        })
                    }), (0, R.jsxs)(`tbody`, {
                        children: [l.lines.map(e => (0, R.jsxs)(`tr`, {
                            children: [(0, R.jsx)(`td`, {
                                children: e.description
                            }), (0, R.jsx)(`td`, {
                                children: y(e.billable_minutes)
                            }), (0, R.jsxs)(`td`, {
                                children: [x(e.rate, J, n), `/h`]
                            }), (0, R.jsx)(`td`, {
                                children: (0, R.jsx)(`b`, {
                                    children: m(e.amount, J, n)
                                })
                            })]
                        }, e.uu)), !l.lines.length && (0, R.jsx)(`tr`, {
                            children: (0, R.jsx)(`td`, {
                                colSpan: 4,
                                className: `tim-empty`,
                                children: `No lines`
                            })
                        })]
                    })]
                })
            }), (0, R.jsxs)(`div`, {
                className: `tim-grid2`,
                children: [(0, R.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, R.jsx)(`label`, {
                        htmlFor: `inv-tax`,
                        children: `Tax %`
                    }), (0, R.jsx)(`input`, {
                        className: `form-input`,
                        id: `inv-tax`,
                        type: `number`,
                        min: 0,
                        max: 100,
                        step: `0.01`,
                        value: D,
                        disabled: Q,
                        onChange: e => O(e.target.value),
                        onBlur: () => H(`tax_pct`, D)
                    })]
                }), (0, R.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, R.jsx)(`label`, {
                        htmlFor: `inv-terms`,
                        children: `Payment terms (days)`
                    }), (0, R.jsx)(`input`, {
                        className: `form-input`,
                        id: `inv-terms`,
                        type: `number`,
                        min: 0,
                        max: 365,
                        step: 1,
                        value: k,
                        disabled: Q,
                        onChange: e => A(e.target.value),
                        onBlur: () => H(`payment_terms_days`, k)
                    })]
                })]
            }), (0, R.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, R.jsx)(`label`, {
                    htmlFor: `inv-notes`,
                    children: `Notes`
                }), (0, R.jsx)(`textarea`, {
                    className: `form-input`,
                    id: `inv-notes`,
                    rows: 2,
                    value: j,
                    disabled: Q,
                    maxLength: 2e3,
                    onChange: e => M(e.target.value),
                    onBlur: () => H(`notes`, j)
                })]
            }), b && (0, R.jsxs)(`div`, {
                className: `tim-grid2`,
                children: [(0, R.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, R.jsx)(`label`, {
                        htmlFor: `inv-to`,
                        children: `Send to`
                    }), (0, R.jsx)(`input`, {
                        className: `form-input`,
                        id: `inv-to`,
                        type: `text`,
                        value: N,
                        disabled: _,
                        placeholder: `billing@client.com, ap@client.com`,
                        onChange: e => P(e.target.value)
                    })]
                }), (0, R.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, R.jsx)(`label`, {
                        htmlFor: `inv-cc`,
                        children: `Cc`
                    }), (0, R.jsx)(`input`, {
                        className: `form-input`,
                        id: `inv-cc`,
                        type: `text`,
                        value: F,
                        disabled: _,
                        placeholder: `you@company.com`,
                        onChange: e => I(e.target.value)
                    })]
                })]
            }), (0, R.jsxs)(`div`, {
                style: {
                    display: `grid`,
                    gridTemplateColumns: `1fr auto`,
                    rowGap: 4,
                    columnGap: 18,
                    justifyContent: `end`,
                    textAlign: `right`,
                    marginTop: 4
                },
                children: [(0, R.jsx)(`span`, {
                    className: `tim-tiny`,
                    children: `Subtotal`
                }), (0, R.jsx)(`span`, {
                    children: m(l.subtotal, J, n)
                }), (0, R.jsxs)(`span`, {
                    className: `tim-tiny`,
                    children: [`Tax (`, l.tax_pct, `%)`]
                }), (0, R.jsx)(`span`, {
                    children: m(l.tax, J, n)
                }), (0, R.jsx)(`span`, {
                    className: `tim-tiny`,
                    children: (0, R.jsx)(`b`, {
                        children: `Total`
                    })
                }), (0, R.jsx)(`span`, {
                    children: (0, R.jsx)(`b`, {
                        children: m(l.total, J, n)
                    })
                })]
            }), l.last_error && b && (0, R.jsxs)(`div`, {
                className: `tim-tiny v-red`,
                style: {
                    marginTop: 8
                },
                children: [`Last send failed: `, l.last_error, `. The draft kept its number`, l.number ? ` (${l.number})` : ``, `.`]
            }), (0, R.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    justifyContent: `flex-end`,
                    gap: 9,
                    marginTop: 16
                },
                children: [(0, R.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs`,
                    onClick: t,
                    disabled: _,
                    children: `Close`
                }), (0, R.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs`,
                    onClick: q,
                    title: `Download this invoice as a PDF`,
                    children: `↓ PDF`
                }), b && (0, R.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp`,
                    onClick: K,
                    disabled: _ || Z,
                    title: Z ? `Add at least one recipient` : void 0,
                    style: _ || Z ? {
                        opacity: .55,
                        cursor: `not-allowed`
                    } : void 0,
                    children: _ ? `Sending…` : `Send invoice`
                })]
            })]
        }) : (0, R.jsx)(`div`, {
            className: `tim-tiny`,
            style: {
                padding: `12px 0`
            },
            children: `Loading…`
        })
    })
}
var H = e => e.charAt(0).toUpperCase() + e.slice(1);

function U({
    onOpen: e
}) {
    let {
        locale: t,
        formatDate: n
    } = r(), {
        toast: a
    } = i(), o = S(), s = h(), c = M(), [l, u] = (0, L.useState)(``), f = e => a({
        variant: `error`,
        title: e.message
    }), p = e => e.period_start && e.period_end ? `${n(e.period_start)} – ${n(e.period_end)}` : `—`;
    return (0, R.jsxs)(`div`, {
        className: `tim-card`,
        style: {
            marginTop: 14
        },
        children: [(0, R.jsx)(`div`, {
            className: `tim-card-t`,
            children: `Invoices`
        }), o.isError ? (0, R.jsx)(`div`, {
            className: `tim-tiny`,
            style: {
                padding: 24,
                textAlign: `center`,
                color: `var(--red-600, #dc2626)`
            },
            children: o.error.message
        }) : o.isLoading ? (0, R.jsx)(`div`, {
            className: `tim-tiny`,
            style: {
                padding: 24,
                textAlign: `center`
            },
            children: `Loading…`
        }) : (0, R.jsxs)(R.Fragment, {
            children: [(0, R.jsx)(d, {
                ph: `Search client, project or number…`,
                onSearch: u
            }), (0, R.jsx)(b, {
                widths: [`13%`, `16%`, `19%`, `16%`, `12%`, `8%`, `16%`],
                cols: [{
                    key: `number`,
                    label: `Number`,
                    val: e => e.number ? ? `Draft`,
                    cell: e => (0, R.jsx)(`td`, {
                        children: (0, R.jsx)(`b`, {
                            children: e.number ? ? `Draft`
                        })
                    })
                }, {
                    key: `client_name`,
                    label: `Client`,
                    funnel: !0,
                    cell: e => (0, R.jsx)(`td`, {
                        children: e.client_name
                    })
                }, {
                    key: `project_name`,
                    label: `Project`,
                    cell: e => (0, R.jsx)(`td`, {
                        children: e.project_name
                    })
                }, {
                    key: `period`,
                    label: `Period`,
                    val: e => e.period_start ? ? ``,
                    cell: e => (0, R.jsx)(`td`, {
                        children: p(e)
                    })
                }, {
                    key: `total`,
                    label: `Total`,
                    val: e => e.total,
                    cell: e => (0, R.jsx)(`td`, {
                        children: (0, R.jsx)(`b`, {
                            children: m(e.total, e.currency, t)
                        })
                    })
                }, {
                    key: `status`,
                    label: `Status`,
                    funnel: !0,
                    val: e => H(e.status),
                    cell: e => (0, R.jsx)(`td`, {
                        children: (0, R.jsx)(v, {
                            st: H(e.status)
                        })
                    })
                }, {
                    key: `_act`,
                    label: ``,
                    sortable: !1,
                    cell: t => (0, R.jsxs)(`td`, {
                        style: {
                            textAlign: `right`,
                            whiteSpace: `nowrap`
                        },
                        children: [(0, R.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs tim-bxs`,
                            onClick: () => e(t.uu),
                            children: `Open`
                        }), ` `, (0, R.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs tim-bxs`,
                            title: `Download as PDF`,
                            onClick: () => w(t.uu, t.number ? ? `draft-${t.uu}`).catch(f),
                            children: `PDF`
                        }), ` `, t.status === `draft` && (0, R.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs tim-bxs`,
                            disabled: s.isPending,
                            title: `Cancel this draft and release its hours back to the rollup`,
                            onClick: () => s.mutate(t.uu, {
                                onSuccess: () => a({
                                    variant: `success`,
                                    title: `Draft voided`,
                                    description: `Its hours are back in the rollup.`
                                }),
                                onError: f
                            }),
                            children: `Void`
                        }), t.status === `sent` && (0, R.jsx)(`button`, {
                            type: `button`,
                            className: `btn bp tim-bxs`,
                            disabled: c.isPending,
                            onClick: () => c.mutate(t.uu, {
                                onSuccess: e => a({
                                    variant: `success`,
                                    title: `Invoice ${e.number} marked paid`
                                }),
                                onError: f
                            }),
                            children: `Mark paid`
                        })]
                    })
                }],
                data: o.data ? .items ? ? [],
                query: l,
                searchKeys: e => `${e.client_name} ${e.project_name} ${e.number??``}`,
                empty: `No invoices yet`,
                rowKey: e => e.uu
            })]
        })]
    })
}

function W() {
    let e = g(),
        t = s(),
        n = T(),
        r = e.isLoading || t.isLoading || n.isLoading,
        i = e.isError || t.isError || n.isError;
    return { ...(0, L.useMemo)(() => {
            let r = e.data ? .items ? ? [],
                i = t.data ? .items ? ? [],
                a = n.data ? .items ? ? [],
                o = new Map;
            for (let e of a) e.task_rate != null && o.set(e.uu, e.task_rate);
            let s = new Map(r.map(e => [e.uu, e])),
                c = {};
            for (let e of r) e.project_type === `external` && (c[e.uu] = {
                uu: e.uu,
                name: e.project_name,
                client: e.client_name,
                ccy: e.currency,
                mins: 0,
                amt: 0,
                approvedMins: 0
            });
            for (let e of i) {
                if (e.billing_status !== `billable` || e.invoiced) continue;
                let t = s.get(e.project_uu);
                if (!t || t.project_type !== `external`) continue;
                let n = c[t.uu];
                if (!n) continue;
                let r = o.get(e.task_uu) ? ? t.default_billing_rate ? ? 2e3;
                n.mins += e.total_minutes, n.amt += Math.round(r * e.total_minutes / 60), e.status === `approved` && (n.approvedMins += e.total_minutes)
            }
            return {
                rows: Object.values(c),
                totINR: i.filter(e => e.billing_status === `billable` && e.status === `approved` && !e.invoiced).reduce((e, t) => {
                    let n = s.get(t.project_uu);
                    if (!n || n.project_type !== `external` || n.currency !== `INR`) return e;
                    let r = o.get(t.task_uu) ? ? n.default_billing_rate ? ? 2e3;
                    return e + Math.round(r * t.total_minutes / 60)
                }, 0),
                unbilled: i.filter(e => e.billing_status === `billable` && e.status === `approved` && !e.invoiced).reduce((e, t) => e + t.total_minutes, 0)
            }
        }, [e.data, t.data, n.data]),
        isLoading: r,
        isError: i
    }
}

function G() {
    let {
        locale: e
    } = r(), {
        toast: t
    } = i(), n = W(), [a, o] = (0, L.useState)(``), [s, c] = (0, L.useState)(null), l = S(`draft`), u = k(), f = l.isError ? l.error : null, p = f != null && N(f) === `SCHEMA_PENDING`, m = (0, L.useMemo)(() => {
        let e = new Map;
        for (let t of l.data ? .items ? ? []) t.project_uu && e.set(t.project_uu, t.uu);
        return e
    }, [l.data]), h = l.isLoading || f != null || u.isPending, g = e => f ? f.message : m.has(e.uu) ? `Opens the existing draft — time approved since it was created is not on it` : `Create a draft invoice from this project’s approved billable hours`, _ = (0, L.useMemo)(() => [...new Set(n.rows.map(e => e.ccy))].sort(), [n.rows]);

    function v() {
        if (n.rows.length === 0) {
            t({
                variant: `error`,
                title: `Nothing to export`,
                description: `No external billable projects found.`
            });
            return
        }
        let e = [
                [`Project`, `Client`, `Currency`, `Billable Hours`, `Amount`].join(`,`), ...n.rows.map(e => [e.name, e.client ? ? ``, e.ccy, y(e.mins), e.amt].map(e => `"${String(e).replace(/"/g,`""`)}"`).join(`,`))
            ],
            r = new Blob([e.join(`
`)], {
                type: `text/csv;charset=utf-8`
            }),
            i = URL.createObjectURL(r),
            a = document.createElement(`a`);
        a.href = i, a.download = `billing-rollup-${new Date().toISOString().slice(0,10)}.csv`, document.body.appendChild(a), a.click(), document.body.removeChild(a), URL.revokeObjectURL(i), t({
            variant: `success`,
            title: `Billing rollup exported`
        })
    }

    function C(e) {
        let n = m.get(e.uu);
        if (n) {
            c(n);
            return
        }
        u.mutate({
            project_uu: e.uu
        }, {
            onSuccess: e => {
                c(e.uu), t({
                    variant: `success`,
                    title: `Draft created`,
                    description: `Its hours are reserved — void the draft to release them.`
                })
            },
            onError: e => t({
                variant: `error`,
                title: e.message
            })
        })
    }

    function w() {
        let e = n.rows.find(e => e.approvedMins > 0);
        if (!e) {
            t({
                variant: `error`,
                title: `No approved billable hours`,
                description: `No project has approved, un-invoiced billable time to invoice.`
            });
            return
        }
        C(e)
    }
    return (0, R.jsxs)(R.Fragment, {
        children: [(0, R.jsxs)(`div`, {
            className: `tim-head`,
            style: {
                marginBottom: 14
            },
            children: [(0, R.jsx)(`div`, {
                className: `tim-sub`,
                children: `Billable hours roll up by project & client. Rate = task/project/client override → member default, in client currency.`
            }), (0, R.jsxs)(`div`, {
                className: `tim-right`,
                children: [n.isLoading ? (0, R.jsx)(`span`, {
                    className: `r tim-tiny`,
                    children: `Loading…`
                }) : null, (0, R.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs tim-bsm`,
                    disabled: n.isLoading || n.rows.length === 0,
                    title: n.rows.length === 0 ? `No billable projects to export` : `Download billing rollup as CSV`,
                    onClick: v,
                    children: `↓ Export`
                }), (0, R.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp tim-bsm`,
                    disabled: n.isLoading || n.rows.length === 0 || h,
                    title: f ? f.message : n.rows.length === 0 ? `No billable projects` : u.isPending ? `Creating draft…` : `Create a draft invoice for the top billable project`,
                    onClick: w,
                    children: `+ Generate Invoice`
                })]
            })]
        }), (0, R.jsxs)(`div`, {
            className: `tim-kpis`,
            children: [(0, R.jsxs)(`div`, {
                className: `tim-kpi`,
                children: [(0, R.jsx)(`div`, {
                    className: `tim-kpi-l`,
                    children: `Billable (approved) · INR`
                }), (0, R.jsx)(`div`, {
                    className: `tim-kpi-v v-green`,
                    children: x(n.totINR, `INR`, e)
                }), (0, R.jsx)(`div`, {
                    className: `tim-kpi-s`,
                    children: `ready to invoice`
                })]
            }), (0, R.jsxs)(`div`, {
                className: `tim-kpi`,
                children: [(0, R.jsx)(`div`, {
                    className: `tim-kpi-l`,
                    children: `Unbilled hours`
                }), (0, R.jsx)(`div`, {
                    className: `tim-kpi-v v-brand`,
                    children: y(n.unbilled)
                }), (0, R.jsx)(`div`, {
                    className: `tim-kpi-s`,
                    children: `approved & billable`
                })]
            }), (0, R.jsxs)(`div`, {
                className: `tim-kpi`,
                children: [(0, R.jsx)(`div`, {
                    className: `tim-kpi-l`,
                    children: `Currencies`
                }), (0, R.jsx)(`div`, {
                    className: `tim-kpi-v v-violet`,
                    children: _.length
                }), (0, R.jsx)(`div`, {
                    className: `tim-kpi-s`,
                    children: _.join(` · `) || `—`
                })]
            }), (0, R.jsxs)(`div`, {
                className: `tim-kpi`,
                title: f ? .message,
                children: [(0, R.jsx)(`div`, {
                    className: `tim-kpi-l`,
                    children: `Draft invoices`
                }), (0, R.jsx)(`div`, {
                    className: `tim-kpi-v v-amber`,
                    children: l.isLoading ? `…` : f ? `—` : l.data ? .count ? ? 0
                }), (0, R.jsx)(`div`, {
                    className: `tim-kpi-s`,
                    children: f ? p ? `not enabled on this server yet` : `could not load invoices` : `awaiting send`
                })]
            })]
        }), n.isError ? (0, R.jsxs)(`div`, {
            className: `tim-card`,
            children: [(0, R.jsx)(`div`, {
                className: `tim-card-t`,
                children: `Billable rollup by project`
            }), (0, R.jsx)(`div`, {
                className: `tim-tiny`,
                style: {
                    padding: 24,
                    textAlign: `center`,
                    color: `var(--red-600, #dc2626)`
                },
                children: `Failed to load finance data. Please reload the page.`
            })]
        }) : (0, R.jsxs)(`div`, {
            className: `tim-card`,
            children: [(0, R.jsx)(`div`, {
                className: `tim-card-t`,
                children: `Billable rollup by project`
            }), (0, R.jsx)(d, {
                ph: `Search project or client…`,
                onSearch: o
            }), (0, R.jsx)(b, {
                widths: [`28%`, `22%`, `12%`, `16%`, `14%`, `8%`],
                cols: [{
                    key: `name`,
                    label: `Project`,
                    cell: e => (0, R.jsx)(`td`, {
                        children: (0, R.jsx)(`b`, {
                            children: e.name
                        })
                    })
                }, {
                    key: `client`,
                    label: `Client`,
                    funnel: !0,
                    val: e => e.client ? ? ``,
                    cell: e => (0, R.jsx)(`td`, {
                        children: e.client
                    })
                }, {
                    key: `ccy`,
                    label: `Currency`,
                    funnel: !0,
                    cell: e => (0, R.jsx)(`td`, {
                        children: (0, R.jsx)(`span`, {
                            className: `tim-tag`,
                            children: e.ccy
                        })
                    })
                }, {
                    key: `mins`,
                    label: `Billable hrs`,
                    val: e => e.mins,
                    cell: e => (0, R.jsx)(`td`, {
                        children: y(e.mins)
                    })
                }, {
                    key: `amt`,
                    label: `Amount`,
                    val: e => e.amt,
                    cell: t => (0, R.jsx)(`td`, {
                        children: (0, R.jsx)(`b`, {
                            children: x(t.amt, t.ccy, e)
                        })
                    })
                }, {
                    key: `_act`,
                    label: ``,
                    sortable: !1,
                    cell: e => (0, R.jsx)(`td`, {
                        style: {
                            textAlign: `right`
                        },
                        children: (0, R.jsx)(`button`, {
                            type: `button`,
                            className: `btn bp tim-bxs`,
                            disabled: h,
                            title: g(e),
                            onClick: () => C(e),
                            children: m.has(e.uu) ? `Open draft` : `Invoice`
                        })
                    })
                }],
                data: n.rows,
                query: a,
                searchKeys: e => `${e.name} ${e.client??``}`,
                empty: `No billable projects`,
                rowKey: e => e.name
            }), (0, R.jsx)(`div`, {
                className: `tim-tiny`,
                style: {
                    marginTop: 10
                },
                children: `Rate history retained — past invoices keep the rate effective on each log's date.`
            })]
        }), (0, R.jsx)(U, {
            onOpen: c
        }), (0, R.jsx)(V, {
            uu: s,
            onClose: () => c(null)
        })]
    })
}
var K = [
    [`timelog`, `Time Log Settings`],
    [`perm`, `Permission Settings`],
    [`att`, `Attendance Integration`]
];

function q({
    title: e,
    sub: t,
    children: n
}) {
    return (0, R.jsxs)(`div`, {
        className: `tim-setrow`,
        children: [(0, R.jsxs)(`div`, {
            className: `sl`,
            children: [(0, R.jsx)(`b`, {
                children: e
            }), (0, R.jsx)(`p`, {
                children: t
            })]
        }), (0, R.jsx)(`div`, {
            className: `tim-opts`,
            children: n
        })]
    })
}

function J({
    active: e
}) {
    let {
        toast: t
    } = i(), [n, r] = (0, L.useState)(``), a = A(e), o = E(), s = j(), c = e => t({
        variant: `error`,
        title: e.message
    });
    if (a.isError) return (0, R.jsx)(`div`, {
        className: `tim-setrow`,
        children: (0, R.jsxs)(`div`, {
            className: `sl`,
            children: [(0, R.jsx)(`b`, {
                children: `Allowed IP addresses`
            }), (0, R.jsx)(`p`, {
                className: `v-red`,
                children: a.error.message
            })]
        })
    });
    let l = a.data,
        u = l ? l.master_enabled ? n.trim() ? null : `Type an IP address in the box first, then use this button.` : `IP restriction is off for this company — switch it on in Company Profile before adding addresses.` : `Loading the current allowlist…`;
    return (0, R.jsxs)(`div`, {
        className: `tim-setrow`,
        children: [(0, R.jsxs)(`div`, {
            className: `sl`,
            children: [(0, R.jsx)(`b`, {
                children: `Allowed IP addresses`
            }), (0, R.jsx)(`p`, {
                children: `Shared with Company Profile's restricted IPs, and used by the mobile app's office-network check. The Attendance web clock is unaffected — its restriction is per attendance rule.`
            }), l && !l.master_enabled && (0, R.jsx)(`p`, {
                className: `v-amber`,
                children: `IP restriction is switched off for this company, so this list is read-only. Enable it in Company Profile first.`
            })]
        }), (0, R.jsxs)(`div`, {
            className: `tim-opts`,
            style: {
                flexDirection: `column`,
                alignItems: `stretch`,
                gap: 8
            },
            children: [l ? .items.map(e => (0, R.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 8
                },
                children: [(0, R.jsx)(`code`, {
                    style: {
                        flex: 1
                    },
                    children: e.ip
                }), (0, R.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    disabled: !l.master_enabled || s.isPending,
                    onClick: () => s.mutate(e.ip, {
                        onSuccess: () => t({
                            variant: `success`,
                            title: `Removed ${e.ip}`
                        }),
                        onError: c
                    }),
                    children: `Remove`
                })]
            }, e.id)), l ? .inherited.map(e => (0, R.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 8
                },
                children: [(0, R.jsx)(`code`, {
                    style: {
                        flex: 1
                    },
                    children: e.ip
                }), (0, R.jsx)(`span`, {
                    className: `tim-tiny`,
                    children: `from an attendance rule`
                })]
            }, `inherited-${e.id}`)), l && !l.enforced_count && (0, R.jsx)(`div`, {
                className: `tim-tiny`,
                children: `No IPs registered. With none listed, the restriction allows every network rather than locking everyone out.`
            }), (0, R.jsx)(`label`, {
                className: `tim-tiny`,
                htmlFor: `ts-ip-entry`,
                children: `Add an IP address to the company list`
            }), (0, R.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8
                },
                children: [(0, R.jsx)(`input`, {
                    id: `ts-ip-entry`,
                    className: `form-input`,
                    placeholder: `203.0.113.10`,
                    value: n,
                    disabled: !l ? .master_enabled,
                    onChange: e => r(e.target.value)
                }), (0, R.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs tim-bsm`,
                    disabled: u !== null || o.isPending,
                    title: u ? ? `Add this IP to the company allowlist`,
                    onClick: () => o.mutate(n.trim(), {
                        onSuccess: () => {
                            t({
                                variant: `success`,
                                title: `Added ${n.trim()}`
                            }), r(``)
                        },
                        onError: c
                    }),
                    children: `＋ Add IP address`
                })]
            }), u && (0, R.jsx)(`div`, {
                className: `tim-tiny tim-mut`,
                children: u
            })]
        })]
    })
}

function Y() {
    let {
        toast: e
    } = i(), t = p(), n = _(), [r, a] = (0, L.useState)(`timelog`), [o, s] = (0, L.useState)({}), c = { ...t.data ? ? {},
        ...o
    }, u = (e, t) => s(n => ({ ...n,
        [e]: t
    })), d = (e, t) => Array.isArray(c[e]) && c[e].includes(t), f = (e, t) => {
        let n = c[e] ? ? [];
        u(e, n.includes(t) ? n.filter(e => e !== t) : [...n, t])
    }, m = (e, t) => c[e] === t, h = e => !!c[e], g = e => u(e, !c[e]), v = e => !!c[e] ? .enabled, y = e => u(e, { ...c[e],
        enabled: !v(e)
    }), b = (e, t, n) => (0, R.jsxs)(`label`, {
        className: `tim-opt`,
        children: [(0, R.jsx)(`input`, {
            type: `checkbox`,
            checked: d(e, t),
            onChange: () => f(e, t)
        }), ` `, n]
    }), x = (e, t, n, r) => (0, R.jsxs)(`label`, {
        className: `tim-opt`,
        children: [(0, R.jsx)(`input`, {
            type: `radio`,
            name: n,
            checked: m(e, t),
            onChange: () => u(e, t)
        }), ` `, r]
    });
    return (0, R.jsxs)(R.Fragment, {
        children: [(0, R.jsxs)(`div`, {
            className: `tim-head`,
            style: {
                marginBottom: 12
            },
            children: [(0, R.jsx)(`div`, {
                className: `tim-sub`,
                children: `Set up time-logging methods, permissions, locking, reminders and entry rules.`
            }), (0, R.jsx)(`div`, {
                className: `tim-right`,
                children: (0, R.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp tim-bsm`,
                    onClick: () => n.mutate(c, {
                        onSuccess: () => e({
                            variant: `success`,
                            title: `Settings saved`
                        }),
                        onError: t => e({
                            variant: `error`,
                            title: t.message || `Could not save settings`
                        })
                    }),
                    children: `Save changes`
                })
            })]
        }), (0, R.jsx)(`div`, {
            className: `p2-subrow`,
            children: K.map(([e, t]) => (0, R.jsx)(`button`, {
                type: `button`,
                className: `p2-stab${e===r?` active`:``}`,
                onClick: () => a(e),
                children: t
            }, e))
        }), (0, R.jsxs)(`div`, {
            children: [r === `timelog` && (0, R.jsxs)(`div`, {
                className: `tim-card`,
                children: [(0, R.jsxs)(q, {
                    title: `Log time using`,
                    sub: `Entry methods employees can use.`,
                    children: [b(`log_time_using`, `total_hours`, `Total hours`), b(`log_time_using`, `start_end_time`, `Start & End time`), b(`log_time_using`, `timer`, `Timer`)]
                }), (0, R.jsxs)(q, {
                    title: `Timer edit permission`,
                    sub: `Who may edit a timer.`,
                    children: [b(`timer_edit_permission`, `self`, `Self`), b(`timer_edit_permission`, `reporting_manager`, `Reporting Manager`), b(`timer_edit_permission`, `admin`, `Admin`), b(`timer_edit_permission`, `partner`, `Partner`)]
                }), (0, R.jsxs)(q, {
                    title: `Show time-log location`,
                    sub: `Capture where a log was created.`,
                    children: [x(`show_time_log_location`, !0, `tloc`, `Yes`), x(`show_time_log_location`, !1, `tloc`, `No`)]
                }), (0, R.jsxs)(q, {
                    title: `Maximum billable log hours`,
                    sub: `Cap billable time.`,
                    children: [x(`maximum_billable_log_hours`, `per_day`, `tmx`, `Per day`), x(`maximum_billable_log_hours`, `per_week`, `tmx`, `Per week`), x(`maximum_billable_log_hours`, null, `tmx`, `None`)]
                }), (0, R.jsxs)(q, {
                    title: `Restrict time log(s) for`,
                    sub: `Block entries on these days.`,
                    children: [b(`restrict_time_logs_for`, `future_date`, `Future`), b(`restrict_time_logs_for`, `past_date`, `Past`), b(`restrict_time_logs_for`, `weekend`, `Weekend`), b(`restrict_time_logs_for`, `holidays`, `Holidays`), b(`restrict_time_logs_for`, `leave`, `Leave`)]
                }), (0, R.jsxs)(q, {
                    title: `Allowed period for timesheet`,
                    sub: `Submission cadence.`,
                    children: [b(`allowed_period_for_timesheet`, `days`, `Days`), b(`allowed_period_for_timesheet`, `weeks`, `Weeks`), b(`allowed_period_for_timesheet`, `months`, `Months`)]
                }), (0, R.jsxs)(q, {
                    title: `Time entry overlap`,
                    sub: `When two entries overlap.`,
                    children: [x(`time_entry_overlap_in_between_project`, `allow`, `tov`, `Allow`), x(`time_entry_overlap_in_between_project`, `warn_but_allow`, `tov`, `Warn but allow`), x(`time_entry_overlap_in_between_project`, `restrict`, `tov`, `Restrict`)]
                }), (0, R.jsxs)(q, {
                    title: `Time rounding`,
                    sub: `Round durations for billing hygiene.`,
                    children: [x(`time_rounding`, 15, `trd`, `Nearest 15 min`), x(`time_rounding`, 6, `trd`, `6 min`), x(`time_rounding`, `off`, `trd`, `Off`)]
                }), (0, R.jsx)(q, {
                    title: `Timesheet lock`,
                    sub: `Freeze entries before a date; auto-lock on approval.`,
                    children: (0, R.jsxs)(`span`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            gap: 10,
                            flexWrap: `wrap`
                        },
                        children: [`Lock before `, (0, R.jsx)(`input`, {
                            className: `form-input`,
                            type: `date`,
                            value: c.lock_before_date ? ? ``,
                            onChange: e => u(`lock_before_date`, e.target.value || null),
                            style: {
                                width: 150
                            }
                        }), (0, R.jsx)(l, {
                            on: h(`auto_lock_on_approval`),
                            onToggle: () => g(`auto_lock_on_approval`)
                        }), ` `, (0, R.jsx)(`span`, {
                            className: `tim-tiny`,
                            children: `Auto-lock on approval`
                        })]
                    })
                }), (0, R.jsxs)(q, {
                    title: `Default billing status`,
                    sub: `Applied to new logs.`,
                    children: [x(`default_billing_status`, `billable`, `tbl`, `Billable`), x(`default_billing_status`, `non_billable`, `tbl`, `Non-billable`)]
                })]
            }), r === `perm` && (0, R.jsxs)(R.Fragment, {
                children: [(0, R.jsxs)(`div`, {
                    className: `tim-card`,
                    children: [(0, R.jsxs)(q, {
                        title: `Creator`,
                        sub: `Who can create time logs.`,
                        children: [b(`creator`, `self`, `Self`), b(`creator`, `manager`, `Manager`), b(`creator`, `admin`, `Admin`), b(`creator`, `partner`, `Partner`)]
                    }), (0, R.jsxs)(q, {
                        title: `Approval flow`,
                        sub: `How submitted logs route.`,
                        children: [x(`approval_flow`, `manager_then_admin`, `tap`, `Manager → then Admin`), x(`approval_flow`, `either`, `tap`, `Manager or Admin`)]
                    }), (0, R.jsx)(q, {
                        title: `Approver can edit during approval`,
                        sub: `Correct before approving.`,
                        children: (0, R.jsx)(l, {
                            on: h(`allow_approver_edit_time_logs`),
                            onToggle: () => g(`allow_approver_edit_time_logs`)
                        })
                    }), (0, R.jsx)(q, {
                        title: `Rejection requires reason`,
                        sub: `Force a note the employee sees.`,
                        children: (0, R.jsx)(l, {
                            on: h(`reject_requires_reason`),
                            onToggle: () => g(`reject_requires_reason`)
                        })
                    })]
                }), (0, R.jsxs)(`div`, {
                    className: `tim-card`,
                    children: [(0, R.jsx)(`div`, {
                        className: `tim-card-t`,
                        children: `🔔 Reminders`
                    }), (0, R.jsxs)(q, {
                        title: `Submit-timesheet reminder`,
                        sub: `Nudge to submit at period end.`,
                        children: [(0, R.jsx)(l, {
                            on: v(`reminder_submit_due`),
                            onToggle: () => y(`reminder_submit_due`)
                        }), ` `, (0, R.jsx)(`span`, {
                            className: `tim-tiny`,
                            children: `Every Fri 4:00 PM`
                        })]
                    }), (0, R.jsxs)(q, {
                        title: `Missing-hours reminder`,
                        sub: `Alert when a day is under target.`,
                        children: [(0, R.jsx)(l, {
                            on: v(`reminder_missing_hours`),
                            onToggle: () => y(`reminder_missing_hours`)
                        }), ` `, (0, R.jsx)(`span`, {
                            className: `tim-tiny`,
                            children: `Daily 6:00 PM`
                        })]
                    })]
                })]
            }), r === `att` && (0, R.jsxs)(R.Fragment, {
                children: [(0, R.jsxs)(`div`, {
                    className: `tim-gate`,
                    children: [`💎 `, (0, R.jsxs)(`div`, {
                        children: [(0, R.jsx)(`b`, {
                            children: `Timesheet is a paid add-on`
                        }), (0, R.jsx)(`div`, {
                            className: `tim-tiny`,
                            children: `Attendance Integration is part of the Timesheet add-on (₹30/user/mo). It's active for your plan.`
                        })]
                    }), (0, R.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp tim-bsm`,
                        style: {
                            marginLeft: `auto`
                        },
                        onClick: () => e({
                            variant: `success`,
                            title: `Manage add-on`
                        }),
                        children: `Manage add-on`
                    })]
                }), (0, R.jsxs)(`div`, {
                    className: `tim-card`,
                    style: {
                        marginTop: 16
                    },
                    children: [(0, R.jsx)(`div`, {
                        className: `tim-card-t`,
                        children: `Attendance Integration`
                    }), (0, R.jsx)(q, {
                        title: `Push time-log entries to attendance`,
                        sub: `Mirror approved logs into Attendance.`,
                        children: (0, R.jsx)(l, {
                            on: h(`attendance_push`),
                            onToggle: () => g(`attendance_push`)
                        })
                    }), (0, R.jsx)(q, {
                        title: `Restrict time logging to allowed networks`,
                        sub: `Applies to Timesheet only. The list of networks is company-wide and shown below.`,
                        children: (0, R.jsx)(l, {
                            on: h(`ip_restriction_enabled`),
                            onToggle: () => g(`ip_restriction_enabled`)
                        })
                    }), (0, R.jsx)(J, {
                        active: r === `att`
                    }), (0, R.jsx)(q, {
                        title: `Geo-fencing`,
                        sub: `Only allow logging inside the zones set on the employee's attendance rule. Zones are managed in Attendance rules, not here.`,
                        children: (0, R.jsx)(l, {
                            on: h(`geofence_enabled`),
                            onToggle: () => g(`geofence_enabled`)
                        })
                    }), h(`geofence_enabled`) && (0, R.jsx)(`div`, {
                        className: `tim-setrow`,
                        children: (0, R.jsx)(`div`, {
                            className: `sl`,
                            children: (0, R.jsx)(`p`, {
                                className: `tim-tiny`,
                                children: `Employees will be asked for location access. Anyone whose attendance rule has no geofence is unaffected; anyone whose rule has one must be inside it, and a log with no location is refused.`
                            })
                        })
                    })]
                })]
            })]
        })]
    })
}
var X = [
    [`dashboard`, `Dashboard`],
    [`tracker`, `Time Tracker`],
    [`approvals`, `Approvals`],
    [`workspace`, `Workspace`],
    [`finance`, `Finance`],
    [`reports`, `Reports`],
    [`settings`, `Settings`]
];

function Z() {
    let [e, t] = (0, L.useState)(`dashboard`);
    return (0, R.jsxs)(`div`, {
        className: `role-panel active`,
        id: `tim-admin`,
        children: [(0, R.jsx)(`div`, {
            className: `tim-head`,
            ...a(`timesheet.header`),
            children: (0, R.jsx)(`div`, {
                className: `tim-title`,
                children: `Timesheet`
            })
        }), (0, R.jsx)(`div`, {
            className: `p2-subtabs`,
            ...a(`timesheet.tabs`),
            children: X.map(([n, r]) => (0, R.jsx)(`button`, {
                type: `button`,
                className: `p2-stab${n===e?` active`:``}`,
                onClick: () => t(n),
                children: r
            }, n))
        }), e === `dashboard` && (0, R.jsx)(`div`, {
            className: `screen active`,
            ...a(`timesheet.screen`),
            children: (0, R.jsx)(F, {
                role: `admin`,
                onReviewAll: () => t(`approvals`)
            })
        }), e === `tracker` && (0, R.jsx)(`div`, {
            className: `screen active`,
            children: (0, R.jsx)(O, {})
        }), e === `approvals` && (0, R.jsx)(`div`, {
            className: `screen active`,
            children: (0, R.jsx)(D, {
                role: `admin`
            })
        }), e === `workspace` && (0, R.jsx)(`div`, {
            className: `screen active`,
            children: (0, R.jsx)(I, {
                role: `admin`
            })
        }), e === `finance` && (0, R.jsx)(`div`, {
            className: `screen active`,
            children: (0, R.jsx)(G, {})
        }), e === `reports` && (0, R.jsx)(`div`, {
            className: `screen active`,
            children: (0, R.jsx)(P, {})
        }), e === `settings` && (0, R.jsx)(`div`, {
            className: `screen active`,
            children: (0, R.jsx)(Y, {})
        })]
    })
}

function Q() {
    return (0, R.jsx)(o, {
        allow: [`admin`, `ceo`],
        to: `/timesheet`,
        children: (0, R.jsx)(Z, {})
    })
}
export {
    Q as component
};