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
} from "./useSearch-6ERlZQp-.js";
import {
    n as i
} from "./useNavigate-BdPvFcYt.js";
import {
    t as a
} from "./react-dom-rMUovVdx.js";
import {
    n as o,
    s,
    t as c
} from "./client-CDgxSnfv.js";
import {
    M as l,
    j as u
} from "./useAuth-DkEkuI-s.js";
import {
    n as d
} from "./OrgLocaleProvider-DNA7X0rP.js";
import {
    n as f
} from "./Toast-3fL0CG5X.js";
import "./ui-DNbO7hJK.js";
import {
    t as p
} from "./cn-BtRqtsxU.js";
import {
    t as m
} from "./Modal-C3p2NS52.js";
import {
    n as h
} from "./use-pf-esi-C6GOz0sj.js";
import {
    n as g
} from "./anchors-4hyAoLnb.js";
import {
    Gr as _,
    Jr as v,
    Ur as y,
    er as b,
    go as x,
    ho as S,
    mo as ee,
    nr as C,
    rr as te,
    tr as ne
} from "./index-BxvwRR6o.js";
import {
    t as w
} from "./AddressFormFields-CJi0ZdkW.js";
import {
    C as re,
    D as ie,
    E as ae,
    O as oe,
    S as T,
    T as se,
    _ as E,
    a as ce,
    b as D,
    c as O,
    d as le,
    f as k,
    g as ue,
    h as de,
    i as fe,
    l as pe,
    m as A,
    n as me,
    o as he,
    p as ge,
    r as _e,
    s as j,
    t as ve,
    u as ye,
    v as be,
    w as M,
    x as xe,
    y as Se
} from "./hooks-BR6DqM2E.js";
import {
    n as Ce,
    t as we
} from "./schemas-BPQc29UC.js";
import {
    t as N
} from "./DirectorySkeleton-BPrqkcFh.js";
import {
    D as Te,
    d as Ee,
    l as P,
    m as De,
    n as F,
    o as Oe,
    u as ke
} from "./use-run-refresh-BZ-TEcMQ.js";
import {
    $t as Ae,
    A as je,
    At as Me,
    D as Ne,
    Dt as Pe,
    E as Fe,
    Et as Ie,
    F as I,
    Ft as Le,
    H as Re,
    Ht as L,
    I as R,
    It as z,
    K as ze,
    L as B,
    Lt as Be,
    M as Ve,
    Mt as He,
    N as Ue,
    Nt as We,
    O as V,
    Ot as Ge,
    P as Ke,
    Pt as qe,
    R as Je,
    Rt as Ye,
    S as Xe,
    St as H,
    Tt as Ze,
    Ut as Qe,
    Vt as $e,
    W as et,
    Wt as tt,
    Xt as nt,
    Zt as U,
    _ as rt,
    a as it,
    b as W,
    c as at,
    d as ot,
    f as st,
    g as ct,
    h as G,
    i as lt,
    j as ut,
    jt as dt,
    k as K,
    kt as ft,
    l as pt,
    m as mt,
    n as ht,
    o as gt,
    ot as _t,
    p as vt,
    pt as yt,
    q as bt,
    qt as xt,
    r as St,
    s as Ct,
    t as q,
    u as J,
    v as wt,
    w as Tt,
    wt as Et,
    x as Dt,
    y as Ot
} from "./company-draft-sync-DB_y1oRQ.js";
import {
    t as kt
} from "./HolidayFormModal-CnKjQpss.js";
import {
    n as At,
    t as jt
} from "./download-CRER4iYe.js";
import {
    t as Mt
} from "./KaiRunActivityStrip-DVrG8jtR.js";
import {
    a as Nt,
    i as Pt,
    n as Ft,
    r as It,
    t as Lt
} from "./WorkWeekGrid-DMd-3VBc.js";
var Y = e(t(), 1);

function Rt() {
    let e = r({
            strict: !1
        }),
        t = i(),
        n = (0, Y.useCallback)((e, n) => {
            t({
                to: `/onboarding`,
                search: {
                    tab: e.tab,
                    step: e.step
                },
                replace: n ? .replace ? ? !1
            })
        }, [t]);
    return {
        tab: e.tab ? ? `setup`,
        step: e.step,
        setSearch: n
    }
}
var zt = [{
        key: `import`,
        ic: `📥`,
        name: `Upload employees`,
        pct: `10%`,
        state: `done`,
        st: `1,000 imported`
    }, {
        key: `attendance`,
        ic: `🕐`,
        name: `Configure attendance`,
        pct: `20%`,
        state: `done`,
        st: `Shifts & calendar set`
    }, {
        key: `payroll`,
        ic: `💸`,
        name: `Configure payroll`,
        pct: `40%`,
        state: `active`,
        st: `Structure ready`
    }, {
        key: `payroll`,
        ic: `🎯`,
        name: `Run payroll preview`,
        pct: `80%`,
        state: `locked`,
        st: `Generate breakup`
    }, {
        key: `payroll`,
        ic: `🚀`,
        name: `Run first payroll`,
        pct: `100%`,
        state: `locked`,
        st: `Go live`
    }],
    Bt = [{
        n: `Company setup`,
        ic: `🏢`,
        pct: 100
    }, {
        n: `Employee data`,
        ic: `👥`,
        pct: 100
    }, {
        n: `Attendance`,
        ic: `🕐`,
        pct: 90
    }, {
        n: `Payroll`,
        ic: `💸`,
        pct: 55
    }, {
        n: `Integrations`,
        ic: `🔗`,
        pct: 25
    }],
    Vt = [{
        ic: `🖐️`,
        n: `Biometric devices`,
        d: `Sync punches from eSSL, Matrix, ZKTeco.`,
        state: `off`
    }, {
        ic: `✉️`,
        n: `Email / SMTP`,
        d: `Branded payslips & alerts.`,
        state: `off`
    }, {
        ic: `💬`,
        n: `WhatsApp`,
        d: `Payslips & approvals on WhatsApp.`,
        state: `off`
    }],
    Ht = [
        [`todo`, `To do`, ``],
        [`doing`, `In progress`, `c-doing`],
        [`done`, `Done`, `c-done`]
    ],
    Ut = [{
        n: `Kickoff & discovery`,
        ic: `🎬`,
        start: 0,
        span: 1,
        status: `done`
    }, {
        n: `Data migration`,
        ic: `📦`,
        start: 0,
        span: 2,
        status: `done`
    }, {
        n: `Payroll configuration`,
        ic: `💸`,
        start: 1,
        span: 2,
        status: `doing`
    }, {
        n: `Attendance & biometric`,
        ic: `🕐`,
        start: 1,
        span: 2,
        status: `doing`
    }, {
        n: `Parallel payroll run`,
        ic: `🔁`,
        start: 3,
        span: 1,
        status: `todo`
    }, {
        n: `Admin training`,
        ic: `🎓`,
        start: 3,
        span: 1,
        status: `mile`
    }, {
        n: `Employee training`,
        ic: `👥`,
        start: 4,
        span: 1,
        status: `mile`
    }, {
        n: `Go-live`,
        ic: `🚀`,
        start: 4,
        span: 1,
        status: `mile`
    }, {
        n: `Hypercare support`,
        ic: `🛟`,
        start: 5,
        span: 1,
        status: `todo`
    }],
    Wt = [{
        t: `Recommendation engine`,
        d: `Best setup sequence from similar companies.`
    }, {
        t: `Industry benchmark engine`,
        d: `Recommended pay structures & policies.`
    }, {
        t: `Predictive onboarding`,
        d: `Predict modules & integrations before you ask.`
    }],
    Gt = [{
        key: `aisetup`,
        label: `✦ AI Setup`
    }, {
        key: `hub`,
        label: `Hub`
    }, {
        key: `journey`,
        label: `Journey`
    }, {
        key: `guided`,
        label: `Guided`
    }, {
        key: `rewards`,
        label: `Rewards`
    }, {
        key: `company`,
        label: `Company`
    }, {
        key: `activation`,
        label: `Activation`
    }],
    X = n();

function Kt({
    pct: e,
    size: t = 130,
    gid: n
}) {
    let r = (0, Y.useId)().replace(/:/g, ``);
    n ? ? = `oRing-${r}`;
    let i = t >= 120 ? 11 : 9,
        a = t / 2 - i,
        o = t / 2,
        s = 2 * Math.PI * a,
        c = s * (1 - e / 100);
    return (0, X.jsxs)(`svg`, {
        width: t,
        height: t,
        viewBox: `0 0 ${t} ${t}`,
        children: [(0, X.jsx)(`circle`, {
            cx: o,
            cy: o,
            r: a,
            fill: `none`,
            stroke: `rgba(0,0,0,.08)`,
            strokeWidth: i
        }), (0, X.jsx)(`circle`, {
            cx: o,
            cy: o,
            r: a,
            fill: `none`,
            stroke: `url(#${n})`,
            strokeWidth: i,
            strokeLinecap: `round`,
            strokeDasharray: s,
            strokeDashoffset: c
        }), (0, X.jsx)(`defs`, {
            children: (0, X.jsxs)(`linearGradient`, {
                id: n,
                x1: `0`,
                y1: `0`,
                x2: `1`,
                y2: `1`,
                children: [(0, X.jsx)(`stop`, {
                    offset: `0`,
                    stopColor: `var(--accent, #5B5BFF)`
                }), (0, X.jsx)(`stop`, {
                    offset: `1`,
                    stopColor: `var(--accent-2, #8A4DFF)`
                })]
            })
        })]
    })
}

function qt({
    steps: e,
    current: t,
    companyName: n = `there`,
    onSelect: r,
    untick: i = []
}) {
    return (0, X.jsxs)(`div`, {
        className: `onb-wiz`,
        style: {
            display: `block`
        },
        children: [(0, X.jsxs)(`div`, {
            className: `onb-wiz-h`,
            children: [`Welcome, `, n, `! Let’s onboard your team in minutes 🚀`]
        }), (0, X.jsx)(`div`, {
            className: `onb-wiz-sub`,
            children: `Just upload your employee data — our AI will structure, validate, and set everything up for you.`
        }), (0, X.jsx)(`div`, {
            className: `onb-wsteps`,
            children: e.map((n, a) => {
                let o = (n.status === `completed` || a < t) && !i.includes(n.key),
                    s = a > 0 && e[a - 1].status === `completed` && !i.includes(e[a - 1].key),
                    c = o ? `done` : a === t ? `active` : ``;
                return (0, X.jsxs)(Y.Fragment, {
                    children: [a > 0 && (0, X.jsx)(`div`, {
                        className: p(`onb-wline`, (a <= t || s) && `fill`)
                    }), (0, X.jsxs)(`div`, {
                        className: p(`onb-wstep`, c),
                        role: `button`,
                        tabIndex: 0,
                        "aria-current": a === t ? `step` : void 0,
                        "aria-label": `Step ${a+1}: ${n.label}`,
                        onClick: () => r ? .(a),
                        onKeyDown: e => {
                            (e.key === `Enter` || e.key === ` `) && (e.preventDefault(), r ? .(a))
                        },
                        children: [(0, X.jsx)(`div`, {
                            className: `onb-wcirc`,
                            children: o ? `✓` : a + 1
                        }), (0, X.jsx)(`div`, {
                            className: `onb-wlabel`,
                            children: n.label
                        })]
                    })]
                }, n.key)
            })
        })]
    })
}

function Jt({
    company: e
}) {
    let {
        formatNumber: t
    } = d();
    return (0, X.jsxs)(`div`, {
        style: {
            display: `flex`,
            gap: 8,
            flexWrap: `wrap`,
            alignItems: `center`,
            marginBottom: 16,
            padding: `10px 0`,
            borderBottom: `1px solid var(--edge)`
        },
        children: [(0, X.jsxs)(`span`, {
            className: `onb-meta-pill`,
            children: [`🏢 `, (0, X.jsx)(`b`, {
                children: e.name
            })]
        }), (0, X.jsx)(`span`, {
            className: `onb-meta-pill`,
            children: e.industry
        }), (0, X.jsxs)(`span`, {
            className: `onb-meta-pill`,
            children: [`👥 SMB · `, t(e.headcount, 0)]
        }), (0, X.jsxs)(`span`, {
            className: `onb-meta-pill`,
            children: [`📍 `, e.state ? `${e.state}, ` : ``, e.country, ` · `, e.timezone]
        })]
    })
}
var Yt = e(a(), 1);

function Xt(e, t) {
    let [n, r] = (0, Y.useState)(!1);
    return {
        isDragging: n,
        openPicker: (0, Y.useCallback)(() => {
            e.current ? .click()
        }, [e]),
        onChange: (0, Y.useCallback)(e => {
            let n = e.target.files ? .[0];
            n && t(n), e.target.value = ``
        }, [t]),
        onDrop: (0, Y.useCallback)(e => {
            e.preventDefault(), r(!1);
            let n = e.dataTransfer.files ? .[0];
            n && t(n)
        }, [t]),
        onDragOver: (0, Y.useCallback)(e => {
            e.preventDefault(), r(!0)
        }, []),
        onDragLeave: (0, Y.useCallback)(() => r(!1), [])
    }
}
var Zt = `linear-gradient(90deg,#002EFF 0%,#7B00FF 24%,#CD00FF 77%,#0933CC 100%)`;

function Qt({
    open: e,
    title: t = `AI is processing your data…`,
    subtitle: n
}) {
    return e ? (0, X.jsxs)(`div`, {
        role: `dialog`,
        "aria-modal": `true`,
        "aria-busy": `true`,
        style: {
            position: `fixed`,
            inset: 0,
            zIndex: 1e3,
            display: `flex`,
            alignItems: `center`,
            justifyContent: `center`,
            background: `rgba(15,18,30,.42)`,
            backdropFilter: `blur(6px)`
        },
        children: [(0, X.jsx)(`style`, {
            children: `
        @keyframes aiOrbPulse { 0%,100% { transform: scale(1); opacity: .9 } 50% { transform: scale(1.14); opacity: 1 } }
        @keyframes aiOrbSpin { to { transform: rotate(360deg) } }
        @keyframes aiDots { 0%,80%,100% { opacity: .25 } 40% { opacity: 1 } }
        @keyframes aiBarSlide { 0% { transform: translateX(-100%) } 100% { transform: translateX(320%) } }
        @keyframes aiTextShimmer { 0% { background-position: 0% } 100% { background-position: 200% } }
      `
        }), (0, X.jsxs)(`div`, {
            style: {
                width: 420,
                maxWidth: `90vw`,
                textAlign: `center`,
                padding: `40px 32px`,
                borderRadius: 22,
                background: `var(--glass-strong)`,
                border: `1px solid var(--edge)`,
                boxShadow: `var(--drop-lg)`,
                backdropFilter: `blur(20px)`
            },
            children: [(0, X.jsxs)(`div`, {
                style: {
                    position: `relative`,
                    width: 76,
                    height: 76,
                    margin: `0 auto 20px`
                },
                children: [(0, X.jsx)(`div`, {
                    style: {
                        position: `absolute`,
                        inset: 0,
                        borderRadius: `50%`,
                        background: `conic-gradient(from 0deg,#002EFF,#7B00FF,#CD00FF,#0933CC,#002EFF)`,
                        animation: `aiOrbSpin 2.4s linear infinite`,
                        maskImage: `radial-gradient(farthest-side,transparent calc(100% - 6px),#000 calc(100% - 5px))`,
                        WebkitMaskImage: `radial-gradient(farthest-side,transparent calc(100% - 6px),#000 calc(100% - 5px))`
                    }
                }), (0, X.jsx)(`div`, {
                    style: {
                        position: `absolute`,
                        inset: 14,
                        borderRadius: `50%`,
                        background: Zt,
                        animation: `aiOrbPulse 1.6s ease-in-out infinite`,
                        display: `flex`,
                        alignItems: `center`,
                        justifyContent: `center`,
                        fontSize: 26,
                        color: `#fff`
                    },
                    children: `✦`
                })]
            }), (0, X.jsx)(`div`, {
                style: {
                    fontSize: 17,
                    fontWeight: 800,
                    marginBottom: 8,
                    background: Zt,
                    backgroundSize: `200% auto`,
                    WebkitBackgroundClip: `text`,
                    backgroundClip: `text`,
                    color: `transparent`,
                    animation: `aiTextShimmer 3s linear infinite`
                },
                children: t
            }), n && (0, X.jsx)(`div`, {
                style: {
                    fontSize: 12.5,
                    color: `var(--ink-muted)`,
                    marginBottom: 18
                },
                children: n
            }), (0, X.jsx)(`div`, {
                style: {
                    height: 4,
                    borderRadius: 2,
                    background: `var(--edge)`,
                    overflow: `hidden`,
                    position: `relative`,
                    marginTop: 4
                },
                children: (0, X.jsx)(`div`, {
                    style: {
                        position: `absolute`,
                        top: 0,
                        left: 0,
                        height: `100%`,
                        width: `30%`,
                        borderRadius: 2,
                        background: Zt,
                        animation: `aiBarSlide 1.3s ease-in-out infinite`
                    }
                })
            }), (0, X.jsx)(`div`, {
                style: {
                    display: `flex`,
                    gap: 6,
                    justifyContent: `center`,
                    marginTop: 16
                },
                children: [0, 1, 2].map(e => (0, X.jsx)(`span`, {
                    style: {
                        width: 7,
                        height: 7,
                        borderRadius: `50%`,
                        background: `var(--accent)`,
                        animation: `aiDots 1.2s ease-in-out ${e*.18}s infinite`
                    }
                }, e))
            })]
        })]
    }) : null
}

function $t(e) {
    return JSON.parse(JSON.stringify(e))
}

function en(e) {
    let t = {};
    for (let [n, r] of Object.entries(e)) typeof r != `function` && (t[n] = r);
    return t
}

function tn(e, t) {
    let n = () => e.getState();
    return {
        snapshot: () => $t(en(n())),
        restore: t => e.setState(t),
        getState: () => en(n()),
        addItem: (e, t, r) => n().addItem(e, t, r),
        renameItem: (e, t, r) => n().renameItem(e, t, r),
        removeItem: (e, t) => n().removeItem(e, t),
        setDaysOff: e => n().setDaysOff(e),
        setWorkWeekGrid: e => n().setWorkWeekGrid(e),
        setAttendance: (e, t) => n().setAttendance(e, t),
        addLeaveType: (e, t, r) => n().addLeaveType(e, t, r),
        removeLeaveType: e => n().removeLeaveType(e),
        setLeave: (e, t, r) => n().setLeave(e, t, r),
        setLocationAddress: (e, t) => n().setLocationAddress(e, t),
        confirm: t
    }
}

function nn(e, t) {
    let n = () => e.getState();
    return {
        snapshot: () => $t(en(n())),
        restore: t => e.setState(t),
        getState: () => en(n()),
        setSetting: (e, t, r) => n().setSetting(e, t, r),
        setPayCycle: (e, t) => n().setPayCycle(e, t),
        confirm: t
    }
}

function rn({
    context: e,
    title: t = `Ask Kai about this`,
    className: n = `onb-kmini`
}) {
    return (0, X.jsx)(`button`, {
        type: `button`,
        className: n,
        title: t,
        "aria-label": t,
        onClick: () => {
            let t = Te.getState();
            t.setOpen(!0), t.send(e)
        },
        children: `✦`
    })
}

function an(e) {
    let t = e.split(`
`)[0].replace(/\.$/, ``).trim(),
        n = /^(.+?) turned (on|off)$/i.exec(t);
    return n ? `${n[1]} is back ${n[2].toLowerCase()===`on`?`off`:`on`}` : t ? `"${t}" is taken back` : `the change is taken back`
}

function on({
    className: e = `btn bs bsm`,
    section: t
}) {
    return tt(e => t ? [...e.stack].reverse().find(e => e.section === t) : e.stack[e.stack.length - 1]) ? (0, X.jsx)(`button`, {
        type: `button`,
        className: e,
        onClick: () => {
            let e = tt.getState(),
                n = t ? e.undoLastIn(t) : e.undoLast();
            if (n === null) return;
            let r = bt.getState();
            R(`edit`, `You undid Kai's last change — ${an(n)}.`, r.active ? .runId ? ? r.liveRunId ? ? null)
        },
        children: `↶ Undo Kai changes`
    }) : null
}
var sn = 25,
    cn = [
        [/phone|contact|mobile/i, [`Contact Number`], `phone number`],
        [/e-?mail/i, [`Official Email ID`], `email`],
        [/joining|\bdoj\b/i, [`Date of Joining(DD/MM/YYYY)`, `Date of Joining`], `joining date`],
        [/birth|\bdob\b/i, [`DOB(DD/MM/YYYY)`, `Date of Birth`], `date of birth`],
        [/\bpan\b/i, [`Pan Card`], `PAN`],
        [/aadh?aar/i, [`Aadhaar Card`], `Aadhaar number`],
        [/employee ?id|emp ?id|emp(?:loyee)? ?(?:no|number|code)/i, [`Employee ID`], `employee ID`],
        [/department/i, [`Department`], `department`],
        [/designation/i, [`Designation`], `designation`],
        [/ctc|salary/i, [`Annual CTC`], `CTC`],
        [/first name/i, [`First Name`], `first name`]
    ],
    ln = /already (?:in use|exists?|taken|used|registered)|duplicate|not unique/i;

function un(e) {
    let t = [],
        n = [],
        r = [];
    for (let i of e.split(/(?<=[.;])\s+|\n+/).filter(e => e.trim()))
        for (let [e, a, o] of cn) {
            if (!e.test(i)) continue;
            r.push(...a);
            let s = ln.test(i) ? t : n;
            !s.includes(o) && !t.includes(o) && !n.includes(o) && s.push(o)
        }
    return {
        cols: r,
        words: [...t, ...n],
        dup: t,
        bad: n
    }
}
var dn = e => e.length <= 1 ? e.join(``) : `${e.slice(0,-1).join(`, `)} and ${e[e.length-1]}`;

function fn(e) {
    let {
        dup: t,
        bad: n
    } = un(e), r = [t.length ? `their ${dn(t)} ${t.length===1?`is`:`are`} already used by another employee` : ``, n.length ? `their ${dn(n)} couldn't be read` : ``].filter(Boolean);
    return r.length ? r.join(`, and `) : `some of their details couldn't be read`
}

function pn(e, t) {
    return `${e||`One person`} wasn't added — ${fn(t)}.`
}
var mn = new Set,
    hn = e => `kai:imported:${e}`;

function gn(e) {
    try {
        sessionStorage.setItem(hn(e), `1`)
    } catch {}
}
var _n = e => `kai:import-job:${e}`;

function vn(e) {
    try {
        return sessionStorage.getItem(_n(e))
    } catch {
        return null
    }
}
var yn = e => `kai:failed-rows:${e}`;

function bn(e, t) {
    try {
        t ? .length ? sessionStorage.setItem(yn(e), JSON.stringify(t)) : sessionStorage.removeItem(yn(e))
    } catch {}
}

function xn(e) {
    try {
        let t = sessionStorage.getItem(yn(e)),
            n = t ? JSON.parse(t) : null;
        return Array.isArray(n) ? n : null
    } catch {
        return null
    }
}
var Sn = e => `kai:emp-draft:${e}`;

function Cn(e, t) {
    try {
        t ? localStorage.setItem(Sn(e), JSON.stringify(t)) : localStorage.removeItem(Sn(e))
    } catch {}
}

function wn(e) {
    try {
        let t = localStorage.getItem(Sn(e)),
            n = t ? JSON.parse(t) : null;
        return n && (n.screen === `map` || n.screen === `review`) ? n : null
    } catch {
        return null
    }
}
var Tn = e => `kai:emp-draft-open:${e}`;

function En(e) {
    try {
        return sessionStorage.getItem(hn(e)) === `1`
    } catch {
        return !1
    }
}

function Dn(e, t) {
    window.dispatchEvent(new CustomEvent(`kai:commit-employees-result`, {
        detail: {
            done: e,
            reason: t
        }
    }))
}
var On = `/ai/onboarding/run-sheet-upload/`,
    kn = {
        value: ``,
        label: `Skip this field`
    },
    An = {
        Gender: [``, `Male`, `Female`, `Transgender`],
        "Employee Status": [``, `Active`, `Inactive`]
    },
    jn = [`Employee ID`, `employee_id`, `Emp ID`],
    Mn = new Set([`sl_no`, `normalized_df_for_payroll`]),
    Nn = `No reason was returned for this row. Check its details and upload it again.`;

function Pn(e) {
    return /^[+-]?[\d\s().-]*$/.test(e) ? e : /^[=+\-@\t\r]/.test(e) ? `'${e}` : e
}
var Fn = {
    P: {
        label: `Processing`,
        cls: `cl`
    },
    C: {
        label: `Done`,
        cls: `cp`
    },
    U: {
        label: `Updated`,
        cls: `cp`
    },
    W: {
        label: `Done with warning`,
        cls: `cl`
    },
    F: {
        label: `Failed`,
        cls: `ca`
    },
    S: {
        label: `Skipped`,
        cls: `ci`
    }
};

function In({
    text: e
}) {
    let [t, n] = (0, Y.useState)(null);
    return (0, X.jsxs)(X.Fragment, {
        children: [(0, X.jsx)(`span`, {
            style: {
                cursor: `help`,
                fontSize: 13,
                lineHeight: 1,
                opacity: .8
            },
            onMouseEnter: e => {
                let t = e.currentTarget.getBoundingClientRect();
                n({
                    x: t.left + t.width / 2,
                    y: t.top
                })
            },
            onMouseLeave: () => n(null),
            children: `ⓘ`
        }), t && Yt.createPortal((0, X.jsx)(`div`, {
            style: {
                position: `fixed`,
                left: t.x,
                top: t.y - 8,
                transform: `translate(-100%, -100%)`,
                background: `#1e1e2e`,
                color: `#fff`,
                fontSize: 11,
                padding: `4px 8px`,
                borderRadius: 4,
                maxWidth: 300,
                whiteSpace: `normal`,
                zIndex: 99999,
                pointerEvents: `none`,
                boxShadow: `0 2px 8px rgba(0,0,0,.2)`
            },
            children: e
        }), document.body)]
    })
}

function Z(e, t) {
    let n = e[t];
    return n && typeof n == `object` && `value` in n ? String(n.value ? ? ``) : n == null ? `` : String(n)
}

function Ln(e, t) {
    let n = e[t];
    return n && typeof n == `object` && `ai_recommendation` in n ? String(n.ai_recommendation ? ? ``) : ``
}

function Rn(e, t) {
    let n = e[t];
    return n && typeof n == `object` && `error` in n ? String(n.error ? ? ``) : ``
}

function zn(e, t) {
    return e.find(e => Number(Z(e, `sl_no`)) === t) || (e.some(e => Z(e, `sl_no`)) ? void 0 : e[t - 1])
}

function Bn(e) {
    let t = {};
    for (let n of Object.keys(e)) {
        if (n === `sl_no`) {
            let r = Number(Z(e, n));
            r > 0 && (t[n] = r);
            continue
        }
        if (n === `normalized_df_for_payroll`) {
            t[n] = e[n];
            continue
        }
        t[n] = Z(e, n)
    }
    return t
}
var Q = `kai:describe-draft`;

function Vn(e) {
    try {
        let t = sessionStorage.getItem(Q),
            n = t ? JSON.parse(t) : null;
        return n ? .run && n.run !== e ? (sessionStorage.removeItem(Q), null) : n && Array.isArray(n.columns) && Array.isArray(n.rows) && n.rows.length > 0 ? n : null
    } catch {
        return null
    }
}

function Hn(e) {
    try {
        e && e.rows.length > 0 ? sessionStorage.setItem(Q, JSON.stringify(e)) : sessionStorage.removeItem(Q)
    } catch {}
}
var Un = `kai:fix-intake`;

function Wn() {
    try {
        let e = sessionStorage.getItem(Un);
        return e && sessionStorage.removeItem(Un), e || null
    } catch {
        return null
    }
}

function Gn(e) {
    let t = typeof e == `string` ? e.trim() : ``;
    return /^[=@]/.test(t) || /^\+(?!\d)/.test(t) || /^-(?![\d.])/.test(t)
}
var Kn = {
    first_missing: `First name is missing`,
    last_missing: `Last name is missing`,
    name_formula: `Name isn't a valid name (it starts with = + - or @)`,
    first_long: `First name is longer than 50 characters`,
    last_long: `Last name is longer than 50 characters`,
    no_contact: `No email or phone number`,
    bad_email: `Email isn't a valid address`,
    dupe_id: `Employee ID is used twice`,
    dupe_email: `Email is used twice`,
    bad_status: `Employee Status isn't Active, Yet to join or Inactive`
};

function qn(e) {
    let t = new Map,
        n = (e, n) => {
            let r = t.get(e);
            r ? r.push(n) : t.set(e, [n])
        },
        r = (e, t) => Z(e, t).trim(),
        i = new Map,
        a = new Map;
    return e.forEach((e, t) => {
        let o = t + 1;
        for (let [t, i, a] of [
                [`First Name`, `First name`, `first`],
                [`Middle Name`, `Middle name`, ``],
                [`Last Name`, `Last name`, `last`]
            ]) {
            let s = r(e, t);
            s ? /^[=+\-@]/.test(s) ? n(o, {
                field: t,
                kind: `name_formula`,
                reason: `${i} "${s.slice(0,30)}" isn't a valid name`,
                chat: `${i} isn't a valid name (it starts with = + - or @)`
            }) : a && s.length > 50 && n(o, {
                field: t,
                kind: `${a}_long`,
                reason: `${i} is longer than 50 characters`,
                chat: `${i} is longer than 50 characters`
            }) : a && n(o, {
                field: t,
                kind: `${a}_missing`,
                reason: `${i} is missing`,
                chat: `${i} is missing`
            })
        }
        let s = Gn(r(e, `Official Email ID`)) ? `` : r(e, `Official Email ID`),
            c = Gn(r(e, `Contact Number`)) ? `` : r(e, `Contact Number`);
        !s && !c && n(o, {
            field: `Official Email ID`,
            kind: `no_contact`,
            reason: `Needs an official email or a phone number`,
            chat: `Needs an official email or a phone number`
        }), s && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s) && n(o, {
            field: `Official Email ID`,
            kind: `bad_email`,
            reason: `Email "${s.slice(0,60)}" isn't a valid address`,
            chat: `Email isn't a valid address`
        });
        let l = r(e, `Employee Status`).toLowerCase();
        l && !Gn(l) && ![`active`, `yet to join`, `inactive`].includes(l) && n(o, {
            field: `Employee Status`,
            kind: `bad_status`,
            reason: `Employee Status "${r(e,`Employee Status`).slice(0,30)}" isn't Active, Yet to join or Inactive`,
            chat: `Employee Status isn't Active, Yet to join or Inactive`
        });
        let u = Gn(r(e, `Employee ID`)) ? `` : r(e, `Employee ID`).toLowerCase();
        if (u) {
            let t = i.get(u);
            t ? n(o, {
                field: `Employee ID`,
                kind: `dupe_id`,
                reason: `Employee ID ${r(e,`Employee ID`)} is also on row ${t}`,
                chat: `Employee ID is also used on row ${t}`
            }) : i.set(u, o)
        }
        if (s) {
            let e = a.get(s.toLowerCase());
            e ? n(o, {
                field: `Official Email ID`,
                kind: `dupe_email`,
                reason: `Email ${s.slice(0,60)} is also on row ${e}`,
                chat: `Email is also used on row ${e}`
            }) : a.set(s.toLowerCase(), o)
        }
    }), t
}

function Jn(e, t) {
    let n = new Map;
    for (let [e, r] of [...t.entries()].sort((e, t) => e[0] - t[0]))
        for (let t of r) {
            let r = n.get(t.kind) ? ? {
                rows: [],
                one: t.reason
            };
            r.rows.includes(e) || r.rows.push(e), n.set(t.kind, r)
        }
    let r = [...n.entries()].sort((e, t) => e[1].rows[0] - t[1].rows[0]).map(([e, t]) => ({
        why: t.rows.length === 1 ? t.one : Kn[e] ? ? t.one,
        rows: t.rows
    }));
    return {
        total: e,
        ready: e - t.size,
        held: t.size,
        groups: r
    }
}
var Yn = new Set([0, 15, 30, 45, 60, 75, 90, 120, 150, 180]),
    Xn = `kai:start-describe`;

function Zn() {
    try {
        return sessionStorage.getItem(Xn) === `1`
    } catch {
        return !1
    }
}

function Qn() {
    try {
        sessionStorage.removeItem(Xn)
    } catch {}
}

function $n({
    onSkip: e,
    onContinue: t,
    onOwnFooter: n,
    stepNo: r = 1,
    stepCount: i = 3
}) {
    let [a, s] = (0, Y.useState)(`add`), [c, l] = (0, Y.useState)(!1), [u, d] = (0, Y.useState)(!1), [p, m] = (0, Y.useState)(!1), [h, _] = (0, Y.useState)(!1);
    (0, Y.useEffect)(() => {
        h && Qn()
    }, [h]);
    let [v, y] = (0, Y.useState)(null), [b, x] = (0, Y.useState)(null), [S, ee] = (0, Y.useState)([]), [C, te] = (0, Y.useState)({}), [ne, w] = (0, Y.useState)({}), [re, ae] = (0, Y.useState)({}), [T, se] = (0, Y.useState)(null), [E, ce] = (0, Y.useState)(!1), [D, O] = (0, Y.useState)([]), k = (0, Y.useRef)([]);
    (0, Y.useEffect)(() => {
        k.current = D
    }, [D]);
    let [ue, pe] = (0, Y.useState)([]), [A, he] = (0, Y.useState)(null), [ge, _e] = (0, Y.useState)(``), [j, ve] = (0, Y.useState)(``), [be, xe] = (0, Y.useState)(``), [we, Ee] = (0, Y.useState)(!1), [P, De] = (0, Y.useState)([]), [F, Oe] = (0, Y.useState)(``), [ke, Ae] = (0, Y.useState)(1), [Pe, Fe] = (0, Y.useState)({
        col: null,
        dir: 1
    }), I = ie(), Re = Se(), Be = fe(), Ve = ut(), V = Ue(), Je = (0, Y.useRef)(!1), Ye = M(), Xe = me(), H = le(), Qe = ye(), {
        toast: tt
    } = f(), nt = !!Ue(), U = (0, Y.useCallback)(e => {
        nt && e.variant === `success` || tt(e)
    }, [nt, tt]), {
        data: it
    } = oe();
    (0, Y.useEffect)(() => (n ? .(a !== `add`), () => n ? .(!1)), [a, n]);
    let {
        data: W
    } = de(p ? A : null), at = (0, Y.useMemo)(() => {
        let e = new Map;
        return (W ? .row_statuses ? ? []).forEach(t => {
            let n = t.error_logs ? .trim() || (t.status === `F` ? Nn : ``);
            e.set(t.row_number, {
                status: t.status,
                error: n
            })
        }), e
    }, [W]), ot = (0, Y.useMemo)(() => (W ? .row_statuses ? ? []).filter(e => e.status === `F`).map(e => e.row_number), [W]), st = (0, Y.useMemo)(() => (W ? .row_statuses ? ? []).filter(e => e.status === `W`).map(e => e.row_number), [W]), lt = !!W ? .processed && (W ? .row_statuses ? .length ? ? 0) > 0, K = (0, Y.useMemo)(() => lt ? (W ? .row_statuses ? ? []).filter(e => e.status === `F`) : [], [lt, W]), pt = (0, Y.useRef)(!1);
    (0, Y.useEffect)(() => {
        let e = it ? .onboarding_import;
        e && !pt.current && !p && (pt.current = !0, he(e.task_id), m(!0), s(`review`))
    }, [it ? .onboarding_import, p]), (0, Y.useEffect)(() => {
        if (p && D.length === 0 && W ? .row_statuses ? .length) {
            let e = W.row_statuses.filter(e => e.row_data && Object.keys(e.row_data).length > 0).map(e => ({ ...e.row_data,
                sl_no: e.row_number
            }));
            if (e.length > 0) {
                O(e);
                let t = e => {
                    let t = Le.indexOf(e);
                    return t < 0 ? Le.length : t
                };
                pe(Object.keys(e[0]).filter(e => !Mn.has(e)).sort((e, n) => t(e) - t(n)))
            }
        }
    }, [p, D.length, W]);
    let mt = (0, Y.useMemo)(() => {
            let e = e => e.filter(e => e !== `Special Allowance`);
            if (ue.length) return e(ue);
            let t = D[0];
            return t ? e(Object.keys(t).filter(e => !Mn.has(e))) : []
        }, [ue, D]),
        ht = (0, Y.useCallback)(() => {
            let e = new Map((W ? .row_statuses ? ? []).map(e => [e.row_number, e])),
                t = [...ot, ...st].sort((e, t) => e - t).map(t => {
                    let n = e.get(t) ? .row_data,
                        r = (n && Object.keys(n).length > 0 ? n : D[t - 1]) ? ? {},
                        i = at.get(t),
                        a = i ? .status === `W` ? `Created with warning` : `Failed`;
                    return [t, ...mt.map(e => Pn(Z(r, e))), a, Pn(i ? .error || Nn)]
                });
            At(`onboarding-failed-rows.csv`, jt([`Row No`, ...mt, `Status`, `Error Reason`], t))
        }, [W, ot, st, D, mt, at]),
        gt = (0, Y.useCallback)((e, t, n) => {
            Re.mutate({
                file_name: e,
                mappings: t,
                payroll_link_session_key: n
            }, {
                onSuccess: e => {
                    if (O(e.data ? ? []), pe(e.default_columns ? ? []), !e.data || e.data.length === 0) {
                        U({
                            title: `No data found`,
                            message: `Your file has no rows to onboard.`,
                            variant: `error`
                        }), s(`add`);
                        return
                    }
                    s(`review`)
                },
                onError: e => U({
                    title: `Processing failed`,
                    message: e instanceof Error ? e.message : `Could not process the file.`,
                    variant: `error`
                })
            })
        }, [Re, U]),
        _t = (0, Y.useCallback)((e, t = !1) => {
            y(e.file_name), x(e.payroll_link_session_key ? ? null), m(!1), he(null);
            let n = e.kai_mapping ? ? {};
            if (ae(n), ce(!1), e.mapping_model) {
                let t = e.custom_columns ? ? [],
                    r = e.mappings ? ? {},
                    i = { ...r
                    };
                for (let [e, r] of Object.entries(n)) r ? .source && t.includes(r.source) && (i[e] = r.source);
                ee(t), te(r), w(i), s(`map`), e.kai_mapping || U({
                    title: `File uploaded ✓`,
                    message: `Review the field mapping below.`,
                    variant: `success`
                })
            } else if (t) {
                let e = Ce.map(e => e.keys);
                ee(e), te({}), w(Object.fromEntries(e.map(e => [e, e]))), ae(Object.fromEntries(e.map(e => [e, {
                    source: e,
                    how: `exact`
                }]))), ce(!0), s(`map`)
            } else ee([]), te({}), w({}), gt(e.file_name, {}, e.payroll_link_session_key ? ? null)
        }, [gt, U]),
        vt = (0, Y.useCallback)(e => {
            if (Ne(e, `quick`)) return;
            let t = new FormData;
            t.append(`file`, e, e.name), b && t.append(`payroll_link_session_key`, b), I.mutate(t, {
                onSuccess: e => {
                    se(null), _t(e)
                },
                onError: e => U({
                    title: `Upload failed`,
                    message: e instanceof Error ? e.message : `Could not upload the file.`,
                    variant: `error`
                })
            })
        }, [I, b, _t, U]),
        {
            run: yt,
            observed: bt,
            enabled: xt
        } = Ke(),
        St = (0, Y.useRef)(V);
    St.current = V;
    let Ct = (0, Y.useMemo)(() => {
            let e = new Map;
            for (let t of yt ? .e2e ? .guide ? .needs_attention ? ? []) {
                let n = typeof t.target ? .row == `number` ? t.target.row : Number(/^Row (\d+)/.exec(t.text) ? .[1]);
                if (!n || t.step !== `employees`) continue;
                let r = e.get(n) ? ? {
                    error: !1,
                    fields: new Set,
                    text: []
                };
                r.error = r.error || t.severity === `error`, t.target ? .field && r.fields.add(String(t.target.field)), r.text.push(t.text), e.set(n, r)
            }
            return e
        }, [yt]),
        q = (0, Y.useMemo)(() => qn(D), [D]),
        J = (0, Y.useMemo)(() => {
            let e = new Map;
            for (let [t, n] of Ct) {
                if (n.error) continue;
                let r = D[t - 1];
                if (!r) continue;
                if (!n.fields.size) {
                    e.set(t, n);
                    continue
                }
                let i = [...n.fields].filter(e => !Z(r, z(e, mt) ? ? e).trim());
                i.length && e.set(t, { ...n,
                    fields: new Set(i)
                })
            }
            return e
        }, [Ct, D, mt]),
        wt = (0, Y.useRef)(q);
    wt.current = q, (0, Y.useEffect)(() => {
        if (p || !D.length) {
            et(null);
            return
        }
        let e = window.setTimeout(() => et({ ...Jn(D.length, q),
            noteRows: [...J.keys()].sort((e, t) => e - t)
        }), 200);
        return () => window.clearTimeout(e)
    }, [q, J, D.length, p]), (0, Y.useEffect)(() => () => et(null), []);
    let Tt = V ? yt ? .e2e ? .stage : void 0,
        Dt = yt ? .state === `completed` || yt ? .e2e ? .stage === `done`,
        Ot = V ? yt ? .e2e ? .cards.intake ? .filename : void 0,
        [kt, Mt] = (0, Y.useState)(!1),
        Nt = V ? yt ? .e2e ? .cards : void 0;
    (0, Y.useEffect)(() => {
        if (!V || p || !D.length) return;
        let e = G.getState().draft ? .structure ? ? Nt ? .company ? .structure;
        if (!e) return;
        let t = {
                department: (e.departments ? ? []).map(e => e.name),
                designation: e.designations ? ? [],
                grade: e.grades ? ? [],
                location: e.locations ? ? []
            },
            n = !1,
            r = D.map(e => {
                let r = e;
                for (let [i, a] of ct) {
                    if (!(a in e)) continue;
                    let o = rt(V, i, Z(e, a), t[i] ? ? []);
                    if (!o) continue;
                    r === e && (r = { ...e
                    });
                    let s = e[a];
                    r[a] = s && typeof s == `object` && `value` in s ? { ...s,
                        value: o
                    } : o, n = !0
                }
                return r
            });
        n && (O(r), k.current = r)
    }, [V, p, D, Nt ? .company]);
    let Pt = !!V && (En(V) || !!it ? .onboarding_import || !!Nt ? .importing && Nt.importing.status !== `pending` || (Nt ? .cp1_confirm ? .created ? ? 0) > 0),
        Ft = (0, Y.useRef)(null);
    (0, Y.useEffect)(() => {
        if (!V || Ft.current === V || p || h || Pt || a !== `add`) return;
        Ft.current = V;
        let e = wn(V);
        if (!e) {
            let e = !1;
            try {
                e = sessionStorage.getItem(Tn(V)) === `1`, sessionStorage.removeItem(Tn(V))
            } catch {}
            e && (U({
                title: `Your unsaved edits were lost`,
                message: `The sheet is open again as uploaded — check it before you save.`,
                variant: `error`
            }), R(`edit`, `Your unsaved edits to the employees were lost on reload — the sheet is back as uploaded`, V));
            return
        }
        mn.add(V), y(e.fileName), x(e.payrollSessionKey), se(e.kaiSheetName), ee(e.customColumns ? ? []), te(e.aiMappings ? ? {}), w(e.mapSel ? ? {}), ae(e.kaiMapping ? ? {}), ce(!!e.templateMatch), pe(e.defaultColumns ? ? []), O(e.previewRows ? ? []), k.current = e.previewRows ? ? [], s(e.screen)
    }, [V, p, h, Pt, a, U]);
    let It = V ? yt ? .e2e ? .source : void 0;
    (0, Y.useEffect)(() => {
        !V || !Ot || !h || p || Tt !== `intake` && Tt !== `cp1` || It !== `upload` && It !== `template` || (Hn(null), Qn(), _(!1), O([]), k.current = [], s(`add`))
    }, [V, Ot, Tt, It, h, p]), (0, Y.useEffect)(() => {
        !V || !Ot || Tt !== `intake` && Tt !== `cp1` || a !== `add` || p || h || Pt || mn.has(V) || (mn.add(V), Mt(!0), o(On, {
            method: `POST`,
            body: JSON.stringify({
                run_id: V
            })
        }).then(e => {
            let t = e && `file_name` in e ? e : e ? .data;
            if (!t ? .file_name) throw Error(`no file in the run-sheet upload`);
            se(Ot), _t(t, !0)
        }).catch(e => console.warn(`[kai sheet] run-sheet-upload failed`, e)).finally(() => Mt(!1)))
    }, [V, Ot, Tt, a, p, h, _t, Pt]);
    let Lt = (0, Y.useCallback)(() => {
            if (V) {
                Cn(V, null);
                try {
                    sessionStorage.removeItem(Tn(V))
                } catch {}
            }
        }, [V]),
        Rt = (0, Y.useRef)(null),
        zt = Xt(Rt, vt),
        Bt = (0, Y.useCallback)(() => {
            s(`add`), m(!1), y(null), x(null), ee([]), te({}), w({}), ae({}), se(null), ce(!1), nr(!1), O([]), k.current = [], _(!1), pe([]), he(null), Oe(``), Ae(1), Fe({
                col: null,
                dir: 1
            })
        }, []),
        Vt = (0, Y.useCallback)(() => {
            if (Bt(), V) {
                ln.current || bn(V, null);
                try {
                    sessionStorage.removeItem(_n(V))
                } catch {}
            }
            Lt(), Hn(null), Qe.mutate()
        }, [Bt, Qe, V, Lt]),
        Ht = (0, Y.useCallback)(() => {
            H().catch(e => {
                U({
                    title: `Download failed`,
                    message: e instanceof Error ? e.message : `Could not download the template.`,
                    variant: `error`
                })
            })
        }, [H, U]),
        Ut = (0, Y.useMemo)(() => Object.values(ne).filter(Boolean), [ne]),
        Wt = (0, Y.useCallback)((e, t) => {
            w(n => {
                let r = { ...n
                };
                for (let n of Object.keys(r)) n !== e && r[n] === t && t && (r[n] = ``);
                return r[e] = t, r
            })
        }, []),
        Gt = (0, Y.useRef)(ne);
    Gt.current = ne;
    let Kt = (0, Y.useCallback)(() => {
            if (!v) return `There is no sheet to read.`;
            let e = Gt.current;
            if (!e[`First Name`]) return U({
                title: `Field Mapping`,
                message: `First Name mapping is required`,
                variant: `error`
            }), `First Name needs a column first.`;
            if (!e[`Official Email ID`] && !e[`Contact Number`]) return U({
                title: `Field Mapping`,
                message: `Map either Email or Phone`,
                variant: `error`
            }), `Email or Phone needs a column first.`;
            let t = {};
            for (let [n, r] of Object.entries(e)) r && (t[n] = r);
            return gt(v, E && Object.entries(e).every(([e, t]) => t === e) ? {} : t, b), null
        }, [v, b, gt, U, E]),
        qt = (e, t, n, r) => {
            if (!V || (n ? ? ``).trim() === (r ? ? ``).trim()) return;
            let i = [Z(e, `First Name`), Z(e, `Last Name`)].filter(Boolean).join(` `).trim(),
                a = t.replace(/\(.*?\)/g, ``).trim().toLowerCase();
            R(`edit`, `You changed ${i?`${i}'s `:``}${a} to ${r}`, V, {
                who: i,
                field: a,
                before: n,
                after: r,
                step: `employees`
            })
        },
        Jt = (0, Y.useCallback)((e, t, n) => {
            O(r => r.map((r, i) => {
                if (i !== e) return r;
                let a = r[t],
                    o = a && typeof a == `object` && !a.retry ? { ...a,
                        value: n
                    } : {
                        value: n
                    };
                return { ...r,
                    [t]: o
                }
            }))
        }, []),
        Yt = (0, Y.useCallback)(e => {
            O(t => t.filter((t, n) => n !== e)), U({
                title: `Row removed`,
                message: ``,
                variant: `success`
            })
        }, [U]),
        Zt = (0, Y.useCallback)(() => {
            O(e => {
                let t = {};
                return mt.forEach(e => {
                    t[e] = {
                        value: ``
                    }
                }), [...e, t]
            }), U({
                title: `Row added`,
                message: `Fill it in below.`,
                variant: `success`
            })
        }, [mt, U]),
        $t = (0, Y.useCallback)((e, t) => {
            let n = Ln(D[e], t);
            n && Jt(e, t, n)
        }, [D, Jt]),
        en = (0, Y.useRef)([]),
        tn = (0, Y.useRef)(``),
        [nn, an] = (0, Y.useState)(0),
        cn = (0, Y.useRef)([]),
        ln = (0, Y.useRef)(!1),
        dn = (0, Y.useRef)(!1),
        hn = (0, Y.useCallback)(() => {
            if (!D.length) return U({
                title: `Add employees`,
                message: `Upload a sheet first.`,
                variant: `error`
            }), !1;
            let e = qn(D),
                t = D.filter((t, n) => !e.has(n + 1)),
                n = D.filter((t, n) => e.has(n + 1));
            if (!t.length) return U({
                title: `Review employees`,
                message: `Every row has something to fix before it can be added — a first name, an email or phone, a valid email, or an Employee ID / email used twice.`,
                variant: `error`
            }), !1;
            n.length && (en.current = n.map(e => Number(Z(e, `sl_no`)) ? e : { ...e,
                sl_no: D.indexOf(e) + 1
            }), cn.current = D.flatMap((t, n) => {
                let r = e.get(n + 1);
                return r ? [{
                    name: [Z(t, `First Name`), Z(t, `Last Name`)].map(e => e.trim()).filter(Boolean).join(` `) || `No name`,
                    row: ln.current && Number(Z(t, `sl_no`)) || n + 1,
                    why: r.map(e => e.chat).join(`; `)
                }] : []
            }), tn.current = [...new Set([...e.values()].flat().map(e => Kn[e.kind] ? ? e.chat))].map(e => e.charAt(0).toLowerCase() + e.slice(1)).join(`; `), an(n.length), O(t), k.current = t);
            let r = t.map(e => {
                let t = Bn(e);
                for (let e of Le) e in t || (t[e] = ``);
                for (let e of Object.keys(t)) Gn(t[e]) && (t[e] = ``);
                let n = String(t[`Probation Period`] ? ? ``).trim();
                return n && !Yn.has(Number(n)) && (t[`Probation Period`] = ``), t
            });
            if (h && r.some(e => String(e[`Annual CTC`] ? ? ``).trim())) {
                for (let e of r) {
                    if (e.normalized_df_for_payroll) continue;
                    let t = {};
                    for (let [n, r] of Object.entries(e)) n !== `New Employee ID` && n !== `normalized_df_for_payroll` && (t[n] = r);
                    t[`Full Name`] = [e[`First Name`], e[`Middle Name`], e[`Last Name`]].map(e => String(e ? ? ``).trim()).filter(Boolean).join(` `), e.normalized_df_for_payroll = t
                }
                let e = /^setup_wizard_payroll:c(\d+):/.exec(it ? .payroll_intent_id ? ? ``) ? .[1],
                    t = it ? .company_id ? ? (e ? Number(e) : null);
                t ? x(`setup_wizard_payroll:c${t}:${crypto.randomUUID()}`) : console.warn(`[describe payroll] no company id (/state company_id) — the salaries are not handed to the payroll step`)
            }
            let i = Ie(`employees`);
            return i ? (Be.mutate({
                data: r
            }, {
                onSettled: i,
                onSuccess: e => {
                    if (he(e.onboarding_task_id), Ve(e.onboarding_task_id), V) {
                        gn(V);
                        try {
                            sessionStorage.setItem(_n(V), e.onboarding_task_id)
                        } catch {}
                        bn(V, null), Cn(V, null);
                        try {
                            sessionStorage.removeItem(Tn(V))
                        } catch {}
                    }
                    dn.current = ln.current, nr(!1), Hn(null), m(!0), Je.current && (Je.current = !1, Dn(!0, `saved`));
                    let t = r.map(e => [e[`First Name`], e[`Last Name`]].map(e => String(e ? ? ``).trim()).filter(Boolean).join(` `));
                    R(`employees_saved`, `You saved ${r.length===1?t[0]||`1 employee`:`${r.length} employees (${B(t)})`} for import`, V), U({
                        title: `Onboarding started`,
                        message: `Employees are being added. Watch each row's status below.`,
                        variant: `success`
                    })
                },
                onError: e => {
                    Je.current && (Je.current = !1, Dn(!1, `save_failed`)), U({
                        title: `Onboarding failed`,
                        message: e instanceof Error ? e.message : `Could not onboard employees.`,
                        variant: `error`
                    })
                }
            }), !0) : (U({
                title: `Already saving`,
                message: Et,
                variant: `info`
            }), !1)
        }, [D, Be, U, Ve, h, it, V]),
        yn = (0, Y.useRef)(hn);
    (0, Y.useEffect)(() => {
        yn.current = hn
    }, [hn]);
    let Sn = (0, Y.useRef)([]);
    Sn.current = mt;
    let Q = (0, Y.useCallback)(() => {
            let e = Vn(St.current),
                t = (e ? .rows ? ? []).map(e => Object.fromEntries(Object.entries(e).map(([e, t]) => [e, {
                    value: t
                }])));
            m(!1), he(null), nr(!1), y(null), Oe(``), Ae(1), _(!0), pe(e ? .columns.length ? e.columns : qe), O(t), k.current = t, s(`review`)
        }, []),
        Xn = (0, Y.useRef)(!1);
    (0, Y.useEffect)(() => {
        Xn.current || xt && !bt || (Xn.current = !0, Vn(V) && Q())
    }, [Q, xt, bt, V]), (0, Y.useEffect)(() => {
        !h || p || Hn({
            run: V,
            columns: ue,
            rows: D.map(e => Object.fromEntries(Object.keys(e).filter(e => !Mn.has(e)).map(t => [t, Z(e, t)])))
        })
    }, [h, p, ue, D, V]), (0, Y.useEffect)(() => {
        let e = () => {
            Zn(), Q()
        };
        return Zn() && Q(), window.addEventListener(`kai:start-describe`, e), () => window.removeEventListener(`kai:start-describe`, e)
    }, [Q]);
    let $n = (0, Y.useCallback)(async e => {
        try {
            let t = await o(`/ai/onboarding/intake-preview/?run_id=${encodeURIComponent(e)}`),
                n = t ? .data ? ? [];
            if (n.length === 0) throw Error(`empty`);
            _(!1), Hn(null), O(n), pe(t ? .default_columns ? ? []), s(`review`), U({
                title: `Your sheet is open`,
                message: `Fix the cells marked in red, then click Save Changes. Kai takes it from there.`,
                variant: `success`
            })
        } catch {
            s(`add`), U({
                title: `Upload your sheet here`,
                message: `Kai couldn't reopen your sheet. Upload it again, then fix the rows below.`,
                variant: `error`
            })
        }
    }, [U]);
    (0, Y.useEffect)(() => {
        let e = e => {
                let t = Wn() ? ? e.detail ? ? null;
                t && $n(t)
            },
            t = Wn();
        return t && $n(t), window.addEventListener(Un, e), () => window.removeEventListener(Un, e)
    }, [$n]), (0, Y.useEffect)(() => {
        if (!V) return;
        let e = p ? `add` : a === `review` ? `review` : a === `map` ? `match` : null,
            t = null;
        if (p && W && !lt) {
            let e = W.row_statuses ? ? [],
                n = W.total_count || e.length,
                r = e.filter(e => e.status !== `P`).length,
                i = e.find(e => e.status === `P`) ? .row_data ? ? {},
                a = [Z(i, `First Name`), Z(i, `Last Name`)].map(e => e.trim()).filter(Boolean).join(` `);
            t = n ? `Adding ${a||`your employees`}… ${Math.min(r+1,n)} of ${n}` : `Adding your employees…`
        } else kt ? t = `Opening your sheet…` : Re.isPending && (t = `Reading the rows…`);
        $e({
            employees: e,
            live: t
        })
    }, [V, p, a, W, lt, kt, Re.isPending]), (0, Y.useEffect)(() => () => $e({
        employees: null,
        live: null
    }), []);
    let er = (0, Y.useRef)(null);
    (0, Y.useEffect)(() => {
        if (!V || !p || !A || !K.length && !nn || er.current === A || !lt && !K.length || (er.current = A, bn(V, [...K.map(e => zn(D, e.row_number) ? ? e.row_data ? ? {}), ...en.current]), $.current === A || !K.length)) return;
        let e = K.slice(0, 3).map(e => {
                let t = zn(D, e.row_number) ? ? e.row_data ? ? {};
                return pn([Z(t, `First Name`), Z(t, `Last Name`)].map(e => e.trim()).filter(Boolean).join(` `), e.error_logs ? ? ``)
            }),
            t = K.length > 3 ? ` ${K.length-3} more weren't added either.` : ``,
            n = K.every(e => {
                let t = un(e.error_logs ? ? ``);
                return t.dup.length > 0 && t.bad.length === 0
            });
        R(`edit`, `${e.join(` `)}${t} ${n?`Change`:`Fix`} ${K.length===1&&un(K[0].error_logs??``).words.length<=1?`it`:`them`} on the left and try again.`, V)
    }, [V, p, A, K, D, nn, lt]), (0, Y.useEffect)(() => () => $e({
        retryPending: !1,
        showFailed: !1
    }), []);
    let [tr, nr] = (0, Y.useState)(!1), rr = (0, Y.useRef)(tr);
    rr.current = tr, ln.current = tr, (0, Y.useEffect)(() => {
        if (!V || p || h || tr || a !== `map` && a !== `review` || a === `review` && D.length === 0) return;
        let e = setTimeout(() => {
            Cn(V, {
                screen: a,
                fileName: v,
                payrollSessionKey: b,
                kaiSheetName: T,
                customColumns: S,
                aiMappings: C,
                mapSel: ne,
                kaiMapping: re,
                templateMatch: E,
                defaultColumns: ue,
                previewRows: D
            });
            try {
                sessionStorage.setItem(Tn(V), `1`)
            } catch {}
        }, 300);
        return () => clearTimeout(e)
    }, [V, p, h, tr, a, v, b, T, S, C, ne, re, E, ue, D]), (0, Y.useEffect)(() => {
        $e({
            retryPending: !!V && (tr || (K.length > 0 || nn > 0) && p)
        })
    }, [V, tr, K.length, nn, p]);
    let $ = (0, Y.useRef)(null),
        ir = (0, Y.useRef)(!1),
        ar = L(e => e.showFailed),
        or = L(e => e.goingPayroll),
        sr = L(e => e.pastEmployees),
        cr = Nt ? .cp1_confirm ? .job_id ? ? null,
        lr = yt ? .e2e ? .guide ? .current === `employees` && !ar;
    (0, Y.useEffect)(() => {
        if (ir.current) return;
        if (p) {
            ir.current = !0;
            return
        }
        if (!V || A || a !== `add` || h || !lr) return;
        let e = vn(V) ? ? cr;
        e && (ir.current = !0, $.current = e, dn.current = !!cr && e !== cr, he(e), m(!0), s(`review`))
    }, [V, p, A, a, h, lr, cr]);
    let ur = (0, Y.useRef)(V);
    (0, Y.useEffect)(() => {
        let e = ur.current;
        if (ur.current = V, e !== V) {
            if (!e) {
                p && Bt();
                return
            }
            pt.current = !0, bn(e, null), Cn(e, null);
            try {
                sessionStorage.removeItem(Tn(e)), sessionStorage.removeItem(_n(e))
            } catch {}
            Hn(null), Bt(), en.current = [], cn.current = [], an(0), dr.current = !1, $.current = null, ir.current = !1, $e({
                showFailed: !1,
                importAdded: {},
                notAdded: null
            })
        }
    }, [V, Bt]);
    let dr = (0, Y.useRef)(!1);
    (0, Y.useEffect)(() => {
        if (!V || dr.current || p || a !== `add` || $.current || sr && !ar) return;
        dr.current = !0;
        let e = xn(V);
        e ? .length && (O(e), k.current = e, nr(!0), s(`review`))
    }, [V, p, a, sr, ar]);
    let fr = (0, Y.useCallback)(() => {
        let e = [...K.map(e => {
            let t = { ...zn(D, e.row_number) ? ? e.row_data ? ? {}
            };
            Number(Z(t, `sl_no`)) || (t.sl_no = e.row_number);
            let {
                cols: n
            } = un(e.error_logs ? ? ``), r = fn(e.error_logs ? ? ``);
            for (let e of n) {
                if (!(e in t)) continue;
                let n = t[e];
                t[e] = { ...n && typeof n == `object` ? n : {
                        value: String(n ? ? ``)
                    },
                    error: r,
                    retry: !0
                }
            }
            return t
        }), ...en.current];
        e.length && (en.current = [], cn.current = [], an(0), O(e), k.current = e, m(!1), he(null), Ae(1), s(`review`), nr(!0), V && bn(V, e))
    }, [K, D, V]);
    (0, Y.useEffect)(() => {
        let e = e => {
            let t = e.detail ? .reply ? ? (() => void 0);
            if (Ze(`employees`)) {
                e.preventDefault(), t(Et);
                return
            }
            if (p) {
                let n = Cr.current();
                if (n) {
                    e.preventDefault(), t(n);
                    return
                }
                t(`They are already saved — the left shows each row being added.`), e.preventDefault(), Dn(!0, `already_saved`);
                return
            }
            if (a === `review` && D.length) {
                e.preventDefault(), Je.current = !0;
                let n = yn.current();
                n || (Je.current = !1, Dn(!1, `review_errors`)), t(n ? `Adding them now. Each row shows its progress in the table.` : `Not saved yet. Check the highlighted rows, then say "add them" again.`);
                return
            }
            if (a === `map`) {
                t(`Check the column matches on the left first — say "columns look right" (or press the button), then check the rows.`), e.preventDefault(), Dn(!1, `map`), document.getElementById(`o22-imp-map`) ? .scrollIntoView({
                    behavior: `smooth`,
                    block: `start`
                }), U({
                    title: `Check the columns first`,
                    message: `Check the columns and click Save, then check the rows and click Save Changes.`,
                    variant: `info`
                });
                return
            }
            kt && (t(`Your sheet is opening on the left — check the columns, then the rows.`), e.preventDefault(), Dn(!1, `sheet_opening`), U({
                title: `Opening your sheet`,
                message: `Your sheet is opening. Check it, then click Save Changes.`,
                variant: `info`
            }))
        };
        return window.addEventListener(`kai:commit-employees`, e), () => window.removeEventListener(`kai:commit-employees`, e)
    }, [p, a, D.length, kt, U]);
    let pr = a === `review` && !p;
    (0, Y.useEffect)(() => {
        if (!pr) return;
        let e = e => {
                k.current = e, O(e)
            },
            t = () => k.current.map((e, t) => ({
                row: t + 1,
                values: Object.fromEntries(Object.keys(e).filter(e => !Mn.has(e)).map(t => [t, Z(e, t)]))
            })),
            n = e => {
                let t = {};
                for (let [n, r] of Object.entries(e)) t[n] = {
                    value: r
                };
                return t
            },
            r = {
                mode: h ? `describe` : `preview`,
                columns: () => Sn.current,
                rows: t,
                problemsOf: e => (qn(k.current).get(e) ? ? []).filter(e => e.kind.startsWith(`dupe_`)).map(e => e.chat),
                addRow: t => {
                    let n = {};
                    return Sn.current.forEach(e => {
                        n[e] = {
                            value: t[e] ? ? ``
                        }
                    }), e([...k.current, n]), k.current.length
                },
                setCell: (t, n, r) => {
                    e(k.current.map((e, i) => {
                        if (i !== t - 1) return e;
                        let a = e[n];
                        return { ...e,
                            [n]: a && typeof a == `object` ? { ...a,
                                value: r
                            } : {
                                value: r
                            }
                        }
                    }))
                },
                deleteRow: t => e(k.current.filter((e, n) => n !== t - 1)),
                ...h ? {
                    addColumn: e => {
                        Sn.current.includes(e) || (Sn.current = [...Sn.current, e], pe(t => t.includes(e) ? t : [...t, e]))
                    }
                } : {},
                save: () => {
                    if (h && He(t())) return {
                        ok: !1,
                        message: `Not saved - first name and an email or phone are needed on every row.`
                    };
                    let e = yn.current();
                    return {
                        ok: e,
                        message: e ? `Saving employees.` : `Could not save - check the rows on the left.`
                    }
                },
                snapshot: () => t().map(e => e.values),
                restore: t => e(t.map(n)),
                getState: () => ({
                    columns: Sn.current,
                    rows: t(),
                    problems: [...wt.current.entries()].sort((e, t) => e[0] - t[0]).slice(0, 50).map(([e, t]) => ({
                        row: e,
                        why: t.map(e => e.chat)
                    }))
                })
            };
        return ze(h ? `describe` : `employees_preview`, {
            employees: r
        }, V)
    }, [pr, h, V]);
    let mr = (0, Y.useMemo)(() => D.map((e, t) => ({
            row: t + 1,
            values: Object.fromEntries(Object.keys(e).filter(e => !Mn.has(e)).map(t => [t, Z(e, t)]))
        })), [D]),
        hr = Me(),
        gr = (0, Y.useMemo)(() => new Set(hr ? hr.split(``) : []), [hr]),
        _r = (0, Y.useRef)({
            customColumns: S,
            kaiMapping: re,
            kaiSheetName: T
        });
    _r.current = {
        customColumns: S,
        kaiMapping: re,
        kaiSheetName: T
    };
    let vr = (0, Y.useRef)(Kt);
    vr.current = Kt, (0, Y.useEffect)(() => {
        if (V) {
            if (a === `map` && !p) {
                let e = e => {
                    Gt.current = e, w(e)
                };
                return ze(`employees_map`, {
                    picker: {
                        fields: () => Ce.map(e => {
                            let t = Gt.current[e.keys] ? ? ``,
                                n = _r.current.kaiSheetName ? _r.current.kaiMapping[e.keys] : void 0,
                                r = t ? n && n.source === t ? n.how === `exact` ? `exact` : `guess` : `` : `none`;
                            return {
                                field: e.keys,
                                label: e.label,
                                column: t,
                                tag: r
                            }
                        }),
                        columns: () => _r.current.customColumns,
                        setMapping: (t, n) => {
                            let r = { ...Gt.current
                            };
                            if (n)
                                for (let e of Object.keys(r)) e !== t && r[e] === n && (r[e] = ``);
                            r[t] = n, e(r)
                        },
                        confirm: () => {
                            let e = vr.current();
                            return e ? {
                                ok: !1,
                                message: `${e} Pick it on the left, or tell me which column it is.`
                            } : {
                                ok: !0,
                                message: `Reading the rows — check them next.`
                            }
                        },
                        snapshot: () => ({ ...Gt.current
                        }),
                        restore: t => e({ ...t
                        }),
                        getState: () => null
                    }
                }, V)
            }
            if (a === `add` || p) return ze(`employees_add`, {}, V)
        }
    }, [V, a, p]);
    let yr = (0, Y.useMemo)(() => h ? We(mr) : [], [h, mr]),
        br = (0, Y.useCallback)(() => {
            if (L.getState().awaitingGo) {
                window.dispatchEvent(new Event(`kai:payroll-go`));
                return
            }
            let e = (W ? .row_statuses ? ? []).filter(e => e.status === `C` || e.status === `U` || e.status === `W`),
                n = e.map(e => e.row_data ? .normalized_df_for_payroll).filter(e => !!e && typeof e == `object`),
                r = () => t ? .();
            R(`employees_saved`, `You added ${e.length} employee${e.length===1?``:`s`}`, V), e.length > 0 && n.length > 0 && b ? Ye.mutate({
                payroll_intent_id: b,
                rows: n
            }, {
                onSuccess: r,
                onError: () => {
                    U({
                        title: `Continuing…`,
                        message: `Salary data will be re-entered on the payroll step.`,
                        variant: `error`
                    }), r()
                }
            }) : r()
        }, [W, b, Ye, t, U, V]),
        xr = (0, Y.useRef)(null),
        Sr = (0, Y.useRef)(null);
    (0, Y.useEffect)(() => {
        if (!p) {
            xr.current = null, Sr.current = null;
            return
        }
        if (!W) return;
        let e = W.row_statuses ? ? [],
            t = W.total_count || e.length || 0;
        if (!t || W.total_count && e.length && e.length !== W.total_count) return;
        let n = e => {
                let t = e.row_data ? ? {};
                return [t[`First Name`], t[`Last Name`]].filter(e => typeof e == `string` && e.trim()).join(` `) || `row ${e.row_number}`
            },
            r = e.filter(e => e.status === `C` || e.status === `W`),
            i = e.filter(e => e.status === `U`),
            a = e.filter(e => e.status === `W`),
            o = e.filter(e => e.status === `F`),
            s = e => String(e.error_logs ? ? ``).split(/[\n;]/)[0].trim().slice(0, 90),
            c = e => {
                let t = zn(D, e.row_number);
                if (tr || dn.current) return Number(t ? Z(t, `sl_no`) : 0) || e.row_number;
                let n = t ? D.indexOf(t) : -1;
                return n >= 0 ? n + 1 : e.row_number
            },
            l = e.filter(e => e.status === `P`),
            u = e.filter(e => e.status !== `P`).sort((e, t) => t.row_number - e.row_number).slice(0, 3).map(e => ({
                name: n(e),
                row: c(e),
                ok: e.status !== `F`,
                ...e.status === `F` && s(e) ? {
                    why: s(e)
                } : {}
            })),
            d = {
                runId: V ? ? void 0,
                done: Math.min(t, r.length + i.length + o.length),
                total: t,
                added: r.length,
                updated: i.length,
                warnings: a.length,
                failed: o.length,
                settled: lt,
                held: nn,
                names: r.slice(0, 3).map(n),
                current: l.length ? n(l.sort((e, t) => e.row_number - t.row_number)[0]) : null,
                recent: u,
                failedRows: o.map(e => ({
                    name: n(e),
                    row: c(e),
                    ...s(e) ? {
                        why: s(e)
                    } : {}
                })),
                notes: [...nn ? [`${nn} ${nn===1?`row was`:`rows were`} kept back (${tn.current||`something to fix`})`] : [], ...o.map(e => `${n(e)} — not added${s(e)?`: ${s(e)}`:``}`), ...a.map(e => `${n(e)} — added, but ${s(e)||`some details were not saved`}`)]
            };
        lt && A && ($e({
            importAdded: { ...L.getState().importAdded,
                [A]: r.length + i.length
            },
            notAdded: [...d.failedRows.map(e => ({
                name: e.name,
                row: e.row,
                why: e.why ? ? `not added`
            })), ...cn.current]
        }), V && dn.current && je(V, A));
        let f = xr.current ? ? (A ? `kai-import-${A}` : `kai-import-${Date.now()}`);
        xr.current = f;
        let m = Te.getState().threadKey;
        Sr.current ? ? = m, Sr.current === m && Te.setState(e => ({
            messages: e.messages.some(e => e.id === f) ? e.messages.map(e => e.id === f ? { ...e,
                importProgress: { ...d,
                    runId: e.importProgress ? .runId ? ? d.runId
                }
            } : e) : [...e.messages.filter(e => !(e.role === `assistant` && e.content.startsWith(`Adding them now`)) && !(e.importProgress && !e.importProgress.settled && e.id !== f)), {
                id: f,
                role: `assistant`,
                content: ``,
                at: Date.now(),
                importProgress: d
            }]
        }))
    }, [W, p, lt, nn, A, D, tr, V]);
    let Cr = (0, Y.useRef)(() => null);
    Cr.current = () => {
        if (!lt) return `The rows are still being added. I can continue once they are done.`;
        if ((W ? .success_count ? ? 0) === 0) return `Nobody was added yet, so there is nothing to continue with. Check the rows on the left.`;
        if (!V && !L.getState().awaitingGo) {
            let e = ``,
                t = new CustomEvent(`kai:people-to-payroll`, {
                    cancelable: !0,
                    detail: {
                        reply: t => {
                            e = t
                        }
                    }
                });
            if (window.dispatchEvent(t), t.defaultPrevented) return e
        }
        return br(), `Saved. Moving on to payroll.`
    };
    let wr = (0, Y.useCallback)(() => {
            if (Ee(!0), !ge || !j || !be) return;
            let e = be.includes(`@`);
            Xe.mutate({
                first_name: ge,
                last_name: j,
                email: e ? be : ``,
                phone: e ? `` : be
            }, {
                onSuccess: () => {
                    De(e => [...e, {
                        id: crypto.randomUUID(),
                        name: `${ge} ${j}`,
                        contact: be
                    }]), _e(``), ve(``), xe(``), Ee(!1), U({
                        title: `Added ✓`,
                        message: `${ge} added to your team.`,
                        variant: `success`
                    })
                },
                onError: e => U({
                    title: `Add Employee`,
                    message: e instanceof Error ? e.message : `Could not add employee.`,
                    variant: `error`
                })
            })
        }, [ge, j, be, Xe, U]),
        Tr = (0, Y.useMemo)(() => {
            let e = D.map((e, t) => ({
                row: e,
                idx: t
            }));
            if (!F) return e;
            let t = F.toLowerCase();
            return e.filter(({
                row: e
            }) => mt.some(n => Z(e, n).toLowerCase().includes(t)))
        }, [D, F, mt]),
        Er = (0, Y.useMemo)(() => {
            if (!Pe.col) return Tr;
            let e = Pe.col;
            return [...Tr].sort((t, n) => {
                let r = Z(t.row, e).toLowerCase(),
                    i = Z(n.row, e).toLowerCase();
                return r < i ? -Pe.dir : r > i ? Pe.dir : 0
            })
        }, [Tr, Pe]),
        Dr = (0, Y.useMemo)(() => Er.slice((ke - 1) * sn, ke * sn), [Er, ke]),
        Or = Tr.length,
        kr = Math.max(1, Math.ceil(Or / sn)),
        Ar = (0, Y.useRef)(Er);
    Ar.current = Er, (0, Y.useEffect)(() => {
        let e = e => {
            e.preventDefault();
            let t = Number(e.detail ? .row);
            if (!Number.isFinite(t) || t < 1) return;
            if (rr.current) {
                let e = k.current.findIndex(e => Number(Z(e, `sl_no`)) === t);
                e >= 0 && (t = e + 1)
            }
            let n = Ar.current.findIndex(e => e.idx === t - 1);
            n < 0 && (Oe(``), n = t - 1), Ae(Math.floor(n / sn) + 1);
            let r = mt.find(e => /first name/i.test(e)) ? ? mt[0];
            r && window.setTimeout(() => ft(Ge(t, r)), 120)
        };
        return window.addEventListener(`kai:employees-row`, e), () => window.removeEventListener(`kai:employees-row`, e)
    }, [mt]);
    let jr = (0, Y.useRef)(() => !1);
    jr.current = () => {
        if (a === `add` && !p && V) {
            let e = xn(V);
            return e ? .length ? (O(e), k.current = e, nr(!0), Ae(1), s(`review`), !0) : !1
        }
        return a === `review` ? (p && lt && fr(), !0) : !1
    }, (0, Y.useEffect)(() => {
        let e = e => {
            jr.current() && e.preventDefault()
        };
        return window.addEventListener(`kai:employees-fix`, e), () => window.removeEventListener(`kai:employees-fix`, e)
    }, []);
    let Mr = e => Fe(t => t.col === e ? {
            col: e,
            dir: t.dir === 1 ? -1 : 1
        } : {
            col: e,
            dir: 1
        }),
        Nr = e => jn.some(t => t.toLowerCase() === e.toLowerCase()),
        Pr = I.isPending || Re.isPending;
    return (0, X.jsxs)(`div`, {
        id: `o22-admin-import`,
        children: [(0, X.jsxs)(`div`, {
            className: `onb-ai`,
            style: {
                marginBottom: 18
            },
            ...g(`onboarding.intro`),
            children: [(0, X.jsx)(`div`, {
                className: `onb-ai-icon`,
                children: `📥`
            }), (0, X.jsxs)(`div`, {
                className: `onb-ai-body`,
                children: [(0, X.jsxs)(`div`, {
                    className: `onb-ai-label`,
                    children: [`Add employees`, i > 0 ? ` · Step ${r} of ${i}` : ``]
                }), (0, X.jsx)(`div`, {
                    className: `onb-ai-text`,
                    children: V && yt ? .e2e ? .flow !== `payroll` ? (0, X.jsxs)(X.Fragment, {
                        children: [`Kai has opened your sheet below. Check the columns, then the rows, then add your employees. `, (0, X.jsx)(`b`, {
                            children: `Names are all we need to start`
                        }), `; salary, PAN and bank details can come later.`]
                    }) : (0, X.jsxs)(X.Fragment, {
                        children: [`Upload your employee data to continue — our AI structures, validates and maps it. `, (0, X.jsx)(`b`, {
                            children: `Names are all we need to start`
                        }), `; salary, PAN and bank can be added later.`]
                    })
                })]
            }), (0, X.jsx)(`div`, {
                className: `onb-ai-chips`,
                children: (0, X.jsx)(`button`, {
                    className: `onb-ai-chip`,
                    onClick: () => l(!c),
                    children: `⬇ Template`
                })
            })]
        }), c && (0, X.jsxs)(`div`, {
            className: `onb-card`,
            style: {
                marginBottom: 12,
                maxWidth: 400
            },
            children: [(0, X.jsx)(`div`, {
                style: {
                    fontSize: 13,
                    fontWeight: 800,
                    marginBottom: 2
                },
                children: `Add Data to Excel`
            }), (0, X.jsx)(`div`, {
                style: {
                    fontSize: 11.5,
                    color: `var(--ink-muted)`,
                    marginBottom: 10
                },
                children: `Pick a format to upload employee data`
            }), (0, X.jsxs)(`label`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    alignItems: `flex-start`,
                    cursor: `pointer`,
                    marginBottom: 12
                },
                children: [(0, X.jsx)(`input`, {
                    type: `radio`,
                    name: `tfmt`,
                    defaultChecked: !0,
                    style: {
                        marginTop: 3,
                        accentColor: `var(--accent)`
                    }
                }), (0, X.jsxs)(`span`, {
                    children: [(0, X.jsx)(`span`, {
                        style: {
                            fontSize: 12.5,
                            fontWeight: 700
                        },
                        children: `Quick Add`
                    }), (0, X.jsx)(`br`, {}), (0, X.jsx)(`span`, {
                        style: {
                            fontSize: 11,
                            color: `var(--ink-muted)`
                        },
                        children: `Upload an excel with Mandatory fields`
                    })]
                })]
            }), (0, X.jsx)(`button`, {
                className: `btn bp bsm`,
                onClick: () => {
                    Ht(), l(!1)
                },
                children: `Download Excel`
            })]
        }), a === `add` && (0, X.jsxs)(`div`, {
            className: `onb-card onb-imp-step`,
            id: `o22-imp-add`,
            children: [(0, X.jsx)(`div`, {
                className: `onb-card-title`,
                children: `1. Add employees`
            }), (0, X.jsx)(`div`, {
                style: {
                    fontSize: 12,
                    color: `var(--ink-muted)`,
                    margin: `-4px 0 14px`
                },
                children: `Upload your employee data to continue. We recommend including a phone number or email, salary or other employee details for a smoother setup.`
            }), !u && (0, X.jsxs)(`div`, {
                id: `o22-emp-upload`,
                ...g(`onboarding.upload`),
                children: [(0, X.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        justifyContent: `space-between`,
                        marginBottom: 8
                    },
                    children: [(0, X.jsx)(`span`, {
                        style: {
                            fontSize: 12.5,
                            fontWeight: 800
                        },
                        children: `Smart Upload`
                    }), (0, X.jsx)(`button`, {
                        className: `btn bs bsm`,
                        ...g(`onboarding.template`),
                        onClick: Ht,
                        children: `⬇ Download Template`
                    })]
                }), (0, X.jsx)(`input`, {
                    ref: Rt,
                    type: `file`,
                    accept: `.csv,.xlsx,.xls`,
                    style: {
                        display: `none`
                    },
                    onChange: zt.onChange
                }), (0, X.jsxs)(`div`, {
                    style: {
                        border: `2px dashed ${zt.isDragging?`var(--accent)`:`var(--edge)`}`,
                        borderRadius: 14,
                        padding: 28,
                        textAlign: `center`,
                        background: `rgba(91,91,255,.04)`,
                        cursor: Pr ? `wait` : `pointer`,
                        opacity: Pr ? .7 : 1
                    },
                    onClick: () => {
                        Pr || zt.openPicker()
                    },
                    onDrop: zt.onDrop,
                    onDragOver: zt.onDragOver,
                    onDragLeave: zt.onDragLeave,
                    children: [(0, X.jsx)(`div`, {
                        style: {
                            fontSize: 28,
                            marginBottom: 6
                        },
                        children: Pr ? `⏳` : `⬆️`
                    }), (0, X.jsx)(`div`, {
                        style: {
                            fontSize: 13.5,
                            fontWeight: 700,
                            marginBottom: 4
                        },
                        children: Pr ? `AI is processing your file…` : (0, X.jsxs)(X.Fragment, {
                            children: [`Drag & Drop file here `, (0, X.jsx)(`span`, {
                                style: {
                                    color: `var(--accent)`
                                },
                                children: `(or) Browse File`
                            })]
                        })
                    }), (0, X.jsx)(`div`, {
                        style: {
                            fontSize: 11.5,
                            color: `var(--ink-muted)`
                        },
                        children: `Upload your employee master data / all employees data sheet · .xlsx · .csv`
                    })]
                }), (0, X.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 8,
                        flexWrap: `wrap`,
                        marginTop: 10
                    },
                    children: [(0, X.jsx)(`span`, {
                        style: {
                            fontSize: 11,
                            color: `var(--ink-muted)`
                        },
                        children: `Direct exports:`
                    }), (0, X.jsx)(`span`, {
                        className: `chip ci`,
                        children: `Zoho People`
                    }), (0, X.jsx)(`span`, {
                        className: `chip ci`,
                        children: `GreytHR`
                    }), (0, X.jsx)(`span`, {
                        className: `chip ci`,
                        children: `Keka`
                    }), (0, X.jsx)(`span`, {
                        className: `chip ci`,
                        children: `Darwinbox`
                    }), (0, X.jsx)(`button`, {
                        className: `onb-back`,
                        style: {
                            margin: `0 0 0 auto`
                        },
                        onClick: () => d(!0),
                        children: `＋ Add Individually`
                    })]
                }), (0, X.jsxs)(`div`, {
                    className: `onb-stepfoot`,
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        justifyContent: `flex-start`,
                        marginTop: 16
                    },
                    children: [e && (0, X.jsx)(`button`, {
                        className: `onb-back`,
                        style: {
                            margin: 0
                        },
                        onClick: e,
                        children: `Skip to Dashboard`
                    }), (0, X.jsx)(`button`, {
                        className: `btn bs bsm`,
                        style: {
                            marginLeft: `auto`
                        },
                        onClick: Q,
                        children: `✦ Describe my people`
                    })]
                })]
            }), u && (0, X.jsxs)(`div`, {
                id: `o22-emp-individual`,
                children: [(0, X.jsxs)(`div`, {
                    className: `form-row`,
                    style: {
                        display: `flex`,
                        gap: 12,
                        marginBottom: 12
                    },
                    children: [(0, X.jsxs)(`div`, {
                        className: `form-group`,
                        style: {
                            flex: 1
                        },
                        children: [(0, X.jsxs)(`label`, {
                            className: `form-label`,
                            children: [`First Name `, (0, X.jsx)(`span`, {
                                style: {
                                    color: `var(--danger)`
                                },
                                children: `*`
                            })]
                        }), (0, X.jsx)(`input`, {
                            className: `form-input`,
                            placeholder: `e.g. Riya`,
                            value: ge,
                            onChange: e => _e(e.target.value),
                            onKeyDown: e => {
                                e.key === `Enter` && wr()
                            }
                        }), we && !ge && (0, X.jsx)(`span`, {
                            style: {
                                fontSize: 11,
                                color: `var(--danger)`
                            },
                            children: `First name is required`
                        })]
                    }), (0, X.jsxs)(`div`, {
                        className: `form-group`,
                        style: {
                            flex: 1
                        },
                        children: [(0, X.jsxs)(`label`, {
                            className: `form-label`,
                            children: [`Last Name `, (0, X.jsx)(`span`, {
                                style: {
                                    color: `var(--danger)`
                                },
                                children: `*`
                            })]
                        }), (0, X.jsx)(`input`, {
                            className: `form-input`,
                            placeholder: `e.g. Sharma`,
                            value: j,
                            onChange: e => ve(e.target.value),
                            onKeyDown: e => {
                                e.key === `Enter` && wr()
                            }
                        }), we && !j && (0, X.jsx)(`span`, {
                            style: {
                                fontSize: 11,
                                color: `var(--danger)`
                            },
                            children: `Last name is required`
                        })]
                    }), (0, X.jsxs)(`div`, {
                        className: `form-group`,
                        style: {
                            flex: 1
                        },
                        children: [(0, X.jsxs)(`label`, {
                            className: `form-label`,
                            children: [`Phone Number / Email ID `, (0, X.jsx)(`span`, {
                                style: {
                                    color: `var(--danger)`
                                },
                                children: `*`
                            })]
                        }), (0, X.jsx)(`input`, {
                            className: `form-input`,
                            placeholder: `riya@vertex.com or 98XXXXXXXX`,
                            value: be,
                            onChange: e => xe(e.target.value),
                            onKeyDown: e => {
                                e.key === `Enter` && wr()
                            }
                        }), we && !be && (0, X.jsx)(`span`, {
                            style: {
                                fontSize: 11,
                                color: `var(--danger)`
                            },
                            children: `Phone number or email is required`
                        })]
                    })]
                }), (0, X.jsx)(`button`, {
                    className: `btn bs bsm`,
                    onClick: wr,
                    disabled: Xe.isPending,
                    children: `＋ Add Employee`
                }), (0, X.jsx)(`div`, {
                    className: `p2-tbl`,
                    style: {
                        marginTop: 12
                    },
                    children: (0, X.jsxs)(`table`, {
                        children: [(0, X.jsx)(`thead`, {
                            children: (0, X.jsxs)(`tr`, {
                                children: [(0, X.jsx)(`th`, {
                                    children: `Name`
                                }), (0, X.jsx)(`th`, {
                                    children: `Phone Number / Email`
                                }), (0, X.jsx)(`th`, {
                                    style: {
                                        textAlign: `right`
                                    },
                                    children: `Remove`
                                })]
                            })
                        }), (0, X.jsx)(`tbody`, {
                            children: P.length === 0 ? (0, X.jsx)(`tr`, {
                                children: (0, X.jsx)(`td`, {
                                    colSpan: 3,
                                    style: {
                                        color: `var(--ink-muted)`,
                                        fontSize: 12
                                    },
                                    children: `No employees added yet — add as many as you like above.`
                                })
                            }) : P.map(e => (0, X.jsxs)(`tr`, {
                                children: [(0, X.jsx)(`td`, {
                                    children: e.name
                                }), (0, X.jsx)(`td`, {
                                    children: e.contact
                                }), (0, X.jsx)(`td`, {
                                    style: {
                                        textAlign: `right`
                                    },
                                    children: (0, X.jsx)(`button`, {
                                        className: `onb-kmini gh`,
                                        onClick: () => De(t => t.filter(t => t.id !== e.id)),
                                        children: `✕`
                                    })
                                })]
                            }, e.id))
                        })]
                    })
                }), (0, X.jsxs)(`div`, {
                    className: `onb-stepfoot`,
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        justifyContent: `space-between`,
                        marginTop: 16
                    },
                    children: [e && (0, X.jsx)(`button`, {
                        className: `onb-back`,
                        style: {
                            margin: 0
                        },
                        onClick: e,
                        children: `Skip to Dashboard`
                    }), (0, X.jsxs)(`span`, {
                        style: {
                            display: `flex`,
                            gap: 8
                        },
                        children: [(0, X.jsx)(`button`, {
                            className: `btn bs bsm`,
                            onClick: () => d(!1),
                            children: `Cancel`
                        }), (0, X.jsx)(`button`, {
                            className: `btn bp bsm`,
                            onClick: () => d(!1),
                            children: `Done`
                        })]
                    })]
                })]
            })]
        }), kt && a === `add` && (0, X.jsxs)(`div`, {
            style: {
                fontSize: 13,
                color: `var(--ink-muted)`,
                margin: `0 0 10px`
            },
            children: [`Opening `, Ot ? ? `your sheet`, `…`]
        }), T && !p && a !== `add` && (0, X.jsxs)(`div`, {
            style: {
                fontSize: 13,
                color: `var(--ink)`,
                margin: `0 0 10px`
            },
            children: [`✦ Kai read `, (0, X.jsx)(`b`, {
                children: T
            }), `. Check the columns first, then the rows.`]
        }), a === `map` && (0, X.jsxs)(`div`, {
            className: `onb-card onb-imp-step`,
            id: `o22-imp-map`,
            children: [(0, X.jsxs)(`div`, {
                className: `onb-card-title`,
                children: [`Field Mapping`, V && (0, X.jsx)(`span`, {
                    style: {
                        float: `right`
                    },
                    children: (0, X.jsx)(on, {
                        section: `employees`
                    })
                })]
            }), (0, X.jsx)(`div`, {
                style: {
                    fontSize: 12,
                    color: `var(--ink-muted)`,
                    margin: `-4px 0 12px`
                },
                children: `First Name is required. Either Phone Number or Email ID is required.`
            }), (0, X.jsxs)(`div`, {
                className: `onb-fm`,
                children: [(0, X.jsxs)(`div`, {
                    className: `onb-fm-head`,
                    children: [(0, X.jsx)(`div`, {
                        children: `Mapping Field`
                    }), (0, X.jsx)(`div`, {
                        children: `Source Field`
                    })]
                }), (() => {
                    let e = e => e === `Official Email ID` || e === `Contact Number`,
                        t = e => e === `First Name`,
                        n = ``;
                    return Ce.map(r => {
                        let i = t(r.keys) ? `REQUIRED FIELD` : e(r.keys) ? `CONDITIONAL (EITHER PHONE OR EMAIL)` : `OPTIONAL FIELDS`,
                            a = i !== n;
                        n = i;
                        let o = ne[r.keys] ? ? ``,
                            s = S.filter(e => e === o || !Ut.includes(e)),
                            c = C[r.keys],
                            l = T ? re[r.keys] : void 0,
                            u = T ? o ? l && l.source === o ? l.how === `exact` ? `exact` : `guess` : null : `none` : null;
                        return (0, X.jsxs)(`div`, {
                            children: [a && (0, X.jsx)(`div`, {
                                className: `onb-fm-sec`,
                                children: i
                            }), (0, X.jsxs)(`div`, {
                                className: `onb-fm-row`,
                                "data-kai-key": `map:${r.keys}`,
                                style: { ...u === `guess` ? {
                                        background: `rgba(91,91,255,.06)`,
                                        borderRadius: 8
                                    } : null,
                                    ...gr.has(`map:${r.keys}`) ? {
                                        background: `var(--accent-soft, rgba(99,102,241,.18))`,
                                        borderRadius: 8,
                                        transition: `background .3s`
                                    } : null
                                },
                                children: [(0, X.jsxs)(`div`, {
                                    className: `onb-fm-src`,
                                    children: [r.label, r.isMandatory ? ` *` : ``, !T && c && (0, X.jsxs)(`span`, {
                                        className: `chip ci`,
                                        style: {
                                            marginLeft: 6,
                                            fontSize: 10
                                        },
                                        children: [`AI: `, c]
                                    }), u === `exact` && (0, X.jsx)(`span`, {
                                        className: `chip`,
                                        style: {
                                            marginLeft: 6,
                                            fontSize: 10,
                                            color: `#5b21b6`,
                                            background: `#F5F3FF`,
                                            border: `1px solid #EDE9FE`
                                        },
                                        children: `Exact match`
                                    }), u === `guess` && (0, X.jsx)(`span`, {
                                        className: `chip cv`,
                                        style: {
                                            marginLeft: 6,
                                            fontSize: 10
                                        },
                                        children: `Kai's guess, check it`
                                    }), u === `none` && (0, X.jsx)(`span`, {
                                        className: `chip ci`,
                                        style: {
                                            marginLeft: 6,
                                            fontSize: 10
                                        },
                                        children: `Not used`
                                    })]
                                }), (0, X.jsx)(`div`, {
                                    className: `onb-fm-dst`,
                                    children: (0, X.jsxs)(`select`, {
                                        className: `f-input f-select`,
                                        value: o,
                                        onChange: e => {
                                            Wt(r.keys, e.target.value), T && R(`mapping_changed`, e.target.value ? `You matched ${r.label} to the "${e.target.value}" column` : `You left ${r.label} unused`, V)
                                        },
                                        children: [(0, X.jsx)(`option`, {
                                            value: kn.value,
                                            children: kn.label
                                        }), s.map(e => (0, X.jsx)(`option`, {
                                            value: e,
                                            children: e
                                        }, e))]
                                    })
                                })]
                            })]
                        }, r.keys)
                    })
                })()]
            }), (0, X.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    justifyContent: `flex-end`,
                    gap: 8,
                    marginTop: 12
                },
                children: [(0, X.jsx)(`button`, {
                    className: `btn bs bsm`,
                    onClick: Vt,
                    children: `Cancel`
                }), (0, X.jsx)(`button`, {
                    className: `btn bp bsm`,
                    onClick: () => {
                        Kt()
                    },
                    disabled: Re.isPending,
                    children: Re.isPending ? `Processing…` : E || V ? `Columns look right` : `Save`
                })]
            })]
        }), a === `review` && Re.isPending && (0, X.jsxs)(`div`, {
            className: `onb-card onb-imp-step`,
            children: [(0, X.jsx)(N, {
                h: 16,
                w: `34%`,
                style: {
                    marginBottom: 12
                }
            }), (0, X.jsx)(N, {
                h: 40,
                r: 12,
                style: {
                    marginBottom: 12
                }
            }), [0, 1, 2, 3, 4].map(e => (0, X.jsx)(N, {
                h: 34,
                r: 8,
                style: {
                    marginBottom: 6
                }
            }, e))]
        }), a === `review` && !Re.isPending && (0, X.jsxs)(`div`, {
            className: `onb-card onb-imp-step`,
            id: `o22-imp-review`,
            children: [(0, X.jsxs)(`div`, {
                className: `onb-card-title`,
                children: [`Employee Data Overview `, (0, X.jsx)(`span`, {
                    className: `onb-card-sub`,
                    children: `— all imported columns · review & edit before saving`
                })]
            }), (0, X.jsx)(`div`, {
                style: {
                    fontSize: 12,
                    color: `var(--ink-muted)`,
                    margin: `-4px 0 10px`
                },
                children: `We analyzed your file and extracted the employee details below. Review the information before proceeding.`
            }), (0, X.jsxs)(`div`, {
                className: `uni-bar`,
                style: {
                    marginBottom: 12
                },
                children: [(0, X.jsx)(`div`, {
                    className: `uni-ic`,
                    children: `✦`
                }), (0, X.jsx)(`input`, {
                    className: `uni-search`,
                    type: `text`,
                    placeholder: `Search name, ID, email…`,
                    value: F,
                    onChange: e => {
                        Oe(e.target.value), Ae(1)
                    }
                }), (0, X.jsx)(`span`, {
                    className: `uni-mid`
                }), !p && (0, X.jsx)(on, {
                    section: `employees`
                }), !p && (0, X.jsxs)(`button`, {
                    className: `btn bs bsm`,
                    style: {
                        flexShrink: 0
                    },
                    onClick: Zt,
                    children: [`⊕ `, (0, X.jsx)(`span`, {
                        className: `uni-word`,
                        children: `Add row`
                    })]
                }), (0, X.jsxs)(`button`, {
                    className: `btn bs bsm`,
                    style: {
                        flexShrink: 0
                    },
                    onClick: Ht,
                    children: [`⬇ `, (0, X.jsx)(`span`, {
                        className: `uni-word`,
                        children: `Export`
                    })]
                })]
            }), p && (ot.length > 0 || st.length > 0) && (0, X.jsxs)(`div`, {
                role: `alert`,
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 10,
                    flexWrap: `wrap`,
                    padding: `9px 12px`,
                    marginBottom: 12,
                    borderRadius: 8,
                    border: `1px solid var(${ot.length>0?`--danger`:`--warning`})`,
                    color: `var(${ot.length>0?`--danger`:`--warning`})`,
                    fontSize: 12.5
                },
                children: [(0, X.jsxs)(`span`, {
                    style: {
                        flex: 1,
                        minWidth: 200
                    },
                    children: [ot.length > 0 && (0, X.jsxs)(X.Fragment, {
                        children: [ot.length, ` `, ot.length === 1 ? `row` : `rows`, ` could not be onboarded. `]
                    }), st.length > 0 && (0, X.jsxs)(X.Fragment, {
                        children: [st.length, ` `, st.length === 1 ? `row was` : `rows were`, ` created with warnings — some details were not saved. `]
                    }), lt ? `` : `(Still processing — more rows may be added.) `, `Download the error file to see why, fix the rows and upload them again.`]
                }), (0, X.jsx)(`button`, {
                    className: `btn bs bsm`,
                    type: `button`,
                    onClick: ht,
                    children: `⬇ Download error file`
                })]
            }), (0, X.jsxs)(`div`, {
                className: `p2-tbl`,
                style: {
                    overflowX: `auto`
                },
                children: [(0, X.jsx)(`style`, {
                    children: `@keyframes onbSpin{to{transform:rotate(360deg)}}
              .onb-row-spin{display:inline-block;width:10px;height:10px;border:2px solid var(--edge);border-top-color:var(--accent);border-radius:50%;animation:onbSpin .7s linear infinite}`
                }), (0, X.jsxs)(`table`, {
                    className: `tbl-std`,
                    style: {
                        width: `100%`,
                        borderCollapse: `collapse`,
                        fontSize: 13
                    },
                    children: [(0, X.jsx)(`thead`, {
                        children: (0, X.jsxs)(`tr`, {
                            children: [(0, X.jsx)(`th`, {
                                style: {
                                    padding: `9px 10px`
                                },
                                children: `Sl.No`
                            }), mt.map(e => (0, X.jsxs)(`th`, {
                                style: {
                                    whiteSpace: `nowrap`,
                                    fontSize: 11.5,
                                    cursor: `pointer`,
                                    padding: `9px 10px`
                                },
                                onClick: () => Mr(e),
                                title: `Sort`,
                                children: [e, Pe.col === e ? Pe.dir === 1 ? ` ↑` : ` ↓` : ``]
                            }, e)), p ? (0, X.jsx)(`th`, {
                                style: {
                                    padding: `9px 10px`,
                                    position: `sticky`,
                                    right: 0,
                                    background: `var(--bg)`,
                                    zIndex: 7,
                                    boxShadow: `-6px 0 8px -6px rgba(0,0,0,.12)`
                                },
                                children: `Status`
                            }) : (0, X.jsx)(`th`, {
                                style: {
                                    padding: `9px 10px`,
                                    textAlign: `right`
                                },
                                children: `Actions`
                            })]
                        })
                    }), (0, X.jsxs)(`tbody`, {
                        children: [Dr.map(({
                            row: e,
                            idx: t
                        }) => {
                            let n = at.get(Number(Z(e, `sl_no`)) || t + 1),
                                r = Fn[n ? .status ? ? `P`],
                                i = q.get(t + 1),
                                a = p ? [] : mt.filter(t => Rn(e, t)),
                                o = i ? {
                                    error: !0,
                                    fields: new Set(i.map(e => e.field)),
                                    text: i.map(e => e.reason)
                                } : a.length ? {
                                    error: !0,
                                    fields: new Set(a),
                                    text: [...new Set(a.map(t => Rn(e, t)))]
                                } : p && n ? .status === `F` ? {
                                    error: !0,
                                    fields: new Set(un(n.error).cols),
                                    text: [n.error]
                                } : J.get(t + 1);
                            return (0, X.jsxs)(`tr`, {
                                title: o ? .text.join(`
`),
                                style: o ? {
                                    background: `color-mix(in srgb, var(${o.error?`--danger`:`--warning`}) 14%, transparent)`,
                                    color: `var(--ink)`
                                } : void 0,
                                children: [(0, X.jsx)(`td`, {
                                    style: {
                                        padding: `9px 10px`
                                    },
                                    children: t + 1
                                }), mt.map(n => {
                                    let r = p && Nr(n),
                                        i = An[n],
                                        a = Rn(e, n),
                                        s = Ln(e, n);
                                    return (0, X.jsx)(`td`, {
                                        style: {
                                            padding: `6px 8px`,
                                            whiteSpace: `nowrap`,
                                            ...o && [...o.fields].some(e => z(e, [n]) === n) ? {
                                                boxShadow: `inset 0 0 0 1.5px ${o.error?`#F87171`:`#FBBF24`}`,
                                                borderRadius: 4
                                            } : null
                                        },
                                        children: p ? (0, X.jsx)(`span`, {
                                            "data-kai-key": Ge(t + 1, n),
                                            style: r ? {
                                                fontWeight: 700
                                            } : void 0,
                                            children: Z(e, n) || `–`
                                        }) : i ? (0, X.jsx)(`select`, {
                                            className: `onb-cell`,
                                            value: Z(e, n),
                                            onChange: r => {
                                                let i = Z(e, n);
                                                Jt(t, n, r.target.value), qt(e, n, i, r.target.value)
                                            },
                                            children: i.map(e => (0, X.jsx)(`option`, {
                                                value: e,
                                                children: e || `—`
                                            }, e))
                                        }) : (0, X.jsxs)(`span`, {
                                            style: {
                                                display: `inline-flex`,
                                                flexDirection: `column`,
                                                gap: 2
                                            },
                                            children: [(0, X.jsx)(`input`, {
                                                className: `onb-cell`,
                                                "data-kai-key": Ge(t + 1, n),
                                                style: {
                                                    width: 110,
                                                    borderColor: a || h && dt(mr, t + 1, n) ? `var(--danger)` : void 0,
                                                    ...gr.has(Ge(t + 1, n)) ? {
                                                        background: `var(--accent-soft, #fff3c4)`,
                                                        transition: `background .4s`
                                                    } : null
                                                },
                                                value: Z(e, n),
                                                title: a || void 0,
                                                onFocus: t => {
                                                    t.currentTarget.dataset.before = Z(e, n)
                                                },
                                                onBlur: t => qt(e, n, t.currentTarget.dataset.before ? ? ``, t.currentTarget.value),
                                                onChange: e => Jt(t, n, e.target.value)
                                            }), s && s !== Z(e, n) && (0, X.jsxs)(`button`, {
                                                type: `button`,
                                                className: `onb-kmini`,
                                                style: {
                                                    fontSize: 10,
                                                    alignSelf: `flex-start`
                                                },
                                                title: `Apply AI suggestion: ${s}`,
                                                onClick: () => $t(t, n),
                                                children: [`✦ `, s]
                                            })]
                                        })
                                    }, n)
                                }), p ? (0, X.jsx)(`td`, {
                                    style: {
                                        padding: `6px 8px`,
                                        position: `sticky`,
                                        right: 0,
                                        background: `var(--bg)`,
                                        zIndex: 1,
                                        boxShadow: `-6px 0 8px -6px rgba(0,0,0,.12)`
                                    },
                                    children: (0, X.jsxs)(`span`, {
                                        className: `chip ${r.cls}`,
                                        style: {
                                            display: `inline-flex`,
                                            alignItems: `center`,
                                            gap: 6
                                        },
                                        children: [(n ? .status ? ? `P`) === `P` && (0, X.jsx)(`span`, {
                                            className: `onb-row-spin`
                                        }), r.label, n ? .error && (n ? .status === `F` || n ? .status === `W`) && (0, X.jsx)(In, {
                                            text: n.error
                                        })]
                                    })
                                }) : (0, X.jsxs)(`td`, {
                                    style: {
                                        padding: `6px 8px`,
                                        textAlign: `right`,
                                        whiteSpace: `nowrap`
                                    },
                                    children: [h && yr.some(e => e.row === t + 1) && (0, X.jsx)(rn, {
                                        context: `Row ${t+1}${Z(e,`First Name`)?` · ${Z(e,`First Name`)}`:``}: first name and an official email or phone are required - help me fix it`
                                    }), (0, X.jsx)(`button`, {
                                        className: `onb-kmini gh`,
                                        onClick: () => Yt(t),
                                        title: `Remove`,
                                        children: `✕`
                                    })]
                                })]
                            }, t)
                        }), Dr.length === 0 && (0, X.jsx)(`tr`, {
                            children: (0, X.jsx)(`td`, {
                                colSpan: mt.length + 2,
                                style: {
                                    padding: 14,
                                    color: `var(--ink-muted)`,
                                    fontSize: 12
                                },
                                children: h ? `Tell Kai who to add in the chat, e.g. "Add Sasi Kumar, sasi@acme.com". They'll show up here.` : `No employees`
                            })
                        })]
                    })]
                })]
            }), (0, X.jsxs)(`div`, {
                className: `pgr-wrap`,
                style: {
                    marginTop: 10,
                    display: `flex`,
                    alignItems: `center`,
                    justifyContent: `space-between`,
                    flexWrap: `wrap`,
                    gap: 10
                },
                children: [kr > 1 ? (0, X.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 6
                    },
                    children: [(0, X.jsx)(`button`, {
                        className: `onb-pg-btn`,
                        disabled: ke <= 1,
                        onClick: () => Ae(e => Math.max(1, e - 1)),
                        children: `‹ Previous`
                    }), (() => {
                        let e = Math.max(1, ke - 2),
                            t = Math.min(kr, e + 5 - 1);
                        return t - e + 1 < 5 && (e = Math.max(1, t - 5 + 1)), Array.from({
                            length: t - e + 1
                        }, (t, n) => {
                            let r = e + n;
                            return (0, X.jsx)(`button`, {
                                className: `onb-pg-btn ${ke===r?`active`:``}`,
                                onClick: () => Ae(r),
                                children: r
                            }, r)
                        })
                    })(), (0, X.jsx)(`button`, {
                        className: `onb-pg-btn`,
                        disabled: ke >= kr,
                        onClick: () => Ae(e => e + 1),
                        children: `Next ›`
                    })]
                }) : (0, X.jsx)(`div`, {}), (0, X.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 7,
                        fontSize: 12,
                        color: `var(--ink-muted)`
                    },
                    children: [`Show `, (0, X.jsx)(`select`, {
                        className: `f-input f-select`,
                        style: {
                            width: `auto`,
                            padding: `4px 8px`
                        },
                        children: (0, X.jsx)(`option`, {
                            children: `25`
                        })
                    }), ` items of `, (0, X.jsx)(`b`, {
                        children: Or
                    })]
                })]
            }), (0, X.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    justifyContent: `space-between`,
                    alignItems: `center`,
                    gap: 8,
                    marginTop: 12
                },
                children: [Dt ? (0, X.jsx)(`span`, {}) : (0, X.jsx)(`button`, {
                    className: `onb-back`,
                    style: {
                        margin: 0
                    },
                    onClick: Vt,
                    children: `← Back`
                }), p ? (0, X.jsxs)(`span`, {
                    style: {
                        display: `flex`,
                        gap: 10,
                        alignItems: `center`
                    },
                    children: [(0, X.jsx)(`span`, {
                        style: {
                            fontSize: 12,
                            color: K.length + nn ? `var(--danger)` : V ? `var(--accent)` : `var(--success)`,
                            fontWeight: 600
                        },
                        children: lt ? K.length + nn ? `${W?.success_count??0} added, ${K.length+nn} not added. Fix them and try again.` : `✓ All rows processed` : `Processing rows…`
                    }), lt && K.length + nn > 0 && (0, X.jsxs)(`button`, {
                        className: `btn bs bsm`,
                        onClick: fr,
                        children: [`Fix the `, K.length + nn, ` not added`]
                    }), !Dt && (0, X.jsx)(`button`, {
                        className: `btn bp bsm`,
                        disabled: !lt || Ye.isPending || or || (W ? .success_count ? ? 0) + st.length === 0,
                        onClick: br,
                        children: or ? `Starting payroll…` : Ye.isPending ? `Saving…` : `Save & Continue →`
                    })]
                }) : (0, X.jsxs)(`span`, {
                    style: {
                        display: `flex`,
                        gap: 8
                    },
                    children: [(0, X.jsx)(`button`, {
                        className: `btn bs bsm`,
                        onClick: Vt,
                        children: `Discard`
                    }), (0, X.jsx)(`button`, {
                        className: `btn bp bsm`,
                        onClick: hn,
                        disabled: Be.isPending || h && He(mr),
                        children: Be.isPending ? `Saving…` : `Save Changes`
                    })]
                })]
            })]
        }), (0, X.jsx)(Qt, {
            open: Pr || Be.isPending,
            title: Be.isPending ? `Onboarding your employees…` : `AI is analysing your file…`,
            subtitle: Be.isPending ? `Creating employee profiles and validating each row.` : `Fetching data, detecting columns and mapping fields.`
        })]
    })
}

function er({
    onSkip: e,
    stepNo: t = 2,
    stepCount: n = 3
}) {
    let {
        data: r
    } = _e(), {
        data: i
    } = A(), a = T(), o = re(), {
        toast: s
    } = f(), [c, l] = (0, Y.useState)({
        in_time: `10:00`,
        out_time: `19:42`,
        grace_min: 5,
        full_day_min: 30,
        half_day_min: 15
    }), [u, d] = (0, Y.useState)(`financial`), [p, m] = (0, Y.useState)([]), h = (0, Y.useRef)(!1), g = (0, Y.useRef)(!1);
    (0, Y.useEffect)(() => {
        r && !h.current && (h.current = !0, l({
            in_time: r.in_time,
            out_time: r.out_time,
            grace_min: r.grace_min,
            full_day_min: r.full_day_min,
            half_day_min: r.half_day_min
        }))
    }, [r]), (0, Y.useEffect)(() => {
        i && !g.current && (g.current = !0, d(i.leave_year), m(i.leave_types))
    }, [i]);
    let _ = () => {
            a.mutate(c, {
                onSuccess: () => s({
                    title: `Attendance rules saved ✓`,
                    message: ``,
                    variant: `success`
                }),
                onError: e => s({
                    title: `Save failed`,
                    message: e instanceof Error ? e.message : `Could not save attendance rules.`,
                    variant: `error`
                })
            })
        },
        v = () => {
            o.mutate({
                leave_year: u,
                leave_types: p
            }, {
                onSuccess: e => {
                    let t = e,
                        n = (t.skipped ? ? []).filter(Boolean);
                    n.length ? s({
                        title: `${t.updated??0} leave rule(s) saved`,
                        message: `Not found (creation isn't supported here yet): ${n.join(`, `)}`,
                        variant: `error`
                    }) : s({
                        title: `Leave rules saved ✓`,
                        message: ``,
                        variant: `success`
                    })
                },
                onError: e => s({
                    title: `Save failed`,
                    message: e instanceof Error ? e.message : `Could not save leave rules.`,
                    variant: `error`
                })
            })
        },
        [y, b] = (0, Y.useState)(!1),
        [x, S] = (0, Y.useState)({
            name: ``,
            credit_cycle: `Monthly`,
            credit_period: `Start`,
            annual_quota: 12,
            credited: 1
        }),
        ee = () => {
            if (!x.name.trim()) {
                s({
                    title: `Leave type`,
                    message: `Enter a leave name.`,
                    variant: `error`
                });
                return
            }
            m(e => [...e, { ...x,
                name: x.name.trim()
            }]), S({
                name: ``,
                credit_cycle: `Monthly`,
                credit_period: `Start`,
                annual_quota: 12,
                credited: 1
            }), b(!1)
        },
        C = r ? .weekly_off ? ? [`sat`, `sun`];
    return (0, X.jsxs)(`div`, {
        id: `o22-admin-attendance`,
        children: [(0, X.jsxs)(`div`, {
            className: `onb-ai`,
            style: {
                marginBottom: 18
            },
            children: [(0, X.jsx)(`div`, {
                className: `onb-ai-icon`,
                children: `🕐`
            }), (0, X.jsxs)(`div`, {
                className: `onb-ai-body`,
                children: [(0, X.jsxs)(`div`, {
                    className: `onb-ai-label`,
                    children: [`Attendance & leave · Step `, t, ` of `, n]
                }), (0, X.jsx)(`div`, {
                    className: `onb-ai-text`,
                    children: `Set your shifts, grace windows, and leave types. Everything stays editable later — just pick a starting point.`
                })]
            })]
        }), (0, X.jsxs)(`div`, {
            className: `onb-card`,
            style: {
                marginBottom: 16
            },
            children: [(0, X.jsx)(`div`, {
                className: `onb-card-title`,
                children: `Simplify Shifts and Leaves`
            }), (0, X.jsxs)(`div`, {
                style: {
                    display: `grid`,
                    gridTemplateColumns: `repeat(auto-fit, minmax(180px, 1fr))`,
                    gap: 12,
                    marginTop: 12
                },
                children: [(0, X.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, X.jsx)(`label`, {
                        className: `form-label`,
                        children: `In Time`
                    }), (0, X.jsx)(`input`, {
                        className: `form-input`,
                        type: `time`,
                        value: c.in_time,
                        onChange: e => l(t => ({ ...t,
                            in_time: e.target.value
                        }))
                    })]
                }), (0, X.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, X.jsx)(`label`, {
                        className: `form-label`,
                        children: `Out Time`
                    }), (0, X.jsx)(`input`, {
                        className: `form-input`,
                        type: `time`,
                        value: c.out_time,
                        onChange: e => l(t => ({ ...t,
                            out_time: e.target.value
                        }))
                    })]
                }), (0, X.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, X.jsx)(`label`, {
                        className: `form-label`,
                        children: `Grace Time (min)`
                    }), (0, X.jsx)(`input`, {
                        className: `form-input`,
                        type: `number`,
                        min: 0,
                        value: c.grace_min,
                        onChange: e => l(t => ({ ...t,
                            grace_min: Number(e.target.value)
                        }))
                    })]
                }), (0, X.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, X.jsx)(`label`, {
                        className: `form-label`,
                        children: `Full Day Min (min)`
                    }), (0, X.jsx)(`input`, {
                        className: `form-input`,
                        type: `number`,
                        min: 0,
                        value: c.full_day_min,
                        onChange: e => l(t => ({ ...t,
                            full_day_min: Number(e.target.value)
                        }))
                    })]
                }), (0, X.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, X.jsx)(`label`, {
                        className: `form-label`,
                        children: `Half Day Min (min)`
                    }), (0, X.jsx)(`input`, {
                        className: `form-input`,
                        type: `number`,
                        min: 0,
                        value: c.half_day_min,
                        onChange: e => l(t => ({ ...t,
                            half_day_min: Number(e.target.value)
                        }))
                    })]
                })]
            }), (0, X.jsxs)(`div`, {
                style: {
                    marginTop: 12,
                    display: `flex`,
                    alignItems: `center`,
                    gap: 8,
                    flexWrap: `wrap`
                },
                children: [(0, X.jsx)(`span`, {
                    style: {
                        fontSize: 11.5,
                        fontWeight: 600,
                        color: `var(--ink-muted)`
                    },
                    children: `Weekly Off:`
                }), [`mon`, `tue`, `wed`, `thu`, `fri`, `sat`, `sun`].map(e => (0, X.jsx)(`span`, {
                    className: `chip ${C.includes(e)?`cv`:`ci`}`,
                    style: {
                        textTransform: `capitalize`
                    },
                    children: e.slice(0, 3)
                }, e))]
            }), (0, X.jsx)(`div`, {
                style: {
                    display: `flex`,
                    justifyContent: `flex-end`,
                    marginTop: 14
                },
                children: (0, X.jsx)(`button`, {
                    className: `btn bp bsm`,
                    onClick: _,
                    disabled: a.isPending,
                    children: a.isPending ? `Saving…` : `Save Attendance Rules`
                })
            })]
        }), (0, X.jsxs)(`div`, {
            className: `onb-card`,
            children: [(0, X.jsxs)(`div`, {
                className: `onb-card-title`,
                children: [`Leave rules `, (0, X.jsx)(`span`, {
                    className: `onb-card-sub`,
                    children: `— credit cycle & annual quota per type`
                }), (0, X.jsx)(`span`, {
                    style: {
                        marginLeft: `auto`
                    },
                    children: (0, X.jsx)(`button`, {
                        className: `btn bs bxs`,
                        onClick: () => b(e => !e),
                        children: `＋ Add leave type`
                    })
                })]
            }), y && (0, X.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    flexWrap: `wrap`,
                    alignItems: `flex-end`,
                    marginBottom: 12,
                    padding: 12,
                    border: `1px solid var(--edge-soft)`,
                    borderRadius: 12
                },
                children: [(0, X.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, X.jsx)(`label`, {
                        className: `form-label`,
                        children: `Leave name`
                    }), (0, X.jsx)(`input`, {
                        className: `form-input`,
                        placeholder: `e.g. Bereavement Leave`,
                        value: x.name,
                        onChange: e => S(t => ({ ...t,
                            name: e.target.value
                        }))
                    })]
                }), (0, X.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, X.jsx)(`label`, {
                        className: `form-label`,
                        children: `Credit cycle`
                    }), (0, X.jsxs)(`select`, {
                        className: `form-input f-select`,
                        value: x.credit_cycle,
                        onChange: e => S(t => ({ ...t,
                            credit_cycle: e.target.value
                        })),
                        children: [(0, X.jsx)(`option`, {
                            children: `Monthly`
                        }), (0, X.jsx)(`option`, {
                            children: `Annually`
                        }), (0, X.jsx)(`option`, {
                            children: `One-time`
                        })]
                    })]
                }), (0, X.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, X.jsx)(`label`, {
                        className: `form-label`,
                        children: `Credit period`
                    }), (0, X.jsxs)(`select`, {
                        className: `form-input f-select`,
                        value: x.credit_period,
                        onChange: e => S(t => ({ ...t,
                            credit_period: e.target.value
                        })),
                        children: [(0, X.jsx)(`option`, {
                            children: `Start`
                        }), (0, X.jsx)(`option`, {
                            children: `End`
                        })]
                    })]
                }), (0, X.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, X.jsx)(`label`, {
                        className: `form-label`,
                        children: `Annual leave`
                    }), (0, X.jsx)(`input`, {
                        className: `form-input`,
                        type: `number`,
                        min: 0,
                        style: {
                            width: 90
                        },
                        value: x.annual_quota,
                        onChange: e => S(t => ({ ...t,
                            annual_quota: Number(e.target.value)
                        }))
                    })]
                }), (0, X.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, X.jsx)(`label`, {
                        className: `form-label`,
                        children: `Credited / cycle`
                    }), (0, X.jsx)(`input`, {
                        className: `form-input`,
                        type: `number`,
                        min: 0,
                        step: .5,
                        style: {
                            width: 90
                        },
                        value: x.credited,
                        onChange: e => S(t => ({ ...t,
                            credited: Number(e.target.value)
                        }))
                    })]
                }), (0, X.jsxs)(`span`, {
                    style: {
                        display: `flex`,
                        gap: 8
                    },
                    children: [(0, X.jsx)(`button`, {
                        className: `btn bs bsm`,
                        onClick: () => b(!1),
                        children: `Cancel`
                    }), (0, X.jsx)(`button`, {
                        className: `btn bp bsm`,
                        onClick: ee,
                        children: `Add Leave Type`
                    })]
                })]
            }), (0, X.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 12,
                    marginBottom: 12,
                    marginTop: 8
                },
                children: [(0, X.jsxs)(`label`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 6,
                        cursor: `pointer`
                    },
                    children: [(0, X.jsx)(`input`, {
                        type: `radio`,
                        name: `leave-year`,
                        checked: u === `calendar`,
                        onChange: () => d(`calendar`),
                        style: {
                            accentColor: `var(--accent)`
                        }
                    }), (0, X.jsx)(`span`, {
                        style: {
                            fontSize: 12.5
                        },
                        children: `Calendar Year`
                    })]
                }), (0, X.jsxs)(`label`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 6,
                        cursor: `pointer`
                    },
                    children: [(0, X.jsx)(`input`, {
                        type: `radio`,
                        name: `leave-year`,
                        checked: u === `financial`,
                        onChange: () => d(`financial`),
                        style: {
                            accentColor: `var(--accent)`
                        }
                    }), (0, X.jsx)(`span`, {
                        style: {
                            fontSize: 12.5
                        },
                        children: `Financial Year`
                    })]
                })]
            }), (0, X.jsx)(`div`, {
                className: `p2-tbl`,
                style: {
                    overflowX: `auto`
                },
                children: (0, X.jsxs)(`table`, {
                    children: [(0, X.jsx)(`thead`, {
                        children: (0, X.jsxs)(`tr`, {
                            children: [(0, X.jsx)(`th`, {
                                children: `Leave name`
                            }), (0, X.jsx)(`th`, {
                                children: `Credit cycle`
                            }), (0, X.jsx)(`th`, {
                                children: `Credit period`
                            }), (0, X.jsx)(`th`, {
                                children: `Annual leave`
                            }), (0, X.jsx)(`th`, {
                                children: `Credited`
                            }), (0, X.jsx)(`th`, {
                                style: {
                                    textAlign: `right`
                                },
                                children: `Remove`
                            })]
                        })
                    }), (0, X.jsxs)(`tbody`, {
                        children: [p.map((e, t) => (0, X.jsxs)(`tr`, {
                            children: [(0, X.jsx)(`td`, {
                                style: {
                                    fontSize: 12.5,
                                    fontWeight: 600
                                },
                                children: e.name
                            }), (0, X.jsx)(`td`, {
                                children: e.credit_cycle
                            }), (0, X.jsx)(`td`, {
                                children: e.credit_period
                            }), (0, X.jsx)(`td`, {
                                children: e.annual_quota
                            }), (0, X.jsx)(`td`, {
                                children: e.credited
                            }), (0, X.jsx)(`td`, {
                                style: {
                                    textAlign: `right`
                                },
                                children: (0, X.jsx)(`button`, {
                                    className: `onb-kmini gh`,
                                    title: `Remove`,
                                    onClick: () => m(e => e.filter((e, n) => n !== t)),
                                    children: `✕`
                                })
                            })]
                        }, e.id ? ? `${e.name}-${t}`)), p.length === 0 && (0, X.jsx)(`tr`, {
                            children: (0, X.jsx)(`td`, {
                                colSpan: 6,
                                style: {
                                    color: `var(--ink-muted)`,
                                    fontSize: 12
                                },
                                children: `No leave types yet — add one above.`
                            })
                        })]
                    })]
                })
            }), (0, X.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    justifyContent: `space-between`,
                    marginTop: 14
                },
                children: [(0, X.jsx)(`button`, {
                    className: `onb-back`,
                    style: {
                        margin: 0
                    },
                    onClick: e,
                    children: `Skip`
                }), (0, X.jsx)(`button`, {
                    className: `btn bp bsm`,
                    onClick: v,
                    disabled: o.isPending,
                    children: o.isPending ? `Saving…` : `Save`
                })]
            })]
        })]
    })
}
var tr = {
        pf_enabled: !0,
        pf_formula: `Basic * 12%`,
        pf_fixed_amount: null,
        pf_custom_components: null,
        pf_percent: null,
        esi_enabled: !1,
        pt_enabled: !1,
        da_enabled: !1,
        is_gross_based: !1,
        pay_cycle_start: 1,
        pay_cycle_end: 31,
        detected_from_sheet: !1
    },
    nr = e => Math.min(31, Math.max(1, Math.round(Number(e)) || 1)),
    rr = e => Number.isInteger(e) && e >= 1 && e <= 31,
    $ = l(e => ({
        settings: { ...tr
        },
        flash: [],
        flashNonce: 0,
        setSetting: (t, n) => e(e => e.settings[t] === n ? e : {
            settings: { ...e.settings,
                [t]: n
            },
            flash: [t],
            flashNonce: e.flashNonce + 1
        }),
        setPayCycle: (t, n) => e(e => {
            let r = nr(t),
                i = nr(n),
                a = [];
            return r !== e.settings.pay_cycle_start && a.push(`pay_cycle_start`), i !== e.settings.pay_cycle_end && a.push(`pay_cycle_end`), a.length ? {
                settings: { ...e.settings,
                    pay_cycle_start: r,
                    pay_cycle_end: i
                },
                flash: a,
                flashNonce: e.flashNonce + 1
            } : e
        }),
        reset: t => e({
            settings: { ...tr,
                ...t
            },
            flash: [],
            flashNonce: 0
        })
    })),
    ir = {
        get: () => $.getState().settings,
        setSetting: (e, t) => $.getState().setSetting(e, t),
        setPayCycle: (e, t) => $.getState().setPayCycle(e, t),
        reset: e => $.getState().reset(e)
    },
    ar = (e, t) => typeof e == `boolean` ? e : e === 1 || e === `true` ? !0 : e === 0 || e === `false` ? !1 : t,
    or = (e, t) => rr(Number(e)) ? Number(e) : t;

function sr(e, t) {
    let n = e ? ? {},
        r = tr,
        i = typeof n.pf_formula == `string` && n.pf_formula ? n.pf_formula : t || r.pf_formula,
        a = e => typeof e == `number` && Number.isFinite(e) ? e : typeof e == `string` && e.trim() !== `` && Number.isFinite(Number(e)) ? Number(e) : null,
        o = Array.isArray(n.pf_custom_components) ? n.pf_custom_components.map(e => e && typeof e == `object` && `name` in e ? {
            name: String(e.name),
            type: String(e.type ? ? `basic`)
        } : null).filter(e => !!e && !!e.name) : null;
    return {
        pf_enabled: ar(n.pf_enabled, r.pf_enabled),
        pf_formula: i,
        pf_fixed_amount: a(n.pf_fixed_amount),
        pf_custom_components: o,
        pf_percent: a(n.pf_percent),
        esi_enabled: ar(n.esi_enabled, r.esi_enabled),
        pt_enabled: ar(n.pt_enabled, r.pt_enabled),
        da_enabled: ar(n.da_enabled ? ? n.is_enable_da, r.da_enabled),
        is_gross_based: ar(n.is_gross_based, r.is_gross_based),
        pay_cycle_start: or(n.pay_cycle_start ? ? n.pay_cycle_start_date, r.pay_cycle_start),
        pay_cycle_end: or(n.pay_cycle_end ? ? n.pay_cycle_end_date, r.pay_cycle_end),
        detected_from_sheet: ar(n.detected_from_sheet, !1)
    }
}
var cr = `Fixed Amount`,
    lr = `Custom Formula`,
    ur = [`Basic * 12%`, `(Basic + Special Allowance) * 12%`, cr],
    dr = `(Basic + DA) * 12%`;

function fr(e, t) {
    let n = (e && e.length ? e : ur).filter(e => e !== lr).filter(e => e !== dr);
    return [...t ? (() => {
        let e = n.indexOf(`Basic * 12%`);
        return [...n.slice(0, e + 1), dr, ...n.slice(e + 1)]
    })() : n, lr]
}
var pr = [];

function mr(e) {
    pr = e
}

function hr(e) {
    if (!e.pf_enabled || gr.includes(`pf_enabled`)) return null;
    if (e.pf_formula === `Fixed Amount` && !(typeof e.pf_fixed_amount == `number` && e.pf_fixed_amount > 0)) return `Enter a valid PF amount.`;
    if (e.pf_formula === `Custom Formula`) {
        if (!e.pf_custom_components ? .length) return `Select at least one component for the custom PF formula.`;
        if (!(typeof e.pf_percent == `number` && e.pf_percent > 0)) return `Enter the custom PF formula percent.`
    }
    return null
}
var gr = [];

function _r(e) {
    let t = {
        is_enable_da: `da_enabled`,
        pay_cycle_start_date: `pay_cycle`,
        pay_cycle_end_date: `pay_cycle`,
        pay_cycle_start: `pay_cycle`,
        pay_cycle_end: `pay_cycle`
    };
    return [...new Set(e.map(e => t[e] ? ? e))]
}

function vr(e) {
    gr = _r(e)
}
var yr = {
    pf_enabled: `PF`,
    esi_enabled: `ESI`,
    pt_enabled: `PT`,
    da_enabled: `DA`,
    is_gross_based: `The salary basis`,
    pay_cycle: `The pay cycle`
};

function br(e) {
    let t = e.startsWith(`pf_`) ? `pf_enabled` : e.startsWith(`pay_cycle`) ? `pay_cycle` : e;
    return gr.includes(t) ? t : null
}
var xr = ur;

function Sr(e) {
    xr = e
}

function Cr(e) {
    return e <= 1 ? 31 : e - 1
}

function wr(e, t) {
    let n = Number(t);
    if (t === null || t === `` || !Number.isFinite(n) || n <= 0) throw Error(`The PF amount must be a positive number.`);
    e.setSetting(`pf_fixed_amount`, n)
}

function Tr(e, t) {
    let n = Number(t);
    if (t === null || t === `` || !Number.isFinite(n) || n <= 0 || n > 100) throw Error(`The PF percent must be between 0 and 100.`);
    e.setSetting(`pf_percent`, n)
}

function Er(e, t) {
    let n = Array.isArray(t) ? t.map(e => e && typeof e == `object` && `name` in e ? String(e.name) : String(e)) : [];
    if (n.length === 0) throw Error(`Pick at least one component for the custom PF formula.`);
    let r = e => e.toLowerCase().replace(/[^a-z0-9]/g, ``),
        i = n.map(e => pr.find(t => r(t.name) === r(e)) ? ? null),
        a = n.filter((e, t) => !i[t]);
    if (a.length) throw Error(`Not a PF formula component: ${a.join(`, `)}. Pick from: ${pr.map(e=>e.name).join(`, `)}.`);
    e.setSetting(`pf_custom_components`, i)
}
var Dr = {
        getState: () => {
            let e = $.getState();
            return {
                settings: e.settings,
                pf_formula_options: xr,
                pf_components: pr.map(e => e.name),
                setSetting: (t, n, r) => {
                    if (!(t in tr) || t === `detected_from_sheet`) throw Error(`"${t}" is not a payroll setting.`);
                    let i = t;
                    if (i === `pay_cycle_start` || i === `pay_cycle_end`) throw Error(`Set the pay cycle by its start day.`);
                    let a = br(i);
                    if (a) throw Error(`${yr[a]} is already set up for your company; change it in Payroll settings.`);
                    if (i === `pf_fixed_amount`) return wr(e, n);
                    if (i === `pf_percent`) return Tr(e, n);
                    if (i === `pf_custom_components`) return Er(e, n);
                    if (typeof n != typeof tr[i]) throw Error(`${t} needs a ${typeof tr[i]}.`);
                    if (i === `pf_formula`) {
                        if (!xr.includes(n)) throw Error(`The PF formula must be one of: ${xr.join(`, `)}.`);
                        if (n === `Fixed Amount`) {
                            if (r ? .pf_fixed_amount === void 0) throw Error(`A Fixed Amount PF needs the amount — how much per month?`);
                            wr(e, r.pf_fixed_amount)
                        }
                        if (n === `Custom Formula`) {
                            if (r ? .pf_custom_components === void 0 || r ? .pf_percent === void 0) throw Error(`A custom PF formula needs its components (from: ${pr.map(e=>e.name).join(`, `)||`none available`}) and a percent.`);
                            Er(e, r.pf_custom_components), Tr(e, r.pf_percent)
                        }
                    }
                    e.setSetting(i, n)
                },
                setPayCycle: (t, n) => {
                    if (br(`pay_cycle`)) throw Error(`The pay cycle is already set up for your company; change it in Payroll settings.`);
                    let r = Number(t);
                    if (!rr(r)) throw Error(`The pay cycle start must be a day from 1 to 31.`);
                    let i = Cr(r);
                    if (n != null && n !== `` && Number(n) !== i) throw Error(`A pay cycle starting on day ${r} ends on day ${i}.`);
                    e.setPayCycle(r, i)
                }
            }
        },
        setState: e => {
            let t = e ? .settings;
            t && $.setState(e => ({
                settings: { ...t
                },
                flash: [],
                flashNonce: e.flashNonce + 1
            }))
        }
    },
    Or = {
        ok: !0,
        message: `Payroll settings save as you edit — approve the payroll setup to apply them.`
    },
    kr = 1600;

function Ar() {
    let e = $(e => e.flash),
        t = $(e => e.flashNonce),
        [n, r] = (0, Y.useState)([]);
    return (0, Y.useEffect)(() => {
        if (!t) return;
        r(e);
        let n = setTimeout(() => r([]), kr);
        return () => clearTimeout(n)
    }, [e, t]), e => n.includes(e) ? {
        background: `rgba(91,91,255,.14)`,
        borderRadius: 8,
        transition: `background .3s`
    } : {
        transition: `background .3s`
    }
}

function jr({
    note: e = null,
    onAccept: t,
    detected: n = null,
    locked: r = [],
    sources: i = null
}) {
    let a = $(e => e.settings),
        o = $(e => e.setSetting),
        s = $(e => e.setPayCycle),
        c = Ar(),
        l = bt(e => e.liveRunId),
        u = (e, t, n) => {
            l && t !== n && R(`edit`, `You changed ${e} to ${n}`, l, {
                field: e,
                before: t,
                after: n,
                step: `payroll`
            })
        },
        {
            data: d
        } = h(),
        f = fr(d ? .pf_contribution_options, a.da_enabled);
    (0, Y.useEffect)(() => Sr(f), [f.join(`|`)]);
    let p = !f.includes(a.pf_formula),
        m = d ? .component_list_for_formula ? ? [],
        g = d ? .component_options ? ? [];
    (0, Y.useEffect)(() => mr(g), [g]);
    let b = a.pf_formula === cr,
        x = a.pf_formula === lr,
        S = (a.pf_custom_components ? ? []).map(e => e.name),
        ee = e => {
            o(`pf_custom_components`, (S.includes(e) ? S.filter(t => t !== e) : [...S, e]).map(e => g.find(t => t.name === e) ? ? {
                name: e,
                type: `basic`
            }))
        },
        C = e => {
            o(`pf_formula`, e), e === `Custom Formula` && a.pf_percent === null && o(`pf_percent`, 12)
        },
        te = a.pf_enabled && !_r(r).includes(`pf_enabled`) ? hr(a) : null,
        ne = _r(r);
    (0, Y.useEffect)(() => vr(r), [r.join(`|`)]);
    let w = e => ne.includes(e),
        re = (0, X.jsx)(`span`, {
            className: `onb-pay-src onb-pay-lock`,
            children: `already set up`
        }),
        [ie, ae] = (0, Y.useState)(!1),
        oe = {
            pf_enabled: () => !!n && n.pf_enabled === a.pf_enabled && (!a.pf_enabled || n.pf_formula === a.pf_formula),
            esi_enabled: () => !!n && n.esi_enabled === a.esi_enabled,
            pt_enabled: () => !!n && n.pt_enabled === a.pt_enabled,
            da_enabled: () => !!n && n.da_enabled === a.da_enabled,
            is_gross_based: () => !!n && n.is_gross_based === a.is_gross_based,
            pay_cycle: () => !!n && n.pay_cycle_start === a.pay_cycle_start
        },
        T = e => {
            if (w(e)) return re;
            let t = i ? .[e] ? ? (a.detected_from_sheet && oe[e]() ? `sheet` : `default`);
            if (t === `you`) return null;
            let n = t === `sheet`;
            return (0, X.jsx)(`span`, {
                className: n ? `onb-pay-src` : `onb-pay-src onb-pay-default`,
                children: n ? `from sheet` : `default`
            })
        },
        se = (e, t) => (0, X.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 8
            },
            children: [(0, X.jsx)(`div`, {
                style: {
                    flex: 1,
                    minWidth: 0
                },
                children: t
            }), T(e)]
        }),
        E = (e, t, n) => (0, X.jsx)(`div`, {
            style: c(e),
            "data-testid": `payroll-setting-${e}`,
            "data-kai-key": `payroll:${e}`,
            children: se(e, (0, X.jsx)(v, {
                label: t,
                ...n ? {
                    hint: n
                } : {},
                editing: !0,
                disabled: w(e),
                value: a[e],
                onChange: n => {
                    o(e, n), u(t.replace(/^Enable /, ``), a[e] ? `On` : `Off`, n ? `On` : `Off`)
                }
            }))
        }),
        ce = ne.length > 0,
        D = () => {
            ae(!0), t ? .()
        };
    return (0, X.jsxs)(`div`, {
        className: `onb-card`,
        id: `o22-pay-settings-card`,
        style: {
            marginBottom: 14
        },
        children: [(0, X.jsxs)(`div`, {
            className: `onb-card-title`,
            children: [`Payroll settings`, (0, X.jsx)(`span`, {
                style: {
                    float: `right`
                },
                children: (0, X.jsx)(on, {
                    section: `payroll`
                })
            })]
        }), e && (0, X.jsx)(`div`, {
            role: `status`,
            className: `onb-card-sub`,
            style: {
                margin: `0 0 8px`
            },
            "data-testid": `payroll-settings-note`,
            children: e
        }), ce && (0, X.jsx)(`div`, {
            className: `onb-card-sub`,
            style: {
                margin: `0 0 8px`
            },
            "data-testid": `payroll-settings-locked-note`,
            children: `🔒 Settings marked "already set up" are your company's existing payroll settings — they stay as they are here.`
        }), E(`pf_enabled`, `Enable PF`), a.pf_enabled && (0, X.jsxs)(`div`, {
            style: c(`pf_formula`),
            "data-kai-key": `payroll:pf_formula`,
            children: [(0, X.jsx)(_, {
                label: `Employer contribution based on`,
                children: (0, X.jsxs)(`select`, {
                    className: `p2-cfg-input`,
                    "aria-label": `PF contribution formula`,
                    disabled: w(`pf_enabled`),
                    value: a.pf_formula,
                    onChange: e => {
                        u(`PF rule`, a.pf_formula, e.target.value), C(e.target.value)
                    },
                    children: [p && (0, X.jsxs)(`option`, {
                        value: a.pf_formula,
                        children: [a.pf_formula, ` (from your sheet)`]
                    }), f.map(e => (0, X.jsx)(`option`, {
                        value: e,
                        children: e
                    }, e))]
                })
            }), b && (0, X.jsx)(_, {
                label: `Amount`,
                children: (0, X.jsx)(`input`, {
                    className: `p2-cfg-input`,
                    type: `number`,
                    min: `0`,
                    step: `0.01`,
                    "aria-label": `PF fixed amount`,
                    placeholder: w(`pf_enabled`) ? `Your saved amount` : `Amount`,
                    disabled: w(`pf_enabled`),
                    value: a.pf_fixed_amount ? ? ``,
                    onChange: e => o(`pf_fixed_amount`, e.target.value === `` ? null : Number(e.target.value))
                })
            }), x && (0, X.jsx)(_, {
                label: `Custom formula`,
                children: (0, X.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        flexDirection: `column`,
                        gap: 8,
                        width: `100%`
                    },
                    children: [(0, X.jsxs)(`div`, {
                        style: {
                            maxHeight: 180,
                            overflowY: `auto`,
                            border: `1px solid rgba(15,18,30,.14)`,
                            borderRadius: 8,
                            padding: 6,
                            display: `flex`,
                            flexDirection: `column`,
                            gap: 2
                        },
                        children: [m.length === 0 && (0, X.jsx)(`span`, {
                            style: {
                                fontSize: 12,
                                color: `var(--ink-faint)`,
                                padding: 6
                            },
                            children: `No components available.`
                        }), m.map(e => (0, X.jsxs)(`label`, {
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                gap: 8,
                                padding: `5px 7px`,
                                borderRadius: 6,
                                fontSize: 12.5,
                                cursor: `pointer`
                            },
                            children: [(0, X.jsx)(`input`, {
                                type: `checkbox`,
                                disabled: w(`pf_enabled`),
                                checked: S.includes(e),
                                onChange: () => ee(e)
                            }), e]
                        }, e))]
                    }), (0, X.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            gap: 8
                        },
                        children: [(0, X.jsxs)(`span`, {
                            style: {
                                fontSize: 12.5,
                                fontFamily: `monospace`,
                                color: `var(--ink-muted)`
                            },
                            children: [`(`, S.join(` + `) || `—`, `) ×`]
                        }), (0, X.jsx)(`input`, {
                            className: `p2-cfg-input`,
                            type: `number`,
                            min: `0`,
                            step: `0.01`,
                            style: {
                                width: 80
                            },
                            "aria-label": `PF custom formula percent`,
                            disabled: w(`pf_enabled`),
                            value: a.pf_percent ? ? ``,
                            onChange: e => o(`pf_percent`, e.target.value === `` ? null : Number(e.target.value))
                        }), (0, X.jsx)(`span`, {
                            style: {
                                fontSize: 12.5
                            },
                            children: `%`
                        })]
                    })]
                })
            }), te && (0, X.jsxs)(`div`, {
                role: `alert`,
                style: {
                    fontSize: 12,
                    color: `var(--danger, #dc2626)`,
                    margin: `4px 0 8px`
                },
                children: [te, ` Not saved until then.`]
            })]
        }), E(`esi_enabled`, `Enable ESI`), E(`pt_enabled`, `Professional Tax`), E(`da_enabled`, `Enable DA for payroll calculation`, `Dearness Allowance in CTC`), (0, X.jsx)(`div`, {
            style: c(`is_gross_based`),
            "data-kai-key": `payroll:is_gross_based`,
            children: se(`is_gross_based`, (0, X.jsx)(_, {
                label: `Salary structure based on`,
                children: (0, X.jsx)(`span`, {
                    role: `radiogroup`,
                    "aria-label": `Salary structure based on`,
                    className: `onb-seg`,
                    children: [
                        [`Gross`, !0],
                        [`CTC`, !1]
                    ].map(([e, t]) => (0, X.jsx)(`button`, {
                        type: `button`,
                        role: `radio`,
                        "aria-checked": a.is_gross_based === t,
                        disabled: w(`is_gross_based`),
                        onClick: () => o(`is_gross_based`, t),
                        children: e
                    }, e))
                })
            }))
        }), (0, X.jsx)(`div`, {
            style: { ...c(`pay_cycle_start`),
                ...c(`pay_cycle_end`)
            },
            "data-kai-key": `payroll:pay_cycle`,
            children: se(`pay_cycle`, (0, X.jsx)(_, {
                label: `Pay Cycle`,
                children: (0, X.jsxs)(`span`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 8,
                        fontSize: 12.5
                    },
                    children: [`From`, ` `, (0, X.jsx)(y, {
                        disabled: w(`pay_cycle`),
                        value: String(a.pay_cycle_start),
                        onChange: e => {
                            u(`pay cycle`, `from the ${Mr(a.pay_cycle_start)}`, `from the ${Mr(Number(e))}`), s(Number(e), Cr(Number(e)))
                        }
                    }), ` `, `To `, (0, X.jsx)(`b`, {
                        style: {
                            display: `inline-block`,
                            minWidth: 22,
                            textAlign: `center`
                        },
                        children: a.pay_cycle_start === 1 ? `end of month` : `${Mr(a.pay_cycle_end)} (next month)`
                    })]
                })
            }))
        }), t && (0, X.jsx)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                justifyContent: `flex-end`,
                marginTop: 10
            },
            children: ie ? (0, X.jsx)(`span`, {
                className: `onb-card-sub`,
                role: `status`,
                style: {
                    alignSelf: `center`
                },
                children: `Settings saved`
            }) : (0, X.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                onClick: D,
                disabled: !!te,
                children: `Save settings`
            })
        })]
    })
}
var Mr = e => `${e}${e%10==1&&e!==11?`st`:e%10==2&&e!==12?`nd`:e%10==3&&e!==13?`rd`:`th`}`,
    Nr = new Map,
    Pr = Promise.resolve(),
    Fr = l(() => ({
        tick: 0,
        note: null
    })),
    Ir = e => Fr.setState(t => ({
        tick: t.tick + 1,
        ...e === void 0 ? {} : {
            note: e
        }
    }));

function Lr(e) {
    let t = Nr.get(e);
    return t || (t = {
        seeded: !1,
        version: null,
        lastSaved: ``,
        seedJson: ``
    }, Nr.set(e, t)), t
}

function Rr(e, t, n) {
    let r = Lr(e),
        i = JSON.stringify(t),
        a = typeof n == `number` ? n : null;
    if (r.seeded) {
        if (!(a !== null && a !== r.version || i !== r.seedJson)) return;
        if (i === r.lastSaved && (a === null || a === r.version)) {
            r.seedJson = i;
            return
        }
        let e = $.getState();
        if (e.flashNonce > 0 && JSON.stringify(e.settings) !== r.lastSaved) return
    }
    r.seeded = !0, r.version = a, r.seedJson = i, r.lastSaved = i, ir.reset(t), Ir()
}

function zr(e) {
    let t = Pr.catch(() => void 0).then(() => Br(e));
    return Pr = t, t
}
async function Br(e) {
    let t = Lr(e);
    if (!t.seeded || $.getState().flashNonce === 0) return;
    let n = $.getState().settings,
        r = JSON.stringify(n);
    if (r === t.lastSaved) return;
    let i = hr(n);
    if (i) throw Error(i);
    let a;
    try {
        a = await o(P, {
            method: `POST`,
            body: JSON.stringify({
                run_id: e,
                action: `payroll_settings`,
                settings: n,
                ...t.version === null ? {} : {
                    base_version: t.version
                }
            })
        })
    } catch (e) {
        if (e ? .status === 409) {
            t.seeded = !1, t.lastSaved = ``, t.seedJson = ``;
            let n = e.message;
            Ir(`${typeof n==`string`&&n.trim()?n.trim():`These settings changed elsewhere`} Reloaded the saved settings.`), Ee(P)
        }
        throw e
    }
    if (a && a.ok === !1) throw Error(`payroll_settings refused`);
    typeof a ? .version == `number` && (t.version = a.version), t.lastSaved = r, Ir(null), Ee(P)
}
var Vr = new Map;

function Hr(e, t) {
    Vr.set(e, JSON.stringify(t))
}

function Ur(e, t) {
    let n = Pr.catch(() => void 0).then(async () => {
        let n = JSON.stringify(t);
        if (Vr.get(e) !== n) try {
            let r = await o(P, {
                method: `POST`,
                body: JSON.stringify({
                    run_id: e,
                    action: `payroll_overrides`,
                    overrides: t
                })
            });
            if (r && r.ok === !1) throw console.warn(`[payroll_overrides] refused`, e, r), Error(`payroll_overrides refused`);
            console.info(`[payroll_overrides] saved`, e, t.length, `override(s)`), Vr.set(e, n)
        } catch (t) {
            if (console.warn(`[payroll_overrides] failed`, e, t ? .status, t ? .message), t ? .status === 409) {
                Vr.set(e, n), Ir(`Payroll was already applied — later salary edits here are not saved to it.`);
                return
            }
            throw t
        }
    });
    return Pr = n, n
}
var Wr = Promise.resolve(),
    Gr = null;

function Kr(e, t) {
    (!Gr || Gr.runId !== e) && (Gr = {
        runId: e,
        v: typeof t == `number` ? t : null
    })
}

function qr(e) {
    let t = `rows-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    return Te.setState(n => ({
        messages: [...n.messages, {
            id: t,
            role: `assistant`,
            content: e
        }]
    })), t
}
var Jr = new Set;

function Yr() {
    if (Jr.size === 0) return;
    let e = new Set(Jr);
    Jr.clear(), Te.setState(t => ({
        messages: t.messages.filter(t => !e.has(t.id))
    }))
}

function Xr(e, t, n) {
    Wr = Wr.catch(() => void 0).then(async () => {
        let r = Gr && Gr.runId === e ? Gr.v : null;
        try {
            let i = await o(P, {
                method: `POST`,
                body: JSON.stringify({
                    run_id: e,
                    action: `payroll_rows`,
                    ...t,
                    ...r === null ? {} : {
                        base_version: r
                    }
                })
            });
            if ((!i || i.ok !== !1) && Fe(e), i && i.ok === !1) {
                qr(`✗ Couldn't ${n}: ${typeof i.message==`string`&&i.message?i.message:`the server refused it`}.`);
                return
            }
            Gr = typeof i ? .rows_version == `number` ? {
                runId: e,
                v: i.rows_version
            } : null, i ? .next === `reproposing` && Jr.add(qr(`Recalculating the salary structures with that change…`))
        } catch (e) {
            let t = e ? .status,
                r = e ? .message;
            Gr = null, qr(`✗ Couldn't ${n}: ${t===409?`the list changed meanwhile — say it again`:typeof r==`string`&&r?r:`try again`}.`)
        } finally {
            Ee(P)
        }
    })
}
var Zr = 25,
    Qr = [`rgba(91,91,255,.07)`, `rgba(34,197,94,.09)`, `rgba(234,179,8,.11)`],
    $r = e => Qr[Math.abs(Number(e) || 0) % Qr.length],
    ei = new Set([`component_breakdown`, `total_of_all_components`, `source`, `pf_info`, `payroll_settings`, `employee_id`, `error`]);

function ti(e) {
    let t = new Map;
    for (let n of e) {
        let e = n.pf_info;
        if (e && typeof e == `object`) {
            let n = e.company_pf_formula ? ? e.calculation_formula;
            n && t.set(String(n), (t.get(String(n)) ? ? 0) + 1)
        }
    }
    let n, r = 0;
    return t.forEach((e, t) => {
        e > r && (n = t, r = e)
    }), n
}
var ni = e => e.toLowerCase().replace(/[^a-z0-9]/g, ``),
    ri = new Set([`empid`, `employeeid`, `employeecode`, `empcode`, `fullname`, `name`, `firstname`, `lastname`, `email`, `emailid`, `officialemail`, `officialemailid`, `phone`, `phonenumber`, `contactnumber`, `mobile`, `salarystructure`, `gross`, `grosssalary`, `netpay`, `total`, `department`, `designation`]),
    ii = e => ri.has(ni(e)) || ni(e).includes(`ctc`),
    ai = /^employee\s*\d+$/i;

function oi(e) {
    let t = 5381;
    for (let n = 0; n < e.length; n++) t = (t << 5) + t + e.charCodeAt(n) | 0;
    return (t >>> 0).toString(36)
}
var si = e => `kai-payroll-job-seen:${e}`;

function ci(e) {
    try {
        return !!localStorage.getItem(si(e))
    } catch {
        return !1
    }
}

function li(e) {
    try {
        localStorage.setItem(si(e), `1`)
    } catch {}
}
var ui = {
    P: {
        label: `Processing`,
        cls: `cl`
    },
    C: {
        label: `Done`,
        cls: `cp`
    },
    F: {
        label: `Not set up`,
        cls: `ca`
    }
};

function di(e) {
    return mi(e, `Emp Id`) || mi(e, `Emp ID`)
}

function fi(e, t) {
    let n = mi(e, `Full Name`).trim();
    if (n && !ai.test(n)) return n;
    let r = ni(di(e)),
        i = e => e.replace(/\D/g, ``).replace(/^0+/, ``),
        a = r ? t.find(e => e.id && (ni(e.id) === r || i(e.id) !== `` && i(e.id) === i(r))) : void 0;
    return a ? .name ? a.name : n || di(e)
}
var pi = /(\bid\b|emp ?id|phone|mobile|contact|account|a\/c|aadh?aar|\bpan\b|\bpin\b|pin ?code|ifsc|\buan\b|number|\bno\b|code|date|dob|doj|year|month|days|\bage\b|structure|percent|%)/i;

function mi(e, t) {
    let n = e[t];
    if (n != null && typeof n != `object`) return pi.test(t) ? String(n) : Ei(n);
    let r = e.component_breakdown;
    if (Array.isArray(r)) {
        for (let e of r)
            if (e && typeof e == `object`) {
                let n = e;
                if (n.name === t || n.component === t) {
                    let e = n.amount;
                    return Ei(e && typeof e == `object` ? e.default : e)
                }
            }
    }
    return ``
}

function hi(e, t) {
    let n = e[t];
    if (typeof n == `number` && Number.isFinite(n)) return n;
    if (typeof n == `string` && n.trim() !== `` && Number.isFinite(Number(n.replace(/,/g, ``)))) return Number(n.replace(/,/g, ``));
    let r = e.component_breakdown;
    if (Array.isArray(r))
        for (let e of r) {
            let n = e && typeof e == `object` ? e : {};
            if (n.name === t || n.component === t) {
                let e = n.amount && typeof n.amount == `object` ? n.amount.default : n.amount,
                    t = Number(e);
                return e != null && e !== `` && Number.isFinite(t) ? t : null
            }
        }
    return null
}
var gi = new Map,
    _i = new Set;

function vi(e) {
    let t = e ? ? {},
        n = t.sources ? ? t.settings ? .sources;
    return n && typeof n == `object` ? n : null
}

function yi(e, t) {
    let n = e => e.toLowerCase().replace(/[^a-z0-9]/g, ``),
        r = n(t);
    if (r) return (e.find(e => n(e.id) === r) ? ? e.find(e => n(e.name) === r) ? ? (() => {
        let t = e.filter(e => n(e.name).startsWith(r));
        return t.length === 1 ? t[0] : void 0
    })()) ? .name || void 0
}

function bi(e) {
    let t = e instanceof s ? String(e.details ? .error ? ? e.code ? ? ``) : ``,
        n = e instanceof s ? e.status : 0;
    return /no_salaries_in_file/.test(t) ? `That file has no salaries Kai can read — it needs each person's CTC or gross.` : /bad_attachment/.test(t) || n === 400 ? `Kai couldn't read that file — upload an Excel or CSV salary sheet.` : /not_waiting_for_salaries/.test(t) || n === 409 ? `Salaries are no longer needed here. This step has moved on.` : e instanceof xt ? e.message : `Couldn't send that file — try again.`
}

function xi({
    runId: e,
    conversationId: t,
    title: n,
    lines: r,
    canLater: i
}) {
    let a = (0, Y.useRef)(null),
        [s, c] = (0, Y.useState)(null),
        [l, u] = (0, Y.useState)(null),
        [d, f] = (0, Y.useState)(null),
        p = async n => {
            let r = U(n);
            if (r) {
                u(r);
                return
            }
            c(`file`), u(null);
            try {
                let r = await nt(n, t ? ? Te.getState().conversationId);
                await o(P, {
                    method: `POST`,
                    body: JSON.stringify({
                        run_id: e,
                        action: `payroll_file`,
                        attachment_id: r.attachment_id
                    })
                }), Fe(e), Ee(P), f(n.name), R(`edit`, `You uploaded the salary file ${n.name} — Kai is working out the salaries`, e)
            } catch (e) {
                u(bi(e))
            } finally {
                c(null)
            }
        },
        m = async () => {
            c(`later`), u(null);
            try {
                let t = await o(P, {
                    method: `POST`,
                    body: JSON.stringify({
                        run_id: e,
                        action: `payroll_later`
                    })
                });
                if (t && t.ok === !1) {
                    u(typeof t.message == `string` && t.message ? t.message : `Couldn't move on — try again.`);
                    return
                }
                Ee(P);
                for (let e of [2e3, 5e3]) window.setTimeout(() => Ee(P), e);
                R(`edit`, `You chose to do payroll later — moving on to invites`, e)
            } catch {
                u(`Couldn't move on — try again.`)
            } finally {
                c(null)
            }
        };
    return (0, X.jsxs)(`div`, {
        className: `onb-card`,
        "data-testid": `kai-payroll-blocked`,
        style: {
            marginBottom: 14
        },
        children: [(0, X.jsx)(`div`, {
            className: `onb-card-title`,
            children: n
        }), (0, X.jsx)(`div`, {
            className: `onb-card-sub`,
            style: {
                marginBottom: 12
            },
            children: r.map((e, t) => (0, X.jsx)(`span`, {
                style: {
                    display: `block`,
                    marginTop: t ? 4 : 0
                },
                children: e
            }, t))
        }), d && (0, X.jsxs)(`div`, {
            role: `status`,
            style: {
                fontSize: 12.5,
                marginBottom: 10
            },
            children: [`⟳ Kai is reading `, d, `. Salaries will show here when it's done.`]
        }), l && (0, X.jsx)(`div`, {
            role: `alert`,
            className: `onb-kai-err`,
            style: {
                marginBottom: 10
            },
            children: l
        }), (0, X.jsx)(`input`, {
            ref: a,
            type: `file`,
            accept: `.xlsx,.xls,.csv`,
            style: {
                display: `none`
            },
            onChange: e => {
                let t = e.target.files ? .[0];
                e.target.value = ``, t && p(t)
            }
        }), (0, X.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                flexWrap: `wrap`
            },
            children: [(0, X.jsx)(`button`, {
                className: `btn bp bsm`,
                disabled: !!s,
                onClick: () => a.current ? .click(),
                children: s === `file` ? `Uploading…` : `Upload salary file`
            }), (0, X.jsx)(`button`, {
                className: `btn bs bsm`,
                disabled: !!s,
                onClick: () => Te.getState().setOpen(!0),
                children: `Tell Kai the salaries`
            }), i && (0, X.jsx)(`button`, {
                className: `btn bs bsm`,
                disabled: !!s,
                onClick: () => void m(),
                children: s === `later` ? `Moving on…` : `Do payroll later`
            })]
        })]
    })
}

function Si(e) {
    let t = e ? .cards.payroll_propose ? ? {};
    if (typeof t.message == `string` && t.message.trim()) return t.message.trim();
    let n = e ? .parked_message ? .trim();
    if (n) return n;
    let r = e ? .guide ? .needs_attention.find(e => e.step === `payroll`) ? .text;
    if (r) return r;
    let i = e ? .cards.payroll_propose ? ? {},
        a = [i.message, i.status_text, i.text].find(e => typeof e == `string` && e.trim());
    return typeof a == `string` ? a.trim() : `Kai couldn't set up salaries from your sheet. Upload a salary sheet, tell Kai each person's salary, or do it later.`
}

function Ci(e) {
    let t = e ? .payroll_settings_locked;
    return Array.isArray(t) ? t.filter(e => typeof e == `string`) : []
}
var wi = /balanc/i;

function Ti(e, t, n, r) {
    let i = Object.keys(e),
        a = e => e.toLowerCase().replace(/[^a-z]/g, ``),
        o = i.find(e => a(e) === `ctc`) ? ? i.find(e => /ctc/i.test(e) && !/revis/i.test(e)),
        s = i.find(e => a(e) === `gross` || a(e) === `grosssalary`),
        c = o ? hi(e, o) : null,
        l = s ? hi(e, s) : null,
        u = r ? l ? ? c : c ? ? l;
    if (u === null || !t) return null;
    let d = Object.keys(t.earnings_components).filter(e => e !== n && !wi.test(String(t.earnings_components[e]))),
        f = r ? [] : Object.keys(t.deduction_components).filter(e => /employer/i.test(e)),
        p = [...d, ...f].reduce((t, n) => t + (hi(e, n) ? ? 0), 0);
    return Math.max(0, Math.round(u - p))
}

function Ei(e) {
    if (e == null || e === ``) return ``;
    let t = Number(e);
    return Number.isFinite(t) && String(e).trim() !== `` ? t.toLocaleString(`en-IN`) : String(e)
}

function Di(e) {
    let t = e.toLowerCase().replace(/[₹,\s]/g, ``).replace(/rs\.?/, ``),
        n = /^(\d+(?:\.\d+)?)(lpa|lakhs?|lacs?|l|k|cr|crores?)?$/.exec(t);
    if (!n) return null;
    let r = Number(n[1]),
        i = n[2] ? n[2].startsWith(`l`) ? 1e5 : n[2] === `k` ? 1e3 : 1e7 : 1,
        a = Math.round(r * i);
    return a > 0 ? a : null
}

function Oi({
    value: e,
    onCommit: t,
    disabled: n,
    placeholder: r,
    title: i
}) {
    let a = e ? e.toLocaleString(`en-IN`) : ``,
        [o, s] = (0, Y.useState)(a);
    return (0, Y.useEffect)(() => {
        s(a)
    }, [a]), (0, X.jsx)(`input`, {
        className: `onb-cell`,
        style: {
            width: 120
        },
        value: o,
        disabled: n,
        title: i,
        placeholder: r,
        onChange: e => s(e.target.value),
        onBlur: () => {
            if (o.trim() === a) return;
            let n = Di(o);
            if (n === null) {
                s(a);
                return
            }
            n !== e && t(n)
        },
        onKeyDown: e => {
            e.key === `Enter` && e.target.blur()
        }
    })
}

function ki({
    onSkip: e,
    onOwnFooter: t,
    stepNo: n = 3,
    stepCount: r = 3
}) {
    let {
        formatMoney: a
    } = d(), {
        data: s
    } = oe(), {
        toast: c
    } = f(), l = !!Ue(), u = (0, Y.useCallback)(e => {
        l && e.variant === `success` || c(e)
    }, [l, c]), p = i(), [m, h] = (0, Y.useState)(null), [g, _] = (0, Y.useState)([]), [v, y] = (0, Y.useState)([]), [b, x] = (0, Y.useState)([]), [S, ee] = (0, Y.useState)(0), [C, te] = (0, Y.useState)(null), [ne, w] = (0, Y.useState)(!1), [re, ie] = (0, Y.useState)(!1), [T, se] = (0, Y.useState)(``), [ce, le] = (0, Y.useState)(1), k = ue(), de = O(), fe = ae(), pe = D(), A = be(!0).data ? .job ? ? null, me = A ? .status === `running`, he = (0, Y.useRef)(null), ge = Ue(), _e = !!A && (A.id === he.current || !!ge && A.run_id === ge), j = (0, Y.useMemo)(() => new Map((_e ? A ? .rows ? ? [] : []).map(e => [e.emp, e])), [A, _e]), ve = Ve(), M = ye(), xe = (0, Y.useCallback)(() => {
        M.mutate(), e ? .()
    }, [M, e]), [Se, Ce] = (0, Y.useState)(!1), N = !!s ? .sheet_has_payroll && !!s ? .payroll_intent_id && !Se, {
        run: F,
        observed: ke,
        enabled: Ae,
        deciding: je
    } = Ke(), Ie = !je && (!Ae || ke), I = Ue(), Le = I ? F ? .e2e ? .cards.payroll_propose : void 0, Re = Le ? .salary_source, L = {
        sheet: ` from your sheet`,
        file: ` from your salary file`,
        chat: ` from what you told me`,
        wizard: ` from your payroll upload`
    }[typeof Re == `string` ? Re : ``] ? ? ``, z = !!Le ? .preview || !!Le ? .proposal_id, Be = Le ? .pf ? ? null, He = Be ? Be.enabled === !1 ? `PF off` : typeof Be.label == `string` && Be.label.trim() ? Be.label.trim() : null : null, We = I ? F ? .e2e ? .cards.cp2_approve ? .approval_id : void 0, Ge = I ? F ? .e2e ? .cards.payroll_match ? .rows_version : void 0, qe = Le ? .preview, Je = (0, Y.useMemo)(() => qe ? oi(JSON.stringify([qe.data, qe.structures])) : ``, [qe]), Ye = (Le ? .proposal_id ? `${Le.proposal_id}/${Je}` : ``) || (Je ? `${We??``}/${Ge??``}/${Je}` : ``), H = I ? F ? .e2e ? .cards.payroll_propose : void 0, Ze = !!H && H.waiting_for_salaries === !0, et = typeof H ? .error == `string` && H.error.trim() !== `` && H.error !== `payroll_later`, tt = !!I && V(F ? .e2e, I), rt = !!H && H.payroll_later !== !0 && !tt && (Ze || H.status === `blocked` || H.status === `blocker` || et), it = !!I, at = it && F ? .e2e ? .stage !== `blocked` && (!F ? .e2e ? .cards.payroll_match || !!F ? .e2e ? .cards.payroll_propose), ot = !!I && K(F ? .e2e, I), st = Le ? .preview, ct = (0, Y.useMemo)(() => {
        if (!st) return;
        let e = we.safeParse(st);
        return e.success || console.warn(`[payroll preview] unreadable run proposal`, e.error.issues.slice(0, 3)), e.success ? e.data : void 0
    }, [st]), G = I ? F ? .e2e ? .cards.cp2_approve : void 0, lt = (I && F ? .e2e ? .approval_pending ? F.e2e.approval_id : ``) || G ? .approval_id || (I ? F ? .e2e ? .approval_id : ``) || ``, ut = G ? .interrupted_message, dt = !!I && (!!F ? .e2e ? .approval_pending || !!G ? .approval_pending) && !!lt, ft = wt({
        runId: I,
        approvalId: lt
    }), pt = E(s ? .payroll_intent_id, N && !m && !re && Ie && !I), mt = N || !!m || re;
    (0, Y.useEffect)(() => (t ? .(mt), () => t ? .(!1)), [mt, t]);
    let ht = (0, Y.useRef)(!1),
        gt = it ? ct : k.data ? ? pt.data,
        _t = (0, Y.useRef)(0),
        vt = I ? `${I}:${Ye}` : k.data ? `upload:${_t.current}` : `intent:${s?.payroll_intent_id??``}`,
        yt = (0, Y.useRef)(vt);
    yt.current = vt;
    let bt = (0, Y.useRef)(null);
    (0, Y.useEffect)(() => {
        if (!gt || !Ie || bt.current === vt) return;
        bt.current = vt, Yr(), tn([]);
        let e = gt;
        if (h(e), ht.current || ir.reset(sr(e.payroll_settings, ti(e.data ? ? []))), _(e.structures ? ? []), y(gi.get(vt) ? ? e.data ? ? []), x([]), ee(0), le(1), !_i.has(vt)) {
            _i.add(vt);
            let t = (e.failed_tasks ? ? []).length;
            u({
                title: `Salary structures generated ✓`,
                message: t ? `${t} row(s) could not be matched — see the errors below.` : `Review the AI breakdown below.`,
                variant: t ? `error` : `success`
            })
        }
    }, [gt, vt, Ie, u]), (0, Y.useEffect)(() => {
        pt.isError && (Ce(!0), M.mutate(), u({
            title: `Couldn't read the salaries`,
            message: `Please upload the salary file again.`,
            variant: `error`
        }))
    }, [pt.isError, u]), (0, Y.useEffect)(() => {
        if (k.isError) {
            let e = k.error;
            u({
                title: `Payroll wizard failed`,
                message: e instanceof Error ? e.message : `Could not process the salary data.`,
                variant: `error`
            })
        }
    }, [k.isError, k.error, u]);
    let {
        run: xt,
        enabled: St
    } = Ke(), Ct = $(e => e.settings), q = Ue(), J = q ? xt ? .e2e ? .cards.payroll : void 0, Tt = J ? .settings ? ? void 0, Et = (0, Y.useRef)(!1);
    Et.current = !!q && xt ? .e2e ? .flow === `payroll`;
    let kt = (0, Y.useRef)(!1);
    kt.current = Ze;
    let At = (0, Y.useRef)([]);
    At.current = (Array.isArray(H ? .employees) ? H.employees : []).map(e => e && typeof e == `object` ? e : {}).map(e => ({
        id: String(e.employee_number ? ? e.employee_id ? ? e.id ? ? ``),
        name: String(e.name ? ? ``)
    })).filter(e => e.id || e.name);
    let jt = (0, Y.useRef)([]);
    jt.current = [...Array.isArray(H ? .employees) ? H.employees : [], ...(q ? xt ? .e2e ? .cards.payroll_match ? .candidates : void 0) ? ? []].map(e => e && typeof e == `object` ? e : {}).map(e => ({
        db: String(e.employee_id ? ? e.id ? ? ``),
        num: String(e.employee_number ? ? ``),
        name: String(e.name ? ? ``)
    }));
    let Mt = q ? xt ? .e2e ? .cards.payroll_match ? .rows_version : void 0,
        Nt = (0, Y.useRef)([]);
    Nt.current = (q ? xt ? .e2e ? .cards.payroll_match ? .candidates : void 0) ? ? [];
    let Pt = !!q && xt ? .e2e ? .stage === `blocked` && !!xt ? .e2e ? .cards.payroll_match,
        Ft = Pt && xt ? .e2e ? .source === `describe`,
        It = (0, Y.useRef)(Ft);
    It.current = Ft;
    let Lt = Ft ? xt ? .e2e ? .cards.payroll_match ? .rows ? ? [] : [],
        Rt = (0, Y.useRef)(Lt);
    Rt.current = Lt;
    let zt = Ft ? xt ? .e2e ? .cards.payroll_match ? .people ? ? [] : [],
        Bt = (() => {
            let e = new Map(Lt.map(e => [e.employee_id, e])),
                t = zt.map(t => ({
                    id: t.employee_id,
                    name: t.name || t.employee_id,
                    ident: t.ident ? ? ``,
                    row: e.get(t.employee_id)
                })),
                n = new Set(zt.map(e => e.employee_id));
            for (let e of Lt) n.has(e.employee_id) || t.push({
                id: e.employee_id,
                name: e.name || e.employee_id,
                ident: ``,
                row: e
            });
            return t
        })(),
        Vt = (0, Y.useRef)([]);
    Vt.current = Bt.filter(e => !e.row).map(e => e.name);
    let Ht = (e, t, n, r) => {
            q && Xr(q, {
                add: {
                    employee: e,
                    ctc: n,
                    components: r
                },
                hold: !0
            }, `set ${t}'s salary`)
        },
        [Ut, Wt] = (0, Y.useState)(!1),
        Gt = async () => {
            if (!q) return {
                ok: !1,
                message: `There is no payroll setup running.`
            };
            if (!Rt.current.length) return {
                ok: !1,
                message: `Tell me at least one person's salary first.`
            };
            Wt(!0);
            try {
                await o(P, {
                    method: `POST`,
                    body: JSON.stringify({
                        run_id: q,
                        action: `payroll_proceed`
                    })
                }), Fe(q), Ee(P);
                for (let e of [2e3, 4e3, 7e3, 12e3]) window.setTimeout(() => Ee(P), e);
                let e = Vt.current;
                return {
                    ok: !0,
                    message: `Working out the salary breakdown now — it shows on the left in a moment.${e.length?` ${e.slice(0,5).join(`, `)}${e.length>5?` and ${e.length-5} more`:``} ${e.length===1?`has`:`have`} no salary yet, so ${e.length===1?`isn't`:`aren't`} included.`:``}`
                }
            } catch (e) {
                return {
                    ok: !1,
                    message: e instanceof Error && e.message ? e.message : `Couldn't work out the salaries — try again.`
                }
            } finally {
                Wt(!1)
            }
        },
        Kt = (0, Y.useRef)(Gt);
    Kt.current = Gt;
    let qt = (0, Y.useRef)(Pt);
    qt.current = Pt;
    let Jt = (0, Y.useRef)(null);
    Jt.current = q ? Oe(xt ? .e2e) ? .current ? ? null : null;
    let Yt = (0, Y.useRef)({});
    (0, Y.useEffect)(() => {
        q && Kr(q, Mt)
    }, [q, Mt]);
    let Zt = !!J ? .reproposing,
        $t = (0, Y.useRef)([]);
    $t.current = (J ? .inputs ? ? []).filter(e => !!e && typeof e == `object` && typeof e.component == `string` && typeof e.annual_amount == `number`).map(e => ({
        employee_id: String(e.employee_id),
        component: e.component,
        annual_amount: e.annual_amount
    }));
    let [en, tn] = (0, Y.useState)([]), [rn, an] = (0, Y.useState)(!1), [sn, cn] = (0, Y.useState)(() => J ? .saved ? `salaries` : `settings`);
    (0, Y.useEffect)(() => {
        let e = e => {
            let t = e.detail;
            t ? .step === `payroll` && (t.tab === `salaries` || t.tab === `settings`) && cn(t.tab)
        };
        return window.addEventListener(`kai:open-tab`, e), () => window.removeEventListener(`kai:open-tab`, e)
    }, []), (0, Y.useEffect)(() => {
        q && $e({
            payroll: !m || sn === `settings` ? `settings` : dt ? `approve` : `structures`,
            live: ft.busy ? `Approving…` : ft.decided ? G ? .assigned ? `Saving salaries… ${G.assigned} of ${v.length}` : `Saving salaries…` : en.length ? `Updating ${B(en)}'s salary…` : Zt ? `Updating the salaries…` : null
        })
    }, [q, m, dt, ft.busy, ft.decided, G ? .assigned, v.length, en, Zt, sn]), (0, Y.useEffect)(() => () => $e({
        payroll: null,
        live: null
    }), []);
    let ln = !!q && !!m && !ct ? .truncated,
        un = (0, Y.useRef)(ln);
    un.current = ln;
    let dn = (0, Y.useRef)(async () => ({
        ok: !1,
        message: ``
    }));
    dn.current = async (e = !1) => {
        if (!dt && It.current) return Kt.current();
        if (!dt) return !q && m ? St ? {
            ok: !1,
            message: `Approve the salaries in Kai first. Upload the salary sheet on the left again and Kai shows them here with an Approve card.`
        } : (kn(), {
            ok: !0,
            message: `Setting up payroll now. The left shows how it goes.`
        }) : q ? {
            ok: !1,
            message: `Kai is still working out the salaries. Approve once they show on the left.`
        } : {
            ok: !1,
            message: `There are no salaries to set up yet. Upload a salary sheet on the left, or tell me each person's CTC.`
        };
        if (St && !e) return {
            ok: !1,
            message: `Approve the salaries in Kai first. Press Approve on the "Approve payroll" card in this panel.`
        };
        if (Zt || en.length) return {
            ok: !1,
            message: `The salaries are still being recalculated — I'll be able to approve once the table updates.`
        };
        if (ln) return me ? {
            ok: !0,
            message: `Salaries are already being set up — the left shows how it goes.`
        } : An.current() ? {
            ok: !0,
            message: `Setting up the salaries now — the left shows each person as they finish.`
        } : {
            ok: !1,
            message: `I couldn't start the salary setup — the left says why.`
        };
        if (!await ft.approve()) return {
            ok: !1,
            message: `I couldn't approve payroll — the left says why.`
        };
        let t = Q.current.map(e => fi(e, pn.current));
        return R(`payroll_approved`, `Salaries approved for ${B(t)||`${Q.current.length} employees`}`, I), {
            ok: !0,
            message: `Approved — Kai is applying the salaries for ${B(t)||`your employees`} now.`
        }
    }, (0, Y.useEffect)(() => Pe(`payroll`, `confirm`, () => dn.current()), []), (0, Y.useEffect)(() => {
        let e = e => {
            un.current && (e.preventDefault(), dn.current(!0))
        };
        return window.addEventListener(`kai:setup-payroll`, e), () => window.removeEventListener(`kai:setup-payroll`, e)
    }, []), (0, Y.useEffect)(() => {
        if (!en.length) return;
        let e = setTimeout(() => tn([]), 9e4);
        return () => clearTimeout(e)
    }, [en]);
    let fn = (0, Y.useRef)(!1);
    (0, Y.useEffect)(() => {
        Zt ? fn.current = !0 : fn.current && (fn.current = !1, Yr(), tn([]))
    }, [Zt]);
    let pn = (0, Y.useRef)([]);
    pn.current = (q ? xt ? .e2e ? .cards.reveal_ids ? .cards : void 0) ? ? [], ht.current = !!q && !!J, Fr(e => e.tick);
    let mn = Fr(e => e.note),
        hn = J ? .settings_version ? ? null;
    (0, Y.useEffect)(() => {
        q && Tt && Rr(q, sr(Tt), hn)
    }, [q, Tt, hn]);
    let gn = !!Tt,
        _n = !!q && Lr(q).seeded,
        vn = (0, Y.useCallback)(() => q && gn ? zr(q) : Promise.resolve(), [q, gn]);
    (0, Y.useEffect)(() => {
        if (!q || !gn || !Lr(q).seeded || JSON.stringify(Ct) === Lr(q).lastSaved) return;
        let e = setTimeout(() => void vn().catch(() => void 0), 600);
        return () => clearTimeout(e)
    }, [q, gn, Ct, vn]);
    let yn = (0, Y.useCallback)(() => {
        if (!q || !m) return Promise.resolve();
        let e = m.is_monthly === !0,
            t = Q.current,
            n = Xe(m.data ? ? [], t, e),
            r = ($t.current ? ? []).filter(e => !n.some(t => t.employee_id === e.employee_id && t.component.toLowerCase() === e.component.toLowerCase())),
            i = [...Dt(m.data ? ? [], t, g, e), ...n, ...r],
            a = n.filter(e => !($t.current ? ? []).some(t => t.employee_id === e.employee_id && t.component.toLowerCase() === e.component.toLowerCase() && t.annual_amount === e.annual_amount));
        if (a.length) {
            let e = a.map(e => {
                let n = t.find(t => String(t.employee_id ? ? t[`Emp Id`] ? ? t[`Emp ID`] ? ? ``) === e.employee_id);
                return n ? fi(n, pn.current) : e.employee_id
            });
            tn([...new Set(e)])
        } {
            let e = Q.current,
                t = m.data ? ? [],
                n = e => ({
                    employee_id: e.employee_id,
                    "Emp Id": e[`Emp Id`],
                    "Emp ID": e[`Emp ID`]
                }),
                r = e => e ? {
                    direct: Object.fromEntries(Object.entries(e).filter(([e]) => /hra|house/i.test(e))),
                    breakdown: Array.isArray(e.component_breakdown) ? e.component_breakdown.filter(e => /hra|house/i.test(String(e ? .name ? ? e ? .component ? ? ``))) : null
                } : null,
                a = e.filter(e => /neha/i.test(JSON.stringify(e))),
                o = (a.length ? a : e.slice(0, 1)).map(e => {
                    let i = String(e.employee_id ? ? e[`Emp Id`] ? ? e[`Emp ID`] ? ? ``),
                        a = t.find(e => String(e.employee_id ? ? e[`Emp Id`] ? ? e[`Emp ID`] ? ? ``) === i);
                    return {
                        edited: {
                            id: n(e),
                            keys: Object.keys(e),
                            hra: r(e)
                        },
                        original: a ? {
                            id: n(a),
                            keys: Object.keys(a),
                            hra: r(a),
                            same_object: a === e
                        } : `NOT FOUND`
                    }
                });
            console.info(`[payroll_overrides] diff`, JSON.stringify({
                rows: e.length,
                original: t.length,
                same_array: t === e,
                overrides: i.length,
                sample: o
            }).slice(0, 1500))
        }
        return Ur(q, i)
    }, [q, m, g]);
    (0, Y.useEffect)(() => {
        if (!q || !m) return;
        let e = setTimeout(() => void yn().catch(() => void 0), 600);
        return () => clearTimeout(e)
    }, [q, m, v, yn]), (0, Y.useEffect)(() => Ot(yn), [yn]);
    let bn = (0, Y.useRef)(yn);
    bn.current = yn;
    let xn = (0, Y.useRef)(null),
        Sn = () => {
            xn.current && clearTimeout(xn.current), xn.current = setTimeout(() => void bn.current().catch(() => void 0), 600)
        },
        Cn = J ? .overrides,
        wn = (0, Y.useRef)(null);
    (0, Y.useEffect)(() => {
        if (!q || !m || !Cn ? .length || wn.current === m) return;
        wn.current = m;
        let e = m.is_monthly === !0;
        y(t => t.map(t => {
            let n = String(t.employee_id ? ? t[`Emp Id`] ? ? t[`Emp ID`] ? ? ``),
                r = Cn.filter(e => e.employee_id === n);
            if (!r.length) return t;
            let i = { ...t
            };
            for (let t of r) i[t.component] = e ? Math.round(t.annual_amount / 12) : t.annual_amount;
            return i
        })), Hr(q, Cn.map(({
            employee_id: e,
            component: t,
            annual_amount: n
        }) => ({
            employee_id: e,
            component: t,
            annual_amount: n
        })))
    }, [q, m, Cn]), (0, Y.useEffect)(() => Ot(vn), [vn]);
    let Tn = (0, Y.useRef)(vn);
    Tn.current = vn, (0, Y.useEffect)(() => () => void Tn.current().catch(() => void 0), []);
    let En = (0, Y.useCallback)(e => {
            if (qt.current && q) {
                let t = U(e);
                if (t) {
                    u({
                        title: `Upload a salary sheet`,
                        message: t,
                        variant: `error`
                    });
                    return
                }
                if (xt ? .e2e ? .flow === `payroll`) {
                    window.dispatchEvent(new CustomEvent(`kai:payroll-replace-file`, {
                        detail: {
                            file: e
                        },
                        cancelable: !0
                    })) && u({
                        title: `Open Kai to continue`,
                        message: `Open the Kai panel, then upload the salary sheet again.`,
                        variant: `error`
                    });
                    return
                }(async () => {
                    try {
                        let t = await nt(e, xt ? .conversation_id ? ? Te.getState().conversationId);
                        await o(P, {
                            method: `POST`,
                            body: JSON.stringify({
                                run_id: q,
                                action: `payroll_file`,
                                attachment_id: t.attachment_id
                            })
                        }), Fe(q), Ee(P), R(`edit`, `You uploaded the salary file ${e.name} — Kai is working out the salaries`, q), u({
                            title: `Salary sheet sent`,
                            message: `Kai is reading ${e.name}. Salaries will show here when it's done.`,
                            variant: `success`
                        })
                    } catch (e) {
                        u({
                            title: `Upload failed`,
                            message: bi(e),
                            variant: `error`
                        })
                    }
                })();
                return
            }
            Jt.current !== `payroll` && Ne(e, `payroll`) || (_t.current += 1, k.mutate({
                file: e
            }))
        }, [k, q, xt ? .conversation_id, u]),
        Dn = (0, Y.useRef)(null),
        On = Xt(Dn, En),
        kn = (0, Y.useCallback)(() => {
            if (!m || fe.isPending || me) return !1;
            let e = W(m, g, v, $.getState().settings);
            return fe.mutate({
                payload: e,
                runId: q
            }, {
                onSuccess: e => {
                    he.current = e.id, q && (ve(e.id), R(`payroll_approved`, `Setting up salaries for ${B(v.map(e=>fi(e,pn.current)))||`${v.length} employees`}`, I))
                },
                onError: e => {
                    let t = e instanceof Error ? e.message : `Could not set up payroll.`;
                    u({
                        title: `Setup failed`,
                        message: t,
                        variant: `error`
                    }), window.dispatchEvent(new CustomEvent(`kai:setup-payroll-failed`, {
                        detail: {
                            message: t
                        }
                    }))
                }
            }), !0
        }, [m, g, v, fe, me, q, ve, I, u]),
        An = (0, Y.useRef)(kn);
    An.current = kn;
    let jn = (0, Y.useRef)(() => void 0);
    jn.current = e => {
        if (!(!m || re || !v.length) && !(_e && A ? .status === `done`)) {
            if (e.preventDefault(), _e && me) {
                u({
                    title: `Salaries are still being set up`,
                    message: `The table shows each person as they finish.`,
                    variant: `info`
                });
                return
            }
            if (dt) {
                u({
                    title: `Approve the salaries first`,
                    message: `Approve saves them; Reject if they are wrong.`,
                    variant: `warning`
                });
                return
            }
            An.current() || u({
                title: `Salaries not saved yet`,
                message: `Press Setup Payroll to save them before you finish.`,
                variant: `error`
            })
        }
    }, (0, Y.useEffect)(() => {
        let e = e => jn.current(e);
        return window.addEventListener(`onb:payroll-leave`, e), () => window.removeEventListener(`onb:payroll-leave`, e)
    }, []), (0, Y.useEffect)(() => {
        if (!q || !A || A.run_id !== q) return;
        let e = A.rows ? ? [],
            t = t => {
                let n = v.findIndex(e => di(e) === t);
                return n >= 0 ? n + 1 : e.findIndex(e => e.emp === t) + 1
            },
            n = e => {
                let t = v.find(t => di(t) === e.emp);
                return t ? fi(t, pn.current) : e.name || e.emp
            },
            r = e.filter(e => e.status !== `P`),
            i = {
                kind: `salaries`,
                runId: q,
                done: A.done,
                total: A.total,
                added: A.added,
                warnings: 0,
                failed: A.failed,
                settled: A.status !== `running`,
                names: [],
                notes: A.status === `failed` && A.error ? [`Stopped: ${A.error}`] : [],
                current: e.find(e => e.status === `P`) ? n(e.find(e => e.status === `P`)) : null,
                recent: r.slice(-3).reverse().map(e => ({
                    name: n(e),
                    row: t(e.emp),
                    ok: e.status === `C`,
                    ...e.why ? {
                        why: e.why
                    } : {}
                })),
                failedRows: e.filter(e => e.status === `F`).map(e => ({
                    name: n(e),
                    row: t(e.emp),
                    ...e.why ? {
                        why: e.why
                    } : {}
                }))
            },
            a = `kai-payroll-${A.id}`;
        Te.setState(e => ({
            messages: e.messages.some(e => e.id === a) ? e.messages.map(e => e.id === a ? { ...e,
                importProgress: i
            } : e) : [...e.messages, {
                id: a,
                role: `assistant`,
                content: ``,
                at: Date.now(),
                importProgress: i
            }]
        }))
    }, [A, q, v]);
    let Mn = (0, Y.useRef)(new Set);
    A ? .status === `running` && Mn.current.add(A.id);
    let Nn = (0, Y.useRef)(new Set);
    A && q && Nn.current.add(A.id), (0, Y.useEffect)(() => {
        if (!A || A.status === `running` || q || Nn.current.has(A.id) || ci(A.id) || ne || A.id !== he.current && !Mn.current.has(A.id)) return;
        let e = A.rows ? ? [];
        te({
            success: A.status === `done`,
            passed_assign_structure: e.filter(e => e.status === `C`).map(e => e.emp),
            failed_assign_structure: e.filter(e => e.status === `F`).map(e => e.emp),
            structure_names: A.structure_names ? ? [],
            message: A.status === `failed` && A.error ? `Stopped: ${A.error}` : void 0
        }), w(!0)
    }, [A, q, ne]);
    let Pn = (0, Y.useCallback)(() => {
            M.mutate(), te(null), h(null), _([]), y([]), Ce(!0)
        }, [M]),
        Fn = () => {
            w(!1), A && li(A.id), C && C.failed_assign_structure.length > 0 ? Pn() : (ie(!0), p({
                to: `/payroll/admin/people`
            }))
        },
        In = v,
        Z = (0, Y.useMemo)(() => {
            if (m ? .columns ? .length) return m.columns.filter(e => !ei.has(e));
            let e = In[0];
            return e ? Object.keys(e).filter(e => !ei.has(e)) : []
        }, [m, In]),
        Ln = e => [...Object.keys(e.earnings_components), ...Object.keys(e.deduction_components)].sort().join(`|`),
        Rn = (0, Y.useMemo)(() => {
            let e = new Map;
            for (let t of g) {
                let n = Ln(t);
                e.set(n, [...e.get(n) ? ? [], t])
            }
            return [...e.entries()].map(([e, t]) => ({
                key: e,
                members: t
            }))
        }, [g]),
        zn = e => {
            let t = g.filter(t => Ln(t) === e);
            if (t.length < 2) return;
            x(e => [...e, {
                structs: g,
                dataRows: v
            }]);
            let n = t[0],
                r = new Set(t.map(e => e.structure_id));
            _(e => [{ ...n,
                is_combined: !0
            }, ...e.filter(e => !r.has(e.structure_id))].sort((e, t) => e.structure_id - t.structure_id)), y(e => e.map(e => r.has(Number(e[`Salary Structure`])) ? { ...e,
                "Salary Structure": n.structure_id
            } : e)), u({
                title: `Structures combined ✓`,
                message: `Each employee keeps their own exact amounts.`,
                variant: `success`
            })
        },
        Bn = () => {
            let e = b[b.length - 1];
            e && (_(e.structs), y(e.dataRows), x(e => e.slice(0, -1)))
        },
        Q = (0, Y.useRef)(v);
    Q.current = v;
    let Vn = (0, Y.useRef)(Z);
    Vn.current = Z;
    let {
        data: Hn
    } = De(!0), Un = Hn ? .onboarding_kai ? .payroll_settings_needed !== !1, Wn = q ? !!J && _n && !ot : !!m && Un, Gn = Me(), Kn = (0, Y.useMemo)(() => new Set(Gn ? Gn.toLowerCase().split(``) : []), [Gn]);
    (0, Y.useEffect)(() => {
        Kn.size && cn([...Kn].some(e => e.startsWith(`payrollrow:`)) ? `salaries` : `settings`)
    }, [Kn]), (0, Y.useEffect)(() => {
        if (!m) {
            if (!Wn && !rt && !Pt) return;
            let e = () => {
                    throw Error(`the salary table is not ready yet`)
                },
                t = () => qt.current ? Nt.current.map(e => ({
                    id: e.employee_id,
                    name: e.name ? ? e.employee_number ? ? e.employee_id
                })) : At.current,
                n = (e, n) => {
                    let r = (() => {
                        let t = Nt.current,
                            n = e.trim().toLowerCase();
                        return (t.find(t => t.employee_id === e || (t.employee_number ? ? ``).toLowerCase() === n || (t.name ? ? ``).toLowerCase() === n) ? ? (() => {
                            let e = t.filter(e => (e.name ? ? ``).toLowerCase().startsWith(n));
                            return e.length === 1 ? e[0] : void 0
                        })()) ? .employee_id ? ? e
                    })();
                    return Xr(q, {
                        add: {
                            employee: r,
                            ...n
                        },
                        ...It.current ? {
                            hold: !0
                        } : {}
                    }, `add ${e}'s salary`), Yt.current = { ...Yt.current,
                        [r]: {
                            ctc: n.ctc,
                            gross: n.gross
                        }
                    }, yi(t(), e)
                },
                r = (Ze || Pt) && q ? {
                    holdsSalaries: It.current,
                    snapshot: () => null,
                    restore: () => void 0,
                    getState: () => ({
                        employees: t()
                    }),
                    updateEmployee: (t, r, i) => {
                        let a = r.trim().toLowerCase();
                        return a !== `ctc` && a !== `gross` ? e() : n(t, a === `ctc` ? {
                            ctc: i
                        } : {
                            gross: i
                        })
                    },
                    deleteComponent: e,
                    removeEmployeeSalary: t => {
                        if (!qt.current) return e();
                        Xr(q, {
                            remove: t,
                            ...It.current ? {
                                hold: !0
                            } : {}
                        }, `remove ${t}`)
                    },
                    addEmployeeSalary: n,
                    amounts: () => Yt.current
                } : void 0;
            return ze(Pt ? `payroll_preview` : `payroll_settings`, {
                payrollSettings: nn(Dr, () => Or),
                ...r ? {
                    payrollPreview: r
                } : {}
            }, q)
        }
        let e = e => {
                Q.current = e, y(e), gi.set(yt.current, e), Sn()
            },
            t = e => e.toLowerCase().replace(/[^a-z0-9]/g, ``),
            n = e => {
                let n = t(e),
                    r = new Set(Vn.current);
                for (let e of Q.current)
                    for (let t of Object.keys(e)) ei.has(t) || r.add(t);
                let i = [...r];
                return i.find(e => t(e) === n) ? ? (n === `ctc` ? i.find(e => t(e).includes(`ctc`)) ? ? null : null)
            },
            r = e => {
                let n = Q.current,
                    r = n.findIndex(n => t(di(n)) === t(e));
                if (r < 0 && (r = n.findIndex(n => t(fi(n, pn.current)) === t(e))), r < 0) {
                    let i = jt.current.find(n => n.db && t(n.db) === t(e));
                    i ? .num && (r = n.findIndex(e => t(di(e)) === t(i.num))), r < 0 && i ? .name && (r = n.findIndex(e => t(fi(e, pn.current)) === t(i.name)))
                }
                if (r < 0) throw Error(`No employee "${e}" in this preview.`);
                return r
            };
        return ze(`payroll_preview`, {
            payrollPreview: {
                snapshot: () => Q.current.map(e => ({ ...e
                })),
                restore: t => e(t),
                getState: () => ({
                    columns: Vn.current,
                    components: Vn.current.filter(e => !ii(e)),
                    employees: (() => {
                        let e = Q.current.map(e => ({
                            id: di(e),
                            name: fi(e, pn.current)
                        }));
                        if (!Et.current) return e;
                        let n = new Set(e.flatMap(e => [t(e.id), t(e.name)]).filter(Boolean));
                        for (let r of Nt.current) {
                            let i = r.employee_number || r.employee_id;
                            n.has(t(i)) || r.name && n.has(t(r.name)) || (n.add(t(i)), e.push({
                                id: i,
                                name: r.name ? ? ``
                            }))
                        }
                        return e
                    })()
                }),
                updateEmployee: (i, a, o) => {
                    let s = r(i),
                        c = n(a),
                        l = t(a);
                    if (!c && (l === `ctc` || l === `gross`) && q) return Xr(q, {
                        add: {
                            employee: i,
                            ...l === `ctc` ? {
                                ctc: o
                            } : {
                                gross: o
                            }
                        }
                    }, `change ${i}'s ${a}`), fi(Q.current[s], pn.current) || i;
                    if (!c || ii(c) && !t(c).includes(`ctc`)) throw Error(`No "${a}" amount to change — add it to the salary sheet first.`);
                    if (o < 0) throw Error(`Amounts cannot be negative.`);
                    return e(Q.current.map((e, t) => t === s ? { ...e,
                        [c]: o
                    } : e)), fi(Q.current[s], pn.current) || i
                },
                amounts: () => {
                    let e = {},
                        n = $.getState().settings.is_gross_based;
                    for (let r of Q.current) {
                        let i = String(r.employee_id ? ? di(r));
                        if (!i) continue;
                        let a = Object.keys(r).find(e => t(e) === `ctc`),
                            o = Object.keys(r).find(e => t(e) === `gross` || t(e) === `grosssalary`),
                            s = a ? hi(r, a) : null,
                            c = o ? hi(r, o) : null;
                        e[i] = n && c !== null ? {
                            gross: c
                        } : s === null ? c === null ? {} : {
                            gross: c
                        } : {
                            ctc: s
                        }
                    }
                    return e
                },
                addEmployeeSalary: (t, i) => {
                    if ((Et.current || kt.current) && q) return Xr(q, {
                        add: {
                            employee: t,
                            ...i
                        }
                    }, `add ${t}'s salary`), yi([...At.current, ...Nt.current.map(e => ({
                        id: e.employee_number || e.employee_id,
                        name: e.name ? ? ``
                    }))], t);
                    let a;
                    try {
                        a = r(t)
                    } catch {
                        throw Error(`I couldn't find "${t}" among your employees — who did you mean?`)
                    }
                    let o = {};
                    if (i.ctc !== void 0) {
                        let e = n(`ctc`);
                        if (!e) throw Error(`This preview has no CTC column — upload the payroll sheet or set salaries on the left.`);
                        o[e] = i.ctc
                    }
                    if (i.gross !== void 0) {
                        let e = n(`gross`);
                        if (!e) throw Error(`This preview has no Gross column — give a CTC instead.`);
                        o[e] = i.gross
                    }
                    for (let [e, t] of Object.entries(i.components ? ? {})) {
                        let r = n(e);
                        if (!r || ii(r)) throw Error(`No "${e}" component in this preview.`);
                        o[r] = t
                    }
                    return e(Q.current.map((e, t) => t === a ? { ...e,
                        ...o
                    } : e)), fi(Q.current[a], pn.current) || void 0
                },
                removeEmployeeSalary: t => {
                    if (Et.current && q) {
                        Xr(q, {
                            remove: t
                        }, `remove ${t}`);
                        return
                    }
                    let n = r(t);
                    e(Q.current.filter((e, t) => t !== n))
                },
                deleteComponent: t => {
                    let r = n(t);
                    if (!r || ii(r)) throw Error(`"${t}" is not a component that can be removed.`);
                    e(Q.current.map(e => ({ ...e,
                        [r]: 0
                    })))
                }
            },
            ...Wn ? {
                payrollSettings: nn(Dr, () => Or)
            } : {}
        }, q)
    }, [m, q, Wn, rt, Pt]);
    let qn = (0, Y.useMemo)(() => {
            if (!T) return In;
            let e = T.toLowerCase();
            return In.filter(t => fi(t, pn.current).toLowerCase().includes(e) || di(t).toLowerCase().includes(e))
        }, [In, T]),
        Jn = Math.max(1, Math.ceil(qn.length / Zr)),
        Yn = qn.slice((ce - 1) * Zr, ce * Zr),
        Xn = (0, Y.useCallback)(e => In.filter(t => Number(t[`Salary Structure`]) === e).length, [In]),
        Zn = (0, Y.useMemo)(() => {
            for (let e of In) {
                let t = e.pf_info;
                if (t && typeof t == `object`) {
                    let e = t.company_pf_formula ? ? t.calculation_formula;
                    if (e) return String(e)
                }
            }
            return `Basic * 12%`
        }, [In]),
        Qn = !I && F ? .state === `completed` ? F.e2e : null,
        $n = Qn ? .cards.cp2_approve;
    if ($n && ($n.saved === !0 || typeof $n.assigned == `number` && $n.assigned > 0) && !rn && !k.isPending) {
        let e = Qn ? .cards.payroll_propose ? .preview ? .data,
            t = Array.isArray(e) ? e.map(e => {
                let t = e ? ? {},
                    n = Object.keys(t).find(e => e.toLowerCase().replace(/[^a-z]/g, ``) === `ctc` || e.toLowerCase().replace(/[^a-z]/g, ``) === `annualctc`),
                    r = n === void 0 ? NaN : Number(String(t[n]).replace(/,/g, ``));
                return {
                    name: String(t[`Full Name`] ? ? t.name ? ? ``).trim(),
                    ctc: Number.isFinite(r) && r > 0 ? r : null
                }
            }).filter(e => e.name) : [],
            n = t.length ? t.map(e => e.name) : (Qn ? .cards.payroll_match ? .candidates ? ? []).map(e => e.name ? ? ``).filter(Boolean);
        return (0, X.jsx)(`div`, {
            id: `o22-admin-payroll`,
            className: `kar-scope onb-card`,
            "data-testid": `payroll-done`,
            children: (0, X.jsx)(Qe, {
                status: `done`,
                title: `Salaries saved for ${n.length?B(n):`${$n?.assigned??``} employee${$n?.assigned===1?``:`s`}`.trim()}`,
                rows: t.map(e => ({
                    label: e.name,
                    value: e.ctc === null ? void 0 : `₹${e.ctc.toLocaleString(`en-IN`)} a year`
                })),
                note: `Their salary structures are set up. Run payroll from the Payroll page.`,
                children: (0, X.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        justifyContent: `flex-end`,
                        alignItems: `center`,
                        gap: 12,
                        marginTop: 8
                    },
                    children: [(0, X.jsx)(`button`, {
                        type: `button`,
                        className: `onb-back`,
                        style: {
                            margin: 0
                        },
                        onClick: () => an(!0),
                        children: `Upload another salary sheet`
                    }), (0, X.jsx)(`button`, {
                        className: `btn bp bsm`,
                        "data-testid": `payroll-done-go`,
                        onClick: () => {
                            Te.getState().startConversation(), window.location.href = `/payroll`
                        },
                        children: `Go to Payroll →`
                    })]
                })
            })
        })
    }
    return (0, X.jsxs)(`div`, {
        id: `o22-admin-payroll`,
        children: [(0, X.jsxs)(`div`, {
            className: `onb-ai`,
            style: {
                marginBottom: 18
            },
            children: [(0, X.jsx)(`div`, {
                className: `onb-ai-icon`,
                children: `💸`
            }), (0, X.jsxs)(`div`, {
                className: `onb-ai-body`,
                children: [(0, X.jsxs)(`div`, {
                    className: `onb-ai-label`,
                    children: [`Set up payroll`, r > 0 ? ` · Step ${n} of ${r}` : ``]
                }), (0, X.jsx)(`div`, {
                    className: `onb-ai-text`,
                    children: Pt ? (0, X.jsx)(X.Fragment, {
                        children: `Add a salary for each employee. Upload a salary sheet below, or tell Kai each person's CTC.`
                    }) : rt ? (0, X.jsx)(X.Fragment, {
                        children: `Your sheet had no salaries. Upload a salary sheet below or tell Kai, or set up payroll later.`
                    }) : it && ot && !m ? (0, X.jsxs)(X.Fragment, {
                        children: [`You chose to do payroll later. Set it up any time from Payroll.`, F ? .e2e ? .guide ? .steps.some(e => e.key === `invites`) ? ` Kai has moved on to the invites.` : ``]
                    }) : it ? z ? (0, X.jsxs)(X.Fragment, {
                        children: [`Kai worked out each person's salary breakdown`, L, `. Check it below, then approve.`]
                    }) : (0, X.jsxs)(X.Fragment, {
                        children: [`Kai is working out the salaries`, L, `…`]
                    }) : N ? (0, X.jsxs)(X.Fragment, {
                        children: [`Your employee sheet already had `, (0, X.jsx)(`b`, {
                            children: `salary data`
                        }), ` — AI is crafting an `, (0, X.jsx)(`b`, {
                            children: `optimised salary structure`
                        }), ` from it. No second upload needed.`]
                    }) : (0, X.jsxs)(X.Fragment, {
                        children: [`Upload one salary sheet — AI crafts an `, (0, X.jsx)(`b`, {
                            children: `optimised salary structure`
                        }), ` balancing compliance & take-home. Statutory IDs (PF/ESI/TAN) can be added later.`]
                    })
                })]
            })]
        }), A && (me || A.status === `failed`) && (0, X.jsxs)(`div`, {
            className: `onb-card`,
            style: {
                marginBottom: 16,
                padding: `14px 16px`
            },
            "aria-live": `polite`,
            children: [(0, X.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 10
                },
                children: [me ? (0, X.jsx)(`span`, {
                    className: `onb-spin`,
                    style: {
                        width: 18,
                        height: 18,
                        borderWidth: 2,
                        margin: 0
                    },
                    "aria-hidden": `true`
                }) : (0, X.jsx)(`span`, {
                    style: {
                        width: 18,
                        height: 18,
                        borderRadius: `50%`,
                        background: `var(--warn, #F59E0B)`,
                        color: `#fff`,
                        display: `grid`,
                        placeItems: `center`,
                        fontSize: 11,
                        fontWeight: 700
                    },
                    children: `!`
                }), (0, X.jsx)(`b`, {
                    style: {
                        fontSize: 14
                    },
                    children: me ? `Setting up salaries` : `The salary setup stopped`
                }), (0, X.jsxs)(`span`, {
                    style: {
                        marginLeft: `auto`,
                        fontSize: 12.5,
                        color: `var(--ink-muted)`
                    },
                    children: [Math.min(A.done + +!!me, A.total), ` of `, A.total, A.done > 0 ? ` · ${A.total?Math.round(A.done/A.total*100):0}%` : ``]
                })]
            }), (0, X.jsx)(`div`, {
                style: {
                    height: 8,
                    borderRadius: 8,
                    background: `rgba(91,91,255,.12)`,
                    margin: `10px 0 8px`,
                    overflow: `hidden`
                },
                children: (0, X.jsx)(`div`, {
                    style: {
                        height: `100%`,
                        width: `${Math.max(A.total?A.done/A.total*100:0,2)}%`,
                        borderRadius: 8,
                        background: `var(--accent)`,
                        transition: `width .6s ease`
                    }
                })
            }), (0, X.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 6,
                    flexWrap: `wrap`,
                    fontSize: 12
                },
                children: [(0, X.jsxs)(`span`, {
                    className: `chip cp`,
                    children: [A.added, ` done`]
                }), A.failed > 0 && (0, X.jsxs)(`span`, {
                    className: `chip ca`,
                    children: [A.failed, ` not set up`]
                }), A.total - A.done > 0 && (0, X.jsxs)(`span`, {
                    className: `chip cl`,
                    children: [A.total - A.done, ` to go`]
                })]
            }), (0, X.jsx)(`div`, {
                style: {
                    fontSize: 12,
                    color: `var(--ink-muted)`,
                    marginTop: 8
                },
                children: me ? `You can leave this page — it keeps going, and the rows turn Done as they finish.` : (0, X.jsxs)(X.Fragment, {
                    children: [A.error ? `${A.error} ` : ``, `Nothing that was done is lost.`, ` `, (0, X.jsx)(`button`, {
                        className: `btn bs bsm`,
                        style: {
                            marginLeft: 6
                        },
                        disabled: pe.isPending,
                        onClick: () => pe.mutate(A.id),
                        children: pe.isPending ? `Carrying on…` : `Carry on`
                    })]
                })
            })]
        }), rt && I && (0, X.jsx)(xi, {
            runId: I,
            conversationId: F ? .conversation_id ? ? null,
            title: H ? .had_salaries === !1 ? `Payroll needs your salaries` : `Payroll couldn't be set up yet`,
            lines: [typeof H ? .detail == `string` && H.detail.trim() ? H.detail.trim() : Si(F ? .e2e)],
            canLater: Ze
        }), Ft && (0, X.jsxs)(`div`, {
            className: `onb-card`,
            "data-testid": `payroll-describe-input`,
            children: [(0, X.jsx)(`div`, {
                className: `onb-card-title`,
                children: `Salaries to set up`
            }), (0, X.jsx)(`div`, {
                style: {
                    fontSize: 12,
                    color: `var(--ink-muted)`,
                    margin: `-4px 0 12px`,
                    lineHeight: 1.5
                },
                children: `Tell Kai each person and their salary, like “Gamma10 Third 8 LPA, HRA 2 lakh”. Check them here, then Proceed to see the salary breakdown.`
            }), (() => {
                let e = [...new Set(Lt.flatMap(e => Object.keys(e.components ? ? {})))];
                return (0, X.jsx)(`div`, {
                    className: `p2-tbl`,
                    style: {
                        overflowX: `auto`
                    },
                    children: (0, X.jsxs)(`table`, {
                        className: `tbl-std`,
                        style: {
                            width: `100%`,
                            borderCollapse: `collapse`,
                            fontSize: 13
                        },
                        children: [(0, X.jsx)(`thead`, {
                            children: (0, X.jsxs)(`tr`, {
                                children: [(0, X.jsx)(`th`, {
                                    style: {
                                        textAlign: `left`,
                                        padding: `9px 10px`
                                    },
                                    children: `Employee`
                                }), (0, X.jsx)(`th`, {
                                    style: {
                                        textAlign: `left`,
                                        padding: `9px 10px`
                                    },
                                    children: `ID / Email / Phone`
                                }), (0, X.jsx)(`th`, {
                                    style: {
                                        textAlign: `left`,
                                        padding: `9px 10px`
                                    },
                                    children: `Annual CTC`
                                }), e.map(e => (0, X.jsx)(`th`, {
                                    style: {
                                        textAlign: `left`,
                                        padding: `9px 10px`
                                    },
                                    children: e
                                }, e))]
                            })
                        }), (0, X.jsxs)(`tbody`, {
                            children: [Bt.map(t => {
                                let n = t.row ? .ctc ? ? null,
                                    r = t.row ? .components ? ? {};
                                return (0, X.jsxs)(`tr`, {
                                    children: [(0, X.jsx)(`td`, {
                                        style: {
                                            padding: `9px 10px`,
                                            fontWeight: 600
                                        },
                                        children: t.name
                                    }), (0, X.jsx)(`td`, {
                                        style: {
                                            padding: `9px 10px`,
                                            color: `var(--ink-muted)`
                                        },
                                        children: t.ident || `–`
                                    }), (0, X.jsx)(`td`, {
                                        style: {
                                            padding: `6px 8px`
                                        },
                                        children: (0, X.jsx)(Oi, {
                                            value: n,
                                            placeholder: `e.g. 6 LPA`,
                                            onCommit: e => Ht(t.id, t.name, e, r)
                                        })
                                    }), e.map(e => (0, X.jsx)(`td`, {
                                        style: {
                                            padding: `6px 8px`
                                        },
                                        children: (0, X.jsx)(Oi, {
                                            value: r[e] ? ? null,
                                            disabled: !n,
                                            title: n ? void 0 : `Add the CTC first`,
                                            onCommit: i => n && Ht(t.id, t.name, n, { ...r,
                                                [e]: i
                                            })
                                        })
                                    }, e))]
                                }, t.id)
                            }), Bt.length === 0 && (0, X.jsx)(`tr`, {
                                children: (0, X.jsx)(`td`, {
                                    colSpan: 3,
                                    style: {
                                        padding: `12px 10px`,
                                        color: `var(--ink-muted)`
                                    },
                                    children: `No salaries yet — tell Kai who and how much.`
                                })
                            })]
                        })]
                    })
                })
            })(), (0, X.jsx)(`div`, {
                style: {
                    display: `flex`,
                    justifyContent: `flex-end`,
                    marginTop: 12
                },
                children: (0, X.jsx)(`button`, {
                    className: `btn bp bsm`,
                    disabled: !Lt.length || Ut,
                    onClick: () => void Gt().then(e => {
                        e.ok || u({
                            title: `Not yet`,
                            message: e.message,
                            variant: `error`
                        })
                    }),
                    children: Ut ? `Working it out…` : `Proceed →`
                })
            })]
        }), !Ft && (!N || Pt) && !m && (!it || Pt) && (0, X.jsxs)(`div`, {
            className: `onb-card`,
            children: [(0, X.jsx)(`div`, {
                className: `onb-card-title`,
                children: `1. Add Employee's Salary Details`
            }), (0, X.jsxs)(`div`, {
                style: {
                    fontSize: 12,
                    color: `var(--ink-muted)`,
                    margin: `-4px 0 12px`,
                    lineHeight: 1.5
                },
                children: [`Get your team's payroll set up and working in sync from day one! In your Excel payroll data, make sure to include columns for `, (0, X.jsx)(`b`, {
                    children: `Emp ID`
                }), ` (for existing employees) and `, (0, X.jsx)(`b`, {
                    children: `CTC`
                }), `. For a smoother experience, we also recommend adding some earning components (such as Basic, HRA) and deduction components (like PF, ESI, PT).`]
            }), (0, X.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    marginBottom: 8
                },
                children: [(0, X.jsx)(`div`, {
                    style: {
                        fontSize: 12.5,
                        fontWeight: 800
                    },
                    children: `Magic Upload`
                }), (0, X.jsx)(`a`, {
                    className: `btn bs bsm`,
                    style: {
                        marginLeft: `auto`
                    },
                    href: `/kapi/v1/onboarding/payroll-setup/template/`,
                    download: !0,
                    children: `⬇ Download your salary template`
                })]
            }), (0, X.jsx)(`input`, {
                ref: Dn,
                type: `file`,
                accept: `.csv,.xlsx,.xls`,
                style: {
                    display: `none`
                },
                onChange: On.onChange
            }), (0, X.jsxs)(`div`, {
                style: {
                    border: `2px dashed ${On.isDragging?`var(--accent)`:`var(--edge)`}`,
                    borderRadius: 14,
                    padding: 26,
                    textAlign: `center`,
                    background: `rgba(91,91,255,.04)`,
                    cursor: `pointer`
                },
                onClick: On.openPicker,
                onDrop: On.onDrop,
                onDragOver: On.onDragOver,
                onDragLeave: On.onDragLeave,
                children: [(0, X.jsx)(`div`, {
                    style: {
                        fontSize: 26,
                        marginBottom: 5
                    },
                    children: `⬆️`
                }), (0, X.jsxs)(`div`, {
                    style: {
                        fontSize: 13,
                        fontWeight: 700
                    },
                    children: [`Drag & Drop files here `, (0, X.jsx)(`span`, {
                        style: {
                            color: `var(--accent)`
                        },
                        children: `(or) Browse Files`
                    })]
                }), (0, X.jsx)(`div`, {
                    style: {
                        fontSize: 11,
                        color: `var(--ink-muted)`,
                        marginTop: 3
                    },
                    children: `Upload your employee master data / pay register / all employees data sheet`
                })]
            }), (0, X.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    justifyContent: `space-between`,
                    marginTop: 14
                },
                children: [(0, X.jsx)(`button`, {
                    className: `onb-back`,
                    style: {
                        margin: 0
                    },
                    onClick: () => u({
                        title: `Manual setup`,
                        message: `Define structures by hand from Payroll → Settings after onboarding.`,
                        variant: `info`
                    }),
                    children: `Manual Setup`
                }), (0, X.jsxs)(`span`, {
                    style: {
                        display: `flex`,
                        gap: 8
                    },
                    children: [(0, X.jsx)(`button`, {
                        className: `btn bs bsm`,
                        onClick: xe,
                        children: `Cancel`
                    }), (0, X.jsx)(`button`, {
                        className: `btn bp bsm`,
                        disabled: k.isPending,
                        onClick: On.openPicker,
                        children: `Save & Continue →`
                    })]
                })]
            })]
        }), (J ? .reproposing || en.length > 0) && (0, X.jsx)(`div`, {
            className: `onb-kai-sum`,
            role: `status`,
            style: {
                margin: `0 0 10px`
            },
            children: en.length > 0 ? `Updating ${B(en)}'s salary. The table refreshes when it's done.` : `Updating salaries with your change. The table refreshes when it's done.`
        }), at && !rt && !m && !ot && !J ? .reproposing && (0, X.jsxs)(`div`, {
            className: `onb-kai-sum`,
            role: `status`,
            style: {
                margin: `0 0 10px`
            },
            children: [`Kai is working out salaries`, L, `. They'll show here in a moment.`]
        }), Wn && m && (0, X.jsx)(`div`, {
            role: `tablist`,
            "aria-label": `Payroll setup`,
            "data-testid": `payroll-substeps`,
            style: {
                display: `flex`,
                gap: 6,
                alignItems: `center`,
                margin: `0 0 8px`,
                height: 32
            },
            children: [`settings`, `salaries`].map((e, t) => {
                let n = sn === e,
                    r = e === `settings` && sn === `salaries`;
                return (0, X.jsxs)(`button`, {
                    type: `button`,
                    role: `tab`,
                    "aria-selected": n,
                    onClick: () => cn(e),
                    style: {
                        display: `inline-flex`,
                        alignItems: `center`,
                        gap: 6,
                        height: 28,
                        padding: `0 12px`,
                        borderRadius: 999,
                        fontSize: 12.5,
                        fontWeight: 600,
                        cursor: `pointer`,
                        border: `1px solid ${n||r?`var(--accent)`:`var(--edge-soft, var(--edge))`}`,
                        background: n ? `var(--accent)` : `transparent`,
                        color: n ? `#fff` : r ? `var(--accent)` : `var(--ink-muted)`
                    },
                    children: [(0, X.jsx)(`span`, {
                        "aria-hidden": !0,
                        children: r ? `✓` : t === 0 ? `①` : `②`
                    }), e === `settings` ? `Settings` : `Salaries`]
                }, e)
            })
        }), Wn && (!m || sn === `settings`) && (0, X.jsx)(jr, {
            note: mn,
            onAccept: () => void vn().catch(() => void 0),
            detected: m ? sr(m.payroll_settings, ti(m.data ? ? [])) : null,
            locked: J ? .locked ? ? Ci(m),
            sources: vi(J)
        }), Wn && m && sn === `settings` && (0, X.jsx)(`div`, {
            style: {
                display: `flex`,
                justifyContent: `flex-end`,
                marginTop: 12
            },
            children: (0, X.jsx)(`button`, {
                className: `btn bp bsm`,
                "data-testid": `payroll-to-salaries`,
                onClick: () => {
                    vn().catch(() => void 0), cn(`salaries`)
                },
                children: `Next: Salaries →`
            })
        }), m && (!Wn || sn === `salaries`) && (0, X.jsxs)(`div`, {
            className: `onb-card`,
            id: `o22-pay-grp-card`,
            children: [(0, X.jsxs)(`div`, {
                className: `onb-card-title`,
                children: [`Review salary structures`, ` `, (0, X.jsxs)(`span`, {
                    className: `onb-card-sub`,
                    children: [`— `, g.length, ` group`, g.length === 1 ? `` : `s`, ` across `, In.length, ` employee`, In.length === 1 ? `` : `s`]
                })]
            }), b.length > 0 && (0, X.jsx)(`div`, {
                style: {
                    marginBottom: 10
                },
                children: (0, X.jsx)(`button`, {
                    className: `onb-back`,
                    style: {
                        margin: 0
                    },
                    onClick: Bn,
                    children: `↺ Undo combine`
                })
            }), (0, X.jsx)(`div`, {
                className: `onb-salgrid`,
                id: `o22-salgroups`,
                children: Rn.map(({
                    key: e,
                    members: t
                }) => {
                    let n = t.length > 1,
                        r = t.length === 1 && t[0].is_combined,
                        i = t.reduce((e, t) => e + Xn(t.structure_id), 0);
                    return (0, X.jsxs)(`div`, {
                        className: `onb-salgrp`,
                        style: {
                            border: `1px solid ${n?`rgba(91,91,255,.35)`:`var(--edge-soft)`}`,
                            borderRadius: 12,
                            padding: 11
                        },
                        children: [(0, X.jsxs)(`div`, {
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                gap: 7,
                                marginBottom: 4,
                                flexWrap: `wrap`
                            },
                            children: [(0, X.jsxs)(`b`, {
                                style: {
                                    fontSize: 12.5
                                },
                                children: [t.map(e => `Group ${e.structure_id}`).join(` + `), r ? ` (Combined)` : ``]
                            }), (0, X.jsxs)(`span`, {
                                className: `chip cp`,
                                children: [i, ` emp`, i === 1 ? `` : `s`]
                            }), n && (0, X.jsx)(`button`, {
                                className: `btn bs bxs`,
                                style: {
                                    marginLeft: `auto`
                                },
                                title: `Same salary components, slightly different ratios — combining creates one structure; each employee keeps their own exact amounts.`,
                                onClick: () => zn(e),
                                children: `Combine into 1`
                            }), r && (0, X.jsx)(`span`, {
                                className: `chip cv`,
                                style: {
                                    marginLeft: `auto`
                                },
                                children: `✓ Combined`
                            })]
                        }), t.map(e => (0, X.jsxs)(`div`, {
                            style: {
                                marginTop: 6
                            },
                            children: [t.length > 1 && (0, X.jsxs)(`div`, {
                                style: {
                                    fontSize: 10.5,
                                    fontWeight: 800,
                                    color: `var(--ink-muted)`,
                                    margin: `4px 0 2px`
                                },
                                children: [`Group `, e.structure_id, ` · `, Xn(e.structure_id), ` emp`, Xn(e.structure_id) === 1 ? `` : `s`]
                            }), Object.entries({ ...e.earnings_components,
                                ...e.deduction_components
                            }).map(([t, n]) => (0, X.jsxs)(`div`, {
                                style: {
                                    display: `flex`,
                                    justifyContent: `space-between`,
                                    gap: 8,
                                    fontSize: 11,
                                    padding: `3px 0`,
                                    borderTop: `1px solid var(--edge-hair)`
                                },
                                children: [(0, X.jsx)(`span`, {
                                    style: {
                                        color: `var(--ink-muted)`
                                    },
                                    children: t
                                }), (0, X.jsx)(`span`, {
                                    style: {
                                        fontFamily: `ui-monospace,monospace`
                                    },
                                    children: e.is_combined ? `—` : typeof n == `number` ? a(n, 0) : String(n)
                                })]
                            }, t))]
                        }, e.structure_id))]
                    }, e)
                })
            })]
        }), m && (!Wn || sn === `salaries`) && (0, X.jsxs)(`div`, {
            className: `onb-card`,
            id: `o22-pay-bd-card`,
            style: {
                marginTop: 14
            },
            children: [(0, X.jsxs)(`div`, {
                className: `onb-card-title`,
                children: [q ? (0, X.jsxs)(X.Fragment, {
                    children: [`Salary breakdown `, (0, X.jsx)(`span`, {
                        className: `onb-card-sub`,
                        children: `— one row per employee, coloured by salary structure`
                    })]
                }) : (0, X.jsxs)(X.Fragment, {
                    children: [`Smart Salary Breakdown `, (0, X.jsx)(`span`, {
                        className: `onb-card-sub`,
                        children: `— AI-applied structures · rows color-coded by structure`
                    })]
                }), q && (0, X.jsx)(`span`, {
                    style: {
                        float: `right`
                    },
                    children: (0, X.jsx)(on, {
                        section: `payroll`
                    })
                })]
            }), (0, X.jsx)(`div`, {
                style: {
                    fontSize: 12,
                    color: `var(--ink-muted)`,
                    margin: `-4px 0 12px`
                },
                children: q ? `Kai put each person on a salary structure${L}. Change an amount by telling Kai, then approve.` : `Based on the uploaded document, AI has crafted an optimized salary structure — balancing compliance, benefits, and employee expectations.`
            }), (0, X.jsxs)(`div`, {
                className: `onb-ssb`,
                children: [(0, X.jsxs)(`div`, {
                    className: `onb-ssb-side`,
                    children: [(0, X.jsxs)(`span`, {
                        className: `chip cv`,
                        style: {
                            marginBottom: 8
                        },
                        children: [`✦ `, q ? `Kai's suggestion` : `AI Recommended`]
                    }), (0, X.jsxs)(`div`, {
                        style: {
                            fontSize: 12,
                            fontWeight: 700,
                            margin: `4px 0 12px`
                        },
                        children: [`Employer PF`, He || !Ct.pf_enabled ? `` : ` Formula`, ` : `, (0, X.jsx)(`span`, {
                            style: {
                                color: `var(--accent)`
                            },
                            children: He ? ? (Ct.pf_enabled ? Zn : `Off`)
                        }), He && Be ? .locked === !0 && (0, X.jsx)(`span`, {
                            className: `onb-card-sub`,
                            style: {
                                marginLeft: 6,
                                fontWeight: 500
                            },
                            children: `· company setting`
                        })]
                    }), (0, X.jsx)(`div`, {
                        style: {
                            fontSize: 11,
                            fontWeight: 800,
                            textTransform: `uppercase`,
                            letterSpacing: `.05em`,
                            color: `var(--ink-muted)`,
                            marginBottom: 8
                        },
                        children: q ? `Salary structures` : `Salary Structure Suggestions`
                    }), (0, X.jsx)(`div`, {
                        id: `o22-ssb-suggest`,
                        children: g.map((e, t) => {
                            let n = t === S,
                                r = Xn(e.structure_id);
                            return (0, X.jsxs)(`div`, {
                                className: `onb-ssb-struct`,
                                children: [(0, X.jsxs)(`div`, {
                                    className: `onb-ssb-struct-h`,
                                    onClick: () => ee(n ? -1 : t),
                                    children: [`Structure `, e.structure_id, (0, X.jsxs)(`span`, {
                                        className: `cnt`,
                                        children: [r, ` Employee`, r === 1 ? `` : `s`]
                                    })]
                                }), n && (0, X.jsxs)(`div`, {
                                    className: `onb-ssb-struct-b`,
                                    children: [(0, X.jsx)(`div`, {
                                        style: {
                                            fontSize: 9.5,
                                            fontWeight: 800,
                                            textTransform: `uppercase`,
                                            letterSpacing: `.05em`,
                                            color: `var(--ink-muted)`,
                                            padding: `4px 0`
                                        },
                                        children: `Earning Component`
                                    }), Object.entries(e.earnings_components).map(([e, t]) => (0, X.jsxs)(`div`, {
                                        className: `onb-ssb-comp`,
                                        children: [(0, X.jsx)(`span`, {
                                            className: `k`,
                                            children: e
                                        }), (0, X.jsx)(`span`, {
                                            className: `v`,
                                            style: {
                                                width: 130,
                                                textAlign: `right`,
                                                fontSize: 11.5
                                            },
                                            children: String(t)
                                        })]
                                    }, e)), Object.entries(e.deduction_components).length > 0 && (0, X.jsx)(`div`, {
                                        style: {
                                            fontSize: 9.5,
                                            fontWeight: 800,
                                            textTransform: `uppercase`,
                                            letterSpacing: `.05em`,
                                            color: `var(--ink-muted)`,
                                            padding: `8px 0 4px`
                                        },
                                        children: `Deduction Component`
                                    }), Object.entries(e.deduction_components).map(([e, t]) => (0, X.jsxs)(`div`, {
                                        className: `onb-ssb-comp`,
                                        children: [(0, X.jsx)(`span`, {
                                            className: `k`,
                                            children: e
                                        }), (0, X.jsx)(`span`, {
                                            className: `v`,
                                            style: {
                                                width: 130,
                                                textAlign: `right`,
                                                fontSize: 11.5
                                            },
                                            children: String(t)
                                        })]
                                    }, e))]
                                })]
                            }, e.structure_id)
                        })
                    }), (0, X.jsxs)(`div`, {
                        id: `o22-ssb-legend`,
                        style: {
                            marginTop: 12
                        },
                        children: [(0, X.jsx)(`div`, {
                            style: {
                                fontSize: 10,
                                fontWeight: 800,
                                textTransform: `uppercase`,
                                letterSpacing: `.05em`,
                                color: `var(--ink-muted)`,
                                marginBottom: 6
                            },
                            children: `Row colors`
                        }), g.map(e => (0, X.jsxs)(`div`, {
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                gap: 8,
                                fontSize: 11.5,
                                marginBottom: 4
                            },
                            children: [(0, X.jsx)(`span`, {
                                style: {
                                    width: 14,
                                    height: 14,
                                    borderRadius: 4,
                                    display: `inline-block`,
                                    background: $r(e.structure_id),
                                    border: `1px solid var(--edge)`
                                }
                            }), `Structure `, e.structure_id]
                        }, e.structure_id))]
                    })]
                }), (0, X.jsxs)(`div`, {
                    className: `onb-ssb-main`,
                    style: {
                        minWidth: 0
                    },
                    children: [(0, X.jsxs)(`div`, {
                        className: `uni-bar`,
                        style: {
                            marginBottom: 10
                        },
                        children: [(0, X.jsx)(`div`, {
                            className: `uni-ic`,
                            children: `✦`
                        }), (0, X.jsx)(`input`, {
                            className: `uni-search`,
                            type: `text`,
                            placeholder: `Search name or ID…`,
                            value: T,
                            onChange: e => {
                                se(e.target.value), le(1)
                            }
                        }), (0, X.jsx)(`span`, {
                            className: `uni-mid`
                        })]
                    }), (0, X.jsx)(`div`, {
                        className: `p2-tbl`,
                        style: {
                            overflowX: `auto`
                        },
                        children: (0, X.jsxs)(`table`, {
                            className: `tbl-std`,
                            style: {
                                width: `100%`,
                                borderCollapse: `collapse`,
                                fontSize: 13
                            },
                            children: [(0, X.jsx)(`thead`, {
                                children: (0, X.jsxs)(`tr`, {
                                    children: [Z.map(e => (0, X.jsx)(`th`, {
                                        style: {
                                            whiteSpace: `nowrap`,
                                            fontSize: 11.5,
                                            padding: `9px 10px`
                                        },
                                        children: e
                                    }, e)), _e && j.size > 0 && (0, X.jsx)(`th`, {
                                        style: {
                                            whiteSpace: `nowrap`,
                                            fontSize: 11.5,
                                            padding: `9px 10px`,
                                            position: `sticky`,
                                            right: 0,
                                            background: `var(--bg)`
                                        },
                                        children: `Status`
                                    })]
                                })
                            }), (0, X.jsxs)(`tbody`, {
                                children: [Yn.map((e, t) => (0, X.jsxs)(`tr`, {
                                    style: {
                                        background: $r(e[`Salary Structure`])
                                    },
                                    children: [Z.map(t => (0, X.jsx)(`td`, {
                                        "data-kai-key": `payrollrow:${di(e)}:${t}`,
                                        style: {
                                            padding: `9px 10px`,
                                            whiteSpace: `nowrap`,
                                            fontWeight: t === `Full Name` ? 600 : void 0,
                                            ...Kn.has(`payrollrow:${di(e)}:${t}`.toLowerCase()) ? {
                                                background: `var(--accent-soft, #fff3c4)`,
                                                transition: `background .4s`
                                            } : null
                                        },
                                        children: t === `Salary Structure` ? (0, X.jsxs)(`span`, {
                                            className: `chip ${[`ci`,`cp`,`cl`][Math.abs(Number(e[t])||0)%3]}`,
                                            children: [`Structure `, String(e[t])]
                                        }) : t === `Full Name` ? fi(e, pn.current) : t === `Emp Id` || t === `Emp ID` ? di(e) : (() => {
                                            let n = g.find(t => t.structure_id === Number(e[`Salary Structure`]));
                                            if (n && wi.test(String(n.earnings_components[t] ? ? ``))) {
                                                let r = Ti(e, n, t, Ct.is_gross_based);
                                                if (r !== null) return Ei(r)
                                            }
                                            return mi(e, t)
                                        })()
                                    }, t)), _e && j.size > 0 && (() => {
                                        let t = j.get(di(e)),
                                            n = t ? ui[t.status] : null;
                                        return (0, X.jsx)(`td`, {
                                            style: {
                                                padding: `9px 10px`,
                                                whiteSpace: `nowrap`,
                                                position: `sticky`,
                                                right: 0,
                                                background: `var(--bg)`
                                            },
                                            title: t ? .why,
                                            children: n ? (0, X.jsx)(`span`, {
                                                className: `chip ${n.cls}`,
                                                children: n.label
                                            }) : `–`
                                        })
                                    })()]
                                }, `${di(e)||t}`)), Yn.length === 0 && (0, X.jsx)(`tr`, {
                                    children: (0, X.jsx)(`td`, {
                                        colSpan: Math.max(1, Z.length),
                                        style: {
                                            padding: 14,
                                            color: `var(--ink-muted)`,
                                            fontSize: 12
                                        },
                                        children: `No employees`
                                    })
                                })]
                            })]
                        })
                    }), (0, X.jsxs)(`div`, {
                        className: `pgr-wrap`,
                        style: {
                            marginTop: 10,
                            display: `flex`,
                            alignItems: `center`,
                            justifyContent: `space-between`,
                            flexWrap: `wrap`,
                            gap: 10
                        },
                        children: [Jn > 1 ? (0, X.jsxs)(`div`, {
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                gap: 6
                            },
                            children: [(0, X.jsx)(`button`, {
                                className: `onb-pg-btn`,
                                disabled: ce <= 1,
                                onClick: () => le(e => Math.max(1, e - 1)),
                                children: `‹ Previous`
                            }), (0, X.jsxs)(`span`, {
                                style: {
                                    fontSize: 12,
                                    color: `var(--ink-muted)`
                                },
                                children: [`Page `, ce, ` of `, Jn]
                            }), (0, X.jsx)(`button`, {
                                className: `onb-pg-btn`,
                                disabled: ce >= Jn,
                                onClick: () => le(e => e + 1),
                                children: `Next ›`
                            })]
                        }) : (0, X.jsx)(`div`, {}), (0, X.jsxs)(`div`, {
                            style: {
                                fontSize: 12,
                                color: `var(--ink-muted)`
                            },
                            children: [qn.length, ` employees`]
                        })]
                    })]
                })]
            }), (0, X.jsx)(`div`, {
                style: {
                    display: `flex`,
                    justifyContent: `flex-end`,
                    gap: 8,
                    marginTop: 14
                },
                children: q ? (0, X.jsxs)(X.Fragment, {
                    children: [(0, X.jsx)(`span`, {
                        className: `onb-card-sub`,
                        style: {
                            alignSelf: `center`,
                            color: ft.error ? `var(--danger)` : void 0
                        },
                        children: ln && A && A.run_id === q ? me ? `Setting up salaries… ${Math.min(A.done+1,A.total)} of ${A.total}` : A.status === `failed` ? `The salary setup stopped — carry on above.` : A.failed ? `${A.added} set up, ${A.failed} not set up.` : `${A.added} salaries set up.` : ft.error ? ? ft.notice ? ? (dt && typeof ut == `string` && ut.trim() ? ut.trim() : null) ? ? (ft.busy ? `Approving…` : ft.decided ? G ? .assigned ? `Saving ${G.assigned} of ${In.length}…` : `Saving…` : dt ? `Approve to save these salaries.` : `Kai is getting this ready for you to approve…`)
                    }), (0, X.jsx)(`button`, {
                        className: `btn bp bsm`,
                        disabled: ln ? !dt || fe.isPending || !!A && (me || A.run_id === q) || !!J ? .reproposing || en.length > 0 : !dt || ft.busy || ft.decided || !!J ? .reproposing || en.length > 0,
                        onClick: () => {
                            if (ln) {
                                kn();
                                return
                            }
                            ft.approve().then(e => {
                                e && R(`payroll_approved`, `You approved payroll for ${B(In.map(e=>fi(e,pn.current)))||`${In.length} employees`}`, I)
                            })
                        },
                        children: ln ? fe.isPending ? `Starting…` : me ? `Setting up…` : A && A.run_id === q ? `Approved` : `Approve` : ft.busy ? `Approving…` : ft.decided ? `Approved` : `Approve`
                    })]
                }) : (0, X.jsxs)(X.Fragment, {
                    children: [(0, X.jsx)(`button`, {
                        className: `btn bs bsm`,
                        onClick: xe,
                        children: `Cancel`
                    }), (0, X.jsx)(`button`, {
                        className: `btn bp bsm`,
                        onClick: kn,
                        disabled: de.isPending,
                        children: de.isPending ? `Setting up…` : `Setup Payroll`
                    })]
                })
            })]
        }), ne && C && (0, X.jsx)(`div`, {
            style: {
                position: `fixed`,
                inset: 0,
                zIndex: 999,
                display: `flex`,
                alignItems: `center`,
                justifyContent: `center`,
                background: `rgba(0,0,0,.35)`,
                backdropFilter: `blur(4px)`
            },
            onClick: e => {
                e.target === e.currentTarget && Fn()
            },
            children: (0, X.jsxs)(`div`, {
                className: `onb-card`,
                style: {
                    width: 520,
                    maxWidth: `92vw`,
                    maxHeight: `80vh`,
                    overflowY: `auto`,
                    background: `var(--glass-strong)`,
                    border: `1px solid var(--edge)`,
                    boxShadow: `var(--drop-lg)`,
                    borderRadius: 18
                },
                children: [(0, X.jsxs)(`div`, {
                    className: `onb-card-title`,
                    children: [C.failed_assign_structure.length > 0 ? `⚠️` : `🎉`, ` Payroll Processing Results`]
                }), C.passed_assign_structure.length > 0 && (0, X.jsx)(`div`, {
                    style: {
                        fontSize: 13,
                        fontWeight: 700,
                        color: `var(--success)`,
                        marginBottom: 10
                    },
                    children: (C.structure_names ? .length ? ? 0) > 0 ? (0, X.jsxs)(X.Fragment, {
                        children: [`Saved `, C.structure_names.length === 1 ? `structure` : `structures`, ` `, (0, X.jsx)(`b`, {
                            children: C.structure_names.join(`, `)
                        }), ` and assigned `, C.passed_assign_structure.length, ` employee`, C.passed_assign_structure.length === 1 ? `` : `s`, `.`]
                    }) : (0, X.jsxs)(X.Fragment, {
                        children: [`Structures assigned successfully for `, C.passed_assign_structure.length, ` employee`, C.passed_assign_structure.length === 1 ? `` : `s`, `.`]
                    })
                }), (C.passed_ctc_update ? ? []).length > 0 && (0, X.jsxs)(`div`, {
                    style: {
                        fontSize: 12.5,
                        color: `var(--ink-muted)`,
                        marginBottom: 10
                    },
                    children: [`CTC revised for `, (C.passed_ctc_update ? ? []).length, ` employee`, (C.passed_ctc_update ? ? []).length === 1 ? `` : `s`, `.`]
                }), C.failed_assign_structure.length > 0 && (0, X.jsxs)(X.Fragment, {
                    children: [(0, X.jsx)(`div`, {
                        style: {
                            fontSize: 13,
                            fontWeight: 800,
                            color: `var(--danger)`,
                            marginBottom: 2
                        },
                        children: `Payroll validation failed`
                    }), (0, X.jsxs)(`div`, {
                        style: {
                            fontSize: 12,
                            color: `var(--ink-muted)`,
                            marginBottom: 12
                        },
                        children: [`Failed to assign structures for `, C.failed_assign_structure.length, ` employee`, C.failed_assign_structure.length === 1 ? `` : `s`, `. One possible reason could be that the Special Allowance turned negative — try increasing the CTC or removing/reducing certain components.`]
                    }), (0, X.jsx)(`div`, {
                        style: {
                            fontSize: 11,
                            fontWeight: 800,
                            textTransform: `uppercase`,
                            letterSpacing: `.05em`,
                            color: `var(--ink-muted)`,
                            marginBottom: 6
                        },
                        children: `Processing Errors`
                    }), (0, X.jsx)(`div`, {
                        className: `p2-tbl`,
                        children: (0, X.jsxs)(`table`, {
                            children: [(0, X.jsx)(`thead`, {
                                children: (0, X.jsxs)(`tr`, {
                                    children: [(0, X.jsx)(`th`, {
                                        children: `Identifier`
                                    }), (0, X.jsx)(`th`, {
                                        children: `Reason`
                                    })]
                                })
                            }), (0, X.jsxs)(`tbody`, {
                                children: [C.failed_assign_structure.map(e => (0, X.jsxs)(`tr`, {
                                    children: [(0, X.jsx)(`td`, {
                                        children: e
                                    }), (0, X.jsx)(`td`, {
                                        children: j.get(e) ? .why ? ? `Structure assignment failed`
                                    })]
                                }, `a-${e}`)), (C.failed_ctc_update ? ? []).map(e => (0, X.jsxs)(`tr`, {
                                    children: [(0, X.jsx)(`td`, {
                                        children: e
                                    }), (0, X.jsx)(`td`, {
                                        children: `CTC revision failed (Special Allowance may turn negative)`
                                    })]
                                }, `c-${e}`))]
                            })]
                        })
                    })]
                }), C.message && (0, X.jsx)(`div`, {
                    style: {
                        fontSize: 11.5,
                        color: `var(--ink-muted)`,
                        marginTop: 10
                    },
                    children: C.message
                }), C.failed_assign_structure.length > 0 && (0, X.jsx)(`div`, {
                    style: {
                        fontSize: 11.5,
                        color: `var(--ink-muted)`,
                        marginTop: 10
                    },
                    children: `Set these up later from Payroll → People & Salaries.`
                }), (0, X.jsx)(`div`, {
                    style: {
                        display: `flex`,
                        justifyContent: `flex-end`,
                        gap: 8,
                        marginTop: 14
                    },
                    children: (0, X.jsx)(`button`, {
                        className: `btn bp bsm`,
                        onClick: Fn,
                        children: `Close`
                    })
                })]
            })
        }), (0, X.jsx)(Qt, {
            open: (pt.isLoading || k.isPending) && !m || de.isPending || fe.isPending,
            title: de.isPending ? `Setting up your payroll…` : `AI is generating payroll details…`,
            subtitle: de.isPending ? `Creating salary structures, revising CTC and assigning employees.` : `Detecting columns · validating · building salary structures.`
        })]
    })
}

function Ai() {
    let {
        data: e
    } = ve(), t = xe();
    if (!e) return (0, X.jsxs)(`div`, {
        style: {
            maxWidth: 560,
            margin: `0 auto`
        },
        children: [(0, X.jsx)(N, {
            h: 48,
            w: `60%`,
            r: 14,
            style: {
                margin: `0 auto 20px`
            }
        }), (0, X.jsx)(N, {
            h: 160,
            r: 14
        })]
    });
    let n = e.checklist.every(e => e.done);
    return (0, X.jsxs)(`div`, {
        style: {
            maxWidth: 560,
            margin: `0 auto`,
            textAlign: `center`
        },
        children: [(0, X.jsx)(`div`, {
            style: {
                fontSize: 48,
                marginBottom: 12
            },
            children: n ? `🎉` : `🚀`
        }), (0, X.jsx)(`div`, {
            style: {
                fontSize: 18,
                fontWeight: 800,
                marginBottom: 6
            },
            children: n ? `Your company is ready!` : `Almost there!`
        }), (0, X.jsx)(`div`, {
            style: {
                fontSize: 13,
                color: `var(--ink-muted)`,
                marginBottom: 24
            },
            children: n ? `Payroll is configured and your first payslip preview is ready. Invite your team to get started.` : `Complete the remaining steps to unlock your first payroll preview.`
        }), (0, X.jsxs)(`div`, {
            className: `onb-card`,
            style: {
                textAlign: `left`,
                marginBottom: 20
            },
            children: [(0, X.jsx)(`div`, {
                className: `onb-card-title`,
                children: `Setup Progress`
            }), (0, X.jsx)(`div`, {
                style: {
                    display: `flex`,
                    flexDirection: `column`,
                    gap: 10,
                    marginTop: 8
                },
                children: e.checklist.map(e => (0, X.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 10,
                        fontSize: 13,
                        padding: `8px 12px`,
                        borderRadius: 10,
                        background: e.done ? `rgba(16,185,129,.06)` : `rgba(91,91,255,.04)`
                    },
                    children: [(0, X.jsx)(`span`, {
                        style: {
                            width: 22,
                            height: 22,
                            borderRadius: `50%`,
                            display: `flex`,
                            alignItems: `center`,
                            justifyContent: `center`,
                            fontSize: 12,
                            fontWeight: 700,
                            background: e.done ? `var(--success)` : `var(--edge)`,
                            color: e.done ? `#fff` : `var(--ink-muted)`
                        },
                        children: e.done ? `✓` : `○`
                    }), (0, X.jsx)(`span`, {
                        style: {
                            flex: 1,
                            color: e.done ? `var(--ink)` : `var(--ink-muted)`
                        },
                        children: e.label
                    }), e.done && (0, X.jsx)(`span`, {
                        className: `chip cv`,
                        style: {
                            fontSize: 10
                        },
                        children: `Done`
                    })]
                }, e.key))
            })]
        }), e.next_recommended_action && (0, X.jsxs)(`button`, {
            className: `btn bp`,
            style: {
                padding: `14px 32px`,
                fontSize: 14
            },
            onClick: () => t.mutate(void 0, {
                onSuccess: e => Te.setState(t => ({
                    messages: [...t.messages, {
                        id: `invites-${Date.now()}`,
                        role: `assistant`,
                        content: `Invites sent to ${e.invited} ${e.invited===1?`person`:`people`}.`,
                        at: Date.now()
                    }]
                }))
            }),
            disabled: t.isPending,
            children: [t.isPending ? `Sending…` : e.next_recommended_action.label, ` →`]
        }), (0, X.jsx)(`div`, {
            style: {
                marginTop: 16
            },
            children: (0, X.jsx)(`button`, {
                className: `onb-back`,
                onClick: () => {
                    window.location.href = `/dashboard`
                },
                children: `Go to Dashboard ↗`
            })
        })]
    })
}

function ji() {
    let {
        run: e,
        failing: t
    } = Ke();
    return !e || e.workflow === `onboarding_e2e` && ke.has(e.state) ? null : (0, X.jsx)(Mt, {
        run: e,
        failing: t,
        subject: `company setup`
    })
}
var Mi = {
    company: `Skip for now? You can set up departments, locations and leave later in Settings.`,
    invites: `Skip invites for now? Employees can't sign in until you invite them from Employees.`
};

function Ni({
    runId: e,
    step: t,
    className: n = `btn bs bsm`
}) {
    let [r, i] = (0, Y.useState)(!1), [a, s] = (0, Y.useState)(!1), [c, l] = (0, Y.useState)(null);
    if (t.key === `payroll`) return null;
    if (!t.skippable) return t.skip_reason_if_not ? (0, X.jsx)(`button`, {
        type: `button`,
        className: n,
        disabled: !0,
        title: t.skip_reason_if_not,
        children: `Skip this step`
    }) : null;
    let u = async () => {
        s(!0), l(null);
        try {
            let n = await o(P, {
                method: `POST`,
                body: JSON.stringify({
                    run_id: e,
                    action: `skip_step`,
                    step: t.key
                })
            });
            if (n && n.ok === !1) {
                l(typeof n.message == `string` && n.message ? n.message : `Couldn't skip this step — try again.`);
                return
            }
            i(!1), Ee(P)
        } catch (e) {
            l(e instanceof Error && e.message ? e.message : `Couldn't skip this step — try again.`)
        } finally {
            s(!1)
        }
    };
    return (0, X.jsxs)(X.Fragment, {
        children: [(0, X.jsx)(`button`, {
            type: `button`,
            className: n,
            onClick: () => i(!0),
            children: `Skip this step`
        }), (0, X.jsx)(m, {
            open: r,
            onOpenChange: e => {
                !e && !a && i(!1)
            },
            title: `Skip ${t.label}?`,
            subtitle: Mi[t.key] ? ? `Skip this step for now? Kai moves on to the next one.`,
            footer: (0, X.jsxs)(X.Fragment, {
                children: [(0, X.jsx)(`button`, {
                    className: `btn bs`,
                    type: `button`,
                    disabled: a,
                    onClick: () => i(!1),
                    children: `Cancel`
                }), (0, X.jsx)(`button`, {
                    className: `btn bp`,
                    type: `button`,
                    disabled: a,
                    onClick: () => void u(),
                    children: a ? `Skipping…` : `Skip`
                })]
            }),
            children: c && (0, X.jsx)(`div`, {
                role: `alert`,
                style: {
                    color: `var(--danger, #c00)`,
                    fontSize: 12.5
                },
                children: c
            })
        })]
    })
}
var Pi = 2400;

function Fi(e) {
    e && H.getState().dismiss(e), Te.getState().setOpen(!0)
}

function Ii({
    runId: e
}) {
    let t = Je(),
        [n, r] = (0, Y.useState)(!1),
        [i, a] = (0, Y.useState)(null),
        o = (0, Y.useRef)(() => {});
    return o.current = () => {
        a(null), t.mutate({
            run_id: e,
            action: `cancel`
        }, {
            onSuccess: () => {
                r(!1), R(`edit`, `You left this Kai setup — back to onboarding`, e), Fi(e)
            },
            onError: () => a(`Couldn't leave Kai setup. Please try again.`)
        })
    }, (0, Y.useEffect)(() => {
        let e = () => o.current();
        return window.addEventListener(`kai:exit-setup`, e), () => window.removeEventListener(`kai:exit-setup`, e)
    }, []), (0, X.jsxs)(`div`, {
        style: {
            display: `flex`,
            gap: 6,
            alignItems: `center`,
            flexShrink: 0
        },
        children: [i && (0, X.jsx)(`span`, {
            role: `alert`,
            style: {
                fontSize: 12,
                color: `var(--red, #dc2626)`
            },
            children: i
        }), n ? (0, X.jsxs)(X.Fragment, {
            children: [(0, X.jsx)(`span`, {
                style: {
                    fontSize: 12,
                    color: `var(--ink-muted)`
                },
                children: `Leave Kai setup? Anything already saved stays.`
            }), (0, X.jsx)(`button`, {
                className: `btn bp bxs`,
                "data-testid": `kai-exit-confirm`,
                disabled: t.isPending,
                onClick: () => o.current(),
                children: t.isPending ? `Leaving…` : `Leave`
            }), (0, X.jsx)(`button`, {
                className: `btn bs bxs`,
                disabled: t.isPending,
                onClick: () => r(!1),
                children: `Stay`
            })]
        }) : (0, X.jsx)(`button`, {
            className: `btn bs bxs`,
            "data-testid": `kai-exit-setup`,
            onClick: () => r(!0),
            children: `Back to onboarding`
        })]
    })
}

function Li({
    steps: e,
    current: t,
    companyName: n = `there`,
    onSelect: r,
    progress: i = !1,
    title: a,
    action: o
}) {
    let s = t >= 0 ? e[t] : void 0;
    return (0, X.jsxs)(`div`, {
        className: `onb-wiz`,
        style: {
            display: `block`,
            paddingTop: 10,
            paddingBottom: 10
        },
        children: [(0, X.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 10,
                marginBottom: 6
            },
            children: [(0, X.jsx)(`div`, {
                className: `onb-wiz-h`,
                style: {
                    fontSize: 15,
                    flex: 1,
                    minWidth: 0
                },
                children: s ? `Step ${t+1} of ${e.length} · ${Ri(s)}` : a ? ? `Welcome, ${n}!`
            }), o]
        }), (0, X.jsx)(`div`, {
            className: `onb-wsteps`,
            children: e.map((e, n) => {
                let i = e.state === `done`,
                    a = e.state === `skipped`;
                return (0, X.jsxs)(Y.Fragment, {
                    children: [n > 0 && (0, X.jsx)(`div`, {
                        className: p(`onb-wline`, (i || n <= t) && `fill`)
                    }), (0, X.jsxs)(`div`, {
                        className: p(`onb-wstep`, i && `done`, n === t && `active`),
                        role: `button`,
                        tabIndex: 0,
                        "aria-current": n === t ? `step` : void 0,
                        "aria-label": `Step ${n+1}: ${e.label}`,
                        onClick: () => r(n),
                        onKeyDown: e => {
                            (e.key === `Enter` || e.key === ` `) && (e.preventDefault(), r(n))
                        },
                        children: [(0, X.jsx)(`div`, {
                            className: `onb-wcirc`,
                            children: i ? `✓` : a ? `–` : n + 1
                        }), (0, X.jsxs)(`div`, {
                            className: `onb-wlabel`,
                            children: [e.label, a ? ` (skipped)` : e.optional && !i && e.key !== `payroll` ? ` (optional)` : ``]
                        })]
                    })]
                }, e.key)
            })
        }), i && s && (0, X.jsx)(zi, {
            stepKey: s.key
        })]
    })
}

function Ri(e) {
    switch (e.key) {
        case `company`:
            return `Check your company details, then confirm`;
        case `employees`:
            return `Check your employees, then add them`;
        case `payroll`:
            return `Check the salaries, then approve`;
        case `invites`:
            return `Invite your employees to Kredily, or skip for now`;
        default:
            return e.label
    }
}

function zi({
    stepKey: e
}) {
    let t = L(),
        n = e === `employees` ? Be : e === `payroll` ? Ye : [],
        r = e === `employees` ? t.employees : e === `payroll` ? t.payroll : null,
        i = n.findIndex(e => e.key === r);
    return !n.length && !t.live && !t.result ? null : (0, X.jsxs)(`div`, {
        style: {
            marginTop: 8,
            display: `flex`,
            flexDirection: `column`,
            gap: 4,
            alignItems: `center`,
            fontSize: 12.5
        },
        children: [n.length > 0 && (0, X.jsx)(`div`, {
            "data-testid": `kai-substeps`,
            style: {
                display: `flex`,
                gap: 6,
                alignItems: `center`,
                flexWrap: `wrap`,
                justifyContent: `center`
            },
            children: n.map((e, t) => (0, X.jsxs)(Y.Fragment, {
                children: [t > 0 && (0, X.jsx)(`span`, {
                    "aria-hidden": !0,
                    style: {
                        color: `var(--ink-faint)`
                    },
                    children: `→`
                }), (0, X.jsxs)(`span`, {
                    "aria-current": t === i ? `step` : void 0,
                    style: {
                        fontWeight: t === i ? 700 : 500,
                        color: t < i ? `var(--accent)` : t === i ? `var(--ink)` : `var(--ink-muted)`
                    },
                    children: [t < i ? `✓ ` : ``, e.label]
                })]
            }, e.key))
        }), t.live && (0, X.jsxs)(`div`, {
            role: `status`,
            "aria-live": `polite`,
            style: {
                color: `var(--accent)`
            },
            children: [`⟳ `, t.live]
        }), !t.live && t.result && (0, X.jsx)(Qe, {
            status: `done`,
            title: t.result,
            compact: !0
        })]
    })
}

function Bi({
    step: e,
    attention: t,
    attentionOnly: n = !1
}) {
    let r = t.filter(t => t.step === e.key),
        i = I(e => e.seq),
        [a, o] = (0, Y.useState)({}),
        [s, c] = (0, Y.useState)(null),
        l = (0, Y.useRef)(null);
    (0, Y.useEffect)(() => {
        let t = I.getState().target;
        if (!t || t.step !== e.key) return;
        let n = t.id,
            r, i = requestAnimationFrame(() => {
                I.getState().clear(), t.substep && o(e => ({ ...e,
                    [t.substep]: !0
                })), c(n), r = setTimeout(() => c(null), Pi), requestAnimationFrame(() => {
                    t.target ? .row != null && Vi(t.target.row, t.target.field ? ? null) || l.current ? .querySelector(`[data-attn-id="${CSS.escape(n)}"]`) ? .scrollIntoView ? .({
                        behavior: `smooth`,
                        block: `center`
                    })
                })
            });
        return () => {
            cancelAnimationFrame(i), r && clearTimeout(r)
        }
    }, [i, e.key]);
    let u = r.filter(t => !t.substep || !e.substeps.some(e => e.key === t.substep));
    if (e.substeps.length === 0 && r.length === 0 && !e.summary) return null;
    let d = e => (0, X.jsx)(`div`, {
        "data-attn-id": e.id,
        className: p(`onb-kai-attn`, e.severity === `error` && `err`, s === e.id && `ring`),
        children: e.text
    }, e.id);
    return n ? r.length === 0 ? null : (0, X.jsx)(`div`, {
        className: `onb-kai-parts`,
        ref: l,
        "data-testid": `kai-parts-${e.key}`,
        children: (0, X.jsx)(`div`, {
            className: `onb-kai-part-b`,
            children: r.map(d)
        })
    }) : (0, X.jsxs)(`div`, {
        className: `onb-kai-parts`,
        ref: l,
        "data-testid": `kai-parts-${e.key}`,
        children: [e.summary && (0, X.jsx)(`div`, {
            className: `onb-kai-sum`,
            children: e.summary
        }), e.substeps.map(e => {
            let t = r.filter(t => t.substep === e.key),
                n = a[e.key] ? ? (e.attention || t.length > 0),
                i = t.length > 0;
            return (0, X.jsxs)(`div`, {
                className: p(`onb-kai-part`, e.state, (e.attention || t.length > 0) && `warn`),
                children: [(0, X.jsxs)(`button`, {
                    type: `button`,
                    className: `onb-kai-part-h`,
                    "aria-expanded": i ? n : void 0,
                    disabled: !i,
                    onClick: () => o(t => ({ ...t,
                        [e.key]: !n
                    })),
                    children: [(0, X.jsx)(`span`, {
                        className: `onb-kai-tk`,
                        "aria-hidden": `true`,
                        children: e.state === `done` ? `✓` : e.attention || t.length > 0 ? `!` : e.state === `current` ? `●` : ``
                    }), (0, X.jsx)(`b`, {
                        children: e.label
                    }), e.summary && (0, X.jsx)(`span`, {
                        children: e.summary
                    })]
                }), i && n && (0, X.jsx)(`div`, {
                    className: `onb-kai-part-b`,
                    children: t.map(d)
                })]
            }, e.key)
        }), u.length > 0 && (0, X.jsx)(`div`, {
            className: `onb-kai-part-b`,
            children: u.map(d)
        })]
    })
}

function Vi(e, t) {
    let n = Array.from(document.querySelectorAll(`[data-kai-key^="emp:${e}:"]`));
    if (n.length === 0) return !1;
    let r = n.map(t => (t.getAttribute(`data-kai-key`) ? ? ``).slice(`emp:${e}:`.length));
    return ft(`emp:${e}:${(t?z(t,r):null)??r[0]}`)
}

function Hi({
    runId: e,
    step: t,
    canBack: n,
    onBack: r,
    onNext: i
}) {
    let a = Je(),
        o = Te(e => e.requestDrain),
        [s, c] = (0, Y.useState)(null),
        l = t.confirm && (!t.confirm.action || t.confirm.action === `advance`) ? t.confirm : null,
        u = wt({
            runId: e,
            approvalId: l ? .kind === `approval` ? l.approval_id : null
        }),
        d = a.isPending || u.busy,
        f = async n => {
            if (!l) return {
                ok: !1,
                message: `There is nothing to confirm on this step yet.`
            };
            if (d) return {
                ok: !1,
                message: `That is already running — the left shows how it is going.`
            };
            if (l.kind === `approval`) {
                let t = await u.approve();
                return t && R(`payroll_approved`, n ? `Salaries approved` : `You approved payroll`, e), t ? {
                    ok: t,
                    message: `Approved — Kai is applying the salaries now.`
                } : {
                    ok: t,
                    message: `I couldn't approve payroll — the left says why.`
                }
            }
            let r = Ie(t.key);
            if (!r) return {
                ok: !1,
                message: Et
            };
            c(null);
            try {
                let r = await a.mutateAsync({
                    run_id: e,
                    action: `advance`,
                    ...l.gate ? {
                        checkpoint: l.gate
                    } : {},
                    ...l.parked_step ? {
                        parked_step: l.parked_step
                    } : {},
                    ...l.args_hash ? {
                        args_hash: l.args_hash
                    } : {}
                });
                o();
                let i = r;
                if (i && i.ok === !1) {
                    let e = i.workflow ? .message,
                        t = typeof e == `string` && e ? e : `Couldn't confirm. This step may have moved on, so please try again.`;
                    return c(t), {
                        ok: !1,
                        message: t
                    }
                }
                return Ee(P), t.key === `invites` && R(`invites_sent`, n ? `Invites sent from chat ✓` : `You sent the invites (${l.label})`, e), {
                    ok: !0,
                    message: t.key === `invites` ? `Invites sent.` : `${t.label} confirmed.`
                }
            } catch {
                return c(`Couldn't confirm. Please try again.`), {
                    ok: !1,
                    message: `I couldn't confirm that — try the button on the left.`
                }
            } finally {
                r()
            }
        },
        p = () => {
            f(!1)
        },
        m = (0, Y.useRef)(f);
    return m.current = f, (0, Y.useEffect)(() => Pe(t.key, `confirm`, () => m.current(!0)), [t.key]), (0, X.jsxs)(`div`, {
        className: `onb-wiz-foot`,
        style: {
            display: `flex`,
            justifyContent: `flex-end`,
            alignItems: `center`,
            gap: 10
        },
        children: [(s ? ? u.error ? ? u.notice) && (0, X.jsx)(`span`, {
            className: `onb-kai-err`,
            role: `alert`,
            children: s ? ? u.error ? ? u.notice
        }), t.state === `current` && (0, X.jsx)(Ni, {
            runId: e,
            step: t
        }), (0, X.jsx)(`button`, {
            className: `btn bs bsm`,
            onClick: r,
            disabled: !n,
            children: `← Back`
        }), l ? (0, X.jsx)(`button`, {
            className: `btn bp bsm`,
            onClick: p,
            disabled: d,
            children: u.busy ? `Approving…` : u.decided ? `Approved` : l.label
        }) : i && (0, X.jsx)(`button`, {
            className: `btn bp bsm`,
            onClick: i,
            children: `Next →`
        })]
    })
}

function Ui({
    step: e,
    currentLabel: t
}) {
    let n = L(e => e.awaitingGo),
        r = L(e => e.goingPayroll);
    return e.key === `payroll` && n ? (0, X.jsxs)(`div`, {
        className: `onb-card`,
        "data-testid": `kai-step-notyet-payroll-go`,
        style: {
            maxWidth: 760,
            margin: `10px auto`
        },
        children: [(0, X.jsx)(`div`, {
            className: `onb-card-title`,
            children: e.label
        }), (0, X.jsx)(`div`, {
            className: `onb-card-sub`,
            children: `Your employees are added. Start payroll when you are ready.`
        }), (0, X.jsx)(`div`, {
            style: {
                display: `flex`,
                justifyContent: `flex-end`,
                marginTop: 8
            },
            children: (0, X.jsx)(`button`, {
                className: `btn bp bsm`,
                disabled: r,
                onClick: () => window.dispatchEvent(new Event(`kai:payroll-go`)),
                children: r ? `Starting payroll…` : `Go to payroll →`
            })
        })]
    }) : (0, X.jsxs)(`div`, {
        className: `onb-card`,
        "data-testid": `kai-step-notyet-${e.key}`,
        style: {
            maxWidth: 760,
            margin: `10px auto`
        },
        children: [(0, X.jsx)(`div`, {
            className: `onb-card-title`,
            children: e.label
        }), (0, X.jsxs)(`div`, {
            className: `onb-card-sub`,
            children: [`You'll get here once `, t ? ? `the current step`, ` is done.`, e.summary ? ` ${e.summary}` : ``]
        })]
    })
}

function Wi({
    step: e,
    next: t,
    onNext: n
}) {
    let r = e.state === `skipped`,
        i = t ? t.key === `invites` ? `Send invites` : `Go to ${t.label}` : null;
    return (0, X.jsx)(`div`, {
        "data-testid": `kai-step-done-${e.key}`,
        className: `kar-scope onb-card`,
        style: {
            maxWidth: 760,
            margin: `10px auto`
        },
        children: (0, X.jsx)(Qe, {
            status: r ? `skipped` : `done`,
            title: r ? `${e.label} skipped` : `${e.label} done`,
            note: e.summary ? ? (r ? `Skipped for now. You can set this up later in Settings.` : `All done here.`),
            children: i && n && (0, X.jsx)(`div`, {
                style: {
                    display: `flex`,
                    justifyContent: `flex-end`,
                    marginTop: 8
                },
                children: (0, X.jsxs)(`button`, {
                    className: `btn bp bsm`,
                    onClick: n,
                    children: [i, ` →`]
                })
            })
        })
    })
}

function Gi(e, t) {
    let n = e ? .cp1_confirm,
        r = (n ? .created ? ? 0) + (n ? .updated ? ? 0),
        i = n ? .job_id ? ? null,
        a = Object.values(t).reduce((e, t) => e + t, 0),
        o = i ? Object.entries(t).filter(([e]) => e !== i).reduce((e, [, t]) => e + t, 0) : 0;
    return Math.max(r + o, a, e ? .reveal_ids ? .count ? ? 0, e ? .reveal_ids ? .cards.length ? ? 0)
}
var Ki = `/directory`,
    qi = (0, X.jsx)(`svg`, {
        width: `18`,
        height: `18`,
        viewBox: `0 0 18 18`,
        fill: `none`,
        stroke: `var(--accent)`,
        strokeWidth: `2`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
        "aria-hidden": `true`,
        children: (0, X.jsx)(`path`, {
            d: `M4 9.5l3 3 7-7`
        })
    }),
    Ji = {
        background: `var(--accent-50)`,
        borderRadius: 10,
        padding: `10px 6px`,
        textAlign: `center`
    };

function Yi({
    v: e,
    label: t,
    warn: n
}) {
    return (0, X.jsxs)(`div`, {
        style: Ji,
        children: [(0, X.jsx)(`b`, {
            style: {
                display: `block`,
                fontSize: 19,
                color: e === 0 ? `var(--ink-subtle)` : n ? `var(--warning)` : `var(--accent)`
            },
            children: typeof e == `number` ? e.toLocaleString(`en-IN`) : e
        }), (0, X.jsx)(`small`, {
            style: {
                fontSize: 11.5,
                color: `var(--ink-muted)`
            },
            children: t
        })]
    })
}

function Xi({
    runId: e,
    names: t,
    count: n,
    notAdded: r = 0,
    withSalary: i,
    hadSalaries: a,
    nextLabel: s,
    onNext: c,
    awaitingGo: l
}) {
    let [u, d] = (0, Y.useState)(!1), [f, p] = (0, Y.useState)(null), m = L(e => e.goingPayroll), h = t.filter(Boolean).slice(0, n >= 100 ? 3 : 5), g = Math.max(0, n - h.length), _ = async () => {
        if (L.getState().awaitingGo) {
            window.dispatchEvent(new Event(`kai:payroll-go`));
            return
        }
        if (c && !l) {
            c();
            return
        }
        d(!0), p(null);
        try {
            let t = await o(P, {
                method: `POST`,
                body: JSON.stringify({
                    run_id: e,
                    action: l ? `payroll_go` : `reveal_seen`
                })
            });
            if (t && t.ok === !1) {
                p(typeof t.message == `string` && t.message ? t.message : `Couldn't continue. Please try again.`);
                return
            }
            Ee(P), R(`edit`, `Employees added — moving on${s?` to ${s}`:``}`, e)
        } catch {
            p(`Couldn't continue. Please try again.`)
        } finally {
            d(!1)
        }
    }, v = r > 0 ? `${r} ${r===1?`was`:`were`} not added. You can fix ${r===1?`it`:`them`} now or go to payroll without ${r===1?`it`:`them`}.` : `Their employee IDs and ID cards are ready. ${a?`Next, Kai proposes a salary for each person from your sheet — you approve before anything is saved.`:`Next, set up their salaries.`}`, y = typeof i == `number` ? 3 : 2;
    return (0, X.jsxs)(`div`, {
        "data-testid": `kai-employees-added`,
        className: `onb-card`,
        style: {
            maxWidth: 760,
            margin: `10px auto`,
            padding: 20
        },
        children: [(0, X.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 12,
                alignItems: `flex-start`
            },
            children: [(0, X.jsx)(`div`, {
                style: {
                    width: 34,
                    height: 34,
                    flex: `0 0 34px`,
                    borderRadius: 10,
                    background: `var(--accent-50)`,
                    display: `grid`,
                    placeItems: `center`
                },
                children: qi
            }), (0, X.jsxs)(`div`, {
                children: [(0, X.jsxs)(`div`, {
                    style: {
                        fontSize: 16,
                        fontWeight: 600,
                        margin: `0 0 4px`
                    },
                    children: [n.toLocaleString(`en-IN`), ` `, n === 1 ? `person` : `people`, ` added`]
                }), (0, X.jsx)(`div`, {
                    className: `onb-card-sub`,
                    style: {
                        fontSize: 13.5,
                        lineHeight: 1.5,
                        margin: `0 0 14px`
                    },
                    children: v
                })]
            })]
        }), (0, X.jsxs)(`div`, {
            style: {
                display: `grid`,
                gridTemplateColumns: `repeat(${y}, 1fr)`,
                gap: 8,
                marginBottom: 14
            },
            children: [(0, X.jsx)(Yi, {
                v: n,
                label: `Added`
            }), typeof i == `number` && (0, X.jsx)(Yi, {
                v: i,
                label: `With salary in sheet`
            }), (0, X.jsx)(Yi, {
                v: r,
                label: `Not added`,
                warn: !0
            })]
        }), h.length > 0 && (0, X.jsxs)(`div`, {
            style: {
                display: `flex`,
                flexWrap: `wrap`,
                gap: 6
            },
            children: [h.map((e, t) => (0, X.jsx)(`span`, {
                style: {
                    fontSize: 12.5,
                    background: `var(--accent-50)`,
                    border: `1px solid var(--edge-soft)`,
                    borderRadius: 999,
                    padding: `4px 10px`
                },
                children: e
            }, `${e}-${t}`)), g > 0 && (0, X.jsxs)(`a`, {
                href: Ki,
                style: {
                    color: `var(--accent)`,
                    fontWeight: 600,
                    fontSize: 12.5,
                    alignSelf: `center`
                },
                children: [`+`, g.toLocaleString(`en-IN`), ` more`]
            })]
        }), f && (0, X.jsx)(`div`, {
            role: `alert`,
            className: `onb-kai-err`,
            style: {
                marginTop: 8
            },
            children: f
        }), (0, X.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 12,
                alignItems: `center`,
                justifyContent: `flex-end`,
                marginTop: 16
            },
            children: [r > 0 ? (0, X.jsxs)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: () => {
                    Re() || (window.location.href = Ki)
                },
                children: [`Fix the `, r]
            }) : (0, X.jsx)(`a`, {
                className: `btn bs bsm`,
                href: Ki,
                children: `View in Employees`
            }), (0, X.jsx)(`button`, {
                className: `btn bp bsm`,
                disabled: u || m,
                onClick: () => void _(),
                children: m ? `Starting payroll…` : u ? `Continuing…` : s ? `Go to ${s.toLowerCase()} →` : `Continue →`
            })]
        })]
    })
}

function Zi({
    title: e,
    sub: t,
    link: n,
    onLink: r,
    todo: i
}) {
    return (0, X.jsxs)(`div`, {
        style: {
            display: `flex`,
            gap: 10,
            alignItems: `flex-start`,
            padding: `9px 0`,
            borderBottom: `1px solid var(--edge-soft)`,
            fontSize: 13.5
        },
        children: [(0, X.jsx)(`span`, {
            "aria-hidden": `true`,
            style: {
                flex: `0 0 22px`,
                height: 22,
                borderRadius: `50%`,
                border: `1.5px solid ${i?`var(--warning)`:`var(--brand-200)`}`,
                display: `grid`,
                placeItems: `center`
            },
            children: !i && (0, X.jsx)(`svg`, {
                width: `12`,
                height: `12`,
                viewBox: `0 0 12 12`,
                fill: `none`,
                stroke: `var(--accent)`,
                strokeWidth: `2`,
                children: (0, X.jsx)(`path`, {
                    d: `M2 6.5l2.5 2.5 5.5-6`
                })
            })
        }), (0, X.jsxs)(`div`, {
            children: [e, t && (0, X.jsx)(`small`, {
                style: {
                    display: `block`,
                    color: `var(--ink-muted)`,
                    fontSize: 12,
                    marginTop: 2
                },
                children: t
            })]
        }), n && r && (0, X.jsx)(`button`, {
            type: `button`,
            onClick: r,
            style: {
                marginLeft: `auto`,
                background: `none`,
                border: 0,
                color: `var(--accent)`,
                fontWeight: 600,
                fontSize: 12.5,
                whiteSpace: `nowrap`,
                cursor: `pointer`
            },
            children: n
        })]
    })
}

function Qi({
    cards: e,
    companyName: t,
    invitesInRun: n,
    companyDone: r,
    onAddMore: i,
    onDashboard: a
}) {
    let o = Gi(e, L(e => e.importAdded)),
        s = e ? .cp1_confirm,
        c = e ? .intake ? .held_rows ? ? [],
        l = [...(s ? .failed_rows ? ? []).map(e => ({
            name: e.name ? ? ``,
            row: 0,
            why: e.reason ? ? ``
        })), ...c.map(e => ({
            name: e.name ? ? ``,
            row: 0,
            why: (e.reasons ? ? [])[0] ? ? ``
        }))],
        u = e ? yt(e) : [],
        d = e ? .cp2_approve ? .status === `done`,
        f = typeof e ? .cp2_approve ? .assigned == `number` ? e.cp2_approve.assigned : d && u.length ? u.length : null,
        p = f && u.length && u.every(e => e.ctc !== null) ? u.reduce((e, t) => e + t.ctc, 0) : f && typeof e ? .payroll_propose ? .total_annual_ctc == `number` ? e.payroll_propose.total_annual_ctc : null,
        m = typeof e ? .waves ? .sent == `number` ? e.waves.sent : n ? 0 : null,
        h = e ? .reveal_payslip ? .payslip ? .employee ? .structure ? ? null,
        g = e ? .company ? .structure,
        _ = e => {
            window.location.href = e
        },
        v = Object.entries(l.reduce((e, t) => {
            let n = (t.why || `not added`).split(/[.;—]/)[0].trim();
            return e[n] = (e[n] ? ? 0) + 1, e
        }, {})).map(([e, t], n) => `${n?e.charAt(0).toLowerCase()+e.slice(1):e.charAt(0).toUpperCase()+e.slice(1)} (${t})`).join(`, `),
        y = n && !m && o > 0,
        b = +(l.length > 0) + +!!y,
        x = e => `${e.toLocaleString(`en-IN`)} ${e===1?`person`:`people`}`,
        S = b ? `${x(o)}${f?` and their salaries`:``} ${o===1&&!f?`is`:`are`} ready.` : `Your people${f?`, their salaries`:``}${m?` and their logins`:``} are ready.${f?` You can run your first payroll.`:``}`,
        ee = [{
            v: o,
            l: `People`
        }, ...f === null ? [] : [{
            v: f,
            l: `Salaries`
        }], ...p ? [{
            v: _t(p),
            l: `A year`
        }] : [], ...m === null ? [] : [{
            v: m,
            l: `Invited`
        }]];
    return (0, X.jsxs)(`div`, {
        "data-testid": `kai-setup-done`,
        className: `onb-card`,
        role: `status`,
        style: {
            padding: 22
        },
        children: [(0, X.jsxs)(`div`, {
            style: {
                fontSize: 18,
                fontWeight: 700,
                margin: `0 0 4px`
            },
            children: [t || `Your company`, ` is set up`, b ? ` · ${b} ${b===1?`thing`:`things`} left` : ``]
        }), (0, X.jsx)(`div`, {
            className: `onb-card-sub`,
            style: {
                fontSize: 13.5,
                lineHeight: 1.5,
                margin: `0 0 14px`
            },
            children: S
        }), (0, X.jsx)(`div`, {
            style: {
                display: `grid`,
                gridTemplateColumns: `repeat(${ee.length}, 1fr)`,
                gap: 8,
                marginBottom: 14
            },
            children: ee.map(e => (0, X.jsx)(Yi, {
                v: e.v,
                label: e.l
            }, e.l))
        }), l.length > 0 && (0, X.jsx)(Zi, {
            todo: !0,
            title: `${x(l.length)} not added`,
            sub: v,
            link: `Add them`,
            onLink: () => {
                Re() || i()
            }
        }), y && (0, X.jsx)(Zi, {
            todo: !0,
            title: `Login invites not sent`,
            link: `Send ${o.toLocaleString(`en-IN`)} invite${o===1?``:`s`}`,
            onLink: () => _(Ki)
        }), r && (0, X.jsx)(Zi, {
            title: `Company details`,
            sub: g && [g.departments.length ? `${g.departments.length} department${g.departments.length===1?``:`s`}` : ``, g.designations.length ? `${g.designations.length} role${g.designations.length===1?``:`s`}` : ``].filter(Boolean).join(`, `) || void 0,
            link: `View`,
            onLink: () => _(`/company-profile`)
        }), o > 0 && (0, X.jsx)(Zi, {
            title: `${o.toLocaleString(`en-IN`)} employee${o===1?``:`s`} added`,
            sub: `IDs and ID cards ready`,
            link: `View`,
            onLink: () => _(Ki)
        }), !!f && (0, X.jsx)(Zi, {
            title: `Salaries for ${f.toLocaleString(`en-IN`)}`,
            sub: h || void 0,
            link: `View`,
            onLink: () => _(`/payroll/admin/people`)
        }), !!m && (0, X.jsx)(Zi, {
            title: `${m.toLocaleString(`en-IN`)} login invite${m===1?``:`s`} sent`
        }), (0, X.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 12,
                alignItems: `center`,
                flexWrap: `wrap`,
                marginTop: 16
            },
            children: [(0, X.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                onClick: () => _(`/payroll/admin/run`),
                children: `Run first payroll →`
            }), (0, X.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: i,
                children: `Add more people`
            }), (0, X.jsx)(`button`, {
                type: `button`,
                onClick: a,
                style: {
                    marginLeft: `auto`,
                    background: `none`,
                    border: 0,
                    color: `var(--accent)`,
                    fontWeight: 600,
                    fontSize: 13,
                    cursor: `pointer`
                },
                children: `Go to dashboard`
            })]
        })]
    })
}
var $i = {
    department: `departments`,
    subDepartment: `sub-departments`,
    designation: `designations`,
    grade: `grades`,
    location: `offices`
};

function ea(e, t, n, r) {
    let i = bt.getState().liveRunId;
    if (!i || !n) return;
    let a = e === `rename` ? {
        verb: e,
        field: t,
        before: n,
        after: r ? ? ``,
        step: `company`
    } : e === `remove` ? {
        verb: e,
        field: t,
        before: n,
        after: ``,
        step: `company`
    } : {
        verb: e,
        field: t,
        after: n,
        step: `company`
    };
    R(`edit`, e === `add` ? `You added ${n}` : e === `remove` ? `You removed ${n}` : `You renamed ${n} to ${r}`, i, a)
}
var ta = (e, t, n) => (e && ea(`add`, $i[t] ? ? t, n.trim()), e),
    na = `[data-flash="1"]{background:var(--accent-soft,rgba(99,102,241,.18));transition:background .3s;border-radius:6px}`,
    ra = (e, t) => `${e} ${t}${e===1?``:`s`}`,
    ia = e => e.charAt(0).toUpperCase() + e.slice(1, 3);

function aa(e) {
    let t = at.filter(t => !e.includes(t));
    if (t.length === 0) return `No working days`;
    let n = at.indexOf(t[0]);
    return at.indexOf(t[t.length - 1]) - n + 1 === t.length && t.length > 1 ? `${ia(t[0])}–${ia(t[t.length-1])}` : t.map(ia).join(`, `)
}

function oa(e) {
    return {
        structure: ([ra(e.structure.departments.length, `department`), ra(e.structure.departments.reduce((e, t) => e + t.sub_departments.length, 0), `sub-department`), ra(e.structure.designations.length, `designation`), ra(e.structure.grades.length, `grade`), ra(e.structure.locations.length, `location`)].filter(e => !e.startsWith(`0 `)).join(` · `) || `None in your sheet`) + (() => {
            let t = e.structure.locations.filter(t => st((e.structure.location_details ? ? []).find(e => e.name === t))).length;
            return t ? ` (${t} need${t===1?`s`:``} an address)` : ``
        })(),
        week: `${Pt.find(t=>t.key===e.work_week.preset)?.name??aa(e.work_week.days_off)} · ${ra(e.holidays.length,`holiday`)}`,
        attendance: `Shift ${e.attendance.in_time}–${e.attendance.out_time} · ${ra(e.leave.types.length,`leave type`)}`
    }
}

function sa({
    id: e,
    title: t,
    summary: n,
    open: r,
    onToggle: i,
    children: a
}) {
    return (0, X.jsxs)(`div`, {
        className: `onb-card`,
        style: {
            marginBottom: 12
        },
        "data-part": e,
        children: [(0, X.jsxs)(`button`, {
            type: `button`,
            onClick: i,
            "aria-expanded": r,
            style: {
                all: `unset`,
                cursor: `pointer`,
                display: `flex`,
                width: `100%`,
                alignItems: `center`,
                gap: 10
            },
            children: [(0, X.jsx)(`span`, {
                className: `onb-card-title`,
                style: {
                    margin: 0
                },
                children: t
            }), (0, X.jsx)(`span`, {
                className: `onb-card-sub`,
                style: {
                    marginLeft: `auto`
                },
                children: n.startsWith(`None`) ? n : `✓ ${n}`
            }), (0, X.jsx)(`span`, {
                "aria-hidden": !0,
                children: r ? `▾` : `▸`
            })]
        }), r && (0, X.jsx)(`div`, {
            style: {
                marginTop: 12
            },
            children: a
        })]
    })
}

function ca({
    placeholder: e,
    onAdd: t
}) {
    let [n, r] = (0, Y.useState)(``), i = () => {
        t(n) && r(``)
    };
    return (0, X.jsxs)(`div`, {
        style: {
            display: `flex`,
            gap: 6,
            marginTop: 8
        },
        children: [(0, X.jsx)(`input`, {
            className: `form-input`,
            placeholder: e,
            value: n,
            onChange: e => r(e.target.value),
            onKeyDown: e => {
                e.key === `Enter` && i()
            }
        }), (0, X.jsx)(`button`, {
            type: `button`,
            className: `btn bs bxs`,
            onClick: i,
            children: `＋ Add`
        })]
    })
}

function la({
    kind: e,
    name: t,
    parent: n,
    indent: r
}) {
    let {
        renameItem: i,
        removeItem: a
    } = G.getState();
    return (0, X.jsxs)(`div`, {
        "data-field-id": J.item(e, t, n),
        style: {
            display: `flex`,
            gap: 6,
            alignItems: `center`,
            padding: `3px 0`,
            paddingLeft: r ? 22 : 0
        },
        children: [r && (0, X.jsx)(`span`, {
            "aria-hidden": !0,
            children: `↳`
        }), (0, X.jsx)(`input`, {
            className: `form-input`,
            "aria-label": `${e} ${t}`,
            defaultValue: t,
            onBlur: r => {
                let a = r.target.value.trim();
                a && a !== t && (i(e, t, a, n) ? ea(`rename`, $i[e] ? ? e, t, a) : r.target.value = t)
            }
        }), (0, X.jsx)(`button`, {
            type: `button`,
            className: `onb-kmini`,
            "aria-label": `Remove ${t}`,
            onClick: () => {
                a(e, t, n), ea(`remove`, $i[e] ? ? e, t)
            },
            children: `✕`
        })]
    })
}

function ua({
    title: e,
    kind: t,
    items: n
}) {
    let r = G(e => e.addItem);
    return (0, X.jsxs)(`div`, {
        className: `onb-card`,
        "data-kai-key": `company:${e.toLowerCase()}`,
        children: [(0, X.jsx)(`div`, {
            className: `onb-card-title`,
            children: e
        }), n.length === 0 && (0, X.jsx)(`div`, {
            style: {
                fontSize: 12,
                color: `var(--ink-muted)`
            },
            children: `None in your sheet`
        }), n.map(e => (0, X.jsx)(la, {
            kind: t,
            name: e
        }, e)), (0, X.jsx)(ca, {
            placeholder: `Add ${e.toLowerCase().replace(/s$/,``)}`,
            onAdd: e => ta(r(t, e), t, e)
        })]
    })
}

function da({
    d: e
}) {
    let t = G(e => e.addItem),
        n = G(e => e.setLocationAddress),
        [r, i] = (0, Y.useState)({}),
        a = e.structure.location_details ? ? [];
    return (0, X.jsxs)(`div`, {
        className: `onb-card`,
        "data-kai-key": `company:locations`,
        children: [(0, X.jsx)(`div`, {
            className: `onb-card-title`,
            children: `Locations`
        }), e.structure.locations.length === 0 && (0, X.jsx)(`div`, {
            style: {
                fontSize: 12,
                color: `var(--ink-muted)`
            },
            children: `None in your sheet`
        }), e.structure.locations.map(e => {
            let t = a.find(t => t.name.trim().toLowerCase() === e.trim().toLowerCase()) ? ? vt(e),
                o = st(t),
                s = r[e] ? ? !1,
                c = {
                    title: e,
                    address_line_1: t.address_line_1,
                    address_line_2: t.address_line_2,
                    city: t.city,
                    state: t.state,
                    country: t.country,
                    pin: t.pin
                };
            return (0, X.jsxs)(`div`, {
                "data-field-id": `location:${e}`,
                style: {
                    padding: `4px 0`,
                    borderTop: `1px solid var(--edge-hair)`
                },
                children: [(0, X.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 8
                    },
                    children: [(0, X.jsx)(`div`, {
                        style: {
                            flex: 1,
                            minWidth: 0
                        },
                        children: (0, X.jsx)(la, {
                            kind: `location`,
                            name: e
                        })
                    }), (0, X.jsx)(`button`, {
                        type: `button`,
                        className: `chip ${o?`cl`:`cv`}`,
                        style: {
                            cursor: `pointer`,
                            border: 0
                        },
                        "aria-expanded": s,
                        title: o ? `Needs ${o}` : `Address added`,
                        onClick: () => i(t => ({ ...t,
                            [e]: !s
                        })),
                        children: o ? `Needs address` : `✓ Address`
                    })]
                }), s && (0, X.jsxs)(`div`, {
                    style: {
                        padding: `8px 0 4px`
                    },
                    children: [(0, X.jsx)(w, {
                        form: c,
                        set: t => r => {
                            t !== `title` && n(e, {
                                [t]: r.target.value
                            })
                        },
                        showTitle: !1,
                        allowNoState: !0
                    }), o && (0, X.jsxs)(`div`, {
                        role: `status`,
                        style: {
                            fontSize: 12,
                            color: `var(--ink-muted)`
                        },
                        children: [`Needs `, o, ` to be created.`]
                    })]
                })]
            }, e)
        }), (0, X.jsx)(ca, {
            placeholder: `Add location`,
            onAdd: e => ta(t(`location`, e), `location`, e)
        })]
    })
}

function fa({
    d: e
}) {
    let t = G(e => e.addItem);
    return (0, X.jsxs)(`div`, {
        className: `onb-grid2`,
        children: [(0, X.jsxs)(`div`, {
            className: `onb-card`,
            "data-kai-key": `company:departments`,
            children: [(0, X.jsx)(`div`, {
                className: `onb-card-title`,
                children: `Departments`
            }), e.structure.departments.length === 0 && (0, X.jsx)(`div`, {
                style: {
                    fontSize: 12,
                    color: `var(--ink-muted)`
                },
                children: `None in your sheet`
            }), e.structure.departments.map(e => (0, X.jsxs)(`div`, {
                style: {
                    padding: `6px 0`,
                    borderTop: `1px solid var(--edge-hair)`
                },
                children: [(0, X.jsx)(la, {
                    kind: `department`,
                    name: e.name
                }), e.sub_departments.map(t => (0, X.jsx)(la, {
                    kind: `subDepartment`,
                    name: t,
                    parent: e.name,
                    indent: !0
                }, t)), (0, X.jsx)(ca, {
                    placeholder: `＋ Sub-department`,
                    onAdd: n => ta(t(`subDepartment`, n, e.name), `subDepartment`, n)
                })]
            }, e.name)), (0, X.jsx)(ca, {
                placeholder: `Add department`,
                onAdd: e => ta(t(`department`, e), `department`, e)
            })]
        }), (0, X.jsx)(ua, {
            title: `Designations`,
            kind: `designation`,
            items: e.structure.designations
        }), (0, X.jsx)(ua, {
            title: `Grades`,
            kind: `grade`,
            items: e.structure.grades
        }), (0, X.jsx)(da, {
            d: e
        })]
    })
}

function pa({
    d: e
}) {
    let {
        setWorkWeek: t,
        addHoliday: n,
        removeHoliday: r
    } = G.getState(), [i, a] = (0, Y.useState)(!1), o = e.work_week.grid ? ? ot(e.work_week.days_off);
    return (0, X.jsxs)(X.Fragment, {
        children: [(0, X.jsxs)(`div`, {
            "data-field-id": J.daysOff,
            children: [(0, X.jsx)(`div`, {
                className: `ww-preset-grid`,
                style: {
                    marginBottom: 10
                },
                children: Pt.map(n => (0, X.jsxs)(`button`, {
                    type: `button`,
                    className: `ww-preset`,
                    "aria-pressed": e.work_week.preset === n.key,
                    style: e.work_week.preset === n.key ? {
                        borderColor: `var(--accent)`
                    } : void 0,
                    onClick: () => t(Nt(n.rows), n.key),
                    children: [(0, X.jsx)(`div`, {
                        className: `ww-preset-t`,
                        children: n.name
                    }), (0, X.jsx)(`div`, {
                        className: `ww-preset-d`,
                        children: n.desc
                    }), (0, X.jsx)(Ft, {
                        row: n.rows[0]
                    })]
                }, n.key))
            }), (0, X.jsx)(Lt, {
                grid: o,
                editable: !0,
                onCycle: (e, n) => {
                    let r = o.map(e => [...e]);
                    r[e][n] = It[r[e][n]] ? ? `2`, t(r, null)
                }
            }), (0, X.jsxs)(`div`, {
                className: `ww-legend`,
                children: [(0, X.jsxs)(`span`, {
                    children: [(0, X.jsx)(`i`, {
                        style: {
                            background: `#22c55e`
                        }
                    }), `Working`]
                }), (0, X.jsxs)(`span`, {
                    children: [(0, X.jsx)(`i`, {
                        style: {
                            background: `#eab308`
                        }
                    }), `Half day`]
                }), (0, X.jsxs)(`span`, {
                    children: [(0, X.jsx)(`i`, {
                        style: {
                            background: `#ef4444`
                        }
                    }), `Off`]
                })]
            })]
        }), (0, X.jsxs)(`div`, {
            style: {
                marginTop: 14
            },
            children: [(0, X.jsx)(`div`, {
                className: `onb-card-title`,
                children: `Holidays`
            }), e.holidays.length === 0 && (0, X.jsx)(`div`, {
                style: {
                    fontSize: 12,
                    color: `var(--ink-muted)`
                },
                children: `No holidays.`
            }), e.holidays.map(e => {
                let t = (e.cities ? ? []).length,
                    n = (e.cities ? ? []).filter(e => e.is_optional).length;
                return (0, X.jsxs)(`div`, {
                    "data-field-id": J.holiday(e.name),
                    style: {
                        display: `flex`,
                        gap: 8,
                        alignItems: `center`,
                        padding: `3px 0`
                    },
                    children: [(0, X.jsx)(`span`, {
                        style: {
                            width: 96,
                            color: `var(--ink-muted)`,
                            fontSize: 12
                        },
                        children: e.date
                    }), (0, X.jsx)(`span`, {
                        style: {
                            flex: 1
                        },
                        children: e.name
                    }), (0, X.jsx)(`span`, {
                        style: {
                            fontSize: 11.5,
                            color: `var(--ink-muted)`
                        },
                        children: t ? `${t} location${t===1?``:`s`}${n?` · ${n} optional`:``}` : `No location`
                    }), (0, X.jsx)(`button`, {
                        type: `button`,
                        className: `onb-kmini`,
                        "aria-label": `Remove ${e.name}`,
                        onClick: () => {
                            r(e.name, e.date), ea(`remove`, `holidays`, e.name)
                        },
                        children: `✕`
                    })]
                }, `${e.name}|${e.date}`)
            }), (0, X.jsx)(`button`, {
                type: `button`,
                className: `btn bs bxs`,
                style: {
                    marginTop: 8
                },
                onClick: () => a(!0),
                children: `＋ Add holiday`
            }), (0, X.jsx)(m, {
                open: i,
                onOpenChange: e => {
                    e || a(!1)
                },
                icon: `📅`,
                title: `Add Holiday`,
                subtitle: `Declare a holiday and pick the locations it applies to.`,
                size: `wide`,
                children: i && (0, X.jsx)(kt, {
                    locations: e.structure.locations,
                    onCancel: () => a(!1),
                    onSave: e => {
                        n(e.title, e.start_date, e.cities) && (ea(`add`, `holidays`, e.title), a(!1))
                    }
                })
            })]
        })]
    })
}

function ma({
    d: e
}) {
    let {
        setAttendance: t,
        setLeave: n,
        addLeaveType: r,
        updateLeaveType: i,
        removeLeaveType: a
    } = G.getState(), o = e.attendance, [s, c] = (0, Y.useState)({
        name: ``,
        annual: 12,
        credit_cycle: `monthly`
    }), l = e => e === `` ? 0 : Number(e), u = e => {
        let t = e ? ? 0;
        return `${String(Math.floor(t/60)).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)} hrs`
    }, d = (e, n, r, i = !1) => (0, X.jsxs)(`div`, {
        className: `form-group`,
        "data-field-id": J.attendance(e),
        children: [(0, X.jsx)(`label`, {
            className: `form-label`,
            children: n
        }), (0, X.jsx)(`input`, {
            className: `form-input`,
            type: `number`,
            min: 0,
            ...r ? {
                max: r
            } : {},
            value: o[e] ? ? 0,
            onChange: n => t({
                [e]: Math.min(r ? ? 1 / 0, Math.max(0, l(n.target.value)))
            })
        }), i && (0, X.jsx)(`span`, {
            style: {
                fontSize: 11,
                color: `var(--ink-muted)`
            },
            children: u(o[e])
        })]
    });
    return (0, X.jsxs)(X.Fragment, {
        children: [(0, X.jsxs)(`div`, {
            style: {
                display: `grid`,
                gridTemplateColumns: `repeat(auto-fit, minmax(150px, 1fr))`,
                gap: 12
            },
            children: [(0, X.jsxs)(`div`, {
                className: `form-group`,
                "data-field-id": J.attendance(`in_time`),
                children: [(0, X.jsx)(`label`, {
                    className: `form-label`,
                    children: `In time`
                }), (0, X.jsx)(`input`, {
                    className: `form-input`,
                    type: `time`,
                    value: o.in_time,
                    onChange: e => t({
                        in_time: e.target.value
                    })
                })]
            }), (0, X.jsxs)(`div`, {
                className: `form-group`,
                "data-field-id": J.attendance(`out_time`),
                children: [(0, X.jsx)(`label`, {
                    className: `form-label`,
                    children: `Out time`
                }), (0, X.jsx)(`input`, {
                    className: `form-input`,
                    type: `time`,
                    value: o.out_time,
                    onChange: e => t({
                        out_time: e.target.value
                    })
                })]
            }), d(`grace_in_minutes`, `In grace (mins)`), d(`grace_out_minutes`, `Out grace (mins)`), d(`break_minutes`, `Break duration (mins)`, 240), d(`full_day_minutes`, `Full Day (mins)`, void 0, !0), d(`half_day_minutes`, `Half Day (mins)`, void 0, !0)]
        }), (0, X.jsxs)(`div`, {
            style: {
                marginTop: 14
            },
            children: [(0, X.jsx)(`div`, {
                className: `onb-card-title`,
                children: `Leave`
            }), (0, X.jsxs)(`div`, {
                "data-field-id": J.leaveYear,
                style: {
                    display: `flex`,
                    gap: 8,
                    alignItems: `center`,
                    marginBottom: 8
                },
                children: [(0, X.jsx)(`label`, {
                    className: `form-label`,
                    style: {
                        margin: 0
                    },
                    children: `Year start`
                }), (0, X.jsx)(`select`, {
                    className: `form-input f-select`,
                    style: {
                        width: `auto`
                    },
                    "aria-label": `Leave year start`,
                    value: e.leave.year === `calendar` ? `january` : `april`,
                    onChange: e => n({
                        year: e.target.value === `january` ? `calendar` : `financial`
                    }),
                    children: C.map(([e, t]) => (0, X.jsx)(`option`, {
                        value: e,
                        children: t
                    }, e))
                })]
            }), e.leave.types.map(e => (0, X.jsxs)(`div`, {
                "data-field-id": J.leaveType(e.name),
                style: {
                    display: `flex`,
                    gap: 6,
                    alignItems: `center`,
                    padding: `3px 0`,
                    flexWrap: `wrap`
                },
                children: [(0, X.jsx)(`input`, {
                    className: `form-input`,
                    style: {
                        width: 150
                    },
                    "aria-label": `Leave name ${e.name}`,
                    defaultValue: e.name,
                    onBlur: t => {
                        let n = t.target.value.trim();
                        n && n !== e.name && !i(e.name, {
                            name: n
                        }) && (t.target.value = e.name)
                    }
                }), (0, X.jsxs)(`select`, {
                    className: `form-input f-select`,
                    style: {
                        width: 150
                    },
                    "aria-label": `Leave type ${e.name}`,
                    value: e.leave_type ? ? ``,
                    onChange: t => i(e.name, {
                        leave_type: t.target.value
                    }),
                    children: [!te.some(([t]) => t === e.leave_type) && e.leave_type && (0, X.jsxs)(`option`, {
                        value: e.leave_type,
                        children: [`Custom · `, e.leave_type.replace(/^leave_type_/, ``).replace(/_/g, ` `)]
                    }), te.map(([e, t]) => (0, X.jsx)(`option`, {
                        value: e,
                        children: t
                    }, e))]
                }), (0, X.jsx)(`input`, {
                    className: `form-input`,
                    style: {
                        width: 52
                    },
                    maxLength: 2,
                    "aria-label": `Short name ${e.name}`,
                    value: e.short_name ? ? ``,
                    onChange: t => i(e.name, {
                        short_name: t.target.value
                    })
                }), (0, X.jsx)(`input`, {
                    className: `form-input`,
                    type: `number`,
                    min: 0,
                    style: {
                        width: 70
                    },
                    "aria-label": `Allowed in a year ${e.name}`,
                    value: e.annual,
                    onChange: t => i(e.name, {
                        annual: l(t.target.value)
                    })
                }), (0, X.jsxs)(`label`, {
                    style: {
                        fontSize: 12,
                        display: `inline-flex`,
                        gap: 4,
                        alignItems: `center`
                    },
                    children: [(0, X.jsx)(`input`, {
                        type: `checkbox`,
                        checked: !!e.accrual,
                        onChange: t => i(e.name, {
                            accrual: t.target.checked
                        })
                    }), ` Accrual`]
                }), e.accrual && (0, X.jsxs)(X.Fragment, {
                    children: [(0, X.jsx)(`select`, {
                        className: `form-input f-select`,
                        style: {
                            width: 120
                        },
                        "aria-label": `Accrual frequency ${e.name}`,
                        value: e.accrual_frequency,
                        onChange: t => i(e.name, {
                            accrual_frequency: t.target.value
                        }),
                        children: b.filter(e => e !== `Yearly`).map(e => (0, X.jsx)(`option`, {
                            value: e,
                            children: e
                        }, e))
                    }), (0, X.jsx)(`select`, {
                        className: `form-input f-select`,
                        style: {
                            width: 90
                        },
                        "aria-label": `Accrual period ${e.name}`,
                        value: e.accrual_period,
                        onChange: t => i(e.name, {
                            accrual_period: t.target.value
                        }),
                        children: ne.map(e => (0, X.jsx)(`option`, {
                            value: e,
                            children: e
                        }, e))
                    })]
                }), (0, X.jsx)(`button`, {
                    type: `button`,
                    className: `onb-kmini`,
                    "aria-label": `Remove ${e.name}`,
                    onClick: () => {
                        a(e.name), ea(`remove`, `leave types`, e.name)
                    },
                    children: `✕`
                })]
            }, e.name)), (0, X.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 6,
                    marginTop: 8,
                    flexWrap: `wrap`
                },
                children: [(0, X.jsx)(`input`, {
                    className: `form-input`,
                    placeholder: `Leave name`,
                    value: s.name,
                    onChange: e => c({ ...s,
                        name: e.target.value
                    })
                }), (0, X.jsx)(`input`, {
                    className: `form-input`,
                    type: `number`,
                    min: 0,
                    style: {
                        width: 80
                    },
                    "aria-label": `Allowed in a year`,
                    value: s.annual,
                    onChange: e => c({ ...s,
                        annual: l(e.target.value)
                    })
                }), (0, X.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bxs`,
                    onClick: () => {
                        r(s) && (ea(`add`, `leave types`, s.name.trim()), c({ ...s,
                            name: ``
                        }))
                    },
                    children: `＋ Add leave type`
                })]
            })]
        })]
    })
}

function ha({
    card: e,
    runId: t,
    step: n,
    onBack: r,
    onDiscard: i,
    onConfirmed: a
}) {
    let s = G(e => e.draft),
        [c, l] = (0, Y.useState)({}),
        [u, d] = (0, Y.useState)(!1),
        [f, p] = (0, Y.useState)(null),
        [h, g] = (0, Y.useState)(!1),
        _ = !!e.applying,
        v = (0, Y.useRef)(!1);
    (0, Y.useEffect)(() => {
        _ ? v.current = !0 : v.current && (v.current = !1, g(!1))
    }, [_]);
    let y = G(e => e.edits),
        b = Ct(e => e.note);
    Ct(e => e.tick);
    let x = e.draft_version ? ? null;
    (0, Y.useEffect)(() => {
        it(t, e, x)
    }, [t, x]), (0, Y.useEffect)(() => {
        if (!y || !gt(t).seeded) return;
        q(t);
        let e = setTimeout(() => void St(t).catch(() => void 0), 600);
        return () => clearTimeout(e)
    }, [y, s, t]);
    let S = (0, Y.useRef)(async () => void 0);
    (0, Y.useEffect)(() => Pe(`company`, `confirm`, async () => {
        let e = await S.current() === !0;
        return e && R(`company_confirm`, `Company setup confirmed from chat ✓`, t), e ? {
            ok: e,
            message: `Company setup confirmed — Kai is creating your departments, work week and leave rules now.`
        } : {
            ok: e,
            message: `I couldn't confirm the company setup — the left says what is missing.`
        }
    }), [t]), (0, Y.useEffect)(() => ze(`company`, {
        company: tn(pt, () => (S.current(), {
            ok: !0,
            message: `Confirming the company setup…`
        }))
    }, t), [t]);
    let [ee, C] = (0, Y.useState)(!1), [te, ne] = (0, Y.useState)(!1);
    if (!s) return null;
    let w = oa(s),
        re = e => l(t => ({ ...t,
            [e]: !(t[e] ? ? e === `structure`)
        })),
        ie = async () => {
            if (u) return !1;
            let e = Ie(`company`);
            if (!e) return !1;
            d(!0), p(null);
            try {
                await St(t).catch(() => void 0);
                let e = await o(P, {
                    method: `POST`,
                    body: JSON.stringify({
                        run_id: t,
                        action: `company_confirm`,
                        company: (() => {
                            let e = G.getState().draft;
                            return e ? mt(e) : null
                        })()
                    })
                });
                return e && e.ok === !1 ? (p(typeof e.message == `string` && e.message ? e.message : `Couldn't save your company details. This step may have moved on, so please try again.`), !1) : (g(!0), ht(t), setTimeout(() => g(!1), 5 * 6e4), Ee(P), a ? .(), !0)
            } catch (e) {
                return p(e instanceof Error ? e.message : `Couldn't save your company details. Please try again.`), !1
            } finally {
                e(), d(!1)
            }
        };
    S.current = ie;
    let ae = !!e.applying || h,
        oe = u || ae,
        T = async () => {
            ne(!0), p(null);
            try {
                await lt(t), C(!1), i ? .()
            } catch (e) {
                p(e instanceof Error ? e.message : `Couldn't reset. Please try again.`), C(!1)
            } finally {
                ne(!1)
            }
        };
    return (0, X.jsxs)(`div`, {
        className: `screen active`,
        id: `kai-company-step`,
        children: [(0, X.jsx)(`style`, {
            children: na
        }), !ae && (0, X.jsx)(`div`, {
            style: {
                display: `flex`,
                justifyContent: `flex-end`,
                marginBottom: 6
            },
            children: (0, X.jsx)(on, {
                section: `company`
            })
        }), (0, X.jsxs)(`div`, {
            "aria-disabled": oe,
            style: oe ? {
                pointerEvents: `none`,
                opacity: .6
            } : void 0,
            children: [(0, X.jsx)(sa, {
                id: `structure`,
                title: `1 · Departments & locations`,
                summary: w.structure,
                open: c.structure ? ? !0,
                onToggle: () => re(`structure`),
                children: (0, X.jsx)(fa, {
                    d: s
                })
            }), (0, X.jsx)(sa, {
                id: `week`,
                title: `2 · Work week & holidays`,
                summary: w.week,
                open: !!c.week,
                onToggle: () => re(`week`),
                children: (0, X.jsx)(pa, {
                    d: s
                })
            }), (0, X.jsx)(sa, {
                id: `attendance`,
                title: `3 · Attendance & leave`,
                summary: w.attendance,
                open: !!c.attendance,
                onToggle: () => re(`attendance`),
                children: (0, X.jsx)(ma, {
                    d: s
                })
            })]
        }), b && (0, X.jsx)(`div`, {
            role: `status`,
            className: `onb-kai-sum`,
            style: {
                marginBottom: 8
            },
            children: b
        }), f && (0, X.jsx)(`div`, {
            role: `alert`,
            style: {
                color: `var(--danger, #c00)`,
                fontSize: 12,
                marginBottom: 8
            },
            children: f
        }), ae && (0, X.jsx)(`div`, {
            role: `status`,
            "aria-live": `polite`,
            className: `onb-kai-sum`,
            style: {
                marginBottom: 8
            },
            children: `Setting up your company. Kai is adding your departments, designations, work week and leave rules. This takes a moment.`
        }), (0, X.jsx)(m, {
            open: ee,
            onOpenChange: e => {
                !e && !te && C(!1)
            },
            icon: `↺`,
            title: `Reset to Kai's draft?`,
            subtitle: `Your changes on this step will be lost, and the details go back to what Kai read from your sheet.`,
            footer: (0, X.jsxs)(X.Fragment, {
                children: [(0, X.jsx)(`button`, {
                    className: `btn bs`,
                    type: `button`,
                    disabled: te,
                    onClick: () => C(!1),
                    children: `Cancel`
                }), (0, X.jsx)(`button`, {
                    className: `btn bp`,
                    type: `button`,
                    disabled: te,
                    onClick: () => void T(),
                    children: te ? `Resetting…` : `Reset`
                })]
            }),
            children: null
        }), (0, X.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                justifyContent: `space-between`,
                marginTop: 12
            },
            children: [(0, X.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: r,
                disabled: u || !r,
                children: `Back`
            }), (0, X.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8
                },
                children: [n && !ae && (0, X.jsx)(Ni, {
                    runId: t,
                    step: n
                }), (0, X.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    onClick: () => C(!0),
                    disabled: oe,
                    children: `Reset to Kai's draft`
                }), (0, X.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp bsm`,
                    disabled: oe,
                    onClick: () => void ie().then(e => {
                        e && R(`company_confirm`, `You confirmed the company setup (${oa(G.getState().draft??s).structure})`, t)
                    }),
                    children: u ? `Saving…` : ae ? `Setting up…` : `Confirm`
                })]
            })]
        })]
    })
}
var ga = !1;
typeof window < `u` && window.addEventListener(c, () => {
    ga = !0
});

function _a() {
    let [e, t] = (0, Y.useState)(ga);
    return (0, Y.useEffect)(() => {
        let e = () => t(!0);
        return window.addEventListener(c, e), () => window.removeEventListener(c, e)
    }, []), e ? (0, X.jsxs)(`div`, {
        role: `alertdialog`,
        "aria-live": `assertive`,
        "aria-label": `Session ended`,
        style: {
            position: `fixed`,
            left: `50%`,
            top: 16,
            transform: `translateX(-50%)`,
            zIndex: 1e4,
            display: `flex`,
            alignItems: `center`,
            gap: 12,
            padding: `12px 16px`,
            maxWidth: `calc(100vw - 32px)`,
            background: `var(--surface, #fff)`,
            border: `1px solid var(--danger, #d93025)`,
            borderRadius: 8,
            boxShadow: `0 6px 24px rgba(0,0,0,.18)`
        },
        children: [(0, X.jsx)(`span`, {
            children: `Your session has ended — sign in again to carry on.`
        }), (0, X.jsx)(`button`, {
            type: `button`,
            className: `btn bp bsm`,
            onClick: () => window.location.assign(`/login?next=${encodeURIComponent(window.location.pathname)}`),
            children: `Sign in`
        })]
    }) : null
}

function va(e) {
    if (!e) return null;
    let t = e.guide ? .steps.find(e => e.key === `payroll`);
    if (ya(e.cards ? .payroll_propose) && t ? .state !== `done` && t ? .state !== `skipped`) return `payroll`;
    if (e.stage !== `blocked`) return null;
    let n = e.guide;
    return n ? .steps.find(e => e.state === `blocked`) ? .key ? ? n ? .needs_attention.find(e => !!e.step) ? .step ? ? null
}

function ya(e) {
    if (!e) return !1;
    let t = e;
    return t.payroll_later === !0 || e.error === `payroll_later` ? !1 : t.waiting_for_salaries === !0 || e.status === `blocked` || e.status === `blocker` || typeof e.error == `string` && e.error.trim() !== ``
}

function ba({
    screen: e,
    runId: t
}) {
    return (0, Y.useEffect)(() => ze(e, {}, t), [e, t]), null
}
var xa = !1;

function Sa({
    wait: e,
    loading: t = !1
}) {
    return (0, X.jsxs)(`div`, {
        className: `screen active`,
        style: {
            padding: 4
        },
        "data-wait": e ? JSON.stringify(e) : void 0,
        children: [(0, X.jsxs)(`div`, {
            className: `onb-card`,
            style: {
                marginBottom: 14,
                display: `flex`,
                flexDirection: `column`,
                alignItems: `center`,
                gap: 10
            },
            children: [(0, X.jsx)(N, {
                h: 18,
                w: `42%`
            }), (0, X.jsx)(N, {
                h: 11,
                w: `30%`
            }), (0, X.jsx)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 10,
                    width: `72%`,
                    marginTop: 8
                },
                children: [0, 1, 2].map(e => (0, X.jsxs)(Y.Fragment, {
                    children: [e > 0 && (0, X.jsx)(N, {
                        h: 3,
                        r: 2,
                        style: {
                            flex: 1
                        }
                    }), (0, X.jsx)(N, {
                        h: 30,
                        w: 30,
                        r: 15
                    })]
                }, e))
            }), t && (0, X.jsxs)(`div`, {
                role: `status`,
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 8,
                    fontSize: 12.5,
                    color: `var(--ink-muted)`,
                    marginTop: 4
                },
                children: [(0, X.jsx)(`span`, {
                    "aria-hidden": !0,
                    style: {
                        width: 12,
                        height: 12,
                        borderRadius: `50%`,
                        border: `2px solid var(--accent)`,
                        borderTopColor: `transparent`,
                        animation: `onbSpin .8s linear infinite`
                    }
                }), `Loading your setup…`]
            })]
        }), (0, X.jsxs)(`div`, {
            className: `onb-card`,
            style: {
                display: `flex`,
                flexDirection: `column`,
                gap: 10
            },
            children: [(0, X.jsx)(N, {
                h: 14,
                w: `28%`
            }), [0, 1, 2, 3].map(e => (0, X.jsx)(N, {
                h: 34,
                r: 10
            }, e))]
        })]
    })
}

function Ca(e, t, n) {
    if (e.onboarding_import) {
        let e = t.indexOf(`employees`);
        return e >= 0 ? e : 0
    }
    if (n !== void 0) return Math.min(n, t.length - 1);
    let r = t.includes(e.resume_to) ? e.resume_to : void 0,
        i = e.steps.find(e => e.status !== `completed`) ? .key,
        a = e.steps.length > 0 && !i,
        o = r ? ? i ? ? e.current_step,
        s = e.steps.some(e => e.key === `employees` && e.status === `completed`);
    if (!a && o === `payroll` && s) {
        let e = t.indexOf(`employees`);
        if (e >= 0) return e
    }
    let c = t.indexOf(o);
    return a ? 0 : c >= 0 ? c : 0
}

function wa({
    embedded: e = !1,
    initialStep: t,
    hideFooter: n = !1,
    step: r,
    onStepChange: i
}) {
    let {
        data: a,
        isLoading: s
    } = oe(), c = se(), l = i !== void 0, [u, d] = (0, Y.useState)(null), [f, p] = (0, Y.useState)(!1), {
        run: m,
        observed: h,
        failing: g,
        enabled: _,
        deciding: v
    } = Ke(), y = _ && !h || !!v, b = y && !g;
    h && (xa = !0);
    let [C, te] = (0, Y.useState)(!1), ne = r ? 45e3 : 4e3;
    (0, Y.useEffect)(() => {
        if (!b) {
            te(!1);
            return
        }
        let e = setTimeout(() => {
            console.warn(`[onboarding wizard] Kai run read still unknown after ${ne/1e3} s — rendering the body`, {
                kaiOn: _,
                kaiObserved: h,
                kaiDeciding: v
            }), te(!0)
        }, ne);
        return () => clearTimeout(e)
    }, [b]);
    let w = b && !xa && !C,
        re = (0, Y.useRef)(!1),
        ie = (0, Y.useRef)(``),
        ae = bt(e => e.liveRunId),
        T = bt(e => e.setupE2E),
        E = (m && m.workflow === `onboarding_e2e` && !ke.has(m.state) ? m : null) ? ? (ae && T && T.stage !== `done` ? { ...m ? ? {},
            run_id : ae,
            workflow : `onboarding_e2e`,
            state: `running`,
            e2e: T
        } : null),
        ce = !E && !!m && m.workflow === `onboarding_e2e` && m.state === `completed`,
        [D, O] = (0, Y.useState)(!1);
    (0, Y.useEffect)(() => {
        let e = () => O(!0);
        try {
            sessionStorage.getItem(`kai:start-describe`) === `1` && O(!0)
        } catch {}
        return window.addEventListener(`kai:start-describe`, e), () => window.removeEventListener(`kai:start-describe`, e)
    }, []);
    let le = (0, Y.useRef)(() => {});
    (0, Y.useEffect)(() => {
        let e = e => le.current(e.detail ? ? {});
        return window.addEventListener(`kai:focus-step`, e), () => window.removeEventListener(`kai:focus-step`, e)
    }, []);
    let k = Oe(E ? .e2e),
        ue = L(e => e.retryPending),
        de = L(e => e.showFailed),
        fe = L(e => e.importAdded),
        pe = L(e => e.notAdded);
    (0, Y.useEffect)(() => Pe(`invites`, `confirm`, async () => {
        let {
            guide: e,
            runId: t
        } = A.current, n = e ? .steps.find(e => e.key === `invites`) ? .confirm;
        if (!t || !n || n.action && n.action !== `advance`) return {
            ok: !1,
            message: `The invites are not ready to send yet — the left shows where the setup is.`
        };
        let r = Ie(`invites`);
        if (!r) return {
            ok: !1,
            message: Et
        };
        try {
            let e = await o(`/ai/chat/workflow/`, {
                method: `POST`,
                body: JSON.stringify({
                    run_id: t,
                    action: `advance`,
                    ...n.gate ? {
                        checkpoint: n.gate
                    } : {},
                    ...n.parked_step ? {
                        parked_step: n.parked_step
                    } : {},
                    ...n.args_hash ? {
                        args_hash: n.args_hash
                    } : {}
                })
            });
            if (e && e.ok === !1) {
                let t = e.workflow ? .message;
                return {
                    ok: !1,
                    message: typeof t == `string` && t ? t : `I couldn't send the invites — the step may have moved on.`
                }
            }
            return Ee(P), R(`invites_sent`, `Invites sent from chat ✓`, t), {
                ok: !0,
                message: `Invites sent.`
            }
        } catch {
            return {
                ok: !1,
                message: `I couldn't send the invites — try again.`
            }
        } finally {
            r()
        }
    }), []);
    let A = (0, Y.useRef)({
        guide: k,
        runId: E ? .run_id ? ? null
    });
    A.current = {
        guide: k,
        runId: E ? .run_id ? ? null
    }, (0, Y.useEffect)(() => {
        let e = e => {
            let t = e.detail;
            if (e.defaultPrevented || !t || t.kind !== `skip`) return;
            let {
                guide: n,
                runId: r
            } = A.current, i = n ? .steps.find(e => e.key === t.step);
            if (!n || !r || !i) return;
            if (e.preventDefault(), !i.skippable) {
                t.done(!1, i.skip_reason_if_not || (i.key === `payroll` ? `Payroll can’t be skipped — it has to be set up once.` : `${i.label} can’t be skipped right now.`));
                return
            }
            let a = i.key === `payroll` ? {
                run_id: r,
                action: `payroll_later`
            } : {
                run_id: r,
                action: `skip_step`,
                step: i.key
            };
            o(P, {
                method: `POST`,
                body: JSON.stringify(a)
            }).then(e => {
                let a = e;
                if (a && a.ok === !1) {
                    t.done(!1, typeof a.message == `string` && a.message ? a.message : `I couldn't skip ${i.label} — try the Skip button on the left.`);
                    return
                }
                Ee(P);
                for (let e of [2e3, 5e3]) window.setTimeout(() => Ee(P), e);
                R(i.key === `company` ? `company_skip` : i.key === `invites` ? `invites_skipped` : `edit`, `${i.label} skipped from chat ✓`, r);
                let o = !!n ? .steps.some(e => e.key === `invites` && e.state !== `done` && e.state !== `skipped`);
                t.done(!0, i.key === `payroll` ? `Payroll is left for later.${o?` Next, the invites.`:` You can add salaries any time from Payroll.`}` : `Skipped ${i.label}. You can set it up later.`)
            }).catch(() => t.done(!1, `I couldn't skip ${i.label} — try the Skip button on the left.`))
        };
        return window.addEventListener(`kai:step-action`, e), () => window.removeEventListener(`kai:step-action`, e)
    }, []);
    let me = !!E && (k ? .flow === `payroll` || E.e2e ? .flow === `payroll`),
        he = (E ? .e2e ? .cards.cp1_confirm ? .created ? ? 0) > 0 || (E ? .e2e ? .cards.reveal_ids ? .count ? ? 0) > 0 || (E ? .e2e ? .cards.reveal_ids ? .cards.length ? ? 0) > 0,
        ge = !!E && K(E.e2e, E.run_id),
        _e = k && !me ? k.steps.filter(e => F.includes(e.key) || e.key === `invites`).map(e => e.key === `employees` && he && k.current !== `employees` && e.state !== `done` && e.state !== `skipped` ? { ...e,
            state: `done`
        } : e).map(e => e.key === `payroll` && ge && e.state !== `done` ? { ...e,
            state: `skipped`
        } : e) : [],
        j = !!E && _e.length > 0,
        ve = j ? _e.map(e => e.key) : x(a ? .steps),
        ye = e => {
            if (!j) return Ca(e, ve, t);
            let n = e.onboarding_import ? ve.indexOf(`employees`) : k ? .current ? ve.indexOf(k.current) : -1;
            return Math.max(0, n)
        },
        be = ee(ve, r),
        M = l ? a ? be >= 0 ? be : ye(a) : null : u;
    (0, Y.useEffect)(() => {
        p(!1)
    }, [M]), (0, Y.useEffect)(() => {
        !l && a && !w && u === null && d(ye(a))
    }, [l, a, u, t, w]);
    let xe = j ? va(E ? .e2e) : null,
        Se = j ? xe ? ? (ge && k ? .current === `payroll` && _e.some(e => e.key === `invites`) ? `invites` : k ? .current ? ? null) : null,
        Ce = j ? E ? .run_id ? ? null : null,
        we = (0, Y.useRef)(null);
    (0, Y.useEffect)(() => {
        if (!Se || !Ce) return;
        let e = `${Ce}:${Se}`;
        if (we.current === e) return;
        let t = we.current === null;
        we.current = e;
        let n = null;
        try {
            n = sessionStorage.getItem(`kai:guide-at:${Ce}`), sessionStorage.setItem(`kai:guide-at:${Ce}`, Se)
        } catch {}
        if (t && n === Se && (!l || be >= 0)) return;
        let a = ve.indexOf(Se);
        a < 0 || (l ? r !== Se && i(S(ve, a), {
            replace: !0
        }) : d(a))
    }, [Se, Ce]);
    let N = me ? E ? .run_id ? ? null : null,
        De = N ? `${N}:${E?.e2e?.stage??``}` : null,
        Ae = (0, Y.useRef)(null);
    if ((0, Y.useEffect)(() => {
            if (!De || !a || Ae.current === De) return;
            Ae.current = De;
            let e = ve.indexOf(`payroll`);
            e < 0 || (l ? r !== `payroll` && i(S(ve, e), {
                replace: !0
            }) : d(e))
        }, [De, a]), (0, Y.useEffect)(() => {
            l && a && !y && be < 0 && i(S(ve, ye(a)), {
                replace: !0
            })
        }, [l, a, be, t, y]), s || !a || M === null || w && !re.current) return (0, X.jsxs)(X.Fragment, {
        children: [(0, X.jsx)(_a, {}), (0, X.jsx)(Sa, {
            loading: w,
            wait: {
                isLoading: s,
                state: !!a,
                step: M,
                kaiOn: _,
                kaiObserved: h,
                kaiFailing: g
            }
        })]
    });
    let je = ve.length,
        Me = e => {
            let t = Math.max(0, Math.min(je, e));
            l ? i(S(ve, t)) : d(t)
        },
        Ne = () => {
            !_ || E || (m && m.workflow === `onboarding_e2e` && ke.has(m.state) && H.getState().dismiss(m.run_id), Te.getState().messages.length && Te.getState().startConversation())
        },
        Fe = e => {
            e !== M && Ne(), Me(e)
        };
    le.current = ({
        step: e,
        highlight: t
    }) => {
        let n = e ? ve.indexOf(e) : -1;
        n >= 0 && n !== M && Me(n), t && setTimeout(() => ft(t), 350)
    };
    let I = () => {
            window.location.href = `/dashboard`
        },
        Le = () => c.mutate(void 0, {
            onSettled: I
        }),
        Re = () => Me(M - 1),
        z = M < je ? ve[M] : null,
        ze = () => {
            if (z === `payroll`) {
                let e = new CustomEvent(`onb:payroll-leave`, {
                    cancelable: !0
                });
                if (window.dispatchEvent(e), e.defaultPrevented) return
            }
            Me(M + 1)
        },
        B = j ? _e.find(e => e.key === z) : void 0,
        Be = j ? B ? .state : void 0,
        Ve = j && !!B && z !== xe && (Be === `next` || Be === `pending`),
        He = de && z === `employees`,
        Ue = j && !!B && (Be === `done` || Be === `skipped`) && !He,
        We = !Ve && !Ue,
        V = k ? .steps.find(e => e.key === k.current) ? .label ? ? null,
        Ge = E ? void 0 : Le,
        qe = z === `company` && We ? E ? .e2e ? .cards.company : void 0,
        Je = j && z === `employees` && E ? .e2e ? .stage === `reveal_ids` ? E.e2e.cards.reveal_ids : void 0,
        Ye = E ? .e2e ? .cards.cp1_confirm,
        Xe = (Ye ? .failed ? ? 0) > 0 || Array.isArray(Ye ? .failed_rows) && Ye.failed_rows.length > 0,
        Ze = Je && !ue && !He && !Xe && !(E ? .e2e ? .acks ? ? []).includes(`reveal_seen`) ? Je : void 0,
        Qe = E ? .e2e ? .cards,
        $e = (Qe ? .cp1_confirm ? .created ? ? 0) || (Qe ? .reveal_ids ? .count ? ? 0) || (Qe ? .reveal_ids ? .cards.length ? ? 0),
        et = Gi(Qe, fe),
        tt = pe ? pe.length : Ye ? .failed ? ? 0,
        nt = Qe ? .payroll_propose ? .had_salaries ? ? null,
        U = j && z === `employees` && !Ze && !ue && !He && !Xe && !a.onboarding_import && $e > 0;
    re.current = !0; {
        let e = JSON.stringify({
            guided: j,
            stepKey: z,
            showBody: We,
            payrollFlow: me,
            run: E ? .run_id ? ? null,
            read: m ? {
                id: m.run_id,
                workflow: m.workflow,
                state: m.state,
                flow: m.e2e ? .flow ? ? null,
                guideFlow: m.e2e ? .guide ? .flow ? ? null,
                guideSteps: m.e2e ? .guide ? .steps.length ? ? 0
            } : null,
            kai: {
                on: _,
                observed: h,
                failing: g
            }
        });
        e !== ie.current && (console.info(`[onboarding wizard] body`, e), ie.current = e)
    }
    let rt = (0, X.jsxs)(X.Fragment, {
        children: [(0, X.jsx)(_a, {}), !j && !me && (0, X.jsx)(ji, {}), y && g && (0, X.jsx)(`div`, {
            className: `onb-kai-sum`,
            role: `status`,
            style: {
                margin: `0 0 10px`
            },
            children: `Can't reach Kai right now, trying again. Your changes here still save.`
        }), M < je && (j ? (0, X.jsx)(Li, {
            steps: _e,
            current: M,
            companyName: a.company.name,
            onSelect: Fe,
            progress: !0,
            action: E ? (0, X.jsx)(Ii, {
                runId: E.run_id
            }) : void 0
        }) : (0, X.jsx)(qt, {
            steps: a.steps,
            current: M,
            companyName: a.company.name,
            onSelect: Fe,
            untick: me ? [`employees`, `payroll`] : void 0
        })), (0, X.jsxs)(`div`, {
            className: `screen active`,
            children: [j && E && B && (Ve || Ue) && (0, X.jsx)(ba, {
                screen: `step_done`,
                runId: E.run_id
            }), j && E && B && We && z === `invites` && (0, X.jsx)(ba, {
                screen: `invites`,
                runId: E.run_id
            }), j && B && Ve && (0, X.jsx)(Ui, {
                step: B,
                currentLabel: V
            }), j && B && Ue && !Ze && !U && (0, X.jsx)(Wi, {
                step: B,
                next: _e[M + 1],
                onNext: _e[M + 1] ? ze : void 0
            }), j && B && We && !qe && !(z === `employees` && ue) && (z === `invites` ? (0, X.jsx)(Ta, {
                waves: E ? .e2e ? .cards.waves
            }) : z !== `employees` && z !== `payroll` ? (0, X.jsx)(Bi, {
                step: B,
                attention: k ? .needs_attention ? ? []
            }) : null), j && E && qe && B && (0, X.jsx)(ha, {
                card: qe,
                runId: E.run_id,
                step: B,
                onBack: M > 0 ? Re : void 0
            }), Ze && E && (0, X.jsx)(Xi, {
                runId: E.run_id,
                names: Ze.cards.map(e => e.name ? ? ``),
                count: et,
                notAdded: tt,
                hadSalaries: nt,
                nextLabel: _e[M + 1] ? .label ? ? null,
                awaitingGo: !!E.e2e ? .cards.reveal_ids ? .awaiting_go
            }), U && E && (0, X.jsx)(Xi, {
                runId: E.run_id,
                names: (Qe ? .reveal_ids ? .cards ? ? []).map(e => e.name ? ? ``),
                count: Math.max($e, et),
                notAdded: tt,
                hadSalaries: nt,
                nextLabel: _e[M + 1] ? .label ? ? null,
                onNext: _e[M + 1] ? ze : void 0,
                awaitingGo: !!E.e2e ? .cards.reveal_ids ? .awaiting_go
            }), We && !Ze && !U && z === `employees` && !(ce && !D && !He) && (0, X.jsx)($n, {
                onSkip: Ge,
                onContinue: ze,
                onOwnFooter: p,
                stepNo: M + 1,
                stepCount: j ? 0 : je
            }), ce && !D && !He && z === `employees` && (0, X.jsx)(Qi, {
                cards: m ? .e2e ? .cards,
                companyName: m ? .e2e ? .cards.reveal_ids ? .company_name || a.company.name,
                invitesInRun: !!m ? .e2e ? .guide ? .steps.some(e => e.key === `invites`),
                companyDone: m ? .e2e ? .guide ? .steps.find(e => e.key === `company`) ? .state === `done` || m ? .e2e ? .cards.company ? .status === `done`,
                onAddMore: () => {
                    Ne(), O(!0)
                },
                onDashboard: I
            }), We && z === `attendance` && (0, X.jsx)(er, {
                onSkip: Le,
                stepNo: M + 1,
                stepCount: j ? 0 : je
            }), We && z === `payroll` && (0, X.jsx)(ki, {
                onSkip: Ge,
                onOwnFooter: p,
                stepNo: M + 1,
                stepCount: j ? 0 : je
            }), M === je && (E && E.e2e ? .stage !== `done` ? (0, X.jsxs)(`div`, {
                className: `onb-card`,
                role: `status`,
                style: {
                    textAlign: `center`
                },
                children: [(0, X.jsx)(`div`, {
                    style: {
                        fontWeight: 700,
                        marginBottom: 6
                    },
                    children: `Your Kai setup is still in progress`
                }), (0, X.jsx)(`div`, {
                    className: `onb-card-sub`,
                    children: `Finish it with Kai on the right. It sends the invites once your team is ready.`
                })]
            }) : (0, X.jsx)(Ai, {}))]
        }), j && E && B && !qe && !Ze && !U && !f && !n && (0, X.jsx)(Hi, {
            runId: E.run_id,
            step: B,
            canBack: M > 0,
            onBack: Re,
            onNext: ze
        }), !j && !ce && M < je && !f && !n && (0, X.jsx)(`div`, {
            className: `onb-wiz-foot`,
            style: {
                display: `flex`,
                justifyContent: `flex-end`
            },
            children: (0, X.jsxs)(`span`, {
                style: {
                    display: `flex`,
                    gap: 10,
                    alignItems: `center`
                },
                children: [(0, X.jsx)(`button`, {
                    className: `btn bs bsm`,
                    onClick: Re,
                    disabled: M === 0,
                    children: `← Back`
                }), !(me && M === je - 1) && (0, X.jsx)(`button`, {
                    className: `btn bp bsm`,
                    onClick: ze,
                    children: M === je - 1 ? `Finish →` : `Save & Continue →`
                })]
            })
        })]
    });
    return e ? rt : (0, X.jsxs)(`div`, {
        className: `role-panel active`,
        children: [(0, X.jsx)(`div`, {
            className: `onb-hdr`,
            style: {
                marginBottom: 16
            },
            children: (0, X.jsx)(`div`, {
                className: `onb-hdr-top`,
                children: (0, X.jsxs)(`div`, {
                    className: `onb-title`,
                    children: [(0, X.jsx)(`h2`, {
                        children: `Onboarding`
                    }), (0, X.jsx)(`span`, {
                        className: `onb-pill`,
                        children: `Setup OS`
                    }), (0, X.jsx)(`div`, {
                        style: {
                            marginLeft: 8
                        },
                        children: (0, X.jsx)(`p`, {
                            children: `From signup to your first payslip — in minutes, not weeks.`
                        })
                    })]
                })
            })
        }), (0, X.jsx)(Jt, {
            company: a.company
        }), rt]
    })
}

function Ta({
    waves: e
}) {
    let [t, n] = (0, Y.useState)(``), r = (e ? .people ? .length ? e.people : (e ? .names ? ? []).map(e => ({
        name: e,
        email: ``
    }))).filter(e => e && e.name), i = typeof e ? .total == `number` ? e.total : r.length, a = r.filter(e => !t || `${e.name} ${e.email??``}`.toLowerCase().includes(t.toLowerCase())), o = r.filter(e => !e.email).length;
    return (0, X.jsxs)(`div`, {
        className: `onb-card`,
        style: {
            padding: 18
        },
        children: [(0, X.jsx)(`div`, {
            style: {
                fontWeight: 700,
                fontSize: 15,
                marginBottom: 4
            },
            children: `Invite your team to Kredily`
        }), (0, X.jsxs)(`div`, {
            className: `onb-card-sub`,
            style: {
                marginBottom: 12
            },
            children: [i, ` `, i === 1 ? `person gets` : `people get`, ` a login email`, o ? ` · ${o} ${o===1?`has`:`have`} no email, so they sign in with their phone` : ``, `.`]
        }), r.length > 8 && (0, X.jsx)(`input`, {
            className: `onb-cell`,
            placeholder: `Search name or email…`,
            value: t,
            onChange: e => n(e.target.value),
            style: {
                width: `100%`,
                marginBottom: 8
            }
        }), (0, X.jsxs)(`div`, {
            style: {
                maxHeight: 280,
                overflowY: `auto`,
                border: `1px solid rgba(17,24,39,.06)`,
                borderRadius: 10
            },
            children: [a.slice(0, 200).map((e, t) => (0, X.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 10,
                    padding: `8px 12px`,
                    borderTop: t ? `1px solid rgba(17,24,39,.05)` : void 0,
                    fontSize: 13
                },
                children: [(0, X.jsx)(`span`, {
                    style: {
                        fontWeight: 500
                    },
                    children: e.name
                }), (0, X.jsx)(`span`, {
                    style: {
                        marginLeft: `auto`,
                        color: `var(--ink-muted)`,
                        fontSize: 12.5
                    },
                    children: e.email || `phone sign-in`
                })]
            }, `${e.name}-${t}`)), !a.length && (0, X.jsx)(`div`, {
                style: {
                    padding: 12,
                    color: `var(--ink-muted)`,
                    fontSize: 12.5
                },
                children: `No one matches.`
            })]
        }), (0, X.jsxs)(`div`, {
            style: {
                marginTop: 12,
                padding: `10px 12px`,
                borderRadius: 10,
                border: `1px dashed #DDD6FE`,
                background: `#FAFAFF`,
                fontSize: 12.5,
                color: `#4B5563`
            },
            children: [(0, X.jsx)(`b`, {
                children: `The email:`
            }), ` “You’re invited to your company on Kredily. Sign in to see your payslips, apply for leave and mark attendance.”`]
        })]
    })
}
var Ea = {
        onboarding: `🚀`,
        attendance_rule: `⏰`,
        leave_rule: `🌿`,
        salary_structure: `💰`,
        letter_generation: `📄`,
        payroll_1: `🏆`,
        payroll_2: `🏆`,
        payroll_3: `🏆`
    },
    Da = {
        onboarding: `Onboarding`,
        attendance_rule: `Attendance rule`,
        leave_rule: `Leave rule`,
        salary_structure: `Salary structure`,
        letter_generation: `Letter generation`,
        payroll_1: `Payroll month 1`,
        payroll_2: `Payroll month 2`,
        payroll_3: `Payroll month 3`
    },
    Oa = {
        todo: {
            cls: `gold`,
            label: `START`
        },
        play: {
            cls: `gold`,
            label: `IN PLAY`
        },
        won: {
            cls: `ok`,
            label: `✓ WON`
        },
        held: {
            cls: `held`,
            label: `✓ WON`
        },
        locked: {
            cls: `gr`,
            label: `🔒 LOCKED`
        },
        expired: {
            cls: `red`,
            label: `EXPIRED`
        },
        open: {
            cls: `gold`,
            label: `OPEN`
        },
        active: {
            cls: `gold`,
            label: `ACTIVE`
        },
        missed: {
            cls: `red`,
            label: `MISSED`
        },
        stop: {
            cls: `red`,
            label: `STOPPED`
        }
    },
    ka = e => `₹${Math.round(e).toLocaleString(`en-IN`)}`,
    Aa = e => `${e} month${e===1?``:`s`}`,
    ja = e => {
        if (!e) return ``;
        let t = new Date(e.length <= 10 ? `${e}T00:00:00` : e);
        return Number.isNaN(t.getTime()) ? e : t.toLocaleDateString(`en-IN`, {
            day: `numeric`,
            month: `short`
        })
    };

function Ma(e) {
    let t = Math.floor(e / 86400),
        n = Math.floor(e % 86400 / 3600);
    if (t > 0) return `${t} day${t===1?``:`s`} ${n} h`;
    let r = Math.floor(e % 3600 / 60);
    return n > 0 ? `${n} h ${r} min` : `${r} min`
}
var Na = e => {
    let {
        n: t
    } = e.progress;
    if (e.state === `won` || e.state === `held`) return 100;
    let n = e.unlock_at ? ? e.progress.target;
    return n ? Math.min(100, Math.round((t ? ? 0) / n * 100)) : 0
};

function Pa() {
    let e = i();
    return t => {
        let [n, r = ``] = t.split(`?`);
        e({
            to: n,
            search: Object.fromEntries(new URLSearchParams(r))
        })
    }
}
var Fa = ({
    state: e
}) => (0, X.jsx)(`span`, {
    className: `gx-chip ${Oa[e].cls}`,
    children: Oa[e].label
});

function Ia(e) {
    let t = e.filter(e => e.key.startsWith(`payroll_`));
    if (!t.length) return null;
    let n = t.filter(e => e.state === `won` || e.state === `held`).length,
        r = t.find(e => e.state !== `won` && e.state !== `held`) ? ? t[t.length - 1];
    return {
        pay: t,
        won: n,
        state: n === t.length ? `won` : r.state,
        first: t[0],
        next: r
    }
}

function La({
    g: e
}) {
    let t = Pa(),
        n = e.prizes ? ? [],
        r = e.months_won ? ? 0,
        i = e.months_total ? ? 12,
        a = e.window,
        o = !!a ? .closed,
        s = Ia(n),
        c = e.quickest_next,
        l = n.filter(e => [`todo`, `play`, `open`, `active`, `locked`].includes(e.state)).reduce((e, t) => e + t.months, 0),
        u = e.monthly_price ? ? 0;
    return (0, X.jsxs)(`div`, {
        className: `gx-card`,
        style: {
            padding: 0,
            overflow: `hidden`
        },
        children: [(0, X.jsxs)(`div`, {
            className: `gx-wallet`,
            children: [(0, X.jsx)(`div`, {
                className: `gx-eyebrow`,
                children: r ? `YOUR FREE PAYROLL OS` : `FREE BHARAT PAYROLL OS`
            }), (0, X.jsxs)(`div`, {
                className: `gx-big-row`,
                children: [(0, X.jsx)(`div`, {
                    className: `gx-big`,
                    children: r ? Aa(r) : l ? Aa(l) : `Closed`
                }), (0, X.jsx)(`div`, {
                    className: `gx-small`,
                    children: r ? `won · worth ${ka(e.value_won??0)}` : l ? `up for grabs` : `prizes closed`
                })]
            }), (0, X.jsx)(`div`, {
                className: `gx-small`,
                style: {
                    marginTop: 4
                },
                children: r ? r >= i ? (0, X.jsx)(X.Fragment, {
                    children: `All prizes won 🎉`
                }) : l > 0 ? (0, X.jsxs)(X.Fragment, {
                    children: [Aa(l), ` more up for grabs`]
                }) : (0, X.jsx)(X.Fragment, {
                    children: `Prizes closed`
                }) : l === 0 ? (0, X.jsx)(X.Fragment, {
                    children: `Prizes closed`
                }) : (0, X.jsxs)(X.Fragment, {
                    children: [`worth `, ka(l * u), c ? (0, X.jsxs)(X.Fragment, {
                        children: [` · Quickest prize: `, c.condition.split(` · `)[0], ` → `, (0, X.jsxs)(`b`, {
                            children: [`+`, Aa(c.months), ` free`]
                        })]
                    }) : null]
                })
            }), e.held && e.elite_ends_on && (0, X.jsxs)(`div`, {
                className: `gx-small`,
                style: {
                    marginTop: 4
                },
                children: [`Starts `, ja(e.elite_ends_on), ` (after Elite)`]
            }), (0, X.jsx)(`div`, {
                className: `gx-bar gx-bar-on-dark`,
                children: (0, X.jsx)(`i`, {
                    style: {
                        width: `${Math.min(100,Math.round(r/i*100))}%`
                    }
                })
            })]
        }), (0, X.jsxs)(`div`, {
            style: {
                padding: `12px 14px`
            },
            children: [a && (0, X.jsx)(`div`, {
                className: `gx-timer${o?` closed`:``}`,
                children: o ? `⌛ Setup prizes closed` : `⏳ Setup prizes close in ${Ma(a.seconds_left)}`
            }), n.filter(e => !e.key.startsWith(`payroll_`)).map(e => (0, X.jsxs)(`button`, {
                type: `button`,
                className: `gx-prize`,
                onClick: () => t(e.link),
                children: [(0, X.jsx)(`div`, {
                    className: `gx-gift${e.state===`won`||e.state===`held`?` won`:e.state===`expired`?` exp`:``}`,
                    children: Ea[e.key]
                }), (0, X.jsxs)(`div`, {
                    className: `gx-grow`,
                    children: [(0, X.jsx)(`div`, {
                        className: `gx-pt`,
                        children: e.key === `letter_generation` ? e.title : `+${Aa(e.months)} free`
                    }), (0, X.jsx)(`div`, {
                        className: `gx-ps`,
                        children: e.condition
                    }), e.state !== `won` && e.state !== `held` && e.state !== `locked` && e.progress.target ? (0, X.jsx)(`div`, {
                        className: `gx-bar`,
                        style: {
                            marginTop: 4
                        },
                        children: (0, X.jsx)(`i`, {
                            style: {
                                width: `${Na(e)}%`
                            }
                        })
                    }) : null]
                }), (0, X.jsxs)(`div`, {
                    style: {
                        textAlign: `right`
                    },
                    children: [(0, X.jsx)(Fa, {
                        state: e.state
                    }), (0, X.jsx)(`div`, {
                        className: `gx-worth`,
                        children: e.worth ? `worth ${ka(e.worth)}` : `1 month`
                    })]
                })]
            }, e.key)), s && (0, X.jsxs)(`button`, {
                type: `button`,
                className: `gx-prize`,
                onClick: () => t(s.first.link),
                children: [(0, X.jsx)(`div`, {
                    className: `gx-gift${s.state===`won`?` won`:``}`,
                    children: `🏆`
                }), (0, X.jsxs)(`div`, {
                    className: `gx-grow`,
                    children: [(0, X.jsx)(`div`, {
                        className: `gx-pt`,
                        children: `+2 months × 3`
                    }), (0, X.jsxs)(`div`, {
                        className: `gx-ps`,
                        children: [`Monthly payroll · `, s.won, ` of `, s.pay.length, ` won`, s.won === 0 && s.first.first_by ? ` · first by ${ja(s.first.first_by)}` : ``]
                    })]
                }), (0, X.jsxs)(`div`, {
                    style: {
                        textAlign: `right`
                    },
                    children: [(0, X.jsx)(Fa, {
                        state: s.state
                    }), (0, X.jsxs)(`div`, {
                        className: `gx-worth`,
                        children: [`up to `, ka(s.pay.reduce((e, t) => e + t.worth, 0))]
                    })]
                })]
            }), (0, X.jsx)(`div`, {
                style: {
                    textAlign: `center`,
                    padding: `6px 0 2px`
                },
                children: (0, X.jsx)(`button`, {
                    type: `button`,
                    className: `gx-btn w`,
                    onClick: () => t(`/onboarding?tab=rewards`),
                    children: `See all prizes →`
                })
            })]
        })]
    })
}

function Ra() {
    let {
        data: e
    } = k();
    return e ? !e.enabled || e.paid ? null : (0, X.jsx)(`aside`, {
        className: `onb-reward-rail`,
        children: (0, X.jsx)(La, {
            g: e
        })
    }) : (0, X.jsx)(`aside`, {
        className: `onb-reward-rail`,
        children: (0, X.jsx)(N, {
            h: 260,
            r: 16
        })
    })
}

function za({
    p: e,
    onGo: t
}) {
    let n = e.state === `won` || e.state === `held`;
    return (0, X.jsxs)(`div`, {
        className: `gx-pcard ${n?e.state===`held`?`held`:`won`:e.state===`expired`?`exp`:``}`,
        children: [n && (0, X.jsx)(`div`, {
            className: `gx-rib${e.state===`held`?` h`:``}`,
            children: e.state === `held` ? `HELD` : `WON`
        }), e.state === `expired` && (0, X.jsx)(`div`, {
            className: `gx-rib r`,
            children: `EXPIRED`
        }), (0, X.jsx)(`div`, {
            className: `gx-amt`,
            children: Aa(e.months)
        }), (0, X.jsx)(`div`, {
            className: `gx-what`,
            children: `Bharat Payroll OS free`
        }), (0, X.jsxs)(`div`, {
            className: `gx-worth`,
            children: [`worth `, ka(e.worth)]
        }), (0, X.jsx)(`div`, {
            className: `gx-how`,
            children: e.condition
        }), !n && e.state !== `expired` && e.progress.target ? (0, X.jsx)(`div`, {
            className: `gx-bar`,
            children: (0, X.jsx)(`i`, {
                style: {
                    width: `${Na(e)}%`
                }
            })
        }) : null, !n && e.state !== `expired` && (0, X.jsx)(`div`, {
            style: {
                marginTop: 8
            },
            children: (0, X.jsx)(`button`, {
                type: `button`,
                className: `gx-btn`,
                onClick: () => t(e.link),
                children: `Invite employees`
            })
        })]
    })
}

function Ba(e, t) {
    return e.status === `dropped` ? `Not added (you bought a plan)` : e.key === `letter_generation` ? e.ends_on ? `Free till ${ja(e.ends_on)}` : `Free for 1 month` : e.status === `held` ? t.elite_ends_on ? `Starts ${ja(t.elite_ends_on)} (after Elite)` : `Starts after Elite` : `Added`
}

function Va({
    g: e,
    title: t
}) {
    let n = e.history ? ? [];
    return (0, X.jsxs)(X.Fragment, {
        children: [(0, X.jsx)(`div`, {
            className: `gx-sec`,
            children: (0, X.jsx)(`span`, {
                children: t
            })
        }), n.length === 0 ? (0, X.jsx)(`div`, {
            className: `gx-small`,
            style: {
                padding: `10px 0`
            },
            children: `No prizes won yet.`
        }) : (0, X.jsxs)(`table`, {
            className: `gx-table`,
            children: [(0, X.jsx)(`thead`, {
                children: (0, X.jsxs)(`tr`, {
                    children: [(0, X.jsx)(`th`, {
                        children: `Date`
                    }), (0, X.jsx)(`th`, {
                        children: `Prize`
                    }), (0, X.jsx)(`th`, {
                        children: `For`
                    }), (0, X.jsx)(`th`, {
                        children: `Your free Payroll OS`
                    })]
                })
            }), (0, X.jsx)(`tbody`, {
                children: n.map(t => (0, X.jsxs)(`tr`, {
                    children: [(0, X.jsx)(`td`, {
                        children: ja(t.at)
                    }), (0, X.jsx)(`td`, {
                        children: (0, X.jsx)(`b`, {
                            children: t.months ? `+${Aa(t.months)}` : `Letter generation · 1 month`
                        })
                    }), (0, X.jsx)(`td`, {
                        children: Da[t.key] ? ? t.key
                    }), (0, X.jsx)(`td`, {
                        children: Ba(t, e)
                    })]
                }, `${t.key}-${t.at??``}`))
            })]
        })]
    })
}

function Ha() {
    let {
        data: e
    } = k(), t = Pa();
    if (!e) return (0, X.jsxs)(`div`, {
        className: `screen active`,
        children: [(0, X.jsx)(N, {
            h: 140,
            r: 16,
            style: {
                marginBottom: 14
            }
        }), (0, X.jsx)(N, {
            h: 260,
            r: 16
        })]
    });
    if (!e.enabled) return (0, X.jsx)(`div`, {
        className: `screen active`,
        children: (0, X.jsx)(`div`, {
            className: `gx-card gx-small`,
            children: `Setup prizes are available for new signups.`
        })
    });
    if (e.paid) return (0, X.jsx)(`div`, {
        className: `screen active gx-board`,
        children: (0, X.jsx)(Va, {
            g: e,
            title: `Prizes you won before upgrading`
        })
    });
    let n = e.prizes ? ? [],
        r = e => n.find(t => t.key === e),
        i = r(`onboarding`),
        a = [`attendance_rule`, `leave_rule`, `salary_structure`].map(r).filter(Boolean),
        o = r(`letter_generation`),
        s = n.filter(e => e.key.startsWith(`payroll_`)),
        c = e.window,
        l = e.months_won ? ? 0,
        u = e.months_total ? ? 12;
    return (0, X.jsxs)(`div`, {
        className: `screen active gx-board`,
        children: [(0, X.jsxs)(`div`, {
            className: `gx-hero`,
            children: [(0, X.jsxs)(`div`, {
                children: [(0, X.jsx)(`div`, {
                    className: `gx-eyebrow`,
                    children: `🎁 KREDILY SETUP PRIZES`
                }), (0, X.jsxs)(`div`, {
                    className: `gx-h1`,
                    children: [`Win up to `, u, ` months of`, (0, X.jsx)(`br`, {}), `Bharat Payroll OS — free`]
                }), (0, X.jsxs)(`div`, {
                    className: `gx-small`,
                    style: {
                        marginTop: 6
                    },
                    children: [`Worth `, ka(e.value_total ? ? 0), `. Set up Kredily properly, run payroll, and the months are yours.`]
                })]
            }), (0, X.jsxs)(`div`, {
                className: `gx-val`,
                children: [(0, X.jsx)(`div`, {
                    className: `gx-small`,
                    children: `You've won`
                }), (0, X.jsxs)(`div`, {
                    className: `gx-val-n`,
                    children: [Aa(l), ` `, (0, X.jsxs)(`span`, {
                        children: [`· `, ka(e.value_won ? ? 0)]
                    })]
                }), (0, X.jsx)(`div`, {
                    className: `gx-bar gx-bar-on-dark`,
                    style: {
                        margin: `8px 0`
                    },
                    children: (0, X.jsx)(`i`, {
                        style: {
                            width: `${Math.min(100,Math.round(l/u*100))}%`
                        }
                    })
                }), c && (0, X.jsx)(`div`, {
                    className: `gx-small`,
                    children: c.closed ? `Setup prizes closed` : `Setup prizes close in ${Ma(c.seconds_left)}`
                }), (e.held_months ? ? 0) > 0 && e.elite_ends_on && (0, X.jsxs)(`div`, {
                    className: `gx-small`,
                    style: {
                        marginTop: 4
                    },
                    children: [`Starts `, ja(e.elite_ends_on), ` (after Elite)`]
                })]
            })]
        }), (0, X.jsxs)(`div`, {
            className: `gx-sec`,
            children: [(0, X.jsx)(`span`, {
                children: c ? `Setup prizes · ${c.closed?`closed`:`closes ${ja(c.ends_on)}`}` : `Setup prizes`
            }), c && !c.closed && (0, X.jsxs)(`span`, {
                style: {
                    color: `#c2410c`
                },
                children: [`⏳ `, Ma(c.seconds_left), ` left`]
            })]
        }), (0, X.jsxs)(`div`, {
            className: `gx-pgrid`,
            children: [i && (0, X.jsx)(za, {
                p: i,
                onGo: t
            }), (0, X.jsxs)(`div`, {
                className: `gx-pcard`,
                style: {
                    padding: 12
                },
                children: [(0, X.jsx)(`div`, {
                    className: `gx-what`,
                    style: {
                        margin: `0 0 6px`
                    },
                    children: `Core setup · 1 month free each`
                }), a.map(n => (0, X.jsxs)(`button`, {
                    type: `button`,
                    className: `gx-row`,
                    onClick: () => t(n.link),
                    children: [(0, X.jsxs)(`div`, {
                        children: [(0, X.jsxs)(`div`, {
                            className: `gx-pt`,
                            children: [Ea[n.key], ` `, Da[n.key]]
                        }), (0, X.jsx)(`div`, {
                            className: `gx-ps`,
                            children: n.state === `held` ? `starts ${e.elite_ends_on?ja(e.elite_ends_on):`after Elite`}` : n.condition.split(` · `)[1] ? ? ``
                        })]
                    }), (0, X.jsx)(Fa, {
                        state: n.state
                    })]
                }, n.key)), (0, X.jsxs)(`div`, {
                    className: `gx-worth`,
                    style: {
                        marginTop: 6
                    },
                    children: [`each worth `, ka(e.monthly_price ? ? 0)]
                })]
            }), o && (0, X.jsxs)(`div`, {
                className: `gx-pcard${o.state===`won`?` won`:o.state===`expired`?` exp`:``}`,
                children: [(0, X.jsx)(`div`, {
                    className: `gx-amt`,
                    children: `1 month`
                }), (0, X.jsx)(`div`, {
                    className: `gx-what`,
                    children: `Letter generation free`
                }), (0, X.jsx)(`div`, {
                    className: `gx-worth`,
                    children: `bonus feature`
                }), (0, X.jsx)(`div`, {
                    className: `gx-how`,
                    children: `Free for 1 month when attendance, leave and salary structure are each assigned to 80% of employees`
                }), (0, X.jsx)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 4,
                        flexWrap: `wrap`,
                        marginTop: 5
                    },
                    children: Object.entries(o.setups ? ? {}).map(([e, t]) => (0, X.jsxs)(`span`, {
                        className: `gx-chip ${t?`ok`:`gr`}`,
                        children: [t ? `✓` : `○`, ` `, Da[e] ? .split(` `)[0]]
                    }, e))
                })]
            })]
        }), (0, X.jsxs)(`div`, {
            className: `gx-sec`,
            children: [(0, X.jsx)(`span`, {
                children: `Payroll streak prizes`
            }), (0, X.jsx)(`span`, {
                style: {
                    color: `#7C3AED`
                },
                children: s[0] ? .first_by ? `first by ${ja(s[0].first_by)}, then monthly` : `monthly`
            })]
        }), (0, X.jsx)(`div`, {
            className: `gx-pgrid`,
            children: s.map((e, t) => {
                let n = e.state === `won` || e.state === `held`,
                    r = e.state === `missed` || e.state === `stop`;
                return (0, X.jsxs)(`div`, {
                    className: `gx-pcard ${n?e.state===`held`?`held`:`won`:r?`exp`:``}`,
                    children: [n && (0, X.jsx)(`div`, {
                        className: `gx-rib${e.state===`held`?` h`:``}`,
                        children: e.state === `held` ? `HELD` : `WON`
                    }), r && (0, X.jsx)(`div`, {
                        className: `gx-rib r`,
                        children: e.state === `missed` ? `MISSED` : `STOPPED`
                    }), (0, X.jsx)(`div`, {
                        className: `gx-amt`,
                        children: `+2 months`
                    }), (0, X.jsxs)(`div`, {
                        className: `gx-what`,
                        children: [`Payroll `, t + 1, t === 0 ? `` : t === 1 ? ` · next month` : ` · month after`]
                    }), (0, X.jsxs)(`div`, {
                        className: `gx-worth`,
                        children: [`worth `, ka(e.worth)]
                    }), (0, X.jsx)(`div`, {
                        className: `gx-how`,
                        children: t === 0 ? e.condition : t === 1 ? `Keep the streak going` : `Complete the streak`
                    }), !n && !r && (0, X.jsx)(`div`, {
                        style: {
                            marginTop: 8
                        },
                        children: (0, X.jsx)(Fa, {
                            state: e.state
                        })
                    })]
                }, e.key)
            })
        }), (0, X.jsx)(Va, {
            g: e,
            title: `Prizes you've won`
        })]
    })
}
var Ua = [0, 1, 2, void 0, void 0],
    Wa = ({
        icon: e,
        label: t,
        text: n,
        chips: r
    }) => (0, X.jsxs)(`div`, {
        className: `onb-ai`,
        children: [(0, X.jsx)(`div`, {
            className: `onb-ai-icon`,
            children: e
        }), (0, X.jsxs)(`div`, {
            className: `onb-ai-body`,
            children: [(0, X.jsx)(`div`, {
                className: `onb-ai-label`,
                children: t
            }), (0, X.jsx)(`div`, {
                className: `onb-ai-text`,
                children: n
            })]
        }), r && (0, X.jsx)(`div`, {
            className: `onb-ai-chips`,
            children: r
        })]
    }),
    Ga = ({
        chip: e,
        chipCls: t,
        t: n,
        s: r
    }) => (0, X.jsxs)(`div`, {
        className: `onb-flag`,
        children: [(0, X.jsx)(`div`, {
            className: `onb-flag-ic`,
            children: (0, X.jsx)(`span`, {
                className: `chip ${t}`,
                children: e
            })
        }), (0, X.jsxs)(`div`, {
            className: `onb-flag-b`,
            children: [(0, X.jsx)(`div`, {
                className: `onb-flag-t`,
                children: n
            }), r && (0, X.jsx)(`div`, {
                className: `onb-flag-s`,
                children: r
            })]
        })]
    });

function Ka() {
    let {
        data: e
    } = k();
    return (0, X.jsx)(`div`, {
        className: `screen active`,
        children: (0, X.jsxs)(`div`, {
            className: `onb-setup-2col`,
            style: {
                maxWidth: `none`,
                ...e && (!e.enabled || e.paid) ? {
                    gridTemplateColumns: `minmax(0, 1fr)`
                } : {}
            },
            children: [(0, X.jsx)(`div`, {
                className: `onb-setup-wrap`,
                children: (0, X.jsx)(wa, {
                    embedded: !0,
                    hideFooter: !0
                })
            }), (0, X.jsx)(Ra, {})]
        })
    })
}

function qa({
    onGoto: e
}) {
    let {
        formatNumber: t
    } = d(), {
        data: n
    } = oe(), r = Ae(), i = n ? .company.name || `Your company`, a = n ? .progress ? ? 0, o = n ? .company.industry || `—`, s = n ? .company.headcount ? ? 0, c = n ? .steps ? ? [], l = c.filter(e => e.status !== `completed`), u = l.length, f = zt.map((e, t) => {
        let r = Ua[t],
            i = r === void 0 ? void 0 : c[r],
            a = i ? i.status === `completed` ? `done` : i.key === n ? .current_step ? `active` : `locked` : `locked`;
        return { ...e,
            state: a,
            stepIdx: r
        }
    }), p = {
        "Employee data": 0,
        Attendance: 1,
        Payroll: 2
    }, m = Bt.map(e => {
        let t = p[e.n];
        return t === void 0 ? e : { ...e,
            pct: c[t] ? .status === `completed` ? 100 : 0
        }
    });
    return (0, X.jsxs)(`div`, {
        className: `screen active`,
        children: [(0, X.jsx)(Wa, {
            icon: `✨`,
            label: `Next best action`,
            text: u > 0 ? (0, X.jsxs)(X.Fragment, {
                children: [`You're `, (0, X.jsxs)(`b`, {
                    children: [u, ` step`, u === 1 ? `` : `s`]
                }), ` from your first payroll preview — continue in ✦ AI Setup.`]
            }) : (0, X.jsx)(X.Fragment, {
                children: `Setup complete — your first payroll preview is ready.`
            }),
            chips: (0, X.jsxs)(X.Fragment, {
                children: [(0, X.jsx)(`button`, {
                    className: `onb-ai-chip`,
                    onClick: () => e(`aisetup`),
                    children: `Continue →`
                }), r.available && (0, X.jsx)(`button`, {
                    className: `onb-ai-chip`,
                    onClick: r.open,
                    children: `Open assistant`
                })]
            })
        }), (0, X.jsxs)(`div`, {
            className: `onb-hero`,
            children: [(0, X.jsxs)(`div`, {
                className: `onb-ring`,
                children: [(0, X.jsx)(Kt, {
                    pct: a,
                    gid: `oRingHub`
                }), (0, X.jsxs)(`div`, {
                    className: `onb-ring-val`,
                    children: [(0, X.jsx)(`div`, {
                        className: `onb-ring-num`,
                        children: a
                    }), (0, X.jsx)(`div`, {
                        className: `onb-ring-lbl`,
                        children: `Activation`
                    })]
                })]
            }), (0, X.jsxs)(`div`, {
                children: [(0, X.jsxs)(`div`, {
                    className: `onb-hero-h`,
                    children: [i, ` is `, (0, X.jsxs)(`span`, {
                        children: [a, `%`]
                    }), ` ready 🚀`]
                }), (0, X.jsxs)(`p`, {
                    className: `onb-hero-p`,
                    children: [`Finish setup to unlock your `, (0, X.jsx)(`b`, {
                        children: `First Payroll Preview`
                    }), ` — the 15-minute milestone.`]
                }), (0, X.jsxs)(`div`, {
                    className: `onb-hero-meta`,
                    children: [(0, X.jsxs)(`span`, {
                        className: `onb-meta-pill`,
                        children: [`🏭 Industry `, (0, X.jsx)(`b`, {
                            children: o
                        })]
                    }), (0, X.jsxs)(`span`, {
                        className: `onb-meta-pill`,
                        children: [`👥 Size `, (0, X.jsx)(`b`, {
                            children: s ? t(s, 0) : `—`
                        })]
                    })]
                })]
            })]
        }), (0, X.jsxs)(`div`, {
            className: `onb-card`,
            children: [(0, X.jsxs)(`div`, {
                className: `onb-card-title`,
                children: [`Bharat Payroll OS Challenge `, (0, X.jsx)(`span`, {
                    className: `onb-card-sub`,
                    children: `— 5 missions to a live payroll`
                })]
            }), (0, X.jsx)(`div`, {
                className: `onb-missions`,
                children: f.map((t, n) => (0, X.jsxs)(`div`, {
                    className: `onb-mission ${t.state}`,
                    onClick: t.stepIdx === void 0 ? void 0 : () => e(`aisetup`, t.stepIdx),
                    style: t.stepIdx === void 0 ? {
                        cursor: `default`
                    } : void 0,
                    children: [(0, X.jsxs)(`div`, {
                        className: `onb-m-top`,
                        children: [(0, X.jsx)(`div`, {
                            className: `onb-m-ic`,
                            children: t.state === `done` ? `✓` : t.ic
                        }), (0, X.jsx)(`div`, {
                            className: `onb-m-pct`,
                            children: t.pct
                        })]
                    }), (0, X.jsx)(`div`, {
                        className: `onb-m-name`,
                        children: t.name
                    }), (0, X.jsx)(`div`, {
                        className: `onb-m-st`,
                        children: t.st
                    })]
                }, n))
            })]
        }), (0, X.jsxs)(`div`, {
            className: `onb-grid2`,
            children: [(0, X.jsxs)(`div`, {
                className: `onb-card`,
                children: [(0, X.jsx)(`div`, {
                    className: `onb-card-title`,
                    children: `Setup readiness`
                }), (0, X.jsx)(`div`, {
                    children: m.map(e => (0, X.jsxs)(`div`, {
                        className: `onb-rdy`,
                        children: [(0, X.jsxs)(`div`, {
                            className: `onb-rdy-name`,
                            children: [e.ic, ` `, e.n]
                        }), (0, X.jsx)(`div`, {
                            className: `onb-rdy-bar`,
                            children: (0, X.jsx)(`div`, {
                                className: `onb-rdy-fill`,
                                style: {
                                    width: `${e.pct}%`
                                }
                            })
                        }), (0, X.jsxs)(`div`, {
                            className: `onb-rdy-pct`,
                            children: [e.pct, `%`]
                        })]
                    }, e.n))
                })]
            }), (0, X.jsxs)(`div`, {
                className: `onb-card`,
                children: [(0, X.jsx)(`div`, {
                    className: `onb-card-title`,
                    children: `Pending actions`
                }), (0, X.jsx)(`div`, {
                    children: l.length > 0 ? l.map(e => (0, X.jsx)(Ga, {
                        chip: `Now`,
                        chipCls: `cl`,
                        t: `${e.label} — not yet configured`
                    }, e.key)) : (0, X.jsx)(`div`, {
                        style: {
                            fontSize: 12.5,
                            color: `var(--ink-muted)`
                        },
                        children: `Nothing pending — you're all caught up.`
                    })
                })]
            })]
        }), (0, X.jsxs)(`div`, {
            className: `onb-card`,
            children: [(0, X.jsx)(`div`, {
                className: `onb-card-title`,
                children: `Quick actions`
            }), (0, X.jsxs)(`div`, {
                className: `onb-actions`,
                children: [(0, X.jsxs)(`button`, {
                    className: `onb-action`,
                    onClick: () => e(`aisetup`),
                    children: [(0, X.jsx)(`div`, {
                        className: `onb-action-ic`,
                        children: `📥`
                    }), (0, X.jsx)(`div`, {
                        className: `onb-action-t`,
                        children: `Import employees`
                    }), (0, X.jsx)(`div`, {
                        className: `onb-action-s`,
                        children: `Excel · Zoho · GreytHR · Keka`
                    })]
                }), (0, X.jsxs)(`button`, {
                    className: `onb-action`,
                    onClick: () => e(`aisetup`),
                    children: [(0, X.jsx)(`div`, {
                        className: `onb-action-ic`,
                        style: {
                            background: `rgba(16,185,129,.12)`
                        },
                        children: `💸`
                    }), (0, X.jsx)(`div`, {
                        className: `onb-action-t`,
                        children: `Payroll preview`
                    }), (0, X.jsx)(`div`, {
                        className: `onb-action-s`,
                        children: `Breakup + payslip`
                    })]
                }), r.available && (0, X.jsxs)(`button`, {
                    className: `onb-action`,
                    onClick: r.open,
                    children: [(0, X.jsx)(`div`, {
                        className: `onb-action-ic`,
                        style: {
                            background: `rgba(138,77,255,.14)`
                        },
                        children: `✦`
                    }), (0, X.jsx)(`div`, {
                        className: `onb-action-t`,
                        children: `Ask Kai about setup`
                    }), (0, X.jsx)(`div`, {
                        className: `onb-action-s`,
                        children: `Import, payroll, what’s left`
                    })]
                })]
            })]
        })]
    })
}

function Ja() {
    let {
        data: e
    } = ge();
    if (!e) return (0, X.jsxs)(`div`, {
        className: `screen active`,
        children: [(0, X.jsx)(N, {
            h: 64,
            r: 14,
            style: {
                marginBottom: 14
            }
        }), (0, X.jsx)(N, {
            h: 280,
            r: 16
        })]
    });
    let t = e.tasks;
    return (0, X.jsxs)(`div`, {
        className: `screen active`,
        children: [(0, X.jsx)(Wa, {
            icon: `🗂️`,
            label: `Your onboarding journey`,
            text: (0, X.jsxs)(X.Fragment, {
                children: [`Every setup task to go-live, as a board — reflecting your `, (0, X.jsx)(`b`, {
                    children: `live setup progress`
                }), `.`]
            })
        }), (0, X.jsxs)(`div`, {
            className: `onb-card`,
            children: [(0, X.jsxs)(`div`, {
                className: `onb-card-title`,
                children: [`Setup tasks `, (0, X.jsx)(`span`, {
                    className: `onb-card-sub`,
                    children: `— live from your data`
                }), (0, X.jsx)(`span`, {
                    style: {
                        marginLeft: `auto`
                    },
                    children: (0, X.jsxs)(`span`, {
                        className: `chip ci`,
                        children: [e.done, ` of `, e.total, ` done`]
                    })
                })]
            }), (0, X.jsx)(`div`, {
                className: `onb-kanban`,
                children: Ht.map(e => {
                    let n = t.filter(t => t.status === e[0]);
                    return (0, X.jsxs)(`div`, {
                        className: `onb-kcol ${e[2]}`,
                        children: [(0, X.jsxs)(`div`, {
                            className: `onb-kcol-head`,
                            children: [(0, X.jsx)(`span`, {
                                children: e[1]
                            }), (0, X.jsx)(`span`, {
                                className: `onb-kcol-n`,
                                children: n.length
                            })]
                        }), n.length === 0 ? (0, X.jsx)(`div`, {
                            style: {
                                fontSize: 11.5,
                                color: `var(--ink-muted)`,
                                padding: `6px 2px`
                            },
                            children: `Nothing here`
                        }) : n.map(e => (0, X.jsxs)(`div`, {
                            className: `onb-kcard`,
                            children: [(0, X.jsxs)(`div`, {
                                className: `onb-kcard-t`,
                                children: [(0, X.jsx)(`span`, {
                                    className: `onb-kcard-ic`,
                                    children: e.ic
                                }), (0, X.jsx)(`span`, {
                                    children: e.name
                                })]
                            }), (0, X.jsxs)(`div`, {
                                className: `onb-kcard-meta`,
                                children: [(0, X.jsx)(`span`, {
                                    className: `onb-kcard-cat`,
                                    children: e.cat
                                }), (0, X.jsx)(`span`, {
                                    className: `onb-kcard-tag`,
                                    children: e.tag
                                })]
                            })]
                        }, e.id))]
                    }, e[0])
                })
            })]
        })]
    })
}

function Ya() {
    return (0, X.jsxs)(`div`, {
        className: `screen active`,
        children: [(0, X.jsx)(Wa, {
            icon: `🤝`,
            label: (0, X.jsxs)(X.Fragment, {
                children: [`Guided implementation `, (0, X.jsx)(`span`, {
                    className: `onb-ph onb-ph2`,
                    children: `Pro+`
                })]
            }),
            text: `A managed migration to go-live — dedicated implementation manager, payroll parallel-run, and admin + employee training.`
        }), (0, X.jsxs)(`div`, {
            className: `onb-card`,
            children: [(0, X.jsxs)(`div`, {
                className: `onb-card-title`,
                children: [`Implementation plan `, (0, X.jsx)(`span`, {
                    className: `onb-card-sub`,
                    children: `— 6-week managed rollout`
                })]
            }), (0, X.jsx)(`div`, {
                className: `onb-gantt`,
                children: (0, X.jsxs)(`div`, {
                    className: `onb-gantt-inner`,
                    children: [(0, X.jsxs)(`div`, {
                        className: `onb-gantt-head`,
                        children: [(0, X.jsx)(`div`, {}), (0, X.jsx)(`div`, {
                            className: `onb-gantt-wk`,
                            children: `Wk 1`
                        }), (0, X.jsx)(`div`, {
                            className: `onb-gantt-wk`,
                            children: `Wk 2`
                        }), (0, X.jsx)(`div`, {
                            className: `onb-gantt-wk`,
                            children: `Wk 3`
                        }), (0, X.jsx)(`div`, {
                            className: `onb-gantt-wk`,
                            children: `Wk 4`
                        }), (0, X.jsx)(`div`, {
                            className: `onb-gantt-wk`,
                            children: `Wk 5`
                        }), (0, X.jsx)(`div`, {
                            className: `onb-gantt-wk`,
                            children: `Wk 6`
                        })]
                    }), (0, X.jsx)(`div`, {
                        children: Ut.map((e, t) => {
                            let n = e.status === `done` ? `gb-done` : e.status === `doing` ? `gb-doing` : e.status === `mile` ? `gb-mile` : `gb-todo`,
                                r = e.status === `mile` ? `◆ ` + e.n.split(` `)[0] : e.span >= 2 ? e.n : ``;
                            return (0, X.jsxs)(`div`, {
                                className: `onb-gantt-row`,
                                children: [(0, X.jsxs)(`div`, {
                                    className: `onb-gantt-lbl`,
                                    children: [e.ic, ` `, e.n]
                                }), (0, X.jsxs)(`div`, {
                                    className: `onb-gantt-track`,
                                    children: [
                                        [0, 1, 2, 3, 4, 5].map(e => (0, X.jsx)(`div`, {
                                            className: `onb-gantt-cell`
                                        }, e)), (0, X.jsx)(`div`, {
                                            className: `onb-gantt-bar ${n}`,
                                            style: {
                                                gridColumn: `${e.start+1} / span ${e.span}`
                                            },
                                            children: r
                                        })
                                    ]
                                })]
                            }, t)
                        })
                    })]
                })
            })]
        })]
    })
}

function Xa() {
    let {
        data: e
    } = ce(), t = he(), n = pe(), r = j(), {
        toast: i
    } = f(), [a, o] = (0, Y.useState)(null), [s, c] = (0, Y.useState)(``), l = t.isPending || n.isPending || r.isPending, u = () => {
        o(null), c(``)
    }, d = () => {
        let e = s.trim();
        if (!e || !a) return;
        let o = {
            onSuccess: () => {
                i({
                    title: `Added ✓`,
                    message: `"${e}" created.`,
                    variant: `success`
                }), u()
            },
            onError: e => i({
                title: `Could not add`,
                message: e instanceof Error ? e.message : `Please try again.`,
                variant: `error`
            })
        };
        a.type === `dept` ? t.mutate(e, o) : a.type === `desig` ? r.mutate(e, o) : a.type === `subdept` && a.deptUu && n.mutate({
            name: e,
            department_uu: a.deptUu
        }, o)
    };
    if (!e) return (0, X.jsxs)(`div`, {
        className: `screen active`,
        children: [(0, X.jsx)(N, {
            h: 64,
            r: 14,
            style: {
                marginBottom: 14
            }
        }), (0, X.jsx)(N, {
            h: 200,
            r: 16
        })]
    });
    let p = a ? .type === `dept` ? `Add department` : a ? .type === `desig` ? `Add designation` : `Add sub-department${a?.deptName?` in ${a.deptName}`:``}`;
    return (0, X.jsxs)(`div`, {
        className: `screen active`,
        children: [(0, X.jsx)(Wa, {
            icon: `🏢`,
            label: `Company setup`,
            text: (0, X.jsxs)(X.Fragment, {
                children: [`Your `, (0, X.jsxs)(`b`, {
                    children: [e.departments.length, ` departments`]
                }), `, `, (0, X.jsxs)(`b`, {
                    children: [e.designations.length, ` designations`]
                }), ` and `, (0, X.jsxs)(`b`, {
                    children: [e.locations.length, ` locations`]
                }), ` — add more anytime.`]
            })
        }), (0, X.jsxs)(`div`, {
            className: `onb-grid2`,
            children: [(0, X.jsxs)(`div`, {
                className: `onb-card`,
                children: [(0, X.jsxs)(`div`, {
                    className: `onb-card-title`,
                    children: [`Departments `, (0, X.jsx)(`span`, {
                        style: {
                            marginLeft: `auto`
                        },
                        children: (0, X.jsx)(`button`, {
                            className: `btn bs bxs`,
                            onClick: () => o({
                                type: `dept`
                            }),
                            children: `＋ Add`
                        })
                    })]
                }), (0, X.jsxs)(`div`, {
                    style: {
                        height: 360,
                        overflowY: `auto`
                    },
                    children: [e.departments.length === 0 && (0, X.jsx)(`div`, {
                        style: {
                            fontSize: 12,
                            color: `var(--ink-muted)`,
                            padding: `8px 0`
                        },
                        children: `No departments yet.`
                    }), e.departments.map(e => (0, X.jsxs)(`div`, {
                        style: {
                            padding: `7px 0`,
                            borderTop: `1px solid var(--edge-hair)`
                        },
                        children: [(0, X.jsxs)(`div`, {
                            className: `onb-rdy`,
                            style: {
                                padding: 0
                            },
                            children: [(0, X.jsxs)(`div`, {
                                className: `onb-rdy-name`,
                                children: [`🗂️ `, e.name]
                            }), (0, X.jsx)(`div`, {
                                style: {
                                    flex: 1
                                }
                            }), (0, X.jsx)(`button`, {
                                className: `onb-kmini`,
                                title: `Add sub-department`,
                                onClick: () => o({
                                    type: `subdept`,
                                    deptUu: e.uu,
                                    deptName: e.name
                                }),
                                children: `＋ Sub Department`
                            })]
                        }), e.sub_departments.map(e => (0, X.jsxs)(`div`, {
                            style: {
                                paddingLeft: 22,
                                fontSize: 12,
                                color: `var(--ink-muted)`,
                                lineHeight: 1.8
                            },
                            children: [`↳ `, e.name]
                        }, e.uu))]
                    }, e.uu))]
                })]
            }), (0, X.jsxs)(`div`, {
                className: `onb-card`,
                children: [(0, X.jsxs)(`div`, {
                    className: `onb-card-title`,
                    children: [`Designations `, (0, X.jsx)(`span`, {
                        style: {
                            marginLeft: `auto`
                        },
                        children: (0, X.jsx)(`button`, {
                            className: `btn bs bxs`,
                            onClick: () => o({
                                type: `desig`
                            }),
                            children: `＋ Add`
                        })
                    })]
                }), (0, X.jsxs)(`div`, {
                    style: {
                        height: 360,
                        overflowY: `auto`
                    },
                    children: [e.designations.length === 0 && (0, X.jsx)(`div`, {
                        style: {
                            fontSize: 12,
                            color: `var(--ink-muted)`,
                            padding: `8px 0`
                        },
                        children: `No designations yet.`
                    }), e.designations.map(e => (0, X.jsx)(`div`, {
                        className: `onb-rdy`,
                        children: (0, X.jsx)(`div`, {
                            className: `onb-rdy-name`,
                            children: e.name
                        })
                    }, e.uu))]
                })]
            })]
        }), (0, X.jsxs)(`div`, {
            className: `onb-card`,
            children: [(0, X.jsx)(`div`, {
                className: `onb-card-title`,
                children: `Work locations`
            }), (0, X.jsxs)(`div`, {
                children: [e.locations.length === 0 && (0, X.jsx)(`div`, {
                    style: {
                        fontSize: 12,
                        color: `var(--ink-muted)`,
                        padding: `8px 0`
                    },
                    children: `No locations yet.`
                }), e.locations.map(e => (0, X.jsxs)(`div`, {
                    className: `onb-rdy`,
                    children: [(0, X.jsxs)(`div`, {
                        className: `onb-rdy-name`,
                        children: [`📍 `, e.name]
                    }), e.is_reg_office && (0, X.jsx)(`span`, {
                        className: `chip ci`,
                        style: {
                            marginLeft: `auto`
                        },
                        children: `Reg. office`
                    })]
                }, e.id))]
            })]
        }), a && (0, X.jsx)(`div`, {
            role: `dialog`,
            "aria-modal": `true`,
            onClick: u,
            style: {
                position: `fixed`,
                inset: 0,
                zIndex: 1e3,
                display: `flex`,
                alignItems: `center`,
                justifyContent: `center`,
                background: `rgba(15,18,30,.42)`,
                backdropFilter: `blur(6px)`
            },
            children: (0, X.jsxs)(`div`, {
                className: `onb-card`,
                onClick: e => e.stopPropagation(),
                style: {
                    width: 420,
                    maxWidth: `90vw`,
                    padding: 24,
                    background: `var(--glass-strong)`,
                    border: `1px solid var(--edge)`,
                    boxShadow: `var(--drop-lg)`,
                    borderRadius: 16
                },
                children: [(0, X.jsx)(`div`, {
                    className: `onb-card-title`,
                    children: p
                }), (0, X.jsx)(`input`, {
                    className: `form-input`,
                    autoFocus: !0,
                    value: s,
                    placeholder: `Name`,
                    onChange: e => c(e.target.value),
                    onKeyDown: e => {
                        e.key === `Enter` && d()
                    },
                    style: {
                        width: `100%`,
                        margin: `14px 0`,
                        padding: `9px 12px`,
                        borderRadius: 10,
                        border: `1px solid var(--edge)`
                    }
                }), (0, X.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        justifyContent: `flex-end`,
                        gap: 8
                    },
                    children: [(0, X.jsx)(`button`, {
                        className: `btn bs bsm`,
                        onClick: u,
                        children: `Cancel`
                    }), (0, X.jsx)(`button`, {
                        className: `btn bp bsm`,
                        onClick: d,
                        disabled: l || !s.trim(),
                        children: l ? `Adding…` : `Add`
                    })]
                })]
            })
        })]
    })
}

function Za() {
    return (0, X.jsxs)(`div`, {
        className: `screen active`,
        children: [(0, X.jsx)(Wa, {
            icon: `🔗`,
            label: (0, X.jsxs)(X.Fragment, {
                children: [`Integrations `, (0, X.jsx)(`span`, {
                    className: `onb-ph onb-ph2`,
                    children: `Phase 2`
                })]
            }),
            text: `Connect the systems your team already uses. Each connection auto-syncs employees or attendance — no manual upkeep.`
        }), (0, X.jsxs)(`div`, {
            className: `onb-card`,
            children: [(0, X.jsx)(`div`, {
                className: `onb-card-title`,
                children: `Connect your stack`
            }), (0, X.jsx)(`div`, {
                className: `onb-connect-grid`,
                children: Vt.map((e, t) => (0, X.jsxs)(`div`, {
                    className: `onb-connect`,
                    children: [(0, X.jsxs)(`div`, {
                        className: `onb-connect-top`,
                        children: [(0, X.jsx)(`div`, {
                            className: `onb-connect-ic`,
                            children: e.ic
                        }), (0, X.jsx)(`div`, {
                            className: `onb-connect-n`,
                            children: e.n
                        })]
                    }), (0, X.jsx)(`div`, {
                        className: `onb-connect-d`,
                        children: e.d
                    }), e.state === `on` ? (0, X.jsx)(`button`, {
                        className: `btn bs bxs`,
                        children: `✓ Connected · Manage`
                    }) : (0, X.jsx)(`button`, {
                        className: `btn bp bxs`,
                        children: `Connect`
                    })]
                }, t))
            })]
        })]
    })
}

function Qa({
    onGoto: e
}) {
    let {
        data: t
    } = k(), {
        data: n
    } = oe(), {
        data: r
    } = ge();
    if (!t || !n) return (0, X.jsxs)(`div`, {
        className: `screen active`,
        children: [(0, X.jsx)(N, {
            h: 64,
            r: 14,
            style: {
                marginBottom: 14
            }
        }), (0, X.jsx)(N, {
            h: 140,
            r: 16,
            style: {
                marginBottom: 14
            }
        }), (0, X.jsx)(N, {
            h: 160,
            r: 16
        })]
    });
    let i = (n.steps ? ? []).filter(e => e.status !== `completed`),
        a = i[0],
        o = n.progress ? ? 0,
        s = (t.prizes ? ? []).filter(e => e.state === `won` || e.state === `held`),
        c = [{
            l: `Activation`,
            v: `${o}%`,
            s: `setup complete`
        }, {
            l: `Employees`,
            v: (n.company.headcount ? ? 0).toLocaleString(`en-IN`),
            s: `active`
        }, {
            l: `Setup tasks`,
            v: r ? `${r.done}/${r.total}` : `—`,
            s: `completed`
        }, {
            l: `Prizes won`,
            v: `${t.months_won??0} mo`,
            s: `free Payroll OS`
        }];
    return (0, X.jsxs)(`div`, {
        className: `screen active`,
        children: [(0, X.jsx)(Wa, {
            icon: `📈`,
            label: `Activation & analytics`,
            text: i.length > 0 ? (0, X.jsxs)(X.Fragment, {
                children: [`You're at `, (0, X.jsxs)(`b`, {
                    children: [o, `%`]
                }), ` — `, i.length, ` step`, i.length === 1 ? `` : `s`, ` to full activation.`]
            }) : (0, X.jsxs)(X.Fragment, {
                children: [`Fully activated — `, (0, X.jsx)(`b`, {
                    children: t.months_won ? ? 0
                }), ` free months won 🎉`]
            })
        }), (0, X.jsxs)(`div`, {
            className: `onb-card`,
            children: [(0, X.jsxs)(`div`, {
                className: `onb-card-title`,
                children: [`Onboarding telemetry `, (0, X.jsx)(`span`, {
                    className: `onb-card-sub`,
                    children: `— live from your data`
                })]
            }), (0, X.jsx)(`div`, {
                className: `onb-kpi`,
                children: c.map((e, t) => (0, X.jsxs)(`div`, {
                    className: `onb-kpi-tile`,
                    children: [(0, X.jsx)(`div`, {
                        className: `onb-kpi-lbl`,
                        children: e.l
                    }), (0, X.jsx)(`div`, {
                        className: `onb-kpi-val`,
                        children: e.v
                    }), (0, X.jsx)(`div`, {
                        className: `onb-kpi-sub`,
                        children: e.s
                    })]
                }, t))
            })]
        }), (0, X.jsxs)(`div`, {
            className: `onb-grid2`,
            children: [(0, X.jsxs)(`div`, {
                className: `onb-card`,
                children: [(0, X.jsx)(`div`, {
                    className: `onb-card-title`,
                    children: `Prizes won`
                }), (0, X.jsx)(`div`, {
                    children: s.length > 0 ? s.map(e => (0, X.jsx)(Ga, {
                        chip: `🎁`,
                        chipCls: `cp`,
                        t: `${e.title} · ${e.months?`+${e.months} mo`:`1 mo`}`,
                        s: e.condition
                    }, e.key)) : (0, X.jsx)(`div`, {
                        style: {
                            fontSize: 12.5,
                            color: `var(--ink-muted)`
                        },
                        children: `No prizes won yet — finish setup to earn them.`
                    })
                })]
            }), (0, X.jsxs)(`div`, {
                className: `onb-card`,
                children: [(0, X.jsx)(`div`, {
                    className: `onb-card-title`,
                    children: `Recommended next action`
                }), (0, X.jsx)(Wa, {
                    icon: `🎯`,
                    label: `Do this next`,
                    text: a ? (0, X.jsxs)(X.Fragment, {
                        children: [`Complete `, (0, X.jsx)(`b`, {
                            children: a.label
                        }), ` to move toward 100% activation.`]
                    }) : (0, X.jsx)(X.Fragment, {
                        children: `All steps done — run your first live payroll to finish.`
                    }),
                    chips: (0, X.jsx)(`button`, {
                        className: `onb-ai-chip`,
                        onClick: () => e(`aisetup`),
                        children: `Go →`
                    })
                })]
            })]
        }), (0, X.jsxs)(`div`, {
            className: `onb-card`,
            children: [(0, X.jsxs)(`div`, {
                className: `onb-card-title`,
                children: [`Roadmap `, (0, X.jsx)(`span`, {
                    className: `onb-card-sub`,
                    children: `— Onboarding Intelligence (coming soon)`
                })]
            }), (0, X.jsx)(`div`, {
                className: `onb-grid2`,
                children: Wt.map((e, t) => (0, X.jsxs)(`div`, {
                    className: `onb-road-item`,
                    children: [(0, X.jsx)(`div`, {
                        className: `onb-road-t`,
                        children: e.t
                    }), (0, X.jsx)(`div`, {
                        className: `onb-road-d`,
                        children: e.d
                    })]
                }, t))
            })]
        })]
    })
}

function $a() {
    let {
        data: e,
        isLoading: t,
        isError: n,
        refetch: i,
        isFetching: a
    } = oe(), {
        tab: o,
        step: s,
        setSearch: c
    } = Rt(), l = r({
        strict: !1
    }).tab, u = !!Ue();
    (0, Y.useEffect)(() => {
        !l && u && c({
            tab: `aisetup`,
            step: s
        }, {
            replace: !0
        })
    }, [l, u]);
    let d = (t, n) => {
        c({
            tab: t,
            step: n === void 0 ? void 0 : S(x(e ? .steps), n)
        })
    };
    return !e && n ? (0, X.jsx)(`div`, {
        className: `role-panel active`,
        style: {
            padding: 24
        },
        children: (0, X.jsxs)(`div`, {
            className: `onb-card`,
            role: `alert`,
            style: {
                maxWidth: 520
            },
            children: [(0, X.jsx)(`div`, {
                className: `onb-card-title`,
                children: `Couldn't load your setup`
            }), (0, X.jsx)(`div`, {
                className: `onb-card-sub`,
                style: {
                    marginBottom: 10
                },
                children: `The onboarding status didn't load. Your data is safe — try again.`
            }), (0, X.jsx)(`button`, {
                className: `btn bp bsm`,
                disabled: a,
                onClick: () => void i(),
                children: a ? `Retrying…` : `Retry`
            })]
        })
    }) : t || !e ? (0, X.jsxs)(`div`, {
        className: `role-panel active`,
        style: {
            padding: 24
        },
        children: [(0, X.jsx)(N, {
            h: 24,
            w: `25%`,
            style: {
                marginBottom: 18
            }
        }), (0, X.jsx)(N, {
            h: 100,
            r: 14,
            style: {
                marginBottom: 14
            }
        }), (0, X.jsx)(N, {
            h: 200,
            r: 14
        })]
    }) : (0, X.jsxs)(`div`, {
        className: `role-panel active`,
        id: `o22-admin`,
        children: [(0, X.jsxs)(`div`, {
            className: `onb-hdr`,
            children: [(0, X.jsxs)(`div`, {
                className: `onb-hdr-top`,
                children: [(0, X.jsxs)(`div`, {
                    className: `onb-title`,
                    children: [(0, X.jsx)(`h2`, {
                        children: `Onboarding`
                    }), (0, X.jsx)(`span`, {
                        className: `onb-pill`,
                        children: `Setup OS`
                    }), (0, X.jsx)(`div`, {
                        style: {
                            marginLeft: 8
                        },
                        children: (0, X.jsx)(`p`, {
                            children: `From signup to your first payslip — in minutes, not weeks.`
                        })
                    })]
                }), (0, X.jsx)(`div`, {
                    className: `onb-hdr-actions`,
                    children: (0, X.jsx)(`button`, {
                        className: `btn bp bsm`,
                        onClick: () => d(`aisetup`),
                        children: `Resume setup →`
                    })
                })]
            }), (0, X.jsx)(`div`, {
                className: `onb-subtabs`,
                children: Gt.map(e => (0, X.jsx)(`button`, {
                    className: p(`onb-stab`, `onb-rich`, e.key === `aisetup` && `aisetup`, o === e.key && `active`),
                    onClick: () => d(e.key),
                    children: e.label
                }, e.key))
            })]
        }), o === `setup` && (0, X.jsx)(Ka, {}), o === `aisetup` && (0, X.jsx)(wa, {
            embedded: !0,
            step: s,
            onStepChange: (e, t) => c({
                tab: `aisetup`,
                step: e
            }, t)
        }), o === `hub` && (0, X.jsx)(qa, {
            onGoto: d
        }), o === `journey` && (0, X.jsx)(Ja, {}), o === `guided` && (0, X.jsx)(Ya, {}), o === `rewards` && (0, X.jsx)(Ha, {}), o === `company` && (0, X.jsx)(Xa, {}), o === `integrations` && (0, X.jsx)(Za, {}), o === `activation` && (0, X.jsx)(Qa, {
            onGoto: d
        })]
    })
}

function eo() {
    let {
        role: e
    } = u();
    return (0, X.jsx)(`div`, {
        id: `view-onboarding-22`,
        className: `view active`,
        children: e === `admin` || e === `ceo` ? (0, X.jsx)(Tt, {
            children: (0, X.jsx)($a, {})
        }) : (0, X.jsxs)(`div`, {
            className: `role-panel active`,
            children: [(0, X.jsx)(`div`, {
                className: `onb-hdr`,
                children: (0, X.jsx)(`div`, {
                    className: `onb-hdr-top`,
                    children: (0, X.jsxs)(`div`, {
                        className: `onb-title`,
                        children: [(0, X.jsx)(`h2`, {
                            children: `Onboarding`
                        }), (0, X.jsx)(`span`, {
                            className: `onb-pill`,
                            children: `Setup OS`
                        })]
                    })
                })
            }), (0, X.jsx)(`div`, {
                className: `screen active`,
                children: (0, X.jsxs)(`div`, {
                    className: `onb-card`,
                    style: {
                        margin: `auto`,
                        maxWidth: 520,
                        textAlign: `center`
                    },
                    children: [(0, X.jsx)(`div`, {
                        style: {
                            fontSize: 40,
                            marginBottom: 8
                        },
                        children: `🧭`
                    }), (0, X.jsx)(`div`, {
                        style: {
                            fontSize: 15,
                            fontWeight: 700,
                            marginBottom: 6
                        },
                        children: `Setup is run by your HR admin`
                    }), (0, X.jsx)(`div`, {
                        style: {
                            fontSize: 12.5,
                            color: `var(--ink-muted)`
                        },
                        children: `Company onboarding is configured by the HR/admin team. You'll get your workspace once setup is complete.`
                    })]
                })
            })]
        })
    })
}
export {
    eo as component
};