import {
    _ as e,
    d as t,
    f as n,
    g as r,
    h as i,
    m as a,
    o,
    r as s,
    s as c
} from "./schemas-0EXweDvc.js";
var l = n({
        uu: i(),
        check_type: i(),
        status: s([`pending`, `passed`, `review`, `failed`, `error`]),
        score: t().nullable().optional(),
        source: i().optional(),
        label: i().default(``),
        reasons: o(n({
            code: i(),
            message: i()
        })).default([]),
        extracted: a(i(), e()).default({}),
        created_at: i().optional(),
        file_url: i().nullable().optional()
    }),
    u = n({
        key: i(),
        status: s([`locked`, `todo`, `in_progress`, `submitted`, `needs_fix`, `approved`, `skipped`]),
        is_required: c().default(!0),
        order: t().default(0),
        due_date: i().nullable().optional(),
        review_note: i().default(``),
        data: a(i(), e()).default({}),
        checks: o(l).default([])
    }),
    d = n({
        uu: i(),
        status: i(),
        mode: i().optional(),
        joining_date: i().nullable().optional(),
        company: n({
            name: i(),
            logo: i().nullable().optional()
        }),
        hr_contact: n({
            name: i(),
            email: i()
        }).nullable().optional(),
        verify_api: n({
            pan: c(),
            bank: c()
        }).default({
            pan: !1,
            bank: !1
        }),
        consent: n({
            accepted: c(),
            version: i(),
            text: i().default(``)
        }),
        steps: o(u)
    }),
    f = n({
        enabled: c(),
        journey: d.nullable().optional()
    }),
    p = r([f, d.transform(e => ({
        enabled: !0,
        journey: e
    }))]),
    m = n({
        enabled: c(),
        is_admin: c().optional(),
        has_journey: c(),
        journey_status: i().nullable().optional()
    }),
    h = n({
        step: u,
        checks: o(l).optional(),
        check: l.optional()
    }),
    g = n({
        check: l
    }),
    _ = n({
        bank: i().default(``),
        branch: i().default(``),
        city: i().default(``),
        ifsc: i().optional()
    }),
    v = n({
        first_name: i().default(``),
        company: n({
            name: i(),
            logo: i().nullable().optional()
        }),
        masked_mobile: i().nullable().optional(),
        masked_email: i().nullable().optional(),
        channels: o(s([`sms`, `email`])).default([]),
        already_active: c().default(!1)
    }),
    y = n({
        sent: c(),
        resend_in: t().default(30)
    }),
    b = n({
        activation_token: i()
    }),
    x = n({
        redirect_url: i()
    }),
    S = n({
        rules: o(n({
            key: i(),
            text: i()
        }))
    }),
    C = `/kapi/v1/employee-onboarding`,
    w = `/kapi/v1/auth/activate`,
    T = `/kapi/v1/company/directory/ifsc/`;

function E() {
    let e = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/);
    return e ? decodeURIComponent(e[1]) : ``
}
var D = class extends Error {
    status;
    code;
    details;
    constructor(e, t, n = ``, r = {}) {
        super(e), this.name = `JoiningApiError`, this.status = t, this.code = n, this.details = r
    }
};
async function O(e, t, n, r) {
    let i = typeof FormData < `u` && r instanceof FormData,
        a = {
            Accept: `application/json`
        };
    e !== `GET` && (a[`X-CSRFToken`] = E()), r !== void 0 && !i && (a[`Content-Type`] = `application/json`);
    let o = await fetch(t, {
            method: e,
            credentials: `include`,
            headers: a,
            body: r === void 0 ? void 0 : i ? r : JSON.stringify(r)
        }),
        s = await o.text(),
        c;
    try {
        c = JSON.parse(s)
    } catch {
        c = void 0
    }
    if (!o.ok) {
        let e = c ? .error;
        throw new D(e ? .message || `Request failed (${o.status})`, o.status, e ? .code ? ? ``, e ? .details ? ? {})
    }
    if (typeof c != `object` || !c || !(`data` in c)) throw new D(`Unexpected response from the server`, o.status, `BAD_RESPONSE`);
    return n.parse(c.data)
}
var k = () => O(`GET`, `${C}/enabled/`, m),
    A = () => O(`GET`, `${C}/me/`, f),
    j = e => O(`POST`, `${C}/consent/`, f, {
        version: e
    }),
    M = (e, t) => {
        let n = new FormData;
        return n.append(`image`, e, `selfie.jpg`), n.append(`liveness`, JSON.stringify(t)), O(`POST`, `${C}/selfie/`, h, n)
    },
    N = (e, t) => {
        let n = new FormData;
        return n.append(`doc_type`, e), n.append(`file`, t), O(`POST`, `${C}/scan/`, g, n)
    },
    P = e => O(`GET`, `${C}/checks/${encodeURIComponent(e)}/`, l),
    F = (e, t) => O(`PUT`, `${C}/steps/${encodeURIComponent(e)}/`, h, t),
    I = () => O(`POST`, `${C}/submit/`, p);
async function L(e) {
    return O(`GET`, `${T}?code=${encodeURIComponent(e)}`, _)
}
var R = e => O(`POST`, `${w}/lookup/`, v, {
        key: e
    }),
    z = (e, t) => O(`POST`, `${w}/otp/`, y, {
        key: e,
        channel: t
    }),
    B = (e, t) => O(`POST`, `${w}/verify/`, b, {
        key: e,
        otp: t
    }),
    V = () => O(`GET`, `${w}/policy/`, S),
    H = (e, t) => O(`POST`, `${w}/password/`, x, {
        activation_token: e,
        password: t,
        consent: !0
    });
export {
    z as a, P as c, L as d, F as f, M as h, V as i, k as l, N as m, j as n, H as o, I as p, R as r, B as s, D as t, A as u
};