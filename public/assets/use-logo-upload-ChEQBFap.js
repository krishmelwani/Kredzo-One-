import {
    p as e
} from "./useQuery-DNYBQ5CA.js";
import {
    t
} from "./useMutation-BkznPyBG.js";
import {
    bn as n
} from "./index-BxvwRR6o.js";

function r() {
    let r = e();
    return t({
        mutationFn: e => {
            let t = new FormData;
            return t.append(`image_file`, e.blob, `logo.png`), t.append(`image_type`, e.imageType), n(`POST`, `/upload-logo/`, t)
        },
        onSuccess: () => {
            r.invalidateQueries({
                queryKey: [`company-profile`, `overview`]
            })
        }
    })
}
export {
    r as t
};