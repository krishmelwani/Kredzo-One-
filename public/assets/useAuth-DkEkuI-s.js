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
    n as r,
    s as i,
    t as a
} from "./client-CDgxSnfv.js";
var o = e(t(), 1),
    s = e => {
        let t, n = new Set,
            r = (e, r) => {
                let i = typeof e == `function` ? e(t) : e;
                if (!Object.is(i, t)) {
                    let e = t;
                    t = r ?? (typeof i != `object` || !i) ? i : Object.assign({}, t, i), n.forEach(n => n(t, e))
                }
            },
            i = () => t,
            a = {
                setState: r,
                getState: i,
                getInitialState: () => o,
                subscribe: e => (n.add(e), () => n.delete(e))
            },
            o = t = e(r, i, a);
        return a
    },
    c = (e => e ? s(e) : s),
    l = e => e;

function u(e, t = l) {
    let n = o.useSyncExternalStore(e.subscribe, o.useCallback(() => t(e.getState()), [e, t]), o.useCallback(() => t(e.getInitialState()), [e, t]));
    return o.useDebugValue(n), n
}
var d = e => {
        let t = c(e),
            n = e => u(t, e);
        return Object.assign(n, t), n
    },
    f = (e => e ? d(e) : d),
    p = {
        admin: {
            label: `HR Admin`,
            initials: `AR`,
            name: `Arjun`
        },
        ceo: {
            label: `CEO`,
            initials: `DK`,
            name: `Devendra`
        },
        manager: {
            label: `Manager`,
            initials: `PS`,
            name: `Priya`
        },
        employee: {
            label: `Employee`,
            initials: `RS`,
            name: `Riya`
        }
    },
    m = f(e => ({
        role: `admin`,
        setRole: t => e({
            role: t
        })
    }));

function h(e) {
    switch (e) {
        case `admin`:
            return [`admin`, `employee`];
        case `ceo`:
            return [`ceo`, `employee`];
        case `manager`:
            return [`manager`, `employee`];
        case `employee`:
            return [`employee`];
        case `partner`:
            return [`admin`];
        default:
            return [`employee`]
    }
}
var ee = `https://app.stage.kredily.com/login/`,
    g = {
        timezone: `Asia/Kolkata`,
        time_format: `12h`,
        date_format: `DD/MM/YYYY`,
        currency: `INR`,
        currency_format: `en-IN`
    },
    te = [`12h`, `24h`],
    ne = [`DD/MM/YYYY`, `MM/DD/YYYY`, `YYYY-MM-DD`, `DD-MMM-YYYY`],
    re = [`en-IN`, `en-US`, `de-DE`, `fr-FR`],
    _ = {
        INR: {
            symbol: `₹`,
            decimals: 2
        },
        USD: {
            symbol: `$`,
            decimals: 2
        },
        EUR: {
            symbol: `€`,
            decimals: 2
        },
        GBP: {
            symbol: `£`,
            decimals: 2
        },
        AED: {
            symbol: `د.إ`,
            decimals: 2
        },
        SAR: {
            symbol: `﷼`,
            decimals: 2
        },
        QAR: {
            symbol: `QR`,
            decimals: 2
        },
        OMR: {
            symbol: `OMR`,
            decimals: 3
        },
        KWD: {
            symbol: `KD`,
            decimals: 3
        },
        BHD: {
            symbol: `BD`,
            decimals: 3
        },
        JPY: {
            symbol: `¥`,
            decimals: 0
        },
        CNY: {
            symbol: `¥`,
            decimals: 2
        },
        SGD: {
            symbol: `S$`,
            decimals: 2
        },
        HKD: {
            symbol: `HK$`,
            decimals: 2
        },
        AUD: {
            symbol: `A$`,
            decimals: 2
        },
        NZD: {
            symbol: `NZ$`,
            decimals: 2
        },
        CAD: {
            symbol: `C$`,
            decimals: 2
        },
        CHF: {
            symbol: `CHF`,
            decimals: 2
        },
        SEK: {
            symbol: `kr`,
            decimals: 2
        },
        NOK: {
            symbol: `kr`,
            decimals: 2
        },
        DKK: {
            symbol: `kr`,
            decimals: 2
        },
        ZAR: {
            symbol: `R`,
            decimals: 2
        },
        NGN: {
            symbol: `₦`,
            decimals: 2
        },
        KES: {
            symbol: `KSh`,
            decimals: 2
        },
        EGP: {
            symbol: `E£`,
            decimals: 2
        },
        THB: {
            symbol: `฿`,
            decimals: 2
        },
        MYR: {
            symbol: `RM`,
            decimals: 2
        },
        IDR: {
            symbol: `Rp`,
            decimals: 0
        },
        PHP: {
            symbol: `₱`,
            decimals: 2
        },
        VND: {
            symbol: `₫`,
            decimals: 0
        },
        BDT: {
            symbol: `৳`,
            decimals: 2
        },
        LKR: {
            symbol: `Rs`,
            decimals: 2
        },
        NPR: {
            symbol: `Rs`,
            decimals: 2
        },
        PKR: {
            symbol: `Rs`,
            decimals: 2
        }
    },
    v = {
        "en-IN": {
            group: `,`,
            decimal: `.`,
            indian: !0
        },
        "en-US": {
            group: `,`,
            decimal: `.`,
            indian: !1
        },
        "de-DE": {
            group: `.`,
            decimal: `,`,
            indian: !1
        },
        "fr-FR": {
            group: ` `,
            decimal: `,`,
            indian: !1
        }
    };

function y(e) {
    let t = { ...g
    };
    if (!e || typeof e != `object`) return t;
    let n = e;
    return typeof n.timezone == `string` && n.timezone && (t.timezone = n.timezone), typeof n.time_format == `string` && te.includes(n.time_format) && (t.time_format = n.time_format), typeof n.date_format == `string` && ne.includes(n.date_format) && (t.date_format = n.date_format), typeof n.currency == `string` && n.currency in _ && (t.currency = n.currency), typeof n.currency_format == `string` && re.includes(n.currency_format) && (t.currency_format = n.currency_format), t
}

function b(e, t) {
    let n = typeof e == `number` ? String(e) : String(e ?? ``).trim();
    if (!n || Number.isNaN(Number(n))) return null;
    /e/i.test(n) && (n = Number(n).toFixed(20));
    let r = !1;
    n.startsWith(`-`) ? (r = !0, n = n.slice(1)) : n.startsWith(`+`) && (n = n.slice(1));
    let i = n.indexOf(`.`),
        a = i === -1 ? n : n.slice(0, i),
        o = i === -1 ? `` : n.slice(i + 1);
    if (a = a.replace(/^0+(?=\d)/, ``) || `0`, o.length <= t) return {
        neg: r,
        int: a,
        frac: o.padEnd(t, `0`)
    };
    let s = o.charCodeAt(t) >= 53;
    if (o = o.slice(0, t), !s) return {
        neg: r,
        int: a,
        frac: o
    };
    let c = (a + o).split(``),
        l = c.length - 1;
    for (; l >= 0;)
        if (c[l] === `9`) c[l] = `0`, --l;
        else {
            c[l] = String(Number(c[l]) + 1);
            break
        }
    l < 0 && c.unshift(`1`);
    let u = c.join(``),
        d = u.length - t;
    return {
        neg: r,
        int: u.slice(0, d) || `0`,
        frac: u.slice(d)
    }
}

function x(e, t) {
    let {
        group: n,
        indian: r
    } = v[t];
    if (r) {
        if (e.length <= 3) return e;
        let t = e.slice(-3),
            r = e.slice(0, -3),
            i = [];
        for (; r.length > 2;) i.unshift(r.slice(-2)), r = r.slice(0, -2);
        return r && i.unshift(r), [...i, t].join(n)
    }
    let i = [],
        a = e;
    for (; a.length > 3;) i.unshift(a.slice(-3)), a = a.slice(0, -3);
    return a && i.unshift(a), i.join(n)
}

function S(e, t = g, n = 2) {
    let r = t.currency_format,
        i = b(e ?? 0, n) ?? {
            neg: !1,
            int: `0`,
            frac: ``.padEnd(n, `0`)
        },
        a = (i.neg && !/^0*$/.test(i.int + i.frac) ? `-` : ``) + x(i.int, r);
    return n > 0 && (a += v[r].decimal + i.frac), a
}

function C(e, t = g, n) {
    let r = _[t.currency] ?? _.INR,
        i = S(e, t, n ?? r.decimals);
    return i.startsWith(`-`) ? `-${r.symbol}${i.slice(1)}` : `${r.symbol}${i}`
}
var w = [{
    limit: 1e9,
    suffix: `B`
}, {
    limit: 1e6,
    suffix: `M`
}, {
    limit: 1e3,
    suffix: `K`
}];

function T(e, t = g) {
    let n = typeof e == `number` ? e : Number(String(e ?? ``).trim());
    if (!Number.isFinite(n)) return S(0, t, 0);
    let r = Math.abs(n),
        i = w.find(e => r >= e.limit);
    if (!i) return S(n, t, 0);
    let a = i.limit,
        o = i.suffix,
        s = n / a,
        c = e => {
            let t = +(Math.abs(e) < 100),
                n = b(e, t);
            return n ? `${n.neg?`-`:``}${n.int}${t>0?`.`+n.frac:``}` : `0`
        };
    if (Math.abs(Number(c(s))) >= 1e3) {
        let e = w.findIndex(e => e.limit === a);
        e > 0 && (a = w[e - 1].limit, o = w[e - 1].suffix, s = n / a)
    }
    let l = c(s);
    l.endsWith(`.0`) && (l = l.slice(0, -2));
    let [u, d] = l.split(`.`), f = u.startsWith(`-`), p = x(f ? u.slice(1) : u, t.currency_format), m = v[t.currency_format].decimal;
    return `${f?`-`:``}${p}${d?m+d:``}${o}`
}
var E = [{
    shift: 7,
    suffix: ` Cr`
}, {
    shift: 5,
    suffix: ` L`
}];

function ie(e, t) {
    let n = _.INR.symbol,
        r = typeof e == `number` ? e : String(e ?? ``).trim();
    if (!Number.isFinite(Number(r))) return C(0, t, 0);
    let i = Number(r);
    /e/i.test(String(r)) && Math.abs(i) >= 1e21 && (r = `${i<0?`-`:``}${BigInt(Math.trunc(Math.abs(i)))}`);
    let a = b(r, 12);
    if (!a) return C(0, t, 0);
    let o = e => {
            let t = a.int.padStart(e + 1, `0`);
            return b(`${t.slice(0,-e)}.${t.slice(-e)}${a.frac}`, 2)
        },
        s = E.findIndex(e => a.int.replace(/^0+/, ``).length > e.shift);
    if (s < 0) return C(`${a.neg?`-`:``}${a.int}.${a.frac}`, t, 0);
    let c = o(E[s].shift);
    s > 0 && c.int.length > 2 && (--s, c = o(E[s].shift));
    let l = /^0*$/.test(c.int + c.frac),
        u = v[t.currency_format].decimal,
        d = `${x(c.int,t.currency_format)}${u}${c.frac}${E[s].suffix}`;
    return `${a.neg&&!l?`-`:``}${n}${d}`
}

function ae(e, t = g) {
    if (t.currency === `INR`) return ie(e, t);
    let n = _[t.currency] ?? _.INR,
        r = T(e, t);
    return r.startsWith(`-`) ? `-${n.symbol}${r.slice(1)}` : `${n.symbol}${r}`
}
var D = [`Jan`, `Feb`, `Mar`, `Apr`, `May`, `Jun`, `Jul`, `Aug`, `Sep`, `Oct`, `Nov`, `Dec`],
    O = [`January`, `February`, `March`, `April`, `May`, `June`, `July`, `August`, `September`, `October`, `November`, `December`],
    k = [`Sunday`, `Monday`, `Tuesday`, `Wednesday`, `Thursday`, `Friday`, `Saturday`],
    A = [`Sun`, `Mon`, `Tue`, `Wed`, `Thu`, `Fri`, `Sat`],
    j = e => String(e).padStart(2, `0`);

function M(e, t = g) {
    switch (t.date_format) {
        case `MM/DD/YYYY`:
            return `${j(e.month)}/${j(e.day)}/${e.year}`;
        case `YYYY-MM-DD`:
            return `${e.year}-${j(e.month)}-${j(e.day)}`;
        case `DD-MMM-YYYY`:
            return `${j(e.day)}-${D[e.month-1]}-${e.year}`;
        default:
            return `${j(e.day)}/${j(e.month)}/${e.year}`
    }
}
var N = e => e.date_format === `MM/DD/YYYY`,
    P = e => e.date_format === `YYYY-MM-DD`;

function F(e) {
    return new Date(Date.UTC(e.year, e.month - 1, e.day)).getUTCDay()
}

function I(e, t = g, n = `numeric`) {
    let r = D[e.month - 1],
        i = O[e.month - 1];
    if (!r || !i) return ``;
    switch (n) {
        case `numeric`:
            return M(e, t);
        case `monthOnly`:
            return i;
        case `weekdayOnly`:
            return k[F(e)];
        case `monthYear`:
            return P(t) ? `${e.year} ${i}` : `${i} ${e.year}`;
        case `dayMonth`:
            return N(t) || P(t) ? `${r} ${e.day}` : `${e.day} ${r}`;
        case `medium`:
        case `long`:
            {
                let a = n === `long` ? i : r;
                return P(t) ? `${e.year} ${a} ${e.day}` : N(t) ? `${a} ${e.day}, ${e.year}` : `${e.day} ${a} ${e.year}`
            }
        case `weekdayLong`:
            return `${k[F(e)]}, ${I(e,t,`long`)}`;
        case `weekdayMedium`:
            return `${A[F(e)]}, ${I(e,t,`medium`)}`;
        case `weekdayDayMonth`:
            return `${A[F(e)]}, ${I(e,t,`dayMonth`)}`;
        default:
            return M(e, t)
    }
}

function L(e, t = g) {
    return t.time_format === `12h` ? `${e.hour%12||12}:${j(e.minute)} ${e.hour<12?`AM`:`PM`}` : `${j(e.hour)}:${j(e.minute)}`
}

function R(e, t) {
    try {
        let n = new Intl.DateTimeFormat(`en-GB`, {
                timeZone: t,
                year: `numeric`,
                month: `2-digit`,
                day: `2-digit`,
                hour: `2-digit`,
                minute: `2-digit`,
                hour12: !1
            }),
            r = {};
        for (let t of n.formatToParts(e)) r[t.type] = t.value;
        return {
            year: Number(r.year),
            month: Number(r.month),
            day: Number(r.day),
            hour: Number(r.hour) % 24,
            minute: Number(r.minute)
        }
    } catch {
        return {
            year: e.getFullYear(),
            month: e.getMonth() + 1,
            day: e.getDate(),
            hour: e.getHours(),
            minute: e.getMinutes()
        }
    }
}

function z(e, t = g) {
    if (!e) return null;
    if (typeof e == `string`) {
        let t = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e.trim());
        if (t) return {
            year: Number(t[1]),
            month: Number(t[2]),
            day: Number(t[3])
        }
    }
    let n = new Date(e);
    return Number.isNaN(n.getTime()) ? null : R(n, t.timezone)
}
var oe = D;

function se(e, t = g, n = `numeric`) {
    let r = z(e, t);
    return r ? I(r, t, n) : ``
}
var B = {
    "Asia/Kolkata": `IST`
};

function V(e = g, t = new Date) {
    let n = B[e.timezone];
    if (n) return n;
    try {
        return new Intl.DateTimeFormat(`en-US`, {
            timeZone: e.timezone,
            timeZoneName: `short`
        }).formatToParts(t).find(e => e.type === `timeZoneName`) ?.value ?? ``
    } catch {
        return ``
    }
}

function H(e, t = g) {
    if (!e) return ``;
    let n = new Date(e);
    return Number.isNaN(n.getTime()) ? `` : L(R(n, t.timezone), t)
}
var U = /^(\d{1,3}):([0-5]\d)(?::([0-5]\d))?$/;

function W(e, t = g) {
    if (!e) return ``;
    let n = U.exec(String(e).trim());
    if (!n) return ``;
    let r = Number(n[1]),
        i = Number(n[2]);
    return r > 23 ? `` : L({
        hour: r,
        minute: i
    }, t)
}

function G(e) {
    if (!e) return ``;
    let t = U.exec(String(e).trim());
    return t ? `${j(Number(t[1]))}:${t[2]}` : ``
}
var K = `kredily.addPersonDraft.`;

function q(e, t) {
    return `${K}${e}.${t}`
}

function ce(e) {
    let t = (e ?.id ?? ``).trim();
    if (t) return t;
    let n = (e ?.name ?? ``).trim();
    return n ? `n:${encodeURIComponent(n)}` : ``
}

function J() {
    try {
        return typeof window < `u` ? window.sessionStorage : null
    } catch {
        return null
    }
}

function Y(e) {
    let t = [];
    for (let n = 0; n < e.length; n++) {
        let r = e.key(n);
        r && r.startsWith(K) && t.push(r)
    }
    return t
}
var X = e => !!e && typeof e == `object` && !Array.isArray(e) && Object.values(e).every(e => typeof e == `string`);

function le(e, t) {
    let n = J();
    if (!n) return null;
    try {
        let r = q(e, t);
        for (let e of Y(n)) e !== r && n.removeItem(e);
        let i = n.getItem(r);
        if (!i) return null;
        let a = JSON.parse(i);
        return typeof a.savedAt != `number` || a.step !== 1 && a.step !== 2 || typeof a.pre != `boolean` || !X(a.form) || !X(a.cf) || Date.now() - a.savedAt > 288e5 ? (n.removeItem(r), null) : a
    } catch {
        return null
    }
}

function ue(e, t, n) {
    try {
        J() ?.setItem(q(e, t), JSON.stringify(n))
    } catch {}
}

function de(e, t) {
    try {
        J() ?.removeItem(q(e, t))
    } catch {}
}

function Z() {
    let e = J();
    if (e) try {
        for (let t of Y(e)) e.removeItem(t)
    } catch {}
}

function fe(e, t) {
    return [...Object.values(e), ...Object.values(t)].filter(e => typeof e == `string` && e.trim() !== ``).length
}
typeof window < `u` && window.addEventListener(a, Z);
var pe = n(),
    me = [`viewAllProfiles`, `viewSensitiveInfo`, `editProfiles`, `approveAttendanceLeave`, `salaryBankDetails`, `payrollAccess`, `createManageAdmins`, `attendanceDeviceSetup`, `expenseAccess`, `changeDomain`],
    he = [`ceo`, `hr_admin`, `finance_admin`, `hr_executive`, `kredeye_admin`, `manager`, `employee`, `partner`],
    ge = {
        ceo: `ceo`,
        admin: `hr_admin`,
        manager: `manager`,
        employee: `employee`,
        partner: `partner`
    },
    Q = (0, o.createContext)(null);

function _e(e) {
    return typeof e == `number` ? Number.isSafeInteger(e) && e > 0 ? String(e) : `` : typeof e == `string` && /^[1-9]\d{0,17}$/.test(e) ? e : ``
}

function ve({
    children: e
}) {
    let [t, n] = (0, o.useState)({
        status: `loading`
    }), a = m(e => e.setRole), s = (0, o.useRef)(t);
    s.current = t;
    let c = (0, o.useRef)(0),
        l = (0, o.useCallback)(async (e = 0, t = !1) => {
            let o = c.current,
                u = () => t && (o !== c.current || s.current.status !== `authenticated`);
            try {
                let e = (await r(`/api/me/`)).data,
                    i = e.isPartner ? `partner` : e.isCeo ? `ceo` : e.isAdmin ? `admin` : e.isManager ? `manager` : `employee`,
                    o = i === `partner` ? `admin` : i,
                    c = e.role === `8`,
                    l = c ? `prejoinee` : he.includes(e.roleKey) ? e.roleKey : ge[i],
                    d = me.reduce((t, n) => (t[n] = c ? !1 : !!e.capabilities ?.[n], t), {}),
                    f = {
                        id: e.id ?? ``,
                        name: e.name ?? ``,
                        photo: e.logo || null,
                        email: ``,
                        role: o,
                        actualRole: i,
                        isMultiCompany: i === `partner` && e.isMultiCompany === !0,
                        isMultiCompanyOwner: i === `partner` && e.isMultiCompanyOwner === !0,
                        isLeaveAdmin: !!e.isLeaveAdmin,
                        isSettingsAdmin: e.isSettingsAdmin ?? (e.role === `9` || l === `ceo` || l === `hr_admin`),
                        isAttendanceAdmin: e.isAttendanceAdmin ?? (e.role === `9` || l === `ceo` || l === `hr_admin` || l === `hr_executive`),
                        isKredilyOps: e.isKredilyOps === !0,
                        isSubscriptionOps: e.isSubscriptionOps === !0,
                        isPrimeOps: e.isPrimeOps === !0,
                        isKredsyncOps: e.isKredsyncOps === !0,
                        kredsyncOps: {
                            visible: e.kredsyncOps ?.visible === !0,
                            canView: e.kredsyncOps ?.can_view === !0,
                            canAdd: e.kredsyncOps ?.can_add === !0,
                            canChange: e.kredsyncOps ?.can_change === !0,
                            canDelete: e.kredsyncOps ?.can_delete === !0
                        },
                        isSurveyResearch: e.isSurveyResearch === !0,
                        isDeletionOps: e.isDeletionOps === !0,
                        isSupportStaff: e.isSupportStaff === !0,
                        payslipGenerator: e.payslipGenerator === !0,
                        roleKey: l,
                        capabilities: d,
                        localization: y(e.localization),
                        avatarColor: 0,
                        org: {
                            id: _e(e.org ?.id),
                            name: e.org ?.name ?? ``,
                            logo: e.org ?.logo || null,
                            headcount: 0
                        },
                        permissions: []
                    },
                    p = s.current,
                    m = p.status === `authenticated` ? p.user : null;
                if (u() || t && JSON.stringify(m) === JSON.stringify(f)) return;
                (!t || m ?.actualRole !== i) && a(h(i)[0]), n({
                    status: `authenticated`,
                    user: f
                })
            } catch (r) {
                if (u()) return;
                if (r instanceof i && (r.status === 401 || r.status === 403)) {
                    if (r.status === 403) {
                        let e = r.body;
                        if (e ?.detail === `upgrade_not_enabled`) {
                            window.location.href = e.redirect_url || `https://app.stage.kredily.com/login/`;
                            return
                        }
                        n({
                            status: r.code === `SESSION_EXPIRED` || /credentials were not provided/i.test(r.message) ? `unauthenticated` : `forbidden`
                        })
                    } else n({
                        status: `unauthenticated`
                    });
                    return
                }
                if (t) return;
                let a = Math.min(1500 * (e + 1), 8e3);
                await new Promise(e => setTimeout(e, a)), await l(e + 1)
            }
        }, [a]);
    (0, o.useEffect)(() => {
        l()
    }, [l]);
    let u = (0, o.useRef)(!1);
    (0, o.useEffect)(() => {
        let e = Date.now();

        function t() {
            document.visibilityState === `visible` && s.current.status === `authenticated` && (u.current || Date.now() - e < 3e4 || (e = Date.now(), u.current = !0, l(0, !0).finally(() => {
                u.current = !1
            })))
        }

        function n() {
            s.current.status === `authenticated` && !u.current && (e = Date.now(), u.current = !0, l(0, !0).finally(() => {
                u.current = !1
            }))
        }
        return document.addEventListener(`visibilitychange`, t), window.addEventListener(`kredily:refresh-auth`, n), () => {
            document.removeEventListener(`visibilitychange`, t), window.removeEventListener(`kredily:refresh-auth`, n)
        }
    }, [l]);
    let d = (0, o.useCallback)(async () => {
            c.current += 1, await r(`/accounts/logout/`, {
                method: `POST`
            }).catch(() => {}), Z(), n({
                status: `unauthenticated`
            })
        }, []),
        f = {
            user: t.status === `authenticated` ? t.user : null,
            isLoading: t.status === `loading`,
            isAuthenticated: t.status === `authenticated`,
            isForbidden: t.status === `forbidden`,
            logout: d
        };
    return (0, pe.jsx)(Q.Provider, {
        value: f,
        children: e
    })
}

function $() {
    let e = (0, o.useContext)(Q);
    if (!e) throw Error(`useAuth must be used inside <AuthProvider>`);
    return e
}

function ye(e) {
    let {
        user: t
    } = $();
    return !!t ?.capabilities ?.[e]
}
export {
    h as A, V as C, z as D, y as E, f as M, ee as O, L as S, R as T, G as _, ce as a, S as b, fe as c, _ as d, g as f, M as g, se as h, ve as i, m as j, p as k, le as l, T as m, ye as n, de as o, oe as p, Q as r, Z as s, $ as t, ue as u, C as v, W as w, H as x, ae as y
};