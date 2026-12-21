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
    O as a,
    T as o,
    l as s,
    m as c
} from "./constants-DGegSzAF.js";
import {
    m as l,
    r as u,
    u as d
} from "./atoms-DRm8jihV.js";
import {
    b as f
} from "./mutations-BU570E9L.js";
import {
    t as p
} from "./format-Di0JtVRW.js";
var m = e(t(), 1),
    h = n();

function g() {
    let {
        atsL: e
    } = p(), {
        toast: t
    } = r(), {
        data: n
    } = a(), {
        data: g
    } = s(), {
        data: _
    } = i(), {
        data: v
    } = c({
        pageSize: 100
    }), {
        data: y
    } = o(), b = f(), x = n ? ? [], S = (0, m.useMemo)(() => g ? .data ? ? [], [g]), C = (0, m.useMemo)(() => _ ? .data ? ? [], [_]), w = (0, m.useMemo)(() => v ? .data ? ? [], [v]), T = (0, m.useMemo)(() => y ? .data ? ? [], [y]), E = S.filter(e => e.status === `approved`).length, D = t => {
        if (t.entityType === `offer`) {
            let n = C.find(e => e.id === t.entityId),
                r = n ? w.find(e => e.id === n.candidateId) : void 0,
                i = n ? T.find(e => e.id === n.jobId) : void 0;
            return {
                who: r ? `${r.firstName} ${r.lastName}` : `Candidate`,
                type: `Offer approval`,
                detail: `${i?.title??`Role`} · ${n?e(n.ctc):`—`} CTC`
            }
        }
        let n = T.find(e => e.id === t.entityId);
        return {
            who: n ? .title ? ? `Job requisition`,
            type: `Job approval`,
            detail: `${n?.dept??``} · ${n?.loc??``}`
        }
    };
    return (0, h.jsxs)(`div`, {
        className: `atsx-body`,
        children: [(0, h.jsxs)(`div`, {
            className: `atsx-kpis`,
            style: {
                gridTemplateColumns: `repeat(3,1fr)`
            },
            children: [(0, h.jsx)(d, {
                ic: `⏳`,
                val: x.length,
                lbl: `Pending your action`,
                tone: `amber`
            }), (0, h.jsx)(d, {
                ic: `✅`,
                val: E,
                lbl: `Approved this month`,
                tone: `green`
            }), (0, h.jsx)(d, {
                ic: `⏱️`,
                val: `1.2d`,
                lbl: `Avg decision time`,
                tone: `blue`
            })]
        }), (0, h.jsxs)(`div`, {
            className: `atsx-card`,
            children: [(0, h.jsx)(`div`, {
                className: `atsx-card-h`,
                children: (0, h.jsx)(`div`, {
                    className: `atsx-card-t`,
                    children: `Pending Approvals`
                })
            }), x.length ? x.map(e => {
                let n = D(e);
                return (0, h.jsxs)(l, {
                    children: [(0, h.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            gap: 10,
                            flex: 1
                        },
                        children: [(0, h.jsx)(u, {
                            name: n.who
                        }), (0, h.jsxs)(`div`, {
                            children: [(0, h.jsxs)(`div`, {
                                className: `atsx-set-lbl`,
                                children: [n.who, ` · `, n.type]
                            }), (0, h.jsxs)(`div`, {
                                className: `atsx-set-hint`,
                                children: [n.detail, ` · step `, e.currentStep, ` of `, e.totalSteps]
                            })]
                        })]
                    }), (0, h.jsxs)(`span`, {
                        style: {
                            display: `flex`,
                            gap: 6
                        },
                        children: [(0, h.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bxs`,
                            onClick: () => {
                                b.mutate({
                                    id: e.id,
                                    decision: `reject`
                                }), t({
                                    variant: `warning`,
                                    title: `Offer rejected`
                                })
                            },
                            children: `Reject`
                        }), (0, h.jsx)(`button`, {
                            type: `button`,
                            className: `btn bp bxs`,
                            onClick: () => {
                                b.mutate({
                                    id: e.id,
                                    decision: `approve`
                                }), t({
                                    variant: `success`,
                                    title: `Offer approved`
                                })
                            },
                            children: `Approve`
                        })]
                    })]
                }, e.id)
            }) : (0, h.jsx)(`div`, {
                className: `atsx-empty`,
                children: `Nothing waiting on you — inbox zero.`
            })]
        })]
    })
}
export {
    g as t
};