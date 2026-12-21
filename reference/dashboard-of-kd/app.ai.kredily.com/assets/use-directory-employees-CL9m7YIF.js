import {
    T as e,
    t
} from "./useQuery-DNYBQ5CA.js";
import {
    n
} from "./client-CDgxSnfv.js";
import {
    G as r
} from "./index-BxvwRR6o.js";
var i = {
        id: `employee_number`,
        name: `first_name`,
        dept: `department__dept_name`,
        role: `current_designation__designation_name`,
        mgr: `manager_name`,
        loc: `work_location__title`,
        grade: `grade__name`,
        email: `official_email`,
        phone: `phone_number`,
        doj: `date_of_join`,
        tenure: `date_of_join`,
        life: `employee_status`
    },
    a = {
        dept: `department`,
        role: `designation`,
        loc: `location`,
        grade: `grade`
    };

function o(e, t = {}) {
    let n = { ...t.baseFilters ? ? {}
    };
    for (let [t, r] of Object.entries(e.filters)) Array.isArray(r) && r.length && (n[a[t] ? ? t] = r);
    let r;
    if (e.sort) {
        let t = i[e.sort.key] ? ? e.sort.key,
            n = e.sort.key === `tenure` ? e.sort.dir === `asc` ? `desc` : `asc` : e.sort.dir;
        r = {
            [t]: n
        }
    }
    return {
        page: e.page + 1,
        page_size: e.pageSize,
        search: t.search || void 0,
        filters: n,
        sort_by: r,
        show_inactive: t.show_inactive
    }
}

function s(e, t = {}) {
    let n = {};
    for (let t of e.conditions) {
        let e = a[t.field] ? ? t.field;
        Array.isArray(t.value) && t.value.length && (n[e] = t.value)
    }
    let r, o = e.sort[0];
    if (o) {
        let e = i[o.key] ? ? o.key,
            t = o.key === `tenure` ? o.dir === `asc` ? `desc` : `asc` : o.dir;
        r = {
            [e]: t
        }
    }
    return {
        page: e.page + 1,
        page_size: e.pageSize,
        search: e.search || void 0,
        filters: n,
        sort_by: r,
        show_inactive: t.show_inactive
    }
}

function c(i) {
    return t({
        queryKey: [`directory`, `employees`, i],
        queryFn: async () => {
            let e = await n(`/kapi/v1/company/directory/employees/`, {
                method: `POST`,
                body: JSON.stringify(i)
            });
            return r.parse(e.data)
        },
        placeholderData: e,
        staleTime: 3e4
    })
}
export {
    o as n, c as r, s as t
};