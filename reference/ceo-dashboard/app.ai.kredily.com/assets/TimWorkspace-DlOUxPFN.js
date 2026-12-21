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
    o as a
} from "./schemas-0EXweDvc.js";
import {
    t as o
} from "./currency-BLViWuUd.js";
import {
    A as s,
    B as c,
    C as l,
    D as u,
    F as d,
    H as f,
    I as p,
    J as m,
    K as h,
    L as g,
    M as _,
    O as v,
    P as y,
    S as b,
    T as x,
    U as S,
    V as C,
    W as w,
    X as T,
    Y as E,
    Z as D,
    a as O,
    b as k,
    c as A,
    d as j,
    f as M,
    h as N,
    j as P,
    k as F,
    l as I,
    m as L,
    p as R,
    q as z,
    s as B,
    x as V,
    z as H
} from "./TimTracker-1zRmhA9R.js";
import {
    _ as U,
    n as W,
    r as ee,
    y as G
} from "./use-bootstrap-DCBq_PnX.js";
var K = e(t(), 1),
    q = n();

function J({
    role: e,
    onReviewAll: t
}) {
    let n = R().data,
        r = (l().data ? .items ? ? []).map(c),
        [i] = (0, K.useState)(``),
        a = r.filter(e => e.status === `Pending`),
        o = e === `manager`;
    return (0, q.jsxs)(q.Fragment, {
        children: [(0, q.jsx)(`div`, {
            className: `tim-kpis`,
            children: [
                [`Hours this week`, T(n ? .week_minutes ? ? 0), o ? `across your team` : `across org`, `v-brand`],
                [`Pending approvals`, n ? .pending_approvals ? ? 0, `awaiting review`, `v-amber`],
                [`Utilization`, `${n?.utilization_pct??0}%`, `billable / total`, `v-green`],
                [o ? `Team members` : `Active seats`, o ? n ? .team_size ? ? 5 : `${n?.seats_used??0} / ${n?.seats_purchased??`∞`}`, o ? `reporting to you` : `timesheet seats`, `v-violet`]
            ].map(e => (0, q.jsxs)(`div`, {
                className: `tim-kpi`,
                children: [(0, q.jsx)(`div`, {
                    className: `tim-kpi-l`,
                    children: e[0]
                }), (0, q.jsx)(`div`, {
                    className: `tim-kpi-v ${e[3]}`,
                    children: e[1]
                }), (0, q.jsx)(`div`, {
                    className: `tim-kpi-s`,
                    children: e[2]
                })]
            }, e[0]))
        }), (0, q.jsxs)(`div`, {
            className: `tim-two`,
            children: [(0, q.jsxs)(`div`, {
                className: `tim-card`,
                children: [(0, q.jsxs)(`div`, {
                    className: `tim-card-t`,
                    children: [`⏳ Pending approvals`, (0, q.jsx)(`span`, {
                        className: `r`,
                        children: (0, q.jsx)(`button`, {
                            type: `button`,
                            className: `btn bp tim-bsm`,
                            onClick: t,
                            children: `Review all →`
                        })
                    })]
                }), (0, q.jsx)(E, {
                    widths: [`30%`, `32%`, `16%`, `12%`, `10%`],
                    cols: [{
                        key: `emp`,
                        label: `Employee`,
                        cell: e => (0, q.jsx)(`td`, {
                            children: (0, q.jsxs)(`span`, {
                                className: `tim-ec`,
                                children: [(0, q.jsx)(S, {
                                    name: e.emp,
                                    color: e.av
                                }), e.emp]
                            })
                        })
                    }, {
                        key: `project`,
                        label: `Project`,
                        cell: e => (0, q.jsxs)(`td`, {
                            children: [e.project, (0, q.jsx)(`div`, {
                                className: `tim-tiny`,
                                children: e.task
                            })]
                        })
                    }, {
                        key: `date`,
                        label: `Date`,
                        cell: e => (0, q.jsx)(`td`, {
                            children: e.date
                        })
                    }, {
                        key: `mins`,
                        label: `Hours`,
                        val: e => e.mins,
                        cell: e => (0, q.jsx)(`td`, {
                            children: T(e.mins)
                        })
                    }, {
                        key: `status`,
                        label: `Status`,
                        cell: e => (0, q.jsx)(`td`, {
                            children: (0, q.jsx)(w, {
                                st: e.status
                            })
                        })
                    }],
                    data: a,
                    query: i,
                    searchKeys: e => `${e.emp} ${e.project}`,
                    empty: `All caught up 🎉`,
                    rowKey: e => e.uu
                })]
            }), (0, q.jsxs)(`div`, {
                className: `tim-card`,
                children: [(0, q.jsx)(`div`, {
                    className: `tim-card-t`,
                    children: `🔥 Project burn`
                }), (n ? .burn ? ? []).map(e => (0, q.jsxs)(`div`, {
                    className: `tim-bud`,
                    children: [(0, q.jsx)(`div`, {
                        className: `nm`,
                        children: e.project_name
                    }), (0, q.jsx)(`div`, {
                        className: `tim-pbar${e.pct>=90?` warn`:``}`,
                        children: (0, q.jsx)(`i`, {
                            style: {
                                width: `${Math.min(e.pct,100)}%`
                            }
                        })
                    }), (0, q.jsxs)(`div`, {
                        className: `pc${e.pct>=90?` v-red`:``}`,
                        children: [e.pct, `%`]
                    })]
                }, e.project_uu)), (0, q.jsx)(`div`, {
                    className: `tim-tiny`,
                    style: {
                        marginTop: 10
                    },
                    children: `⚠ Nimbus Data Platform is at 95% of its fee budget — review before logging more billable time.`
                })]
            })]
        })]
    })
}
var Y = 30,
    X = [
        [`summary`, `Summary`],
        [`detailed`, `Detailed`],
        [`weekly`, `Weekly`]
    ],
    Z = [`Monday`, `Tuesday`, `Wednesday`, `Thursday`, `Friday`, `Saturday`, `Sunday`];

function Q(e) {
    return e == null ? `—` : e < 24 ? `${e}h` : `${(e/24).toFixed(1)}d`
}

function te() {
    let {
        toast: e
    } = i(), [t, n] = (0, K.useState)(`summary`), [r, o] = (0, K.useState)(`csv`), [c, l] = (0, K.useState)(!1), [u, d] = (0, K.useState)(!1), [f, p] = (0, K.useState)(null), [h, _] = (0, K.useState)(null), y = g(Y), b = s(), S = F(), C = R().data ? .burn ? ? [], w = W().data ? .is_admin ? ? !1, E = v(), D = x(), k = a(G).safeParse(E.data ? .report_schedules ? ? []).data ? .[0] ? ? null, A = y.data ? .items ? ? [], j = A.reduce((e, t) => e + t.total_minutes, 0), M = A.reduce((e, t) => e + t.billable_minutes, 0), N = A.length;

    function P() {
        _(k ? ? {
            id: ``,
            enabled: !0,
            kind: `summary`,
            cadence: `weekly`,
            day: 1,
            hour: 9,
            days: Y,
            recipients: [],
            last_sent_period: null,
            last_status: null,
            last_error: null,
            last_sent_at: null
        })
    }

    function I() {
        if (!h) return;
        let t = h.recipients.map(e => e.trim()).filter(Boolean);
        if (!t.length) {
            e({
                variant: `error`,
                title: `Add at least one recipient email`
            });
            return
        }
        D.mutate({
            report_schedules: [{ ...h,
                recipients: t
            }]
        }, {
            onSuccess: () => {
                e({
                    variant: `success`,
                    title: h.enabled ? `Report scheduled` : `Schedule saved (off)`
                }), _(null)
            },
            onError: t => e({
                variant: `error`,
                title: t.message
            })
        })
    }

    function L() {
        let n = t === `detailed` ? `summary` : t;
        S.mutate({
            kind: n,
            days: Y
        }, {
            onSuccess: e => {
                p(e), navigator.clipboard ? .writeText(e.url).catch(() => void 0)
            },
            onError: t => e({
                variant: `error`,
                title: t.message
            })
        })
    }

    function B() {
        u || (d(!0), O(t, r, Y).then(() => {
            e({
                variant: `success`,
                title: `Exported ${t} as ${r===`csv`?`CSV`:`Excel`}`
            }), l(!1)
        }).catch(t => e({
            variant: `error`,
            title: t.message
        })).finally(() => d(!1)))
    }
    return (0, q.jsxs)(q.Fragment, {
        children: [(0, q.jsxs)(`div`, {
            className: `tim-head`,
            style: {
                marginBottom: 14
            },
            children: [(0, q.jsx)(`div`, {
                className: `tim-sub`,
                children: `Utilization, project burn and exports.`
            }), (0, q.jsxs)(`div`, {
                className: `tim-right`,
                children: [(0, q.jsx)(`select`, {
                    className: `tim-dur`,
                    style: {
                        width: 130,
                        color: `var(--text)`
                    },
                    value: t,
                    onChange: e => n(e.target.value),
                    children: X.map(([e, t]) => (0, q.jsx)(`option`, {
                        value: e,
                        children: t
                    }, e))
                }), (0, q.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs tim-bsm`,
                    onClick: L,
                    children: `🔗 Share`
                }), w && (0, q.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs tim-bsm`,
                    onClick: P,
                    children: `✉ Schedule`
                }), (0, q.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp tim-bsm`,
                    onClick: () => l(!0),
                    children: `⬇ Export`
                })]
            })]
        }), y.isError ? (0, q.jsxs)(`div`, {
            className: `tim-card`,
            children: [(0, q.jsx)(`div`, {
                className: `tim-card-t`,
                children: `Report unavailable`
            }), (0, q.jsx)(`div`, {
                className: `tim-sub`,
                children: y.error.message
            })]
        }) : (0, q.jsxs)(q.Fragment, {
            children: [(0, q.jsxs)(`div`, {
                className: `tim-kpis`,
                children: [(0, q.jsxs)(`div`, {
                    className: `tim-kpi`,
                    children: [(0, q.jsx)(`div`, {
                        className: `tim-kpi-l`,
                        children: `Utilization`
                    }), (0, q.jsxs)(`div`, {
                        className: `tim-kpi-v v-green`,
                        children: [j ? Math.round(M / j * 100) : 0, `%`]
                    }), (0, q.jsx)(`div`, {
                        className: `tim-kpi-s`,
                        children: `billable / total`
                    })]
                }), (0, q.jsxs)(`div`, {
                    className: `tim-kpi`,
                    children: [(0, q.jsx)(`div`, {
                        className: `tim-kpi-l`,
                        children: `Total logged`
                    }), (0, q.jsx)(`div`, {
                        className: `tim-kpi-v v-brand`,
                        children: T(j)
                    }), (0, q.jsxs)(`div`, {
                        className: `tim-kpi-s`,
                        children: [`last `, Y, ` days`]
                    })]
                }), (0, q.jsxs)(`div`, {
                    className: `tim-kpi`,
                    children: [(0, q.jsx)(`div`, {
                        className: `tim-kpi-l`,
                        children: `Avg / person / day`
                    }), (0, q.jsx)(`div`, {
                        className: `tim-kpi-v v-violet`,
                        children: N ? T(Math.round(j / N / Y)) : `—`
                    }), (0, q.jsxs)(`div`, {
                        className: `tim-kpi-s`,
                        children: [`across `, N, ` `, N === 1 ? `person` : `people`]
                    })]
                }), (0, q.jsxs)(`div`, {
                    className: `tim-kpi`,
                    children: [(0, q.jsx)(`div`, {
                        className: `tim-kpi-l`,
                        children: `Approval SLA`
                    }), (0, q.jsx)(`div`, {
                        className: `tim-kpi-v v-amber`,
                        children: Q(b.data ? .avg_hours ? ? null)
                    }), (0, q.jsx)(`div`, {
                        className: `tim-kpi-s`,
                        children: `avg to approve`
                    })]
                })]
            }), (0, q.jsxs)(`div`, {
                className: `tim-two tim-two-eq`,
                children: [(0, q.jsxs)(`div`, {
                    className: `tim-card`,
                    children: [(0, q.jsx)(`div`, {
                        className: `tim-card-t`,
                        children: `Utilization by member`
                    }), A.slice(0, 5).map(e => (0, q.jsxs)(`div`, {
                        className: `tim-bud`,
                        children: [(0, q.jsx)(`div`, {
                            className: `nm`,
                            children: e.name || `#${e.employee_id}`
                        }), (0, q.jsx)(`div`, {
                            className: `tim-pbar`,
                            children: (0, q.jsx)(`i`, {
                                style: {
                                    width: `${Math.min(e.utilization_pct,100)}%`
                                }
                            })
                        }), (0, q.jsxs)(`div`, {
                            className: `pc`,
                            children: [e.utilization_pct, `%`]
                        })]
                    }, e.member_uu)), !A.length && (0, q.jsxs)(`div`, {
                        className: `tim-sub`,
                        children: [`No logged time in the last `, Y, ` days`]
                    })]
                }), (0, q.jsxs)(`div`, {
                    className: `tim-card`,
                    children: [(0, q.jsx)(`div`, {
                        className: `tim-card-t`,
                        children: `Project burn vs budget`
                    }), C.map(e => (0, q.jsxs)(`div`, {
                        className: `tim-bud`,
                        children: [(0, q.jsx)(`div`, {
                            className: `nm`,
                            children: e.project_name
                        }), (0, q.jsx)(`div`, {
                            className: `tim-pbar${e.pct>=90?` warn`:``}`,
                            children: (0, q.jsx)(`i`, {
                                style: {
                                    width: `${Math.min(e.pct,100)}%`
                                }
                            })
                        }), (0, q.jsxs)(`div`, {
                            className: `pc${e.pct>=90?` v-red`:``}`,
                            children: [e.pct, `%`]
                        })]
                    }, e.project_uu))]
                })]
            })]
        }), (0, q.jsx)(m, {
            open: h != null,
            title: `Scheduled email`,
            onClose: () => _(null),
            children: h && (0, q.jsxs)(q.Fragment, {
                children: [(0, q.jsxs)(`div`, {
                    className: `tim-grid2`,
                    children: [(0, q.jsxs)(`div`, {
                        className: `form-group`,
                        children: [(0, q.jsx)(`label`, {
                            children: `Report`
                        }), (0, q.jsxs)(`select`, {
                            className: `form-input`,
                            value: h.kind,
                            onChange: e => _({ ...h,
                                kind: e.target.value
                            }),
                            children: [(0, q.jsx)(`option`, {
                                value: `summary`,
                                children: `Summary`
                            }), (0, q.jsx)(`option`, {
                                value: `weekly`,
                                children: `Weekly`
                            })]
                        })]
                    }), (0, q.jsxs)(`div`, {
                        className: `form-group`,
                        children: [(0, q.jsx)(`label`, {
                            children: `How often`
                        }), (0, q.jsxs)(`select`, {
                            className: `form-input`,
                            value: h.cadence,
                            onChange: e => _({ ...h,
                                cadence: e.target.value,
                                day: 1
                            }),
                            children: [(0, q.jsx)(`option`, {
                                value: `weekly`,
                                children: `Weekly`
                            }), (0, q.jsx)(`option`, {
                                value: `monthly`,
                                children: `Monthly`
                            })]
                        })]
                    }), (0, q.jsxs)(`div`, {
                        className: `form-group`,
                        children: [(0, q.jsx)(`label`, {
                            children: h.cadence === `weekly` ? `Day` : `Day of month`
                        }), h.cadence === `weekly` ? (0, q.jsx)(`select`, {
                            className: `form-input`,
                            value: h.day,
                            onChange: e => _({ ...h,
                                day: parseInt(e.target.value, 10)
                            }),
                            children: Z.map((e, t) => (0, q.jsx)(`option`, {
                                value: t + 1,
                                children: e
                            }, e))
                        }) : (0, q.jsx)(`input`, {
                            className: `form-input`,
                            type: `number`,
                            min: 1,
                            max: 28,
                            value: h.day,
                            onChange: e => _({ ...h,
                                day: parseInt(e.target.value, 10) || 1
                            })
                        })]
                    }), (0, q.jsxs)(`div`, {
                        className: `form-group`,
                        children: [(0, q.jsx)(`label`, {
                            children: `Hour (24h)`
                        }), (0, q.jsx)(`input`, {
                            className: `form-input`,
                            type: `number`,
                            min: 0,
                            max: 23,
                            value: h.hour,
                            onChange: e => _({ ...h,
                                hour: parseInt(e.target.value, 10) || 0
                            })
                        })]
                    })]
                }), (0, q.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, q.jsx)(`label`, {
                        children: `Recipients (comma separated)`
                    }), (0, q.jsx)(`input`, {
                        className: `form-input`,
                        value: h.recipients.join(`, `),
                        onChange: e => _({ ...h,
                            recipients: e.target.value.split(`,`)
                        })
                    })]
                }), (0, q.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, q.jsx)(`label`, {
                        children: `Send this schedule`
                    }), (0, q.jsxs)(`select`, {
                        className: `form-input`,
                        value: h.enabled ? `1` : `0`,
                        onChange: e => _({ ...h,
                            enabled: e.target.value === `1`
                        }),
                        children: [(0, q.jsx)(`option`, {
                            value: `1`,
                            children: `On`
                        }), (0, q.jsx)(`option`, {
                            value: `0`,
                            children: `Off`
                        })]
                    })]
                }), k ? .last_status === `failed` && (0, q.jsxs)(`div`, {
                    className: `tim-sub v-red`,
                    children: [`Last send failed (`, k.last_sent_period, `): `, k.last_error]
                }), k ? .last_status === `sent` && (0, q.jsxs)(`div`, {
                    className: `tim-sub`,
                    children: [`Last sent for `, k.last_sent_period, `.`]
                }), k ? .last_status === `sending` && (0, q.jsxs)(`div`, {
                    className: `tim-sub v-amber`,
                    children: [`A send for `, k.last_sent_period, ` was started but never completed — it will not be retried in this period.`]
                }), (0, q.jsx)(z, {
                    onCancel: () => _(null),
                    onSave: I,
                    saveLabel: D.isPending ? `Saving…` : `Save schedule`
                })]
            })
        }), (0, q.jsx)(m, {
            open: f != null,
            title: `Shareable link`,
            onClose: () => p(null),
            children: f && (0, q.jsxs)(q.Fragment, {
                children: [(0, q.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, q.jsx)(`label`, {
                        children: `Anyone with this link can view the report`
                    }), (0, q.jsx)(`input`, {
                        className: `form-input`,
                        readOnly: !0,
                        value: f.url,
                        onFocus: e => e.currentTarget.select()
                    })]
                }), (0, q.jsxs)(`div`, {
                    className: `tim-sub`,
                    children: [`Shows `, f.scope === `organisation` ? `the whole organisation` : `your team`, ` `, `— the scope is fixed when the link is created and cannot widen later. Expires in `, Math.round(f.expires_in / 86400), ` days, and cannot be revoked before then.`]
                }), (0, q.jsx)(z, {
                    onCancel: () => p(null),
                    onSave: () => {
                        navigator.clipboard ? .writeText(f.url).then(() => e({
                            variant: `success`,
                            title: `Link copied`
                        })).catch(() => e({
                            variant: `error`,
                            title: `Copy failed — select the link and copy it manually`
                        }))
                    },
                    saveLabel: `Copy link`
                })]
            })
        }), (0, q.jsxs)(m, {
            open: c,
            title: `Export report`,
            onClose: () => l(!1),
            children: [(0, q.jsxs)(`div`, {
                className: `tim-grid2`,
                children: [(0, q.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, q.jsx)(`label`, {
                        children: `Report`
                    }), (0, q.jsx)(`select`, {
                        className: `form-input`,
                        value: t,
                        onChange: e => n(e.target.value),
                        children: X.map(([e, t]) => (0, q.jsx)(`option`, {
                            value: e,
                            children: t
                        }, e))
                    })]
                }), (0, q.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, q.jsx)(`label`, {
                        children: `Format`
                    }), (0, q.jsxs)(`select`, {
                        className: `form-input`,
                        value: r,
                        onChange: e => o(e.target.value),
                        children: [(0, q.jsx)(`option`, {
                            value: `csv`,
                            children: `CSV`
                        }), (0, q.jsx)(`option`, {
                            value: `xlsx`,
                            children: `Excel (.xlsx)`
                        })]
                    })]
                })]
            }), (0, q.jsxs)(`div`, {
                className: `tim-sub`,
                style: {
                    marginTop: 8
                },
                children: [`Covers the last `, Y, ` days. Excel is capped at 50,000 rows — a longer detailed export must use CSV.`]
            }), (0, q.jsx)(z, {
                onCancel: () => l(!1),
                onSave: B,
                saveLabel: u ? `Downloading…` : `Download`
            })]
        })]
    })
}
var ne = [
    [`members`, `Members`],
    [`clients`, `Clients`],
    [`projects`, `Projects`],
    [`tasks`, `Tasks`]
];

function re({
    role: e
}) {
    let {
        toast: t
    } = i(), n = (V().data ? .items ? ? []).map(C), r = R().data ? .seats_purchased, [a, o] = (0, K.useState)(`projects`), s = n.filter(e => e.seat).length;
    return (0, q.jsxs)(q.Fragment, {
        children: [(0, q.jsxs)(`div`, {
            className: `tim-head`,
            style: {
                marginBottom: 12
            },
            children: [(0, q.jsx)(`div`, {
                className: `tim-sub`,
                children: `Members, clients, projects and tasks — and the seats they consume.`
            }), e === `admin` && (0, q.jsx)(`div`, {
                className: `tim-right`,
                children: (0, q.jsxs)(`button`, {
                    type: `button`,
                    className: `btn bs tim-bsm`,
                    onClick: () => t({
                        variant: `success`,
                        title: `Manage seats`
                    }),
                    children: [`🎟 `, s, `/`, r ? ? `∞`, ` seats`]
                })
            })]
        }), (0, q.jsx)(`div`, {
            className: `p2-subrow`,
            children: ne.map(([e, t]) => (0, q.jsx)(`button`, {
                type: `button`,
                className: `p2-stab${e===a?` active`:``}`,
                onClick: () => o(e),
                children: t
            }, e))
        }), (0, q.jsxs)(`div`, {
            children: [a === `members` && (0, q.jsx)(ie, {
                role: e
            }), a === `clients` && (0, q.jsx)(ce, {
                role: e
            }), a === `projects` && (0, q.jsx)(me, {
                role: e
            }), a === `tasks` && (0, q.jsx)(he, {
                role: e
            })]
        })]
    })
}

function ie({
    role: e
}) {
    let {
        locale: t
    } = r(), {
        toast: n
    } = i(), a = (V().data ? .items ? ? []).map(C), s = R().data ? .seats_purchased, c = u(), l = y(), [d, f] = (0, K.useState)(``), [p, g] = (0, K.useState)(null), [_, v] = (0, K.useState)(!1), [b, x] = (0, K.useState)({
        desig: ``,
        dept: ``,
        rate: ``,
        seat: !0
    }), w = a.filter(e => e.seat).length, T = e => {
        x({
            desig: e.desig,
            dept: e.dept,
            rate: e.rateRaw === null ? `` : String(e.rateRaw),
            seat: e.seat
        }), g(e)
    }, O = () => s == null || w < s ? !1 : (n({
        variant: `error`,
        title: `Seat limit reached (${s} paid seats). Free a seat or purchase additional seats to activate more members.`
    }), !0), k = e => n({
        variant: `error`,
        title: e.message
    }), A = e => {
        !e.seat && O() || c.mutate({
            member_uu: e.uu,
            active: !e.seat
        }, {
            onSuccess: () => n({
                variant: `success`,
                title: e.seat ? `Seat freed` : `Seat assigned`
            }),
            onError: k
        })
    };
    return (0, q.jsxs)(`div`, {
        className: `tim-card`,
        children: [(0, q.jsxs)(`div`, {
            className: `tim-card-t`,
            children: [`Members · `, w, ` active seats`]
        }), (0, q.jsxs)(`div`, {
            className: `tim-seatbar`,
            style: {
                marginBottom: 14
            },
            children: [(0, q.jsx)(`div`, {
                className: `tim-pbar`,
                style: {
                    flex: 1,
                    maxWidth: 280
                },
                children: (0, q.jsx)(`i`, {
                    style: {
                        width: `${s?w/s*100:0}%`
                    }
                })
            }), (0, q.jsxs)(`span`, {
                className: `tim-tiny`,
                children: [w, ` of `, s ? ? `∞`, ` paid seats · ₹30/user/mo add-on`]
            })]
        }), (0, q.jsx)(h, {
            ph: `Search name, email or dept…`,
            onSearch: f,
            actions: e === `admin` ? (0, q.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: () => v(!0),
                children: `＋ Add from directory`
            }) : void 0
        }), (0, q.jsx)(E, {
            widths: [`22%`, `15%`, `23%`, `13%`, `12%`, `8%`, `7%`],
            cols: [{
                key: `name`,
                label: `Name`,
                cell: e => (0, q.jsx)(`td`, {
                    children: (0, q.jsxs)(`span`, {
                        className: `tim-ec`,
                        children: [(0, q.jsx)(S, {
                            name: e.name,
                            color: e.av
                        }), e.name]
                    })
                })
            }, {
                key: `desig`,
                label: `Designation`,
                funnel: !0,
                cell: e => (0, q.jsx)(`td`, {
                    children: e.desig
                })
            }, {
                key: `email`,
                label: `Email`,
                cell: e => (0, q.jsx)(`td`, {
                    className: `tim-mut`,
                    children: e.email
                })
            }, {
                key: `dept`,
                label: `Department`,
                funnel: !0,
                cell: e => (0, q.jsx)(`td`, {
                    children: e.dept
                })
            }, {
                key: `rate`,
                label: `Rate /h`,
                val: e => e.rateRaw ? ? -1,
                cell: e => (0, q.jsx)(`td`, {
                    children: e.rateRaw === null ? (0, q.jsx)(`span`, {
                        className: `tim-mut`,
                        children: `—`
                    }) : D(e.rateRaw, t.currency, t)
                })
            }, {
                key: `seat`,
                label: `Seat`,
                val: e => e.seat ? `Active` : `No seat`,
                cell: t => {
                    let n = t.seat ? (0, q.jsx)(`span`, {
                        className: `chip cp`,
                        children: `Active`
                    }) : (0, q.jsx)(`span`, {
                        className: `chip ci`,
                        children: `No seat`
                    });
                    return (0, q.jsx)(`td`, {
                        children: e === `admin` ? (0, q.jsx)(`span`, {
                            style: {
                                cursor: `pointer`
                            },
                            title: `Toggle seat`,
                            onClick: () => A(t),
                            children: n
                        }) : n
                    })
                }
            }, {
                key: `_act`,
                label: ``,
                sortable: !1,
                cell: t => (0, q.jsx)(`td`, {
                    children: (0, q.jsx)(`div`, {
                        style: {
                            display: `flex`,
                            gap: 8,
                            justifyContent: `flex-end`
                        },
                        children: e === `admin` ? (0, q.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs tim-bxs`,
                            style: {
                                fontSize: 14,
                                padding: `5px 10px`
                            },
                            title: `Edit member`,
                            onClick: () => T(t),
                            children: `✎`
                        }) : null
                    })
                })
            }],
            data: a,
            query: d,
            searchKeys: e => `${e.name} ${e.email} ${e.dept}`,
            empty: `No members`,
            pageSize: 10,
            rowKey: e => e.uu
        }), e === `admin` && (0, q.jsx)(ae, {
            open: _,
            onClose: () => v(!1)
        }), (0, q.jsxs)(m, {
            open: p != null,
            title: `Edit Member`,
            onClose: () => g(null),
            children: [(0, q.jsxs)(`div`, {
                className: `tim-grid2`,
                children: [(0, q.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, q.jsx)(`label`, {
                        children: `Designation`
                    }), (0, q.jsx)(`input`, {
                        className: `form-input`,
                        value: b.desig,
                        disabled: !0,
                        title: `Managed in the HR directory`
                    })]
                }), (0, q.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, q.jsx)(`label`, {
                        children: `Department`
                    }), (0, q.jsx)(`input`, {
                        className: `form-input`,
                        value: b.dept,
                        disabled: !0,
                        title: `Managed in the HR directory`
                    })]
                }), (0, q.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, q.jsxs)(`label`, {
                        children: [`Billing rate /h (`, o(t), `)`]
                    }), (0, q.jsx)(`input`, {
                        className: `form-input`,
                        type: `number`,
                        placeholder: `Optional`,
                        value: b.rate,
                        onChange: e => x({ ...b,
                            rate: e.target.value
                        })
                    })]
                }), (0, q.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, q.jsx)(`label`, {
                        children: `Seat`
                    }), (0, q.jsxs)(`select`, {
                        className: `form-input`,
                        value: b.seat ? `1` : `0`,
                        onChange: e => x({ ...b,
                            seat: e.target.value === `1`
                        }),
                        children: [(0, q.jsx)(`option`, {
                            value: `1`,
                            children: `Active (uses a seat)`
                        }), (0, q.jsx)(`option`, {
                            value: `0`,
                            children: `No seat`
                        })]
                    })]
                })]
            }), (0, q.jsx)(z, {
                onCancel: () => g(null),
                onSave: () => {
                    if (p && !(b.seat && !p.seat && O())) {
                        if (l.mutate({
                                uu: p.uu,
                                billing_rate: b.rate.trim() === `` ? null : Number(b.rate)
                            }, {
                                onError: k
                            }), b.seat !== p.seat) {
                            c.mutate({
                                member_uu: p.uu,
                                active: b.seat
                            }, {
                                onSuccess: () => n({
                                    variant: `success`,
                                    title: `Member updated`
                                }),
                                onError: k
                            }), g(null);
                            return
                        }
                        g(null), n({
                            variant: `success`,
                            title: `Member updated`
                        })
                    }
                }
            })]
        })]
    })
}

function ae({
    open: e,
    onClose: t
}) {
    let {
        locale: n
    } = r(), {
        toast: a
    } = i(), [s, c] = (0, K.useState)(``), [l, u] = (0, K.useState)(``), [d, f] = (0, K.useState)(``), p = k(s, e), h = B(), g = p.data ? .items ? ? [], _ = g.find(e => String(e.employee_id) === l), v = () => {
        c(``), u(``), f(``), t()
    };
    return (0, q.jsxs)(m, {
        open: e,
        title: `Add from directory`,
        onClose: v,
        children: [(0, q.jsxs)(`div`, {
            className: `tim-grid2`,
            children: [(0, q.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, q.jsx)(`label`, {
                    htmlFor: `ts-add-search`,
                    children: `Search directory`
                }), (0, q.jsx)(`input`, {
                    id: `ts-add-search`,
                    className: `form-input`,
                    value: s,
                    placeholder: `Name, email or employee no…`,
                    onChange: e => c(e.target.value)
                })]
            }), (0, q.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, q.jsxs)(`label`, {
                    htmlFor: `ts-add-rate`,
                    children: [`Billing rate /h (`, o(n), `)`]
                }), (0, q.jsx)(`input`, {
                    id: `ts-add-rate`,
                    className: `form-input`,
                    type: `number`,
                    min: 0,
                    placeholder: `Optional`,
                    value: d,
                    onChange: e => f(e.target.value)
                })]
            })]
        }), (0, q.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, q.jsx)(`label`, {
                htmlFor: `ts-add-employee`,
                children: `Employee`
            }), (0, q.jsxs)(`select`, {
                id: `ts-add-employee`,
                className: `form-input`,
                size: 6,
                value: _ ? l : ``,
                onChange: e => u(e.target.value),
                children: [(0, q.jsx)(`option`, {
                    value: ``,
                    children: `— Select an employee —`
                }), g.map(e => (0, q.jsx)(`option`, {
                    value: String(e.employee_id),
                    children: [e.name, e.designation, e.department].filter(Boolean).join(` · `)
                }, e.employee_id))]
            }), (0, q.jsx)(`div`, {
                className: `tim-tiny tim-mut`,
                children: p.isLoading ? `Loading directory…` : p.isError ? p.error.message : g.length === 0 ? `No addable employees — everyone active is already a member.` : `${g.length} employee${g.length===1?``:`s`} available · a new member starts with no seat`
            })]
        }), (0, q.jsx)(z, {
            onCancel: v,
            onSave: () => {
                if (!_) {
                    a({
                        variant: `error`,
                        title: `Pick an employee first`
                    });
                    return
                }
                h.mutate({
                    employee_id: _.employee_id,
                    billing_rate: d === `` ? null : Number(d)
                }, {
                    onSuccess: () => {
                        a({
                            variant: `success`,
                            title: `Member added`
                        }), v()
                    },
                    onError: e => a({
                        variant: `error`,
                        title: e.message
                    })
                })
            },
            saveLabel: h.isPending ? `Adding…` : `Add member`
        })]
    })
}
var oe = [
        [`name`, `Client name`],
        [`org`, `Organisation`],
        [`email`, `Email`],
        [`country`, `Country`],
        [`currency`, `Currency`],
        [`gst`, `GST number`],
        [`poc`, `Finance POC`]
    ],
    $ = {
        name: ``,
        org: ``,
        email: ``,
        country: ``,
        currency: ``,
        gst: ``,
        poc: ``
    };

function se(e) {
    return {
        client_name: e.name,
        organisation_name: e.org,
        email: e.email,
        country: e.country,
        currency: e.currency,
        gst_number: e.gst,
        finance_poc: e.poc
    }
}

function ce({
    role: e
}) {
    let {
        toast: t
    } = i(), n = (A().data ? .items ? ? []).map(H), r = I(), a = _(), o = L(), [s, c] = (0, K.useState)(``), [l, u] = (0, K.useState)(null), [d, f] = (0, K.useState)(!1), [p, g] = (0, K.useState)($), v = e => t({
        variant: `error`,
        title: e.message
    }), y = e => {
        window.confirm(`Delete client "${e.name}"? This cannot be undone.`) && o.mutate(e.uu, {
            onSuccess: () => t({
                variant: `success`,
                title: `Client deleted`
            }),
            onError: v
        })
    }, b = [{
        key: `name`,
        label: `Client`,
        cell: e => (0, q.jsx)(`td`, {
            children: (0, q.jsx)(`b`, {
                children: e.name
            })
        })
    }, {
        key: `org`,
        label: `Organisation`,
        cell: e => (0, q.jsx)(`td`, {
            children: e.org
        })
    }, {
        key: `email`,
        label: `Email`,
        cell: e => (0, q.jsx)(`td`, {
            className: `tim-mut`,
            children: e.email
        })
    }, {
        key: `country`,
        label: `Country`,
        funnel: !0,
        cell: e => (0, q.jsx)(`td`, {
            children: e.country
        })
    }, {
        key: `currency`,
        label: `Currency`,
        funnel: !0,
        cell: e => (0, q.jsx)(`td`, {
            children: (0, q.jsx)(`span`, {
                className: `tim-tag`,
                children: e.currency
            })
        })
    }, {
        key: `gst`,
        label: `GST`,
        cell: e => (0, q.jsx)(`td`, {
            className: `tim-tiny`,
            children: e.gst
        })
    }, {
        key: `poc`,
        label: `Finance POC`,
        cell: e => (0, q.jsx)(`td`, {
            children: e.poc
        })
    }, {
        key: `_act`,
        label: ``,
        sortable: !1,
        cell: t => (0, q.jsx)(`td`, {
            children: (0, q.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    justifyContent: `flex-end`
                },
                children: [(0, q.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs tim-bxs`,
                    style: {
                        fontSize: 14,
                        padding: `5px 10px`
                    },
                    title: `Edit client`,
                    onClick: () => {
                        g({
                            name: t.name,
                            org: t.org,
                            email: t.email,
                            country: t.country,
                            currency: t.currency,
                            gst: t.gst,
                            poc: t.poc
                        }), u(t.uu)
                    },
                    children: `✎`
                }), e === `admin` && (0, q.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs tim-bxs`,
                    style: {
                        fontSize: 14,
                        padding: `5px 10px`,
                        color: `var(--v-red, #dc2626)`
                    },
                    title: `Delete client`,
                    onClick: () => y(t),
                    children: `🗑`
                })]
            })
        })
    }], x = (0, K.useRef)(0), S = () => {
        u(null), f(!1), x.current += 1
    };
    return (0, q.jsxs)(`div`, {
        className: `tim-card`,
        children: [(0, q.jsx)(`div`, {
            className: `tim-card-t`,
            children: `Clients`
        }), (0, q.jsx)(h, {
            ph: `Search client or organisation…`,
            onSearch: c,
            actions: (0, q.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                onClick: () => {
                    g($), f(!0)
                },
                children: `＋ Add Client`
            })
        }), (0, q.jsx)(E, {
            widths: [`13%`, `17%`, `17%`, `9%`, `9%`, `13%`, `12%`, `10%`],
            cols: b,
            data: n,
            query: s,
            searchKeys: e => `${e.name} ${e.org} ${e.email}`,
            empty: `No clients`,
            rowKey: e => e.uu
        }), (0, q.jsxs)(m, {
            open: l != null || d,
            title: d ? `Add Client` : `Edit Client`,
            onClose: S,
            children: [(0, q.jsx)(`div`, {
                className: `tim-grid2`,
                children: oe.map(([e, t]) => (0, q.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, q.jsx)(`label`, {
                        children: t
                    }), (0, q.jsx)(`input`, {
                        className: `form-input`,
                        value: p[e],
                        onChange: t => g({ ...p,
                            [e]: t.target.value
                        })
                    })]
                }, e))
            }), (0, q.jsx)(z, {
                onCancel: S,
                saving: r.isPending || a.isPending,
                onSave: () => {
                    let e = x.current,
                        n = n => () => {
                            t({
                                variant: `success`,
                                title: n
                            }), x.current === e && S()
                        };
                    d ? r.mutate({ ...se(p),
                        client_name: p.name || `New Client`,
                        country: p.country || `IND`,
                        currency: p.currency || `INR`
                    }, {
                        onSuccess: n(`Client added`),
                        onError: v
                    }) : l && a.mutate({
                        uu: l,
                        ...se(p)
                    }, {
                        onSuccess: n(`Client updated`),
                        onError: v
                    })
                }
            })]
        })]
    })
}
var le = Object.fromEntries(U);

function ue(e) {
    return e.members.length ? e.members.map(e => ({
        memberUu: e.member_uu,
        role: e.role,
        name: e.name,
        rate: e.billing_rate === null ? `` : String(e.billing_rate)
    })) : e.mgrUu ? [{
        memberUu: e.mgrUu,
        role: `primary_manager`,
        rate: ``,
        name: e.mgr
    }] : []
}

function de(e, t) {
    let n = [];
    return t && e.some(e => !e.memberUu) && n.push(`Choose a member for every row, or remove the empty row.`), e.filter(e => e.role === `primary_manager`).length > 1 && n.push(`A project can have only one Primary Manager.`), n
}

function fe({
    rows: e,
    onChange: t,
    roster: n,
    rosterLoading: r,
    rosterError: i,
    serverErrors: a,
    attempted: o
}) {
    let s = (n, r) => t(e.map((e, t) => t === n ? { ...e,
            ...r
        } : e)),
        c = new Set(e.map(e => e.memberUu).filter(Boolean)),
        l = [...de(e, o), ...a];
    return (0, q.jsxs)(`div`, {
        className: `form-group`,
        children: [(0, q.jsx)(`label`, {
            children: `Members`
        }), e.map((r, i) => (0, q.jsxs)(`div`, {
            style: {
                display: `grid`,
                gridTemplateColumns: `2fr 1.5fr 1fr auto`,
                gap: 8,
                marginBottom: 6,
                alignItems: `center`
            },
            children: [(0, q.jsxs)(`select`, {
                "aria-label": `Member ${i+1}`,
                className: `form-input`,
                value: r.memberUu,
                onChange: e => s(i, {
                    memberUu: e.target.value
                }),
                children: [(0, q.jsx)(`option`, {
                    value: ``,
                    children: `Select a member`
                }), n.filter(e => e.uu === r.memberUu || !c.has(e.uu)).map(e => (0, q.jsx)(`option`, {
                    value: e.uu,
                    children: e.name
                }, e.uu))]
            }), (0, q.jsx)(`select`, {
                "aria-label": `Role ${i+1}`,
                className: `form-input`,
                value: r.role,
                onChange: e => s(i, {
                    role: e.target.value
                }),
                children: U.map(([e, t]) => (0, q.jsx)(`option`, {
                    value: e,
                    children: t
                }, e))
            }), (0, q.jsx)(`input`, {
                "aria-label": `Rate ${i+1}`,
                className: `form-input`,
                type: `number`,
                min: 0,
                placeholder: `Rate /h (optional)`,
                value: r.rate,
                onChange: e => s(i, {
                    rate: e.target.value
                })
            }), (0, q.jsx)(`button`, {
                type: `button`,
                className: `btn bs tim-bxs`,
                "aria-label": `Remove member ${i+1}`,
                title: `Remove member`,
                onClick: () => t(e.filter((e, t) => t !== i)),
                children: `✕`
            })]
        }, i)), (0, q.jsx)(`button`, {
            type: `button`,
            className: `btn bs tim-bxs`,
            disabled: n.length === 0 || c.size >= n.length,
            onClick: () => t([...e, {
                memberUu: ``,
                role: e.length === 0 ? `primary_manager` : `member`,
                rate: ``
            }]),
            children: `＋ Add member`
        }), l.map((e, t) => (0, q.jsx)(`div`, {
            className: `tim-tiny v-red`,
            role: `alert`,
            children: e
        }, t)), i ? (0, q.jsx)(`div`, {
            className: `tim-tiny tim-mut`,
            children: `Couldn't load workspace members — reload the page to try again.`
        }) : r ? (0, q.jsx)(`div`, {
            className: `tim-tiny tim-mut`,
            children: `Loading workspace members…`
        }) : n.length === 0 && (0, q.jsx)(`div`, {
            className: `tim-tiny tim-mut`,
            children: `No workspace members yet, so there is no one to add. Add them under Workspace → Members → ＋ Add from directory, then reopen this form.`
        })]
    })
}

function pe({
    rows: e,
    roster: t,
    creating: n
}) {
    let r = e => t.find(t => t.uu === e.memberUu) ? .name || e.name || `—`;
    return (0, q.jsxs)(`div`, {
        className: `form-group`,
        children: [(0, q.jsx)(`label`, {
            children: `Members`
        }), n ? (0, q.jsx)(`div`, {
            className: `tim-tiny`,
            children: `You will be this project's Primary Manager.`
        }) : e.length === 0 ? (0, q.jsx)(`div`, {
            className: `tim-tiny tim-mut`,
            children: `No members yet.`
        }) : (0, q.jsx)(`div`, {
            className: `tim-tiny`,
            children: e.map(e => `${r(e)} (${le[e.role]??e.role})`).join(` · `)
        }), (0, q.jsx)(`div`, {
            className: `tim-tiny tim-mut`,
            children: `Only a timesheet admin can change project members.`
        })]
    })
}

function me({
    role: e
}) {
    let {
        locale: t
    } = r(), {
        toast: n
    } = i(), a = (b().data ? .items ? ? []).map(f), o = A(), s = (o.data ? .items ? ? []).map(H), c = V(), l = (c.data ? .items ? ? []).map(C), u = R().data ? .burn ? ? [], p = j(), g = d(), _ = N(), [v, y] = (0, K.useState)(``), [x, S] = (0, K.useState)(null), [T, O] = (0, K.useState)(!1), [k, M] = (0, K.useState)({
        name: ``,
        clientUu: ``,
        clientName: ``,
        members: [],
        type: `External`,
        budType: `hours`,
        budget: 0
    }), [P, F] = (0, K.useState)([]), [I, L] = (0, K.useState)(!1), B = e => n({
        variant: `error`,
        title: e.message
    }), U = e => {
        e instanceof ee && e.details ? .members && F(e.details.members), B(e)
    }, W = e => {
        window.confirm(`Delete project "${e.name}"? This cannot be undone.`) && _.mutate(e.uu, {
            onSuccess: () => n({
                variant: `success`,
                title: `Project deleted`
            }),
            onError: B
        })
    }, G = e => u.find(t => t.project_uu === e) ? .pct ? ? 0, J = [{
        key: `name`,
        label: `Project`,
        cell: e => (0, q.jsxs)(`td`, {
            children: [(0, q.jsx)(`b`, {
                children: e.name
            }), (0, q.jsx)(`div`, {
                className: `tim-tiny`,
                children: e.desc
            })]
        })
    }, {
        key: `client`,
        label: `Client`,
        funnel: !0,
        val: e => e.client || `Internal`,
        cell: e => (0, q.jsx)(`td`, {
            children: e.client || (0, q.jsx)(`span`, {
                className: `tim-mut`,
                children: `Internal`
            })
        })
    }, {
        key: `mgr`,
        label: `Manager`,
        funnel: !0,
        cell: e => {
            let t = e.members.filter(e => e.role !== `primary_manager`).length;
            return (0, q.jsxs)(`td`, {
                children: [e.mgr, t > 0 && (0, q.jsxs)(`span`, {
                    className: `tim-tiny tim-mut`,
                    title: `${t} other member${t===1?``:`s`}`,
                    children: [` +`, t]
                })]
            })
        }
    }, {
        key: `type`,
        label: `Type`,
        funnel: !0,
        cell: e => (0, q.jsx)(`td`, {
            children: e.type === `External` ? (0, q.jsx)(`span`, {
                className: `chip cn`,
                children: `External`
            }) : (0, q.jsx)(`span`, {
                className: `chip ci`,
                children: `Internal`
            })
        })
    }, {
        key: `budget`,
        label: `Budget`,
        val: e => e.budget,
        cell: e => (0, q.jsx)(`td`, {
            children: e.budType === `none` ? (0, q.jsx)(`span`, {
                className: `tim-mut`,
                children: `—`
            }) : e.budType === `hours` ? `${e.budget}h` : D(e.budget, e.ccy, t)
        })
    }, {
        key: `burn`,
        label: `Burn`,
        sortable: !1,
        cell: e => {
            let t = e.budType === `none` ? 0 : G(e.uu);
            return (0, q.jsx)(`td`, {
                children: e.budType === `none` ? `—` : (0, q.jsxs)(q.Fragment, {
                    children: [(0, q.jsx)(`div`, {
                        className: `tim-pbar${t>=90?` warn`:``}`,
                        style: {
                            width: 70,
                            display: `inline-block`,
                            verticalAlign: `middle`
                        },
                        children: (0, q.jsx)(`i`, {
                            style: {
                                width: `${Math.min(t,100)}%`
                            }
                        })
                    }), ` `, (0, q.jsxs)(`span`, {
                        className: `tim-tiny${t>=90?` v-red`:``}`,
                        children: [t, `%`]
                    })]
                })
            })
        }
    }, {
        key: `status`,
        label: `Status`,
        funnel: !0,
        cell: e => (0, q.jsx)(`td`, {
            children: (0, q.jsx)(w, {
                st: e.status
            })
        })
    }, {
        key: `_act`,
        label: ``,
        sortable: !1,
        cell: t => (0, q.jsx)(`td`, {
            children: (0, q.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    justifyContent: `flex-end`
                },
                children: [(0, q.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs tim-bxs`,
                    style: {
                        fontSize: 14,
                        padding: `5px 10px`
                    },
                    title: `Edit project`,
                    onClick: () => {
                        M({
                            name: t.name,
                            clientUu: t.clientUu || ``,
                            clientName: t.client || ``,
                            members: ue(t),
                            type: t.type,
                            budType: t.budType,
                            budget: t.budget
                        }), F([]), L(!1), S(t.uu)
                    },
                    children: `✎`
                }), e === `admin` && (0, q.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs tim-bxs`,
                    style: {
                        fontSize: 14,
                        padding: `5px 10px`,
                        color: `var(--v-red, #dc2626)`
                    },
                    title: `Delete project`,
                    onClick: () => W(t),
                    children: `🗑`
                })]
            })
        })
    }], Y = (0, q.jsxs)(q.Fragment, {
        children: [(0, q.jsxs)(`div`, {
            className: `tim-grid2`,
            children: [(0, q.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, q.jsx)(`label`, {
                    children: `Project name`
                }), (0, q.jsx)(`input`, {
                    className: `form-input`,
                    value: k.name,
                    onChange: e => M({ ...k,
                        name: e.target.value
                    })
                })]
            }), (0, q.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, q.jsx)(`label`, {
                    children: `Client`
                }), (0, q.jsxs)(`select`, {
                    className: `form-input`,
                    value: k.clientUu,
                    onChange: e => M({ ...k,
                        clientUu: e.target.value
                    }),
                    children: [(0, q.jsx)(`option`, {
                        value: ``,
                        children: `Internal (none)`
                    }), s.map(e => (0, q.jsx)(`option`, {
                        value: e.uu,
                        children: e.name
                    }, e.uu)), k.clientUu && !s.some(e => e.uu === k.clientUu) && (0, q.jsxs)(`option`, {
                        value: k.clientUu,
                        children: [k.clientName || `Current client`, e === `admin` && o.isSuccess ? ` (deleted)` : ``]
                    })]
                })]
            }), (0, q.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, q.jsx)(`label`, {
                    children: `Type`
                }), (0, q.jsxs)(`select`, {
                    className: `form-input`,
                    value: k.type,
                    onChange: e => M({ ...k,
                        type: e.target.value
                    }),
                    children: [(0, q.jsx)(`option`, {
                        children: `External`
                    }), (0, q.jsx)(`option`, {
                        children: `Internal`
                    })]
                })]
            }), (0, q.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, q.jsx)(`label`, {
                    children: `Budget type`
                }), (0, q.jsxs)(`select`, {
                    className: `form-input`,
                    value: k.budType,
                    onChange: e => M({ ...k,
                        budType: e.target.value
                    }),
                    children: [(0, q.jsx)(`option`, {
                        value: `hours`,
                        children: `Hours`
                    }), (0, q.jsx)(`option`, {
                        value: `fees`,
                        children: `Fees`
                    }), (0, q.jsx)(`option`, {
                        value: `none`,
                        children: `None`
                    })]
                })]
            }), (0, q.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, q.jsx)(`label`, {
                    children: `Budget amount`
                }), (0, q.jsx)(`input`, {
                    className: `form-input`,
                    type: `number`,
                    value: k.budget || ``,
                    placeholder: `e.g. 600`,
                    onChange: e => M({ ...k,
                        budget: parseInt(e.target.value) || 0
                    })
                })]
            })]
        }), e === `admin` ? (0, q.jsx)(fe, {
            rows: k.members,
            onChange: e => {
                M({ ...k,
                    members: e
                }), F([])
            },
            roster: l,
            rosterLoading: c.isLoading,
            rosterError: c.isError,
            serverErrors: P,
            attempted: I
        }) : (0, q.jsx)(pe, {
            rows: k.members,
            roster: l,
            creating: T
        })]
    }), X = (0, K.useRef)(0), Z = () => {
        S(null), O(!1), F([]), L(!1), X.current += 1
    }, Q = () => ({
        project_name: k.name || `New Project`,
        client_uu: k.clientUu || null,
        project_type: k.type === `External` ? `external` : `internal`,
        budget_type: k.budType,
        budget_amount: k.budType === `none` ? null : k.budget,
        ...e === `admin` && {
            members: k.members.map(e => ({
                member_uu: e.memberUu,
                role: e.role,
                billing_rate: e.rate.trim() === `` ? null : Number(e.rate)
            }))
        }
    });
    return (0, q.jsxs)(`div`, {
        className: `tim-card`,
        children: [(0, q.jsx)(`div`, {
            className: `tim-card-t`,
            children: `Projects`
        }), (0, q.jsx)(h, {
            ph: `Search project or client…`,
            onSearch: y,
            actions: (0, q.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                onClick: () => {
                    M({
                        name: ``,
                        clientUu: ``,
                        clientName: ``,
                        members: [],
                        type: `External`,
                        budType: `none`,
                        budget: 0
                    }), F([]), L(!1), O(!0)
                },
                children: `＋ Create Project`
            })
        }), (0, q.jsx)(E, {
            widths: [`20%`, `14%`, `13%`, `10%`, `11%`, `12%`, `10%`, `10%`],
            cols: J,
            data: a,
            query: v,
            searchKeys: e => `${e.name} ${e.client??``} ${e.mgr}`,
            empty: `No projects`,
            rowKey: e => e.uu
        }), (0, q.jsxs)(m, {
            open: x != null || T,
            title: T ? `Create Project` : `Edit Project`,
            onClose: Z,
            children: [Y, (0, q.jsx)(z, {
                onCancel: Z,
                saveLabel: T ? `Create Project` : `Save`,
                saving: p.isPending || g.isPending,
                onSave: () => {
                    L(!0);
                    let t = e === `admin` ? de(k.members, !0) : [];
                    if (t.length) {
                        n({
                            variant: `error`,
                            title: t[0]
                        });
                        return
                    }
                    let r = X.current,
                        i = e => () => {
                            n({
                                variant: `success`,
                                title: e
                            }), X.current === r && Z()
                        };
                    T ? p.mutate(Q(), {
                        onSuccess: i(`Project created`),
                        onError: U
                    }) : x && g.mutate({
                        uu: x,
                        ...Q()
                    }, {
                        onSuccess: i(`Project updated`),
                        onError: U
                    })
                }
            })]
        })]
    })
}

function he(e) {
    let {
        locale: t
    } = r(), {
        toast: n
    } = i(), a = (b().data ? .items ? ? []).map(f), s = P().data ? .items ? ? [], c = M(), l = p(), [u, d] = (0, K.useState)(``), [g, _] = (0, K.useState)(!1), [v, y] = (0, K.useState)(null), [x, S] = (0, K.useState)({
        name: ``,
        bill: !0,
        rate: ``
    }), C = (0, K.useRef)(0), [w, T] = (0, K.useState)({
        projUu: ``,
        name: ``,
        bill: !0,
        rate: ``
    }), O = new Map(a.map(e => [e.uu, e.client])), k = new Map(a.map(e => [e.uu, e.ccy])), A = s.map(e => ({
        uu: e.uu,
        projectUu: e.project_uu,
        project: e.project_name,
        client: O.get(e.project_uu) ? ? null,
        n: e.name,
        bill: e.is_billable,
        rate: e.task_rate ? ? null,
        ccy: k.get(e.project_uu) ? ? t.currency
    })), j = e => {
        S({
            name: e.n,
            bill: e.bill,
            rate: e.rate === null ? `` : String(e.rate)
        }), y(e)
    };
    return (0, q.jsxs)(`div`, {
        className: `tim-card`,
        children: [(0, q.jsx)(`div`, {
            className: `tim-card-t`,
            children: `Tasks by project`
        }), (0, q.jsx)(h, {
            ph: `Search task or project…`,
            onSearch: d,
            actions: (0, q.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                onClick: () => {
                    T({
                        projUu: a[0] ? .uu ? ? ``,
                        name: ``,
                        bill: !0,
                        rate: ``
                    }), _(!0)
                },
                children: `＋ Add Task`
            })
        }), (0, q.jsx)(E, {
            widths: [`28%`, `26%`, `16%`, `20%`, `10%`],
            cols: [{
                key: `project`,
                label: `Project`,
                funnel: !0,
                cell: e => (0, q.jsxs)(`td`, {
                    children: [(0, q.jsx)(`b`, {
                        children: e.project
                    }), e.client ? (0, q.jsx)(`div`, {
                        className: `tim-tiny tim-mut`,
                        children: e.client
                    }) : null]
                })
            }, {
                key: `n`,
                label: `Task`,
                cell: e => (0, q.jsx)(`td`, {
                    children: e.n
                })
            }, {
                key: `bill`,
                label: `Billable`,
                funnel: !0,
                val: e => e.bill ? `Billable` : `Non-bill`,
                cell: e => (0, q.jsx)(`td`, {
                    children: e.bill ? (0, q.jsx)(`span`, {
                        className: `chip cp`,
                        children: `Billable`
                    }) : (0, q.jsx)(`span`, {
                        className: `chip ci`,
                        children: `Non-bill`
                    })
                })
            }, {
                key: `rate`,
                label: `Task rate /h`,
                val: e => e.rate ? ? -1,
                cell: e => (0, q.jsx)(`td`, {
                    children: e.rate === null ? (0, q.jsx)(`span`, {
                        className: `tim-mut`,
                        children: `—`
                    }) : D(e.rate, e.ccy, t)
                })
            }, {
                key: `_act`,
                label: ``,
                sortable: !1,
                cell: e => (0, q.jsx)(`td`, {
                    children: (0, q.jsx)(`div`, {
                        style: {
                            display: `flex`,
                            gap: 8,
                            justifyContent: `flex-end`
                        },
                        children: (0, q.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs tim-bxs`,
                            style: {
                                fontSize: 14,
                                padding: `5px 10px`
                            },
                            title: `Edit task`,
                            onClick: () => j(e),
                            children: `✎`
                        })
                    })
                })
            }],
            data: A,
            query: u,
            searchKeys: e => `${e.project} ${e.n}`,
            empty: `No tasks`,
            rowKey: (e, t) => `${e.project}-${e.n}-${t}`
        }), (0, q.jsxs)(m, {
            open: g,
            title: `Add Task`,
            onClose: () => _(!1),
            children: [(0, q.jsxs)(`div`, {
                className: `tim-grid2`,
                children: [(0, q.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, q.jsx)(`label`, {
                        children: `Project`
                    }), (0, q.jsx)(`select`, {
                        className: `form-input`,
                        value: w.projUu,
                        onChange: e => T({ ...w,
                            projUu: e.target.value
                        }),
                        children: a.map(e => (0, q.jsx)(`option`, {
                            value: e.uu,
                            children: e.name
                        }, e.uu))
                    })]
                }), (0, q.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, q.jsx)(`label`, {
                        children: `Task name`
                    }), (0, q.jsx)(`input`, {
                        className: `form-input`,
                        value: w.name,
                        onChange: e => T({ ...w,
                            name: e.target.value
                        })
                    })]
                }), (0, q.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, q.jsx)(`label`, {
                        children: `Billable`
                    }), (0, q.jsxs)(`select`, {
                        className: `form-input`,
                        value: w.bill ? `1` : `0`,
                        onChange: e => T({ ...w,
                            bill: e.target.value === `1`
                        }),
                        children: [(0, q.jsx)(`option`, {
                            value: `1`,
                            children: `Billable`
                        }), (0, q.jsx)(`option`, {
                            value: `0`,
                            children: `Non-billable`
                        })]
                    })]
                }), (0, q.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, q.jsxs)(`label`, {
                        children: [`Task rate /h (`, o(t), `)`]
                    }), (0, q.jsx)(`input`, {
                        className: `form-input`,
                        type: `number`,
                        placeholder: `Optional — inherits project rate`,
                        value: w.rate,
                        onChange: e => T({ ...w,
                            rate: e.target.value
                        })
                    })]
                })]
            }), (0, q.jsx)(z, {
                onCancel: () => {
                    _(!1), C.current += 1
                },
                saving: c.isPending,
                onSave: () => {
                    let e = C.current;
                    c.mutate({
                        project_uu: w.projUu,
                        name: w.name || `New Task`,
                        is_billable: w.bill,
                        task_rate: w.rate.trim() === `` ? null : Number(w.rate)
                    }, {
                        onSuccess: () => {
                            n({
                                variant: `success`,
                                title: `Task added`
                            }), C.current === e && _(!1)
                        },
                        onError: e => n({
                            variant: `error`,
                            title: e.message
                        })
                    })
                }
            })]
        }), (0, q.jsxs)(m, {
            open: v != null,
            title: `Edit Task`,
            onClose: () => y(null),
            children: [(0, q.jsxs)(`div`, {
                className: `tim-grid2`,
                children: [(0, q.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, q.jsx)(`label`, {
                        children: `Task name`
                    }), (0, q.jsx)(`input`, {
                        className: `form-input`,
                        value: x.name,
                        onChange: e => S({ ...x,
                            name: e.target.value
                        })
                    })]
                }), (0, q.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, q.jsx)(`label`, {
                        children: `Billable`
                    }), (0, q.jsxs)(`select`, {
                        className: `form-input`,
                        value: x.bill ? `1` : `0`,
                        onChange: e => S({ ...x,
                            bill: e.target.value === `1`
                        }),
                        children: [(0, q.jsx)(`option`, {
                            value: `1`,
                            children: `Billable`
                        }), (0, q.jsx)(`option`, {
                            value: `0`,
                            children: `Non-billable`
                        })]
                    })]
                }), (0, q.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, q.jsxs)(`label`, {
                        children: [`Task rate /h (`, o(t), `)`]
                    }), (0, q.jsx)(`input`, {
                        className: `form-input`,
                        type: `number`,
                        placeholder: `Optional — inherits project rate`,
                        value: x.rate,
                        onChange: e => S({ ...x,
                            rate: e.target.value
                        })
                    })]
                })]
            }), (0, q.jsx)(z, {
                onCancel: () => {
                    y(null), C.current += 1
                },
                saving: l.isPending,
                onSave: () => {
                    if (!v) return;
                    let e = C.current;
                    l.mutate({
                        uu: v.uu,
                        name: x.name,
                        is_billable: x.bill,
                        task_rate: x.rate.trim() === `` ? null : Number(x.rate)
                    }, {
                        onSuccess: () => {
                            n({
                                variant: `success`,
                                title: `Task updated`
                            }), C.current === e && y(null)
                        },
                        onError: e => n({
                            variant: `error`,
                            title: e.message
                        })
                    })
                }
            })]
        })]
    })
}
export {
    te as n, J as r, re as t
};