import {
    i as e
} from "./chunk-aKtaBQYM.js";
import {
    t
} from "./react-DxZHKUKd.js";
import {
    s as n
} from "./client-CDgxSnfv.js";
var r = e(t(), 1);

function i() {
    let e = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]*)/);
    return e ? decodeURIComponent(e[1]) : ``
}

function a() {
    return ``
}

function o(e, t) {
    if (!e) return t;
    let n = e.match(/filename\*?=(?:UTF-8'')?"?([^";]+)"?/i);
    if (!n ? .[1]) return t;
    try {
        return decodeURIComponent(n[1])
    } catch {
        return n[1]
    }
}
async function s(e) {
    let t = {};
    try {
        t = await e.json()
    } catch {}
    if (e.status === 401) return new n(401, `UNAUTHORIZED`, t.error ? .message ? ? t.detail ? ? `Authentication required.`);
    if (e.status === 403 && String(t.detail ? ? ``).startsWith(`Authentication credentials were not provided`)) return window.location.pathname.startsWith(`/login`) || window.location.assign(`/login?next=${encodeURIComponent(window.location.pathname)}`), new n(403, `SESSION_EXPIRED`, `Your session has expired — signing you back in.`);
    let r = t.error ? .code ? ? (e.status === 413 ? `EXPORT_TOO_LARGE` : e.status === 403 ? `FORBIDDEN` : e.status === 404 ? `NOT_FOUND` : e.status === 400 ? `VALIDATION_ERROR` : `SERVER_ERROR`),
        i = t.error ? .message ? ? (e.status === 413 ? `Too many rows for one export — narrow the date range.` : e.status === 403 ? `You do not have permission to export this.` : `The export could not be produced. Please retry in a moment.`);
    return new n(e.status, r, i, t.error ? .details)
}

function c(e, t) {
    let n = URL.createObjectURL(e),
        r = document.createElement(`a`);
    r.href = n, r.download = t, document.body.appendChild(r), r.click(), setTimeout(() => {
        URL.revokeObjectURL(n), r.remove()
    }, 800)
}
async function l(e, t = `export.xlsx`) {
    let r = await fetch(`${a()}${e}`, {
        method: `GET`,
        headers: {
            Accept: `application/ms-excel, application/json`,
            "X-CSRFToken": i()
        },
        credentials: `include`
    }).catch(() => {
        throw new n(0, `NETWORK_ERROR`, `Network request failed. Check your connection.`)
    });
    if (!r.ok) throw await s(r);
    let l = await r.blob(),
        u = o(r.headers.get(`Content-Disposition`), t);
    return c(l, u), u
}

function u() {
    let [e, t] = (0, r.useState)(!1), [i, a] = (0, r.useState)(null);
    return {
        download: (0, r.useCallback)(async (e, r) => {
            t(!0), a(null);
            try {
                return await l(e, r)
            } catch (e) {
                let t = e instanceof n ? e : new n(0, `NETWORK_ERROR`, `The download failed.`);
                throw a(t), t
            } finally {
                t(!1)
            }
        }, []),
        pending: e,
        error: i,
        clearError: (0, r.useCallback)(() => a(null), [])
    }
}
export {
    c as n, u as r, l as t
};