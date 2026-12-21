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
    p as r,
    t as i
} from "./useQuery-DNYBQ5CA.js";
import {
    t as a
} from "./useMutation-BkznPyBG.js";
import {
    n as o
} from "./client-CDgxSnfv.js";
import {
    f as s,
    h as c
} from "./useAuth-DkEkuI-s.js";
import {
    n as l
} from "./OrgLocaleProvider-DNA7X0rP.js";
import {
    d as u,
    f as d,
    g as f,
    h as p,
    l as m,
    m as h,
    o as g,
    r as _,
    s as v
} from "./schemas-0EXweDvc.js";
import {
    t as y
} from "./AppFooter-BHQqfNkl.js";
var b = e(t(), 1),
    x = f([v(), m(`mixed`)]),
    S = _([`holiday`, `company_event`, `approved_leave`, `pending_leave`, `wfh`, `on_duty`]),
    C = d({
        holiday: u().default(0),
        company_event: u().default(0),
        approved_leave: u().default(0),
        pending_leave: u().default(0),
        wfh: u().default(0),
        on_duty: u().default(0)
    }),
    w = d({
        title: p(),
        optional: x,
        type: p(),
        locations: g(p()).default([]),
        holiday_uu: p().nullish()
    }),
    ee = d({
        date: p(),
        holidays: g(w).default([]),
        counts: C,
        company_events: g(d({
            id: u(),
            title: p()
        })).default([])
    }),
    T = d({
        year: u(),
        month: u(),
        days: h(p(), ee),
        layers: g(S),
        meta: d({
            week_starts_on: u(),
            days_in_month: u(),
            city: p().nullish()
        })
    }),
    E = d({
        id: u(),
        employee_id: u(),
        name: p(),
        designation: p(),
        profile_pic: p().nullish()
    }),
    D = d({
        id: u(),
        uu: p().optional(),
        title: p(),
        description: p().nullish(),
        start: p().nullish(),
        end: p().nullish()
    }),
    O = d({
        date: p(),
        holidays: g(w).default([]),
        approved_leave: g(E).default([]),
        pending_leave: g(E).default([]),
        wfh: g(E).default([]),
        on_duty: g(E).default([]),
        company_events: g(D).default([]),
        is_empty: v(),
        counts: C
    }),
    k = d({
        date: p(),
        title: p(),
        optional: x,
        type: p(),
        holiday_uu: p()
    }),
    A = d({
        year: u(),
        months: h(p(), g(k)),
        meta: d({
            week_starts_on: u(),
            city: p().nullish(),
            total: u(),
            optional: u(),
            mandatory: u()
        })
    }),
    j = d({
        holiday_v2_enabled: v(),
        multicity_enabled: v(),
        week_starts_on: u()
    }),
    M = d({
        holiday_uu: p(),
        title: p(),
        date: p().nullish(),
        day: p().nullish(),
        is_weekend: v().default(!1),
        optional: x,
        type: p(),
        locations: g(d({
            name: p(),
            is_optional: v().nullish()
        })).default([]),
        location_names: g(p()).default([]),
        has_no_location: v().default(!1),
        calendar_rule_uus: g(p()).default([])
    }),
    N = d({
        holiday_uu: p(),
        title: p(),
        date: p()
    }),
    P = d({
        total: u(),
        mandatory: u(),
        optional: u(),
        mixed: u(),
        locations_covered: u(),
        long_weekends: u()
    }),
    F = d({
        year: u(),
        available_years: g(u()).default([]),
        holidays: g(M),
        kpis: P,
        warnings: d({
            no_location: g(N).default([]),
            duplicate_cities: g(d({
                canonical: p(),
                spellings: g(p())
            })).default([]),
            uncovered_locations: g(p()).default([])
        })
    }),
    I = d({
        work_location_id: u(),
        city: p().nullish(),
        title: p().nullish()
    }),
    L = d({
        rule_uu: p(),
        name: p(),
        description: p().nullish(),
        is_default: v(),
        is_processed: v(),
        employee_count: u().default(0),
        holiday_count: u().default(0),
        locations: g(I).default([])
    }),
    R = d({
        work_location_id: u(),
        city: p().nullish(),
        title: p().nullish(),
        headcount: u().default(0)
    }),
    z = d({
        rules: g(L),
        uncovered_locations: g(R).default([])
    }),
    te = d({
        id: u(),
        name: p(),
        date: p().nullish(),
        day: p().nullish()
    }),
    ne = d({
        holiday_uu: p(),
        id: u(),
        title: p(),
        date: p().nullish(),
        day: p().nullish()
    }),
    re = d({
        year: u(),
        master_holidays: g(te).default([]),
        company_holidays: g(ne).default([]),
        available_years: g(u()).optional()
    }),
    ie = d({
        calendar_holiday_id: u(),
        date: p().nullish(),
        event_year: u().nullish(),
        title: p().nullish(),
        holiday_uu: p().nullish(),
        master_holiday_id: u().nullish(),
        picker_master_id: u().nullish()
    }),
    ae = d({
        rule_uu: p(),
        name: p(),
        description: p().nullish(),
        is_default: v(),
        is_processed: v(),
        holidays: g(ie).default([]),
        locations: g(I).default([])
    }),
    B = d({
        rows: g(d({
            employee_uu: p(),
            employee_number: p().nullish(),
            name: p(),
            designation: p().nullish(),
            work_location: p().nullish(),
            rule_uu: p().nullish(),
            rule_name: p().nullish(),
            effective_date: p().nullish(),
            is_assigned: v()
        })).default([]),
        total: u().default(0),
        page: u().default(1),
        page_size: u().default(25)
    }),
    oe = d({
        rule_uu: p(),
        rule_name: p(),
        effective_date: p(),
        assigned: u().default(0),
        assigned_employee_uus: g(p()).default([]),
        failed: g(d({
            employee_uu: p(),
            error: p()
        })).default([])
    }),
    se = d({
        holiday_uu: p(),
        title: p(),
        date: p(),
        day: p(),
        optional: x,
        type: p(),
        kind: p(),
        bridge_date: p().nullish(),
        off_day_before: g(E).default([]),
        off_day_after: g(E).default([]),
        off_on_bridge: g(E).default([]),
        verdict: p()
    }),
    ce = d({
        year: u(),
        team_size: u(),
        holidays: g(se),
        kpis: d({
            team_size: u(),
            holidays_ahead: u(),
            next_holiday: p().nullish(),
            bridge_days_ahead: u(),
            long_weekends_ahead: u(),
            coverage_risks: u()
        }),
        weekend_assumption: p(),
        meta: d({
            city: p().nullish(),
            note: p()
        })
    }),
    le = d({
        holiday_uu: p(),
        title: p(),
        date: p(),
        day: p(),
        optional: x,
        type: p()
    }),
    ue = d({
        year: u(),
        location: p().nullish(),
        holidays: g(le).default([]),
        empty_reason: _([`no_work_location`, `no_holidays_for_location`]).nullish(),
        counts: d({
            total: u(),
            optional: u(),
            mandatory: u()
        })
    }),
    de = d({
        date: p().nullish(),
        title: p().nullish(),
        event_year: u().nullish()
    }),
    fe = d({
        rule: d({
            uu: p(),
            name: p(),
            description: p().nullish(),
            is_default: v(),
            is_processed: v(),
            effective_date: p().nullish()
        }).nullable(),
        holidays: g(de).default([]),
        empty_reason: p().nullish()
    }),
    pe = d({
        locations: g(p()).default([])
    }),
    me = d({
        deleted: g(p()).default([]),
        failed: g(d({
            holiday_uu: p(),
            error: p()
        })).default([])
    }),
    V = d({
        row_number: u(),
        title: p().nullable(),
        date: p().nullable(),
        errors: g(p()).default([])
    }),
    he = d({
        ready: g(V).default([]),
        duplicates: g(V).default([]),
        skipped: g(V).default([]),
        counts: d({
            ready: u(),
            duplicates: u(),
            skipped: u(),
            total: u()
        }),
        past_dated: u().default(0)
    }),
    ge = d({
        counts: d({
            created: u(),
            updated: u(),
            skipped: u(),
            failed: u(),
            total: u()
        }),
        failed: g(V.extend({
            errors: g(p()).default([])
        })).default([])
    });

function H(e, t) {
    t && e.set(`location`, t)
}

function U(e, t) {
    t && e.set(`rule_uu`, t)
}

function _e() {
    return i({
        queryKey: [`holiday`, `ping`],
        queryFn: async () => {
            let e = await o(`/kapi/v1/holiday/ping/`);
            return j.parse(e.data)
        },
        staleTime: 5 * 6e4,
        retry: !1
    })
}

function ve(e, t, n, r) {
    let a = new URLSearchParams({
        year: String(e),
        month: String(t)
    });
    return H(a, n), U(a, r), i({
        queryKey: [`holiday`, `month`, e, t, r ? ? n ? ? `all`],
        queryFn: async () => {
            let e = await o(`/kapi/v1/holiday/calendar/?${a.toString()}`);
            return T.parse(e.data)
        },
        placeholderData: e => e,
        staleTime: 6e4
    })
}

function ye(e, t, n) {
    let r = new URLSearchParams;
    return e && r.set(`date`, e), H(r, t), U(r, n), i({
        queryKey: [`holiday`, `day`, e, n ? ? t ? ? `all`],
        queryFn: async () => {
            let e = await o(`/kapi/v1/holiday/calendar/day/?${r.toString()}`);
            return O.parse(e.data)
        },
        enabled: !!e,
        staleTime: 0
    })
}

function be(e, t, n) {
    let r = new URLSearchParams({
        year: String(e)
    });
    return H(r, t), U(r, n), i({
        queryKey: [`holiday`, `year`, e, n ? ? t ? ? `all`],
        queryFn: async () => {
            let e = await o(`/kapi/v1/holiday/calendar/year/?${r.toString()}`);
            return A.parse(e.data)
        },
        placeholderData: e => e,
        staleTime: 6e4
    })
}

function W(e, t = !0) {
    return i({
        enabled: t,
        queryKey: [`holiday`, `list`, e],
        queryFn: async () => {
            let t = await o(`/kapi/v1/holiday/holidays/?year=${e}`);
            return F.parse(t.data)
        },
        staleTime: 3e4
    })
}

function xe(e = !0) {
    return i({
        queryKey: [`holiday`, `rules`],
        queryFn: async () => {
            let e = await o(`/kapi/v1/holiday/rules/`);
            return z.parse(e.data)
        },
        enabled: e,
        retry: !1
    })
}

function G(e, t = !0) {
    return i({
        queryKey: [`holiday`, `team-coverage`, e],
        queryFn: async () => {
            let t = await o(`/kapi/v1/holiday/team/coverage/?year=${e}`);
            return ce.parse(t.data)
        },
        enabled: t,
        placeholderData: e => e,
        staleTime: 6e4
    })
}

function Se() {
    return i({
        queryKey: [`holiday`, `locations`],
        queryFn: async () => {
            let e = await o(`/kapi/v1/holiday/locations/`);
            return pe.parse(e.data)
        },
        staleTime: 5 * 6e4
    })
}

function Ce(e) {
    return i({
        queryKey: [`holiday`, `me`, `holidays`, e],
        queryFn: async () => {
            let t = await o(`/kapi/v1/holiday/me/holidays/?year=${e}`);
            return ue.parse(t.data)
        },
        placeholderData: e => e,
        staleTime: 6e4
    })
}

function we(e = !0) {
    return i({
        queryKey: [`holiday`, `me`, `rule`],
        queryFn: async () => {
            let e = await o(`/kapi/v1/holiday/me/rule/`);
            return fe.parse(e.data)
        },
        enabled: e,
        retry: !1
    })
}

function K() {
    let e = r();
    return () => e.invalidateQueries({
        queryKey: [`holiday`]
    })
}

function Te() {
    return a({
        mutationFn: async e => {
            let t = await o(`/kapi/v1/holiday/holidays/`, {
                method: `POST`,
                body: JSON.stringify(e)
            });
            return M.parse(t.data)
        },
        onSuccess: K()
    })
}

function Ee() {
    return a({
        mutationFn: async ({
            uu: e,
            payload: t
        }) => {
            let n = await o(`/kapi/v1/holiday/holidays/${e}/`, {
                method: `PUT`,
                body: JSON.stringify(t)
            });
            return M.parse(n.data)
        },
        onSuccess: K()
    })
}

function De() {
    return a({
        mutationFn: async e => {
            await o(`/kapi/v1/holiday/holidays/${e}/`, {
                method: `DELETE`
            })
        },
        onSuccess: K()
    })
}

function Oe() {
    return a({
        mutationFn: async e => {
            let t = await o(`/kapi/v1/holiday/holidays/bulk-delete/`, {
                method: `POST`,
                body: JSON.stringify({
                    holiday_uus: e
                })
            });
            return me.parse(t.data)
        },
        onSuccess: K()
    })
}
async function ke(e) {
    let t = new FormData;
    t.append(`file`, e);
    let n = await o(`/kapi/v1/holiday/import/preview/`, {
        method: `POST`,
        body: t
    });
    return he.parse(n.data)
}
async function Ae(e, t) {
    let n = new FormData;
    n.append(`file`, e), n.append(`duplicate_policy`, t);
    let r = await o(`/kapi/v1/holiday/import/commit/?duplicate_policy=${t}`, {
        method: `POST`,
        body: n
    });
    return ge.parse(r.data)
}

function je() {
    return `/kapi/v1/holiday/import/template/`
}

function Me(e, t = !0) {
    return i({
        queryKey: [`holiday`, `master-holidays`, e],
        queryFn: async () => {
            let t = await o(`/kapi/v1/holiday/master-holidays/?year=${e}`);
            return re.parse(t.data)
        },
        enabled: t,
        retry: !1,
        staleTime: 5 * 6e4
    })
}

function Ne(e) {
    return i({
        queryKey: [`holiday`, `rule`, e],
        queryFn: async () => {
            let t = await o(`/kapi/v1/holiday/rules/${e}/`);
            return ae.parse(t.data)
        },
        enabled: e !== null,
        retry: !1
    })
}

function Pe(e) {
    let {
        page: t = 1,
        q: n = ``,
        unassignedOnly: r = !1,
        ruleUu: a = null,
        enabled: s = !0
    } = e;
    return i({
        queryKey: [`holiday`, `assignments`, t, n, r, a],
        enabled: s,
        queryFn: async () => {
            let e = new URLSearchParams({
                page: String(t)
            });
            n && e.set(`q`, n), r && e.set(`unassigned_only`, `1`), a && e.set(`rule_uu`, a);
            let i = await o(`/kapi/v1/holiday/assignments/?${e.toString()}`);
            return B.parse(i.data)
        }
    })
}
var q = 100,
    Fe = 200;
async function Ie(e) {
    let {
        q: t = ``,
        unassignedOnly: n = !1
    } = e, r = [], i = 0;
    for (let e = 1; e <= Fe; e += 1) {
        let a = new URLSearchParams({
            page: String(e),
            page_size: String(q)
        });
        t && a.set(`q`, t), n && a.set(`unassigned_only`, `1`);
        let s = await o(`/kapi/v1/holiday/assignments/?${a.toString()}`),
            c = B.parse(s.data);
        if (i = c.total, r.push(...c.rows), c.rows.length < q || r.length >= i) break
    }
    if (r.length < i) throw Error(i > Fe * q ? `Too many rows to export at once (${i}). Narrow the search or filter first.` : `Export incomplete — got ${r.length} of ${i} rows. Please try again.`);
    return r
}

function Le() {
    return a({
        mutationFn: async e => (await o(`/kapi/v1/holiday/rules/`, {
            method: `POST`,
            body: JSON.stringify(e)
        })).data,
        onSuccess: K()
    })
}

function Re() {
    return a({
        mutationFn: async ({
            uu: e,
            payload: t
        }) => (await o(`/kapi/v1/holiday/rules/${e}/`, {
            method: `PUT`,
            body: JSON.stringify(t)
        })).data,
        onSuccess: K()
    })
}

function ze() {
    return a({
        mutationFn: async e => {
            await o(`/kapi/v1/holiday/rules/${e}/`, {
                method: `DELETE`
            })
        },
        onSuccess: K()
    })
}

function Be() {
    return a({
        mutationFn: async e => {
            let t = await o(`/kapi/v1/holiday/rules/${e}/duplicate/`, {
                method: `POST`
            });
            return L.partial().parse(t.data ? ? {})
        },
        onSuccess: K()
    })
}

function Ve() {
    return a({
        mutationFn: async ({
            uu: e,
            isDefault: t
        }) => {
            await o(`/kapi/v1/holiday/rules/${e}/default/`, {
                method: `POST`,
                body: JSON.stringify({
                    is_default: t
                })
            })
        },
        onSuccess: K()
    })
}

function He() {
    return a({
        mutationFn: async ({
            uu: e,
            ids: t
        }) => {
            await o(`/kapi/v1/holiday/rules/${e}/locations/`, {
                method: `PUT`,
                body: JSON.stringify({
                    work_location_ids: t
                })
            })
        },
        onSuccess: K()
    })
}

function Ue() {
    return a({
        mutationFn: async e => {
            let t = await o(`/kapi/v1/holiday/assignments/`, {
                method: `POST`,
                body: JSON.stringify(e)
            });
            return oe.parse(t.data)
        },
        onSuccess: K()
    })
}

function We() {
    return a({
        mutationFn: async e => await o(`/events/create-event/`, {
            method: `POST`,
            body: JSON.stringify({ ...e,
                type_of_event: `2`
            })
        }),
        onSuccess: K()
    })
}
var J = [`Monday`, `Tuesday`, `Wednesday`, `Thursday`, `Friday`, `Saturday`, `Sunday`],
    Ge = [5, 6];

function Y(e, t, n) {
    return `${e}-${String(t).padStart(2,`0`)}-${String(n).padStart(2,`0`)}`
}

function Ke(e, t, n) {
    return (new Date(Date.UTC(e, t - 1, n)).getUTCDay() + 6) % 7
}

function X(e, t) {
    return new Date(Date.UTC(e, t, 0)).getUTCDate()
}

function qe(e, t, n) {
    let r = Ke(e, t, 1),
        i = X(e, t),
        a = t === 1 ? 12 : t - 1,
        o = t === 1 ? e - 1 : e,
        s = X(o, a),
        c = t === 12 ? 1 : t + 1,
        l = t === 12 ? e + 1 : e,
        u = [],
        d = (e, t, r, i) => {
            let a = u.length % 7,
                o = Y(e, t, r);
            u.push({
                key: o,
                day: r,
                inMonth: i,
                isWeekend: Ge.includes(a),
                isToday: !!n && o === n
            })
        };
    for (let e = r; e > 0; --e) d(o, a, s - e + 1, !1);
    for (let n = 1; n <= i; n += 1) d(e, t, n, !0);
    let f = 1;
    for (; u.length % 7 != 0;) d(l, c, f, !1), f += 1;
    let p = u.length >= 35 && !u[34].inMonth;
    for (; u.length < 42 && !p;) d(l, c, f, !1), f += 1;
    let m = [];
    for (let e = 0; e < u.length; e += 7) m.push(u.slice(e, e + 7));
    return m
}
var Z = [`January`, `February`, `March`, `April`, `May`, `June`, `July`, `August`, `September`, `October`, `November`, `December`];

function Je(e, t) {
    return `${Z[t-1]} ${e}`
}

function Ye(e, t) {
    let n = e && e.length > 0 ? [...e, t] : [t - 1, t, t + 1];
    return Array.from(new Set(n)).sort((e, t) => e - t)
}

function Xe(e, t, n) {
    let r = e * 12 + (t - 1) + n;
    return {
        year: Math.floor(r / 12),
        month: r % 12 + 1
    }
}

function Ze(e, t) {
    let [n, r, i] = e.split(`-`).map(Number), a = new Date(Date.UTC(n, r - 1, i + t));
    return Y(a.getUTCFullYear(), a.getUTCMonth() + 1, a.getUTCDate())
}
var Q = n(),
    Qe = [{
        key: `approved_leave`,
        label: `Approved leave`,
        icon: `🌴`
    }, {
        key: `pending_leave`,
        label: `Pending request`,
        icon: `⏳`
    }, {
        key: `wfh`,
        label: `Work from home`,
        icon: `🏠`
    }, {
        key: `on_duty`,
        label: `On duty`,
        icon: `📍`
    }];

function $e({
    day: e,
    prettyDate: t,
    dayName: n,
    nextHolidayNote: r
}) {
    let i = [];
    return e.holidays.forEach(e => {
        i.push({
            icon: `🎉`,
            title: e.title,
            sub: `${e.type} holiday · ${e.locations.join(`, `)}`
        })
    }), e.company_events.forEach(e => {
        i.push({
            icon: `📣`,
            title: e.title,
            sub: e.start ? ? ``
        })
    }), Qe.forEach(({
        key: t,
        label: n,
        icon: r
    }) => {
        e[t].forEach(e => {
            i.push({
                icon: r,
                title: e.name,
                sub: `${n} · ${e.designation||``}`
            })
        })
    }), i.length ? (0, Q.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, Q.jsxs)(`div`, {
            className: `p2-card-title`,
            children: [t, ` · `, n, (0, Q.jsxs)(`span`, {
                style: {
                    fontSize: `11px`,
                    fontWeight: 600,
                    color: `var(--ink-muted)`
                },
                children: [i.length, ` item`, i.length === 1 ? `` : `s`]
            })]
        }), (0, Q.jsx)(`div`, {
            className: `hol-agenda`,
            children: i.map((e, t) => (0, Q.jsxs)(`div`, {
                className: `hol-ag-row`,
                children: [(0, Q.jsx)(`div`, {
                    className: `hol-ag-ic`,
                    children: e.icon
                }), (0, Q.jsxs)(`div`, {
                    style: {
                        minWidth: 0
                    },
                    children: [(0, Q.jsx)(`div`, {
                        className: `hol-ag-t`,
                        children: e.title
                    }), (0, Q.jsx)(`div`, {
                        className: `hol-ag-s`,
                        children: e.sub
                    })]
                })]
            }, `${e.title}-${t}`))
        })]
    }) : (0, Q.jsx)(`div`, {
        className: `p2-card`,
        children: (0, Q.jsxs)(`div`, {
            className: `hol-empty`,
            children: [(0, Q.jsx)(`div`, {
                className: `hol-empty-ic`,
                children: (0, Q.jsxs)(`svg`, {
                    viewBox: `0 0 24 24`,
                    width: `30`,
                    height: `30`,
                    fill: `none`,
                    stroke: `currentColor`,
                    strokeWidth: `1.6`,
                    strokeLinecap: `round`,
                    children: [(0, Q.jsx)(`rect`, {
                        x: `3`,
                        y: `5`,
                        width: `18`,
                        height: `16`,
                        rx: `2.5`
                    }), (0, Q.jsx)(`path`, {
                        d: `M3 10h18M8 3v4M16 3v4`
                    })]
                })
            }), (0, Q.jsxs)(`div`, {
                className: `hol-empty-t`,
                children: [`Nothing on `, t]
            }), (0, Q.jsxs)(`div`, {
                className: `hol-empty-s`,
                children: [`A regular working day. `, r ? ? ``]
            })]
        })
    })
}
var et = [{
    key: `approved_leave`,
    cls: `app`
}, {
    key: `pending_leave`,
    cls: `pen`
}, {
    key: `wfh`,
    cls: `wfh`
}, {
    key: `on_duty`,
    cls: `od`
}, {
    key: `company_event`,
    cls: `evt`
}];

function tt({
    payload: e,
    activeLayers: t,
    selectedDate: n,
    today: r,
    onPickDate: i
}) {
    let a = qe(e.year, e.month, r);
    return (0, Q.jsxs)(`div`, {
        className: `hol-grid`,
        children: [J.map(e => (0, Q.jsx)(`div`, {
            className: `hol-wd`,
            children: e
        }, e)), a.flat().map(r => {
            let a = e.days[r.key],
                o = t.holiday ? a ? .holidays ? ? [] : [],
                s = [`hol-cell`];
            return r.inMonth || s.push(`out`), r.isWeekend && s.push(`wknd`), r.isToday && s.push(`today`), r.key === n && s.push(`sel`), o.length && s.push(`hasH`), (0, Q.jsxs)(`div`, {
                className: s.join(` `),
                onClick: () => i(r.key),
                children: [(0, Q.jsx)(`div`, {
                    className: `hol-dnum`,
                    children: r.day
                }), o.map((e, t) => (0, Q.jsx)(`div`, {
                    className: `hol-hstrip${e.optional===!0?` opt`:``}`,
                    title: e.title + (e.optional === !0 ? ` · Optional` : ``),
                    children: e.title
                }, `${e.title}-${t}`)), (0, Q.jsx)(`div`, {
                    className: `hol-dots`,
                    children: et.map(({
                        key: e,
                        cls: n
                    }) => {
                        let r = a ? .counts ? .[e] ? ? 0;
                        return !r || !t[e] ? null : (0, Q.jsx)(`span`, {
                            className: `hol-dot ${n}`,
                            children: r
                        }, n)
                    })
                })]
            }, r.key)
        })]
    })
}

function nt(e, t, n, r) {
    return n ? !r || r === n ? e(n) : n.slice(0, 10) === r.slice(0, 10) ? `${e(n)} to ${e(r)}` : `${t(n)} to ${t(r)}` : r ? t(r) : ``
}
var rt = [{
    key: `approved_leave`,
    label: `Approved Leaves`,
    colour: `#5DA81C`
}, {
    key: `wfh`,
    label: `Work From Home`,
    colour: `#186BB7`
}, {
    key: `on_duty`,
    label: `On Duty`,
    colour: `#D98207`
}, {
    key: `pending_leave`,
    label: `Pending Request`,
    colour: `#E0353B`
}];

function it(e) {
    let t = (e || ``).trim().split(/\s+/);
    return ((t[0] ? .[0] ? ? ``) + (t.length > 1 ? t[t.length - 1][0] : ``)).toUpperCase()
}

function at({
    person: e,
    index: t
}) {
    let n = `av${t%7}`;
    return e.profile_pic ? (0, Q.jsx)(`img`, {
        className: `av av-sm ${n}`,
        style: {
            objectFit: `cover`
        },
        src: e.profile_pic,
        alt: ``
    }) : (0, Q.jsx)(`div`, {
        className: `av av-sm ${n}`,
        children: it(e.name)
    })
}

function ot({
    person: e,
    index: t
}) {
    return (0, Q.jsxs)(`div`, {
        className: `hol-prow`,
        children: [(0, Q.jsx)(at, {
            person: e,
            index: t
        }), (0, Q.jsxs)(`div`, {
            style: {
                minWidth: 0
            },
            children: [(0, Q.jsx)(`div`, {
                className: `hol-prow-n`,
                children: e.name
            }), (0, Q.jsx)(`div`, {
                className: `hol-prow-d`,
                children: e.designation || `—`
            })]
        })]
    })
}

function st({
    day: e,
    prettyDate: t,
    dayName: n,
    activeLayers: r,
    nextHolidayNote: i,
    isAdmin: a = !1,
    onAddHoliday: o,
    onAddEvent: s,
    onEditEvent: c,
    onDeleteEvent: u
}) {
    let {
        formatTime: d,
        formatDateTime: f
    } = l(), p = r.holiday ? e.holidays : [], m = rt.filter(t => r[t.key] && e[t.key].length > 0), h = r.company_event && e.company_events.length > 0, g = !p.length && !m.length && !h;
    return (0, Q.jsxs)(Q.Fragment, {
        children: [(0, Q.jsx)(`div`, {
            className: `hol-rail-t`,
            children: `Details`
        }), (0, Q.jsxs)(`div`, {
            className: `hol-rail-d`,
            children: [t, `, `, n]
        }), p.map((e, t) => (0, Q.jsxs)(`div`, {
            className: `hol-hol${e.optional===!0?` opt`:``}`,
            children: [(0, Q.jsx)(`span`, {
                style: {
                    fontSize: `15px`
                },
                children: e.optional === !0 ? `🌤` : `🎉`
            }), (0, Q.jsxs)(`div`, {
                style: {
                    minWidth: 0
                },
                children: [(0, Q.jsxs)(`div`, {
                    className: `hol-hol-n`,
                    children: [e.title, e.optional === !0 ? ` ( Optional Holiday )` : ``]
                }), (0, Q.jsxs)(`div`, {
                    className: `hol-hol-m`,
                    children: [e.locations.length, ` location`, e.locations.length === 1 ? `` : `s`, ` ·`, ` `, e.type]
                })]
            })]
        }, `${e.title}-${t}`)), m.map(t => (0, Q.jsxs)(`div`, {
            className: `hol-sec`,
            children: [(0, Q.jsxs)(`div`, {
                className: `hol-sec-h`,
                children: [(0, Q.jsx)(`i`, {
                    style: {
                        background: t.colour
                    }
                }), t.label, (0, Q.jsx)(`b`, {
                    children: e[t.key].length
                })]
            }), (0, Q.jsx)(`div`, {
                className: `hol-sec-l`,
                children: e[t.key].map((e, t) => (0, Q.jsx)(ot, {
                    person: e,
                    index: t
                }, e.employee_id))
            })]
        }, t.key)), h && (0, Q.jsxs)(`div`, {
            className: `hol-sec`,
            children: [(0, Q.jsxs)(`div`, {
                className: `hol-sec-h`,
                children: [(0, Q.jsx)(`i`, {
                    style: {
                        background: `#0093FF`
                    }
                }), `Events`, (0, Q.jsx)(`b`, {
                    children: e.company_events.length
                })]
            }), (0, Q.jsx)(`div`, {
                className: `hol-sec-l`,
                children: e.company_events.map((e, t) => (0, Q.jsxs)(`div`, {
                    className: `hol-prow`,
                    style: {
                        alignItems: `flex-start`
                    },
                    children: [(0, Q.jsxs)(`div`, {
                        style: {
                            minWidth: 0,
                            flex: 1
                        },
                        children: [(0, Q.jsx)(`div`, {
                            className: `hol-prow-n`,
                            children: e.title
                        }), (0, Q.jsx)(`div`, {
                            className: `hol-prow-d`,
                            children: nt(d, f, e.start, e.end)
                        })]
                    }), a && (c || u) && (0, Q.jsxs)(`span`, {
                        style: {
                            display: `flex`,
                            gap: `4px`
                        },
                        children: [c && (0, Q.jsx)(`button`, {
                            type: `button`,
                            className: `hol-icon-btn`,
                            title: `Edit event`,
                            onClick: () => c(t),
                            children: `✎`
                        }), u && (0, Q.jsx)(`button`, {
                            type: `button`,
                            className: `hol-icon-btn`,
                            title: `Delete event`,
                            onClick: () => u(t),
                            children: `🗑`
                        })]
                    })]
                }, e.id))
            })]
        }), g && (0, Q.jsxs)(`div`, {
            className: `hol-empty`,
            children: [(0, Q.jsx)(`div`, {
                className: `hol-empty-ic`,
                children: (0, Q.jsxs)(`svg`, {
                    viewBox: `0 0 24 24`,
                    width: `30`,
                    height: `30`,
                    fill: `none`,
                    stroke: `currentColor`,
                    strokeWidth: `1.6`,
                    strokeLinecap: `round`,
                    children: [(0, Q.jsx)(`rect`, {
                        x: `3`,
                        y: `5`,
                        width: `18`,
                        height: `16`,
                        rx: `2.5`
                    }), (0, Q.jsx)(`path`, {
                        d: `M3 10h18M8 3v4M16 3v4`
                    })]
                })
            }), (0, Q.jsx)(`div`, {
                className: `hol-empty-t`,
                children: `Nothing on this day`
            }), (0, Q.jsx)(`div`, {
                className: `hol-empty-s`,
                children: i ? ? ``
            })]
        }), a && (o || s) && (0, Q.jsxs)(`div`, {
            style: {
                marginTop: `12px`,
                display: `flex`,
                gap: `7px`,
                flexWrap: `wrap`
            },
            children: [o && (0, Q.jsx)(`button`, {
                type: `button`,
                className: `btn bs bxs`,
                onClick: o,
                children: `＋ Holiday`
            }), s && (0, Q.jsx)(`button`, {
                type: `button`,
                className: `btn bs bxs`,
                onClick: s,
                children: `＋ Event`
            })]
        })]
    })
}
var ct = [{
    key: `holiday`,
    label: `Holiday`,
    colour: `#2E63FF`
}, {
    key: `approved_leave`,
    label: `Approved Leave`,
    colour: `#5DA81C`
}, {
    key: `pending_leave`,
    label: `Pending Request`,
    colour: `#E0353B`
}, {
    key: `wfh`,
    label: `Work From Home`,
    colour: `#186BB7`
}, {
    key: `on_duty`,
    label: `On Duty`,
    colour: `#D98207`
}, {
    key: `company_event`,
    label: `Company Event`,
    colour: `#0093FF`
}];

function lt({
    activeLayers: e,
    onToggle: t
}) {
    return (0, Q.jsxs)(Q.Fragment, {
        children: [ct.map(n => (0, Q.jsxs)(`button`, {
            type: `button`,
            className: `hol-lay ${e[n.key]?`on`:`off`}`,
            onClick: () => t(n.key),
            "aria-pressed": e[n.key],
            children: [(0, Q.jsx)(`i`, {
                style: {
                    background: n.colour
                }
            }), n.label]
        }, n.key)), (0, Q.jsxs)(`span`, {
            style: {
                marginLeft: `auto`,
                fontSize: `11px`,
                fontWeight: 600,
                color: `var(--ink-muted)`,
                alignSelf: `center`
            },
            children: [`Week starts `, J[0], ` · from Settings › Work Week`]
        })]
    })
}

function ut() {
    return ct.reduce((e, t) => (e[t.key] = !0, e), {})
}

function dt(e, t) {
    let n = Ke(e, t, 1),
        r = X(e, t),
        i = t === 1 ? 12 : t - 1,
        a = t === 1 ? e - 1 : e,
        o = X(a, i),
        s = t === 12 ? 1 : t + 1,
        c = t === 12 ? e + 1 : e,
        l = [];
    for (let e = n; e > 0; --e) l.push({
        key: Y(a, i, o - e + 1),
        day: o - e + 1,
        out: !0
    });
    for (let n = 1; n <= r; n += 1) l.push({
        key: Y(e, t, n),
        day: n,
        out: !1
    });
    let u = 1;
    for (; l.length < 42 && !(l.length >= 35);) l.push({
        key: Y(c, s, u),
        day: u,
        out: !0
    }), u += 1;
    for (; l.length % 7 != 0 && l.length < 35;) l.push({
        key: Y(c, s, u),
        day: u,
        out: !0
    }), u += 1;
    return l
}

function ft({
    payload: e,
    today: t,
    onPickDate: n
}) {
    return (0, Q.jsx)(`div`, {
        className: `hol-year`,
        children: Z.map((r, i) => {
            let a = i + 1,
                o = e.months[String(a)] ? ? [],
                s = new Map(o.map(e => [e.date, e])),
                c = dt(e.year, a);
            return (0, Q.jsxs)(`div`, {
                className: `hol-mini`,
                children: [(0, Q.jsxs)(`div`, {
                    className: `hol-mini-t`,
                    children: [r, o.length > 0 && (0, Q.jsx)(`span`, {
                        children: o.length
                    })]
                }), (0, Q.jsxs)(`div`, {
                    className: `hol-mini-g`,
                    children: [J.map(e => (0, Q.jsx)(`div`, {
                        className: `hol-mini-d wd`,
                        children: e.slice(0, 1)
                    }, `wd-${e}`)), c.map(e => {
                        let r = s.get(e.key),
                            i = [`hol-mini-d`];
                        return e.out && i.push(`out`), r && (i.push(`hol`), r.optional === !0 && i.push(`opt`)), e.key === t && i.push(`today`), (0, Q.jsx)(`div`, {
                            className: i.join(` `),
                            title: r ? r.title : e.key,
                            onClick: () => n(e.key),
                            children: e.day
                        }, e.key)
                    })]
                })]
            }, r)
        })
    })
}

function pt({
    children: e
}) {
    return (0, Q.jsxs)(`div`, {
        className: `hol-warn crit`,
        children: [(0, Q.jsx)(`span`, {
            className: `hol-warn-ic`,
            children: `⚠`
        }), e]
    })
}

function $(e) {
    let [t, n, r] = e.split(`-`).map(Number);
    return `${r} ${Z[n-1].slice(0,3)} ${t}`
}

function mt(e) {
    return c(e, s, `weekdayOnly`)
}

function ht({
    isAdmin: e = !1,
    isManager: t = !1,
    locations: n = [],
    rules: r,
    today: i,
    focusDate: a,
    onAddHoliday: o,
    onAddEvent: s
}) {
    let [c, l] = (0, b.useState)(() => {
        let [e, t] = i.split(`-`).map(Number);
        return {
            year: e,
            month: t
        }
    }), [u, d] = (0, b.useState)(`month`), [f, p] = (0, b.useState)(i), [m, h] = (0, b.useState)(null), [g, _] = (0, b.useState)(null), [v, y] = (0, b.useState)(ut), x = r && r.length > 0;
    (0, b.useEffect)(() => {
        g && x && !r.some(e => e.rule_uu === g) && _(null)
    }, [g, r, x]), (0, b.useEffect)(() => {
        if (!a) return;
        let [e, t] = a.split(`-`).map(Number);
        l({
            year: e,
            month: t
        }), p(a), d(`month`)
    }, [a]);
    let S = ve(c.year, c.month, x ? null : m, g),
        C = ye(f, x ? null : m, g),
        w = be(c.year, x ? null : m, g),
        ee = G(c.year, t),
        T = W(c.year, e),
        E = (0, b.useMemo)(() => {
            if (!w.data) return 0;
            let e = 0;
            for (let t of Object.values(w.data.months))
                for (let n of t) {
                    if (!n.date) continue;
                    let t = new Date(n.date + `T00:00:00`).getDay();
                    (t === 0 || t === 6) && e++
                }
            return e
        }, [w.data]),
        D = (u === `year` ? w.isPlaceholderData : S.isPlaceholderData) ? ? !1,
        O = D ? {
            opacity: .55,
            transition: `opacity .12s`
        } : void 0,
        k = (0, b.useMemo)(() => {
            if (!S.data) return null;
            let e = 0,
                t = 0,
                n = 0,
                r = 0;
            for (let i of Object.values(S.data.days)) {
                e += i.holidays.length;
                for (let e of i.holidays) e.optional === !0 ? t += 1 : e.optional === `mixed` ? r += 1 : n += 1
            }
            return {
                holidays: e,
                optional: t,
                mandatory: n,
                mixed: r
            }
        }, [S.data]),
        A = (0, b.useMemo)(() => {
            if (e || !w.data) return null;
            let t = Object.values(w.data.months).flat(),
                n = 0,
                r = 0;
            for (let e of t) {
                if (!e.date) continue;
                let t = new Date(e.date + `T00:00:00`).getDay();
                t === 0 || t === 6 ? n += 1 : (t === 1 || t === 5) && (r += 1)
            }
            return {
                total: w.data.meta.total,
                mandatory: w.data.meta.mandatory,
                optional: w.data.meta.optional,
                weekendClash: n,
                longWeekends: r,
                city: w.data.meta.city ? ? null
            }
        }, [e, w.data]),
        j = e ? T.data ? .kpis ? ? null : null,
        M = (u === `year` ? w.data ? .meta ? .city : S.data ? .meta ? .city) ? ? null,
        N = e => y(t => ({ ...t,
            [e]: !t[e]
        })),
        P = e => {
            if (u === `day`) {
                let t = Ze(f, e),
                    [n, r] = t.split(`-`).map(Number);
                p(t), l({
                    year: n,
                    month: r
                });
                return
            }
            if (u === `year`) {
                l(t => ({ ...t,
                    year: t.year + e
                }));
                return
            }
            l(t => Xe(t.year, t.month, e))
        },
        F = u === `day` ? `day` : u === `year` ? `year` : `month`,
        I = u === `day` ? $(f) : u === `year` ? String(c.year) : Je(c.year, c.month),
        L = (0, b.useRef)(null),
        R = () => {
            let e = L.current;
            if (e)
                if (e.value = f, typeof e.showPicker == `function`) try {
                    e.showPicker()
                } catch {
                    e.click()
                } else e.click()
        },
        z = e => {
            if (!e) return;
            let [t, n] = e.split(`-`).map(Number);
            p(e), l({
                year: t,
                month: n
            })
        };
    return S.isError ? (0, Q.jsx)(`div`, {
        className: `p2-card`,
        children: (0, Q.jsxs)(`div`, {
            className: `hol-warn crit`,
            children: [(0, Q.jsx)(`span`, {
                className: `hol-warn-ic`,
                children: `⚠`
            }), `Could not load the calendar. Retry, or reload the page if this persists.`]
        })
    }) : (0, Q.jsxs)(Q.Fragment, {
        children: [A ? (0, Q.jsxs)(`div`, {
            className: `p2-kpi`,
            style: O,
            "aria-busy": D,
            children: [(0, Q.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, Q.jsxs)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: [`Holidays · `, c.year]
                }), (0, Q.jsx)(`div`, {
                    className: `p2-kpi-val`,
                    children: A.total
                }), (0, Q.jsx)(`div`, {
                    className: `p2-kpi-sub`,
                    children: A.city ? `in ${A.city}` : `this year`
                })]
            }), (0, Q.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, Q.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Mandatory`
                }), (0, Q.jsx)(`div`, {
                    className: `p2-kpi-val v-brand`,
                    children: A.mandatory
                }), (0, Q.jsx)(`div`, {
                    className: `p2-kpi-sub`,
                    children: `company-wide off`
                })]
            }), (0, Q.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, Q.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Optional`
                }), (0, Q.jsx)(`div`, {
                    className: `p2-kpi-val v-green`,
                    children: A.optional
                }), (0, Q.jsx)(`div`, {
                    className: `p2-kpi-sub`,
                    children: `employee may avail`
                })]
            }), t ? (0, Q.jsxs)(Q.Fragment, {
                children: [(0, Q.jsxs)(`div`, {
                    className: `p2-kpi-tile`,
                    children: [(0, Q.jsx)(`div`, {
                        className: `p2-kpi-lbl`,
                        children: `Team size`
                    }), (0, Q.jsx)(`div`, {
                        className: `p2-kpi-val`,
                        children: ee.data ? .kpis.team_size ? ? `—`
                    }), (0, Q.jsx)(`div`, {
                        className: `p2-kpi-sub`,
                        children: `direct reportees`
                    })]
                }), (0, Q.jsxs)(`div`, {
                    className: `p2-kpi-tile`,
                    children: [(0, Q.jsx)(`div`, {
                        className: `p2-kpi-lbl`,
                        children: `On weekend`
                    }), (0, Q.jsx)(`div`, {
                        className: `p2-kpi-val${E?` v-red`:` v-green`}`,
                        children: E
                    }), (0, Q.jsx)(`div`, {
                        className: `p2-kpi-sub`,
                        children: `holidays lost to Sat/Sun`
                    })]
                })]
            }) : (0, Q.jsxs)(Q.Fragment, {
                children: [(0, Q.jsxs)(`div`, {
                    className: `p2-kpi-tile`,
                    children: [(0, Q.jsx)(`div`, {
                        className: `p2-kpi-lbl`,
                        children: `Weekend clash`
                    }), (0, Q.jsx)(`div`, {
                        className: `p2-kpi-val${A.weekendClash?` v-red`:` v-green`}`,
                        children: A.weekendClash
                    }), (0, Q.jsx)(`div`, {
                        className: `p2-kpi-sub`,
                        children: `holidays on Sat/Sun`
                    })]
                }), (0, Q.jsxs)(`div`, {
                    className: `p2-kpi-tile`,
                    children: [(0, Q.jsx)(`div`, {
                        className: `p2-kpi-lbl`,
                        children: `Long weekends`
                    }), (0, Q.jsx)(`div`, {
                        className: `p2-kpi-val${A.longWeekends?` v-amber`:``}`,
                        children: A.longWeekends
                    }), (0, Q.jsx)(`div`, {
                        className: `p2-kpi-sub`,
                        children: A.longWeekends ? `bridge day available` : `none this year`
                    })]
                })]
            })]
        }) : j ? (0, Q.jsxs)(`div`, {
            className: `p2-kpi`,
            style: O,
            "aria-busy": D,
            children: [(0, Q.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, Q.jsxs)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: [`Holidays · `, c.year]
                }), (0, Q.jsx)(`div`, {
                    className: `p2-kpi-val`,
                    children: j.total
                }), (0, Q.jsx)(`div`, {
                    className: `p2-kpi-sub`,
                    children: `across all locations`
                })]
            }), (0, Q.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, Q.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Mandatory`
                }), (0, Q.jsx)(`div`, {
                    className: `p2-kpi-val v-brand`,
                    children: j.mandatory
                }), (0, Q.jsx)(`div`, {
                    className: `p2-kpi-sub`,
                    children: `company-wide off`
                })]
            }), (0, Q.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, Q.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Optional`
                }), (0, Q.jsx)(`div`, {
                    className: `p2-kpi-val v-green`,
                    children: j.optional
                }), (0, Q.jsx)(`div`, {
                    className: `p2-kpi-sub`,
                    children: j.mixed > 0 ? `${j.mixed} mixed by location` : `employee may avail`
                })]
            }), (0, Q.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, Q.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `This month`
                }), (0, Q.jsx)(`div`, {
                    className: `p2-kpi-val`,
                    children: k ? k.holidays : `—`
                }), (0, Q.jsx)(`div`, {
                    className: `p2-kpi-sub`,
                    children: x ? r.find(e => e.rule_uu === g) ? .name ? ? `${Z[c.month-1]} · All calendars` : m ? `${Z[c.month-1]} · ${m}` : Z[c.month - 1]
                })]
            }), (0, Q.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, Q.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Long weekends`
                }), (0, Q.jsx)(`div`, {
                    className: `p2-kpi-val${j.long_weekends?` v-amber`:``}`,
                    children: j.long_weekends
                }), (0, Q.jsx)(`div`, {
                    className: `p2-kpi-sub`,
                    children: j.long_weekends ? `bridge day available` : `none this year`
                })]
            })]
        }) : e && k ? (0, Q.jsxs)(`div`, {
            className: `p2-kpi k4`,
            style: O,
            "aria-busy": D,
            children: [(0, Q.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, Q.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Holidays this month`
                }), (0, Q.jsx)(`div`, {
                    className: `p2-kpi-val`,
                    children: k.holidays
                })]
            }), (0, Q.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, Q.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Mandatory`
                }), (0, Q.jsx)(`div`, {
                    className: `p2-kpi-val`,
                    children: k.mandatory
                })]
            }), (0, Q.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, Q.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Optional`
                }), (0, Q.jsx)(`div`, {
                    className: `p2-kpi-val`,
                    children: k.optional
                }), k.mixed > 0 && (0, Q.jsxs)(`div`, {
                    className: `p2-kpi-sub`,
                    children: [k.mixed, ` mixed by location`]
                })]
            }), (0, Q.jsxs)(`div`, {
                className: `p2-kpi-tile`,
                children: [(0, Q.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Showing`
                }), (0, Q.jsx)(`div`, {
                    className: `p2-kpi-val`,
                    style: {
                        fontSize: `15px`
                    },
                    children: x ? r.find(e => e.rule_uu === g) ? .name ? ? `All calendars` : m ? ? `All locations`
                })]
            })]
        }) : null, (0, Q.jsxs)(`div`, {
            className: `hol-calbar`,
            children: [(0, Q.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: () => {
                    let [e, t] = i.split(`-`).map(Number);
                    l({
                        year: e,
                        month: t
                    }), p(i)
                },
                children: `Today`
            }), (0, Q.jsxs)(`div`, {
                className: `hol-nav`,
                children: [(0, Q.jsx)(`button`, {
                    type: `button`,
                    className: `hol-navbtn`,
                    title: `Previous ${F}`,
                    onClick: () => P(-1),
                    children: `‹`
                }), (0, Q.jsx)(`button`, {
                    type: `button`,
                    className: `hol-navbtn`,
                    title: `Next ${F}`,
                    onClick: () => P(1),
                    children: `›`
                })]
            }), (0, Q.jsxs)(`span`, {
                className: `hol-monlbl`,
                role: `button`,
                tabIndex: 0,
                style: {
                    cursor: `pointer`,
                    position: `relative`
                },
                title: `Pick a date`,
                onClick: R,
                onKeyDown: e => {
                    (e.key === `Enter` || e.key === ` `) && (e.preventDefault(), R())
                },
                children: [I, (0, Q.jsx)(`span`, {
                    style: {
                        marginLeft: 6,
                        fontSize: 14,
                        verticalAlign: `middle`
                    },
                    "aria-hidden": !0,
                    children: `📅`
                }), (0, Q.jsx)(`input`, {
                    ref: L,
                    type: `date`,
                    tabIndex: -1,
                    "aria-hidden": !0,
                    style: {
                        position: `absolute`,
                        bottom: 0,
                        left: `50%`,
                        width: 0,
                        height: 0,
                        opacity: 0,
                        border: `none`,
                        padding: 0,
                        overflow: `hidden`,
                        pointerEvents: `none`
                    },
                    onChange: e => z(e.target.value)
                })]
            }), e ? x ? (0, Q.jsxs)(`select`, {
                className: `hol-sel`,
                value: g ? ? `all`,
                onChange: e => _(e.target.value === `all` ? null : e.target.value),
                children: [(0, Q.jsx)(`option`, {
                    value: `all`,
                    children: `All calendars`
                }), r.map(e => (0, Q.jsxs)(`option`, {
                    value: e.rule_uu,
                    children: [e.name, ` · `, e.holiday_count]
                }, e.rule_uu))]
            }) : n.length > 0 ? (0, Q.jsxs)(`select`, {
                className: `hol-sel`,
                value: m ? ? `all`,
                onChange: e => h(e.target.value === `all` ? null : e.target.value),
                children: [(0, Q.jsx)(`option`, {
                    value: `all`,
                    children: `All locations`
                }), n.map(e => (0, Q.jsx)(`option`, {
                    value: e,
                    children: e
                }, e))]
            }) : null : (0, Q.jsxs)(`span`, {
                className: `hol-sel`,
                style: {
                    cursor: `default`
                },
                title: M ? `Holidays tagged to other locations do not apply to you. Contact HR to change your work location.` : `No work location is set on your profile, so every company holiday is shown. Contact HR to set one.`,
                children: [`Showing: `, (0, Q.jsx)(`b`, {
                    children: M ? ? `All locations`
                })]
            }), (0, Q.jsx)(`div`, {
                className: `hol-vseg`,
                children: [`month`, `day`, `year`].map(e => (0, Q.jsx)(`button`, {
                    type: `button`,
                    className: `hol-vbtn${u===e?` active`:``}`,
                    onClick: () => d(e),
                    children: e[0].toUpperCase() + e.slice(1)
                }, e))
            })]
        }), u === `month` && (0, Q.jsx)(`div`, {
            className: `hol-layers`,
            children: (0, Q.jsx)(lt, {
                activeLayers: v,
                onToggle: N
            })
        }), u === `year` ? w.isError ? (0, Q.jsx)(pt, {
            children: `Could not load this year.`
        }) : w.data && (0, Q.jsx)(`div`, {
            style: O,
            "aria-busy": D,
            children: (0, Q.jsx)(ft, {
                payload: w.data,
                today: i,
                onPickDate: e => {
                    p(e);
                    let [t, n] = e.split(`-`).map(Number);
                    l({
                        year: t,
                        month: n
                    }), d(`month`)
                }
            })
        }) : u === `day` ? C.isError ? (0, Q.jsx)(pt, {
            children: `Could not load this day.`
        }) : C.data ? (0, Q.jsx)($e, {
            day: C.data,
            prettyDate: $(f),
            dayName: mt(f)
        }) : (0, Q.jsx)(`div`, {
            className: `hol-empty`,
            children: (0, Q.jsx)(`div`, {
                className: `hol-empty-t`,
                children: `Loading…`
            })
        }) : (0, Q.jsxs)(`div`, {
            className: `hol-cockpit`,
            style: O,
            "aria-busy": D,
            children: [(0, Q.jsx)(`div`, {
                className: `hol-calmain`,
                children: S.data && (0, Q.jsx)(tt, {
                    payload: S.data,
                    activeLayers: v,
                    selectedDate: f,
                    today: i,
                    onPickDate: p
                })
            }), (0, Q.jsx)(`aside`, {
                className: `hol-rail`,
                children: C.isError ? (0, Q.jsxs)(`div`, {
                    className: `hol-warn crit`,
                    children: [(0, Q.jsx)(`span`, {
                        className: `hol-warn-ic`,
                        children: `⚠`
                    }), `Could not load this day.`]
                }) : C.data && (0, Q.jsx)(st, {
                    day: C.data,
                    prettyDate: $(f),
                    dayName: mt(f),
                    activeLayers: v,
                    isAdmin: e,
                    onAddHoliday: o ? () => o(f) : void 0,
                    onAddEvent: s ? () => s(f) : void 0
                })
            })]
        })]
    })
}

function gt({
    panelId: e,
    subtitle: t,
    tabs: n,
    activeTab: r,
    onTabChange: i,
    showV2: a = !1,
    children: o
}) {
    let s = n.filter(e => a || !e.v2only);
    return (0, Q.jsxs)(`div`, {
        className: `role-panel active`,
        id: e,
        children: [(0, Q.jsxs)(`div`, {
            className: `p2-hdr`,
            children: [(0, Q.jsx)(`div`, {
                className: `p2-hdr-top`,
                children: (0, Q.jsxs)(`div`, {
                    className: `p2-title`,
                    children: [(0, Q.jsx)(`h2`, {
                        children: `Holiday Calendar`
                    }), (0, Q.jsx)(`div`, {
                        style: {
                            marginLeft: `12px`
                        },
                        children: (0, Q.jsx)(`p`, {
                            children: t
                        })
                    })]
                })
            }), (0, Q.jsx)(`div`, {
                className: `p2-subtabs`,
                children: s.map(e => (0, Q.jsxs)(`button`, {
                    type: `button`,
                    className: `p2-stab${r===e.key?` active`:``}`,
                    onClick: () => i(e.key),
                    ...e.v2only ? {
                        "data-v2only": ``
                    } : {},
                    children: [e.label, e.count != null && (0, Q.jsx)(`span`, {
                        className: `p2-stab-n`,
                        children: e.count
                    })]
                }, e.key))
            })]
        }), (0, Q.jsxs)(`div`, {
            className: `screen active`,
            id: `${e}-${r}`,
            children: [o, (0, Q.jsx)(y, {
                pinToBottom: !1
            })]
        })]
    })
}
var _t = {
    Mandatory: `ci`,
    Optional: `cp`,
    Mixed: `cl`
};

function vt({
    type: e
}) {
    return (0, Q.jsx)(`span`, {
        className: `chip ${_t[e]??`ci`}`,
        children: e
    })
}

function yt({
    locations: e,
    duplicateNames: t
}) {
    return e.length ? (0, Q.jsx)(Q.Fragment, {
        children: e.map((e, n) => {
            let r = t ? .has(e.name) ? ? !1;
            return (0, Q.jsxs)(`span`, {
                className: `hol-lpill${r?` dupe`:``}`,
                title: r ? `Possible duplicate city` : void 0,
                children: [(0, Q.jsx)(`b`, {
                    children: e.is_optional ? `O` : `\xA0`
                }), e.name]
            }, `${e.name}-${n}`)
        })
    }) : (0, Q.jsxs)(`span`, {
        className: `hol-lpill dupe`,
        children: [(0, Q.jsx)(`b`, {
            children: `⚠`
        }), `Location not specified`]
    })
}
export {
    G as A, Ce as C, xe as D, Ne as E, Re as M, Ve as O, Me as S, Pe as T, Be as _, Ye as a, _e as b, je as c, Oe as d, We as f, ze as g, De as h, ht as i, Ee as j, He as k, ke as l, Le as m, vt as n, Ae as o, Te as p, gt as r, Ie as s, yt as t, Ue as u, W as v, we as w, K as x, Se as y
};