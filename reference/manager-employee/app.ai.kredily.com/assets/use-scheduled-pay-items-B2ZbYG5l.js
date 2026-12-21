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
    T as i,
    p as a,
    t as o
} from "./useQuery-DNYBQ5CA.js";
import {
    t as s
} from "./useMutation-BkznPyBG.js";
import {
    n as c
} from "./client-CDgxSnfv.js";
import "./Modal-C3p2NS52.js";
var l = e(t(), 1),
    u = e(r(), 1),
    d = n();

function f({
    value: e,
    onChange: t,
    placeholder: n = `Search employee…`,
    month: r,
    year: i
}) {
    let [a, o] = (0, l.useState)(``), [s, c] = (0, l.useState)([]), [f, p] = (0, l.useState)(!1), [m, h] = (0, l.useState)(!1), g = (0, l.useRef)(null), _ = (0, l.useRef)(null), [v, y] = (0, l.useState)(null), b = (0, l.useRef)(!1);
    (0, l.useEffect)(() => {
        if (b.current) {
            b.current = !1;
            return
        }
        if (!f) return;
        h(!0);
        let e = a.trim(),
            t = setTimeout(async () => {
                try {
                    c((await (await fetch(`/kapi/v1/payroll/core/employees/?q=${encodeURIComponent(e)}${r&&i?`&month=${r}&year=${i}`:``}`, {
                        credentials: `include`
                    })).json()).data ? .results ? ? [])
                } catch {
                    c([])
                } finally {
                    h(!1)
                }
            }, e ? 250 : 0);
        return () => clearTimeout(t)
    }, [a, f, r, i]), (0, l.useLayoutEffect)(() => {
        if (!f) {
            y(null);
            return
        }

        function e() {
            let e = g.current ? .getBoundingClientRect();
            if (!e) return;
            let t = window.innerHeight - e.bottom - 12,
                n = e.top - 12;
            y(t < 200 && n > t ? {
                bottom: window.innerHeight - e.top + 4,
                left: e.left,
                width: e.width,
                maxHeight: Math.min(280, n)
            } : {
                top: e.bottom + 4,
                left: e.left,
                width: e.width,
                maxHeight: Math.min(280, t)
            })
        }
        return e(), window.addEventListener(`resize`, e), window.addEventListener(`scroll`, e, !0), () => {
            window.removeEventListener(`resize`, e), window.removeEventListener(`scroll`, e, !0)
        }
    }, [f]), (0, l.useEffect)(() => {
        let e = _.current;
        if (!e) return;
        let t = e => e.stopPropagation();
        return e.addEventListener(`wheel`, t, {
            passive: !0
        }), e.addEventListener(`touchmove`, t, {
            passive: !0
        }), () => {
            e.removeEventListener(`wheel`, t), e.removeEventListener(`touchmove`, t)
        }
    }, [f, v]), (0, l.useEffect)(() => {
        function e(e) {
            let t = e.target;
            g.current && !g.current.contains(t) && !_.current ? .contains(t) && p(!1)
        }
        return document.addEventListener(`mousedown`, e), () => document.removeEventListener(`mousedown`, e)
    }, []);

    function x(e) {
        b.current = !0, o(e.full_name), c([]), p(!1), t(e.uu, e)
    }

    function S(e) {
        o(e), e || t(``, null)
    }
    return (0, d.jsxs)(`div`, {
        ref: g,
        style: {
            position: `relative`,
            width: `100%`
        },
        children: [(0, d.jsx)(`style`, {
            children: `@keyframes es-spin{to{transform:rotate(360deg)}}.es-spinner{width:15px;height:15px;border:2px solid rgba(91,91,255,.2);border-top-color:var(--accent);border-radius:50%;animation:es-spin .7s linear infinite;flex-shrink:0}`
        }), (0, d.jsx)(`input`, {
            className: `form-input`,
            type: `text`,
            placeholder: n,
            value: a,
            onChange: e => S(e.target.value),
            onFocus: () => p(!0),
            style: {
                width: `100%`,
                boxSizing: `border-box`
            },
            autoComplete: `off`
        }), f && v && (0, u.createPortal)((0, d.jsx)(`div`, {
            ref: _,
            style: {
                position: `fixed`,
                top: v.top,
                bottom: v.bottom,
                left: v.left,
                width: v.width,
                zIndex: 100002,
                pointerEvents: `auto`,
                background: `var(--bg)`,
                color: `var(--ink)`,
                backdropFilter: `blur(16px)`,
                border: `1px solid rgba(91,91,255,.2)`,
                borderRadius: 10,
                boxShadow: `0 8px 24px rgba(15,18,30,.15)`,
                maxHeight: v.maxHeight,
                overflowY: `auto`
            },
            children: m ? (0, d.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    justifyContent: `center`,
                    gap: 9,
                    padding: `14px`,
                    fontSize: 13,
                    color: `var(--ink-muted)`
                },
                children: [(0, d.jsx)(`span`, {
                    className: `es-spinner`
                }), (0, d.jsx)(`span`, {
                    children: `Searching…`
                })]
            }) : s.length > 0 ? s.map(t => (0, d.jsxs)(`div`, {
                onClick: () => x(t),
                style: {
                    padding: `9px 14px`,
                    cursor: `pointer`,
                    fontSize: 13,
                    borderBottom: `1px solid var(--ink-faint)`,
                    background: t.uu === e ? `rgba(91,91,255,.08)` : void 0,
                    display: `flex`,
                    alignItems: `center`,
                    gap: 10
                },
                onMouseEnter: e => e.currentTarget.style.background = `rgba(91,91,255,.06)`,
                onMouseLeave: n => n.currentTarget.style.background = t.uu === e ? `rgba(91,91,255,.08)` : ``,
                children: [(0, d.jsx)(`span`, {
                    style: {
                        fontWeight: 700,
                        color: `var(--ink-muted)`,
                        fontSize: 11.5,
                        minWidth: 32
                    },
                    children: t.employee_number
                }), (0, d.jsx)(`span`, {
                    children: t.full_name
                })]
            }, t.uu)) : (0, d.jsx)(`div`, {
                style: {
                    padding: `12px 14px`,
                    fontSize: 13,
                    color: `var(--ink-muted)`
                },
                children: `No employees found`
            })
        }), document.body)]
    })
}
var p = `/kapi/v1/payroll/run/scheduled-pay-items/`;
async function m(e) {
    return (await c(e)).data
}

function h(e) {
    let t = new URLSearchParams;
    Object.entries(e).forEach(([e, n]) => {
        n && t.set(e, n)
    });
    let n = t.toString();
    return n ? `?${n}` : ``
}

function g() {
    return o({
        queryKey: [`payroll`, `scheduled`, `types`],
        queryFn: () => m(`${p}types/`).then(e => e.results),
        staleTime: 3e4
    })
}

function _(e) {
    return o({
        queryKey: [`payroll`, `scheduled`, `list`, e],
        queryFn: () => m(`${p}${h({...e})}`),
        placeholderData: i,
        staleTime: 15e3
    })
}

function v(e, t) {
    return o({
        queryKey: [`payroll`, `scheduled`, `month`, e, t],
        queryFn: () => m(`${p}month/${e}/${t}/`),
        enabled: !!(e && t),
        staleTime: 15e3
    })
}

function y(e) {
    return o({
        queryKey: [`payroll`, `scheduled`, `history`, e],
        queryFn: () => m(`${p}${e}/history/`).then(e => e.results),
        enabled: !!e
    })
}
async function b(e, t) {
    return m(`${p}after-exit/${h({exit_uu:e,last_working_day:t})}`)
}

function x() {
    let e = a();
    return () => {
        e.invalidateQueries({
            queryKey: [`payroll`, `scheduled`]
        }), e.invalidateQueries({
            queryKey: [`payroll`, `run`, `adhoc`]
        })
    }
}

function S() {
    return s({
        mutationFn: e => c(`${p}after-exit/apply/`, {
            method: `POST`,
            body: JSON.stringify(e)
        }).then(e => e.data),
        onSuccess: x()
    })
}

function C() {
    return s({
        mutationFn: e => c(`${p}types/`, {
            method: `POST`,
            body: JSON.stringify(e)
        }).then(e => e.data),
        onSuccess: x()
    })
}

function w() {
    return s({
        mutationFn: ({
            uu: e,
            ...t
        }) => c(`${p}types/${e}/`, {
            method: `PATCH`,
            body: JSON.stringify(t)
        }).then(e => e.data),
        onSuccess: x()
    })
}

function T() {
    return s({
        mutationFn: e => c(p, {
            method: `POST`,
            body: JSON.stringify(e)
        }),
        onSuccess: x()
    })
}

function E() {
    return s({
        mutationFn: ({
            uu: e,
            ...t
        }) => c(`${p}${e}/`, {
            method: `PATCH`,
            body: JSON.stringify(t)
        }),
        onSuccess: x()
    })
}

function D() {
    return s({
        mutationFn: ({
            uu: e,
            reason: t
        }) => c(`${p}${e}/cancel/`, {
            method: `POST`,
            body: JSON.stringify({
                reason: t
            })
        }),
        onSuccess: x()
    })
}
export {
    g as a, y as c, E as d, f, C as i, _ as l, S as n, T as o, D as r, v as s, b as t, w as u
};