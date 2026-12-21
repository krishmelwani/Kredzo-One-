import {
    ct as e
} from "./use-learn-CLzHll5K.js";

function t(t) {
    return t instanceof e ? t.status === 401 || t.status === 403 ? `Couldn’t authorize the upload (${t.status}) — your session may have expired. Sign in again, then retry.` : `Couldn’t authorize the upload — ${t.message}` : `Couldn’t authorize the upload — the request to the server failed. Please retry.`
}
var n = {
        video: {
            bytes: 500 * 1024 * 1024,
            label: `500 MB`
        },
        document: {
            bytes: 25 * 1024 * 1024,
            label: `25 MB`
        },
        cert: {
            bytes: 2 * 1024 * 1024,
            label: `2 MB`
        }
    },
    r = [`image/png`, `image/jpeg`, `image/webp`];

function i(e) {
    return e.replace(/&/g, `&amp;`).replace(/</g, `&lt;`).replace(/>/g, `&gt;`).replace(/"/g, `&quot;`).replace(/'/g, `&#39;`)
}

function a(e) {
    try {
        let t = new URL(e);
        return t.protocol === `https:` || t.protocol === `http:`
    } catch {
        return !1
    }
}
async function o(e, t) {
    let n = new FormData;
    for (let [t, r] of Object.entries(e.upload.fields)) n.append(t, r);
    n.append(`file`, t);
    let r;
    try {
        r = await fetch(e.upload.url, {
            method: `POST`,
            body: n,
            signal: AbortSignal.timeout(900 * 1e3)
        })
    } catch (e) {
        throw e instanceof DOMException && e.name === `TimeoutError` ? Error(`The upload was authorized, but the transfer to storage timed out. Please retry.`) : typeof navigator < `u` && navigator.onLine === !1 ? Error(`The upload was authorized, but your device appears to be offline. Reconnect, then retry.`) : Error(`The upload was authorized, but the transfer to storage was blocked before it completed — either a temporary network fault or the storage service not permitting uploads from this site. Please retry; if it fails the same way, report it, as the second cause needs a storage configuration fix.`)
    }
    if (!r.ok) throw Error(`The upload was authorized, but the transfer to storage failed (HTTP ${r.status}). Please retry.`);
    return e.file_key
}

function s(e) {
    let t;
    try {
        t = new URL(e)
    } catch {
        return null
    }
    if (t.protocol !== `https:` && t.protocol !== `http:`) return null;
    let n = t.hostname.replace(/^www\./, ``);
    if (n === `youtube.com` || n === `m.youtube.com`) {
        let e = t.searchParams.get(`v`) ? ? t.pathname.match(/^\/(?:embed|shorts)\/([\w-]+)/) ? .[1];
        return e ? {
            kind: `iframe`,
            src: `https://www.youtube.com/embed/${e}`
        } : null
    }
    if (n === `youtu.be`) {
        let e = t.pathname.slice(1).split(`/`)[0];
        return e ? {
            kind: `iframe`,
            src: `https://www.youtube.com/embed/${e}`
        } : null
    }
    if (n === `vimeo.com`) {
        let e = t.pathname.match(/^\/(\d+)/) ? .[1];
        return e ? {
            kind: `iframe`,
            src: `https://player.vimeo.com/video/${e}`
        } : null
    }
    return n === `player.vimeo.com` ? {
        kind: `iframe`,
        src: t.href
    } : /\.(mp4|webm)$/i.test(t.pathname) ? {
        kind: `file`,
        src: t.href
    } : null
}
export {
    o as a, a as i, n, t as o, i as r, s, r as t
};