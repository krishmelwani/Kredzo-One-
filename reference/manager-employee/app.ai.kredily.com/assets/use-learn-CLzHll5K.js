import {
    p as e,
    t
} from "./useQuery-DNYBQ5CA.js";
import {
    t as n
} from "./useMutation-BkznPyBG.js";
import {
    _ as r,
    d as i,
    f as a,
    g as o,
    h as s,
    l as ee,
    m as c,
    o as l,
    r as u,
    s as d
} from "./schemas-0EXweDvc.js";
var f = u([`draft`, `in_review`, `published`, `archived`]),
    te = u([`video`, `document`, `text`, `quiz`]),
    p = u([`not_started`, `in_progress`, `completed`, `overdue`]),
    ne = u([`rule`, `manual`, `self`]),
    re = u([`immediate`, `on_joining`]),
    ie = u([`video`, `document`, `rich_text`, `link`, `quiz_ref`]);

function m(e) {
    return a({
        items: l(e),
        total: i(),
        limit: i(),
        offset: i()
    })
}
var h = a({
        id: i(),
        name: s(),
        category: s().default(``),
        people_with_proficiency: i().optional(),
        level_anchors: s().default(``)
    }),
    g = a({
        skill_id: i(),
        level: i().default(1),
        name: s().optional()
    }),
    _ = a({
        role_requirements: l(a({
            designation_id: i(),
            designation_name: s().default(``),
            skills: l(g).default([])
        })).default([])
    }),
    ae = a({
        id: i(),
        text: s(),
        options: l(s()),
        multi: d().default(!1),
        order: i().default(0),
        correct: l(i()).optional(),
        explanation: s().nullable().optional(),
        source_bank_question_id: i().nullable().optional()
    }),
    oe = a({
        id: i(),
        pass_pct: i().default(70),
        time_limit_minutes: i().nullable().default(null),
        max_attempts: i().nullable().default(null),
        questions: l(ae).default([])
    }),
    se = a({
        video_url: s().optional(),
        file_key: s().optional(),
        html: s().optional()
    }).nullable().default(null),
    ce = a({
        id: i(),
        title: s(),
        type: te,
        minutes: i().nullable().default(null),
        order: i().default(0),
        block_id: i().nullable().default(null),
        content: se,
        quiz_id: i().nullable().default(null)
    }),
    le = a({
        enrolled: i().default(0),
        completed_pct: i().default(0)
    }),
    v = a({
        id: i(),
        title: s(),
        category: s().default(``),
        level: s().default(``),
        icon: s().default(`📘`),
        gradient: i().default(0),
        duration_minutes: i().nullable().default(null),
        version: i().default(1),
        status: f,
        skills: l(g).default([]),
        has_certificate: d().default(!1),
        pass_pct: i().nullable().default(null),
        description: s().default(``),
        cover_url: s().nullable().default(null),
        stats: le.optional(),
        created_at: s().optional(),
        updated_at: s().optional(),
        created_by_id: i().nullable().optional(),
        ai_assisted: d().optional()
    }),
    y = v.extend({
        lessons: l(ce).default([]),
        quiz: oe.nullable().default(null)
    }),
    ue = a({
        course_id: i(),
        order: i().default(0),
        order_type: u([`sequential`, `free`]).default(`free`),
        due_offset_days: i().nullable().default(null),
        title: s().default(``),
        duration_minutes: i().nullable().default(null),
        icon: s().default(`📗`),
        gradient: i().nullable().default(null)
    }),
    de = a({
        enrolled: i().default(0),
        completed_pct: i().default(0)
    }),
    b = a({
        id: i(),
        title: s(),
        description: s().default(``),
        icon: s().default(`🧭`),
        gradient: i().default(0),
        has_certificate: d().default(!1),
        status: f,
        courses: l(ue).default([]),
        stats: de.optional(),
        created_at: s().optional(),
        updated_at: s().optional()
    }),
    x = a({
        id: i(),
        title: s(),
        type: ie,
        icon: s().default(`📄`),
        version: i().default(1),
        file_key: s().nullable().default(null),
        url: s().nullable().default(null),
        html: s().nullable().default(null),
        bank_id: i().nullable().default(null),
        bank_title: s().nullable().default(null),
        used_in_courses: i().default(0),
        updated_at: s().optional()
    }),
    S = a({
        id: i(),
        title: s(),
        description: s().default(``),
        tags: s().default(``),
        questions_count: i().nullable().default(null),
        used_by_quizzes: i().nullable().default(null),
        updated_at: s().optional()
    });
a({
    items: l(S).default([])
});
var C = a({
    id: i(),
    text: s(),
    options: l(s()),
    correct: l(i()).default([]),
    multi: d().default(!1),
    explanation: s().nullable().default(``),
    order: i().default(0)
});
a({
    items: l(C).default([])
}), S.extend({
    questions: l(C).default([])
}), a({
    items: l(a({
        text: s(),
        options: l(s()),
        correct: l(i()).default([]),
        multi: d().default(!1),
        explanation: s().nullable().default(``),
        order: i().default(0),
        source_bank_question_id: i()
    })).default([])
});
var fe = a({
    bank_question_id: i(),
    text: s(),
    answered: i().default(0),
    miss_pct: i().default(0),
    discrimination: i().nullable().default(null),
    verdict: u([`healthy`, `too_hard`, `weak`])
});
a({
    banks: l(a({
        bank_id: i(),
        title: s(),
        rows: l(fe).default([])
    })).default([]),
    attempts_considered: i().default(0),
    attempts_total: i().default(0),
    attempts_skipped: i().default(0)
});
var pe = a({
        file_key: s(),
        upload: a({
            url: s(),
            fields: c(s(), s()).default({})
        })
    }),
    me = a({
        url: s()
    }),
    he = a({
        departments: l(i()).default([]),
        locations: l(i()).default([]),
        designations: l(i()).default([]),
        employee_ids: l(i()).default([])
    }),
    w = a({
        id: i(),
        name: s(),
        audience: he,
        journey_id: i().nullable().default(null),
        journey_title: s().nullable().optional(),
        course_id: i().nullable().default(null),
        course_title: s().nullable().optional(),
        trigger: re,
        due_offset_days: i().nullable().default(null),
        recurrence: u([`every_new_match`, `once`]).default(`every_new_match`),
        active: d().default(!0),
        matched_count: i().default(0),
        last_run_at: s().nullable().default(null),
        created_at: s().optional()
    }),
    ge = a({
        matched_count: i()
    }),
    _e = a({
        items: c(s(), a({
            journeys: i(),
            courses: i()
        }))
    }),
    T = a({
        not_started: i().default(0),
        in_progress: i().default(0),
        completed: i().default(0),
        overdue: i().default(0)
    }),
    E = a({
        id: i(),
        employee_id: i(),
        employee_name: s().default(``),
        employee_number: s().default(``),
        department: s().default(``),
        journey_id: i().nullable().default(null),
        journey_title: s().nullable().default(null),
        course_id: i().nullable().default(null),
        course_title: s().nullable().default(null),
        src: ne,
        src_rule_id: i().nullable().default(null),
        status: p,
        progress_pct: i().default(0),
        due_date: s().nullable().default(null),
        course_version: i().nullable().default(null),
        enrolled_at: s().optional(),
        completed_at: s().nullable().default(null),
        score_pct: i().nullable().optional()
    }),
    ve = a({
        departments: l(s()).default([]),
        sources: l(s()).default([]),
        statuses: l(s()).default([]),
        learning: l(a({
            kind: s(),
            id: i().nullable().default(null),
            title: s().default(``)
        })).default([])
    }),
    ye = a({
        total: i().default(0),
        people: i().default(0),
        rule_sourced: i().default(0),
        completed: i().default(0),
        overdue: i().default(0),
        overdue_people: i().default(0)
    }),
    D = m(E).extend({
        funnels: T,
        facets: ve.optional(),
        aggregates: ye.optional(),
        avg_score: i().nullable().optional()
    }),
    O = a({
        queued: i()
    }),
    k = a({
        queued: i().default(0),
        already_reminded_today: i().default(0)
    }),
    be = a({
        created: i(),
        skipped_existing: i(),
        errors: l(a({
            employee_id: o([i(), s()]).nullable(),
            error: s()
        })).default([])
    }),
    xe = a({
        course_id: i(),
        status: p,
        progress_pct: i().default(0),
        due_date: s().nullable().default(null),
        order_type: u([`sequential`, `free`]).default(`free`),
        locked: d().default(!1),
        locked_reason: s().nullable().default(null)
    }),
    Se = E.extend({
        courses: l(xe).default([])
    }),
    Ce = a({
        lesson_progress: a({
            lesson_id: i().optional(),
            seconds_spent: i().default(0),
            completed: d().default(!1)
        }).partial().default({}),
        enrollment: a({
            status: p,
            progress_pct: i().default(0)
        }),
        course_completed: d().default(!1)
    }),
    we = a({
        question_id: i(),
        picked: l(i()).default([]),
        is_correct: d(),
        correct: l(i()).optional(),
        explanation: s().nullable().optional()
    }),
    A = a({
        id: i(),
        verify_id: s(),
        title: s(),
        display_id: s(),
        employee_id: i().optional(),
        course_id: i().nullable().optional(),
        course_version: i().nullable().optional(),
        journey_id: i().nullable().optional(),
        issued_at: s().nullable().default(null),
        revoked: d().default(!1)
    }),
    Te = a({
        score_pct: i(),
        passed: d(),
        attempt_no: i(),
        attempts_left: i().nullable().default(null),
        review: l(we).default([]),
        course_completed: d().default(!1),
        certificate: A.nullable().default(null)
    }),
    j = a({
        course_id: i(),
        title: s().default(``),
        category: s().default(``),
        level: s().default(``),
        icon: s().default(`📘`),
        gradient: i().default(0),
        duration_minutes: i().nullable().default(null)
    }),
    Ee = a({
        employee_id: i(),
        name: s().default(`Employee`),
        department: s().default(``),
        points: i().default(0),
        rank: i(),
        is_me: d().default(!1)
    }),
    De = a({
        today: l(a({
            course_id: i().nullable().default(null),
            journey_id: i().nullable().default(null),
            title: s().default(``),
            status: p.optional(),
            progress_pct: i().default(0)
        })).default([]),
        resume: l(a({
            course_id: i(),
            lesson_order: i().default(0),
            progress_pct: i().default(0),
            title: s().default(``)
        })).default([]),
        due_this_week: l(a({
            course_id: i().nullable().default(null),
            journey_id: i().nullable().default(null),
            title: s().default(``),
            due_date: s().nullable().default(null),
            days_left: i().nullable().default(null)
        })).default([]),
        streak_weeks: i().default(0),
        points: i().default(0),
        week_pct: i().default(0),
        leaderboard_period: s().default(``),
        org_rank: i().nullable().default(null),
        leaderboard: l(Ee).default([]),
        recently_viewed: l(j).default([]),
        recommended: l(j.extend({
            reason: s().default(``)
        })).default([])
    }),
    M = a({
        course_id: i().nullable().default(null),
        journey_id: i().nullable().default(null),
        title: s().default(``),
        date: s()
    }),
    Oe = a({
        due: l(M).default([]),
        upcoming: l(M).default([]),
        recently_assigned: l(M).default([]),
        completed: l(M).default([])
    }),
    N = a({
        accent: s().default(`#5b5bff`),
        signature_name: s().default(``),
        signature_title: s().default(``),
        logo_file_key: s().default(``),
        signature_file_key: s().default(``)
    }),
    P = {
        accent: `#5b5bff`,
        signature_name: ``,
        signature_title: ``,
        logo_file_key: ``,
        signature_file_key: ``
    },
    ke = a({
        certificates: l(A).default([]),
        cert_template: N.default(P),
        history: l(a({
            course_id: i().nullable().default(null),
            journey_id: i().nullable().default(null),
            title: s().default(``),
            icon: s().default(``),
            gradient: i().default(0),
            completed_at: s().nullable().default(null),
            minutes_spent: i().default(0),
            score_pct: i().nullable().default(null)
        })).default([]),
        badges: l(a({
            key: s(),
            icon: s().default(`🏅`),
            title: s().default(``),
            earned: d().default(!1),
            earned_at: s().nullable().default(null),
            caption: s().nullable().default(null)
        })).default([]),
        skills: l(a({
            skill_id: i(),
            name: s().default(``),
            level_have: i().default(0),
            level_required: i().nullable().default(null)
        })).default([])
    }),
    Ae = a({
        id: i(),
        course_id: i(),
        lesson_id: i().nullable().default(null),
        course_title: s().default(``)
    });
a({
    valid: d(),
    revoked: d().default(!1),
    title: s().default(``),
    display_id: s().default(``),
    issued_at: s().nullable().default(null),
    holder: s().default(``)
});
var je = a({
        kpis: a({
            active_learners: i().default(0),
            completion_pct: i().default(0),
            overdue: i().default(0),
            avg_score_pct: i().nullish(),
            scored_learners: i().nullish(),
            points_earned: i().nullish()
        }),
        by_department: l(a({
            department: s().default(``),
            completion_pct: i().default(0),
            total: i().default(0)
        })).default([]),
        by_journey: l(a({
            journey_id: i(),
            title: s().default(``),
            funnel: T
        })).default([]),
        ai_quality: a({
            drafted: i().default(0),
            published: i().default(0),
            pct: i().nullish()
        }).nullish(),
        skill_coverage: a({
            rows: l(a({
                skill_id: i(),
                skill: s().default(``),
                required: i().default(0),
                covered: i().default(0),
                coverage_pct: i().nullish()
            })).default([]),
            skills_without_requirements: l(s()).default([])
        }).nullish(),
        engagement: a({
            weekly_active_learners: i().default(0),
            enrolled_learners: i().default(0),
            weekly_active_pct: i().nullish(),
            window_start: s().default(``),
            window_end: s().default(``),
            avg_lesson_minutes: i().nullish(),
            lessons_timed: i().default(0),
            not_recorded: l(a({
                metric: s().default(``),
                reason: s().default(``)
            })).default([])
        }).nullish()
    }),
    Me = a({
        courses: l(a({
            course_id: i(),
            title: s().default(``),
            enrollments: i().default(0)
        })).default([]),
        selected_course_id: i().nullish(),
        window_from: s().default(``),
        window_to: s().default(``),
        window_defaulted: d().default(!1),
        lesson_dropoff: a({
            course_id: i().nullish(),
            title: s().nullish(),
            enrolled: i().default(0),
            lessons: l(a({
                lesson_id: i(),
                title: s().default(``),
                order: i().default(0),
                type: s().default(``),
                minutes: i().default(0),
                completed: i().default(0),
                reach_pct: i().nullish()
            })).default([]),
            truncated: d().default(!1)
        }).default({
            course_id: null,
            title: null,
            enrolled: 0,
            lessons: [],
            truncated: !1
        }),
        abandoned: l(a({
            lesson_id: i(),
            lesson: s().default(``),
            course: s().default(``),
            minutes: i().default(0),
            started: i().default(0),
            abandoned: i().default(0),
            abandon_pct: i().default(0),
            median_minutes: i().nullish(),
            median_sampled: d().default(!1)
        })).default([]),
        abandoned_scope: a({
            lessons_ranked: i().default(0),
            lessons_with_starts: i().default(0)
        }).default({
            lessons_ranked: 0,
            lessons_with_starts: 0
        }),
        quiz_quality: a({
            questions_measured: i().default(0),
            questions_total: i().default(0),
            healthy: i().default(0),
            healthy_pct: i().nullish(),
            too_hard: l(a({
                question_id: i(),
                miss_pct: i().default(0),
                answered: i().default(0)
            })).default([]),
            weak_discriminators: l(a({
                question_id: i(),
                answered: i().default(0)
            })).default([]),
            first_try_pass_pct: i().nullish(),
            first_try_attempts: i().default(0),
            attempts_skipped: i().default(0),
            attempts_considered: i().default(0),
            attempts_total: i().default(0)
        }).default({
            questions_measured: 0,
            questions_total: 0,
            healthy: 0,
            healthy_pct: null,
            too_hard: [],
            weak_discriminators: [],
            first_try_pass_pct: null,
            first_try_attempts: 0,
            attempts_skipped: 0,
            attempts_considered: 0,
            attempts_total: 0
        }),
        not_recorded: l(a({
            metric: s().default(``),
            reason: s().default(``)
        })).default([])
    }),
    Ne = a({
        items: l(a({
            kind: s(),
            title: s().default(``),
            at: s(),
            employee_name: s().nullish(),
            ai_assisted: d().nullish(),
            matched: i().nullish(),
            created: i().nullish()
        })).default([])
    }),
    Pe = a({
        key: s(),
        title: s(),
        category: s().default(``),
        description: s().default(``),
        lessons_count: i().default(0),
        imported: d().default(!1)
    }),
    Fe = a({
        imported: i(),
        skipped_existing: i()
    }),
    F = a({
        notify_assignment: d().default(!0),
        notify_due_soon: d().default(!0),
        notify_overdue: d().default(!0),
        notify_digest: d().default(!0),
        cert_template: N.default(P),
        points_course: i().default(100),
        points_journey: i().default(250),
        quiz_default_pass_pct: i().default(70),
        quiz_default_max_attempts: i().default(3)
    });
a({
    module: ee(`learn`),
    ok: d()
});
var I = m(v),
    Ie = m(b),
    Le = m(x),
    Re = a({
        items: l(h)
    }),
    ze = a({
        created: i(),
        skipped_existing: i()
    }),
    Be = m(w),
    Ve = a({
        items: l(Se),
        total: i().optional(),
        limit: i().optional(),
        offset: i().optional()
    }),
    He = a({
        items: l(Ae)
    }),
    Ue = a({
        items: l(Pe)
    }),
    We = a({
        journey_id: i(),
        title: s().default(``),
        icon: s().default(``),
        enrolled: i().default(0)
    }),
    Ge = a({
        kpis: a({
            team_learners: i().default(0),
            enrolled_learners: i().default(0),
            completion_pct: i().nullable().default(null),
            overdue_items: i().default(0),
            overdue_total: i().default(0),
            overdue_people: i().default(0),
            grade: s().nullable().default(null),
            org_avg_pct: i().nullable().default(null)
        }).default({
            team_learners: 0,
            enrolled_learners: 0,
            completion_pct: null,
            overdue_items: 0,
            overdue_total: 0,
            overdue_people: 0,
            grade: null,
            org_avg_pct: null
        }),
        journeys: l(We).default([]),
        heatmap: l(a({
            employee_id: i(),
            name: s().default(`Employee`),
            cells: l(i().nullable()).default([])
        })).default([]),
        overdue: l(a({
            enrollment_id: i(),
            employee_id: i(),
            name: s().default(`Employee`),
            target: s().default(``),
            days_overdue: i().nullable().default(null)
        })).default([]),
        top: l(a({
            employee_id: i(),
            name: s().default(`Employee`),
            avg_pct: i().nullable().default(null),
            completed_this_quarter: i().default(0)
        })).default([]),
        insight: a({
            journey_id: i(),
            title: s().default(``),
            avg_pct: i().nullable().default(null),
            stalled_people: i().default(0),
            stall_days: i().default(14)
        }).nullable().default(null),
        stall_days: i().default(14)
    }),
    L = a({
        skill_id: i(),
        skill: s().default(``),
        required: i().default(1),
        team_avg: i().default(0),
        gap: i().default(0),
        people_below: i().default(0),
        people_required: i().default(0),
        covering_course: a({
            id: i(),
            title: s().default(``),
            icon: s().default(``)
        }).nullable().default(null)
    }),
    Ke = a({
        rows: l(L).default([]),
        insight: L.nullable().default(null),
        not_measured: l(s()).default([]),
        team_size: i().default(0)
    }),
    R = m(E).extend({
        team_size: i().default(0),
        avg_score: i().nullable().optional()
    }),
    qe = a({
        created: i().default(0),
        skipped_existing: i().default(0),
        course_id: i()
    }),
    z = `/kapi/v1/learn`;

function Je() {
    let e = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/);
    return e ? decodeURIComponent(e[1]) : ``
}
var B = class extends Error {
        status;
        code;
        body;
        constructor(e, t, n, r) {
            super(e), this.name = `LearnApiError`, this.status = t, this.code = n, this.body = r
        }
    },
    Ye = {
        400: `VALIDATION_ERROR`,
        401: `UNAUTHENTICATED`,
        403: `FORBIDDEN`,
        404: `NOT_FOUND`,
        409: `CONFLICT`,
        503: `UNAVAILABLE`
    };

function Xe(e, t, n, r) {
    if (e >= 500) {
        let e = t ? .error ? .code,
            n = t ? .error ? .message;
        return typeof e == `string` && e.trim() && typeof n == `string` && n.trim() ? n.trim() : null
    }
    let i = t ? .error ? .message;
    if (typeof i == `string` && i.trim()) return i.trim();
    let a = t ? .detail;
    if (typeof a == `string` && a.trim()) return a.trim();
    if (a && typeof a == `object`) {
        let e = a.message;
        if (typeof e == `string` && e.trim()) return e.trim()
    }
    if (!r) {
        let e = n.trim();
        if (e && !e.startsWith(`<`) && e.length <= 300) return e
    }
    return null
}
var Ze = `Authentication credentials were not provided.`;

function V(e, t, n) {
    if (e.status === 401 || e.status === 403 && t.json ? .detail === Ze) return new B(`Your session has expired — please sign in again.`, e.status, `SESSION_EXPIRED`, t.json ? ? t.text);
    let r = t.json ? .error ? .code || Ye[e.status] || `SERVER_ERROR`;
    return new B(Xe(e.status, t.json, t.text, t.isJson) || n, e.status, r, t.json ? ? t.text)
}
async function H(e) {
    let t = await e.text().catch(() => ``);
    if (!t) return {
        json: void 0,
        text: ``,
        isJson: !1
    };
    try {
        let e = JSON.parse(t);
        return {
            json: e && typeof e == `object` ? e : void 0,
            text: t,
            isJson: !0
        }
    } catch {
        return {
            json: void 0,
            text: t,
            isJson: !1
        }
    }
}
async function U(e, t, n, r) {
    let i = await fetch(`${z}${e}`, t),
        a = await H(i);
    if (!i.ok) throw V(i, a, `${n} → ${i.status}`);
    if (a.json === void 0) throw new B(`${n} → unexpected non-JSON response`, i.status, `BAD_RESPONSE`, a.text);
    return r.parse(a.json.data)
}
async function W(e, t) {
    return U(e, {
        credentials: `include`,
        headers: {
            Accept: `application/json`
        }
    }, `GET ${e}`, t)
}
async function G(e, t, n, r) {
    return U(t, {
        method: e,
        credentials: `include`,
        headers: {
            Accept: `application/json`,
            "Content-Type": `application/json`,
            "X-CSRFToken": Je()
        },
        body: n === void 0 ? void 0 : JSON.stringify(n)
    }, `${e} ${t}`, r)
}
async function Qe(e, t) {
    let n = await fetch(`${z}${e}`, {
        credentials: `include`,
        headers: {
            Accept: `text/csv`
        }
    });
    if (!n.ok) throw V(n, await H(n), `${t} → ${n.status}`);
    let r = await n.text();
    if (r.trimStart().startsWith(`<`)) throw new B(`${t} → unexpected non-CSV response`, n.status, `BAD_RESPONSE`, r.slice(0, 200));
    let i = n.headers.get(`Content-Disposition`) ? ? ``,
        a = /filename="([^"]+)"/.exec(i) ? .[1] ? ? `export.csv`,
        o = Number(n.headers.get(`X-Learn-Export-Returned`) ? ? `NaN`),
        s = Number(n.headers.get(`X-Learn-Export-Total`) ? ? `NaN`);
    return {
        text: r,
        filename: a,
        total: Number.isFinite(s) ? s : 0,
        returned: Number.isFinite(o) ? o : 0
    }
}
var K = e => [`learn`, ...e],
    q = e => {
        let t = new URLSearchParams;
        for (let [n, r] of Object.entries(e)) r === void 0 || r === `` || (Array.isArray(r) ? r.forEach(e => e !== `` && t.append(n, String(e))) : t.set(n, String(r)));
        let n = t.toString();
        return n ? `?${n}` : ``
    },
    $e = (e = {}) => t({
        queryKey: K([`courses`, e]),
        queryFn: () => W(`/courses/${q({...e})}`, I)
    }),
    et = e => t({
        queryKey: K([`course`, e]),
        queryFn: () => W(`/courses/${e}/`, y),
        enabled: e != null
    });

function J(t) {
    let r = e();
    return n({
        mutationFn: t,
        onSuccess: () => {
            for (let e of [`courses`, `course`, `journeys`, `starter`, `me`]) r.invalidateQueries({
                queryKey: K([e])
            })
        }
    })
}
var tt = () => J(e => G(`POST`, `/courses/`, e, y)),
    nt = () => J(({
        id: e,
        ...t
    }) => G(`PUT`, `/courses/${e}/`, t, y)),
    rt = () => J(e => G(`POST`, `/courses/${e}/publish/`, {}, y)),
    it = () => J(e => G(`POST`, `/courses/${e}/duplicate/`, {}, y)),
    at = () => J(e => G(`POST`, `/courses/${e}/archive/`, {}, y)),
    ot = () => J(e => G(`POST`, `/courses/${e}/restore/`, {}, y)),
    st = () => J(e => G(`POST`, `/kai/draft-course/`, e, y)),
    ct = (e = {}) => t({
        queryKey: K([`journeys`, e]),
        queryFn: () => W(`/journeys/${q({...e})}`, Ie)
    });

function Y(t) {
    let r = e();
    return n({
        mutationFn: t,
        onSuccess: () => {
            for (let e of [`journeys`, `me`]) r.invalidateQueries({
                queryKey: K([e])
            })
        }
    })
}
var lt = () => Y(e => G(`POST`, `/journeys/`, e, b)),
    ut = () => Y(({
        id: e,
        ...t
    }) => G(`PUT`, `/journeys/${e}/`, t, b)),
    dt = () => Y(e => G(`POST`, `/journeys/${e}/self-enroll/`, {}, E)),
    ft = () => t({
        queryKey: K([`skills`]),
        queryFn: () => W(`/skills/`, Re)
    }),
    pt = () => t({
        queryKey: K([`role-requirements`]),
        queryFn: () => W(`/role-requirements/`, _)
    });

function X(t) {
    let r = e();
    return n({
        mutationFn: t,
        onSuccess: () => {
            for (let e of [`skills`, `role-requirements`]) r.invalidateQueries({
                queryKey: K([e])
            })
        }
    })
}
var mt = () => X(e => G(`POST`, `/skills/`, e, h)),
    ht = () => X(({
        id: e,
        ...t
    }) => G(`PUT`, `/skills/${e}/`, t, h)),
    gt = () => X(e => G(`PUT`, `/role-requirements/`, e, _)),
    _t = () => X(e => G(`POST`, `/skills/sync-default/`, {}, ze)),
    vt = (e = {}) => t({
        queryKey: K([`blocks`, e]),
        queryFn: () => W(`/blocks/${q({...e})}`, Le)
    });

function Z(t) {
    let r = e();
    return n({
        mutationFn: t,
        onSuccess: () => r.invalidateQueries({
            queryKey: K([`blocks`])
        })
    })
}
var yt = () => Z(e => G(`POST`, `/blocks/`, e, x)),
    bt = () => Z(({
        id: e,
        ...t
    }) => G(`PUT`, `/blocks/${e}/`, t, x)),
    xt = () => n({
        mutationFn: e => G(`POST`, `/uploads/presign/`, e, pe)
    }),
    St = e => t({
        queryKey: K([`file-url`, e]),
        queryFn: () => W(`/uploads/${(e??``).split(`/`).map(encodeURIComponent).join(`/`)}/url/`, me),
        enabled: !!e,
        staleTime: 720 * 1e3,
        refetchOnWindowFocus: !1
    }),
    Ct = (e = {}) => t({
        queryKey: K([`rules`, e]),
        queryFn: () => W(`/rules/${q({...e})}`, Be)
    });

function Q(t) {
    let r = e();
    return n({
        mutationFn: t,
        onSuccess: () => {
            for (let e of [`rules`, `enrollments`]) r.invalidateQueries({
                queryKey: K([e])
            })
        }
    })
}
var wt = () => Q(e => G(`POST`, `/rules/`, e, w)),
    Tt = () => Q(({
        id: e,
        ...t
    }) => G(`PUT`, `/rules/${e}/`, t, w)),
    Et = () => Q(e => G(`POST`, `/rules/${e}/toggle/`, {}, a({
        id: i(),
        active: d()
    }))),
    Dt = e => t({
        queryKey: K([`rule-preview`, e]),
        queryFn: () => W(`/rules/preview/${q({...e||{}})}`, ge),
        enabled: e != null
    }),
    Ot = (e = {}) => t({
        queryKey: K([`enrollments`, e]),
        queryFn: () => W(`/enrollments/${q({...e})}`, D)
    }),
    kt = e => t({
        queryKey: K([`enrollments`, `current-map`, e]),
        enabled: e.length > 0,
        queryFn: () => W(`/enrollments/current-map/${q({employee_uus:e.join(`,`)})}`, _e)
    }),
    At = () => {
        let t = e();
        return n({
            mutationFn: e => G(`POST`, `/enrollments/bulk-assign/`, e, be),
            onSuccess: () => t.invalidateQueries({
                queryKey: K([`enrollments`])
            })
        })
    },
    jt = () => n({
        mutationFn: e => G(`POST`, `/enrollments/remind/`, {
            employee_id: e
        }, O)
    }),
    Mt = () => n({
        mutationFn: () => G(`POST`, `/enrollments/remind-overdue/`, {}, k)
    }),
    Nt = e => Qe(`/enrollments/export/${q({...e,limit:void 0,offset:void 0})}`, `GET /enrollments/export/`),
    Pt = (e = {}) => t({
        queryKey: K([`me`, `courses`, e]),
        queryFn: () => W(`/me/courses/${q({...e})}`, I)
    }),
    Ft = e => t({
        queryKey: K([`me`, `course`, e]),
        queryFn: () => W(`/me/courses/${e}/`, y),
        enabled: e != null
    }),
    It = () => t({
        queryKey: K([`me`, `enrollments`]),
        queryFn: () => W(`/me/enrollments/`, Ve)
    }),
    Lt = () => t({
        queryKey: K([`me`, `home`]),
        queryFn: () => W(`/me/home/`, De)
    }),
    Rt = e => t({
        queryKey: K([`me`, `calendar`, e ? ? `current`]),
        queryFn: () => W(`/me/calendar/${q({month:e})}`, Oe)
    }),
    zt = () => t({
        queryKey: K([`me`, `profile`]),
        queryFn: () => W(`/me/profile/`, ke)
    }),
    Bt = () => t({
        queryKey: K([`me`, `bookmarks`]),
        queryFn: () => W(`/me/bookmarks/`, He)
    });

function $(t) {
    let r = e();
    return n({
        mutationFn: t,
        onSuccess: () => r.invalidateQueries({
            queryKey: K([`me`])
        })
    })
}
var Vt = () => $(e => G(`POST`, `/me/bookmarks/`, e, r())),
    Ht = () => $(e => G(`DELETE`, `/me/bookmarks/${e}/`, void 0, a({
        deleted: d()
    }))),
    Ut = () => $(({
        lessonId: e,
        ...t
    }) => G(`POST`, `/lessons/${e}/progress/`, t, Ce)),
    Wt = () => $(({
        quizId: e,
        picks: t
    }) => G(`POST`, `/quizzes/${e}/attempts/`, {
        picks: t
    }, Te)),
    Gt = (e = {}) => t({
        queryKey: K([`analytics`, e]),
        queryFn: () => W(`/analytics/hr/${q({...e})}`, je)
    }),
    Kt = (e = {}) => t({
        queryKey: K([`analytics-content`, e]),
        queryFn: () => W(`/analytics/content/${q({...e})}`, Me)
    }),
    qt = () => t({
        queryKey: K([`activity`]),
        queryFn: () => W(`/analytics/activity/`, Ne)
    }),
    Jt = () => t({
        queryKey: K([`starter`]),
        queryFn: () => W(`/starter/`, Ue)
    }),
    Yt = () => {
        let t = e();
        return n({
            mutationFn: e => G(`POST`, `/starter/import/`, {
                keys: e
            }, Fe),
            onSuccess: () => {
                for (let e of [`starter`, `courses`]) t.invalidateQueries({
                    queryKey: K([e])
                })
            }
        })
    },
    Xt = () => t({
        queryKey: K([`settings`]),
        queryFn: () => W(`/settings/`, F)
    }),
    Zt = () => {
        let t = e();
        return n({
            mutationFn: e => G(`PUT`, `/settings/`, e, F),
            onSuccess: () => t.invalidateQueries({
                queryKey: K([`settings`])
            })
        })
    },
    Qt = () => t({
        queryKey: K([`me`, `team`, `overview`]),
        queryFn: () => W(`/me/team/overview/`, Ge)
    }),
    $t = () => t({
        queryKey: K([`me`, `team`, `gaps`]),
        queryFn: () => W(`/me/team/gaps/`, Ke)
    }),
    en = () => t({
        queryKey: K([`me`, `team`, `learners`, `all`]),
        queryFn: async () => {
            let e = await W(`/me/team/learners/${q({limit:200,offset:0})}`, R),
                t = [...e.items],
                n = 1;
            for (; t.length < e.total && n < 50;) {
                let e = await W(`/me/team/learners/${q({limit:200,offset:t.length})}`, R);
                if (!e.items.length) break;
                t.push(...e.items), n += 1
            }
            return { ...e,
                items: t,
                complete: t.length >= e.total
            }
        }
    }),
    tn = () => n({
        mutationFn: e => G(`POST`, `/me/team/remind/`, {
            employee_id: e
        }, O)
    }),
    nn = () => n({
        mutationFn: () => G(`POST`, `/me/team/remind-overdue/`, {}, k)
    }),
    rn = () => {
        let t = e();
        return n({
            mutationFn: e => G(`POST`, `/me/team/assign/`, e, qe),
            onSuccess: () => t.invalidateQueries({
                queryKey: K([`me`, `team`])
            })
        })
    },
    an = (e, n) => t({
        queryKey: K(e === `team` ? [`me`, `team`, `learners`, {
            employee_id: n,
            limit: 200
        }] : [`enrollments`, `drill`, n]),
        queryFn: () => e === `team` ? W(`/me/team/learners/${q({employee_id:n,limit:200})}`, R) : W(`/enrollments/${q({employee_id:n,limit:200})}`, D)
    }),
    on = e => n({
        mutationFn: t => G(`POST`, e === `team` ? `/me/team/remind/` : `/enrollments/remind/`, {
            employee_id: t
        }, O)
    });
export {
    nn as $, Lt as A, Dt as B, Xt as C, Ft as D, Rt as E, jt as F, Jt as G, dt as H, Mt as I, rn as J, Yt as K, Ht as L, xt as M, rt as N, Pt as O, Wt as P, tn as Q, ot as R, st as S, Bt as T, St as U, Ct as V, ft as W, en as X, $t as Y, Qt as Z, an as _, Gt as a, Tt as at, Ot as b, At as c, B as ct, yt as d, Et as et, tt as f, kt as g, mt as h, Kt as i, Zt as it, zt as j, It as k, et as l, wt as m, Vt as n, nt, at as o, ht as ot, lt as p, _t as q, qt as r, ut as rt, vt as s, gt as st, Nt as t, bt as tt, $e as u, on as v, Ut as w, ct as x, it as y, pt as z
};