import {
    t as e
} from "./useQuery-DNYBQ5CA.js";
import {
    n as t
} from "./client-CDgxSnfv.js";
import {
    t as n
} from "./useAuth-DkEkuI-s.js";
import {
    ht as r
} from "./index-BxvwRR6o.js";
var i = {
        access: `none`,
        atsRole: null
    },
    a = [`admin`, `recruiter`, `none`];

function o(e) {
    let t = e ? ? {};
    return {
        access: a.includes(t.access) ? t.access : `none`,
        atsRole: typeof t.atsRole == `string` ? t.atsRole : null
    }
}
async function s() {
    try {
        let e = await t(`/kapi/v1/hiring/me/`);
        return e ? .status === `success` ? o(e.data) : i
    } catch {
        return i
    }
}

function c(e) {
    return [`hiring`, `me`, e ? ? null]
}

function l() {
    let {
        user: t
    } = n(), r = e({
        queryKey: c(t ? .id),
        queryFn: s,
        enabled: !!t,
        staleTime: 6e4,
        retry: !1
    });
    return !t || !r.data ? null : r.data.access
}

function u() {
    let e = r(),
        t = l();
    return e !== `admin` && e !== `ceo` && t === `recruiter`
}
export {
    u as n, l as t
};