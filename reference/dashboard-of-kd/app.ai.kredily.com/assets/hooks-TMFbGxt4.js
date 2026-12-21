import {
    i as e
} from "./chunk-aKtaBQYM.js";
import {
    t
} from "./react-DxZHKUKd.js";
import {
    p as n,
    t as r
} from "./useQuery-DNYBQ5CA.js";
import {
    t as i
} from "./useMutation-BkznPyBG.js";
import {
    c as a,
    f as o,
    h as s,
    l as c,
    m as l,
    n as u,
    p as d,
    u as f
} from "./api-B8WhblRg.js";
var p = e(t(), 1),
    m = {
        all: [`joining`],
        enabled: () => [`joining`, `enabled`],
        me: () => [`joining`, `me`]
    };

function h() {
    return r({
        queryKey: m.enabled(),
        queryFn: async () => {
            try {
                return await c()
            } catch {
                return null
            }
        },
        staleTime: 600 * 1e3,
        retry: !1,
        refetchOnWindowFocus: !1
    })
}
var g = e => !!e && e.has_journey && (e.journey_status === `invited` || e.journey_status === `in_progress`),
    _ = `joining-redirected`,
    v = () => {
        try {
            return window.sessionStorage.getItem(_) === `1`
        } catch {
            return !1
        }
    },
    y = () => {
        try {
            window.sessionStorage.setItem(_, `1`)
        } catch {}
    };

function b(e) {
    if (!g(e.enabled)) return !1;
    let {
        path: t
    } = e;
    return e.roleKey === `prejoinee` && t === `/dashboard` ? !0 : t !== `/` && t !== `/dashboard` ? !1 : !(e.alreadyRedirected ? ? v())
}

function x() {
    return r({
        queryKey: m.me(),
        queryFn: f,
        retry: !1,
        refetchOnWindowFocus: !1
    })
}

function S() {
    let e = n();
    return i({
        mutationFn: e => u(e),
        onSuccess: t => e.setQueryData(m.me(), t)
    })
}

function C() {
    let e = n();
    return i({
        mutationFn: ({
            key: e,
            body: t
        }) => o(e, t),
        onSuccess: () => e.invalidateQueries({
            queryKey: m.me()
        })
    })
}

function w() {
    let e = n();
    return i({
        mutationFn: ({
            image: e,
            liveness: t
        }) => s(e, t),
        onSuccess: () => e.invalidateQueries({
            queryKey: m.me()
        })
    })
}

function T() {
    let e = n();
    return i({
        mutationFn: d,
        onSuccess: t => {
            e.setQueryData(m.me(), t), e.invalidateQueries({
                queryKey: m.enabled()
            })
        }
    })
}
var E = 1500;

function D(e) {
    let [t, n] = (0, p.useState)({
        phase: `idle`
    }), r = (0, p.useRef)(!0), i = (0, p.useRef)(void 0), o = (0, p.useRef)(0);
    (0, p.useEffect)(() => (r.current = !0, () => {
        r.current = !1, clearTimeout(i.current)
    }), []);
    let s = (0, p.useCallback)(() => {
        o.current += 1, clearTimeout(i.current), n({
            phase: `idle`
        })
    }, []);
    return {
        state: t,
        start: (0, p.useCallback)(async t => {
            let s = ++o.current,
                c = () => r.current && o.current === s;
            clearTimeout(i.current), n({
                phase: `working`,
                fileName: t.name
            });
            try {
                let {
                    check: r
                } = await l(e, t), o = 0, s = async () => {
                    if (c()) {
                        if (r.status !== `pending`) {
                            n({
                                phase: `done`,
                                fileName: t.name,
                                check: r
                            });
                            return
                        }
                        if (o >= 3e4) {
                            n({
                                phase: `gave_up`,
                                fileName: t.name
                            });
                            return
                        }
                        i.current = setTimeout(async () => {
                            if (o += E, c()) {
                                try {
                                    r = await a(r.uu)
                                } catch (e) {
                                    c() && n({
                                        phase: `error`,
                                        fileName: t.name,
                                        error: e
                                    });
                                    return
                                }
                                await s()
                            }
                        }, E)
                    }
                };
                await s()
            } catch (e) {
                c() && n({
                    phase: `error`,
                    fileName: t.name,
                    error: e
                })
            }
        }, [e]),
        reset: s
    }
}
export {
    x as a, T as c, h as i, w as l, y as n, C as o, S as r, D as s, b as t
};