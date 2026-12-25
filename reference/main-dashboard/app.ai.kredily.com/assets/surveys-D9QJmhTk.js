import {
    i as e
} from "./chunk-aKtaBQYM.js";
import {
    t
} from "./react-DxZHKUKd.js";
import {
    t as n
} from "./link-5quioLes.js";
import {
    t as r
} from "./jsx-runtime-BqYSgJeI.js";
import {
    n as i
} from "./useNavigate-BdPvFcYt.js";
import {
    p as a,
    t as o
} from "./useQuery-DNYBQ5CA.js";
import {
    t as s
} from "./useMutation-BkznPyBG.js";
import {
    n as c
} from "./Toast-3fL0CG5X.js";
import {
    a as l,
    g as u,
    h as d,
    p as f,
    r as p
} from "./ui-DNbO7hJK.js";
import {
    t as m
} from "./cn-BtRqtsxU.js";
import {
    n as h,
    t as g
} from "./ConfirmDialog-DgihC2Up.js";
import {
    t as _
} from "./Modal-C3p2NS52.js";
import {
    _ as v,
    d as y,
    f as b,
    g as x,
    h as S,
    l as C,
    m as w,
    o as T,
    r as E,
    s as D,
    u as O
} from "./schemas-0EXweDvc.js";
import {
    c as k,
    l as A,
    r as ee
} from "./activation-DwKKCpmM.js";
import {
    t as j
} from "./use-directory-bootstrap-BZTb6O7y.js";
var M = E([`DRAFT`, `SCHEDULED`, `RUNNING`, `CLOSED`, `ARCHIVED`, `CANCELLED`]),
    N = E([`SURVEY`, `PULSE`]),
    P = E([`IDENTIFIED`, `CONFIDENTIAL`, `ANONYMOUS`, `PUBLIC`]),
    F = E([`PAGED`, `ONE_PER_SCREEN`]),
    I = E([`ORG_FILTER`, `EXPLICIT`, `PUBLIC`]),
    L = E([`single_choice`, `multi_choice`, `dropdown`, `short_text`, `long_text`, `number`, `date`, `rating`, `likert`, `nps`, `yes_no`, `section`, `matrix_single`, `matrix_multi`, `ranking`, `slider`, `file`, `email`, `phone`, `time`, `image_choice`, `constant_sum`, `signature`, `location`, `employee_picker`]),
    R = E([`SKIP_TO`, `SHOW`, `HIDE`, `END`]);
E([`equals`, `not_equals`, `in`, `not_in`, `contains`, `gt`, `gte`, `lt`, `lte`, `is_answered`, `is_not_answered`]);
var z = b({
        question: S(),
        operator: S(),
        value: v().optional()
    }),
    B = b({
        op: E([`AND`, `OR`]).default(`AND`),
        conditions: T(z).default([])
    }),
    V = O({
        options: T(b({
            value: S(),
            label: S().default(``),
            image: S().optional()
        })).optional(),
        scale: y().optional(),
        labels: T(S()).optional(),
        min: y().optional(),
        max: y().optional(),
        max_length: y().optional(),
        na_option: D().optional(),
        other_option: D().optional(),
        randomize_options: D().optional(),
        reverse_scored: D().optional(),
        rows: T(b({
            value: S(),
            label: S().default(``)
        })).optional(),
        required_rows: T(S()).optional(),
        min_value: y().optional(),
        max_value: y().optional(),
        slider_step: y().optional(),
        min_ranked: y().optional(),
        max_ranked: y().optional(),
        allowed_extensions: T(S()).optional(),
        max_file_mb: y().optional(),
        max_files: y().optional(),
        placeholder: S().optional(),
        total: y().optional(),
        max_employees: y().optional(),
        scope: S().optional()
    }),
    te = b({
        id: S(),
        type: L,
        title: S().default(``),
        help_text: S().default(``),
        is_required: D().default(!1),
        config: V.default({}),
        logic: b({
            display_if: B.optional()
        }).optional()
    }),
    H = b({
        title: S().default(``),
        description: S().default(``),
        questions: T(te).default([])
    }),
    ne = b({
        source_question: S().nullable(),
        conditions: B.partial().default({}),
        action: R,
        target_question: S().nullable(),
        order: y().default(0)
    }),
    re = b({
        uu: S(),
        title: S().default(``),
        description: S().default(``),
        survey_type: N,
        status: M,
        anonymity_mode: P,
        anonymity_threshold: y(),
        display_mode: F,
        schema_version: y().default(1),
        start_at: S().nullable(),
        end_at: S().nullable(),
        timezone: S().default(``),
        allow_public_link: D().default(!1),
        is_editable: D(),
        allowed_transitions: T(M).default([]),
        invited: y().nullable().default(null),
        responded: y().nullable().default(null)
    }),
    U = re.extend({
        settings: O({
            thank_you_text: S().optional(),
            redirect_url: S().optional(),
            intro_text: S().optional()
        }).default({}),
        theme: O({}).default({}),
        pages: T(H).default([])
    }),
    W = b({
        results: T(re).default([]),
        count: y().default(0),
        page: y().default(1),
        page_size: y().default(50)
    }),
    G = b({
        results: T(b({
            key: S(),
            name: S(),
            category: S(),
            summary: S(),
            survey_type: N,
            anonymity_mode: P.nullable(),
            question_count: y()
        })).default([])
    }),
    K = b({
        pages: T(H).default([])
    });
b({
    visible: D()
});
var ie = b({
        audience_type: I,
        filters: O({
            department_ids: T(y()).optional(),
            sub_department_ids: T(y()).optional(),
            designation_ids: T(y()).optional(),
            site_ids: T(y()).optional(),
            work_location_ids: T(y()).optional(),
            grade_ids: T(y()).optional(),
            employee_types: T(S()).optional(),
            genders: T(S()).optional(),
            joined_on_or_after: S().optional(),
            joined_on_or_before: S().optional(),
            tenure_months_min: y().optional(),
            tenure_months_max: y().optional(),
            manager_employee_id: y().optional(),
            manager_include_subtree: D().optional(),
            include_inactive: D().optional()
        }).default({}),
        include_employee_ids: T(y()).default([]),
        exclude_employee_ids: T(y()).default([]),
        sample_percent: y().nullable().default(null),
        resolved_count: y().optional(),
        resolved_at: S().nullable().optional()
    }),
    ae = b({
        matched: y(),
        will_be_invited: y(),
        sample: T(S()).default([]),
        names_suppressed: D().default(!0)
    }),
    oe = b({
        survey: re,
        cycle: b({
            cycle_no: y(),
            status: S(),
            recipients: y()
        })
    }),
    se = b({
        token: S(),
        title: S().default(``),
        description: S().default(``),
        display_mode: F,
        anonymity_mode: P,
        anonymity_promise: S().default(``),
        schema_version: y().default(1),
        due_at: S().nullable(),
        pages: T(H).default([]),
        answers: w(S(), v()).default({}),
        already_submitted: D().default(!1),
        logic_rules: T(ne).default([]),
        piping: w(S(), S()).default({}),
        settings: O({
            thank_you_text: S().optional(),
            redirect_url: S().optional(),
            intro_text: S().optional()
        }).default({})
    }),
    ce = b({
        token: S(),
        title: S().default(``),
        description: S().default(``),
        survey_type: N,
        anonymity_mode: P,
        display_mode: F,
        due_at: S().nullable(),
        is_overdue: D().default(!1)
    }),
    le = b({
        pending: T(ce).default([]),
        completed: T(ce).default([]),
        pending_count: y().default(0)
    }),
    ue = b({
        submitted: D(),
        already_submitted: D().default(!1),
        thank_you: S().default(``),
        redirect_url: S().nullable().default(null)
    }),
    q = b({
        suppressed: C(!0),
        reason: S().default(``),
        threshold: y()
    }),
    de = b({
        enps: y(),
        responses: y(),
        promoters: y(),
        passives: y(),
        detractors: y()
    }),
    fe = b({
        question: S(),
        question_id: y().nullable().default(null),
        title: S().default(``),
        type: L,
        average: y().nullable(),
        answers: y().default(0)
    }),
    pe = b({
        invited: y(),
        started: y(),
        completed: y(),
        completion_rate: y()
    }),
    me = b({
        suppressed: C(!1),
        responses: y(),
        enps: de.nullable(),
        questions: T(fe).default([])
    });
b({
    participation: pe,
    results: x([q, me])
});
var he = b({
        suppressed: C(!1),
        question: S(),
        type: L,
        comments: T(S()).default([])
    }),
    ge = x([q, b({
        suppressed: C(!1),
        question: S(),
        title: S().default(``),
        type: L,
        answers: y().default(0),
        average: y().nullable(),
        distribution: T(b({
            value: S().nullable(),
            count: y()
        })).default([]),
        enps: de.nullable().optional()
    }), he]),
    _e = b({
        value: S().nullable(),
        count: y()
    }),
    ve = x([q, b({
        suppressed: C(!1),
        question: S(),
        title: S().default(``),
        type: L,
        dimension: S(),
        threshold: y(),
        overall: T(_e).default([]),
        segments: T(x([b({
            segment: v(),
            segment_label: S().nullable().optional()
        }).and(q), b({
            segment: v(),
            segment_label: S().nullable().optional(),
            suppressed: C(!1),
            responses: y(),
            distribution: T(_e).default([])
        })])).default([])
    })]),
    ye = x([b({
        segment: v()
    }).and(q), b({
        segment: v(),
        suppressed: C(!1),
        responses: y(),
        enps: de.nullable(),
        questions: T(fe).default([])
    })]),
    be = b({
        dimension: S(),
        threshold: y(),
        segments: T(ye).default([])
    }),
    xe = [`department`, `site`, `work_location`, `designation`, `grade`, `tenure`, `employee_type`, `gender`],
    Se = b({
        survey: b({
            uu: S(),
            title: S().default(``),
            description: S().default(``),
            anonymity_mode: P,
            anonymity_promise: S().default(``),
            intro_text: S().default(``)
        }).nullable(),
        token: S().optional(),
        delay_seconds: y().default(0),
        dismissible: D().default(!0)
    }),
    Ce = b({
        dismissed: D(),
        will_return: D().default(!1),
        dismiss_count: y().optional()
    }),
    we = E([`LOGIN`]),
    Te = E([`INVITE`, `INTERCEPT`]),
    Ee = E([`EMPLOYEE`, `COMPANY`]),
    De = E([`FIRST_LOGIN`, `PAYROLL_RUN_ACTIVE`]),
    Oe = E([`ceo`, `hr_admin`, `finance_admin`, `hr_executive`, `hr_vendor_admin`, `manager`, `employee`]);
b({
    mode: Te.default(`INVITE`),
    event: we.default(`LOGIN`),
    delay_seconds: y().default(3),
    eligible_roles: T(Oe).default([]),
    one_per: Ee.default(`EMPLOYEE`),
    suppress_when: T(De).default([]),
    dismiss: b({
        interval_hours: y().default(24),
        max: y().default(3)
    }).default({
        interval_hours: 24,
        max: 3
    })
});
var ke = b({
        cycle: y(),
        cycle_uu: S(),
        start_at: S().nullable(),
        end_at: S().nullable(),
        status: M,
        participation: pe
    }),
    Ae = x([ke.and(q), ke.extend({
        suppressed: C(!1),
        responses: y(),
        enps: de.nullable(),
        questions: T(fe).default([])
    })]),
    je = b({
        threshold: y(),
        points: T(Ae).default([])
    }),
    Me = b({
        survey: b({
            uu: S(),
            title: S(),
            status: M,
            anonymity_mode: P,
            threshold: y(),
            schema_version: y().default(1)
        }),
        generated_at: S(),
        cycle: y().nullable(),
        participation: pe,
        results: x([q, me]),
        segments: T(be).default([]),
        distributions: T(ge).default([]),
        trend: je.optional()
    }),
    Ne = `/kapi/v1/surveys`;

function Pe() {
    let e = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/);
    return e ? decodeURIComponent(e[1]) : ``
}

function J(e) {
    return encodeURIComponent(String(e))
}
var Fe = class extends Error {
    status;
    code;
    body;
    constructor(e, t, n, r) {
        super(e), this.name = `SurveyApiError`, this.status = t, this.code = n, this.body = r
    }
};

function Ie(e, t, n, r) {
    let i = r ? ? {};
    throw new Fe(i.error ? .message || `${t} ${e} → ${n.status}`, n.status, i.error ? .code || `ERROR`, r)
}
async function Y(e, t) {
    let n = await fetch(`${Ne}${e}`, {
            credentials: `include`,
            headers: {
                Accept: `application/json`
            }
        }),
        r = await n.json().catch(() => ({}));
    return n.ok || Ie(e, `GET`, n, r), t.parse(r.data)
}
async function X(e, t, n, r) {
    let i = await fetch(`${Ne}${t}`, {
            method: e,
            credentials: `include`,
            headers: {
                "Content-Type": `application/json`,
                "X-CSRFToken": Pe(),
                Accept: `application/json`
            },
            body: n == null ? void 0 : JSON.stringify(n)
        }),
        a = await i.json().catch(() => ({}));
    return i.ok || Ie(t, e, i, a), r ? r.parse(a.data) : a.data
}

function Le(e, t) {
    let n = t ? `?cycle=${t}` : ``;
    return `${Ne}/${J(e)}/results/export/${n}`
}

function Re(e, t, n) {
    let r = new URLSearchParams({
        fmt: t
    });
    return n && r.set(`cycle`, String(n)), `${Ne}/${J(e)}/results/report/export/?${r}`
}

function ze() {
    return o({
        queryKey: [`surveys`, `mine`],
        queryFn: () => Y(`/me/`, le),
        staleTime: 6e4
    })
}

function Be(e) {
    return o({
        queryKey: [`surveys`, `respond`, e],
        queryFn: () => Y(`/me/${J(e)}/`, se),
        enabled: !!e,
        staleTime: 1 / 0,
        refetchOnWindowFocus: !1
    })
}

function Ve(e) {
    return s({
        mutationFn: t => X(`POST`, `/me/${J(e)}/answer/`, t)
    })
}

function He(e) {
    let t = a();
    return s({
        mutationFn: t => X(`POST`, `/me/${J(e)}/submit/`, t, ue),
        onSuccess: () => {
            t.invalidateQueries({
                queryKey: [`surveys`, `mine`]
            }), t.invalidateQueries({
                queryKey: [`surveys`, `respond`, e]
            })
        }
    })
}

function Ue(e) {
    let t = new URLSearchParams;
    e ? .page && e.page > 1 && t.set(`page`, String(e.page)), e ? .pageSize && t.set(`page_size`, String(e.pageSize)), e ? .q && t.set(`q`, e.q), e ? .status && t.set(`status`, e.status), e ? .ordering && t.set(`ordering`, e.ordering);
    let n = t.toString();
    return o({
        queryKey: [`surveys`, `list`, n],
        queryFn: () => Y(`/${n?`?${n}`:``}`, W),
        staleTime: 3e4,
        placeholderData: e => e,
        refetchOnWindowFocus: `always`
    })
}

function We(e) {
    return o({
        queryKey: [`surveys`, `detail`, e],
        queryFn: () => Y(`/${J(e)}/`, U),
        enabled: !!e,
        refetchOnWindowFocus: `always`
    })
}

function Ge() {
    return o({
        queryKey: [`surveys`, `templates`],
        queryFn: () => Y(`/templates/`, G),
        staleTime: 60 * 6e4
    })
}

function Ke() {
    let e = a();
    return s({
        mutationFn: e => X(`POST`, `/`, e, U),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`surveys`, `list`]
        })
    })
}

function qe(e) {
    let t = a();
    return s({
        mutationFn: t => X(`PATCH`, `/${J(e)}/`, t, U),
        onSuccess: n => {
            t.setQueryData([`surveys`, `detail`, e], n), t.invalidateQueries({
                queryKey: [`surveys`, `list`]
            }), t.invalidateQueries({
                queryKey: [`surveys`, `audience`, e]
            })
        }
    })
}

function Je(e) {
    let t = a();
    return s({
        mutationFn: t => X(`POST`, `/${J(e)}/apply-template/`, t, U),
        onSuccess: n => {
            t.setQueryData([`surveys`, `detail`, e], n), t.invalidateQueries({
                queryKey: [`surveys`, `list`]
            })
        }
    })
}

function Ye(e) {
    let t = a();
    return s({
        mutationFn: t => X(`PUT`, `/${J(e)}/questions/`, t, K),
        onSuccess: () => t.invalidateQueries({
            queryKey: [`surveys`, `detail`, e]
        })
    })
}

function Xe(e) {
    return s({
        mutationFn: () => X(`POST`, `/${J(e)}/test-send/`, void 0)
    })
}

function Ze(e) {
    let t = a();
    return s({
        mutationFn: t => X(`POST`, `/${J(e)}/status/`, {
            status: t
        }, re),
        onSuccess: () => {
            t.invalidateQueries({
                queryKey: [`surveys`, `detail`, e]
            }), t.invalidateQueries({
                queryKey: [`surveys`, `list`]
            }), t.invalidateQueries({
                queryKey: [`surveys`, `results`]
            })
        }
    })
}

function Qe(e) {
    return o({
        queryKey: [`surveys`, `audience`, e],
        queryFn: () => Y(`/${J(e)}/audience/`, ie),
        enabled: !!e
    })
}

function $e(e) {
    let t = a();
    return s({
        mutationFn: t => X(`PUT`, `/${J(e)}/audience/`, t, ie),
        onSuccess: n => t.setQueryData([`surveys`, `audience`, e], n)
    })
}

function et(e) {
    return s({
        mutationFn: t => X(`POST`, `/${J(e)}/audience/preview/`, t, ae)
    })
}

function tt(e) {
    let t = a();
    return s({
        mutationFn: () => X(`POST`, `/${J(e)}/launch/`, void 0, oe),
        onSuccess: () => {
            t.invalidateQueries({
                queryKey: [`surveys`, `detail`, e]
            }), t.invalidateQueries({
                queryKey: [`surveys`, `list`]
            }), t.invalidateQueries({
                queryKey: [`surveys`, `results`]
            })
        }
    })
}

function nt(e) {
    return s({
        mutationFn: () => X(`POST`, `/${J(e)}/remind/`)
    })
}
var Z = r();

function rt() {
    let {
        data: e,
        isLoading: t
    } = ze();
    if (t) return (0, Z.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, Z.jsx)(p, {
            h: 20,
            w: 160
        }), (0, Z.jsx)(p, {
            h: 64,
            style: {
                marginTop: 12
            }
        })]
    });
    let n = e ? .pending ? ? [],
        r = e ? .completed ? ? [];
    return n.length === 0 && r.length === 0 ? (0, Z.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, Z.jsx)(`div`, {
            className: `p2-card-title`,
            children: `No surveys yet`
        }), (0, Z.jsx)(`p`, {
            className: `p2-note`,
            children: `When someone asks for your feedback, it will show up here.`
        })]
    }) : (0, Z.jsxs)(`div`, {
        className: `flex flex-col gap-4`,
        children: [n.length > 0 ? (0, Z.jsxs)(`section`, {
            children: [(0, Z.jsxs)(`h2`, {
                className: `p2-card-title`,
                children: [`Waiting for you (`, n.length, `)`]
            }), (0, Z.jsx)(`div`, {
                className: `flex flex-col gap-2`,
                children: n.map(e => (0, Z.jsx)(it, {
                    row: e
                }, e.token))
            })]
        }) : null, r.length > 0 ? (0, Z.jsxs)(`section`, {
            children: [(0, Z.jsx)(`h2`, {
                className: `p2-card-title`,
                children: `Completed`
            }), (0, Z.jsx)(`div`, {
                className: `flex flex-col gap-2`,
                children: r.map(e => (0, Z.jsx)(it, {
                    row: e,
                    done: !0
                }, e.token))
            })]
        }) : null]
    })
}

function it({
    row: e,
    done: t
}) {
    let r = (0, Z.jsxs)(`div`, {
        className: `p2-card flex items-center justify-between gap-3`,
        children: [(0, Z.jsxs)(`div`, {
            className: `min-w-0`,
            children: [(0, Z.jsxs)(`div`, {
                className: `flex items-center gap-2`,
                children: [(0, Z.jsx)(`span`, {
                    className: `truncate text-sm font-semibold`,
                    children: e.title
                }), e.anonymity_mode === `ANONYMOUS` || e.anonymity_mode === `CONFIDENTIAL` ? (0, Z.jsx)(`span`, {
                    className: `p2-pill muted`,
                    children: e.anonymity_mode === `ANONYMOUS` ? `Anonymous` : `Confidential`
                }) : null, e.is_overdue && !t ? (0, Z.jsx)(`span`, {
                    className: `p2-pill warn`,
                    children: `Overdue`
                }) : null]
            }), e.description ? (0, Z.jsx)(`p`, {
                className: `mt-0.5 truncate p2-note`,
                children: e.description
            }) : null, e.due_at ? (0, Z.jsxs)(`p`, {
                className: `mt-0.5 p2-note`,
                children: [t ? `Closed` : `Open until`, ` `, new Date(e.due_at).toLocaleDateString()]
            }) : null]
        }), t ? (0, Z.jsx)(`span`, {
            className: `shrink-0 text-xs text-[var(--ink-muted)]`,
            children: `Submitted`
        }) : (0, Z.jsx)(`span`, {
            className: `shrink-0 text-xs font-semibold text-[var(--accent)]`,
            children: `Answer →`
        })]
    });
    return t ? r : (0, Z.jsx)(n, {
        to: `/surveys/respond/$token`,
        params: {
            token: e.token
        },
        children: r
    })
}
var at = /[\u0000-\u001F\u007F]/g;

function ot(e) {
    if (!e) return null;
    let t = e.replace(at, ``).trim();
    if (t === `` || t.replace(/\\/g, `/`).startsWith(`//`)) return null;
    try {
        let e = new URL(t, window.location.origin);
        return e.protocol !== `http:` && e.protocol !== `https:` || e.origin !== window.location.origin ? null : t
    } catch {
        return null
    }
}
var Q = e(t(), 1),
    st = Symbol(`unanswered`);

function ct(e, t) {
    if (!t || !(t in e)) return st;
    let n = e[t];
    return n == null || n === `` || Array.isArray(n) && n.length === 0 ? st : n
}

function lt(e) {
    if (typeof e == `boolean`) return null;
    if (typeof e == `number`) return Number.isFinite(e) ? e : null;
    if (typeof e == `string`) {
        if (e.trim() === ``) return null;
        let t = Number(e);
        return Number.isFinite(t) ? t : null
    }
    return null
}

function ut(e) {
    return typeof e == `boolean` ? e ? `True` : `False` : e == null ? `None` : String(e)
}

function dt(e, t) {
    if (Array.isArray(e)) return e.length === 1 && dt(e[0], t);
    let n = lt(e),
        r = lt(t);
    return n !== null && r !== null ? n === r : ut(e) === ut(t)
}

function ft(e, t) {
    return Array.isArray(e) ? e.some(e => dt(e, t)) : !1
}

function pt(e, t) {
    let n = e.operator,
        r = e.value,
        i = ct(t, e.question);
    if (n === `is_answered`) return i !== st;
    if (n === `is_not_answered`) return i === st;
    if (i === st) return !1;
    if (n === `equals`) return dt(i, r);
    if (n === `not_equals`) return !dt(i, r);
    if (n === `in` || n === `not_in`) {
        let e = Array.isArray(r) ? r : [],
            t = Array.isArray(i) ? i.some(t => ft(e, t)) : ft(e, i);
        return n === `in` ? t : !t
    }
    if (n === `contains`) return Array.isArray(i) ? ft(i, r) : ut(i).includes(ut(r));
    let a = lt(i),
        o = lt(r);
    return a === null || o === null ? !1 : n === `gt` ? a > o : n === `gte` ? a >= o : n === `lt` ? a < o : n === `lte` ? a <= o : !1
}

function mt(e, t) {
    if (!e) return !0;
    let n = e.conditions ? ? [];
    return n.length === 0 ? !0 : e.op === `OR` ? n.some(e => pt(e, t)) : n.every(e => pt(e, t))
}

function ht(e, t) {
    let n = e.logic ? .display_if;
    return n ? mt(n, t) : !0
}

function gt(e, t, n = []) {
    let r = new Map;
    for (let e of n) {
        if (!e.source_question) continue;
        let t = r.get(e.source_question) ? ? [];
        t.push(e), r.set(e.source_question, t)
    }
    for (let e of r.values()) e.sort((e, t) => (e.order ? ? 0) - (t.order ? ? 0));
    let i = new Map(e.map((e, t) => [e.id, t])),
        a = [],
        o = e.length * 2 + 10,
        s = 0,
        c = 0;
    for (; s < e.length && (c += 1, !(c > o));) {
        let n = e[s];
        if (!ht(n, t)) {
            s += 1;
            continue
        }
        a.push(n.id);
        let o = !1;
        for (let e of r.get(n.id) ? ? [])
            if (mt(e.conditions, t)) {
                if (e.action === `END`) return a;
                if (e.action === `SKIP_TO`) {
                    let t = e.target_question ? i.get(e.target_question) : void 0;
                    if (t === void 0 || t <= s) continue;
                    s = t, o = !0;
                    break
                }
            }
        o || (s += 1)
    }
    return a
}

function _t(e) {
    return e.flatMap(e => e.questions)
}

function vt(e, t, n = []) {
    let r = _t(e),
        i = new Set(gt(r, t, n));
    return r.filter(e => e.type !== `section` && e.is_required && i.has(e.id)).filter(e => ct(t, e.id) === st).map(e => e.id)
}

function yt(e, t, n) {
    return n ? e.flatMap(e => e.questions).filter(e => t.has(e.id)).map(e => [e]) : e.map(e => e.questions.filter(e => t.has(e.id))).filter(e => e.length > 0)
}

function bt(e, t, n = [], r = !1) {
    let i = _t(e),
        a = yt(e, new Set(gt(i, t, n)), r);
    if (a.length === 0) return 0;
    let o = e => {
            let n = t[e.id];
            return !(n == null || n === `` || Array.isArray(n) && n.length === 0)
        },
        s = a.findIndex(e => e.some(e => e.type !== `section` && !o(e)));
    return s === -1 ? a.length - 1 : s
}
var xt = /^[^@\s]+@[^@\s.]+\.[^@\s]+$/,
    St = /^\+?[\d\s\-().]{6,20}$/;

function Ct(e, t) {
    if (typeof t != `string` || t.trim() === ``) return null;
    let n = t.trim();
    if (e.type === `email` && !xt.test(n)) return `Enter a full email address, like name@company.com.`;
    if (e.type === `phone`) {
        let e = (n.match(/\d/g) ? ? []).length;
        if (!St.test(n) || e < 6) return `Enter a phone number with at least six digits.`
    }
    return null
}

function wt(e) {
    let t = e.replace(/^answer to [^:]+:\s*/i, ``).trim();
    return t ? t.charAt(0).toUpperCase() + t.slice(1) : e
}
var Tt = `that`,
    Et = /\{\{\s*([a-zA-Z0-9_]+)\.([a-zA-Z0-9_]+)\s*\}\}/g;

function Dt(e, t, n) {
    if (e === `employee`) return n.employee ? .[t] || `that`;
    if (t !== `answer`) return Tt;
    let r = n.answers ? .[e];
    return r == null || r === `` ? Tt : Array.isArray(r) ? r.length ? r.map(String).join(`, `) : Tt : typeof r == `object` ? Tt : String(r)
}

function Ot(e, t) {
    return !e || !e.includes(`{{`) ? e ? ? `` : e.replace(Et, (e, n, r) => Dt(n, r, t))
}

function kt(e) {
    return (e.config.options ? ? []).map(e => ({
        value: e.value,
        label: e.label || e.value,
        image: e.image
    }))
}

function At(e, t) {
    let n = e.config.scale,
        r = typeof n == `number` && n > 0 ? n : t;
    return Array.from({
        length: r
    }, (e, t) => t + 1)
}
var jt = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    Mt = `sv-pill h-9 min-w-9 text-sm transition-colors`;

function Nt({
    label: e,
    required: t,
    children: n,
    className: r
}) {
    return (0, Z.jsx)(`fieldset`, {
        "aria-label": t ? `${e} (required)` : e,
        className: r,
        style: {
            border: 0,
            minWidth: 0
        },
        children: n
    })
}

function Pt({
    question: e,
    option: t,
    checked: n,
    disabled: r,
    onSelect: i,
    className: a,
    children: o
}) {
    let s = `${e}-${t}`;
    return (0, Z.jsxs)(`span`, {
        className: `sv-pill-wrap`,
        children: [(0, Z.jsx)(`input`, {
            type: `radio`,
            id: s,
            name: e,
            className: `sv-pill-input`,
            checked: n,
            disabled: r,
            onChange: i
        }), (0, Z.jsx)(`label`, {
            htmlFor: s,
            className: m(Mt, a),
            children: o
        })]
    })
}

function Ft({
    question: e,
    value: t,
    onChange: n,
    disabled: r,
    invalid: i,
    problem: a,
    piping: o
}) {
    let s = !!(i || a),
        c = `${(0,Q.useId)()}${e.id}`,
        {
            type: u,
            config: p
        } = e,
        h = o ? ? {},
        g = Ot(e.title, h),
        _ = Ot(e.help_text, h);
    if (u === `section`) return (0, Z.jsxs)(`div`, {
        className: `pt-4`,
        children: [(0, Z.jsx)(`h3`, {
            className: `text-[13px] font-extrabold tracking-tight text-[var(--ink)]`,
            children: g
        }), _ ? (0, Z.jsx)(`p`, {
            className: `mt-1 text-xs text-[var(--ink-muted)]`,
            children: _
        }) : null]
    });
    let v = (() => {
        switch (u) {
            case `single_choice`:
                return (0, Z.jsx)(`div`, {
                    role: `radiogroup`,
                    "aria-label": g,
                    "aria-required": e.is_required || void 0,
                    className: `flex flex-col gap-2`,
                    children: kt(e).map(e => (0, Z.jsxs)(`label`, {
                        className: `flex items-center gap-2 text-sm`,
                        children: [(0, Z.jsx)(`input`, {
                            type: `radio`,
                            name: c,
                            value: e.value,
                            checked: String(t ? ? ``) === e.value,
                            disabled: r,
                            onChange: () => n(e.value)
                        }), (0, Z.jsx)(`span`, {
                            children: e.label
                        })]
                    }, e.value))
                });
            case `multi_choice`:
                {
                    let i = Array.isArray(t) ? t.map(String) : [];
                    return (0, Z.jsx)(`div`, {
                        className: `flex flex-col gap-2`,
                        children: kt(e).map(e => (0, Z.jsx)(d, {
                            id: `${c}-${e.value}`,
                            label: e.label,
                            disabled: r,
                            checked: i.includes(e.value),
                            onCheckedChange: t => n(t === !0 ? [...i, e.value] : i.filter(t => t !== e.value))
                        }, e.value))
                    })
                }
            case `dropdown`:
                return (0, Z.jsx)(l, {
                    options: kt(e),
                    value: t == null ? void 0 : String(t),
                    onValueChange: e => n(e),
                    disabled: r,
                    placeholder: `Select an option`
                });
            case `short_text`:
                return (0, Z.jsx)(f, {
                    value: typeof t == `string` ? t : ``,
                    maxLength: p.max_length,
                    disabled: r,
                    onChange: e => n(e.target.value)
                });
            case `long_text`:
                {
                    let e = typeof t == `string` ? t : ``,
                        i = p.max_length;
                    return (0, Z.jsxs)(`div`, {
                        children: [(0, Z.jsx)(`textarea`, {
                            className: `w-full min-h-24 rounded-[var(--r-sm)] border border-[var(--edge-soft)] bg-[var(--glass)] p-2 text-sm`,
                            value: e,
                            maxLength: i,
                            disabled: r,
                            onChange: e => n(e.target.value)
                        }), i ? (0, Z.jsxs)(`div`, {
                            className: `mt-1 text-right text-[11px] text-[var(--ink-muted)]`,
                            children: [e.length, `/`, i]
                        }) : null]
                    })
                }
            case `number`:
                return (0, Z.jsx)(f, {
                    type: `number`,
                    value: typeof t == `number` ? String(t) : ``,
                    disabled: r,
                    onChange: e => n(e.target.value === `` ? null : Number(e.target.value))
                });
            case `date`:
                return (0, Z.jsx)(f, {
                    type: `date`,
                    value: typeof t == `string` ? t : ``,
                    disabled: r,
                    onChange: e => n(e.target.value || null)
                });
            case `rating`:
                return (0, Z.jsxs)(Nt, {
                    label: g,
                    required: e.is_required,
                    className: `flex flex-wrap gap-1.5`,
                    children: [At(e, 5).map(e => (0, Z.jsx)(Pt, {
                        question: c,
                        option: String(e),
                        checked: Number(t) === e,
                        disabled: r,
                        onSelect: () => n(e),
                        children: e
                    }, e)), p.na_option ? (0, Z.jsx)(Pt, {
                        question: c,
                        option: `na`,
                        checked: t === `N/A`,
                        disabled: r,
                        onSelect: () => n(`N/A`),
                        children: `N/A`
                    }) : null]
                });
            case `likert`:
                {
                    let i = At(e, 5),
                        a = p.labels ? ? [];
                    return (0, Z.jsxs)(Nt, {
                        label: g,
                        required: e.is_required,
                        className: `flex flex-wrap gap-1.5`,
                        children: [i.map(e => (0, Z.jsx)(Pt, {
                            question: c,
                            option: String(e),
                            checked: Number(t) === e,
                            disabled: r,
                            onSelect: () => n(e),
                            children: a[e - 1] ? ? e
                        }, e)), p.na_option ? (0, Z.jsx)(Pt, {
                            question: c,
                            option: `na`,
                            checked: t === `N/A`,
                            disabled: r,
                            onSelect: () => n(`N/A`),
                            children: `N/A`
                        }) : null]
                    })
                }
            case `nps`:
                return (0, Z.jsxs)(`div`, {
                    children: [(0, Z.jsx)(Nt, {
                        label: g,
                        required: e.is_required,
                        className: `flex flex-wrap gap-1.5`,
                        children: jt.map(e => (0, Z.jsx)(Pt, {
                            question: c,
                            option: String(e),
                            checked: Number(t) === e,
                            disabled: r,
                            onSelect: () => n(e),
                            children: e
                        }, e))
                    }), (0, Z.jsxs)(`div`, {
                        className: `mt-1 flex justify-between text-[11px] text-[var(--ink-muted)]`,
                        children: [(0, Z.jsx)(`span`, {
                            children: `Not at all likely`
                        }), (0, Z.jsx)(`span`, {
                            children: `Extremely likely`
                        })]
                    })]
                });
            case `yes_no`:
                return (0, Z.jsx)(Nt, {
                    label: g,
                    required: e.is_required,
                    className: `flex gap-1.5`,
                    children: [`yes`, `no`].map(e => (0, Z.jsx)(Pt, {
                        question: c,
                        option: e,
                        checked: t === e,
                        disabled: r,
                        onSelect: () => n(e),
                        className: `capitalize`,
                        children: e
                    }, e))
                });
            case `matrix_single`:
            case `matrix_multi`:
                {
                    let i = u === `matrix_multi`,
                        a = p.rows ? ? [],
                        o = kt(e),
                        s = t && typeof t == `object` && !Array.isArray(t) ? t : {},
                        l = new Set(p.required_rows ? ? []),
                        d = (e, t) => {
                            if (!i) {
                                n({ ...s,
                                    [e]: t
                                });
                                return
                            }
                            let r = Array.isArray(s[e]) ? s[e] : [],
                                a = r.includes(t) ? r.filter(e => e !== t) : [...r, t];
                            n({ ...s,
                                [e]: a
                            })
                        },
                        f = (e, t) => {
                            let n = s[e];
                            return i ? Array.isArray(n) && n.includes(t) : String(n ? ? ``) === t
                        };
                    return (0, Z.jsx)(`div`, {
                        className: `overflow-x-auto`,
                        children: (0, Z.jsxs)(`table`, {
                            className: `w-full border-collapse text-sm`,
                            children: [(0, Z.jsx)(`thead`, {
                                children: (0, Z.jsxs)(`tr`, {
                                    children: [(0, Z.jsx)(`th`, {
                                        className: `p-2 text-left text-xs font-bold text-[var(--ink-muted)]`
                                    }), o.map(e => (0, Z.jsx)(`th`, {
                                        scope: `col`,
                                        className: `p-2 text-center text-xs font-bold text-[var(--ink-muted)]`,
                                        children: e.label || e.value
                                    }, e.value)), p.na_option ? (0, Z.jsx)(`th`, {
                                        scope: `col`,
                                        className: `p-2 text-center text-xs font-bold text-[var(--ink-muted)]`,
                                        children: `N/A`
                                    }) : null]
                                })
                            }), (0, Z.jsx)(`tbody`, {
                                children: a.map(e => (0, Z.jsxs)(`tr`, {
                                    className: `border-t border-[var(--edge-soft)]`,
                                    children: [(0, Z.jsxs)(`th`, {
                                        scope: `row`,
                                        className: `p-2 text-left text-sm font-medium`,
                                        children: [e.label || e.value, l.has(e.value) ? (0, Z.jsx)(`span`, {
                                            "aria-hidden": !0,
                                            className: `text-[var(--danger)]`,
                                            children: ` *`
                                        }) : null]
                                    }), o.map(t => (0, Z.jsx)(`td`, {
                                        className: `p-2 text-center`,
                                        children: (0, Z.jsx)(`input`, {
                                            type: i ? `checkbox` : `radio`,
                                            name: `${c}-${e.value}`,
                                            disabled: r,
                                            checked: f(e.value, t.value),
                                            "aria-label": `${e.label||e.value}: ${t.label||t.value}`,
                                            onChange: () => d(e.value, t.value)
                                        })
                                    }, t.value)), p.na_option ? (0, Z.jsx)(`td`, {
                                        className: `p-2 text-center`,
                                        children: (0, Z.jsx)(`input`, {
                                            type: i ? `checkbox` : `radio`,
                                            name: `${c}-${e.value}`,
                                            disabled: r,
                                            checked: String(s[e.value] ? ? ``) === `N/A`,
                                            "aria-label": `${e.label||e.value}: not applicable`,
                                            onChange: () => n({ ...s,
                                                [e.value]: `N/A`
                                            })
                                        })
                                    }) : null]
                                }, e.value))
                            })]
                        })
                    })
                }
            case `ranking`:
                {
                    let i = Array.isArray(t) ? t : [],
                        a = e => n(i.includes(e) ? i.filter(t => t !== e) : [...i, e]);
                    return (0, Z.jsxs)(`div`, {
                        className: `flex flex-col gap-2`,
                        children: [kt(e).map(e => {
                            let t = i.indexOf(e.value);
                            return (0, Z.jsxs)(`button`, {
                                type: `button`,
                                disabled: r,
                                "aria-pressed": t >= 0,
                                className: m(`flex items-center gap-2 rounded-lg border px-3 py-2 text-left text-sm transition-colors disabled:opacity-50`, t >= 0 ? `border-[var(--accent)] bg-[var(--glass-soft)]` : `border-[var(--edge-soft)]`),
                                onClick: () => a(e.value),
                                children: [(0, Z.jsx)(`span`, {
                                    "aria-hidden": !0,
                                    className: `inline-flex h-6 w-6 items-center justify-center rounded-full border border-[var(--edge-soft)] text-xs font-bold`,
                                    children: t >= 0 ? t + 1 : ``
                                }), e.label || e.value]
                            }, e.value)
                        }), (0, Z.jsx)(`p`, {
                            className: `text-xs text-[var(--ink-muted)]`,
                            children: i.length === 0 ? `Tap in the order you would put them.` : `Ranked ${i.length} of ${kt(e).length}. Tap again to remove.`
                        })]
                    })
                }
            case `slider`:
                {
                    let e = p.min_value ? ? 0,
                        i = p.max_value ? ? 10,
                        a = p.slider_step ? ? 1,
                        o = t === `` || t == null ? null : Number(t),
                        s = p.labels ? ? [];
                    return (0, Z.jsxs)(`div`, {
                        className: `flex flex-col gap-1.5`,
                        children: [(0, Z.jsx)(`input`, {
                            type: `range`,
                            min: e,
                            max: i,
                            step: a,
                            disabled: r,
                            value: o ? ? e,
                            "aria-label": g,
                            "aria-valuetext": o === null ? `not answered` : String(o),
                            onChange: e => n(Number(e.target.value))
                        }), (0, Z.jsxs)(`div`, {
                            className: `flex justify-between text-xs text-[var(--ink-muted)]`,
                            children: [(0, Z.jsx)(`span`, {
                                children: s[0] ? ? e
                            }), (0, Z.jsx)(`span`, {
                                className: `font-bold text-[var(--ink)]`,
                                children: o === null ? `Not answered yet` : o
                            }), (0, Z.jsx)(`span`, {
                                children: s[1] ? ? i
                            })]
                        })]
                    })
                }
            case `email`:
                return (0, Z.jsx)(f, {
                    type: `email`,
                    inputMode: `email`,
                    autoComplete: `email`,
                    disabled: r,
                    value: typeof t == `string` ? t : ``,
                    placeholder: p.placeholder ? ? `you@company.com`,
                    "aria-label": g,
                    "aria-invalid": s || void 0,
                    onChange: e => n(e.target.value)
                });
            case `phone`:
                return (0, Z.jsx)(f, {
                    type: `tel`,
                    inputMode: `tel`,
                    autoComplete: `tel`,
                    disabled: r,
                    value: typeof t == `string` ? t : ``,
                    placeholder: p.placeholder ? ? `+91 98765 43210`,
                    "aria-label": g,
                    "aria-invalid": s || void 0,
                    onChange: e => n(e.target.value)
                });
            case `time`:
                return (0, Z.jsx)(f, {
                    type: `time`,
                    disabled: r,
                    value: typeof t == `string` ? t : ``,
                    "aria-label": g,
                    "aria-invalid": s || void 0,
                    onChange: e => n(e.target.value)
                });
            case `file`:
                return (0, Z.jsx)(`p`, {
                    className: `text-xs text-[var(--ink-muted)]`,
                    children: `File upload is not available in this build yet.`
                });
            case `image_choice`:
                {
                    let i = String(t ? ? ``);
                    return (0, Z.jsx)(`div`, {
                        role: `radiogroup`,
                        "aria-label": g,
                        className: `flex flex-wrap gap-3`,
                        children: kt(e).map(e => {
                            let t = i === e.value;
                            return (0, Z.jsxs)(`button`, {
                                type: `button`,
                                role: `radio`,
                                "aria-checked": t,
                                disabled: r,
                                className: m(`flex w-36 flex-col overflow-hidden rounded-lg border text-left transition-colors disabled:opacity-50`, t ? `border-[var(--accent)]` : `border-[var(--edge-soft)]`),
                                onClick: () => n(e.value),
                                children: [e.image ? (0, Z.jsx)(`img`, {
                                    src: e.image,
                                    alt: ``,
                                    className: `h-24 w-full object-cover`
                                }) : null, (0, Z.jsx)(`span`, {
                                    className: `px-2 py-1.5 text-sm`,
                                    children: e.label || e.value
                                })]
                            }, e.value)
                        })
                    })
                }
            case `constant_sum`:
                {
                    let i = t && typeof t == `object` && !Array.isArray(t) ? t : {},
                        a = p.total ? ? 100,
                        o = Object.values(i).reduce((e, t) => e + (Number(t) || 0), 0),
                        s = o === a;
                    return (0, Z.jsxs)(`div`, {
                        className: `flex flex-col gap-2`,
                        children: [kt(e).map(e => (0, Z.jsxs)(`div`, {
                            className: `flex items-center gap-3 text-sm`,
                            children: [(0, Z.jsx)(`label`, {
                                htmlFor: `${c}-${e.value}-points`,
                                className: `flex-1`,
                                children: e.label || e.value
                            }), (0, Z.jsx)(`span`, {
                                style: {
                                    width: 96,
                                    flex: `none`
                                },
                                children: (0, Z.jsx)(f, {
                                    id: `${c}-${e.value}-points`,
                                    type: `number`,
                                    min: 0,
                                    disabled: r,
                                    value: i[e.value] ? ? ``,
                                    "aria-label": `${e.label||e.value} points`,
                                    onChange: t => n({ ...i,
                                        [e.value]: t.target.value === `` ? 0 : Number(t.target.value)
                                    })
                                })
                            })]
                        }, e.value)), (0, Z.jsxs)(`p`, {
                            className: m(`text-xs`, s ? `text-[var(--ink-muted)]` : `text-[var(--danger)]`),
                            role: `status`,
                            children: [o, ` of `, a, ` points allocated`, s ? `` : ` — ${a-o>0?`${a-o} left`:`${o-a} too many`}`]
                        })]
                    })
                }
            case `location`:
                {
                    let e = t ? ? null;
                    return (0, Z.jsxs)(`div`, {
                        className: `flex flex-col gap-2`,
                        children: [(0, Z.jsx)(`button`, {
                            type: `button`,
                            disabled: r,
                            className: m(Mt, `w-fit px-3`, `disabled:opacity-50`),
                            onClick: () => navigator.geolocation ? .getCurrentPosition(e => n({
                                lat: e.coords.latitude,
                                lng: e.coords.longitude,
                                accuracy: e.coords.accuracy,
                                consent: !0
                            }), () => n(null)),
                            children: e ? .lat ? `Update my location` : `Share my location`
                        }), (0, Z.jsx)(`p`, {
                            className: `text-xs text-[var(--ink-muted)]`,
                            children: e ? .lat ? `Recorded: ${e.lat.toFixed(4)}, ${e.lng?.toFixed(4)}` : `Nothing is recorded unless you agree when your browser asks.`
                        })]
                    })
                }
            case `signature`:
            case `employee_picker`:
                return (0, Z.jsx)(`p`, {
                    className: `text-xs text-[var(--ink-muted)]`,
                    children: u === `signature` ? `Signature capture is not available in this build yet.` : `Choosing a colleague is not available in this build yet.`
                });
            default:
                return (0, Z.jsxs)(`p`, {
                    className: `text-xs text-[var(--danger)]`,
                    children: [`This question type (`, String(u), `) is not supported by this version of the dashboard.`]
                })
        }
    })();
    return (0, Z.jsxs)(`div`, {
        className: `py-3`,
        "data-question-id": e.id,
        "data-question-type": u,
        children: [(0, Z.jsxs)(`div`, {
            className: `mb-1.5 flex items-baseline gap-1`,
            children: [(0, Z.jsx)(`span`, {
                className: `text-sm font-semibold text-[var(--ink)]`,
                children: g
            }), e.is_required ? (0, Z.jsx)(`span`, {
                "aria-hidden": !0,
                className: `text-[var(--danger)]`,
                children: `*`
            }) : null]
        }), _ ? (0, Z.jsx)(`p`, {
            className: `mb-2 text-xs text-[var(--ink-muted)]`,
            children: _
        }) : null, v, s ? (0, Z.jsx)(`p`, {
            role: `alert`,
            className: `mt-1.5 text-xs text-[var(--danger)]`,
            children: a || `This question needs an answer.`
        }) : null]
    })
}
var It = 600;

function Lt({
    token: e,
    header: t,
    renderDone: n,
    onDone: r,
    compact: i = !1
}) {
    let {
        data: a,
        isLoading: o,
        error: s,
        refetch: c
    } = Be(e), l = Ve(e), u = He(e), [d, f] = (0, Q.useState)({}), [m, g] = (0, Q.useState)(0), [_, v] = (0, Q.useState)(!1), [y, b] = (0, Q.useState)(!1), [x, S] = (0, Q.useState)(null), C = (0, Q.useRef)(null), [w, T] = (0, Q.useState)(null), E = (0, Q.useRef)(Date.now()), D = (0, Q.useRef)({}), [O, k] = (0, Q.useState)({}), [A, ee] = (0, Q.useState)(!1), j = (0, Q.useRef)(!1);
    (0, Q.useEffect)(() => {
        if (!a || j.current) return;
        j.current = !0;
        let e = a.answers;
        f(e), g(bt(a.pages, e, a.logic_rules, a.display_mode === `ONE_PER_SCREEN`))
    }, [a]), (0, Q.useEffect)(() => () => {
        for (let e of Object.values(D.current)) clearTimeout(e)
    }, []);
    let M = (0, Q.useCallback)(async e => {
            let {
                data: t
            } = await c();
            if (!t) return;
            let n = new Set(t.pages.flatMap(e => e.questions.map(e => e.id)));
            if (n.has(e)) return;
            let r = e => Object.fromEntries(Object.entries(e).filter(([e]) => n.has(e)));
            for (let e of Object.keys(D.current)) n.has(e) || (clearTimeout(D.current[e]), delete D.current[e]);
            f(e => r(e)), k(e => r(e)), ee(!0)
        }, [c]),
        N = (0, Q.useCallback)((e, t) => {
            l.mutate({
                question: e,
                value: t
            }, {
                onError: t => {
                    let n = t instanceof Fe && t.status >= 400 && t.status < 500 ? t.message : null;
                    k(t => ({ ...t,
                        [e]: n
                    })), n !== null && M(e)
                },
                onSuccess: () => {
                    k(t => {
                        if (!(e in t)) return t;
                        let {
                            [e]: n, ...r
                        } = t;
                        return r
                    })
                }
            })
        }, [l, M]),
        P = (0, Q.useMemo)(() => new Map((a ? .pages ? ? []).flatMap(e => e.questions).map(e => [e.id, e])), [a ? .pages]),
        F = (0, Q.useCallback)((e, t) => {
            f(n => ({ ...n,
                [e]: t
            })), clearTimeout(D.current[e]), delete D.current[e];
            let n = P.get(e);
            n && Ct(n, t) || (D.current[e] = setTimeout(() => N(e, t), It))
        }, [N, P]),
        I = a ? .pages ? ? [],
        L = (0, Q.useMemo)(() => _t(I), [I]),
        R = (0, Q.useMemo)(() => new Set(gt(L, d, a ? .logic_rules ? ? [])), [L, d, a ? .logic_rules]),
        z = (0, Q.useMemo)(() => _ ? vt(I, d, a ? .logic_rules ? ? []) : [], [_, I, d, a ? .logic_rules]);
    if ((0, Q.useEffect)(() => {
            x && (C.current ? .querySelector(`[data-question-id="${CSS.escape(x.id)}"]`)) ? .scrollIntoView ? .({
                block: `center`,
                behavior: `smooth`
            })
        }, [x]), o) return (0, Z.jsxs)(Z.Fragment, {
        children: [(0, Z.jsx)(p, {
            h: 24,
            w: `66%`
        }), (0, Z.jsx)(p, {
            h: 96,
            style: {
                marginTop: 16
            }
        })]
    });
    if (s || !a) return (0, Z.jsxs)(Z.Fragment, {
        children: [(0, Z.jsx)(`h2`, {
            className: `text-base font-extrabold`,
            children: `This survey link is not available`
        }), (0, Z.jsx)(`p`, {
            className: `mt-2 text-sm text-[var(--ink-muted)]`,
            children: `The link may have expired, the survey may have closed, or it may have been issued to a different account. Check that you are signed in as the person it was sent to.`
        })]
    });
    if (w || a.already_submitted) return (0, Z.jsx)(Z.Fragment, {
        children: n(w ? ? {
            thank_you: `Thanks — your response has been recorded.`,
            redirect_url: null
        }, {
            title: a.title
        })
    });
    let B = yt(I, R, a.display_mode === `ONE_PER_SCREEN`),
        V = Math.min(m, Math.max(B.length - 1, 0)),
        te = B[V] ? ? [],
        H = V >= B.length - 1,
        ne = Object.entries(O).filter(e => typeof e[1] == `string`),
        re = Object.values(O).some(e => e === null),
        U = e => {
            let t = a.pages.flatMap(e => e.questions).find(t => t.id === e);
            return t ? .title ? `${t.title}: ` : ``
        },
        W = e => {
            let t = O[e.id];
            return typeof t == `string` ? wt(t) : Ct(e, d[e.id])
        },
        G = e => {
            let t = B.findIndex(t => t.some(t => t.id === e));
            t >= 0 && g(t), S(t => ({
                id: e,
                n: (t ? .n ? ? 0) + 1
            }))
        },
        K = e => R.has(e.id) && Ct(e, d[e.id]);
    return (0, Z.jsxs)(Z.Fragment, {
        children: [t ? .({
            title: a.title,
            description: a.description
        }), a.anonymity_promise ? (0, Z.jsx)(`p`, {
            className: `${i?`mt-1`:`mt-4`} rounded-[var(--r-sm)] border border-[var(--edge-soft)] bg-[var(--accent-50)] p-3 text-xs text-[var(--ink)]`,
            "data-testid": `anonymity-promise`,
            children: a.anonymity_promise
        }) : null, a.due_at && !i ? (0, Z.jsxs)(`p`, {
            className: `mt-2 text-[11px] text-[var(--ink-muted)]`,
            children: [`Open until `, new Date(a.due_at).toLocaleString()]
        }) : null, i ? null : (0, Z.jsx)(`div`, {
            className: `mt-4 flex flex-col gap-1.5`,
            children: B.length > 1 ? (0, Z.jsxs)(Z.Fragment, {
                children: [(0, Z.jsx)(`div`, {
                    role: `progressbar`,
                    "aria-valuenow": V + 1,
                    "aria-valuemin": 1,
                    "aria-valuemax": B.length,
                    "aria-label": `Step ${V+1} of ${B.length}`,
                    className: `h-1 w-full overflow-hidden rounded-full bg-[var(--edge-soft)]`,
                    children: (0, Z.jsx)(`div`, {
                        className: `h-full rounded-full bg-[var(--accent)] transition-[width] duration-300`,
                        style: {
                            width: `${(V+1)/B.length*100}%`
                        }
                    })
                }), (0, Z.jsxs)(`div`, {
                    className: `flex items-baseline justify-between gap-3`,
                    children: [(0, Z.jsxs)(`span`, {
                        className: `text-[11px] font-semibold uppercase tracking-wide text-[var(--ink-muted)]`,
                        children: [`Step `, V + 1, ` of `, B.length]
                    }), (0, Z.jsx)(`span`, {
                        className: `text-[11px] text-[var(--ink-muted)]`,
                        children: `Answers save as you go`
                    })]
                })]
            }) : (0, Z.jsx)(`span`, {
                className: `text-[11px] text-[var(--ink-muted)]`,
                children: `Answers save as you go`
            })
        }), (0, Z.jsx)(`div`, {
            ref: C,
            className: `${i?`mt-1`:`mt-2`} divide-y divide-[var(--edge-soft)]`,
            children: te.map(e => (0, Z.jsx)(Ft, {
                question: e,
                value: d[e.id],
                invalid: z.includes(e.id),
                problem: typeof O[e.id] == `string` || y ? W(e) : null,
                onChange: t => F(e.id, t),
                piping: {
                    answers: d,
                    employee: a ? .piping
                }
            }, e.id))
        }), A ? (0, Z.jsx)(`p`, {
            role: `status`,
            className: `mt-3 text-xs text-[var(--ink-muted)]`,
            children: `This survey was changed while you were answering, so the form now shows its current questions. Please check your answers before submitting.`
        }) : null, ne.filter(([e]) => !te.some(t => t.id === e)).map(([e, t]) => (0, Z.jsxs)(`p`, {
            role: `alert`,
            className: `mt-3 text-xs text-[var(--danger)]`,
            children: [U(e), wt(t)]
        }, e)), re ? (0, Z.jsx)(`p`, {
            role: `status`,
            className: `mt-3 text-xs text-[var(--danger)]`,
            children: `Some answers could not be saved. Check your connection — they will be sent again when you submit.`
        }) : null, u.isError ? (0, Z.jsx)(`p`, {
            role: `alert`,
            className: `mt-3 text-xs text-[var(--danger)]`,
            children: u.error ? .message || `This response could not be submitted.`
        }) : null, _ && z.length > 0 ? (0, Z.jsxs)(`p`, {
            role: `alert`,
            className: `mt-3 text-xs text-[var(--danger)]`,
            children: [z.length, ` required question`, z.length === 1 ? `` : `s`, ` still needs an answer.`]
        }) : null, (0, Z.jsxs)(`div`, {
            className: `${i?`mt-3`:`mt-5`} flex items-center justify-between`,
            children: [(0, Z.jsx)(h, {
                variant: `secondary`,
                disabled: V === 0,
                onClick: () => g(V - 1),
                children: `Back`
            }), H ? (0, Z.jsx)(h, {
                onClick: () => {
                    v(!0), b(!0);
                    let e = B.flat().find(K);
                    if (e) {
                        G(e.id);
                        return
                    }
                    let t = vt(I, d, a.logic_rules);
                    if (t.length > 0) {
                        G(t[0]);
                        return
                    }
                    for (let [e, t] of Object.entries(D.current)) clearTimeout(t), typeof O[e] != `string` && N(e, d[e]);
                    u.mutate({
                        duration_seconds: Math.round((Date.now() - E.current) / 1e3)
                    }, {
                        onSuccess: e => {
                            let t = {
                                thank_you: e.thank_you,
                                redirect_url: e.redirect_url
                            };
                            T(t), r ? .(t)
                        }
                    })
                },
                loading: u.isPending,
                children: `Submit`
            }) : (0, Z.jsx)(h, {
                onClick: () => {
                    b(!0);
                    let e = te.find(K);
                    if (e) {
                        G(e.id);
                        return
                    }
                    g(V + 1)
                },
                children: `Next`
            })]
        })]
    })
}

function Rt({
    token: e
}) {
    return (0, Z.jsx)(u, {
        variant: `glass`,
        className: `p-6 mx-auto max-w-2xl`,
        style: {
            width: `100%`,
            maxWidth: 672,
            marginInline: `auto`
        },
        children: (0, Z.jsx)(Lt, {
            token: e,
            header: e => (0, Z.jsxs)(Z.Fragment, {
                children: [(0, Z.jsx)(`h1`, {
                    className: `text-base font-extrabold text-[var(--ink)]`,
                    children: e.title
                }), e.description ? (0, Z.jsx)(`p`, {
                    className: `mt-1 text-sm text-[var(--ink-muted)]`,
                    children: e.description
                }) : null]
            }),
            renderDone: (e, t) => (0, Z.jsxs)(`div`, {
                "data-testid": `survey-done`,
                children: [(0, Z.jsx)(`h1`, {
                    className: `text-base font-extrabold`,
                    children: t.title
                }), (0, Z.jsx)(`p`, {
                    className: `mt-3 text-sm`,
                    children: e.thank_you
                }), e.redirect_url ? (0, Z.jsx)(zt, {
                    url: e.redirect_url
                }) : null]
            })
        })
    })
}

function zt({
    url: e
}) {
    let t = ot(e);
    return t ? (0, Z.jsx)(`a`, {
        className: `mt-4 inline-block text-sm text-[var(--accent)] underline`,
        href: t,
        children: `Continue`
    }) : null
}
var Bt = E([`OPEN`, `IN_PROGRESS`, `DONE`, `DROPPED`]),
    Vt = [`DONE`, `DROPPED`],
    Ht = {
        OPEN: `Open`,
        IN_PROGRESS: `In progress`,
        DONE: `Done`,
        DROPPED: `Dropped`
    },
    Ut = [`OPEN`, `IN_PROGRESS`, `DONE`, `DROPPED`],
    Wt = b({
        uu: S(),
        title: S(),
        description: S().default(``),
        theme: S().default(``),
        status: Bt,
        survey: S(),
        survey_title: S().default(``),
        cycle: y().nullable().default(null),
        linked_question: S().nullable().default(null),
        owner: y().nullable().default(null),
        owner_name: S().nullable().default(null),
        due_date: S().nullable().default(null),
        is_overdue: D().default(!1),
        originating_score: y().nullable().default(null),
        completed_at: S().nullable().default(null),
        created_on: S().nullable().default(null)
    }),
    Gt = b({
        results: T(Wt).default([])
    }),
    Kt = [`surveys`, `actions`];

function qt(e) {
    let t = new URLSearchParams;
    e ? .status && t.set(`status`, e.status), e ? .overdue && t.set(`overdue`, `true`), e ? .survey && t.set(`survey`, e.survey);
    let n = t.toString();
    return o({
        queryKey: [...Kt, n],
        queryFn: () => Y(`/actions/${n?`?${n}`:``}`, Gt)
    })
}

function Jt() {
    let e = a();
    return s({
        mutationFn: e => X(`POST`, `/actions/`, e, Wt),
        onSuccess: () => e.invalidateQueries({
            queryKey: Kt
        })
    })
}

function Yt() {
    let e = a();
    return s({
        mutationFn: ({
            uu: e,
            ...t
        }) => X(`PATCH`, `/actions/${J(e)}/`, t, Wt),
        onSuccess: () => e.invalidateQueries({
            queryKey: Kt
        })
    })
}

function Xt({
    surveyUu: e
}) {
    let [t, n] = (0, Q.useState)(!1), {
        data: r,
        isLoading: i,
        error: a
    } = qt({
        overdue: t || void 0,
        survey: e
    }), o = Yt();
    if (a) return (0, Z.jsx)(`p`, {
        role: `alert`,
        className: `p2-err`,
        children: a.message || `Could not load actions.`
    });
    if (i || !r) return (0, Z.jsx)(p, {
        h: 160
    });
    let s = r.results,
        c = s.filter(e => e.is_overdue).length;
    return (0, Z.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, Z.jsxs)(`div`, {
            className: `p2-card-title`,
            children: [`Actions`, (0, Z.jsxs)(`div`, {
                className: `p2-card-actions`,
                children: [(0, Z.jsxs)(`span`, {
                    className: `p2-count`,
                    children: [s.length, ` total`, c ? ` · ${c} overdue` : ``]
                }), (0, Z.jsxs)(`label`, {
                    className: `flex items-center gap-1.5 text-xs`,
                    children: [(0, Z.jsx)(`input`, {
                        type: `checkbox`,
                        checked: t,
                        onChange: e => n(e.target.checked)
                    }), `Overdue only`]
                })]
            })]
        }), o.error ? (0, Z.jsx)(`p`, {
            role: `alert`,
            className: `p2-err`,
            children: o.error.message
        }) : null, s.length === 0 ? (0, Z.jsx)(`p`, {
            className: `p2-note`,
            children: t ? `Nothing is overdue.` : `No actions yet. Raise one from a result to start tracking what you decided to do about it.`
        }) : (0, Z.jsx)(`div`, {
            className: `grid gap-3 md:grid-cols-2 xl:grid-cols-4`,
            children: Ut.map(e => {
                let t = s.filter(t => t.status === e);
                return (0, Z.jsxs)(`section`, {
                    className: `flex flex-col gap-2`,
                    children: [(0, Z.jsxs)(`h4`, {
                        className: `p2-kpi-lbl`,
                        children: [Ht[e], (0, Z.jsx)(`span`, {
                            className: `ml-1.5 font-normal`,
                            children: t.length
                        })]
                    }), t.map(e => (0, Z.jsx)(Zt, {
                        action: e,
                        busy: o.isPending,
                        onMove: t => o.mutate({
                            uu: e.uu,
                            status: t
                        })
                    }, e.uu))]
                }, e)
            })
        })]
    })
}

function Zt({
    action: e,
    onMove: t,
    busy: n
}) {
    let r = Vt.includes(e.status);
    return (0, Z.jsxs)(`article`, {
        className: m(`p2-preview flex flex-col gap-1.5`, e.is_overdue && `overdue`),
        style: {
            marginTop: 0
        },
        children: [(0, Z.jsx)(`p`, {
            className: `text-sm font-semibold text-[var(--ink)]`,
            children: e.title
        }), e.theme ? (0, Z.jsx)(`p`, {
            className: `p2-note`,
            children: e.theme
        }) : null, (0, Z.jsx)(`p`, {
            className: `p2-note`,
            children: e.survey_title
        }), e.originating_score === null ? null : (0, Z.jsxs)(`p`, {
            className: `text-xs text-[var(--ink-muted)]`,
            children: [`Raised when the score was`, ` `, (0, Z.jsx)(`span`, {
                className: `font-semibold text-[var(--ink)]`,
                children: e.originating_score
            })]
        }), (0, Z.jsxs)(`div`, {
            className: `flex flex-wrap items-center gap-2 text-xs`,
            children: [e.owner_name ? (0, Z.jsx)(`span`, {
                className: `text-[var(--ink-muted)]`,
                children: e.owner_name
            }) : (0, Z.jsx)(`span`, {
                className: `text-[var(--ink-muted)]`,
                children: `Unassigned`
            }), e.due_date ? (0, Z.jsxs)(`span`, {
                className: e.is_overdue ? `font-semibold text-[var(--danger)]` : `text-[var(--ink-muted)]`,
                children: [e.is_overdue ? `Overdue — due ` : `Due `, e.due_date]
            }) : null]
        }), (0, Z.jsxs)(`label`, {
            className: `mt-1 flex items-center gap-1.5 text-xs`,
            children: [(0, Z.jsxs)(`span`, {
                className: `sr-only`,
                children: [`Move “`, e.title, `”`]
            }), (0, Z.jsx)(`select`, {
                value: e.status,
                disabled: n,
                "aria-label": `Status of ${e.title}`,
                onChange: e => t(e.target.value),
                children: Ut.map(e => (0, Z.jsx)(`option`, {
                    value: e,
                    children: Ht[e]
                }, e))
            }), r && e.completed_at ? (0, Z.jsx)(`span`, {
                className: `text-[var(--ink-muted)]`,
                children: e.status === `DONE` ? `Completed` : `Closed`
            }) : null]
        })]
    })
}

function Qt({
    items: e,
    blocker: t,
    ready: n,
    onLaunch: r,
    launching: i = !1,
    label: a = `Launch`,
    onTestSend: o,
    testSending: s = !1,
    fine: c
}) {
    let l = e.filter(e => e.state === `ok`).length,
        u = e.length === 0 ? 0 : Math.round(l / e.length * 100),
        d = l === e.length;
    return (0, Z.jsxs)(`aside`, {
        className: `p2-rail`,
        "aria-label": `Ready to launch?`,
        children: [(0, Z.jsxs)(`div`, {
            className: `p2-rail-hd`,
            children: [(0, Z.jsx)(`div`, {
                className: `p2-ring${d?` done`:``}`,
                style: {
                    "--p2-ring": `${u}%`
                },
                "aria-hidden": `true`,
                children: (0, Z.jsxs)(`span`, {
                    children: [l, `/`, e.length]
                })
            }), (0, Z.jsxs)(`div`, {
                children: [(0, Z.jsx)(`div`, {
                    className: `p2-rail-t`,
                    children: d ? `Ready to launch` : `Ready to launch?`
                }), (0, Z.jsx)(`div`, {
                    className: `p2-rail-s`,
                    children: d ? `Everything is set` : `${e.length-l} thing${e.length-l===1?``:`s`} left`
                })]
            })]
        }), (0, Z.jsx)(`ul`, {
            className: `p2-chk-list`,
            children: e.map(e => (0, Z.jsxs)(`li`, {
                className: `p2-chk ${e.state}`,
                "data-testid": `ready-${e.key}`,
                children: [(0, Z.jsx)(`span`, {
                    className: `p2-chk-ic ${e.state}`,
                    "aria-hidden": `true`,
                    children: e.state === `ok` ? `✓` : e.state === `warn` ? `!` : ``
                }), (0, Z.jsxs)(`span`, {
                    className: `p2-chk-t`,
                    children: [(0, Z.jsx)(`b`, {
                        children: e.label
                    }), (0, Z.jsx)(`small`, {
                        children: e.detail
                    })]
                }), e.onGo ? (0, Z.jsx)(`button`, {
                    type: `button`,
                    className: `p2-linkbtn`,
                    onClick: e.onGo,
                    children: e.goLabel ? ? (e.state === `ok` ? `Edit` : `Fix →`)
                }) : null]
            }, e.key))
        }), (0, Z.jsxs)(`div`, {
            className: `p2-rail-foot`,
            children: [o ? (0, Z.jsx)(h, {
                variant: `secondary`,
                loading: s,
                onClick: o,
                children: `Send me a test`
            }) : null, (0, Z.jsx)(h, {
                className: `p2-launch`,
                disabled: t !== null,
                loading: i,
                onClick: r,
                children: a
            }), (0, Z.jsx)(`p`, {
                className: `p2-rail-say${t?` blocked`:``}`,
                "aria-live": `polite`,
                children: t ? ? n
            }), c ? (0, Z.jsx)(`p`, {
                className: `p2-rail-fine`,
                children: c
            }) : null]
        })]
    })
}

function $t(e) {
    let t = e => String(e).padStart(2, `0`);
    return `${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`
}

function en(e) {
    return e ? $t(new Date(e)) : ``
}

function tn(e) {
    let [t, n, r] = e.split(`-`).map(Number);
    return new Date(t, n - 1, r, 23, 59, 59).toISOString()
}

function nn(e = new Date) {
    return $t(e)
}

function rn(e, t = Date.now()) {
    return e ? new Date(e).getTime() < t : !1
}

function an({
    endAt: e,
    status: t,
    onSave: n
}) {
    let [r, i] = (0, Q.useState)(en(e)), [a, o] = (0, Q.useState)(!1), [s, c] = (0, Q.useState)(null);
    (0, Q.useEffect)(() => i(en(e)), [e]);
    let l = t === `ARCHIVED` || t === `CANCELLED`,
        u = async t => {
            i(t), c(null), o(!0);
            try {
                await n(t ? tn(t) : null)
            } catch (t) {
                c(t.message), i(en(e))
            } finally {
                o(!1)
            }
        },
        d = rn(e),
        p = e ? d ? t === `RUNNING` ? `This date has passed, so answers are no longer taken and the survey closes itself shortly. Pick a later date to keep it open.` : `This date has passed. Pick a later date before reopening.` : `Answers are taken until the end of this day, then the survey closes itself.` : `No end date — it stays open until someone closes it.`;
    return (0, Z.jsxs)(`div`, {
        className: `p2-card p2-enddate`,
        children: [(0, Z.jsx)(`div`, {
            className: `p2-card-title`,
            children: `When it closes`
        }), (0, Z.jsxs)(`div`, {
            className: `p2-enddate-row`,
            children: [(0, Z.jsx)(f, {
                type: `date`,
                label: `Closes on`,
                value: r,
                min: nn(),
                disabled: l || a,
                onChange: e => {
                    e.target.value && u(e.target.value)
                }
            }), r && !l ? (0, Z.jsx)(`button`, {
                type: `button`,
                className: `p2-linkbtn`,
                disabled: a,
                onClick: () => u(``),
                children: `No end date`
            }) : null]
        }), (0, Z.jsx)(`p`, {
            className: `p2-note`,
            children: a ? `Saving…` : p
        }), s ? (0, Z.jsx)(`p`, {
            className: `p2-err`,
            role: `alert`,
            children: s
        }) : null]
    })
}

function on({
    value: e,
    enabled: t,
    blocked: n,
    save: r,
    delay: i = 1200
}) {
    let a = JSON.stringify(e),
        o = (0, Q.useRef)(a),
        s = (0, Q.useRef)(e);
    s.current = e;
    let c = (0, Q.useRef)(r);
    c.current = r;
    let l = (0, Q.useRef)(!1),
        [u, d] = (0, Q.useState)(0),
        [f, p] = (0, Q.useState)({
            kind: `clean`
        }),
        m = (0, Q.useCallback)(async () => {
            if (l.current) return;
            let e = JSON.stringify(s.current);
            l.current = !0, p({
                kind: `saving`
            });
            try {
                await c.current(s.current), o.current = e;
                let t = JSON.stringify(s.current) !== e;
                p(t ? {
                    kind: `saving`
                } : {
                    kind: `saved`
                }), t && d(e => e + 1)
            } catch (e) {
                p({
                    kind: `error`,
                    message: e.message || `Could not save.`
                })
            } finally {
                l.current = !1
            }
        }, []);
    return (0, Q.useEffect)(() => {
        if (!t) return;
        if (a === o.current) {
            p({
                kind: `clean`
            });
            return
        }
        if (n) {
            p({
                kind: `blocked`,
                reason: n
            });
            return
        }
        let e = setTimeout(m, i);
        return () => clearTimeout(e)
    }, [a, t, n, i, m, u]), {
        state: f
    }
}

function sn(e) {
    switch (e.kind) {
        case `clean`:
            return `Saved`;
        case `saving`:
            return `Saving…`;
        case `saved`:
            return `Saved`;
        case `blocked`:
            return e.reason;
        case `error`:
            return e.message
    }
}

function cn({
    state: e
}) {
    let t = e.kind === `blocked` || e.kind === `error`;
    return (0, Z.jsxs)(`span`, {
        className: `p2-save ${e.kind}`,
        role: t ? `alert` : void 0,
        "data-testid": `save-status`,
        children: [e.kind === `saving` ? (0, Z.jsx)(`span`, {
            className: `p2-save-dot`
        }) : null, sn(e)]
    })
}

function ln({
    label: e,
    field: t,
    active: n,
    onSort: r
}) {
    let i = n === t || n === `-${t}`,
        a = n === `-${t}`;
    return (0, Z.jsx)(`th`, {
        "aria-sort": i ? a ? `descending` : `ascending` : `none`,
        children: (0, Z.jsxs)(`button`, {
            type: `button`,
            className: `p2-sorth`,
            onClick: () => r(t),
            children: [e, i ? (0, Z.jsx)(`span`, {
                "aria-hidden": `true`,
                children: a ? ` ↓` : ` ↑`
            }) : null]
        })
    })
}
var un = 4,
    dn = e => `${e.charAt(0)}${e.slice(1).toLowerCase()}`;

function fn({
    heading: e,
    blankLabel: t,
    templates: n,
    busyKey: r,
    onPick: i
}) {
    let a = n.filter(e => e.question_count > 0).slice(0, un),
        o = r !== null;
    return (0, Z.jsxs)(`section`, {
        className: `p2-card p2-gallery-card`,
        "aria-label": e,
        children: [(0, Z.jsx)(`div`, {
            className: `p2-card-title`,
            children: e
        }), (0, Z.jsxs)(`div`, {
            className: `p2-gallery`,
            children: [(0, Z.jsxs)(`button`, {
                type: `button`,
                className: `p2-gtile blank`,
                disabled: o,
                "aria-busy": r === `blank`,
                onClick: () => i(null),
                children: [(0, Z.jsx)(`span`, {
                    className: `p2-gthumb`,
                    "aria-hidden": `true`,
                    children: `+`
                }), (0, Z.jsx)(`b`, {
                    children: t
                }), (0, Z.jsx)(`span`, {
                    children: `Name it and add questions`
                })]
            }), a.map(e => (0, Z.jsxs)(`button`, {
                type: `button`,
                className: `p2-gtile`,
                disabled: o,
                "aria-busy": r === e.key,
                onClick: () => i(e.key),
                children: [(0, Z.jsxs)(`span`, {
                    className: `p2-gthumb`,
                    "aria-hidden": `true`,
                    children: [(0, Z.jsx)(`i`, {}), (0, Z.jsx)(`i`, {}), (0, Z.jsx)(`i`, {})]
                }), (0, Z.jsx)(`b`, {
                    children: e.name
                }), (0, Z.jsxs)(`span`, {
                    children: [e.question_count, ` question`, e.question_count === 1 ? `` : `s`, e.anonymity_mode ? ` · ${dn(e.anonymity_mode)}` : ``]
                })]
            }, e.key))]
        })]
    })
}
var pn = [{
    value: `DRAFT`,
    label: `Draft`
}, {
    value: `SCHEDULED`,
    label: `Scheduled`
}, {
    value: `RUNNING`,
    label: `Running`
}, {
    value: `CLOSED`,
    label: `Closed`
}, {
    value: `ARCHIVED`,
    label: `Archived`
}, {
    value: `CANCELLED`,
    label: `Cancelled`
}];

function mn({
    value: e,
    onChange: t,
    label: n
}) {
    return (0, Z.jsxs)(`select`, {
        className: `p2-filter`,
        "aria-label": `Filter ${n} by status`,
        value: e,
        onChange: e => t(e.target.value),
        children: [(0, Z.jsx)(`option`, {
            value: ``,
            children: `All statuses`
        }), pn.map(e => (0, Z.jsx)(`option`, {
            value: e.value,
            children: e.label
        }, e.value))]
    })
}
var hn = `Untitled survey`,
    gn = `Untitled study`;

function _n(e) {
    let t = (e ? ? ``).trim();
    return t === `` || t === `Untitled survey` || t === `Untitled study`
}
var vn = () => ({
        options: [{
            value: `option_1`,
            label: `Option 1`
        }, {
            value: `option_2`,
            label: `Option 2`
        }]
    }),
    yn = [`Strongly disagree`, `Disagree`, `Neutral`, `Agree`, `Strongly agree`],
    bn = [{
        type: `single_choice`,
        label: `Single choice`,
        hint: `Pick one`,
        hasOptions: !0,
        hasScale: !1,
        defaultConfig: vn
    }, {
        type: `multi_choice`,
        label: `Multiple choice`,
        hint: `Pick any number`,
        hasOptions: !0,
        hasScale: !1,
        defaultConfig: vn
    }, {
        type: `dropdown`,
        label: `Dropdown`,
        hint: `Pick one, from a long list`,
        hasOptions: !0,
        hasScale: !1,
        defaultConfig: vn
    }, {
        type: `short_text`,
        label: `Short text`,
        hint: `A line`,
        hasOptions: !1,
        hasScale: !1,
        defaultConfig: () => ({
            max_length: 200
        })
    }, {
        type: `long_text`,
        label: `Long text`,
        hint: `A paragraph — the sharpest re-identification risk`,
        hasOptions: !1,
        hasScale: !1,
        defaultConfig: () => ({
            max_length: 1e3
        })
    }, {
        type: `number`,
        label: `Number`,
        hint: `A numeric answer`,
        hasOptions: !1,
        hasScale: !1,
        defaultConfig: () => ({})
    }, {
        type: `date`,
        label: `Date`,
        hint: `A calendar date`,
        hasOptions: !1,
        hasScale: !1,
        defaultConfig: () => ({})
    }, {
        type: `rating`,
        label: `Rating`,
        hint: `1 to N`,
        hasOptions: !1,
        hasScale: !0,
        defaultConfig: () => ({
            scale: 5
        })
    }, {
        type: `likert`,
        label: `Likert`,
        hint: `Agree / disagree scale`,
        hasOptions: !1,
        hasScale: !0,
        defaultConfig: () => ({
            scale: 5,
            labels: [...yn],
            na_option: !1
        })
    }, {
        type: `nps`,
        label: `eNPS`,
        hint: `0–10 recommend score — drives the eNPS headline`,
        hasOptions: !1,
        hasScale: !1,
        defaultConfig: () => ({
            scale: 11,
            labels: Array.from({
                length: 11
            }, (e, t) => String(t))
        })
    }, {
        type: `yes_no`,
        label: `Yes / No`,
        hint: `A binary answer`,
        hasOptions: !1,
        hasScale: !1,
        defaultConfig: () => ({})
    }, {
        type: `section`,
        label: `Section heading`,
        hint: `A label — takes no answer`,
        hasOptions: !1,
        hasScale: !1,
        defaultConfig: () => ({})
    }];
bn.push({
    type: `matrix_single`,
    label: `Matrix — one per row`,
    hint: `A grid: one answer per row`,
    hasOptions: !0,
    hasScale: !1,
    defaultConfig: () => ({
        options: [{
            value: `1`,
            label: `Poorly`
        }, {
            value: `2`,
            label: `Adequately`
        }, {
            value: `3`,
            label: `Well`
        }],
        rows: [{
            value: `row_1`,
            label: `First row`
        }, {
            value: `row_2`,
            label: `Second row`
        }]
    })
}, {
    type: `matrix_multi`,
    label: `Matrix — many per row`,
    hint: `A grid: any number per row`,
    hasOptions: !0,
    hasScale: !1,
    defaultConfig: () => ({
        options: [{
            value: `option_1`,
            label: `Option 1`
        }, {
            value: `option_2`,
            label: `Option 2`
        }],
        rows: [{
            value: `row_1`,
            label: `First row`
        }, {
            value: `row_2`,
            label: `Second row`
        }]
    })
}, {
    type: `ranking`,
    label: `Ranking`,
    hint: `Put options in order`,
    hasOptions: !0,
    hasScale: !1,
    defaultConfig: vn
}, {
    type: `slider`,
    label: `Slider`,
    hint: `A number on a track`,
    hasOptions: !1,
    hasScale: !1,
    defaultConfig: () => ({
        min_value: 0,
        max_value: 10,
        slider_step: 1
    })
}, {
    type: `email`,
    label: `Email address`,
    hint: `A validated email`,
    hasOptions: !1,
    hasScale: !1,
    defaultConfig: () => ({})
}, {
    type: `phone`,
    label: `Phone number`,
    hint: `A validated phone number`,
    hasOptions: !1,
    hasScale: !1,
    defaultConfig: () => ({})
}, {
    type: `time`,
    label: `Time of day`,
    hint: `A 24-hour time`,
    hasOptions: !1,
    hasScale: !1,
    defaultConfig: () => ({})
}, {
    type: `file`,
    label: `File upload`,
    hint: `An attachment`,
    hasOptions: !1,
    hasScale: !1,
    defaultConfig: () => ({
        allowed_extensions: [`pdf`, `png`, `jpg`, `jpeg`],
        max_file_mb: 10,
        max_files: 1
    })
}), bn.push({
    type: `image_choice`,
    label: `Image choice`,
    hint: `Pick one picture`,
    hasOptions: !0,
    hasScale: !1,
    defaultConfig: () => ({
        options: [{
            value: `option_1`,
            label: `Option 1`,
            image: ``
        }, {
            value: `option_2`,
            label: `Option 2`,
            image: ``
        }]
    })
}, {
    type: `constant_sum`,
    label: `Point allocation`,
    hint: `Split N points across the options`,
    hasOptions: !0,
    hasScale: !1,
    defaultConfig: () => ({
        total: 100,
        options: [{
            value: `option_1`,
            label: `Option 1`
        }, {
            value: `option_2`,
            label: `Option 2`
        }]
    })
}, {
    type: `location`,
    label: `Location`,
    hint: `Where they are, with their consent`,
    hasOptions: !1,
    hasScale: !1,
    defaultConfig: () => ({})
}, {
    type: `signature`,
    label: `Signature`,
    hint: `A drawn signature`,
    hasOptions: !1,
    hasScale: !1,
    defaultConfig: () => ({})
}, {
    type: `employee_picker`,
    label: `Colleague`,
    hint: `Choose someone from their team or company`,
    hasOptions: !1,
    hasScale: !1,
    defaultConfig: () => ({
        scope: `team`,
        max_employees: 1
    })
});
var $ = new Map(bn.map(e => [e.type, e]));

function xn(e) {
    for (let t = e.size + 1;; t += 1) {
        let n = `q_${t}`;
        if (!e.has(n)) return n
    }
}

function Sn(e, t) {
    let n = $.get(e);
    return {
        id: xn(t),
        type: e,
        title: ``,
        help_text: ``,
        is_required: !1,
        config: n ? .defaultConfig() ? ? {}
    }
}
var Cn = [`likert`, `nps`, `single_choice`, `multi_choice`, `rating`, `long_text`],
    wn = [{
        label: `Choosing from a list`,
        types: [`dropdown`, `ranking`, `image_choice`, `constant_sum`, `matrix_single`, `matrix_multi`]
    }, {
        label: `Writing and numbers`,
        types: [`short_text`, `number`, `slider`, `yes_no`]
    }, {
        label: `Dates and times`,
        types: [`date`, `time`]
    }, {
        label: `About the person`,
        types: [`email`, `phone`, `location`]
    }, {
        label: `Structure`,
        types: [`section`]
    }],
    Tn = new Set([`employee_picker`, `file`, `signature`]);

function En(e, {
    surveyType: t
} = {}) {
    let n = [],
        r = e.flatMap(e => e.questions);
    r.length === 0 && n.push({
        questionId: null,
        message: `Add at least one question before saving.`
    });
    let i = r.filter(e => e.type !== `section`).length;
    t === `PULSE` && i > 5 && n.push({
        questionId: null,
        message: `A pulse takes at most 5 questions. Remove ${i-5}, or start a survey for anything longer.`
    });
    let a = new Set,
        o = new Map;
    return r.forEach((e, t) => {
        o.set(e.id, t)
    }), r.forEach((e, t) => {
        a.has(e.id) && n.push({
            questionId: e.id,
            message: `Two questions share the id "${e.id}".`
        }), a.add(e.id), e.title.trim() || n.push({
            questionId: e.id,
            message: `This question needs a title.`
        });
        let r = $.get(e.type);
        if (r ? .hasOptions && (e.config.options ? ? []).length === 0 && n.push({
                questionId: e.id,
                message: `Add at least one option.`
            }), r ? .hasOptions) {
            let t = (e.config.options ? ? []).map(e => e.value);
            new Set(t).size !== t.length && n.push({
                questionId: e.id,
                message: `Two options share the same value.`
            }), t.some(e => !e.trim()) && n.push({
                questionId: e.id,
                message: `An option has an empty value.`
            })
        }
        r ? .hasScale && typeof e.config.scale != `number` && n.push({
            questionId: e.id,
            message: `This question needs a scale.`
        });
        let i = e.config.labels;
        Array.isArray(i) && typeof e.config.scale == `number` && i.length !== e.config.scale && n.push({
            questionId: e.id,
            message: `${i.length} labels for a ${e.config.scale}-point scale — they must match.`
        }), e.type === `image_choice` && (e.config.options ? ? []).some(e => !e.image ? .trim()) && n.push({
            questionId: e.id,
            message: `Every picture option needs an image link.`
        }), e.type === `image_choice` && (e.config.options ? ? []).some(e => e.image ? .trim() && !/^https:\/\//i.test(e.image.trim())) && n.push({
            questionId: e.id,
            message: `Image links must start with https://.`
        }), Tn.has(e.type) && e.is_required && n.push({
            questionId: e.id,
            message: `People cannot answer this type of question yet, so it cannot be required — a required one would stop everyone submitting.`
        }), e.type === `section` && e.is_required && n.push({
            questionId: e.id,
            message: `A section carries no answer, so it cannot be required.`
        });
        for (let r of e.logic ? .display_if ? .conditions ? ? []) {
            let i = o.get(r.question);
            i === void 0 ? n.push({
                questionId: e.id,
                message: `Logic refers to "${r.question}", which is not in this survey.`
            }) : i >= t && n.push({
                questionId: e.id,
                message: `Logic refers to "${r.question}", which comes later — it must point at an earlier question.`
            })
        }
    }), n
}

function Dn(e) {
    return {
        pages: e.map(e => ({
            title: e.title,
            description: e.description,
            questions: e.questions.map(e => {
                let t = {
                    id: e.id,
                    type: e.type,
                    title: e.title,
                    help_text: e.help_text,
                    is_required: e.is_required,
                    config: e.config
                };
                return e.logic ? .display_if ? .conditions ? .length && (t.logic = e.logic), t
            })
        }))
    }
}
var On = 0;

function kn(e) {
    return On += 1, { ...e,
        _key: `p${On}`
    }
}
var An = wn.reduce((e, t) => e + t.types.length, 0);

function jn(e) {
    let t = e;
    if (!t) return !1;
    let n = t.tagName;
    return n === `INPUT` || n === `TEXTAREA` || n === `SELECT` || t.isContentEditable
}

function Mn({
    onAdd: e,
    onClose: t
}) {
    let [n, r] = (0, Q.useState)(!1), i = (0, Q.useRef)(null);
    (0, Q.useEffect)(() => i.current ? .focus(), []);
    let a = (t, n) => {
        let r = $.get(t);
        return (0, Z.jsxs)(`button`, {
            ref: n === 0 ? i : void 0,
            type: `button`,
            role: `menuitem`,
            className: `p2-menu-item`,
            title: r ? .hint,
            onClick: () => e(t),
            children: [(0, Z.jsx)(`b`, {
                children: r ? .label ? ? t
            }), (0, Z.jsx)(`span`, {
                children: r ? .hint
            })]
        }, t)
    };
    return (0, Z.jsxs)(`div`, {
        className: `p2-menu`,
        role: `menu`,
        "aria-label": `Add a question`,
        onKeyDown: e => {
            e.key === `Escape` && (e.stopPropagation(), t())
        },
        children: [(0, Z.jsx)(`div`, {
            className: `p2-menu-grp`,
            children: Cn.map(a)
        }), n ? wn.map(e => (0, Z.jsxs)(`div`, {
            className: `p2-menu-grp`,
            children: [(0, Z.jsx)(`span`, {
                className: `p2-add-lbl`,
                children: e.label
            }), e.types.map(e => a(e, -1))]
        }, e.label)) : null, (0, Z.jsxs)(`div`, {
            className: `p2-menu-foot`,
            children: [(0, Z.jsx)(`button`, {
                type: `button`,
                className: `p2-linkbtn`,
                "aria-expanded": n,
                onClick: () => r(e => !e),
                children: n ? `Fewer types` : `More types (${An})`
            }), (0, Z.jsx)(`button`, {
                type: `button`,
                className: `p2-linkbtn`,
                onClick: t,
                children: `Close`
            })]
        })]
    })
}

function Nn(e) {
    let [t, n] = (0, Q.useState)(0);
    return (0, Z.jsx)(Pn, { ...e,
        onReplaced: () => n(e => e + 1)
    }, t)
}

function Pn({
    survey: e,
    save: t,
    saveMeta: n,
    applyTemplate: r,
    templates: i = [],
    modes: a = [],
    untitled: o = `Untitled survey`,
    isNew: s = !1,
    onReplaced: l,
    onDraftChange: u,
    focusRequest: d
}) {
    let f = Ye(e.uu),
        p = t ? ? f,
        m = qe(e.uu),
        g = n ? ? m,
        _ = Je(e.uu),
        v = r ? ? _,
        [y, b] = (0, Q.useState)(``),
        {
            toast: x
        } = c(),
        [S, C] = (0, Q.useState)(() => (e.pages.length > 0 ? e.pages : [{
            title: ``,
            description: ``,
            questions: []
        }]).map(kn)),
        [w, T] = (0, Q.useState)(null),
        [E, D] = (0, Q.useState)(!1),
        [O, k] = (0, Q.useState)(null),
        [A, ee] = (0, Q.useState)(!1),
        j = (0, Q.useRef)(null),
        M = e.survey_type,
        N = (0, Q.useMemo)(() => En(S, {
            surveyType: M
        }), [S, M]),
        P = (0, Q.useMemo)(() => S.flatMap(e => e.questions).filter(e => e.type !== `section`).length, [S]),
        F = e.is_editable,
        I = on({
            value: (0, Q.useMemo)(() => Dn(S), [S]),
            enabled: F && e.status === `DRAFT`,
            blocked: (e => {
                if (e.length === 0) return null;
                let t = e.find(e => e.questionId === null);
                if (t) return `Not saved — ${t.message.replace(/\.$/,``)}`;
                let n = new Set(e.map(e => e.questionId)).size;
                return `Not saved — ${n} question${n===1?``:`s`} need${n===1?`s`:``} attention`
            })(N),
            save: e => new Promise((t, n) => {
                p.mutate(e, {
                    onSuccess: () => t(void 0),
                    onError: n
                })
            })
        }),
        L = F && e.status === `DRAFT`,
        R = I.state.kind === `error` ? I.state.message : null,
        z = S.flatMap(e => e.questions),
        B = R ? R.replace(/question "([^"]+)":\s*/g, (e, t) => {
            let n = z.findIndex(e => e.id === t);
            if (n < 0) return e;
            let r = z[n].title.trim();
            return `Question ${n+1}${r?` (“${r}”)`:``}: `
        }) : null,
        V = R ? /question "([^"]+)"/.exec(R) ? .[1] ? ? null : null,
        te = N.length > 0 || B !== null,
        H = N[0] ? .questionId ? ? (B ? V : null),
        ne = N[0] ? .message ? ? B;
    (0, Q.useEffect)(() => {
        u ? .({
            answerable: P,
            unsaved: te,
            firstProblem: ne === null ? null : {
                id: H,
                message: ne
            }
        })
    }, [P, te, H, ne, u]);
    let re = S.some(e => e.questions.length > 0),
        U = E || L && re,
        W = (0, Q.useRef)(new Set(S.flatMap(e => e.questions.map(e => e.id))));
    (0, Q.useEffect)(() => {
        W.current = new Set(S.flatMap(e => e.questions.map(e => e.id)))
    }, [S]);
    let G = (e, t) => C(n => n.map((n, r) => r === e ? t(n) : n)),
        K = (0, Q.useRef)(null),
        ie = (e, t, n) => {
            let r = Sn(t, W.current);
            W.current.add(r.id);
            let i = K.current && K.current.pageIndex === e ? K.current.afterId : n;
            G(e, e => {
                let t = i === null ? -1 : e.questions.findIndex(e => e.id === i),
                    n = [...e.questions];
                return n.splice(t < 0 ? n.length : t + 1, 0, r), { ...e,
                    questions: n
                }
            }), K.current = {
                pageIndex: e,
                afterId: r.id
            }, T(r.id), k(null)
        };
    (0, Q.useEffect)(() => {
        K.current = null
    });
    let ae = () => {
            let e = w ? S.findIndex(e => e.questions.some(e => e.id === w)) : -1;
            return e < 0 ? {
                pageIndex: S.length - 1,
                afterId: null
            } : {
                pageIndex: e,
                afterId: w
            }
        },
        oe = (e, t) => C(n => n.map(n => ({ ...n,
            questions: n.questions.map(n => n.id === e ? { ...n,
                ...t
            } : n)
        }))),
        se = e => L && En(e, {
            surveyType: M
        }).length === 0,
        ce = e => {
            let t = S.findIndex(t => t.questions.some(t => t.id === e));
            if (t < 0) return;
            let n = S[t],
                r = n.questions.findIndex(t => t.id === e),
                i = n.questions[r],
                a = n._key,
                o = S.map(t => ({ ...t,
                    questions: t.questions.filter(t => t.id !== e)
                }));
            C(o), w === e && T(null), x({
                variant: `info`,
                title: i.title ? `Deleted “${i.title}”` : `Question deleted`,
                description: se(o) ? `Already saved. Undo puts it back.` : void 0,
                duration: 12e3,
                action: {
                    label: `Undo`,
                    onClick: () => C(e => {
                        let t = e.findIndex(e => e._key === a);
                        return t < 0 ? e : e.map((e, n) => n === t ? { ...e,
                            questions: [...e.questions.slice(0, r), i, ...e.questions.slice(r)]
                        } : e)
                    })
                }
            })
        },
        le = e => {
            let t = S[e],
                n = t.questions.length,
                r = S.filter((t, n) => n !== e);
            C(r), x({
                variant: `info`,
                title: n === 0 ? `Page deleted` : `Page deleted, with ${n} question${n===1?``:`s`}`,
                description: se(r) ? `Already saved. Undo puts it back.` : void 0,
                duration: 12e3,
                action: {
                    label: `Undo`,
                    onClick: () => C(n => [...n.slice(0, e), t, ...n.slice(e)])
                }
            })
        },
        ue = (e, t, n) => G(e, e => {
            let r = e.questions.findIndex(e => e.id === t),
                i = r + n;
            if (r < 0 || i < 0 || i >= e.questions.length) return e;
            let a = [...e.questions];
            return [a[r], a[i]] = [a[i], a[r]], { ...e,
                questions: a
            }
        }),
        q = (e, t, n) => {
            e !== t && C(r => {
                let i = r.flatMap(e => e.questions).find(t => t.id === e);
                return i ? r.map(t => ({ ...t,
                    questions: t.questions.filter(t => t.id !== e)
                })).map((e, r) => {
                    if (r !== n) return e;
                    let a = t === null ? -1 : e.questions.findIndex(e => e.id === t),
                        o = [...e.questions];
                    return o.splice(a < 0 ? o.length : a, 0, i), { ...e,
                        questions: o
                    }
                }) : r
            })
        },
        de = e => {
            let t = S.findIndex(t => t.questions.some(t => t.id === e));
            if (t < 0) return;
            let n = S[t].questions.find(t => t.id === e);
            if (!n) return;
            let r = { ...structuredClone(n),
                id: Sn(n.type, W.current).id
            };
            W.current.add(r.id), G(t, t => {
                let n = t.questions.findIndex(t => t.id === e),
                    i = [...t.questions];
                return i.splice(n + 1, 0, r), { ...t,
                    questions: i
                }
            }), T(r.id)
        },
        fe = (e, t) => {
            let n = S.flatMap(e => e.questions).find(t => t.id === e);
            if (!n || n.type === t) return;
            let r = $.get(n.type),
                i = $.get(t),
                a = !!(r ? .hasOptions && i ? .hasOptions);
            oe(e, {
                type: t,
                config: { ...i ? .defaultConfig() ? ? {},
                    ...a ? {
                        options: n.config.options
                    } : {}
                },
                is_required: t === `section` ? !1 : n.is_required
            }), r ? .hasOptions && !i ? .hasOptions && (n.config.options ? ? []).length > 0 && x({
                variant: `info`,
                title: `Options removed — ${i?.label??t} doesn't use them`,
                duration: 12e3,
                action: {
                    label: `Undo`,
                    onClick: () => oe(e, n)
                }
            })
        },
        pe = (0, Q.useRef)(0);
    (0, Q.useEffect)(() => {
        !d || d.n === pe.current || (pe.current = d.n, T(d.id), D(!0), requestAnimationFrame(() => {
            let e = document.querySelector(`[data-testid="question-${d.id}"]`);
            e ? .scrollIntoView ? .({
                block: `center`,
                behavior: `smooth`
            }), (e ? .querySelector(`input, textarea`)) ? .focus()
        }))
    }, [d]);
    let me = e => {
            if (!F) return;
            let t = e.metaKey || e.ctrlKey;
            if (e.key === `/` && !t && !jn(e.target)) {
                e.preventDefault(), k(ae());
                return
            }
            if (e.key === `Escape`) {
                O ? k(null) : T(null);
                return
            }
            if (!t || !w) return;
            let n = S.findIndex(e => e.questions.some(e => e.id === w));
            n < 0 || (e.key === `d` || e.key === `D` ? (e.preventDefault(), de(w)) : (e.key === `ArrowUp` || e.key === `ArrowDown`) && (e.preventDefault(), ue(n, w, e.key === `ArrowUp` ? -1 : 1)))
        },
        he = () => {
            if (D(!0), N.length > 0) {
                x({
                    variant: `error`,
                    title: `Fix the highlighted questions first`,
                    description: `${N.length} problem${N.length===1?``:`s`} to resolve.`
                });
                return
            }
            p.mutate(Dn(S), {
                onSuccess: () => x({
                    variant: `success`,
                    title: `Questions saved`
                }),
                onError: e => x({
                    variant: `error`,
                    title: `Could not save the questions`,
                    description: e.message
                })
            })
        },
        ge = S.flatMap(e => e.questions).length,
        _e = i.filter(e => e.question_count > 0),
        ve = Array.from(new Set(_e.map(e => e.category).filter(e => !!e))),
        ye = t => v.mutate({
            template_key: t.key
        }, {
            onSuccess: () => {
                let n = _n(e.title) || e.title === o,
                    r = () => p.mutate({
                        pages: [{
                            title: ``,
                            description: ``,
                            questions: []
                        }]
                    }, {
                        onSuccess: () => {
                            if (!n) {
                                l ? .();
                                return
                            }
                            g.mutate({
                                title: o
                            }, {
                                onSuccess: () => l ? .(),
                                onError: () => l ? .()
                            })
                        }
                    }),
                    i = () => {
                        l ? .(), x({
                            variant: `info`,
                            title: `${t.question_count} questions added from ${t.name}`,
                            duration: 12e3,
                            action: {
                                label: `Undo`,
                                onClick: r
                            }
                        })
                    };
                n ? g.mutate({
                    title: t.name
                }, {
                    onSuccess: i,
                    onError: i
                }) : i()
            },
            onError: e => x({
                variant: `error`,
                title: `Could not use that template`,
                description: e.message
            })
        });
    return (0, Z.jsxs)(`div`, {
        className: `p2-canvas`,
        onKeyDown: me,
        children: [(0, Z.jsxs)(`div`, {
            className: `p2-canvas-col`,
            children: [F ? null : (0, Z.jsxs)(`p`, {
                className: `p2-note p2-canvas-lock`,
                children: [`This survey is `, e.status.toLowerCase(), `, so its questions are locked. Re-wording a question after people have answered would change what their answers meant.`]
            }), (0, Z.jsx)(Fn, {
                survey: e,
                questionCount: ge,
                editable: F && e.status === `DRAFT`,
                save: g,
                modes: a,
                isNew: s
            }), F && e.status === `DRAFT` && ge === 0 ? (0, Z.jsxs)(`section`, {
                className: `p2-qcard p2-first`,
                "aria-labelledby": `first-question-h`,
                children: [(0, Z.jsx)(`h3`, {
                    id: `first-question-h`,
                    children: `Add your first question`
                }), (0, Z.jsx)(`p`, {
                    className: `p2-note`,
                    children: `Or start from a template below — everything stays editable.`
                }), (0, Z.jsx)(`div`, {
                    className: `p2-first-types`,
                    children: Cn.map(e => (0, Z.jsxs)(`button`, {
                        type: `button`,
                        className: `p2-first-type`,
                        onClick: () => ie(S.length - 1, e, null),
                        children: [`+ `, $.get(e) ? .label ? ? e]
                    }, e))
                }), _e.length > 0 ? (0, Z.jsxs)(Z.Fragment, {
                    children: [(0, Z.jsx)(`span`, {
                        className: `p2-add-lbl`,
                        children: `Start from a template`
                    }), (0, Z.jsx)(`fieldset`, {
                        className: `p2-first-goals`,
                        "aria-label": `What do you want to learn?`,
                        children: [``, ...ve].map(e => (0, Z.jsx)(`button`, {
                            type: `button`,
                            className: `p2-chip${y===e?` on`:``}`,
                            "aria-pressed": y === e,
                            onClick: () => b(e),
                            children: e || `Anything`
                        }, e || `all`))
                    }), (0, Z.jsx)(`div`, {
                        className: `p2-first-tpls`,
                        children: _e.filter(e => !y || e.category === y).map(e => (0, Z.jsxs)(`button`, {
                            type: `button`,
                            className: `p2-first-tpl`,
                            disabled: v.isPending,
                            onClick: () => ye(e),
                            children: [(0, Z.jsx)(`b`, {
                                children: e.name
                            }), (0, Z.jsxs)(`small`, {
                                children: [e.question_count, ` question`, e.question_count === 1 ? `` : `s`, e.anonymity_mode ? ` · ${e.anonymity_mode.charAt(0)}${e.anonymity_mode.slice(1).toLowerCase()}` : ``]
                            }), (0, Z.jsx)(`span`, {
                                children: e.summary
                            })]
                        }, e.key))
                    })]
                }) : null]
            }) : null, S.map((e, t) => (0, Z.jsxs)(`div`, {
                className: `p2-page`,
                children: [S.length > 1 || e.title ? (0, Z.jsxs)(`div`, {
                    className: `p2-page-hd`,
                    children: [(0, Z.jsxs)(`span`, {
                        className: `p2-page-n`,
                        children: [`Page `, t + 1, ` of `, S.length]
                    }), (0, Z.jsx)(`input`, {
                        className: `p2-page-t`,
                        placeholder: `Page title (optional)`,
                        "aria-label": `Page ${t+1} title`,
                        value: e.title,
                        disabled: !F,
                        onChange: e => G(t, t => ({ ...t,
                            title: e.target.value
                        }))
                    }), S.length > 1 && F ? (0, Z.jsx)(h, {
                        variant: `ghost`,
                        size: `sm`,
                        onClick: () => le(t),
                        children: `Remove page`
                    }) : null]
                }) : null, e.questions.map(e => {
                    let n = F && w === e.id,
                        r = U && (!n || E) ? N.filter(t => t.questionId === e.id) : [];
                    return (0, Z.jsxs)(`div`, {
                        "data-testid": `question-${e.id}`,
                        className: `p2-qcard${n?` active`:``}${r.length?` error`:``}`,
                        onClick: () => F && !n && T(e.id),
                        onDragOver: e => {
                            j.current && e.preventDefault()
                        },
                        onDrop: n => {
                            n.preventDefault(), j.current && q(j.current, e.id, t), j.current = null
                        },
                        children: [F ? (0, Z.jsx)(`span`, {
                            className: `p2-qdrag`,
                            draggable: !0,
                            title: `Drag to move`,
                            "aria-hidden": `true`,
                            onDragStart: t => {
                                j.current = e.id, t.dataTransfer.effectAllowed = `move`
                            },
                            onDragEnd: () => {
                                j.current = null
                            },
                            children: `⠿`
                        }) : null, n ? (0, Z.jsx)(Ln, {
                            question: e,
                            onChange: t => oe(e.id, t),
                            onType: t => fe(e.id, t)
                        }) : (0, Z.jsxs)(Z.Fragment, {
                            children: [F ? (0, Z.jsx)(`button`, {
                                type: `button`,
                                className: `p2-qopen`,
                                "aria-label": `Edit ${e.title||`untitled question`}`,
                                onClick: t => {
                                    t.stopPropagation(), T(e.id)
                                }
                            }) : null, e.title ? (0, Z.jsx)(Ft, {
                                question: e,
                                value: void 0,
                                onChange: () => {},
                                disabled: !0
                            }) : (0, Z.jsxs)(`div`, {
                                className: `p2-qempty`,
                                children: [(0, Z.jsx)(`em`, {
                                    children: `Untitled`
                                }), ` · `, $.get(e.type) ? .label ? ? e.type]
                            })]
                        }), r.map(e => (0, Z.jsx)(`p`, {
                            role: `alert`,
                            className: `p2-qerr`,
                            children: e.message
                        }, e.message)), n ? (0, Z.jsxs)(`div`, {
                            className: `p2-qfoot`,
                            children: [(0, Z.jsx)(h, {
                                variant: `ghost`,
                                size: `xs`,
                                "aria-label": `Move up`,
                                onClick: () => ue(t, e.id, -1),
                                children: `↑`
                            }), (0, Z.jsx)(h, {
                                variant: `ghost`,
                                size: `xs`,
                                "aria-label": `Move down`,
                                onClick: () => ue(t, e.id, 1),
                                children: `↓`
                            }), (0, Z.jsx)(h, {
                                variant: `ghost`,
                                size: `xs`,
                                onClick: () => de(e.id),
                                children: `Duplicate`
                            }), (0, Z.jsx)(h, {
                                variant: `ghost`,
                                size: `xs`,
                                onClick: () => ce(e.id),
                                children: `Delete`
                            }), e.type === `section` ? null : (0, Z.jsxs)(Z.Fragment, {
                                children: [(0, Z.jsx)(`span`, {
                                    className: `p2-qfoot-bar`,
                                    "aria-hidden": `true`
                                }), (0, Z.jsxs)(`label`, {
                                    className: `p2-toggle`,
                                    title: Tn.has(e.type) ? `People cannot answer this type yet, so it cannot be required` : void 0,
                                    children: [(0, Z.jsx)(`input`, {
                                        type: `checkbox`,
                                        checked: e.is_required,
                                        disabled: Tn.has(e.type) && !e.is_required,
                                        onChange: t => oe(e.id, {
                                            is_required: t.target.checked
                                        })
                                    }), (0, Z.jsx)(`span`, {
                                        children: `Required`
                                    })]
                                })]
                            })]
                        }) : null]
                    }, e.id)
                }), F ? (0, Z.jsx)(`div`, {
                    className: `p2-page-add`,
                    onDragOver: e => {
                        j.current && e.preventDefault()
                    },
                    onDrop: e => {
                        e.preventDefault(), j.current && q(j.current, null, t), j.current = null
                    },
                    children: O && O.pageIndex === t && O.afterId === null ? (0, Z.jsx)(Mn, {
                        onAdd: e => ie(t, e, null),
                        onClose: () => k(null)
                    }) : (0, Z.jsx)(`button`, {
                        type: `button`,
                        className: `p2-add-q`,
                        onClick: () => k({
                            pageIndex: t,
                            afterId: null
                        }),
                        children: `+ Add question`
                    })
                }) : null]
            }, e._key)), F ? (0, Z.jsxs)(`div`, {
                className: `p2-canvas-foot`,
                children: [(0, Z.jsx)(h, {
                    variant: `secondary`,
                    onClick: () => C(e => [...e, kn({
                        title: ``,
                        description: ``,
                        questions: []
                    })]),
                    children: `Add page`
                }), (0, Z.jsxs)(`span`, {
                    className: `p2-canvas-tip`,
                    children: [`Press `, (0, Z.jsx)(`kbd`, {
                        children: `/`
                    }), ` to add a question`]
                }), L ? (0, Z.jsx)(cn, {
                    state: B ? {
                        kind: `error`,
                        message: B
                    } : I.state
                }) : (0, Z.jsx)(h, {
                    onClick: he,
                    loading: p.isPending,
                    children: `Save questions`
                })]
            }) : null, U && N.some(e => e.questionId === null) ? (0, Z.jsx)(`p`, {
                role: `alert`,
                className: `p2-qerr`,
                children: N.find(e => e.questionId === null) ? .message
            }) : null]
        }), (0, Z.jsxs)(`div`, {
            className: `p2-float`,
            role: `toolbar`,
            "aria-label": `Builder tools`,
            children: [F ? (0, Z.jsx)(`button`, {
                type: `button`,
                className: `p2-float-btn hot`,
                "aria-label": `Add question`,
                title: `Add question (/)`,
                onClick: () => {
                    let e = ae();
                    k(O && O.afterId === e.afterId ? null : e)
                },
                children: `+`
            }) : null, (0, Z.jsx)(`button`, {
                type: `button`,
                className: `p2-float-btn`,
                "aria-label": `Preview as a respondent`,
                title: `Preview as a respondent`,
                onClick: () => ee(!0),
                children: `👁`
            }), F && O && O.afterId !== null ? (0, Z.jsx)(Mn, {
                onAdd: e => ie(O.pageIndex, e, O.afterId),
                onClose: () => k(null)
            }) : null]
        }), A ? (0, Z.jsx)(In, {
            title: e.title,
            description: e.description,
            pages: S,
            onePerScreen: e.display_mode === `ONE_PER_SCREEN`,
            onClose: () => ee(!1)
        }) : null]
    })
}

function Fn({
    survey: e,
    questionCount: t,
    editable: n,
    save: r,
    modes: i,
    isNew: a
}) {
    let [o, s] = (0, Q.useState)({
        title: e.title,
        description: e.description
    }), c = on({
        value: o,
        enabled: n,
        blocked: o.title.trim() ? null : `Not saved — a survey needs a title`,
        save: e => new Promise((t, n) => {
            r.mutate(e, {
                onSuccess: () => t(void 0),
                onError: n
            })
        })
    }), l = Math.max(1, Math.round(t * .3)), u = (0, Q.useRef)(null), d = (0, Q.useRef)(a && _n(e.title));
    (0, Q.useEffect)(() => {
        d.current && (d.current = !1, u.current ? .focus(), u.current ? .select())
    }, []);
    let [f, p] = (0, Q.useState)(!1), m = `${e.anonymity_mode.charAt(0)}${e.anonymity_mode.slice(1).toLowerCase()}`;
    return (0, Z.jsxs)(`div`, {
        className: `p2-qcard p2-meta`,
        children: [(0, Z.jsx)(`div`, {
            className: `p2-meta-band`,
            "aria-hidden": `true`
        }), n ? (0, Z.jsxs)(Z.Fragment, {
            children: [(0, Z.jsx)(`input`, {
                ref: u,
                className: `p2-meta-t`,
                "aria-label": `Survey title`,
                placeholder: `Survey title`,
                value: o.title,
                onChange: e => s(t => ({ ...t,
                    title: e.target.value
                }))
            }), (0, Z.jsx)(`textarea`, {
                className: `p2-meta-d`,
                "aria-label": `Description`,
                placeholder: `Description — what this is for, and what happens with the answers`,
                rows: 2,
                value: o.description,
                onChange: e => s(t => ({ ...t,
                    description: e.target.value
                }))
            })]
        }) : (0, Z.jsxs)(Z.Fragment, {
            children: [(0, Z.jsx)(`h2`, {
                className: `p2-meta-t`,
                children: e.title || `Untitled survey`
            }), e.description ? (0, Z.jsx)(`p`, {
                className: `p2-meta-d`,
                children: e.description
            }) : null]
        }), (0, Z.jsxs)(`div`, {
            className: `p2-meta-chips`,
            children: [n && i.length > 0 ? (0, Z.jsxs)(`span`, {
                className: `p2-mode`,
                children: [(0, Z.jsxs)(`button`, {
                    type: `button`,
                    className: `p2-pill muted p2-mode-btn`,
                    "aria-expanded": f,
                    "aria-haspopup": `menu`,
                    onClick: () => p(e => !e),
                    children: [m, ` ▾`]
                }), f ? (0, Z.jsxs)(`div`, {
                    className: `p2-mode-menu`,
                    role: `menu`,
                    "aria-label": `What is recorded`,
                    children: [i.map(t => (0, Z.jsxs)(`button`, {
                        type: `button`,
                        role: `menuitemradio`,
                        "aria-checked": e.anonymity_mode === t.value,
                        className: `p2-mode-item${e.anonymity_mode===t.value?` on`:``}`,
                        onClick: () => {
                            p(!1), t.value !== e.anonymity_mode && r.mutate({
                                anonymity_mode: t.value
                            }, {
                                onSuccess: () => {},
                                onError: () => {}
                            })
                        },
                        children: [(0, Z.jsx)(`b`, {
                            children: t.label
                        }), (0, Z.jsx)(`span`, {
                            children: t.hint
                        })]
                    }, t.value)), (0, Z.jsx)(`p`, {
                        className: `p2-mode-note`,
                        children: `Locks once collection starts — people answer on the promise it makes.`
                    })]
                }) : null]
            }) : (0, Z.jsx)(`span`, {
                className: `p2-pill muted`,
                children: m
            }), (0, Z.jsxs)(`span`, {
                className: `p2-pill muted`,
                children: [t, ` question`, t === 1 ? `` : `s`]
            }), (0, Z.jsxs)(`span`, {
                className: `p2-pill muted`,
                children: [`~`, l, ` min`]
            }), n ? (0, Z.jsx)(cn, {
                state: c.state
            }) : null]
        })]
    })
}

function In({
    title: e,
    description: t,
    pages: n,
    onePerScreen: r,
    onClose: i
}) {
    let [a, o] = (0, Q.useState)({}), [s, c] = (0, Q.useState)(0), l = yt(n, new Set(gt(_t(n), a, [])), r), u = Math.min(s, Math.max(l.length - 1, 0)), d = l[u] ? ? [], f = {
        title: n.find(e => e.questions.some(e => e.id === d[0] ? .id)) ? .title ? ? ``,
        questions: d
    };
    return (0, Z.jsx)(_, {
        open: !0,
        onOpenChange: e => !e && i(),
        title: `Preview`,
        subtitle: `As a respondent sees it. Answers here go nowhere.`,
        className: `surveys-modal`,
        size: `wide`,
        children: (0, Z.jsxs)(`div`, {
            className: `p2-pv`,
            children: [(0, Z.jsxs)(`div`, {
                className: `p2-pv-hd`,
                children: [(0, Z.jsx)(`div`, {
                    className: `p2-meta-band`,
                    "aria-hidden": `true`
                }), (0, Z.jsx)(`h3`, {
                    children: e || `Untitled survey`
                }), t ? (0, Z.jsx)(`p`, {
                    children: t
                }) : null]
            }), f ? .title ? (0, Z.jsx)(`h4`, {
                className: `p2-pv-page`,
                children: f.title
            }) : null, l.length === 0 ? (0, Z.jsx)(`p`, {
                className: `p2-note`,
                children: `No questions to show yet.`
            }) : null, (f ? .questions ? ? []).map(e => (0, Z.jsx)(`div`, {
                className: `p2-pv-q`,
                children: (0, Z.jsx)(Ft, {
                    question: e,
                    value: a[e.id],
                    onChange: t => o(n => ({ ...n,
                        [e.id]: t
                    }))
                })
            }, e.id)), (0, Z.jsxs)(`div`, {
                className: `p2-acts`,
                children: [(0, Z.jsxs)(`span`, {
                    className: `p2-note`,
                    children: [`Page `, u + 1, ` of `, Math.max(l.length, 1)]
                }), (0, Z.jsx)(h, {
                    variant: `secondary`,
                    disabled: u === 0,
                    onClick: () => c(u - 1),
                    children: `Back`
                }), u < l.length - 1 ? (0, Z.jsx)(h, {
                    onClick: () => c(u + 1),
                    children: `Next`
                }) : (0, Z.jsx)(h, {
                    onClick: i,
                    children: `Done`
                })]
            })]
        })
    })
}

function Ln({
    question: e,
    onChange: t,
    onType: n
}) {
    let r = $.get(e.type),
        i = e.config,
        a = (0, Q.useRef)(null),
        o = (0, Q.useRef)(!e.title);
    (0, Q.useEffect)(() => {
        o.current && a.current ? .focus()
    }, []);
    let s = e => t({
            config: { ...i,
                ...e
            }
        }),
        c = e.type === `multi_choice` || e.type === `matrix_multi` ? `☐` : e.type === `single_choice` || e.type === `image_choice` ? `○` : null;
    return (0, Z.jsxs)(`div`, {
        className: `p2-qedit`,
        children: [(0, Z.jsxs)(`div`, {
            className: `p2-qedit-top`,
            children: [(0, Z.jsx)(`input`, {
                ref: a,
                className: `p2-qedit-t`,
                "aria-label": `Question`,
                placeholder: e.type === `section` ? `Section heading` : `Question`,
                value: e.title,
                onChange: e => t({
                    title: e.target.value
                })
            }), (0, Z.jsx)(`select`, {
                className: `p2-qedit-type`,
                "aria-label": `Question type`,
                value: e.type,
                onChange: e => n(e.target.value),
                children: bn.filter(t => !Tn.has(t.type) || t.type === e.type).map(e => (0, Z.jsx)(`option`, {
                    value: e.type,
                    children: e.label
                }, e.type))
            })]
        }), (0, Z.jsx)(`input`, {
            className: `p2-qedit-h`,
            "aria-label": `Help text`,
            placeholder: `Help text (optional)`,
            value: e.help_text,
            onChange: e => t({
                help_text: e.target.value
            })
        }), r ? .hasOptions ? (0, Z.jsxs)(`div`, {
            className: `p2-opts`,
            children: [(i.options ? ? []).map((t, n) => (0, Z.jsxs)(`div`, {
                className: `p2-opt`,
                children: [(0, Z.jsx)(`span`, {
                    className: `p2-opt-g`,
                    "aria-hidden": `true`,
                    children: c ? ? `${n+1}.`
                }), (0, Z.jsx)(`input`, {
                    className: `p2-opt-l`,
                    value: t.label,
                    placeholder: `Option ${n+1}`,
                    "aria-label": `Option ${n+1} label`,
                    onChange: e => {
                        let t = [...i.options ? ? []];
                        t[n] = { ...t[n],
                            label: e.target.value
                        }, s({
                            options: t
                        })
                    }
                }), e.type === `image_choice` ? (0, Z.jsx)(`input`, {
                    className: `p2-opt-v p2-opt-img`,
                    type: `url`,
                    inputMode: `url`,
                    value: t.image ? ? ``,
                    placeholder: `https://… image link`,
                    "aria-label": `Option ${n+1} image link`,
                    title: `The picture this option shows — an https:// link`,
                    onChange: e => {
                        let t = [...i.options ? ? []];
                        t[n] = { ...t[n],
                            image: e.target.value
                        }, s({
                            options: t
                        })
                    }
                }) : null, (0, Z.jsx)(`input`, {
                    className: `p2-opt-v`,
                    value: t.value,
                    placeholder: `value`,
                    "aria-label": `Option ${n+1} value`,
                    title: `The stored value — what display logic and exports refer to`,
                    onChange: e => {
                        let t = [...i.options ? ? []];
                        t[n] = { ...t[n],
                            value: e.target.value
                        }, s({
                            options: t
                        })
                    }
                }), (0, Z.jsx)(`button`, {
                    type: `button`,
                    className: `p2-opt-x`,
                    "aria-label": `Remove option ${n+1}`,
                    onClick: () => s({
                        options: (i.options ? ? []).filter((e, t) => t !== n)
                    }),
                    children: `✕`
                })]
            }, n)), (0, Z.jsx)(`button`, {
                type: `button`,
                className: `p2-linkbtn`,
                onClick: () => {
                    let t = [...i.options ? ? []];
                    t.push(e.type === `image_choice` ? {
                        value: `option_${t.length+1}`,
                        label: ``,
                        image: ``
                    } : {
                        value: `option_${t.length+1}`,
                        label: ``
                    }), s({
                        options: t
                    })
                },
                children: `+ Add option`
            })]
        }) : null, r ? .hasScale ? (0, Z.jsxs)(`div`, {
            className: `p2-row`,
            children: [(0, Z.jsxs)(`label`, {
                className: `p2-fld`,
                children: [(0, Z.jsx)(`span`, {
                    className: `p2-lbl`,
                    children: `Scale`
                }), (0, Z.jsx)(`select`, {
                    value: String(i.scale ? ? 5),
                    onChange: e => {
                        let t = Number(e.target.value),
                            n = Array.isArray(i.labels) ? Array.from({
                                length: t
                            }, (e, t) => i.labels ? .[t] ? ? String(t + 1)) : void 0;
                        s(n ? {
                            scale: t,
                            labels: n
                        } : {
                            scale: t
                        })
                    },
                    children: [3, 4, 5, 7, 10].map(e => (0, Z.jsxs)(`option`, {
                        value: e,
                        children: [e, ` points`]
                    }, e))
                })]
            }), (0, Z.jsxs)(`label`, {
                className: `p2-check`,
                children: [(0, Z.jsx)(`input`, {
                    type: `checkbox`,
                    checked: !!i.na_option,
                    onChange: e => s({
                        na_option: e.target.checked
                    })
                }), (0, Z.jsx)(`span`, {
                    children: `Offer “N/A”`
                })]
            })]
        }) : null, e.type === `short_text` || e.type === `long_text` ? (0, Z.jsxs)(`label`, {
            className: `p2-fld p2-fld-narrow`,
            children: [(0, Z.jsx)(`span`, {
                className: `p2-lbl`,
                children: `Max characters`
            }), (0, Z.jsx)(`input`, {
                type: `number`,
                value: String(i.max_length ? ? ``),
                onChange: e => s({
                    max_length: e.target.value === `` ? void 0 : Number(e.target.value)
                })
            })]
        }) : null, e.type === `nps` ? (0, Z.jsx)(`p`, {
            className: `p2-note`,
            children: `Fixed at 0–10 so eNPS stays comparable across surveys.`
        }) : null]
    })
}
var Rn = `web_new`;

function zn(e = !0) {
    return o({
        queryKey: [`surveys`, `next`],
        queryFn: () => Y(`/next/?platform=${Rn}&page=${encodeURIComponent(window.location.pathname)}`, Se),
        enabled: e,
        staleTime: 1 / 0,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
        retry: !1
    })
}

function Bn(e) {
    let t = a();
    return s({
        mutationFn: () => X(`POST`, `/me/${J(e)}/dismiss/`, void 0, Ce),
        onSuccess: () => {
            t.setQueryData([`surveys`, `next`], {
                survey: null,
                delay_seconds: 0,
                dismissible: !0
            })
        }
    })
}
var Vn = 400;

function Hn() {
    let {
        data: e
    } = zn(), [t, n] = (0, Q.useState)(!1), [r, i] = (0, Q.useState)(!1), [a, o] = (0, Q.useState)(!1), s = e ? .survey ? ? null, c = e ? .token, l = (e ? .delay_seconds ? ? 0) * 1e3;
    (0, Q.useEffect)(() => {
        if (!s) return;
        let e = setTimeout(() => n(!0), l);
        return () => clearTimeout(e)
    }, [s, l]);
    let u = ee(t && !a, !0);
    (0, Q.useEffect)(() => {
        if (!t || a || u) return;
        let e = setTimeout(() => {
            !A() && !k() && o(!0)
        }, Vn);
        return () => clearTimeout(e)
    }, [t, a, u]);
    let d = t && a,
        f = Bn(c ? ? ``);
    if (!s || !c) return null;
    let p = () => {
        n(!1), f.mutate()
    };
    return (0, Z.jsx)(_, {
        open: d,
        onOpenChange: e => {
            e || (r ? n(!1) : p())
        },
        title: s.title,
        className: `surveys-modal`,
        children: r ? (0, Z.jsx)(Lt, {
            token: c,
            compact: !0,
            renderDone: e => (0, Z.jsxs)(`div`, {
                "data-testid": `intercept-done`,
                children: [(0, Z.jsx)(`p`, {
                    className: `text-sm`,
                    children: e.thank_you
                }), (0, Z.jsx)(`div`, {
                    className: `mt-4 flex justify-end`,
                    children: (0, Z.jsx)(h, {
                        onClick: () => n(!1),
                        children: `Close`
                    })
                })]
            })
        }) : (0, Z.jsxs)(`div`, {
            className: `flex flex-col gap-3`,
            children: [s.intro_text || s.description ? (0, Z.jsx)(`p`, {
                className: `text-sm text-[var(--ink-muted)]`,
                children: s.intro_text || s.description
            }) : null, s.anonymity_promise ? (0, Z.jsx)(`p`, {
                className: `rounded-[var(--r-sm)] border border-[var(--edge-soft)] bg-[var(--accent-50)] p-3 text-xs text-[var(--ink)]`,
                "data-testid": `intercept-promise`,
                children: s.anonymity_promise
            }) : null, (0, Z.jsxs)(`div`, {
                className: `mt-1 flex justify-end gap-2`,
                children: [e ? .dismissible ? (0, Z.jsx)(h, {
                    variant: `secondary`,
                    onClick: p,
                    children: `Maybe later`
                }) : null, (0, Z.jsx)(h, {
                    onClick: () => i(!0),
                    children: `Start`
                })]
            })]
        })
    })
}

function Un(e) {
    let t = e.config ? ? {};
    switch (e.type) {
        case `nps`:
            return {
                min: 0,
                max: 10
            };
        case `likert`:
        case `rating`:
            return {
                min: 1,
                max: typeof t.scale == `number` ? t.scale : 5
            };
        case `slider`:
            return typeof t.min == `number` && typeof t.max == `number` && t.max > t.min ? {
                min: t.min,
                max: t.max
            } : null;
        default:
            return null
    }
}

function Wn(e, t) {
    return e == null || !t ? null : Math.round((e - t.min) / (t.max - t.min) * 100)
}
var Gn = {
    2: [
        [2],
        []
    ],
    3: [
        [3],
        [2]
    ],
    4: [
        [4],
        [2, 3]
    ],
    5: [
        [4, 5],
        [3]
    ],
    6: [
        [4, 5, 6],
        []
    ],
    7: [
        [6, 7],
        [4, 5]
    ],
    8: [
        [6, 7, 8],
        [4, 5]
    ],
    9: [
        [7, 8, 9],
        [4, 5, 6]
    ],
    10: [
        [8, 9, 10],
        [4, 5, 6, 7]
    ]
};

function Kn(e, t, n) {
    if (!t) return null;
    let r = 0,
        i = 0,
        a = 0,
        [o, s] = e === `nps` ? [
            [9, 10],
            [7, 8]
        ] : Gn[t.max - t.min + 1] ? ? Gn[5];
    for (let c of n) {
        let n = Number(c.value);
        if (c.value == null || Number.isNaN(n)) continue;
        let l = n - t.min + (e === `nps` ? t.min : 1);
        a += c.count, o.includes(l) ? r += c.count : s.includes(l) && (i += c.count)
    }
    if (a === 0) return null;
    let c = Math.round(r / a * 100),
        l = Math.round(i / a * 100);
    return {
        fav: c,
        neu: l,
        unf: Math.max(100 - c - l, 0),
        answers: a
    }
}

function qn(e, t) {
    let n = new Map,
        r = (e ? .points ? ? []).filter(e => !e.suppressed);
    if (r.length < 2) return n;
    let [i, a] = r.slice(-2), o = new Map(i.questions.map(e => [e.question, e]));
    for (let e of a.questions) {
        let r = o.get(e.question),
            i = t.get(e.question) ? ? null,
            a = Wn(e.average, i),
            s = Wn(r ? .average, i);
        if (a == null || s == null) continue;
        let c = a - s;
        n.set(e.question, {
            delta: c,
            meaningful: Math.abs(c) >= 5 && (e.answers ? ? 0) >= 8 && (r ? .answers ? ? 0) >= 8
        })
    }
    return n
}

function Jn(e) {
    let t = (e ? .points ? ? []).filter(e => !e.suppressed);
    return t.length >= 2 ? t[t.length - 2].cycle : null
}

function Yn(e, t) {
    if (!t || t.results.suppressed) return [];
    let n = new Map(e.pages.flatMap(e => e.questions).map(e => [e.id, e])),
        r = new Map;
    for (let [e, t] of n) r.set(e, Un(t));
    let i = new Map((t.distributions ? ? []).filter(e => `distribution` in e).map(e => [e.question, e]));
    for (let e of t.results.questions) r.has(e.question) || r.set(e.question, Un({
        type: e.type,
        config: {}
    }));
    let a = qn(t.trend, r);
    return t.results.questions.map(e => {
        let t = r.get(e.question) ? ? null,
            n = i.get(e.question);
        return {
            qid: e.question,
            questionId: e.question_id ? ? null,
            title: e.title,
            type: e.type,
            scale: t,
            score: Wn(e.average, t),
            average: e.average,
            answers: e.answers,
            bands: n ? Kn(e.type, t, n.distribution) : null,
            change: a.get(e.question) ? ? null
        }
    })
}

function Xn({
    change: e
}) {
    if (!e) return (0, Z.jsx)(`span`, {
        className: `p2-note`,
        children: `—`
    });
    let {
        delta: t,
        meaningful: n
    } = e;
    return (0, Z.jsxs)(`span`, {
        className: `p2-delta ${t>0?`up`:t<0?`down`:``}`,
        title: n ? `Larger than the noise for this many answers` : `Within the noise`,
        children: [t > 0 ? `▲ ` : t < 0 ? `▼ ` : ``, Math.abs(t), n ? (0, Z.jsxs)(Z.Fragment, {
            children: [(0, Z.jsx)(`span`, {
                className: `p2-delta-dot`,
                "aria-hidden": `true`
            }), (0, Z.jsx)(`span`, {
                className: `p2-sr`,
                children: `larger than the noise`
            })]
        }) : null]
    })
}

function Zn({
    bands: e
}) {
    return e ? (0, Z.jsxs)(`span`, {
        className: `p2-band`,
        role: `img`,
        "aria-label": `${e.fav}% favourable, ${e.neu}% neutral, ${e.unf}% unfavourable`,
        children: [(0, Z.jsx)(`i`, {
            className: `fav`,
            style: {
                width: `${e.fav}%`
            }
        }), (0, Z.jsx)(`i`, {
            className: `neu`,
            style: {
                width: `${e.neu}%`
            }
        }), (0, Z.jsx)(`i`, {
            className: `unf`,
            style: {
                width: `${e.unf}%`
            }
        })]
    }) : (0, Z.jsx)(`span`, {
        className: `p2-note`,
        children: `—`
    })
}

function Qn({
    rows: e,
    onOpen: t
}) {
    let [n, r] = (0, Q.useState)({
        key: `score`,
        dir: 1
    }), i = e.filter(e => e.score !== null);
    if (i.length === 0) return (0, Z.jsx)(`p`, {
        className: `p2-note`,
        children: `This survey asks no rating questions, so there is nothing to score. Open Questions for everything else.`
    });
    let a = Math.round(i.reduce((e, t) => e + (t.score ? ? 0), 0) / i.length),
        o = e => n.key === `title` ? e.title : n.key === `fav` ? e.bands ? .fav ? ? -1 : n.key === `change` ? e.change ? .delta ? ? -999 : n.key === `answers` ? e.answers : e.score ? ? -1,
        s = [...i].sort((e, t) => {
            let r = o(e),
                i = o(t);
            return (typeof r == `string` ? r.localeCompare(String(i)) : r - i) * n.dir
        }),
        c = (e, t, i = !1) => (0, Z.jsx)(`th`, {
            className: i ? `num` : void 0,
            "aria-sort": n.key === e ? n.dir === 1 ? `ascending` : `descending` : `none`,
            children: (0, Z.jsxs)(`button`, {
                type: `button`,
                className: `p2-sorth`,
                onClick: () => r(t => ({
                    key: e,
                    dir: t.key === e ? t.dir === 1 ? -1 : 1 : e === `title` ? 1 : -1
                })),
                children: [t, n.key === e ? n.dir === 1 ? ` ↑` : ` ↓` : ``]
            })
        });
    return (0, Z.jsxs)(`div`, {
        className: `p2-subcard`,
        children: [(0, Z.jsxs)(`div`, {
            className: `p2-subcard-t`,
            children: [`Question scorecard `, (0, Z.jsx)(`span`, {
                className: `p2-note`,
                children: `score is 0–100 · ● larger than the noise`
            })]
        }), (0, Z.jsx)(`div`, {
            className: `p2-tbl-scroll`,
            children: (0, Z.jsxs)(`table`, {
                className: `p2-tbl-inner`,
                "data-testid": `scorecard`,
                children: [(0, Z.jsx)(`thead`, {
                    children: (0, Z.jsxs)(`tr`, {
                        children: [c(`title`, `Question`), (0, Z.jsx)(`th`, {
                            children: `Favourable · neutral · unfavourable`
                        }), c(`score`, `Score`, !0), c(`fav`, `Fav %`, !0), c(`change`, `vs last cycle`, !0), (0, Z.jsx)(`th`, {
                            className: `num`,
                            children: `vs survey avg`
                        }), c(`answers`, `Answers`, !0)]
                    })
                }), (0, Z.jsx)(`tbody`, {
                    children: s.map(e => (0, Z.jsxs)(`tr`, {
                        children: [(0, Z.jsxs)(`td`, {
                            className: `p2-acct`,
                            children: [(0, Z.jsx)(`button`, {
                                type: `button`,
                                className: `p2-linkbtn p2-qlink`,
                                onClick: () => t(e.qid),
                                children: e.title
                            }), (0, Z.jsx)(`span`, {
                                className: `p2-rowsub`,
                                children: $.get(e.type) ? .label ? ? e.type
                            })]
                        }), (0, Z.jsx)(`td`, {
                            children: (0, Z.jsx)(Zn, {
                                bands: e.bands
                            })
                        }), (0, Z.jsx)(`td`, {
                            className: `num`,
                            children: (0, Z.jsx)(`b`, {
                                children: e.score
                            })
                        }), (0, Z.jsx)(`td`, {
                            className: `num`,
                            children: e.bands ? `${e.bands.fav}%` : `—`
                        }), (0, Z.jsx)(`td`, {
                            className: `num`,
                            children: (0, Z.jsx)(Xn, {
                                change: e.change
                            })
                        }), (0, Z.jsx)(`td`, {
                            className: `num`,
                            children: (0, Z.jsx)(Xn, {
                                change: {
                                    delta: (e.score ? ? 0) - a,
                                    meaningful: !1
                                }
                            })
                        }), (0, Z.jsx)(`td`, {
                            className: `num`,
                            children: e.answers
                        })]
                    }, e.qid))
                })]
            })
        })]
    })
}

function $n({
    rows: e,
    hasTrend: t,
    onOpen: n
}) {
    let r = e.filter(e => e.score !== null);
    if (r.length === 0) return null;
    let i = r.filter(e => (e.change ? .delta ? ? 0) > 0).sort((e, t) => (t.change ? .delta ? ? 0) - (e.change ? .delta ? ? 0)).slice(0, 3),
        a = r.filter(e => (e.change ? .delta ? ? 0) < 0).sort((e, t) => (e.change ? .delta ? ? 0) - (t.change ? .delta ? ? 0)).slice(0, 3),
        o = t && (i.length > 0 || a.length > 0),
        s = [...r].sort((e, t) => (t.score ? ? 0) - (e.score ? ? 0)),
        c = Math.min(3, Math.ceil(s.length / 2)),
        l = o ? i : s.slice(0, c),
        u = o ? a : s.slice(c).reverse().slice(0, 3),
        d = e => (0, Z.jsxs)(`li`, {
            className: `p2-mover`,
            children: [(0, Z.jsx)(`button`, {
                type: `button`,
                className: `p2-linkbtn p2-qlink`,
                onClick: () => n(e.qid),
                children: e.title
            }), o ? (0, Z.jsx)(Xn, {
                change: e.change
            }) : (0, Z.jsx)(`b`, {
                className: `p2-mover-v`,
                children: e.score
            })]
        }, e.qid);
    return (0, Z.jsxs)(`div`, {
        className: `p2-subcard`,
        children: [(0, Z.jsx)(`div`, {
            className: `p2-subcard-t`,
            children: o ? `What moved since last cycle` : `Strongest and weakest`
        }), (0, Z.jsxs)(`div`, {
            className: `p2-movers`,
            children: [(0, Z.jsxs)(`div`, {
                children: [(0, Z.jsx)(`span`, {
                    className: `p2-mover-h up`,
                    children: o ? `Up` : `Highest`
                }), (0, Z.jsx)(`ul`, {
                    children: l.map(d)
                })]
            }), (0, Z.jsxs)(`div`, {
                children: [(0, Z.jsx)(`span`, {
                    className: `p2-mover-h down`,
                    children: o ? `Down` : `Lowest`
                }), (0, Z.jsx)(`ul`, {
                    children: u.length ? u.map(d) : (0, Z.jsx)(`li`, {
                        className: `p2-note`,
                        children: o ? `Nothing fell.` : `—`
                    })
                })]
            })]
        })]
    })
}

function er(e, t) {
    return t === `score` ? e >= 75 ? `h5` : e >= 65 ? `h4` : e >= 55 ? `h3` : e >= 45 ? `h2` : `h1` : e >= 8 ? `h5` : e >= 3 ? `h4` : e > -3 ? `h3` : e > -8 ? `h2` : `h1`
}

function tr({
    rows: e,
    dimension: t,
    dimensions: n,
    onDimension: r,
    breakdown: i,
    prevBreakdown: a,
    mode: o,
    onMode: s,
    prevAvailable: c,
    prevLoading: u,
    labelOf: d,
    threshold: f,
    subject: p,
    action: m,
    children: h
}) {
    let [g, _] = (0, Q.useState)(null), v = n.find(e => e.value === t) ? .label.replace(/^By /, ``) ? ? t, y = e.filter(e => e.score !== null), b = [...i ? .segments ? ? []].sort((e, t) => (t.suppressed ? -1 : t.responses) - (e.suppressed ? -1 : e.responses)), x = e => d(e), S = (e, t, n = i) => {
        let r = (n ? .segments) ? .find(t => !t.suppressed && t.segment === e);
        return !r || r.suppressed ? null : Wn(r.questions.find(e => e.question === t.qid) ? .average, t.scale)
    }, C = (e, t) => {
        let n = S(e, t);
        if (n == null) return null;
        if (o === `score`) return n;
        if (o === `company`) return t.score == null ? null : n - t.score;
        let r = S(e, t, a);
        return r == null ? null : n - r
    }, w = g ? y.find(e => e.qid === g.qid) : void 0, T = g ? b.find(e => !e.suppressed && String(e.segment) === g.segment) : void 0;
    return (0, Z.jsxs)(`div`, {
        className: `p2-heattab`,
        children: [(0, Z.jsxs)(`div`, {
            className: `p2-card-actions`,
            style: {
                marginBottom: 10
            },
            children: [(0, Z.jsx)(l, {
                value: t,
                onValueChange: e => {
                    r(e), _(null)
                },
                options: n
            }), (0, Z.jsx)(`div`, {
                className: `p2-subtabs p2-mini`,
                role: `tablist`,
                "aria-label": `Show`,
                children: [
                    [`score`, `Score`],
                    [`company`, `vs company`],
                    [`prev`, `vs last cycle`]
                ].map(([e, t]) => (0, Z.jsx)(`button`, {
                    type: `button`,
                    role: `tab`,
                    "aria-selected": o === e,
                    disabled: e === `prev` && !c,
                    title: e === `prev` && !c ? `Needs a previous cycle` : void 0,
                    className: `p2-stab${o===e?` active`:``}`,
                    onClick: () => s(e),
                    children: t
                }, e))
            })]
        }), b.length === 0 || y.length === 0 ? (0, Z.jsx)(`p`, {
            className: `p2-note`,
            children: y.length === 0 ? `This ${p} asks no rating questions to map.` : `No responses carry a ${v} yet.`
        }) : (0, Z.jsxs)(`div`, {
            className: `p2-heatsplit`,
            children: [(0, Z.jsxs)(`div`, {
                className: `p2-heat-scroll`,
                children: [(0, Z.jsxs)(`table`, {
                    className: `p2-heat2`,
                    children: [(0, Z.jsxs)(`caption`, {
                        className: `p2-heat-cap`,
                        children: [`Score by question and `, v]
                    }), (0, Z.jsx)(`thead`, {
                        children: (0, Z.jsxs)(`tr`, {
                            children: [(0, Z.jsx)(`th`, {
                                scope: `col`,
                                className: `p2-heat2-q`,
                                children: `Question`
                            }), (0, Z.jsx)(`th`, {
                                scope: `col`,
                                className: `p2-heat2-h`,
                                children: `Company`
                            }), b.map((e, t) => (0, Z.jsxs)(`th`, {
                                scope: `col`,
                                className: `p2-heat2-h`,
                                children: [x(e), (0, Z.jsx)(`small`, {
                                    children: e.suppressed ? `fewer than ${e.threshold}` : `n ${e.responses}`
                                })]
                            }, t))]
                        })
                    }), (0, Z.jsx)(`tbody`, {
                        children: y.map(e => (0, Z.jsxs)(`tr`, {
                            children: [(0, Z.jsx)(`th`, {
                                scope: `row`,
                                className: `p2-heat2-q`,
                                children: e.title
                            }), (0, Z.jsx)(`td`, {
                                className: `p2-heat2-c co`,
                                children: e.score
                            }), b.map((t, n) => {
                                if (t.suppressed) return (0, Z.jsx)(`td`, {
                                    className: `p2-heat2-c sup`,
                                    "aria-label": `Not reported`
                                }, n);
                                let r = C(t.segment, e),
                                    i = g ? .qid === e.qid && g.segment === String(t.segment);
                                return (0, Z.jsx)(`td`, {
                                    className: `p2-heat2-c ${r==null?`none`:er(r,o)}${i?` on`:``}`,
                                    children: r == null ? `—` : (0, Z.jsx)(`button`, {
                                        type: `button`,
                                        "aria-label": `${e.title}, ${x(t)}: ${r}`,
                                        onClick: () => _({
                                            qid: e.qid,
                                            segment: String(t.segment)
                                        }),
                                        children: o === `score` ? r : `${r>0?`+`:``}${r}`
                                    })
                                }, String(t.segment))
                            })]
                        }, e.qid))
                    })]
                }), (0, Z.jsxs)(`p`, {
                    className: `p2-note`,
                    children: [o === `score` ? `Score out of 100 for each group.` : o === `company` ? `Points above or below the company for the same question.` : u ? `Loading the previous cycle…` : `Points of change since the previous cycle, for the same group.`, ` `, `Groups under `, i ? .threshold ? ? f, ` are hatched and never reported. Colours are a reading aid, not a significance test.`]
                })]
            }), (0, Z.jsx)(`aside`, {
                className: `p2-heatside`,
                "aria-live": `polite`,
                children: w && T && !T.suppressed ? (() => {
                    let e = S(T.segment, w),
                        t = S(T.segment, w, a),
                        n = x(T);
                    return (0, Z.jsxs)(Z.Fragment, {
                        children: [(0, Z.jsx)(`div`, {
                            className: `p2-heatside-t`,
                            children: n
                        }), (0, Z.jsx)(`p`, {
                            className: `p2-heatside-q`,
                            children: w.title
                        }), (0, Z.jsxs)(`div`, {
                            className: `p2-heatside-big`,
                            children: [(0, Z.jsx)(`b`, {
                                children: e ? ? `—`
                            }), (0, Z.jsxs)(`span`, {
                                children: [`out of 100 · `, T.responses, ` responses`]
                            })]
                        }), (0, Z.jsxs)(`dl`, {
                            className: `p2-heatside-dl`,
                            children: [(0, Z.jsx)(`dt`, {
                                children: `Company`
                            }), (0, Z.jsx)(`dd`, {
                                children: w.score
                            }), (0, Z.jsx)(`dt`, {
                                children: `vs company`
                            }), (0, Z.jsx)(`dd`, {
                                children: (0, Z.jsx)(Xn, {
                                    change: e == null || w.score == null ? null : {
                                        delta: e - w.score,
                                        meaningful: !1
                                    }
                                })
                            }), (0, Z.jsx)(`dt`, {
                                children: `vs last cycle`
                            }), (0, Z.jsx)(`dd`, {
                                children: a ? (0, Z.jsx)(Xn, {
                                    change: e == null || t == null ? null : {
                                        delta: e - t,
                                        meaningful: !1
                                    }
                                }) : (0, Z.jsx)(`span`, {
                                    className: `p2-note`,
                                    children: c ? `Switch to “vs last cycle”` : `First cycle`
                                })
                            })]
                        }), m ? .({
                            row: w,
                            label: n,
                            score: e
                        })]
                    })
                })() : (0, Z.jsxs)(`p`, {
                    className: `p2-note`,
                    children: [`Click a cell to see it against the company and the last cycle`, m ? `, and act on it.` : `.`]
                })
            })]
        }), h]
    })
}

function nr({
    query: e
}) {
    let {
        data: t,
        isLoading: n,
        error: r
    } = e;
    if (n) return (0, Z.jsx)(p, {
        h: 48,
        style: {
            marginTop: 8
        }
    });
    if (r) return (0, Z.jsx)(`p`, {
        className: `p2-err`,
        children: r.message
    });
    if (!t) return null;
    if (t.suppressed) return (0, Z.jsx)(cr, {
        threshold: t.threshold,
        reason: t.reason
    });
    if (`comments` in t) return (0, Z.jsxs)(`div`, {
        children: [(0, Z.jsxs)(`p`, {
            className: `p2-note`,
            children: [t.comments.length, ` comment`, t.comments.length === 1 ? `` : `s`, `, in random order and with no attribution.`]
        }), t.comments.map((e, t) => (0, Z.jsx)(`p`, {
            className: `p2-quote`,
            children: e
        }, t))]
    });
    let i = t.distribution.reduce((e, t) => e + t.count, 0) || 1;
    return (0, Z.jsx)(`div`, {
        children: (t.distribution.every(e => e.value !== null && !Number.isNaN(Number(e.value))) ? [...t.distribution].sort((e, t) => Number(t.value) - Number(e.value)) : t.distribution).map(e => (0, Z.jsxs)(`div`, {
            className: `p2-bar-row`,
            children: [(0, Z.jsx)(`span`, {
                className: `p2-bar-lbl`,
                children: e.value ? ? `—`
            }), (0, Z.jsx)(`span`, {
                className: `p2-bar-track`,
                children: (0, Z.jsx)(`span`, {
                    className: `p2-bar-fill`,
                    style: {
                        width: `${Math.round(e.count/i*100)}%`
                    }
                })
            }), (0, Z.jsx)(`span`, {
                className: `p2-bar-n`,
                children: e.count
            })]
        }, String(e.value)))
    })
}
var rr = new Set([`single_choice`, `multi_choice`, `dropdown`, `yes_no`, `likert`, `rating`, `nps`, `slider`, `number`, `image_choice`]),
    ir = e => $.get(e) ? .label ? ? e;

function ar({
    questions: e,
    rows: t,
    averages: n,
    focus: r,
    onFocus: i,
    dimensions: a,
    defaultDimension: o,
    drilldown: s,
    crosstab: c,
    action: u,
    subject: d
}) {
    let f = [...e, ...n.filter(t => !e.some(e => e.id === t.question)).map(e => ({
            id: e.question,
            title: e.title,
            type: e.type
        }))],
        p = f.find(e => e.id === r) ? ? f[0],
        m = t.find(e => e.qid === p ? .id),
        h = n.find(e => e.question === p ? .id),
        [g, _] = (0, Q.useState)(o);
    return p ? (0, Z.jsxs)(`div`, {
        className: `p2-qx`,
        children: [(0, Z.jsx)(`nav`, {
            className: `p2-qx-list`,
            "aria-label": `Questions`,
            children: f.map(e => {
                let r = t.find(t => t.qid === e.id),
                    a = n.find(t => t.question === e.id);
                return (0, Z.jsxs)(`button`, {
                    type: `button`,
                    className: `p2-qx-item${e.id===p.id?` on`:``}`,
                    "aria-current": e.id === p.id ? `true` : void 0,
                    onClick: () => i(e.id),
                    children: [(0, Z.jsx)(`span`, {
                        className: `p2-qx-t`,
                        children: e.title || `Untitled question`
                    }), (0, Z.jsxs)(`span`, {
                        className: `p2-qx-m`,
                        children: [ir(e.type), a ? ` · ${a.answers} answers` : ``]
                    }), r ? .score == null ? null : (0, Z.jsx)(`b`, {
                        className: `p2-qx-s`,
                        children: r.score
                    })]
                }, e.id)
            })
        }), (0, Z.jsxs)(`div`, {
            className: `p2-qx-main`,
            children: [(0, Z.jsxs)(`div`, {
                className: `p2-subcard`,
                children: [(0, Z.jsxs)(`div`, {
                    className: `p2-subcard-t`,
                    children: [p.title || `Untitled question`, (0, Z.jsxs)(`span`, {
                        className: `p2-note`,
                        children: [ir(p.type), h ? ` · ${h.answers} answers` : ``, m ? .score == null ? `` : ` · score ${m.score}`, h ? .average == null ? `` : ` · average ${h.average}`]
                    }), m && u ? u(p, m) : null]
                }), m ? .bands ? (0, Z.jsxs)(`div`, {
                    className: `p2-qx-bands`,
                    children: [(0, Z.jsx)(Zn, {
                        bands: m.bands
                    }), (0, Z.jsxs)(`span`, {
                        className: `p2-note`,
                        children: [m.bands.fav, `% favourable · `, m.bands.neu, `% neutral · `, m.bands.unf, `% unfavourable`]
                    })]
                }) : null, s(p.id)]
            }), rr.has(p.type) ? (0, Z.jsxs)(`div`, {
                className: `p2-subcard`,
                children: [(0, Z.jsxs)(`div`, {
                    className: `p2-subcard-t`,
                    children: [`By group`, (0, Z.jsx)(`div`, {
                        className: `p2-card-actions`,
                        children: (0, Z.jsx)(l, {
                            value: g,
                            onValueChange: _,
                            options: a
                        })
                    })]
                }), c(p.id, g)]
            }) : (0, Z.jsx)(`p`, {
                className: `p2-note`,
                children: p.type === `long_text` || p.type === `short_text` ? `Written answers are never broken down by group — a comment from a small team is too easy to trace.` : `This kind of question is not broken down by group.`
            })]
        })]
    }) : (0, Z.jsxs)(`p`, {
        className: `p2-note`,
        children: [`This `, d, ` has no questions.`]
    })
}
var or = 10;

function sr({
    query: e,
    noun: t,
    labelOf: n
}) {
    let {
        data: r,
        isLoading: i,
        error: a
    } = e;
    if (i) return (0, Z.jsx)(p, {
        h: 80
    });
    if (a) return (0, Z.jsx)(`p`, {
        className: `p2-err`,
        children: a.message
    });
    if (!r) return null;
    if (r.suppressed) return (0, Z.jsx)(cr, {
        threshold: r.threshold,
        reason: r.reason
    });
    if (r.segments.length === 0) return (0, Z.jsxs)(`p`, {
        className: `p2-note`,
        children: [`No responses carry a `, t, ` yet.`]
    });
    let o = e => e.reduce((e, t) => e + t.count, 0) || 1,
        s = r.overall.map(e => e.value),
        c = o(r.overall),
        l = (e, t) => Math.round((e.find(e => e.value === t) ? .count ? ? 0) / o(e) * 100);
    return (0, Z.jsxs)(`div`, {
        className: `p2-tbl-scroll`,
        children: [(0, Z.jsxs)(`table`, {
            className: `p2-tbl-inner p2-xt`,
            children: [(0, Z.jsx)(`thead`, {
                children: (0, Z.jsxs)(`tr`, {
                    children: [(0, Z.jsx)(`th`, {
                        children: `Answer`
                    }), (0, Z.jsx)(`th`, {
                        className: `num`,
                        children: `Company`
                    }), r.segments.map((e, t) => (0, Z.jsxs)(`th`, {
                        className: `num`,
                        children: [n(e), (0, Z.jsx)(`small`, {
                            children: e.suppressed ? `fewer than ${e.threshold}` : `n ${e.responses}`
                        })]
                    }, t))]
                })
            }), (0, Z.jsxs)(`tbody`, {
                children: [s.map(e => {
                    let t = l(r.overall, e);
                    return (0, Z.jsxs)(`tr`, {
                        children: [(0, Z.jsx)(`td`, {
                            children: e ? ? `—`
                        }), (0, Z.jsx)(`td`, {
                            className: `num`,
                            children: (0, Z.jsxs)(`b`, {
                                children: [t, `%`]
                            })
                        }), r.segments.map((n, r) => {
                            if (n.suppressed) return (0, Z.jsx)(`td`, {
                                className: `num p2-xt-sup`,
                                children: `—`
                            }, r);
                            let i = l(n.distribution, e);
                            return (0, Z.jsxs)(`td`, {
                                className: `num${Math.abs(i-t)>=or?` p2-xt-mark`:``}`,
                                children: [i, `%`]
                            }, String(n.segment))
                        })]
                    }, String(e))
                }), (0, Z.jsxs)(`tr`, {
                    children: [(0, Z.jsx)(`td`, {
                        className: `p2-note`,
                        children: `Answers`
                    }), (0, Z.jsx)(`td`, {
                        className: `num p2-note`,
                        children: c
                    }), r.segments.map((e, t) => (0, Z.jsx)(`td`, {
                        className: `num p2-note`,
                        children: e.suppressed ? `` : o(e.distribution)
                    }, t))]
                })]
            })]
        }), (0, Z.jsxs)(`p`, {
            className: `p2-note`,
            style: {
                marginTop: 8
            },
            children: [`Share of each group giving each answer. Marked cells differ from the company by`, ` `, or, ` points or more — a reading aid, not a significance test.`]
        })]
    })
}

function cr({
    threshold: e,
    reason: t
}) {
    return (0, Z.jsxs)(`div`, {
        className: `p2-preview`,
        "data-testid": `suppressed`,
        children: [(0, Z.jsx)(`p`, {
            style: {
                fontSize: 13,
                fontWeight: 700
            },
            children: `Not enough responses to report`
        }), (0, Z.jsx)(`p`, {
            className: `p2-note`,
            style: {
                marginTop: 4
            },
            children: t || `Results are only shown for groups of ${e} or more people, so that no individual answer can be identified.`
        })]
    })
}

function lr(e) {
    return e ? `?cycle=${e}` : ``
}

function ur(e, t, n = !0) {
    return o({
        queryKey: [`surveys`, `results`, `report`, e, t ? ? null],
        queryFn: () => Y(`/${J(e)}/results/report/${lr(t)}`, Me),
        enabled: !!e && n
    })
}

function dr(e, t, n) {
    return o({
        queryKey: [`surveys`, `results`, `crosstab`, e, t, n],
        queryFn: () => Y(`/${J(e)}/results/question/${J(t)}/?dimension=${encodeURIComponent(n)}`, ve),
        enabled: !!(e && t)
    })
}

function fr(e, t, n) {
    return o({
        queryKey: [`surveys`, `results`, `question`, e, t, n ? ? null],
        queryFn: () => Y(`/${J(e)}/results/question/${J(t)}/${lr(n)}`, ge),
        enabled: !!(e && t)
    })
}

function pr(e) {
    let t = e.responses;
    if (t < 10) return null;
    let n = e.promoters / t,
        r = e.detractors / t,
        i = n + r - (n - r) ** 2;
    return i <= 0 ? 0 : Math.round(1.96 * Math.sqrt(i / t) * 100)
}

function mr({
    surveyUu: e,
    prefill: t,
    onClose: n
}) {
    let r = Jt(),
        i = j(),
        {
            toast: a
        } = c(),
        [o, s] = (0, Q.useState)(t.title),
        [u, d] = (0, Q.useState)(``),
        [p, m] = (0, Q.useState)(``),
        [g, v] = (0, Q.useState)(``),
        y = () => r.mutate({
            survey: e,
            title: o.trim(),
            ...u.trim() ? {
                description: u.trim()
            } : {},
            ...t.theme ? {
                theme: t.theme
            } : {},
            ...p ? {
                owner_id: Number(p)
            } : {},
            ...g ? {
                due_date: g
            } : {},
            ...t.linkedQuestionId ? {
                linked_question_id: t.linkedQuestionId
            } : {},
            ...t.originatingScore == null ? {} : {
                originating_score: t.originatingScore
            },
            suppressed: !1
        }, {
            onSuccess: () => {
                a({
                    variant: `success`,
                    title: `Action raised`,
                    description: p ? `The owner has been notified.` : `Assign an owner on the board.`
                }), n()
            },
            onError: e => a({
                variant: `error`,
                title: `Could not raise the action`,
                description: e.message
            })
        });
    return (0, Z.jsx)(_, {
        open: !0,
        onOpenChange: e => !e && n(),
        title: `Raise an action`,
        className: `surveys-modal`,
        children: (0, Z.jsxs)(`div`, {
            className: `flex flex-col gap-3`,
            children: [(0, Z.jsx)(f, {
                label: `What needs to happen?`,
                value: o,
                onChange: e => s(e.target.value),
                placeholder: `e.g. Cut the weekly status meeting to 30 minutes`
            }), (0, Z.jsx)(f, {
                label: `Any detail (optional)`,
                value: u,
                onChange: e => d(e.target.value),
                placeholder: `What the answers actually said`
            }), (0, Z.jsx)(l, {
                label: `Owner (optional)`,
                value: p,
                onValueChange: m,
                options: [{
                    value: ``,
                    label: `Nobody yet`
                }, ...i.data ? .manager ? ? []]
            }), (0, Z.jsx)(f, {
                label: `Due by (optional)`,
                type: `date`,
                value: g,
                onChange: e => v(e.target.value)
            }), (0, Z.jsx)(`p`, {
                className: `p2-note`,
                children: `Actions are visible to admins and to whoever owns them. Nothing here is shown to respondents, and no individual answer is carried onto the board.`
            }), (0, Z.jsxs)(`div`, {
                className: `p2-acts`,
                children: [(0, Z.jsx)(h, {
                    variant: `secondary`,
                    onClick: n,
                    children: `Cancel`
                }), (0, Z.jsx)(h, {
                    onClick: y,
                    loading: r.isPending,
                    disabled: o.trim() === ``,
                    children: `Raise action`
                })]
            })]
        })
    })
}

function hr({
    series: e
}) {
    let t = e ? .points ? ? [];
    if (t.length < 2) return (0, Z.jsxs)(`p`, {
        className: `text-xs text-[var(--ink-muted)]`,
        children: [`A trend needs more than one cycle. This survey has `, t.length === 1 ? `one` : `none`, ` so far.`]
    });
    let n = t.filter(e => !e.suppressed && e.enps),
        r = t.filter(e => e.suppressed).length;
    return (0, Z.jsxs)(`div`, {
        className: `flex flex-col gap-3`,
        children: [n.length >= 2 ? (0, Z.jsx)(gr, {
            points: t
        }) : null, r > 0 ? (0, Z.jsxs)(`p`, {
            className: `text-xs text-[var(--ink-muted)]`,
            "data-testid": `trend-suppressed-note`,
            children: [r, ` of `, t.length, ` cycles had too few responses to report. Those points are left out of the line rather than joined across, so the missing value cannot be read off the chart.`]
        }) : null, (0, Z.jsx)(_r, {
            points: t
        })]
    })
}

function gr({
    points: e
}) {
    let t = t => 34 + t * 476 / Math.max(e.length - 1, 1),
        n = e => 14 + (100 - e) / 200 * 110,
        r = [],
        i = [];
    e.forEach((e, t) => {
        !e.suppressed && e.enps ? i.push({
            i: t,
            score: e.enps.enps
        }) : i.length && (r.push(i), i = [])
    }), i.length && r.push(i);
    let a = e.map(e => e.suppressed || !e.enps ? `cycle ${e.cycle} not reported` : `cycle ${e.cycle} ${e.enps.enps}`).join(`, `);
    return (0, Z.jsxs)(`svg`, {
        viewBox: `0 0 520 150`,
        className: `h-[150px] w-full`,
        role: `img`,
        "aria-label": `eNPS by cycle: ${a}`,
        children: [(0, Z.jsx)(`title`, {
            children: `eNPS by cycle: ${a}`
        }), [100, 0, -100].map(e => (0, Z.jsxs)(`g`, {
            children: [(0, Z.jsx)(`line`, {
                x1: 34,
                x2: 510,
                y1: n(e),
                y2: n(e),
                stroke: `var(--edge-soft)`,
                strokeDasharray: e === 0 ? `3 3` : void 0,
                strokeWidth: 1
            }), (0, Z.jsx)(`text`, {
                x: 28,
                y: n(e) + 3,
                textAnchor: `end`,
                fontSize: 9,
                fill: `var(--ink-subtle)`,
                children: e > 0 ? `+${e}` : e
            })]
        }, e)), r.map(e => (0, Z.jsx)(`polyline`, {
            fill: `none`,
            stroke: `var(--accent)`,
            strokeWidth: 2,
            points: e.map(e => `${t(e.i)},${n(e.score)}`).join(` `)
        }, e[0].i)), e.map((e, r) => {
            let i = e.suppressed ? null : e.enps ? .enps ? ? null;
            return (0, Z.jsxs)(`g`, {
                children: [i == null ? (0, Z.jsx)(`circle`, {
                    cx: t(r),
                    cy: n(0),
                    r: 3,
                    fill: `none`,
                    stroke: `var(--ink-faint)`,
                    strokeWidth: 1.5
                }) : (0, Z.jsxs)(Z.Fragment, {
                    children: [(0, Z.jsx)(`circle`, {
                        cx: t(r),
                        cy: n(i),
                        r: 3,
                        fill: `var(--accent)`
                    }), (0, Z.jsx)(`text`, {
                        x: t(r),
                        y: i > 70 ? n(i) + 14 : n(i) - 7,
                        textAnchor: `middle`,
                        fontSize: 10,
                        fontWeight: 700,
                        fill: `var(--ink)`,
                        children: i
                    })]
                }), (0, Z.jsx)(`text`, {
                    x: t(r),
                    y: 142,
                    textAnchor: `middle`,
                    fontSize: 9,
                    fill: `var(--ink-subtle)`,
                    children: e.cycle
                })]
            }, e.cycle_uu)
        })]
    })
}

function _r({
    points: e
}) {
    return (0, Z.jsx)(`div`, {
        className: `overflow-x-auto`,
        children: (0, Z.jsxs)(`table`, {
            className: `w-full text-left text-xs`,
            children: [(0, Z.jsx)(`thead`, {
                className: `text-[var(--ink-muted)]`,
                children: (0, Z.jsxs)(`tr`, {
                    children: [(0, Z.jsx)(`th`, {
                        className: `py-1 pr-3 font-medium`,
                        children: `Cycle`
                    }), (0, Z.jsx)(`th`, {
                        className: `py-1 pr-3 font-medium`,
                        children: `Window`
                    }), (0, Z.jsx)(`th`, {
                        className: `py-1 pr-3 font-medium`,
                        children: `Invited`
                    }), (0, Z.jsx)(`th`, {
                        className: `py-1 pr-3 font-medium`,
                        children: `Completed`
                    }), (0, Z.jsx)(`th`, {
                        className: `py-1 pr-3 font-medium`,
                        children: `eNPS`
                    })]
                })
            }), (0, Z.jsx)(`tbody`, {
                children: e.map(e => (0, Z.jsxs)(`tr`, {
                    className: `border-t border-[var(--edge-soft)]`,
                    children: [(0, Z.jsx)(`td`, {
                        className: `py-1.5 pr-3 font-semibold`,
                        children: e.cycle
                    }), (0, Z.jsx)(`td`, {
                        className: `py-1.5 pr-3 text-[var(--ink-muted)]`,
                        children: vr(e)
                    }), (0, Z.jsx)(`td`, {
                        className: `py-1.5 pr-3`,
                        children: e.participation.invited
                    }), (0, Z.jsx)(`td`, {
                        className: `py-1.5 pr-3`,
                        children: e.participation.completed
                    }), (0, Z.jsx)(`td`, {
                        className: `py-1.5 pr-3`,
                        children: e.suppressed ? (0, Z.jsx)(`span`, {
                            className: `text-[var(--ink-muted)]`,
                            title: e.reason,
                            children: `Not reported`
                        }) : e.enps ? .enps ? ? `—`
                    })]
                }, e.cycle_uu))
            })]
        })
    })
}

function vr(e) {
    let t = e => e ? new Date(e).toLocaleDateString() : null,
        n = t(e.start_at),
        r = t(e.end_at);
    return n && r ? `${n} – ${r}` : n || r || `—`
}
var yr = xe.map(e => ({
    value: e,
    label: `By ${e.replace(/_/g,` `)}`
}));

function br({
    survey: e
}) {
    let [t, n] = (0, Q.useState)(`overview`), [r, i] = (0, Q.useState)(null), [a, o] = (0, Q.useState)(null), s = ur(e.uu);
    if (s.isLoading) return (0, Z.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, Z.jsx)(p, {
            h: 20,
            w: `33%`
        }), (0, Z.jsx)(p, {
            h: 80,
            style: {
                marginTop: 12
            }
        })]
    });
    if (s.error) return (0, Z.jsx)(`div`, {
        className: `p2-card`,
        children: (0, Z.jsx)(`p`, {
            className: `p2-err`,
            role: `alert`,
            children: s.error.message || `These results could not be loaded.`
        })
    });
    let c = s.data ? .participation,
        l = s.data ? .results,
        u = l && !l.suppressed ? l.questions : [],
        d = Yn(e, s.data),
        f = [{
            key: `overview`,
            label: `Overview`
        }, {
            key: `heatmap`,
            label: `Heatmap`
        }, {
            key: `questions`,
            label: `Questions`,
            n: u.length || void 0
        }],
        m = e => {
            i(e), n(`questions`)
        };
    return (0, Z.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, Z.jsxs)(`div`, {
            className: `p2-card-title`,
            children: [`Results`, (0, Z.jsx)(`div`, {
                className: `p2-card-actions`,
                children: (0, Z.jsx)(wr, {
                    survey: e,
                    suppressed: !!l ? .suppressed
                })
            })]
        }), (0, Z.jsx)(`div`, {
            className: `p2-itabs`,
            role: `tablist`,
            "aria-label": `Results views`,
            children: f.map(e => (0, Z.jsxs)(`button`, {
                type: `button`,
                role: `tab`,
                "aria-selected": t === e.key,
                className: `p2-itab${t===e.key?` active`:``}`,
                onClick: () => n(e.key),
                children: [e.label, e.n === void 0 ? null : (0, Z.jsx)(`span`, {
                    className: `p2-itab-n`,
                    children: e.n
                })]
            }, e.key))
        }), t === `overview` ? (0, Z.jsxs)(`div`, {
            className: `p2-ov`,
            children: [l ? .suppressed ? (0, Z.jsx)(cr, {
                threshold: l.threshold,
                reason: l.reason
            }) : l ? .enps ? (0, Z.jsx)(Tr, {
                enps: l.enps,
                trend: s.data ? .trend
            }) : l ? (0, Z.jsxs)(`p`, {
                className: `p2-note`,
                children: [l.responses, ` `, l.responses === 1 ? `response` : `responses`, `. This survey does not ask an eNPS question — the scorecard below has the scores it does ask.`]
            }) : null, c ? (0, Z.jsx)(Dr, {
                participation: c
            }) : null, l ? .suppressed ? null : (0, Z.jsxs)(Z.Fragment, {
                children: [l ? .enps ? (0, Z.jsx)(Er, {
                    enps: l.enps
                }) : null, (0, Z.jsxs)(`div`, {
                    className: `p2-ovrow`,
                    children: [(s.data ? .trend ? .points.length ? ? 0) > 1 ? (0, Z.jsxs)(`div`, {
                        className: `p2-subcard`,
                        children: [(0, Z.jsx)(`div`, {
                            className: `p2-subcard-t`,
                            children: `eNPS over time`
                        }), (0, Z.jsx)(hr, {
                            series: s.data ? .trend
                        })]
                    }) : null, (0, Z.jsx)($n, {
                        rows: d,
                        hasTrend: d.some(e => e.change),
                        onOpen: m
                    })]
                }), (0, Z.jsx)(Qn, {
                    rows: d,
                    onOpen: m
                }), (0, Z.jsx)(Or, {
                    survey: e,
                    onOpenQuestions: () => n(`questions`)
                })]
            })]
        }) : null, t === `heatmap` ? l ? .suppressed ? (0, Z.jsx)(cr, {
            threshold: l.threshold,
            reason: l.reason
        }) : (0, Z.jsx)(Sr, {
            survey: e,
            report: s.data,
            rows: d,
            onRaise: o
        }) : null, t === `questions` ? l ? .suppressed ? (0, Z.jsx)(cr, {
            threshold: l.threshold,
            reason: l.reason
        }) : (0, Z.jsx)(jr, {
            survey: e,
            rows: d,
            averages: u,
            focus: r,
            onFocus: i,
            onRaise: o
        }) : null, a ? (0, Z.jsx)(mr, {
            surveyUu: e.uu,
            prefill: a,
            onClose: () => o(null)
        }) : null]
    })
}

function xr() {
    let e = j(),
        t = {
            department: e.data ? .department,
            designation: e.data ? .designation,
            grade: e.data ? .grade,
            work_location: e.data ? .location
        };
    return (e, n) => t[e] ? .find(e => e.value === String(n)) ? .label ? ? String(n ? ? `—`)
}

function Sr({
    survey: e,
    report: t,
    rows: n,
    onRaise: r
}) {
    let [i, a] = (0, Q.useState)(`department`), [o, s] = (0, Q.useState)(`score`), c = xr(), l = Jn(t ? .trend), u = ur(e.uu, l ? ? void 0, o === `prev` && l !== null), d = t ? .segments.find(e => e.dimension === i);
    return (0, Z.jsx)(tr, {
        rows: n,
        dimension: i,
        dimensions: yr,
        onDimension: a,
        breakdown: d,
        prevBreakdown: u.data ? .segments.find(e => e.dimension === i),
        mode: o,
        onMode: s,
        prevAvailable: l !== null,
        prevLoading: u.isLoading,
        labelOf: e => c(i, e.segment),
        threshold: e.anonymity_threshold,
        subject: `survey`,
        action: ({
            row: e,
            label: t,
            score: n
        }) => (0, Z.jsx)(h, {
            onClick: () => r({
                title: `${t}: ${e.title}`,
                linkedQuestionId: e.questionId,
                originatingScore: n
            }),
            children: `Raise action`
        }),
        children: (0, Z.jsx)(Ar, {
            breakdown: d,
            company: t && !t.results.suppressed ? t.results.enps : null,
            nameOf: e => c(i, e),
            dimension: i,
            onRaise: r
        })
    })
}

function Cr({
    segment: e,
    company: t
}) {
    if (!e || !t) return (0, Z.jsx)(`span`, {
        className: `p2-note`,
        children: `—`
    });
    let n = e.enps - t.enps,
        r = pr(e),
        i = pr(t),
        a = r == null || i == null ? null : Math.round(Math.sqrt(r * r + i * i)),
        o = a != null && Math.abs(n) > a;
    return (0, Z.jsxs)(`span`, {
        className: `p2-seg-gap${o?n>0?` up`:` down`:``}`,
        children: [n > 0 ? `+` : ``, n, a == null || o ? null : (0, Z.jsx)(`span`, {
            className: `p2-seg-ci`,
            children: ` not significant`
        })]
    })
}

function wr({
    survey: e,
    suppressed: t
}) {
    if (t) {
        let t = `Not available yet — results are only shown for groups of ${e.anonymity_threshold} or more.`;
        return (0, Z.jsxs)(`div`, {
            className: `p2-exp`,
            children: [`Export`, [`Report`, `Report CSV`, `Raw responses`].map(e => (0, Z.jsx)(`button`, {
                type: `button`,
                className: `p2-linkbtn`,
                disabled: !0,
                title: t,
                children: e
            }, e))]
        })
    }
    return (0, Z.jsxs)(`div`, {
        className: `p2-exp`,
        children: [`Export`, (0, Z.jsx)(`a`, {
            href: Re(e.uu, `xlsx`),
            className: `p2-linkbtn`,
            title: `Excel workbook of the report — aggregates only, no free text, no identities`,
            children: `Report`
        }), (0, Z.jsx)(`a`, {
            href: Re(e.uu, `csv`),
            className: `p2-linkbtn`,
            title: `The same report as a single CSV`,
            children: `Report CSV`
        }), (0, Z.jsx)(`a`, {
            href: Le(e.uu),
            className: `p2-linkbtn`,
            title: e.anonymity_mode === `IDENTIFIED` ? `One row per response, including who answered` : `One row per response, without identity columns`,
            children: `Raw responses`
        })]
    })
}

function Tr({
    enps: e,
    trend: t
}) {
    let n = pr(e),
        r = (t ? .points ? ? []).filter(e => !e.suppressed && e.enps),
        i = r.length >= 2 ? r[r.length - 2] : null,
        a = i && !i.suppressed && i.enps ? e.enps - i.enps.enps : null,
        o = a != null && n != null && Math.abs(a) > n;
    return (0, Z.jsxs)(`div`, {
        className: `p2-head`,
        children: [(0, Z.jsx)(`div`, {
            className: `p2-head-val`,
            children: e.enps
        }), (0, Z.jsxs)(`div`, {
            className: `p2-head-meta`,
            children: [(0, Z.jsxs)(`div`, {
                className: `p2-head-lbl`,
                children: [`eNPS`, n == null ? null : (0, Z.jsxs)(`span`, {
                    className: `p2-head-ci`,
                    children: [`± `, n]
                })]
            }), (0, Z.jsxs)(`p`, {
                className: `p2-note`,
                children: [`from `, e.responses, ` `, e.responses === 1 ? `response` : `responses`, n == null ? ` · too few to put a margin on` : ``, a == null ? `` : ` · ${a>0?`+`:``}${a} since cycle ${i?.cycle}${o?``:`, which is inside the margin`}`]
            })]
        })]
    })
}

function Er({
    enps: e
}) {
    let t = e.promoters + e.passives + e.detractors || 1,
        n = [{
            key: `promoters`,
            label: `Promoters`,
            n: e.promoters,
            tone: `good`
        }, {
            key: `passives`,
            label: `Passives`,
            n: e.passives,
            tone: `warn`
        }, {
            key: `detractors`,
            label: `Detractors`,
            n: e.detractors,
            tone: `bad`
        }];
    return (0, Z.jsxs)(`div`, {
        className: `p2-split`,
        children: [(0, Z.jsx)(`div`, {
            className: `p2-split-bar`,
            children: n.map(e => e.n === 0 ? null : (0, Z.jsx)(`span`, {
                className: `p2-split-seg ${e.tone}`,
                style: {
                    width: `${e.n/t*100}%`
                },
                title: `${e.label}: ${e.n}`
            }, e.key))
        }), (0, Z.jsx)(`div`, {
            className: `p2-split-key`,
            children: n.map(e => (0, Z.jsxs)(`span`, {
                className: `p2-split-item`,
                children: [(0, Z.jsx)(`span`, {
                    className: `p2-split-dot ${e.tone}`
                }), e.label, (0, Z.jsx)(`b`, {
                    children: e.n
                })]
            }, e.key))
        })]
    })
}

function Dr({
    participation: e
}) {
    let t = e.started - e.completed;
    return (0, Z.jsxs)(`div`, {
        className: `p2-pr`,
        children: [(0, Z.jsxs)(`div`, {
            className: `p2-pr-top`,
            children: [(0, Z.jsxs)(`span`, {
                className: `p2-pr-n`,
                children: [e.completed, ` `, (0, Z.jsxs)(`span`, {
                    className: `p2-pr-of`,
                    children: [`of `, e.invited]
                })]
            }), (0, Z.jsxs)(`span`, {
                className: `p2-pr-pct`,
                children: [e.completion_rate, `%`]
            })]
        }), (0, Z.jsx)(`span`, {
            className: `p2-pr-track`,
            children: (0, Z.jsx)(`span`, {
                className: `p2-pr-fill`,
                style: {
                    width: `${e.invited?Math.min(100,e.completed/e.invited*100):0}%`
                }
            })
        }), (0, Z.jsxs)(`p`, {
            className: `p2-note`,
            children: [`answered`, t > 0 ? ` · ${t} started and did not finish` : e.started > 0 ? ` · everyone who started finished` : ``]
        })]
    })
}

function Or({
    survey: e,
    onOpenQuestions: t
}) {
    let n = e.pages.flatMap(e => e.questions).find(e => e.type === `long_text` || e.type === `short_text`),
        {
            data: r
        } = fr(e.uu, n ? .id);
    return !n || !r || r.suppressed || !(`comments` in r) || r.comments.length === 0 ? null : (0, Z.jsxs)(`div`, {
        className: `p2-verb`,
        children: [(0, Z.jsxs)(`div`, {
            className: `p2-verb-hd`,
            children: [(0, Z.jsx)(`span`, {
                className: `p2-verb-q`,
                children: n.title || `In their own words`
            }), (0, Z.jsxs)(`button`, {
                type: `button`,
                className: `p2-linkbtn`,
                onClick: t,
                children: [`All `, r.comments.length]
            })]
        }), r.comments.slice(0, 3).map((e, t) => (0, Z.jsx)(`p`, {
            className: `p2-quote`,
            children: e
        }, t))]
    })
}

function kr({
    surveyUu: e,
    qid: t
}) {
    return (0, Z.jsx)(nr, {
        query: fr(e, t)
    })
}

function Ar({
    breakdown: e,
    company: t,
    nameOf: n,
    dimension: r,
    onRaise: i
}) {
    return !e || e.segments.length === 0 || !e.segments.some(e => !e.suppressed && e.enps) ? null : (0, Z.jsxs)(`div`, {
        className: `p2-subcard`,
        style: {
            marginTop: 14
        },
        children: [(0, Z.jsxs)(`div`, {
            className: `p2-subcard-t`,
            children: [`eNPS by `, r.replace(/_/g, ` `)]
        }), (0, Z.jsx)(`div`, {
            className: `p2-tbl-scroll`,
            children: (0, Z.jsxs)(`table`, {
                className: `p2-tbl-inner`,
                children: [(0, Z.jsx)(`thead`, {
                    children: (0, Z.jsxs)(`tr`, {
                        children: [(0, Z.jsx)(`th`, {
                            children: r.replace(/_/g, ` `)
                        }), (0, Z.jsx)(`th`, {
                            className: `num`,
                            children: `Responses`
                        }), (0, Z.jsx)(`th`, {
                            className: `num`,
                            children: `eNPS`
                        }), (0, Z.jsx)(`th`, {
                            className: `num`,
                            children: `vs company`
                        }), (0, Z.jsx)(`th`, {})]
                    })
                }), (0, Z.jsx)(`tbody`, {
                    children: e.segments.map((e, a) => (0, Z.jsxs)(`tr`, {
                        children: [(0, Z.jsx)(`td`, {
                            children: n(e.segment)
                        }), e.suppressed ? (0, Z.jsx)(`td`, {
                            colSpan: 4,
                            style: {
                                color: `var(--ink-muted)`
                            },
                            children: `Too few responses to report`
                        }) : (0, Z.jsxs)(Z.Fragment, {
                            children: [(0, Z.jsx)(`td`, {
                                className: `num`,
                                children: e.responses
                            }), (0, Z.jsx)(`td`, {
                                className: `num`,
                                children: e.enps ? (0, Z.jsxs)(Z.Fragment, {
                                    children: [e.enps.enps, pr(e.enps) == null ? null : (0, Z.jsxs)(`span`, {
                                        className: `p2-seg-ci`,
                                        children: [` ± `, pr(e.enps)]
                                    })]
                                }) : `—`
                            }), (0, Z.jsx)(`td`, {
                                className: `num`,
                                children: (0, Z.jsx)(Cr, {
                                    segment: e.enps,
                                    company: t ? ? null
                                })
                            }), (0, Z.jsx)(`td`, {
                                className: `num`,
                                children: (0, Z.jsx)(`button`, {
                                    type: `button`,
                                    className: `p2-linkbtn`,
                                    onClick: () => i({
                                        title: `${r.replace(/_/g,` `)}: ${n(e.segment)}`,
                                        theme: r,
                                        originatingScore: e.enps ? e.enps.enps : null
                                    }),
                                    children: `Raise action`
                                })
                            })]
                        })]
                    }, a))
                })]
            })
        }), (0, Z.jsxs)(`p`, {
            className: `p2-note`,
            style: {
                marginTop: 8
            },
            children: [`Groups smaller than `, e.threshold, ` are not reported. A gap is only called out when it is larger than the combined margin of both groups — on cohorts this size most differences are not.`]
        })]
    })
}

function jr({
    survey: e,
    rows: t,
    averages: n,
    focus: r,
    onFocus: i,
    onRaise: a
}) {
    return (0, Z.jsx)(ar, {
        questions: e.pages.flatMap(e => e.questions).filter(e => e.type !== `section`),
        rows: t,
        averages: n,
        focus: r,
        onFocus: i,
        dimensions: yr,
        defaultDimension: `department`,
        subject: `survey`,
        drilldown: t => (0, Z.jsx)(kr, {
            surveyUu: e.uu,
            qid: t
        }),
        crosstab: (t, n) => (0, Z.jsx)(Mr, {
            surveyUu: e.uu,
            qid: t,
            dimension: n
        }),
        action: (e, t) => (0, Z.jsx)(`button`, {
            type: `button`,
            className: `p2-linkbtn`,
            style: {
                marginLeft: `auto`
            },
            onClick: () => a({
                title: e.title,
                linkedQuestionId: t.questionId,
                originatingScore: t.score
            }),
            children: `Raise action`
        })
    })
}

function Mr({
    surveyUu: e,
    qid: t,
    dimension: n
}) {
    let r = xr();
    return (0, Z.jsx)(sr, {
        query: dr(e, t, n),
        noun: n.replace(/_/g, ` `),
        labelOf: e => r(n, e.segment)
    })
}

function Nr({
    uu: e
}) {
    let {
        data: t,
        isLoading: r,
        error: i
    } = We(e);
    return r ? (0, Z.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, Z.jsx)(p, {
            h: 24,
            w: `33%`
        }), (0, Z.jsx)(p, {
            h: 160,
            style: {
                marginTop: 12
            }
        })]
    }) : i || !t ? (0, Z.jsx)(`div`, {
        className: `p2-card`,
        children: (0, Z.jsx)(`p`, {
            className: `p2-err`,
            role: `alert`,
            children: i ? .message || `These results could not be loaded.`
        })
    }) : (0, Z.jsxs)(Z.Fragment, {
        children: [(0, Z.jsx)(`div`, {
            className: `p2-hdr`,
            children: (0, Z.jsxs)(`div`, {
                className: `p2-hdr-top`,
                children: [(0, Z.jsx)(`h1`, {
                    className: `p2-h`,
                    children: t.title || `Untitled survey`
                }), (0, Z.jsx)(`span`, {
                    className: `p2-pill muted`,
                    children: t.status
                }), (0, Z.jsx)(`span`, {
                    className: `p2-pill muted`,
                    children: t.anonymity_mode
                }), (0, Z.jsx)(`div`, {
                    className: `p2-card-actions`,
                    children: t.status === `DRAFT` || t.status === `SCHEDULED` ? (0, Z.jsx)(n, {
                        to: `/surveys/admin/$uu`,
                        params: {
                            uu: t.uu
                        },
                        className: `p2-linkbtn`,
                        children: `Edit survey`
                    }) : null
                }), (0, Z.jsxs)(`p`, {
                    className: `p2-sub`,
                    children: [`Results are only reported for groups of `, t.anonymity_threshold, ` or more.`]
                })]
            })
        }), t.status === `SCHEDULED` || t.status === `RUNNING` ? (0, Z.jsxs)(`div`, {
            className: `p2-subtabs p2-wtabs`,
            role: `tablist`,
            "aria-label": `Survey workspace`,
            children: [(0, Z.jsx)(`button`, {
                type: `button`,
                className: `p2-stab active`,
                role: `tab`,
                "aria-selected": `true`,
                children: `Results`
            }), [
                [`build`, `Questions`],
                [`audience`, `Audience`],
                [`delivery`, `Delivery`],
                [`actions`, `Actions`]
            ].map(([e, r]) => (0, Z.jsx)(n, {
                to: `/surveys/admin/$uu`,
                params: {
                    uu: t.uu
                },
                search: {
                    tab: e
                },
                className: `p2-stab`,
                role: `tab`,
                "aria-selected": `false`,
                children: r
            }, e))]
        }) : null, t.status === `RUNNING` ? (0, Z.jsx)(Pr, {
            survey: t
        }) : null, (0, Z.jsx)(br, {
            survey: t
        })]
    })
}

function Pr({
    survey: e
}) {
    let t = ur(e.uu),
        n = nt(e.uu),
        r = Ze(e.uu),
        {
            toast: i
        } = c(),
        [a, o] = (0, Q.useState)(!1),
        s = t.data ? .participation,
        l = s && s.invited > 0 ? s.completion_rate : null,
        u = e.end_at ? Math.ceil((new Date(e.end_at).getTime() - Date.now()) / 864e5) : null,
        d = u == null ? null : u < 0 ? e.status === `RUNNING` ? `past its end date · closing automatically` : `past its end date` : u === 0 ? `closes today` : `closes in ${u} day${u===1?``:`s`}`,
        f = e.allowed_transitions.includes(`CLOSED`);
    return (0, Z.jsxs)(`div`, {
        className: `p2-run`,
        children: [(0, Z.jsx)(`b`, {
            children: s ? `${s.completed} of ${s.invited} answered` : `Collecting`
        }), l == null ? null : (0, Z.jsx)(`span`, {
            className: `p2-run-bar`,
            "aria-hidden": `true`,
            children: (0, Z.jsx)(`i`, {
                style: {
                    width: `${Math.min(l,100)}%`
                }
            })
        }), (0, Z.jsx)(`span`, {
            className: `p2-run-meta`,
            children: [l == null ? null : `${l}%`, d].filter(Boolean).join(` · `)
        }), (0, Z.jsxs)(`span`, {
            className: `p2-run-acts`,
            children: [(0, Z.jsx)(h, {
                variant: `secondary`,
                size: `sm`,
                loading: n.isPending,
                disabled: rn(e.end_at),
                title: rn(e.end_at) ? `The end date has passed — move it in the survey’s Delivery tab to remind people.` : void 0,
                onClick: () => n.mutate(void 0, {
                    onSuccess: () => i({
                        variant: `success`,
                        title: `Reminders are being sent`
                    }),
                    onError: e => i({
                        variant: `error`,
                        title: `Could not send reminders`,
                        description: e.message
                    })
                }),
                children: `Remind non-responders`
            }), f ? (0, Z.jsx)(h, {
                variant: `ghost`,
                size: `sm`,
                onClick: () => o(!0),
                children: `Close now`
            }) : null]
        }), a ? (0, Z.jsx)(g, {
            open: !0,
            title: `Close this survey?`,
            message: `No further answers are collected. Results stay readable, and a closed survey can be reopened.`,
            confirmLabel: `Close`,
            variant: `primary`,
            onConfirm: () => {
                o(!1), r.mutate(`CLOSED`, {
                    onSuccess: () => i({
                        variant: `success`,
                        title: `Survey closed`
                    }),
                    onError: e => i({
                        variant: `error`,
                        title: `That change is not allowed`,
                        description: e.message
                    })
                })
            },
            onCancel: () => o(!1)
        }) : null]
    })
}
var Fr = {
        DRAFT: `muted`,
        SCHEDULED: `warn`,
        RUNNING: `good`,
        CLOSED: `muted`,
        ARCHIVED: `muted`,
        CANCELLED: `muted`
    },
    Ir = 25;

function Lr() {
    let [e, t] = (0, Q.useState)(1), n = Vr(), [r, i] = (0, Q.useState)(``), [a, o] = (0, Q.useState)(``), [s, c] = (0, Q.useState)(`-created_on`), [l, u] = (0, Q.useState)(``);
    (0, Q.useEffect)(() => {
        let e = setTimeout(() => u(r.trim()), 250);
        return () => clearTimeout(e)
    }, [r]), (0, Q.useEffect)(() => t(1), [l, a, s]);
    let {
        data: d,
        isLoading: f,
        error: m
    } = Ue({
        page: e,
        pageSize: Ir,
        q: l,
        status: a,
        ordering: s
    }), g = d ? .count ? ? 0, _ = Math.max(1, Math.ceil(g / Ir)), v = l !== ``, y = a !== ``, b = e => c(t => t === e ? `-${e}` : e);
    return (0, Z.jsxs)(Z.Fragment, {
        children: [(0, Z.jsx)(`div`, {
            className: `p2-hdr`,
            children: (0, Z.jsxs)(`div`, {
                className: `p2-hdr-top`,
                children: [(0, Z.jsx)(`h1`, {
                    className: `p2-h`,
                    children: `Surveys`
                }), (0, Z.jsx)(`p`, {
                    className: `p2-sub`,
                    children: `Ask, listen, and report — without being able to identify anyone who asked not to be.`
                }), (0, Z.jsx)(`div`, {
                    className: `p2-card-actions`,
                    children: (0, Z.jsx)(h, {
                        onClick: () => n.begin(null),
                        loading: n.busyKey === `blank`,
                        children: `+ New survey`
                    })
                })]
            })
        }), (0, Z.jsx)(fn, {
            heading: `Start a new survey`,
            blankLabel: `Blank survey`,
            templates: n.templates,
            busyKey: n.busyKey,
            onPick: n.begin
        }), (0, Z.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, Z.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [`All surveys`, (0, Z.jsxs)(`div`, {
                    className: `p2-card-actions`,
                    children: [(0, Z.jsx)(`input`, {
                        type: `search`,
                        className: `p2-search`,
                        value: r,
                        onChange: e => i(e.target.value),
                        placeholder: `Search surveys`,
                        "aria-label": `Search surveys`
                    }), (0, Z.jsx)(mn, {
                        value: a,
                        onChange: o,
                        label: `surveys`
                    })]
                })]
            }), m ? (0, Z.jsx)(`p`, {
                className: `p2-err`,
                role: `alert`,
                children: m.message || `Surveys could not be loaded.`
            }) : f ? (0, Z.jsx)(p, {
                h: 120
            }) : (d ? .results.length ? ? 0) === 0 ? (0, Z.jsx)(`p`, {
                className: `p2-note`,
                children: v ? `Nothing matches “${l}”.` : y ? `No surveys with that status.` : `No surveys yet. Start with a draft — nothing is sent until you launch it.`
            }) : (0, Z.jsx)(`div`, {
                className: `p2-tbl-scroll`,
                children: (0, Z.jsxs)(`table`, {
                    className: `p2-tbl-inner`,
                    children: [(0, Z.jsx)(`thead`, {
                        children: (0, Z.jsxs)(`tr`, {
                            children: [(0, Z.jsx)(ln, {
                                label: `Survey`,
                                field: `title`,
                                active: s,
                                onSort: b
                            }), (0, Z.jsx)(`th`, {
                                children: `Type`
                            }), (0, Z.jsx)(ln, {
                                label: `Status`,
                                field: `status`,
                                active: s,
                                onSort: b
                            }), (0, Z.jsx)(ln, {
                                label: `Responses`,
                                field: `responded`,
                                active: s,
                                onSort: b
                            }), (0, Z.jsx)(ln, {
                                label: `When`,
                                field: `created_on`,
                                active: s,
                                onSort: b
                            }), (0, Z.jsx)(`th`, {})]
                        })
                    }), (0, Z.jsx)(`tbody`, {
                        children: d ? .results.map(e => (0, Z.jsx)(Rr, {
                            survey: e
                        }, e.uu))
                    })]
                })
            }), _ > 1 ? (0, Z.jsxs)(`div`, {
                className: `p2-pager`,
                children: [(0, Z.jsxs)(`span`, {
                    className: `p2-note`,
                    children: [(e - 1) * Ir + 1, `–`, Math.min(e * Ir, g), ` of `, g]
                }), (0, Z.jsxs)(`div`, {
                    className: `p2-pager-btns`,
                    children: [(0, Z.jsx)(h, {
                        variant: `secondary`,
                        size: `xs`,
                        disabled: e <= 1,
                        onClick: () => t(e - 1),
                        children: `Previous`
                    }), (0, Z.jsx)(h, {
                        variant: `secondary`,
                        size: `xs`,
                        disabled: e >= _,
                        onClick: () => t(e + 1),
                        children: `Next`
                    })]
                })]
            }) : null]
        })]
    })
}

function Rr({
    survey: e
}) {
    let t = e.status === `DRAFT` || e.status === `SCHEDULED`;
    return (0, Z.jsxs)(`tr`, {
        children: [(0, Z.jsxs)(`td`, {
            children: [t ? (0, Z.jsx)(n, {
                to: `/surveys/admin/$uu`,
                params: {
                    uu: e.uu
                },
                style: {
                    fontWeight: 600,
                    color: `inherit`,
                    textDecoration: `none`
                },
                children: e.title || `Untitled`
            }) : (0, Z.jsx)(n, {
                to: `/surveys/results/$uu`,
                params: {
                    uu: e.uu
                },
                style: {
                    fontWeight: 600,
                    color: `inherit`,
                    textDecoration: `none`
                },
                children: e.title || `Untitled`
            }), e.description ? (0, Z.jsx)(`p`, {
                className: `p2-note`,
                children: e.description
            }) : null]
        }), (0, Z.jsx)(`td`, {
            children: e.survey_type === `PULSE` ? `Pulse` : `Survey`
        }), (0, Z.jsx)(`td`, {
            children: (0, Z.jsx)(`span`, {
                className: `p2-pill ${Fr[e.status]}`,
                children: e.status
            })
        }), (0, Z.jsx)(`td`, {
            children: (0, Z.jsx)(zr, {
                invited: e.invited,
                responded: e.responded
            })
        }), (0, Z.jsx)(`td`, {
            children: Br(e.start_at, e.end_at)
        }), (0, Z.jsx)(`td`, {
            className: `num`,
            children: t ? null : (0, Z.jsx)(n, {
                to: `/surveys/results/$uu`,
                params: {
                    uu: e.uu
                },
                className: `p2-linkbtn`,
                children: `Results`
            })
        })]
    })
}

function zr({
    invited: e,
    responded: t
}) {
    if (e == null || t == null) return (0, Z.jsx)(`span`, {
        className: `p2-note`,
        children: `—`
    });
    if (e === 0) return (0, Z.jsx)(`span`, {
        className: `p2-note`,
        children: `Not sent yet`
    });
    let n = Math.round(t / e * 100);
    return (0, Z.jsxs)(`div`, {
        className: `p2-part`,
        title: `${t} of ${e} answered`,
        children: [(0, Z.jsxs)(`span`, {
            className: `p2-part-n`,
            children: [t, (0, Z.jsxs)(`span`, {
                className: `p2-part-of`,
                children: [` / `, e]
            })]
        }), (0, Z.jsx)(`span`, {
            className: `p2-part-track`,
            children: (0, Z.jsx)(`span`, {
                className: `p2-part-fill`,
                style: {
                    width: `${n}%`
                }
            })
        })]
    })
}

function Br(e, t) {
    let n = e => {
            let t = new Date(e);
            return Number.isNaN(t.getTime()) ? null : t.toLocaleDateString(void 0, {
                day: `numeric`,
                month: `short`
            })
        },
        r = e ? n(e) : null,
        i = t ? n(t) : null;
    return r && i ? `${r} – ${i}` : r ? `from ${r}` : i ? `until ${i}` : `—`
}

function Vr() {
    let e = Ke(),
        t = Ge(),
        {
            toast: n
        } = c(),
        r = i(),
        [a, o] = (0, Q.useState)(null);
    return {
        begin: i => {
            if (a) return;
            let s = t.data ? .results.find(e => e.key === i);
            o(i ? ? `blank`), e.mutate({
                title: s ? .name ? ? `Untitled survey`,
                template_key: i ? ? `blank`
            }, {
                onSuccess: e => r({
                    to: `/surveys/admin/$uu`,
                    params: {
                        uu: e.uu
                    },
                    search: i ? {} : {
                        new: !0
                    }
                }),
                onError: e => {
                    o(null), n({
                        variant: `error`,
                        title: `Could not start the survey`,
                        description: e.message
                    })
                }
            })
        },
        busyKey: a,
        templates: t.data ? .results ? ? []
    }
}

function Hr({
    survey: e,
    saved: t,
    onPreviewed: n,
    onCounting: r
}) {
    let i = j(),
        a = $e(e.uu),
        o = et(e.uu),
        {
            toast: s
        } = c(),
        [p, m] = (0, Q.useState)(t.filters),
        [g, _] = (0, Q.useState)(t.sample_percent == null ? `` : String(t.sample_percent)),
        [v, y] = (0, Q.useState)(null),
        b = (0, Q.useMemo)(() => ({
            audience_type: t.audience_type,
            filters: p,
            include_employee_ids: t.include_employee_ids,
            exclude_employee_ids: t.exclude_employee_ids,
            sample_percent: g === `` ? null : Number(g)
        }), [t, p, g]),
        x = JSON.stringify(e.settings ? .trigger ? .eligible_roles ? ? []),
        S = JSON.stringify(b) + x,
        C = v && v.spec === S ? v.result : null,
        w = (e, t) => m(n => ({ ...n,
            [e]: t.length ? t.map(Number) : void 0
        })),
        T = (0, Q.useRef)(``);
    T.current = S;
    let E = (e = !1) => {
            let t = S;
            o.mutate(b, {
                onSuccess: e => {
                    t === T.current && (y({
                        spec: t,
                        result: e
                    }), n ? .(e.will_be_invited))
                },
                onSettled: () => {
                    t === T.current && r ? .(!1)
                },
                onError: t => e ? void 0 : s({
                    variant: `error`,
                    title: `Could not preview the audience`,
                    description: t.message
                })
            })
        },
        D = (0, Q.useRef)(E);
    D.current = E;
    let O = (0, Q.useRef)(r);
    O.current = r, (0, Q.useEffect)(() => {
        O.current ? .(!0);
        let e = setTimeout(() => D.current(!0), 600);
        return () => clearTimeout(e)
    }, [S]);
    let k = () => a.mutate(b, {
            onSuccess: () => s({
                variant: `success`,
                title: `Audience saved`
            }),
            onError: e => s({
                variant: `error`,
                title: `Could not save the audience`,
                description: e.message
            })
        }),
        A = e.is_editable,
        ee = A && e.status === `DRAFT`,
        M = on({
            value: b,
            enabled: ee,
            blocked: null,
            save: e => new Promise((t, n) => {
                a.mutate(e, {
                    onSuccess: t,
                    onError: n
                })
            })
        });
    return (0, Z.jsxs)(`div`, {
        className: `flex flex-col gap-3`,
        children: [(0, Z.jsxs)(u, {
            variant: `glass`,
            className: `p-4`,
            children: [(0, Z.jsx)(`h3`, {
                className: `text-[13px] font-extrabold tracking-tight`,
                children: `Audience`
            }), (0, Z.jsx)(`p`, {
                className: `mb-3 text-[11px] text-[var(--ink-muted)]`,
                children: `Leave everything blank to ask the whole company.`
            }), (0, Z.jsxs)(`div`, {
                className: `grid gap-3 md:grid-cols-2`,
                children: [(0, Z.jsx)(Ur, {
                    label: `Departments`,
                    options: i.data ? .department ? ? [],
                    selected: (p.department_ids ? ? []).map(String),
                    disabled: !A,
                    onChange: e => w(`department_ids`, e)
                }), (0, Z.jsx)(Ur, {
                    label: `Sub-departments`,
                    options: i.data ? .sub_department ? ? [],
                    selected: (p.sub_department_ids ? ? []).map(String),
                    disabled: !A,
                    onChange: e => w(`sub_department_ids`, e)
                }), (0, Z.jsx)(Ur, {
                    label: `Designations`,
                    options: i.data ? .designation ? ? [],
                    selected: (p.designation_ids ? ? []).map(String),
                    disabled: !A,
                    onChange: e => w(`designation_ids`, e)
                }), (0, Z.jsx)(Ur, {
                    label: `Grades`,
                    options: i.data ? .grade ? ? [],
                    selected: (p.grade_ids ? ? []).map(String),
                    disabled: !A,
                    onChange: e => w(`grade_ids`, e)
                }), (0, Z.jsx)(Ur, {
                    label: `Work locations`,
                    options: i.data ? .location ? ? [],
                    selected: (p.work_location_ids ? ? []).map(String),
                    disabled: !A,
                    onChange: e => w(`work_location_ids`, e)
                }), (0, Z.jsxs)(`div`, {
                    className: `flex flex-col gap-1.5`,
                    children: [(0, Z.jsx)(l, {
                        label: `Reporting to`,
                        value: p.manager_employee_id ? String(p.manager_employee_id) : void 0,
                        disabled: !A,
                        placeholder: `Anyone`,
                        options: i.data ? .manager ? ? [],
                        onValueChange: e => m(t => ({ ...t,
                            manager_employee_id: Number(e)
                        }))
                    }), (0, Z.jsx)(d, {
                        label: `Include their whole reporting tree`,
                        checked: !!p.manager_include_subtree,
                        disabled: !A || !p.manager_employee_id,
                        onCheckedChange: e => m(t => ({ ...t,
                            manager_include_subtree: e === !0
                        }))
                    })]
                })]
            }), (0, Z.jsxs)(`div`, {
                className: `mt-3 grid gap-3 md:grid-cols-4`,
                children: [(0, Z.jsx)(f, {
                    label: `Joined on or after`,
                    type: `date`,
                    value: p.joined_on_or_after ? ? ``,
                    disabled: !A,
                    onChange: e => m(t => ({ ...t,
                        joined_on_or_after: e.target.value || void 0
                    }))
                }), (0, Z.jsx)(f, {
                    label: `Joined on or before`,
                    type: `date`,
                    value: p.joined_on_or_before ? ? ``,
                    disabled: !A,
                    onChange: e => m(t => ({ ...t,
                        joined_on_or_before: e.target.value || void 0
                    }))
                }), (0, Z.jsx)(f, {
                    label: `Min tenure (months)`,
                    type: `number`,
                    value: p.tenure_months_min == null ? `` : String(p.tenure_months_min),
                    disabled: !A,
                    onChange: e => m(t => ({ ...t,
                        tenure_months_min: e.target.value === `` ? void 0 : Number(e.target.value)
                    }))
                }), (0, Z.jsx)(f, {
                    label: `Max tenure (months)`,
                    type: `number`,
                    value: p.tenure_months_max == null ? `` : String(p.tenure_months_max),
                    disabled: !A,
                    onChange: e => m(t => ({ ...t,
                        tenure_months_max: e.target.value === `` ? void 0 : Number(e.target.value)
                    }))
                })]
            }), (0, Z.jsxs)(`div`, {
                className: `mt-3 flex flex-wrap items-end gap-4`,
                children: [(0, Z.jsx)(d, {
                    label: `Include people who have left`,
                    checked: !!p.include_inactive,
                    disabled: !A,
                    onCheckedChange: e => m(t => ({ ...t,
                        include_inactive: e === !0
                    }))
                }), (0, Z.jsx)(f, {
                    label: `Ask a random sample (%)`,
                    type: `number`,
                    className: `w-40`,
                    placeholder: `everyone`,
                    value: g,
                    disabled: !A,
                    onChange: e => _(e.target.value)
                })]
            })]
        }), (0, Z.jsxs)(`div`, {
            className: `p2-hc`,
            "aria-live": `polite`,
            children: [(0, Z.jsx)(`b`, {
                className: `p2-hc-n`,
                children: C ? C.will_be_invited : `—`
            }), (0, Z.jsx)(`div`, {
                className: `p2-hc-t`,
                children: C ? (0, Z.jsxs)(Z.Fragment, {
                    children: [C.will_be_invited === 1 ? `person` : `people`, ` will be asked`, C.matched === C.will_be_invited ? `` : ` · sampled from ${C.matched} matching`]
                }) : o.isPending ? `Counting…` : `Counting as you choose`
            }), (0, Z.jsx)(h, {
                variant: `secondary`,
                onClick: () => E(),
                loading: o.isPending,
                children: `Count again`
            })]
        }), C && C.will_be_invited > 0 && C.will_be_invited < e.anonymity_threshold ? (0, Z.jsxs)(`p`, {
            className: `p2-warn`,
            role: `note`,
            children: [`Only `, C.will_be_invited, ` `, C.will_be_invited === 1 ? `person` : `people`, ` — fewer than `, e.anonymity_threshold, `, the smallest group results are reported for. Nothing from this survey would be shown.`]
        }) : null, C ? .names_suppressed ? (0, Z.jsxs)(`p`, {
            className: `p2-note`,
            children: [`Names are not shown for a `, e.anonymity_mode.toLowerCase(), ` survey — a list of who was asked is most of what is needed to work out who said what.`]
        }) : C && C.sample.length > 0 ? (0, Z.jsxs)(`p`, {
            className: `p2-note`,
            children: [`For example: `, C.sample.join(`, `)]
        }) : null, A ? (0, Z.jsx)(`div`, {
            className: `flex justify-end`,
            children: ee ? (0, Z.jsx)(cn, {
                state: M.state
            }) : (0, Z.jsx)(h, {
                onClick: k,
                loading: a.isPending,
                children: `Save audience`
            })
        }) : null]
    })
}

function Ur({
    label: e,
    options: t,
    selected: n,
    disabled: r,
    onChange: i
}) {
    let [a, o] = (0, Q.useState)(``), s = (0, Q.useMemo)(() => a.trim() === `` ? t : t.filter(e => e.label.toLowerCase().includes(a.trim().toLowerCase())), [t, a]);
    return (0, Z.jsxs)(`div`, {
        children: [(0, Z.jsxs)(`div`, {
            className: `mb-1 flex items-baseline justify-between`,
            children: [(0, Z.jsx)(`span`, {
                className: `text-xs font-semibold`,
                children: e
            }), n.length > 0 ? (0, Z.jsxs)(`button`, {
                type: `button`,
                className: `text-[11px] text-[var(--accent)]`,
                onClick: () => i([]),
                children: [`Clear `, n.length]
            }) : null]
        }), t.length > 8 ? (0, Z.jsx)(f, {
            className: `mb-1`,
            placeholder: `Search ${e.toLowerCase()}`,
            value: a,
            disabled: r,
            onChange: e => o(e.target.value)
        }) : null, (0, Z.jsx)(`div`, {
            className: `max-h-36 overflow-y-auto rounded-[var(--r-sm)] border border-[var(--edge-soft)] p-2`,
            children: s.length === 0 ? (0, Z.jsx)(`p`, {
                className: `text-[11px] text-[var(--ink-muted)]`,
                children: `Nothing to choose from.`
            }) : s.map(e => (0, Z.jsx)(d, {
                label: e.label,
                disabled: r,
                checked: n.includes(e.value),
                onCheckedChange: t => i(t === !0 ? [...n, e.value] : n.filter(t => t !== e.value))
            }, e.value))
        })]
    })
}
var Wr = {
        mode: `INTERCEPT`,
        event: `LOGIN`,
        delay_seconds: 3,
        eligible_roles: [],
        one_per: `EMPLOYEE`,
        suppress_when: [],
        dismiss: {
            interval_hours: 24,
            max: 3
        }
    },
    Gr = [{
        value: `ceo`,
        label: `Admin / owner`,
        hint: `Full control of the account`
    }, {
        value: `hr_admin`,
        label: `HR Admin`,
        hint: `People and payroll`
    }, {
        value: `finance_admin`,
        label: `Finance Admin`,
        hint: `Salary, bank and sensitive details`
    }, {
        value: `hr_executive`,
        label: `HR Executive`,
        hint: `People ops, no payroll access`
    }, {
        value: `hr_vendor_admin`,
        label: `HR Vendor Admin`,
        hint: `Vendor and contractor payouts`
    }, {
        value: `manager`,
        label: `Manager`,
        hint: `Approves for their own team`
    }, {
        value: `employee`,
        label: `Employee`,
        hint: `Self-service only`
    }],
    Kr = [{
        value: `FIRST_LOGIN`,
        label: `Not on someone’s first-ever login`,
        hint: `A brand-new account has nothing to say about the product yet.`,
        implemented: !0
    }, {
        value: `PAYROLL_RUN_ACTIVE`,
        label: `Not during an active payroll run`,
        hint: `Not implemented yet — selecting this has no effect until payroll defines what "active" means. It never suppresses in the meantime.`,
        implemented: !1
    }];

function qr(e, t, n) {
    if (e.mode !== `INTERCEPT`) return null;
    if (e.one_per === `COMPANY` && t !== `IDENTIFIED`) {
        let e = `One response per company needs an identified survey: with a single respondent per account, the answers are attributable however this survey is labelled.`;
        return n ? `${e} Anonymity is locked once a survey is running, so this cannot be changed here — ask for one response per employee instead.` : `${e} Either switch anonymity to Identified, or ask for one response per employee.`
    }
    return e.eligible_roles.length === 0 ? `Choose at least one role, or the survey will never be shown to anybody.` : null
}

function Jr(e) {
    if (e.mode !== `INTERCEPT`) return `Sent as invitations by email, push and in-app when the survey is launched.`;
    let t = e.eligible_roles.map(e => Gr.find(t => t.value === e) ? .label ? ? e),
        n = t.length === 0 ? `nobody yet — no role is picked` : t.length === Gr.length ? `any role` : t.join(`, `),
        r = e.one_per === `COMPANY` ? `the first eligible person in each account` : `every eligible person`,
        i = e.dismiss.max;
    return `Shown to ${r} (${n}), ${e.delay_seconds}s after the dashboard loads. “Maybe later” brings it back after ${e.dismiss.interval_hours}h, and it stops asking after ${i} refusal${i===1?``:`s`}.`
}

function Yr({
    survey: e
}) {
    let t = qe(e.uu),
        {
            toast: n
        } = c(),
        r = e.settings ? .trigger ? ? null,
        [i, a] = (0, Q.useState)(r ? .mode === `INTERCEPT` ? { ...Wr,
            ...r
        } : { ...Wr,
            mode: `INVITE`
        }),
        [o, s] = (0, Q.useState)(!1),
        p = e.status === `RUNNING`,
        m = (0, Q.useMemo)(() => qr(i, e.anonymity_mode, p), [i, e.anonymity_mode, p]),
        g = i.mode === `INTERCEPT`,
        _ = e => a(t => ({ ...t,
            ...e
        })),
        v = (e, t) => _({
            eligible_roles: t ? [...i.eligible_roles, e] : i.eligible_roles.filter(t => t !== e)
        }),
        y = () => {
            if (s(!0), m) return;
            let r = { ...e.settings ? ? {},
                trigger : i
            };
            t.mutate({
                settings: r
            }, {
                onSuccess: () => n({
                    variant: `success`,
                    title: `Delivery saved`
                }),
                onError: e => n({
                    variant: `error`,
                    title: `Could not save delivery`,
                    description: e.message
                })
            })
        },
        b = e.is_editable && e.status === `DRAFT`,
        x = on({
            value: i,
            enabled: b,
            blocked: m ? `Not saved — ${m}` : null,
            save: n => new Promise((r, i) => {
                t.mutate({
                    settings: { ...e.settings ? ? {},
                        trigger : n
                    }
                }, {
                    onSuccess: r,
                    onError: i
                })
            })
        });
    return (0, Z.jsxs)(`div`, {
        className: `flex flex-col gap-3`,
        children: [(0, Z.jsxs)(u, {
            variant: `glass`,
            className: `p-4`,
            children: [(0, Z.jsx)(`h3`, {
                className: `text-[13px] font-extrabold tracking-tight`,
                children: `How this survey reaches people`
            }), (0, Z.jsx)(`p`, {
                className: `mb-3 text-[11px] text-[var(--ink-muted)]`,
                children: Jr(i)
            }), (0, Z.jsx)(l, {
                label: `Delivery`,
                value: i.mode,
                onValueChange: e => _({
                    mode: e
                }),
                options: [{
                    value: `INVITE`,
                    label: `Invitations — email, push and in-app links`
                }, {
                    value: `INTERCEPT`,
                    label: `In-product — ask inside the app after login`
                }]
            })]
        }), g ? (0, Z.jsxs)(Z.Fragment, {
            children: [(0, Z.jsxs)(u, {
                variant: `glass`,
                className: `p-4`,
                children: [(0, Z.jsx)(`h3`, {
                    className: `mb-2 text-[13px] font-extrabold tracking-tight`,
                    children: `When it appears`
                }), (0, Z.jsxs)(`div`, {
                    className: `grid gap-3 md:grid-cols-2`,
                    children: [(0, Z.jsx)(l, {
                        label: `Trigger`,
                        value: i.event,
                        disabled: !0,
                        onValueChange: () => {},
                        options: [{
                            value: `LOGIN`,
                            label: `After login, once the dashboard has loaded`
                        }]
                    }), (0, Z.jsx)(f, {
                        label: `Wait before showing (seconds)`,
                        type: `number`,
                        min: 0,
                        max: 120,
                        value: String(i.delay_seconds),
                        onChange: e => _({
                            delay_seconds: Number(e.target.value)
                        }),
                        hint: `So it never competes with the first paint. Up to 120s.`
                    })]
                })]
            }), (0, Z.jsxs)(u, {
                variant: `glass`,
                className: `p-4`,
                children: [(0, Z.jsx)(`h3`, {
                    className: `text-[13px] font-extrabold tracking-tight`,
                    children: `Who sees it`
                }), (0, Z.jsx)(`p`, {
                    className: `mb-2 text-[11px] text-[var(--ink-muted)]`,
                    children: `Checked against the person’s role on the server, never against anything the browser claims. Partners and pre-joiners are never shown an in-product survey.`
                }), (0, Z.jsx)(`div`, {
                    className: `flex flex-col gap-1.5`,
                    children: Gr.map(e => (0, Z.jsxs)(`div`, {
                        children: [(0, Z.jsx)(d, {
                            label: e.label,
                            checked: i.eligible_roles.includes(e.value),
                            onCheckedChange: t => v(e.value, t === !0)
                        }), (0, Z.jsx)(`p`, {
                            className: `ml-6 text-[11px] text-[var(--ink-muted)]`,
                            children: e.hint
                        })]
                    }, e.value))
                }), (0, Z.jsx)(`div`, {
                    className: `mt-3`,
                    children: (0, Z.jsx)(l, {
                        label: `How often`,
                        value: i.one_per,
                        onValueChange: e => _({
                            one_per: e
                        }),
                        options: [{
                            value: `EMPLOYEE`,
                            label: `Ask every eligible person`
                        }, {
                            value: `COMPANY`,
                            label: `Ask one person per account — the first to see it`
                        }]
                    })
                })]
            }), (0, Z.jsxs)(u, {
                variant: `glass`,
                className: `p-4`,
                children: [(0, Z.jsx)(`h3`, {
                    className: `mb-2 text-[13px] font-extrabold tracking-tight`,
                    children: `When to hold back`
                }), (0, Z.jsx)(`div`, {
                    className: `flex flex-col gap-2`,
                    children: Kr.filter(e => e.implemented || i.suppress_when.includes(e.value)).map(e => (0, Z.jsxs)(`div`, {
                        children: [(0, Z.jsx)(d, {
                            label: e.label,
                            checked: i.suppress_when.includes(e.value),
                            onCheckedChange: t => _({
                                suppress_when: t === !0 ? [...i.suppress_when, e.value] : i.suppress_when.filter(t => t !== e.value)
                            })
                        }), (0, Z.jsx)(`p`, {
                            className: `ml-6 text-[11px] ${e.implemented?`text-[var(--ink-muted)]`:`text-[var(--warning)]`}`,
                            children: e.hint
                        })]
                    }, e.value))
                })]
            }), (0, Z.jsxs)(u, {
                variant: `glass`,
                className: `p-4`,
                children: [(0, Z.jsx)(`h3`, {
                    className: `mb-2 text-[13px] font-extrabold tracking-tight`,
                    children: `If they say “maybe later”`
                }), (0, Z.jsxs)(`div`, {
                    className: `grid gap-3 md:grid-cols-2`,
                    children: [(0, Z.jsx)(f, {
                        label: `Ask again after (hours)`,
                        type: `number`,
                        min: 1,
                        value: String(i.dismiss.interval_hours),
                        onChange: e => _({
                            dismiss: { ...i.dismiss,
                                interval_hours: Number(e.target.value)
                            }
                        })
                    }), (0, Z.jsx)(f, {
                        label: `Stop asking after (refusals)`,
                        type: `number`,
                        min: 1,
                        value: String(i.dismiss.max),
                        onChange: e => _({
                            dismiss: { ...i.dismiss,
                                max: Number(e.target.value)
                            }
                        }),
                        hint: `Counted per account, not per person.`
                    })]
                })]
            })]
        }) : null, o && m ? (0, Z.jsx)(`p`, {
            role: `alert`,
            className: `text-xs text-[var(--danger)]`,
            "data-testid": `trigger-problem`,
            children: m
        }) : m ? (0, Z.jsx)(`p`, {
            className: `text-xs text-[var(--ink-muted)]`,
            "data-testid": `trigger-warning`,
            children: m
        }) : null, (0, Z.jsx)(`div`, {
            className: `flex justify-end`,
            children: b ? (0, Z.jsx)(cn, {
                state: x.state
            }) : (0, Z.jsx)(h, {
                onClick: y,
                loading: t.isPending,
                children: `Save delivery`
            })
        })]
    })
}

function Xr({
    tabs: e,
    active: t,
    onSelect: n,
    before: r
}) {
    return (0, Z.jsxs)(`div`, {
        className: `p2-subtabs p2-wtabs`,
        role: `tablist`,
        "aria-label": `Survey workspace`,
        children: [r, e.map(e => (0, Z.jsxs)(`button`, {
            type: `button`,
            role: `tab`,
            "aria-selected": e.key === t,
            className: `p2-stab${e.key===t?` active`:``}`,
            onClick: () => n(e.key),
            children: [e.label, e.badge ? (0, Z.jsx)(`span`, {
                className: `p2-tab-badge ${e.badge.tone}`,
                children: e.badge.text
            }) : null]
        }, e.key))]
    })
}
var Zr = {
        DRAFT: `muted`,
        SCHEDULED: `warn`,
        RUNNING: `good`,
        CLOSED: `muted`,
        ARCHIVED: `muted`,
        CANCELLED: `muted`
    },
    Qr = {
        SCHEDULED: `Schedule`,
        RUNNING: `Start collecting`,
        CLOSED: `Close`,
        ARCHIVED: `Archive survey…`,
        CANCELLED: `Cancel survey…`
    },
    $r = {
        CANCELLED: {
            title: `Cancel this survey?`,
            message: `Cancelling is permanent — a cancelled survey cannot be reopened, rescheduled or launched. Any responses already collected stay, but nothing further can be gathered. To stop collecting for now and keep your options open, use Close instead.`
        },
        ARCHIVED: {
            title: `Archive this survey?`,
            message: `Archiving is permanent — an archived survey cannot be reopened or relaunched. Its results remain readable.`
        }
    },
    ei = [`build`, `audience`, `delivery`, `actions`],
    ti = [{
        value: `ANONYMOUS`,
        label: `Anonymous`,
        hint: `Nothing stored links an answer to the person`
    }, {
        value: `CONFIDENTIAL`,
        label: `Confidential`,
        hint: `Stored, never shown with the answers`
    }, {
        value: `IDENTIFIED`,
        label: `Identified`,
        hint: `Names recorded with the answers`
    }];

function ni({
    uu: e,
    initialTab: t,
    isNew: r = !1
}) {
    let {
        data: a,
        isLoading: o,
        error: s
    } = We(e), l = Ge(), u = Qe(e), d = Ze(e), f = tt(e), m = nt(e), _ = qe(e), v = Xe(e), {
        toast: y
    } = c(), b = i(), [x, S] = (0, Q.useState)(ei.includes(t) ? t : `build`), [C, w] = (0, Q.useState)(null), [T, E] = (0, Q.useState)(null), [D, O] = (0, Q.useState)(!1), [k, A] = (0, Q.useState)(void 0), [ee, j] = (0, Q.useState)(!1), [M, N] = (0, Q.useState)(null);
    if (o) return (0, Z.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, Z.jsx)(p, {
            h: 24,
            w: `33%`
        }), (0, Z.jsx)(p, {
            h: 128,
            style: {
                marginTop: 12
            }
        })]
    });
    if (s || !a) return (0, Z.jsx)(`div`, {
        className: `p2-card`,
        children: (0, Z.jsx)(`p`, {
            className: `p2-err`,
            role: `alert`,
            children: s ? .message || `This survey could not be loaded.`
        })
    });
    let P = e => d.mutate(e, {
            onSuccess: () => y({
                variant: `success`,
                title: `Survey ${e.toLowerCase()}`
            }),
            onError: e => y({
                variant: `error`,
                title: `That change is not allowed`,
                description: e.message
            })
        }),
        F = () => f.mutate(void 0, {
            onSuccess: e => {
                y({
                    variant: `success`,
                    title: `Launched`,
                    description: `${e.cycle.recipients} people are being invited.`
                }), j(!1), b({
                    to: `/surveys/results/$uu`,
                    params: {
                        uu: a.uu
                    }
                })
            },
            onError: e => y({
                variant: `error`,
                title: `Could not launch`,
                description: e.message
            })
        }),
        I = a.status === `DRAFT` || a.status === `SCHEDULED`,
        L = M ? $r[M] : void 0,
        R = M && L ? {
            status: M,
            copy: L,
            label: (Qr[M] ? ? `Confirm`).replace(`…`, ``)
        } : null,
        z = k ? .answerable ? ? a.pages.flatMap(e => e.questions).filter(e => e.type !== `section`).length,
        B = u.data ? .resolved_count,
        V = _n(a.title),
        te = V ? `Give the survey a name` : z === 0 ? `Add at least one question that takes an answer` : k ? .unsaved ? `Finish the questions that still need attention` : B === 0 ? `This audience matches nobody` : null,
        H = a.settings ? .trigger ? .mode === `INTERCEPT`,
        ne = H ? `as a popup in Kredily` : `by email`,
        re = JSON.stringify(a.settings ? .trigger ? .eligible_roles ? ? []),
        U = T && T.roles === re ? T.count : null,
        W = U ? ? B ? ? null,
        G = W == null && (u.isLoading || D),
        K = W == null ? G ? `Counting who will be asked ${ne}…` : `Ready to send ${ne} — check the headcount to see how many` : `Ready to send to ${W} ${W===1?`person`:`people`} ${ne}`,
        ie = W == null ? G ? `Counting…` : `Everyone, until you narrow it` : `${W} ${W===1?`person`:`people`}`,
        ae = H ? `A popup inside Kredily` : `Invitations by email`,
        oe = k ? .firstProblem ? ? null,
        se = [{
            key: `name`,
            label: `Name`,
            detail: V ? `Still “${hn}”` : a.title,
            state: V ? `todo` : `ok`
        }, {
            key: `questions`,
            label: `Questions`,
            detail: z === 0 ? `Nothing to answer yet` : k ? .unsaved ? oe ? .message ? ? `Some questions need attention` : `${z} question${z===1?``:`s`}, all complete`,
            state: z === 0 ? `todo` : k ? .unsaved ? `warn` : `ok`,
            onGo: () => {
                S(`build`), k ? .unsaved && oe ? .id && w(e => ({
                    id: oe.id,
                    n: (e ? .n ? ? 0) + 1
                }))
            }
        }, {
            key: `anonymity`,
            label: `Anonymity`,
            detail: `${a.anonymity_mode.charAt(0)}${a.anonymity_mode.slice(1).toLowerCase()} · groups of ${a.anonymity_threshold}+`,
            state: `ok`
        }, {
            key: `audience`,
            label: `Audience`,
            detail: B === 0 && U == null ? `Matches nobody` : ie,
            state: B === 0 && U == null ? `warn` : `ok`,
            onGo: () => S(`audience`)
        }, {
            key: `delivery`,
            label: `Delivery`,
            detail: ae,
            state: `ok`,
            onGo: () => S(`delivery`)
        }],
        ce = e => {
            let t = se.find(t => t.key === e);
            if (t) return e === `questions` && t.state !== `warn` ? z > 0 ? {
                text: String(z),
                tone: `muted`
            } : void 0 : t.state === `ok` ? {
                text: `✓`,
                tone: `ok`
            } : t.state === `warn` ? {
                text: `!`,
                tone: `warn`
            } : void 0
        };
    return (0, Z.jsxs)(Z.Fragment, {
        children: [(0, Z.jsx)(`div`, {
            className: `p2-hdr`,
            children: (0, Z.jsxs)(`div`, {
                className: `p2-hdr-top`,
                children: [(0, Z.jsx)(`h1`, {
                    className: `p2-h`,
                    children: a.title || `Untitled survey`
                }), (0, Z.jsx)(`span`, {
                    className: `p2-pill ${Zr[a.status]}`,
                    children: a.status
                }), (0, Z.jsx)(`span`, {
                    className: `p2-pill muted`,
                    children: a.anonymity_mode
                }), (0, Z.jsxs)(`div`, {
                    className: `p2-card-actions`,
                    children: [a.status === `RUNNING` ? (0, Z.jsx)(h, {
                        variant: `secondary`,
                        loading: m.isPending,
                        disabled: rn(a.end_at),
                        title: rn(a.end_at) ? `The end date has passed — move it on the Delivery tab to remind people.` : void 0,
                        onClick: () => m.mutate(void 0, {
                            onSuccess: () => y({
                                variant: `success`,
                                title: `Reminders are being sent`
                            }),
                            onError: e => y({
                                variant: `error`,
                                title: `Could not send reminders`,
                                description: e.message
                            })
                        }),
                        children: `Remind non-responders`
                    }) : null, a.allowed_transitions.filter(e => e !== `RUNNING` || !I).filter(e => e !== `SCHEDULED`).map(e => (0, Z.jsx)(h, {
                        variant: `secondary`,
                        loading: d.isPending,
                        onClick: () => $r[e] ? N(e) : P(e),
                        children: Qr[e] ? ? e
                    }, e))]
                }), (0, Z.jsxs)(`p`, {
                    className: `p2-sub`,
                    children: [`Results are only reported for groups of `, a.anonymity_threshold, ` or more.`]
                })]
            })
        }), (0, Z.jsx)(Xr, {
            active: x,
            onSelect: S,
            before: a.status === `DRAFT` ? null : (0, Z.jsx)(n, {
                to: `/surveys/results/$uu`,
                params: {
                    uu: a.uu
                },
                className: `p2-stab`,
                children: `Results`
            }),
            tabs: [{
                key: `build`,
                label: `Questions`,
                badge: ce(`questions`)
            }, {
                key: `audience`,
                label: `Audience`,
                badge: ce(`audience`)
            }, {
                key: `delivery`,
                label: `Delivery`,
                badge: ce(`delivery`)
            }, ...a.status === `DRAFT` ? [] : [{
                key: `actions`,
                label: `Actions`
            }]]
        }), (0, Z.jsxs)(`div`, {
            className: `p2-studio${I?``:` solo`}`,
            children: [(0, Z.jsxs)(`div`, {
                className: `p2-studio-main`,
                children: [(0, Z.jsx)(`div`, {
                    role: `tabpanel`,
                    style: {
                        display: x === `build` ? void 0 : `none`
                    },
                    children: (0, Z.jsx)(Nn, {
                        survey: a,
                        onDraftChange: A,
                        focusRequest: C,
                        templates: l.data ? .results ? ? [],
                        modes: ti,
                        untitled: hn,
                        isNew: r
                    })
                }), (0, Z.jsx)(`div`, {
                    role: `tabpanel`,
                    style: {
                        display: x === `audience` ? void 0 : `none`
                    },
                    children: u.isLoading ? (0, Z.jsx)(p, {
                        h: 128
                    }) : u.data ? (0, Z.jsx)(Hr, {
                        survey: a,
                        saved: u.data,
                        onPreviewed: e => E({
                            count: e,
                            roles: re
                        }),
                        onCounting: O
                    }) : null
                }), (0, Z.jsxs)(`div`, {
                    role: `tabpanel`,
                    style: {
                        display: x === `delivery` ? void 0 : `none`
                    },
                    children: [(0, Z.jsx)(an, {
                        endAt: a.end_at,
                        status: a.status,
                        onSave: e => _.mutateAsync({
                            end_at: e
                        })
                    }), (0, Z.jsx)(Yr, {
                        survey: a
                    })]
                }), x === `actions` && a.status !== `DRAFT` ? (0, Z.jsx)(`div`, {
                    role: `tabpanel`,
                    children: (0, Z.jsx)(Xt, {
                        surveyUu: a.uu
                    })
                }) : null]
            }), I ? (0, Z.jsx)(Qt, {
                items: se,
                blocker: te,
                ready: K,
                label: W == null ? `Launch` : `Launch to ${W}`,
                onLaunch: () => j(!0),
                testSending: v.isPending,
                fine: `Results are only reported for groups of ${a.anonymity_threshold} or more.`,
                onTestSend: () => v.mutate(void 0, {
                    onSuccess: e => y({
                        variant: `success`,
                        title: `Test invitation sent`,
                        description: `Check ${e?.sent_to??`your inbox`}. Nobody else received it.`
                    }),
                    onError: e => y({
                        variant: `error`,
                        title: `Could not send the test`,
                        description: e.message
                    })
                })
            }) : null]
        }), R ? (0, Z.jsx)(g, {
            open: !0,
            title: R.copy.title,
            message: R.copy.message,
            confirmLabel: R.label,
            variant: `danger`,
            onConfirm: () => {
                P(R.status), N(null)
            },
            onCancel: () => N(null)
        }) : null, ee ? (0, Z.jsx)(g, {
            open: !0,
            title: `Launch this survey?`,
            message: (H ? `It will appear as a popup for ${B==null?`everyone in the saved audience`:`${B} ${B===1?`person`:`people`}`} when they next open Kredily — no email is sent. ` : `${B==null?`Everyone matching the saved audience`:`${B} ${B===1?`person`:`people`}`} will be invited by email and in-app. `) + `The anonymity setting (${a.anonymity_mode.toLowerCase()}) locks once collection starts — people answer based on the promise it makes.`,
            confirmLabel: `Launch`,
            variant: `primary`,
            onConfirm: F,
            onCancel: () => j(!1)
        }) : null]
    })
}
export {
    je as A, an as C, ge as D, rt as E, ve as O, on as S, Rt as T, gn as _, hr as a, ln as b, nr as c, ar as d, Qn as f, Nn as g, Hn as h, Nr as i, U as k, tr as l, Jn as m, Xr as n, pr as o, Yn as p, Lr as r, sr as s, ni as t, $n as u, _n as v, Qt as w, cn as x, fn as y
};