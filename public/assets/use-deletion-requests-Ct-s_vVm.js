import {
    p as e,
    t
} from "./useQuery-DNYBQ5CA.js";
import {
    t as n
} from "./useMutation-BkznPyBG.js";
import {
    n as r
} from "./client-CDgxSnfv.js";
var i = `/kapi/v1/company/directory/deletion-requests/`,
    a = [`directory`, `deletion-requests`];

function o(e) {
    return t({
        queryKey: a,
        enabled: e,
        queryFn: async () => (await r(i)).data,
        refetchInterval: e => e.state.data ?.results.some(e => e.status === `queued` || e.status === `running`) ? 5e3 : !1
    })
}

function s() {
    return n({
        mutationFn: async e => (await r(`${i}preview/`, {
            method: `POST`,
            body: JSON.stringify(e)
        })).data
    })
}

function c() {
    let t = e();
    return n({
        mutationFn: async e => (await r(i, {
            method: `POST`,
            body: JSON.stringify(e)
        })).data,
        onSuccess: () => {
            t.invalidateQueries({
                queryKey: a
            }), t.invalidateQueries({
                queryKey: [`directory`, `employees`]
            })
        }
    })
}

function l() {
    let t = e();
    return n({
        mutationFn: async e => (await r(`${i}cancel/`, {
            method: `POST`,
            body: JSON.stringify(e)
        })).data,
        onSuccess: () => t.invalidateQueries({
            queryKey: a
        })
    })
}

function u() {
    let t = e();
    return n({
        mutationFn: async e => (await r(`${i}restore/`, {
            method: `POST`,
            body: JSON.stringify(e)
        })).data,
        onSuccess: () => {
            t.invalidateQueries({
                queryKey: a
            }), t.invalidateQueries({
                queryKey: [`directory`, `employees`]
            })
        }
    })
}

function d() {
    let t = e();
    return n({
        mutationFn: async e => (await r(`${i}decide/`, {
            method: `POST`,
            body: JSON.stringify(e)
        })).data,
        onSuccess: () => {
            t.invalidateQueries({
                queryKey: a
            }), t.invalidateQueries({
                queryKey: [`directory`, `employees`]
            })
        }
    })
}
var f = {
        pending_ceo: `Waiting for CEO`,
        pending_kredily: `Waiting for KredFlow`,
        kredily_review: `KredFlow is reviewing (payroll data)`,
        suspended: `Suspended`,
        restored: `Restored`,
        cancelled: `Cancelled`,
        purged: `Deleted`,
        rejected: `Rejected`,
        review: `KredFlow is reviewing`,
        queued: `Queued`,
        running: `Deleting…`,
        failed: `Failed`,
        done: `Deleted`
    },
    p = {
        pending_ceo: `warning`,
        pending_kredily: `warning`,
        kredily_review: `warning`,
        suspended: `info`,
        restored: `success`,
        cancelled: `inactive`,
        purged: `success`,
        rejected: `inactive`,
        review: `warning`,
        queued: `info`,
        running: `info`,
        failed: `danger`,
        done: `success`
    };
export {
    s as a, u as c, d as i, f as n, o, l as r, c as s, p as t
};