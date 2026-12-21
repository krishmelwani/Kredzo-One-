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
    M as i
} from "./useAuth-DkEkuI-s.js";
import {
    n as a
} from "./Toast-3fL0CG5X.js";
import {
    t as o
} from "./createLucideIcon-BEDrRoWd.js";
import {
    S as s,
    x as c
} from "./ui-DNbO7hJK.js";
import {
    t as l
} from "./chevron-right-DIza4mfl.js";
import {
    n as u,
    t as d
} from "./plus-ByFm1ptO.js";
import {
    t as f
} from "./minus-sHOnnSfS.js";
import {
    t as p
} from "./x-CKrXo3m_.js";
import {
    t as m
} from "./ConfirmDialog-DgihC2Up.js";
import {
    en as h,
    tn as g
} from "./index-BxvwRR6o.js";
import {
    t as _
} from "./ModuleRoleGate-TmLHWIsH.js";
import {
    $ as v,
    A as y,
    B as b,
    C as x,
    D as S,
    E as C,
    F as w,
    G as T,
    H as E,
    I as D,
    J as O,
    K as ee,
    L as k,
    M as A,
    N as j,
    O as M,
    P as N,
    Q as P,
    S as te,
    T as ne,
    U as F,
    W as I,
    X as L,
    Y as R,
    Z as z,
    _ as re,
    a as ie,
    b as ae,
    c as B,
    ct as oe,
    d as se,
    dt as ce,
    et as V,
    f as H,
    g as le,
    h as ue,
    ht as de,
    i as fe,
    it as pe,
    j as U,
    k as me,
    l as W,
    lt as he,
    mt as ge,
    n as _e,
    nt as ve,
    o as G,
    ot as ye,
    pt as be,
    q as xe,
    r as Se,
    rt as Ce,
    s as K,
    st as we,
    t as q,
    tt as Te,
    u as Ee,
    ut as De,
    v as J,
    vt as Oe,
    w as ke,
    x as Ae,
    y as je,
    z as Me
} from "./toasts-C2otENUH.js";
var Ne = o(`scissors`, [
        [`circle`, {
            cx: `6`,
            cy: `6`,
            r: `3`,
            key: `1lh9wr`
        }],
        [`path`, {
            d: `M8.12 8.12 12 12`,
            key: `1alkpv`
        }],
        [`path`, {
            d: `M20 4 8.12 15.88`,
            key: `xgtan2`
        }],
        [`circle`, {
            cx: `6`,
            cy: `18`,
            r: `3`,
            key: `fqmcym`
        }],
        [`path`, {
            d: `M14.8 14.8 20 20`,
            key: `ptml3r`
        }]
    ]),
    Pe = o(`separator-horizontal`, [
        [`path`, {
            d: `m16 16-4 4-4-4`,
            key: `3dv8je`
        }],
        [`path`, {
            d: `M3 12h18`,
            key: `1i2n21`
        }],
        [`path`, {
            d: `m8 8 4-4 4 4`,
            key: `2bscm2`
        }]
    ]),
    Fe = o(`table-2`, [
        [`path`, {
            d: `M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18`,
            key: `gugj83`
        }]
    ]),
    Y = e(t(), 1),
    Ie = {
        msgs: [],
        body: null,
        ready: !1,
        letterType: null,
        employeeId: null,
        employeeName: null,
        ctc: null,
        salaryHtml: null,
        error: null,
        lastInput: null,
        pending: !1,
        glowNonce: 0
    },
    X = i((e, t) => ({
        mode: `choose`,
        genmode: `manual`,
        typeId: null,
        templateUu: null,
        emps: [],
        pv: 0,
        manual: {},
        body: ``,
        dirty: !1,
        fieldCat: `All`,
        askAiOpen: !1,
        undoBody: null,
        pendingRequestUu: null,
        sourceRequestUu: null,
        kai: { ...Ie
        },
        set: t => e(t),
        setManual: (n, r) => e({
            manual: { ...t().manual,
                [n]: r
            }
        }),
        editBody: t => e({
            body: t,
            dirty: !0
        }),
        openCockpit: ({
            typeId: t,
            templateUu: n,
            body: r,
            emps: i,
            dirty: a = !1
        }) => e({
            mode: `edit`,
            genmode: `manual`,
            typeId: t,
            templateUu: n,
            body: r,
            dirty: a,
            pv: 0,
            manual: {},
            sourceRequestUu: null,
            ...i ? {
                emps: i
            } : {}
        }),
        backToForm: () => e({
            mode: `choose`,
            askAiOpen: !1
        }),
        applyBody: (t, n = !1) => e(e => ({
            body: t,
            dirty: !0,
            ...n ? {
                undoBody: re(e.body, e.dirty)
            } : {}
        })),
        undo: () => {
            let {
                undoBody: n
            } = t();
            n != null && e({
                body: n,
                undoBody: null,
                dirty: !0
            })
        },
        kaiPatch: t => e(e => ({
            kai: { ...e.kai,
                ...t
            }
        })),
        kaiPush: t => e(e => ({
            kai: { ...e.kai,
                msgs: [...e.kai.msgs, t]
            }
        })),
        kaiReset: () => e({
            kai: { ...Ie,
                msgs: [{
                    ai: !0,
                    html: `👋 Fresh chat. What letter should I draft?`
                }]
            }
        })
    })),
    Z = n();

function Le({
    go: e
}) {
    let {
        fmtDate: t
    } = C(), {
        data: n,
        isLoading: r,
        isError: i
    } = O(), a = X(e => e.set), o = g(`letters`);
    if (r) return (0, Z.jsx)(`div`, {
        className: `ltr-card`,
        style: {
            color: `var(--ink-muted)`,
            fontSize: 12.5
        },
        children: `Loading hub…`
    });
    if (i || !n) return (0, Z.jsx)(`div`, {
        className: `ltr-card`,
        style: {
            color: `var(--ink-muted)`,
            fontSize: 12.5
        },
        children: `Couldn’t load the hub — retry from the sidebar.`
    });
    let {
        kpis: s
    } = n, c = n.top_types.length ? n.top_types[0].count : 1, l = n.oldest_pending.filter(e => e.age_days > 7).length, u = t => {
        a({
            genmode: `manual`,
            pendingRequestUu: t
        }), e(`gen`)
    };
    return (0, Z.jsxs)(Z.Fragment, {
        children: [(0, Z.jsxs)(`div`, {
            className: `ltr-kpis`,
            children: [(0, Z.jsx)(G, {
                label: `Pending requests`,
                value: s.pending_count,
                tone: `v-amber`,
                sub: `${l} over 7 days`
            }), (0, Z.jsx)(G, {
                label: `Oldest pending`,
                value: `${s.oldest_pending_days??0}d`,
                tone: (s.oldest_pending_days ? ? 0) > 7 ? `v-red` : ``,
                sub: `target ≤ 3 days`
            }), (0, Z.jsx)(G, {
                label: `Released`,
                value: s.released_this_quarter,
                tone: `v-green`,
                sub: `this quarter`
            }), (0, Z.jsx)(G, {
                label: `Templates`,
                value: s.template_count,
                tone: `v-brand`,
                sub: `across letter types`
            }), (0, Z.jsx)(G, {
                label: `Self-serve types`,
                value: s.self_serve_type_count,
                sub: `employees can request`
            })]
        }), (0, Z.jsxs)(`div`, {
            className: `ltr-hub-grid`,
            children: [(0, Z.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    flexDirection: `column`,
                    gap: 14,
                    minWidth: 0
                },
                children: [(0, Z.jsxs)(`div`, {
                    className: `ltr-card`,
                    children: [(0, Z.jsxs)(`div`, {
                        className: `ltr-card-title`,
                        children: [`Needs your attention`, (0, Z.jsx)(`span`, {
                            style: {
                                marginLeft: `auto`
                            },
                            children: (0, Z.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                onClick: () => e(`req`),
                                children: `All Requests →`
                            })
                        })]
                    }), n.oldest_pending.length ? n.oldest_pending.map(e => (0, Z.jsxs)(`div`, {
                        className: `ltr-hub-row`,
                        children: [(0, Z.jsx)(Se, {
                            seed: e.employee_number,
                            name: e.employee_name
                        }), (0, Z.jsx)(`b`, {
                            style: {
                                minWidth: 120
                            },
                            children: e.employee_name
                        }), (0, Z.jsxs)(`span`, {
                            style: {
                                color: `var(--ink-muted)`,
                                flex: 1,
                                minWidth: 0,
                                overflow: `hidden`,
                                textOverflow: `ellipsis`,
                                whiteSpace: `nowrap`
                            },
                            children: [e.letter_type, ` · `, e.reason ? ? `—`]
                        }), (0, Z.jsxs)(`span`, {
                            className: `chip ${e.age_days>7?`ca`:`cl`}`,
                            style: {
                                padding: `1px 8px`
                            },
                            children: [e.age_days, `d`]
                        }), (0, Z.jsx)(`button`, {
                            type: `button`,
                            className: `btn bp bxs`,
                            onClick: () => u(e.request_uu),
                            children: `Generate →`
                        })]
                    }, e.request_uu)) : (0, Z.jsx)(`div`, {
                        style: {
                            fontSize: 12.5,
                            color: `var(--ink-subtle)`,
                            padding: `8px 2px`
                        },
                        children: `🎉 No pending requests — all caught up.`
                    })]
                }), (0, Z.jsxs)(`div`, {
                    className: `ltr-card`,
                    children: [(0, Z.jsx)(`div`, {
                        className: `ltr-card-title`,
                        children: `Recent letters`
                    }), o.on && !n.recent_letters.length && (0, Z.jsx)(h, { ...o
                    }), n.recent_letters.map(e => (0, Z.jsxs)(`div`, {
                        className: `ltr-hub-row`,
                        children: [(0, Z.jsx)(Se, {
                            seed: e.letter_uu,
                            name: e.employee_name
                        }), (0, Z.jsx)(`b`, {
                            style: {
                                minWidth: 120
                            },
                            children: e.employee_name
                        }), (0, Z.jsx)(`span`, {
                            style: {
                                color: `var(--ink-muted)`,
                                flex: 1
                            },
                            children: e.letter_type
                        }), (0, Z.jsx)(`span`, {
                            className: `chip ${e.released?`cp`:`cl`}`,
                            style: {
                                padding: `1px 8px`
                            },
                            children: e.released ? `Released` : `Pending`
                        }), (0, Z.jsx)(`span`, {
                            style: {
                                fontSize: 10.5,
                                color: `var(--ink-subtle)`,
                                minWidth: 66,
                                textAlign: `right`
                            },
                            children: t(e.release_date)
                        })]
                    }, e.letter_uu))]
                })]
            }), (0, Z.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    flexDirection: `column`,
                    gap: 14,
                    minWidth: 0
                },
                children: [(0, Z.jsxs)(`div`, {
                    className: `ltr-card`,
                    children: [(0, Z.jsx)(`div`, {
                        className: `ltr-card-title`,
                        children: `Quick actions`
                    }), (0, Z.jsxs)(`div`, {
                        className: `ltr-qa`,
                        children: [(0, Z.jsxs)(`button`, {
                            type: `button`,
                            onClick: () => {
                                a({
                                    genmode: `manual`,
                                    mode: `choose`
                                }), e(`gen`)
                            },
                            children: [(0, Z.jsx)(`span`, {
                                className: `qi`,
                                children: `✍️`
                            }), `Generate a Letter`]
                        }), (0, Z.jsxs)(`button`, {
                            type: `button`,
                            onClick: () => e(`req`),
                            children: [(0, Z.jsx)(`span`, {
                                className: `qi`,
                                children: `📥`
                            }), `Review Requests`, ` `, (0, Z.jsx)(`span`, {
                                className: `chip cl`,
                                style: {
                                    padding: `1px 7px`,
                                    marginLeft: `auto`
                                },
                                children: s.pending_count
                            })]
                        }), (0, Z.jsxs)(`button`, {
                            type: `button`,
                            onClick: () => e(`set`),
                            children: [(0, Z.jsx)(`span`, {
                                className: `qi`,
                                children: `🧩`
                            }), `Templates & Settings`]
                        }), (0, Z.jsxs)(`button`, {
                            type: `button`,
                            onClick: () => e(`ins`),
                            children: [(0, Z.jsx)(`span`, {
                                className: `qi`,
                                children: `📊`
                            }), `Insights`]
                        })]
                    })]
                }), (0, Z.jsxs)(`div`, {
                    className: `ltr-hub-ai`,
                    children: [(0, Z.jsx)(`div`, {
                        className: `ltr-card-title`,
                        style: {
                            marginBottom: 8
                        },
                        children: `✦ Kai Letter Draft`
                    }), (0, Z.jsx)(`div`, {
                        style: {
                            fontSize: 12.5,
                            color: `var(--ink-muted)`,
                            lineHeight: 1.55,
                            marginBottom: 12
                        },
                        children: `Describe the letter in plain English — Kai drafts it on your letterhead with merge fields resolved, ready to review and release.`
                    }), (0, Z.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        onClick: () => {
                            a({
                                genmode: `ai`,
                                mode: `choose`
                            }), e(`gen`)
                        },
                        children: `Draft with Kai →`
                    })]
                }), (0, Z.jsxs)(`div`, {
                    className: `ltr-card`,
                    children: [(0, Z.jsxs)(`div`, {
                        className: `ltr-card-title`,
                        children: [`Top letter types`, (0, Z.jsx)(`span`, {
                            style: {
                                marginLeft: `auto`
                            },
                            children: (0, Z.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                onClick: () => e(`ins`),
                                children: `Insights →`
                            })
                        })]
                    }), n.top_types.map(e => (0, Z.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            gap: 10,
                            fontSize: 12,
                            padding: `4px 0`
                        },
                        children: [(0, Z.jsx)(`span`, {
                            style: {
                                width: 150,
                                fontWeight: 700,
                                color: `var(--ink-muted)`,
                                overflow: `hidden`,
                                textOverflow: `ellipsis`,
                                whiteSpace: `nowrap`
                            },
                            children: e.letter_type
                        }), (0, Z.jsx)(ie, {
                            pct: e.count / c * 100,
                            w: 110
                        }), (0, Z.jsx)(`b`, {
                            children: e.count
                        })]
                    }, e.letter_type)), (0, Z.jsx)(`div`, {
                        style: {
                            fontSize: 11,
                            color: `var(--ink-subtle)`,
                            marginTop: 10,
                            lineHeight: 1.5
                        },
                        children: `This quarter, across requests & direct generation.`
                    })]
                })]
            })]
        })]
    })
}
var Re = e => /reliev|internship[\s-]*complet/i.test(e ? ? ``);

function ze(e, t) {
    let n = t >= 0 && t < e.length ? t : 0,
        r = Math.floor(n / 20) * 20;
    return e.slice(r, r + 20)
}
var Be = e => e === `2` ? `Inactive` : e === `3` ? `Yet to join` : null,
    Ve = `<div class="page-break" style="page-break-after:always"></div>`;

function He(e) {
    return !!e && e.nodeType === Node.ELEMENT_NODE && e.classList.contains(`page-break`)
}

function Ue(e, t) {
    let n = t;
    for (; n && n.parentNode !== e;) n = n.parentNode;
    return n
}
var We = e => e.nodeType === Node.TEXT_NODE && !(e.textContent ? ? ``).trim();

function Q(e) {
    let t = e ? e.nextSibling : null;
    for (; t && We(t);) t = t.nextSibling;
    return t
}

function Ge(e) {
    let t = e ? e.previousSibling : null;
    for (; t && We(t);) t = t.previousSibling;
    return t
}

function $(e, t = !1) {
    let n = window.getSelection();
    if (!n || !e) return;
    let r = document.createRange();
    e.nodeType === Node.TEXT_NODE || e.childNodes.length || !e.parentNode ? r.selectNodeContents(e) : (r.setStartBefore(e), r.setEndBefore(e)), r.collapse(!t), n.removeAllRanges(), n.addRange(r)
}

function Ke(e) {
    let t = window.getSelection();
    if (!t || !t.rangeCount) return null;
    let n = t.focusNode ? ? t.anchorNode;
    return !n || !e.contains(n) || n === e ? n === e ? e.childNodes[Math.max(0, t.focusOffset - 1)] ? ? null : null : Ue(e, n)
}

function qe(e, t) {
    let n = Q(t);
    if (n && n.nodeName === `BR`) {
        let e = Q(n);
        n.parentNode ? .removeChild(n), n = e
    }
    if (n) return n;
    let r = document.createElement(`p`);
    return r.appendChild(document.createElement(`br`)), e.appendChild(r), r
}

function Je(e) {
    let t = Ke(e) ? ? e.lastChild,
        n = Q(t);
    if (He(t)) return $(Q(t) ? ? t), !1;
    if (He(n)) return $(Q(n) ? ? n), !1;
    let r = document.createElement(`template`);
    r.innerHTML = Ve;
    let i = r.content.firstElementChild;
    return e.insertBefore(i, t ? t.nextSibling : null), $(qe(e, i)), !0
}

function Ye(e, t) {
    if (!t.isConnected || t.parentNode !== e) return !1;
    let n = Q(t),
        r = n ? ? Ge(t);
    return t.remove(), r && $(r, !n), !0
}

function Xe(e, t) {
    let n = window.getSelection();
    if (!n ? .rangeCount || !n.isCollapsed) return null;
    let r = Ke(e);
    if (!r) return null;
    let i = n.getRangeAt(0),
        a = document.createRange();
    if (a.selectNodeContents(r), t === `Backspace`) {
        a.setEnd(i.startContainer, i.startOffset);
        let e = Ge(r);
        return !a.toString() && He(e) ? e : null
    }
    a.setStart(i.endContainer, i.endOffset);
    let o = Q(r);
    return !a.toString() && He(o) ? o : null
}
var Ze = (e, t) => {
    let n = t instanceof Element ? t.closest(`.page-break`) : null;
    return n instanceof HTMLElement && n.parentNode === e ? n : null
};

function Qe(e, t) {
    let [n, r] = (0, Y.useState)(null), [i, a] = (0, Y.useState)(null), o = (0, Y.useRef)(t);
    (0, Y.useLayoutEffect)(() => {
        o.current = t
    });
    let s = (0, Y.useCallback)(() => {
            let t = e.current;
            if (!t) return;
            t.focus();
            let n = Je(t);
            r(null), n && o.current();
            let i = Ke(t);
            i instanceof Element && i.scrollIntoView ? .({
                block: `nearest`
            })
        }, [e]),
        c = (0, Y.useCallback)(t => {
            let n = e.current;
            if (!n) return;
            n.focus();
            let i = Ye(n, t);
            r(null), a(null), i && o.current()
        }, [e]);
    return {
        insert: s,
        remove: c,
        selected: n,
        hovered: i,
        handlers: {
            onKeyDown: t => {
                let i = e.current;
                if (!i) return;
                if ((t.ctrlKey || t.metaKey) && t.key === `Enter`) {
                    t.preventDefault(), s();
                    return
                }
                if (t.key === `Backspace` || t.key === `Delete`) {
                    let e = n ? .isConnected ? n : Xe(i, t.key);
                    if (e) {
                        t.preventDefault(), c(e);
                        return
                    }
                }
                n && r(null);
                let a = Ke(i);
                He(a) && (t.key.length === 1 || t.key === `Enter`) && !t.ctrlKey && !t.metaKey && $(Q(a) ? ? a)
            },
            onMouseDown: t => {
                let i = e.current,
                    a = i ? Ze(i, t.target) : null;
                a ? (t.preventDefault(), i ? .focus(), r(a), $(Q(a) ? ? a)) : n && r(null)
            },
            onMouseOver: t => {
                let n = e.current,
                    r = n ? Ze(n, t.target) : null;
                r !== i && a(r)
            },
            onMouseLeave: () => a(null)
        }
    }
}

function $e(e) {
    let [t, n] = (0, Y.useState)({}), r = e.filter(Boolean).join(`
`);
    return (0, Y.useEffect)(() => {
        if (!r) return;
        let e = !0;
        for (let t of r.split(`
`)) {
            let r = new Image;
            r.onload = () => {
                e && n(e => ({ ...e,
                    [t]: {
                        w: r.naturalWidth,
                        h: r.naturalHeight
                    }
                }))
            }, r.onerror = () => {
                e && n(e => ({ ...e,
                    [t]: `failed`
                }))
            }, r.src = t
        }
        return () => {
            e = !1
        }
    }, [r]), t
}

function et(e) {
    let t = e ? .header_url || null,
        n = e ? .footer_url || null,
        r = e ? .letterhead_url || null,
        i = $e([t, n, r]),
        a = e => {
            if (!e) return null;
            let t = i[e];
            if (t === `failed`) return null;
            if (!t) return {
                url: e,
                mm: null
            };
            let n = w(t.w, t.h);
            return n == null ? null : {
                url: e,
                mm: n
            }
        },
        o = a(t),
        s = a(n);
    if (o || s) return {
        mode: `strips`,
        headerUrl: o ? .url ? ? null,
        footerUrl: s ? .url ? ? null,
        fullUrl: null,
        topMm: me(o ? .mm ? ? null),
        bottomMm: me(s ? .mm ? ? null)
    };
    let c = r && i[r] !== `failed` ? r : null;
    return {
        mode: c ? `full` : `classic`,
        headerUrl: null,
        footerUrl: null,
        fullUrl: c,
        topMm: 50,
        bottomMm: 50
    }
}
var tt = {
        count: 1,
        pages: [{
            index: 0,
            anchor: null,
            start: `first`,
            breakAnchor: null,
            bars: []
        }],
        flowHtml: ``,
        pageHeightPx: 0
    },
    nt = 250;

function rt(e, t, n) {
    let r = (0, Y.useRef)(null),
        [i, a] = (0, Y.useState)(tt),
        [o, s] = (0, Y.useState)(0),
        c = (0, Y.useRef)(!0),
        l = A(t.topMm, t.bottomMm);
    return (0, Y.useLayoutEffect)(() => {
        let t = () => {
            let t = r.current;
            if (!t) return;
            t.innerHTML = e;
            let {
                res: i,
                pages: o
            } = U(t, j(t), l, M(n));
            a({
                count: i.pages,
                pages: o,
                flowHtml: t.innerHTML,
                pageHeightPx: l
            })
        };
        if (c.current) {
            c.current = !1, t();
            return
        }
        let i = window.setTimeout(t, nt);
        return () => window.clearTimeout(i)
    }, [e, l, n, o]), (0, Y.useEffect)(() => {
        let e = r.current;
        if (!e) return;
        let t = new Set,
            n = e => {
                let n = e.target.currentSrc || e.target.src;
                !n || t.has(n) || (t.add(n), s(e => e + 1))
            };
        return e.addEventListener(`load`, n, !0), () => e.removeEventListener(`load`, n, !0)
    }, []), {
        pagination: i,
        measure: (0, Z.jsx)(`div`, {
            className: `ltr-page ltr-pv-measure`,
            "aria-hidden": !0,
            children: (0, Z.jsx)(`div`, {
                className: `lp-body ltr-pv-flow`,
                ref: r
            })
        })
    }
}

function it(e, t) {
    let n = je(t),
        r = n ? `<br><br>` : `

`;
    if (e === `shorten`) {
        let e = n ? t.split(/(?<=<\/p>)/i) : t.split(/\n\s*\n/);
        return {
            body: e.filter((t, n) => n < 2 || n >= e.length - 1 || n % 2 == 0).join(n ? `` : `

`),
            note: `Trimmed to the essentials.`
        }
    }
    if (e === `expand`) {
        let e = `Should you have any questions regarding this letter, please feel free to contact the HR team. We value your association with us and remain committed to your continued growth and success.`;
        return {
            body: n ? `${t.replace(/\s*$/,``)}<p>${e}</p>` : `${t.replace(/\s*$/,``)}${r}${e}`,
            note: `Added a courteous closing paragraph.`
        }
    }
    if (e === `formal`) {
        let e = t.replace(/We are delighted/g, `We are pleased to formally`).replace(/we are delighted/g, `we are pleased to formally`).replace(/we are pleased to revise/g, `we are pleased to formally revise`).replace(/reach out to/g, `contact`).replace(/\bHR team\b/g, `Human Resources department`).replace(/Congratulations, and we look forward/g, `We extend our sincere congratulations and look forward`).replace(/We look forward to welcoming you aboard\./g, `We look forward to welcoming you to the organisation.`).replace(/\bHi\b/g, `Dear`).replace(/\bThanks\b/g, `Regards`);
        return e === t && (e = t.replace(/\.\s*$/, `.${r}We appreciate your continued association with the organisation.`)), {
            body: e,
            note: `Adjusted phrasing to a formal, professional register.`
        }
    }
    if (e === `simplify`) {
        let e = t.replace(/Human Resources department/g, `HR team`).replace(/is currently designated as/g, `works as`).replace(/We are pleased to formally revise/g, `We are updating`).replace(/we are pleased to formally/g, `we are happy to`).replace(/residential address provided by the employee for our official records is/g, `address we have on record is`).replace(/cost to company/g, `CTC`);
        return e === t && (e = t.replace(/\bhereby\b/g, ``).replace(/[ \t]{2,}/g, ` `)), {
            body: e,
            note: `Simplified the wording for easier reading.`
        }
    }
    if (e === `grammar`) {
        let e = t.replace(/ ,/g, `,`).replace(/ \./g, `.`).replace(/[ \t]{2,}/g, ` `).replace(/\n{3,}/g, `

`);
        return {
            body: e,
            note: e === t ? `Looks clean — no grammar or spacing issues found.` : `Fixed spacing and punctuation.`
        }
    }
    return e === `translate` ? {
        body: t,
        note: `Hindi is generated at PDF export — the English source stays as the editable master.`
    } : {
        body: t,
        note: `No changes.`
    }
}
var at = [{
        k: `formal`,
        label: `Rewrite formal`,
        ic: `🎩`
    }, {
        k: `simplify`,
        label: `Simplify`,
        ic: `💧`
    }, {
        k: `grammar`,
        label: `Fix grammar`,
        ic: `✔`
    }, {
        k: `shorten`,
        label: `Shorten`,
        ic: `✂`
    }, {
        k: `expand`,
        label: `Expand`,
        ic: `＋`
    }, {
        k: `translate`,
        label: `Translate → Hindi`,
        ic: `🌐`
    }],
    ot = [`Generate a Probation Completion letter`, `Generate an offer letter for a new Software Engineer`, `Generate an increment letter with revised CTC`, `Draft a follow-up email for missing documents`],
    st = [{
        ic: `🚀`,
        t: `Offer from a one-line brief`,
        d: `Detects letter type & CTC, picks your default template, injects the payroll CTC break-up table.`,
        p: `Offer letter for a Software Engineer, 12 LPA, joining 1 Aug`
    }, {
        ic: `📈`,
        t: `Increment letter`,
        d: `Pulls the employee from your directory and resolves every merge field from their record.`,
        p: `Increment letter for Ananya — 8% hike effective 1 April`
    }, {
        ic: `🎓`,
        t: `Probation completion`,
        d: `Drafts the confirmation on letterhead with dates filled from the employee timeline.`,
        p: `Probation completion letter for EMP-70012, confirmed from 1 July`
    }, {
        ic: `⭐`,
        t: `Promotion letter`,
        d: `New designation and band change worded formally, signature block auto-attached.`,
        p: `Promotion letter — band L4 to L5, new designation Senior Software Engineer`
    }, {
        ic: `🌐`,
        t: `Tone & language`,
        d: `Ask for formal / friendly tone, or a Hindi translation of the drafted letter.`,
        p: `Draft a formal offer letter, then translate it to Hindi`
    }, {
        ic: `✂`,
        t: `Refine an existing letter`,
        d: `Rewrite formal, fix grammar, shorten, expand — this lives INSIDE the Manual editor as ✦ Ask Kai.`,
        p: `__manual`
    }];

function ct(e, {
    resend: t = !1
} = {}) {
    let n = X.getState();
    t || n.kaiPush({
        ai: !1,
        html: J(e)
    }), n.kaiPatch({
        pending: !0,
        error: null,
        lastInput: e
    })
}

function lt(e) {
    return e instanceof Oe && e.code === `BAD_RESPONSE` ? `Kai sent an unexpected reply — try again.` : e ? .message || `Kai is unreachable right now.`
}

function ut(e) {
    let t = X.getState(),
        n = e.letter_type ? ? t.kai.letterType;
    t.kaiPatch({
        body: e.updated_template || t.kai.body,
        ready: e.is_preview_generate_allowed,
        letterType: n,
        employeeId: e.employee_id ? ? t.kai.employeeId,
        salaryHtml: e.salary_details_html ? ? (n === t.kai.letterType ? t.kai.salaryHtml : null),
        glowNonce: t.kai.glowNonce + 1
    })
}

function dt(e = {}) {
    let t = z(),
        n = (0, Y.useCallback)((n, r = {}) => {
            let i = n.trim();
            if (!i || t.isPending) return;
            ct(i, r);
            let a = X.getState();
            t.mutate({
                user_input: i,
                letter_type: a.kai.letterType ? ? ``,
                template: a.kai.body ? ? re(a.body ? ? ``, a.dirty)
            }, {
                onSuccess: t => {
                    let n = X.getState();
                    n.kaiPush({
                        ai: !0,
                        html: J(t.response || `Draft updated.`)
                    }), n.kaiPatch({
                        pending: !1
                    }), ut(t);
                    let r = i.toLowerCase().match(/(\d+(?:\.\d+)?)\s*(?:lpa|lakh|l\b)/);
                    r && n.kaiPatch({
                        ctc: r[1]
                    }), e.applyLive && t.updated_template && t.updated_template !== n.body && (n.applyBody(t.updated_template, !0), n.kaiPatch({
                        glowNonce: X.getState().kai.glowNonce + 1
                    }))
                },
                onError: e => {
                    X.getState().kaiPatch({
                        pending: !1,
                        error: lt(e)
                    })
                }
            })
        }, [t, e.applyLive]);
    return {
        send: n,
        retry: (0, Y.useCallback)(() => {
            let e = X.getState();
            e.kai.lastInput && (e.kaiPatch({
                error: null
            }), n(e.kai.lastInput, {
                resend: !0
            }))
        }, [n]),
        pending: t.isPending
    }
}

function ft() {
    let e = X(),
        {
            toast: t
        } = a(),
        {
            send: n,
            retry: r,
            pending: i
        } = dt({
            applyLive: !0
        }),
        o = (0, Y.useRef)(null),
        s = (0, Y.useRef)(null);
    (0, Y.useEffect)(() => {
        if (e.askAiOpen) {
            let e = X.getState();
            e.kai.msgs.length || e.kaiPush({
                ai: !0,
                html: `👋 Hi! Tell me the letter you need — e.g. “offer letter for a Software Engineer, 12 LPA”. I’ll draft it on your template and resolve the merge fields.`
            }), setTimeout(() => o.current ? .focus(), 50)
        }
    }, [e.askAiOpen]), (0, Y.useEffect)(() => {
        s.current && (s.current.scrollTop = s.current.scrollHeight)
    }, [e.kai.msgs.length, e.kai.error]);
    let c = n => {
            let r = re(e.body || ``, e.dirty);
            if (!r.trim()) {
                t({
                    variant: `success`,
                    title: `Pick a template first — nothing to edit yet`
                });
                return
            }
            let i = it(n, r),
                a = at.find(e => e.k === n) ? .label ? ? `Edit`,
                o = X.getState();
            if (i.body === r) {
                o.kaiPush({
                    ai: !0,
                    html: `✦ <b>${J(a)}</b> — ${J(i.note)}`
                }), t({
                    variant: `success`,
                    title: `${a} — no change needed`
                });
                return
            }
            o.applyBody(i.body, !0), o.kaiPatch({
                glowNonce: o.kai.glowNonce + 1
            }), o.kaiPush({
                ai: !0,
                html: `✦ <b>Applied · ${J(a)}</b> — ${J(i.note)}`
            }), t({
                variant: `success`,
                title: `✦ ${a} applied to the letter`
            })
        },
        l = () => {
            let e = o.current ? .value ? ? ``;
            e.trim() && (o.current && (o.current.value = ``), n(e))
        };
    return (0, Z.jsxs)(Z.Fragment, {
        children: [(0, Z.jsx)(`div`, {
            className: `ltr-askai-scrim ${e.askAiOpen?`open`:``}`,
            onClick: () => e.set({
                askAiOpen: !1
            })
        }), (0, Z.jsxs)(`aside`, {
            className: `ltr-askai ${e.askAiOpen?`open`:``}`,
            id: `ltr-askai`,
            "aria-label": `AI assistant`,
            children: [(0, Z.jsxs)(`div`, {
                className: `ltr-askai-head`,
                children: [(0, Z.jsx)(`span`, {
                    className: `ltr-askai-spark`,
                    children: `✦`
                }), ` Ask Kai`, (0, Z.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bxs`,
                    style: {
                        marginLeft: `auto`
                    },
                    onClick: () => X.getState().kaiReset(),
                    children: `＋ New`
                }), (0, Z.jsx)(`button`, {
                    type: `button`,
                    className: `ltr-askai-x`,
                    title: `Close`,
                    onClick: () => e.set({
                        askAiOpen: !1
                    }),
                    children: `✕`
                })]
            }), (0, Z.jsxs)(`div`, {
                className: `ltr-askai-scroll`,
                children: [(0, Z.jsx)(`div`, {
                    className: `ltr-askai-qlabel`,
                    children: `Quick edits on this letter`
                }), (0, Z.jsx)(`div`, {
                    className: `ltr-askai-quick`,
                    children: at.map(e => (0, Z.jsxs)(`button`, {
                        type: `button`,
                        onClick: () => c(e.k),
                        children: [e.ic, ` `, e.label]
                    }, e.k))
                }), (0, Z.jsx)(`div`, {
                    className: `ltr-askai-qlabel`,
                    children: `Or ask / draft from scratch`
                }), (0, Z.jsx)(`div`, {
                    className: `ltr-askai-sugg`,
                    children: ot.map(e => (0, Z.jsx)(`button`, {
                        type: `button`,
                        onClick: () => n(e),
                        children: e
                    }, e))
                }), (0, Z.jsx)(pt, {
                    logRef: s,
                    onRetry: r,
                    onUndo: () => {
                        X.getState().undo(), t({
                            variant: `success`,
                            title: `Reverted`
                        })
                    }
                }), (0, Z.jsx)(mt, {})]
            }), (0, Z.jsx)(`div`, {
                className: `ltr-askai-foot`,
                children: (0, Z.jsxs)(`div`, {
                    className: `ltr-compose`,
                    children: [(0, Z.jsx)(`input`, {
                        id: `ltr-ai-in`,
                        ref: o,
                        placeholder: `Ask Kai to draft or edit this letter…`,
                        disabled: i,
                        onKeyDown: e => {
                            e.key === `Enter` && l()
                        }
                    }), (0, Z.jsx)(`button`, {
                        type: `button`,
                        className: `send`,
                        onClick: l,
                        disabled: i,
                        children: `↑`
                    })]
                })
            })]
        })]
    })
}

function pt({
    logRef: e,
    onRetry: t,
    onUndo: n,
    style: r
}) {
    let i = X(e => e.kai),
        a = X(e => e.undoBody);
    return (0, Z.jsxs)(`div`, {
        className: `ltr-chatlog ltr-askai-log`,
        id: `ltr-chatlog`,
        ref: e,
        style: r,
        children: [i.msgs.map((e, t) => (0, Z.jsxs)(`div`, {
            className: `ltr-msg ${e.ai?`ai`:`user`}`,
            children: [(0, Z.jsx)(`div`, {
                className: `who`,
                children: e.ai ? `K` : `Y`
            }), (0, Z.jsxs)(`div`, {
                children: [(0, Z.jsx)(`div`, {
                    className: `bub`,
                    dangerouslySetInnerHTML: {
                        __html: e.html
                    }
                }), (0, Z.jsxs)(`div`, {
                    className: `meta`,
                    children: [e.ai ? `KAI ✨` : `You`, ` · just now`]
                })]
            })]
        }, t)), i.msgs.length > 0 && n && a != null ? (0, Z.jsx)(`div`, {
            style: {
                fontSize: 11.5,
                paddingLeft: 40
            },
            children: (0, Z.jsx)(`button`, {
                type: `button`,
                className: `ltr-ai-undo`,
                style: {
                    border: `none`,
                    background: `transparent`,
                    font: `inherit`
                },
                onClick: n,
                children: `Undo last apply`
            })
        }) : null, i.pending ? (0, Z.jsxs)(`div`, {
            className: `ltr-msg ai`,
            children: [(0, Z.jsx)(`div`, {
                className: `who`,
                children: `K`
            }), (0, Z.jsx)(`div`, {
                children: (0, Z.jsx)(`div`, {
                    className: `bub`,
                    children: `✦ Kai is drafting…`
                })
            })]
        }) : null, i.error ? (0, Z.jsxs)(`div`, {
            className: `ltr-msg ai`,
            children: [(0, Z.jsx)(`div`, {
                className: `who`,
                children: `K`
            }), (0, Z.jsx)(`div`, {
                children: (0, Z.jsxs)(`div`, {
                    className: `bub`,
                    style: {
                        borderColor: `rgba(226,57,74,.4)`
                    },
                    children: [`⚠ `, i.error, ` `, (0, Z.jsx)(`button`, {
                        type: `button`,
                        className: `ltr-ai-undo`,
                        style: {
                            border: `none`,
                            background: `transparent`,
                            font: `inherit`
                        },
                        onClick: t,
                        children: `Retry`
                    })]
                })
            })]
        }) : null]
    })
}

function mt() {
    let e = X(e => e.kai);
    return e.msgs.length ? (0, Z.jsxs)(`div`, {
        id: `ltr-ai-ctx`,
        style: {
            display: `flex`,
            gap: 7,
            flexWrap: `wrap`,
            margin: `8px 0 2px`
        },
        children: [e.letterType ? (0, Z.jsxs)(`span`, {
            className: `chip ci`,
            children: [`📄 `, e.letterType]
        }) : null, e.employeeName || e.employeeId != null ? (0, Z.jsxs)(`span`, {
            className: `chip ci`,
            children: [`👤 `, e.employeeName ? ? `#${e.employeeId}`]
        }) : null, e.ctc ? (0, Z.jsxs)(`span`, {
            className: `chip ci`,
            children: [`₹ `, e.ctc, ` LPA`]
        }) : null, e.body ? e.ready ? (0, Z.jsx)(`span`, {
            className: `chip cp`,
            children: `✓ draft ready — Preview / Generate`
        }) : (0, Z.jsx)(`span`, {
            className: `chip cl`,
            children: `✦ drafting live…`
        }) : null]
    }) : (0, Z.jsx)(`div`, {
        id: `ltr-ai-ctx`,
        style: {
            display: `flex`,
            gap: 7,
            flexWrap: `wrap`,
            margin: `8px 0 2px`
        }
    })
}

function ht(e) {
    let [t, n] = (0, Y.useState)(0);
    return (0, Y.useEffect)(() => {
        let t = e.current;
        if (!t) return;
        let r = 0,
            i = () => {
                cancelAnimationFrame(r), r = requestAnimationFrame(() => n(e => e + 1))
            },
            a = new MutationObserver(i);
        a.observe(t, {
            childList: !0,
            subtree: !0,
            characterData: !0,
            attributes: !0
        });
        let o = typeof ResizeObserver > `u` ? null : new ResizeObserver(i);
        return o ? .observe(t), t.addEventListener(`scroll`, i, {
            passive: !0
        }), window.addEventListener(`resize`, i), i(), () => {
            a.disconnect(), o ? .disconnect(), t.removeEventListener(`scroll`, i), window.removeEventListener(`resize`, i), cancelAnimationFrame(r)
        }
    }, [e]), t
}

function gt({
    editorRef: e,
    pb: t,
    pagination: n,
    geo: r,
    onPage: i,
    children: a
}) {
    let [o, s] = (0, Y.useState)(null), [c, l] = (0, Y.useState)([]);
    return (0, Y.useLayoutEffect)(() => {
        let t = e.current;
        if (!t || !o) return;
        let n = o.getBoundingClientRect();
        l(Array.from(t.children).filter(He).map(e => {
            let t = e.getBoundingClientRect();
            return {
                el: e,
                top: t.top - n.top,
                left: t.left - n.left,
                width: t.width,
                height: t.height
            }
        }))
    }, [ht(e), o, e]), (0, Z.jsxs)(`div`, {
        className: `ltr-pb-shell`,
        children: [(0, Z.jsxs)(`div`, {
            className: `ltr-pb-doc`,
            ref: s,
            children: [a, (0, Z.jsx)(`div`, {
                className: `ltr-pb-ov`,
                children: c.map((e, n) => (0, Z.jsxs)(`div`, {
                    className: `ltr-pb-ovi${t.selected===e.el||t.hovered===e.el?` on`:``}${t.selected===e.el?` sel`:``}`,
                    style: {
                        top: e.top,
                        left: e.left,
                        width: e.width,
                        height: e.height
                    },
                    children: [(0, Z.jsx)(`span`, {
                        className: `ltr-pb-ring`
                    }), (0, Z.jsx)(`button`, {
                        type: `button`,
                        className: `ltr-pb-x`,
                        "aria-label": `Remove page break`,
                        onMouseDown: e => e.preventDefault(),
                        onClick: () => t.remove(e.el),
                        children: (0, Z.jsx)(p, {
                            size: 12,
                            strokeWidth: 2.6
                        })
                    })]
                }, n))
            })]
        }), (0, Z.jsx)(yt, {
            editorRef: e,
            pb: t,
            pagination: n,
            geo: r,
            onPage: i
        })]
    })
}
var _t = 66,
    vt = _t * 297 / 210;

function yt({
    editorRef: e,
    pb: t,
    pagination: n,
    geo: r,
    onPage: i
}) {
    let {
        pages: a,
        count: o
    } = n, [s, c] = (0, Y.useState)(0);
    (0, Y.useEffect)(() => {
        let t = () => {
            let t = e.current,
                n = t ? Ke(t) : null;
            !t || !n || c(N(a, Array.prototype.indexOf.call(t.childNodes, n)))
        };
        return document.addEventListener(`selectionchange`, t), t(), () => document.removeEventListener(`selectionchange`, t)
    }, [a, e]);
    let l = t => {
            i ? .(t.index), c(t.index);
            let n = e.current;
            if (!n) return;
            let r = (t.anchor == null ? null : n.childNodes[t.anchor]) ? ? n.firstChild;
            if (n.focus(), !r) return;
            let a = r instanceof Element ? r : r.parentElement === n ? bt(r) : r.parentElement;
            if (a) {
                let e = n.scrollTop + a.getBoundingClientRect().top - n.getBoundingClientRect().top - 16;
                n.scrollTo ? .({
                    top: Math.max(0, e),
                    behavior: `smooth`
                })
            }
            $(r)
        },
        u = n => {
            let r = n == null ? null : e.current ? .childNodes[n];
            He(r) && t.remove(r)
        },
        d = vt * r.topMm / 297,
        f = vt * r.bottomMm / 297,
        m = `${(20/210*100).toFixed(2)}%`,
        h = vt - d - f;
    return (0, Z.jsxs)(`aside`, {
        className: `ltr-pb-map`,
        "aria-label": `Page map`,
        children: [(0, Z.jsxs)(`div`, {
            className: `ltr-pb-map-h`,
            children: [`Pages `, (0, Z.jsx)(`b`, {
                children: o
            })]
        }), (0, Z.jsx)(`div`, {
            className: `ltr-pb-map-list`,
            children: a.map(e => (0, Z.jsxs)(`div`, {
                children: [e.index > 0 ? e.start === `break` ? (0, Z.jsxs)(`div`, {
                    className: `ltr-pb-map-link man`,
                    children: [(0, Z.jsx)(`span`, {
                        className: `ln`
                    }), (0, Z.jsxs)(`button`, {
                        type: `button`,
                        className: `ltr-pb-map-x`,
                        title: `Remove this page break`,
                        "aria-label": `Remove page break`,
                        onClick: () => u(e.breakAnchor),
                        children: [(0, Z.jsx)(Ne, {
                            size: 11,
                            strokeWidth: 2.4
                        }), ` `, (0, Z.jsx)(`span`, {
                            children: `break`
                        }), ` `, (0, Z.jsx)(p, {
                            size: 10,
                            strokeWidth: 2.8
                        })]
                    }), (0, Z.jsx)(`span`, {
                        className: `ln`
                    })]
                }) : (0, Z.jsxs)(`div`, {
                    className: `ltr-pb-map-link`,
                    title: e.start === `forced` ? `Starts a new page before Annexure / CTC Break-Up` : void 0,
                    children: [(0, Z.jsx)(`span`, {
                        className: `ln`
                    }), (0, Z.jsx)(`em`, {
                        children: e.start === `forced` ? `annexure` : `auto`
                    }), (0, Z.jsx)(`span`, {
                        className: `ln`
                    })]
                }) : null, (0, Z.jsxs)(`button`, {
                    type: `button`,
                    className: `ltr-pb-thumb${s===e.index?` on`:``}`,
                    style: {
                        width: _t,
                        height: vt
                    },
                    title: `Page ${e.index+1}`,
                    "aria-label": `Go to page ${e.index+1}`,
                    "aria-current": s === e.index ? `page` : void 0,
                    onClick: () => l(e),
                    children: [(0, Z.jsx)(`span`, {
                        className: `ltr-pb-thumb-m`,
                        style: {
                            height: d
                        }
                    }), (0, Z.jsx)(`span`, {
                        className: `ltr-pb-thumb-c`,
                        style: {
                            top: d,
                            height: h,
                            left: m,
                            right: m
                        },
                        children: e.bars.map((e, t) => (0, Z.jsx)(`span`, {
                            className: `ltr-pb-bar ${e.kind}`,
                            style: {
                                height: Math.max(e.kind === `gap` ? 0 : 2, e.frac * h)
                            }
                        }, t))
                    }), (0, Z.jsx)(`span`, {
                        className: `ltr-pb-thumb-m b`,
                        style: {
                            height: f
                        }
                    }), (0, Z.jsx)(`span`, {
                        className: `ltr-pb-thumb-n`,
                        children: e.index + 1
                    })]
                })]
            }, e.index))
        }), (0, Z.jsxs)(`div`, {
            className: `ltr-pb-map-f`,
            children: [`Click a page to jump.`, (0, Z.jsx)(`br`, {}), `Ctrl+Enter adds a break.`]
        })]
    })
}

function bt(e) {
    let t = document.createRange();
    return t.selectNodeContents(e), t
}
var xt = `border-collapse:collapse;width:100%`,
    St = `page-break-inside:avoid`,
    Ct = `border:1px solid #8a8fa8;padding:6px 8px;vertical-align:top`,
    wt = (e, t) => {
        let n = document.createElement(e);
        return n.setAttribute(`style`, t ? ? Ct), n.appendChild(document.createElement(`br`)), n
    };

function Tt(e) {
    let t = window.getSelection() ? .focusNode ? ? null;
    if (!t || !e.contains(t)) return null;
    let n = (t.nodeType === Node.ELEMENT_NODE ? t : t.parentElement) ? .closest(`td,th`);
    return n && e.contains(n) ? n : null
}
var Et = e => Tt(e) ? .closest(`table`) ? ? null;

function Dt(e, t, n) {
    let r = Math.min(10, Math.max(1, Math.floor(t))),
        i = Math.min(10, Math.max(1, Math.floor(n))),
        a = document.createElement(`table`);
    a.setAttribute(`style`, xt);
    let o = a.appendChild(document.createElement(`tbody`));
    for (let e = 0; e < r; e += 1) {
        let e = o.appendChild(document.createElement(`tr`));
        e.setAttribute(`style`, St);
        for (let t = 0; t < i; t += 1) e.appendChild(wt(`td`, null))
    }
    let s = Ke(e) ? ? e.lastChild;
    if (e.insertBefore(a, s ? s.nextSibling : null), !Q(a)) {
        let t = document.createElement(`p`);
        t.appendChild(document.createElement(`br`)), e.appendChild(t)
    }
    return $(a.rows[0].cells[0]), !0
}

function Ot(e) {
    let t = Et(e);
    if (!t) return !1;
    let n = t.parentElement,
        r = n && n !== e && n.tagName === `FIGURE` && n.children.length === 1 ? n : t,
        i = Q(r) ? ? Ge(r);
    return r.remove(), i && $(i), !0
}

function kt(e, t) {
    let n = Tt(e),
        r = n ? .parentElement;
    if (!n || !r) return !1;
    let i = document.createElement(`tr`),
        a = r.getAttribute(`style`);
    a && i.setAttribute(`style`, a);
    for (let e of Array.from(r.cells))
        for (let t = 0; t < (e.colSpan || 1); t += 1) i.appendChild(wt(e.tagName.toLowerCase(), e.getAttribute(`style`)));
    return t === `above` ? r.before(i) : r.after(i), $(i.cells[Math.min(n.cellIndex, i.cells.length - 1)]), !0
}

function At(e, t) {
    let n = Tt(e),
        r = n ? .closest(`table`);
    if (!n || !r) return !1;
    let i = n.cellIndex;
    for (let e of Array.from(r.rows)) {
        let n = e.cells[Math.min(i, e.cells.length - 1)];
        if (!n) continue;
        let r = wt(n.tagName.toLowerCase(), n.getAttribute(`style`));
        t === `left` ? n.before(r) : n.after(r)
    }
    let a = r.querySelector(`:scope > colgroup`) ? .children,
        o = a ? .[Math.min(i, (a ? .length ? ? 1) - 1)];
    return o && o[t === `left` ? `before` : `after`](document.createElement(`col`)), $(n.parentElement.children[t === `left` ? i : i + 1] ? ? n), !0
}

function jt(e) {
    let t = Tt(e),
        n = t ? .parentElement,
        r = t ? .closest(`table`);
    if (!t || !n || !r) return !1;
    if (r.rows.length <= 1) return Ot(e);
    let i = t.cellIndex,
        a = n.nextElementSibling ? ? n.previousElementSibling ? ? r.rows[+(n.rowIndex === 0)];
    return n.remove(), $(a.cells[Math.min(i, a.cells.length - 1)] ? ? a), !0
}

function Mt(e) {
    let t = Tt(e),
        n = t ? .closest(`table`);
    if (!t || !n) return !1;
    if (t.parentElement.children.length <= 1) return Ot(e);
    let r = t.cellIndex,
        i = t.nextElementSibling ? ? t.previousElementSibling;
    for (let e of Array.from(n.rows)) e.cells[r] ? .remove();
    return n.querySelector(`:scope > colgroup`) ? .children[r] ? .remove(), $(i), !0
}

function Nt(e, t) {
    let n = Tt(e),
        r = n ? .closest(`table`);
    if (!n || !r) return !1;
    let i = Array.from(r.rows).flatMap(e => Array.from(e.cells)),
        a = i.indexOf(n);
    return t ? a > 0 && $(i[a - 1]) : a < i.length - 1 ? $(i[a + 1]) : (kt(e, `below`), $(n.parentElement.nextElementSibling.cells[0])), !0
}
var Pt = [`10`, `11`, `12`, `13`, `14`, `16`, `18`, `20`, `24`, `28`];

function Ft(e, t) {
    return t === `font-size` ? `12px` : (e.ownerDocument.defaultView ? .getComputedStyle(e).fontFamily ? ? ``).trim() || `'Segoe UI', Roboto, Helvetica, Arial, sans-serif`
}
var It = [{
        label: `Default`,
        value: null
    }, {
        label: `Serif`,
        value: `'DejaVu Serif', Georgia, 'Times New Roman', serif`
    }, {
        label: `Monospace`,
        value: `'DejaVu Sans Mono', 'Courier New', monospace`
    }],
    Lt = [{
        label: `Normal text`,
        tag: `p`
    }, {
        label: `Heading 1`,
        tag: `h1`
    }, {
        label: `Heading 2`,
        tag: `h2`
    }, {
        label: `Heading 3`,
        tag: `h3`
    }],
    Rt = `ltr-ke11934-marker`,
    zt = `7`,
    Bt = `data-ltr-keep`,
    Vt = (e, t, n) => document.execCommand(e, t, n);

function Ht(e) {
    let t = e.ownerDocument.getSelection();
    if (!t || t.rangeCount === 0 || t.isCollapsed) return !1;
    let n = t.getRangeAt(0);
    return e.contains(n.startContainer) && e.contains(n.endContainer)
}
var Ut = {
        "font-size": `size`,
        "font-family": `face`
    },
    Wt = {
        "font-size": zt,
        "font-family": Rt
    },
    Gt = e => `font[${Ut[e]}="${Wt[e]}"]:not([${Bt}])`;

function Kt(e, t) {
    e.style.removeProperty(t), e.getAttribute(`style`) || e.removeAttribute(`style`), e.tagName === `FONT` && e.removeAttribute(Ut[t])
}

function qt(e, t, n) {
    let r = t.parentElement;
    for (; r && r !== e;) {
        if (r.style.getPropertyValue(n) || r.tagName === `FONT` && r.hasAttribute(Ut[n]) || n === `font-size` && /^H[1-3]$/.test(r.tagName)) return !0;
        r = r.parentElement
    }
    return !1
}

function Jt(e) {
    let t = e.parentNode;
    if (t) {
        for (; e.firstChild;) t.insertBefore(e.firstChild, e);
        t.removeChild(e)
    }
}

function Yt(e, t, n) {
    let r = Array.from(e.querySelectorAll(Gt(t)));
    for (let i of r) {
        i.querySelectorAll(`[style], font`).forEach(e => {
            Kt(e, t), e.tagName === `FONT` && e.attributes.length === 0 && Jt(e)
        }), i.removeAttribute(Ut[t]);
        let r = n ? ? (qt(e, i, t) ? Ft(e, t) : null);
        if (r !== null && i.style.setProperty(t, r), i.attributes.length === 0) Jt(i);
        else if (Array.from(i.attributes).every(e => e.name === `style`)) {
            let t = e.ownerDocument.createElement(`span`);
            for (t.setAttribute(`style`, i.getAttribute(`style`) ? ? ``); i.firstChild;) t.appendChild(i.firstChild);
            i.replaceWith(t)
        }
    }
    return r.length
}

function Xt(e, t, n, r = Vt) {
    if (!Ht(e)) return !1;
    let i = e.ownerDocument;
    for (let n of e.querySelectorAll(Gt(t))) n.setAttribute(Bt, ``);
    let a = !1;
    try {
        a = i.queryCommandState ? .(`styleWithCSS`) ? ? !1
    } catch {
        a = !1
    }
    try {
        try {
            r(`styleWithCSS`, !1, `false`), r(t === `font-size` ? `fontSize` : `fontName`, !1, Wt[t])
        } catch {}
        let i = e.querySelectorAll(Gt(t)),
            a = i[0] ? .firstChild ? ? null,
            o = i[i.length - 1] ? .lastChild ? ? null;
        return Yt(e, t, n) > 0 ? (Qt(e, a, o), !0) : Zt(e, t, n)
    } finally {
        for (let t of e.querySelectorAll(`[${Bt}]`)) t.removeAttribute(Bt);
        try {
            r(`styleWithCSS`, !1, String(a))
        } catch {}
    }
}

function Zt(e, t, n) {
    let r = e.ownerDocument.getSelection();
    if (!r || r.rangeCount === 0 || r.isCollapsed) return !1;
    let i = r.getRangeAt(0);
    if (!e.contains(i.commonAncestorContainer)) return !1;
    let a = e.ownerDocument.createElement(`font`);
    a.setAttribute(Ut[t], Wt[t]);
    let o = i.extractContents(),
        s = o.firstChild,
        c = o.lastChild;
    a.appendChild(o), i.insertNode(a);
    let l = Yt(e, t, n) > 0;
    return Qt(e, s, c), l
}

function Qt(e, t, n) {
    let r = e.ownerDocument.getSelection();
    if (!r || !t ? .isConnected || !n ? .isConnected || !e.contains(t) || !e.contains(n)) return;
    let i = e.ownerDocument.createRange();
    i.setStartBefore(t), i.setEndAfter(n), r.removeAllRanges(), r.addRange(i)
}

function $t(e) {
    let t = e.ownerDocument.getSelection();
    if (!t || t.rangeCount === 0) return null;
    let n = t.getRangeAt(0);
    return e.contains(n.commonAncestorContainer) ? n.cloneRange() : null
}

function en(e, t) {
    if (!t || !e.contains(t.commonAncestorContainer)) return;
    let n = e.ownerDocument.getSelection();
    n && (n.removeAllRanges(), n.addRange(t))
}

function tn(e, t) {
    let n = e.ownerDocument.getSelection() ? .anchorNode ? ? null;
    if (!n || !e.contains(n)) return null;
    for (; n && n !== e;) {
        if (n.nodeType === 1 && t(n)) return n;
        n = n.parentNode
    }
    return null
}

function nn(e) {
    let t = tn(e, e => /^(P|DIV|H[1-6]|LI|BLOCKQUOTE)$/.test(e.tagName)) ? .tagName.toLowerCase(),
        n = t === `h1` || t === `h2` || t === `h3` ? t : `p`,
        r = tn(e, e => !!e.style ? .fontSize),
        i = tn(e, e => !!e.style ? .fontFamily),
        a = r ? .style.fontSize.match(/^(\d+(?:\.\d+)?)px$/) ? .[1] ? ? null,
        o = i ? It.find(e => e.value && rn(e.value, i.style.fontFamily)) : null,
        s = !!i && !o && rn(Ft(e, `font-family`), i.style.fontFamily);
    return {
        block: n,
        size: a,
        family: o ? o.label : i && !s ? `Custom` : null
    }
}

function rn(e, t) {
    let n = e => e.replace(/["']/g, ``).replace(/\s*,\s*/g, `,`).trim().toLowerCase();
    return n(e) === n(t)
}
var an = [
    [`↺`, `undo`, `Undo`],
    [`↻`, `redo`, `Redo`],
    [``, ``, ``],
    [`B`, `bold`, `Bold`],
    [`I`, `italic`, `Italic`],
    [`U`, `underline`, `Underline`],
    [`S`, `strikeThrough`, `Strikethrough`],
    [``, ``, ``],
    [`⇤`, `justifyLeft`, `Align left`],
    [`↔`, `justifyCenter`, `Align center`],
    [`⇥`, `justifyRight`, `Align right`],
    [`≡`, `justifyFull`, `Justify`],
    [``, ``, ``],
    [`❝`, `formatBlock:blockquote`, `Quote`],
    [`1.`, `insertOrderedList`, `Numbered list`],
    [`•`, `insertUnorderedList`, `Bulleted list`],
    [``, ``, ``]
];

function on({
    editorRef: e,
    execFormat: t,
    onChange: n,
    onAskAi: r,
    onNeedSelection: i,
    onInsertPageBreak: a
}) {
    let [o, c] = (0, Y.useState)(null), [l, u] = (0, Y.useState)({
        block: `p`,
        size: null,
        family: null
    }), [p, m] = (0, Y.useState)(!1), [h, g] = (0, Y.useState)(null), _ = (0, Y.useRef)(null), v = (0, Y.useRef)(null);
    (0, Y.useEffect)(() => {
        let t = () => {
            let t = e.current;
            if (!t) return;
            let n = $t(t);
            m(!!n && !!Et(t)), n && (_.current = n, u(nn(t)))
        };
        return document.addEventListener(`selectionchange`, t), () => document.removeEventListener(`selectionchange`, t)
    }, [e]), (0, Y.useEffect)(() => {
        if (!o) return;
        let e = e => {
                v.current && !v.current.contains(e.target) && c(null)
            },
            t = e => {
                e.key === `Escape` && c(null)
            };
        return document.addEventListener(`mousedown`, e), document.addEventListener(`keydown`, t), () => {
            document.removeEventListener(`mousedown`, e), document.removeEventListener(`keydown`, t)
        }
    }, [o]);
    let y = () => {
            let t = e.current;
            return t ? (t.focus(), en(t, _.current), t) : null
        },
        b = n => {
            if (c(null), !y()) return;
            t(`formatBlock`, n);
            let r = e.current;
            r && u(nn(r))
        },
        x = (e, t) => {
            c(null);
            let r = y();
            if (r) {
                if (!Xt(r, e, t)) {
                    i();
                    return
                }
                n(), u(nn(r))
            }
        },
        S = (e, t) => {
            c(null), g(null);
            let r = y();
            r && (Dt(r, e, t), n(), m(!0))
        },
        C = e => {
            let t = y();
            t && (e(t) && n(), m(!!Et(t)))
        },
        w = e => e.preventDefault(),
        T = t => {
            t.preventDefault();
            let n = e.current,
                r = n ? $t(n) : null;
            r && (_.current = r)
        },
        E = e => c(t => t === e ? null : e),
        D = Lt.find(e => e.tag === l.block) ? .label ? ? `Normal text`;
    return (0, Z.jsxs)(`div`, {
        className: `ltr-toolbar`,
        ref: v,
        children: [(0, Z.jsx)(`button`, {
            type: `button`,
            className: `ltr-tsel ltr-tai`,
            onClick: r,
            children: `✦ AI ▾`
        }), (0, Z.jsx)(`span`, {
            className: `ltr-tdiv`
        }), (0, Z.jsxs)(`span`, {
            className: `ltr-tmenu-wrap`,
            children: [(0, Z.jsxs)(`button`, {
                type: `button`,
                className: `ltr-tsel`,
                "aria-haspopup": `listbox`,
                "aria-expanded": o === `block`,
                title: `Paragraph style`,
                onMouseDown: T,
                onClick: () => E(`block`),
                children: [D, ` ▾`]
            }), o === `block` ? (0, Z.jsx)(`div`, {
                className: `ltr-tmenu`,
                role: `listbox`,
                "aria-label": `Paragraph style`,
                children: Lt.map(e => (0, Z.jsx)(`button`, {
                    type: `button`,
                    role: `option`,
                    "aria-selected": l.block === e.tag,
                    className: `ltr-tmenu-item ltr-tmenu-${e.tag}`,
                    onMouseDown: w,
                    onClick: () => b(e.tag),
                    children: e.label
                }, e.tag))
            }) : null]
        }), (0, Z.jsxs)(`span`, {
            className: `ltr-tmenu-wrap`,
            children: [(0, Z.jsxs)(`button`, {
                type: `button`,
                className: `ltr-tsel`,
                "aria-haspopup": `listbox`,
                "aria-expanded": o === `family`,
                title: `Font`,
                onMouseDown: T,
                onClick: () => E(`family`),
                children: [l.family ? ? `Default`, ` ▾`]
            }), o === `family` ? (0, Z.jsx)(`div`, {
                className: `ltr-tmenu`,
                role: `listbox`,
                "aria-label": `Font`,
                children: It.map(e => (0, Z.jsx)(`button`, {
                    type: `button`,
                    role: `option`,
                    "aria-selected": (l.family ? ? `Default`) === e.label,
                    className: `ltr-tmenu-item`,
                    style: e.value ? {
                        fontFamily: e.value
                    } : void 0,
                    onMouseDown: w,
                    onClick: () => x(`font-family`, e.value),
                    children: e.label
                }, e.label))
            }) : null]
        }), (0, Z.jsxs)(`span`, {
            className: `ltr-tmenu-wrap`,
            children: [(0, Z.jsxs)(`button`, {
                type: `button`,
                className: `ltr-tsel`,
                "aria-haspopup": `listbox`,
                "aria-expanded": o === `size`,
                title: `Font size`,
                onMouseDown: T,
                onClick: () => E(`size`),
                children: [l.size ? ? `12`, ` ▾`]
            }), o === `size` ? (0, Z.jsx)(`div`, {
                className: `ltr-tmenu`,
                role: `listbox`,
                "aria-label": `Font size`,
                children: Pt.map(e => (0, Z.jsxs)(`button`, {
                    type: `button`,
                    role: `option`,
                    "aria-selected": (l.size ? ? `12`) === e,
                    className: `ltr-tmenu-item`,
                    onMouseDown: w,
                    onClick: () => x(`font-size`, e === `12` ? null : `${e}px`),
                    children: [e, e === `12` ? ` (default)` : ``]
                }, e))
            }) : null]
        }), (0, Z.jsx)(`span`, {
            className: `ltr-tdiv`
        }), an.map(([n, r, i], a) => n ? (0, Z.jsx)(`button`, {
            type: `button`,
            className: `ltr-tbtn`,
            title: i,
            "aria-label": i,
            onMouseDown: w,
            onClick: () => {
                let [n, i] = r.split(`:`);
                t(n, i);
                let a = e.current;
                a && u(nn(a))
            },
            children: n
        }, r) : (0, Z.jsx)(`span`, {
            className: `ltr-tdiv`
        }, `div-${a}`)), (0, Z.jsxs)(`span`, {
            className: `ltr-tmenu-wrap`,
            children: [(0, Z.jsx)(`span`, {
                className: `ltr-tip`,
                "data-tip": `Insert · page break, line, table`,
                children: (0, Z.jsxs)(`button`, {
                    type: `button`,
                    className: `ltr-tsel ltr-tinsert`,
                    "aria-haspopup": `menu`,
                    "aria-expanded": o === `insert`,
                    onMouseDown: T,
                    onClick: () => {
                        g(null), E(`insert`)
                    },
                    children: [(0, Z.jsx)(d, {
                        size: 13,
                        strokeWidth: 2.4
                    }), ` Insert `, (0, Z.jsx)(s, {
                        size: 12,
                        strokeWidth: 2.4
                    })]
                })
            }), o === `insert` ? (0, Z.jsxs)(`div`, {
                className: `ltr-tmenu ltr-tinsert-menu`,
                role: `menu`,
                "aria-label": `Insert`,
                children: [(0, Z.jsx)(`div`, {
                    className: `ltr-tinsert-h`,
                    children: `Insert`
                }), (0, Z.jsxs)(`button`, {
                    type: `button`,
                    role: `menuitem`,
                    className: `ltr-tmenu-item ltr-tinsert-mi`,
                    onMouseDown: w,
                    onClick: () => {
                        c(null), y() && a()
                    },
                    children: [(0, Z.jsx)(Pe, {
                        size: 15
                    }), ` `, (0, Z.jsx)(`span`, {
                        children: `Page break`
                    }), ` `, (0, Z.jsx)(`kbd`, {
                        children: `Ctrl+Enter`
                    })]
                }), (0, Z.jsxs)(`button`, {
                    type: `button`,
                    role: `menuitem`,
                    className: `ltr-tmenu-item ltr-tinsert-mi`,
                    onMouseDown: w,
                    onClick: () => {
                        c(null), y() && t(`insertHorizontalRule`)
                    },
                    children: [(0, Z.jsx)(f, {
                        size: 15
                    }), ` `, (0, Z.jsx)(`span`, {
                        children: `Horizontal line`
                    })]
                }), (0, Z.jsxs)(`button`, {
                    type: `button`,
                    role: `menuitem`,
                    "aria-expanded": h != null,
                    className: `ltr-tmenu-item ltr-tinsert-mi`,
                    onMouseDown: w,
                    onClick: () => g(e => e ? null : {
                        r: 0,
                        c: 0
                    }),
                    children: [(0, Z.jsx)(Fe, {
                        size: 15
                    }), ` `, (0, Z.jsx)(`span`, {
                        children: `Table`
                    }), ` `, (0, Z.jsx)(s, {
                        size: 12,
                        strokeWidth: 2.4,
                        style: {
                            marginLeft: `auto`
                        }
                    })]
                }), h ? (0, Z.jsxs)(`div`, {
                    className: `ltr-tgrid`,
                    role: `group`,
                    "aria-label": `Table size`,
                    onMouseLeave: () => g({
                        r: 0,
                        c: 0
                    }),
                    children: [(0, Z.jsx)(`div`, {
                        className: `ltr-tgrid-cells`,
                        style: {
                            gridTemplateColumns: `repeat(10, 1fr)`
                        },
                        children: Array.from({
                            length: 100
                        }, (e, t) => {
                            let n = Math.floor(t / 10) + 1,
                                r = t % 10 + 1;
                            return (0, Z.jsx)(`button`, {
                                type: `button`,
                                "aria-label": `${n} × ${r} table`,
                                className: `ltr-tgrid-cell${n<=h.r&&r<=h.c?` on`:``}`,
                                onMouseDown: w,
                                onMouseEnter: () => g({
                                    r: n,
                                    c: r
                                }),
                                onFocus: () => g({
                                    r: n,
                                    c: r
                                }),
                                onClick: () => S(n, r)
                            }, t)
                        })
                    }), (0, Z.jsx)(`div`, {
                        className: `ltr-tgrid-label`,
                        children: h.r ? `${h.r} × ${h.c}` : `Rows × columns`
                    })]
                }) : null]
            }) : null]
        }), p ? (0, Z.jsx)(`div`, {
            className: `ltr-ttable`,
            role: `toolbar`,
            "aria-label": `Table`,
            children: [
                [`Row above`, e => kt(e, `above`)],
                [`Row below`, e => kt(e, `below`)],
                [`Column left`, e => At(e, `left`)],
                [`Column right`, e => At(e, `right`)],
                [`Delete row`, jt],
                [`Delete column`, Mt],
                [`Delete table`, Ot]
            ].map(([e, t]) => (0, Z.jsx)(`button`, {
                type: `button`,
                className: `ltr-tsel ltr-ttable-btn${e===`Delete table`?` danger`:``}`,
                title: e,
                onMouseDown: w,
                onClick: () => C(t),
                children: e
            }, e))
        }) : null]
    })
}
var sn = 210 * S,
    cn = 297 * S,
    ln = sn / 560,
    un = `Estimate of the PDF: the merged letter laid out on A4 with your letterhead margins. Every page break, "Annexure - A/B", "CTC Break-Up" and the CTC table start a new page. The PDF may differ by about one page.`,
    dn = (e, t, n) => Math.max(t, Math.min(n, e));

function fn(e) {
    let [t, n] = (0, Y.useState)({
        w: 0,
        h: 0
    });
    return (0, Y.useLayoutEffect)(() => {
        let t = e.current;
        if (!t) return;
        let r = () => n({
            w: t.clientWidth,
            h: t.clientHeight
        });
        if (r(), typeof ResizeObserver > `u`) return;
        let i = new ResizeObserver(r);
        return i.observe(t), () => i.disconnect()
    }, [e]), t
}

function pn({
    count: e
}) {
    return (0, Z.jsx)(`span`, {
        className: `ltr-tip wrap ltr-pv-badge-tip`,
        "data-tip": un,
        children: (0, Z.jsxs)(`span`, {
            className: `ltr-pv-badge`,
            role: `status`,
            children: [(0, Z.jsx)(u, {
                size: 12,
                strokeWidth: 2.3
            }), ` ~`, e, ` `, e === 1 ? `page` : `pages`, ` `, (0, Z.jsx)(`em`, {
                children: `(estimate)`
            })]
        })
    })
}

function mn({
    pagination: e,
    geo: t,
    index: n,
    scale: r,
    poweredByFooter: i
}) {
    let a = t.mode === `full` && t.fullUrl ? `url("${t.fullUrl.replace(/"/g,`%22`)}")` : void 0;
    return (0, Z.jsx)(`div`, {
        className: `ltr-pv-sheet`,
        style: {
            width: sn * r,
            height: cn * r
        },
        children: (0, Z.jsxs)(`div`, {
            className: `ltr-page ltr-pv-paper`,
            "data-letterhead": t.mode,
            style: {
                transform: `scale(${r})`,
                backgroundImage: a
            },
            children: [t.mode === `strips` ? (0, Z.jsxs)(Z.Fragment, {
                children: [t.headerUrl ? (0, Z.jsx)(`img`, {
                    className: `ltr-pv-strip top`,
                    src: t.headerUrl,
                    alt: ``
                }) : null, t.footerUrl ? (0, Z.jsx)(`img`, {
                    className: `ltr-pv-strip bot`,
                    src: t.footerUrl,
                    alt: ``
                }) : null]
            }) : null, t.mode === `classic` ? (0, Z.jsxs)(Z.Fragment, {
                children: [(0, Z.jsx)(`div`, {
                    className: `ltr-pv-classic top`,
                    style: {
                        transform: `scale(${ln})`
                    },
                    children: (0, Z.jsxs)(`div`, {
                        className: `ltr-lh-classic-top`,
                        children: [(0, Z.jsx)(`div`, {
                            className: `b1`
                        }), (0, Z.jsx)(`div`, {
                            className: `c1`
                        }), (0, Z.jsx)(`div`, {
                            className: `c2`
                        })]
                    })
                }), (0, Z.jsx)(`div`, {
                    className: `ltr-pv-classic bot`,
                    style: {
                        transform: `scale(${ln})`
                    },
                    children: (0, Z.jsxs)(`div`, {
                        className: `ltr-lh-classic-bot`,
                        children: [(0, Z.jsx)(`div`, {
                            className: `b1`,
                            children: i ? (0, Z.jsx)(`span`, {
                                className: `ltr-lh-powered`,
                                children: `Powered by Kredily`
                            }) : null
                        }), (0, Z.jsx)(`div`, {
                            className: `c1`
                        }), (0, Z.jsx)(`div`, {
                            className: `c2`
                        })]
                    })
                })]
            }) : null, (0, Z.jsx)(`div`, {
                className: `ltr-pv-body`,
                style: {
                    top: `${t.topMm}mm`,
                    bottom: `${t.bottomMm}mm`
                },
                children: (0, Z.jsx)(`div`, {
                    className: `lp-body ltr-pv-flow`,
                    style: {
                        transform: y(n, e.pageHeightPx)
                    },
                    dangerouslySetInnerHTML: {
                        __html: e.flowHtml
                    }
                })
            }), (0, Z.jsxs)(`span`, {
                className: `ltr-pv-pn`,
                style: {
                    bottom: `${Math.max(t.bottomMm-8,4)}mm`
                },
                children: [`Page `, n + 1, ` of `, e.count]
            })]
        })
    })
}

function hn({
    count: e,
    index: t,
    onPage: n
}) {
    return (0, Z.jsxs)(`fieldset`, {
        className: `ltr-pv-step`,
        "aria-label": `Pages`,
        children: [(0, Z.jsx)(`button`, {
            type: `button`,
            className: `ltr-pv-ib`,
            "aria-label": `Previous page`,
            disabled: t === 0,
            onClick: () => n(t - 1),
            children: (0, Z.jsx)(c, {
                size: 15
            })
        }), ue(t + 1, e).map((e, r) => e === `…` ? (0, Z.jsx)(`span`, {
            className: `ltr-pv-el`,
            children: `…`
        }, `gap-${r}`) : (0, Z.jsx)(`button`, {
            type: `button`,
            className: `ltr-pv-num${e===t+1?` on`:``}`,
            "aria-label": `Page ${e}`,
            "aria-current": e === t + 1 ? `page` : void 0,
            onClick: () => n(e - 1),
            children: e
        }, e)), (0, Z.jsx)(`button`, {
            type: `button`,
            className: `ltr-pv-ib`,
            "aria-label": `Next page`,
            disabled: t === e - 1,
            onClick: () => n(t + 1),
            children: (0, Z.jsx)(l, {
                size: 15
            })
        })]
    })
}

function gn({
    pagination: e,
    geo: t,
    page: n,
    onPage: r,
    size: i,
    poweredByFooter: a
}) {
    let o = (0, Y.useRef)(null),
        {
            w: s,
            h: u
        } = fn(o),
        d = e.count,
        f = dn(n, 0, d - 1),
        p = e => r(dn(e, 0, d - 1)),
        m = dn(Math.min((s - 130) / sn, (u - 120) / cn), .2, 1.2);
    return (0, Y.useEffect)(() => {
        i === `full` && o.current ? .focus()
    }, [i]), (0, Z.jsxs)(`section`, {
        className: `ltr-pv ltr-pv-${i}`,
        ref: o,
        tabIndex: 0,
        "aria-label": `Letter preview`,
        onKeyDown: e => {
            e.key === `ArrowRight` && (e.preventDefault(), p(f + 1)), e.key === `ArrowLeft` && (e.preventDefault(), p(f - 1))
        },
        children: [(0, Z.jsx)(`div`, {
            className: `ltr-pv-badge-row`,
            children: (0, Z.jsx)(pn, {
                count: d
            })
        }), (0, Z.jsxs)(`div`, {
            className: `ltr-pv-stage`,
            children: [(0, Z.jsx)(`button`, {
                type: `button`,
                className: `ltr-pv-arrow`,
                "aria-label": `Previous page`,
                disabled: f === 0,
                onClick: () => p(f - 1),
                children: (0, Z.jsx)(c, {
                    size: 20
                })
            }), (0, Z.jsx)(`div`, {
                className: `ltr-pv-slide`,
                children: (0, Z.jsx)(mn, {
                    pagination: e,
                    geo: t,
                    index: f,
                    scale: m,
                    poweredByFooter: a
                })
            }, f), (0, Z.jsx)(`button`, {
                type: `button`,
                className: `ltr-pv-arrow`,
                "aria-label": `Next page`,
                disabled: f === d - 1,
                onClick: () => p(f + 1),
                children: (0, Z.jsx)(l, {
                    size: 20
                })
            })]
        }), (0, Z.jsx)(hn, {
            count: d,
            index: f,
            onPage: p
        })]
    })
}
var _n = [`All`, `Employee`, `Salary`, `Dates`, `Address`, `Company`],
    vn = {
        employee: `Employee`,
        salary: `Salary`,
        dates: `Dates`,
        address: `Address`,
        company: `Company`,
        manual: `Employee`
    };

function yn({
    go: e
}) {
    let t = X(),
        {
            toast: n
        } = a(),
        r = (0, Y.useRef)(null),
        i = (0, Y.useRef)(!1),
        [o, s] = (0, Y.useState)(``),
        [c, l] = (0, Y.useState)(!1),
        [u, d] = (0, Y.useState)(!1),
        [f, p] = (0, Y.useState)(0),
        [m, h] = (0, Y.useState)(null),
        [g, _] = (0, Y.useState)([]),
        v = t.emps[t.pv] ? ? t.emps[0] ? ? null,
        y = pe(v ? .id ? ? null, t.templateUu),
        b = (0, Y.useMemo)(() => y.data ? .tags ? ? [], [y.data]),
        {
            data: S
        } = ve(),
        {
            data: C
        } = Te(),
        w = C ? .types.find(e => e.id === t.typeId) ? .templates,
        T = e => {
            let t = new Set(e.map(e => e.name.trim().toLowerCase())),
                n = e.length + 1;
            for (; t.has(`template ${n}`);) n += 1;
            return `Template ${n}`
        },
        E = Ce(),
        [D, O] = (0, Y.useState)(null),
        k = D && D.templateUu === t.templateUu ? D.data : null,
        A = ze(t.emps, t.pv).map(e => e.id).join(`,`);
    (0, Y.useEffect)(() => {
        !t.templateUu || !A || E.mutate({
            template_uu: t.templateUu,
            employee_ids: A.split(`,`).map(Number)
        }, {
            onSuccess: (e, t) => O({
                templateUu: t.template_uu,
                data: e
            })
        })
    }, [t.templateUu, A]);
    let j = (0, Y.useMemo)(() => {
            let e = x(b),
                t = k ? .previews.find(e => e.employee_id === v ? .id);
            if (t)
                for (let [n, r] of Object.entries(t.resolved_fields)) e[n.toLowerCase()] = r;
            return e
        }, [b, k, v]),
        M = k ? .previews.find(e => e.employee_id === v ? .id) ? .salary_html ? ? null,
        N = C ? .types.find(e => e.id === t.typeId) ? .name,
        P = Ae(N, t.body) ? k ? .previews.find(e => e.employee_id === v ? .id) ? .salary_error ? ? null : null,
        F = k ? .signatory_name ? ? null,
        I = k ? .signatory_designation ? ? null,
        L = k ? .signatory_image_url ? ? null,
        R = (0, Y.useMemo)(() => {
            if (t.emps.length <= 1) return t.manual;
            let e = new Set(b.filter(e => !e.system_generated && e.category === `salary` && j[e.label.toLowerCase()]).map(e => e.label.toLowerCase()));
            return Object.fromEntries(Object.entries(t.manual).filter(([t]) => !e.has(t)))
        }, [t.manual, t.emps.length, b, j]),
        z = (0, Y.useMemo)(() => ae(t.body, j, R, b, {
            signatoryName: F,
            signatoryDesig: I,
            signatoryImageUrl: L,
            salaryHtml: M
        }), [t.body, j, R, b, F, I, L, M]),
        re = (0, Y.useMemo)(() => te(t.body, j, R, b, {
            signatoryName: F,
            signatoryDesig: I,
            signatoryImageUrl: L,
            salaryHtml: M
        }), [t.body, j, R, b, F, I, L, M]),
        ie = et(S),
        {
            pagination: B,
            measure: oe
        } = rt(re, ie, M),
        ce = Math.min(f, B.count - 1),
        {
            manualNeeded: V
        } = (0, Y.useMemo)(() => le(z.fillable, b), [z.fillable, b]),
        {
            unknown: H
        } = (0, Y.useMemo)(() => le(z.missing, b), [z.missing, b]),
        ue = V.filter(e => !R[e]),
        de = !ue.length,
        fe = t.kai.glowNonce,
        U = (0, Y.useRef)(``);
    (0, Y.useEffect)(() => {
        let e = r.current;
        if (!e) return;
        let n = ne(t.body);
        e.innerHTML !== n && (e.innerHTML = n), U.current = ke(e.innerHTML)
    }, [t.templateUu, fe, t.undoBody]);
    let me = ge(),
        he = Me(),
        _e = ee(),
        G = xe(m ? .batchKey ? ? null, {
            refetchInterval: 1200
        }),
        ye = G.data ? .done ? ? 0,
        be = m != null && G.data != null && G.data.done >= G.data.total,
        Se = e => ke(e.innerHTML),
        K = () => {
            let e = r.current;
            if (!e) return;
            let n = Se(e);
            !X.getState().dirty && n === U.current || t.editBody(n)
        },
        we = Qe(r, K),
        Ee = e => {
            let t = r.current;
            if (!t) return;
            t.focus();
            let n = !1;
            try {
                n = document.execCommand(`insertText`, !1, `{{ ${e} }}`)
            } catch {
                n = !1
            }
            n || (t.innerHTML = `${t.innerHTML} ${J(`{{ ${e} }}`)}`), K()
        },
        De = (e, t) => {
            let n = window.getSelection() ? .anchorNode ? ? null;
            for (; n && n !== e;) {
                if (n.nodeType === 1 && n.tagName === t) return !0;
                n = n.parentNode
            }
            return !1
        },
        Oe = (e, t) => {
            let n = r.current;
            if (!n) return;
            n.focus();
            let i = e === `formatBlock` && t === `blockquote` && De(n, `BLOCKQUOTE`) ? `p` : t;
            try {
                document.execCommand(e, !1, i)
            } catch {}
            K()
        },
        je = e => {
            let t = `{{ ${e} }}`;
            try {
                navigator.clipboard ? .writeText(t)
            } catch {}
            n({
                variant: `success`,
                title: `Copied ${t}`
            })
        },
        Ne = () => {
            if (!t.templateUu || _e.isPending || i.current) return;
            if (t.emps.length > 200) {
                n({
                    variant: `warning`,
                    title: `Too many employees`,
                    description: `One generate run takes up to 200 employees; ${t.emps.length} are selected.`
                });
                return
            }
            i.current = !0, _([]);
            let e = t.emps.map(e => ({
                id: e.id,
                name: `${e.first_name} ${e.last_name}`.trim()
            }));
            _e.mutate({
                template_uu: t.templateUu,
                employee_ids: t.emps.map(e => e.id),
                fills: R,
                content: t.dirty ? t.body : ne(t.body),
                request_uu: t.sourceRequestUu ? ? void 0
            }, {
                onSuccess: t => {
                    let r = t.rejected.length;
                    if (_(t.rejected), r && n({
                            variant: `warning`,
                            title: `${r} employee(s) skipped`,
                            description: t.rejected.map(e => `${e.employee_id}: ${e.message}`).join(` · `)
                        }), !t.batch_key || t.queued === 0) {
                        r || n({
                            variant: `info`,
                            title: `Nothing queued`,
                            description: `This request was already generated or deduplicated.`
                        });
                        return
                    }
                    h({
                        batchKey: t.batch_key,
                        rows: e.filter(e => t.accepted.some(t => t.employee_id === e.id))
                    })
                },
                onError: q(n, `Generate failed`),
                onSettled: () => {
                    i.current = !1
                }
            })
        },
        Pe = b.filter(e => {
            let n = vn[e.category] ? ? `Employee`;
            if (t.fieldCat !== `All` && n !== t.fieldCat) return !1;
            let r = o.toLowerCase();
            return !r || e.label.includes(r) || e.description.toLowerCase().includes(r)
        });
    return (0, Z.jsxs)(Z.Fragment, {
        children: [(0, Z.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 10,
                flexWrap: `wrap`
            },
            children: [(0, Z.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: () => t.backToForm(),
                children: `← Back`
            }), (0, Z.jsxs)(`div`, {
                style: {
                    fontSize: 15,
                    fontWeight: 800
                },
                children: [`Letter`, ` `, (0, Z.jsxs)(`span`, {
                    style: {
                        color: `var(--ink-subtle)`,
                        fontWeight: 600
                    },
                    children: [`· `, t.emps.length, ` employee`, t.emps.length > 1 ? `s` : ``]
                })]
            }), (0, Z.jsxs)(`span`, {
                style: {
                    marginLeft: `auto`,
                    display: `flex`,
                    gap: 8,
                    flexWrap: `wrap`
                },
                children: [(0, Z.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    title: `Full preview`,
                    onClick: () => d(!0),
                    children: `👁 Full preview`
                }), (0, Z.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    onClick: () => l(!0),
                    children: `Save ▾`
                }), (0, Z.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp bsm`,
                    id: `ltr-gen-btn`,
                    disabled: _e.isPending,
                    style: de && !_e.isPending ? void 0 : {
                        opacity: .5,
                        pointerEvents: `none`
                    },
                    onClick: Ne,
                    children: `Generate`
                })]
            })]
        }), g.length ? (0, Z.jsxs)(`div`, {
            id: `ltr-gen-rejected`,
            role: `alert`,
            style: {
                display: `flex`,
                gap: 10,
                alignItems: `flex-start`,
                padding: `10px 12px`,
                borderRadius: 12,
                border: `1px solid var(--danger)`,
                background: `var(--danger-50, rgba(220,38,38,.06))`
            },
            children: [(0, Z.jsx)(`span`, {
                "aria-hidden": !0,
                style: {
                    lineHeight: 1.2
                },
                children: `⚠`
            }), (0, Z.jsxs)(`div`, {
                style: {
                    flex: 1,
                    minWidth: 0
                },
                children: [(0, Z.jsx)(`div`, {
                    style: {
                        fontSize: 13,
                        fontWeight: 700
                    },
                    children: g.length === t.emps.length ? `No letters were generated` : `${g.length} of ${t.emps.length} employees were skipped`
                }), (0, Z.jsx)(`ul`, {
                    style: {
                        margin: `4px 0 0`,
                        paddingLeft: 16,
                        fontSize: 12.5,
                        color: `var(--ink-subtle)`
                    },
                    children: g.map(e => {
                        let n = t.emps.find(t => t.id === Number(e.employee_id));
                        return (0, Z.jsxs)(`li`, {
                            children: [n ? `${n.first_name} ${n.last_name}`.trim() : `Employee ${e.employee_id}`, ` — `, e.message]
                        }, String(e.employee_id))
                    })
                })]
            }), (0, Z.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: () => _([]),
                "aria-label": `Dismiss`,
                children: `✕`
            })]
        }) : null, (0, Z.jsxs)(`button`, {
            type: `button`,
            className: `ltr-aibanner`,
            onClick: () => t.set({
                askAiOpen: !0
            }),
            children: [(0, Z.jsx)(`span`, {
                className: `ltr-aibanner-spark`,
                children: `✦`
            }), ` `, (0, Z.jsx)(`b`, {
                children: `Ask Kai`
            }), ` to draft, rewrite or enhance this letter`, ` `, (0, Z.jsx)(`span`, {
                className: `ltr-aibanner-cta`,
                children: `Open assistant →`
            })]
        }), (0, Z.jsxs)(`div`, {
            className: `ltr-cockpit`,
            children: [(0, Z.jsxs)(`div`, {
                className: `ltr-card`,
                children: [(0, Z.jsxs)(`div`, {
                    className: `ltr-card-title`,
                    children: [`Template Editor`, ` `, (0, Z.jsx)(`span`, {
                        style: {
                            marginLeft: `auto`,
                            fontWeight: 600,
                            textTransform: `none`,
                            letterSpacing: 0
                        },
                        id: `ltr-lint`,
                        children: H.length ? (0, Z.jsxs)(`span`, {
                            className: `chip ca`,
                            children: [`⚠ `, H.length, ` unknown tag`, H.length > 1 ? `s` : ``, `: `, H.join(`, `)]
                        }) : (0, Z.jsx)(`span`, {
                            className: `chip cp`,
                            children: `all tags valid`
                        })
                    })]
                }), (0, Z.jsx)(on, {
                    editorRef: r,
                    execFormat: Oe,
                    onChange: K,
                    onAskAi: () => t.set({
                        askAiOpen: !0
                    }),
                    onNeedSelection: () => n({
                        variant: `info`,
                        title: `Select text first`,
                        description: `Highlight the text you want to change, then pick a font or size.`
                    }),
                    onInsertPageBreak: we.insert
                }), (0, Z.jsx)(gt, {
                    editorRef: r,
                    pb: we,
                    pagination: B,
                    geo: ie,
                    onPage: p,
                    children: (0, Z.jsx)(`div`, {
                        className: `ltr-editor`,
                        id: `ltr-editor`,
                        ref: r,
                        contentEditable: !0,
                        spellCheck: !1,
                        suppressContentEditableWarning: !0,
                        ...we.handlers,
                        onKeyDown: e => {
                            if (e.key === `Tab` && r.current && Nt(r.current, e.shiftKey)) {
                                e.preventDefault(), K();
                                return
                            }
                            we.handlers.onKeyDown(e)
                        },
                        onInput: K,
                        onPaste: e => {
                            e.preventDefault();
                            let t = e.clipboardData.getData(`text/html`),
                                n = t ? ke(t) : J(e.clipboardData.getData(`text/plain`)).replace(/\n/g, `<br>`);
                            try {
                                document.execCommand(`insertHTML`, !1, n)
                            } catch {}
                            K()
                        }
                    })
                }), (0, Z.jsxs)(`div`, {
                    className: `ltr-card-title`,
                    style: {
                        marginTop: 12
                    },
                    children: [`Merge Tags Reference`, ` `, (0, Z.jsxs)(`span`, {
                        style: {
                            fontWeight: 600,
                            textTransform: `none`,
                            letterSpacing: 0,
                            color: `var(--ink-muted)`
                        },
                        children: [`click to insert · live sample from `, v ? `${v.first_name} ${v.last_name}` : `employee`]
                    })]
                }), (0, Z.jsx)(`div`, {
                    className: `ltr-mtbar`,
                    children: (0, Z.jsx)(`input`, {
                        className: `form-input ltr-mtsearch`,
                        placeholder: `Search tag…`,
                        style: {
                            height: 32
                        },
                        value: o,
                        onChange: e => s(e.target.value)
                    })
                }), (0, Z.jsx)(`div`, {
                    className: `ltr-mtcats`,
                    id: `ltr-mtcats`,
                    children: _n.map(e => (0, Z.jsx)(`button`, {
                        type: `button`,
                        className: `ltr-mtcat ${t.fieldCat===e?`active`:``}`,
                        onClick: () => t.set({
                            fieldCat: e
                        }),
                        children: e
                    }, e))
                }), (0, Z.jsx)(`div`, {
                    className: `ltr-fieldbar`,
                    id: `ltr-fieldbar`,
                    children: Pe.length ? Pe.map(e => {
                        let t = e.system_generated ? (e.sample_value ? ? `salary table`).split(`
`)[0] : `you fill at generate`;
                        return (0, Z.jsxs)(`div`, {
                            className: `ltr-mtrow`,
                            title: `Click to insert into the template`,
                            onClick: () => Ee(e.label),
                            children: [(0, Z.jsxs)(`div`, {
                                className: `ltr-mtrow-main`,
                                children: [(0, Z.jsxs)(`span`, {
                                    className: `ltr-mttag`,
                                    children: [`{{ `, e.label, ` }}`]
                                }), e.system_generated ? null : (0, Z.jsx)(`span`, {
                                    className: `ltr-mtfill`,
                                    children: `✍ fill`
                                }), (0, Z.jsxs)(`div`, {
                                    className: `ltr-mtdesc`,
                                    children: [e.description, ` · `, String(t).slice(0, 28)]
                                })]
                            }), (0, Z.jsx)(`button`, {
                                type: `button`,
                                className: `ltr-mtcopy`,
                                title: `Copy tag`,
                                onClick: t => {
                                    t.stopPropagation(), je(e.label)
                                },
                                children: `⧉`
                            })]
                        }, e.label)
                    }) : (0, Z.jsx)(`div`, {
                        style: {
                            fontSize: 12,
                            color: `var(--ink-muted)`,
                            padding: `8px 2px`
                        },
                        children: `No tags match.`
                    })
                })]
            }), (0, Z.jsxs)(`div`, {
                children: [(0, Z.jsxs)(`div`, {
                    className: `ltr-card`,
                    children: [(0, Z.jsxs)(`div`, {
                        className: `ltr-card-title`,
                        children: [`Live Preview `, (0, Z.jsx)(`span`, {
                            className: `chip cp`,
                            style: {
                                marginLeft: `auto`
                            },
                            children: `A4 · renders as you type`
                        })]
                    }), (0, Z.jsx)(`div`, {
                        className: `ltr-emptabs`,
                        id: `ltr-emptabs`,
                        children: t.emps.length > 1 ? t.emps.map((e, n) => (0, Z.jsx)(`button`, {
                            type: `button`,
                            className: `ltr-emptab ${n===t.pv?`active`:``}`,
                            onClick: () => t.set({
                                pv: n
                            }),
                            children: e.first_name
                        }, e.id)) : null
                    }), (0, Z.jsx)(`div`, {
                        className: `ltr-pagewrap${P?``:` ltr-pv-wrap`}`,
                        id: `ltr-pagewrap`,
                        children: P ? (0, Z.jsx)(bn, {
                            message: P
                        }) : (0, Z.jsx)(gn, {
                            pagination: B,
                            geo: ie,
                            page: ce,
                            onPage: p,
                            size: `live`,
                            poweredByFooter: S ? .powered_by_footer
                        })
                    })]
                }), (0, Z.jsx)(`div`, {
                    className: `ltr-card`,
                    style: {
                        marginTop: 12
                    },
                    id: `ltr-fillcard`,
                    children: V.length || z.autoFilled.length ? (0, Z.jsxs)(Z.Fragment, {
                        children: [(0, Z.jsxs)(`div`, {
                            className: `ltr-card-title`,
                            children: [`Fill Before Generate`, ue.length ? (0, Z.jsxs)(`span`, {
                                className: `chip cl`,
                                style: {
                                    marginLeft: `auto`
                                },
                                children: [ue.length, ` pending`]
                            }) : (0, Z.jsx)(`span`, {
                                className: `chip cp`,
                                style: {
                                    marginLeft: `auto`
                                },
                                children: `all set`
                            })]
                        }), (0, Z.jsxs)(`div`, {
                            className: `ltr-check`,
                            children: [V.map(e => (0, Z.jsxs)(`div`, {
                                className: `ck`,
                                children: [(0, Z.jsx)(`span`, {
                                    style: {
                                        minWidth: 150,
                                        fontWeight: 700
                                    },
                                    children: e
                                }), (0, Z.jsx)(`input`, {
                                    placeholder: `Enter ${e}`,
                                    value: t.manual[e] ? ? ``,
                                    onChange: n => t.setManual(e, n.target.value)
                                })]
                            }, e)), z.autoFilled.filter(e => !V.includes(e)).map(e => (0, Z.jsxs)(`div`, {
                                className: `ck`,
                                children: [(0, Z.jsx)(`span`, {
                                    style: {
                                        minWidth: 150,
                                        fontWeight: 700
                                    },
                                    children: e
                                }), t.emps.length > 1 ? (0, Z.jsx)(`span`, {
                                    className: `chip cp`,
                                    title: `Each letter uses its own employee's salary structure`,
                                    children: `filled per employee from salary structure`
                                }) : (0, Z.jsxs)(Z.Fragment, {
                                    children: [(0, Z.jsx)(`input`, {
                                        "aria-label": e,
                                        placeholder: `Enter ${e}`,
                                        value: t.manual[e] ? ? j[e] ? ? ``,
                                        onChange: n => {
                                            if (n.target.value === ``) {
                                                let {
                                                    [e]: n, ...r
                                                } = t.manual;
                                                t.set({
                                                    manual: r
                                                })
                                            } else t.setManual(e, n.target.value)
                                        }
                                    }), (0, Z.jsx)(`span`, {
                                        className: `chip cp`,
                                        title: `Filled from the salary structure; edit to override`,
                                        children: `from salary structure`
                                    })]
                                })]
                            }, e))]
                        })]
                    }) : (0, Z.jsxs)(Z.Fragment, {
                        children: [(0, Z.jsxs)(`div`, {
                            className: `ltr-card-title`,
                            children: [`Fill Before Generate `, (0, Z.jsx)(`span`, {
                                className: `chip cp`,
                                style: {
                                    marginLeft: `auto`
                                },
                                children: `all set`
                            })]
                        }), (0, Z.jsxs)(`div`, {
                            style: {
                                fontSize: 12,
                                color: `var(--ink-muted)`
                            },
                            children: [`Every merge field is filled for `, t.emps.length > 1 ? `all selected employees` : `this employee`, `. You can generate now.`]
                        })]
                    })
                })]
            })]
        }), oe, (0, Z.jsx)(ft, {}), (0, Z.jsxs)(W, {
            open: c,
            onClose: () => l(!1),
            children: [(0, Z.jsx)(`div`, {
                style: {
                    fontSize: 15,
                    fontWeight: 800,
                    marginBottom: 4
                },
                children: `Save template changes`
            }), (0, Z.jsx)(`div`, {
                style: {
                    fontSize: 12,
                    color: `var(--ink-muted)`,
                    marginBottom: 14
                },
                children: `Update the existing template for every future letter, or keep it and save your edits as a new template.`
            }), (0, Z.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    flexDirection: `column`,
                    gap: 9
                },
                children: [(0, Z.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp`,
                    disabled: me.isPending || !t.dirty,
                    title: t.dirty ? void 0 : `No changes to save`,
                    onClick: () => {
                        if (!t.templateUu || !t.dirty) return;
                        let e = t.body;
                        me.mutate({
                            template_uu: t.templateUu,
                            body: e
                        }, {
                            onSuccess: () => {
                                X.getState().body === e && (X.getState().set({
                                    dirty: !1
                                }), U.current = e), l(!1), n({
                                    variant: `success`,
                                    title: `Template updated`
                                })
                            },
                            onError: q(n, `Update failed`)
                        })
                    },
                    children: `Update template`
                }), (0, Z.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs`,
                    disabled: he.isPending || !w,
                    onClick: () => {
                        if (t.typeId == null || !w) return;
                        let e = t.body;
                        he.mutate({
                            letter_type_id: t.typeId,
                            name: T(w),
                            body: t.dirty ? e : ne(e)
                        }, {
                            onSuccess: r => {
                                X.getState().body === e ? (t.set({
                                    templateUu: r.template_uu,
                                    dirty: !1
                                }), U.current = e) : t.set({
                                    templateUu: r.template_uu
                                }), l(!1), n({
                                    variant: `success`,
                                    title: `Saved as new template`
                                })
                            },
                            onError: q(n, `Save failed`)
                        })
                    },
                    children: `Save as New Template`
                })]
            })]
        }), (0, Z.jsxs)(W, {
            open: u,
            onClose: () => d(!1),
            wide: !0,
            children: [(0, Z.jsx)(se, {
                title: `Letter Preview`,
                onClose: () => d(!1)
            }), P ? (0, Z.jsx)(bn, {
                message: P
            }) : (0, Z.jsx)(gn, {
                pagination: B,
                geo: ie,
                page: ce,
                onPage: p,
                size: `full`,
                poweredByFooter: S ? .powered_by_footer
            }), (0, Z.jsxs)(`div`, {
                className: `modal-footer`,
                style: {
                    marginTop: 10
                },
                children: [(0, Z.jsx)(`span`, {
                    style: {
                        fontSize: 11,
                        color: `var(--ink-muted)`,
                        marginRight: `auto`
                    },
                    children: `🔒 released as password-protected PDF (first 4 of name + DOB)`
                }), (0, Z.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp`,
                    onClick: () => d(!1),
                    children: `Done`
                })]
            })]
        }), (0, Z.jsxs)(W, {
            open: m != null,
            onClose: () => h(null),
            children: [(0, Z.jsxs)(`div`, {
                style: {
                    fontSize: 15,
                    fontWeight: 800,
                    marginBottom: 10
                },
                children: [`Generating `, m ? .rows.length ? ? 0, ` letter`, (m ? .rows.length ? ? 0) > 1 ? `s` : ``]
            }), (0, Z.jsx)(`div`, {
                style: {
                    display: `flex`,
                    flexDirection: `column`,
                    gap: 7,
                    maxHeight: 300,
                    overflowY: `auto`
                },
                id: `ltr-bulk`,
                children: m ? .rows.map((e, t) => {
                    let n = G.data ? .letters.find(t => t.employee_id === e.id) ? .status === `done` || t < ye;
                    return (0, Z.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            gap: 9,
                            fontSize: 12.5
                        },
                        children: [(0, Z.jsx)(`span`, {
                            className: `chip ${n?`cp`:`cl`}`,
                            style: {
                                minWidth: 74,
                                textAlign: `center`
                            },
                            children: n ? `✓ generated` : `queued`
                        }), (0, Z.jsx)(`b`, {
                            children: e.name
                        })]
                    }, e.id)
                })
            }), (0, Z.jsx)(`div`, {
                className: `modal-footer`,
                style: {
                    marginTop: 12
                },
                children: (0, Z.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp`,
                    id: `ltr-bulk-done`,
                    style: be ? void 0 : {
                        opacity: .5,
                        pointerEvents: `none`
                    },
                    onClick: () => {
                        h(null), t.backToForm(), e(`req`)
                    },
                    children: `Go to Letter Requests →`
                })
            })]
        })]
    })
}

function bn({
    message: e
}) {
    return (0, Z.jsxs)(`div`, {
        id: `ltr-salary-not-found`,
        role: `alert`,
        style: {
            padding: `14px 16px`,
            borderRadius: 12,
            fontSize: 13,
            fontWeight: 700,
            border: `1px solid var(--danger)`,
            background: `var(--danger-50, rgba(220,38,38,.06))`
        },
        children: [`⚠ `, e, `.`, (0, Z.jsx)(`div`, {
            style: {
                fontSize: 12,
                fontWeight: 400,
                marginTop: 4,
                color: `var(--ink-muted)`
            },
            children: `Check this employee's salary structure before generating the letter.`
        })]
    })
}

function xn({
    action: e,
    sessionId: t,
    onDone: n
}) {
    let {
        toast: r
    } = a(), i = P(), [o, s] = (0, Y.useState)(``), c = () => {
        i.isPending || i.mutate({
            session_id: t,
            action_id: e.action_id,
            ...e.requires_typed_count ? {
                typed_count: Number(o)
            } : {}
        }, {
            onSuccess: () => {
                X.getState().kaiPush({
                    ai: !0,
                    html: `✅ <b>Done</b> — ${J(e.tool.replace(/_/g,` `))} executed and logged to the letter timeline.`
                }), r({
                    variant: `success`,
                    title: `Kai action executed`
                }), n()
            },
            onError: e => {
                X.getState().kaiPush({
                    ai: !0,
                    html: `⚠ ${J(String(e.message))}`
                }), r({
                    variant: `error`,
                    title: `Kai action failed`,
                    description: String(e.message)
                })
            }
        })
    }, l = e.affected.preview_rows.length ? Object.keys(e.affected.preview_rows[0]) : [];
    return (0, Z.jsxs)(`div`, {
        className: `ltr-card`,
        "data-testid": `kai-action-panel`,
        children: [(0, Z.jsxs)(`div`, {
            className: `ltr-card-title`,
            children: [`Kai proposes: `, e.tool.replace(/_/g, ` `), ` `, (0, Z.jsx)(`span`, {
                className: `chip ca`,
                style: {
                    marginLeft: `auto`
                },
                children: `needs your confirmation`
            })]
        }), (0, Z.jsx)(`div`, {
            className: `ltr-tbl`,
            style: {
                maxHeight: 260,
                overflowY: `auto`
            },
            children: (0, Z.jsxs)(`table`, {
                children: [(0, Z.jsx)(`thead`, {
                    children: (0, Z.jsx)(`tr`, {
                        children: l.map(e => (0, Z.jsx)(`th`, {
                            style: {
                                padding: `7px 10px`,
                                textAlign: `left`,
                                textTransform: `capitalize`
                            },
                            children: e.replace(/_/g, ` `)
                        }, e))
                    })
                }), (0, Z.jsx)(`tbody`, {
                    children: e.affected.preview_rows.map((e, t) => (0, Z.jsx)(`tr`, {
                        children: l.map(t => (0, Z.jsx)(`td`, {
                            style: {
                                padding: `7px 10px`
                            },
                            children: String(e[t] ? ? `—`)
                        }, t))
                    }, t))
                })]
            })
        }), e.requires_typed_count ? (0, Z.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 9,
                margin: `10px 0 2px`,
                fontSize: 12.5
            },
            children: [(0, Z.jsxs)(`span`, {
                style: {
                    fontWeight: 700
                },
                children: [`Type `, e.affected.count, ` to confirm this bulk action:`]
            }), (0, Z.jsx)(`input`, {
                className: `form-input`,
                style: {
                    height: 30,
                    width: 90
                },
                value: o,
                onChange: e => s(e.target.value.replace(/\D/g, ``)),
                "data-testid": `kai-typed-count`
            })]
        }) : null, (0, Z.jsxs)(`div`, {
            className: `ltr-askai-acts`,
            style: {
                marginTop: 10
            },
            children: [(0, Z.jsxs)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                "data-testid": `kai-confirm`,
                disabled: i.isPending || e.requires_typed_count && Number(o) !== e.affected.count,
                onClick: c,
                children: [`✔ Confirm — `, e.tool === `release` || e.tool === `bulk_release` ? `Release` : `Run`, ` `, e.affected.count]
            }), (0, Z.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                "data-testid": `kai-cancel`,
                onClick: () => {
                    X.getState().kaiPush({
                        ai: !0,
                        html: `Cancelled — nothing was changed.`
                    }), n()
                },
                children: `✕ Cancel`
            })]
        })]
    })
}

function Sn({
    modeBar: e,
    go: t
}) {
    let n = X(),
        {
            toast: r
        } = a(),
        i = L(),
        o = (0, Y.useRef)(null),
        s = (0, Y.useRef)(null),
        [c, l] = (0, Y.useState)(!1),
        [u, d] = (0, Y.useState)(null),
        [f, p] = (0, Y.useState)(null),
        m = i.isPending,
        h = (e, t = {}) => {
            let n = e.trim();
            if (!n || m) return;
            ct(n, t);
            let r = X.getState();
            i.mutate({
                session_id: f,
                user_input: n,
                context: {
                    surface: `studio`,
                    draft_state: {
                        letter_type: r.kai.letterType ? ? ``,
                        body: r.kai.body ? ? ``
                    }
                }
            }, {
                onSuccess: e => {
                    let t = X.getState();
                    p(e.session_id), t.kaiPush({
                        ai: !0,
                        html: J(e.response || `Done.`)
                    }), t.kaiPatch({
                        pending: !1
                    }), e.draft && ut(e.draft), e.action && d({
                        action: e.action,
                        sessionId: e.session_id
                    });
                    let n = e.ui ? .rows;
                    if (n ? .length) {
                        let e = n.slice(0, 8).map(e => J(Object.values(e).slice(0, 3).map(String).join(` · `)));
                        t.kaiPush({
                            ai: !0,
                            html: e.join(`<br/>`)
                        })
                    }
                },
                onError: e => {
                    X.getState().kaiPatch({
                        pending: !1,
                        error: lt(e)
                    })
                }
            })
        },
        g = () => {
            let e = X.getState();
            e.kai.lastInput && (e.kaiPatch({
                error: null
            }), h(e.kai.lastInput, {
                resend: !0
            }))
        },
        {
            data: _
        } = Te(),
        v = pe(typeof n.kai.employeeId == `number` ? n.kai.employeeId : null, null).data ? .tags ? ? [],
        {
            data: y
        } = ve();
    (0, Y.useEffect)(() => {
        let e = X.getState();
        e.kai.msgs.length || e.kaiPush({
            ai: !0,
            html: `👋 Hi! Pick a use case above, or tell me the letter you need — I'll draft it on your template with merge fields resolved.`
        })
    }, []), (0, Y.useEffect)(() => {
        let e = s.current;
        !e || !n.kai.body || (e.classList.remove(`ltr-aim-upd`), e.offsetWidth, e.classList.add(`ltr-aim-upd`))
    }, [n.kai.glowNonce, n.kai.body]);
    let b = ee(),
        S = x(v),
        C = S[`authorized signatory name`] || null,
        w = S[`authorized signatory designation`] || null,
        T = {
            "effective date": `01/08/2026`,
            "revised annual ctc": `₹12,00,000`,
            "probation period": `6 months`,
            "new designation": `Senior Software Engineer`,
            "last working day": new Date().toLocaleDateString(`en-GB`)
        },
        E = () => {
            let e = X.getState();
            if (!e.kai.body) return;
            let t = _ ? .types.find(t => t.name === e.kai.letterType) ? ? _ ? .types[0],
                n = t ? .templates.find(e => e.is_default) ? ? t ? .templates[0];
            !t || !n || (e.openCockpit({
                typeId: t.id,
                templateUu: n.template_uu,
                body: e.kai.body,
                dirty: !0
            }), r({
                variant: `success`,
                title: `✦ Kai draft opened in the editor`
            }))
        },
        D = () => {
            let e = X.getState();
            if (!e.kai.ready || !e.kai.body || b.isPending) return;
            let n = _ ? .types.find(t => t.name === e.kai.letterType) ? ? _ ? .types[0],
                i = n ? .templates.find(e => e.is_default) ? ? n ? .templates[0],
                a = typeof e.kai.employeeId == `number` ? e.kai.employeeId : Number(e.kai.employeeId);
            if (!i || !a || Number.isNaN(a)) {
                r({
                    variant: `success`,
                    title: `Kai needs an employee + template before generating`
                });
                return
            }
            b.mutate({
                template_uu: i.template_uu,
                employee_ids: [a],
                content: e.kai.body,
                fills: T
            }, {
                onSuccess: e => {
                    if (e.rejected.length) {
                        r({
                            variant: `warning`,
                            title: `Letter not generated`,
                            description: e.rejected.map(e => e.message).join(` · `)
                        });
                        return
                    }
                    if (!e.queued) {
                        r({
                            variant: `info`,
                            title: `Nothing queued`,
                            description: `This letter was already generated or deduplicated.`
                        });
                        return
                    }
                    r({
                        variant: `success`,
                        title: `Kai letter generated — pending release`
                    }), t(`req`)
                },
                onError: q(r, `Generate failed`)
            })
        },
        O = () => {
            let e = o.current ? .value ? ? ``;
            e.trim() && (o.current && (o.current.value = ``), h(e))
        },
        k = !!n.kai.body,
        A = e => e ? void 0 : {
            opacity: .5,
            pointerEvents: `none`
        };
    return (0, Z.jsxs)(Z.Fragment, {
        children: [e, (0, Z.jsxs)(`div`, {
            className: `ltr-aim`,
            children: [(0, Z.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    flexDirection: `column`,
                    gap: 14,
                    minWidth: 0
                },
                children: [(0, Z.jsxs)(`div`, {
                    className: `ltr-card`,
                    children: [(0, Z.jsxs)(`div`, {
                        className: `ltr-card-title`,
                        children: [`✦ What Kai can do`, ` `, (0, Z.jsx)(`span`, {
                            style: {
                                marginLeft: `auto`,
                                fontWeight: 600,
                                textTransform: `none`,
                                letterSpacing: 0,
                                color: `var(--ink-muted)`,
                                fontSize: 11
                            },
                            children: `click a use case to try it`
                        })]
                    }), (0, Z.jsx)(`div`, {
                        className: `ltr-uc`,
                        children: st.map(e => (0, Z.jsxs)(`button`, {
                            type: `button`,
                            onClick: () => {
                                if (e.p === `__manual`) {
                                    n.set({
                                        genmode: `manual`,
                                        mode: `choose`
                                    }), r({
                                        variant: `success`,
                                        title: `✦ Ask Kai opens from the banner above the Manual editor`
                                    });
                                    return
                                }
                                h(e.p)
                            },
                            children: [(0, Z.jsxs)(`div`, {
                                className: `uct`,
                                children: [e.ic, ` `, e.t]
                            }), (0, Z.jsx)(`div`, {
                                className: `ucd`,
                                children: e.d
                            }), (0, Z.jsx)(`div`, {
                                className: `ucp`,
                                children: e.p === `__manual` ? `→ switch to Manual editor` : `“${e.p}”`
                            })]
                        }, e.t))
                    })]
                }), (0, Z.jsxs)(`div`, {
                    className: `ltr-card`,
                    children: [(0, Z.jsxs)(`div`, {
                        className: `ltr-card-title`,
                        children: [`Kai chat`, ` `, (0, Z.jsx)(`span`, {
                            style: {
                                marginLeft: `auto`
                            },
                            children: (0, Z.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                onClick: () => X.getState().kaiReset(),
                                children: `＋ New`
                            })
                        })]
                    }), (0, Z.jsx)(mt, {}), (0, Z.jsx)(pt, {
                        onRetry: g,
                        style: {
                            minHeight: 170,
                            maxHeight: 300
                        }
                    }), (0, Z.jsxs)(`div`, {
                        className: `ltr-compose`,
                        children: [(0, Z.jsx)(`input`, {
                            id: `ltr-ai-in`,
                            ref: o,
                            placeholder: `Describe the letter you need…`,
                            disabled: m,
                            onKeyDown: e => {
                                e.key === `Enter` && O()
                            }
                        }), (0, Z.jsx)(`button`, {
                            type: `button`,
                            className: `send`,
                            onClick: O,
                            disabled: m,
                            children: `↑`
                        })]
                    }), (0, Z.jsxs)(`div`, {
                        className: `ltr-askai-acts`,
                        style: {
                            marginTop: 10
                        },
                        children: [(0, Z.jsx)(`button`, {
                            type: `button`,
                            className: `btn bp bsm`,
                            id: `ltr-ai-use`,
                            style: A(k),
                            onClick: E,
                            children: `⤶ Open in editor`
                        }), (0, Z.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bsm`,
                            id: `ltr-ai-pv`,
                            style: A(k),
                            onClick: () => l(!0),
                            children: `Preview`
                        }), (0, Z.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bsm`,
                            id: `ltr-ai-gen`,
                            style: A(n.kai.ready && !b.isPending),
                            onClick: D,
                            children: `Generate`
                        })]
                    })]
                })]
            }), u ? (0, Z.jsx)(xn, {
                action: u.action,
                sessionId: u.sessionId,
                onDone: () => d(null)
            }) : (0, Z.jsxs)(`div`, {
                className: `ltr-card`,
                children: [(0, Z.jsxs)(`div`, {
                    className: `ltr-card-title`,
                    children: [`Draft Preview`, ` `, k ? n.kai.ready ? (0, Z.jsx)(`span`, {
                        className: `chip cp`,
                        id: `ltr-aim-status`,
                        style: {
                            marginLeft: `auto`
                        },
                        children: `✓ draft ready`
                    }) : (0, Z.jsx)(`span`, {
                        className: `chip cl`,
                        id: `ltr-aim-status`,
                        style: {
                            marginLeft: `auto`
                        },
                        children: `✦ Kai is editing live…`
                    }) : (0, Z.jsx)(`span`, {
                        className: `chip ci`,
                        id: `ltr-aim-status`,
                        style: {
                            marginLeft: `auto`
                        },
                        children: `A4 · updates as Kai drafts`
                    })]
                }), (0, Z.jsx)(`div`, {
                    className: `ltr-pagewrap`,
                    id: `ltr-aim-pv`,
                    ref: s,
                    style: {
                        maxHeight: `74vh`
                    },
                    children: k ? (0, Z.jsx)(K, {
                        body: n.kai.body ? ? ``,
                        resolved: S,
                        manual: T,
                        tags: v,
                        salaryHtml: n.kai.salaryHtml,
                        signatoryName: C,
                        signatoryDesig: w,
                        headerUrl: y ? .header_url,
                        footerUrl: y ? .footer_url,
                        letterheadUrl: y ? .letterhead_url,
                        poweredByFooter: y ? .powered_by_footer
                    }) : (0, Z.jsxs)(`div`, {
                        className: `ltr-aim-empty`,
                        children: [(0, Z.jsx)(`span`, {
                            className: `sp`,
                            children: `✦`
                        }), `Your draft renders here on letterhead the moment you send the first message —`, (0, Z.jsx)(`br`, {}), `then Kai edits it live as you chat.`]
                    })
                })]
            })]
        }), (0, Z.jsxs)(W, {
            open: c,
            onClose: () => l(!1),
            wide: !0,
            children: [(0, Z.jsx)(se, {
                title: `Letter Preview`,
                chip: (0, Z.jsx)(`span`, {
                    className: `chip ci`,
                    children: `Kai draft`
                }),
                onClose: () => l(!1)
            }), (0, Z.jsx)(`div`, {
                style: {
                    maxHeight: `64vh`,
                    overflowY: `auto`,
                    background: `rgba(91,91,255,.06)`,
                    borderRadius: 12,
                    padding: 12
                },
                children: (0, Z.jsx)(K, {
                    body: n.kai.body ? ? ``,
                    resolved: S,
                    manual: T,
                    tags: v,
                    salaryHtml: n.kai.salaryHtml,
                    signatoryName: C,
                    signatoryDesig: w,
                    headerUrl: y ? .header_url,
                    footerUrl: y ? .footer_url,
                    letterheadUrl: y ? .letterhead_url,
                    poweredByFooter: y ? .powered_by_footer
                })
            }), (0, Z.jsxs)(`div`, {
                className: `modal-footer`,
                style: {
                    marginTop: 10
                },
                children: [(0, Z.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs`,
                    onClick: () => l(!1),
                    children: `Close`
                }), (0, Z.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp`,
                    onClick: () => {
                        l(!1), D()
                    },
                    children: `Generate`
                })]
            })]
        })]
    })
}
var Cn = e(r(), 1);

function wn({
    trigger: e,
    disabled: t,
    entityLabel: n,
    selected: r,
    onAssign: i,
    allowInactive: a = !1
}) {
    let [o, s] = (0, Y.useState)(!1), [c, l] = (0, Y.useState)(``), [u, d] = (0, Y.useState)(new Map), [f, p] = (0, Y.useState)(``), m = De(), [h, g] = (0, Y.useState)([]), [_, v] = (0, Y.useState)(null), [y, b] = (0, Y.useState)(1), [x, S] = (0, Y.useState)(50), [C, w] = (0, Y.useState)(a), [T, E] = (0, Y.useState)(null), [D, O] = (0, Y.useState)(!1), ee = (e, t, n, r) => {
        b(n), m.mutate({
            term: e,
            include_inactive: t,
            offset: (n - 1) * r,
            limit: r
        }, {
            onSuccess: e => {
                g(e.employees), v(e.count ? ? null)
            }
        })
    }, k = (e, t) => {
        E(null), O(!1), ee(e, t, 1, x)
    }, A = () => {
        t || (d(new Map(r.map(e => [e.id, e]))), s(!0), l(``), w(a), k(``, a))
    }, j = e => {
        l(e), k(e, C)
    }, M = () => {
        w(!C), k(c, !C)
    }, N = h, P = _ == null || _ <= N.length, te = T ? ? (P ? N.map(e => e.id) : null), ne = !!te && te.length > 0 && te.every(e => u.has(e)), F = () => {
        if (ne && te) {
            let e = new Map(u);
            te.forEach(t => e.delete(t)), d(e);
            return
        }
        if (P) {
            let e = new Map(u);
            N.forEach(t => e.set(t.id, t)), d(e);
            return
        }
        m.mutate({
            term: c,
            include_inactive: C,
            select_all: !0
        }, {
            onSuccess: e => {
                E(e.employees.map(e => e.id)), O(e.truncated), d(t => {
                    let n = new Map(t);
                    return e.employees.forEach(e => n.set(e.id, e)), n
                })
            }
        })
    }, I = u.size > 200;
    return (0, Z.jsxs)(Z.Fragment, {
        children: [(0, Y.isValidElement)(e) ? (0, Y.cloneElement)(e, {
            onClick: A
        }) : e, o ? (0, Cn.createPortal)((0, Z.jsx)(`div`, {
            className: `fs-ov show`,
            style: {
                zIndex: 400
            },
            children: (0, Z.jsxs)(`div`, {
                className: `fs-panel`,
                style: {
                    display: `flex`,
                    flexDirection: `column`
                },
                children: [(0, Z.jsxs)(`div`, {
                    className: `fs-head`,
                    children: [(0, Z.jsxs)(`div`, {
                        children: [(0, Z.jsx)(`div`, {
                            className: `fs-title`,
                            children: `📄 Generate Letter · Select Employees`
                        }), (0, Z.jsx)(`div`, {
                            className: `fs-sub`,
                            children: `Search, filter and select the employees to generate this letter for — one letter per person.`
                        })]
                    }), (0, Z.jsx)(`button`, {
                        type: `button`,
                        className: `fs-close`,
                        title: `Close`,
                        onClick: () => s(!1),
                        children: `✕`
                    })]
                }), (0, Z.jsxs)(`div`, {
                    className: `fs-body`,
                    style: {
                        flex: 1,
                        overflowY: `auto`,
                        padding: `14px 18px`
                    },
                    children: [(0, Z.jsxs)(`div`, {
                        style: {
                            display: `grid`,
                            gridTemplateColumns: `1fr 1fr`,
                            gap: 12,
                            marginBottom: 12
                        },
                        children: [(0, Z.jsxs)(`div`, {
                            className: `form-group`,
                            style: {
                                margin: 0
                            },
                            children: [(0, Z.jsx)(`label`, {
                                className: `form-label`,
                                children: `Letter`
                            }), (0, Z.jsx)(`input`, {
                                className: `form-input`,
                                value: n,
                                readOnly: !0
                            })]
                        }), (0, Z.jsxs)(`div`, {
                            className: `form-group`,
                            style: {
                                margin: 0
                            },
                            children: [(0, Z.jsx)(`label`, {
                                className: `form-label`,
                                children: `Effective date (optional)`
                            }), (0, Z.jsx)(`input`, {
                                className: `form-input`,
                                type: `date`,
                                id: `fs-asg-eff`,
                                value: f,
                                onChange: e => p(e.target.value)
                            })]
                        })]
                    }), (0, Z.jsxs)(`div`, {
                        className: `uni-bar`,
                        children: [(0, Z.jsxs)(`svg`, {
                            viewBox: `0 0 20 20`,
                            fill: `none`,
                            stroke: `currentColor`,
                            strokeWidth: `1.8`,
                            style: {
                                width: 16,
                                height: 16,
                                opacity: .45,
                                flexShrink: 0
                            },
                            children: [(0, Z.jsx)(`circle`, {
                                cx: `9`,
                                cy: `9`,
                                r: `5.5`
                            }), (0, Z.jsx)(`path`, {
                                d: `M13.5 13.5L17 17`
                            })]
                        }), (0, Z.jsx)(`input`, {
                            className: `uni-search`,
                            placeholder: `Search name / employee number…`,
                            value: c,
                            onChange: e => j(e.target.value)
                        }), a ? (0, Z.jsxs)(`label`, {
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                gap: 6,
                                fontSize: 12,
                                color: `var(--ink-muted)`,
                                flexShrink: 0,
                                cursor: `pointer`
                            },
                            children: [(0, Z.jsx)(`input`, {
                                type: `checkbox`,
                                checked: C,
                                onChange: M
                            }), `Include inactive employees`]
                        }) : null, (0, Z.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bsm`,
                            style: {
                                flexShrink: 0
                            },
                            onClick: F,
                            disabled: m.isPending,
                            children: ne ? `Clear all` : !P && _ != null ? `Select all ${_}` : `Select all`
                        })]
                    }), D && T ? (0, Z.jsxs)(`div`, {
                        style: {
                            fontSize: 12,
                            color: `var(--ink-subtle)`,
                            marginTop: 6
                        },
                        children: [`Select all stops at `, T.length, ` employees; search to narrow the list.`]
                    }) : null, (0, Z.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            flexDirection: `column`,
                            gap: 2,
                            marginTop: 8
                        },
                        children: [N.map(e => (0, Z.jsxs)(`label`, {
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                gap: 9,
                                padding: `7px 9px`,
                                borderRadius: 9,
                                cursor: `pointer`,
                                fontSize: 12.5
                            },
                            children: [(0, Z.jsx)(`input`, {
                                type: `checkbox`,
                                checked: u.has(e.id),
                                onChange: () => {
                                    let t = new Map(u);
                                    t.has(e.id) ? t.delete(e.id) : t.set(e.id, e), d(t)
                                }
                            }), (0, Z.jsx)(Se, {
                                seed: e.id,
                                name: `${e.first_name} ${e.last_name}`
                            }), (0, Z.jsxs)(`b`, {
                                children: [e.first_name, ` `, e.last_name]
                            }), (0, Z.jsx)(`span`, {
                                style: {
                                    color: `var(--ink-subtle)`
                                },
                                children: e.employee_number
                            }), Be(e.employee_status) ? (0, Z.jsx)(`span`, {
                                style: {
                                    fontSize: 11,
                                    color: `var(--ink-muted)`,
                                    border: `1px solid var(--border, #e3e5e8)`,
                                    borderRadius: 6,
                                    padding: `1px 6px`
                                },
                                children: Be(e.employee_status)
                            }) : null]
                        }, e.id)), _ != null && _ > 0 ? (0, Z.jsx)(`div`, {
                            style: {
                                marginTop: 10,
                                ...m.isPending ? {
                                    opacity: .6,
                                    pointerEvents: `none`
                                } : {}
                            },
                            "aria-busy": m.isPending,
                            children: (0, Z.jsx)(Ee, {
                                count: _,
                                page: y,
                                pageSize: x,
                                onPageChange: e => ee(c, C, e, x),
                                onPageSizeChange: e => {
                                    S(e), ee(c, C, 1, e)
                                }
                            })
                        }) : null, N.length ? null : (0, Z.jsx)(`div`, {
                            style: {
                                padding: 14,
                                textAlign: `center`,
                                color: `var(--ink-subtle)`,
                                fontSize: 12.5
                            },
                            children: m.isPending ? `Searching…` : `No employees found`
                        })]
                    })]
                }), (0, Z.jsxs)(`div`, {
                    className: `fs-foot`,
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 10
                    },
                    children: [(0, Z.jsxs)(`span`, {
                        style: {
                            fontSize: 12,
                            color: I ? `var(--danger, #c0392b)` : `var(--ink-muted)`,
                            marginRight: `auto`
                        },
                        children: [u.size, ` selected`, I ? ` · one generate run takes up to 200 employees` : ``]
                    }), (0, Z.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs`,
                        onClick: () => s(!1),
                        children: `Cancel`
                    }), (0, Z.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp`,
                        disabled: !u.size || I,
                        onClick: () => {
                            s(!1), i([...u.values()], f || void 0)
                        },
                        children: `Assign →`
                    })]
                })]
            })
        }), document.body) : null]
    })
}

function Tn({
    go: e
}) {
    let t = X(),
        {
            data: n
        } = Te(),
        r = we(t.pendingRequestUu);
    (0, Y.useEffect)(() => {
        if (!t.pendingRequestUu || !r.data || !n) return;
        let e = n.types.find(e => e.id === r.data.letter_type_id),
            i = e ? .templates.find(e => e.is_default) ? ? e ? .templates[0];
        e && i && r.data.employee_id != null && (X.getState().openCockpit({
            typeId: e.id,
            templateUu: i.template_uu,
            body: i.body,
            emps: [{
                id: r.data.employee_id,
                uu: ``,
                employee_number: ``,
                first_name: r.data.employee_name.split(` `)[0] ? ? ``,
                last_name: r.data.employee_name.split(` `).slice(1).join(` `),
                employee_status: `1`
            }]
        }), X.setState({
            sourceRequestUu: t.pendingRequestUu
        })), X.setState({
            pendingRequestUu: null
        })
    }, [t.pendingRequestUu, r.data, n]);
    let i = (0, Z.jsxs)(`div`, {
        className: `ltr-emptabs ltr-genmode`,
        children: [(0, Z.jsx)(`button`, {
            type: `button`,
            className: `ltr-emptab ${t.genmode===`ai`?``:`active`}`,
            onClick: () => t.set({
                genmode: `manual`,
                mode: `choose`
            }),
            children: `✍ Manual`
        }), (0, Z.jsx)(`button`, {
            type: `button`,
            className: `ltr-emptab ${t.genmode===`ai`?`active`:``}`,
            onClick: () => t.set({
                genmode: `ai`,
                mode: `choose`
            }),
            children: `✦ Kai`
        })]
    });
    if (t.mode === `edit`) return (0, Z.jsx)(yn, {
        go: e
    });
    if (t.genmode === `ai`) return (0, Z.jsx)(Sn, {
        modeBar: i,
        go: e
    });
    let a = n ? .types ? ? [],
        o = a.find(e => e.id === t.typeId) ? ? null,
        s = o ? .templates ? ? [],
        c = t.typeId != null && !!t.templateUu,
        l = e => {
            let n = e ? Number(e) : null,
                r = a.find(e => e.id === n),
                i = r ? .templates.find(e => e.is_default) ? ? r ? .templates[0],
                o = Re(r ? .name) ? t.emps : t.emps.filter(e => e.employee_status !== `2`);
            t.set({
                typeId: n,
                templateUu: i ? .template_uu ? ? null,
                emps: o
            })
        };
    return (0, Z.jsxs)(Z.Fragment, {
        children: [i, (0, Z.jsxs)(`div`, {
            className: `ltr-card ltr-genform`,
            children: [(0, Z.jsxs)(`div`, {
                className: `ltr-card-title`,
                children: [`Generate a Letter`, ` `, (0, Z.jsx)(`span`, {
                    style: {
                        marginLeft: `auto`,
                        fontWeight: 600,
                        textTransform: `none`,
                        letterSpacing: 0,
                        color: `var(--ink-muted)`,
                        fontSize: 11.5
                    },
                    children: `Pick the letter, choose employees — one letter per person. AI can draft & refine it in the next step.`
                })]
            }), (0, Z.jsxs)(`div`, {
                className: `ltr-genform-grid`,
                children: [(0, Z.jsxs)(`div`, {
                    className: `form-group`,
                    style: {
                        margin: 0
                    },
                    children: [(0, Z.jsx)(`label`, {
                        className: `form-label`,
                        children: `Letter Type`
                    }), (0, Z.jsxs)(`select`, {
                        className: `form-input`,
                        value: t.typeId ? ? ``,
                        onChange: e => l(e.target.value),
                        children: [(0, Z.jsx)(`option`, {
                            value: ``,
                            children: `Select…`
                        }), a.map(e => (0, Z.jsx)(`option`, {
                            value: e.id,
                            children: e.name
                        }, e.id))]
                    })]
                }), (0, Z.jsxs)(`div`, {
                    className: `form-group`,
                    style: {
                        margin: 0
                    },
                    children: [(0, Z.jsx)(`label`, {
                        className: `form-label`,
                        children: `Template`
                    }), (0, Z.jsxs)(`select`, {
                        className: `form-input`,
                        disabled: t.typeId == null,
                        value: t.templateUu ? ? ``,
                        onChange: e => t.set({
                            templateUu: e.target.value || null
                        }),
                        children: [(0, Z.jsx)(`option`, {
                            value: ``,
                            children: `Select…`
                        }), s.map(e => (0, Z.jsxs)(`option`, {
                            value: e.template_uu,
                            children: [e.name, e.is_default ? ` · default` : ``]
                        }, e.template_uu))]
                    })]
                })]
            }), t.emps.length ? (0, Z.jsxs)(`div`, {
                className: `form-group`,
                style: {
                    margin: `14px 0 0`
                },
                children: [(0, Z.jsxs)(`label`, {
                    className: `form-label`,
                    children: [`Selected employees (`, t.emps.length, `)`]
                }), (0, Z.jsx)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 6,
                        flexWrap: `wrap`
                    },
                    children: t.emps.map((e, n) => (0, Z.jsxs)(`span`, {
                        className: `chip ci`,
                        style: {
                            gap: 5
                        },
                        children: [e.first_name, ` `, e.last_name, ` `, (0, Z.jsx)(`b`, {
                            style: {
                                cursor: `pointer`
                            },
                            onClick: () => t.set({
                                emps: t.emps.filter((e, t) => t !== n)
                            }),
                            children: `×`
                        })]
                    }, e.id))
                })]
            }) : null, (0, Z.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    justifyContent: `flex-end`,
                    gap: 8,
                    marginTop: 16
                },
                children: [(0, Z.jsx)(wn, {
                    disabled: !c,
                    trigger: (0, Z.jsxs)(`button`, {
                        type: `button`,
                        className: `btn ${t.emps.length?`bs`:`bp`}`,
                        disabled: !c,
                        style: c ? void 0 : {
                            opacity: .5,
                            pointerEvents: `none`
                        },
                        children: [`👥 `, t.emps.length ? `Edit selection` : `Select employees`]
                    }),
                    entityLabel: `${o?.name??`Letter`}${t.templateUu?` · ${s.find(e=>e.template_uu===t.templateUu)?.name??``}`:``}`,
                    selected: t.emps,
                    allowInactive: Re(o ? .name),
                    onAssign: (e, n) => {
                        t.set({
                            emps: e
                        });
                        let r = s.find(e => e.template_uu === t.templateUu);
                        t.typeId != null && r && (X.getState().openCockpit({
                            typeId: t.typeId,
                            templateUu: r.template_uu,
                            body: r.body,
                            emps: e
                        }), n && X.getState().setManual(`effective date`, n.split(`-`).reverse().join(`/`)))
                    }
                }), t.emps.length ? (0, Z.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp`,
                    onClick: () => {
                        let e = s.find(e => e.template_uu === t.templateUu);
                        t.typeId != null && e && X.getState().openCockpit({
                            typeId: t.typeId,
                            templateUu: e.template_uu,
                            body: e.body
                        })
                    },
                    children: `Continue →`
                }) : null]
            })]
        })]
    })
}
var En = [{
        header: `Employee ID`,
        value: e => e.employee_id
    }, {
        header: `Employee`,
        value: e => e.employee_name
    }, {
        header: `Department`,
        value: e => e.department ? ? ``
    }, {
        header: `Letter Type`,
        value: e => e.letter_type
    }, {
        header: `Reason`,
        value: e => e.reason ? ? ``
    }, {
        header: `Requested By`,
        value: e => e.requested_by ? ? ``
    }, {
        header: `Request Date`,
        value: e => e.requested_on ? ? ``
    }, {
        header: `Aging (days)`,
        value: e => String(e.age_days)
    }, {
        header: `Released`,
        value: e => e.released ? `Yes` : `No`
    }, {
        header: `Release Date`,
        value: e => e.release_date ? ? ``
    }],
    Dn = [{
        key: `type`,
        label: `Letter Type`
    }, {
        key: `reason`,
        label: `Reason`
    }, {
        key: `by`,
        label: `Requested By`
    }, {
        key: `req`,
        label: `Request Date`
    }, {
        key: `aging`,
        label: `Aging / Release Date`
    }],
    On = {
        employee: `employee_name`,
        type: `letter_type`,
        reason: `reason`,
        by: `requested_by`,
        req: `created_on`,
        aging: `age`,
        released: `release_date`
    };

function kn(e) {
    return `"${(/^[=+\-@\t\r]/.test(e)?`'${e}`:e).replace(/"/g,`""`)}"`
}

function An(e, t) {
    let n = [En.map(e => kn(e.header)).join(`,`), ...t.map(e => En.map(t => kn(t.value(e))).join(`,`))],
        r = new Blob([`﻿${n.join(`\r
`)}`], {
            type: `text/csv;charset=utf-8;`
        }),
        i = URL.createObjectURL(r),
        a = document.createElement(`a`);
    a.href = i, a.download = e, document.body.appendChild(a), a.click(), a.remove(), URL.revokeObjectURL(i)
}

function jn({
    go: e
}) {
    let {
        fmtDate: t
    } = C(), {
        toast: n
    } = a(), [r, i] = (0, Y.useState)(`pending`), [o, s] = (0, Y.useState)(``), [c, l] = (0, Y.useState)(1), [u, d] = (0, Y.useState)(new Set), [f, p] = (0, Y.useState)([]), [m, h] = (0, Y.useState)([]), [g, _] = (0, Y.useState)({
        col: null,
        dir: 1
    }), [v, y] = (0, Y.useState)(10), [b, x] = (0, Y.useState)(null), [S, w] = (0, Y.useState)([]), [T, O] = (0, Y.useState)(null), [ee, k] = (0, Y.useState)(null), [A, j] = (0, Y.useState)(null), [M, N] = (0, Y.useState)(null), P = {
        status: r,
        q: o,
        letterTypes: f.length ? f : void 0,
        requestedBy: m.length ? m : void 0,
        sort: g.col ? `${g.dir>0?``:`-`}${g.col}` : void 0
    }, te = oe({ ...P,
        page: c,
        pageSize: v
    }), ne = te.data ? .results ? ? [], F = te.data ? .count ? ? 0, L = r === `pending`, R = I(), z = E(), [re, ie] = (0, Y.useState)(!1), ae = async () => {
        if (!re) {
            ie(!0);
            try {
                let {
                    rows: e,
                    count: t
                } = await D(P);
                if (!e.length) {
                    n({
                        variant: `warning`,
                        title: `Nothing to export`,
                        description: `No letter requests match this filter.`
                    });
                    return
                }
                An(`letter-register-${r}-${new Date().toISOString().slice(0,10)}.csv`, e), n({
                    variant: `success`,
                    title: `Exported ${e.length} row${e.length===1?``:`s`}`,
                    description: e.length < t ? `First ${e.length} of ${t} — narrow the filter for the rest.` : void 0
                })
            } catch (e) {
                q(n, `Export failed`)(e)
            } finally {
                ie(!1)
            }
        }
    }, B = e => !u.has(e), se = 2 + Dn.filter(e => B(e.key)).length, ce = (e, t) => {
        let n = t.currentTarget.getBoundingClientRect();
        x(t => t ? .kind === e ? null : {
            kind: e,
            x: n.left,
            y: n.bottom + 6
        })
    }, V = e => {
        _(t => t.col === e ? {
            col: e,
            dir: t.dir > 0 ? -1 : 1
        } : {
            col: e,
            dir: 1
        }), l(1)
    }, le = (e, t) => {
        let n = e === On.type ? `type` : `by`,
            r = t.currentTarget.getBoundingClientRect();
        x(e => e ? .kind === `funnel` && e.col === n ? null : (w(n === `type` ? f : m), {
            kind: `funnel`,
            col: n,
            x: Math.max(12, Math.min(r.left, window.innerWidth - 292)),
            y: r.bottom + 6
        })), de()
    }, ue = (e, t) => {
        e === `type` ? p(t) : h(t), l(1), x(null)
    }, de = async () => {
        let e = `${r}|${o}`;
        if (T ? .key !== e) {
            O(null);
            try {
                let {
                    rows: t
                } = await D({
                    status: r,
                    q: o
                });
                O({
                    key: e,
                    types: [...new Set(t.map(e => e.letter_type).filter(Boolean))].sort(),
                    roles: [...new Set(t.map(e => e.requested_by).filter(e => !!e))].sort()
                })
            } catch (t) {
                O({
                    key: e,
                    types: [],
                    roles: []
                }), q(n, `Could not load filter options`)(t)
            }
        }
    }, fe = e => {
        p(t => t.includes(e) ? t.filter(t => t !== e) : [...t, e]), l(1)
    }, pe = e => {
        h(t => t.includes(e) ? t.filter(t => t !== e) : [...t, e]), l(1)
    }, U = f.length + m.length, me = e => {
        i(e), l(1), p([]), h([]), O(null), x(null), _({
            col: null,
            dir: 1
        })
    }, W = t => {
        t.request_uu && (X.getState().set({
            genmode: `manual`,
            pendingRequestUu: t.request_uu
        }), e(`gen`))
    };
    return (0, Z.jsxs)(`div`, {
        className: `ltr-card`,
        children: [(0, Z.jsxs)(`div`, {
            className: `ltr-card-title`,
            children: [`LETTER REQUESTS`, ` `, (0, Z.jsxs)(`span`, {
                style: {
                    marginLeft: `auto`,
                    fontWeight: 600,
                    fontSize: 11,
                    color: `var(--ink-subtle)`
                },
                id: `ltr-req-meta`,
                children: [F, ` request`, F === 1 ? `` : `s`]
            })]
        }), (0, Z.jsxs)(`div`, {
            className: `ltr-emptabs`,
            children: [(0, Z.jsx)(`button`, {
                type: `button`,
                className: `ltr-emptab ${r===`pending`?`active`:``}`,
                onClick: () => me(`pending`),
                children: `Pending Letters`
            }), (0, Z.jsx)(`button`, {
                type: `button`,
                className: `ltr-emptab ${r===`released`?`active`:``}`,
                onClick: () => me(`released`),
                children: `Released Letters`
            })]
        }), (0, Z.jsxs)(`div`, {
            className: `uni-bar`,
            children: [(0, Z.jsxs)(`svg`, {
                viewBox: `0 0 20 20`,
                fill: `none`,
                stroke: `currentColor`,
                strokeWidth: `1.8`,
                style: {
                    width: 16,
                    height: 16,
                    opacity: .45,
                    flexShrink: 0
                },
                children: [(0, Z.jsx)(`circle`, {
                    cx: `9`,
                    cy: `9`,
                    r: `5.5`
                }), (0, Z.jsx)(`path`, {
                    d: `M13.5 13.5L17 17`
                })]
            }), (0, Z.jsx)(`input`, {
                className: `uni-search`,
                type: `text`,
                placeholder: `Search employee, letter type, reason…`,
                value: o,
                onChange: e => {
                    s(e.target.value), l(1)
                }
            }), (0, Z.jsxs)(`button`, {
                type: `button`,
                className: `btn bs bsm${U?` on`:``}`,
                style: {
                    flexShrink: 0
                },
                onClick: e => {
                    ce(`filter`, e), de()
                },
                children: [`⨁ Filter`, U ? ` (${U})` : ``]
            }), (0, Z.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm uni-ico`,
                style: {
                    flexShrink: 0
                },
                title: `Columns`,
                onClick: e => ce(`cols`, e),
                children: `⊞`
            }), (0, Z.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                style: {
                    flexShrink: 0
                },
                disabled: re,
                onClick: ae,
                children: re ? `… Exporting` : `⬇ Export`
            })]
        }), b && (0, Cn.createPortal)((0, Z.jsxs)(Z.Fragment, {
            children: [(0, Z.jsx)(`div`, {
                className: `std-funpop-scrim`,
                style: {
                    position: `fixed`,
                    inset: 0,
                    zIndex: 9999
                },
                onClick: () => x(null)
            }), (0, Z.jsx)(`div`, {
                className: `std-funpop`,
                style: {
                    left: b.x,
                    top: b.y
                },
                children: b.kind === `funnel` ? (() => {
                    let e = b.col,
                        t = T === null ? null : e === `type` ? T.types : T.roles;
                    return t === null ? (0, Z.jsx)(`div`, {
                        className: `std-funpop-item`,
                        style: {
                            color: `var(--ink-muted)`
                        },
                        children: `Loading…`
                    }) : t.length ? (0, Z.jsxs)(Z.Fragment, {
                        children: [t.map(e => (0, Z.jsxs)(`label`, {
                            className: `std-funpop-item`,
                            children: [(0, Z.jsx)(`input`, {
                                type: `checkbox`,
                                checked: S.includes(e),
                                onChange: () => w(t => t.includes(e) ? t.filter(t => t !== e) : [...t, e])
                            }), e]
                        }, e)), (0, Z.jsxs)(`div`, {
                            className: `std-funpop-foot`,
                            children: [(0, Z.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                onClick: () => w([]),
                                children: `Clear`
                            }), (0, Z.jsx)(`button`, {
                                type: `button`,
                                className: `btn bp bxs`,
                                onClick: () => ue(e, S),
                                children: `Apply`
                            })]
                        })]
                    }) : (0, Z.jsx)(`div`, {
                        className: `std-funpop-item`,
                        style: {
                            color: `var(--ink-muted)`
                        },
                        children: `Nothing to filter`
                    })
                })() : b.kind === `cols` ? Dn.map(e => (0, Z.jsxs)(`label`, {
                    className: `std-funpop-item`,
                    children: [(0, Z.jsx)(`input`, {
                        type: `checkbox`,
                        checked: !u.has(e.key),
                        onChange: () => d(t => {
                            let n = new Set(t);
                            return n.has(e.key) ? n.delete(e.key) : n.add(e.key), n
                        })
                    }), e.label]
                }, e.key)) : T === null ? (0, Z.jsx)(`div`, {
                    className: `std-funpop-item`,
                    style: {
                        color: `var(--ink-muted)`
                    },
                    children: `Loading…`
                }) : T.types.length || T.roles.length ? (0, Z.jsxs)(Z.Fragment, {
                    children: [T.types.length ? (0, Z.jsxs)(Z.Fragment, {
                        children: [(0, Z.jsx)(`div`, {
                            className: `std-funpop-group`,
                            children: `Letter Type`
                        }), T.types.map(e => (0, Z.jsxs)(`label`, {
                            className: `std-funpop-item`,
                            children: [(0, Z.jsx)(`input`, {
                                type: `checkbox`,
                                checked: f.includes(e),
                                onChange: () => fe(e)
                            }), e]
                        }, `t-${e}`))]
                    }) : null, T.roles.length ? (0, Z.jsxs)(Z.Fragment, {
                        children: [(0, Z.jsx)(`div`, {
                            className: `std-funpop-group`,
                            children: `Requested By`
                        }), T.roles.map(e => (0, Z.jsxs)(`label`, {
                            className: `std-funpop-item`,
                            children: [(0, Z.jsx)(`input`, {
                                type: `checkbox`,
                                checked: m.includes(e),
                                onChange: () => pe(e)
                            }), e]
                        }, `r-${e}`))]
                    }) : null, U ? (0, Z.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        style: {
                            width: `100%`,
                            marginTop: 6
                        },
                        onClick: () => {
                            p([]), h([]), l(1)
                        },
                        children: `Clear`
                    }) : null]
                }) : (0, Z.jsx)(`div`, {
                    className: `std-funpop-item`,
                    style: {
                        color: `var(--ink-muted)`
                    },
                    children: `Nothing to filter`
                })
            })]
        }), document.body), (0, Z.jsx)(`div`, {
            className: `ltr-tbl`,
            children: (0, Z.jsxs)(`table`, {
                children: [(0, Z.jsx)(`thead`, {
                    id: `ltr-req-thead`,
                    children: (0, Z.jsxs)(`tr`, {
                        children: [(0, Z.jsx)(H, {
                            label: `Employee`,
                            col: On.employee,
                            state: g,
                            onSort: V
                        }), B(`type`) && (0, Z.jsx)(H, {
                            label: `Letter Type`,
                            col: On.type,
                            state: g,
                            onSort: V,
                            onFunnel: le,
                            filtered: f.length > 0
                        }), B(`reason`) && (0, Z.jsx)(H, {
                            label: `Reason`,
                            col: On.reason,
                            state: g,
                            onSort: V
                        }), B(`by`) && (0, Z.jsx)(H, {
                            label: `Requested By`,
                            col: On.by,
                            state: g,
                            onSort: V,
                            onFunnel: le,
                            filtered: m.length > 0
                        }), B(`req`) && (0, Z.jsx)(H, {
                            label: `Request Date`,
                            col: On.req,
                            state: g,
                            onSort: V
                        }), B(`aging`) && (0, Z.jsx)(H, {
                            label: L ? `Aging` : `Release Date`,
                            col: L ? On.aging : On.released,
                            state: g,
                            onSort: V
                        }), (0, Z.jsx)(H, {
                            label: `Action`,
                            sortable: !1
                        })]
                    })
                }), (0, Z.jsx)(`tbody`, {
                    id: `ltr-req-tb`,
                    children: ne.length ? ne.map(e => (0, Z.jsxs)(`tr`, {
                        children: [(0, Z.jsx)(`td`, {
                            children: (0, Z.jsxs)(`span`, {
                                style: {
                                    display: `inline-flex`,
                                    alignItems: `center`,
                                    gap: 8
                                },
                                children: [(0, Z.jsx)(`span`, {
                                    style: {
                                        flex: `0 0 auto`
                                    },
                                    children: (0, Z.jsx)(Se, {
                                        seed: e.employee_id,
                                        name: e.employee_name
                                    })
                                }), (0, Z.jsxs)(`span`, {
                                    style: {
                                        minWidth: 0
                                    },
                                    children: [(0, Z.jsx)(`b`, {
                                        children: e.employee_name
                                    }), (0, Z.jsx)(`div`, {
                                        style: {
                                            fontSize: 10.5,
                                            color: `var(--ink-subtle)`
                                        },
                                        children: e.employee_id
                                    })]
                                })]
                            })
                        }), B(`type`) && (0, Z.jsx)(`td`, {
                            style: {
                                fontWeight: 700
                            },
                            children: e.letter_type
                        }), B(`reason`) && (0, Z.jsx)(`td`, {
                            style: {
                                color: `var(--ink-muted)`
                            },
                            children: e.reason ? ? `—`
                        }), B(`by`) && (0, Z.jsx)(`td`, {
                            children: e.requested_by ? ? `—`
                        }), B(`req`) && (0, Z.jsx)(`td`, {
                            style: {
                                whiteSpace: `nowrap`
                            },
                            children: t(e.requested_on)
                        }), B(`aging`) && (0, Z.jsx)(`td`, {
                            children: L ? (0, Z.jsx)(_e, {
                                days: e.age_days
                            }) : (0, Z.jsx)(`span`, {
                                style: {
                                    whiteSpace: `nowrap`
                                },
                                children: t(e.release_date)
                            })
                        }), (0, Z.jsx)(`td`, {
                            style: {
                                textAlign: `right`
                            },
                            children: (0, Z.jsxs)(`span`, {
                                className: `ltr-actcell`,
                                children: [e.released && e.doc_url ? (0, Z.jsx)(`button`, {
                                    type: `button`,
                                    className: `ltr-caret ltr-caret-dl`,
                                    title: `Download protected PDF`,
                                    onClick: () => window.open(e.doc_url ? ? ``, `_blank`),
                                    children: `⬇`
                                }) : e.letter_uu ? (0, Z.jsx)(`button`, {
                                    type: `button`,
                                    className: `btn bp bxs`,
                                    onClick: () => k(e),
                                    children: `Release`
                                }) : (0, Z.jsx)(`button`, {
                                    type: `button`,
                                    className: `btn bp bxs`,
                                    onClick: () => W(e),
                                    children: `Generate`
                                }), e.letter_uu ? (0, Z.jsx)(`button`, {
                                    type: `button`,
                                    className: `ltr-caret`,
                                    title: `Preview`,
                                    onClick: () => N(e),
                                    children: `👁`
                                }) : null, e.request_uu ? (0, Z.jsx)(`button`, {
                                    type: `button`,
                                    className: `ltr-caret`,
                                    title: `Timeline`,
                                    onClick: () => j(e),
                                    children: `⏱`
                                }) : null, (0, Z.jsx)(`button`, {
                                    type: `button`,
                                    className: `ltr-caret`,
                                    title: `Delete`,
                                    onClick: () => {
                                        e.letter_uu ? z.mutate(e.letter_uu, {
                                            onSuccess: () => n({
                                                variant: `success`,
                                                title: `Letter deleted`
                                            }),
                                            onError: q(n, `Delete failed`)
                                        }) : e.request_uu && R.mutate(e.request_uu, {
                                            onSuccess: () => n({
                                                variant: `success`,
                                                title: `Request deleted`
                                            }),
                                            onError: q(n, `Delete failed`)
                                        })
                                    },
                                    children: `🗑`
                                })]
                            })
                        })]
                    }, e.request_uu ? ? e.letter_uu)) : (0, Z.jsx)(`tr`, {
                        children: (0, Z.jsx)(`td`, {
                            colSpan: se,
                            style: {
                                padding: 16,
                                textAlign: `center`,
                                color: `var(--ink-subtle)`
                            },
                            children: `No letter requests here`
                        })
                    })
                })]
            })
        }), (0, Z.jsx)(`div`, {
            id: `ltr-req-pager`,
            className: `pgr-wrap`,
            children: (0, Z.jsx)(Ee, {
                count: F,
                page: c,
                pageSize: v,
                onPageChange: l,
                onPageSizeChange: e => {
                    y(e), l(1)
                }
            })
        }), ee ? (0, Z.jsx)(Mn, {
            row: ee,
            onClose: () => k(null)
        }) : null, A ? (0, Z.jsx)(Nn, {
            row: A,
            onClose: () => j(null)
        }) : null, M ? (0, Z.jsx)(Pn, {
            row: M,
            onClose: () => N(null)
        }) : null]
    })
}

function Mn({
    row: e,
    onClose: t
}) {
    let {
        toast: n
    } = a(), r = ye(), i = new Date().toISOString().slice(0, 10), [o, s] = (0, Y.useState)(i), [c, l] = (0, Y.useState)(!0);
    return (0, Z.jsxs)(W, {
        open: !0,
        onClose: t,
        children: [(0, Z.jsxs)(`div`, {
            style: {
                fontSize: 15,
                fontWeight: 800,
                marginBottom: 4
            },
            children: [`Release letter — `, e.letter_type]
        }), (0, Z.jsxs)(`div`, {
            style: {
                fontSize: 12,
                color: `var(--ink-muted)`,
                marginBottom: 12
            },
            children: [`For `, (0, Z.jsx)(`b`, {
                children: e.employee_name
            }), ` (`, e.employee_id, `). Releasing emails a password-protected PDF and makes it downloadable in the employee's Letter Wallet.`]
        }), (0, Z.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, Z.jsxs)(`label`, {
                className: `form-label`,
                children: [`Release date `, (0, Z.jsx)(`span`, {
                    style: {
                        color: `var(--ink-subtle)`,
                        fontWeight: 600
                    },
                    children: `(pick a future date to schedule)`
                })]
            }), (0, Z.jsx)(`input`, {
                className: `form-input`,
                type: `date`,
                id: `ltr-rel-date`,
                value: o,
                min: i,
                onChange: e => s(e.target.value)
            })]
        }), (0, Z.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 9,
                fontSize: 12.5,
                margin: `6px 0 2px`
            },
            children: [(0, Z.jsx)(`input`, {
                type: `checkbox`,
                id: `ltr-rel-mail`,
                checked: c,
                onChange: e => l(e.target.checked),
                style: {
                    width: 16,
                    height: 16
                }
            }), ` Notify employee by email`]
        }), (0, Z.jsxs)(`div`, {
            className: `modal-footer`,
            style: {
                marginTop: 12
            },
            children: [(0, Z.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: t,
                children: `Cancel`
            }), (0, Z.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                disabled: r.isPending,
                onClick: () => {
                    if (!e.letter_uu || r.isPending) return;
                    let a = o > i;
                    r.mutate({
                        letter_uu: e.letter_uu,
                        scheduled_for: a ? `${o}T09:00:00` : void 0,
                        notify_email: c
                    }, {
                        onSuccess: e => {
                            n({
                                variant: `success`,
                                title: e.scheduled ? `Release scheduled ${o}` : `Letter released`
                            }), t()
                        },
                        onError: q(n, `Release failed`)
                    })
                },
                children: `Release`
            })]
        })]
    })
}

function Nn({
    row: e,
    onClose: t
}) {
    let n = he(e.request_uu),
        r = {
            requested: `📝`,
            generated: `⚙️`,
            released: `✅`,
            scheduled: `📅`
        };
    return (0, Z.jsxs)(W, {
        open: !0,
        onClose: t,
        children: [(0, Z.jsxs)(`div`, {
            style: {
                fontSize: 15,
                fontWeight: 800,
                marginBottom: 12
            },
            children: [`Letter timeline — `, e.employee_name, ` · `, e.letter_type]
        }), (0, Z.jsx)(`div`, {
            id: `view-letters-timeline`,
            children: (0, Z.jsxs)(`div`, {
                className: `tl`,
                children: [(n.data ? .events ? ? []).map((e, t) => (0, Z.jsxs)(`div`, {
                    style: {
                        position: `relative`
                    },
                    children: [(0, Z.jsx)(`span`, {
                        style: {
                            position: `absolute`,
                            left: -25,
                            top: 0
                        },
                        children: r[e.status] ? ? `•`
                    }), (0, Z.jsxs)(`div`, {
                        style: {
                            fontSize: 12.5,
                            fontWeight: 700
                        },
                        children: [e.status, e.actor ? ` · ${e.actor}` : ``]
                    }), (0, Z.jsx)(`div`, {
                        style: {
                            fontSize: 10.5,
                            color: `var(--ink-subtle)`
                        },
                        children: (e.at ? ? ``).slice(0, 16).replace(`T`, ` `)
                    })]
                }, t)), n.data ? .events.length ? null : (0, Z.jsx)(`div`, {
                    style: {
                        fontSize: 12,
                        color: `var(--ink-muted)`
                    },
                    children: `No events yet`
                })]
            })
        }), (0, Z.jsx)(`div`, {
            className: `modal-footer`,
            style: {
                marginTop: 12
            },
            children: (0, Z.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: t,
                children: `Close`
            })
        })]
    })
}

function Pn({
    row: e,
    onClose: t
}) {
    let n = v(e.letter_uu),
        {
            data: r
        } = ve();
    return (0, Z.jsxs)(W, {
        open: !0,
        onClose: t,
        wide: !0,
        children: [(0, Z.jsx)(se, {
            title: `Letter Preview`,
            chip: (0, Z.jsx)(`span`, {
                className: `chip ${e.released?`cp`:`cl`}`,
                children: e.released ? `released` : `pending`
            }),
            onClose: t
        }), (0, Z.jsx)(`div`, {
            style: {
                maxHeight: `64vh`,
                overflowY: `auto`,
                background: `rgba(91,91,255,.06)`,
                borderRadius: 12,
                padding: 12
            },
            children: (0, Z.jsx)(B, {
                headerUrl: r ? .header_url,
                footerUrl: r ? .footer_url,
                letterheadUrl: r ? .letterhead_url,
                poweredByFooter: r ? .powered_by_footer,
                children: (0, Z.jsx)(`div`, {
                    className: `lp-body`,
                    dangerouslySetInnerHTML: {
                        __html: n.data ? .body_html == null ? `Loading…` : ne(n.data.body_html)
                    }
                })
            })
        }), (0, Z.jsx)(`div`, {
            className: `modal-footer`,
            style: {
                marginTop: 10
            },
            children: (0, Z.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: t,
                children: `Close`
            })
        })]
    })
}
var Fn = `2480 × 350 px`;

function In(e) {
    return e.employee_number ? `${e.name} · ${e.employee_number}` : e.name
}

function Ln({
    go: e
}) {
    let [t, n] = (0, Y.useState)(`sig`);
    return (0, Z.jsxs)(`div`, {
        className: `ltr-card`,
        children: [(0, Z.jsxs)(`div`, {
            className: `ltr-card-title`,
            children: [`LETTER PERSONALIZATION SETTINGS`, ` `, (0, Z.jsx)(`span`, {
                style: {
                    marginLeft: `auto`,
                    fontWeight: 600,
                    fontSize: 10.5,
                    color: `var(--ink-subtle)`,
                    textTransform: `none`,
                    letterSpacing: 0
                },
                children: `Manage signatories & letterheads to match your organization's standards`
            })]
        }), (0, Z.jsx)(`div`, {
            className: `ltr-emptabs`,
            children: [
                [`sig`, `Author Signatories`],
                [`head`, `Letter Head`],
                [`setup`, `Letter Setup`]
            ].map(([e, r]) => (0, Z.jsx)(`button`, {
                type: `button`,
                className: `ltr-emptab ${t===e?`active`:``}`,
                onClick: () => n(e),
                children: r
            }, e))
        }), (0, Z.jsx)(`div`, {
            id: `ltr-set-body`,
            children: t === `sig` ? (0, Z.jsx)(Rn, {}) : t === `head` ? (0, Z.jsx)(Jn, {}) : (0, Z.jsx)(Yn, {
                go: e
            })
        })]
    })
}

function Rn() {
    let {
        toast: e
    } = a(), {
        data: t
    } = ce(), n = T(), [r, i] = (0, Y.useState)(!1);
    return (0, Z.jsxs)(Z.Fragment, {
        children: [(0, Z.jsxs)(`div`, {
            className: `ltr-asset-grid`,
            children: [(0, Z.jsxs)(`div`, {
                className: `ltr-add-asset`,
                onClick: () => i(!0),
                children: [(0, Z.jsx)(`div`, {
                    className: `plus`,
                    children: `＋`
                }), `Add Signatory`]
            }), (t ? .signatories ? ? []).map(t => (0, Z.jsxs)(`div`, {
                className: `ltr-asset`,
                children: [(0, Z.jsxs)(`div`, {
                    className: `art`,
                    children: [t.sign_url ? (0, Z.jsx)(`img`, {
                        src: t.sign_url,
                        alt: ``,
                        style: {
                            maxHeight: `80%`,
                            maxWidth: `86%`
                        }
                    }) : (0, Z.jsx)(`span`, {
                        className: `ltr-sign`,
                        style: {
                            fontSize: 22
                        },
                        children: t.name.split(` `)[0]
                    }), (0, Z.jsx)(`div`, {
                        className: `del`,
                        onClick: () => n.mutate(t.signatory_uu, {
                            onSuccess: () => e({
                                variant: `success`,
                                title: `Signatory removed`
                            }),
                            onError: q(e, `Cannot remove`)
                        }),
                        children: `🗑`
                    })]
                }), (0, Z.jsxs)(`div`, {
                    className: `nm`,
                    children: [`Emp ID : `, t.employee_number]
                }), (0, Z.jsx)(`div`, {
                    className: `sb`,
                    children: t.name
                })]
            }, t.signatory_uu))]
        }), r ? (0, Z.jsx)(zn, {
            onClose: () => i(!1)
        }) : null]
    })
}

function zn({
    onClose: e
}) {
    let {
        toast: t
    } = a(), n = k(), [r, i] = (0, Y.useState)(``), o = (0, Y.useRef)(null), [s, c] = (0, Y.useState)(null);
    return (0, Z.jsxs)(W, {
        open: !0,
        onClose: e,
        children: [(0, Z.jsx)(se, {
            title: `Add Signatory`,
            onClose: e
        }), (0, Z.jsxs)(`label`, {
            style: {
                display: `block`,
                border: `1.5px dashed rgba(91,91,255,.45)`,
                borderRadius: 12,
                padding: 22,
                textAlign: `center`,
                fontSize: 12,
                color: `var(--accent)`,
                cursor: `pointer`,
                background: `rgba(91,91,255,.05)`
            },
            children: [s ? `✓ ${s}` : `⬆ Upload signature image (PNG/JPG)`, (0, Z.jsx)(`input`, {
                type: `file`,
                accept: `image/png,image/jpeg`,
                style: {
                    display: `none`
                },
                ref: o,
                onChange: e => c(e.target.files ? .[0] ? .name ? ? null)
            })]
        }), (0, Z.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 14,
                alignItems: `center`,
                margin: `10px 0`,
                fontSize: 12
            },
            children: [(0, Z.jsx)(`span`, {
                style: {
                    fontWeight: 700,
                    color: `var(--ink-subtle)`
                },
                children: `Crop:`
            }), (0, Z.jsxs)(`label`, {
                children: [(0, Z.jsx)(`input`, {
                    type: `radio`,
                    name: `ltr-crop`
                }), ` Square`]
            }), (0, Z.jsxs)(`label`, {
                children: [(0, Z.jsx)(`input`, {
                    type: `radio`,
                    name: `ltr-crop`,
                    defaultChecked: !0
                }), ` Rectangle`]
            }), (0, Z.jsxs)(`label`, {
                children: [(0, Z.jsx)(`input`, {
                    type: `radio`,
                    name: `ltr-crop`
                }), ` Circle`]
            })]
        }), (0, Z.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, Z.jsx)(`label`, {
                className: `form-label`,
                children: `Employee ID`
            }), (0, Z.jsx)(`input`, {
                className: `form-input`,
                id: `ltr-ns-emp`,
                placeholder: `e.g. EMP001`,
                value: r,
                onChange: e => i(e.target.value)
            })]
        }), (0, Z.jsxs)(`div`, {
            className: `modal-footer`,
            style: {
                marginTop: 10
            },
            children: [(0, Z.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: e,
                children: `Cancel`
            }), (0, Z.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                disabled: n.isPending,
                onClick: () => {
                    let i = o.current ? .files ? .[0];
                    if (!i || !r) {
                        t({
                            variant: `success`,
                            title: `Upload a signature image and enter the employee ID`
                        });
                        return
                    }
                    n.mutate({
                        employee_number: r.trim(),
                        sign: i
                    }, {
                        onSuccess: () => {
                            t({
                                variant: `success`,
                                title: `Signatory added`
                            }), e()
                        },
                        onError: q(t, `Add failed`)
                    })
                },
                children: `Save`
            })]
        })]
    })
}
var Bn = 5 * 1024 * 1024,
    Vn = [{
        part: `header`,
        title: `Header strip`,
        hint: `Recommended ${Fn} · 2480 px wide, 350–600 px tall (≈3–5 cm on the letter) · at least twice as wide as tall · PNG/JPG`,
        accept: `image/png,image/jpeg`,
        ext: /\.(png|jpe?g)$/i,
        mimes: [`image/png`, `image/jpeg`],
        allowsPdf: !1,
        typeMsg: `Header strip must be a PNG or JPG image.`
    }, {
        part: `footer`,
        title: `Footer strip`,
        hint: `Recommended ${Fn} · 2480 px wide, 350–500 px tall · at least twice as wide as tall · PNG/JPG`,
        accept: `image/png,image/jpeg`,
        ext: /\.(png|jpe?g)$/i,
        mimes: [`image/png`, `image/jpeg`],
        allowsPdf: !1,
        typeMsg: `Footer strip must be a PNG or JPG image.`
    }, {
        part: `letterhead`,
        title: `Full-page letterhead`,
        hint: `A4 portrait · 2480 × 3508 px (min 1240 × 1754) · PNG, JPG or 1-page PDF`,
        accept: `image/png,image/jpeg,application/pdf`,
        ext: /\.(png|jpe?g)$/i,
        mimes: [`image/png`, `image/jpeg`],
        allowsPdf: !0,
        typeMsg: `Full-page letterhead must be a PNG or JPG image, or a one-page PDF.`
    }],
    Hn = [`application/pdf`, `application/x-pdf`];

function Un(e) {
    return /\.pdf$/i.test(e.name) && (!e.type || Hn.includes(e.type))
}

function Wn(e, t) {
    let n = Vn.find(t => t.part === e);
    return !((!t.type || n.mimes.includes(t.type)) && n.ext.test(t.name)) && !(n.allowsPdf && Un(t)) ? n.typeMsg : t.size > Bn ? `${t.name} is ${(t.size/(1024*1024)).toFixed(1)} MB — the limit is 5 MB.` : null
}
var Gn = {
        pdf: `A PDF can't be used as a header/footer strip. If it's a full-page letterhead, use the Full-page letterhead option.`,
        shape: `If it's a full-page letterhead, use the Full-page letterhead option.`
    },
    Kn = 16;

function qn(e, t) {
    if (!(e instanceof Oe)) return !1;
    let n = e.body ? .error ? .details ? .[t];
    if (!Array.isArray(n) || !n.includes(`not_a_strip`)) return !1;
    let r = /this one is (\d+) × (\d+) px/.exec(e.message);
    return r != null && Number(r[1]) >= Kn
}

function Jn() {
    let {
        toast: e
    } = a(), {
        data: t
    } = ve(), n = de(), r = F(), [i, o] = (0, Y.useState)(null), [s, c] = (0, Y.useState)(null), [l, u] = (0, Y.useState)(null), d = l ? ? (t ? .letterhead_mode === `letterhead` ? `letterhead` : `header_footer`), [f, p] = (0, Y.useState)(null), [h, g] = (0, Y.useState)(null), _ = t ? .letterhead_mode, [v, y] = (0, Y.useState)(_);
    _ !== v && (y(_), g(null));
    let [b, x] = (0, Y.useState)({}), S = e => t => {
        let {
            naturalWidth: n,
            naturalHeight: r
        } = t.currentTarget;
        n && r && x(t => ({ ...t,
            [e]: `${n} × ${r} px`
        }))
    }, C = e => e === `header` ? t ? .header_url : e === `footer` ? t ? .footer_url : t ? .letterhead_url, w = e => e === `header` ? t ? .header_name : e === `footer` ? t ? .footer_name : t ? .letterhead_name, T = e => Vn.find(t => t.part === e).title, E = (e, t) => {
        let n = t.files ? .[0];
        if (t.value = ``, n) {
            if (g(null), e !== `letterhead` && Un(n)) {
                o(null), g({
                    file: n,
                    why: `pdf`
                });
                return
            }
            D(e, n) && k(e, n)
        }
    }, D = (t, n) => {
        let r = Wn(t, n);
        return r ? (o(r), e({
            variant: `error`,
            title: `Upload refused`,
            description: r
        }), !1) : (o(null), !0)
    }, O = e => {
        u(e), o(null), g(null)
    }, ee = () => {
        if (!h) return;
        let {
            file: e
        } = h;
        D(`letterhead`, e) && k(`letterhead`, e)
    }, k = (e, n) => {
        let r = !!(t ? .header_url || t ? .footer_url);
        if (e === `letterhead` ? r : t ? .letterhead_url && !r) {
            p({
                part: e,
                file: n
            });
            return
        }
        A(e, n)
    }, A = (t, r) => {
        let i = t === `letterhead` && d !== `letterhead`,
            a = i ? h : null;
        a && g(null), n.mutate(t === `header` ? {
            header: r
        } : t === `footer` ? {
            footer: r
        } : {
            letterhead: r
        }, {
            onSuccess: () => {
                i && O(`letterhead`), e({
                    variant: `success`,
                    title: `${T(t)} updated`
                })
            },
            onError: n => {
                o(n.message), a && g(a), t !== `letterhead` && qn(n, t) && g({
                    file: r,
                    why: `shape`
                }), q(e, `Upload failed`)(n)
            }
        })
    }, j = t => {
        o(null), g(null), r.mutate(t, {
            onSuccess: () => e({
                variant: `success`,
                title: `${T(t)} removed`
            }),
            onError: t => {
                o(t.message), q(e, `Remove failed`)(t)
            }
        })
    }, M = n.isPending || r.isPending, N = Vn.filter(e => d === `letterhead` ? e.part === `letterhead` : e.part !== `letterhead`);
    return (0, Z.jsxs)(`div`, {
        style: {
            display: `grid`,
            gridTemplateColumns: `minmax(0,1.4fr) minmax(0,1fr)`,
            gap: 14,
            alignItems: `start`
        },
        children: [(0, Z.jsxs)(`div`, {
            children: [(0, Z.jsx)(`div`, {
                className: `ltr-emptabs`,
                role: `radiogroup`,
                "aria-label": `Letterhead option`,
                style: {
                    marginBottom: 12
                },
                children: [
                    [`letterhead`, `Full-page letterhead`],
                    [`header_footer`, `Header & footer`]
                ].map(([e, t]) => (0, Z.jsx)(`button`, {
                    type: `button`,
                    role: `radio`,
                    "aria-checked": d === e,
                    className: `ltr-emptab ${d===e?`active`:``}`,
                    onClick: () => O(e),
                    children: t
                }, e))
            }), (0, Z.jsx)(`div`, {
                className: `ltr-asset-grid`,
                children: N.map(({
                    part: e,
                    title: t,
                    hint: n,
                    accept: r
                }) => {
                    let i = C(e);
                    return (0, Z.jsxs)(`div`, {
                        className: `ltr-asset`,
                        "data-testid": `lh-tile-${e}`,
                        children: [(0, Z.jsx)(`div`, {
                            className: `art`,
                            children: i ? (0, Z.jsx)(`img`, {
                                src: i,
                                alt: t,
                                style: {
                                    maxWidth: `90%`,
                                    maxHeight: `80%`
                                },
                                onLoad: S(e)
                            }) : (0, Z.jsx)(`div`, {
                                style: {
                                    width: `80%`,
                                    height: `60%`,
                                    border: `1.5px dashed rgba(120,130,170,.45)`,
                                    borderRadius: 8,
                                    display: `flex`,
                                    alignItems: `center`,
                                    justifyContent: `center`,
                                    fontSize: 10.5,
                                    color: `var(--ink-muted)`
                                },
                                children: `Not uploaded`
                            })
                        }), (0, Z.jsx)(`div`, {
                            className: `nm`,
                            children: t
                        }), (0, Z.jsx)(`div`, {
                            className: `ltr-asset-hint`,
                            style: {
                                fontSize: 10.5,
                                fontWeight: 600,
                                color: `var(--ink-muted)`,
                                padding: `0 8px 2px`
                            },
                            children: n
                        }), i ? (0, Z.jsx)(`div`, {
                            className: `sb`,
                            children: b[e] ? ? w(e) ? ? `Uploaded`
                        }) : (0, Z.jsx)(`div`, {
                            style: {
                                height: 8
                            }
                        }), (0, Z.jsxs)(`div`, {
                            style: {
                                display: `flex`,
                                gap: 6,
                                justifyContent: `center`,
                                padding: `0 8px 10px`,
                                flexWrap: `wrap`
                            },
                            children: [(0, Z.jsxs)(`label`, {
                                className: `btn bs`,
                                style: {
                                    cursor: M ? `default` : `pointer`,
                                    fontSize: 11,
                                    padding: `4px 10px`,
                                    opacity: M ? .6 : 1
                                },
                                children: [i ? `Replace` : `Upload`, (0, Z.jsx)(`input`, {
                                    type: `file`,
                                    accept: r,
                                    "data-testid": `lh-input-${e}`,
                                    disabled: M,
                                    style: {
                                        display: `none`
                                    },
                                    onChange: t => E(e, t.currentTarget)
                                })]
                            }), i ? (0, Z.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs`,
                                style: {
                                    fontSize: 11,
                                    padding: `4px 10px`
                                },
                                disabled: M,
                                "aria-label": `Remove ${t.toLowerCase()}`,
                                onClick: () => c(e),
                                children: `Remove`
                            }) : null]
                        })]
                    }, e)
                })
            }), i ? (0, Z.jsx)(`div`, {
                role: `alert`,
                style: {
                    marginTop: 10,
                    fontSize: 12,
                    color: `var(--danger)`,
                    fontWeight: 600
                },
                children: i
            }) : null, h && d === `header_footer` ? (0, Z.jsxs)(`div`, {
                role: `status`,
                "data-testid": `lh-fullpage-hint`,
                style: {
                    marginTop: 10,
                    fontSize: 12,
                    fontWeight: 600,
                    color: `var(--ink)`,
                    display: `flex`,
                    gap: 8,
                    alignItems: `center`,
                    flexWrap: `wrap`
                },
                children: [(0, Z.jsx)(`span`, {
                    children: Gn[h.why]
                }), (0, Z.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp`,
                    style: {
                        fontSize: 11,
                        padding: `4px 10px`
                    },
                    disabled: M,
                    onClick: ee,
                    children: `Upload it as a full-page letterhead`
                })]
            }) : null, (0, Z.jsxs)(`div`, {
                "data-testid": `lh-hint`,
                style: {
                    marginTop: 10,
                    fontSize: 11.5,
                    color: `var(--ink-muted)`,
                    lineHeight: 1.6
                },
                children: [d === `letterhead` ? `A full-page letterhead is the background of every page. Uploading one removes your header and footer. With nothing uploaded at all, letters use the classic band. Letter text starts 5 cm from the top and ends 5 cm from the bottom, so keep the header and footer art within 4.5 cm of the page edges.` : `No footer uploaded → no footer on the letter (likewise for the header). If both are removed, letters use your earlier full-page letterhead if one was uploaded, otherwise the classic band. Text margins follow the strip heights automatically; strips taller than about 800 px are scaled down.`, ` `, `Files up to 5 MB. Use the original digital letterhead; a scanned or photographed page prints its shading and app watermarks on every letter.`]
            })]
        }), (0, Z.jsxs)(`div`, {
            className: `ltr-card`,
            style: {
                padding: 14
            },
            children: [(0, Z.jsx)(`div`, {
                className: `ltr-card-title`,
                children: `Preview`
            }), (0, Z.jsx)(`div`, {
                style: {
                    background: `rgba(91,91,255,.06)`,
                    borderRadius: 12,
                    padding: 10
                },
                "data-testid": `lh-preview`,
                children: (0, Z.jsx)(B, {
                    headerUrl: t ? .header_url,
                    footerUrl: t ? .footer_url,
                    letterheadUrl: t ? .letterhead_url,
                    poweredByFooter: t ? .powered_by_footer,
                    children: (0, Z.jsxs)(`div`, {
                        className: `lp-body`,
                        children: [`Sample paragraph rendered on this letterhead.`, (0, Z.jsx)(`br`, {}), (0, Z.jsx)(`br`, {}), `Every released letter carries your letterhead exactly as shown.`]
                    })
                })
            })]
        }), (0, Z.jsx)(m, {
            open: s != null,
            title: s ? `Remove ${T(s).toLowerCase()}?` : ``,
            message: `Letters generated from now on will not carry it. Letters already released keep their PDF.`,
            confirmLabel: `Remove`,
            variant: `danger`,
            onConfirm: () => {
                s && j(s)
            },
            onCancel: () => c(null)
        }), (0, Z.jsx)(m, {
            open: f != null,
            title: f ? .part === `letterhead` ? `Switch to a full-page letterhead?` : `Switch to header & footer?`,
            message: f ? .part === `letterhead` ? `Uploading a full-page letterhead removes your header and footer.` : `Your header & footer will be used on letters instead of the full-page letterhead.`,
            confirmLabel: `Upload`,
            variant: f ? .part === `letterhead` ? `danger` : `primary`,
            onConfirm: () => {
                f && A(f.part, f.file)
            },
            onCancel: () => p(null)
        })]
    })
}

function Yn({
    go: e
}) {
    let {
        toast: t
    } = a(), {
        data: n
    } = V(), {
        data: r
    } = ce(), {
        data: i
    } = Te(), o = be(), s = b(), [c, l] = (0, Y.useState)(``), [u, d] = (0, Y.useState)({}), [f, p] = (0, Y.useState)(null), [m, h] = (0, Y.useState)(!1), [g, _] = (0, Y.useState)(``), [v, y] = (0, Y.useState)(``), x = n ? .rows ? ? [], S = new Map;
    for (let e of x) {
        let t = e.letter_type_id ? ? -1;
        S.set(t, [...S.get(t) ? ? [], e])
    }
    let C = [...S.entries()].filter(([, e]) => {
        let t = c.toLowerCase();
        return t ? e.some(e => e.letter_type.toLowerCase().includes(t) || e.template_name.toLowerCase().includes(t)) : !0
    });
    return (0, Z.jsxs)(Z.Fragment, {
        children: [(0, Z.jsxs)(`div`, {
            className: `uni-bar`,
            children: [(0, Z.jsxs)(`svg`, {
                viewBox: `0 0 20 20`,
                fill: `none`,
                stroke: `currentColor`,
                strokeWidth: `1.8`,
                style: {
                    width: 16,
                    height: 16,
                    opacity: .45,
                    flexShrink: 0
                },
                children: [(0, Z.jsx)(`circle`, {
                    cx: `9`,
                    cy: `9`,
                    r: `5.5`
                }), (0, Z.jsx)(`path`, {
                    d: `M13.5 13.5L17 17`
                })]
            }), (0, Z.jsx)(`input`, {
                className: `uni-search`,
                placeholder: `Search for Template Name or Template Type…`,
                value: c,
                onChange: e => l(e.target.value)
            }), (0, Z.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                style: {
                    flexShrink: 0
                },
                onClick: () => h(!0),
                children: `＋ Create New Letter`
            })]
        }), (0, Z.jsx)(`div`, {
            id: `ltr-setup-rows`,
            children: C.length ? C.map(([n, a]) => {
                let s = !!u[n];
                return (0, Z.jsx)(`div`, {
                    className: `ltr-setup-row`,
                    children: (s ? a : a.slice(0, 1)).map((c, l) => {
                        let u = r ? .signatories.find(e => e.signatory_uu === c.signatory_uu) ? ? null,
                            m = f === c.template_uu;
                        return (0, Z.jsxs)(`div`, {
                            className: `ltr-setup-grid`,
                            style: l === 0 ? void 0 : {
                                marginTop: 9,
                                paddingTop: 9,
                                borderTop: `1px dashed rgba(120,130,170,.22)`
                            },
                            children: [(0, Z.jsx)(`div`, {
                                children: l === 0 ? (0, Z.jsxs)(Z.Fragment, {
                                    children: [(0, Z.jsx)(`span`, {
                                        className: `lbl`,
                                        children: `Letter Type`
                                    }), (0, Z.jsx)(`b`, {
                                        children: c.letter_type
                                    })]
                                }) : null
                            }), (0, Z.jsxs)(`div`, {
                                children: [(0, Z.jsx)(`span`, {
                                    className: `lbl`,
                                    children: l === 0 && a.length > 1 ? `No. of Template ` : `Template`
                                }), c.template_name, c.is_default ? (0, Z.jsx)(`span`, {
                                    className: `chip ci`,
                                    style: {
                                        padding: `1px 7px`,
                                        marginLeft: 4
                                    },
                                    children: `default`
                                }) : null, l === 0 && a.length > 1 ? (0, Z.jsxs)(`button`, {
                                    type: `button`,
                                    className: `ltr-caret`,
                                    style: {
                                        marginLeft: 4
                                    },
                                    onClick: () => d(e => ({ ...e,
                                        [n]: !s
                                    })),
                                    children: [s ? `▴` : `▾`, ` `, a.length]
                                }) : null]
                            }), (0, Z.jsxs)(`div`, {
                                children: [(0, Z.jsx)(`span`, {
                                    className: `lbl`,
                                    children: `Authorized Signatory`
                                }), m ? (0, Z.jsxs)(`select`, {
                                    className: `form-input`,
                                    style: {
                                        height: 30,
                                        fontSize: 12
                                    },
                                    defaultValue: c.signatory_uu ? ? ``,
                                    onChange: e => {
                                        o.mutate({
                                            template_uu: c.template_uu,
                                            signatory_uu: e.target.value || null
                                        }, {
                                            onSuccess: () => t({
                                                variant: `success`,
                                                title: `Letter setup saved`
                                            }),
                                            onError: q(t, `Save failed`)
                                        })
                                    },
                                    children: [(0, Z.jsx)(`option`, {
                                        value: ``,
                                        children: `Select Signatory`
                                    }), (r ? .signatories ? ? []).map(e => (0, Z.jsx)(`option`, {
                                        value: e.signatory_uu,
                                        children: In(e)
                                    }, e.signatory_uu))]
                                }) : u ? (0, Z.jsxs)(Z.Fragment, {
                                    children: [u.name, ` `, (0, Z.jsx)(`span`, {
                                        className: `chip cp`,
                                        style: {
                                            padding: `1px 8px`
                                        },
                                        children: `Signature assigned`
                                    })]
                                }) : (0, Z.jsxs)(Z.Fragment, {
                                    children: [(0, Z.jsx)(`span`, {
                                        style: {
                                            color: `var(--ink-subtle)`
                                        },
                                        children: `—`
                                    }), ` `, (0, Z.jsx)(`span`, {
                                        className: `chip ca`,
                                        style: {
                                            padding: `1px 8px`
                                        },
                                        children: `Signature not assigned`
                                    })]
                                })]
                            }), (0, Z.jsx)(`div`, {
                                style: {
                                    textAlign: `right`,
                                    whiteSpace: `nowrap`
                                },
                                children: m ? (0, Z.jsxs)(Z.Fragment, {
                                    children: [(0, Z.jsx)(`button`, {
                                        type: `button`,
                                        className: `btn bp bxs`,
                                        onClick: () => p(null),
                                        children: `Save`
                                    }), ` `, (0, Z.jsx)(`button`, {
                                        type: `button`,
                                        className: `btn bs bxs`,
                                        onClick: () => p(null),
                                        children: `Cancel`
                                    })]
                                }) : (0, Z.jsxs)(Z.Fragment, {
                                    children: [(0, Z.jsx)(`button`, {
                                        type: `button`,
                                        className: `ltr-caret`,
                                        title: `Edit mapping`,
                                        onClick: () => p(c.template_uu),
                                        children: `✎`
                                    }), ` `, (0, Z.jsx)(`button`, {
                                        type: `button`,
                                        className: `ltr-caret`,
                                        title: `Edit template body`,
                                        onClick: () => {
                                            let t = i ? .types.find(e => e.id === c.letter_type_id),
                                                n = t ? .templates.find(e => e.template_uu === c.template_uu);
                                            t && n && (X.getState().openCockpit({
                                                typeId: t.id,
                                                templateUu: n.template_uu,
                                                body: n.body
                                            }), e(`gen`))
                                        },
                                        children: `📝`
                                    })]
                                })
                            })]
                        }, c.template_uu)
                    })
                }, n)
            }) : (0, Z.jsx)(`div`, {
                style: {
                    padding: 18,
                    textAlign: `center`,
                    color: `var(--ink-subtle)`,
                    fontSize: 12.5
                },
                children: `No letter types match`
            })
        }), (0, Z.jsxs)(W, {
            open: m,
            onClose: () => h(!1),
            children: [(0, Z.jsx)(`div`, {
                style: {
                    fontSize: 17,
                    fontWeight: 800,
                    color: `var(--accent)`
                },
                children: `Create New Letter`
            }), (0, Z.jsx)(`div`, {
                style: {
                    fontSize: 12,
                    color: `var(--ink-muted)`,
                    margin: `2px 0 14px`
                },
                children: `Make a letter type that works for you.`
            }), (0, Z.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, Z.jsx)(`label`, {
                    className: `form-label`,
                    children: `Letter Type`
                }), (0, Z.jsx)(`input`, {
                    className: `form-input`,
                    id: `ltr-nt-type`,
                    placeholder: `Enter`,
                    maxLength: 100,
                    value: g,
                    onChange: e => _(e.target.value)
                })]
            }), (0, Z.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, Z.jsx)(`label`, {
                    className: `form-label`,
                    children: `Template Name`
                }), (0, Z.jsx)(`input`, {
                    className: `form-input`,
                    id: `ltr-nt-name`,
                    placeholder: `Enter`,
                    maxLength: 300,
                    value: v,
                    onChange: e => y(e.target.value)
                })]
            }), (0, Z.jsxs)(`div`, {
                className: `modal-footer`,
                style: {
                    marginTop: 12
                },
                children: [(0, Z.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs`,
                    onClick: () => h(!1),
                    children: `Cancel`
                }), (0, Z.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp`,
                    disabled: s.isPending,
                    onClick: () => {
                        s.mutate({
                            name: g || `Custom Letter`,
                            template_name: v,
                            body: `Create your Custom Template Here..!`
                        }, {
                            onSuccess: n => {
                                h(!1), t({
                                    variant: `success`,
                                    title: `Letter type created — design the template`
                                }), X.getState().openCockpit({
                                    typeId: n.letter_type_id,
                                    templateUu: n.template_uu,
                                    body: `Create your Custom Template Here..!`
                                }), e(`gen`)
                            },
                            onError: q(t, `Create failed`)
                        })
                    },
                    children: `Continue`
                })]
            })]
        })]
    })
}
var Xn = [`#5b5bff`, `#7c4dff`, `#22c55e`, `#eab308`, `#ef4444`, `#06b6d4`, `#ec4899`];

function Zn() {
    let {
        data: e,
        isLoading: t
    } = R();
    if (t || !e) return (0, Z.jsx)(`div`, {
        className: `ltr-card`,
        style: {
            color: `var(--ink-muted)`,
            fontSize: 12.5
        },
        children: `Loading insights…`
    });
    let {
        kpis: n
    } = e, r = e.by_type.reduce((e, t) => e + t.count, 0), i = e.by_type.slice(0, 6).map((e, t) => ({
        v: e.count,
        color: Xn[t % Xn.length]
    })), a = Math.max(...e.monthly.map(e => e.generated), 1), o = n.avg_tat_days;
    return (0, Z.jsxs)(Z.Fragment, {
        children: [(0, Z.jsxs)(`div`, {
            className: `ltr-kpis`,
            children: [(0, Z.jsx)(G, {
                label: `Released · FY`,
                value: n.released_fy,
                tone: `v-green`,
                sub: `this financial year`
            }), (0, Z.jsx)(G, {
                label: `Avg request → release`,
                value: o == null ? `—` : `${o}d`,
                tone: o != null && o > 3 ? `v-red` : `v-green`,
                sub: `target ≤ 3 days`
            }), (0, Z.jsx)(G, {
                label: `Pending now`,
                value: n.pending_count,
                tone: `v-amber`,
                sub: `in the queue`
            }), (0, Z.jsx)(G, {
                label: `Oldest pending`,
                value: `${n.oldest_pending_days??0}d`,
                tone: (n.oldest_pending_days ? ? 0) > 7 ? `v-red` : ``,
                sub: `chase it in Requests`
            }), (0, Z.jsx)(G, {
                label: `Top letter type`,
                value: n.top_type ? ? `—`,
                valueStyle: {
                    fontSize: 15
                },
                sub: `most generated`
            })]
        }), (0, Z.jsxs)(`div`, {
            className: `ltr-ins-grid`,
            style: {
                display: `grid`,
                gridTemplateColumns: `minmax(0,1fr) minmax(0,1.3fr)`,
                gap: 14,
                alignItems: `start`
            },
            children: [(0, Z.jsxs)(`div`, {
                className: `ltr-card`,
                children: [(0, Z.jsx)(`div`, {
                    className: `ltr-card-title`,
                    children: `Letters by type`
                }), (0, Z.jsx)(`div`, {
                    style: {
                        display: `flex`,
                        justifyContent: `center`
                    },
                    children: (0, Z.jsx)(fe, {
                        segs: i,
                        size: 150,
                        big: String(r),
                        sub: `letters`
                    })
                }), (0, Z.jsx)(`div`, {
                    className: `cpx-legend`,
                    style: {
                        marginTop: 10
                    },
                    children: e.by_type.slice(0, 6).map((e, t) => (0, Z.jsxs)(`span`, {
                        children: [(0, Z.jsx)(`i`, {
                            style: {
                                background: Xn[t % Xn.length]
                            }
                        }), e.letter_type, ` · `, (0, Z.jsx)(`b`, {
                            children: e.count
                        })]
                    }, e.letter_type))
                })]
            }), (0, Z.jsxs)(`div`, {
                className: `ltr-card`,
                children: [(0, Z.jsx)(`div`, {
                    className: `ltr-card-title`,
                    children: `Monthly volume`
                }), (0, Z.jsx)(`div`, {
                    style: {
                        display: `flex`,
                        flexDirection: `column`,
                        gap: 9
                    },
                    children: e.monthly.map(e => (0, Z.jsxs)(`div`, {
                        className: `ltr-ins-mrow`,
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            gap: 10,
                            fontSize: 12
                        },
                        children: [(0, Z.jsx)(`span`, {
                            style: {
                                width: 52,
                                fontWeight: 700,
                                color: `var(--ink-muted)`
                            },
                            children: e.month.slice(2)
                        }), (0, Z.jsx)(ie, {
                            pct: e.generated / a * 100,
                            w: 300
                        }), (0, Z.jsx)(`b`, {
                            children: e.generated
                        })]
                    }, e.month))
                }), (0, Z.jsx)(`div`, {
                    className: `ltr-card-title`,
                    style: {
                        marginTop: 14
                    },
                    children: `Request → release TAT by type`
                }), (0, Z.jsx)(`div`, {
                    className: `ltr-tbl`,
                    children: (0, Z.jsxs)(`table`, {
                        children: [(0, Z.jsx)(`thead`, {
                            children: (0, Z.jsxs)(`tr`, {
                                children: [(0, Z.jsx)(`th`, {
                                    style: {
                                        padding: `7px 10px`,
                                        textAlign: `left`
                                    },
                                    children: `Letter type`
                                }), (0, Z.jsx)(`th`, {
                                    style: {
                                        padding: `7px 10px`,
                                        textAlign: `right`
                                    },
                                    children: `Avg TAT`
                                })]
                            })
                        }), (0, Z.jsx)(`tbody`, {
                            children: e.tat_by_type.slice(0, 5).map(e => (0, Z.jsxs)(`tr`, {
                                children: [(0, Z.jsx)(`td`, {
                                    style: {
                                        padding: `7px 10px`
                                    },
                                    children: e.letter_type
                                }), (0, Z.jsx)(`td`, {
                                    style: {
                                        padding: `7px 10px`,
                                        textAlign: `right`
                                    },
                                    children: e.avg_tat_days == null ? `—` : `${e.avg_tat_days}d`
                                })]
                            }, e.letter_type))
                        })]
                    })
                })]
            })]
        })]
    })
}
var Qn = [{
    k: `hub`,
    label: `Hub`
}, {
    k: `gen`,
    label: `Generate`
}, {
    k: `req`,
    label: `Letter Requests`
}, {
    k: `set`,
    label: `Settings`
}, {
    k: `ins`,
    label: `Insights`
}];

function $n() {
    let [e, t] = (0, Y.useState)(`hub`), n = oe({
        status: `pending`,
        pageSize: 1
    }).data ? .count ? ? 0;
    return (0, Z.jsxs)(`div`, {
        className: `role-panel active`,
        id: `let-admin`,
        children: [(0, Z.jsxs)(`div`, {
            className: `ltr-hdr`,
            children: [(0, Z.jsxs)(`div`, {
                className: `ltr-hdr-top`,
                children: [(0, Z.jsx)(`h2`, {
                    children: `Letters`
                }), (0, Z.jsx)(`span`, {
                    className: `ltr-pill`,
                    children: `Letter Studio`
                }), (0, Z.jsx)(`span`, {
                    className: `chip ci`,
                    style: {
                        marginLeft: `auto`
                    },
                    title: `All letters render on your company letterhead and are released as protected PDFs`,
                    children: `🔒 Protected PDF output`
                })]
            }), (0, Z.jsx)(`p`, {
                className: `ltr-tag`,
                children: `Generate, personalize and release every employee letter — manually, in bulk, or with Kai. Live preview as you type; zero blind generation.`
            }), (0, Z.jsx)(`div`, {
                className: `ltr-subtabs`,
                children: Qn.map(({
                    k: r,
                    label: i
                }) => (0, Z.jsxs)(`button`, {
                    type: `button`,
                    className: `ltr-stab ${e===r?`active`:``}`,
                    "data-k": r,
                    onClick: () => t(r),
                    children: [i, r === `req` ? (0, Z.jsx)(`span`, {
                        className: `chip cl`,
                        style: {
                            marginLeft: 4,
                            padding: `1px 7px`
                        },
                        id: `ltr-req-badge`,
                        children: n
                    }) : null]
                }, r))
            })]
        }), (0, Z.jsx)(`div`, {
            className: `ltr-screen ${e===`hub`?`active`:``}`,
            id: `ltr-hub`,
            children: e === `hub` ? (0, Z.jsx)(Le, {
                go: t
            }) : null
        }), (0, Z.jsx)(`div`, {
            className: `ltr-screen ${e===`gen`?`active`:``}`,
            id: `ltr-gen`,
            children: e === `gen` ? (0, Z.jsx)(Tn, {
                go: t
            }) : null
        }), (0, Z.jsx)(`div`, {
            className: `ltr-screen ${e===`req`?`active`:``}`,
            id: `ltr-req`,
            children: e === `req` ? (0, Z.jsx)(jn, {
                go: t
            }) : null
        }), (0, Z.jsx)(`div`, {
            className: `ltr-screen ${e===`set`?`active`:``}`,
            id: `ltr-set`,
            children: e === `set` ? (0, Z.jsx)(Ln, {
                go: t
            }) : null
        }), (0, Z.jsx)(`div`, {
            className: `ltr-screen ${e===`ins`?`active`:``}`,
            id: `ltr-ins`,
            children: e === `ins` ? (0, Z.jsx)(Zn, {}) : null
        })]
    })
}

function er() {
    return (0, Z.jsx)(_, {
        allow: [`admin`, `ceo`],
        to: `/letters`,
        children: (0, Z.jsx)($n, {})
    })
}
export {
    er as component
};