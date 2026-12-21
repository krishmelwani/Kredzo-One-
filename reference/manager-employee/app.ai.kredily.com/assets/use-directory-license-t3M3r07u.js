import {
    t as e
} from "./useQuery-DNYBQ5CA.js";
import {
    n as t
} from "./client-CDgxSnfv.js";
import {
    d as n,
    f as r,
    h as i,
    m as a,
    s as o
} from "./schemas-0EXweDvc.js";
var s = r({
    eligible: o(),
    plan: i().nullish(),
    plan_expiry: i().nullish(),
    purchased_licences: n(),
    available_licences: n(),
    used_licences: n(),
    addons: a(i(), n()).default({}),
    price_per_employee: n(),
    gst_rate: n()
});

function c(n) {
    return e({
        queryKey: [`directory`, `license-info`],
        enabled: n,
        queryFn: async () => {
            let e = await t(`/kapi/v1/company/directory/license-info/`);
            return s.parse(e.data)
        },
        staleTime: 6e4
    })
}
async function l(e) {
    return (await t(`/kapi/v1/company/directory/license-order/`, {
        method: `POST`,
        body: JSON.stringify({
            quantity: e
        })
    })).data
}
async function u(e) {
    return t(`/kapi/v1/company/directory/license-verify/`, {
        method: `POST`,
        body: JSON.stringify(e)
    })
}

function d() {
    return new Promise(e => {
        if (typeof window > `u`) return e(!1);
        if (window.Razorpay) return e(!0);
        let t = document.createElement(`script`);
        t.src = `https://checkout.razorpay.com/v1/checkout.js`, t.onload = () => e(!0), t.onerror = () => e(!1), document.body.appendChild(t)
    })
}

function f(e, t) {
    let n = e.price_per_employee + Object.values(e.addons).reduce((e, t) => e + t, 0),
        r = new Date,
        i = e.plan_expiry ? (() => {
            let [t, n, r] = e.plan_expiry.split(`-`).map(Number);
            return new Date(t, n - 1, r)
        })() : null,
        a = !!i && i.getTime() > r.getTime(),
        o = new Date(r.getFullYear(), r.getMonth() + 1, 0).getDate(),
        s = a ? Math.max(0, Math.ceil((i.getTime() - r.getTime()) / 864e5)) : 0,
        c = +(n / o * s * t).toFixed(2),
        l = +(c * e.gst_rate).toFixed(2);
    return {
        perMonth: n,
        remainingDays: s,
        base: c,
        gst: l,
        grand: +(c + l).toFixed(2),
        canPurchase: a
    }
}
export {
    u as a, c as i, l as n, f as r, d as t
};