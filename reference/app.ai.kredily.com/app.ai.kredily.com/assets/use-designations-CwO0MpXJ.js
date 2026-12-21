import {
    t as e
} from "./useQuery-DNYBQ5CA.js";
import {
    dn as t,
    yn as n
} from "./index-BxvwRR6o.js";

function r() {
    return e({
        queryKey: [`company-profile`, `designations`],
        queryFn: () => n(`/designations/`, t),
        staleTime: 300 * 1e3
    })
}
export {
    r as t
};