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
} from "./react-dom-rMUovVdx.js";
import {
    n as ee
} from "./Toast-3fL0CG5X.js";
import {
    i as te
} from "./ui-DNbO7hJK.js";
import {
    a,
    i as o,
    m as ne,
    p as re,
    t as s,
    w as ie
} from "./constants-DGegSzAF.js";
import {
    a as c,
    f as ae,
    h as oe,
    p as se,
    t as ce
} from "./atoms-DRm8jihV.js";
import {
    B as le,
    D as ue,
    E as de,
    m as fe,
    u as pe,
    w as me
} from "./mutations-BU570E9L.js";
import {
    t as he
} from "./format-Di0JtVRW.js";
import {
    n as ge,
    o as _e,
    r as ve
} from "./modals-C6e2KPv3.js";
var l = e(t(), 1),
    ye = e(i(), 1),
    u = n();

function be(e) {
    if (!e) return 0;
    let t = new Date(e).getTime();
    return Number.isNaN(t) ? 0 : Math.max(0, Math.floor((Date.now() - t) / 864e5))
}

function xe(e) {
    try {
        let t = localStorage.getItem(e);
        return t ? JSON.parse(t) : null
    } catch {
        return null
    }
}
var Se = [{
    key: `name`,
    label: `Candidate`
}, {
    key: `job`,
    label: `Job`,
    funnel: !0
}, {
    key: `stage`,
    label: `Stage`,
    funnel: !0
}, {
    key: `daysInStage`,
    label: `Stage age`
}, {
    key: `source`,
    label: `Source`,
    funnel: !0
}, {
    key: `exp`,
    label: `Exp`
}, {
    key: `score`,
    label: `Kai fit`
}, {
    key: `applied`,
    label: `Applied`
}];

function Ce({
    role: e,
    initialStage: t = ``,
    initialSearch: n = ``,
    jobId: i = ``
}) {
    let {
        formatDate: Ce
    } = he(), we = r(), {
        toast: d
    } = ee(), Te = `hir.cands.view.${e}`, f = (0, l.useRef)(t || n || i ? null : xe(Te)).current, [p, m] = (0, l.useState)(t || (f ? .stage ? ? ``)), [Ee, h] = (0, l.useState)(f ? .source ? ? ``), g = Ee.toLowerCase(), [_, De] = (0, l.useState)(n), [v, y] = (0, l.useState)(1), [b, Oe] = (0, l.useState)(12), [x, ke] = (0, l.useState)(f ? .sort ? ? {
        col: `score`,
        dir: `desc`
    }), [S, C] = (0, l.useState)(new Set), [Ae, w] = (0, l.useState)(!1), [je, T] = (0, l.useState)(!1), [Me, E] = (0, l.useState)(!1), [D, Ne] = (0, l.useState)(new Set(f ? .hidden ? ? [])), [O, k] = (0, l.useState)(null), [A, j] = (0, l.useState)({}), M = (0, l.useRef)(new Set), N = (0, l.useRef)(null), [P, F] = (0, l.useState)(!1), [Pe, I] = (0, l.useState)(!1), [Fe, L] = (0, l.useState)(null), R = (0, l.useRef)(null), [z, B] = (0, l.useState)(null), V = de(), H = pe(), Ie = fe(), Le = le(), {
        data: Re,
        isLoading: U,
        isError: ze
    } = ie(), Be = Re ? .data ? ? [], W = re({
        search: (0, l.useDeferredValue)(_),
        jobId: i
    }), G = W.data ? .facets, Ve = W.isSuccess && G === void 0, He = !z && !W.isSuccess && !W.isError, K = e => [...A[e] ? ? []], q = {
        page: v,
        pageSize: b
    };
    p && (q.stage = p), _ && (q.search = _), i && (q.jobId = i), Ve || (q.ordering = `${x.dir===`desc`?`-`:``}${x.col}`, g && (q.source = g), K(`source`).length && (q.sources = K(`source`).join(`,`)), K(`stage`).length && (q.stages = K(`stage`).join(`,`)), K(`job`).length && (q.jobIds = K(`job`).join(`,`)));
    let {
        data: Ue,
        isLoading: We,
        isError: Ge
    } = ne(q, {
        keepPrevious: !0
    }), Ke = We || He, qe = me(), Je = ue(), J = Ue, Ye = z ? z.candidates.length : J ? .total ? ? 0, Y = !!z || Ve, Xe = (e, t) => t === `job` ? e.jobId : t === `stage` ? e.stage : (e.source ? ? ``).toLowerCase(), Ze = (e, t) => t === `job` ? e.jobTitle ? ? `—` : t === `stage` ? a[e.stage] ? .l ? ? e.stage : o[(e.source ? ? ``).toLowerCase()] ? ? e.source, Qe = e => {
        let t = new Map;
        for (let n of e) {
            let e = n.toLowerCase();
            n && !t.has(e) && t.set(e, {
                value: e,
                label: o[e] ? ? n
            })
        }
        return [...t.values()].sort((e, t) => e.label.localeCompare(t.label))
    }, $e = z ? z.candidates : J ? .data ? ? [], et = e => {
        let t = new Map;
        for (let n of $e) {
            let r = Xe(n, e);
            r && !t.has(r) && t.set(r, {
                value: r,
                label: Ze(n, e)
            })
        }
        return [...t.values()].sort((e, t) => e.label.localeCompare(t.label))
    }, tt = e => Y || !G ? et(e) : e === `source` ? Qe(G.sources) : e === `stage` ? G.stages.map(e => ({
        value: e,
        label: a[e] ? .l ? ? e
    })) : G.jobs.map(e => ({
        value: e.id,
        label: e.title || `—`
    })), nt = (0, l.useMemo)(() => tt(`source`), [G, z, J, Y]), X = (e, t) => {
        switch (t) {
            case `name`:
                return `${e.firstName} ${e.lastName}`.toLowerCase();
            case `job`:
                return e.jobTitle ? ? `—`;
            case `stage`:
                return a[e.stage] ? .l ? ? e.stage;
            case `daysInStage`:
                return be(e.updatedAt);
            case `source`:
                return o[e.source] ? ? e.source;
            case `exp`:
                return e.totalExp ? ? 0;
            case `applied`:
                return e.createdAt ? ? ``;
            default:
                return e.score ? ? -1
        }
    }, Z = (0, l.useMemo)(() => {
        let e = $e.slice();
        if (!Y) return e;
        g && (e = e.filter(e => (e.source ? ? ``).toLowerCase() === g));
        for (let [t, n] of Object.entries(A)) n && n.size && (e = e.filter(e => n.has(Xe(e, t))));
        return e.sort((e, t) => {
            let n = X(e, x.col),
                r = X(t, x.col);
            return (typeof n == `number` && typeof r == `number` ? n - r : String(n).localeCompare(String(r))) * (x.dir === `asc` ? 1 : -1)
        }), z && (e = e.slice((v - 1) * b, v * b)), e
    }, [z, J, Y, g, x, v, b, A]), rt = O ? tt(O.key) : [], it = (e, t) => {
        e.stopPropagation();
        let n = e.currentTarget.getBoundingClientRect();
        M.current = new Set(A[t] ? ? []), k({
            key: t,
            x: Math.max(12, Math.min(n.left, window.innerWidth - 292)),
            y: n.bottom + 4
        })
    }, Q = Se.filter(e => !D.has(e.key)), at = () => {
        try {
            localStorage.setItem(Te, JSON.stringify({
                stage: p,
                source: g,
                sort: x,
                hidden: [...D]
            })), d({
                variant: `success`,
                title: `View saved`
            })
        } catch {
            d({
                variant: `error`,
                title: `Could not save this view`
            })
        }
    }, ot = () => {
        if (!Z.length) {
            d({
                variant: `info`,
                title: `Nothing to export`
            });
            return
        }
        let e = e => `"${String(e??``).replace(/"/g,`""`)}"`,
            t = Z.map(t => Q.map(n => e(n.key === `name` ? `${t.firstName} ${t.lastName}`.trim() : X(t, n.key))).join(`,`)).join(`
`),
            n = `${Q.map(t=>e(t.label)).join(`,`)}\n${t}`,
            r = URL.createObjectURL(new Blob([n], {
                type: `text/csv;charset=utf-8;`
            })),
            i = document.createElement(`a`);
        i.href = r, i.download = `candidates-${new Date().toISOString().slice(0,10)}.csv`, i.click(), URL.revokeObjectURL(r), d({
            variant: `success`,
            title: `Exported ${Z.length} candidates (CSV)`
        })
    }, st = e => e.currentTitle && e.currentCompany ? `${e.currentTitle} at ${e.currentCompany}` : e.currentCompany ? ? e.email, ct = (e, t) => {
        switch (t) {
            case `name`:
                return (0, u.jsx)(ae, {
                    name: `${e.firstName} ${e.lastName}`,
                    sub: st(e)
                });
            case `job`:
                return e.jobTitle;
            case `stage`:
                return (0, u.jsx)(oe, {
                    stage: e.stage
                });
            case `daysInStage`:
                return (0, u.jsx)(ce, {
                    days: be(e.updatedAt),
                    stage: e.stage
                });
            case `source`:
                return (0, u.jsx)(c, {
                    children: o[e.source] ? ? e.source
                });
            case `exp`:
                return e.totalExp == null ? `—` : `${(e.totalExp/12).toFixed(1)}y`;
            case `score`:
                return (0, u.jsx)(se, {
                    pct: e.score
                });
            default:
                return Ce(e.createdAt)
        }
    }, lt = e => {
        y(1), C(new Set), ke(t => t.col === e ? {
            col: e,
            dir: t.dir === `asc` ? `desc` : `asc`
        } : {
            col: e,
            dir: `desc`
        })
    }, ut = (e, t) => C(n => {
        let r = new Set(n);
        return t ? r.add(e) : r.delete(e), r
    }), dt = e => C(e ? new Set(Z.map(e => e.id)) : new Set), ft = t => we({
        to: e === `admin` ? `/hiring/admin/candidates/$candId` : `/hiring/manager/candidates/$candId`,
        params: {
            candId: t
        }
    }), pt = () => {
        let e = [...S],
            t = 0;
        for (let n of e) {
            let e = Z.find(e => e.id === n);
            if (!e) continue;
            let r = s.indexOf(e.stage);
            r >= 0 && r < s.length - 1 && (qe.mutate({
                candidateId: n,
                toStage: s[r + 1]
            }), t++)
        }
        d({
            variant: `success`,
            title: `${t} candidate(s) advanced`
        }), C(new Set)
    }, mt = Z.filter(e => S.has(e.id)), ht = e => {
        e && (R.current = e, V.mutate(e, {
            onSuccess: e => {
                L(e.fields ? ? {}), F(!0)
            },
            onError: e => d({
                variant: `error`,
                title: e instanceof Error ? e.message : `Kai could not parse the resume`
            })
        }))
    }, gt = e => {
        Ie.mutate(e, {
            onSuccess: e => {
                let t = e;
                F(!1), L(null);
                let n = R.current;
                if (R.current = null, n && t ? .id) {
                    Le.mutate({
                        id: t.id,
                        file: n
                    }, {
                        onSuccess: () => d({
                            variant: `success`,
                            title: `Candidate created`
                        }),
                        onError: e => d({
                            variant: `error`,
                            title: `Candidate created, but resume upload failed`,
                            description: e instanceof Error ? e.message : void 0
                        })
                    });
                    return
                }
                d({
                    variant: `success`,
                    title: `Candidate created`
                })
            },
            onError: e => d({
                variant: `error`,
                title: e instanceof Error ? e.message : `Could not create candidate`
            })
        })
    }, $ = () => {
        let e = _.trim();
        if (!e) {
            d({
                variant: `info`,
                title: `Type a search first — e.g. "python devs, 5+ yrs, referred"`
            });
            return
        }
        H.mutate(e, {
            onSuccess: t => {
                let n = t;
                B({
                    query: e,
                    filters: n.filters ? ? {},
                    candidates: n.candidates ? ? []
                }), C(new Set), y(1)
            },
            onError: e => d({
                variant: `error`,
                title: e instanceof Error ? e.message : `Kai Search is unavailable right now`
            })
        })
    }, _t = z ? Object.entries(z.filters).map(([e, t]) => e === `name_contains` ? `Name ~ ${t}` : e === `min_experience_years` ? `Experience ≥ ${t} yrs` : e === `min_score` ? `Match ≥ ${t}%` : e === `stage` ? `Stage: ${a[String(t)]?.l??t}` : `${e[0].toUpperCase()}${e.slice(1)}: ${t}`) : [];
    return (0, u.jsxs)(`div`, {
        className: `atsx-body`,
        children: [(0, u.jsxs)(`div`, {
            className: `atsx-card`,
            children: [(0, u.jsxs)(`div`, {
                className: `atsx-card-h`,
                children: [(0, u.jsxs)(`div`, {
                    className: `atsx-card-t`,
                    children: [`Candidates `, (0, u.jsxs)(`small`, {
                        children: [Ye, ` total`]
                    })]
                }), (0, u.jsxs)(`span`, {
                    style: {
                        marginLeft: `auto`,
                        display: `flex`,
                        gap: 8,
                        flexWrap: `wrap`
                    },
                    children: [(0, u.jsx)(`input`, {
                        ref: N,
                        type: `file`,
                        accept: `.pdf,.doc,.docx`,
                        style: {
                            display: `none`
                        },
                        onChange: e => {
                            ht(e.target.files ? .[0]), e.target.value = ``
                        }
                    }), (0, u.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        disabled: V.isPending,
                        onClick: () => N.current ? .click(),
                        children: V.isPending ? `✦ Kai is parsing…` : `⬆ Upload CV`
                    }), (0, u.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        onClick: () => {
                            R.current = null, L(null), F(!0)
                        },
                        children: `＋ Add`
                    })]
                })]
            }), (0, u.jsxs)(`div`, {
                className: `uni-bar`,
                style: {
                    marginBottom: 12
                },
                children: [(0, u.jsx)(`div`, {
                    className: `uni-ic`,
                    children: `✦`
                }), S.size > 0 ? (0, u.jsxs)(`span`, {
                    style: {
                        display: `inline-flex`,
                        alignItems: `center`,
                        gap: 7,
                        fontSize: 12.5,
                        color: `var(--ink)`,
                        whiteSpace: `nowrap`
                    },
                    children: [(0, u.jsxs)(`b`, {
                        children: [S.size, ` selected`]
                    }), (0, u.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bxs`,
                        onClick: pt,
                        children: `➡ Advance`
                    }), (0, u.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        title: `Email`,
                        onClick: () => {
                            d({
                                variant: `success`,
                                title: `Email sent to ${S.size} candidate(s)`
                            }), C(new Set)
                        },
                        children: `✉`
                    }), (0, u.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        title: `Add to pool`,
                        onClick: () => {
                            d({
                                variant: `success`,
                                title: `${S.size} candidate(s) added to talent pool`
                            }), C(new Set)
                        },
                        children: `📁`
                    }), (0, u.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        title: `Reject`,
                        onClick: () => w(!0),
                        children: `✕`
                    }), (0, u.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        onClick: () => C(new Set),
                        children: `Clear`
                    })]
                }) : null, (0, u.jsx)(`input`, {
                    className: `uni-search`,
                    placeholder: `Search candidates…`,
                    value: _,
                    onChange: e => {
                        De(e.target.value), y(1)
                    },
                    onKeyDown: e => {
                        e.key === `Enter` && (e.metaKey || e.ctrlKey) && $()
                    }
                }), (0, u.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    disabled: H.isPending,
                    onClick: $,
                    children: H.isPending ? `✦ Kai is searching…` : `✦ Kai Search`
                }), (0, u.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm${p||g?` on`:``}`,
                    onClick: () => T(e => !e),
                    children: `⨁ Filter`
                }), (0, u.jsxs)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    title: `Import`,
                    onClick: () => I(!0),
                    children: [`⬆ `, (0, u.jsx)(`span`, {
                        className: `uni-word`,
                        children: `Import`
                    })]
                }), (0, u.jsxs)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    title: `Export`,
                    onClick: ot,
                    children: [`⬇ `, (0, u.jsx)(`span`, {
                        className: `uni-word`,
                        children: `Export`
                    })]
                }), (0, u.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm uni-ico`,
                    title: `Columns`,
                    "aria-label": `Choose columns`,
                    onClick: () => E(e => !e),
                    children: `⊞`
                }), (0, u.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm uni-ico`,
                    title: `Save view`,
                    "aria-label": `Save view`,
                    onClick: at,
                    children: `★`
                })]
            }), je ? (0, u.jsxs)(u.Fragment, {
                children: [(0, u.jsx)(`button`, {
                    type: `button`,
                    "aria-label": `Close filters`,
                    onClick: () => T(!1),
                    style: {
                        position: `fixed`,
                        inset: 0,
                        zIndex: 9998,
                        background: `transparent`,
                        border: 0,
                        cursor: `default`
                    }
                }), (0, u.jsxs)(`div`, {
                    className: `atsx-card`,
                    style: {
                        position: `relative`,
                        zIndex: 9999,
                        display: `flex`,
                        gap: 8,
                        flexWrap: `wrap`,
                        alignItems: `center`,
                        marginBottom: 10
                    },
                    children: [(0, u.jsxs)(`select`, {
                        className: `atsx-sel`,
                        "aria-label": `Stage`,
                        value: p,
                        onChange: e => {
                            m(e.target.value), y(1), C(new Set)
                        },
                        children: [(0, u.jsx)(`option`, {
                            value: ``,
                            children: `All Stages`
                        }), Object.keys(a).map(e => (0, u.jsx)(`option`, {
                            value: e,
                            children: a[e].l
                        }, e))]
                    }), (0, u.jsxs)(`select`, {
                        className: `atsx-sel`,
                        "aria-label": `Source`,
                        value: g,
                        onChange: e => {
                            h(e.target.value), y(1), C(new Set)
                        },
                        children: [(0, u.jsx)(`option`, {
                            value: ``,
                            children: `All Sources`
                        }), nt.map(e => (0, u.jsx)(`option`, {
                            value: e.value,
                            children: e.label
                        }, e.value))]
                    }), (0, u.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        onClick: () => {
                            m(``), h(``), j({}), y(1), C(new Set)
                        },
                        children: `Clear all`
                    })]
                })]
            }) : null, Me ? (0, u.jsxs)(u.Fragment, {
                children: [(0, u.jsx)(`button`, {
                    type: `button`,
                    "aria-label": `Close column picker`,
                    onClick: () => E(!1),
                    style: {
                        position: `fixed`,
                        inset: 0,
                        zIndex: 9998,
                        background: `transparent`,
                        border: 0,
                        cursor: `default`
                    }
                }), (0, u.jsx)(`div`, {
                    className: `atsx-card`,
                    style: {
                        position: `relative`,
                        zIndex: 9999,
                        display: `flex`,
                        gap: 12,
                        flexWrap: `wrap`,
                        marginBottom: 10
                    },
                    children: Se.map(e => (0, u.jsxs)(`label`, {
                        style: {
                            display: `inline-flex`,
                            alignItems: `center`,
                            gap: 6,
                            fontSize: 12.5
                        },
                        children: [(0, u.jsx)(`input`, {
                            type: `checkbox`,
                            checked: !D.has(e.key),
                            onChange: t => Ne(n => {
                                let r = new Set(n);
                                return t.target.checked ? r.delete(e.key) : r.add(e.key), r
                            })
                        }), e.label]
                    }, e.key))
                })]
            }) : null, z ? (0, u.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 6,
                    flexWrap: `wrap`,
                    marginBottom: 10,
                    fontSize: 12,
                    color: `var(--ink-muted)`
                },
                children: [(0, u.jsx)(`span`, {
                    className: `atsx-ai-tag`,
                    children: `✦ Kai Search`
                }), _t.map(e => (0, u.jsx)(c, {
                    children: e
                }, e)), (0, u.jsxs)(`span`, {
                    children: [`≈ `, (0, u.jsx)(`b`, {
                        children: z.candidates.length
                    }), ` candidates match · ranked by Kai fit`]
                }), (0, u.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bxs`,
                    style: {
                        marginLeft: `auto`
                    },
                    onClick: () => B(null),
                    children: `✕ Clear`
                })]
            }) : null, (0, u.jsx)(`div`, {
                className: `atsx-tbl-wrap`,
                children: (0, u.jsxs)(`table`, {
                    className: `atsx-tbl tbl-std`,
                    children: [(0, u.jsx)(`thead`, {
                        children: (0, u.jsxs)(`tr`, {
                            children: [(0, u.jsx)(`th`, {
                                style: {
                                    width: 26
                                },
                                children: (0, u.jsx)(`input`, {
                                    type: `checkbox`,
                                    className: `atsx-chkbx`,
                                    "aria-label": `Select all candidates on this page`,
                                    checked: Z.length > 0 && S.size === Z.length,
                                    onChange: e => dt(e.target.checked)
                                })
                            }), Q.map(e => (0, u.jsx)(`th`, {
                                className: `std-sort${x.col===e.key||(A[e.key]?.size??0)>0?` on`:``}`,
                                children: (0, u.jsxs)(`span`, {
                                    className: `std-th-inner`,
                                    children: [(0, u.jsxs)(`span`, {
                                        className: `std-th-lbl`,
                                        onClick: () => lt(e.key),
                                        children: [e.label, (0, u.jsx)(`span`, {
                                            className: `std-sind`,
                                            children: x.col === e.key ? x.dir === `asc` ? `▲` : `▼` : `⇅`
                                        })]
                                    }), e.funnel ? (0, u.jsx)(`button`, {
                                        type: `button`,
                                        className: `std-funnel${(A[e.key]?.size??0)>0?` on`:``}`,
                                        title: `Filter ${e.label}`,
                                        "aria-label": `Filter ${e.label}`,
                                        onClick: t => it(t, e.key),
                                        children: `▾`
                                    }) : null]
                                })
                            }, e.key))]
                        })
                    }), (0, u.jsx)(`tbody`, {
                        children: Ke ? (0, u.jsx)(`tr`, {
                            children: (0, u.jsx)(`td`, {
                                colSpan: Q.length + 1,
                                className: `atsx-empty`,
                                children: `Loading candidates…`
                            })
                        }) : Ge ? (0, u.jsx)(`tr`, {
                            children: (0, u.jsx)(`td`, {
                                colSpan: Q.length + 1,
                                className: `atsx-empty`,
                                children: `Could not load candidates. You may not have access, or try again.`
                            })
                        }) : Z.length ? Z.map(e => (0, u.jsxs)(`tr`, {
                            onClick: () => ft(e.id),
                            children: [(0, u.jsx)(`td`, {
                                onClick: e => e.stopPropagation(),
                                children: (0, u.jsx)(`input`, {
                                    type: `checkbox`,
                                    className: `atsx-chkbx`,
                                    "aria-label": `Select ${e.firstName} ${e.lastName}`,
                                    checked: S.has(e.id),
                                    onChange: t => ut(e.id, t.target.checked)
                                })
                            }), Q.map(t => (0, u.jsx)(`td`, {
                                style: t.key === `applied` ? {
                                    color: `var(--ink-muted)`
                                } : void 0,
                                children: ct(e, t.key)
                            }, t.key))]
                        }, e.id)) : (0, u.jsx)(`tr`, {
                            children: (0, u.jsx)(`td`, {
                                colSpan: Q.length + 1,
                                className: `atsx-empty`,
                                children: `No candidates match your filters.`
                            })
                        })
                    })]
                })
            }), (0, u.jsx)(`div`, {
                className: `pgr-wrap`,
                children: (0, u.jsx)(te, {
                    count: Ye,
                    page: v,
                    pageSize: b,
                    onPageChange: y,
                    onPageSizeChange: e => {
                        Oe(e), y(1)
                    }
                })
            })]
        }), P ? (0, u.jsx)(ge, {
            open: P,
            onClose: () => {
                F(!1), L(null), R.current = null
            },
            jobs: Be,
            jobsLoading: U,
            jobsError: ze,
            parsed: Fe,
            fromCv: R.current != null,
            onSave: gt
        }) : null, Pe ? (0, u.jsx)(ve, {
            open: !0,
            onClose: () => I(!1),
            jobs: Be,
            jobsLoading: U,
            jobsError: ze
        }) : null, (0, u.jsx)(_e, {
            open: Ae,
            onClose: () => w(!1),
            candidates: mt.map(e => ({
                id: e.id,
                firstName: e.firstName,
                lastName: e.lastName
            })),
            onReject: ({
                candidateIds: e
            }) => {
                Je.mutate({
                    candidateIds: e
                }), w(!1), C(new Set)
            }
        }), O ? (0, ye.createPortal)((0, u.jsxs)(u.Fragment, {
            children: [(0, u.jsx)(`button`, {
                type: `button`,
                "aria-label": `Close filter`,
                onClick: () => k(null),
                style: {
                    position: `fixed`,
                    inset: 0,
                    zIndex: 9999,
                    background: `transparent`,
                    border: 0,
                    cursor: `default`
                }
            }), (0, u.jsxs)(`div`, {
                className: `std-funpop`,
                style: {
                    left: O.x,
                    top: O.y
                },
                children: [rt.map(e => (0, u.jsxs)(`label`, {
                    className: `std-funpop-item`,
                    children: [(0, u.jsx)(`input`, {
                        type: `checkbox`,
                        defaultChecked: M.current.has(e.value),
                        onChange: t => {
                            t.target.checked ? M.current.add(e.value) : M.current.delete(e.value)
                        }
                    }), e.label]
                }, e.value)), rt.length ? null : (0, u.jsx)(`div`, {
                    className: `std-funpop-item`,
                    style: {
                        color: `var(--ink-muted)`
                    },
                    children: `No values`
                }), (0, u.jsxs)(`div`, {
                    className: `std-funpop-foot`,
                    children: [(0, u.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: () => {
                            j(e => ({ ...e,
                                [O.key]: new Set
                            })), y(1), C(new Set), k(null)
                        },
                        children: `Clear`
                    }), (0, u.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        onClick: () => {
                            j(e => ({ ...e,
                                [O.key]: new Set(M.current)
                            })), y(1), C(new Set), k(null)
                        },
                        children: `Apply`
                    })]
                })]
            })]
        }), document.body) : null]
    })
}
export {
    Ce as t
};