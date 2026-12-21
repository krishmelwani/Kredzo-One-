var e = class extends Error {
    status;
    code;
    details;
    body;
    constructor(e, t, n, r, i) {
        super(n), this.name = `ApiError`, this.status = e, this.code = t, this.details = r, this.body = i
    }
};

function t(t) {
    return !(t instanceof e) || t.code !== `VALIDATION_ERROR` || !t.details ? null : Object.keys(t.details).length ? t.details : null
}
var n = `kredily:auth-redirect-at`,
    r = 3e4;

function i() {
    let e = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]*)/);
    return e ? decodeURIComponent(e[1]) : ``
}

function a() {
    return ``
}
var o = [`/login`, `/company-restore`, `/bgv/portal/`, `/bgv-report/`, `/signup`, `/partner-signup`, `/partner-invite`, `/my-gift-cards`, `/activate`, `/idstudio/print`],
    s = `kredily:session-expired`,
    c = 0;

function l() {
    o.some(e => window.location.pathname.startsWith(e)) || Date.now() - c < 1e4 || (c = Date.now(), fetch(`${a()}/api/me/`, {
        credentials: `include`,
        headers: {
            Accept: `application/json`
        }
    }).then(async e => {
        if (e.status === 401) return !0;
        if (e.status !== 403) return !1;
        let t = await e.json().catch(() => ({}));
        return /credentials were not provided/i.test(String(t ? .detail ? ? ``))
    }).then(e => {
        e && window.dispatchEvent(new CustomEvent(s))
    }).catch(() => {}))
}
var u = null;

function d(e) {
    if (!e.startsWith(`Authentication credentials were not provided`) || o.some(e => window.location.pathname.startsWith(e))) return !1;
    if (u === window.location) return !0;
    let t = 0;
    try {
        t = Number(sessionStorage.getItem(n)) || 0
    } catch {}
    if (Date.now() - t <= r) return window.dispatchEvent(new CustomEvent(s)), !1;
    try {
        sessionStorage.setItem(n, String(Date.now()))
    } catch {}
    let i = encodeURIComponent(window.location.pathname);
    return u = window.location, window.location.assign(`/login?next=${i}`), !0
}

function f(e) {
    return e === `COMPANY_SUSPENDED` ? (o.some(e => window.location.pathname.startsWith(e)) || u !== window.location && (u = window.location, window.location.assign(`/login?suspended=1`)), !0) : !1
}
async function p(t, r = {}) {
    let o = `${a()}${t}`,
        s = r.body instanceof FormData,
        c = new Headers({ ...s ? {} : {
                "Content-Type": `application/json`
            },
            Accept: `application/json`,
            "X-CSRFToken": i(),
            ...r.headers ? ? {}
        }),
        l = await fetch(o, { ...r,
            headers: c,
            credentials: `include`
        }).catch(() => {
            throw new e(0, `NETWORK_ERROR`, `Network request failed. Check your connection.`)
        });
    if (l.ok) {
        try {
            sessionStorage.removeItem(n)
        } catch {}
        if (u = null, l.status === 204) return;
        let t = await l.text();
        if (!t) return;
        try {
            return JSON.parse(t)
        } catch {
            throw new e(l.status, `BAD_RESPONSE`, `The server returned an unexpected response — it may be mid-deploy. Please retry in a moment.`)
        }
    }
    return m(l, t)
}
async function m(t, n) {
    let r = {};
    try {
        r = await t.json()
    } catch {}
    let i = r.error ? ? r,
        a = r.error ? .message ? ? r.message,
        o = r.error ? .details ? ? r.details;
    switch (t.status) {
        case 401:
            throw n.startsWith(`/api/me/`) || l(), new e(401, `UNAUTHORIZED`, i.message ? ? i.detail ? ? `Authentication required.`);
        case 403:
            {
                if (f(i.code)) throw new e(403, `COMPANY_SUSPENDED`, i.message ? ? `Your account has been suspended.`);
                if (d(String(i.detail ? ? ``))) throw new e(403, `SESSION_EXPIRED`, `Your session has expired — signing you back in.`);
                let t = [`FEATURE_NOT_IN_PLAN`, `RULES_CAP_EXCEEDED`, `SUBSCRIPTION_EXPIRED`, `SEATS_EXCEEDED`, `ENTITLEMENT_CHECK_FAILED`].find(e => e === i.code);
                if (t) {
                    let n = i.details ? ? {};
                    throw window.dispatchEvent(new CustomEvent(`kredily:entitlement-denied`, {
                        detail: {
                            code: t,
                            feature: n.feature,
                            field: n.field,
                            reason: n.reason,
                            gating_key: n.gating_key
                        }
                    })), new e(403, t, i.message ? ? `This feature is not available on your current subscription.`, i.details)
                }
                if (i.code === `DAV_CONSENT_REQUIRED`) throw new e(403, `DAV_CONSENT_REQUIRED`, i.message ? ? `Accept the consent first.`);
                if (i.code === `MANAGER_ACCESS_OFF`) throw new e(403, `MANAGER_ACCESS_OFF`, i.message ? ? `Team visibility is not enabled.`);
                let n = typeof r.error == `string` ? r.error : void 0;
                throw new e(403, `FORBIDDEN`, i.message ? ? i.detail ? ? n ? ? `You do not have permission.`, o, r)
            }
        case 404:
            throw new e(404, `NOT_FOUND`, a ? ? (typeof r.error == `string` ? r.error : void 0) ? ? `Resource not found.`, o);
        case 422:
        case 400:
            throw new e(t.status, `VALIDATION_ERROR`, a ? ? (typeof r.error == `string` ? r.error : void 0) ? ? `Validation failed.`, o);
        case 409:
            throw new e(409, `CONFLICT`, a ? ? (typeof r.error == `string` ? r.error : void 0) ? ? `The request conflicts with the current state.`, o);
        default:
            throw new e(t.status, `SERVER_ERROR`, a ? ? `An unexpected error occurred.`)
    }
}
export {
    f as a, t as c, d as i, p as n, m as o, a as r, e as s, s as t
};