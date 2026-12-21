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
    n as i
} from "./Toast-3fL0CG5X.js";
import "./ui-DNbO7hJK.js";
import {
    r as a
} from "./use-directory-employees-CL9m7YIF.js";
import {
    t as o
} from "./bits-AUt4oddJ.js";
import {
    c as s,
    g as c,
    u as ee,
    x as l
} from "./use-learn-CLzHll5K.js";
import {
    c as u,
    i as d,
    n as f,
    r as p,
    t as te
} from "./table-C8Wxrdig.js";
var m = e(t(), 1),
    h = e(r(), 1),
    g = n();

function _({
    options: e,
    selected: t,
    onToggle: n
}) {
    let [r, i] = (0, m.useState)(!1), a = (0, m.useRef)(null), o = (0, m.useRef)(null), s = t.size === 0 ? `Select learnings` : t.size === 1 ? e.find(e => t.has(e.key)) ? .label ? ? `1 selected` : `${t.size} learnings selected`;
    return (0, m.useEffect)(() => {
        if (!r) return;

        function e(e) {
            o.current && !o.current.contains(e.target) && !a.current ? .contains(e.target) && i(!1)
        }
        let t = setTimeout(() => document.addEventListener(`mousedown`, e), 0);
        return () => {
            clearTimeout(t), document.removeEventListener(`mousedown`, e)
        }
    }, [r]), (0, g.jsxs)(`div`, {
        className: `fs-asg-multi`,
        style: {
            position: `relative`
        },
        children: [(0, g.jsxs)(`button`, {
            type: `button`,
            className: `f-input fs-asg-entbtn`,
            ref: a,
            onClick: () => i(e => !e),
            children: [(0, g.jsx)(`span`, {
                children: s
            }), ` `, (0, g.jsx)(`span`, {
                style: {
                    opacity: .55
                },
                children: `▾`
            })]
        }), r && (0, g.jsx)(`div`, {
            className: `fs-asg-entmenu`,
            ref: o,
            style: {
                position: `absolute`,
                top: `100%`,
                left: 0,
                minWidth: 280,
                maxHeight: 280,
                overflowY: `auto`,
                zIndex: 5e3
            },
            children: e.map(e => (0, g.jsxs)(`label`, {
                className: `fs-asg-entitem`,
                children: [(0, g.jsx)(`input`, {
                    type: `checkbox`,
                    checked: t.has(e.key),
                    onChange: () => n(e.key)
                }), e.label]
            }, e.key))
        })]
    })
}

function v(e) {
    if (!e) return `—`;
    let t = [];
    return e.journeys && t.push(`${e.journeys} ${e.journeys>1?`journeys`:`journey`}`), e.courses && t.push(`${e.courses} ${e.courses>1?`courses`:`course`}`), t.join(` · `) || `—`
}

function ne(e) {
    let t = 0;
    for (let n = 0; n < e.length; n++) t = t * 31 + e.charCodeAt(n) | 0;
    return Math.abs(t)
}
var y = {
        id: `employee_number`,
        name: `first_name`,
        dept: `department__dept_name`,
        grade: `grade__name`,
        loc: `work_location__title`
    },
    b = {
        dept: `department`,
        grade: `grade`,
        loc: `location`
    };

function x({
    preselect: e,
    onClose: t
}) {
    let {
        toast: n
    } = i(), r = l({
        limit: 100
    }), x = ee({
        status: `published`,
        limit: 200
    }), S = s(), C = (0, m.useMemo)(() => [...(r.data ? .items ? ? []).filter(e => e.status === `published`).map(e => ({
        key: `j${e.id}`,
        label: `${e.icon||`🛤`} ${e.title}`,
        body: {
            journey_id: e.id
        }
    })), ...(x.data ? .items ? ? []).map(e => ({
        key: `c${e.id}`,
        label: `${e.icon} ${e.title}`,
        body: {
            course_id: e.id
        }
    }))], [r.data, x.data]), [w, T] = (0, m.useState)(() => {
        if (!e) return new Set;
        let t = `journey_id` in e ? `j${e.journey_id}` : `c${e.course_id}`;
        return new Set([t])
    }), [E, D] = (0, m.useState)(``), [O, k] = (0, m.useState)(``), [A, j] = (0, m.useState)(1), [M, re] = (0, m.useState)(50), [N, ie] = (0, m.useState)({
        col: null,
        dir: 1
    }), [P, F] = (0, m.useState)({}), [I, L] = (0, m.useState)(null), [R, z] = (0, m.useState)(null), [B, V] = (0, m.useState)(new Set), H = (0, m.useMemo)(() => {
        let e = {};
        for (let [t, n] of Object.entries(P)) n.length && (e[b[t] ? ? t] = n);
        return Object.keys(e).length ? e : void 0
    }, [P]), U = N.col ? {
        [y[N.col] ? ? N.col]: N.dir === 1 ? `asc` : `desc`
    } : void 0, W = a({
        page: A,
        page_size: M,
        search: O || void 0,
        filters: H,
        sort_by: U
    }), G = W.data ? .employees ? ? [], K = W.data ? .pagination ? .total_records ? ? 0, q = W.data ? .directory_filters, J = {
        dept: q ? .department ? ? [],
        grade: q ? .grade ? ? [],
        loc: q ? .location ? ? []
    }, Y = c((0, m.useMemo)(() => G.map(e => e.uu), [G])), ae = e => T(t => {
        let n = new Set(t);
        return n.has(e) ? n.delete(e) : n.add(e), n
    }), X = e => V(t => {
        let n = new Set(t);
        return n.has(e) ? n.delete(e) : n.add(e), n
    }), Z = G.length > 0 && G.every(e => B.has(e.uu)), Q = e => {
        ie(t => t.col === e ? {
            col: e,
            dir: t.dir * -1
        } : {
            col: e,
            dir: 1
        }), j(1)
    }, $ = (e, t) => L({
        col: e,
        anchor: u(t)
    });
    return (0, h.createPortal)((0, g.jsxs)(`div`, {
        className: `fs-ov show`,
        onClick: e => {
            e.target === e.currentTarget && t()
        },
        children: [(0, g.jsxs)(`div`, {
            className: `fs-panel`,
            children: [(0, g.jsxs)(`div`, {
                className: `fs-head`,
                children: [(0, g.jsxs)(`div`, {
                    children: [(0, g.jsx)(`div`, {
                        className: `fs-title`,
                        children: `🛤 Assign Learning`
                    }), (0, g.jsx)(`div`, {
                        className: `fs-sub`,
                        children: `Pick one or more journeys / courses, select people, set the due date. People can hold multiple learnings — assignment rules keep running on top.`
                    })]
                }), (0, g.jsx)(`button`, {
                    type: `button`,
                    className: `fs-close`,
                    title: `Close`,
                    style: {
                        marginLeft: `auto`,
                        flexShrink: 0
                    },
                    onClick: t,
                    children: `✕`
                })]
            }), (0, g.jsxs)(`div`, {
                className: `fs-body fs-body-asg`,
                children: [(0, g.jsxs)(`div`, {
                    className: `fs-asg-actions`,
                    children: [(0, g.jsxs)(`label`, {
                        className: `fs-asg-fld`,
                        children: [(0, g.jsx)(`span`, {
                            children: `Learning`
                        }), (0, g.jsx)(_, {
                            options: C,
                            selected: w,
                            onToggle: ae
                        })]
                    }), (0, g.jsxs)(`label`, {
                        className: `fs-asg-fld`,
                        children: [(0, g.jsx)(`span`, {
                            children: `Due date`
                        }), (0, g.jsx)(`input`, {
                            type: `date`,
                            className: `f-input`,
                            value: E,
                            onChange: e => D(e.target.value)
                        })]
                    }), (0, g.jsxs)(`span`, {
                        className: `fs-asg-right`,
                        children: [(0, g.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bsm`,
                            onClick: t,
                            children: `Cancel`
                        }), (0, g.jsxs)(`button`, {
                            type: `button`,
                            className: `btn bp bsm`,
                            disabled: S.isPending,
                            onClick: () => {
                                let e = C.filter(e => w.has(e.key)).map(e => e.body);
                                if (!e.length) {
                                    n({
                                        variant: `error`,
                                        title: `Pick at least one journey or course`
                                    });
                                    return
                                }
                                if (!B.size) {
                                    n({
                                        variant: `error`,
                                        title: `Select at least one person`
                                    });
                                    return
                                }
                                S.mutate({
                                    targets: e,
                                    employee_ids: [...B],
                                    due_date: E || void 0
                                }, {
                                    onSuccess: e => {
                                        if (!e.created && !e.skipped_existing) {
                                            n({
                                                variant: `error`,
                                                title: e.errors[0] ? .error ? `Nobody was enrolled — ${e.errors[0].error}` : `Nobody was enrolled — please retry`
                                            });
                                            return
                                        }
                                        n({
                                            variant: `success`,
                                            title: `Assigned ✅ ${e.created} created · ${e.skipped_existing} already enrolled${e.errors.length?` · ${e.errors.length} errors`:``}`
                                        }), t()
                                    },
                                    onError: e => {
                                        n({
                                            variant: `error`,
                                            title: e instanceof Error ? e.message : `Assign failed`
                                        })
                                    }
                                })
                            },
                            children: [`Assign`, B.size ? ` to ${B.size} ${B.size===1?`person`:`people`}` : ``]
                        })]
                    })]
                }), (0, g.jsxs)(`div`, {
                    className: `fs-asg-uni uni-bar`,
                    children: [(0, g.jsx)(`div`, {
                        className: `uni-ic`,
                        children: `✦`
                    }), B.size > 0 && (0, g.jsxs)(`span`, {
                        className: `uni-sel`,
                        children: [(0, g.jsx)(`b`, {
                            children: B.size
                        }), ` selected ·`, ` `, (0, g.jsx)(`a`, {
                            className: `uni-sel-link`,
                            onClick: () => V(new Set),
                            children: `Clear`
                        })]
                    }), (0, g.jsx)(`input`, {
                        className: `uni-search`,
                        type: `text`,
                        placeholder: `Search name or ID…`,
                        value: O,
                        onChange: e => {
                            k(e.target.value), j(1)
                        }
                    }), (0, g.jsx)(`span`, {
                        className: `uni-mid`
                    }), (0, g.jsxs)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: e => z(u(e)),
                        children: [`⨁ `, (0, g.jsx)(`span`, {
                            className: `uni-word`,
                            children: `Filter`
                        })]
                    }), (0, g.jsxs)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: () => {
                            let e = [`Employee ID`, `Name`, `Department`, `Grade`, `Location`],
                                t = e => /[",\n]/.test(e) ? `"${e.replace(/"/g,`""`)}"` : e,
                                n = [e.join(`,`)].concat(G.map(e => [e.employee_number ? ? ``, [e.first_name, e.last_name].filter(Boolean).join(` `), e.department__dept_name ? ? ``, e.grade__name ? ? ``, e.work_location__title ? ? ``].map(e => t(String(e))).join(`,`))),
                                r = URL.createObjectURL(new Blob([n.join(`
`)], {
                                    type: `text/csv`
                                })),
                                i = document.createElement(`a`);
                            i.href = r, i.download = `employees-page-${A}.csv`, i.click(), URL.revokeObjectURL(r)
                        },
                        children: [`⬇ `, (0, g.jsx)(`span`, {
                            className: `uni-word`,
                            children: `Export`
                        })]
                    })]
                }), (0, g.jsx)(`div`, {
                    className: `fs-asg-scroll`,
                    children: (0, g.jsxs)(`table`, {
                        className: `tbl-std`,
                        children: [(0, g.jsx)(`thead`, {
                            children: (0, g.jsxs)(`tr`, {
                                children: [(0, g.jsx)(`th`, {
                                    style: {
                                        width: 34
                                    },
                                    children: (0, g.jsx)(`input`, {
                                        type: `checkbox`,
                                        checked: Z,
                                        onChange: () => V(e => {
                                            let t = new Set(e);
                                            return Z ? G.forEach(e => t.delete(e.uu)) : G.forEach(e => t.add(e.uu)), t
                                        })
                                    })
                                }), (0, g.jsx)(p, {
                                    label: `ID`,
                                    col: `id`,
                                    sort: N,
                                    onSort: Q
                                }), (0, g.jsx)(p, {
                                    label: `Employee`,
                                    col: `name`,
                                    sort: N,
                                    onSort: Q
                                }), (0, g.jsx)(p, {
                                    label: `Department`,
                                    col: `dept`,
                                    sort: N,
                                    onSort: Q,
                                    onFunnel: $,
                                    filtered: !!P.dept ? .length
                                }), (0, g.jsx)(p, {
                                    label: `Grade`,
                                    col: `grade`,
                                    sort: N,
                                    onSort: Q,
                                    onFunnel: $,
                                    filtered: !!P.grade ? .length
                                }), (0, g.jsx)(p, {
                                    label: `Location`,
                                    col: `loc`,
                                    sort: N,
                                    onSort: Q,
                                    onFunnel: $,
                                    filtered: !!P.loc ? .length
                                }), (0, g.jsx)(`th`, {
                                    children: `Current learning`
                                })]
                            })
                        }), (0, g.jsxs)(`tbody`, {
                            children: [G.map(e => {
                                let t = e.uu,
                                    n = [e.first_name, e.last_name].filter(Boolean).join(` `) || e.employee_number || e.uu;
                                return (0, g.jsxs)(`tr`, {
                                    style: {
                                        cursor: `pointer`
                                    },
                                    onClick: () => X(t),
                                    children: [(0, g.jsx)(`td`, {
                                        onClick: e => e.stopPropagation(),
                                        children: (0, g.jsx)(`input`, {
                                            type: `checkbox`,
                                            checked: B.has(t),
                                            onChange: () => X(t)
                                        })
                                    }), (0, g.jsx)(`td`, {
                                        style: {
                                            color: `var(--ink-muted)`,
                                            fontWeight: 600
                                        },
                                        children: e.employee_number ? ? `—`
                                    }), (0, g.jsx)(`td`, {
                                        children: (0, g.jsxs)(`div`, {
                                            style: {
                                                display: `flex`,
                                                alignItems: `center`,
                                                gap: 9
                                            },
                                            children: [(0, g.jsx)(o, {
                                                name: n,
                                                seed: ne(e.uu)
                                            }), (0, g.jsx)(`span`, {
                                                style: {
                                                    fontWeight: 500
                                                },
                                                children: n
                                            })]
                                        })
                                    }), (0, g.jsx)(`td`, {
                                        style: {
                                            fontSize: 12,
                                            color: `var(--ink-muted)`
                                        },
                                        children: e.department__dept_name ? ? `—`
                                    }), (0, g.jsx)(`td`, {
                                        children: e.grade__name ? ? `—`
                                    }), (0, g.jsx)(`td`, {
                                        style: {
                                            fontSize: 12
                                        },
                                        children: e.work_location__title ? ? `—`
                                    }), (0, g.jsx)(`td`, {
                                        style: {
                                            fontSize: 12,
                                            color: `var(--ink-muted)`
                                        },
                                        children: Y.data ? v(Y.data.items[e.uu]) : `…`
                                    })]
                                }, e.uu)
                            }), !G.length && (0, g.jsx)(`tr`, {
                                children: (0, g.jsx)(`td`, {
                                    colSpan: 7,
                                    style: {
                                        textAlign: `center`,
                                        padding: 36,
                                        color: `var(--ink-muted)`,
                                        fontSize: 13
                                    },
                                    children: W.isLoading ? `Loading…` : `No employees match the current filters.`
                                })
                            })]
                        })]
                    })
                }), (0, g.jsx)(`div`, {
                    id: `fs-asg-pager`,
                    children: (0, g.jsx)(d, {
                        total: K,
                        page: A,
                        pageSize: M,
                        onPage: j,
                        onPageSize: e => {
                            re(e), j(1)
                        }
                    })
                })]
            })]
        }), I && (0, g.jsx)(f, {
            anchor: I.anchor,
            values: J[I.col] ? ? [],
            current: P[I.col] ? ? [],
            onApply: e => {
                F(t => ({ ...t,
                    [I.col]: e
                })), j(1)
            },
            onClose: () => L(null)
        }), R && (0, g.jsx)(te, {
            anchor: R,
            columns: [
                [`dept`, `Department`],
                [`grade`, `Grade`],
                [`loc`, `Location`]
            ].map(([e, t]) => ({
                key: e,
                label: P[e] ? .length ? `${t} · ${P[e].length}` : t
            })),
            onPick: (e, t) => $(e, t),
            onClose: () => z(null)
        })]
    }), document.body)
}
export {
    x as t
};