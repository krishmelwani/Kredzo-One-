import {
    i as e
} from "./chunk-aKtaBQYM.js";
import {
    t
} from "./react-DxZHKUKd.js";
var n = e(t(), 1);

function r(e) {
    let [t, r] = (0, n.useState)(() => typeof window < `u` ? window.matchMedia(e).matches : !1);
    return (0, n.useEffect)(() => {
        let t = window.matchMedia(e);
        r(t.matches);
        let n = e => r(e.matches);
        return t.addEventListener(`change`, n), () => t.removeEventListener(`change`, n)
    }, [e]), t
}

function i(e) {
    let t = r(`(max-width:960px)`),
        [i, a] = (0, n.useState)(!1);
    return (0, n.useEffect)(() => {
        a(!1)
    }, [e]), (0, n.useEffect)(() => {
        t || a(!1)
    }, [t]), (0, n.useEffect)(() => {
        if (!i) return;
        let e = e => {
            e.key === `Escape` && a(!1)
        };
        document.addEventListener(`keydown`, e);
        let t = document.body.style.overflow;
        return document.body.style.overflow = `hidden`, () => {
            document.removeEventListener(`keydown`, e), document.body.style.overflow = t
        }
    }, [i]), {
        isMobile: t,
        open: i,
        setOpen: a
    }
}
export {
    i as t
};