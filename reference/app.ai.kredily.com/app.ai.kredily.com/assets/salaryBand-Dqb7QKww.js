var e = 1e5,
    t = `Enter a range in lakhs per year, e.g. 15 – 30`,
    n = String.raw `₹?\s*(\d+(?:\.\d+)?)\s*(?:lpa|lakhs?|lacs?|l)?`,
    r = new RegExp(String.raw `^\s*${n}\s*(?:-|–|—|to)\s*${n}\s*$`, `i`);

function i(t) {
    let n = (t ? ? ``).trim();
    if (!n) return null;
    let i = r.exec(n);
    if (!i) return;
    let a = parseFloat(i[1]),
        o = parseFloat(i[2]);
    if (!(!Number.isFinite(a) || !Number.isFinite(o) || a < 0 || o <= 0 || o < a) && !(o > 999)) return {
        minRupees: Math.round(a * e),
        maxRupees: Math.round(o * e)
    }
}

function a(e) {
    if (e == null || e === ``) return null;
    let t = typeof e == `string` ? parseFloat(e) : e;
    return Number.isFinite(t) ? t : null
}

function o(t, n) {
    let r = a(t),
        i = a(n);
    return r == null || i == null || r === 0 && i === 0 ? `` : `${r/e} – ${i/e}`
}

function s(e, t, n) {
    let r = a(e),
        i = a(t);
    return r == null || i == null || r === 0 && i === 0 ? `—` : `${n(r)}–${n(i)}`
}
export {
    i,
    o as n,
    s as r,
    t
};