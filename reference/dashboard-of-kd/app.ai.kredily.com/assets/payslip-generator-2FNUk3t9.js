var e = `/payroll/payslip-generator`,
    t = e => e === `/payroll/payslip-generator` || e.startsWith(`/payroll/payslip-generator/`),
    n = new Set([`ceo`, `hr_admin`, `partner`]);

function r(e) {
    return e ? n.has(e.roleKey) || e.isSettingsAdmin === !0 : !1
}
var i = new Set([`ceo`, `hr_admin`, `finance_admin`, `partner`]);

function a(e) {
    return e ? i.has(e.roleKey) || e.isSettingsAdmin === !0 : !1
}

function o(e) {
    return r(e) && e ? .payslipGenerator === !0
}
var s = [`Jan`, `Feb`, `Mar`, `Apr`, `May`, `Jun`, `Jul`, `Aug`, `Sep`, `Oct`, `Nov`, `Dec`],
    c = [`January`, `February`, `March`, `April`, `May`, `June`, `July`, `August`, `September`, `October`, `November`, `December`],
    l = (e, t) => e >= 4 ? t : t - 1,
    u = e => `FY ${e}-${String(e+1).slice(2)}`;

function d(e) {
    let t = new Map;
    for (let n of e) {
        let e = l(n.month, n.year);
        t.has(e) || t.set(e, []), t.get(e).push(n)
    }
    return [...t.entries()].sort((e, t) => t[0] - e[0]).map(([e, t]) => ({
        fy: e,
        label: u(e),
        months: [...t].sort((e, t) => t.year * 12 + t.month - (e.year * 12 + e.month))
    }))
}
var f = {
        generated: `Generated`,
        uploaded: `Uploaded`,
        empty: `Empty`
    },
    p = [{
        step: 1,
        key: `salary_slip`,
        label: `Salary Slip`,
        tab: `slip`
    }, {
        step: 2,
        key: `pay_register`,
        label: `Pay Register`,
        tab: `reg`
    }];

function m(e) {
    return e ? .completed ? p.length + 1 : e ? .steps ? .length ? p.find(t => !e.steps ? .find(e => e.key === t.key) ? .done) ? .step ? ? p.length + 1 : e ? .current_step ? ? 1
}

function h(e, t) {
    if (e ? .completed) return !0;
    let n = p.find(e => e.step === t) ? .key,
        r = e ? .steps ? .find(e => e.key === n);
    return r ? r.done : t < m(e)
}

function g(e, t) {
    return t ? .completed ? !0 : p.find(t => t.tab === e).step <= m(t)
}

function _(e) {
    return e ? .completed || m(e) > p.length ? `reg` : p.find(t => t.step === m(e)) ? .tab ? ? `slip`
}
var v = {
        Paid: `Transaction has been successfully processed and the amount has been debited from your account. The mode of transfer for all transactions is NEFT. If the credit account is also an ICICI account, then the amount is credited faster. See below for more details.`,
        Initiated: `Transfer has been initiated. You can refresh status to check the most updated status.`,
        Failed: `Transaction has failed. If you take your cursor over the transaction status, it will detail out the reason for failure.`,
        Unpaid: `Transaction has not been initiated. You can select the employee and click on the payout button to initiate the transfer.`,
        Pending: `This happens either when some action is pending by ICICI or when there is an additional approval required from you in ICICI CIB account in case of maker checker accounts.`
    },
    y = `__net`,
    b = `__status`,
    x = e => e === `__net` ? `net_pay` : e === `__status` ? `payment_status` : e;

function S(e) {
    let t = new URLSearchParams;
    t.set(`page`, String(e.page + 1)), t.set(`page_size`, String(e.pageSize)), e.sort && (t.set(`sort`, x(e.sort.key)), t.set(`dir`, e.sort.dir));
    let n = (e.search ? ? ``).trim();
    n && t.set(`search`, n);
    let r = {};
    for (let [t, n] of Object.entries(e.filters)) typeof n == `string` ? n.trim() && (r[x(t)] = n.trim()) : Array.isArray(n) && n.length && (r[x(t)] = n);
    return Object.keys(r).length && t.set(`filters`, JSON.stringify(r)), `?${t.toString()}`
}
var C = e => !!e && /\.xlsx$/i.test(e.name),
    w = e => e.errors.length ? `failed` : `updated`,
    T = (e, t) => typeof t == `boolean` ? !t : e === `1` || e === `11`,
    E = (e, t) => (typeof e == `boolean` ? e : !0) && t,
    D = (e, t) => e ? t === `rect` ? `rect` : `square` : `rect`,
    O = `Couldn’t read the current logo shape. Please try again.`,
    k = e => e <= 0 || e >= 1e3 ? `wide` : e < 560 ? `cramped` : `narrow`,
    A = e => e ? {
        sel: 36,
        id: 84,
        name: 150,
        net: 100,
        status: 150
    } : {
        sel: 44,
        id: 110,
        name: 190,
        net: 120,
        status: 170
    },
    j = e => e.toLocaleString(`en-IN`);
export {
    k as C, h as D, w as E, g as O, o as S, S as T, m as _, O as a, T as b, b as c, a as d, l as f, E as g, C as h, e as i, p as l, t as m, s as n, y as o, d as p, v as r, f as s, c as t, r as u, _ as v, A as w, D as x, j as y
};