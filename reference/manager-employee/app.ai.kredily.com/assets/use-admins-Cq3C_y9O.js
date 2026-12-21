import {
    T as e,
    p as t,
    t as n
} from "./useQuery-DNYBQ5CA.js";
import {
    t as r
} from "./useMutation-BkznPyBG.js";
import {
    n as i
} from "./client-CDgxSnfv.js";
import {
    t as a
} from "./useDebounce-DbuPVcLN.js";
import {
    G as o,
    mn as s,
    sn as c,
    xn as l,
    yn as u
} from "./index-BxvwRR6o.js";

function d() {
    return n({
        queryKey: [`company-profile`, `overview`],
        queryFn: () => u(`/overview/`, s),
        staleTime: 300 * 1e3
    })
}

function f(t, r = ``) {
    let a = r.trim();
    return n({
        queryKey: [`company-profile`, `head-employees`, a],
        enabled: t,
        queryFn: async () => {
            let e = await i(`/kapi/v1/company/directory/employees/`, {
                method: `POST`,
                body: JSON.stringify({
                    page: 1,
                    page_size: 200,
                    ...a ? {
                        search: a
                    } : {}
                })
            });
            return o.parse(e.data).employees.map(e => ({
                uu: e.uu,
                name: [e.first_name, e.middle_name, e.last_name].filter(Boolean).join(` `).trim() || e.employee_number || `—`,
                sub: [e.employee_number, e.current_designation__designation_name].filter(Boolean).join(` · `)
            }))
        },
        placeholderData: e,
        staleTime: 300 * 1e3
    })
}

function p(e, t) {
    let n = a(t, 300),
        r = t.trim() ? n.trim() : ``,
        i = f(e, r),
        o = i.data ? ? [];
    return {
        employees: o,
        searching: i.isFetching && (i.isPlaceholderData || i.data === void 0) || t.trim() !== r,
        capped: o.length >= 200
    }
}

function m() {
    return n({
        queryKey: [`company-profile`, `admins`],
        queryFn: () => u(`/admins/`, c),
        staleTime: 300 * 1e3
    })
}

function h() {
    let e = t(),
        n = () => e.invalidateQueries({
            queryKey: [`company-profile`, `admins`]
        });
    return {
        assign: r({
            mutationFn: e => l(`POST`, `/admins/`, e),
            onSuccess: n
        }),
        remove: r({
            mutationFn: e => l(`DELETE`, `/admins/`, {
                uuid: e
            }),
            onSuccess: n
        })
    }
}
export {
    d as i, m as n, p as r, h as t
};