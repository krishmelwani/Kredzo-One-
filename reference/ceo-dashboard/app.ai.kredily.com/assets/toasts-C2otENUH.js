import {
    i as e
} from "./chunk-aKtaBQYM.js";
import {
    t
} from "./react-DxZHKUKd.js";
import {
    t as n
} from "./jsx-runtime-BqYSgJeI.js";
import {
    t as r
} from "./react-dom-rMUovVdx.js";
import {
    p as i,
    t as a
} from "./useQuery-DNYBQ5CA.js";
import {
    t as o
} from "./useMutation-BkznPyBG.js";
import {
    f as s,
    h as c
} from "./useAuth-DkEkuI-s.js";
import {
    n as l
} from "./OrgLocaleProvider-DNA7X0rP.js";
import {
    _ as u,
    d,
    f,
    g as p,
    h as m,
    m as h,
    o as g,
    r as _,
    s as v
} from "./schemas-0EXweDvc.js";
import {
    t as ee
} from "./purify.es-D-kBbLew.js";
var y = f({
        template_uu: m(),
        letter_type_id: d().nullable(),
        name: m(),
        body: m(),
        is_default: v(),
        auto_release: v(),
        signatory_uu: m().nullable()
    }),
    te = f({
        types: g(f({
            id: d(),
            name: m(),
            access: d(),
            templates: g(y)
        }))
    }),
    ne = f({
        letter_type_id: d(),
        template_uu: m()
    }),
    re = f({
        template_uu: m()
    }),
    ie = f({
        tags: g(f({
            name: m(),
            label: m(),
            description: m(),
            data_type: m(),
            system_generated: v(),
            category: _([`employee`, `salary`, `dates`, `address`, `company`, `manual`]),
            sample_value: m().nullable(),
            blank_when_empty: v().optional()
        }))
    }),
    ae = f({
        employees: g(f({
            id: d(),
            uu: m(),
            employee_number: m(),
            first_name: m(),
            last_name: m(),
            employee_status: m()
        })),
        count: d().optional(),
        offset: d().default(0),
        has_more: v().default(!1),
        truncated: v().default(!1)
    }),
    oe = f({
        employee_id: d(),
        resolved_fields: h(m(), m()),
        body_html: m().nullable(),
        salary_html: m().nullable(),
        salary_error: m().nullable().optional(),
        error: m().nullable()
    }),
    se = f({
        name: m(),
        label: m(),
        data_type: m()
    }),
    ce = f({
        previews: g(oe),
        manual_fields: g(se),
        signatory_image_url: m().nullable(),
        signatory_name: m().nullable().optional(),
        signatory_designation: m().nullable().optional()
    }),
    le = f({
        accepted: g(f({
            employee_id: d(),
            employee_name: m(),
            request_uu: m().nullable()
        })),
        rejected: g(f({
            employee_id: p([d(), m()]),
            error_code: m(),
            message: m()
        })),
        queued: d(),
        batch_key: m().nullable(),
        already_queued: v().nullish()
    }),
    ue = f({
        total: d(),
        done: d(),
        letters: g(f({
            employee_id: d(),
            letter_uu: m().nullable(),
            status: _([`queued`, `done`])
        }))
    }),
    b = f({
        results: g(f({
            request_uu: m().nullable(),
            letter_uu: m().nullable(),
            employee_id: m(),
            employee_name: m(),
            employee_logo: m().nullable(),
            department: m().nullable(),
            letter_type: m(),
            reason: m().nullable(),
            requested_on: m().nullable(),
            age_days: d(),
            released: v(),
            release_date: m().nullable(),
            doc_url: m().nullable(),
            requested_by: m().nullable(),
            source: _([`request`, `generated`])
        })),
        count: d(),
        page: d(),
        page_size: d()
    }),
    de = f({
        request_uu: m(),
        letter_type_id: d().nullable(),
        letter_type: m(),
        employee_id: d().nullable(),
        employee_name: m(),
        reason: m().nullable(),
        status: _([`pending`, `complete`]),
        requested_on: m().nullable(),
        release_date: m().nullable()
    }),
    fe = f({
        events: g(f({
            status: m(),
            at: m().nullable(),
            actor: m().nullable()
        }))
    }),
    pe = f({
        request_uu: m()
    }),
    me = f({
        letter_uu: m(),
        body_html: m(),
        doc_url: m().nullable(),
        released: v(),
        employee_name: m(),
        letter_type: m()
    }),
    he = f({
        letter_uu: m(),
        released: v(),
        release_date: m().nullable(),
        scheduled: v()
    }),
    ge = f({
        kpis: f({
            pending_count: d(),
            oldest_pending_days: d().nullable(),
            released_this_quarter: d(),
            template_count: d(),
            self_serve_type_count: d()
        }),
        oldest_pending: g(f({
            request_uu: m(),
            employee_name: m(),
            employee_number: m(),
            department: m().nullable(),
            letter_type: m(),
            requested_on: m().nullable(),
            age_days: d(),
            reason: m().nullable()
        })),
        recent_letters: g(f({
            letter_uu: m(),
            employee_name: m(),
            letter_type: m(),
            released: v(),
            release_date: m().nullable(),
            doc_url: m().nullable()
        })),
        top_types: g(f({
            letter_type: m(),
            count: d()
        }))
    }),
    _e = f({
        kpis: f({
            released_fy: d(),
            avg_tat_days: d().nullable(),
            pending_count: d(),
            oldest_pending_days: d().nullable(),
            top_type: m().nullable()
        }),
        by_type: g(f({
            letter_type: m(),
            count: d()
        })),
        monthly: g(f({
            month: m(),
            generated: d(),
            released: d()
        })),
        tat_by_type: g(f({
            letter_type: m(),
            avg_tat_days: d().nullable()
        }))
    }),
    ve = f({
        signatories: g(f({
            signatory_uu: m(),
            employee_number: m(),
            name: m(),
            sign_url: m().nullable()
        }))
    }),
    ye = f({
        letterhead_uu: m().nullable(),
        header_url: m().nullable(),
        footer_url: m().nullable(),
        header_length: d().nullable(),
        footer_length: d().nullable(),
        header_name: m().nullable(),
        footer_name: m().nullable(),
        letterhead_url: m().nullable().optional(),
        letterhead_name: m().nullable().optional(),
        letterhead_mode: _([`letterhead`, `header_footer`]).nullable().optional(),
        powered_by_footer: v().optional()
    }),
    be = f({
        rows: g(f({
            template_uu: m(),
            template_name: m(),
            letter_type_id: d().nullable(),
            letter_type: m(),
            signatory_uu: m().nullable(),
            auto_release: v(),
            is_default: v()
        }))
    }),
    xe = f({
        types: g(f({
            letter_type_id: d(),
            name: m()
        }))
    }),
    Se = f({
        results: g(f({
            request_uu: m(),
            letter_uu: m().nullish().transform(e => e ? ? null),
            letter_type: m(),
            reason: m().nullable(),
            requested_on: m().nullable(),
            release_date: m().nullable(),
            doc_url: m().nullable(),
            status: _([`pending`, `released`]),
            steps: f({
                requested: m().nullable(),
                generated: m().nullable(),
                released: m().nullable()
            })
        }))
    }),
    Ce = f({
        doc_url: m(),
        letter_type: m(),
        password_hint: m()
    }),
    we = f({
        response: m().nullish().transform(e => e ? ? ``),
        is_preview_generate_allowed: v().nullish().transform(e => e ? ? !1),
        updated_template: m().nullish().transform(e => e ? ? ``),
        salary_details: u().nullish(),
        salary_details_html: m().nullish().transform(e => e ? ? null),
        employee_id: p([d(), m()]).nullish(),
        letter_type: m().nullish().transform(e => e ? ? null)
    }),
    Te = f({
        action_id: m(),
        tool: m(),
        args: h(m(), u()),
        gate: v(),
        affected: f({
            count: d(),
            preview_rows: g(h(m(), u()))
        }),
        requires_typed_count: v()
    }),
    Ee = f({
        session_id: m(),
        response: m().nullish().transform(e => e ? ? ``),
        draft: f({
            updated_template: m(),
            salary_details_html: m().nullable(),
            employee_id: p([d(), m()]).nullable(),
            letter_type: m().nullable(),
            is_preview_generate_allowed: v()
        }).nullable(),
        action: Te.nullable(),
        result: u().nullish(),
        ui: f({
            chips: g(m()),
            deep_link: m().nullable(),
            rows: g(h(m(), u())).nullish()
        }).nullish()
    }),
    De = f({
        result: u(),
        letter_history_ids: g(m()),
        ledger_id: m().nullable()
    }),
    x = `/kapi/v1/letters`;

function S() {
    let e = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/);
    return e ? decodeURIComponent(e[1]) : ``
}
var C = class extends Error {
    status;
    body;
    code;
    constructor(e, t, n, r = ``) {
        super(e), this.name = `LettersApiError`, this.status = t, this.body = n, this.code = r
    }
};

function w(e, t, n) {
    let r = e ? .error ? ? {};
    return new C(r.message || t, n, e, r.code || ``)
}

function T(e, t, n, r) {
    let i = e.safeParse(t);
    if (i.success) return i.data;
    throw console.error(`[letters] unexpected response shape from ${n}`, i.error.issues), new C(`The server sent an unexpected reply. Please try again.`, r, t, `BAD_RESPONSE`)
}
async function E(e, t) {
    let n = await fetch(`${x}${e}`, {
            credentials: `include`,
            headers: {
                Accept: `application/json`
            }
        }),
        r = await n.json().catch(() => ({}));
    if (!n.ok) throw w(r, `GET ${e} → ${n.status}`, n.status);
    return T(t, r.data, `GET ${e}`, n.status)
}
async function D(e, t, n, r) {
    let i = await fetch(`${x}${t}`, {
            method: e,
            credentials: `include`,
            headers: {
                "Content-Type": `application/json`,
                "X-CSRFToken": S(),
                Accept: `application/json`
            },
            body: n == null ? void 0 : JSON.stringify(n)
        }),
        a = await i.json().catch(() => ({}));
    if (!i.ok) throw w(a, `${e} ${t} → ${i.status}`, i.status);
    return r ? T(r, a.data, `${e} ${t}`, i.status) : a.data
}
async function O(e, t, n, r) {
    let i = await fetch(`${x}${t}`, {
            method: e,
            credentials: `include`,
            headers: {
                "X-CSRFToken": S(),
                Accept: `application/json`
            },
            body: n
        }),
        a = await i.json().catch(() => ({}));
    if (!i.ok) throw w(a, `${e} ${t} → ${i.status}`, i.status);
    return r ? T(r, a.data, `${e} ${t}`, i.status) : a.data ? ? a
}
var k = 6e4;

function A(e) {
    let t = new URLSearchParams;
    e.status && t.set(`status`, e.status), e.q && t.set(`q`, e.q), e.sort && t.set(`sort`, e.sort);
    for (let n of e.letterTypes ? ? []) t.append(`letter_type`, n);
    for (let n of e.requestedBy ? ? []) t.append(`requested_by`, n);
    e.page && t.set(`page`, String(e.page)), e.pageSize && t.set(`page_size`, String(e.pageSize));
    let n = t.toString();
    return n ? `?${n}` : ``
}

function Oe() {
    return a({
        queryKey: [`letters`, `hub`],
        queryFn: () => E(`/hub/summary/`, ge),
        staleTime: k
    })
}

function ke() {
    return a({
        queryKey: [`letters`, `types`],
        queryFn: () => E(`/types/`, te),
        staleTime: k
    })
}

function Ae(e, t) {
    let n = new URLSearchParams;
    e != null && n.set(`employee_id`, String(e)), t && n.set(`template_uu`, t);
    let r = n.toString();
    return a({
        queryKey: [`letters`, `tags`, e ? ? null, t ? ? null],
        queryFn: () => E(`/tags/${r?`?${r}`:``}`, ie),
        staleTime: k
    })
}

function je(e) {
    return a({
        queryKey: [`letters`, `requests`, e],
        queryFn: () => E(`/requests/${A(e)}`, b),
        staleTime: 15e3
    })
}
var Me = 5e3;
async function Ne(e) {
    let t = [],
        n = 0;
    for (let r = 1; t.length < Me; r += 1) {
        let i = await E(`/requests/${A({...e,page:r,pageSize:100})}`, b);
        if (n = i.count, t.push(...i.results), !i.results.length || t.length >= i.count) break
    }
    return {
        rows: t,
        count: n
    }
}

function Pe(e) {
    return a({
        queryKey: [`letters`, `request`, e],
        queryFn: () => E(`/requests/${e}/`, de),
        enabled: !!e
    })
}

function Fe(e) {
    return a({
        queryKey: [`letters`, `timeline`, e],
        queryFn: () => E(`/requests/${e}/timeline/`, fe),
        enabled: !!e
    })
}

function Ie(e) {
    return a({
        queryKey: [`letters`, `preview`, e],
        queryFn: () => E(`/letters/${e}/preview/`, me),
        enabled: !!e
    })
}

function Le() {
    return a({
        queryKey: [`letters`, `signatories`],
        queryFn: () => E(`/settings/signatories/`, ve),
        staleTime: k
    })
}

function Re() {
    return a({
        queryKey: [`letters`, `letterhead`],
        queryFn: () => E(`/settings/letterhead/`, ye),
        staleTime: k
    })
}

function ze() {
    return a({
        queryKey: [`letters`, `setup`],
        queryFn: () => E(`/settings/letter-setup/`, be),
        staleTime: k
    })
}

function Be(e) {
    return a({
        queryKey: [`letters`, `insights`, e ? ? null],
        queryFn: () => E(`/insights/${e?`?fy=${e}`:``}`, _e),
        staleTime: k
    })
}

function Ve() {
    return a({
        queryKey: [`letters`, `wallet-types`],
        queryFn: () => E(`/me/types/`, xe),
        staleTime: k
    })
}

function He() {
    return a({
        queryKey: [`letters`, `my-requests`],
        queryFn: () => E(`/me/requests/`, Se),
        staleTime: 15e3
    })
}

function Ue(e) {
    return a({
        queryKey: [`letters`, `team-requests`, e],
        queryFn: () => E(`/team/requests/${A(e)}`, b),
        staleTime: 15e3
    })
}

function We(e, t) {
    return a({
        queryKey: [`letters`, `generate-status`, e],
        queryFn: () => E(`/generate/status/?batch_key=${e}`, ue),
        enabled: !!e,
        refetchInterval: t ? .refetchInterval ? ? 2e3
    })
}

function j() {
    let e = i();
    return (...t) => {
        for (let n of t) e.invalidateQueries({
            queryKey: [`letters`, n]
        })
    }
}

function Ge() {
    return o({
        mutationFn: e => D(`POST`, `/employees/search/`, typeof e == `string` ? {
            term: e
        } : e, ae)
    })
}

function Ke() {
    return o({
        mutationFn: e => D(`POST`, `/merge-preview/`, e, ce)
    })
}

function qe() {
    let e = j();
    return o({
        mutationFn: e => D(`POST`, `/generate/`, e, le),
        onSuccess: () => e(`requests`, `hub`, `insights`)
    })
}

function Je() {
    let e = j();
    return o({
        mutationFn: e => D(`POST`, `/letters/${e.letter_uu}/release/`, {
            scheduled_for: e.scheduled_for,
            notify_email: e.notify_email ? ? !0
        }, he),
        onSuccess: () => e(`requests`, `hub`, `insights`, `timeline`)
    })
}

function Ye() {
    let e = j();
    return o({
        mutationFn: e => D(`DELETE`, `/requests/${e}/`),
        onSuccess: () => e(`requests`, `hub`)
    })
}

function Xe() {
    let e = j();
    return o({
        mutationFn: e => D(`DELETE`, `/letters/${e}/`),
        onSuccess: () => e(`requests`, `hub`, `insights`)
    })
}

function Ze() {
    let e = j();
    return o({
        mutationFn: e => D(`POST`, `/types/`, e, ne),
        onSuccess: () => e(`types`, `setup`)
    })
}

function Qe() {
    let e = j();
    return o({
        mutationFn: e => {
            let {
                template_uu: t,
                ...n
            } = e;
            return D(`PATCH`, `/templates/${t}/`, n, y)
        },
        onSuccess: () => e(`types`, `setup`, `template`)
    })
}

function $e() {
    let e = j();
    return o({
        mutationFn: e => D(`POST`, `/templates/`, e, re),
        onSuccess: () => e(`types`, `setup`)
    })
}

function et() {
    let e = j();
    return o({
        mutationFn: e => {
            let {
                template_uu: t,
                ...n
            } = e;
            return D(`PUT`, `/settings/letter-setup/${t}/`, n)
        },
        onSuccess: () => e(`setup`, `types`)
    })
}

function tt() {
    let e = j();
    return o({
        mutationFn: e => {
            let t = new FormData;
            return t.set(`employee_number`, e.employee_number.trim()), t.set(`sign`, e.sign, `signature.png`), O(`POST`, `/settings/signatories/`, t)
        },
        onSuccess: () => e(`signatories`)
    })
}

function nt() {
    let e = j();
    return o({
        mutationFn: e => D(`DELETE`, `/settings/signatories/${e}/`),
        onSuccess: () => e(`signatories`)
    })
}

function rt() {
    let e = j();
    return o({
        mutationFn: e => {
            let t = new FormData;
            if (e.header && t.set(`header`, e.header, `header.png`), e.footer && t.set(`footer`, e.footer, `footer.png`), e.letterhead) {
                let n = e.letterhead instanceof File && e.letterhead.name ? e.letterhead.name : `letterhead.png`;
                t.set(`letterhead`, e.letterhead, n)
            }
            return e.header_length != null && t.set(`header_length`, String(e.header_length)), e.footer_length != null && t.set(`footer_length`, String(e.footer_length)), O(`PUT`, `/settings/letterhead/`, t)
        },
        onSuccess: () => e(`letterhead`)
    })
}

function it() {
    let e = j();
    return o({
        mutationFn: e => D(`DELETE`, `/settings/letterhead/?part=${e}`),
        onSuccess: () => e(`letterhead`)
    })
}

function at() {
    let e = j();
    return o({
        mutationFn: e => D(`POST`, `/me/requests/`, e, pe),
        onSuccess: () => e(`my-requests`)
    })
}

function ot() {
    let e = j();
    return o({
        mutationFn: e => D(`POST`, `/team/requests/`, e, pe),
        onSuccess: () => e(`team-requests`, `my-requests`)
    })
}

function st() {
    return o({
        mutationFn: e => E(`/me/letters/${e}/download/`, Ce)
    })
}

function ct() {
    return o({
        mutationFn: e => D(`POST`, `/ai/draft/`, e, we)
    })
}

function lt() {
    return o({
        mutationFn: e => D(`POST`, `/kai/converse/`, e, Ee)
    })
}

function ut() {
    let e = j();
    return o({
        mutationFn: e => D(`POST`, `/kai/execute/`, e, De),
        onSuccess: () => e(`requests`, `hub`, `insights`, `my-requests`, `team-requests`)
    })
}
var M = e(t(), 1),
    dt = e(r(), 1),
    N = 96 / 25.4,
    ft = 74,
    pt = 4,
    mt = 16;

function ht(e, t) {
    return !e || !t || e < mt || e < t * 2 ? null : Math.min(210 * t / e, ft)
}

function gt(e) {
    return e == null ? 50 : Math.trunc(Math.min(78, Math.max(50, e + pt)))
}

function _t(e, t) {
    return (297 - e - t) * N
}
var P = 1.25;

function vt(e, t) {
    return _t(e, t) * P
}

function yt(e, t) {
    return `scale(${1/P}) translateY(-${e*t}px)`
}

function bt(e, t) {
    t > 0 || (t = 1 / 0);
    let n = 0,
        r = 0,
        i = !1,
        a = !1,
        o = 0,
        s = [];
    for (let c of e) {
        if (c.kind === `break`) {
            if (!i) {
                s.push({
                    page: n,
                    y: r,
                    collapsed: !0
                }), r += c.h;
                continue
            }
            s.push({
                page: n,
                y: r,
                collapsed: !1
            }), n += 1, r = 0, i = !1, a = !1;
            continue
        }
        let e = i && !!c.forced && !a;
        for ((e || r > 0 && r + c.h > t && c.h <= t) && (n += 1, r = 0, i = !1, a = !1), s.push(e ? {
                page: n,
                y: r,
                collapsed: !1,
                forced: !0
            } : {
                page: n,
                y: r,
                collapsed: !1
            }), r += c.h, c.empty || (a = !i && c.forced === `heading`, i = !0); r > t;) r -= t, n += 1, a = !1;
        c.empty || (o = n)
    }
    return {
        placed: s,
        pages: Math.max(1, o + 1)
    }
}

function xt(e, t, n) {
    let r = Array.from({
        length: t.pages
    }, (e, t) => ({
        index: t,
        anchor: null,
        start: t === 0 ? `first` : `auto`,
        breakAnchor: null,
        bars: []
    }));
    return e.forEach((e, i) => {
        let a = t.placed[i];
        if (e.kind === `break`) {
            let t = r[a.page + 1];
            !a.collapsed && t && (t.start = `break`, t.breakAnchor = e.anchor);
            return
        }
        a.forced && r[a.page].start === `auto` && (r[a.page].start = `forced`);
        let o = e.h,
            s = a.y;
        for (let t = a.page; t < r.length && (o > .5 || t === a.page); t += 1) {
            let i = Math.min(o, n - s);
            r[t].anchor ? ? (r[t].anchor = e.anchor), i > 0 && r[t].bars.push({
                frac: i / n,
                kind: e.empty ? `gap` : e.bar
            }), o -= i, s = 0
        }
    }), r
}

function St(e, t) {
    let n = 0;
    for (let r of e) r.anchor != null && r.anchor <= t && (n = r.index);
    return n
}
var Ct = new Set(`ADDRESS.ARTICLE.ASIDE.BLOCKQUOTE.CENTER.DD.DETAILS.DIV.DL.DT.FIELDSET.FIGCAPTION.FIGURE.FOOTER.FORM.H1.H2.H3.H4.H5.H6.HEADER.HR.LI.MAIN.NAV.OL.P.PRE.SECTION.TABLE.UL`.split(`.`)),
    F = `data-ltr-b`,
    I = e => e.nodeType === Node.ELEMENT_NODE && Ct.has(e.nodeName);

function wt(e) {
    let t = document.createElement(`template`);
    return t.innerHTML = e, t.content.childNodes.forEach((e, t) => {
        (I(e) || e.nodeName === `BR`) && e.setAttribute(F, String(t))
    }), t.innerHTML
}
var L = e => {
        if (e.nodeType !== Node.ELEMENT_NODE) return null;
        let t = e.getAttribute(F);
        return t == null ? null : Number(t)
    },
    Tt = new Set([`STYLE`, `SCRIPT`, `TITLE`, `TEMPLATE`, `NOSCRIPT`]),
    R = e => {
        let t = [],
            n = e => {
                e.nodeType === Node.TEXT_NODE ? t.push(e.textContent ? ? ``) : Tt.has(e.nodeName) || e.childNodes.forEach(n)
            };
        return n(e), t.join(``).replace(/\u00a0/g, ` `).replace(/\s+/g, ` `).trim()
    },
    z = `img,hr,svg,canvas,object,embed,video,iframe`,
    B = e => e.matches(z) || !!e.querySelector(z),
    Et = /page-break-(?:before|after)\s*:\s*always|(?:^|[^-\w])break-(?:before|after)\s*:\s*page/i;

function V(e) {
    return e.classList.contains(`page-break`) ? !0 : Et.test(e.getAttribute(`style`) ? ? ``) && !R(e) && !B(e)
}
var Dt = new Set([`DIV`, `SECTION`, `ARTICLE`, `MAIN`, `HEADER`, `FOOTER`, `CENTER`, `ASIDE`, `NAV`]);

function Ot(e) {
    let t = e => Array.from(e.childNodes).filter(e => !(e.nodeType === Node.TEXT_NODE && !(e.textContent ? ? ``).trim())),
        n = e => {
            if (!Dt.has(e.tagName) || V(e)) return !1;
            let r = t(e);
            return !r.length || !r.every(I) ? !1 : r.some(e => V(e) || H(e) || n(e))
        },
        r = (e, i) => {
            let a = [...i, e],
                o = [];
            for (let i of t(e)) {
                if (V(i)) {
                    let e = a[0].getAttribute(F);
                    e != null && !i.hasAttribute(F) && i.setAttribute(F, e), o.push(i);
                    continue
                }
                if (n(i)) {
                    o.push(...r(i, a));
                    continue
                }
                let e = i;
                for (let t = a.length - 1; t >= 0; --t) {
                    let n = a[t].cloneNode(!1);
                    n.appendChild(e), e = n
                }
                o.push(e)
            }
            return o
        };
    for (let t of Array.from(e.children))
        if (n(t)) {
            for (let n of r(t, [])) e.insertBefore(n, t);
            t.remove()
        }
}

function kt(e) {
    Ot(e);
    let t = [],
        n = -1,
        r = null,
        i = null,
        a = () => {
            r && t.push({
                el: r,
                anchor: i
            }), r = null
        };
    for (let o of Array.from(e.childNodes)) {
        if (o.nodeType === Node.TEXT_NODE && !(o.textContent ? ? ``).trim() && !r) {
            o.remove();
            continue
        }
        if (I(o)) {
            a();
            let e = L(o);
            e != null && (n = e), t.push({
                el: o,
                anchor: e ? ? (n >= 0 ? n : null)
            });
            continue
        }
        if (r || (r = document.createElement(`div`), e.insertBefore(r, o), i = n + 1), o.nodeName === `BR`) {
            let e = L(o);
            e != null && (n = e);
            let t = r;
            t.childNodes.length ? o.remove() : t.appendChild(o), a();
            continue
        }
        r.appendChild(o)
    }
    return a(), t
}

function At(e) {
    if (e.tagName === `TABLE` || e.querySelector(`table`)) return `table`;
    if (/^H[1-6]$/.test(e.tagName)) return `head`;
    let t = e.querySelector(`b,strong`),
        n = R(e);
    return t && n && R(t) === n ? `head` : `text`
}
var jt = new Set([`annexurea`, `annexureb`, `ctcbreakup`]),
    Mt = /[\s\-\u2013\u2014\u2010\u2011\u2212]+/g;

function Nt(e) {
    return e.toLowerCase().replace(Mt, ``)
}

function H(e) {
    return jt.has(Nt(R(e)))
}

function Pt(e) {
    if (!e) return null;
    let t = document.createElement(`template`);
    t.innerHTML = e;
    let n = R(t.content);
    return n ? n.slice(0, 40) : null
}

function Ft(e) {
    return !R(e) && !B(e)
}

function It(e, t, n, r = null) {
    let i = e.getBoundingClientRect().top,
        a = () => {
            let a = t.map(e => e.el.getBoundingClientRect()),
                o = a.map(e => e.top - i),
                s = e.getBoundingClientRect().height,
                c = !1,
                l = t.map((e, n) => {
                    let i = V(e.el),
                        a = n === 0 ? 0 : o[n],
                        l = n + 1 < t.length ? o[n + 1] : s,
                        u = {
                            kind: i ? `break` : `block`,
                            h: Math.max(0, l - a),
                            empty: i || Ft(e.el),
                            anchor: e.anchor,
                            bar: i ? `gap` : At(e.el)
                        };
                    return i || (H(e.el) ? u.forced = `heading` : r && !c && R(e.el).includes(r) && (u.forced = `ctc`, c = !0)), u
                });
            return {
                rects: a,
                tops: o,
                items: l,
                res: bt(l, n)
            }
        },
        o = a();
    Lt(t, o.rects, o.res.placed, n) && (o = a());
    let {
        rects: s,
        tops: c,
        items: l,
        res: u
    } = o, d = 0;
    return t.forEach((e, t) => {
        if (t === 0 || l[t].kind === `break`) return;
        let r = u.placed[t],
            a = r.page * n + r.y - (c[t] + d);
        if (a <= .5) return;
        let o = c[t] - (s[t - 1].bottom - i);
        e.el.style.marginTop = `${(o+a).toFixed(2)}px`, d += a
    }), {
        items: l,
        res: u,
        pages: xt(l, u, n)
    }
}

function Lt(e, t, n, r) {
    let i = !1;
    return e.forEach((e, a) => {
        let o = e.el.tagName === `TABLE` ? e.el : e.el.tagName === `FIGURE` ? e.el.querySelector(`table`) : null;
        if (!o || !n[a]) return;
        let s = n[a].page * r + n[a].y;
        for (let e of Array.from(o.rows)) {
            let n = e.getBoundingClientRect(),
                o = s + (n.top - t[a].top),
                c = r - o % r;
            if (!(o % r < .5 || n.height > r || n.height <= c + .5)) {
                for (let t of Array.from(e.cells)) {
                    let e = parseFloat(t.style.paddingTop || getComputedStyle(t).paddingTop) || 0;
                    t.style.paddingTop = `${(e+c).toFixed(2)}px`
                }
                i = !0
            }
        }
    }), i
}
var Rt = /\{\{\s*([^{}]+?)\s*\}\}/g,
    zt = /<\/(strong|b|em|i|u|s|strike|sub|sup)\s*><\1\s*>/gi;

function U(e) {
    if (!e) return e;
    let t = null,
        n = e;
    for (; t !== n;) t = n, n = n.replace(zt, ``);
    return n
}
var Bt = RegExp(`</?(?:p|br|div|span|strong|b|em|i|u|s|strike|ul|ol|li|blockquote|a|img|table|thead|tbody|tr|td|th|h[1-6]|hr|sub|sup|font|center)(?=[\\s/>])`, `i`),
    Vt = /&(?:amp|lt|gt|nbsp|quot|apos|#\d+);/i;

function Ht(e) {
    return e.replace(/&(?!(?:amp|lt|gt|nbsp|quot|apos|#\d+);)/gi, `&amp;`).replace(/</g, `&lt;`).replace(/>/g, `&gt;`)
}

function W(e) {
    return String(e).replace(/&/g, `&amp;`).replace(/</g, `&lt;`).replace(/>/g, `&gt;`)
}

function G(e) {
    return Bt.test(e)
}

function K(e) {
    return ee.sanitize(e, {
        USE_PROFILES: {
            html: !0
        }
    })
}

function q(e) {
    return G(e) ? e : Vt.test(e) ? Ht(e).replace(/\n/g, `<br>`) : W(e).replace(/\n/g, `<br>`)
}

function J(e) {
    return K(q(e))
}

function Ut(e, t) {
    return t ? e : J(e)
}
var Wt = `<div style="text-align:center;"><strong>Annexure - A</strong></div>`;

function Y(e, t, n, r, i = {}) {
    let a = new Set(r.filter(e => e.blank_when_empty).map(e => e.label.toLowerCase())),
        o = [],
        s = [],
        c = [],
        l = new Set(r.filter(e => !e.system_generated && e.category === `salary`).map(e => e.label.toLowerCase())),
        u = !1,
        d = U(q(e)).replace(Rt, (e, r) => {
            let d = r.toLowerCase();
            if (d === `ctc table` && (u = !0), n[d] !== void 0 && n[d] !== ``) {
                let e = t[d];
                return e == null || e === `` ? s.push(d) : l.has(d) && c.push(d), `<span class="lp-b">${W(n[d])}</span>`
            }
            if (d === `authorized signatory name`) return i.signatoryName ? `<span class="lp-b">${W(i.signatoryName)}</span>` : `<span class="lp-missing">signatory not assigned</span>`;
            if (d === `authorized signatory designation`) return i.signatoryDesig ? `<span class="lp-b">${W(i.signatoryDesig)}</span>` : ``;
            if (d.startsWith(`authorized signatory signature`)) return i.signatoryImageUrl ? `<img src="${W(i.signatoryImageUrl)}" alt="Signatory" style="width:10rem; max-width:10rem; height:5rem; max-height:5rem; display:inline-block;">` : i.signatoryName ? `<span class="ltr-sign">${W(i.signatoryName)}</span>` : ``;
            if (d === `ctc table`) return `@@CTCTABLE@@`;
            if (d === `annexure a`) return Wt;
            let f = t[d];
            return f != null && f !== `` ? (l.has(d) && c.push(d), `<span class="lp-b">${W(f)}</span>`) : f === `` && a.has(d) ? `` : (o.push(d), s.push(d), `<span class="lp-missing">{{ ${W(d)} }}</span>`)
        }).replace(/@@CTCTABLE@@/g, () => i.salaryHtml ? ? ``);
    return {
        html: K(u ? d : d + (i.salaryHtml ? ? ``)),
        missing: [...new Set(o)],
        fillable: [...new Set(s)],
        autoFilled: [...new Set(c)]
    }
}

function Gt(e, {
    companyName: t,
    signatoryName: n,
    signatoryDesig: r,
    signatoryImageUrl: i
}) {
    if (/\{\{\s*authorized signatory/i.test(e)) return ``;
    let a = i ? `<img src="${W(i)}" alt="Signatory" style="width:10rem; max-width:10rem; height:5rem; max-height:5rem; display:inline-block;">` : n ? `<span class="ltr-sign">${W(n)}</span>` : ``;
    return `<br><br>For <span class="lp-b">${W(t??``)}</span><br><br>${n?`${a}<br><span class="lp-b">${W(n)}</span><br>${W(r??``)}`:`<span class="lp-missing">No authorized signatory assigned</span>`}`
}

function Kt(e, t, n, r, i = {}) {
    return K(Y(wt(J(e)), t, n, r, i).html)
}

function qt(e, t) {
    return /{{\s*annexure a\s*}}/i.test(U(t || ``)) ? !0 : e === `Offer Letter` || e === `Increment Letter`
}

function Jt(e) {
    let t = {};
    for (let n of e) n.system_generated && n.sample_value != null && (t[n.label.toLowerCase()] = n.sample_value);
    return t
}

function Yt(e, t) {
    let n = new Map(t.map(e => [e.label.toLowerCase(), e])),
        r = [],
        i = [];
    for (let t of e) {
        let e = n.get(t);
        e && !e.system_generated || e ? r.push(t) : i.push(t)
    }
    return {
        manualNeeded: r,
        unknown: i
    }
}

function Xt(e, t = s) {
    if (!e) return `—`;
    let n = e.slice(0, 10);
    return c(n, t) || n
}

function Zt() {
    let {
        locale: e
    } = l();
    return (0, M.useMemo)(() => ({
        fmtDate: t => Xt(t, e)
    }), [e])
}
var X = n();

function Qt({
    seed: e,
    name: t
}) {
    let n = typeof e == `number` ? e : Array.from(String(e)).reduce((e, t) => e + t.charCodeAt(0), 0),
        r = t.split(` `).slice(0, 2).map(e => e[0] ? ? ``).join(``).toUpperCase();
    return (0, X.jsx)(`span`, {
        className: `av av-sm av${n%7}`,
        children: r
    })
}

function $t({
    label: e,
    value: t,
    sub: n,
    tone: r,
    valueStyle: i
}) {
    return (0, X.jsxs)(`div`, {
        className: `ltr-kpi`,
        children: [(0, X.jsx)(`div`, {
            className: `ltr-kpi-l`,
            children: e
        }), (0, X.jsx)(`div`, {
            className: `ltr-kpi-v ${r??``}`,
            style: i,
            children: t
        }), n == null ? null : (0, X.jsx)(`div`, {
            className: `ltr-kpi-s`,
            children: n
        })]
    })
}

function en({
    days: e
}) {
    return (0, X.jsxs)(`span`, {
        className: `ltr-age ${e<=3?`ok`:e<=7?`warn`:`hot`}`,
        children: [e, `d`]
    })
}
var Z = [`Requested`, `Generated`, `Released`];

function Q(e) {
    return e === `released` ? 2 : +(e === `generated`)
}

function tn({
    status: e
}) {
    let t = Q(e);
    return (0, X.jsx)(`span`, {
        className: `chip ${t===2?`cp`:t===1?`ci`:`cl`}`,
        children: Z[t]
    })
}

function nn({
    status: e,
    stamps: t
}) {
    let n = Q(e),
        r = t ? [t.requested, t.generated, t.released] : [];
    return (0, X.jsx)(`div`, {
        className: `ltr-stepper`,
        children: Z.map((e, t) => (0, X.jsxs)(`span`, {
            style: {
                display: `contents`
            },
            children: [t > 0 ? (0, X.jsx)(`div`, {
                className: `ltr-conn ${t<=n?`done`:``}`
            }) : null, (0, X.jsxs)(`div`, {
                className: `ltr-step ${t<n?`done`:t===n?`cur`:``}`,
                children: [(0, X.jsx)(`div`, {
                    className: `dot`,
                    children: t < n ? `✓` : t + 1
                }), (0, X.jsx)(`div`, {
                    className: `sl`,
                    children: e
                }), r[t] ? (0, X.jsx)(`div`, {
                    className: `st`,
                    children: rn(r[t])
                }) : null]
            })]
        }, e))
    })
}

function rn(e, t = s) {
    if (!e) return ``;
    let n = new Date(e);
    return Number.isNaN(n.getTime()) ? e.slice(0, 10) : c(e, t, `medium`)
}

function an({
    segs: e,
    size: t = 150,
    big: n,
    sub: r
}) {
    let i = Math.max(e.reduce((e, t) => e + t.v, 0), 1),
        a = t / 2 - 10,
        o = 2 * Math.PI * a,
        s = 0;
    return (0, X.jsxs)(`div`, {
        style: {
            position: `relative`,
            width: t,
            height: t
        },
        children: [(0, X.jsx)(`svg`, {
            width: t,
            height: t,
            style: {
                transform: `rotate(-90deg)`
            },
            children: e.map((e, n) => {
                let r = e.v / i,
                    c = `${r*o} ${o}`,
                    l = -s * o;
                return s += r, (0, X.jsx)(`circle`, {
                    cx: t / 2,
                    cy: t / 2,
                    r: a,
                    fill: `none`,
                    stroke: e.color,
                    strokeWidth: 16,
                    strokeDasharray: c,
                    strokeDashoffset: l
                }, n)
            })
        }), (0, X.jsxs)(`div`, {
            style: {
                position: `absolute`,
                inset: 0,
                display: `flex`,
                flexDirection: `column`,
                alignItems: `center`,
                justifyContent: `center`
            },
            children: [(0, X.jsx)(`b`, {
                style: {
                    fontSize: 20,
                    letterSpacing: `-0.02em`
                },
                children: n
            }), r ? (0, X.jsx)(`span`, {
                style: {
                    fontSize: 10.5,
                    color: `var(--ink-muted)`
                },
                children: r
            }) : null]
        })]
    })
}

function on({
    pct: e,
    w: t = 110
}) {
    return (0, X.jsx)(`span`, {
        style: {
            width: t,
            height: 7,
            borderRadius: 999,
            background: `rgba(120,130,170,.18)`,
            display: `inline-block`,
            overflow: `hidden`,
            flexShrink: 0
        },
        children: (0, X.jsx)(`span`, {
            style: {
                display: `block`,
                height: `100%`,
                width: `${Math.min(Math.max(e,0),100)}%`,
                borderRadius: 999,
                background: `linear-gradient(90deg,var(--accent),var(--accent-2))`
            }
        })
    })
}
var sn = `${(50/210*100).toFixed(2)}%`,
    cn = `${(297/210*100).toFixed(2)}%`,
    ln = `100cqw ${(297/210*100).toFixed(2)}cqw`,
    $ = e => `${(e/210*100).toFixed(2)}cqw`,
    un = {
        width: `100%`,
        maxHeight: $(74),
        objectFit: `contain`,
        objectPosition: `center`,
        display: `block`
    },
    dn = e => ({
        boxSizing: `border-box`,
        minHeight: $(50),
        display: `flex`,
        flexDirection: `column`,
        justifyContent: e === `top` ? `flex-start` : `flex-end`,
        ...e === `top` ? {
            paddingBottom: $(4)
        } : {
            paddingTop: $(4)
        }
    });

function fn({
    children: e,
    headStyle: t = `classic`,
    headerUrl: n,
    footerUrl: r,
    letterheadUrl: i,
    poweredByFooter: a
}) {
    let [o, s] = (0, M.useState)({}), c = e => e && !o[e] ? e : null, l = e => () => s(t => t[e] ? t : { ...t,
        [e]: !0
    }), u = e => t => {
        let {
            naturalWidth: n,
            naturalHeight: r
        } = t.currentTarget;
        (n < 16 || n < r * 2) && l(e)()
    }, d = c(n), f = c(r), p = c(i);
    return p && !d && !f ? (0, X.jsx)(`div`, {
        className: `ltr-page`,
        "data-letterhead": `full-page`,
        style: {
            containerType: `inline-size`
        },
        children: (0, X.jsxs)(`div`, {
            className: `ltr-lh-full-sheet`,
            style: {
                display: `flow-root`,
                backgroundImage: `url("${p.replace(/"/g,`%22`)}")`,
                backgroundSize: ln,
                backgroundRepeat: `repeat-y`,
                backgroundPosition: `top left`
            },
            children: [(0, X.jsx)(`img`, {
                className: `ltr-lh-full`,
                src: p,
                alt: ``,
                hidden: !0,
                onError: l(p)
            }), (0, X.jsx)(`div`, {
                className: `ltr-lh-full-spacer`,
                style: {
                    float: `left`,
                    width: 0,
                    paddingTop: cn
                }
            }), (0, X.jsx)(`div`, {
                style: {
                    paddingTop: sn,
                    paddingBottom: sn
                },
                children: e
            })]
        })
    }) : d || f ? (0, X.jsxs)(`div`, {
        className: `ltr-page`,
        "data-letterhead": `strips`,
        style: {
            containerType: `inline-size`
        },
        children: [(0, X.jsx)(`div`, {
            className: `ltr-lh-edge-top`,
            style: dn(`top`),
            children: d ? (0, X.jsx)(`img`, {
                className: `ltr-lh-header`,
                src: d,
                alt: ``,
                style: un,
                onError: l(d),
                onLoad: u(d)
            }) : null
        }), e, (0, X.jsx)(`div`, {
            className: `ltr-lh-edge-bot`,
            style: dn(`bottom`),
            children: f ? (0, X.jsx)(`img`, {
                className: `ltr-lh-footer`,
                src: f,
                alt: ``,
                style: un,
                onError: l(f),
                onLoad: u(f)
            }) : null
        })]
    }) : (0, X.jsxs)(`div`, {
        className: `ltr-page`,
        "data-letterhead": `classic`,
        children: [t === `classic` ? (0, X.jsxs)(`div`, {
            className: `ltr-lh-classic-top`,
            children: [(0, X.jsx)(`div`, {
                className: `b1`
            }), (0, X.jsx)(`div`, {
                className: `c1`
            }), (0, X.jsx)(`div`, {
                className: `c2`
            })]
        }) : (0, X.jsx)(`div`, {
            className: `ltr-lh-min-top`
        }), e, t === `classic` ? (0, X.jsxs)(`div`, {
            className: `ltr-lh-classic-bot`,
            children: [(0, X.jsx)(`div`, {
                className: `b1`,
                children: a ? (0, X.jsx)(`span`, {
                    className: `ltr-lh-powered`,
                    children: `Powered by Kredily`
                }) : null
            }), (0, X.jsx)(`div`, {
                className: `c1`
            }), (0, X.jsx)(`div`, {
                className: `c2`
            })]
        }) : (0, X.jsx)(`div`, {
            style: {
                height: 20
            }
        })]
    })
}

function pn({
    body: e,
    resolved: t,
    manual: n,
    tags: r,
    salaryHtml: i,
    signatoryName: a,
    signatoryDesig: o,
    signatoryImageUrl: s,
    headStyle: c = `classic`,
    headerUrl: l,
    footerUrl: u,
    letterheadUrl: d,
    poweredByFooter: f,
    companyName: p
}) {
    let m = Y(e, t, n, r, {
            signatoryName: a,
            signatoryDesig: o,
            signatoryImageUrl: s,
            salaryHtml: i
        }),
        h = Gt(e, {
            companyName: p,
            signatoryName: a,
            signatoryDesig: o,
            signatoryImageUrl: s
        });
    return (0, X.jsx)(fn, {
        headStyle: c,
        headerUrl: l,
        footerUrl: u,
        letterheadUrl: d,
        poweredByFooter: f,
        children: (0, X.jsx)(`div`, {
            className: `lp-body`,
            dangerouslySetInnerHTML: {
                __html: K(m.html + h)
            }
        })
    })
}

function mn({
    open: e,
    onClose: t,
    children: n,
    wide: r
}) {
    return (0, M.useEffect)(() => {
        if (!e) return;
        let n = e => {
            e.key === `Escape` && t()
        };
        return document.addEventListener(`keydown`, n), () => document.removeEventListener(`keydown`, n)
    }, [e, t]), e ? (0, dt.createPortal)((0, X.jsx)(`div`, {
        id: `modal-overlay`,
        className: `open`,
        onMouseDown: t,
        children: (0, X.jsx)(`div`, {
            className: `modal${r?` modal--wide`:``}`,
            onMouseDown: e => e.stopPropagation(),
            children: (0, X.jsx)(`div`, {
                id: `modal-inner`,
                children: n
            })
        })
    }), document.body) : null
}

function hn({
    state: e,
    col: t
}) {
    return e.col === t ? (0, X.jsx)(`span`, {
        className: `std-sind`,
        children: e.dir > 0 ? `▲` : `▼`
    }) : (0, X.jsx)(`span`, {
        className: `std-sind`,
        children: `⇅`
    })
}

function gn({
    label: e,
    col: t,
    state: n,
    onSort: r,
    onFunnel: i,
    filtered: a,
    sortable: o = !0
}) {
    let s = o && n && t ? n.col === t : !1;
    return (0, X.jsx)(`th`, {
        className: `${o?`std-sort`:``} ${s?`on`:``}`.trim(),
        children: (0, X.jsxs)(`span`, {
            className: `std-th-inner`,
            children: [o && t && n && r ? (0, X.jsxs)(`span`, {
                className: `std-th-lbl`,
                onClick: () => r(t),
                children: [e, (0, X.jsx)(hn, {
                    state: n,
                    col: t
                })]
            }) : (0, X.jsx)(`span`, {
                children: e
            }), i && t ? (0, X.jsx)(`button`, {
                type: `button`,
                className: `std-funnel ${a?`on`:``}`.trim(),
                title: `Filter ${e}`,
                "aria-label": `Filter ${e}`,
                onClick: e => {
                    e.stopPropagation(), i(t, e)
                },
                children: `▾`
            }) : null]
        })
    })
}

function _n(e, t) {
    if (t <= 7) return Array.from({
        length: t
    }, (e, t) => t + 1);
    let n = [1],
        r = Math.max(2, e - 1),
        i = Math.min(t - 1, e + 1);
    r > 2 && n.push(`…`);
    for (let e = r; e <= i; e += 1) n.push(e);
    return i < t - 1 && n.push(`…`), n.push(t), n
}
var vn = [10, 25, 50, 100];

function yn({
    count: e,
    page: t,
    pageSize: n,
    onPageChange: r,
    onPageSizeChange: i
}) {
    let {
        formatNumber: a
    } = l(), o = Math.max(1, Math.ceil(e / n)), s = Math.min(Math.max(1, t), o), c = (s - 1) * n, u = e ? c + 1 : 0, d = Math.min(c + n, e);
    return (0, X.jsxs)(`div`, {
        className: `pgr`,
        children: [(0, X.jsxs)(`div`, {
            className: `pgr-info`,
            children: [(0, X.jsxs)(`b`, {
                children: [a(u, 0), `–`, a(d, 0)]
            }), ` of `, (0, X.jsx)(`b`, {
                children: a(e, 0)
            })]
        }), (0, X.jsxs)(`div`, {
            className: `pgr-ctrls`,
            children: [(0, X.jsx)(`button`, {
                type: `button`,
                className: `pgr-btn pgr-arrow`,
                disabled: s <= 1,
                onClick: () => r(1),
                title: `First`,
                "aria-label": `First page`,
                children: `«`
            }), (0, X.jsx)(`button`, {
                type: `button`,
                className: `pgr-btn pgr-arrow`,
                disabled: s <= 1,
                onClick: () => r(s - 1),
                title: `Previous`,
                "aria-label": `Previous page`,
                children: `‹`
            }), _n(s, o).map((e, t) => e === `…` ? (0, X.jsx)(`span`, {
                className: `pgr-gap`,
                children: `…`
            }, `gap-${t}`) : (0, X.jsx)(`button`, {
                type: `button`,
                className: `pgr-num ${e===s?`on`:``}`.trim(),
                "aria-current": e === s ? `page` : void 0,
                onClick: () => r(e),
                children: e
            }, e)), (0, X.jsx)(`button`, {
                type: `button`,
                className: `pgr-btn pgr-arrow`,
                disabled: s >= o,
                onClick: () => r(s + 1),
                title: `Next`,
                "aria-label": `Next page`,
                children: `›`
            }), (0, X.jsx)(`button`, {
                type: `button`,
                className: `pgr-btn pgr-arrow`,
                disabled: s >= o,
                onClick: () => r(o),
                title: `Last`,
                "aria-label": `Last page`,
                children: `»`
            })]
        }), (0, X.jsx)(`select`, {
            className: `pgr-size f-input f-select`,
            "aria-label": `Rows per page`,
            value: String(n),
            onChange: e => i(Number(e.target.value)),
            children: vn.map(e => (0, X.jsxs)(`option`, {
                value: e,
                children: [e, ` / page`]
            }, e))
        })]
    })
}

function bn({
    title: e,
    chip: t,
    onClose: n
}) {
    return (0, X.jsxs)(`div`, {
        className: `ex2cl-head`,
        children: [(0, X.jsxs)(`div`, {
            style: {
                fontSize: 16,
                fontWeight: 800
            },
            children: [e, ` `, t]
        }), (0, X.jsx)(`button`, {
            type: `button`,
            onClick: n,
            style: {
                marginLeft: `auto`,
                border: `none`,
                background: `transparent`,
                fontSize: 18,
                cursor: `pointer`,
                color: `var(--ink-muted)`
            },
            children: `×`
        })]
    })
}
var xn = (e, t) => n => e({
    variant: `error`,
    title: t,
    description: String(n.message)
});
export {
    Ie as $, yt as A, Ze as B, Jt as C, N as D, Zt as E, ht as F, nt as G, Xe as H, Ne as I, Oe as J, qe as K, tt as L, vt as M, kt as N, Pt as O, St as P, ut as Q, ot as R, Kt as S, J as T, it as U, at as V, Ye as W, lt as X, Be as Y, ct as Z, Ut as _, Ve as _t, on as a, He as at, Y as b, fn as c, je as ct, bn as d, Le as dt, ze as et, gn as f, Ue as ft, Yt as g, st as gt, _n as h, rt as ht, an as i, Ae as it, It as j, gt as k, mn as l, Fe as lt, nn as m, Qe as mt, en as n, Re as nt, $t as o, Je as ot, tn as p, et as pt, We as q, Qt as r, Ke as rt, pn as s, Pe as st, xn as t, ke as tt, yn as u, Ge as ut, W as v, C as vt, K as w, qt as x, G as y, $e as z
};