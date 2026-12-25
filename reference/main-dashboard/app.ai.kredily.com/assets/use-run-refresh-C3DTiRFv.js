import {
    i as e
} from "./chunk-aKtaBQYM.js";
import {
    t
} from "./react-DxZHKUKd.js";
import {
    p as n,
    t as r
} from "./useQuery-DNYBQ5CA.js";
import {
    t as i
} from "./useMutation-BkznPyBG.js";
import {
    n as a,
    t as o
} from "./client-CDgxSnfv.js";
import {
    M as s
} from "./useAuth-DkEkuI-s.js";
import {
    _ as c,
    d as l,
    f as u,
    g as d,
    h as f,
    m as p,
    o as m,
    p as h,
    r as g,
    s as _
} from "./schemas-0EXweDvc.js";
import {
    Go as v
} from "./index-CDYoroAT.js";
var y = e(t(), 1),
    ee = {};

function te(e) {
    return e[0] === `payroll-ai-wizard-cache` || e[0] === `onboarding` && e[1] === `payroll` && e[2] === `ai-wizard-cache`
}
for (let e of [`org_create_departments`, `org_create_designations`, `org_create_grades`, `org_create_work_location`, `org_set_default_work_week`, `holiday_create`, `admin_onboard_employees_bulk`, `employees_import_from_file`, `onboarding_setup_attendance_rule`, `onboarding_setup_leave_rules`, `onboarding_invite_employees`, `onboarding_invite_wave`, `onboarding_create_salary_structures`]) ee[e] = {
    queryKey: [`onboarding`],
    exclude: te
};

function ne(e) {
    return e ? ee[e] : void 0
}

function re(e, t) {
    let n = ne(t);
    if (!n) return;
    let {
        queryKey: r,
        exclude: i
    } = n;
    e.invalidateQueries({
        queryKey: [...r],
        ...i ? {
            predicate: e => !i(e.queryKey)
        } : {}
    })
}

function ie(e) {
    return e.status === `success` && e.executed !== !1
}

function ae(e) {
    if (!e || typeof e != `object`) return !1;
    let t = e,
        n = t.approved === !0 && t.result && typeof t.result == `object` ? t.result : t;
    return n.status === `success` && n.executed !== !1 && !n.error
}

function b() {
    let e = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/);
    return e ? decodeURIComponent(e[1]) : ``
}
var x = l().nullable().optional().catch(void 0),
    S = f().nullable().optional().catch(void 0),
    C = _().nullable().optional().catch(void 0),
    oe = f().catch(`pending`),
    w = u({
        status: oe
    }).passthrough(),
    se = u({
        name: S,
        id: S,
        designation: S,
        department: S,
        joined: S,
        avatar: S,
        logo: S
    }).passthrough(),
    ce = u({
        row: x,
        name: S,
        reasons: m(f()).catch([])
    }).passthrough(),
    le = u({
        label: f(),
        amount: l()
    }).passthrough(),
    ue = u({
        company_name: S,
        month: S,
        employee: u({
            name: S,
            emp_id: S,
            structure: S
        }).passthrough().nullable().optional().catch(void 0),
        earnings: m(le.nullable().catch(null)).catch([]).transform(e => e.filter(e => !!e)),
        deductions: m(le.nullable().catch(null)).catch([]).transform(e => e.filter(e => !!e)),
        total_earnings: x,
        total_deductions: x,
        net_pay: x,
        net_pay_words: S,
        kpis: m(u({
            label: f(),
            value: f()
        }).nullable().catch(null)).catch([]).transform(e => e.filter(e => !!e))
    }).passthrough(),
    de = u({
        wave: x,
        count: x,
        label: S,
        final: _().catch(!1),
        status: oe,
        sent: x,
        rollout_enabled: C,
        already_rolled_out: C,
        skipped_activated: x,
        error: S
    }).passthrough(),
    T = m(f()).catch([]),
    fe = u({
        name: f(),
        address_line_1: f().nullish().transform(e => e ? ? ``),
        address_line_2: f().nullish().transform(e => e ? ? ``),
        city: f().nullish().transform(e => e ? ? ``),
        state: f().nullish().transform(e => e ? ? ``),
        country: f().nullish().transform(e => e || `India`),
        pin: d([f(), l()]).nullish().transform(e => e == null ? `` : String(e)),
        is_branch: _().nullish().transform(e => e ? ? !0)
    }),
    pe = w.extend({
        applying: C,
        confirmed: C,
        applied: u({
            applied: x,
            already_set: x,
            failed: x,
            not_saved: S
        }).nullable().optional().catch(void 0),
        draft_version: x,
        structure: u({
            departments: m(u({
                name: f(),
                sub_departments: T
            }).passthrough().nullable().catch(null)).catch([]).transform(e => e.filter(e => !!e)),
            designations: T,
            grades: T,
            locations: m(d([f(), fe]).nullable().catch(null)).catch([]).transform(e => e.filter(e => !!e)),
            location_details: m(fe.nullable().catch(null)).optional().catch(void 0)
        }).transform(e => {
            let t = e.locations.filter(e => typeof e != `string`),
                n = (e.location_details ? ? []).filter(e => !!e),
                r = e.locations.map(e => typeof e == `string` ? e : e.name),
                i = [...t, ...n.filter(e => !t.some(t => t.name === e.name))];
            return { ...e,
                locations: r,
                location_details: i
            }
        }).catch({
            departments: [],
            designations: [],
            grades: [],
            locations: [],
            location_details: []
        }),
        work_week: u({
            days_off: T
        }).catch({
            days_off: []
        }),
        holidays: m(c()).catch([]).transform(e => {
            let t = [];
            for (let n of e) {
                let e = n && typeof n == `object` ? n : {},
                    r = [e.name, e.holiday_name, e.title].find(e => typeof e == `string` && e.trim()),
                    i = [e.date, e.holiday_date, e.on].find(e => typeof e == `string`);
                r ? t.push({
                    name: r.trim(),
                    date: i ? ? ``
                }) : console.warn(`[company card] holiday without a name dropped`, n)
            }
            return t
        }),
        attendance: u({
            in_time: f(),
            out_time: f(),
            grace_minutes: l(),
            full_day_min_hours: l()
        }),
        leave: u({
            year: g([`financial`, `calendar`]),
            types: m(u({
                name: f(),
                annual: l(),
                credit_cycle: g([`monthly`, `quarterly`, `half_yearly`, `annual`])
            }).nullable().catch(null)).catch([]).transform(e => e.filter(e => !!e))
        })
    }),
    me = u({
        intake: w.extend({
            received: x,
            will_import: x,
            will_update: x,
            filename: S,
            held: x,
            message: S,
            held_rows: m(ce.nullable().catch(null)).catch([]).transform(e => e.filter(e => !!e))
        }),
        cp1_confirm: w.extend({
            created: x,
            failed: x,
            queued_rows: x,
            async: C,
            received: x,
            job_id: S
        }),
        importing: w.extend({
            progress: u({
                processed: l(),
                total: l()
            }).nullable().optional().catch(void 0)
        }),
        reveal_ids: w.extend({
            count: x,
            cards: m(se.nullable().catch(null)).catch([]).transform(e => e.filter(e => !!e)),
            company_name: S,
            needs_ack: C,
            awaiting_go: C
        }),
        payroll_propose: h(e => {
            if (!e || typeof e != `object`) return e;
            let t = e,
                n = t.preview && typeof t.preview == `object` ? t.preview : t,
                r = Array.isArray(n.data) ? n.data : Array.isArray(n.rows) ? n.rows : void 0,
                i = Array.isArray(n.structures) ? n.structures : void 0;
            return { ...t,
                structures: Array.isArray(t.structures) ? typeof t.count == `number` ? t.count : t.structures.length : t.structures,
                preview: r ? { ...n,
                    data: r,
                    structures: i ? ? []
                } : void 0
            }
        }, w.extend({
            proposal_id: d([f(), l()]).transform(String).nullable().optional().catch(void 0),
            preview: p(f(), c()).nullable().optional().catch(void 0),
            structures: x,
            employees: d([l(), m(p(f(), c()))]).nullable().optional().catch(void 0),
            total_annual_ctc: x,
            failed_employees: x,
            error: S,
            skipped: C,
            file_note: S,
            revising_note: S
        })),
        cp2_approve: w.extend({
            approval_pending: C,
            approval_id: S,
            saved: d([_(), l()]).nullable().optional().catch(void 0),
            structures: x,
            assigned: x,
            ctc_revised: x,
            assign_failed: x
        }),
        reveal_payslip: w.extend({
            payslip: ue.nullable().optional().catch(void 0),
            needs_ack: C
        }),
        payroll_coverage: w.extend({
            active_employees: x,
            covered: x,
            uncovered: x,
            complete: C
        }),
        defaults: w.extend({
            attendance_rule: p(f(), c()).nullable().optional().catch(void 0),
            work_week: S,
            leave_rules: x,
            applied: x,
            already_set: x
        }),
        fence: w.extend({
            address: S,
            has_fence: C,
            geofencing_enabled: C,
            gps_enabled: C,
            rule_name: S,
            deep_link: S,
            zones: x,
            needs_ack: C
        }),
        waves: w.extend({
            total: x,
            final_wave: x,
            single_wave: C,
            already_rolled_out: C,
            resend_count: x,
            sent: x,
            waves: m(de.nullable().catch(null)).catch([]).transform(e => e.filter(e => !!e))
        }),
        done: w.extend({
            finish_url: S,
            completed: C,
            finish_action: S,
            message: S
        }),
        payroll_match: w.extend({
            candidates: m(u({
                employee_id: d([f(), l()]).transform(String),
                employee_number: S,
                name: S
            }).passthrough().nullable().catch(null)).catch([]).transform(e => e.filter(e => !!e)),
            matched: x,
            employees: x,
            held: m(u({
                row: x,
                name: S,
                reason: S
            }).passthrough().nullable().catch(null)).catch([]).transform(e => e.filter(e => !!e)),
            held_total: x,
            message: S,
            rows: m(u({
                employee_id: d([f(), l()]).transform(String),
                name: S,
                ctc: x,
                gross: x,
                components: p(f(), l()).nullable().optional().catch(void 0)
            }).passthrough().nullable().catch(null)).catch([]).transform(e => e.filter(e => !!e)),
            removed: x,
            rows_version: x,
            source: S,
            people: m(u({
                employee_id: d([f(), l()]).transform(String),
                name: S,
                ident: S
            }).passthrough().nullable().catch(null)).catch([]).transform(e => e.filter(e => !!e))
        }).nullable().optional().catch(void 0),
        company: pe.nullable().optional().catch(void 0),
        payroll: w.extend({
            settings: p(f(), c()).nullable().optional().catch(void 0),
            settings_version: x,
            locked: m(f()).catch([]),
            reproposing: C,
            overrides: m(u({
                employee_id: d([f(), l()]).transform(String),
                component: f(),
                annual_amount: l()
            }).passthrough().nullable().catch(null)).catch([]).transform(e => e.filter(e => !!e)),
            saved: C,
            mandatory: C
        }).nullable().optional().catch(void 0)
    }).partial().passthrough(),
    he = [`company`, `employees`, `payroll`, `invites`],
    ge = f().catch(`next`),
    _e = u({
        key: f(),
        label: f(),
        state: ge,
        summary: S,
        attention: _().catch(!1)
    }).passthrough(),
    ve = u({
        label: f(),
        kind: g([`confirm`, `approval`]).catch(`confirm`),
        action: S,
        parked_step: S,
        gate: S,
        args_hash: S,
        approval_id: S
    }).passthrough(),
    ye = u({
        key: g(he),
        label: f(),
        state: ge,
        finished_at: f().nullable().optional().catch(null),
        optional: _().catch(!1),
        summary: S,
        counts: p(f(), l()).nullable().optional().catch(void 0),
        substeps: m(_e.nullable().catch(null)).catch([]).transform(e => e.filter(e => !!e)),
        confirm: ve.nullable().optional().catch(void 0),
        href: S,
        skippable: _().catch(!1),
        skip_reason_if_not: S
    }).passthrough(),
    be = u({
        id: f(),
        step: f(),
        substep: S,
        severity: g([`error`, `warn`]).catch(`warn`),
        text: f(),
        target: u({
            row: x,
            field: S
        }).passthrough().nullable().optional().catch(void 0)
    }).passthrough(),
    xe = u({
        flow: g([`full`, `quick`, `payroll`]).catch(`full`),
        steps: m(ye.nullable().catch(null)).catch([]).transform(e => e.filter(e => !!e)),
        current: g(he).nullable().catch(null),
        needs_attention: m(be.nullable().catch(null)).catch([]).transform(e => e.filter(e => !!e)),
        done_label: S,
        actions: u({
            start_over: _().catch(!1),
            continue: _().catch(!1)
        }).passthrough().catch({
            start_over: !1,
            continue: !1
        })
    }).passthrough(),
    Se = u({
        stage: f().catch(``),
        banner: c().optional(),
        done_label: S,
        flow: g([`full`, `quick`, `payroll`]).nullable().optional().catch(void 0),
        gate: S,
        parked_step: S,
        args_hash: S,
        parked_message: S,
        approval_pending: _().catch(!1),
        approval_id: S,
        source: S,
        acks: m(f()).catch([]),
        flagged: _().catch(!1),
        paused: _().catch(!1),
        finish_url: S,
        cards: me.catch({}),
        plan_row: u({
            key: f(),
            index: l(),
            total: l(),
            rows: m(d([f(), u({
                key: f()
            }).passthrough()]).nullable().catch(null)).catch([]).transform(e => e.flatMap(e => typeof e == `string` ? [e] : e ? [e.key] : []))
        }).passthrough().nullable().optional().catch(void 0),
        payroll_setup_needed: C,
        guide: xe.nullable().optional().catch(void 0)
    }).passthrough(),
    E = u({
        available: _().catch(!1),
        reason: S,
        template_url: S,
        sources: m(f()).catch([]),
        has_people: C
    }).passthrough(),
    Ce = u({
        company_id: x,
        enabled: _().catch(!1),
        reason: S,
        sources: m(f()).catch([]),
        template_url: S,
        interview: p(f(), c()).nullable().optional().catch(void 0),
        live_run: u({
            run_id: f(),
            state: S,
            current_step_key: S,
            updated_at: S
        }).passthrough().nullable().optional().catch(void 0),
        budget: p(f(), c()).nullable().optional().catch(void 0),
        flows: u({
            full: E.nullable().optional().catch(void 0),
            quick: E.nullable().optional().catch(void 0),
            payroll: E.nullable().optional().catch(void 0)
        }).passthrough().nullable().optional().catch(void 0),
        payroll_setup_needed: C
    }).passthrough(),
    we = `onboarding_e2e`,
    Te = u({
        type: f()
    }).passthrough(),
    Ee = u({
        id: f().optional(),
        label: f(),
        url: f().optional(),
        new_tab: _().optional(),
        auto: _().optional()
    }),
    D = u({
        status: f(),
        confirmation: u({
            message: f().optional(),
            user_message: f().optional(),
            confirm_token: f().optional(),
            dimension: f().optional(),
            gesture: f().optional(),
            summary: u({
                tool: f().optional(),
                arguments: p(f(), c()).optional(),
                batch_count: l().optional()
            }).partial().optional()
        }).partial().optional(),
        approval: u({
            approval_token: f().optional(),
            message: f().optional(),
            user_message: f().optional(),
            tool: f().optional()
        }).partial().optional()
    }).passthrough(),
    De = u({
        conversations: m(u({
            id: f(),
            title: f().nullable().default(``),
            updated_at: f(),
            lifecycle: f().optional()
        })).default([]),
        has_more: _().default(!1)
    }),
    Oe = u({
        id: f(),
        filename: f(),
        mime_type: f(),
        size_bytes: l(),
        kind: f().optional()
    }),
    ke = u({
        kind: f().optional(),
        run_id: f().nullable().optional(),
        workflow: p(f(), c()).nullable().optional(),
        pending: m(D).optional().catch([]),
        gate: p(f(), c()).nullable().optional(),
        suggested_replies: m(f()).optional().catch([])
    }).passthrough(),
    O = u({
        role: g([`user`, `assistant`]),
        content: f(),
        created_at: f(),
        seq: l().nullable().optional(),
        attachments: m(Oe).optional(),
        meta: ke.nullable().optional(),
        msg_type: f().optional(),
        author_participant_id: f().nullable().optional(),
        author_name: f().nullable().optional().catch(null),
        handover: _().optional().catch(void 0)
    }),
    Ae = u({
        text: f().default(``),
        workflow: p(f(), c()).nullable().optional(),
        pending: m(D).default([]),
        gate: p(f(), c()).nullable().optional(),
        suggested_replies: m(f()).default([]),
        seq: l().nullable().optional()
    }),
    je = u({
        id: f(),
        title: f().nullable().default(``),
        messages: m(O).default([]),
        pending: m(D).nullable().optional(),
        workflow: u({
            run_id: f(),
            state: f()
        }).passthrough().nullable().default(null),
        workflows: m(u({
            run_id: f(),
            state: f()
        }).passthrough()).default([]),
        events: m(u({
            seq: l(),
            kind: f(),
            content: f().default(``),
            note: f().optional(),
            actor_name: f().nullable().optional().catch(null)
        })).default([]).catch([])
    }),
    Me = u({
        step: f().optional().catch(void 0),
        label: f().optional().catch(void 0),
        status: f().optional().catch(void 0),
        detail: f().optional().catch(void 0),
        count: l().optional().catch(void 0),
        metrics: p(f(), c()).optional().catch(void 0),
        figures: p(f(), d([l(), _()])).optional().catch(void 0),
        details: p(f(), m(c())).optional().catch(void 0),
        truncated: p(f(), l()).optional().catch(void 0),
        fix: u({
            label: f(),
            url: f(),
            new_tab: _().optional()
        }).optional().catch(void 0),
        ready_gesture: u({
            tool: f(),
            arguments: p(f(), c()),
            label: f().optional(),
            count: l().optional(),
            ready_count: l().optional(),
            sample: m(c()).optional()
        }).passthrough().optional().catch(void 0),
        split_note: f().optional().catch(void 0)
    }).passthrough(),
    Ne = u({
        gate: f().optional().catch(void 0),
        label: f().optional().catch(void 0),
        index: l().nullable().optional().catch(void 0),
        total: l().nullable().optional().catch(void 0),
        rows: m(Me).optional().catch(void 0),
        auto: _().optional().catch(void 0),
        rejected: _().optional().catch(void 0),
        rejected_steps: m(f()).optional().catch(void 0),
        next: u({
            gate: f().optional(),
            label: f().optional()
        }).optional().catch(void 0)
    }).passthrough();

function k(e) {
    if (!e || typeof e != `object`) return;
    let t = Ne.safeParse(e);
    if (!t.success) return;
    let n = t.data;
    return typeof n.gate == `string` && n.gate ? n : void 0
}
var A = new Set([`completed`, `cancelled`, `failed`, `rejected`, `expired`]),
    Pe = u({
        icon: f().default(`↗`),
        title: f(),
        sub: f().default(``),
        primary: _().default(!1),
        target: f().nullable().default(null),
        new_tab: _().nullable().default(null),
        drill: f().nullable().default(null),
        drill_params: p(f(), c()).nullable().default(null)
    }),
    j = u({
        title: f(),
        href: f().refine(e => e.startsWith(`/`) && !e.startsWith(`//`), {
            message: `help-centre href must be a single-slash path`
        })
    }),
    Fe = u({
        run_id: f().nullable().default(null),
        workflow: f().default(``),
        state: f().default(``),
        step_index: l().nullable().default(null),
        step_total: l().nullable().default(null),
        step_label: f().nullable().default(null),
        label: f(),
        target: f().nullable().default(null),
        conversation_id: f().nullable().default(null)
    }),
    Ie = u({
        value: f(),
        label: f(),
        tone: g([`green`, `red`, `amber`, `brand`]).nullable().catch(null)
    }),
    Le = u({
        icon: f().default(`↗`),
        title: f(),
        sub: f().default(``),
        target: f().nullable().default(null),
        drill: f().nullable().default(null)
    }),
    M = e => e.filter(e => e !== null),
    Re = u({
        kpis: m(Ie.nullable().catch(null)).default([]).transform(M),
        evidence: u({
            title: f(),
            rows: m(Le.nullable().catch(null)).default([]).transform(M)
        }).nullable().catch(null).default(null)
    }),
    ze = u({
        state: f(),
        persona: f(),
        message: f(),
        freshness: f().default(``),
        actions: m(Pe).default([]),
        guide: j.nullable().default(null),
        continue: Fe.nullable().default(null),
        chips: m(f()).default([]),
        articles: m(j).default([]),
        rail: Re.nullable().catch(null).default(null),
        doors: Ce.nullable().optional().catch(void 0)
    }),
    Be = u({
        text: f(),
        kind: f().catch(``),
        who: u({
            name: f(),
            employee_number: f().optional().catch(void 0)
        }).optional().catch(void 0)
    }),
    Ve = u({
        gate: f(),
        label: f(),
        skipped: _().optional().catch(void 0),
        steps: m(f()).optional().catch(void 0),
        state: f().optional().catch(void 0),
        verdict: f().nullable().optional().catch(void 0),
        summary: f().nullable().optional().catch(void 0),
        focus: Be.nullable().optional().catch(void 0)
    }),
    He = u({
        phase: f(),
        label: f(),
        steps: m(f()).catch([]),
        skipped: m(f()).catch([]),
        current: _().catch(!1)
    }),
    Ue = u({
        run_id: f(),
        workflow: f().optional().catch(void 0),
        state: f(),
        payroll_mode: g([`auto`, `copilot`]).nullable().catch(null),
        month: l().nullable().catch(null),
        year: l().nullable().catch(null),
        conversation_id: f().nullable().catch(null),
        progress: u({
            gate: f(),
            label: f(),
            index: l().nullable(),
            total: l()
        }).nullable().catch(null),
        sequence: m(Ve).optional().catch(void 0),
        activity: f().catch(``),
        next_check_in: l().nullable().catch(null),
        observed_at: f().catch(``),
        last_turn: u({
            text: f(),
            seq: l().nullable(),
            at: f().nullable()
        }).nullable().catch(null),
        updated_at: f().nullable().catch(null),
        step_index: l().nullable().optional().catch(void 0),
        attention_steps: m(u({
            key: f(),
            label: f(),
            fix_action: f().nullish().transform(e => e ? ? void 0)
        })).optional().catch(void 0),
        phases: m(He).optional().catch(void 0),
        import_progress: u({
            processed: l(),
            total: l()
        }).nullable().optional().catch(void 0),
        e2e: Se.optional().catch(void 0)
    }),
    We = u({
        run: Ue.nullable()
    });
async function Ge(e, t, n) {
    let r;
    try {
        r = await fetch(`/ai/chat/stream/`, {
            method: `POST`,
            credentials: `include`,
            headers: {
                "Content-Type": `application/json`,
                "X-CSRFToken": b()
            },
            body: JSON.stringify(e),
            signal: n
        })
    } catch {
        t({
            type: `error`,
            error: `Network request failed. Check your connection.`
        });
        return
    }
    let i = r.headers.get(`content-type`) ? ? ``;
    if (!r.ok || !r.body || !i.includes(`text/event-stream`)) {
        let e = {};
        try {
            e = await r.json()
        } catch {}
        if (e.human_handling) {
            t({
                type: `human_handling`,
                conversation_id: e.conversation_id
            });
            return
        }
        if (r.status === 401 || r.status === 403 && !e.error) {
            window.dispatchEvent(new CustomEvent(o)), t({
                type: `error`,
                error: `Your session expired — refresh and sign in again.`
            });
            return
        }
        t({
            type: `error`,
            error: e.error || `Copilot is unavailable (status ${r.status}).`
        });
        return
    }
    let a = r.body.getReader(),
        s = new TextDecoder,
        c = ``;
    for (;;) {
        let {
            done: e,
            value: n
        } = await a.read();
        if (e) break;
        c += s.decode(n, {
            stream: !0
        });
        let r;
        for (;
            (r = c.indexOf(`

`)) !== -1;) {
            let e = c.slice(0, r);
            c = c.slice(r + 2);
            let n = Ke(e);
            n && t(n)
        }
    }
}

function Ke(e) {
    let t = e.split(`
`).filter(e => e.startsWith(`data:`)).map(e => e.slice(5).trim()).join(`
`);
    if (!t || t === `{}`) return null;
    try {
        return Te.parse(JSON.parse(t))
    } catch {
        return null
    }
}
var qe = {
        agent_joined: `A support agent has joined the chat.`,
        agent_takeover: `Another support agent has taken over this chat.`,
        released: `The chat is back in the support queue — the next available agent will reply.`,
        resolved: `This chat was resolved by the support team.`,
        closed: `This chat was closed by the support team.`
    },
    N = `Kredily Support`,
    Je = `You're back with Kai. Ask for a human again any time.`,
    Ye = new Set([`resolved`, `closed`]);

function P(e) {
    return typeof e == `string` && e.trim() || void 0
}

function Xe(e, t) {
    switch (e) {
        case `agent_joined`:
            return `${t} from ${N} joined the chat.`;
        case `agent_takeover`:
            return `${t} from ${N} has taken over this chat.`;
        case `resolved`:
            return `${t} resolved this chat.`;
        case `closed`:
            return `${t} closed this chat.`;
        default:
            return null
    }
}

function Ze(e, t, n, r) {
    if (e === `support_handoff_ticket`) return t || null;
    let i = qe[e];
    if (!i) return null;
    let a = P(r),
        o = a && Xe(e, a) || i;
    return e === `resolved` && n ? `${o} Note: ${n}` : o
}

function Qe(e) {
    let t = null;
    for (let n = e.length - 1; n >= 0; --n) {
        let r = e[n];
        if (r.eventKind === `released` || r.eventKind && Ye.has(r.eventKind)) return t;
        if (r.eventKind === `agent_joined` || r.eventKind === `agent_takeover`) return r.agentName || null;
        r.agent && r.agentName && t === null && (t = r.agentName)
    }
    return t
}
var $e = {
        w: 340,
        h: 420
    },
    et = .92,
    tt = .6;

function nt(e, t = window.innerWidth) {
    let n = Math.max(320, Math.min(720, Math.floor(t * tt)));
    return Math.round(Math.min(Math.max(e, 320), n))
}
var rt = [`payroll`, `compliance_cop`],
    F = new Set([`completed`, `cancelled`, `failed`, `rejected`, `expired`]);

function it(e) {
    return typeof e == `string` && rt.includes(e)
}

function I(e) {
    return !e || typeof e.run_id != `string` || !e.run_id || !it(e.workflow) ? null : {
        runId: e.run_id,
        workflow: e.workflow,
        state: typeof e.state == `string` ? e.state : ``,
        progress: e.progress ? ? null,
        sequence: Array.isArray(e.sequence) ? e.sequence : [],
        ...e.dimensions && typeof e.dimensions == `object` ? {
            dimensions: e.dimensions
        } : {},
        ...typeof e.next_check_in == `number` ? {
            nextCheckIn: e.next_check_in
        } : {},
        ...e.payroll_mode === `auto` || e.payroll_mode === `copilot` ? {
            payrollMode: e.payroll_mode
        } : {},
        ...typeof e.month == `number` ? {
            month: e.month
        } : {},
        ...typeof e.year == `number` ? {
            year: e.year
        } : {},
        freshness: typeof e.updated_at == `string` ? e.updated_at : null,
        source: `panel`
    }
}

function at(e) {
    if (!e) return null;
    let t = it(e.workflow) ? e.workflow : `payroll`;
    return {
        runId: e.run_id,
        workflow: t,
        state: e.state,
        progress: e.progress,
        sequence: Array.isArray(e.sequence) ? e.sequence : [],
        activity: e.activity,
        lastTurn: e.last_turn,
        nextCheckIn: e.next_check_in,
        conversationId: e.conversation_id,
        payrollMode: e.payroll_mode,
        month: e.month,
        year: e.year,
        freshness: e.updated_at,
        source: `poll`
    }
}

function L(e) {
    if (!e) return null;
    let t = Date.parse(e);
    return Number.isNaN(t) ? null : t
}

function ot(e, t) {
    let n = L(e.freshness),
        r = L(t.freshness);
    return n != null && r != null && n !== r ? n > r : n == null && r != null ? !1 : n != null && r == null ? !0 : e.source === `panel` || t.source !== `panel`
}

function st(e) {
    let t = e ? .confirmation,
        n = t ? .summary ? .tool,
        r = t ? .dimension;
    return typeof n == `string` && n && typeof r == `string` && r ? `${n}:${r}` : null
}

function R(e, t, n, r) {
    if (!n ? .length) return;
    let i = n.map(st).filter(e => !!e);
    if (!i.length) return;
    let a = e().retiredGestures,
        o = e => i.some(t => r ? e === `${r}:${t}` : e.endsWith(`:${t}`)),
        s = a.filter(e => !o(e));
    s.length !== a.length && t({
        retiredGestures: s
    })
}

function z(e) {
    return !e.approval ? .approval_token && e.status === `requires_confirmation` && !!e.confirmation ? .summary ? .tool && !!e.confirmation ? .dimension && typeof e.confirmation ? .dimension == `string`
}

function ct(e) {
    let t = e.sequence.map(e => `${e.gate}:${e.state??``}:${e.verdict??``}:${e.summary??``}:${e.focus?.text??``}`).join(`|`),
        n = e.dimensions ? Object.keys(e.dimensions).length : -1;
    return [e.runId, e.state, e.freshness ? ? ``, e.progress ? .gate ? ? ``, e.progress ? .index ? ? ``, t, n, e.activity ? ? ``, e.lastTurn ? .seq ? ? ``, e.lastTurn ? .text ? ? ``, e.nextCheckIn ? ? ``, e.conversationId ? ? ``, e.payrollMode ? ? ``].join(``)
}

function lt(e, t) {
    let n = L(e.freshness),
        r = L(t.freshness);
    return n == null ? r != null : r != null && n < r
}

function ut(e) {
    return { ...e.activity === void 0 ? {} : {
            activity: e.activity
        },
        ...e.lastTurn === void 0 ? {} : {
            lastTurn: e.lastTurn
        },
        ...e.nextCheckIn === void 0 ? {} : {
            nextCheckIn: e.nextCheckIn
        }
    }
}

function dt(e, t) {
    let n = { ...e
    };
    for (let e of Object.keys(t)) n[e] === void 0 && t[e] !== void 0 && (n[e] = t[e]);
    return n.sequence.length === 0 && t.sequence.length > 0 && (n.sequence = t.sequence), !n.progress && t.progress && (n.progress = t.progress), n
}

function ft(e, t) {
    return t ? e.pinned[t] || (Object.values(e.runs).find(e => e ? .runId === t) ? .progress ? .gate ? ? null) : null
}
var B = null;

function pt(e) {
    B = e
}
var V = null;

function mt(e) {
    V = e
}

function H() {
    return crypto.randomUUID()
}

function ht(e, t) {
    let n = k(e);
    if (!n) return;
    let r = t && typeof t == `object` ? t : void 0;
    return {
        gate: n,
        ...typeof r ? .run_id == `string` ? {
            run_id: r.run_id
        } : {},
        ...Array.isArray(r ? .sequence) ? {
            sequence: r.sequence
        } : {},
        ...r ? .payroll_mode ? {
            payroll_mode: r.payroll_mode
        } : {}
    }
}

function gt(e) {
    let t = e && typeof e == `object` ? e : void 0;
    return t && typeof t.state == `string` && A.has(t.state) ? t : void 0
}

function _t(e, t, n, r, i) {
    let a = Date.parse(e.created_at),
        o = {
            id: H(),
            role: e.role,
            content: e.content,
            ...Number.isFinite(a) ? {
                at: a
            } : {},
            ...e.seq == null ? {} : {
                seq: e.seq
            },
            ...e.attachments ? .length ? {
                attachments: e.attachments
            } : {},
            ...e.role === `assistant` && e.author_participant_id ? {
                agent: !0
            } : {}
        },
        s = e.role === `assistant` && e.author_participant_id ? P(e.author_name) : void 0;
    s && (o.agentName = s), e.role === `assistant` && e.handover === !0 && (o.handover = !0);
    let c = e.meta;
    if (c && c.kind === `onboarding_assist`) {
        typeof c.client_id == `string` && c.client_id && (o.id = c.client_id), typeof c.client_at == `number` && Number.isFinite(c.client_at) && (o.at = c.client_at);
        let t = c.change;
        if (e.role === `assistant` && t && typeof t == `object` && (t.tone === `ok` || t.tone === `warn` || t.tone === `err`) && typeof t.title == `string` && Array.isArray(t.rows)) {
            let {
                undoId: e,
                ...n
            } = t;
            o.change = n
        }
        return o
    }
    if (e.role === `assistant` && c && c.kind === `gate_turn`) {
        let e = c.workflow && typeof c.workflow.run_id == `string` ? c.workflow.run_id : null,
            a = typeof c.run_id == `string` && c.run_id ? c.run_id : e;
        a && (o.runId = a);
        let s = !!e && (i ? i.has(e) : !!n && e === n),
            l = e ? i ? i.get(e) ? ? null : r ? ? null : null,
            u = ht(c.gate, c.workflow);
        u && (o.checkpoint = u);
        let d = gt(c.workflow);
        if (d && (o.runSummary = d), s) {
            let e = c.workflow;
            o.workflow = !e.gate && c.gate ? { ...e,
                gate: c.gate
            } : e
        }
        let f = (c.suggested_replies ? ? []).filter(e => typeof e == `string` && e.trim());
        f.length > 0 && (o.suggestedReplies = f);
        let p = s && l === `blocked`,
            m = (c.pending ? ? []).filter(e => {
                if (!t) return !0;
                let n = e.approval ? .approval_token;
                return n ? t.has(n) : p && e.status === `requires_confirmation` && !!e.confirmation ? .summary ? .tool
            });
        m.length > 0 && (o.pending = m)
    }
    return o
}

function vt(e) {
    return e.runId ? ? e.workflow ? .run_id ? ? e.checkpoint ? .run_id ? ? null
}

function yt(e, t) {
    let n = new Set(typeof t == `string` ? [t] : t ? ? []);
    if (n.size === 0) return e;
    let r = z,
        i = new Set,
        a = [...e];
    for (let e = a.length - 1; e >= 0; --e) {
        let t = a[e];
        if (t.role !== `assistant` || !t.pending ? .some(r)) continue;
        let o = vt(t);
        if (o && n.has(o) && !i.has(o)) {
            i.add(o);
            continue
        }
        let s = t.pending.filter(e => !r(e)),
            {
                pending: c,
                ...l
            } = t;
        a[e] = s.length > 0 ? { ...l,
            pending: s
        } : l
    }
    return a
}

function bt(e, t) {
    let n = [];
    for (let e of [...t].sort((e, t) => e.seq - t.seq)) {
        let t = P(e.actor_name),
            r = Ze(e.kind, e.content, e.note, t);
        r && n.push({
            id: H(),
            role: `assistant`,
            content: r,
            seq: e.seq,
            system: !0,
            eventKind: e.kind,
            ...t ? {
                agentName: t
            } : {}
        })
    }
    if (!n.length) return e;
    let r = [],
        i = 0;
    for (let t of e) {
        for (; i < n.length && typeof t.seq == `number` && n[i].seq < t.seq;) r.push(n[i++]);
        r.push(t)
    }
    return [...r, ...n.slice(i)]
}

function xt(e, t) {
    let n = [...e],
        r = !1;
    for (let e = n.length - 1; e >= 0; --e) {
        let i = n[e];
        if (i.role === `assistant` && i.workflow ? .run_id && i.workflow.run_id === t.run_id)
            if (!r) n[e] = { ...i,
                workflow: t.gate ? t : { ...t,
                    gate: i.workflow.gate
                }
            }, r = !0;
            else {
                let {
                    workflow: t,
                    ...r
                } = i;
                n[e] = r
            }
    }
    if (r) return n;
    let i = n[n.length - 1];
    return i && i.role === `assistant` && !i.workflow ? n[n.length - 1] = { ...i,
        workflow: t
    } : i && i.role === `assistant` ? n.splice(n.length - 1, 0, {
        id: H(),
        role: `assistant`,
        content: ``,
        workflow: t,
        runId: t.run_id
    }) : n.push({
        id: H(),
        role: `assistant`,
        content: ``,
        workflow: t,
        runId: t.run_id
    }), n
}
var St = `I want to talk to a human`;

function Ct(e) {
    if (e.escalated !== !0 || e.lifecycle === `in_progress`) return `A support agent is already looking after this chat — they'll see your messages here.`;
    let t = e.availability ? ? {};
    if (e.off_hours) {
        let e = [t.hours_label, t.timezone].filter(Boolean).join(` `);
        return `Our live agents are offline right now${e?` (available ${e})`:``}. Your request is logged — the team will reply in this chat.`
    }
    return t.agents_online === 0 ? `You're in the queue for a support agent. None are online at this exact moment, so there may be a wait — their replies will appear here.` : `Connecting you to a support agent — their replies will appear here. You can keep typing in the meantime.`
}

function wt(e) {
    let t = typeof e.label == `string` ? e.label.trim() : ``;
    return t && !/^[a-z]+(?:_[a-z]+)+$/.test(t) ? t : `Working on it`
}

function Tt() {
    if (typeof window > `u` || !window.location) return;
    let e = `${window.location.pathname??``}${window.location.search??``}`;
    if (e.startsWith(`/`)) return e.length > 300 ? e.slice(0, 300) : e
}

function Et(e) {
    switch (e.type) {
        case `specialist`:
            return `Routed to ${e.name||e.specialist} specialist`;
        case `tool_start`:
            return `${wt(e)}…`;
        case `tool_result`:
            return `${wt(e)} done`;
        case `workflow`:
            return e.message || `Workflow: ${e.workflow} (${e.state})`;
        default:
            return ``
    }
}
var U = s((e, t) => ({
        open: !1,
        size: `drawer`,
        custom: null,
        placementChoice: null,
        dockWidth: typeof window < `u` && window.innerWidth <= 1200 ? 360 : 420,
        narrow: !1,
        conversationId: null,
        threadKey: H(),
        messages: [],
        streaming: !1,
        drainTick: 0,
        drainFrom: 0,
        drainThread: null,
        trace: [],
        error: null,
        humanHandling: !1,
        runs: {},
        pinned: {},
        follow: null,
        dismissedRuns: [],
        gestureInFlight: [],
        retiredGestures: [],
        retireGesture: t => e(e => ({
            retiredGestures: e.retiredGestures.includes(t) ? e.retiredGestures : [...e.retiredGestures, t].slice(-50),
            gestureInFlight: e.gestureInFlight.filter(e => e !== t)
        })),
        setGestureInFlight: (t, n) => e(e => ({
            gestureInFlight: n ? e.gestureInFlight.includes(t) ? e.gestureInFlight : [...e.gestureInFlight, t] : e.gestureInFlight.filter(e => e !== t)
        })),
        observeRun: t => {
            t && e(e => {
                let n = e.runs[t.workflow],
                    r;
                if (n ? n.runId === t.runId ? (r = ot(t, n) ? dt(t, n) : dt(n, t), t.source === `poll` && !lt(t, n) && (r = { ...r,
                        ...ut(t)
                    }), ct(r) === ct(n) && (r = n)) : r = ot(t, n) || F.has(n.state) ? t : n : r = t, r === n) return e;
                let i = { ...e.pinned
                };
                return n && n.runId !== r.runId && delete i[n.runId], F.has(r.state) && delete i[r.runId], {
                    runs: { ...e.runs,
                        [t.workflow]: r
                    },
                    pinned: i
                }
            })
        },
        togglePin: (t, n) => e(e => {
            let r = { ...e.pinned
            };
            return r[t] === n ? delete r[t] : r[t] = n, {
                pinned: r
            }
        }),
        setFollow: t => e({
            follow: t ? { ...t,
                at: Date.now()
            } : null
        }),
        dismissRun: t => e(e => ({
            dismissedRuns: e.dismissedRuns.includes(t) ? e.dismissedRuns : [...e.dismissedRuns, t].slice(-20)
        })),
        toggle: () => e(e => ({
            open: !e.open
        })),
        setOpen: t => e({
            open: t
        }),
        cycleSize: () => e(e => ({
            size: e.size === `drawer` ? `wide` : e.size === `wide` ? `full` : `drawer`,
            custom: null
        })),
        setCustomSize: t => e({
            custom: t,
            size: t && t.w >= 640 ? `wide` : `drawer`
        }),
        setPlacementChoice: t => e({
            placementChoice: t
        }),
        setDockWidth: t => e({
            dockWidth: nt(t)
        }),
        setNarrow: t => e(e => e.narrow === t ? e : {
            narrow: t
        }),
        startConversation: () => e({
            conversationId: null,
            threadKey: H(),
            messages: [],
            trace: [],
            error: null,
            humanHandling: !1
        }),
        openConversation: async n => {
            if (!t().streaming) try {
                let r = await a(`/ai/conversations/${n}/`),
                    i = je.parse(r),
                    o = i.pending == null ? void 0 : new Set(i.pending.map(e => e.approval ? .approval_token).filter(e => typeof e == `string` && e.length > 0)),
                    s = i.workflows.length > 0 ? i.workflows : i.workflow ? [i.workflow] : [],
                    c = new Map(s.map(e => [e.run_id, e.state ? ? ``])),
                    l = [...c.keys()],
                    u = i.messages.map(e => _t(e, o, l[0] ? ? null, s[0] ? .state ? ? null, c));
                for (let e of s) u = xt(u, e), t().observeRun(I(e));
                u = yt(u, l);
                for (let n of l) R(t, e, u.filter(e => vt(e) === n).flatMap(e => e.pending ? ? []), n);
                u = bt(u, i.events), e({
                    conversationId: i.id,
                    threadKey: H(),
                    messages: u,
                    trace: [],
                    error: null,
                    humanHandling: !1
                })
            } catch {
                e({
                    error: `Could not load that conversation.`
                })
            }
        },
        requestDrain: () => e(e => ({
            drainTick: e.drainTick + 1,
            drainThread: e.threadKey,
            drainFrom: e.messages.reduce((e, t) => typeof t.seq == `number` && t.seqFromStream !== !0 && t.seq > e ? t.seq : e, 0)
        })),
        retirePending: t => e(e => ({
            messages: e.messages.map(e => {
                if (!e.pending ? .some(e => e.approval ? .approval_token === t)) return e;
                let n = e.pending.filter(e => e.approval ? .approval_token !== t);
                if (n.length > 0) return { ...e,
                    pending: n
                };
                let {
                    pending: r,
                    ...i
                } = e;
                return i
            })
        })),
        appendServerTurn: (n, r, i) => {
            if (r !== void 0 && r !== t().threadKey) return !1;
            let a = Ae.safeParse(n);
            if (!a.success) return !1;
            let o = a.data,
                s = o.workflow && typeof o.workflow.run_id == `string` ? o.workflow : void 0;
            if (s && !s.gate && o.gate && (s = { ...s,
                    gate: o.gate
                }), !o.text && !s && o.pending.length === 0) return !1;
            let c = s ? .run_id;
            c && o.seq != null && t().messages.some(e => e.role === `assistant` && e.workflow ? .run_id === c && e.seq != null && e.seqFromStream !== !0 && e.seq >= o.seq) && (s = void 0, c = void 0, o.pending = []), s && t().observeRun(I(s)), R(t, e, o.pending, c);
            let l = e => {
                let t = e;
                if (!c || e.role !== `assistant`) return t;
                if (e.workflow ? .run_id === c) {
                    let {
                        workflow: e,
                        ...n
                    } = t;
                    t = n
                }
                if ((e.workflow ? .run_id ? ? e.checkpoint ? .run_id) === c && t.pending ? .some(z)) {
                    let e = t.pending.filter(e => !z(e)),
                        {
                            pending: n,
                            ...r
                        } = t;
                    t = e.length > 0 ? { ...r,
                        pending: e
                    } : r
                }
                return t
            };
            i && t().retirePending(i);
            let u = ht(o.gate, o.workflow),
                d = gt(o.workflow);
            return e(e => {
                let t = {
                        id: H(),
                        role: `assistant`,
                        content: o.text,
                        at: Date.now(),
                        ...o.seq == null ? {} : {
                            seq: o.seq
                        },
                        ...s ? {
                            workflow: s
                        } : {},
                        ...u ? {
                            checkpoint: u
                        } : {},
                        ...d ? {
                            runSummary: d
                        } : {},
                        ...o.pending.length > 0 ? {
                            pending: o.pending
                        } : {},
                        ...o.suggested_replies.length > 0 ? {
                            suggestedReplies: o.suggested_replies.filter(e => e.trim())
                        } : {}
                    },
                    n = e.messages.map(l),
                    r = o.seq == null ? -1 : n.findIndex(e => e.seq != null && e.seqFromStream !== !0 && e.seq > o.seq);
                return r >= 0 ? {
                    messages: [...n.slice(0, r), t, ...n.slice(r)]
                } : {
                    messages: [...n, t]
                }
            }), !0
        },
        adoptConversation: n => {
            !n || t().conversationId || e({
                conversationId: n
            })
        },
        requestHuman: async () => {
            let {
                conversationId: n,
                threadKey: r,
                streaming: i,
                humanHandling: o
            } = t();
            if (i || o) return;
            if (!n) return t().send(St);
            let s;
            try {
                s = await a(`/ai/chat/escalate/`, {
                    method: `POST`,
                    body: JSON.stringify({
                        conversation_id: n
                    })
                }) ? ? {}
            } catch {
                t().threadKey === r && e({
                    error: `Could not reach the support team. Please try again.`
                });
                return
            }
            t().threadKey === r && e(e => ({
                humanHandling: !0,
                error: null,
                messages: [...e.messages, {
                    id: H(),
                    role: `assistant`,
                    system: !0,
                    content: Ct(s)
                }]
            }))
        },
        send: async (n, r) => {
            let i = n.trim();
            if (console.info(`[kai send]`, {
                    chars: i.length,
                    streaming: t().streaming,
                    attachments: r ? .length ? ? 0,
                    interceptor: !!B
                }), !i) return;
            if (t().streaming) {
                let n = H();
                W = {
                    text: i,
                    attachmentIds: r,
                    bubbleId: n
                }, e(e => ({
                    messages: [...e.messages, {
                        id: n,
                        role: `user`,
                        content: i,
                        working: !0,
                        at: Date.now()
                    }]
                })), console.info(`[kai send] queued until the current turn ends`), t().streaming || Dt();
                return
            }
            if (V && r ? .length) try {
                if (V(i, r, t().conversationId)) return
            } catch {}
            if (B && !r ? .length) try {
                if (await B(i)) return
            } catch {}
            let a = {
                    id: H(),
                    role: `user`,
                    content: i,
                    at: Date.now()
                },
                o = H();
            e(e => ({
                messages: [...e.messages, a, {
                    id: o,
                    role: `assistant`,
                    content: ``,
                    at: Date.now() + 1
                }],
                streaming: !0,
                trace: [],
                error: null,
                humanHandling: !1
            }));
            let s = t => e(e => ({
                messages: e.messages.map(e => e.id === o ? { ...e,
                    ...t
                } : e)
            }));
            await Ge({
                message: i,
                conversation_id: t().conversationId,
                ...r ? .length ? {
                    attachment_ids: r
                } : {},
                ...Tt() ? {
                    screen: Tt()
                } : {}
            }, n => {
                switch (n.type) {
                    case `thinking`:
                        break;
                    case `delta`:
                        if (n.text) {
                            let t = n.text;
                            e(e => ({
                                messages: e.messages.map(e => e.id === o ? { ...e,
                                    content: e.content + t
                                } : e)
                            }))
                        }
                        break;
                    case `specialist`:
                    case `tool_start`:
                    case `tool_result`:
                    case `workflow`:
                        {
                            let r = Et(n);
                            if (r && e(e => ({
                                    trace: [...e.trace, {
                                        kind: n.type,
                                        label: r
                                    }]
                                })), n.type === `tool_result` && ie(n) && re(v, n.tool), n.type === `workflow`) {
                                let {
                                    type: r,
                                    pending: i,
                                    ...a
                                } = n, c = a;
                                c.run_id && !c.error && (t().observeRun(I(c)), e(e => ({
                                    messages: e.messages.map(e => {
                                        if (e.id === o || e.role !== `assistant` || e.workflow ? .run_id !== c.run_id) return e;
                                        let {
                                            workflow: t,
                                            ...n
                                        } = e;
                                        return n
                                    })
                                }))), R(t, e, i ? ? [], typeof c.run_id == `string` ? c.run_id : null), s({
                                    pending: i,
                                    workflow: c
                                })
                            }
                            break
                        }
                    case `actions`:
                        s({
                            actions: n.actions
                        });
                        break;
                    case `pending`:
                        R(t, e, n.pending), s({
                            pending: n.pending
                        });
                        break;
                    case `final`:
                        n.escalated === !0 && e({
                            humanHandling: !0
                        }), R(t, e, n.pending), s({
                            content: n.text || ``,
                            ...n.escalated === !0 || n.handover === !0 ? {
                                handover: !0
                            } : {},
                            pending: n.pending ? ? t().messages.find(e => e.id === o) ? .pending,
                            suggestedReplies: Array.isArray(n.suggested_replies) ? n.suggested_replies.filter(e => typeof e == `string` && !!e.trim()) : void 0
                        });
                        break;
                    case `conversation`:
                        n.conversation_id && e({
                            conversationId: n.conversation_id
                        }), s({
                            seq: n.seq ? ? null,
                            seqFromStream: !0
                        });
                        break;
                    case `human_handling`:
                        e({
                            humanHandling: !0
                        }), s({
                            system: !0,
                            content: t().messages.find(e => e.id === o) ? .content ? `A support agent has joined, so Kai's answer was withdrawn. Your message was sent to them — their replies will appear here.` : `Your message was sent to the support team. Their replies will appear here.`
                        });
                        break;
                    case `error`:
                        e({
                            error: n.error || `Something went wrong.`
                        }), s({
                            system: !0,
                            content: n.error || `Something went wrong.`
                        });
                        break;
                    default:
                        break
                }
            }), e({
                streaming: !1,
                trace: []
            })
        }
    })),
    W = null;

function Dt() {
    if (!W) return;
    let e = W;
    W = null, console.info(`[kai send] flushing the queued message`), U.setState(t => ({
        messages: t.messages.filter(t => t.id !== e.bubbleId)
    })), U.getState().send(e.text, e.attachmentIds)
}
U.subscribe((e, t) => {
    t.streaming && !e.streaming && W && Dt()
});

function Ot(e) {
    let t = new Set;
    for (let n = e.length - 1; n >= 0; n--) {
        let r = e[n].workflow;
        if (!r || e[n].role !== `assistant`) continue;
        let i = typeof r.run_id == `string` ? r.run_id : `#${n}`;
        if (!t.has(i) && (t.add(i), !(r.awaiting_step_confirm || r.awaiting_action_confirm) && (r.state === `executing` || r.state === `approved` || r.watching))) return r
    }
    return null
}

function kt(e) {
    for (let t = e.length - 1; t >= 0; t--) {
        let n = e[t],
            r = n.workflow;
        if (!r || n.role !== `assistant`) continue;
        let i = r.awaiting_step_confirm || !!r.awaiting_action_confirm || r.state === `blocked` || r.state === `approval_pending`,
            a = r.state === `completed` || r.state === `failed` || r.state === `cancelled`;
        return !(i || a) || n.seqFromStream !== !0 ? null : `${n.id}:${n.seq??``}:${r.run_id??``}:${r.state??``}`
    }
    return null
}

function G(e, t) {
    return Math.min(30, Math.min(30, Math.max(3, typeof e == `number` && Number.isFinite(e) ? e : 5)) * 2 ** Math.max(0, t))
}

function At(e) {
    return !!e.awaiting_step_confirm || !!e.awaiting_action_confirm || e.state === `blocked` || e.state === `approval_pending`
}

function jt(e, t) {
    for (let n = e.length - 1; n >= 0; n--) {
        let r = e[n];
        if (!(r.role !== `assistant` || !r.workflow || r.seq == null || r.seqFromStream === !0)) return r.seq <= t ? null : r.workflow
    }
    return null
}

function Mt(e, t) {
    if (Ot(e)) return !0;
    let n = jt(e, t);
    return n ? At(n) || F.has(n.state ? ? ``) : !1
}

function Nt(e) {
    return e.some(e => e.role === `assistant` && typeof e.workflow ? .run_id == `string`)
}

function Pt(e, t) {
    if (!t) return null;
    let n = null;
    for (let r of Object.values(e)) {
        let e = r ? .lastTurn ? .seq;
        !r || r.conversationId !== t || typeof e != `number` || (n == null || e > n) && (n = e)
    }
    return n
}

function K(e) {
    let t = 0;
    for (let n of e) typeof n.seq == `number` && !n.seqFromStream && n.seq > t && (t = n.seq);
    return t
}

function Ft(e) {
    let t = e.meta ? .workflow,
        n = t && typeof t.run_id == `string` ? t.run_id : null,
        r = U.getState(),
        i = r.messages.findLastIndex(e => e.seq != null),
        a = r.messages.findLastIndex((t, r) => r > i && t.role === `assistant` && t.seq == null && t.content === e.content && (n == null || t.workflow ? .run_id == null || t.workflow.run_id === n));
    if (a < 0) return !1;
    if (e.seq != null) {
        let t = e.seq;
        U.setState(e => ({
            messages: e.messages.map((e, n) => n === a ? { ...e,
                seq: t
            } : e)
        }))
    }
    return !0
}

function q(e, t, n) {
    let r = U.getState();
    if (r.threadKey !== n) return {
        landed: 0,
        maxSeq: t
    };
    let i = 0,
        a = t;
    for (let o of e) {
        let e = O.safeParse(o);
        if (!e.success) continue;
        let s = e.data;
        s.seq != null && s.seq <= t || (s.seq != null && s.seq > a && (a = s.seq), !(s.role !== `assistant` || s.meta ? .kind !== `gate_turn`) && (s.seq != null && r.messages.some(e => e.seq === s.seq && !e.seqFromStream) || Ft(s) || r.appendServerTurn({
            text: s.content,
            workflow: s.meta.workflow ? ? null,
            pending: s.meta.pending ? ? [],
            gate: s.meta.gate ? ? null,
            suggested_replies: s.meta.suggested_replies ? ? [],
            seq: s.seq ? ? null
        }, n) && i++))
    }
    return {
        landed: i,
        maxSeq: a
    }
}

function It() {
    let e = U(e => e.messages),
        t = U(e => e.conversationId),
        n = U(e => e.threadKey),
        r = U(e => e.streaming),
        i = Ot(e),
        o = !!i && !!t && !r,
        s = kt(e),
        c = (0, y.useRef)(new Set),
        l = U(e => e.drainTick),
        u = U(e => e.drainFrom),
        d = U(e => e.drainThread),
        f = U(e => Pt(e.runs, e.conversationId)),
        p = (0, y.useRef)(new Map),
        m = typeof i ? .next_check_in == `number` ? i.next_check_in : null,
        h = (0, y.useRef)(0),
        g = (0, y.useRef)(null);
    (0, y.useEffect)(() => {
        if (!s || !t || r) return;
        let e = `${n}|${s}`;
        if (c.current.has(e)) return;
        c.current.add(e);
        let i = !1,
            o = n;
        g.current ? .thread !== o && (g.current = {
            thread: o,
            seq: K(U.getState().messages)
        });
        let l = g.current.seq,
            u = !1;
        return (async () => {
            try {
                let e = await a(`/ai/conversations/${t}/poll/?since=${l}&mode=workflow`);
                if (u) return;
                let n = q(e ? .messages ? ? [], l, o);
                g.current ? .thread === o && n.maxSeq > g.current.seq && (g.current.seq = n.maxSeq), i = !0
            } catch {
                u || (i = !0)
            }
        })(), () => {
            u = !0, i || c.current.delete(e)
        }
    }, [s, t, n, r]), (0, y.useEffect)(() => {
        if (l === 0 || !t || r) return;
        let e = n;
        if (d !== e) return;
        let i = `${e}|tick:${l}`;
        if (c.current.has(i)) return;
        c.current.add(i);
        let o = !1,
            s = p.current.has(i);
        g.current ? .thread === e ? !s && g.current.seq > u && (g.current.seq = u) : g.current = {
            thread: e,
            seq: u
        };
        let f = Nt(U.getState().messages),
            m = p.current.get(i) ? ? Date.now();
        p.current.set(i, m);
        let h = !1,
            _, v = 0,
            y = async () => {
                let n = g.current ? .seq ? ? u,
                    r = 0;
                try {
                    let i = await a(`/ai/conversations/${t}/poll/?since=${n}&mode=workflow`);
                    if (h) return;
                    let o = q(i ? .messages ? ? [], n, e);
                    r = o.landed, g.current ? .thread === e && o.maxSeq > g.current.seq && (g.current.seq = o.maxSeq)
                } catch {}
                if (!h) {
                    if (!f || Mt(U.getState().messages, u) || Date.now() - m >= 120 * 1e3) {
                        o = !0, p.current.delete(i);
                        return
                    }
                    v = r > 0 ? 0 : v + 1, _ = setTimeout(y, G(3, Math.max(0, v - 1)) * 1e3)
                }
            };
        return y(), () => {
            h = !0, _ && clearTimeout(_), o || c.current.delete(i)
        }
    }, [l, u, d, t, n, r]), (0, y.useEffect)(() => {
        if (f == null || !t || r || o) return;
        let e = n,
            i = g.current ? .thread === e ? g.current.seq : K(U.getState().messages);
        if (f <= i) return;
        let s = `${e}|server:${f}`;
        if (c.current.has(s)) return;
        c.current.add(s), g.current ? .thread !== e && (g.current = {
            thread: e,
            seq: i
        });
        let l = !1,
            u = !1;
        return (async () => {
            try {
                let n = await a(`/ai/conversations/${t}/poll/?since=${i}&mode=workflow`);
                if (u) return;
                let r = q(n ? .messages ? ? [], i, e);
                g.current ? .thread === e && r.maxSeq > g.current.seq && (g.current.seq = r.maxSeq), l = !0
            } catch {
                u || (l = !0)
            }
        })(), () => {
            u = !0, l || c.current.delete(s)
        }
    }, [f, o, t, n, r]), (0, y.useEffect)(() => {
        if (!o || !t) return;
        h.current = 0;
        let e = n;
        g.current ? .thread !== e && (g.current = {
            thread: e,
            seq: K(U.getState().messages)
        });
        let r = !1,
            i, s = () => {
                i = setTimeout(c, G(m, h.current) * 1e3)
            },
            c = async () => {
                let n = g.current ? .seq ? ? 0,
                    i = 0;
                try {
                    let o = await a(`/ai/conversations/${t}/poll/?since=${n}&mode=workflow`);
                    if (r) return;
                    let s = q(o ? .messages ? ? [], n, e);
                    i = s.landed, g.current ? .thread === e && s.maxSeq > g.current.seq && (g.current.seq = s.maxSeq)
                } catch {}
                r || (h.current = i > 0 ? 0 : h.current + 1, s())
            };
        return s(), () => {
            r = !0, i && clearTimeout(i)
        }
    }, [o, t, n, m])
}

function Lt(e) {
    if (!e || typeof e != `object`) return;
    let t = e;
    return {
        available: t.available === !0,
        e2e: t.e2e === !0,
        ...t.setup_grace === !0 ? {
            setup_grace: !0
        } : {},
        ...typeof t.payroll_settings_needed == `boolean` ? {
            payroll_settings_needed: t.payroll_settings_needed
        } : {},
        ...typeof t.e2e_reason == `string` && t.e2e_reason ? {
            e2e_reason: t.e2e_reason
        } : {}
    }
}

function Rt(e) {
    if (!e || typeof e != `object`) return;
    let t = e,
        n = t.mode === `auto` ? `auto` : `copilot`;
    return {
        available: t.available === !0,
        mode: n
    }
}
var J = [`copilot`, `prefs`];

function zt(e = !0) {
    return r({
        queryKey: J,
        enabled: e,
        staleTime: 5 * 6e4,
        queryFn: async () => {
            let e = await a(`/ai/prefs/`),
                t = Rt(e ? .payroll_mode),
                n = Lt(e ? .onboarding_kai);
            return {
                auto_navigate: e ? .auto_navigate !== !1,
                ...t ? {
                    payroll_mode: t
                } : {},
                ...n ? {
                    onboarding_kai: n
                } : {}
            }
        }
    })
}

function Bt() {
    let e = n();
    return i({
        mutationFn: e => a(`/ai/prefs/`, {
            method: `POST`,
            body: JSON.stringify(e)
        }),
        onSuccess: (t, n) => e.setQueryData(J, e => ({ ...e ? ? n,
            ...n
        }))
    })
}

function Vt() {
    let e = n();
    return i({
        mutationFn: async e => Rt((await a(`/ai/prefs/`, {
            method: `POST`,
            body: JSON.stringify({
                payroll_mode: e
            })
        })) ? .payroll_mode),
        onSuccess: t => {
            t && e.setQueryData(J, e => ({ ...e,
                auto_navigate: e ? .auto_navigate ? ? !0,
                payroll_mode: t
            }))
        }
    })
}
var Y = 30,
    Ht = 30,
    X = new Set([`completed`, `failed`, `rejected`, `expired`, `cancelled`]),
    Ut = new Set([401]),
    Wt = new Set([403, 404]);

function Gt(e) {
    let t = e ? .status;
    return typeof t == `number` ? t : void 0
}

function Kt(e, t, n = !0, r = `payroll`) {
    return $t(n && e && t ? `/ai/payroll/run-activity/?month=${e}&year=${t}${r===`payroll`?``:`&workflow=${r}`}` : null, r)
}
var qt = `/ai/onboarding/run-activity/`;

function Jt(e = !0) {
    return $t(e ? qt : null)
}
var Z = new Map;

function Yt(e) {
    Z.get(e) ? .forEach(e => e())
}

function Xt(e, t) {
    let n = Z.get(e);
    return n || (n = new Set, Z.set(e, n)), n.add(t), () => {
        n.delete(t), n.size === 0 && Z.delete(e)
    }
}
var Q = {
        run: null,
        failing: !1,
        observed: !1
    },
    $ = new Map;

function Zt(e, t) {
    return `${e}\u0000${t??``}`
}

function Qt(e, t, n) {
    let r = {
            state: Q,
            listeners: new Set,
            stop: () => void 0
        },
        i = !1,
        o = !1,
        s = !1,
        c = !1,
        l = 0,
        u = null,
        d = null,
        f = e => {
            r.state = e;
            for (let t of r.listeners) t(e)
        },
        p = () => {
            d && clearTimeout(d), d = null
        },
        m = e => {
            p();
            let t = h() ? Math.max(e, Ht) : e;
            d = setTimeout(() => {
                d = null, g()
            }, t * 1e3)
        },
        h = () => typeof document < `u` && document.hidden,
        g = async (d = !1) => {
            if (i || o || s) return;
            s = !0;
            let p = c;
            c = !1;
            let h = null,
                g = !0;
            try {
                let e = await a(t),
                    r = We.safeParse(e);
                if (!r.success) throw console.warn(`[run-activity] unreadable body`, t, JSON.stringify(r.error.issues.map(e => `${e.path.join(`.`)}: ${e.message}`))), Error(`unreadable run-activity body`);
                h = r.data.run, h && n && U.getState().observeRun(at({ ...h,
                    workflow: h.workflow ? ? n
                }))
            } catch (t) {
                let n = Gt(t);
                if (n !== void 0 && Ut.has(n)) {
                    o = !0, s = !1, $.get(e) === r && $.delete(e), i || f({
                        run: null,
                        failing: !1,
                        observed: !0
                    });
                    return
                }
                if (n !== void 0 && Wt.has(n)) {
                    if (s = !1, i) return;
                    l = 0, u = Y, f({
                        run: null,
                        failing: !1,
                        observed: !0
                    }), m(Y);
                    return
                }
                g = !1
            } finally {
                s = !1
            }
            i || o || (g ? (l = 0, u = h !== null && !X.has(h.state) ? h ? .next_check_in ? ? Y : Y, f({
                run: h,
                failing: !1,
                observed: !0
            }), m(p ? 0 : G(u, 0))) : (l += 1, f({
                run: r.state.run,
                failing: !0,
                observed: r.state.observed
            }), m(p ? 0 : G(u ? ? Y, l))))
        },
        _ = Xt(t, () => {
            if (!(o || i)) {
                if (s) {
                    c = !0;
                    return
                }
                p(), g()
            }
        }),
        v = () => {
            h() || o || i || (p(), g())
        };
    return typeof document < `u` && document.addEventListener(`visibilitychange`, v), r.stop = () => {
        i = !0, p(), _(), typeof document < `u` && document.removeEventListener(`visibilitychange`, v)
    }, g(!0), r
}

function $t(e, t) {
    let [n, r] = (0, y.useState)(Q);
    return (0, y.useEffect)(() => {
        if (!e) {
            r(Q);
            return
        }
        let n = Zt(e, t),
            i = $.get(n);
        i || (i = Qt(n, e, t), $.set(n, i));
        let a = i;
        return a.listeners.add(r), r(a.state), () => {
            a.listeners.delete(r), a.listeners.size === 0 && (a.stop(), $.get(n) === a && $.delete(n))
        }
    }, [e, t]), n
}
var en = [`January`, `February`, `March`, `April`, `May`, `June`, `July`, `August`, `September`, `October`, `November`, `December`];

function tn(e, t) {
    if (!e || !t) return null;
    let n = en[e - 1];
    return n ? `${n} ${t}` : null
}
var nn = `/onboarding?tab=aisetup`,
    rn = [`company`, `employees`, `payroll`];

function an(e) {
    return e.href ? ? `/onboarding?tab=aisetup&step=${e.key}`
}

function on(e) {
    let t = e ? .guide;
    return t && t.steps.length > 0 ? t : null
}

function sn(e, t) {
    return e === `completed` ? `done` : t
}

function cn(e) {
    return e ? [e.run_id, e.state, e.progress ? .index ? ? ``, e.step_index ? ? ``, e.last_turn ? .seq ? ? ``].join(`:`) : null
}
var ln = [`payroll`],
    un = [`payroll`, `pay-register`];

function dn(e) {
    return un.every((t, n) => e[n] === t)
}

function fn(e, t, r = ln, i = {}) {
    let {
        exclude: a
    } = i, o = n(), s = cn(e), c = (0, y.useRef)(void 0);
    (0, y.useEffect)(() => {
        if (!t) {
            c.current = void 0;
            return
        }
        c.current !== void 0 && c.current !== s && o.invalidateQueries({
            queryKey: [...r],
            predicate: e => !dn(e.queryKey) && !(a && a(e.queryKey))
        }), c.current = s
    }, [s, t, o, r, a])
}
export {
    N as A, we as B, z as C, U as D, pt as E, De as F, re as H, ze as I, Ue as L, Qe as M, Ze as N, Je as O, Ee as P, A as R, st as S, mt as T, te as U, b as V, ae as W, It as _, an as a, F as b, tn as c, Yt as d, Jt as f, Bt as g, Vt as h, sn as i, P as j, Ye as k, qt as l, zt as m, rn as n, on as o, Kt as p, nn as r, en as s, fn as t, X as u, et as v, ft as w, nt as x, $e as y, k as z
};