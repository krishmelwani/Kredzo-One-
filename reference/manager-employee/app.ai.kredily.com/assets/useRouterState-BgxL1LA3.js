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
    let t = i({
            warn: e ? .router === void 0
        }),
        o = e ? .router || t,
        s = (0, a.useRef)(void 0);
    return r(o.stores.__store, t => {
        if (e ? .select) {
            if (e.structuralSharing ? ? o.options.defaultStructuralSharing) {
                let r = n(s.current, e.select(t));
                return s.current = r, r
            }
            return e.select(t)
        }
        return t
    })
}
export {
    o as t
};