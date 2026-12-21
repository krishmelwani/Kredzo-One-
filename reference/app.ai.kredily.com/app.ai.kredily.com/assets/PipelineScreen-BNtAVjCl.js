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
    n as i
} from "./Toast-3fL0CG5X.js";
import "./ui-DNbO7hJK.js";
import {
    T as a,
    a as o,
    d as s,
    i as c,
    t as l
} from "./constants-DGegSzAF.js";
import {
    p as u,
    r as d,
    s as f,
    t as p
} from "./atoms-DRm8jihV.js";
import {
    a as m,
    w as h
} from "./mutations-BU570E9L.js";
import {
    t as g
} from "./modals-C6e2KPv3.js";
var _ = e(t(), 1),
    v = n();

function y(e) {
    if (!e) return 0;
    let t = new Date(e).getTime();
    return Number.isNaN(t) ? 0 : Math.max(0, Math.floor((Date.now() - t) / 864e5))
}

function b({
    role: e
}) {
    let t = r(),
        {
            toast: n
        } = i(),
        [b, x] = (0, _.useState)(``),
        [S, C] = (0, _.useState)(``),
        {
            data: w,
            isLoading: T
        } = s(b ? {
            jobId: b
        } : void 0),
        {
            data: E
        } = a(),
        D = m(),
        [O, k] = (0, _.useState)(!1),
        [A, j] = (0, _.useState)(null),
        M = () => {
            if (!b) {
                n({
                    variant: `info`,
                    title: `Pick a job first — Auto-Pilot ranks one pipeline at a time`
                });
                return
            }
            j(null), k(!0), D.mutate(b, {
                onSuccess: e => j(e),
                onError: e => {
                    k(!1), n({
                        variant: `error`,
                        title: e instanceof Error ? e.message : `Kai Auto-Pilot is unavailable right now`
                    })
                }
            })
        },
        N = h(),
        [P, F] = (0, _.useState)(null),
        [I, L] = (0, _.useState)(null),
        R = (0, _.useRef)(null),
        z = (0, _.useRef)(!1),
        B = (0, _.useMemo)(() => E ? .data ? ? [], [E]),
        V = w ? .columns ? ? {},
        H = (0, _.useMemo)(() => {
            let e = new Set;
            for (let t of Object.values(V))
                for (let n of t) n.source && e.add(n.source);
            return [...e].sort()
        }, [V]),
        U = (0, _.useMemo)(() => {
            if (!S) return V;
            let e = {};
            for (let [t, n] of Object.entries(V)) e[t] = n.filter(e => (e.source ? ? ``) === S);
            return e
        }, [V, S]),
        W = (0, _.useCallback)((e, t, n) => {
            z.current = !0, F(t), L(n), e.dataTransfer.effectAllowed = `move`, e.dataTransfer.setData(`text/plain`, t)
        }, []),
        G = (0, _.useCallback)(e => {
            e.preventDefault(), e.dataTransfer.dropEffect = `move`
        }, []),
        K = (0, _.useCallback)((e, t) => {
            e.preventDefault();
            let n = e.dataTransfer.getData(`text/plain`);
            n && I && I !== t && N.mutate({
                candidateId: n,
                toStage: t
            }), R.current = setTimeout(() => {
                z.current = !1, F(null), L(null)
            }, 100)
        }, [I, N]),
        q = (0, _.useCallback)(n => {
            z.current || t({
                to: e === `admin` ? `/hiring/admin/candidates/$candId` : `/hiring/manager/candidates/$candId`,
                params: {
                    candId: n
                }
            })
        }, [t, e]);
    return T ? (0, v.jsx)(`div`, {
        className: `atsx-body`,
        children: (0, v.jsx)(`div`, {
            className: `atsx-card`,
            children: (0, v.jsx)(`p`, {
                style: {
                    color: `var(--ink-muted)`,
                    fontSize: 13
                },
                children: `Loading pipeline…`
            })
        })
    }) : (0, v.jsxs)(`div`, {
        className: `atsx-body`,
        children: [(0, v.jsxs)(`div`, {
            className: `atsx-card`,
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 10,
                flexWrap: `wrap`
            },
            children: [(0, v.jsxs)(`div`, {
                className: `atsx-card-t`,
                style: {
                    marginRight: `auto`
                },
                children: [`Candidate Pipeline `, (0, v.jsx)(`small`, {
                    children: `drag candidates between stages`
                })]
            }), (0, v.jsxs)(`select`, {
                className: `atsx-sel`,
                value: b,
                onChange: e => x(e.target.value),
                children: [(0, v.jsx)(`option`, {
                    value: ``,
                    children: `All Jobs`
                }), B.map(e => (0, v.jsx)(`option`, {
                    value: e.id,
                    children: e.title
                }, e.id))]
            }), (0, v.jsxs)(`select`, {
                className: `atsx-sel`,
                value: S,
                onChange: e => C(e.target.value),
                children: [(0, v.jsx)(`option`, {
                    value: ``,
                    children: `All Sources`
                }), H.map(e => (0, v.jsx)(`option`, {
                    value: e,
                    children: c[e] ? ? e
                }, e))]
            }), (0, v.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                disabled: D.isPending,
                onClick: M,
                children: D.isPending ? `✦ Kai is ranking…` : `✦ Auto-Pilot`
            })]
        }), (0, v.jsx)(`div`, {
            className: `atsx-kanban`,
            children: l.map(e => {
                let t = o[e] ? ? {
                        l: e,
                        c: `#5b5bff`
                    },
                    n = U[e] ? ? [];
                return (0, v.jsxs)(`div`, {
                    className: `atsx-kcol`,
                    onDragOver: G,
                    onDrop: t => K(t, e),
                    children: [(0, v.jsxs)(`div`, {
                        className: `atsx-kcol-h`,
                        children: [(0, v.jsx)(`span`, {
                            className: `atsx-kcol-dot`,
                            style: {
                                background: t.c
                            }
                        }), t.l, (0, v.jsx)(`span`, {
                            className: `atsx-kcol-n`,
                            children: n.length
                        })]
                    }), (0, v.jsx)(`div`, {
                        className: `atsx-kcards`,
                        children: n.length ? n.map(n => (0, v.jsxs)(`div`, {
                            className: `atsx-kcard`,
                            style: {
                                borderLeftColor: t.c,
                                opacity: P === n.id ? .5 : 1
                            },
                            draggable: !0,
                            onDragStart: t => W(t, n.id, e),
                            onClick: () => q(n.id),
                            children: [(0, v.jsxs)(`div`, {
                                className: `atsx-kcard-top`,
                                children: [(0, v.jsx)(d, {
                                    name: `${n.firstName} ${n.lastName}`
                                }), (0, v.jsxs)(`div`, {
                                    children: [(0, v.jsxs)(`div`, {
                                        className: `atsx-kcard-nm`,
                                        children: [n.firstName, ` `, n.lastName]
                                    }), (0, v.jsx)(`div`, {
                                        className: `atsx-kcard-rl`,
                                        children: n.jobTitle
                                    })]
                                })]
                            }), (0, v.jsxs)(`div`, {
                                className: `atsx-kcard-ft`,
                                children: [(0, v.jsx)(u, {
                                    pct: n.score
                                }), (n.score ? ? 0) >= 90 ? (0, v.jsx)(`span`, {
                                    className: `atsx-kpick`,
                                    children: `Kai Pick`
                                }) : null, (0, v.jsx)(p, {
                                    days: y(n.createdAt),
                                    stage: n.stage
                                })]
                            })]
                        }, n.id)) : (0, v.jsx)(f, {
                            children: `—`
                        })
                    })]
                }, e)
            })
        }), (0, v.jsx)(g, {
            open: O,
            onClose: () => k(!1),
            jobTitle: B.find(e => e.id === b) ? .title ? ? `this job`,
            loading: D.isPending,
            result: A
        })]
    })
}
export {
    b as t
};