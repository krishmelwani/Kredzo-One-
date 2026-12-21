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
    p as r
} from "./useQuery-DNYBQ5CA.js";
import {
    t as i
} from "./useMutation-BkznPyBG.js";
import {
    n as a,
    s as o,
    t as s
} from "./client-CDgxSnfv.js";
import {
    M as c
} from "./useAuth-DkEkuI-s.js";
import {
    n as l,
    r as u,
    t as d
} from "./undo-2-BDXje-m4.js";
import {
    t as f
} from "./check-C-6R51ME.js";
import {
    t as p
} from "./loader-circle-DSZgiCSc.js";
import {
    t as m
} from "./minus-sHOnnSfS.js";
import {
    t as h
} from "./triangle-alert-H5981UVF.js";
import {
    t as g
} from "./x-CKrXo3m_.js";
import {
    a as _
} from "./flags-cTElMGO7.js";
import "./flags-NQsAO1qb.js";
import {
    er as v,
    tr as y
} from "./index-BxvwRR6o.js";
import {
    t as b
} from "./address-form-2bZzZrFx.js";
import {
    D as x,
    E as S,
    T as C,
    U as ee,
    V as w,
    d as T,
    f as te,
    l as E,
    m as D,
    t as ne,
    u as re
} from "./use-run-refresh-BZ-TEcMQ.js";
var O = e(t(), 1),
    ie = `.support-trigger`;

function ae() {
    return typeof document > `u` ? null : document.querySelector(ie)
}

function oe() {
    typeof window > `u` || (window.__kredilyCopilot = !0, document.querySelectorAll(`${ie}, .support-panel`).forEach(e => e.remove()))
}

function se() {
    let e = _(`copilot`),
        t = x(e => e.setOpen),
        [n, r] = (0, O.useState)(() => !!ae());
    return (0, O.useEffect)(() => {
        if (e || n) return;
        if (ae()) {
            r(!0);
            return
        }
        let t = new MutationObserver(() => {
            ae() && (r(!0), t.disconnect())
        });
        return t.observe(document.body, {
            childList: !0,
            subtree: !0
        }), () => t.disconnect()
    }, [e, n]), {
        available: e || n,
        open: () => {
            if (e) {
                t(!0);
                return
            }
            ae() ? .click()
        }
    }
}
var ce = {
        image: {
            exts: [`jpg`, `jpeg`, `png`],
            maxBytes: 5 * 1024 * 1024,
            label: `image`,
            icon: `🖼`
        },
        sheet: {
            exts: [`xlsx`, `xls`, `csv`],
            maxBytes: 10 * 1024 * 1024,
            label: `spreadsheet`,
            icon: `📊`
        },
        document: {
            exts: [`pdf`, `docx`],
            maxBytes: 10 * 1024 * 1024,
            label: `document`,
            icon: `📄`
        }
    },
    le = {
        "image/jpeg": `image`,
        "image/png": `image`
    },
    ue = Object.values(ce).flatMap(e => e.exts.map(e => `.${e}`)).join(`,`);

function de(e) {
    let t = e.lastIndexOf(`.`);
    return t >= 0 ? e.slice(t + 1).toLowerCase() : ``
}

function fe(e) {
    let t = de(e.name || ``);
    for (let [e, n] of Object.entries(ce))
        if (n.exts.includes(t)) return e;
    return le[e.type] ? ? null
}

function pe(e) {
    let t = fe(e);
    if (!t) return `Kai takes images (JPEG, PNG), spreadsheets (XLSX, XLS, CSV) and documents (PDF, DOCX).`;
    let n = ce[t];
    return e.size > n.maxBytes ? `${/^[aeiou]/i.test(n.label)?`An`:`A`} ${n.label} must be under ${Math.round(n.maxBytes/1024/1024)} MB.` : null
}

function me(e) {
    return e < 1024 ? `${e} B` : e < 1024 * 1024 ? `${Math.max(1,Math.round(e/1024))} KB` : `${(e/1024/1024).toFixed(1)} MB`
}
var he = class extends Error {
    code;
    constructor(e, t) {
        super(e), this.code = t
    }
};
async function ge(e, t) {
    let n = new FormData;
    n.append(`file`, e), t && n.append(`conversation_id`, t);
    let r = await fetch(`/ai/chat/attachments/`, {
        method: `POST`,
        credentials: `include`,
        headers: {
            "X-CSRFToken": w()
        },
        body: n
    });
    if (!r.ok) {
        let e = await r.json().catch(() => ({})),
            t = typeof e.error == `string` ? e.error : ``;
        throw r.status === 401 && window.dispatchEvent(new CustomEvent(s)), new he(r.status === 401 || r.status === 403 ? `Your session expired — refresh and sign in again.` : r.status >= 500 ? `Upload failed — try again.` : typeof e.message == `string` && e.message ? e.message : `Upload failed — try again.`, t)
    }
    return (await r.json()).data
}
var _e = `kai:undo-stack`;

function ve() {
    try {
        let e = sessionStorage.getItem(_e);
        return e ? JSON.parse(e) : {
            seq: 0,
            entries: []
        }
    } catch {
        return {
            seq: 0,
            entries: []
        }
    }
}

function ye(e) {
    try {
        sessionStorage.setItem(_e, JSON.stringify(e))
    } catch {}
}
var be = null;

function xe(e) {
    be = e
}
var Se = e => ({
        id: e.id,
        label: e.label,
        section: e.section,
        undo: () => {
            be ? .(e.screen, e.snap)
        }
    }),
    Ce = typeof window < `u` ? ve() : {
        seq: 0,
        entries: []
    },
    we = Math.max(Ce.seq, Date.now()),
    Te = c((e, t) => ({
        stack: Ce.entries.map(Se),
        push: (t, n, r, i) => {
            let a = ++we;
            e(e => ({
                stack: [...e.stack.slice(-19), {
                    id: a,
                    label: t,
                    section: r,
                    undo: n
                }]
            }));
            let o = ve();
            return ye({
                seq: we,
                entries: i ? [...o.entries.slice(-19), {
                    id: a,
                    label: t,
                    section: r,
                    ...i
                }] : o.entries
            }), typeof window < `u` && window.dispatchEvent(new CustomEvent(`kai:undo-available`, {
                detail: {
                    changeId: String(a),
                    section: r
                }
            })), a
        },
        undoLast: () => {
            let e = t().stack[t().stack.length - 1];
            return e ? t().undoById(e.id) : null
        },
        undoLastIn: e => {
            let n = [...t().stack].reverse().find(t => t.section === e);
            return n ? t().undoById(n.id) : null
        },
        undoById: n => {
            let r = t().stack.find(e => e.id === n);
            if (!r) return null;
            e(e => ({
                stack: e.stack.filter(e => !(e.section === r.section && e.id >= n))
            }));
            let i = ve();
            return ye({
                seq: we,
                entries: i.entries.filter(e => !(e.section === r.section && e.id >= n))
            }), r.undo(), r.label
        },
        clear: () => {
            e({
                stack: []
            }), ye({
                seq: we,
                entries: []
            })
        }
    }));
typeof window < `u` && window.addEventListener(`kai:undo`, e => {
    let t = Number(e.detail ? .changeId);
    Number.isFinite(t) && Te.getState().undoById(t) === null && console.info(`[kai undo] change`, t, `is no longer undoable`)
});
var Ee = {
    company_confirm: `company`,
    employees_saved: `employees`,
    payroll_approved: `payroll`
};
typeof window < `u` && window.addEventListener(`kai:left-action`, e => {
    let t = Ee[e.detail ? .kind ? ? ``];
    if (!t) return;
    Te.setState(e => ({
        stack: e.stack.filter(e => e.section !== t)
    }));
    let n = ve();
    ye({
        seq: n.seq,
        entries: n.entries.filter(e => e.section !== t)
    })
});
var k = n(),
    De = {
        size: 14,
        strokeWidth: 2,
        absoluteStrokeWidth: !0,
        "aria-hidden": !0
    };

function Oe({
    status: e
}) {
    if (e === `running` || e === `queued`) return (0, k.jsx)(`span`, {
        className: `kar-mark kar-spin`,
        role: `img`,
        "aria-label": Ae[e],
        children: (0, k.jsx)(p, { ...De
        })
    });
    let t = e === `done` ? f : e === `failed` ? g : e === `skipped` ? m : h;
    return (0, k.jsx)(`span`, {
        className: `kar-mark ${e}`,
        role: `img`,
        "aria-label": Ae[e],
        children: (0, k.jsx)(t, { ...De
        })
    })
}

function ke({
    items: e
}) {
    return (0, k.jsx)(`ul`, {
        className: `kar-bul`,
        children: e.map((e, t) => (0, k.jsxs)(`li`, {
            children: [(0, k.jsx)(`b`, {
                children: e.b
            }), e.t]
        }, `${e.b}-${t}`))
    })
}
var Ae = {
    done: `Done`,
    partial: `Partly done`,
    failed: `Failed`,
    skipped: `Skipped`,
    running: `Working`,
    queued: `Queued`
};

function je({
    status: e,
    title: t,
    rows: n = [],
    text: r,
    bullets: i,
    note: a,
    onUndo: o,
    undone: s = !1,
    timestamp: c,
    compact: m = !1,
    icon: g,
    progress: _,
    tiles: v,
    facts: y,
    warn: b,
    diff: x,
    next: S,
    children: C
}) {
    return m ? (0, k.jsxs)(`div`, {
        className: `kar-line ${e}`,
        role: `status`,
        children: [(0, k.jsx)(Oe, {
            status: e
        }), (0, k.jsx)(`span`, {
            className: `kar-line-t`,
            children: t
        })]
    }) : (0, k.jsxs)(`div`, {
        className: `kar ${e}${s?` undone`:``}${x?` kar-edit`:``}`,
        role: `group`,
        "aria-label": t || r,
        children: [!x && t && (0, k.jsxs)(`div`, {
            className: `kar-h`,
            children: [g ? (0, k.jsx)(`span`, {
                className: `kar-icon`,
                "aria-hidden": `true`,
                children: g
            }) : (0, k.jsx)(Oe, {
                status: s ? `skipped` : e
            }), (0, k.jsx)(`b`, {
                className: `kar-t`,
                children: t
            }), o && !s && !x && (0, k.jsxs)(`button`, {
                type: `button`,
                className: `kar-undo`,
                onClick: o,
                children: [(0, k.jsx)(d, {
                    size: 12,
                    strokeWidth: 2,
                    "aria-hidden": `true`
                }), `Undo`]
            }), s && !x && (0, k.jsx)(`span`, {
                className: `kar-undone`,
                children: `Undone`
            })]
        }), r && (0, k.jsx)(`p`, {
            className: `kar-p`,
            children: r
        }), x && (0, k.jsxs)(`div`, {
            className: `kar-diff`,
            children: [(0, k.jsx)(l, {
                size: 13,
                strokeWidth: 2,
                "aria-hidden": `true`
            }), x.before && (0, k.jsx)(`s`, {
                className: `kar-b`,
                children: x.before
            }), x.before && (0, k.jsx)(u, {
                size: 13,
                strokeWidth: 2,
                "aria-hidden": `true`,
                className: `kar-arrow`
            }), (0, k.jsx)(`b`, {
                children: x.after
            })]
        }), x && (0, k.jsxs)(`div`, {
            className: `kar-diff-f`,
            children: [o && !s && (0, k.jsxs)(`button`, {
                type: `button`,
                className: `kar-undo-b`,
                onClick: o,
                children: [(0, k.jsx)(d, {
                    size: 13,
                    strokeWidth: 2,
                    "aria-hidden": `true`
                }), `Undo`]
            }), (0, k.jsx)(`span`, {
                className: `kar-note`,
                children: s ? `Undone` : a ? ? `Updated in your setup`
            })]
        }), v && v.length > 0 && (0, k.jsx)(`div`, {
            className: `kar-tiles`,
            style: {
                gridTemplateColumns: `repeat(${v.length}, 1fr)`
            },
            children: v.map((e, t) => e.onClick ? (0, k.jsxs)(`button`, {
                type: `button`,
                className: `kar-tile`,
                onClick: e.onClick,
                children: [(0, k.jsx)(`b`, {
                    children: e.v
                }), (0, k.jsx)(`small`, {
                    children: e.l
                })]
            }, t) : (0, k.jsxs)(`div`, {
                className: `kar-tile`,
                children: [(0, k.jsx)(`b`, {
                    children: e.v
                }), (0, k.jsx)(`small`, {
                    children: e.l
                })]
            }, t))
        }), y && y.length > 0 && (0, k.jsx)(`dl`, {
            className: `kar-facts`,
            children: y.map((e, t) => (0, k.jsxs)(`div`, {
                children: [(0, k.jsx)(`dt`, {
                    children: e.l
                }), (0, k.jsx)(`dd`, {
                    children: e.v
                })]
            }, `${e.l}-${t}`))
        }), b && (0, k.jsxs)(`div`, {
            className: `kar-warn`,
            role: `note`,
            children: [(0, k.jsx)(h, {
                size: 14,
                strokeWidth: 2,
                "aria-hidden": `true`
            }), (0, k.jsx)(`div`, {
                children: b
            })]
        }), i && i.length > 0 && (0, k.jsx)(ke, {
            items: i
        }), n.length > 0 && (0, k.jsx)(`ul`, {
            className: `kar-rows`,
            children: n.map((e, t) => (0, k.jsxs)(`li`, {
                className: e.state ? `kar-step ${e.state}` : void 0,
                children: [e.state && (0, k.jsx)(`span`, {
                    className: `kar-step-ic`,
                    "aria-hidden": `true`,
                    children: e.state === `done` ? (0, k.jsx)(f, {
                        size: 12,
                        strokeWidth: 2.25,
                        absoluteStrokeWidth: !0
                    }) : e.state === `running` ? (0, k.jsx)(p, {
                        size: 12,
                        strokeWidth: 2,
                        absoluteStrokeWidth: !0
                    }) : null
                }), (0, k.jsx)(`span`, {
                    className: `kar-l`,
                    children: e.label
                }), (e.value || e.before) && (0, k.jsxs)(`span`, {
                    className: `kar-v`,
                    children: [e.before && (0, k.jsx)(`s`, {
                        className: `kar-b`,
                        children: e.before
                    }), e.before && (0, k.jsx)(`span`, {
                        className: `kar-arrow`,
                        role: `img`,
                        "aria-label": `changed to`,
                        children: (0, k.jsx)(u, {
                            size: 12,
                            strokeWidth: 2,
                            "aria-hidden": `true`
                        })
                    }), e.value && (0, k.jsx)(`span`, {
                        children: e.value
                    })]
                })]
            }, `${e.label}-${t}`))
        }), _ && _.total > 0 && (0, k.jsxs)(`div`, {
            className: `kar-prog`,
            role: `progressbar`,
            "aria-valuemin": 0,
            "aria-valuemax": _.total,
            "aria-valuenow": _.done,
            children: [(0, k.jsx)(`span`, {
                className: `kar-prog-bar`,
                children: (0, k.jsx)(`i`, {
                    style: {
                        width: `${Math.min(100,_.done/_.total*100)}%`
                    }
                })
            }), (0, k.jsxs)(`span`, {
                className: `kar-prog-t`,
                children: [_.done, ` of `, _.total]
            })]
        }), (a || c) && !x && (0, k.jsxs)(`span`, {
            className: `kar-note`,
            children: [a, a && c ? ` · ` : ``, c]
        }), S && (0, k.jsx)(`div`, {
            className: `ko-msg-a kar-next`,
            children: S
        }), C]
    })
}
var A = c(() => ({
    employees: null,
    payroll: null,
    live: null,
    result: null,
    retryPending: !1,
    showFailed: !1,
    awaitingGo: !1,
    runEnded: !1,
    goingPayroll: !1,
    pastEmployees: !1,
    importAdded: {},
    notAdded: null,
    endedRuns: []
}));

function Me(e) {
    let t = A.getState();
    Object.entries(e).every(([e, n]) => t[e] === n) || A.setState(e)
}

function Ne(e) {
    let t = A.getState().endedRuns;
    t.includes(e) || A.setState({
        endedRuns: [...t, e]
    })
}
var Pe = null;

function Fe(e) {
    Pe && Pe !== e && Ne(Pe), Pe = e
}
var Ie = [{
        key: `match`,
        label: `Pick columns`
    }, {
        key: `review`,
        label: `Check rows`
    }, {
        key: `add`,
        label: `Add employees`
    }],
    Le = [{
        key: `settings`,
        label: `Settings`
    }, {
        key: `structures`,
        label: `Salaries`
    }, {
        key: `approve`,
        label: `Approve`
    }],
    Re;
typeof window < `u` && window.addEventListener(`kai:left-action`, e => {
    let t = e.detail;
    !t ? .summary || t.kind === `mapping_changed` || t.kind === `edit` || (A.setState({
        result: t.summary
    }), Re && clearTimeout(Re), Re = setTimeout(() => A.setState({
        result: null
    }), 12e3))
});
var j = `First Name`,
    ze = `Last Name`,
    Be = `Official Email ID`,
    Ve = `Contact Number`,
    He = [j, ze, Be, Ve, `Department`, `Designation`, `Date of Joining(DD/MM/YYYY)`, `Gender`],
    Ue = `Employee ID.First Name.Middle Name.Last Name.Department.Designation.Date of Joining(DD/MM/YYYY).DOB(DD/MM/YYYY).Employee Status.Contact Number.Grade.Official Email ID.Gender.Pan Card.Annual CTC.Work Location.Employee Type.Probation Period.Reporting Manager(Emp ID/Email ID).Aadhaar Card.Emergency Contact Name.Emergency Contact Number.Relation.Bank.Branch.City.IFSC.Account Number.New Employee ID`.split(`.`),
    M = e => e.toLowerCase().replace(/[^a-z0-9]/g, ``),
    We = [`Date of Joining(DD/MM/YYYY)`, `Date of Joining`, `DOJ`],
    Ge = [`Date of Birth`, `DOB(DD/MM/YYYY)`, `DOB`],
    Ke = [`Employee ID`, `Emp Id`, `Emp ID`, `Employee Number`, `Emp No`],
    qe = [`Work Location`, `Location`],
    Je = [`Annual CTC`, `CTC (Annual)`, `CTC`],
    Ye = {
        firstname: [j],
        name: [j],
        middlename: [`Middle Name`],
        lastname: [ze],
        surname: [ze],
        officialemail: [Be],
        officialemailid: [Be],
        email: [Be],
        emailid: [Be],
        phonenumber: [Ve],
        phone: [Ve],
        contactnumber: [Ve],
        mobile: [Ve],
        contact: [Ve],
        employeenumber: Ke,
        employeeid: Ke,
        empid: Ke,
        empno: Ke,
        department: [`Department`],
        designation: [`Designation`],
        grade: [`Grade`],
        dateofjoin: We,
        dateofjoining: We,
        doj: We,
        joiningdate: We,
        dateofbirth: Ge,
        dob: Ge,
        birthdate: Ge,
        worklocation: qe,
        location: qe,
        employeetype: [`Employee Type`],
        annualctc: Je,
        ctc: Je,
        gender: [`Gender`],
        basic: [`Basic`],
        hra: [`HRA`],
        conveyance: [`Conveyance`],
        medical: [`Medical`],
        lta: [`LTA`],
        otherallowance: [`Other Allowance`],
        specialallowance: [`Other Allowance`]
    },
    Xe = {
        middlename: `Middle Name`,
        employeenumber: `Employee ID`,
        employeeid: `Employee ID`,
        empid: `Employee ID`,
        dateofbirth: `DOB(DD/MM/YYYY)`,
        dob: `DOB(DD/MM/YYYY)`,
        grade: `Grade`,
        worklocation: `Work Location`,
        location: `Work Location`,
        employeetype: `Employee Type`,
        annualctc: `Annual CTC`,
        ctc: `Annual CTC`,
        basic: `Basic`,
        hra: `HRA`,
        conveyance: `Conveyance`,
        medical: `Medical`,
        lta: `LTA`,
        otherallowance: `Other Allowance`,
        specialallowance: `Other Allowance`
    };

function Ze(e) {
    return Xe[M(e)] ? ? null
}

function Qe(e, t) {
    let n = M(e),
        r = t.find(e => M(e) === n);
    if (r) return r;
    for (let e of Ye[n] ? ? []) {
        let n = M(e),
            r = t.find(e => M(e) === n) ? ? t.find(e => M(e).startsWith(n));
        if (r) return r
    }
    return null
}
var $e = /^[^\s@,;]+@[^\s@,;]+\.[A-Za-z]{2,}$/,
    et = /^\+?\d[\d\s-]{7,13}\d$/;

function tt(e, t) {
    return t ? e === `Official Email ID` && !$e.test(t) ? `"${t}" is not a valid email.` : e === `Contact Number` && !et.test(t) ? `"${t}" is not a valid phone number.` : null : null
}
var nt = (e, t) => (e.values[t] ? ? ``).trim();

function rt(e) {
    return [nt(e, j), nt(e, `Last Name`)].filter(Boolean).join(` `)
}

function it(e) {
    let t = [];
    for (let n of e) {
        let e = !nt(n, j),
            r = !nt(n, `Official Email ID`) && !nt(n, `Contact Number`);
        (e || r) && t.push({
            row: n.row,
            name: rt(n),
            missingName: e,
            missingContact: r
        })
    }
    return t
}

function at(e) {
    let t = it(e)[0];
    return t ? t.missingName ? {
        pending: {
            row: t.row,
            field: `first_name`
        },
        text: `The person in row ${t.row} has no first name yet — what is it?`
    } : {
        pending: {
            row: t.row,
            field: `official_email`
        },
        text: `${t.name||`Row ${t.row}`}: I need an official email or a phone number. What is it?`
    } : null
}

function ot(e) {
    return e.length === 0 || it(e).length > 0
}

function st(e, t, n) {
    let r = it(e).find(e => e.row === t);
    return r ? n === `First Name` ? r.missingName : n === `Official Email ID` || n === `Contact Number` ? r.missingContact : !1 : !1
}
var ct = new Set([`skip`, `no`, `nope`, `later`, `none`, `na`, `n/a`, `nothing`, `idk`, `dont know`, `don't know`, `not now`]),
    lt = new Set([`official_email`, `phone_number`]),
    ut = new Set([`first_name`, `last_name`, `department`, `designation`]),
    dt = {
        firstname: `first_name`,
        name: `first_name`,
        lastname: `last_name`,
        surname: `last_name`,
        email: `official_email`,
        emailid: `official_email`,
        officialemail: `official_email`,
        officialemailid: `official_email`,
        phone: `phone_number`,
        phonenumber: `phone_number`,
        mobile: `phone_number`,
        contact: `phone_number`,
        contactnumber: `phone_number`,
        department: `department`,
        designation: `designation`
    },
    ft = e => e.toLowerCase().replace(/[^a-z0-9]/g, ``);

function pt(e, t) {
    if (!t) return null;
    let n = e.trim();
    if (!n || n.endsWith(`?`)) return null;
    let r = (e, n) => ({
        ops: [{
            op: `set`,
            row: t.row,
            field: e,
            value: n
        }]
    });
    if (lt.has(t.field)) {
        let e = n.replace(/[.\s]+$/, ``);
        if ($e.test(e)) return r(`official_email`, e);
        if (et.test(e)) return r(`phone_number`, e.replace(/\s+/g, ` `))
    }
    if (ct.has(n.toLowerCase().replace(/[.!]+$/, ``))) return {
        skip: !0
    };
    let i = /^(?:the\s+|his\s+|her\s+|their\s+)?([a-z][a-z _-]{1,24}?)\s+(?:is|=|:)\s+(.+)$/i.exec(n);
    if (i) {
        let e = dt[ft(i[1])];
        if (e && e === t.field) {
            let t = i[2].trim().replace(/[.\s]+$/, ``);
            return e === `official_email` && !$e.test(t) || e === `phone_number` && !et.test(t) ? null : r(e, t)
        }
        return null
    }
    if (ut.has(t.field) && /^[^\d,@:;]+$/.test(n)) {
        let e = n.replace(/[.!]+$/, ``).split(/\s+/).filter(Boolean);
        if (e.length >= 1 && e.length <= 3) return r(t.field, e.join(` `))
    }
    return null
}
var mt = c((e, t) => ({
    keys: {},
    flash: (n, r = 1800) => {
        if (!n.length) return;
        let i = Date.now();
        e(e => ({
            keys: { ...e.keys,
                ...Object.fromEntries(n.map(e => [e, i]))
            }
        })), setTimeout(() => {
            let r = { ...t().keys
            };
            for (let e of n) r[e] === i && delete r[e];
            e({
                keys: r
            })
        }, r)
    }
}));

function ht(e) {
    mt.getState().flash(e)
}
var gt = (e, t) => `emp:${e}:${t}`;

function _t(e) {
    if (typeof document > `u`) return !1;
    let t = document.querySelector(`[data-kai-key="${CSS.escape(e)}"]`);
    if (!t) return !1;
    if (t.scrollIntoView({
            block: `center`,
            behavior: `smooth`
        }), ht([e]), !document.getElementById(`kai-show-me-css2`)) {
        let e = document.createElement(`style`);
        e.id = `kai-show-me-css2`, e.textContent = `@keyframes kaiShowMe{0%{box-shadow:0 0 0 0 rgba(124,58,237,.45)}100%{box-shadow:0 0 0 10px rgba(124,58,237,0)}}.kai-show-me{outline:2px solid #8B5CF6 !important;outline-offset:3px;border-radius:14px;animation:kaiShowMe 1.1s ease-out 2}`, document.head.appendChild(e)
    }
    return t.classList.remove(`kai-show-me`), t.offsetWidth, t.classList.add(`kai-show-me`), window.setTimeout(() => t.classList.remove(`kai-show-me`), 2600), !0
}

function vt() {
    return mt(e => Object.keys(e.keys).join(``))
}
var yt = [`add`, `set`, `delete`, `ask`, `save`],
    bt = {
        employees_preview: yt,
        describe: yt,
        company: [`add_item`, `rename_item`, `remove_item`, `set_days_off`, `set_attendance`, `add_leave_type`, `remove_leave_type`, `set_leave`, `set_location_address`, `confirm`, `ask`],
        payroll_settings: [`set_setting`, `set_pay_cycle`, `add_employee_salary`, `confirm`, `ask`],
        payroll_preview: [`update_employee`, `delete_component`, `add_employee_salary`, `remove_employee_salary`, `set_setting`, `set_pay_cycle`, `ask`],
        employees_map: [`set_mapping`, `ignore_column`, `confirm`, `ask`],
        employees_add: [`save`, `ask`],
        invites: [`ask`],
        step_done: [`ask`]
    },
    xt = new Set([`confirm_step`, `skip_step`]),
    St = new Set([`save`, `confirm`]),
    Ct = {
        pf_enabled: `PF`,
        pf_formula: `PF contribution formula`,
        pf_fixed_amount: `PF fixed amount`,
        pf_custom_components: `Custom PF formula components`,
        pf_percent: `Custom PF formula percent`,
        esi_enabled: `ESI`,
        pt_enabled: `Professional Tax`,
        da_enabled: `Dearness Allowance`,
        is_gross_based: `Salary based on`,
        pay_cycle_start: `Pay cycle start day`,
        pay_cycle_end: `Pay cycle end day`
    };

function wt(e, t) {
    let n = Ct[e] ? ? e.replace(/_/g, ` `);
    return e === `is_gross_based` ? `${n} ${t===!0?`Gross`:`CTC`}.` : typeof t == `boolean` ? `${n} turned ${t?`on`:`off`}.` : Array.isArray(t) ? `${n} set to ${t.map(e=>e&&typeof e==`object`&&`name`in e?String(e.name):String(e)).join(` + `)}.` : `${n} set to ${String(t)}.`
}
var N = [`mon`, `tue`, `wed`, `thu`, `fri`, `sat`, `sun`],
    P = {
        mon: `Monday`,
        tue: `Tuesday`,
        wed: `Wednesday`,
        thu: `Thursday`,
        fri: `Friday`,
        sat: `Saturday`,
        sun: `Sunday`
    };

function Tt(e) {
    let t = N.filter(t => e.includes(t)).map(e => P[e]);
    return t.length === 0 ? `No weekly off.` : t.length === 1 ? `Weekly off: ${t[0]} only.` : `Weekly off: ${t.slice(0,-1).join(`, `)} and ${t[t.length-1]}.`
}

function Et(e) {
    let t = String(e ? ? ``).trim().toLowerCase();
    return [`2`, `working`, `work`, `full`, `full_day`, `on`].includes(t) ? `2` : [`1`, `half`, `half_day`, `halfday`].includes(t) ? `1` : [`0`, `off`, `holiday`, `weekly_off`, `leave`].includes(t) ? `0` : null
}

function Dt(e) {
    let t = N.filter((t, n) => e.every(e => e[n] === `0`)).map(e => P[e]),
        n = N.filter((t, n) => e.every(e => e[n] === `1`)).map(e => P[e]),
        r = N.filter((t, n) => !e.every(e => e[n] === `1`) && e.some(e => e[n] === `1`)).map(e => P[e]),
        i = e => e.length <= 1 ? e.join(``) : `${e.slice(0,-1).join(`, `)} and ${e[e.length-1]}`;
    return [t.length ? `Weekly off: ${i(t)}${t.length===1?` only`:``}` : `No full day off every week`, n.length ? `${i(n)} ${n.length===1?`is a half day`:`are half days`}` : ``, r.length ? `half day on some ${i(r.map(e=>`${e}s`))}` : ``].filter(Boolean).join(` · `) + `.`
}
var F = e => typeof e == `string` && e.trim() !== ``,
    I = e => typeof e == `string` ? e.trim() : e == null ? `` : String(e).trim();

function L(e, t) {
    if (!e) throw Error(t)
}

function Ot(e, t) {
    let n = e => {
            let n = Qe(e, t.columns());
            if (n) return n;
            let r = t.mode === `describe` && t.addColumn ? Ze(e) : null;
            return r ? (t.addColumn(r), r) : null
        },
        r = () => t.rows().length;
    switch (e.op) {
        case `add`:
            {
                L(t.mode !== `describe` || r() < 500, `This table holds up to 500 people. For a bigger team, upload your sheet instead`);
                let i = e.fields;L(i && typeof i == `object` && !Array.isArray(i), ``);
                let a = {},
                    o = [];
                for (let [e, t] of Object.entries(i)) {
                    let r = I(t);
                    if (!r) continue;
                    let i = n(e);
                    if (!i) {
                        o.push(e);
                        continue
                    }
                    let s = tt(i, r);
                    if (s) {
                        o.push(`${e} (${s})`);
                        continue
                    }
                    a[i] = r
                }
                L(Object.keys(a).length > 0, `Nothing to add${o.length?` - unknown or invalid: ${o.join(`, `)}`:``}.`);
                let s = t.addRow(a),
                    c = t.problemsOf ? .(s) ? ? [];
                return {
                    mutated: !0,
                    message: `Added ${kt(t,s)}${o.length?` (couldn't use: ${o.join(`, `)})`:``}.${c.length?` Row ${s}: ${c.join(`; `)} — change it before saving.`:``}`,
                    flash: Object.keys(a).map(e => gt(s, e))
                }
            }
        case `set`:
            {
                let i = Number(e.row);L(Number.isInteger(i) && i >= 1 && i <= r(), `There's no row ${String(e.row)} in the table.`),
                L(F(e.field), ``);
                let a = n(e.field);L(a, `"${e.field}" is not a column on this table.`);
                let o = I(e.value),
                    s = tt(a, o);L(!s, s ? ? ``),
                t.setCell(i, a, o);
                let c = t.problemsOf ? .(i) ? ? [];
                return {
                    mutated: !0,
                    message: `${At(kt(t,i),a,o)}${c.length?` Row ${i}: ${c.join(`; `)} — change it before saving.`:``}`,
                    flash: [gt(i, a)]
                }
            }
        case `delete`:
            {
                let n = Number(e.row);L(Number.isInteger(n) && n >= 1 && n <= r(), `There's no row ${String(e.row)} in the table.`);
                let i = kt(t, n);
                return t.deleteRow(n),
                {
                    mutated: !0,
                    message: `Removed ${i} from the table.`
                }
            }
        default:
            throw Error(``)
    }
}

function kt(e, t) {
    let n = e.rows().find(e => e.row === t) ? .values ? ? {};
    return (n[`Full Name`] ? ? ``).trim() || [n[`First Name`], n[`Middle Name`], n[`Last Name`]].map(e => (e ? ? ``).trim()).filter(Boolean).join(` `) || `Row ${t}`
}

function At(e, t, n) {
    let r = jt[t] ? ? t.replace(/\s*\(.*\)\s*$/, ``).toLowerCase();
    return n ? t === `Department` ? `${e} moved to ${n}.` : t === `Designation` ? `${e} is now ${/^[aeiou]/i.test(n)?`an`:`a`} ${n}.` : `${e}: ${r} set to ${n}.` : `${e}: ${r} cleared.`
}
var jt = {
        "First Name": `first name`,
        "Last Name": `last name`,
        "Middle Name": `middle name`,
        "Official Email ID": `email`,
        "Contact Number": `phone`,
        "Employee ID": `employee ID`,
        "Date of Joining(DD/MM/YYYY)": `joining date`,
        "DOB(DD/MM/YYYY)": `date of birth`,
        "Annual CTC": `annual CTC`,
        "Work Location": `work location`,
        "Employee Type": `employee type`
    },
    Mt = {
        department: `department`,
        subDepartment: `sub-department`,
        designation: `designation`,
        grade: `grade`,
        location: `location`
    },
    R = e => Mt[String(e)] ? ? String(e);

function Nt(e, t) {
    switch (e.op) {
        case `add_item`:
            return L(F(e.kind) && F(e.name), ``), t.addItem(e.kind, e.name.trim(), e.parent == null ? null : I(e.parent)), {
                mutated: !0,
                message: e.kind === `subDepartment` && e.parent != null ? `Added ${I(e.name)} as a sub-department of ${I(e.parent)}.` : `Added the ${I(e.name)} ${R(e.kind)}.`,
                flash: [`company:${e.kind}:${I(e.name)}`]
            };
        case `rename_item`:
            return L(F(e.kind) && F(e.from) && F(e.to), ``), t.renameItem(e.kind, e.from.trim(), e.to.trim()), {
                mutated: !0,
                message: `Renamed the ${I(e.from)} ${R(e.kind)} to ${I(e.to)}.`,
                flash: [`company:${e.kind}:${I(e.to)}`]
            };
        case `remove_item`:
            return L(F(e.kind) && F(e.name), ``), t.removeItem(e.kind, e.name.trim()), {
                mutated: !0,
                message: `Removed the ${I(e.name)} ${R(e.kind)}.`
            };
        case `set_days_off`:
            {
                if (Array.isArray(e.grid)) {
                    let n = e.grid.map(e => Array.isArray(e) ? e.map(Et) : []);
                    return L(n.length === 5 && n.every(e => e.length === 7 && e.every(e => e !== null)), `that work week has an odd shape`), t.setWorkWeekGrid(n), {
                        mutated: !0,
                        message: Dt(n),
                        flash: [`company:days_off`]
                    }
                }
                L(Array.isArray(e.days), ``);
                let n = e.days.map(e => I(e).toLowerCase().slice(0, 3));
                return L(n.every(e => N.includes(e)), `those are not days of the week`),
                t.setDaysOff(n),
                {
                    mutated: !0,
                    message: Tt(n),
                    flash: [`company:days_off`]
                }
            }
        case `set_attendance`:
            return L(F(e.field) && e.value !== void 0, ``), t.setAttendance(e.field, e.value), {
                mutated: !0,
                message: `${Ft(e.field)} set to ${String(e.value)}.`,
                flash: [`company:attendance:${e.field}`]
            };
        case `add_leave_type`:
            {
                L(F(e.name), ``);
                let n = Number(e.annual);
                return L(Number.isFinite(n) && n >= 0, `the days a year must be a number`),
                L(F(e.credit_cycle), ``),
                t.addLeaveType(e.name.trim(), n, e.credit_cycle.trim()),
                {
                    mutated: !0,
                    message: `Added ${I(e.name)} — ${n} day${n===1?``:`s`} a year.`,
                    flash: [`company:leave:${I(e.name)}`]
                }
            }
        case `remove_leave_type`:
            return L(F(e.name), ``), t.removeLeaveType(e.name.trim()), {
                mutated: !0,
                message: `Removed ${I(e.name)}.`
            };
        case `set_location_address`:
            {
                L(F(e.name), ``);
                let n = {};
                for (let t of [`address_line_1`, `address_line_2`, `city`, `state`, `country`, `pin`]) e[t] !== void 0 && (n[t] = e[t]);
                return t.setLocationAddress(e.name.trim(), n),
                {
                    mutated: !0,
                    message: `${I(e.name)}'s address: ${[`address_line_1`,`city`,`state`,`pin`].map(e=>n[e]).filter(e=>e!=null&&e!==``).join(`, `)||`updated`}.`,
                    flash: [`company:location:${I(e.name)}`]
                }
            }
        case `set_leave`:
            return L(F(e.name) && F(e.field) && e.value !== void 0, ``), t.setLeave(e.name.trim(), e.field, e.value), {
                mutated: !0,
                message: It(I(e.name), e.field, e.value),
                flash: [`company:leave:${I(e.name)}`]
            };
        default:
            throw Error(``)
    }
}
var Pt = {
        in_time: `Shift start`,
        out_time: `Shift end`,
        grace_minutes: `Grace time`,
        half_day_hours: `Half day`,
        full_day_hours: `Full day`
    },
    Ft = e => Pt[String(e)] ? ? String(e).replace(/_/g, ` `).replace(/^./, e => e.toUpperCase());

function It(e, t, n) {
    return t === `annual` ? `${e} set to ${String(n)} day${Number(n)===1?``:`s`} a year.` : `${e}: ${String(t).replace(/_/g,` `)} set to ${String(n).replace(/_/g,` `)}.`
}
var Lt = e => `${e}${e%10==1&&e!==11?`st`:e%10==2&&e!==12?`nd`:e%10==3&&e!==13?`rd`:`th`}`;

function Rt(e, t) {
    let n = e => e.toLowerCase().replace(/[^a-z0-9]/g, ``),
        r = e => {
            let r = t.fields(),
                i = n(e);
            return r.find(e => n(e.field) === i || n(e.label) === i) ? ? (() => {
                let t = Qe(e, r.map(e => e.field));
                return t ? r.find(e => e.field === t) : void 0
            })() ? ? r.find(e => n(e.label).startsWith(i) || n(e.field).startsWith(i))
        },
        i = e => {
            let r = t.columns(),
                i = n(e);
            return r.find(e => n(e) === i) ? ? r.find(e => n(e).includes(i) || n(e) !== `` && i.includes(n(e)))
        };
    switch (e.op) {
        case `set_mapping`:
            {
                L(F(e.field), `Which field should it fill?`),
                L(F(e.column), `Which column of your sheet?`);
                let n = r(e.field);L(n, `There's no "${e.field}" field to fill — the fields are ${t.fields().map(e=>e.label).join(`, `)}.`);
                let a = i(e.column);
                return L(a, `Your sheet has no "${e.column}" column — it has ${t.columns().join(`, `)}.`),
                t.setMapping(n.field, a),
                {
                    mutated: !0,
                    message: `${n.label} now reads the "${a}" column.`,
                    flash: [`map:${n.field}`]
                }
            }
        case `ignore_column`:
            {
                let n = F(e.column) ? e.column : F(e.field) ? e.field : ``;L(n, `Which column should be left out?`);
                let a = i(n),
                    o = (a ? t.fields().find(e => e.column === a) : void 0) ? ? r(n);L(o && o.column, `Nothing reads "${n}" now — it is already left out.`);
                let s = o.column;
                return t.setMapping(o.field, ``),
                {
                    mutated: !0,
                    message: `The "${s}" column won't be used — ${o.label} is left empty.`,
                    flash: [`map:${o.field}`]
                }
            }
        default:
            throw Error(``)
    }
}

function zt(e, t) {
    switch (e.op) {
        case `set_setting`:
            return L(F(e.key) && e.value !== void 0, ``), t.setSetting(e.key, e.value, { ...e.pf_fixed_amount === void 0 ? {} : {
                    pf_fixed_amount: e.pf_fixed_amount
                },
                ...e.pf_custom_components === void 0 ? {} : {
                    pf_custom_components: e.pf_custom_components
                },
                ...e.pf_percent === void 0 ? {} : {
                    pf_percent: e.pf_percent
                }
            }), {
                mutated: !0,
                message: e.key === `pf_formula` && e.value === qt && e.pf_fixed_amount !== void 0 ? `Employer PF set to a fixed ₹${Number(e.pf_fixed_amount).toLocaleString(`en-IN`)} a month.` : wt(e.key, e.value),
                flash: [`payroll:${e.key}`]
            };
        case `set_pay_cycle`:
            return L(e.start !== void 0 && e.start !== null && e.start !== ``, ``), t.setPayCycle(e.start, e.end), {
                mutated: !0,
                message: `Pay cycle now starts on the ${Lt(Number(e.start))} of each month.`,
                flash: [`payroll:pay_cycle`]
            };
        default:
            throw Error(``)
    }
}

function Bt(e, t) {
    switch (e.op) {
        case `update_employee`:
            {
                L(F(e.employee_id) || typeof e.employee_id == `number`, ``),
                L(F(e.component), ``);
                let n = Number(e.amount);
                return L(e.amount !== null && e.amount !== `` && Number.isFinite(n), `the amount must be a number`),
                {
                    mutated: !0,
                    message: `${t.updateEmployee(String(e.employee_id),e.component.trim(),n)||String(e.employee_id)}'s ${I(e.component)} set to ₹${n.toLocaleString(`en-IN`)}.`,
                    flash: [`payrollrow:${e.employee_id}:${I(e.component)}`]
                }
            }
        case `add_employee_salary`:
            {
                L(F(e.employee) || typeof e.employee == `number` || e.employee_id !== void 0, `Which employee?`);
                let n = {};
                for (let t of [`ctc`, `gross`]) {
                    if (e[t] === void 0 || e[t] === null || e[t] === ``) continue;
                    let r = Number(e[t]);
                    L(Number.isFinite(r) && r > 0, `${t.toUpperCase()} must be a positive amount.`), n[t] = r
                }
                if (e.components && typeof e.components == `object` && !Array.isArray(e.components)) {
                    n.components = {};
                    for (let [t, r] of Object.entries(e.components)) {
                        let e = Number(r);
                        L(Number.isFinite(e) && e >= 0, `${t} must be an amount.`), n.components[t] = e
                    }
                }
                let r = e.employee_id !== void 0 && e.employee_id !== null ? String(e.employee_id) : String(e.employee),
                    i = F(e.employee_name) ? e.employee_name : String(e.employee);
                return L(n.ctc !== void 0 || n.gross !== void 0, `What is ${i}'s CTC (or gross)?`),
                {
                    mutated: !0,
                    message: `${t.addEmployeeSalary(r,n)||i}'s salary set${n.ctc===void 0?``:` — CTC ₹${n.ctc.toLocaleString(`en-IN`)} a year`}${n.gross===void 0?``:`${n.ctc===void 0?` —`:`,`} gross ₹${n.gross.toLocaleString(`en-IN`)}`}.`,
                    flash: [`payrollrow:${r}:CTC`]
                }
            }
        case `remove_employee_salary`:
            {
                L(F(e.employee) || typeof e.employee == `number` || e.employee_id !== void 0, `Which employee?`);
                let n = e.employee_id !== void 0 && e.employee_id !== null ? String(e.employee_id) : String(e.employee);
                return t.removeEmployeeSalary(n),
                {
                    mutated: !0,
                    message: `${F(e.employee_name)?e.employee_name:n} is no longer in this salary set-up.`
                }
            }
        case `delete_component`:
            return L(F(e.name), ``), t.deleteComponent(e.name.trim()), {
                mutated: !0,
                message: `Removed ${I(e.name)} from everyone's salary.`
            };
        default:
            throw Error(``)
    }
}

function Vt(e, t) {
    switch (e) {
        case `employees_preview`:
        case `describe`:
            return t.employees;
        case `company`:
            return t.company;
        case `payroll_settings`:
            return t.payrollSettings;
        case `employees_map`:
            return t.picker;
        case `employees_add`:
        case `invites`:
        case `step_done`:
            return;
        case `payroll_preview`:
            {
                let e = t.payrollPreview,
                    n = t.payrollSettings;
                return !e || !n ? e : {
                    snapshot: () => ({
                        pv: e.snapshot(),
                        st: n.snapshot()
                    }),
                    restore: t => {
                        let r = t;
                        e.restore(r.pv), n.restore(r.st)
                    }
                }
            }
    }
}
var z = e => I(e) || `that`,
    Ht = e => {
        let t = z(e);
        return t === `that` ? `that person's` : `${t}'s`
    };

function Ut(e) {
    switch (e.op) {
        case `add`:
            {
                let t = e.fields && typeof e.fields == `object` ? e.fields : {},
                    n = [t.first_name ? ? t[`First Name`] ? ? t.name, t.last_name ? ? t[`Last Name`]].map(I).filter(Boolean).join(` `);
                return n ? `add ${n}` : `add that person`
            }
        case `set`:
            return `change ${jt[I(e.field)]??(I(e.field).replace(/_/g,` `)||`that`)} in row ${I(e.row)}`;
        case `delete`:
            return `remove row ${I(e.row)}`;
        case `add_item`:
            return `add the ${z(e.name)} ${R(e.kind)}`;
        case `rename_item`:
            return `rename ${z(e.from)} to ${z(e.to)}`;
        case `remove_item`:
            return `remove the ${z(e.name)} ${R(e.kind)}`;
        case `set_days_off`:
            if (Array.isArray(e.grid)) {
                let t = e.grid,
                    n = N.filter((e, n) => t.some(e => Array.isArray(e) && Et(e[n]) === `1`)).map(e => P[e]);
                return n.length ? `set ${n.join(` and `)} as a half day` : `change the work week`
            }
            return Array.isArray(e.days) ? `make ${e.days.map(e=>P[I(e).toLowerCase().slice(0,3)]??I(e)).join(` and `)} the weekly off` : `change the weekly off`;
        case `set_attendance`:
            return `set ${Ft(e.field).toLowerCase()} to ${I(e.value)}`;
        case `add_leave_type`:
            return `add ${z(e.name)}`;
        case `remove_leave_type`:
            return `remove ${z(e.name)}`;
        case `set_leave`:
            return `change ${z(e.name)}`;
        case `set_location_address`:
            return `update ${Ht(e.name)} address`;
        case `set_setting`:
            return `change ${Ct[I(e.key)]??`that payroll setting`}`;
        case `set_pay_cycle`:
            return `change the pay cycle`;
        case `update_employee`:
            return `change ${Ht(e.employee_name??e.employee_id)} ${I(e.component)||`salary`}`;
        case `add_employee_salary`:
            return `set ${Ht(e.employee_name??e.employee??e.employee_id)} salary`;
        case `remove_employee_salary`:
            return `take ${z(e.employee_name??e.employee)} out of this salary set-up`;
        case `delete_component`:
            return `remove ${z(e.name)}`;
        case `set_mapping`:
            return `match the ${z(e.column)} column to ${z(e.field)}`;
        case `ignore_column`:
            return `leave out ${z(e.column??e.field)}`;
        case `confirm_step`:
            return `confirm ${Wt[I(e.step)]??`that step`}`;
        case `skip_step`:
            return `skip ${Wt[I(e.step)]??`that step`}`;
        default:
            return `make that change`
    }
}
var Wt = {
    company: `the company setup`,
    employees: `adding your employees`,
    payroll: `payroll`,
    invites: `the invites`
};

function Gt(e, t) {
    switch (e.op) {
        case `set_days_off`:
            if (Array.isArray(e.grid)) {
                let t = Ut(e).match(/^set (.+) as a half day$/);
                return t ? `tap ${t[1]} in the Work week grid` : `tap the days in the Work week grid`
            }
            return `pick the days in the Work week grid`;
        case `set_attendance`:
        case `add_leave_type`:
        case `remove_leave_type`:
        case `set_leave`:
            return `change it under Attendance & leave`;
        case `add_item`:
        case `rename_item`:
        case `remove_item`:
            return `edit the lists under Departments & locations`;
        case `set_location_address`:
            return `open the location's address under Departments & locations`;
        case `set_setting`:
        case `set_pay_cycle`:
            return `change it on the Payroll settings card`;
        case `update_employee`:
        case `add_employee_salary`:
        case `remove_employee_salary`:
        case `delete_component`:
            return `tell me again with the employee's name and the amount`;
        case `set_mapping`:
        case `ignore_column`:
            return `pick it in the column matcher`;
        default:
            return t === `employees_preview` || t === `describe` ? `edit the cell in the table` : `make it on the setup screen`
    }
}

function Kt(e, t, n) {
    let r = n && !/^could not\b/i.test(n) && !/_/.test(n) ? ` — ${n.replace(/\.$/,``)}` : ``;
    return `I couldn't ${Ut(e)}${r}. ${Gt(e,t).replace(/^./,e=>e.toUpperCase())}.`
}
var qt = `Fixed Amount`,
    Jt = `Custom Formula`,
    Yt = e => I(e.key ? ? e.setting).toLowerCase().replace(/[^a-z0-9]+/g, `_`).replace(/^_|_$/g, ``);

function Xt(e) {
    let t = I(e).toLowerCase();
    return t === `fixed` || t === `fixed amount` || t === `fixed_amount` ? qt : t === `custom` || t === `custom formula` || t === `custom_formula` ? Jt : e
}

function Zt(e) {
    let t = e.map(e => {
            if (e ? .op !== `set_setting`) return e;
            let t = Yt(e),
                n = t === `pf` || t === `employer_pf` || t === `pf_contribution` ? typeof e.value == `boolean` ? `pf_enabled` : `pf_formula` : t,
                r = { ...e,
                    key: n
                };
            return n === `pf_formula` && (r.value = Xt(e.value), r.pf_fixed_amount === void 0 && e.amount !== void 0 && (r.pf_fixed_amount = e.amount), r.pf_custom_components === void 0 && e.components !== void 0 && (r.pf_custom_components = e.components), r.pf_percent === void 0 && e.percent !== void 0 && (r.pf_percent = e.percent)), r
        }),
        n = t.find(e => e ? .op === `set_setting` && e.key === `pf_formula` && (e.value === qt || e.value === Jt));
    if (!n) return t;
    let r = new Set;
    for (let e of t) {
        if (e === n || e ? .op !== `set_setting`) continue;
        let t = String(e.key);
        n.value === qt && t === `pf_fixed_amount` && n.pf_fixed_amount === void 0 && (n.pf_fixed_amount = e.value, r.add(e)), n.value === Jt && t === `pf_custom_components` && n.pf_custom_components === void 0 && (n.pf_custom_components = e.value, r.add(e)), n.value === Jt && t === `pf_percent` && n.pf_percent === void 0 && (n.pf_percent = e.value, r.add(e))
    }
    return t.filter(e => !r.has(e))
}

function Qt(e, t, n) {
    let r = [],
        i = [],
        a = [],
        o = Vt(e, n);
    if (!o) return {
        results: [],
        asks: i,
        summary: `I couldn't reach that step just now. Say it again and I'll make the change.`,
        changed: !1,
        undoable: !1
    };
    let s = bt[e],
        c, l = !1,
        u = [],
        d = [],
        f = [],
        p;
    for (let p of Zt(Array.isArray(t) ? t : [])) {
        let t = typeof p ? .op == `string` ? p.op : ``;
        if (!s.includes(t)) {
            r.push({
                op: t || `?`,
                ok: !1,
                message: Kt(p, e, `not from this step`)
            });
            continue
        }
        if (t === `ask`) {
            F(p.text) && i.push(p.text.trim());
            continue
        }
        if (St.has(t)) {
            u.push(p);
            continue
        }
        try {
            c === void 0 && (c = o.snapshot());
            let i = rn(e, p, n),
                s;
            s = e === `employees_preview` || e === `describe` ? Ot(p, n.employees) : e === `employees_map` ? Rt(p, n.picker) : e === `company` ? Nt(p, n.company) : e === `payroll_settings` ? t === `add_employee_salary` && n.payrollPreview ? Bt(p, n.payrollPreview) : zt(p, n.payrollSettings) : n.payrollSettings && (t === `set_setting` || t === `set_pay_cycle`) ? zt(p, n.payrollSettings) : Bt(p, n.payrollPreview), l || = s.mutated, s.flash && a.push(...s.flash), r.push({
                op: t,
                ok: !0,
                message: F(p.say) ? p.say.trim() : s.message
            }), d.push({
                title: an(p),
                row: on(p, i, r[r.length - 1].message)
            })
        } catch (n) {
            r.push({
                op: t,
                ok: !1,
                message: Kt(p, e, n instanceof Error ? n.message : ``)
            }), f.push({
                label: r[r.length - 1].message.replace(/\.$/, ``)
            })
        }
    }
    let m = !1;
    if (l && c !== void 0) {
        let t = c,
            n = e === `company` ? `company` : e === `employees_preview` || e === `describe` || e === `employees_map` ? `employees` : `payroll`;
        p = Te.getState().push(r.filter(e => e.ok).map(e => e.message).join(`
`) || `Kai changes`, () => o.restore(t), n, {
            screen: e,
            snap: t
        }), m = !0, ht(a)
    }
    let h = r.some(e => !e.ok);
    for (let t of u) {
        if (h) {
            r.push({
                op: t.op,
                ok: !1,
                message: `Not saved - fix the issues above first.`
            });
            continue
        }
        let i = e === `company` ? n.company : e === `payroll_settings` ? n.payrollSettings : e === `employees_map` ? n.picker : n.employees,
            a = i ? `save` in i ? i.save : i.confirm : void 0;
        if (!a) {
            r.push({
                op: t.op,
                ok: !1,
                message: `Nothing to confirm on this screen.`
            });
            continue
        }
        try {
            let e = a.call(i);
            r.push({
                op: t.op,
                ok: e.ok,
                message: e.message
            })
        } catch (e) {
            r.push({
                op: t.op,
                ok: !1,
                message: e instanceof Error ? e.message : `Could not save.`
            })
        }
    }
    let g = r.map(e => `${e.ok?`✓`:`✗`} ${e.message}`);
    for (let t of r.slice(r.length - u.length)) {
        if (!u.length) break;
        t.ok && e === `company` ? d.push({
            title: /…\s*$/.test(t.message) ? `Confirming company details` : `Company details confirmed`
        }) : t.ok ? d.push({
            title: t.message.replace(/\.$/, ``)
        }) : f.push({
            label: t.message.replace(/\.$/, ``)
        })
    }
    let _ = sn(d, f, g.join(`
`), m ? p : void 0);
    return {
        results: r,
        asks: i,
        summary: g.join(`
`),
        changed: l,
        undoable: m,
        ..._ ? {
            card: _
        } : {}
    }
}
var $t = e => e.replace(/^./, e => e.toUpperCase()),
    en = e => e.trim().replace(/\.$/, ``);

function tn(e) {
    let t = Number(String(e ? ? ``).replace(/[^0-9.]/g, ``));
    return Number.isFinite(t) && t > 0 ? `₹${t.toLocaleString(`en-IN`)}` : I(e)
}

function nn(e, t, n) {
    return e === `is_gross_based` ? t === !0 ? `Gross` : `CTC` : typeof t == `boolean` ? t ? `On` : `Off` : e === `pf_formula` && t === qt && n ? .pf_fixed_amount !== void 0 ? `Fixed ${tn(n.pf_fixed_amount)}/month` : e === `pf_formula` && t === Jt && n ? .pf_percent !== void 0 ? `Custom, ${I(n.pf_percent)}%` : e === `pf_fixed_amount` ? `${tn(t)}/month` : Array.isArray(t) ? t.map(e => e && typeof e == `object` && `name` in e ? String(e.name) : String(e)).join(` + `) : I(t)
}

function rn(e, t, n) {
    try {
        if (t.op === `set` && n.employees && (e === `employees_preview` || e === `describe`)) {
            let e = Qe(I(t.field), n.employees.columns());
            return (e ? n.employees.rows().find(e => e.row === Number(t.row)) ? .values[e] : void 0) ? .trim() || void 0
        }
        if (t.op === `set_setting` && n.payrollSettings) {
            let e = n.payrollSettings.getState(),
                r = Yt(t),
                i = e ? .settings ? .[r];
            return i == null || typeof i == `object` ? void 0 : nn(r, i) || void 0
        }
        if ((t.op === `add_employee_salary` || t.op === `update_employee`) && n.payrollPreview ? .amounts) {
            let e = t.employee_id !== void 0 && t.employee_id !== null ? String(t.employee_id) : ``,
                r = e ? n.payrollPreview.amounts()[e] ? .ctc : void 0;
            return typeof r == `number` && r > 0 ? tn(r) : void 0
        }
    } catch {}
}

function an(e) {
    switch (e.op) {
        case `add`:
            return `Employee added`;
        case `delete`:
            return `Employee removed`;
        case `set`:
            {
                let t = I(e.field);
                return `${$t(jt[t]??t.replace(/\s*\(.*\)\s*$/,``).replace(/_/g,` `).toLowerCase())} updated`
            }
        case `add_item`:
            return `${$t(R(e.kind))} added`;
        case `rename_item`:
            return `${$t(R(e.kind))} renamed`;
        case `remove_item`:
            return `${$t(R(e.kind))} removed`;
        case `set_days_off`:
            return `Work week updated`;
        case `set_attendance`:
            return `Attendance updated`;
        case `add_leave_type`:
            return `Leave type added`;
        case `remove_leave_type`:
            return `Leave type removed`;
        case `set_leave`:
            return `Leave updated`;
        case `set_location_address`:
            return `Address updated`;
        case `set_setting`:
            return `${Ct[Yt(e)]??`Payroll setting`} changed`;
        case `set_pay_cycle`:
            return `Pay cycle changed`;
        case `add_employee_salary`:
            return `Salary added`;
        case `update_employee`:
            return `Salary updated`;
        case `remove_employee_salary`:
            return `Salary removed`;
        case `delete_component`:
            return `Component removed`;
        case `set_mapping`:
            return `Column matched`;
        case `ignore_column`:
            return `Column left out`;
        default:
            return `Change made`
    }
}

function on(e, t, n) {
    let r = e.fields && typeof e.fields == `object` ? e.fields : {};
    switch (e.op) {
        case `set`:
            return {
                label: /^(.+?)(?:'s\s|:\s| is now | moved to )/.exec(n) ? .[1] ? ? `Row ${I(e.row)}`,
                before: t,
                after: I(e.value) || `cleared`
            };
        case `add`:
            {
                let e = [r.first_name ? ? r[`First Name`] ? ? r.name, r.last_name ? ? r[`Last Name`]].map(I).filter(Boolean).join(` `);
                return {
                    label: e || en(n),
                    note: e ? `new employee` : void 0
                }
            }
        case `add_item`:
            return {
                label: I(e.name),
                note: e.parent == null ? `new ${R(e.kind)}` : `under ${I(e.parent)}`
            };
        case `rename_item`:
            return {
                label: $t(R(e.kind)),
                before: I(e.from),
                after: I(e.to)
            };
        case `remove_item`:
            return {
                label: I(e.name),
                note: `removed`
            };
        case `add_leave_type`:
            return {
                label: I(e.name),
                note: `new leave type`
            };
        case `remove_leave_type`:
            return {
                label: I(e.name),
                note: `removed`
            };
        case `set_setting`:
            {
                let n = Yt(e);
                return {
                    label: Ct[n] ? ? n.replace(/_/g, ` `),
                    before: t,
                    after: nn(n, e.value, e)
                }
            }
        case `add_employee_salary`:
        case `update_employee`:
            {
                let r = I(e.employee_name ? ? e.employee ? ? e.employee_id),
                    i = e.amount ? ? e.ctc ? ? e.annual_ctc ? ? e.value;
                return r ? {
                    label: r,
                    ...t && i !== void 0 ? {
                        before: t
                    } : {},
                    after: i === void 0 ? void 0 : tn(i),
                    note: i === void 0 ? en(n) : void 0
                } : {
                    label: en(n)
                }
            }
        default:
            return {
                label: en(n)
            }
    }
}

function sn(e, t, n, r) {
    if (!e.length && !t.length) return;
    let i = [...new Set(e.map(e => e.title))],
        a = e.length ? i.length === 1 ? i[0] : `${e.length} changes made` : t.length === 1 ? `Couldn't make that change` : `Couldn't make ${t.length} changes`;
    return {
        tone: e.length ? t.length ? `warn` : `ok` : `err`,
        title: a,
        rows: [...e.flatMap(e => e.row ? [e.row] : []), ...t.map(e => ({ ...e,
            note: `not changed`
        }))],
        caption: e.length ? `Updated in your setup` : void 0,
        undoId: r,
        text: n
    }
}
var cn = e => e === `company` ? `company` : e.startsWith(`payroll`) ? `payroll` : `employees`;
xe(async (e, t) => {
    let n = cn(e),
        r = () => {
            let e = q.getState().active;
            return e && cn(e.screen) === n ? Vt(e.screen, e.adapters) : void 0
        },
        i = r();
    if (!i) {
        window.dispatchEvent(new CustomEvent(`kai:focus-step`, {
            detail: {
                step: n
            }
        }));
        let e = Date.now() + 3e3;
        for (; !i && Date.now() < e;) await new Promise(e => setTimeout(e, 100)), i = r()
    }
    return i ? (i.restore(t), !0) : !1
});
var B = new Map,
    ln = `Already doing that — the left shows how it is going.`;

function un(e) {
    return B.has(e)
}

function dn(e, t = 12e4) {
    if (B.has(e)) return null;
    let n = () => {
        let t = B.get(e);
        t !== void 0 && (clearTimeout(t), B.delete(e))
    };
    return B.set(e, setTimeout(n, t)), n
}

function fn(e) {
    let t = B.get(e);
    t !== void 0 && clearTimeout(t), B.delete(e)
}
var pn = 9e4;

function mn(e, t) {
    return t === `employees` && e === `confirm` ? hn() : new Promise(n => {
        let r = !1,
            i = e => {
                r || (r = !0, clearTimeout(a), n(e))
            },
            a = setTimeout(() => i({
                ok: !1,
                message: `That is still running — the left shows how it is going.`
            }), pn),
            o = new CustomEvent(`kai:step-action`, {
                cancelable: !0,
                detail: {
                    kind: e,
                    step: t,
                    done: (e, t) => i({
                        ok: e,
                        message: t
                    })
                }
            });
        window.dispatchEvent(o), o.defaultPrevented || (r = !0, clearTimeout(a), n(null))
    })
}

function hn() {
    return new Promise(e => {
        let t = ``,
            n = new CustomEvent(`kai:commit-employees`, {
                cancelable: !0,
                detail: {
                    reply: e => {
                        t = e
                    }
                }
            });
        if (window.dispatchEvent(n), !n.defaultPrevented) {
            e(null);
            return
        }
        e({
            ok: !/^(not saved|check|your sheet)/i.test(t),
            message: t || `Done — see the left.`
        })
    })
}

function gn(e, t, n) {
    let r = r => {
        let i = r.detail;
        if (!(r.defaultPrevented || !i || i.step !== e || i.kind !== t)) {
            if (r.preventDefault(), t === `confirm` && un(e)) {
                i.done(!1, ln);
                return
            }
            n().then(e => i.done(e.ok, e.message), () => i.done(!1, `That did not go through — try the button on the setup screen.`))
        }
    };
    return window.addEventListener(`kai:step-action`, r), () => window.removeEventListener(`kai:step-action`, r)
}
var _n = `/ai/onboarding/assist-log/`,
    vn = e => `kai:assist:${e}`;

function yn(e) {
    try {
        let t = localStorage.getItem(vn(e));
        return t ? JSON.parse(t) : null
    } catch {
        return null
    }
}

function bn(e, t, n, r = []) {
    if (e) {
        try {
            let r = x.getState().conversationId,
                i = yn(e),
                a = {
                    conversationId: r,
                    messages: [...i && i.conversationId === r ? i.messages : [], t, n].map(e => ({
                        id: e.id,
                        role: e.role,
                        content: e.content,
                        ...e.at ? {
                            at: e.at
                        } : {},
                        ...e.change ? {
                            change: e.change
                        } : {}
                    })).slice(-60)
                };
            localStorage.setItem(vn(e), JSON.stringify(a))
        } catch {}
        a(_n, {
            method: `POST`,
            body: JSON.stringify({
                run_id: e,
                user: {
                    id: t.id,
                    content: t.content,
                    ...t.at ? {
                        at: t.at
                    } : {}
                },
                answer: {
                    id: n.id,
                    content: n.content,
                    ...n.at ? {
                        at: n.at
                    } : {},
                    ...n.change ? {
                        change: n.change
                    } : {}
                },
                turn_ids: r.slice(0, 5)
            })
        }).catch(() => void 0)
    }
}

function xn(e) {
    let t = x(e => e.conversationId);
    (0, O.useEffect)(() => {
        if (!e) return;
        let n = yn(e);
        if (!n || n.messages.length === 0 || t !== null && n.conversationId !== t) return;
        let r = new Set(x.getState().messages.map(e => e.id)),
            i = n.messages.filter(e => !r.has(e.id));
        i.length !== 0 && x.setState(e => ({
            messages: [...e.messages, ...i]
        }))
    }, [e, t, x(e => e.messages.length)])
}
var Sn = new Set;

function Cn(e) {
    e && Sn.add(e)
}

function wn(e, t = []) {
    return e ? Sn.has(e) ? !0 : t.some(t => t.workflow ? .run_id === e && t.workflow.workflow === `onboarding_e2e` || t.runSummary ? .run_id === e && t.runSummary.workflow === `onboarding_e2e`) : !1
}
var Tn = `kai.e2e.dismissed-runs`;

function En() {
    try {
        let e = JSON.parse(window.sessionStorage.getItem(Tn) ? ? `[]`);
        return Array.isArray(e) ? e.filter(e => typeof e == `string`).slice(-20) : []
    } catch {
        return []
    }
}
var Dn = c((e, t) => ({
        ids: En(),
        dismiss: n => {
            if (t().ids.includes(n)) return;
            let r = [...t().ids, n].slice(-20);
            try {
                window.sessionStorage.setItem(Tn, JSON.stringify(r))
            } catch {}
            e({
                ids: r
            })
        }
    })),
    On = {
        company: `Company`,
        employees: `Employees`,
        payroll: `Payroll`,
        invites: `Invites`
    },
    kn = [`company`, `employees`, `payroll`, `invites`],
    An = new Intl.NumberFormat(`en-IN`, {
        style: `currency`,
        currency: `INR`,
        maximumFractionDigits: 0
    }),
    jn = e => An.format(e);

function Mn(e) {
    return e >= 1e7 ? `₹${(e/1e7).toLocaleString(`en-IN`,{maximumFractionDigits:2})} Cr` : e >= 1e5 ? `₹${(e/1e5).toLocaleString(`en-IN`,{maximumFractionDigits:1})} L` : An.format(e)
}
var Nn = e => `${e.toLocaleString(`en-IN`)} ${e===1?`person`:`people`}`,
    V = e => `${e.toLocaleString(`en-IN`)} ${e===1?`employee`:`employees`}`;

function Pn(e, t = 3, n = 0) {
    let r = e.filter(Boolean);
    if (n <= 0) {
        if (r.length <= 1) return r[0] ? ? ``;
        if (r.length <= t) return `${r.slice(0,-1).join(`, `)} and ${r[r.length-1]}`
    }
    if (r.length === 0) return n > 0 ? `${n} ${n===1?`person`:`people`}` : ``;
    let i = Math.max(0, r.length - t) + Math.max(0, n);
    return i === 0 ? Pn(r, t) : `${r.slice(0,t).join(`, `)} and ${i} ${i===1?`other`:`others`}`
}
var Fn = 176e10,
    In = 1899999e3;

function Ln(e) {
    if (!(typeof e != `number` || !Number.isFinite(e))) return Math.max(0, Math.floor((e - Fn) / 100))
}

function Rn(e, t = 3) {
    let n = e.filter(Boolean);
    return n.length <= t ? n.length <= 1 ? n[0] ? ? `` : `${n.slice(0,-1).join(`, `)} and ${n[n.length-1]}` : `${n.slice(0,t).join(`, `)} and ${n.length-t} more`
}

function zn(e) {
    if (e && typeof e == `object` && !Array.isArray(e)) {
        let t = e;
        if (`value` in t) return t.value;
        if (`default` in t) return t.default
    }
    return e
}

function Bn(e) {
    let t = zn(e);
    if (typeof t == `number` && Number.isFinite(t)) return t;
    if (typeof t == `string`) {
        let e = Number(t.replace(/[₹,\s]/g, ``));
        return t.trim() && Number.isFinite(e) ? e : null
    }
    return null
}
var Vn = [`Full Name`, `full_name`, `name`, `Name`, `employee_name`, `Employee Name`];

function Hn(e) {
    for (let t of Vn) {
        let n = zn(e[t]);
        if (typeof n == `string` && n.trim()) return n.trim()
    }
    return [zn(e[`First Name`] ? ? e.first_name), zn(e[`Last Name`] ? ? e.last_name)].filter(e => typeof e == `string` && e.trim()).join(` `).trim()
}

function Un(e) {
    return Array.isArray(e) ? e.map(e => typeof e == `string` ? e.trim() : e && typeof e == `object` ? Hn(e) : ``).filter(Boolean) : []
}

function Wn(e) {
    return Un((e.intake ? ? {}).names)
}

function Gn(e) {
    return Un(e.waves ? .names)
}

function Kn(e) {
    return Array.isArray(e) ? e.filter(e => !!e && typeof e == `object`).map(e => ({
        name: typeof e.name == `string` ? e.name.trim() : ``,
        ctc: Bn(e.annual_ctc)
    })).filter(e => e.name) : null
}

function qn(e) {
    let t = Kn(e.cp2_approve ? .employees);
    if (t && t.length) return t;
    let n = e.payroll_propose ? .preview ? .data;
    return Array.isArray(n) ? n.filter(e => !!e && typeof e == `object`).map(e => {
        let t = Object.keys(e),
            n = t.find(e => e.toLowerCase().replace(/[^a-z]/g, ``) === `ctc`) ? ? t.find(e => /ctc/i.test(e) && !/revis/i.test(e));
        return {
            name: Hn(e),
            ctc: n ? Bn(e[n]) : null
        }
    }).filter(e => e.name) : []
}

function Jn(e) {
    let t = qn(e),
        n = e.payroll_propose,
        r = t.reduce((e, t) => e + (t.ctc ? ? 0), 0),
        i = t.length && t.every(e => e.ctc !== null) ? r : typeof n ? .total_annual_ctc == `number` ? n.total_annual_ctc : null,
        a = t.slice(0, 4).map(e => e.ctc === null ? e.name : `${e.name} ${jn(e.ctc)}`),
        o = t.length - a.length;
    return `${t.length?`${a.join(`, `)}${o>0?` and ${o} more`:``}`:typeof n?.employees==`number`?V(n.employees):`your team`}${i===null?``:` — total ${Mn(i)} a year`}`
}

function Yn(e, t, n) {
    if (t) {
        let r = t.steps.filter(e => kn.includes(e.key)).map(t => ({
            key: t.key,
            state: t.state === `later` || t.key === `payroll` && vr(e) ? `skipped` : n ? t.state === `skipped` ? `skipped` : `done` : t.state === `done` ? `done` : t.state === `skipped` ? `skipped` : t.state === `current` || t.state === `blocked` ? `current` : `next`
        }));
        return e.flow === `payroll` && !r.some(e => e.key === `employees`) ? Xn([{
            key: `employees`,
            state: br(e) ? `done` : `skipped`,
            label: `Employees — add salaries`
        }, ...r]) : Xn(r)
    }
    let r = e.cards,
        i = [
            [`company`, [`company`],
                [`company`]
            ],
            [`employees`, [`intake`, `importing`, `cp1_confirm`, `reveal_ids`],
                [`intake`, `cp1`, `cp1_confirm`]
            ],
            [`payroll`, [`payroll_propose`, `cp2_approve`, `reveal_payslip`],
                [`propose`, `cp2`, `payroll_propose`, `cp2_approve`]
            ],
            [`invites`, [`waves`],
                [`waves`]
            ]
        ],
        a = new Set(e.plan_row ? .rows ? ? []),
        o = [];
    for (let [e, t, s] of i) {
        let i = t.map(e => r[e]).filter(e => !!e);
        if (i.length === 0 && !s.some(e => a.has(e)) && !(e === `employees` && a.size === 0)) continue;
        let c = i.length > 0 && i.every(e => e.status === `done` || e.status === `skipped` || e.skipped),
            l = i.length > 0 && i.every(e => e.status === `skipped` || e.skipped),
            u = i.some(e => e.status && e.status !== `pending` && e.status !== `done` && e.status !== `skipped`);
        o.push({
            key: e,
            state: n || c ? l ? `skipped` : `done` : u ? `current` : `next`
        })
    }
    return Xn(o)
}

function Xn(e) {
    let t = !1,
        n = e.map(e => e.state === `current` ? t ? { ...e,
            state: `next`
        } : (t = !0, e) : e);
    if (!t) {
        let e = n.findIndex(e => e.state === `next`);
        e >= 0 && (n[e] = { ...n[e],
            state: `current`
        })
    }
    return n
}
var Zn = () => window.dispatchEvent(new Event(`kai:exit-setup`));

function Qn({
    steps: e,
    onStartOver: t,
    busy: n,
    working: r,
    ended: i
}) {
    let [a, o] = (0, O.useState)(!1), [s, c] = (0, O.useState)(!1);
    return (0, k.jsxs)(`nav`, {
        className: `ko-bar${r?` working`:``}`,
        "aria-label": `Setup progress`,
        children: [(() => {
            let t = i ? -1 : e.findIndex(e => e.state === `current`),
                n = e.filter(e => e.state === `done` || e.state === `skipped`).length;
            return (0, k.jsxs)(`div`, {
                className: `ko-seg-wrap`,
                children: [(0, k.jsxs)(`div`, {
                    className: `ko-seg-top`,
                    children: [(0, k.jsx)(`b`, {
                        children: i ? ? (t >= 0 ? e[t].label ? ? On[e[t].key] : n === e.length ? `All set` : ``)
                    }), (0, k.jsxs)(`span`, {
                        children: [t >= 0 ? `Step ${t+1} of ${e.length}` : `${n} of ${e.length} done`, r && t >= 0 ? ` · working…` : ``]
                    })]
                }), (0, k.jsx)(`ol`, {
                    className: `ko-segs`,
                    children: e.map((e, n) => (0, k.jsx)(`li`, {
                        className: `ko-seg ${i&&e.state===`current`?`ended`:e.state}${n===t&&r?` w`:``}`,
                        "aria-current": !i && e.state === `current` ? `step` : void 0,
                        title: `${e.label??On[e.key]}${e.state===`skipped`?` (skipped)`:``}`
                    }, e.key))
                })]
            })
        })(), t && (0, k.jsxs)(`div`, {
            className: `ko-bar-more`,
            children: [(0, k.jsx)(`button`, {
                type: `button`,
                className: `ko-bar-menu`,
                "aria-label": `More`,
                "aria-expanded": a,
                onClick: () => {
                    o(e => !e), c(!1)
                },
                children: `⋯`
            }), a && (0, k.jsx)(`div`, {
                className: `ko-bar-pop`,
                role: `menu`,
                children: s ? (0, k.jsxs)(k.Fragment, {
                    children: [(0, k.jsx)(`div`, {
                        className: `ko-bar-q`,
                        children: `Start over? What's already saved stays.`
                    }), (0, k.jsx)(`button`, {
                        type: `button`,
                        role: `menuitem`,
                        className: `cp-btn cp-btn-primary`,
                        disabled: n,
                        onClick: () => {
                            o(!1), t()
                        },
                        children: `Start over`
                    }), (0, k.jsx)(`button`, {
                        type: `button`,
                        role: `menuitem`,
                        className: `cp-btn`,
                        onClick: () => o(!1),
                        children: `Cancel`
                    })]
                }) : (0, k.jsxs)(k.Fragment, {
                    children: [(0, k.jsx)(`button`, {
                        type: `button`,
                        role: `menuitem`,
                        className: `ko-bar-item`,
                        onClick: () => {
                            o(!1), Zn()
                        },
                        children: `Back to onboarding`
                    }), (0, k.jsx)(`button`, {
                        type: `button`,
                        role: `menuitem`,
                        className: `ko-bar-item`,
                        onClick: () => c(!0),
                        children: `Start over`
                    })]
                })
            })]
        })]
    })
}

function $n({
    children: e,
    tone: t,
    actions: n,
    label: r,
    order: i
}) {
    return (0, k.jsxs)(`div`, {
        className: `ko-msg${t?` ${t}`:``}`,
        role: `group`,
        "aria-label": r,
        style: i === void 0 ? void 0 : {
            order: i
        },
        children: [t === `ask` && (0, k.jsx)(`span`, {
            className: `ko-msg-cap`,
            children: `Your turn`
        }), (0, k.jsx)(`div`, {
            className: `ko-msg-b`,
            children: e
        }), n && (0, k.jsx)(`div`, {
            className: `ko-msg-a`,
            children: n
        })]
    })
}

function er({
    label: e,
    question: t,
    onSkip: n,
    disabled: r
}) {
    let [i, a] = (0, O.useState)(!1);
    return i ? (0, k.jsxs)(`span`, {
        className: `ko-skipq`,
        role: `group`,
        "aria-label": t,
        children: [(0, k.jsx)(`span`, {
            className: `ko-skipq-t`,
            children: t
        }), (0, k.jsx)(`button`, {
            type: `button`,
            className: `cp-btn ko-skipq-yes`,
            disabled: r,
            onClick: () => {
                a(!1), n()
            },
            children: `Skip`
        }), (0, k.jsx)(`button`, {
            type: `button`,
            className: `cp-btn`,
            onClick: () => a(!1),
            children: `Keep`
        })]
    }) : (0, k.jsx)(`button`, {
        type: `button`,
        className: `cp-btn`,
        disabled: r,
        onClick: () => a(!0),
        children: e
    })
}

function tr({
    title: e,
    items: t,
    progress: n
}) {
    return (0, k.jsx)(`div`, {
        className: `ko-change-in ko-live-work`,
        "aria-live": `polite`,
        children: (0, k.jsx)(je, {
            status: `running`,
            title: e ? ? `Working…`,
            rows: t.map(e => ({
                label: e.label.replace(/…$/, ``),
                state: e.state === `done` ? `done` : e.state === `run` ? `running` : `pending`
            })),
            progress: n && n.total > 10 ? n : void 0
        })
    })
}
var nr = e => `kai:setup-log:${e}`,
    rr = {
        items: [],
        seen: null,
        said: []
    };

function ir(e) {
    try {
        let t = sessionStorage.getItem(nr(e));
        return t ? { ...rr,
            ...JSON.parse(t)
        } : rr
    } catch {
        return rr
    }
}

function ar(e) {
    let [t, n] = (0, O.useState)(() => ir(e)), r = (0, O.useRef)(!0);
    (0, O.useEffect)(() => {
        if (r.current) {
            r.current = !1;
            return
        }
        try {
            sessionStorage.setItem(nr(e), JSON.stringify(t))
        } catch {}
    }, [t, e]);
    let i = (0, O.useCallback)((e, t) => {
            n(n => ({ ...n,
                items: [...n.items, { ...e,
                    id: `${Date.now()}-${Math.random().toString(36).slice(2,7)}`,
                    at: e.at ? ? Date.now()
                }].slice(-80),
                said: t && !n.said.includes(t) ? [...n.said, t] : n.said
            }))
        }, []),
        a = (0, O.useCallback)((e, t) => {
            n(n => {
                let r = n.items[n.items.length - 1];
                if (r ? .undo && Array.isArray(r.undo.ids) && r.undo.section === e && r.undo.ids.length > 0) {
                    let e = { ...r,
                        at: Date.now(),
                        undo: { ...r.undo,
                            ids: [...r.undo.ids, t]
                        }
                    };
                    return { ...n,
                        items: [...n.items.slice(0, -1), e]
                    }
                }
                let i = {
                    id: `${Date.now()}-${Math.random().toString(36).slice(2,7)}`,
                    at: Date.now(),
                    text: ``,
                    undo: {
                        section: e,
                        ids: [t]
                    }
                };
                return { ...n,
                    items: [...n.items, i].slice(-80)
                }
            })
        }, []),
        o = (0, O.useCallback)(e => {
            n(t => ({ ...t,
                items: t.items.map(t => t.id !== e || !t.undo || !Array.isArray(t.undo.ids) || t.undo.ids.length === 0 ? t : { ...t,
                    undo: { ...t.undo,
                        ids: t.undo.ids.slice(0, -1),
                        undone: (t.undo.undone ? ? 0) + 1
                    }
                })
            }))
        }, []),
        s = (0, O.useCallback)((e, t) => {
            n(n => {
                let r = {};
                for (let t of e) r[t.key] = t.state;
                let i = n.seen;
                if (i && e.every(e => i[e.key] === e.state)) return n;
                let a = [];
                for (let r of e) {
                    let e = i ? .[r.key];
                    if (!(r.state === `done` || r.state === `skipped`) || e === r.state || n.said.includes(r.key)) continue;
                    let o = t(r.key, r.state);
                    o && a.push({ ...o,
                        step: r.key,
                        id: `${r.key}-${r.state}-${Date.now()}`,
                        at: Date.now()
                    })
                }
                return { ...n,
                    seen: r,
                    items: a.length ? [...n.items, ...a] : n.items
                }
            })
        }, []);
    return {
        items: t.items,
        add: i,
        addChange: a,
        undoLast: o,
        observe: s
    }
}

function or(e, t) {
    let n = sr.get(e);
    if (n && n.runId === t) return n.out;
    let r = cr(e, t);
    return sr.set(e, {
        runId: t,
        out: r
    }), r
}
var sr = new WeakMap;

function cr(e, t) {
    let n = t => {
        let n = [];
        for (let r of t) {
            let t = pr(r, e);
            t && n.push(t)
        }
        return n
    };
    if (!t) return {
        list: n(e),
        hidden: !1
    };
    let r = e.findIndex(e => e.runId === t || e.workflow ? .run_id === t || e.checkpoint ? .run_id === t || e.runSummary ? .run_id === t);
    if (r <= 0) return {
        list: n(e),
        hidden: !1
    };
    let i = r > 0 && e[r - 1] ? .role === `user` ? r - 1 : r;
    return i > 0 ? {
        list: n(e.slice(i)),
        hidden: !0
    } : {
        list: n(e),
        hidden: !1
    }
}
var lr = new Set([`in`, `co`, `cp1`, `w1`, `w2`, `w3`]),
    ur = /^\s*You approved payroll\b/,
    dr = /^\s*(?:Found [\d,]+ employees? in your sheet\.|I read your sheet\.|Read your sheet\b)/,
    fr = /^\s*(✓|✔|⏸|▶|✗|✖)|Waiting for your (confirmation|approval)|Use (Proceed|Approve|Resume)\b/;

function pr(e, t) {
    if (e.role !== `assistant` || e.working || !(e.workflow ? .workflow === `onboarding_e2e` || e.runSummary ? .workflow === `onboarding_e2e`) && !wn(e.checkpoint ? .run_id ? ? e.workflow ? .run_id ? ? e.runSummary ? .run_id ? ? e.runId, t)) return e;
    if (!e.content ? .trim() || fr.test(e.content)) return null;
    let n = e.checkpoint;
    return n ? .auto && lr.has(String(n.gate ? ? ``)) || dr.test(e.content) || n ? .auto && String(n.gate) === `cp2` && ur.test(e.content) ? null : !e.checkpoint && !e.workflow && !e.runSummary && !e.pending ? .length ? e : null
}
var H = e => e && typeof e == `object` && !Array.isArray(e) ? e : {},
    mr = e => typeof e == `number` && Number.isFinite(e) ? e : null,
    hr = e => typeof e == `string` && e.trim() ? e.trim() : null;

function gr(e) {
    return Object.entries(e).filter(([, e]) => typeof e == `number` && e > 0).map(([e, t]) => {
        let n = e.replace(/_/g, ` `);
        return `${t} ${t===1?n.replace(/s$/,``):n}`
    }).join(`, `)
}
var _r = `Payroll left for later. Add salaries from Payroll anytime`;

function vr(e) {
    let t = H(H(e.cards.done).summary).steps;
    if ((Array.isArray(t) ? t.map(H) : Object.entries(H(t)).map(([e, t]) => ({
            key: e,
            ...H(t)
        }))).some(e => (e.key ? ? e.step) === `payroll` && e.status === `later`)) return !0;
    let n = e.cards.payroll_propose,
        r = n ? .payroll_later === !0 || n ? .error === `payroll_later`;
    return !r && n ? .waiting_for_salaries === !0 ? !1 : !(typeof e.cards.cp2_approve ? .assigned == `number` && e.cards.cp2_approve.assigned > 0) && (n ? .error === `no_salary_data` || r)
}

function yr(e) {
    let t = H(H(e.done).summary),
        n = t.steps;
    if (!n) return null;
    let r = Array.isArray(n) ? n.map(e => H(e)).map(e => [String(e.key ? ? e.step ? ? ``), e]) : Object.entries(H(n)).map(([e, t]) => [e, H(t)]),
        i = [],
        a = !1;
    for (let [e, t] of r) {
        let n = t.status === `skipped`,
            r = hr(t.text);
        if (e === `company`)
            if (n) i.push({
                key: e,
                text: r ? ? `Company setup skipped. Set it up later in Settings`,
                detail: `Skipped`,
                later: !0
            });
            else {
                let n = gr(H(t.counts));
                i.push({
                    key: e,
                    text: `Company setup saved`,
                    ...n ? {
                        sub: n,
                        detail: n.split(`, `).join(` · `)
                    } : {}
                })
            }
        else if (e === `employees`) {
            let n = mr(t.added),
                o = Un(t.names),
                s = mr(t.failed);
            n && n > 0 && (a = !0), n && n > 0 ? i.push({
                key: e,
                text: `${V(n)} added${o.length?`: ${Pn(o,3,Math.max(0,n-o.length))}`:``}`,
                detail: o.length ? `${o.slice(0,3).join(`, `)}${n>Math.min(3,o.length)?` +${n-Math.min(3,o.length)} more`:``}` : V(n),
                ...s && s > 0 ? {
                    sub: `${V(s)} couldn't be added`
                } : {}
            }) : r && i.push({
                key: e,
                text: r
            })
        } else if (e === `payroll`) {
            if (t.status === `later`) {
                i.push({
                    key: e,
                    text: r ? ? _r,
                    detail: `Left for later`,
                    later: !0
                });
                continue
            }
            if (n || t.status === `failed`) {
                i.push({
                    key: e,
                    text: r ? ? `Payroll not set up yet. Add salaries in Payroll setup`,
                    detail: `Not set up yet`,
                    later: !0
                });
                continue
            }
            let a = Kn(t.employees) ? ? [],
                o = mr(t.assigned) ? ? (a.length || null),
                s = a.filter(e => e.ctc !== null).slice(0, 4).map(e => `${e.name} ${jn(e.ctc)}`);
            i.push({
                key: e,
                text: `Payroll set up${o?` for ${V(o)}`:``}`,
                detail: a.some(e => e.ctc !== null) ? `${a.filter(e=>e.ctc!==null).slice(0,3).map(e=>`${e.name} ${jn(e.ctc)}`).join(` · `)}${a.length>3?` +${a.length-3} more`:``}` : o ? `For ${V(o)}` : void 0,
                ...s.length ? {
                    sub: `${s.join(`, `)}${a.length>s.length?` and ${a.length-s.length} more`:``}`
                } : {}
            })
        } else if (e === `defaults`) {
            let n = mr(t.applied);
            n && n > 0 && i.push({
                key: e,
                text: `Standard attendance and leave rules set`,
                detail: `Standard rules set`
            })
        } else if (e === `invites`) {
            let a = mr(t.sent),
                o = Un(t.names);
            n ? i.push({
                key: e,
                text: r ? ? `Invites skipped. Employees can't sign in until you invite them`,
                detail: `Skipped`,
                sendNow: !0,
                later: !0
            }) : a && a > 0 ? i.push({
                key: e,
                text: `Login invites sent to ${o.length?Pn(o,3,Math.max(0,a-o.length)):Nn(a)}`,
                detail: `Sent to ${Nn(a)}`
            }) : i.push({
                key: e,
                text: r ? ? `Invites not sent`,
                detail: `Not sent yet`,
                sendNow: !0
            })
        } else r && i.push({
            key: e,
            text: r
        })
    }
    return {
        lines: i,
        already: (Array.isArray(t.already_set_up) ? t.already_set_up : []).map(e => hr(H(e).text)).filter(e => !!e),
        peopleAdded: a
    }
}

function br(e) {
    let t = e.cards,
        n = e => typeof e == `number` && e > 0,
        r = H(H(H(t.importing).figures));
    return (t.reveal_ids ? .cards ? .length ? ? 0) > 0 || n(t.reveal_ids ? .count) || n(t.cp1_confirm ? .created) || n(r.created)
}
var xr = [`intake`, `cp1_confirm`, `importing`],
    Sr = [`payroll_match`, `payroll_propose`, `payroll`, `cp2_approve`, `payroll_coverage`],
    Cr = e => e === `blocked` || e === `blocker`;

function wr(e) {
    let t = e.cards,
        n = H(e.dimensions),
        r = e => e.some(e => Cr(H(t[e]).status) || Cr(H(n[e]).status)),
        i = br(e);
    if (r(Sr)) return `payroll`;
    if (!i && r(xr)) return `intake`;
    let a = e.guide ? .steps.find(e => e.state === `blocked`) ? .key;
    return a === `payroll` ? `payroll` : a === `employees` && !i ? `intake` : a || i ? `other` : `intake`
}

function Tr(e) {
    let t = H(e.cards.payroll_propose),
        n = H(H(e.dimensions).payroll_propose),
        r = (...e) => {
            let t = e.find(e => typeof e == `string` && e.trim());
            return typeof t == `string` ? t.trim() : null
        },
        i = e.cards.payroll_match;
    if (i && !(i.matched ? ? 0) && (i.held ? .length ? ? 0) > 0) {
        let e = i.held.map(e => e.name).filter(Boolean).slice(0, 3);
        return {
            detail: `None of the people in that sheet match your employees${e.length?` (${e.join(`, `)}${i.held.length>3?` and ${i.held.length-3} more`:``})`:``}. Check their Emp ID, email or phone.`,
            corrective: `Upload a corrected sheet, or describe the salaries in the chat.`,
            hadSalaries: null
        }
    }
    return {
        detail: r(t.detail, n.detail, t.message, e.parked_message),
        corrective: r(t.corrective, n.corrective),
        hadSalaries: typeof t.had_salaries == `boolean` ? t.had_salaries : null
    }
}
var Er = `/ai/onboarding/assist/`,
    Dr = 6e4,
    U = `You can make the change on the setup screen meanwhile.`;

function Or(e) {
    let t = e.error;
    return typeof t == `string` ? t : t && typeof t == `object` && typeof t.code == `string` ? t.code : ``
}

function kr(e) {
    let t = e.error;
    return t && typeof t == `object` && typeof t.message == `string` ? t.message : ``
}

function Ar(e) {
    return e.off_topic === !0 || Or(e) === `off_topic`
}

function jr(e) {
    let t = e,
        n = t && typeof t == `object` && t.ok === void 0 && t.data && typeof t.data == `object` ? t.data : t;
    return !n || typeof n != `object` ? {
        ok: !1,
        error: `malformed`
    } : {
        ok: n.ok === !0,
        ops: Array.isArray(n.ops) ? n.ops.filter(e => e && typeof e == `object`) : [],
        reply: typeof n.reply == `string` ? n.reply : ``,
        error: n.error,
        off_topic: n.off_topic === !0,
        ...typeof n.turn_id == `string` ? {
            turn_id: n.turn_id
        } : {},
        skipped: Array.isArray(n.skipped) ? n.skipped.filter(e => e && typeof e == `object`) : []
    }
}
var Mr = class extends Error {
    kind;
    constructor(e) {
        super(e), this.kind = e
    }
};
async function Nr(e) {
    let t = new Date().toISOString().slice(0, 10),
        n = new AbortController,
        r = setTimeout(() => n.abort(), Dr);
    try {
        let r = jr(await a(Er, {
            method: `POST`,
            body: JSON.stringify({ ...e,
                today: t
            }),
            signal: n.signal
        }));
        return r.turn_id && Qr.push(r.turn_id), r
    } catch (e) {
        throw n.signal.aborted ? new Mr(`timeout`) : e
    } finally {
        clearTimeout(r)
    }
}

function Pr(e) {
    if (e instanceof Mr) return `Kai took too long to answer. ${U} Or try again.`;
    let t = e ? .status;
    if (typeof t == `number` && t >= 400 && t < 500 && t !== 429) {
        let t = e.message;
        if (typeof t == `string` && t.trim()) return `${t.trim()} ${U}`
    }
    return t === 429 ? `Kai is busy right now. ${U} Or try again in a minute.` : `Kai could not reach the setup assistant just now. ${U} Or try again.`
}

function Fr(e) {
    if (e.reply ? .trim()) return e.reply.trim();
    let t = kr(e);
    if (t) return t;
    switch (Or(e)) {
        case `budget`:
        case `budget_exhausted`:
            return `Kai has used up its chat budget for this setup. ${U}`;
        case `refusal`:
        case `refused`:
            return `Kai can't help with that one. ${U}`;
        case `malformed`:
        case `invalid`:
        case `invalid_output`:
            return `Kai's answer didn't make sense, so nothing was changed. ${U} Or try rephrasing.`;
        default:
            return `Kai couldn't do that, so nothing was changed. ${U}`
    }
}
var Ir = /\s*I skipped (\d+) changes? I couldn['’]t apply[^.]*\./i;

function Lr(e, t) {
    return `✗ ${Kt({...e,op:typeof e.op==`string`?e.op:``},t,typeof e.reason==`
    string `?e.reason.trim():`
    `)}`
}
var W = () => typeof crypto < `u` && `randomUUID` in crypto ? crypto.randomUUID() : String(Math.random()).slice(2);

function G(e) {
    return e.filter(e => !!e && e.trim() !== ``).join(`

`)
}

function Rr(e) {
    let t = x.getState().messages.map(e => e.change ? .text ? { ...e,
            content: [e.change.text, e.content].filter(e => e.trim()).join(`
`)
        } : e).filter(e => (e.role === `user` || e.role === `assistant`) && !e.working && !e.system && e.content.trim()),
        n = t[t.length - 1];
    return n && n.role === `user` && n.content.trim() === e.trim() && t.pop(), t.slice(-10).map(e => ({
        role: e.role === `user` ? `user` : `kai`,
        text: e.content.trim().slice(0, 300)
    }))
}
var zr = {
        company: `at the top of the Company step`,
        employees_preview: `in the employee table's toolbar`,
        employees_map: `on the column matcher`,
        describe: `in the employee table's toolbar`,
        payroll_settings: `on the Payroll settings card`,
        payroll_preview: `on the Payroll settings card or the salary table`
    },
    Br = /^\s*(?:(?:please\s+)?(?:add|save|import|onboard)(?:\s+(?:them|all|everyone|the\s+employees|my\s+(?:people|employees)|these))*|go\s+ahead|do\s+it|yes,?\s+add)\b/i,
    Vr = /^\s*(?:the\s+)?(?:columns?\s+)?(?:looks?|look)\s+(?:right|good|fine|ok(?:ay)?)|^\s*(?:next|continue|go\s+ahead|confirm|done|proceed|all\s+good)\b/i,
    Hr = /^\s*(?:please\s+)?(?:map|match|use|link|put)\s+(?:the\s+)?["'“]?(.+?)["'”]?\s+(?:column\s+)?(?:to|as|for|into|→|->)\s+(?:the\s+)?["'“]?(.+?)["'”]?(?:\s+field)?\s*[.!]?\s*$/i,
    Ur = /^\s*(?:please\s+)?(?:ignore|skip|drop|don'?t\s+use|do\s+not\s+use|leave\s+out)\s+(?:the\s+)?["'“]?(.+?)["'”]?(?:\s+column)?\s*[.!]?\s*$/i;

function Wr(e) {
    if (Vr.test(e)) return [{
        op: `confirm`
    }];
    let t = Hr.exec(e);
    if (t) return [{
        op: `set_mapping`,
        column: t[1].trim(),
        field: t[2].trim()
    }];
    let n = Ur.exec(e);
    return n ? [{
        op: `ignore_column`,
        column: n[1].trim()
    }] : null
}
async function Gr() {
    let e = await mn(`confirm`, `employees`);
    return e ? e.message : `There is nothing to add yet — upload your sheet (or choose "Describe my people"), check the columns and the rows, then say "add them".`
}
var Kr = /^\s*(?:(?:please\s+)?send(?:\s+(?:the|all))?\s+invites?|invite\s+(?:them|everyone|all)|go\s+ahead|yes,?\s+send)\b/i,
    qr = /^\s*(?:(?:please\s+)?skip(?:\s+(?:it|this|this\s+step|for\s+now|invites?|the\s+invites?))*|not\s+now|later)\s*[.!]?\s*$/i,
    Jr = {
        "confirm:payroll": `Approving payroll…`,
        "confirm:company": `Saving the company setup…`,
        "confirm:employees": `Saving your employees…`,
        "confirm:invites": `Sending the invites…`
    },
    Yr = `Working on it…`;

function Xr(e) {
    let t = Di(e).trim(),
        n = /^(?:(?:please\s+)?(?:set|change|make|update|give)\s+)?([A-Za-z]{3,})\b/.exec(t) ? .[1],
        r = n && !/^(add|also|the|send|skip|approve|move|rename|remove|delete|what|how|status|yes|no|do|pf|esi|pt)$/i.test(n) ? n[0].toUpperCase() + n.slice(1).toLowerCase() : ``;
    return ai.test(t) ? `Checking your setup…` : /^\s*(?:yes,?\s*)?approve/i.test(t) ? `Approving payroll…` : Kr.test(t) ? `Sending the invites…` : qr.test(t) || /payroll\s+later/i.test(t) ? `Moving on…` : Br.test(t) ? `Saving your employees…` : ui.test(t) ? `Adding them to the table…` : ci.test(t) ? r ? `Updating ${r}'s salary…` : `Updating the salary…` : /\b(rename|move|change|set|make|update)\b/i.test(t) ? r ? `Updating ${r}…` : `Making the change…` : /\b(remove|delete|drop)\b/i.test(t) ? `Removing it…` : /\?\s*$/.test(t) ? `Looking into it…` : `Working on it…`
}
var Zr = Yr,
    Qr = [],
    $r = null;
async function ei(e, t) {
    let n = [];
    for (let r of e) {
        let e = r.op === `skip_step` ? `skip` : `confirm`,
            i = typeof r.step == `string` ? r.step : ``;
        if (!i) {
            n.push(`✗ ${Kt(r,t,``)}`);
            continue
        }
        $r ? .(`${Zr}\n${Jr[`${e}:${i}`]??(e===`skip`?`Skipping this step…`:`Working on it…`)}`);
        let a = await mn(e, i);
        if (!a) {
            window.dispatchEvent(new CustomEvent(`kai:focus-step`, {
                detail: {
                    step: i
                }
            })), n.push(`✗ I couldn't ${Ut(r)} from here . I've opened it for you. Check it, then say it again.`);
            continue
        }
        n.push(`${a.ok?`✓`:`✗`} ${a.message}`)
    }
    return n
}

function ti(e) {
    if (!e) return `The column matcher is not open.`;
    let t = e.fields(),
        n = t.filter(e => e.column).map(e => `• ${e.label} ← "${e.column}"${e.tag===`exact`?` (exact)`:e.tag===`guess`?` (Kai's guess)`:``}`),
        r = new Set(t.map(e => e.column).filter(Boolean)),
        i = e.columns().filter(e => !r.has(e));
    return G([n.length ? `Here's how your sheet's columns are matched:\n${n.join(`
`)}` : `No column is matched yet.`, i.length ? `Not used: ${i.map(e=>`"${e}"`).join(`, `)}.` : !1, `You can say "map <column> to <field>", "ignore <column>", or "columns look right" to go on to the rows.`])
}

function ni(e, t) {
    return {
        offTopic: !0,
        reply: e === `employees_map` ? ti(t.picker) : e === `employees_add` ? `On this step you add your people: upload your sheet (or choose "Describe my people"), check the columns and the rows, then say "add them".` : e === `invites` ? `On this step you invite your people to Kredily — say "send invites", or "skip" to do it later.` : `This step is done or not open yet — the left shows where you are. Use its button to go on, or tell me what you'd like to change.`
    }
}
var K;

function ri(e) {
    if (!e.length) return;
    let t = e.filter(e => e.startsWith(`✓`)).length,
        n = e => e.replace(/^[✓✗]\s*/, ``).trim().replace(/\.$/, ``),
        [r, ...i] = e;
    return {
        tone: t === e.length ? `ok` : t ? `warn` : `err`,
        title: n(r),
        rows: i.map(e => ({
            label: n(e)
        })),
        text: e.join(`
`)
    }
}

function ii(e) {
    return e.length === 1 && !e[0].startsWith(`✗`) ? e[0].replace(/^✓\s*/, ``).trim() : (K = ri(e), K ? `` : G(e))
}
var ai = /^\s*(?:status|summary|progress|what'?s\s+(?:left|done|next|pending)|what\s+is\s+(?:left|done|next|pending)|where\s+(?:are\s+we|am\s+i)|how\s+far(?:\s+along)?(?:\s+are\s+we)?)\s*[?.!]?\s*$/i;

function oi(e) {
    if (!e) return `I can't read this setup right now. The left shows where it is.`;
    let t = yr(e.cards);
    if (t) {
        let n = t.lines.filter(e => !e.later && !e.sendNow).map(e => `• ${e.text}`),
            r = (e.guide ? .needs_attention ? ? []).map(e => `• ${e.text.split(` — `)[0].replace(/\.$/,``)}`),
            i = [...t.lines.filter(e => e.later || e.sendNow).map(e => `• ${e.text}`), ...r];
        return G([i.length ? `Your setup is finished. ${i.length===1?`One thing`:`${i.length} things`} left to do:\n${i.join(`
`)}` : `Your setup is finished. Nothing is left to do.`, n.length ? `Done:\n${n.join(`
`)}` : !1])
    }
    let n = e.guide ? .steps ? ? [];
    if (!n.length) return `Kai is still setting this up. The left shows where it is.`;
    let r = e => e === `done` ? `done` : e === `skipped` ? `skipped` : e === `later` ? `left for later` : e === `current` || e === `blocked` ? `now` : `next`,
        i = n.find(t => t.key === e.guide ? .current),
        a = (e.guide ? .needs_attention ? ? []).map(e => `• ${e.text}`);
    return G([n.map(e => `• ${e.label}: ${r(e.state)}`).join(`
`), i ? `Now: ${i.label}.` : !1, a.length ? `Needs you:\n${a.join(`
`)}` : !1])
}

function si(e) {
    return e ? e === `company` ? `company` : e.startsWith(`employees`) || e === `describe` ? `employees` : e.startsWith(`payroll`) ? `payroll` : e === `invites` ? `invites` : null : null
}
var ci = /[a-z]{3,}.*\d[\d,.]*\s*(?:l\b|la?kh?|lacs?|lpa|lakhs?|k\b|cr|crore|pm\b|pa\b|per\s+month|a\s+month|\/month)|[a-z]{3,}.*\b\d{5,}\b/i;
async function li(e) {
    let t = q.getState(),
        n = t.setupE2E,
        r = n ? .guide;
    if (!t.liveRunId || !r ? .steps ? .length || n ? .stage === `done`) return;
    let i = r.steps.some(e => e.key === `payroll` && e.state !== `done` && e.state !== `skipped`) && ci.test(e),
        a = i ? `payroll` : r.current ? ? null;
    if (!a || !r.steps.some(e => e.key === a)) return;
    let o = !!n ? .cards ? .payroll_propose ? .preview,
        s = e => i && o ? e === `payroll_preview` : si(e) === a;
    if (s(t.active ? .screen)) return;
    si(t.active ? .screen) !== a && window.dispatchEvent(new CustomEvent(`kai:focus-step`, {
        detail: {
            step: a
        }
    }));
    let c = Date.now() + 5e3;
    for (; Date.now() < c && !s(q.getState().active ? .screen);) await new Promise(e => setTimeout(e, 100))
}
var ui = /\badd\s+(?!them\b|all\b|these\b|those\b|everyone\b|my\b|the\b)[a-z]{2,}/i;
async function di(e) {
    if (q.getState().active ? .screen !== `employees_add` || !ui.test(e) && !ci.test(e)) return;
    window.dispatchEvent(new CustomEvent(`kai:start-describe`));
    let t = Date.now() + 3e3;
    for (; Date.now() < t && q.getState().active ? .screen !== `describe`;) await new Promise(e => setTimeout(e, 100))
}
var fi = /^\s*(?:please\s+)?add\s+more\s+(?:people|employees|staff)\s*[.!]?\s*$/i;
async function pi(e) {
    if (!fi.test(e)) return null;
    try {
        sessionStorage.setItem(`kai:start-describe`, `1`)
    } catch {}
    si(q.getState().active ? .screen) !== `employees` && window.dispatchEvent(new CustomEvent(`kai:focus-step`, {
        detail: {
            step: `employees`
        }
    })), window.setTimeout(() => window.dispatchEvent(new Event(`kai:start-describe`)), 400);
    let t = Date.now() + 3e3;
    for (; Date.now() < t && q.getState().active ? .screen !== `describe`;) await new Promise(e => setTimeout(e, 100));
    return `The Employees table is open on the left. Add your people there, or tell me about them here, e.g. "Sasi Beta, sasi@company.com".`
}
var mi = /^\s*(?:ok(?:ay)?[,!.]?\s+|yes[,!.]?\s+|please\s+)?(?:continue|next|proceed|go\s+ahead|move\s+on|carry\s+on|done|let'?s\s+(?:continue|go|move\s+on)|(?:continue|go|move\s+on)\s+(?:to\s+)?(?:the\s+)?(?:next(?:\s+step)?|payroll|salar(?:y|ies)))\b[^\n]{0,40}$/i;

function hi() {
    try {
        return new URLSearchParams(window.location.search).get(`step`)
    } catch {
        return null
    }
}
var gi = /^\s*(?:ok(?:ay)?[,!.]?\s+|yes[,!.]?\s+|please\s+)?(?:(?:let'?s\s+)?(?:go|move|continue|proceed|head|carry\s+on|move\s+on)(?:\s+(?:on\s+)?(?:to|with|into))?(?:\s+the)?(?:\s+(?:next(?:\s+step)?|payroll|salar(?:y|ies)))?|take\s+me\s+to\s+(?:the\s+)?payroll|next(?:\s+step)?|(?:open\s+|start\s+|run\s+|set\s+up\s+)?(?:the\s+)?payroll|go\s+ahead|done)\s*(?:now|please)?\s*[.!]?\s*$/i,
    _i = /\b(?:go|move|continue|proceed|next|open|start|run|take|begin|set\s*up)\b[^\n?]{0,30}\bpayroll\b[^?]*$/i,
    vi = 2e4;
async function yi(e) {
    if (!A.getState().awaitingGo || !gi.test(e) && !_i.test(e)) return null;
    let t = await new Promise(e => {
        let t = setTimeout(() => e({
                ok: !0,
                message: ``
            }), vi),
            n = new CustomEvent(`kai:payroll-go`, {
                cancelable: !0,
                detail: {
                    done: (n, r) => {
                        clearTimeout(t), e({
                            ok: n,
                            message: r
                        })
                    }
                }
            });
        window.dispatchEvent(n), n.defaultPrevented || (clearTimeout(t), e(null))
    });
    return t ? t.ok ? t.message || `Going to payroll. I will work out the salaries next.` : t.message || `I could not open payroll just now. Press "Go to payroll" in this panel to try again.` : `Press "Go to payroll" in this panel to move on to the salaries.`
}
var bi = /^\s*(?:yes[,!.]?\s+|ok(?:ay)?[,!.]?\s+|please\s+|looks?\s+good[,!.]?\s+)?approve(?:d)?(?:\s+(?:it|this|that|them|all|(?:the\s+)?(?:payroll|salar(?:y|ies))))*\s*(?:now|please)?\s*[.!]?\s*$/i;

function xi(e) {
    if (!bi.test(e)) return null;
    let t = ``,
        n = new CustomEvent(`kai:payroll-approve`, {
            cancelable: !0,
            detail: {
                reply: e => {
                    t = e
                }
            }
        });
    return window.dispatchEvent(n), n.defaultPrevented ? t || `Approving payroll. This panel shows how it goes.` : null
}
async function Si(e) {
    if (!mi.test(e)) return null;
    let {
        active: t
    } = q.getState();
    if (t ? .screen === `employees_map`) return null;
    let n = t ? si(t.screen) : hi();
    if ((t || n !== null) && n !== `employees`) return null;
    let r = await mn(`confirm`, `employees`);
    return r ? r.message : null
}
var Ci = /\btemplate\b/i,
    wi = /\b(?:upload|sheet|file|excel|xlsx|csv)\b/i,
    Ti = /\b(?:payroll|salar(?:y|ies)|ctc)\b/i;
async function Ei(e) {
    let t = q.getState();
    if (t.active || t.liveRunId) return null;
    let n = Ci.test(e) ? `template` : Ti.test(e) && !/@/.test(e) ? `payroll` : wi.test(e) ? `upload` : null;
    if (!n) return null;
    if (n === `upload`) return `Pick your file with "Upload my own sheet" in the setup options, or attach it here with the paperclip.`;
    let r = new CustomEvent(`kai:pick-option`, {
        detail: {
            kind: n
        },
        cancelable: !0
    });
    if (window.dispatchEvent(r), !r.defaultPrevented) return null;
    if (n === `template`) return `Downloading the template. Fill in your people, then upload it with "Upload the filled template".`;
    if (n === `payroll`) return `Opening payroll setup.`;
    let i = Date.now() + 6e3;
    for (; Date.now() < i && q.getState().active ? .screen !== `describe`;) await new Promise(e => setTimeout(e, 100));
    return q.getState().active ? .screen === `describe` ? /@|,|\d/.test(e) || ui.test(e) ? `go` : `The empty table is open on the left. Tell me about your people, e.g. "Sasi Beta, sasi@company.com".` : `Opening the empty table on the left.`
}

function Di(e) {
    return e.replace(/(\d+(?:\.\d+)?)\s*(?:l+a*k+h*[a-z]{0,2}|la+cs?|lpa|lks?|lkh)\b/gi, `$1 lakh`).replace(/(\d+(?:\.\d+)?)\s*(?:crores?|crs?)\b/gi, `$1 crore`)
}
var Oi = null,
    ki = /^\s*(?:y|ya|yes|yep|yeah|yup|ok(?:ay)?|sure|confirm(?:ed)?|go\s+ahead|do\s+it|save(?:\s+it)?|haa?n?|ha|theek\s+hai|correct|right)\b[\s.!]*$/i,
    Ai = /^\s*(?:no|nope|cancel|don'?t|wrong|nahi?|not\s+right)\b/i;

function ji(e) {
    let t = e.op === `update_employee` ? e.amount : e.ctc ? ? e.gross,
        n = Number(t);
    if (t == null || t === `` || !Number.isFinite(n) || n <= 0) return Ut(e);
    let r = e.op === `update_employee` ? `` : e.ctc != null && e.ctc !== `` ? ` (CTC)` : ` (Gross)`;
    return `${Ut(e)} to ₹${n.toLocaleString(`en-IN`)} a year${r}`
}

function Mi(e) {
    let t = Oi;
    if (!t || (Oi = null, Date.now() - t.at > 10 * 6e4)) return null;
    if (Ai.test(e)) return `OK, I haven't saved it. Tell me the right person or amount.`;
    if (!ki.test(e)) return null;
    let {
        active: n
    } = q.getState();
    if (!n || n.screen !== t.screen) return `The salary screen is no longer open, so I did not save it. Open payroll and tell me again.`;
    let r = Qt(t.screen, t.ops, n.adapters);
    return r.summary || (r.changed ? `Saved. The left shows it.` : `That didn't go through. Check the left.`)
}
var Ni = /\b(?:why|which|what|who)\b[^\n]{0,40}\b(?:fail(?:ed|ing|ures?)?|not\s+added|did\s*n[o']?t\s+(?:get\s+)?add(?:ed)?|errors?)\b/i;

function Pi(e) {
    if (!Ni.test(e)) return null;
    let t = [...x.getState().messages].reverse().find(e => e.importProgress) ? .importProgress,
        n = t ? .failedRows ? ? [],
        r = (t ? .notes ? ? []).filter(e => /kept back/.test(e));
    if (!n.length && !r.length) return null;
    let i = n.slice(0, 10).map(e => `• Row ${e.row}, ${e.name}: ${e.why||`not added (no reason was given)`}`),
        a = n.length + (t ? .held ? ? 0);
    return [`${a} ${a===1?`row was`:`rows were`} not added:`, ...i, ...n.length > 10 ? [`and ${n.length-10} more.`] : [], ...r.map(e => `• ${e}`), `Fix them on the left, then add them again.`].join(`
`)
}
async function Fi(e) {
    let t = Di(e);
    K = void 0;
    let n = Pi(t);
    if (n) return n;
    let r = await pi(t);
    if (r) return r;
    let i = Mi(t);
    if (i) return i;
    let a = await yi(t);
    if (a) return a;
    let o = xi(t);
    if (o) return o;
    let s = await Si(t);
    if (s) return s;
    let c = await Ei(t);
    if (c && c !== `go`) return c;
    await li(t), await di(t);
    let {
        active: l,
        liveRunId: u,
        pending: d,
        setPending: f
    } = q.getState(), p = l ? ? {
        screen: `step_done`,
        adapters: {},
        runId: u ? ? null
    };
    if (ai.test(t)) return oi(q.getState().setupE2E);
    let {
        screen: m,
        adapters: h
    } = p;
    if ((m === `payroll_preview` || m === `payroll_settings`) && ui.test(t) && !ci.test(t) && !/\d/.test(t)) return `Payroll is being set up for the people already added, so I can't add someone here. Finish payroll first (approve it, or "Do payroll later"), then add them from Employees and set their salary in Payroll → People & Salaries.`;
    let g = m === `describe` || m === `employees_preview`;
    if (m === `employees_add` && Br.test(t)) return Gr();
    if (m === `invites` && Kr.test(t)) return ii(await ei([{
        op: `confirm_step`,
        step: `invites`
    }], m));
    if (m === `invites` && qr.test(t)) return ii(await ei([{
        op: `skip_step`,
        step: `invites`
    }], m));
    let _ = [],
        v = ``,
        y = [],
        b = g ? pt(t, d) : m === `employees_map` ? (() => {
            let e = Wr(t);
            return e ? {
                ops: e
            } : null
        })() : null,
        x = Rr(t),
        S = m === `employees_map` || m === `employees_add` || m === `invites` || m === `step_done`;
    if (b && `skip` in b && b.skip) return G([`That one is needed before you can save - what is it?`]);
    if (b) _ = b.ops ? ? [];
    else {
        let e;
        try {
            e = await Nr({
                screen: m,
                message: t,
                state: g ? Li(h.employees) : Ii(m, h),
                pending: d,
                run_id: p.runId,
                history: x,
                ...m === `payroll_preview` && h.payrollPreview ? .amounts ? {
                    amounts: h.payrollPreview.amounts()
                } : {}
            })
        } catch (e) {
            if (S && !(e instanceof Mr)) return ni(m, h);
            throw e
        }
        if (S && !e.ok && !Ar(e)) return ni(m, h);
        if (m === `employees_add` && e.ok && (e.ops ? ? []).some(e => e ? .op === `save`)) return await Gr();
        if (Ar(e)) return null;
        if (!e.ok) return Fr(e);
        _ = e.ops ? ? [], v = e.reply ? ? ``;
        let n = Ir.exec(v),
            r = (e.skipped ? ? []).map(e => Lr(e, m));
        if ((r.length || n) && (r.length ? console.warn(`[kai assist] server skipped`, JSON.stringify(e.skipped)) : console.warn(`[kai assist] server skipped`, n ? .[1], `op(s) without a reason:`, v), y = r.length ? r : [`✗ ${n?.[1]??`Some`} change${n?.[1]===`1`?``:`s`} could not be applied (Kai's answer for it was not valid).`], v = ``), _.length === 0 && !v.trim() && y.length === 0) return `I didn't catch a change to make there. Try saying it another way — or ${U.charAt(0).toLowerCase()}${U.slice(1)}`
    }
    let C = _.filter(e => e ? .op === `add_employee_salary` || e ? .op === `update_employee`);
    if (C.length && (m === `payroll_preview` || m === `payroll_settings`) && !h.payrollPreview ? .holdsSalaries) return Oi = {
        screen: m,
        ops: _.filter(e => !xt.has(String(e ? .op))),
        at: Date.now()
    }, `Just to confirm: ${C.slice(0,5).map(e=>ji(e)).join(`; `)}${C.length>5?` and ${C.length-5} more`:``}. Say yes to save, or tell me what to change.`;
    let ee = _.filter(e => xt.has(String(e ? .op)));
    _ = _.filter(e => !xt.has(String(e ? .op)));
    let w = _.length || !ee.length ? Qt(m, _, h) : {
            results: [],
            asks: [],
            summary: ``,
            changed: !1,
            undoable: !1
        },
        T = ee.length && !w.results.some(e => !e.ok) ? await ei(ee, m) : [],
        te = ``;
    if (m === `describe` && h.employees) {
        let e = at(h.employees.rows());
        f(e ? .pending ? ? null), te = e ? .text ? ? ``
    } else g && f(null);
    let E = T.length === 1 && !T[0].startsWith(`✗`),
        D = w.card && !y.length ? w.card : !w.results.length && !y.length && !E ? ri(T) : void 0;
    K = D;
    let ne = !!D && !w.card,
        re = w.results.filter(e => e.ok).length,
        O = w.results.some(e => !e.ok) || y.length > 0,
        ie = (w.results.length > 0 || y.length > 0) && re === 0 && !T.some(e => e.startsWith(`✓`));
    for (let e of w.results) e.ok || console.warn(`[kai assist] op refused`, e.op, e.message);
    return G([O || w.results.length > 0 || w.asks.length > 0 || T.length > 0 ? !1 : v, !D && (w.results.length || !w.changed) && !(ee.length && !_.length) ? w.summary : !1, y.join(`
`), ne ? !1 : E ? T[0].replace(/^✓\s*/, ``).trim() : T.join(`
`), ...w.asks, !D && w.undoable && zr[m] && `You can undo this with "Undo Kai changes" ${zr[m]}.`, !D && ie && `Nothing was changed.`, te]) || (D ? `` : `Nothing was changed. I didn't get a change I could make. ${U}`)
}

function Ii(e, t) {
    if (e === `company`) return t.company ? .getState() ? ? null;
    if (e === `employees_map`) return t.picker ? {
        fields: t.picker.fields(),
        columns: t.picker.columns()
    } : null;
    if (e === `employees_add` || e === `invites` || e === `step_done`) return null;
    if (e === `payroll_preview`) {
        let e = t.payrollPreview ? .getState() ? ? {},
            n = t.payrollSettings ? .getState();
        return { ...e,
            ...n ? .settings === void 0 ? {} : {
                settings: n.settings,
                pf_formula_options: n.pf_formula_options,
                pf_components: n.pf_components
            }
        }
    }
    if (e === `payroll_settings`) {
        let e = t.payrollSettings ? .getState() ? ? null,
            n = t.payrollPreview ? .getState() ? .employees;
        return Array.isArray(n) ? { ...e && typeof e == `object` ? e : {},
            employees: n
        } : e
    }
    return null
}

function Li(e) {
    if (!e) return null;
    let t = e.columns(),
        n = Ri.map(([e, n]) => [e, n.map(e => Qe(e, t)).find(Boolean) ? ? null]).filter(e => !!e[1]);
    return {
        columns: t,
        rows: e.rows().map(e => {
            let t = {
                id: String(e.row),
                name: zi(e.values)
            };
            for (let [r, i] of n)(e.values[i] ? ? ``).trim() && (t[r] = e.values[i].trim());
            return t
        })
    }
}
var Ri = [
    [`department`, [`Department`]],
    [`sub_department`, [`Sub Department`, `Sub-Department`, `Sub Department Name`]],
    [`designation`, [`Designation`]],
    [`grade`, [`Grade`]],
    [`work_location`, [`Work Location`, `Location`]],
    [`employee_type`, [`Employee Type`]],
    [`date_of_joining`, [`Date of Joining(DD/MM/YYYY)`, `Date of Joining`, `DOJ`]]
];

function zi(e) {
    return (e[`Full Name`] ? ? ``).trim() || [e[j], e[ze]].map(e => (e ? ? ``).trim()).filter(Boolean).join(` `)
}
var Bi = /^\/(?:_app\/)?onboarding(?:\/|$)/,
    Vi = `Ask Kai anyway`,
    Hi = null,
    Ui = null;
async function Wi(e) {
    if (Ui !== null && e === Ui) return Ui = null, console.info(`[kai assist] Ask Kai anyway — normal Kai chat`), !1;
    if (e === `Ask Kai anyway` && Hi !== null) {
        let e = Hi;
        return Hi = null, x.setState(e => ({
            messages: e.messages.map(e => e.suggestedReplies ? .includes(`Ask Kai anyway`) ? { ...e,
                suggestedReplies: []
            } : e)
        })), Ui = e, setTimeout(() => void x.getState().send(e), 0), !0
    }
    if (Hi = null, typeof window > `u` || !Bi.test(window.location.pathname)) return console.info(`[kai assist] not on a setup route — normal Kai chat`), !1;
    console.info(`[kai assist] handling on`, q.getState().active ? .screen);
    let t = {
            id: W(),
            role: `user`,
            content: e,
            at: Date.now()
        },
        n = W();
    Qr = [], Zr = Xr(e), x.setState(e => ({
        messages: [...e.messages, t, {
            id: n,
            role: `assistant`,
            content: Zr,
            working: !0,
            at: Date.now() + 1
        }],
        error: null
    }));
    let r = () => x.setState(e => ({
            messages: e.messages.filter(e => e.id !== t.id && e.id !== n)
        })),
        i = q.getState().active ? .runId ? ? q.getState().liveRunId ? ? null;
    $r = e => x.setState(t => ({
        messages: t.messages.map(t => t.id === n && t.working ? { ...t,
            content: e
        } : t)
    }));
    let a = (e, r) => {
        x.setState(t => ({
            messages: t.messages.map(t => t.id === n ? { ...t,
                content: e,
                working: !1,
                ...r ? {
                    change: r
                } : {}
            } : t)
        })), bn(i, t, {
            id: n,
            role: `assistant`,
            content: e,
            at: t.at + 1,
            ...r ? {
                change: r
            } : {}
        }, Qr.splice(0))
    };
    try {
        let t = await Fi(e);
        if (t === null) return console.info(`[kai assist] off-topic — handed to normal Kai chat`), r(), !1;
        if (typeof t != `string`) return $r = null, console.info(`[kai assist] off-topic — kept in setup`), q.getState().setupOnly ? (a(`${t.reply}\n\n${Ki}`), !0) : (a(t.reply), Hi = e, x.setState(e => ({
            messages: e.messages.map(e => e.id === n ? { ...e,
                suggestedReplies: [Vi]
            } : e)
        })), !0);
        $r = null;
        let i = K;
        return K = void 0, a(t, i), !0
    } catch (e) {
        return $r = null, a(Pr(e)), !0
    } finally {
        x.getState().messages.some(e => e.id === n && e.working) && a(Pr(null))
    }
}
var Gi = !1,
    Ki = `Right now I can help with setting up your company here. Kai's full assistant (questions about leave, attendance, payroll and more) comes with the Kai add-on.`;
async function qi(e) {
    let t = await Wi(e);
    if (t || !q.getState().setupOnly) return t;
    let n = Date.now();
    return x.setState(t => ({
        messages: [...t.messages, {
            id: W(),
            role: `user`,
            content: e,
            at: n
        }, {
            id: W(),
            role: `assistant`,
            content: Ki,
            at: n + 1
        }],
        error: null
    })), !0
}

function Ji() {
    Gi || (Gi = !0, S(qi), C((e, t, n) => {
        if (typeof window > `u` || !Bi.test(window.location.pathname)) return !1;
        let r = new CustomEvent(`kai:attach-sheet`, {
            detail: {
                attachmentId: t[0],
                conversationId: n
            },
            cancelable: !0
        });
        window.dispatchEvent(r);
        let i = Date.now(),
            a = r.defaultPrevented ? `Reading your sheet. The left shows it in a moment.` : `A setup is already in progress. To use a different sheet, choose "Upload a new sheet" in it, or start over from the ··· menu.`;
        return x.setState(t => ({
            messages: [...t.messages, {
                id: W(),
                role: `user`,
                content: e,
                at: i
            }, {
                id: W(),
                role: `assistant`,
                content: a,
                at: i + 1
            }],
            error: null
        })), !0
    }))
}
var q = c(e => ({
    active: null,
    liveRunId: null,
    setupE2E: null,
    pending: null,
    setPending: t => e({
        pending: t
    }),
    setupOnly: !1
}));

function Yi(e, t, n = null) {
    Ji();
    let r = {
        screen: e,
        adapters: t,
        runId: n
    };
    return q.setState({
        active: r
    }), () => {
        q.getState().active === r && q.setState({
            active: null,
            pending: null
        })
    }
}

function Xi(e, t = null) {
    e && Ji();
    let n = q.getState();
    (n.liveRunId !== e || n.setupE2E !== t) && q.setState({
        liveRunId: e,
        setupE2E: e ? t : null
    })
}
var Zi = c(() => ({
    check: null
}));

function Qi(e) {
    let t = Zi.getState().check;
    JSON.stringify(t) !== JSON.stringify(e) && Zi.setState({
        check: e
    })
}

function $i(e) {
    return window.dispatchEvent(new CustomEvent(`kai:employees-row`, {
        detail: {
            row: e
        },
        cancelable: !0
    })) ? ta() ? (Me({
        showFailed: !0
    }), window.dispatchEvent(new CustomEvent(`kai:focus-step`, {
        detail: {
            step: `employees`
        }
    })), !0) : !1 : !0
}

function ea() {
    return window.dispatchEvent(new CustomEvent(`kai:employees-fix`, {
        cancelable: !0
    })) ? ta() ? (Me({
        showFailed: !0
    }), window.dispatchEvent(new CustomEvent(`kai:focus-step`, {
        detail: {
            step: `employees`
        }
    })), !0) : !1 : !0
}

function ta() {
    let e = q.getState().liveRunId;
    if (!e) return !1;
    try {
        return !!sessionStorage.getItem(`kai:failed-rows:${e}`)
    } catch {
        return !1
    }
}

function na(e) {
    return i({
        mutationFn: e => a(`/ai/chat/resolve/`, {
            method: `POST`,
            body: JSON.stringify(e)
        }),
        ...e ? .onSuccess ? {
            onSuccess: e.onSuccess
        } : {},
        ...e ? .onError ? {
            onError: e.onError
        } : {}
    })
}

function ra() {
    return i({
        mutationFn: e => a(`/ai/chat/approve/`, {
            method: `POST`,
            body: JSON.stringify(e)
        }),
        onSuccess: () => T(E)
    })
}

function ia() {
    return i({
        mutationFn: e => a(`/ai/chat/workflow/`, {
            method: `POST`,
            body: JSON.stringify(e)
        }),
        onSuccess: () => T(E)
    })
}

function aa() {
    return i({
        mutationFn: e => a(`/ai/chat/feedback/`, {
            method: `POST`,
            body: JSON.stringify(e)
        })
    })
}

function oa(e, t, n, r) {
    window.dispatchEvent(new CustomEvent(`kai:left-action`, {
        detail: {
            kind: e,
            summary: t,
            runId: n,
            at: Date.now(),
            ...r ? {
                change: r
            } : {}
        }
    }))
}

function sa(e) {
    let t = e.filter(Boolean);
    return t.length <= 2 ? t.join(` and `) : t.length === 3 ? `${t[0]}, ${t[1]} and ${t[2]}` : `${t[0]}, ${t[1]} and ${t.length-2} others`
}
var ca = c(e => ({
        target: null,
        seq: 0,
        show: t => e(e => ({
            target: t,
            seq: e.seq + 1
        })),
        clear: () => e({
            target: null
        })
    })),
    la = [`onboarding`],
    ua = {
        exclude: ee
    },
    da = (0, O.createContext)({
        run: null,
        failing: !1,
        observed: !1,
        enabled: !1,
        deciding: !1
    });

function fa() {
    let e = _(`copilot`),
        t = _(`onboarding.v2`),
        {
            data: n
        } = D(t),
        r = n ? .onboarding_kai;
    return t && r ? .available === !0 && (e || r ? .e2e === !0 || r ? .setup_grace === !0)
}

function pa({
    children: e
}) {
    let t = fa(),
        n = _(`onboarding.v2`),
        {
            data: r,
            isError: i
        } = D(n),
        a = n && r === void 0 && !i,
        o = te(t);
    ne(o.run, o.observed, la, ua);
    let s = (0, O.useMemo)(() => ({ ...o,
            enabled: t,
            deciding: a
        }), [o, t, a]),
        c = Dn(e => e.ids),
        l = o.run,
        u = l && l.workflow === `onboarding_e2e` && (!re.has(l.state) || l.state === `completed` && !c.includes(l.run_id)) ? l.run_id : null,
        d = u ? l ? .e2e ? ? null : null;
    return (0, O.useEffect)(() => {
        Xi(u, d)
    }, [u, d]), (0, O.useEffect)(() => () => Xi(null), []), (0, k.jsx)(da.Provider, {
        value: s,
        children: e
    })
}

function ma() {
    return (0, O.useContext)(da)
}

function ha() {
    let {
        run: e
    } = ma();
    return (0, O.useCallback)(t => {
        !e || e.workflow !== `onboarding_e2e` || re.has(e.state) || a(E, {
            method: `POST`,
            body: JSON.stringify({
                run_id: e.run_id,
                action: `import_started`,
                job_id: t
            })
        }).then(() => T(E)).catch(() => void 0)
    }, [e])
}

function ga() {
    let {
        run: e
    } = ma();
    return (0, O.useCallback)(async t => {
        if (!(!e || e.workflow !== `onboarding_e2e` || re.has(e.state))) {
            try {
                await a(E, {
                    method: `POST`,
                    body: JSON.stringify({
                        run_id: e.run_id,
                        action: `payroll_started`,
                        job_id: t
                    })
                })
            } catch {}
            T(E)
        }
    }, [e])
}
var _a = new Set;

function va(e, t) {
    let n = `${e}:${t}`;
    _a.has(n) || (_a.add(n), a(E, {
        method: `POST`,
        body: JSON.stringify({
            run_id: e,
            action: `import_retry`,
            job_id: t
        })
    }).then(() => T(E)).catch(() => _a.delete(n)))
}

function ya() {
    let {
        run: e
    } = ma();
    return e && e.workflow === `onboarding_e2e` && !re.has(e.state) ? e.run_id : null
}
var ba = new Map;

function xa(e) {
    ba.set(e, Date.now())
}

function Sa(e, t) {
    let n = t ? ba.get(t) : void 0;
    if (n && Date.now() - n < 6e4) return !0;
    let r = e ? .cards,
        i = r ? .payroll_propose ? ? null,
        a = r ? .cp2_approve ? ? null;
    return (r ? .payroll ? ? null) ? .reproposing === !0 || i && (i.status === `active` || i.preview || i.proposal_id) && i.skipped !== !0 ? !0 : !!a && (a.approval_pending === !0 || a.status === `active` || a.status === `parked`)
}

function Ca(e, t) {
    let n = e ? .cards ? .payroll_propose ? ? null;
    return n && n.payroll_later === !0 ? !0 : Sa(e, t) ? !1 : n && n.error === `payroll_later` || n && n.skipped === !0 && n.waiting_for_salaries !== !0 ? !0 : e ? .guide ? .steps.find(e => e.key === `payroll`) ? .state === `skipped`
}
var wa = `kai:payroll-replace-file`,
    Ta = `kai:left-upload`;

function Ea(e, t) {
    return !window.dispatchEvent(new CustomEvent(Ta, {
        detail: {
            file: e,
            flow: t
        },
        cancelable: !0
    }))
}
var J = e => e.toLowerCase().replace(/[^a-z0-9]/g, ``);

function Da(e, t) {
    let n = Object.keys(e).find(e => e === t) ? ? Object.keys(e).find(e => J(e) === J(t)),
        r = n === void 0 ? void 0 : e[n];
    if (typeof r == `number` && Number.isFinite(r)) return r;
    if (typeof r == `string` && r.trim() !== `` && Number.isFinite(Number(r.replace(/,/g, ``)))) return Number(r.replace(/,/g, ``));
    let i = e.component_breakdown;
    if (Array.isArray(i))
        for (let e of i) {
            let n = e && typeof e == `object` ? e : {},
                r = String(n.name ? ? n.component ? ? ``);
            if (r && J(r) === J(t)) {
                let e = n.amount && typeof n.amount == `object` ? n.amount.default : n.amount,
                    t = Number(e);
                return e != null && e !== `` && Number.isFinite(t) ? t : null
            }
        }
    return null
}
var Oa = e => String(e.employee_id ? ? e[`Emp Id`] ? ? e[`Emp ID`] ? ? ``),
    ka = new Set([`empid`, `employeeid`, `fullname`, `name`, `emailid`, `email`, `phonenumber`, `salarystructure`, `ctc`, `annualctc`, `gross`, `grosssalary`, `netpay`, `total`, `totalofallcomponents`, `componentbreakdown`, `pfinfo`, `payrollsettings`, `source`, `error`, `department`, `designation`]);

function Aa(e, t, n, r = !1) {
    let i = new Map;
    for (let e of n)
        for (let t of [...Object.keys(e.earnings_components ? ? {}), ...Object.keys(e.deduction_components ? ? {})]) i.set(J(t), t);
    let a = new Map(e.map(e => [Oa(e), e])),
        o = [];
    for (let e of t) {
        let t = Oa(e),
            n = t ? a.get(t) : void 0;
        if (!t || !n) continue;
        let s = new Set([...i.values(), ...Object.keys(e).filter(t => !ka.has(J(t)) && !/ctc/i.test(t) && Da(e, t) !== null)]);
        for (let a of s) {
            let s = Da(e, a);
            s === null || s === Da(n, a) || o.push({
                employee_id: t,
                component: i.get(J(a)) ? ? a,
                annual_amount: Math.round(r ? s * 12 : s)
            })
        }
    }
    let s = new Set;
    return o.filter(e => {
        let t = `${e.employee_id}|${J(e.component)}`;
        return s.has(t) ? !1 : (s.add(t), !0)
    })
}

function ja(e, t, n = !1) {
    let r = new Map(e.map(e => [Oa(e), e])),
        i = [
            [`CTC`, e => J(e) === `ctc` || J(e) === `annualctc`],
            [`Gross`, e => J(e) === `gross` || J(e) === `grosssalary`]
        ],
        a = [];
    for (let e of t) {
        let t = Oa(e),
            o = t ? r.get(t) : void 0;
        if (!(!t || !o))
            for (let [r, s] of i) {
                let i = Object.keys(e).find(s);
                if (!i) continue;
                let c = Da(e, i);
                c === null || c === Da(o, i) || a.push({
                    employee_id: t,
                    component: r,
                    annual_amount: Math.round(n && !/annual/i.test(i) ? c * 12 : c)
                })
            }
    }
    return a
}

function Ma(e, t = e.structures ? ? [], n = e.data ? ? [], r) {
    let i = n.find(e => {
            let t = e.pf_info;
            return t && typeof t == `object` && t.company_pf_formula
        }),
        a = { ...e,
            structures: t,
            data: n
        },
        o = Aa(e.data ? ? [], n, t, e.is_monthly === !0);
    return o.length && (a.overrides = o), i && (a.company_pf_formula = String(i.pf_info.company_pf_formula)), r && (a.payroll_settings = { ...e.payroll_settings,
        ...r
    }, a.company_pf_formula = r.pf_formula), a
}
var Na = new Set;

function Pa(e) {
    return Na.add(e), () => {
        Na.delete(e)
    }
}
async function Fa() {
    await Promise.all([...Na].map(e => e()))
}
var Ia = new Set([`will_be_skipped`, `already_executed`, `not_upcoming`]),
    La = `That approval is no longer valid and Kai could not refresh it — try again.`;

function Ra({
    runId: e,
    approvalId: t
}) {
    let n = ia(),
        i = ra(),
        a = r(),
        s = x(e => e.requestDrain),
        c = x(e => e.appendServerTurn),
        l = x(e => e.threadKey),
        u = x(e => e.conversationId),
        d = (0, O.useRef)(!1),
        [f, p] = (0, O.useState)(!1),
        [m, h] = (0, O.useState)(!1),
        [g, _] = (0, O.useState)(!1),
        [v, y] = (0, O.useState)(null),
        [b, S] = (0, O.useState)(null),
        C = (0, O.useRef)(t);
    return (0, O.useEffect)(() => {
        C.current !== t && (C.current = t, !d.current && (h(!1), _(!1), y(null), S(null), fn(`payroll`)))
    }, [t]), {
        approve: (0, O.useCallback)(async () => {
            if (d.current || !e || !t) return console.warn(`[approve payroll] not sent`, {
                inFlight: d.current,
                runId: e,
                approvalId: t
            }), !1;
            let r = dn(`payroll`);
            if (!r) return console.warn(`[approve payroll] not sent — payroll action locked`, {
                runId: e,
                approvalId: t
            }), S(ln), !1;
            d.current = !0, p(!0), y(null), S(null);
            let f = `before_approve`;
            try {
                try {
                    await Fa()
                } catch (n) {
                    return console.warn(`[approve payroll] failed`, {
                        stage: f,
                        runId: e,
                        approvalId: t,
                        err: n
                    }), y(`Could not save your payroll settings — nothing was approved. Try again.`), !1
                }
                f = `preview_steps`;
                let r = await n.mutateAsync({
                        run_id: e,
                        action: `preview_steps`
                    }),
                    o = r ? .workflow ? .steps,
                    s = Array.isArray(o) ? o.find(e => e.step === `defaults`) : void 0;
                if (r ? .ok !== !1 && s ? .will_run && s.batchable && s.digest) {
                    f = `approve_steps`;
                    let r = await n.mutateAsync({
                        run_id: e,
                        action: `approve_steps`,
                        steps: [{
                            step: `defaults`,
                            digest: s.digest
                        }]
                    });
                    if (r ? .ok === !1) {
                        let n = r.workflow ? ? {},
                            i = (n.excluded ? ? []).map(e => e.reason ? ? ``);
                        if (!(n.error === `nothing_granted` && i.every(e => Ia.has(e)))) return console.warn(`[approve payroll] defaults not granted`, {
                            runId: e,
                            approvalId: t,
                            workflow: n
                        }), y(i.includes(`payload_changed_since_preview`) || n.error === `payload_changed_since_preview` || n.error === `busy` ? `The defaults changed meanwhile — look again and approve.` : n.message ? ? `Could not pre-approve the defaults — try again.`), !1
                    }
                }
                f = `approve`;
                let d = await i.mutateAsync({
                    approval_token: t,
                    conversation_id: u
                });
                return d ? .error ? (console.warn(`[approve payroll] refused`, {
                    stage: f,
                    runId: e,
                    approvalId: t,
                    error: d.error
                }), y(d.error), !1) : (h(!0), d ? .turn && c(d.turn, l), a.invalidateQueries({
                    queryKey: [`onboarding`]
                }), !0)
            } catch (r) {
                if (console.warn(`[approve payroll] failed`, {
                        stage: f,
                        runId: e,
                        approvalId: t,
                        status: r instanceof o ? r.status : void 0,
                        err: r
                    }), r instanceof o && r.code === `CONFLICT` && /already rejected/i.test(r.message)) return y(r.message), T(E), !1;
                if (r instanceof o && r.status === 409 && /already approved/i.test(r.message)) return h(!0), _(!0), T(E), a.invalidateQueries({
                    queryKey: [`onboarding`]
                }), !1;
                if (r instanceof o && r.status === 409) {
                    try {
                        let t = await n.mutateAsync({
                            run_id: e,
                            action: `advance`
                        });
                        if (t && t.ok === !1) {
                            let e = t.workflow ? .message;
                            y(typeof e == `string` && e ? e : La)
                        } else S(`That approval had expired — Kai refreshed it. Approve again.`)
                    } catch {
                        y(La)
                    }
                    return T(E), !1
                }
                return y(r instanceof o ? za(r) : `Could not approve — try again.`), !1
            } finally {
                r(), d.current = !1, p(!1), s()
            }
        }, [e, t, n, i, u, c, l, a, s]),
        busy: f,
        decided: m,
        alreadyApproved: g,
        error: v,
        notice: b
    }
}

function za(e, t = `Could not approve — try again.`) {
    if (e.status >= 500) return t;
    let n = e.details;
    return typeof n ? .message == `string` && n.message ? n.message : typeof n ? .error == `string` && n.error ? n.error : e.message || t
}
var Ba = e => `kai:renames:${e}`;

function Va(e) {
    try {
        return JSON.parse(sessionStorage.getItem(Ba(e)) ? ? `{}`)
    } catch {
        return {}
    }
}

function Ha(e, t, n) {
    let r = q.getState().liveRunId;
    if (!r || !t.trim() || !n.trim() || t.trim().toLowerCase() === n.trim().toLowerCase()) return;
    let i = Va(r),
        a = { ...i[e] ? ? {}
        };
    for (let e of Object.keys(a)) a[e].toLowerCase() === t.trim().toLowerCase() && (a[e] = n.trim());
    a[t.trim()] = n.trim(), i[e] = a;
    try {
        sessionStorage.setItem(Ba(r), JSON.stringify(i))
    } catch {}
}
var Ua = [
    [`department`, `Department`],
    [`designation`, `Designation`],
    [`grade`, `Grade`],
    [`location`, `Work Location`]
];

function Wa(e, t, n, r) {
    if (!e || !n.trim()) return null;
    let i = Va(e)[t] ? ? {},
        a = Object.keys(i).find(e => e.toLowerCase() === n.trim().toLowerCase());
    if (!a) return null;
    let o = i[a],
        s = e => r.some(t => t.toLowerCase() === e.toLowerCase());
    return s(o) && !s(n) ? o : null
}
var Ga = [`mon`, `tue`, `wed`, `thu`, `fri`, `sat`, `sun`],
    Ka = 1200,
    qa = `data-flash`;

function Y(e) {
    if (typeof document > `u`) return;
    let t = () => {
        let t = document.querySelector(`[data-field-id="${CSS.escape(e)}"]`);
        t && (t.setAttribute(qa, `1`), setTimeout(() => t.removeAttribute(qa), Ka))
    };
    typeof requestAnimationFrame == `function` ? requestAnimationFrame(t) : t()
}
var X = {
        item: (e, t, n) => `${e}:${n?`${n}/`:``}${t}`,
        daysOff: `days_off`,
        attendance: e => `attendance.${e}`,
        leaveYear: `leave.year`,
        leaveType: e => `leave:${e}`,
        holiday: e => `holiday:${e}`
    },
    Z = (e, t) => e.trim().toLowerCase() === t.trim().toLowerCase(),
    Ja = {
        bengaluru: `Karnataka`,
        bangalore: `Karnataka`,
        mysuru: `Karnataka`,
        mysore: `Karnataka`,
        mangaluru: `Karnataka`,
        mumbai: `Maharashtra`,
        pune: `Maharashtra`,
        nagpur: `Maharashtra`,
        nashik: `Maharashtra`,
        thane: `Maharashtra`,
        delhi: `Delhi`,
        "new delhi": `Delhi`,
        chennai: `Tamil Nadu`,
        coimbatore: `Tamil Nadu`,
        madurai: `Tamil Nadu`,
        hyderabad: `Telangana`,
        kolkata: `West Bengal`,
        ahmedabad: `Gujarat`,
        surat: `Gujarat`,
        vadodara: `Gujarat`,
        noida: `Uttar Pradesh`,
        lucknow: `Uttar Pradesh`,
        kanpur: `Uttar Pradesh`,
        gurugram: `Haryana`,
        gurgaon: `Haryana`,
        kochi: `Kerala`,
        cochin: `Kerala`,
        thiruvananthapuram: `Kerala`,
        trivandrum: `Kerala`,
        jaipur: `Rajasthan`,
        chandigarh: `Chandigarh`,
        indore: `Madhya Pradesh`,
        bhopal: `Madhya Pradesh`,
        visakhapatnam: `Andhra Pradesh`,
        vijayawada: `Andhra Pradesh`,
        bhubaneswar: `Odisha`,
        guwahati: `Assam`,
        patna: `Bihar`,
        ranchi: `Jharkhand`,
        dehradun: `Uttarakhand`,
        panaji: `Goa`,
        goa: `Goa`,
        puducherry: `Puducherry`,
        pondicherry: `Puducherry`
    };

function Ya(e) {
    let t = e.trim();
    return {
        name: t,
        address_line_1: ``,
        address_line_2: ``,
        city: t,
        state: Ja[t.toLowerCase()] ? ? ``,
        country: `India`,
        pin: ``,
        is_branch: !0
    }
}

function Xa(e) {
    if (!e) return `address`;
    let t = [!e.address_line_1.trim() && `address line 1`, !e.city.trim() && `city`, !e.state.trim() && `state`, !/^\d{6}$/.test(e.pin.trim()) && (e.pin.trim() ? `a 6-digit pincode` : `pincode`)].filter(Boolean);
    return t.length ? t.join(`, `) : null
}

function Za(e) {
    let t = e.structure.location_details ? ? [],
        {
            location_details: n,
            ...r
        } = e.structure;
    return { ...e,
        structure: { ...r,
            locations: e.structure.locations.map(e => t.find(t => Z(t.name, e)) ? ? Ya(e))
        }
    }
}
var Qa = [`mon`, `tue`, `wed`, `thu`, `fri`, `sat`, `sun`],
    $a = {
        Monthly: `monthly`,
        Quarterly: `quarterly`,
        "Half Yearly": `half_yearly`,
        Yearly: `annual`
    },
    eo = {
        monthly: `Monthly`,
        quarterly: `Quarterly`,
        half_yearly: `Half Yearly`,
        annual: `Yearly`
    },
    to = {
        casual: `casual_leave`,
        sick: `sick_leave`,
        earned: `earned_leave`,
        privilege: `earned_leave`,
        maternity: `maternity_leave`,
        paternity: `paternity_leave`,
        "comp off": `comp_off_leave`,
        "loss of pay": `loss_of_pay_leave`,
        lop: `loss_of_pay_leave`,
        "work from home": `work_from_home`,
        wfh: `work_from_home`,
        "on duty": `on_duty_leave`,
        event: `event_leave`
    };

function no(e) {
    let t = e.toLowerCase().replace(/\bleave\b/g, ``).trim();
    return to[t] ? ? `leave_type_${t.replace(/[^a-z0-9]+/g,`_`).replace(/^_|_$/g,``)||`custom`}`
}

function ro(e) {
    let t = e.replace(/\bleave\b/gi, ``).trim().split(/\s+/).filter(Boolean);
    return (t.length > 1 ? t[0][0] + t[1][0] : (t[0] ? ? `L`).slice(0, 2)).toUpperCase().slice(0, 2)
}

function io(e) {
    return Array.from({
        length: 5
    }, () => Qa.map(t => e.includes(t) ? `0` : `2`))
}

function ao(e) {
    return Qa.filter((t, n) => e.every(e => e[n] === `0`))
}

function oo(e) {
    let t = e.work_week;
    (!t.grid || t.grid.length !== 5) && (t.grid = io(t.days_off)), t.days_off = ao(t.grid);
    let n = e.attendance;
    n.grace_in_minutes ? ? = n.grace_minutes, n.grace_out_minutes ? ? = n.grace_minutes, n.break_minutes ? ? = 0, n.full_day_minutes ? ? = Math.round(n.full_day_min_hours * 60), n.half_day_minutes ? ? = Math.round((n.full_day_minutes ? ? 0) / 2), n.grace_minutes = n.grace_in_minutes, n.full_day_min_hours = Math.round((n.full_day_minutes ? ? 0) / 60 * 100) / 100;
    for (let t of e.leave.types) t.leave_type ? ? = no(t.name), t.short_name ? ? = ro(t.name), t.accrual_frequency ? ? = eo[t.credit_cycle] ? ? `Monthly`, t.accrual ? ? = t.accrual_frequency !== `Yearly`, t.accrual || (t.accrual_frequency = `Yearly`), t.accrual_period ? ? = `Start`, t.credit_cycle = $a[t.accrual_frequency] ? ? t.credit_cycle;
    let r = e.structure.locations;
    for (let t of e.holidays) t.cities ? ? = r.map(e => ({
        name: e,
        is_optional: !1
    }))
}

function so(e) {
    let t = e.structure.location_details ? ? [];
    e.structure.location_details = e.structure.locations.map(e => t.find(t => Z(t.name, e)) ? ? Ya(e))
}
var co = (e, t) => e.some(e => Z(e, t)),
    lo = {
        designation: `designations`,
        grade: `grades`,
        location: `locations`
    },
    Q = c((e, t) => {
        let n = n => {
            let r = t().draft;
            if (!r) return !1;
            let i = structuredClone(r);
            return n(i) ? (so(i), oo(i), e(e => ({
                draft: i,
                edits: e.edits + 1
            })), !0) : !1
        };
        return {
            draft: null,
            edits: 0,
            load: t => {
                let n = structuredClone(t);
                so(n), oo(n), e({
                    draft: n,
                    edits: 0
                })
            },
            reset: () => e({
                draft: null,
                edits: 0
            }),
            addItem: (e, t, r) => {
                let i = t.trim();
                if (!i) return !1;
                let a = n(t => {
                    if (e === `department`) return t.structure.departments.some(e => Z(e.name, i)) ? !1 : (t.structure.departments.push({
                        name: i,
                        sub_departments: []
                    }), !0);
                    if (e === `subDepartment`) {
                        let e = t.structure.departments.find(e => r !== void 0 && Z(e.name, r));
                        return !e || co(e.sub_departments, i) ? !1 : (e.sub_departments.push(i), !0)
                    }
                    let n = t.structure[lo[e]];
                    return co(n, i) ? !1 : (n.push(i), !0)
                });
                return a && Y(X.item(e, i, r)), a
            },
            renameItem: (e, t, r, i) => {
                let a = r.trim();
                if (!a) return !1;
                let o = n(n => {
                    if (e === `department`) {
                        let e = n.structure.departments.find(e => Z(e.name, t));
                        return !e || !Z(t, a) && n.structure.departments.some(e => Z(e.name, a)) ? !1 : (e.name = a, !0)
                    }
                    let r = e === `subDepartment` ? n.structure.departments.find(e => i !== void 0 && Z(e.name, i)) ? .sub_departments : n.structure[lo[e]];
                    if (!r) return !1;
                    let o = r.findIndex(e => Z(e, t));
                    if (o < 0 || !Z(t, a) && co(r, a)) return !1;
                    if (r[o] = a, e === `location`) {
                        let e = n.structure.location_details ? .find(e => Z(e.name, t));
                        e && (e.name = a)
                    }
                    return !0
                });
                return o && (Y(X.item(e, a, i)), Ha(e, t, a)), o
            },
            removeItem: (e, t, r) => n(n => {
                if (e === `department`) {
                    let e = n.structure.departments.length;
                    return n.structure.departments = n.structure.departments.filter(e => !Z(e.name, t)), n.structure.departments.length < e
                }
                if (e === `subDepartment`) {
                    let e = n.structure.departments.find(e => r !== void 0 && Z(e.name, r));
                    if (!e) return !1;
                    let i = e.sub_departments.length;
                    return e.sub_departments = e.sub_departments.filter(e => !Z(e, t)), e.sub_departments.length < i
                }
                let i = lo[e],
                    a = n.structure[i].length;
                return n.structure[i] = n.structure[i].filter(e => !Z(e, t)), n.structure[i].length < a
            }),
            setDaysOff: e => {
                let t = Ga.filter(t => e.map(e => e.toLowerCase()).includes(t));
                n(e => (e.work_week.days_off = t, e.work_week.grid = io(t), e.work_week.preset = null, !0)) && Y(X.daysOff)
            },
            setWorkWeek: (e, t) => {
                if (e.length !== 5 || e.some(e => e.length !== 7 || e.some(e => ![`0`, `1`, `2`].includes(e)))) return !1;
                let r = n(n => (n.work_week.grid = e.map(e => [...e]), n.work_week.preset = t, !0));
                return r && Y(X.daysOff), r
            },
            addHoliday: (e, t, r) => {
                let i = e.trim();
                if (!i || !/^\d{4}-\d{2}-\d{2}$/.test(t)) return !1;
                let a = n(e => e.holidays.some(e => Z(e.name, i) && e.date === t) ? !1 : (e.holidays.push({
                    name: i,
                    date: t,
                    ...r ? {
                        cities: r
                    } : {}
                }), e.holidays.sort((e, t) => e.date.localeCompare(t.date)), !0));
                return a && Y(X.holiday(i)), a
            },
            removeHoliday: (e, t) => n(n => {
                let r = n.holidays.length;
                return n.holidays = n.holidays.filter(n => !(Z(n.name, e) && (t === void 0 || n.date === t))), n.holidays.length < r
            }),
            setAttendance: e => {
                let t = { ...e
                };
                if (t.grace_minutes !== void 0 && (t.grace_in_minutes ? ? = t.grace_minutes, t.grace_out_minutes ? ? = t.grace_minutes), t.full_day_min_hours !== void 0 && (t.full_day_minutes ? ? = Math.round(t.full_day_min_hours * 60)), n(e => (e.attendance = { ...e.attendance,
                        ...t
                    }, !0)))
                    for (let t of Object.keys(e)) Y(X.attendance(t))
            },
            setLeave: e => {
                e.year && n(t => (t.leave.year = e.year, !0)) && Y(X.leaveYear)
            },
            addLeaveType: e => {
                let t = e.name.trim();
                if (!t) return !1;
                let r = n(n => n.leave.types.some(e => Z(e.name, t)) ? !1 : (n.leave.types.push({ ...e,
                    name: t
                }), !0));
                return r && Y(X.leaveType(t)), r
            },
            updateLeaveType: (e, t) => {
                let r = n(n => {
                    let r = n.leave.types.find(t => Z(t.name, e));
                    if (!r) return !1;
                    let i = { ...t
                    };
                    return i.credit_cycle !== void 0 && i.accrual_frequency === void 0 && (i.accrual_frequency = eo[i.credit_cycle] ? ? `Monthly`, i.accrual = i.accrual_frequency !== `Yearly`), i.accrual === !1 && (i.accrual_frequency = `Yearly`), i.accrual === !0 && (i.accrual_frequency ? ? r.accrual_frequency) === `Yearly` && (i.accrual_frequency = `Monthly`), i.short_name !== void 0 && (i.short_name = i.short_name.slice(0, 2)), Object.assign(r, i), !0
                });
                return r && Y(X.leaveType(t.name ? ? e)), r
            },
            removeLeaveType: e => n(t => {
                let n = t.leave.types.length;
                return t.leave.types = t.leave.types.filter(t => !Z(t.name, e)), t.leave.types.length < n
            }),
            setLocationAddress: (e, t) => n(n => {
                let r = n.structure.location_details ? .find(t => Z(t.name, e));
                return r ? (Object.assign(r, t), !0) : !1
            })
        }
    }),
    uo = [`monthly`, `quarterly`, `half_yearly`, `annual`],
    fo = [`department`, `subDepartment`, `designation`, `grade`, `location`];

function $(e, t) {
    if (!e) throw Error(`Could not ${t}.`)
}

function po(e) {
    let t = e === `sub_department` || e === `subdepartment` ? `subDepartment` : e;
    return $(fo.includes(t), `use "${e}" — not a structure list`), t
}
var mo = {
        getState: () => {
            let e = Q.getState();
            return {
                draft: e.draft,
                addItem: (t, n, r) => $(e.addItem(po(t), n, r ? ? void 0), `add ${t} "${n}"`),
                renameItem: (t, n, r) => $(e.renameItem(po(t), n, r), `rename ${t} "${n}"`),
                removeItem: (t, n) => $(e.removeItem(po(t), n), `remove ${t} "${n}"`),
                setDaysOff: t => e.setDaysOff(t),
                setWorkWeekGrid: t => $(e.setWorkWeek(t, null), `set that work week`),
                setAttendance: (t, n) => {
                    $([`in_time`, `out_time`, `grace_minutes`, `full_day_min_hours`, `grace_in_minutes`, `grace_out_minutes`, `break_minutes`, `full_day_minutes`, `half_day_minutes`].includes(t), `set attendance "${t}"`), t !== `in_time` && t !== `out_time` ? ($(Number.isFinite(Number(n)) && Number(n) >= 0, `set ${t} to "${String(n)}" — it needs a number of minutes`), t === `break_minutes` && $(Number(n) <= 240, `set a break over 240 minutes`), n = Number(n)) : $(/^\d{2}:\d{2}$/.test(String(n)), `set ${t} to "${String(n)}" — it needs HH:MM`), e.setAttendance({
                        [t]: n
                    })
                },
                addLeaveType: (t, n, r) => {
                    $(uo.includes(r), `use credit cycle "${r}"`), $(e.addLeaveType({
                        name: t,
                        annual: n,
                        credit_cycle: r
                    }), `add leave type "${t}"`)
                },
                removeLeaveType: t => $(e.removeLeaveType(t), `remove leave type "${t}"`),
                setLocationAddress: (t, n) => {
                    let r = {};
                    for (let e of [`address_line_1`, `address_line_2`, `city`, `state`, `country`, `pin`]) n[e] === void 0 || n[e] === null || (r[e] = String(n[e]).trim());
                    if ($(Object.keys(r).length > 0, `set an address field for "${t}"`), r.state !== void 0) {
                        let e = b.find(e => e.toLowerCase() === r.state.toLowerCase());
                        $(!!e, `use "${r.state}" as a state — pick an Indian state or UT`), r.state = e
                    }
                    r.pin !== void 0 && $(/^\d{6}$/.test(r.pin), `use pincode "${r.pin}" — it needs 6 digits`), $(e.setLocationAddress(t, r), `set the address of "${t}" — no such location`)
                },
                setLeave: (t, n, r) => {
                    if (n === `year`) {
                        $(r === `financial` || r === `calendar`, `set the leave year`), e.setLeave({
                            year: r
                        });
                        return
                    }
                    $([`name`, `annual`, `credit_cycle`, `leave_type`, `short_name`, `accrual`, `accrual_frequency`, `accrual_period`].includes(n), `set leave "${n}"`), n === `accrual_frequency` && $(v.includes(String(r)), `use accrual "${String(r)}" — pick ${v.join(`, `)}`), n === `accrual_period` && $(y.includes(String(r)), `use accrual period "${String(r)}" — pick Start or End`), n === `short_name` && $(String(r).trim().length > 0 && String(r).trim().length <= 2, `use a short name of 1–2 characters`), $(e.updateLeaveType(t, {
                        [n]: r
                    }), `update leave type "${t}"`)
                }
            }
        },
        setState: e => {
            let t = e ? .draft;
            t !== void 0 && Q.setState(e => ({
                draft: t && structuredClone(t),
                edits: e.edits + 1
            }))
        }
    },
    ho = new Map,
    go = Promise.resolve(),
    _o = c(() => ({
        tick: 0,
        note: null
    })),
    vo = e => _o.setState(t => ({
        tick: t.tick + 1,
        ...e === void 0 ? {} : {
            note: e
        }
    })),
    yo = e => `kai:company-draft:${e}`;

function bo(e) {
    try {
        let t = sessionStorage.getItem(yo(e));
        return t ? JSON.parse(t) : null
    } catch {
        return null
    }
}

function xo(e) {
    let t = Q.getState().draft;
    if (!(!t || Q.getState().edits === 0)) try {
        sessionStorage.setItem(yo(e), JSON.stringify({
            version: Co(e).version,
            draft: t
        }))
    } catch {}
}

function So(e) {
    try {
        sessionStorage.removeItem(yo(e))
    } catch {}
}

function Co(e) {
    let t = ho.get(e);
    return t || (t = {
        seeded: !1,
        version: null,
        lastSaved: ``
    }, ho.set(e, t)), t
}

function wo(e, t, n) {
    let r = Co(e);
    if (r.seeded) return;
    r.seeded = !0, r.version = typeof n == `number` ? n : null, r.lastSaved = JSON.stringify(t);
    let i = bo(e);
    i && (i.version ? ? null) === r.version ? (Q.getState().load(t), Q.setState(e => ({
        draft: structuredClone(i.draft),
        edits: e.edits + 1
    }))) : (i && So(e), Q.getState().load(t)), vo()
}

function To(e) {
    let t = go.catch(() => void 0).then(() => Eo(e));
    return go = t, t
}
async function Eo(e) {
    let t = Co(e),
        {
            draft: n,
            edits: r
        } = Q.getState();
    if (!t.seeded || !n || r === 0) return;
    let i = JSON.stringify(n);
    if (i === t.lastSaved) return;
    xo(e);
    let o;
    try {
        o = await a(E, {
            method: `POST`,
            body: JSON.stringify({
                run_id: e,
                action: `company_draft`,
                company: Za(n),
                ...t.version === null ? {} : {
                    base_version: t.version
                }
            })
        })
    } catch (n) {
        if (n ? .status === 409) {
            t.seeded = !1, t.lastSaved = ``, So(e);
            let r = n.message;
            vo(`${typeof r==`string`&&r.trim()?r.trim():`The company setup changed elsewhere.`} Reloaded the saved setup.`), T(E)
        }
        throw n
    }
    if (o && o.ok === !1) throw Error(`company_draft refused`);
    typeof o ? .version == `number` && (t.version = o.version), t.lastSaved = i, So(e), vo(null)
}
async function Do(e) {
    let t = Co(e);
    await go.catch(() => void 0);
    let n = await a(E, {
        method: `POST`,
        body: JSON.stringify({
            run_id: e,
            action: `company_draft_reset`,
            ...t.version === null ? {} : {
                base_version: t.version
            }
        })
    });
    if (n && n.ok === !1) throw Error(typeof n.message == `string` && n.message ? n.message : `Couldn't reset the draft — try again.`);
    So(e), t.seeded = !1, t.lastSaved = ``, vo(null), T(E)
}

function Oo(e) {
    So(e)
}
export {
    In as $, se as $t, va as A, vt as At, aa as B, Fe as Bt, Ta as C, xn as Ct, Ea as D, gn as Dt, xa as E, dn as Et, ca as F, Ue as Ft, Zi as G, ue as Gt, ea as H, A as Ht, oa as I, Qe as It, Ji as J, me as Jt, Yi as K, ce as Kt, sa as L, Ie as Lt, ga as M, ot as Mt, ya as N, it as Nt, Sa as O, gt as Ot, ma as P, He as Pt, er as Q, oe as Qt, ia as R, Le as Rt, ja as S, Dn as St, wa as T, un as Tt, $i as U, je as Ut, na as V, Me as Vt, Qi as W, Te as Wt, $n as X, ge as Xt, tr as Y, fe as Yt, Qn as Z, pe as Zt, Wa as _, Yn as _t, wo as a, Gn as at, Ma as b, wn as bt, Ga as c, or as ct, io as d, Tr as dt, wr as et, Xa as f, vr as ft, Ua as g, jn as gt, Q as h, Nn as ht, Do as i, Wn as it, ha as j, st as jt, Ca as k, _t as kt, mo as l, Pn as lt, Za as m, Jn as mt, Oo as n, V as nt, Co as o, Mn as ot, Ya as p, qn as pt, q, he as qt, To as r, br as rt, _o as s, Rn as st, xo as t, yr as tt, X as u, Un as ut, Ra as v, Ln as vt, pa as w, ln as wt, Aa as x, Cn as xt, Pa as y, ar as yt, ra as z, Ne as zt
};