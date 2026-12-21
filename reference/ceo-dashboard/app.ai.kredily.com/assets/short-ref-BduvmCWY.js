import {
    t as e
} from "./jsx-runtime-BqYSgJeI.js";
import {
    n as t,
    s as n
} from "./client-CDgxSnfv.js";
import {
    t as r
} from "./createLucideIcon-BEDrRoWd.js";
import "./bgv-tokens-Btd3u5kZ.js";
var i = r(`download`, [
        [`path`, {
            d: `M12 15V3`,
            key: `m9g1x1`
        }],
        [`path`, {
            d: `M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,
            key: `ih7n3h`
        }],
        [`path`, {
            d: `m7 10 5 5 5-5`,
            key: `brsn70`
        }]
    ]),
    a = r(`flag`, [
        [`path`, {
            d: `M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528`,
            key: `1jaruq`
        }]
    ]),
    o = r(`lock`, [
        [`rect`, {
            width: `18`,
            height: `11`,
            x: `3`,
            y: `11`,
            rx: `2`,
            ry: `2`,
            key: `1w4ew1`
        }],
        [`path`, {
            d: `M7 11V7a5 5 0 0 1 10 0v4`,
            key: `fwvmzm`
        }]
    ]),
    s = `/kapi/v1/bgv`;

function c(e) {
    let [t, n] = e.split(`?`);
    return `${s}${t.endsWith(`/`)||t.endsWith(`.pdf`)?t:`${t}/`}${n?`?${n}`:``}`
}

function l(e) {
    return e && typeof e == `object` && `status` in e && `data` in e ? e.data : e
}
async function u(e, n = {}) {
    return l(await t(c(e), n))
}
async function d(e, t = {}) {
    let r = `${s}${e.endsWith(`/`)?e:`${e}/`}`,
        i = new Headers({
            Accept: `application/json`,
            ...typeof t.body == `string` ? {
                "Content-Type": `application/json`
            } : {}
        }),
        a = await fetch(r, { ...t,
            headers: i,
            credentials: `omit`
        });
    if (!a.ok) {
        let e = await a.json().catch(() => ({}));
        throw new n(a.status, e.error ? .code ? ? `UNKNOWN`, e.error ? .message || e.message || `Request failed (${a.status})`, e.error ? .details)
    }
    return l(await a.json())
}

function f() {
    let e = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]*)/);
    return e ? decodeURIComponent(e[1]) : ``
}
async function p(e, t = {}) {
    let r = t.body instanceof FormData,
        i = new Headers({
            Accept: `application/json`,
            ...r || t.body === void 0 ? {} : {
                "Content-Type": `application/json`
            },
            "X-CSRFToken": f()
        }),
        a = await fetch(`${c(e)}`, { ...t,
            headers: i,
            credentials: `include`
        }).catch(() => {
            throw new n(0, `NETWORK_ERROR`, `Network request failed. Check your connection.`)
        });
    if (!a.ok) {
        let e = await a.json().catch(() => ({}));
        throw new n(a.status, e.error ? .code ? ? `UNKNOWN`, e.error ? .message || e.message || e.detail || `Request failed (${a.status})`, e.error ? .details)
    }
    return l(await a.json())
}
async function m(e, t) {
    let n = await fetch(`${c(e)}`, {
        credentials: `include`
    });
    if (!n.ok) {
        let e = await n.json().catch(() => ({}));
        throw Error(e.error ? .message || e.message || `Download failed (${n.status})`)
    }
    let r = await n.blob(),
        i = URL.createObjectURL(r),
        a = document.createElement(`a`);
    a.href = i, a.download = t, document.body.appendChild(a), a.click(), a.remove(), URL.revokeObjectURL(i)
}
var h = {
    name_mismatch: `Name differs from the provider's records`,
    multiple_records: `More than one record found`,
    fir_records: `FIR records may match`,
    no_epf_record: `No EPF record found`,
    dl_expired: `Driving licence has expired`,
    name_not_confirmed: `Holder's name not confirmed`,
    court_records: `Court records may match`,
    minor_discrepancy: `Minor discrepancy`,
    discrepancy: `Discrepancy`,
    unable_to_verify: `Could not be verified`,
    not_available: `Not enough information to verify`,
    pan_aadhaar_not_linked: `PAN is not linked to an Aadhaar`,
    pan_aadhaar_link_unconfirmed: `PAN–Aadhaar link could not be read`,
    aadhaar_pan_mismatch: `The Aadhaar linked to the PAN is not the candidate's`,
    aadhaar_mobile_not_linked: `Mobile number is not the one linked to the Aadhaar`,
    pep_match: `Possible PEP match`,
    sanctions_hit: `Possible sanctions match`,
    uan_mismatch: `The UAN found for the mobile differs from the one declared`
};

function g(e) {
    if (Object.hasOwn(h, e)) return h[e];
    if (!/^[a-z0-9_]+$/.test(e)) return e;
    let t = e.replace(/_/g, ` `).trim();
    return t.charAt(0).toUpperCase() + t.slice(1)
}

function _(e) {
    return Array.isArray(e) ? e.filter(e => typeof e == `string` && e !== ``) : typeof e == `string` && e.trim() ? [e.trim()] : []
}
var v = e(),
    y = {
        identity: (0, v.jsxs)(v.Fragment, {
            children: [(0, v.jsx)(`rect`, {
                x: `2.5`,
                y: `5`,
                width: `19`,
                height: `14`,
                rx: `2`
            }), (0, v.jsx)(`circle`, {
                cx: `8`,
                cy: `11`,
                r: `2`
            }), (0, v.jsx)(`path`, {
                d: `M14 9.5h5M14 13h5M5.5 15.5h5`
            })]
        }),
        address: (0, v.jsxs)(v.Fragment, {
            children: [(0, v.jsx)(`path`, {
                d: `M12 21.5s6.5-5.8 6.5-11A6.5 6.5 0 0 0 5.5 10.5C5.5 15.7 12 21.5 12 21.5z`
            }), (0, v.jsx)(`circle`, {
                cx: `12`,
                cy: `10.2`,
                r: `2.3`
            })]
        }),
        education: (0, v.jsxs)(v.Fragment, {
            children: [(0, v.jsx)(`path`, {
                d: `M2.5 9 12 4.5 21.5 9 12 13.5z`
            }), (0, v.jsx)(`path`, {
                d: `M6.5 11v4.5c0 1.3 11 1.3 11 0V11`
            })]
        }),
        employment: (0, v.jsxs)(v.Fragment, {
            children: [(0, v.jsx)(`rect`, {
                x: `3`,
                y: `7.5`,
                width: `18`,
                height: `12.5`,
                rx: `2`
            }), (0, v.jsx)(`path`, {
                d: `M8.5 7.5V5.8A1.8 1.8 0 0 1 10.3 4h3.4a1.8 1.8 0 0 1 1.8 1.8v1.7`
            })]
        }),
        reference: (0, v.jsx)(v.Fragment, {
            children: (0, v.jsx)(`path`, {
                d: `M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2`
            })
        }),
        credit: (0, v.jsxs)(v.Fragment, {
            children: [(0, v.jsx)(`rect`, {
                x: `2.5`,
                y: `5.5`,
                width: `19`,
                height: `13`,
                rx: `2`
            }), (0, v.jsx)(`path`, {
                d: `M2.5 10h19M6 14.5h4`
            })]
        }),
        criminal: (0, v.jsx)(v.Fragment, {
            children: (0, v.jsx)(`path`, {
                d: `M12 3v18M7 21h10M5 7h14M5 7l-2.5 6a3 3 0 0 0 5 0zM19 7l-2.5 6a3 3 0 0 0 5 0z`
            })
        }),
        aml: (0, v.jsxs)(v.Fragment, {
            children: [(0, v.jsx)(`circle`, {
                cx: `12`,
                cy: `12`,
                r: `9`
            }), (0, v.jsx)(`path`, {
                d: `M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9M12 3c-2.5 2.6-3.8 5.6-3.8 9s1.3 6.4 3.8 9`
            })]
        })
    },
    b = e => e in y;

function x({
    kind: e,
    size: t = 16
}) {
    return (0, v.jsx)(`svg`, {
        width: t,
        height: t,
        viewBox: `0 0 24 24`,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: 1.7,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
        "aria-hidden": `true`,
        children: b(e) ? y[e] : (0, v.jsx)(`path`, {
            d: `M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z`
        })
    })
}

function S(e, t) {
    let n = t === `employment` ? e ? .employment ? .last_n : t === `education` ? e ? .education ? .highest_n : void 0;
    return typeof n == `number` && n >= 1 ? Math.min(5, n) : null
}

function C(e) {
    let t = e ? .address;
    return t === `current` || t === `permanent` ? t : `both`
}

function w(e, t) {
    let n = S(e, t);
    return n == null ? null : t === `employment` ? `Your last ${n===1?`employer`:`${n} employers`} — most recent employer first.` : `Your highest ${n===1?`qualification`:`${n} qualifications`} — highest qualification first.`
}
var T = [`credit`, `education`],
    E = e => T.includes(e);

function D(e) {
    return e.filter(e => !E(e.type))
}

function O(e) {
    if (!e) return null;
    let t = new Date(e);
    return Number.isNaN(t.getTime()) ? null : t.toLocaleDateString(`en-IN`, {
        day: `numeric`,
        month: `short`,
        year: `numeric`
    })
}
var k = e => `BGV-${e.slice(0,8).toUpperCase()}`;
export {
    i as _, S as a, x as c, u as d, p as f, a as g, o as h, E as i, g as l, d as m, O as n, w as o, m as p, C as r, D as s, k as t, _ as u
};