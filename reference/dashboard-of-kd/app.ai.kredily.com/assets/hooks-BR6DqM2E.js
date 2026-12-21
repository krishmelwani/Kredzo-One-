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
    n as a
} from "./client-CDgxSnfv.js";
var o = e(t(), 1),
    s = `/kapi/v1/onboarding`;
async function c(e) {
    let t = await e;
    return t && typeof t == `object` && `data` in t ? t.data : t
}

function l(e) {
    let t = `${s}${e}`;
    return t.endsWith(`/`) ? t : `${t}/`
}

function u(e, t) {
    let n = l(e);
    if (t) {
        let e = new URLSearchParams;
        for (let [n, r] of Object.entries(t)) r != null && r !== `` && e.set(n, String(r));
        let r = e.toString();
        r && (n += `?${r}`)
    }
    return n
}

function d(e, t) {
    return c(a(u(e, t)))
}

function f(e, t) {
    return c(a(l(e), {
        method: `POST`,
        body: t === void 0 ? void 0 : JSON.stringify(t)
    }))
}

function p(e, t) {
    return c(a(l(e), {
        method: `PUT`,
        body: t === void 0 ? void 0 : JSON.stringify(t)
    }))
}

function m(e, t) {
    return c(a(l(e), {
        method: `POST`,
        body: t
    }))
}

function h(e, t) {
    return a(l(e), {
        method: `POST`,
        body: t === void 0 ? void 0 : JSON.stringify(t)
    })
}

function g(e, t) {
    return a(l(e), {
        method: `POST`,
        body: t
    })
}

function _() {
    return r({
        queryKey: [`onboarding`, `state`],
        queryFn: () => d(`/state`),
        staleTime: 3e4
    })
}

function v() {
    return r({
        queryKey: [`onboarding`, `gamification`],
        queryFn: () => d(`/gamification`),
        staleTime: 6e4
    })
}

function y({
    enabled: e = !0
} = {}) {
    return r({
        queryKey: [`onboarding`, `journey`],
        queryFn: () => d(`/journey`),
        staleTime: 6e4,
        enabled: e
    })
}

function b() {
    return r({
        queryKey: [`onboarding`, `company-structure`],
        queryFn: () => d(`/company/structure`),
        staleTime: 3e4
    })
}

function x() {
    let e = n();
    return i({
        mutationFn: e => f(`/company/departments`, {
            name: e
        }),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`onboarding`, `company-structure`]
        })
    })
}

function S() {
    let e = n();
    return i({
        mutationFn: e => f(`/company/subdepartments`, e),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`onboarding`, `company-structure`]
        })
    })
}

function C() {
    let e = n();
    return i({
        mutationFn: e => f(`/company/designations`, {
            name: e
        }),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`onboarding`, `company-structure`]
        })
    })
}

function w() {
    return i({
        mutationFn: e => g(`/upload-file`, e)
    })
}

function T() {
    return i({
        mutationFn: e => h(`/process-file`, e)
    })
}

function E() {
    let e = n();
    return i({
        mutationFn: e => h(`/bulk-onboard`, e),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`onboarding`]
        })
    })
}

function D() {
    let e = n();
    return i({
        mutationFn: e => h(`/save-payroll-cache`, e),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`onboarding`, `state`]
        })
    })
}

function O(e, t = 1e4) {
    return r({
        queryKey: [`onboarding`, `onboard-status`, e],
        queryFn: () => h(`/onboarding-status`, {
            onboarding_task_id: e
        }),
        enabled: !!e,
        refetchInterval: e => {
            let n = e.state.data;
            return n ? .processed ? !n.row_statuses ? .length && e.state.dataUpdateCount < 80 ? t : !1 : t
        }
    })
}

function k() {
    let e = n();
    return i({
        mutationFn: e => f(`/employees`, e),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`onboarding`]
        })
    })
}

function A() {
    return (0, o.useCallback)(async () => {
        let e = await fetch(`/kapi/v1/onboarding/employees/template/`, {
            credentials: `include`
        });
        if (!e.ok) throw Error(`Template download failed`);
        let t = await e.blob(),
            n = URL.createObjectURL(t),
            r = document.createElement(`a`);
        r.href = n, r.download = `employee-onboarding-template.xlsx`, document.body.appendChild(r), r.click(), r.remove(), URL.revokeObjectURL(n)
    }, [])
}

function j() {
    let e = n();
    return i({
        mutationFn: () => f(`/skip`),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`onboarding`, `state`]
        })
    })
}

function M() {
    return r({
        queryKey: [`onboarding`, `attendance`],
        queryFn: () => d(`/attendance-rules`)
    })
}

function N() {
    let e = n();
    return i({
        mutationFn: e => p(`/attendance-rules`, e),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`onboarding`, `attendance`]
        })
    })
}

function P() {
    return r({
        queryKey: [`onboarding`, `leave`],
        queryFn: () => d(`/leave-rules`)
    })
}

function F() {
    let e = n();
    return i({
        mutationFn: e => p(`/leave-rules`, e),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`onboarding`, `leave`]
        })
    })
}

function I() {
    return i({
        mutationFn: e => {
            if (e.file) {
                let t = new FormData;
                return t.append(`file`, e.file, e.file.name), m(`/payroll-setup/ai-wizard`, t)
            }
            return f(`/payroll-setup/ai-wizard`, {
                payroll_intent_id: e.payrollIntentId
            })
        }
    })
}
var L = `payroll-ai-wizard-cache`,
    R = e => [L, e ? ? ``];

function z(e, t) {
    return r({
        queryKey: R(e),
        queryFn: () => f(`/payroll-setup/ai-wizard`, {
            payroll_intent_id: e
        }),
        enabled: t && !!e,
        staleTime: 1 / 0,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
        gcTime: 30 * 6e4,
        retry: !1
    })
}

function B() {
    let e = n();
    return i({
        mutationFn: () => f(`/payroll-setup/discard-cache`, {}),
        onSettled: () => {
            e.removeQueries({
                queryKey: [L]
            }), e.invalidateQueries({
                queryKey: [`onboarding`]
            })
        }
    })
}

function V() {
    let e = n();
    return i({
        mutationFn: e => f(`/payroll-setup/create-structures`, e),
        onSuccess: () => {
            e.removeQueries({
                queryKey: [L]
            }), e.invalidateQueries({
                queryKey: [`onboarding`]
            })
        }
    })
}
var H = [`onboarding`, `payroll-job`];

function U() {
    let e = n();
    return i({
        mutationFn: e => f(`/payroll-setup/create-structures`, { ...e.payload,
            async: !0,
            ...e.runId ? {
                run_id: e.runId
            } : {}
        }),
        onSuccess: t => {
            e.removeQueries({
                queryKey: [L]
            }), e.setQueryData([...H], {
                job: t
            }), e.invalidateQueries({
                queryKey: [...H]
            })
        }
    })
}

function W(e = !0) {
    let t = n();
    return r({
        queryKey: [...H],
        queryFn: async () => {
            let e = await d(`/payroll-setup/job`);
            return t.getQueryData([...H]) ? .job ? .status === `running` && e.job && e.job.status !== `running` && t.invalidateQueries({
                queryKey: [`onboarding`],
                predicate: e => e.queryKey[1] !== `payroll-job`
            }), e
        },
        enabled: e,
        refetchInterval: e => e.state.data ? .job ? .status === `running` ? 2e3 : !1,
        refetchOnWindowFocus: !0
    })
}

function G() {
    let e = n();
    return i({
        mutationFn: e => f(`/payroll-setup/job`, {
            job_id: e
        }),
        onSuccess: t => {
            e.setQueryData([...H], {
                job: t.job
            }), e.invalidateQueries({
                queryKey: [...H]
            })
        }
    })
}

function K() {
    return r({
        queryKey: [`onboarding`, `summary`],
        queryFn: () => d(`/summary`)
    })
}

function q() {
    let e = n();
    return i({
        mutationFn: () => f(`/rollout`),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`onboarding`]
        })
    })
}
export {
    h as A, F as C, w as D, U as E, _ as O, N as S, j as T, z as _, b as a, G as b, V as c, A as d, v as f, I as g, O as h, E as i, d as k, S as l, P as m, k as n, x as o, y as p, M as r, C as s, K as t, B as u, W as v, D as w, q as x, T as y
};