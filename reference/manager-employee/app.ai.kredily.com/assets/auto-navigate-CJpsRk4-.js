import {
    i as e
} from "./chunk-aKtaBQYM.js";
import {
    t
} from "./react-DxZHKUKd.js";
import {
    t as n
} from "./useRouter-CuzZg9k9.js";
var r = e(t(), 1),
    i = /\{|%7b/i;

function a(e) {
    if (typeof e != `string` || !e || i.test(e)) return null;
    if (e.startsWith(`#`)) return e;
    try {
        let t = new URL(e, window.location.origin);
        if (t.protocol !== `http:` && t.protocol !== `https:` || t.origin !== window.location.origin) return null;
        let n = t.pathname + t.search + t.hash;
        return !n.startsWith(`/`) || n.startsWith(`//`) ? null : n
    } catch {
        return null
    }
}

function o(e) {
    for (let t of e ? ? [])
        if (!(t.auto !== !0 || t.new_tab) && a(t.url) ? .startsWith(`/`)) return t;
    return null
}

function s(e = document) {
    let t = e.activeElement;
    if (t && !t.closest(`.cp-panel`)) {
        if (t.tagName === `TEXTAREA` || t.tagName === `SELECT` || t.isContentEditable) return !0;
        if (t.tagName === `INPUT`) {
            let e = t.type;
            if (![`button`, `checkbox`, `radio`, `submit`, `reset`, `file`, `range`, `color`].includes(e)) return !0
        }
    }
    let n = e.querySelector(`.cp-panel .cp-input`);
    return !!n && n.value.trim().length > 0
}

function c(e) {
    let t = n(),
        i = (0, r.useRef)(null);
    i.current === null && (i.current = new Set(e.map(e => e.id))), (0, r.useEffect)(() => {
        let n = i.current,
            r = null;
        for (let t of e) {
            if (t.role !== `assistant` || t.actions === void 0 || n.has(t.id)) continue;
            n.add(t.id);
            let e = o(t.actions);
            e && (r = e)
        }
        let c = r && a(r.url);
        c && !s() && t.history.push(c)
    }, [e, t])
}

function l() {
    let e = n();
    return t => {
        let n = o(t),
            r = n && a(n.url);
        r && !s() && e.history.push(r)
    }
}
export {
    a as i, l as n, c as r, s as t
};