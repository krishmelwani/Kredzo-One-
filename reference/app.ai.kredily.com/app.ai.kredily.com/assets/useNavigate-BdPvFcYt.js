import {
    i as e
} from "./chunk-aKtaBQYM.js";
import {
    t
} from "./react-DxZHKUKd.js";
import {
    i as n
} from "./utils-rDxfLf2W.js";
import {
    t as r
} from "./useRouter-CuzZg9k9.js";
var i = e(t(), 1);

function a(e) {
    let t = r();
    return i.useCallback(n => t.navigate({ ...n,
        from: n.from ? ? e ? .from
    }), [e ? .from, t])
}

function o(e) {
    let t = r(),
        o = a(),
        s = i.useRef(null);
    return n(() => {
        s.current !== e && (o(e), s.current = e)
    }, [t, e, o]), null
}
export {
    a as n, o as t
};