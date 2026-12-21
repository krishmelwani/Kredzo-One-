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
} from "./Toast-3fL0CG5X.js";
import "./ui-DNbO7hJK.js";
import {
    A as i,
    T as a,
    m as o
} from "./constants-DGegSzAF.js";
import {
    _ as s,
    f as c,
    g as l,
    n as u,
    u as d,
    x as f
} from "./atoms-DRm8jihV.js";
import {
    P as p,
    _ as m
} from "./mutations-BU570E9L.js";
import {
    t as h
} from "./format-Di0JtVRW.js";
import {
    a as g
} from "./modals-C6e2KPv3.js";
var _ = e(t(), 1),
    v = n(),
    y = {
        draft: `idle`,
        pending_approval: `prog`,
        sent: `prog`,
        accepted: `ok`,
        rejected: `bad`,
        expired: `idle`,
        withdrawn: `warn`
    };

function b() {
    let {
        atsL: e,
        formatDate: t
    } = h(), {
        toast: n
    } = r(), {
        data: b
    } = i(), {
        data: x
    } = o({
        pageSize: 100
    }), {
        data: S
    } = a(), C = m(), w = p(), [T, E] = (0, _.useState)(null), [D, O] = (0, _.useState)(!1), k = (0, _.useMemo)(() => b ? .data ? ? [], [b]), A = (0, _.useMemo)(() => x ? .data ? ? [], [x]), j = (0, _.useMemo)(() => S ? .data ? ? [], [S]), M = e => A.find(t => t.id === e), N = e => {
        let t = M(e);
        return t ? `${t.firstName} ${t.lastName}` : `Candidate`
    }, P = e => j.find(t => t.id === e), [F, I] = (0, _.useState)({
        col: -1,
        dir: 1
    }), L = (n, r) => {
        switch (r) {
            case 0:
                return N(n.candidateId);
            case 1:
                return P(n.jobId) ? .title ? ? ``;
            case 2:
                return P(n.jobId) ? .dept ? ? ``;
            case 3:
                return e(n.ctc);
            case 4:
                return n.joiningDate ? t(n.joiningDate) : ``;
            default:
                return n.status
        }
    }, R = (0, _.useMemo)(() => F.col < 0 ? k : k.slice().sort((e, t) => f(L(e, F.col), L(t, F.col)) * F.dir), [k, F, A, j]), z = e => I(t => t.col === e ? {
        col: e,
        dir: t.dir * -1
    } : {
        col: e,
        dir: 1
    }), B = k.filter(e => e.status === `accepted`).length, V = k.filter(e => e.status === `sent`).length, H = k.filter(e => [`accepted`, `rejected`].includes(e.status)).length, U = H ? Math.round(B / H * 1e3) / 10 : 0;
    return (0, v.jsxs)(`div`, {
        className: `atsx-body`,
        children: [(0, v.jsxs)(`div`, {
            className: `atsx-kpis`,
            style: {
                gridTemplateColumns: `repeat(4,1fr)`
            },
            children: [(0, v.jsx)(d, {
                ic: `📨`,
                val: k.length,
                lbl: `Total Offers`,
                tone: `accent`
            }), (0, v.jsx)(d, {
                ic: `✅`,
                val: B,
                lbl: `Accepted`,
                tone: `green`
            }), (0, v.jsx)(d, {
                ic: `⏳`,
                val: V,
                lbl: `Awaiting`,
                tone: `amber`
            }), (0, v.jsx)(d, {
                ic: `📈`,
                val: `${U}%`,
                lbl: `Accept Rate`,
                tone: `blue`
            })]
        }), (0, v.jsxs)(`div`, {
            className: `atsx-card`,
            children: [(0, v.jsxs)(`div`, {
                className: `atsx-card-h`,
                children: [(0, v.jsx)(`div`, {
                    className: `atsx-card-t`,
                    children: `Offers`
                }), (0, v.jsx)(`span`, {
                    style: {
                        marginLeft: `auto`
                    },
                    children: (0, v.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        onClick: () => O(!0),
                        children: `＋ New Offer`
                    })
                })]
            }), (0, v.jsx)(`div`, {
                className: `atsx-tbl-wrap`,
                children: (0, v.jsxs)(`table`, {
                    className: `atsx-tbl tbl-std`,
                    children: [(0, v.jsx)(`thead`, {
                        children: (0, v.jsx)(`tr`, {
                            children: [`Candidate`, `Role`, `Dept`, `CTC`, `Joining`, `Status`].map((e, t) => (0, v.jsx)(s, {
                                label: e,
                                active: F.col === t,
                                dir: F.dir,
                                onSort: () => z(t)
                            }, e))
                        })
                    }), (0, v.jsx)(`tbody`, {
                        children: R.map(n => (0, v.jsxs)(`tr`, {
                            onClick: () => E(n),
                            children: [(0, v.jsx)(`td`, {
                                children: (0, v.jsx)(c, {
                                    name: N(n.candidateId)
                                })
                            }), (0, v.jsx)(`td`, {
                                children: P(n.jobId) ? .title ? ? ``
                            }), (0, v.jsx)(`td`, {
                                children: P(n.jobId) ? .dept ? ? ``
                            }), (0, v.jsx)(`td`, {
                                children: (0, v.jsx)(`b`, {
                                    children: e(n.ctc)
                                })
                            }), (0, v.jsx)(`td`, {
                                style: {
                                    color: `var(--ink-muted)`
                                },
                                children: n.joiningDate ? t(n.joiningDate) : `—`
                            }), (0, v.jsx)(`td`, {
                                children: (0, v.jsx)(l, {
                                    cls: y[n.status] ? ? `idle`,
                                    children: n.status
                                })
                            })]
                        }, n.id))
                    })]
                })
            }), (0, v.jsxs)(`div`, {
                className: `atsx-ai`,
                style: {
                    marginTop: 12
                },
                children: [(0, v.jsx)(u, {
                    children: `✦ Offer → Payroll`
                }), (0, v.jsx)(`div`, {
                    style: {
                        fontSize: 12.5,
                        color: `var(--ink)`,
                        marginTop: 6
                    },
                    children: `Accepted offers convert to a Kredily Payroll employee in one click — the only ATS with native payroll handoff.`
                })]
            })]
        }), T ? (0, v.jsx)(g, {
            open: !0,
            onClose: () => E(null),
            offer: T,
            candidateId: T.candidateId,
            jobId: T.jobId,
            onSave: () => {
                w.mutate({
                    id: T.id,
                    status: `pending_approval`
                }, {
                    onSuccess: () => {
                        E(null), n({
                            variant: `success`,
                            title: `Offer sent`
                        })
                    },
                    onError: e => n({
                        variant: `error`,
                        title: e instanceof Error ? e.message : `Could not send offer`
                    })
                })
            },
            onTransition: (e, t, r) => {
                w.mutate({
                    id: e,
                    status: t,
                    ...r ? ? {}
                }, {
                    onSuccess: () => n({
                        variant: `success`,
                        title: t === `accepted` ? `Offer accepted` : `Offer marked declined`
                    }),
                    onError: e => n({
                        variant: `error`,
                        title: e instanceof Error ? e.message : `Could not update offer`
                    })
                })
            }
        }) : null, D ? (0, v.jsx)(g, {
            open: !0,
            onClose: () => O(!1),
            candidateId: ``,
            jobId: ``,
            candidates: A,
            jobs: j,
            onSave: e => {
                C.mutate(e), O(!1), n({
                    variant: `success`,
                    title: `Offer created as draft`
                })
            }
        }) : null]
    })
}
var x = () => (0, v.jsx)(b, {});
export {
    x as component
};