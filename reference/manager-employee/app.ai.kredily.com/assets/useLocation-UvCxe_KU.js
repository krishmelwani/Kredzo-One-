import {
    i as e
} from "./chunk-aKtaBQYM.js";
import {
    t
} from "./react-DxZHKUKd.js";
import {
    g as n,
    t as r
} from "./useStore-C_ggVIha.js";
import {
    t as i
} from "./useRouter-CuzZg9k9.js";
var a = e(t(), 1);

function o(e) {
    let t = i(),
        o = (0, a.useRef)(void 0);
    return r(t.stores.location, r => {
        let i = e ? .select ? e.select(r) : r;
        if (e ? .structuralSharing ? ? t.options.defaultStructuralSharing) {
            let e = n(o.current, i);
            return o.current = e, e
        }
        return i
    })
}
export {
    o as t
};