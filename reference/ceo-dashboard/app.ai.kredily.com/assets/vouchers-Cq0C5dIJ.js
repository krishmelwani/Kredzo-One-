function e(e, t) {
    let n = e.replace(/[\s-]/g, ``);
    return t === `gift_card` ? (n.match(/.{1,4}/g) ? ? [n]).join(`-`) : e
}
var t = [10, 20, 50],
    n = [
        [`all`, `All time`],
        [`today`, `Today`],
        [`7d`, `Last 7 days`],
        [`30d`, `Last 30 days`],
        [`this_month`, `This month`],
        [`last_month`, `Last month`],
        [`custom`, `Custom range`]
    ],
    r = e => `${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`;

function i(e, t = new Date) {
    let n = new Date(t.getFullYear(), t.getMonth(), t.getDate()),
        i = e => new Date(n.getFullYear(), n.getMonth(), n.getDate() - e);
    switch (e) {
        case `today`:
            return [r(n), r(n)];
        case `7d`:
            return [r(i(6)), r(n)];
        case `30d`:
            return [r(i(29)), r(n)];
        case `this_month`:
            return [r(new Date(n.getFullYear(), n.getMonth(), 1)), r(n)];
        case `last_month`:
            return [r(new Date(n.getFullYear(), n.getMonth() - 1, 1)), r(new Date(n.getFullYear(), n.getMonth(), 0))];
        default:
            return
    }
}

function a(e, t) {
    if (t <= 7) return Array.from({
        length: t
    }, (e, t) => t + 1);
    let n = [1],
        r = Math.max(2, e - 1),
        i = Math.min(t - 1, e + 1);
    r > 2 && n.push(`…`);
    for (let e = r; e <= i; e += 1) n.push(e);
    return i < t - 1 && n.push(`…`), n.push(t), n
}
var o = {
        email: `Email`,
        sms: `SMS`,
        both: `Email + SMS`
    },
    s = /[&=?#<>"'`]/,
    c = s,
    l = /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    u = e => l.test(e.trim());

function d(e) {
    let t = e.replace(/[\s-]/g, ``);
    return t.startsWith(`+91`) ? t = t.slice(3) : t.length === 12 && t.startsWith(`91`) ? t = t.slice(2) : t.length === 11 && t.startsWith(`0`) && (t = t.slice(1)), /^[6-9]\d{9}$/.test(t) ? t : null
}

function f(e) {
    if (!(e instanceof Error)) return null;
    let t = e.details,
        n = typeof t ? .field == `string` ? t.field.replace(/^recipient\./, ``) : ``;
    return n === `name` || n === `email` || n === `mobile` ? {
        field: n,
        message: e.message
    } : null
}

function p(e) {
    let [t, n] = e.trim().split(`@`);
    return n ? `${t.slice(0,2)}***@${n}` : ``
}
var m = e => e ? `******${e.slice(-4)}` : ``;
export {
    n as a, p as c, a as d, i as f, t as i, m as l, c as n, e as o, f as p, s as r, u as s, o as t, d as u
};