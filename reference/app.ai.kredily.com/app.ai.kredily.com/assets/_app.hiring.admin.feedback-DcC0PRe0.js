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
    C as r,
    L as i,
    m as a
} from "./constants-DGegSzAF.js";
import {
    a as o,
    g as s,
    m as c,
    r as l,
    u
} from "./atoms-DRm8jihV.js";
var d = e(t(), 1),
    f = n(),
    p = {
        hire: `Strong Yes`,
        maybe: `Maybe`,
        no_hire: `No Hire`
    },
    m = {
        hire: `ok`,
        maybe: `warn`,
        no_hire: `bad`
    };

function h() {
    let {
        data: e
    } = i(), {
        data: t
    } = r(), {
        data: n
    } = a({
        pageSize: 100
    }), [h, g] = (0, d.useState)(``), _ = (0, d.useMemo)(() => e ? .data ? ? [], [e]), v = (0, d.useMemo)(() => t ? .data ? ? [], [t]), y = (0, d.useMemo)(() => n ? .data ? ? [], [n]), b = (0, d.useMemo)(() => {
        let e = new Map;
        for (let t of v) {
            let n = e.get(t.candidateId) ? ? {
                    rounds: [],
                    cards: []
                },
                r = _.find(e => e.interviewId === t.id);
            n.rounds.push({
                i: t,
                done: !!r
            }), r && n.cards.push(r), e.set(t.candidateId, n)
        }
        return [...e.entries()].map(([e, t]) => ({
            cand: y.find(t => t.id === e),
            ...t
        })).filter(e => e.cand)
    }, [v, _, y]), x = b.filter(e => e.rounds.length && e.rounds.every(e => e.done)).length, S = b.filter(e => e.rounds.some(e => e.done) && e.rounds.some(e => !e.done)).length, C = b.filter(e => e.rounds.length && e.rounds.every(e => !e.done)).length, w = h ? b.filter(e => e.cand ? .id === h) : b;
    return (0, f.jsxs)(`div`, {
        className: `atsx-body`,
        children: [(0, f.jsxs)(`div`, {
            className: `atsx-card`,
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 10,
                flexWrap: `wrap`
            },
            children: [(0, f.jsxs)(`div`, {
                className: `atsx-card-t`,
                style: {
                    marginRight: `auto`
                },
                children: [`Interview Feedback `, (0, f.jsx)(`small`, {
                    children: `feedback across all interview rounds, per candidate`
                })]
            }), (0, f.jsxs)(`select`, {
                className: `atsx-sel`,
                value: h,
                onChange: e => g(e.target.value),
                children: [(0, f.jsx)(`option`, {
                    value: ``,
                    children: `All Candidates`
                }), b.map(e => (0, f.jsxs)(`option`, {
                    value: e.cand ? .id,
                    children: [e.cand ? .firstName, ` `, e.cand ? .lastName]
                }, e.cand ? .id))]
            })]
        }), (0, f.jsxs)(`div`, {
            className: `atsx-kpis`,
            style: {
                gridTemplateColumns: `repeat(3,1fr)`
            },
            children: [(0, f.jsx)(u, {
                ic: `✅`,
                val: x,
                lbl: `Feedback Complete`,
                tone: `green`
            }), (0, f.jsx)(u, {
                ic: `🟡`,
                val: S,
                lbl: `Partial Feedback`,
                tone: `amber`
            }), (0, f.jsx)(u, {
                ic: `🔴`,
                val: C,
                lbl: `Awaiting Feedback`,
                tone: `red`
            })]
        }), (0, f.jsx)(`div`, {
            className: `atsx-card`,
            children: w.length ? w.map(e => {
                let t = e.cards.length ? e.cards.reduce((e, t) => e + t.overallRating, 0) / e.cards.length : null,
                    n = e.cards[0] ? .recommendation;
                return (0, f.jsxs)(c, {
                    children: [(0, f.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            gap: 10,
                            flex: 1,
                            flexWrap: `wrap`
                        },
                        children: [(0, f.jsx)(l, {
                            name: `${e.cand?.firstName} ${e.cand?.lastName}`
                        }), (0, f.jsxs)(`div`, {
                            children: [(0, f.jsxs)(`div`, {
                                className: `atsx-set-lbl`,
                                children: [e.cand ? .firstName, ` `, e.cand ? .lastName]
                            }), (0, f.jsx)(`div`, {
                                className: `atsx-set-hint`,
                                children: e.cand ? .jobTitle ? ? ``
                            })]
                        }), (0, f.jsx)(`div`, {
                            style: {
                                display: `flex`,
                                gap: 5,
                                flexWrap: `wrap`,
                                marginLeft: 6
                            },
                            children: e.rounds.map((e, t) => (0, f.jsxs)(o, {
                                style: e.done ? {
                                    background: `rgba(16,185,129,.14)`,
                                    color: `#0d8a63`
                                } : void 0,
                                children: [e.done ? `✓ ` : `⏳ `, `R`, t + 1, ` `, e.i.type]
                            }, e.i.id))
                        })]
                    }), (0, f.jsxs)(`span`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            gap: 7,
                            marginLeft: `auto`
                        },
                        children: [t == null ? null : (0, f.jsxs)(`b`, {
                            style: {
                                fontSize: 14
                            },
                            children: [`⭐ `, t.toFixed(1)]
                        }), n ? (0, f.jsx)(s, {
                            cls: m[n] ? ? `ok`,
                            children: p[n] ? ? n
                        }) : (0, f.jsx)(s, {
                            cls: `warn`,
                            children: `awaiting`
                        })]
                    })]
                }, e.cand ? .id)
            }) : (0, f.jsx)(`div`, {
                className: `atsx-empty`,
                children: `No interview feedback yet.`
            })
        })]
    })
}
var g = () => (0, f.jsx)(h, {});
export {
    g as component
};