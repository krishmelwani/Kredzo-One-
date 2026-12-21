import {
    t as e
} from "./useQuery-DNYBQ5CA.js";
import {
    n as t
} from "./client-CDgxSnfv.js";
import {
    d as n,
    f as r,
    h as i,
    o as a
} from "./schemas-0EXweDvc.js";
var o = r({
    filters: r({
        departments: a(r({
            id: n(),
            dept_name: i()
        })).default([]),
        sub_departments: a(r({
            id: n(),
            sub_dept_name: i()
        })).default([]),
        designations: a(r({
            id: n(),
            designation_name: i()
        })).default([]),
        grades: a(r({
            id: n(),
            name: i()
        })).default([]),
        locations: a(r({
            id: n(),
            title: i()
        })).default([]),
        managers: a(r({
            id: n(),
            name: i(),
            employee_number: i().nullish(),
            email: i().nullish()
        })).default([]),
        employee_statuses: a(r({
            value: i(),
            label: i()
        })).default([]),
        employee_types: a(r({
            value: i(),
            label: i()
        })).default([]),
        probation_periods: a(r({
            value: i(),
            label: i()
        })).default([])
    })
});

function s() {
    return e({
        queryKey: [`directory`, `bulk-edit-options`],
        queryFn: async () => {
            let e = await t(`/kapi/v1/company/directory/bootstrap/`),
                {
                    filters: n
                } = o.parse(e.data),
                r = n.managers.map(e => ({
                    value: String(e.id),
                    label: e.name,
                    number: e.employee_number ? ? void 0,
                    email: e.email ? ? void 0
                }));
            return {
                department: n.departments.map(e => ({
                    value: String(e.id),
                    label: e.dept_name
                })),
                sub_department: n.sub_departments.map(e => ({
                    value: String(e.id),
                    label: e.sub_dept_name
                })),
                designation: n.designations.map(e => ({
                    value: String(e.id),
                    label: e.designation_name
                })),
                grade: n.grades.map(e => ({
                    value: String(e.id),
                    label: e.name
                })),
                location: n.locations.map(e => ({
                    value: String(e.id),
                    label: e.title
                })),
                manager: r,
                secondary_manager: r,
                employee_status: n.employee_statuses,
                employee_type: n.employee_types,
                probation: n.probation_periods
            }
        },
        staleTime: 30 * 6e4
    })
}
export {
    s as t
};